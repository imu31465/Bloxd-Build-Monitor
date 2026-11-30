export const id = 617;
export const ids = [617];
export const modules = {
  54187: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => dD,
      f: () => uD,
      g: () => XD,
      h: () => LC,
      i: () => MD,
      j: () => vC,
      k: () => hD
    });
    var oC = lC(54195),
      aC = lC(54200),
      PC = lC(54214);
    class AC {
      constructor(CC, DC, lC, oC) {
        this.state = CC, this.pos = DC, this.explicit = lC, this.view = oC, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(CC) {
        let DC = (0, PC.jb)(this.state).resolveInner(this.pos, -1);
        for (; DC && CC.indexOf(DC.name) < 0;) DC = DC.parent;
        return DC ? {
          from: DC.from,
          to: this.pos,
          text: this.state.sliceDoc(DC.from, this.pos),
          type: DC.type
        } : null
      }
      matchBefore(CC) {
        let DC = this.state.doc.lineAt(this.pos),
          lC = Math.max(DC.from, this.pos - 250),
          oC = DC.text.slice(lC - DC.from, this.pos - DC.from),
          aC = oC.search(hC(CC, !1));
        return aC < 0 ? null : {
          from: lC + aC,
          to: this.pos,
          text: oC.slice(aC)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(CC, DC, lC) {
        "abort" == CC && this.abortListeners && (this.abortListeners.push(DC), lC && lC.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function KC(CC) {
      let DC = Object.keys(CC).join(""),
        lC = /\w/.test(DC);
      return lC && (DC = DC.replace(/\w/g, "")), `[${lC?"\\w":""}${DC.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function LC(CC) {
      let DC = CC.map((CC => "string" == typeof CC ? {
          label: CC
        } : CC)),
        [lC, oC] = DC.every((CC => /^\w+$/.test(CC.label))) ? [/\w*$/, /\w+$/] : function(CC) {
          let DC = Object.create(null),
            lC = Object.create(null);
          for (let {
              label: aC
            }
            of CC) {
            DC[aC[0]] = !0;
            for (let CC = 1; CC < aC.length; CC++) lC[aC[CC]] = !0
          }
          let oC = KC(DC) + KC(lC) + "*$";
          return [new RegExp("^" + oC), new RegExp(oC)]
        }(DC);
      return CC => {
        let aC = CC.matchBefore(oC);
        return aC || CC.explicit ? {
          from: aC ? aC.from : CC.pos,
          options: DC,
          validFor: lC
        } : null
      }
    }

    function vC(CC, DC) {
      return lC => {
        for (let DC = (0, PC.jb)(lC.state).resolveInner(lC.pos, -1); DC; DC = DC.parent) {
          if (CC.indexOf(DC.name) > -1) return null;
          if (DC.type.isTop) break
        }
        return DC(lC)
      }
    }
    class bC {
      constructor(CC, DC, lC, oC) {
        this.completion = CC, this.source = DC, this.match = lC, this.score = oC
      }
    }

    function cC(CC) {
      return CC.selection.main.from
    }

    function hC(CC, DC) {
      var lC;
      let {
        source: oC
      } = CC, aC = DC && "^" != oC[0], PC = "$" != oC[oC.length - 1];
      return aC || PC ? new RegExp(`${aC?"^":""}(?:${oC})${PC?"$":""}`, null !== (lC = CC.flags) && void 0 !== lC ? lC : CC.ignoreCase ? "i" : "") : CC
    }
    const kC = oC.c.define();

    function QC(CC, DC, lC, aC) {
      let {
        main: PC
      } = CC.selection, AC = lC - PC.from, KC = aC - PC.from;
      return {
        ...CC.changeByRange((LC => {
          if (LC != PC && lC != aC && CC.sliceDoc(LC.from + AC, LC.from + KC) != CC.sliceDoc(lC, aC)) return {
            range: LC
          };
          let vC = CC.toText(DC);
          return {
            changes: {
              from: LC.from + AC,
              to: aC == PC.from ? LC.to : LC.from + KC,
              insert: vC
            },
            range: oC.j.cursor(LC.from + AC + vC.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const rC = new WeakMap;

    function yC(CC) {
      if (!Array.isArray(CC)) return CC;
      let DC = rC.get(CC);
      return DC || rC.set(CC, DC = LC(CC)), DC
    }
    const iC = oC.D.define(),
      XC = oC.D.define();
    class RC {
      constructor(CC) {
        this.pattern = CC, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let DC = 0; DC < CC.length;) {
          let lC = (0, oC.N)(CC, DC),
            aC = (0, oC.Q)(lC);
          this.chars.push(lC);
          let PC = CC.slice(DC, DC + aC),
            AC = PC.toUpperCase();
          this.folded.push((0, oC.N)(AC == PC ? PC.toLowerCase() : AC, 0)), DC += aC
        }
        this.astral = CC.length != this.chars.length
      }
      ret(CC, DC) {
        return this.score = CC, this.matched = DC, this
      }
      match(CC) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (CC.length < this.pattern.length) return null;
        let {
          chars: DC,
          folded: lC,
          any: aC,
          precise: PC,
          byWord: AC
        } = this;
        if (1 == DC.length) {
          let aC = (0, oC.N)(CC, 0),
            PC = (0, oC.Q)(aC),
            AC = PC == CC.length ? 0 : -100;
          if (aC == DC[0]);
          else {
            if (aC != lC[0]) return null;
            AC += -200
          }
          return this.ret(AC, [0, PC])
        }
        let KC = CC.indexOf(this.pattern);
        if (0 == KC) return this.ret(CC.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let LC = DC.length,
          vC = 0;
        if (KC < 0) {
          for (let PC = 0, AC = Math.min(CC.length, 200); PC < AC && vC < LC;) {
            let AC = (0, oC.N)(CC, PC);
            AC != DC[vC] && AC != lC[vC] || (aC[vC++] = PC), PC += (0, oC.Q)(AC)
          }
          if (vC < LC) return null
        }
        let bC = 0,
          cC = 0,
          hC = !1,
          kC = 0,
          QC = -1,
          rC = -1,
          yC = /[a-z]/.test(CC),
          iC = !0;
        for (let XC = 0, RC = Math.min(CC.length, 200), EC = 0; XC < RC && cC < LC;) {
          let aC = (0, oC.N)(CC, XC);
          KC < 0 && (bC < LC && aC == DC[bC] && (PC[bC++] = XC), kC < LC && (aC == DC[kC] || aC == lC[kC] ? (0 == kC && (QC = XC), rC = XC + 1, kC++) : kC = 0));
          let vC, RC = aC < 255 ? aC >= 48 && aC <= 57 || aC >= 97 && aC <= 122 ? 2 : aC >= 65 && aC <= 90 ? 1 : 0 : (vC = (0, oC.ab)(aC)) != vC.toLowerCase() ? 1 : vC != vC.toUpperCase() ? 2 : 0;
          (!XC || 1 == RC && yC || 0 == EC && 0 != RC) && (DC[cC] == aC || lC[cC] == aC && (hC = !0) ? AC[cC++] = XC : AC.length && (iC = !1)), EC = RC, XC += (0, oC.Q)(aC)
        }
        return cC == LC && 0 == AC[0] && iC ? this.result((hC ? -200 : 0) - 100, AC, CC) : kC == LC && 0 == QC ? this.ret(-200 - CC.length + (rC == CC.length ? 0 : -100), [0, rC]) : KC > -1 ? this.ret(-700 - CC.length, [KC, KC + this.pattern.length]) : kC == LC ? this.ret(-900 - CC.length, [QC, rC]) : cC == LC ? this.result((hC ? -200 : 0) - 100 - 700 + (iC ? 0 : -1100), AC, CC) : 2 == DC.length ? null : this.result((aC[0] ? -700 : 0) - 200 - 1100, aC, CC)
      }
      result(CC, DC, lC) {
        let aC = [],
          PC = 0;
        for (let AC of DC) {
          let CC = AC + (this.astral ? (0, oC.Q)((0, oC.N)(lC, AC)) : 1);
          PC && aC[PC - 1] == AC ? aC[PC - 1] = CC : (aC[PC++] = AC, aC[PC++] = CC)
        }
        return this.ret(CC - lC.length, aC)
      }
    }
    class EC {
      constructor(CC) {
        this.pattern = CC, this.matched = [], this.score = 0, this.folded = CC.toLowerCase()
      }
      match(CC) {
        if (CC.length < this.pattern.length) return null;
        let DC = CC.slice(0, this.pattern.length),
          lC = DC == this.pattern ? 0 : DC.toLowerCase() == this.folded ? -200 : null;
        return null == lC ? null : (this.matched = [0, DC.length], this.score = lC + (CC.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const xC = oC.n.define({
      combine: CC => (0, oC.T)(CC, {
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
        positionInfo: wC,
        filterStrict: !1,
        compareCompletions: (CC, DC) => (CC.sortText || CC.label).localeCompare(DC.sortText || DC.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (CC, DC) => CC && DC,
        closeOnBlur: (CC, DC) => CC && DC,
        icons: (CC, DC) => CC && DC,
        tooltipClass: (CC, DC) => lC => nC(CC(lC), DC(lC)),
        optionClass: (CC, DC) => lC => nC(CC(lC), DC(lC)),
        addToOptions: (CC, DC) => CC.concat(DC),
        filterStrict: (CC, DC) => CC || DC
      })
    });

    function nC(CC, DC) {
      return CC ? DC ? CC + " " + DC : CC : DC
    }

    function wC(CC, DC, lC, oC, PC, AC) {
      let KC, LC, vC = CC.textDirection == aC.h.RTL,
        bC = vC,
        cC = !1,
        hC = "top",
        kC = DC.left - PC.left,
        QC = PC.right - DC.right,
        rC = oC.right - oC.left,
        yC = oC.bottom - oC.top;
      if (bC && kC < Math.min(rC, QC) ? bC = !1 : !bC && QC < Math.min(rC, kC) && (bC = !0), rC <= (bC ? kC : QC)) KC = Math.max(PC.top, Math.min(lC.top, PC.bottom - yC)) - DC.top, LC = Math.min(400, bC ? kC : QC);
      else {
        cC = !0, LC = Math.min(400, (vC ? DC.right : PC.right - DC.left) - 30);
        let CC = PC.bottom - DC.bottom;
        CC >= yC || CC > DC.top ? KC = lC.bottom - DC.top : (hC = "bottom", KC = DC.bottom - lC.top)
      }
      return {
        style: `${hC}: ${KC/((DC.bottom-DC.top)/AC.offsetHeight)}px; max-width: ${LC/((DC.right-DC.left)/AC.offsetWidth)}px`,
        class: "cm-completionInfo-" + (cC ? vC ? "left-narrow" : "right-narrow" : bC ? "left" : "right")
      }
    }
    const uC = oC.D.define();

    function jC(CC, DC, lC) {
      if (CC <= lC) return {
        from: 0,
        to: CC
      };
      if (DC < 0 && (DC = 0), DC <= CC >> 1) {
        let CC = Math.floor(DC / lC);
        return {
          from: CC * lC,
          to: (CC + 1) * lC
        }
      }
      let oC = Math.floor((CC - DC) / lC);
      return {
        from: CC - (oC + 1) * lC,
        to: CC - oC * lC
      }
    }
    class SC {
      constructor(CC, DC, lC) {
        this.view = CC, this.stateField = DC, this.applyCompletion = lC, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: CC => this.placeInfo(CC),
          key: this
        }, this.space = null, this.currentClass = "";
        let oC = CC.state.field(DC),
          {
            options: aC,
            selected: PC
          } = oC.open,
          AC = CC.state.facet(xC);
        this.optionContent = function(CC) {
          let DC = CC.addToOptions.slice();
          return CC.icons && DC.push({
            render(CC) {
              let DC = document.createElement("div");
              return DC.classList.add("cm-completionIcon"), CC.type && DC.classList.add(...CC.type.split(/\s+/g).map((CC => "cm-completionIcon-" + CC))), DC.setAttribute("aria-hidden", "true"), DC
            },
            position: 20
          }), DC.push({
            render(CC, DC, lC, oC) {
              let aC = document.createElement("span");
              aC.className = "cm-completionLabel";
              let PC = CC.displayLabel || CC.label,
                AC = 0;
              for (let KC = 0; KC < oC.length;) {
                let CC = oC[KC++],
                  DC = oC[KC++];
                CC > AC && aC.appendChild(document.createTextNode(PC.slice(AC, CC)));
                let lC = aC.appendChild(document.createElement("span"));
                lC.appendChild(document.createTextNode(PC.slice(CC, DC))), lC.className = "cm-completionMatchedText", AC = DC
              }
              return AC < PC.length && aC.appendChild(document.createTextNode(PC.slice(AC))), aC
            },
            position: 50
          }, {
            render(CC) {
              if (!CC.detail) return null;
              let DC = document.createElement("span");
              return DC.className = "cm-completionDetail", DC.textContent = CC.detail, DC
            },
            position: 80
          }), DC.sort(((CC, DC) => CC.position - DC.position)).map((CC => CC.render))
        }(AC), this.optionClass = AC.optionClass, this.tooltipClass = AC.tooltipClass, this.range = jC(aC.length, PC, AC.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(CC.state), this.dom.addEventListener("mousedown", (lC => {
          let {
            options: oC
          } = CC.state.field(DC).open;
          for (let DC, aC = lC.target; aC && aC != this.dom; aC = aC.parentNode)
            if ("LI" == aC.nodeName && (DC = /-(\d+)$/.exec(aC.id)) && +DC[1] < oC.length) return this.applyCompletion(CC, oC[+DC[1]]), void lC.preventDefault();
          if (lC.target == this.list) {
            let DC = this.list.classList.contains("cm-completionListIncompleteTop") && lC.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && lC.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != DC && (CC.dispatch({
              effects: uC.of(DC)
            }), lC.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (DC => {
          let lC = CC.state.field(this.stateField, !1);
          lC && lC.tooltip && CC.state.facet(xC).closeOnBlur && DC.relatedTarget != CC.contentDOM && CC.dispatch({
            effects: XC.of(null)
          })
        })), this.showOptions(aC, oC.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(CC, DC) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(CC, DC, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(CC) {
        var DC;
        let lC = CC.state.field(this.stateField),
          oC = CC.startState.field(this.stateField);
        if (this.updateTooltipClass(CC.state), lC != oC) {
          let {
            options: aC,
            selected: PC,
            disabled: AC
          } = lC.open;
          oC.open && oC.open.options == aC || (this.range = jC(aC.length, PC, CC.state.facet(xC).maxRenderedOptions), this.showOptions(aC, lC.id)), this.updateSel(), AC != (null === (DC = oC.open) || void 0 === DC ? void 0 : DC.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!AC)
        }
      }
      updateTooltipClass(CC) {
        let DC = this.tooltipClass(CC);
        if (DC != this.currentClass) {
          for (let CC of this.currentClass.split(" ")) CC && this.dom.classList.remove(CC);
          for (let CC of DC.split(" ")) CC && this.dom.classList.add(CC);
          this.currentClass = DC
        }
      }
      positioned(CC) {
        this.space = CC, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let CC = this.view.state.field(this.stateField),
          DC = CC.open;
        (DC.selected > -1 && DC.selected < this.range.from || DC.selected >= this.range.to) && (this.range = jC(DC.options.length, DC.selected, this.view.state.facet(xC).maxRenderedOptions), this.showOptions(DC.options, CC.id));
        let lC = this.updateSelectedOption(DC.selected);
        if (lC) {
          this.destroyInfo();
          let {
            completion: oC
          } = DC.options[DC.selected], {
            info: PC
          } = oC;
          if (!PC) return;
          let AC = "string" === typeof PC ? document.createTextNode(PC) : PC(oC);
          if (!AC) return;
          "then" in AC ? AC.then((DC => {
            DC && this.view.state.field(this.stateField, !1) == CC && this.addInfoPane(DC, oC)
          })).catch((CC => (0, aC.bb)(this.view.state, CC, "completion info"))) : (this.addInfoPane(AC, oC), lC.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(CC, DC) {
        this.destroyInfo();
        let lC = this.info = document.createElement("div");
        if (lC.className = "cm-tooltip cm-completionInfo", lC.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != CC.nodeType) lC.appendChild(CC), this.infoDestroy = null;
        else {
          let {
            dom: DC,
            destroy: oC
          } = CC;
          lC.appendChild(DC), this.infoDestroy = oC || null
        }
        this.dom.appendChild(lC), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(CC) {
        let DC = null;
        for (let lC = this.list.firstChild, oC = this.range.from; lC; lC = lC.nextSibling, oC++) "LI" == lC.nodeName && lC.id ? oC == CC ? lC.hasAttribute("aria-selected") || (lC.setAttribute("aria-selected", "true"), DC = lC) : lC.hasAttribute("aria-selected") && (lC.removeAttribute("aria-selected"), lC.removeAttribute("aria-describedby")) : oC--;
        return DC && function(CC, DC) {
          let lC = CC.getBoundingClientRect(),
            oC = DC.getBoundingClientRect(),
            aC = lC.height / CC.offsetHeight;
          oC.top < lC.top ? CC.scrollTop -= (lC.top - oC.top) / aC : oC.bottom > lC.bottom && (CC.scrollTop += (oC.bottom - lC.bottom) / aC)
        }(this.list, DC), DC
      }
      measureInfo() {
        let CC = this.dom.querySelector("[aria-selected]");
        if (!CC || !this.info) return null;
        let DC = this.dom.getBoundingClientRect(),
          lC = this.info.getBoundingClientRect(),
          oC = CC.getBoundingClientRect(),
          aC = this.space;
        if (!aC) {
          let CC = this.dom.ownerDocument.documentElement;
          aC = {
            left: 0,
            top: 0,
            right: CC.clientWidth,
            bottom: CC.clientHeight
          }
        }
        return oC.top > Math.min(aC.bottom, DC.bottom) - 10 || oC.bottom < Math.max(aC.top, DC.top) + 10 ? null : this.view.state.facet(xC).positionInfo(this.view, DC, oC, lC, aC, this.dom)
      }
      placeInfo(CC) {
        this.info && (CC ? (CC.style && (this.info.style.cssText = CC.style), this.info.className = "cm-tooltip cm-completionInfo " + (CC.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(CC, DC, lC) {
        const oC = document.createElement("ul");
        oC.id = DC, oC.setAttribute("role", "listbox"), oC.setAttribute("aria-expanded", "true"), oC.setAttribute("aria-label", this.view.state.phrase("Completions")), oC.addEventListener("mousedown", (CC => {
          CC.target == oC && CC.preventDefault()
        }));
        let aC = null;
        for (let PC = lC.from; PC < lC.to; PC++) {
          let {
            completion: AC,
            match: KC
          } = CC[PC], {
            section: LC
          } = AC;
          if (LC) {
            let CC = "string" == typeof LC ? LC : LC.name;
            if (CC != aC && (PC > lC.from || 0 == lC.from))
              if (aC = CC, "string" != typeof LC && LC.header) oC.appendChild(LC.header(LC));
              else {
                oC.appendChild(document.createElement("completion-section")).textContent = CC
              }
          }
          const vC = oC.appendChild(document.createElement("li"));
          vC.id = DC + "-" + PC, vC.setAttribute("role", "option");
          let bC = this.optionClass(AC);
          bC && (vC.className = bC);
          for (let CC of this.optionContent) {
            let DC = CC(AC, this.view.state, this.view, KC);
            DC && vC.appendChild(DC)
          }
        }
        return lC.from && oC.classList.add("cm-completionListIncompleteTop"), lC.to < CC.length && oC.classList.add("cm-completionListIncompleteBottom"), oC
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function BC(CC, DC) {
      return lC => new SC(lC, CC, DC)
    }

    function sC(CC) {
      return 100 * (CC.boost || 0) + (CC.apply ? 10 : 0) + (CC.info ? 5 : 0) + (CC.type ? 1 : 0)
    }
    class ZC {
      constructor(CC, DC, lC, oC, aC, PC) {
        this.options = CC, this.attrs = DC, this.tooltip = lC, this.timestamp = oC, this.selected = aC, this.disabled = PC
      }
      setSelected(CC, DC) {
        return CC == this.selected || CC >= this.options.length ? this : new ZC(this.options, MC(DC, CC), this.tooltip, this.timestamp, CC, this.disabled)
      }
      static build(CC, DC, lC, oC, aC, PC) {
        if (oC && !PC && CC.some((CC => CC.isPending))) return oC.setDisabled();
        let AC = function(CC, DC) {
          let lC = [],
            oC = null,
            aC = null,
            PC = CC => {
              lC.push(CC);
              let {
                section: DC
              } = CC.completion;
              if (DC) {
                oC || (oC = []);
                let CC = "string" == typeof DC ? DC : DC.name;
                oC.some((DC => DC.name == CC)) || oC.push("string" == typeof DC ? {
                  name: CC
                } : DC)
              }
            },
            AC = DC.facet(xC);
          for (let cC of CC)
            if (cC.hasResult()) {
              let CC = cC.result.getMatch;
              if (!1 === cC.result.filter)
                for (let DC of cC.result.options) PC(new bC(DC, cC.source, CC ? CC(DC) : [], 1e9 - lC.length));
              else {
                let lC, oC = DC.sliceDoc(cC.from, cC.to),
                  KC = AC.filterStrict ? new EC(oC) : new RC(oC);
                for (let DC of cC.result.options)
                  if (lC = KC.match(DC.label)) {
                    let oC = DC.displayLabel ? CC ? CC(DC, lC.matched) : [] : lC.matched,
                      AC = lC.score + (DC.boost || 0);
                    if (PC(new bC(DC, cC.source, oC, AC)), "object" == typeof DC.section && "dynamic" === DC.section.rank) {
                      let {
                        name: CC
                      } = DC.section;
                      aC || (aC = Object.create(null)), aC[CC] = Math.max(AC, aC[CC] || -1e9)
                    }
                  }
              }
            } if (oC) {
            let CC = Object.create(null),
              DC = 0,
              PC = (CC, DC) => ("dynamic" === CC.rank && "dynamic" === DC.rank ? aC[DC.name] - aC[CC.name] : 0) || ("number" == typeof CC.rank ? CC.rank : 1e9) - ("number" == typeof DC.rank ? DC.rank : 1e9) || (CC.name < DC.name ? -1 : 1);
            for (let lC of oC.sort(PC)) DC -= 1e5, CC[lC.name] = DC;
            for (let oC of lC) {
              let {
                section: DC
              } = oC.completion;
              DC && (oC.score += CC["string" == typeof DC ? DC : DC.name])
            }
          }
          let KC = [],
            LC = null,
            vC = AC.compareCompletions;
          for (let bC of lC.sort(((CC, DC) => DC.score - CC.score || vC(CC.completion, DC.completion)))) {
            let CC = bC.completion;
            !LC || LC.label != CC.label || LC.detail != CC.detail || null != LC.type && null != CC.type && LC.type != CC.type || LC.apply != CC.apply || LC.boost != CC.boost ? KC.push(bC) : sC(bC.completion) > sC(LC) && (KC[KC.length - 1] = bC), LC = bC.completion
          }
          return KC
        }(CC, DC);
        if (!AC.length) return oC && CC.some((CC => CC.isPending)) ? oC.setDisabled() : null;
        let KC = DC.facet(xC).selectOnOpen ? 0 : -1;
        if (oC && oC.selected != KC && -1 != oC.selected) {
          let CC = oC.options[oC.selected].completion;
          for (let DC = 0; DC < AC.length; DC++)
            if (AC[DC].completion == CC) {
              KC = DC;
              break
            }
        }
        return new ZC(AC, MC(lC, KC), {
          pos: CC.reduce(((CC, DC) => DC.hasResult() ? Math.min(CC, DC.from) : CC), 1e8),
          create: VC,
          above: aC.aboveCursor
        }, oC ? oC.timestamp : Date.now(), KC, !1)
      }
      map(CC) {
        return new ZC(this.options, this.attrs, {
          ...this.tooltip,
          pos: CC.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new ZC(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class UC {
      constructor(CC, DC, lC) {
        this.active = CC, this.id = DC, this.open = lC
      }
      static start() {
        return new UC(IC, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(CC) {
        let {
          state: DC
        } = CC, lC = DC.facet(xC), oC = (lC.override || DC.languageDataAt("autocomplete", cC(DC)).map(yC)).map((DC => (this.active.find((CC => CC.source == DC)) || new qC(DC, this.active.some((CC => 0 != CC.state)) ? 1 : 0)).update(CC, lC)));
        oC.length == this.active.length && oC.every(((CC, DC) => CC == this.active[DC])) && (oC = this.active);
        let aC = this.open,
          PC = CC.effects.some((CC => CC.is(FC)));
        aC && CC.docChanged && (aC = aC.map(CC.changes)), CC.selection || oC.some((DC => DC.hasResult() && CC.changes.touchesRange(DC.from, DC.to))) || ! function(CC, DC) {
          if (CC == DC) return !0;
          for (let lC = 0, oC = 0;;) {
            for (; lC < CC.length && !CC[lC].hasResult();) lC++;
            for (; oC < DC.length && !DC[oC].hasResult();) oC++;
            let aC = lC == CC.length,
              PC = oC == DC.length;
            if (aC || PC) return aC == PC;
            if (CC[lC++].result != DC[oC++].result) return !1
          }
        }(oC, this.active) || PC ? aC = ZC.build(oC, DC, this.id, aC, lC, PC) : aC && aC.disabled && !oC.some((CC => CC.isPending)) && (aC = null), !aC && oC.every((CC => !CC.isPending)) && oC.some((CC => CC.hasResult())) && (oC = oC.map((CC => CC.hasResult() ? new qC(CC.source, 0) : CC)));
        for (let AC of CC.effects) AC.is(uC) && (aC = aC && aC.setSelected(AC.value, this.id));
        return oC == this.active && aC == this.open ? this : new UC(oC, this.id, aC)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? TC : dC
      }
    }
    const TC = {
        "aria-autocomplete": "list"
      },
      dC = {};

    function MC(CC, DC) {
      let lC = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": CC
      };
      return DC > -1 && (lC["aria-activedescendant"] = CC + "-" + DC), lC
    }
    const IC = [];

    function eC(CC, DC) {
      if (CC.isUserEvent("input.complete")) {
        let lC = CC.annotation(kC);
        if (lC && DC.activateOnCompletion(lC)) return 12
      }
      let lC = CC.isUserEvent("input.type");
      return lC && DC.activateOnTyping ? 5 : lC ? 1 : CC.isUserEvent("delete.backward") ? 2 : CC.selection ? 8 : CC.docChanged ? 16 : 0
    }
    class qC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = CC, this.state = DC, this.explicit = lC
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(CC, DC) {
        let lC = eC(CC, DC),
          oC = this;
        (8 & lC || 16 & lC && this.touches(CC)) && (oC = new qC(oC.source, 0)), 4 & lC && 0 == oC.state && (oC = new qC(this.source, 1)), oC = oC.updateFor(CC, lC);
        for (let aC of CC.effects)
          if (aC.is(iC)) oC = new qC(oC.source, 1, aC.value);
          else if (aC.is(XC)) oC = new qC(oC.source, 0);
        else if (aC.is(FC))
          for (let CC of aC.value) CC.source == oC.source && (oC = CC);
        return oC
      }
      updateFor(CC, DC) {
        return this.map(CC.changes)
      }
      map(CC) {
        return this
      }
      touches(CC) {
        return CC.changes.touchesRange(cC(CC.state))
      }
    }
    class tC extends qC {
      constructor(CC, DC, lC, oC, aC, PC) {
        super(CC, 3, DC), this.limit = lC, this.result = oC, this.from = aC, this.to = PC
      }
      hasResult() {
        return !0
      }
      updateFor(CC, DC) {
        var lC;
        if (!(3 & DC)) return this.map(CC.changes);
        let oC = this.result;
        oC.map && !CC.changes.empty && (oC = oC.map(oC, CC.changes));
        let aC = CC.changes.mapPos(this.from),
          PC = CC.changes.mapPos(this.to, 1),
          KC = cC(CC.state);
        if (KC > PC || !oC || 2 & DC && (cC(CC.startState) == this.from || KC < this.limit)) return new qC(this.source, 4 & DC ? 1 : 0);
        let LC = CC.changes.mapPos(this.limit);
        return function(CC, DC, lC, oC) {
          if (!CC) return !1;
          let aC = DC.sliceDoc(lC, oC);
          return "function" == typeof CC ? CC(aC, lC, oC, DC) : hC(CC, !0).test(aC)
        }(oC.validFor, CC.state, aC, PC) ? new tC(this.source, this.explicit, LC, oC, aC, PC) : oC.update && (oC = oC.update(oC, aC, PC, new AC(CC.state, KC, !1))) ? new tC(this.source, this.explicit, LC, oC, oC.from, null !== (lC = oC.to) && void 0 !== lC ? lC : cC(CC.state)) : new qC(this.source, 1, this.explicit)
      }
      map(CC) {
        if (CC.empty) return this;
        return (this.result.map ? this.result.map(this.result, CC) : this.result) ? new tC(this.source, this.explicit, CC.mapPos(this.limit), this.result, CC.mapPos(this.from), CC.mapPos(this.to, 1)) : new qC(this.source, 0)
      }
      touches(CC) {
        return CC.changes.touchesRange(this.from, this.to)
      }
    }
    const FC = oC.D.define({
        map: (CC, DC) => CC.map((CC => CC.map(DC)))
      }),
      JC = oC.G.define({
        create: () => UC.start(),
        update: (CC, DC) => CC.update(DC),
        provide: CC => [aC.kb.from(CC, (CC => CC.tooltip)), aC.j.contentAttributes.from(CC, (CC => CC.attrs))]
      });

    function OC(CC, DC) {
      const lC = DC.completion.apply || DC.completion.label;
      let oC = CC.state.field(JC).active.find((CC => CC.source == DC.source));
      return oC instanceof tC && ("string" == typeof lC ? CC.dispatch({
        ...QC(CC.state, lC, oC.from, oC.to),
        annotations: kC.of(DC.completion)
      }) : lC(CC, DC.completion, oC.from, oC.to), !0)
    }
    const VC = BC(JC, OC);

    function HC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return lC => {
        let oC = lC.state.field(JC, !1);
        if (!oC || !oC.open || oC.open.disabled || Date.now() - oC.open.timestamp < lC.state.facet(xC).interactionDelay) return !1;
        let PC, AC = 1;
        "page" == DC && (PC = (0, aC.E)(lC, oC.open.tooltip)) && (AC = Math.max(2, Math.floor(PC.dom.offsetHeight / PC.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: KC
        } = oC.open.options, LC = oC.open.selected > -1 ? oC.open.selected + AC * (CC ? 1 : -1) : CC ? 0 : KC - 1;
        return LC < 0 ? LC = "page" == DC ? 0 : KC - 1 : LC >= KC && (LC = "page" == DC ? KC - 1 : 0), lC.dispatch({
          effects: uC.of(LC)
        }), !0
      }
    }
    const WC = CC => !!CC.state.field(JC, !1) && (CC.dispatch({
      effects: iC.of(!0)
    }), !0);
    class mC {
      constructor(CC, DC) {
        this.active = CC, this.context = DC, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const fC = aC.q.fromClass(class {
        constructor(CC) {
          this.view = CC, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let DC of CC.state.field(JC).active) DC.isPending && this.startQuery(DC)
        }
        update(CC) {
          let DC = CC.state.field(JC),
            lC = CC.state.facet(xC);
          if (!CC.selectionSet && !CC.docChanged && CC.startState.field(JC) == DC) return;
          let oC = CC.transactions.some((CC => {
            let DC = eC(CC, lC);
            return 8 & DC || (CC.selection || CC.docChanged) && !(3 & DC)
          }));
          for (let KC = 0; KC < this.running.length; KC++) {
            let DC = this.running[KC];
            if (oC || DC.context.abortOnDocChange && CC.docChanged || DC.updates.length + CC.transactions.length > 50 && Date.now() - DC.time > 1e3) {
              for (let CC of DC.context.abortListeners) try {
                CC()
              } catch (AC) {
                (0, aC.bb)(this.view.state, AC)
              }
              DC.context.abortListeners = null, this.running.splice(KC--, 1)
            } else DC.updates.push(...CC.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), CC.transactions.some((CC => CC.effects.some((CC => CC.is(iC))))) && (this.pendingStart = !0);
          let PC = this.pendingStart ? 50 : lC.activateOnTypingDelay;
          if (this.debounceUpdate = DC.active.some((CC => CC.isPending && !this.running.some((DC => DC.active.source == CC.source)))) ? setTimeout((() => this.startUpdate()), PC) : -1, 0 != this.composing)
            for (let aC of CC.transactions) aC.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && aC.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: CC
          } = this.view, DC = CC.field(JC);
          for (let lC of DC.active) lC.isPending && !this.running.some((CC => CC.active.source == lC.source)) && this.startQuery(lC);
          this.running.length && DC.open && DC.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(xC).updateSyncTime))
        }
        startQuery(CC) {
          let {
            state: DC
          } = this.view, lC = cC(DC), oC = new AC(DC, lC, CC.explicit, this.view), PC = new mC(CC, oC);
          this.running.push(PC), Promise.resolve(CC.source(oC)).then((CC => {
            PC.context.aborted || (PC.done = CC || null, this.scheduleAccept())
          }), (CC => {
            this.view.dispatch({
              effects: XC.of(null)
            }), (0, aC.bb)(this.view.state, CC)
          }))
        }
        scheduleAccept() {
          this.running.every((CC => void 0 !== CC.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(xC).updateSyncTime))
        }
        accept() {
          var CC;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let DC = [],
            lC = this.view.state.facet(xC),
            oC = this.view.state.field(JC);
          for (let aC = 0; aC < this.running.length; aC++) {
            let PC = this.running[aC];
            if (void 0 === PC.done) continue;
            if (this.running.splice(aC--, 1), PC.done) {
              let oC = cC(PC.updates.length ? PC.updates[0].startState : this.view.state),
                aC = Math.min(oC, PC.done.from + (PC.active.explicit ? 0 : 1)),
                AC = new tC(PC.active.source, PC.active.explicit, aC, PC.done, PC.done.from, null !== (CC = PC.done.to) && void 0 !== CC ? CC : oC);
              for (let CC of PC.updates) AC = AC.update(CC, lC);
              if (AC.hasResult()) {
                DC.push(AC);
                continue
              }
            }
            let AC = oC.active.find((CC => CC.source == PC.active.source));
            if (AC && AC.isPending)
              if (null == PC.done) {
                let CC = new qC(PC.active.source, 0);
                for (let DC of PC.updates) CC = CC.update(DC, lC);
                CC.isPending || DC.push(CC)
              } else this.startQuery(AC)
          }(DC.length || oC.open && oC.open.disabled) && this.view.dispatch({
            effects: FC.of(DC)
          })
        }
      }, {
        eventHandlers: {
          blur(CC) {
            let DC = this.view.state.field(JC, !1);
            if (DC && DC.tooltip && this.view.state.facet(xC).closeOnBlur) {
              let lC = DC.open && (0, aC.E)(this.view, DC.open.tooltip);
              lC && lC.dom.contains(CC.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: XC.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: iC.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      GC = "object" == typeof navigator && /Win/.test(navigator.platform),
      gC = oC.u.highest(aC.j.domEventHandlers({
        keydown(CC, DC) {
          let lC = DC.state.field(JC, !1);
          if (!lC || !lC.open || lC.open.disabled || lC.open.selected < 0 || CC.key.length > 1 || CC.ctrlKey && (!GC || !CC.altKey) || CC.metaKey) return !1;
          let oC = lC.open.options[lC.open.selected],
            aC = lC.active.find((CC => CC.source == oC.source)),
            PC = oC.completion.commitCharacters || aC.result.commitCharacters;
          return PC && PC.indexOf(CC.key) > -1 && OC(DC, oC), !1
        }
      })),
      zC = aC.j.baseTheme({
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
    class YC {
      constructor(CC, DC, lC, oC) {
        this.field = CC, this.line = DC, this.from = lC, this.to = oC
      }
    }
    class NC {
      constructor(CC, DC, lC) {
        this.field = CC, this.from = DC, this.to = lC
      }
      map(CC) {
        let DC = CC.mapPos(this.from, -1, oC.r.TrackDel),
          lC = CC.mapPos(this.to, 1, oC.r.TrackDel);
        return null == DC || null == lC ? null : new NC(this.field, DC, lC)
      }
    }
    class pC {
      constructor(CC, DC) {
        this.lines = CC, this.fieldPositions = DC
      }
      instantiate(CC, DC) {
        let lC = [],
          oC = [DC],
          aC = CC.doc.lineAt(DC),
          AC = /^\s*/.exec(aC.text)[0];
        for (let LC of this.lines) {
          if (lC.length) {
            let lC = AC,
              aC = /^\t*/.exec(LC)[0].length;
            for (let DC = 0; DC < aC; DC++) lC += CC.facet(PC.Y);
            oC.push(DC + lC.length - aC), LC = lC + LC.slice(aC)
          }
          lC.push(LC), DC += LC.length + 1
        }
        let KC = this.fieldPositions.map((CC => new NC(CC.field, oC[CC.line] + CC.from, oC[CC.line] + CC.to)));
        return {
          text: lC,
          Ey: KC
        }
      }
      static parse(CC) {
        let DC, lC = [],
          oC = [],
          aC = [];
        for (let PC of CC.split(/\r\n?|\n/)) {
          for (; DC = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(PC);) {
            let CC = DC[1] ? +DC[1] : null,
              AC = DC[2] || DC[3] || "",
              KC = -1,
              LC = AC.replace(/\\[{}]/g, (CC => CC[1]));
            for (let DC = 0; DC < lC.length; DC++)(null != CC ? lC[DC].seq == CC : LC && lC[DC].name == LC) && (KC = DC);
            if (KC < 0) {
              let DC = 0;
              for (; DC < lC.length && (null == CC || null != lC[DC].seq && lC[DC].seq < CC);) DC++;
              lC.splice(DC, 0, {
                seq: CC,
                name: LC
              }), KC = DC;
              for (let CC of aC) CC.field >= KC && CC.field++
            }
            for (let lC of aC)
              if (lC.line == oC.length && lC.from > DC.index) {
                let CC = DC[2] ? 3 + (DC[1] || "").length : 2;
                lC.from -= CC, lC.to -= CC
              } aC.push(new YC(KC, oC.length, DC.index, DC.index + LC.length)), PC = PC.slice(0, DC.index) + AC + PC.slice(DC.index + DC[0].length)
          }
          PC = PC.replace(/\\([{}])/g, ((CC, DC, lC) => {
            for (let PC of aC) PC.line == oC.length && PC.from > lC && (PC.from--, PC.to--);
            return DC
          })), oC.push(PC)
        }
        return new pC(oC, aC)
      }
    }
    let CD = aC.d.widget({
        widget: new class extends aC.u {
          toDOM() {
            let CC = document.createElement("span");
            return CC.className = "cm-snippetFieldPosition", CC
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      DD = aC.d.mark({
        class: "cm-snippetField"
      });
    class lD {
      constructor(CC, DC) {
        this.Ey = CC, this.active = DC, this.deco = aC.d.set(CC.map((CC => (CC.from == CC.to ? CD : DD).range(CC.from, CC.to))), !0)
      }
      map(CC) {
        let DC = [];
        for (let lC of this.Ey) {
          let oC = lC.map(CC);
          if (!oC) return null;
          DC.push(oC)
        }
        return new lD(DC, this.active)
      }
      selectionInsideField(CC) {
        return CC.Ey.every((CC => this.Ey.some((DC => DC.field == this.active && DC.from <= CC.from && DC.to >= CC.to))))
      }
    }
    const oD = oC.D.define({
        map: (CC, DC) => CC && CC.map(DC)
      }),
      aD = oC.D.define(),
      PD = oC.G.define({
        create: () => null,
        update(CC, DC) {
          for (let lC of DC.effects) {
            if (lC.is(oD)) return lC.value;
            if (lC.is(aD) && CC) return new lD(CC.Ey, lC.value)
          }
          return CC && DC.docChanged && (CC = CC.map(DC.changes)), CC && DC.selection && !CC.selectionInsideField(DC.selection) && (CC = null), CC
        },
        provide: CC => aC.j.Pl.from(CC, (CC => CC ? CC.deco : aC.d.none))
      });

    function AD(CC, DC) {
      return oC.j.create(CC.filter((CC => CC.field == DC)).map((CC => oC.j.range(CC.from, CC.to))))
    }

    function KD(CC) {
      let DC = pC.parse(CC);
      return (CC, lC, aC, PC) => {
        let {
          text: AC,
          Ey: KC
        } = DC.instantiate(CC.state, aC), {
          main: LC
        } = CC.state.selection, vC = {
          changes: {
            from: aC,
            to: PC == LC.from ? LC.to : PC,
            insert: oC.J.of(AC)
          },
          scrollIntoView: !0,
          annotations: lC ? [kC.of(lC), oC.M.userEvent.of("input.complete")] : void 0
        };
        if (KC.length && (vC.selection = AD(KC, 0)), KC.some((CC => CC.field > 0))) {
          let DC = new lD(KC, 0),
            lC = vC.effects = [oD.of(DC)];
          void 0 === CC.state.field(PD, !1) && lC.push(oC.D.appendConfig.of([PD, cD, kD, zC]))
        }
        CC.dispatch(CC.state.update(vC))
      }
    }

    function LD(CC) {
      return DC => {
        let {
          state: lC,
          dispatch: oC
        } = DC, aC = lC.field(PD, !1);
        if (!aC || CC < 0 && 0 == aC.active) return !1;
        let PC = aC.active + CC,
          AC = CC > 0 && !aC.Ey.some((DC => DC.field == PC + CC));
        return oC(lC.update({
          selection: AD(aC.Ey, PC),
          effects: oD.of(AC ? null : new lD(aC.Ey, PC)),
          scrollIntoView: !0
        })), !0
      }
    }
    const vD = [{
        key: "Tab",
        run: LD(1),
        shift: LD(-1)
      }, {
        key: "Escape",
        run: CC => {
          let {
            state: DC,
            dispatch: lC
          } = CC;
          return !!DC.field(PD, !1) && (lC(DC.update({
            effects: oD.of(null)
          })), !0)
        }
      }],
      bD = oC.n.define({
        combine: CC => CC.length ? CC[0] : vD
      }),
      cD = oC.u.highest(aC.V.compute([bD], (CC => CC.facet(bD))));

    function hD(CC, DC) {
      return {
        ...DC,
        apply: KD(CC)
      }
    }
    const kD = aC.j.domEventHandlers({
      mousedown(CC, DC) {
        let lC, oC = DC.state.field(PD, !1);
        if (!oC || null == (lC = DC.posAtCoords({
            x: CC.clientX,
            y: CC.clientY
          }))) return !1;
        let aC = oC.Ey.find((CC => CC.from <= lC && CC.to >= lC));
        return !(!aC || aC.field == oC.active) && (DC.dispatch({
          selection: AD(oC.Ey, aC.field),
          effects: oD.of(oC.Ey.some((CC => CC.field > aC.field)) ? new lD(oC.Ey, aC.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const QD = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      rD = oC.D.define({
        map(CC, DC) {
          let lC = DC.mapPos(CC, -1, oC.r.TrackAfter);
          return null == lC ? void 0 : lC
        }
      }),
      yD = new class extends oC.A {};
    yD.startSide = 1, yD.endSide = -1;
    const iD = oC.G.define({
      create: () => oC.z.empty,
      update(CC, DC) {
        if (CC = CC.map(DC.changes), DC.selection) {
          let lC = DC.state.doc.lineAt(DC.selection.main.head);
          CC = CC.update({
            filter: CC => CC >= lC.from && CC <= lC.to
          })
        }
        for (let lC of DC.effects) lC.is(rD) && (CC = CC.update({
          add: [yD.range(lC.value, lC.value + 1)]
        }));
        return CC
      }
    });

    function XD() {
      return [wD, iD]
    }
    const RD = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function ED(CC) {
      for (let DC = 0; DC < 16; DC += 2)
        if (RD.charCodeAt(DC) == CC) return RD.charAt(DC + 1);
      return (0, oC.ab)(CC < 128 ? CC : CC + 1)
    }

    function xD(CC, DC) {
      return CC.languageDataAt("closeBrackets", DC)[0] || QD
    }
    const nD = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      wD = aC.j.inputHandler.of(((CC, DC, lC, aC) => {
        if ((nD ? CC.composing : CC.compositionStarted) || CC.state.readOnly) return !1;
        let PC = CC.state.selection.main;
        if (aC.length > 2 || 2 == aC.length && 1 == (0, oC.Q)((0, oC.N)(aC, 0)) || DC != PC.from || lC != PC.to) return !1;
        let AC = function(CC, DC) {
          let lC = xD(CC, CC.selection.main.head),
            aC = lC.brackets || QD.brackets;
          for (let PC of aC) {
            let AC = ED((0, oC.N)(PC, 0));
            if (DC == PC) return AC == PC ? ZD(CC, PC, aC.indexOf(PC + PC + PC) > -1, lC) : BD(CC, PC, AC, lC.before || QD.before);
            if (DC == AC && jD(CC, CC.selection.main.from)) return sD(CC, PC, AC)
          }
          return null
        }(CC.state, aC);
        return !!AC && (CC.dispatch(AC), !0)
      })),
      uD = [{
        key: "Backspace",
        run: CC => {
          let {
            state: DC,
            dispatch: lC
          } = CC;
          if (DC.readOnly) return !1;
          let aC = xD(DC, DC.selection.main.head).brackets || QD.brackets,
            PC = null,
            AC = DC.changeByRange((CC => {
              if (CC.empty) {
                let lC = function(CC, DC) {
                  let lC = CC.sliceString(DC - 2, DC);
                  return (0, oC.Q)((0, oC.N)(lC, 0)) == lC.length ? lC : lC.slice(1)
                }(DC.doc, CC.head);
                for (let PC of aC)
                  if (PC == lC && SD(DC.doc, CC.head) == ED((0, oC.N)(PC, 0))) return {
                    changes: {
                      from: CC.head - PC.length,
                      to: CC.head + PC.length
                    },
                    range: oC.j.cursor(CC.head - PC.length)
                  }
              }
              return {
                range: PC = CC
              }
            }));
          return PC || lC(DC.update(AC, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !PC
        }
      }];

    function jD(CC, DC) {
      let lC = !1;
      return CC.field(iD).between(0, CC.doc.length, (CC => {
        CC == DC && (lC = !0)
      })), lC
    }

    function SD(CC, DC) {
      let lC = CC.sliceString(DC, DC + 2);
      return lC.slice(0, (0, oC.Q)((0, oC.N)(lC, 0)))
    }

    function BD(CC, DC, lC, aC) {
      let PC = null,
        AC = CC.changeByRange((AC => {
          if (!AC.empty) return {
            changes: [{
              insert: DC,
              from: AC.from
            }, {
              insert: lC,
              from: AC.to
            }],
            effects: rD.of(AC.to + DC.length),
            range: oC.j.range(AC.anchor + DC.length, AC.head + DC.length)
          };
          let KC = SD(CC.doc, AC.head);
          return !KC || /\s/.test(KC) || aC.indexOf(KC) > -1 ? {
            changes: {
              insert: DC + lC,
              from: AC.head
            },
            effects: rD.of(AC.head + DC.length),
            range: oC.j.cursor(AC.head + DC.length)
          } : {
            range: PC = AC
          }
        }));
      return PC ? null : CC.update(AC, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function sD(CC, DC, lC) {
      let aC = null,
        PC = CC.changeByRange((DC => DC.empty && SD(CC.doc, DC.head) == lC ? {
          changes: {
            from: DC.head,
            to: DC.head + lC.length,
            insert: lC
          },
          range: oC.j.cursor(DC.head + lC.length)
        } : aC = {
          range: DC
        }));
      return aC ? null : CC.update(PC, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function ZD(CC, DC, lC, aC) {
      let AC = aC.stringPrefixes || QD.stringPrefixes,
        KC = null,
        LC = CC.changeByRange((aC => {
          if (!aC.empty) return {
            changes: [{
              insert: DC,
              from: aC.from
            }, {
              insert: DC,
              from: aC.to
            }],
            effects: rD.of(aC.to + DC.length),
            range: oC.j.range(aC.anchor + DC.length, aC.head + DC.length)
          };
          let LC, vC = aC.head,
            bC = SD(CC.doc, vC);
          if (bC == DC) {
            if (UD(CC, vC)) return {
              changes: {
                insert: DC + DC,
                from: vC
              },
              effects: rD.of(vC + DC.length),
              range: oC.j.cursor(vC + DC.length)
            };
            if (jD(CC, vC)) {
              let aC = lC && CC.sliceDoc(vC, vC + 3 * DC.length) == DC + DC + DC ? DC + DC + DC : DC;
              return {
                changes: {
                  from: vC,
                  to: vC + aC.length,
                  insert: aC
                },
                range: oC.j.cursor(vC + aC.length)
              }
            }
          } else {
            if (lC && CC.sliceDoc(vC - 2 * DC.length, vC) == DC + DC && (LC = TD(CC, vC - 2 * DC.length, AC)) > -1 && UD(CC, LC)) return {
              changes: {
                insert: DC + DC + DC + DC,
                from: vC
              },
              effects: rD.of(vC + DC.length),
              range: oC.j.cursor(vC + DC.length)
            };
            if (CC.charCategorizer(vC)(bC) != oC.i.Word && TD(CC, vC, AC) > -1 && ! function(CC, DC, lC, oC) {
                let aC = (0, PC.jb)(CC).resolveInner(DC, -1),
                  AC = oC.reduce(((CC, DC) => Math.max(CC, DC.length)), 0);
                for (let PC = 0; PC < 5; PC++) {
                  let PC = CC.sliceDoc(aC.from, Math.min(aC.to, aC.from + lC.length + AC)),
                    KC = PC.indexOf(lC);
                  if (!KC || KC > -1 && oC.indexOf(PC.slice(0, KC)) > -1) {
                    let DC = aC.firstChild;
                    for (; DC && DC.from == aC.from && DC.to - DC.from > lC.length + KC;) {
                      if (CC.sliceDoc(DC.to - lC.length, DC.to) == lC) return !1;
                      DC = DC.firstChild
                    }
                    return !0
                  }
                  let LC = aC.to == DC && aC.parent;
                  if (!LC) break;
                  aC = LC
                }
                return !1
              }(CC, vC, DC, AC)) return {
              changes: {
                insert: DC + DC,
                from: vC
              },
              effects: rD.of(vC + DC.length),
              range: oC.j.cursor(vC + DC.length)
            }
          }
          return {
            range: KC = aC
          }
        }));
      return KC ? null : CC.update(LC, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function UD(CC, DC) {
      let lC = (0, PC.jb)(CC).resolveInner(DC + 1);
      return lC.parent && lC.from == DC
    }

    function TD(CC, DC, lC) {
      let aC = CC.charCategorizer(DC);
      if (aC(CC.sliceDoc(DC - 1, DC)) != oC.i.Word) return DC;
      for (let PC of lC) {
        let lC = DC - PC.length;
        if (CC.sliceDoc(lC, DC) == PC && aC(CC.sliceDoc(lC - 1, lC)) != oC.i.Word) return lC
      }
      return -1
    }

    function dD() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [gC, JC, xC.of(CC), fC, ID, zC]
    }
    const MD = [{
        key: "Ctrl-Space",
        run: WC
      }, {
        mac: "Alt-`",
        run: WC
      }, {
        mac: "Alt-i",
        run: WC
      }, {
        key: "Escape",
        run: CC => {
          let DC = CC.state.field(JC, !1);
          return !(!DC || !DC.active.some((CC => 0 != CC.state))) && (CC.dispatch({
            effects: XC.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: HC(!0)
      }, {
        key: "ArrowUp",
        run: HC(!1)
      }, {
        key: "PageDown",
        run: HC(!0, "page")
      }, {
        key: "PageUp",
        run: HC(!1, "page")
      }, {
        key: "Enter",
        run: CC => {
          let DC = CC.state.field(JC, !1);
          return !(CC.state.readOnly || !DC || !DC.open || DC.open.selected < 0 || DC.open.disabled || Date.now() - DC.open.timestamp < CC.state.facet(xC).interactionDelay) && OC(CC, DC.open.options[DC.open.selected])
        }
      }],
      ID = oC.u.highest(aC.V.computeN([xC], (CC => CC.facet(xC).defaultKeymap ? [MD] : [])))
  },
  54320: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => vC,
      g: () => hC,
      h: () => bC,
      k: () => cC
    });
    var oC = lC(54195);
    class aC {
      constructor(CC, DC, lC, oC) {
        this.origin = CC, this.changes = DC, this.effects = lC, this.clientID = oC
      }
    }
    class PC {
      constructor(CC, DC) {
        this.version = CC, this.unconfirmed = DC
      }
    }
    const AC = oC.n.define({
        combine(CC) {
          let DC = (0, oC.T)(CC, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: CC => CC
          });
          return null == DC.clientID && (DC.clientID = CC.length && CC[0].generatedID || ""), DC
        }
      }),
      KC = oC.c.define(),
      LC = oC.G.define({
        create: CC => new PC(CC.facet(AC).startVersion, []),
        update(CC, DC) {
          let lC = DC.annotation(KC);
          if (lC) return lC;
          let {
            sharedEffects: oC,
            clientID: LC
          } = DC.startState.facet(AC), vC = oC(DC);
          return vC.length || !DC.changes.empty ? new PC(CC.version, CC.unconfirmed.concat(new aC(DC, DC.changes, vC, LC))) : CC
        }
      });

    function vC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [LC, AC.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, CC))]
    }

    function bC(CC, DC) {
      let {
        version: lC,
        unconfirmed: vC
      } = CC.field(LC), {
        clientID: bC
      } = CC.facet(AC);
      lC += DC.length;
      let cC = [],
        hC = null,
        kC = 0;
      for (let aC of DC) {
        let CC = kC < vC.length ? vC[kC] : null;
        CC && CC.clientID == aC.clientID ? (hC && (hC = hC.map(CC.changes, !0)), cC = oC.D.mapEffects(cC, aC.changes), kC++) : (cC = oC.D.mapEffects(cC, aC.changes), aC.effects && (cC = cC.concat(aC.effects)), hC = hC ? hC.compose(aC.changes) : aC.changes)
      }
      if (kC && (vC = vC.slice(kC)), vC.length && (hC && (vC = vC.map((CC => {
          let DC = CC.changes.map(hC);
          return hC = hC.map(CC.changes, !0), new aC(CC.origin, DC, oC.D.mapEffects(CC.effects, hC), bC)
        }))), cC.length)) {
        let CC = vC.reduce(((CC, DC) => CC.compose(DC.changes)), oC.ChangeSet.empty(vC[0].changes.length));
        cC = oC.D.mapEffects(cC, CC)
      }
      return hC ? CC.update({
        changes: hC,
        effects: cC,
        annotations: [oC.M.addToHistory.of(!1), oC.M.remote.of(!0), KC.of(new PC(lC, vC))],
        filter: !1
      }) : CC.update({
        annotations: [KC.of(new PC(lC, vC))]
      })
    }

    function cC(CC) {
      return CC.field(LC).unconfirmed
    }

    function hC(CC) {
      return CC.field(LC).version
    }
  },
  54231: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => rD
    });
    var oC = lC(54221);
    class aC {
      constructor(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        let vC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          bC = arguments.length > 10 ? arguments[10] : void 0;
        this.p = CC, this.stack = DC, this.state = lC, this.reducePos = oC, this.pos = aC, this.score = PC, this.buffer = AC, this.bufferBase = KC, this.curContext = LC, this.lookAhead = vC, this.parent = bC
      }
      toString() {
        return `[${this.stack.filter(((CC,DC)=>DC%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oC = CC.parser.context;
        return new aC(CC, [], DC, lC, lC, 0, [], 0, oC ? new PC(oC, oC.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(CC, DC) {
        this.stack.push(this.state, DC, this.bufferBase + this.buffer.length), this.state = CC
      }
      reduce(CC) {
        var DC;
        let lC = CC >> 19,
          oC = 65535 & CC,
          {
            parser: aC
          } = this.p,
          PC = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          AC = aC.dynamicPrecedence(oC);
        if (AC && (this.score += AC), 0 == lC) return this.pushState(aC.getGoto(this.state, oC, !0), this.reducePos), oC < aC.minRepeatTerm && this.storeNode(oC, this.reducePos, this.reducePos, PC ? 8 : 4, !0), void this.reduceContext(oC, this.reducePos);
        let KC = this.stack.length - 3 * (lC - 1) - (262144 & CC ? 6 : 0),
          LC = KC ? this.stack[KC - 2] : this.p.Ey[0].from,
          vC = this.reducePos - LC;
        vC >= 2e3 && !(null === (DC = this.p.parser.nodeSet.types[oC]) || void 0 === DC ? void 0 : DC.isAnonymous) && (LC == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = vC) : this.p.lastBigReductionSize < vC && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = LC, this.p.lastBigReductionSize = vC));
        let bC = KC ? this.stack[KC - 1] : 0,
          cC = this.bufferBase + this.buffer.length - bC;
        if (oC < aC.minRepeatTerm || 131072 & CC) {
          let CC = aC.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(oC, LC, CC, cC + 4, !0)
        }
        if (262144 & CC) this.state = this.stack[KC];
        else {
          let CC = this.stack[KC - 3];
          this.state = aC.getGoto(CC, oC, !0)
        }
        for (; this.stack.length > KC;) this.stack.pop();
        this.reduceContext(oC, LC)
      }
      storeNode(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == CC && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let CC = this,
            oC = this.buffer.length;
          if (0 == oC && CC.parent && (oC = CC.bufferBase - CC.parent.bufferBase, CC = CC.parent), oC > 0 && 0 == CC.buffer[oC - 4] && CC.buffer[oC - 1] > -1) {
            if (DC == lC) return;
            if (CC.buffer[oC - 2] >= DC) return void(CC.buffer[oC - 2] = lC)
          }
        }
        if (aC && this.pos != lC) {
          let aC = this.buffer.length;
          if (aC > 0 && (0 != this.buffer[aC - 4] || this.buffer[aC - 1] < 0)) {
            let CC = !1;
            for (let DC = aC; DC > 0 && this.buffer[DC - 2] > lC; DC -= 4)
              if (this.buffer[DC - 1] >= 0) {
                CC = !0;
                break
              } if (CC)
              for (; aC > 0 && this.buffer[aC - 2] > lC;) this.buffer[aC] = this.buffer[aC - 4], this.buffer[aC + 1] = this.buffer[aC - 3], this.buffer[aC + 2] = this.buffer[aC - 2], this.buffer[aC + 3] = this.buffer[aC - 1], aC -= 4, oC > 4 && (oC -= 4)
          }
          this.buffer[aC] = CC, this.buffer[aC + 1] = DC, this.buffer[aC + 2] = lC, this.buffer[aC + 3] = oC
        } else this.buffer.push(CC, DC, lC, oC)
      }
      shift(CC, DC, lC, oC) {
        if (131072 & CC) this.pushState(65535 & CC, this.pos);
        else if (0 == (262144 & CC)) {
          let aC = CC,
            {
              parser: PC
            } = this.p;
          this.pos = oC;
          let AC = PC.stateFlag(aC, 1);
          !AC && (oC > lC || DC <= PC.maxNode) && (this.reducePos = oC), this.pushState(aC, AC ? lC : Math.min(lC, this.reducePos)), this.shiftContext(DC, lC), DC <= PC.maxNode && this.buffer.push(DC, lC, oC, 4)
        } else this.pos = oC, this.shiftContext(DC, lC), DC <= this.p.parser.maxNode && this.buffer.push(DC, lC, oC, 4)
      }
      apply(CC, DC, lC, oC) {
        65536 & CC ? this.reduce(CC) : this.shift(CC, DC, lC, oC)
      }
      useNode(CC, DC) {
        let lC = this.p.reused.length - 1;
        (lC < 0 || this.p.reused[lC] != CC) && (this.p.reused.push(CC), lC++);
        let oC = this.pos;
        this.reducePos = this.pos = oC + CC.length, this.pushState(DC, oC), this.buffer.push(lC, oC, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, CC, this, this.p.stream.reset(this.pos - CC.length)))
      }
      split() {
        let CC = this,
          DC = CC.buffer.length;
        for (; DC > 0 && CC.buffer[DC - 2] > CC.reducePos;) DC -= 4;
        let lC = CC.buffer.slice(DC),
          oC = CC.bufferBase + DC;
        for (; CC && oC == CC.bufferBase;) CC = CC.parent;
        return new aC(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, lC, oC, this.curContext, this.lookAhead, CC)
      }
      recoverByDelete(CC, DC) {
        let lC = CC <= this.p.parser.maxNode;
        lC && this.storeNode(CC, this.pos, DC, 4), this.storeNode(0, this.pos, DC, lC ? 8 : 4), this.pos = this.reducePos = DC, this.score -= 190
      }
      canShift(CC) {
        for (let DC = new AC(this);;) {
          let lC = this.p.parser.stateSlot(DC.state, 4) || this.p.parser.hasAction(DC.state, CC);
          if (0 == lC) return !1;
          if (0 == (65536 & lC)) return !0;
          DC.reduce(lC)
        }
      }
      recoverByInsert(CC) {
        if (this.stack.length >= 300) return [];
        let DC = this.p.parser.nextStates(this.state);
        if (DC.length > 8 || this.stack.length >= 120) {
          let lC = [];
          for (let oC, aC = 0; aC < DC.length; aC += 2)(oC = DC[aC + 1]) != this.state && this.p.parser.hasAction(oC, CC) && lC.push(DC[aC], oC);
          if (this.stack.length < 120)
            for (let CC = 0; lC.length < 8 && CC < DC.length; CC += 2) {
              let oC = DC[CC + 1];
              lC.some(((CC, DC) => 1 & DC && CC == oC)) || lC.push(DC[CC], oC)
            }
          DC = lC
        }
        let lC = [];
        for (let oC = 0; oC < DC.length && lC.length < 4; oC += 2) {
          let CC = DC[oC + 1];
          if (CC == this.state) continue;
          let aC = this.split();
          aC.pushState(CC, this.pos), aC.storeNode(0, aC.pos, aC.pos, 4, !0), aC.shiftContext(DC[oC], this.pos), aC.reducePos = this.pos, aC.score -= 200, lC.push(aC)
        }
        return lC
      }
      forceReduce() {
        let {
          parser: CC
        } = this.p, DC = CC.stateSlot(this.state, 5);
        if (0 == (65536 & DC)) return !1;
        if (!CC.validAction(this.state, DC)) {
          let lC = DC >> 19,
            oC = 65535 & DC,
            aC = this.stack.length - 3 * lC;
          if (aC < 0 || CC.getGoto(this.stack[aC], oC, !1) < 0) {
            let CC = this.findForcedReduction();
            if (null == CC) return !1;
            DC = CC
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(DC), !0
      }
      findForcedReduction() {
        let {
          parser: CC
        } = this.p, DC = [], lC = (oC, aC) => {
          if (!DC.includes(oC)) return DC.push(oC), CC.allActions(oC, (DC => {
            if (393216 & DC);
            else if (65536 & DC) {
              let lC = (DC >> 19) - aC;
              if (lC > 1) {
                let oC = 65535 & DC,
                  aC = this.stack.length - 3 * lC;
                if (aC >= 0 && CC.getGoto(this.stack[aC], oC, !1) >= 0) return lC << 19 | 65536 | oC
              }
            } else {
              let CC = lC(DC, aC + 1);
              if (null != CC) return CC
            }
          }))
        };
        return lC(this.state, 0)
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
          parser: CC
        } = this.p;
        return 65535 == CC.data[CC.stateSlot(this.state, 1)] && !CC.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(CC) {
        if (this.state != CC.state || this.stack.length != CC.stack.length) return !1;
        for (let DC = 0; DC < this.stack.length; DC += 3)
          if (this.stack[DC] != CC.stack[DC]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(CC) {
        return this.p.parser.dialect.flags[CC]
      }
      shiftContext(CC, DC) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, CC, this, this.p.stream.reset(DC)))
      }
      reduceContext(CC, DC) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, CC, this, this.p.stream.reset(DC)))
      }
      emitContext() {
        let CC = this.buffer.length - 1;
        (CC < 0 || -3 != this.buffer[CC]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let CC = this.buffer.length - 1;
        (CC < 0 || -4 != this.buffer[CC]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(CC) {
        if (CC != this.curContext.context) {
          let DC = new PC(this.curContext.tracker, CC);
          DC.hash != this.curContext.hash && this.emitContext(), this.curContext = DC
        }
      }
      setLookAhead(CC) {
        return !(CC <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = CC, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class PC {
      constructor(CC, DC) {
        this.tracker = CC, this.context = DC, this.hash = CC.strict ? CC.hash(DC) : 0
      }
    }
    class AC {
      constructor(CC) {
        this.start = CC, this.state = CC.state, this.stack = CC.stack, this.base = this.stack.length
      }
      reduce(CC) {
        let DC = 65535 & CC,
          lC = CC >> 19;
        0 == lC ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (lC - 1);
        let oC = this.start.p.parser.getGoto(this.stack[this.base - 3], DC, !0);
        this.state = oC
      }
    }
    class KC {
      constructor(CC, DC, lC) {
        this.stack = CC, this.pos = DC, this.index = lC, this.buffer = CC.buffer, 0 == this.index && this.maybeNext()
      }
      static create(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC.bufferBase + CC.buffer.length;
        return new KC(CC, DC, DC - CC.bufferBase)
      }
      maybeNext() {
        let CC = this.stack.parent;
        null != CC && (this.index = this.stack.bufferBase - CC.bufferBase, this.stack = CC, this.buffer = CC.buffer)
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
        return new KC(this.stack, this.pos, this.index)
      }
    }

    function LC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof CC) return CC;
      let lC = null;
      for (let oC = 0, aC = 0; oC < CC.length;) {
        let PC = 0;
        for (;;) {
          let DC = CC.charCodeAt(oC++),
            lC = !1;
          if (126 == DC) {
            PC = 65535;
            break
          }
          DC >= 92 && DC--, DC >= 34 && DC--;
          let aC = DC - 32;
          if (aC >= 46 && (aC -= 46, lC = !0), PC += aC, lC) break;
          PC *= 46
        }
        lC ? lC[aC++] = PC : lC = new DC(PC)
      }
      return lC
    }
    class vC {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const bC = new vC;
    class cC {
      constructor(CC, DC) {
        this.input = CC, this.Ey = DC, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = bC, this.rangeIndex = 0, this.pos = this.chunkPos = DC[0].from, this.range = DC[0], this.end = DC[DC.length - 1].to, this.readNext()
      }
      resolveOffset(CC, DC) {
        let lC = this.range,
          oC = this.rangeIndex,
          aC = this.pos + CC;
        for (; aC < lC.from;) {
          if (!oC) return null;
          let CC = this.Ey[--oC];
          aC -= lC.from - CC.to, lC = CC
        }
        for (; DC < 0 ? aC > lC.to : aC >= lC.to;) {
          if (oC == this.Ey.length - 1) return null;
          let CC = this.Ey[++oC];
          aC += CC.from - lC.to, lC = CC
        }
        return aC
      }
      clipPos(CC) {
        if (CC >= this.range.from && CC < this.range.to) return CC;
        for (let DC of this.Ey)
          if (DC.to > CC) return Math.max(CC, DC.from);
        return this.end
      }
      peek(CC) {
        let DC, lC, oC = this.chunkOff + CC;
        if (oC >= 0 && oC < this.chunk.length) DC = this.pos + CC, lC = this.chunk.charCodeAt(oC);
        else {
          let oC = this.resolveOffset(CC, 1);
          if (null == oC) return -1;
          if (DC = oC, DC >= this.chunk2Pos && DC < this.chunk2Pos + this.chunk2.length) lC = this.chunk2.charCodeAt(DC - this.chunk2Pos);
          else {
            let CC = this.rangeIndex,
              oC = this.range;
            for (; oC.to <= DC;) oC = this.Ey[++CC];
            this.chunk2 = this.input.chunk(this.chunk2Pos = DC), DC + this.chunk2.length > oC.to && (this.chunk2 = this.chunk2.slice(0, oC.to - DC)), lC = this.chunk2.charCodeAt(0)
          }
        }
        return DC >= this.token.lookAhead && (this.token.lookAhead = DC + 1), lC
      }
      acceptToken(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = DC ? this.resolveOffset(DC, -1) : this.pos;
        if (null == lC || lC < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = CC, this.token.end = lC
      }
      acceptTokenTo(CC, DC) {
        this.token.value = CC, this.token.end = DC
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: CC,
            chunkPos: DC
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = CC, this.chunk2Pos = DC, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let CC = this.input.chunk(this.pos),
            DC = this.pos + CC.length;
          this.chunk = DC > this.range.to ? CC.slice(0, this.range.to - this.pos) : CC, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += CC; this.pos + CC >= this.range.to;) {
          if (this.rangeIndex == this.Ey.length - 1) return this.setDone();
          CC -= this.range.to - this.pos, this.range = this.Ey[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += CC, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Ey[this.rangeIndex = this.Ey.length - 1], this.chunk = "", this.next = -1
      }
      reset(CC, DC) {
        if (DC ? (this.token = DC, DC.start = CC, DC.lookAhead = CC + 1, DC.value = DC.extended = -1) : this.token = bC, this.pos != CC) {
          if (this.pos = CC, CC == this.end) return this.setDone(), this;
          for (; CC < this.range.from;) this.range = this.Ey[--this.rangeIndex];
          for (; CC >= this.range.to;) this.range = this.Ey[++this.rangeIndex];
          CC >= this.chunkPos && CC < this.chunkPos + this.chunk.length ? this.chunkOff = CC - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(CC, DC) {
        if (CC >= this.chunkPos && DC <= this.chunkPos + this.chunk.length) return this.chunk.slice(CC - this.chunkPos, DC - this.chunkPos);
        if (CC >= this.chunk2Pos && DC <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(CC - this.chunk2Pos, DC - this.chunk2Pos);
        if (CC >= this.range.from && DC <= this.range.to) return this.input.read(CC, DC);
        let lC = "";
        for (let oC of this.Ey) {
          if (oC.from >= DC) break;
          oC.to > CC && (lC += this.input.read(Math.max(oC.from, CC), Math.min(oC.to, DC)))
        }
        return lC
      }
    }
    class hC {
      constructor(CC, DC) {
        this.data = CC, this.id = DC
      }
      token(CC, DC) {
        let {
          parser: lC
        } = DC.p;
        rC(this.data, CC, DC, this.id, lC.data, lC.tokenPrecTable)
      }
    }
    hC.prototype.contextual = hC.prototype.fallback = hC.prototype.extend = !1;
    class kC {
      constructor(CC, DC, lC) {
        this.precTable = DC, this.elseToken = lC, this.data = "string" == typeof CC ? LC(CC) : CC
      }
      token(CC, DC) {
        let lC = CC.pos,
          oC = 0;
        for (;;) {
          let lC = CC.next < 0,
            aC = CC.resolveOffset(1, 1);
          if (rC(this.data, CC, DC, 0, this.data, this.precTable), CC.token.value > -1) break;
          if (null == this.elseToken) return;
          if (lC || oC++, null == aC) break;
          CC.reset(aC, CC.token)
        }
        oC && (CC.reset(lC, CC.token), CC.acceptToken(this.elseToken, oC))
      }
    }
    kC.prototype.contextual = hC.prototype.fallback = hC.prototype.extend = !1;
    class QC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = CC, this.contextual = !!DC.contextual, this.fallback = !!DC.fallback, this.extend = !!DC.extend
      }
    }

    function rC(CC, DC, lC, oC, aC, PC) {
      let AC = 0,
        KC = 1 << oC,
        {
          dialect: LC
        } = lC.p.parser;
      CC: for (; 0 != (KC & CC[AC]);) {
        let lC = CC[AC + 1];
        for (let cC = AC + 3; cC < lC; cC += 2)
          if ((CC[cC + 1] & KC) > 0) {
            let lC = CC[cC];
            if (LC.allows(lC) && (-1 == DC.token.value || DC.token.value == lC || iC(lC, DC.token.value, aC, PC))) {
              DC.acceptToken(lC);
              break
            }
          } let oC = DC.next,
          vC = 0,
          bC = CC[AC + 2];
        if (!(DC.next < 0 && bC > vC && 65535 == CC[lC + 3 * bC - 3])) {
          for (; vC < bC;) {
            let aC = vC + bC >> 1,
              PC = lC + aC + (aC << 1),
              KC = CC[PC],
              LC = CC[PC + 1] || 65536;
            if (oC < KC) bC = aC;
            else {
              if (!(oC >= LC)) {
                AC = CC[PC + 2], DC.advance();
                continue CC
              }
              vC = aC + 1
            }
          }
          break
        }
        AC = CC[lC + 3 * bC - 1]
      }
    }

    function yC(CC, DC, lC) {
      for (let oC, aC = DC; 65535 != (oC = CC[aC]); aC++)
        if (oC == lC) return aC - DC;
      return -1
    }

    function iC(CC, DC, lC, oC) {
      let aC = yC(lC, oC, DC);
      return aC < 0 || yC(lC, oC, CC) < aC
    }
    const XC = "undefined" != typeof process && {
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
    let RC = null;

    function EC(CC, DC, lC) {
      let aC = CC.cursor(oC.f.IncludeAnonymous);
      for (aC.moveTo(DC);;)
        if (!(lC < 0 ? aC.childBefore(DC) : aC.childAfter(DC)))
          for (;;) {
            if ((lC < 0 ? aC.to < DC : aC.from > DC) && !aC.type.isError) return lC < 0 ? Math.max(0, Math.min(aC.to - 1, DC - 25)) : Math.min(CC.length, Math.max(aC.from + 1, DC + 25));
            if (lC < 0 ? aC.prevSibling() : aC.nextSibling()) break;
            if (!aC.parent()) return lC < 0 ? 0 : CC.length
          }
    }
    class xC {
      constructor(CC, DC) {
        this.fragments = CC, this.nodeSet = DC, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let CC = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (CC) {
          for (this.safeFrom = CC.openStart ? EC(CC.tree, CC.from + CC.offset, 1) - CC.offset : CC.from, this.safeTo = CC.openEnd ? EC(CC.tree, CC.to + CC.offset, -1) - CC.offset : CC.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(CC.tree), this.start.push(-CC.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(CC) {
        if (CC < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= CC;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let DC = this.trees.length - 1;
          if (DC < 0) return this.nextFragment(), null;
          let lC = this.trees[DC],
            aC = this.index[DC];
          if (aC == lC.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let PC = lC.children[aC],
            AC = this.start[DC] + lC.positions[aC];
          if (AC > CC) return this.nextStart = AC, null;
          if (PC instanceof oC.y) {
            if (AC == CC) {
              if (AC < this.safeFrom) return null;
              let CC = AC + PC.length;
              if (CC <= this.safeTo) {
                let DC = PC.prop(oC.j.lookAhead);
                if (!DC || CC + DC < this.fragment.to) return PC
              }
            }
            this.index[DC]++, AC + PC.length >= Math.max(this.safeFrom, CC) && (this.trees.push(PC), this.start.push(AC), this.index.push(0))
          } else this.index[DC]++, this.nextStart = AC + PC.length
        }
      }
    }
    class nC {
      constructor(CC, DC) {
        this.stream = DC, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = CC.tokenizers.map((CC => new vC))
      }
      getActions(CC) {
        let DC = 0,
          lC = null,
          {
            parser: oC
          } = CC.p,
          {
            tokenizers: aC
          } = oC,
          PC = oC.stateSlot(CC.state, 3),
          AC = CC.curContext ? CC.curContext.hash : 0,
          KC = 0;
        for (let LC = 0; LC < aC.length; LC++) {
          if (0 == (1 << LC & PC)) continue;
          let oC = aC[LC],
            vC = this.tokens[LC];
          if ((!lC || oC.fallback) && ((oC.contextual || vC.start != CC.pos || vC.mask != PC || vC.context != AC) && (this.updateCachedToken(vC, oC, CC), vC.mask = PC, vC.context = AC), vC.lookAhead > vC.end + 25 && (KC = Math.max(vC.lookAhead, KC)), 0 != vC.value)) {
            let aC = DC;
            if (vC.extended > -1 && (DC = this.addActions(CC, vC.extended, vC.end, DC)), DC = this.addActions(CC, vC.value, vC.end, DC), !oC.extend && (lC = vC, DC > aC)) break
          }
        }
        for (; this.actions.length > DC;) this.actions.pop();
        return KC && CC.setLookAhead(KC), lC || CC.pos != this.stream.end || (lC = new vC, lC.value = CC.p.parser.eofTerm, lC.start = lC.end = CC.pos, DC = this.addActions(CC, lC.value, lC.end, DC)), this.mainToken = lC, this.actions
      }
      getMainToken(CC) {
        if (this.mainToken) return this.mainToken;
        let DC = new vC,
          {
            pos: lC,
            p: oC
          } = CC;
        return DC.start = lC, DC.end = Math.min(lC + 1, oC.stream.end), DC.value = lC == oC.stream.end ? oC.parser.eofTerm : 0, DC
      }
      updateCachedToken(CC, DC, lC) {
        let oC = this.stream.clipPos(lC.pos);
        if (DC.token(this.stream.reset(oC, CC), lC), CC.value > -1) {
          let {
            parser: DC
          } = lC.p;
          for (let oC = 0; oC < DC.specialized.length; oC++)
            if (DC.specialized[oC] == CC.value) {
              let aC = DC.specializers[oC](this.stream.read(CC.start, CC.end), lC);
              if (aC >= 0 && lC.p.parser.dialect.allows(aC >> 1)) {
                0 == (1 & aC) ? CC.value = aC >> 1 : CC.extended = aC >> 1;
                break
              }
            }
        } else CC.value = 0, CC.end = this.stream.clipPos(oC + 1)
      }
      putAction(CC, DC, lC, oC) {
        for (let aC = 0; aC < oC; aC += 3)
          if (this.actions[aC] == CC) return oC;
        return this.actions[oC++] = CC, this.actions[oC++] = DC, this.actions[oC++] = lC, oC
      }
      addActions(CC, DC, lC, oC) {
        let {
          state: aC
        } = CC, {
          parser: PC
        } = CC.p, {
          data: AC
        } = PC;
        for (let KC = 0; KC < 2; KC++)
          for (let CC = PC.stateSlot(aC, KC ? 2 : 1);; CC += 3) {
            if (65535 == AC[CC]) {
              if (1 != AC[CC + 1]) {
                0 == oC && 2 == AC[CC + 1] && (oC = this.putAction(sC(AC, CC + 2), DC, lC, oC));
                break
              }
              CC = sC(AC, CC + 2)
            }
            AC[CC] == DC && (oC = this.putAction(sC(AC, CC + 1), DC, lC, oC))
          }
        return oC
      }
    }
    class wC {
      constructor(CC, DC, lC, oC) {
        this.parser = CC, this.input = DC, this.Ey = oC, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new cC(DC, oC), this.tokens = new nC(CC, this.stream), this.topTerm = CC.top[1];
        let {
          from: PC
        } = oC[0];
        this.stacks = [aC.start(this, CC.top[0], PC)], this.fragments = lC.length && this.stream.end - PC > 4 * CC.bufferLength ? new xC(lC, CC.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let CC, DC, lC = this.stacks,
          oC = this.minStackPos,
          aC = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == lC.length) {
          let [CC] = lC;
          for (; CC.forceReduce() && CC.stack.length && CC.stack[CC.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let PC = 0; PC < lC.length; PC++) {
          let AC = lC[PC];
          for (;;) {
            if (this.tokens.mainToken = null, AC.pos > oC) aC.push(AC);
            else {
              if (this.advanceStack(AC, aC, lC)) continue;
              {
                CC || (CC = [], DC = []), CC.push(AC);
                let lC = this.tokens.getMainToken(AC);
                DC.push(lC.value, lC.end)
              }
            }
            break
          }
        }
        if (!aC.length) {
          let DC = CC && function(CC) {
            let DC = null;
            for (let lC of CC) {
              let CC = lC.p.stoppedAt;
              (lC.pos == lC.p.stream.end || null != CC && lC.pos > CC) && lC.p.parser.stateFlag(lC.state, 2) && (!DC || DC.score < lC.score) && (DC = lC)
            }
            return DC
          }(CC);
          if (DC) return XC && console.log("Finish with " + this.stackID(DC)), this.stackToTree(DC);
          if (this.parser.strict) throw XC && CC && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + oC);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && CC) {
          let lC = null != this.stoppedAt && CC[0].pos > this.stoppedAt ? CC[0] : this.runRecovery(CC, DC, aC);
          if (lC) return XC && console.log("Force-finish " + this.stackID(lC)), this.stackToTree(lC.forceAll())
        }
        if (this.recovering) {
          let CC = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (aC.length > CC)
            for (aC.sort(((CC, DC) => DC.score - CC.score)); aC.length > CC;) aC.pop();
          aC.some((CC => CC.reducePos > oC)) && this.recovering--
        } else if (aC.length > 1) {
          CC: for (let CC = 0; CC < aC.length - 1; CC++) {
            let DC = aC[CC];
            for (let lC = CC + 1; lC < aC.length; lC++) {
              let oC = aC[lC];
              if (DC.sameState(oC) || DC.buffer.length > 500 && oC.buffer.length > 500) {
                if (!((DC.score - oC.score || DC.buffer.length - oC.buffer.length) > 0)) {
                  aC.splice(CC--, 1);
                  continue CC
                }
                aC.splice(lC--, 1)
              }
            }
          }
          aC.length > 12 && (aC.sort(((CC, DC) => DC.score - CC.score)), aC.splice(12, aC.length - 12))
        }
        this.minStackPos = aC[0].pos;
        for (let PC = 1; PC < aC.length; PC++) aC[PC].pos < this.minStackPos && (this.minStackPos = aC[PC].pos);
        return null
      }
      stopAt(CC) {
        if (null != this.stoppedAt && this.stoppedAt < CC) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = CC
      }
      advanceStack(CC, DC, lC) {
        let aC = CC.pos,
          {
            parser: PC
          } = this,
          AC = XC ? this.stackID(CC) + " -> " : "";
        if (null != this.stoppedAt && aC > this.stoppedAt) return CC.forceReduce() ? CC : null;
        if (this.fragments) {
          let DC = CC.curContext && CC.curContext.tracker.strict,
            lC = DC ? CC.curContext.hash : 0;
          for (let KC = this.fragments.nodeAt(aC); KC;) {
            let aC = this.parser.nodeSet.types[KC.type.id] == KC.type ? PC.getGoto(CC.state, KC.type.id) : -1;
            if (aC > -1 && KC.length && (!DC || (KC.prop(oC.j.contextHash) || 0) == lC)) return CC.useNode(KC, aC), XC && console.log(AC + this.stackID(CC) + ` (via reuse of ${PC.getName(KC.type.id)})`), !0;
            if (!(KC instanceof oC.y) || 0 == KC.children.length || KC.positions[0] > 0) break;
            let LC = KC.children[0];
            if (!(LC instanceof oC.y && 0 == KC.positions[0])) break;
            KC = LC
          }
        }
        let KC = PC.stateSlot(CC.state, 4);
        if (KC > 0) return CC.reduce(KC), XC && console.log(AC + this.stackID(CC) + ` (via always-reduce ${PC.getName(65535&KC)})`), !0;
        if (CC.stack.length >= 8400)
          for (; CC.stack.length > 6e3 && CC.forceReduce(););
        let LC = this.tokens.getActions(CC);
        for (let oC = 0; oC < LC.length;) {
          let KC = LC[oC++],
            vC = LC[oC++],
            bC = LC[oC++],
            cC = oC == LC.length || !lC,
            hC = cC ? CC : CC.split(),
            kC = this.tokens.mainToken;
          if (hC.apply(KC, vC, kC ? kC.start : hC.pos, bC), XC && console.log(AC + this.stackID(hC) + ` (via ${0==(65536&KC)?"shift":`reduce of ${PC.getName(65535&KC)}`} for ${PC.getName(vC)} @ ${aC}${hC==CC?"":", split"})`), cC) return !0;
          hC.pos > aC ? DC.push(hC) : lC.push(hC)
        }
        return !1
      }
      advanceFully(CC, DC) {
        let lC = CC.pos;
        for (;;) {
          if (!this.advanceStack(CC, null, null)) return !1;
          if (CC.pos > lC) return uC(CC, DC), !0
        }
      }
      runRecovery(CC, DC, lC) {
        let oC = null,
          aC = !1;
        for (let PC = 0; PC < CC.length; PC++) {
          let AC = CC[PC],
            KC = DC[PC << 1],
            LC = DC[1 + (PC << 1)],
            vC = XC ? this.stackID(AC) + " -> " : "";
          if (AC.deadEnd) {
            if (aC) continue;
            if (aC = !0, AC.restart(), XC && console.log(vC + this.stackID(AC) + " (restarted)"), this.advanceFully(AC, lC)) continue
          }
          let bC = AC.split(),
            cC = vC;
          for (let CC = 0; CC < 10 && bC.forceReduce(); CC++) {
            if (XC && console.log(cC + this.stackID(bC) + " (via force-reduce)"), this.advanceFully(bC, lC)) break;
            XC && (cC = this.stackID(bC) + " -> ")
          }
          for (let CC of AC.recoverByInsert(KC)) XC && console.log(vC + this.stackID(CC) + " (via recover-insert)"), this.advanceFully(CC, lC);
          this.stream.end > AC.pos ? (LC == AC.pos && (LC++, KC = 0), AC.recoverByDelete(KC, LC), XC && console.log(vC + this.stackID(AC) + ` (via recover-delete ${this.parser.getName(KC)})`), uC(AC, lC)) : (!oC || oC.score < bC.score) && (oC = bC)
        }
        return oC
      }
      stackToTree(CC) {
        return CC.close(), oC.y.build({
          buffer: KC.create(CC),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Ey[0].from,
          length: CC.pos - this.Ey[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(CC) {
        let DC = (RC || (RC = new WeakMap)).get(CC);
        return DC || RC.set(CC, DC = String.fromCodePoint(this.nextStackID++)), DC + CC
      }
    }

    function uC(CC, DC) {
      for (let lC = 0; lC < DC.length; lC++) {
        let oC = DC[lC];
        if (oC.pos == CC.pos && oC.sameState(CC)) return void(DC[lC].score < CC.score && (DC[lC] = CC))
      }
      DC.push(CC)
    }
    class jC {
      constructor(CC, DC, lC) {
        this.source = CC, this.flags = DC, this.disabled = lC
      }
      allows(CC) {
        return !this.disabled || 0 == this.disabled[CC]
      }
    }
    const SC = CC => CC;
    class BC extends oC.r {
      constructor(CC) {
        if (super(), this.wrappers = [], 14 != CC.version) throw new RangeError(`Parser version (${CC.version}) doesn't match runtime version (14)`);
        let DC = CC.nodeNames.split(" ");
        this.minRepeatTerm = DC.length;
        for (let oC = 0; oC < CC.repeatNodeCount; oC++) DC.push("");
        let lC = Object.keys(CC.topRules).map((DC => CC.topRules[DC][1])),
          aC = [];
        for (let oC = 0; oC < DC.length; oC++) aC.push([]);

        function PC(CC, DC, lC) {
          aC[CC].push([DC, DC.deserialize(String(lC))])
        }
        if (CC.nodeProps)
          for (let KC of CC.nodeProps) {
            let CC = KC[0];
            "string" == typeof CC && (CC = oC.j[CC]);
            for (let DC = 1; DC < KC.length;) {
              let lC = KC[DC++];
              if (lC >= 0) PC(lC, CC, KC[DC++]);
              else {
                let oC = KC[DC + -lC];
                for (let aC = -lC; aC > 0; aC--) PC(KC[DC++], CC, oC);
                DC++
              }
            }
          }
        this.nodeSet = new oC.k(DC.map(((DC, PC) => oC.m.define({
          name: PC >= this.minRepeatTerm ? void 0 : DC,
          id: PC,
          props: aC[PC],
          top: lC.indexOf(PC) > -1,
          error: 0 == PC,
          skipped: CC.skippedNodes && CC.skippedNodes.indexOf(PC) > -1
        })))), CC.propSources && (this.nodeSet = this.nodeSet.extend(...CC.propSources)), this.strict = !1, this.bufferLength = oC.e;
        let AC = LC(CC.tokenData);
        this.context = CC.context, this.specializerSpecs = CC.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let oC = 0; oC < this.specializerSpecs.length; oC++) this.specialized[oC] = this.specializerSpecs[oC].term;
        this.specializers = this.specializerSpecs.map(ZC), this.states = LC(CC.states, Uint32Array), this.data = LC(CC.stateData), this.goto = LC(CC.goto), this.maxTerm = CC.maxTerm, this.tokenizers = CC.tokenizers.map((CC => "number" == typeof CC ? new hC(AC, CC) : CC)), this.topRules = CC.topRules, this.dialects = CC.dialects || {}, this.dynamicPrecedences = CC.dynamicPrecedences || null, this.tokenPrecTable = CC.tokenPrec, this.termNames = CC.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(CC, DC, lC) {
        let oC = new wC(this, CC, DC, lC);
        for (let aC of this.wrappers) oC = aC(oC, CC, DC, lC);
        return oC
      }
      getGoto(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = this.goto;
        if (DC >= oC[0]) return -1;
        for (let aC = oC[DC + 1];;) {
          let DC = oC[aC++],
            PC = 1 & DC,
            AC = oC[aC++];
          if (PC && lC) return AC;
          for (let lC = aC + (DC >> 1); aC < lC; aC++)
            if (oC[aC] == CC) return AC;
          if (PC) return -1
        }
      }
      hasAction(CC, DC) {
        let lC = this.data;
        for (let oC = 0; oC < 2; oC++)
          for (let aC, PC = this.stateSlot(CC, oC ? 2 : 1);; PC += 3) {
            if (65535 == (aC = lC[PC])) {
              if (1 != lC[PC + 1]) {
                if (2 == lC[PC + 1]) return sC(lC, PC + 2);
                break
              }
              aC = lC[PC = sC(lC, PC + 2)]
            }
            if (aC == DC || 0 == aC) return sC(lC, PC + 1)
          }
        return 0
      }
      stateSlot(CC, DC) {
        return this.states[6 * CC + DC]
      }
      stateFlag(CC, DC) {
        return (this.stateSlot(CC, 0) & DC) > 0
      }
      validAction(CC, DC) {
        return !!this.allActions(CC, (CC => CC == DC || null))
      }
      allActions(CC, DC) {
        let lC = this.stateSlot(CC, 4),
          oC = lC ? DC(lC) : void 0;
        for (let aC = this.stateSlot(CC, 1); null == oC; aC += 3) {
          if (65535 == this.data[aC]) {
            if (1 != this.data[aC + 1]) break;
            aC = sC(this.data, aC + 2)
          }
          oC = DC(sC(this.data, aC + 1))
        }
        return oC
      }
      nextStates(CC) {
        let DC = [];
        for (let lC = this.stateSlot(CC, 1);; lC += 3) {
          if (65535 == this.data[lC]) {
            if (1 != this.data[lC + 1]) break;
            lC = sC(this.data, lC + 2)
          }
          if (0 == (1 & this.data[lC + 2])) {
            let CC = this.data[lC + 1];
            DC.some(((DC, lC) => 1 & lC && DC == CC)) || DC.push(this.data[lC], CC)
          }
        }
        return DC
      }
      configure(CC) {
        let DC = Object.assign(Object.create(BC.prototype), this);
        if (CC.props && (DC.nodeSet = this.nodeSet.extend(...CC.props)), CC.top) {
          let lC = this.topRules[CC.top];
          if (!lC) throw new RangeError(`Invalid top rule name ${CC.top}`);
          DC.top = lC
        }
        return CC.tokenizers && (DC.tokenizers = this.tokenizers.map((DC => {
          let lC = CC.tokenizers.find((CC => CC.from == DC));
          return lC ? lC.to : DC
        }))), CC.specializers && (DC.specializers = this.specializers.slice(), DC.specializerSpecs = this.specializerSpecs.map(((lC, oC) => {
          let aC = CC.specializers.find((CC => CC.from == lC.external));
          if (!aC) return lC;
          let PC = Object.assign(Object.assign({}, lC), {
            external: aC.to
          });
          return DC.specializers[oC] = ZC(PC), PC
        }))), CC.contextTracker && (DC.context = CC.contextTracker), CC.dialect && (DC.dialect = this.parseDialect(CC.dialect)), null != CC.strict && (DC.strict = CC.strict), CC.wrap && (DC.wrappers = DC.wrappers.concat(CC.wrap)), null != CC.bufferLength && (DC.bufferLength = CC.bufferLength), DC
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(CC) {
        return this.termNames ? this.termNames[CC] : String(CC <= this.maxNode && this.nodeSet.types[CC].name || CC)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(CC) {
        let DC = this.dynamicPrecedences;
        return null == DC ? 0 : DC[CC] || 0
      }
      parseDialect(CC) {
        let DC = Object.keys(this.dialects),
          lC = DC.map((() => !1));
        if (CC)
          for (let aC of CC.split(" ")) {
            let CC = DC.indexOf(aC);
            CC >= 0 && (lC[CC] = !0)
          }
        let oC = null;
        for (let aC = 0; aC < DC.length; aC++)
          if (!lC[aC])
            for (let CC, lC = this.dialects[DC[aC]]; 65535 != (CC = this.data[lC++]);)(oC || (oC = new Uint8Array(this.maxTerm + 1)))[CC] = 1;
        return new jC(CC, lC, oC)
      }
      static deserialize(CC) {
        return new BC(CC)
      }
    }

    function sC(CC, DC) {
      return CC[DC] | CC[DC + 1] << 16
    }

    function ZC(CC) {
      if (CC.external) {
        let DC = CC.extend ? 1 : 0;
        return (lC, oC) => CC.external(lC, oC) << 1 | DC
      }
      return CC.get
    }
    var UC = lC(54227);
    const TC = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      dC = new class {
        constructor(CC) {
          this.start = CC.start, this.shift = CC.shift || SC, this.reduce = CC.reduce || SC, this.reuse = CC.reuse || SC, this.hash = CC.hash || (() => 0), this.strict = !1 !== CC.strict
        }
      }({
        start: !1,
        shift: (CC, DC) => 5 == DC || 6 == DC || 320 == DC ? CC : 321 == DC,
        strict: !1
      }),
      MC = new QC(((CC, DC) => {
        let {
          next: lC
        } = CC;
        (125 == lC || -1 == lC || DC.context) && CC.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      IC = new QC(((CC, DC) => {
        let lC, {
          next: oC
        } = CC;
        TC.indexOf(oC) > -1 || (47 != oC || 47 != (lC = CC.peek(1)) && 42 != lC) && (125 == oC || 59 == oC || -1 == oC || DC.context || CC.acceptToken(316))
      }), {
        contextual: !0
      }),
      eC = new QC(((CC, DC) => {
        91 != CC.next || DC.context || CC.acceptToken(317)
      }), {
        contextual: !0
      }),
      qC = new QC(((CC, DC) => {
        let {
          next: lC
        } = CC;
        if (43 == lC || 45 == lC) {
          if (CC.advance(), lC == CC.next) {
            CC.advance();
            let lC = !DC.context && DC.canShift(1);
            CC.acceptToken(lC ? 1 : 2)
          }
        } else 63 == lC && 46 == CC.peek(1) && (CC.advance(), CC.advance(), (CC.next < 48 || CC.next > 57) && CC.acceptToken(3))
      }), {
        contextual: !0
      });

    function tC(CC, DC) {
      return CC >= 65 && CC <= 90 || CC >= 97 && CC <= 122 || 95 == CC || CC >= 192 || !DC && CC >= 48 && CC <= 57
    }
    const FC = new QC(((CC, DC) => {
        if (60 != CC.next || !DC.dialectEnabled(0)) return;
        if (CC.advance(), 47 == CC.next) return;
        let lC = 0;
        for (; TC.indexOf(CC.next) > -1;) CC.advance(), lC++;
        if (tC(CC.next, !0)) {
          for (CC.advance(), lC++; tC(CC.next, !1);) CC.advance(), lC++;
          for (; TC.indexOf(CC.next) > -1;) CC.advance(), lC++;
          if (44 == CC.next) return;
          for (let DC = 0;; DC++) {
            if (7 == DC) {
              if (!tC(CC.next, !0)) return;
              break
            }
            if (CC.next != "extends".charCodeAt(DC)) break;
            CC.advance(), lC++
          }
        }
        CC.acceptToken(4, -lC)
      })),
      JC = (0, UC.g)({
        "get set async static": UC.m.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": UC.m.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": UC.m.operatorKeyword,
        "let var const using function class extends": UC.m.definitionKeyword,
        "import export from": UC.m.moduleKeyword,
        "with debugger new": UC.m.keyword,
        TemplateString: UC.m.special(UC.m.string),
        super: UC.m.atom,
        BooleanLiteral: UC.m.bool,
        this: UC.m.self,
        null: UC.m.null,
        Star: UC.m.modifier,
        VariableName: UC.m.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": UC.m.function(UC.m.variableName),
        VariableDefinition: UC.m.definition(UC.m.variableName),
        Label: UC.m.labelName,
        PropertyName: UC.m.propertyName,
        PrivatePropertyName: UC.m.special(UC.m.propertyName),
        "CallExpression/MemberExpression/PropertyName": UC.m.function(UC.m.propertyName),
        "FunctionDeclaration/VariableDefinition": UC.m.function(UC.m.definition(UC.m.variableName)),
        "ClassDeclaration/VariableDefinition": UC.m.definition(UC.m.className),
        "NewExpression/VariableName": UC.m.className,
        PropertyDefinition: UC.m.definition(UC.m.propertyName),
        PrivatePropertyDefinition: UC.m.definition(UC.m.special(UC.m.propertyName)),
        UpdateOp: UC.m.updateOperator,
        "LineComment Hashbang": UC.m.lineComment,
        BlockComment: UC.m.blockComment,
        Number: UC.m.number,
        String: UC.m.string,
        Escape: UC.m.escape,
        ArithOp: UC.m.arithmeticOperator,
        LogicOp: UC.m.logicOperator,
        BitOp: UC.m.bitwiseOperator,
        CompareOp: UC.m.compareOperator,
        RegExp: UC.m.regexp,
        Equals: UC.m.definitionOperator,
        Arrow: UC.m.function(UC.m.punctuation),
        ": Spread": UC.m.punctuation,
        "( )": UC.m.paren,
        "[ ]": UC.m.squareBracket,
        "{ }": UC.m.brace,
        "InterpolationStart InterpolationEnd": UC.m.special(UC.m.brace),
        ".": UC.m.derefOperator,
        ", ;": UC.m.separator,
        "@": UC.m.meta,
        TypeName: UC.m.typeName,
        TypeDefinition: UC.m.definition(UC.m.typeName),
        "type enum interface implements namespace module declare": UC.m.definitionKeyword,
        "abstract global Privacy readonly override": UC.m.modifier,
        "is keyof unique infer asserts": UC.m.operatorKeyword,
        JSXAttributeValue: UC.m.attributeValue,
        JSXText: UC.m.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": UC.m.angleBracket,
        "JSXIdentifier JSXNameSpacedName": UC.m.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": UC.m.attributeName,
        "JSXBuiltin/JSXIdentifier": UC.m.standard(UC.m.tagName)
      }),
      OC = {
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
      VC = {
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
      HC = {
        __proto__: null,
        "<": 193
      },
      WC = BC.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: dC,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [JC],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [IC, eC, qC, FC, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, MC, new kC("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new kC("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: CC => OC[CC] || -1
        }, {
          term: 343,
          get: CC => VC[CC] || -1
        }, {
          term: 95,
          get: CC => HC[CC] || -1
        }],
        tokenPrec: 15201
      });
    var mC = lC(54214),
      fC = lC(54195),
      GC = lC(54200),
      gC = lC(54187);
    const zC = [(0, gC.k)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, gC.k)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, gC.k)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, gC.k)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, gC.k)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, gC.k)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, gC.k)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, gC.k)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, gC.k)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, gC.k)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, gC.k)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      YC = zC.concat([(0, gC.k)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, gC.k)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, gC.k)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      NC = new oC.o,
      pC = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function CD(CC) {
      return (DC, lC) => {
        let oC = DC.node.getChild("VariableDefinition");
        return oC && lC(oC, CC), !0
      }
    }
    const DD = ["FunctionDeclaration"],
      lD = {
        FunctionDeclaration: CD("function"),
        ClassDeclaration: CD("class"),
        ClassExpression: () => !0,
        EnumDeclaration: CD("constant"),
        TypeAliasDeclaration: CD("type"),
        NamespaceDeclaration: CD("namespace"),
        VariableDefinition(CC, DC) {
          CC.matchContext(DD) || DC(CC, "variable")
        },
        TypeDefinition(CC, DC) {
          DC(CC, "type")
        },
        __proto__: null
      };

    function oD(CC, DC) {
      let lC = NC.get(DC);
      if (lC) return lC;
      let aC = [],
        PC = !0;

      function AC(DC, lC) {
        let oC = CC.sliceString(DC.from, DC.to);
        aC.push({
          label: oC,
          type: lC
        })
      }
      return DC.cursor(oC.f.IncludeAnonymous).iterate((DC => {
        if (PC) PC = !1;
        else if (DC.name) {
          let CC = lD[DC.name];
          if (CC && CC(DC, AC) || pC.has(DC.name)) return !1
        } else if (DC.to - DC.from > 8192) {
          for (let lC of oD(CC, DC.node)) aC.push(lC);
          return !1
        }
      })), NC.set(DC, aC), aC
    }
    const aD = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      PD = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function AD(CC) {
      let DC = (0, mC.jb)(CC.state).resolveInner(CC.pos, -1);
      if (PD.indexOf(DC.name) > -1) return null;
      let lC = "VariableName" == DC.name || DC.to - DC.from < 20 && aD.test(CC.state.sliceDoc(DC.from, DC.to));
      if (!lC && !CC.explicit) return null;
      let oC = [];
      for (let aC = DC; aC; aC = aC.parent) pC.has(aC.name) && (oC = oC.concat(oD(CC.state.doc, aC)));
      return {
        options: oC,
        from: lC ? DC.from : CC.pos,
        validFor: aD
      }
    }
    const KD = mC.i.define({
        name: "javascript",
        parser: WC.configure({
          props: [mC.T.add({
            IfStatement: (0, mC.q)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, mC.q)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: mC.D,
            SwitchBody: CC => {
              let DC = CC.textAfter,
                lC = /^\s*\}/.test(DC),
                oC = /^\s*(case|default)\b/.test(DC);
              return CC.baseIndent + (lC ? 0 : oC ? 1 : 2) * CC.unit
            },
            Block: (0, mC.A)({
              closing: "}"
            }),
            ArrowFunction: CC => CC.baseIndent + CC.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, mC.q)({
              except: /^\s*{/
            }),
            JSXElement(CC) {
              let DC = /^\s*<\//.test(CC.textAfter);
              return CC.lineIndent(CC.node.from) + (DC ? 0 : CC.unit)
            },
            JSXEscape(CC) {
              let DC = /\s*\}/.test(CC.textAfter);
              return CC.lineIndent(CC.node.from) + (DC ? 0 : CC.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": CC => CC.column(CC.node.from) + CC.unit
          }), mC.L.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": mC.H,
            BlockComment: CC => ({
              from: CC.from + 2,
              to: CC.to - 2
            }),
            JSXElement(CC) {
              let DC = CC.firstChild;
              if (!DC || "JSXSelfClosingTag" == DC.name) return null;
              let lC = CC.lastChild;
              return {
                from: DC.to,
                to: lC.type.isError ? CC.to : lC.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(CC) {
              var DC;
              let lC = null === (DC = CC.firstChild) || void 0 === DC ? void 0 : DC.nextSibling,
                oC = CC.lastChild;
              return !lC || lC.type.isError ? null : {
                from: lC.to,
                to: oC.type.isError ? CC.to : oC.from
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
      LD = {
        test: CC => /^JSX/.test(CC.name),
        facet: (0, mC.y)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      vD = KD.configure({
        dialect: "ts"
      }, "typescript"),
      bD = KD.configure({
        dialect: "jsx",
        props: [mC.cb.add((CC => CC.isTop ? [LD] : void 0))]
      }),
      cD = KD.configure({
        dialect: "jsx ts",
        props: [mC.cb.add((CC => CC.isTop ? [LD] : void 0))]
      }, "typescript");
    let hD = CC => ({
      label: CC,
      type: "keyword"
    });
    const kD = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(hD),
      QD = kD.concat(["declare", "implements", "private", "protected", "public"].map(hD));

    function rD() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        DC = CC.jsx ? CC.typescript ? cD : bD : CC.typescript ? vD : KD,
        lC = CC.typescript ? YC.concat(QD) : zC.concat(kD);
      return new mC.l(DC, [KD.data.of({
        autocomplete: (0, gC.j)(PD, (0, gC.h)(lC))
      }), KD.data.of({
        autocomplete: AD
      }), CC.jsx ? XD : []])
    }

    function yD(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CC.length;
      for (let oC = null === DC || void 0 === DC ? void 0 : DC.firstChild; oC; oC = oC.nextSibling)
        if ("JSXIdentifier" == oC.name || "JSXBuiltin" == oC.name || "JSXNamespacedName" == oC.name || "JSXMemberExpression" == oC.name) return CC.sliceString(oC.from, Math.min(oC.to, lC));
      return ""
    }
    const iD = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      XD = GC.j.inputHandler.of(((CC, DC, lC, oC, aC) => {
        if ((iD ? CC.composing : CC.compositionStarted) || CC.state.readOnly || DC != lC || ">" != oC && "/" != oC || !KD.isActiveAt(CC.state, DC, -1)) return !1;
        let PC = aC(),
          {
            state: AC
          } = PC,
          KC = AC.changeByRange((CC => {
            var DC;
            let lC, {
                head: aC
              } = CC,
              PC = (0, mC.jb)(AC).resolveInner(aC - 1, -1);
            if ("JSXStartTag" == PC.name && (PC = PC.parent), AC.doc.sliceString(aC - 1, aC) != oC || "JSXAttributeValue" == PC.name && PC.to > aC);
            else {
              if (">" == oC && "JSXFragmentTag" == PC.name) return {
                range: CC,
                changes: {
                  from: aC,
                  insert: "</>"
                }
              };
              if ("/" == oC && "JSXStartCloseTag" == PC.name) {
                let CC = PC.parent,
                  oC = CC.parent;
                if (oC && CC.from == aC - 2 && ((lC = yD(AC.doc, oC.firstChild, aC)) || "JSXFragmentTag" == (null === (DC = oC.firstChild) || void 0 === DC ? void 0 : DC.name))) {
                  let CC = `${lC}>`;
                  return {
                    range: fC.j.cursor(aC + CC.length, -1),
                    changes: {
                      from: aC,
                      insert: CC
                    }
                  }
                }
              } else if (">" == oC) {
                let DC = function(CC) {
                  for (;;) {
                    if ("JSXOpenTag" == CC.name || "JSXSelfClosingTag" == CC.name || "JSXFragmentTag" == CC.name) return CC;
                    if ("JSXEscape" == CC.name || !CC.parent) return null;
                    CC = CC.parent
                  }
                }(PC);
                if (DC && "JSXOpenTag" == DC.name && !/^\/?>|^<\//.test(AC.doc.sliceString(aC, aC + 2)) && (lC = yD(AC.doc, DC, aC))) return {
                  range: CC,
                  changes: {
                    from: aC,
                    insert: `</${lC}>`
                  }
                }
              }
            }
            return {
              range: CC
            }
          }));
        return !KC.changes.empty && (CC.dispatch([PC, AC.update(KC, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  54214: (CC, DC, lC) => {
    lC.d(DC, {
      $: () => VD,
      A: () => OC,
      D: () => HC,
      E: () => XD,
      H: () => zC,
      K: () => vD,
      L: () => gC,
      M: () => iC,
      P: () => UC,
      R: () => dC,
      T: () => IC,
      U: () => fC,
      V: () => TC,
      Y: () => ZC,
      c: () => ED,
      cb: () => cC,
      f: () => MC,
      fb: () => uD,
      gb: () => yC,
      i: () => QC,
      jb: () => rC,
      l: () => BC,
      p: () => tD,
      q: () => WC,
      u: () => BD,
      y: () => bC
    });
    var oC, aC = lC(54221),
      PC = lC(54195),
      AC = lC(54200),
      KC = lC(54227),
      LC = lC(54203);
    const vC = new aC.j;

    function bC(CC) {
      return PC.n.define({
        combine: CC ? DC => DC.concat(CC) : void 0
      })
    }
    const cC = new aC.j;
    class hC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = CC, this.name = oC, PC.k.prototype.hasOwnProperty("tree") || Object.defineProperty(PC.k.prototype, "tree", {
          get() {
            return rC(this)
          }
        }), this.parser = DC, this.extension = [SC.of(this), PC.k.languageData.of(((CC, DC, lC) => {
          let oC = kC(CC, DC, lC),
            aC = oC.type.prop(vC);
          if (!aC) return [];
          let PC = CC.facet(aC),
            AC = oC.type.prop(cC);
          if (AC) {
            let aC = oC.resolve(DC - oC.from, lC);
            for (let DC of AC)
              if (DC.test(aC, CC)) {
                let lC = CC.facet(DC.facet);
                return "replace" == DC.type ? lC : lC.concat(PC)
              }
          }
          return PC
        }))].concat(lC)
      }
      isActiveAt(CC, DC) {
        return kC(CC, DC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(vC) == this.data
      }
      findRegions(CC) {
        let DC = CC.facet(SC);
        if ((null === DC || void 0 === DC ? void 0 : DC.data) == this.data) return [{
          from: 0,
          to: CC.doc.length
        }];
        if (!DC || !DC.allowsNesting) return [];
        let lC = [],
          oC = (CC, DC) => {
            if (CC.prop(vC) == this.data) return void lC.push({
              from: DC,
              to: DC + CC.length
            });
            let PC = CC.prop(aC.j.mounted);
            if (PC) {
              if (PC.tree.prop(vC) == this.data) {
                if (PC.overlay)
                  for (let CC of PC.overlay) lC.push({
                    from: CC.from + DC,
                    to: CC.to + DC
                  });
                else lC.push({
                  from: DC,
                  to: DC + CC.length
                });
                return
              }
              if (PC.overlay) {
                let CC = lC.length;
                if (oC(PC.tree, PC.overlay[0].from + DC), lC.length > CC) return
              }
            }
            for (let lC = 0; lC < CC.children.length; lC++) {
              let PC = CC.children[lC];
              PC instanceof aC.y && oC(PC, CC.positions[lC] + DC)
            }
          };
        return oC(rC(CC), 0), lC
      }
      get allowsNesting() {
        return !0
      }
    }

    function kC(CC, DC, lC) {
      let oC = CC.facet(SC),
        PC = rC(CC).topNode;
      if (!oC || oC.allowsNesting)
        for (let AC = PC; AC; AC = AC.enter(DC, lC, aC.f.ExcludeBuffers | aC.f.EnterBracketed)) AC.type.isTop && (PC = AC);
      return PC
    }
    hC.setState = PC.D.define();
    class QC extends hC {
      constructor(CC, DC, lC) {
        super(CC, DC, [], lC), this.parser = DC
      }
      static define(CC) {
        let DC = bC(CC.languageData);
        return new QC(DC, CC.parser.configure({
          props: [vC.add((CC => CC.isTop ? DC : void 0))]
        }), CC.name)
      }
      configure(CC, DC) {
        return new QC(this.data, this.parser.configure(CC), DC || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function rC(CC) {
      let DC = CC.field(hC.state, !1);
      return DC ? DC.tree : aC.y.empty
    }

    function yC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC.doc.length;
      var lC;
      return (null === (lC = CC.field(hC.state, !1)) || void 0 === lC ? void 0 : lC.context.isDone(DC)) || !1
    }

    function iC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC.viewport.to,
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        oC = function(CC, DC) {
          let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var oC;
          let aC = null === (oC = CC.field(hC.state, !1)) || void 0 === oC ? void 0 : oC.context;
          if (!aC) return null;
          let PC = aC.viewport;
          aC.updateViewport({
            from: 0,
            to: DC
          });
          let AC = aC.isDone(DC) || aC.work(lC, DC) ? aC.tree : null;
          return aC.updateViewport(PC), AC
        }(CC.state, DC, lC);
      return oC != rC(CC.state) && CC.dispatch({}), !!oC
    }
    class XC {
      constructor(CC) {
        this.doc = CC, this.cursorPos = 0, this.string = "", this.cursor = CC.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(CC) {
        return this.string = this.cursor.next(CC - this.cursorPos).value, this.cursorPos = CC + this.string.length, this.cursorPos - this.string.length
      }
      chunk(CC) {
        return this.syncTo(CC), this.string
      }
      get lineChunks() {
        return !0
      }
      read(CC, DC) {
        let lC = this.cursorPos - this.string.length;
        return CC < lC || DC >= this.cursorPos ? this.doc.sliceString(CC, DC) : this.string.slice(CC - lC, DC - lC)
      }
    }
    let RC = null;
    class EC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          oC = arguments.length > 3 ? arguments[3] : void 0,
          aC = arguments.length > 4 ? arguments[4] : void 0,
          PC = arguments.length > 5 ? arguments[5] : void 0,
          AC = arguments.length > 6 ? arguments[6] : void 0,
          KC = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = CC, this.state = DC, this.fragments = lC, this.tree = oC, this.treeLen = aC, this.viewport = PC, this.skipped = AC, this.scheduleOn = KC, this.parse = null, this.tempSkipped = []
      }
      static create(CC, DC, lC) {
        return new EC(CC, DC, [], aC.y.empty, 0, lC, [], null)
      }
      startParse() {
        return this.parser.startParse(new XC(this.state.doc), this.fragments)
      }
      work(CC, DC) {
        return null != DC && DC >= this.state.doc.length && (DC = void 0), this.tree != aC.y.empty && this.isDone(null !== DC && void 0 !== DC ? DC : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var lC;
          if ("number" == typeof CC) {
            let DC = Date.now() + CC;
            CC = () => Date.now() > DC
          }
          for (this.parse || (this.parse = this.startParse()), null != DC && (null == this.parse.stoppedAt || this.parse.stoppedAt > DC) && DC < this.state.doc.length && this.parse.stopAt(DC);;) {
            let oC = this.parse.advance();
            if (oC) {
              if (this.fragments = this.withoutTempSkipped(aC.u.addTree(oC, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (lC = this.parse.stoppedAt) && void 0 !== lC ? lC : this.state.doc.length, this.tree = oC, this.parse = null, !(this.treeLen < (null !== DC && void 0 !== DC ? DC : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (CC()) return !1
          }
        }))
      }
      takeTree() {
        let CC, DC;
        this.parse && (CC = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > CC) && this.parse.stopAt(CC), this.withContext((() => {
          for (; !(DC = this.parse.advance()););
        })), this.treeLen = CC, this.tree = DC, this.fragments = this.withoutTempSkipped(aC.u.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(CC) {
        let DC = RC;
        RC = this;
        try {
          return CC()
        } finally {
          RC = DC
        }
      }
      withoutTempSkipped(CC) {
        for (let DC; DC = this.tempSkipped.pop();) CC = xC(CC, DC.from, DC.to);
        return CC
      }
      changes(CC, DC) {
        let {
          fragments: lC,
          tree: oC,
          treeLen: PC,
          viewport: AC,
          skipped: KC
        } = this;
        if (this.takeTree(), !CC.empty) {
          let DC = [];
          if (CC.iterChangedRanges(((CC, lC, oC, aC) => DC.push({
              fromA: CC,
              toA: lC,
              fromB: oC,
              toB: aC
            }))), lC = aC.u.applyChanges(lC, DC), oC = aC.y.empty, PC = 0, AC = {
              from: CC.mapPos(AC.from, -1),
              to: CC.mapPos(AC.to, 1)
            }, this.skipped.length) {
            KC = [];
            for (let DC of this.skipped) {
              let lC = CC.mapPos(DC.from, 1),
                oC = CC.mapPos(DC.to, -1);
              lC < oC && KC.push({
                from: lC,
                to: oC
              })
            }
          }
        }
        return new EC(this.parser, DC, lC, oC, PC, AC, KC, this.scheduleOn)
      }
      updateViewport(CC) {
        if (this.viewport.from == CC.from && this.viewport.to == CC.to) return !1;
        this.viewport = CC;
        let DC = this.skipped.length;
        for (let lC = 0; lC < this.skipped.length; lC++) {
          let {
            from: DC,
            to: oC
          } = this.skipped[lC];
          DC < CC.to && oC > CC.from && (this.fragments = xC(this.fragments, DC, oC), this.skipped.splice(lC--, 1))
        }
        return !(this.skipped.length >= DC) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(CC, DC) {
        this.skipped.push({
          from: CC,
          to: DC
        })
      }
      static getSkippingParser(CC) {
        return new class extends aC.r {
          createParse(DC, lC, oC) {
            let PC = oC[0].from,
              AC = oC[oC.length - 1].to;
            return {
              parsedPos: PC,
              advance() {
                let DC = RC;
                if (DC) {
                  for (let CC of oC) DC.tempSkipped.push(CC);
                  CC && (DC.scheduleOn = DC.scheduleOn ? Promise.all([DC.scheduleOn, CC]) : CC)
                }
                return this.parsedPos = AC, new aC.y(aC.m.none, [], [], AC - PC)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(CC) {
        CC = Math.min(CC, this.state.doc.length);
        let DC = this.fragments;
        return this.treeLen >= CC && DC.length && 0 == DC[0].from && DC[0].to >= CC
      }
      static get() {
        return RC
      }
    }

    function xC(CC, DC, lC) {
      return aC.u.applyChanges(CC, [{
        fromA: DC,
        toA: lC,
        fromB: DC,
        toB: lC
      }])
    }
    class nC {
      constructor(CC) {
        this.context = CC, this.tree = CC.tree
      }
      apply(CC) {
        if (!CC.docChanged && this.tree == this.context.tree) return this;
        let DC = this.context.changes(CC.changes, CC.state),
          lC = this.context.treeLen == CC.startState.doc.length ? void 0 : Math.max(CC.changes.mapPos(this.context.treeLen), DC.viewport.to);
        return DC.work(20, lC) || DC.takeTree(), new nC(DC)
      }
      static init(CC) {
        let DC = Math.min(3e3, CC.doc.length),
          lC = EC.create(CC.facet(SC).parser, CC, {
            from: 0,
            to: DC
          });
        return lC.work(20, DC) || lC.takeTree(), new nC(lC)
      }
    }
    hC.state = PC.G.define({
      create: nC.init,
      update(CC, DC) {
        for (let lC of DC.effects)
          if (lC.is(hC.setState)) return lC.value;
        return DC.startState.facet(SC) != DC.state.facet(SC) ? nC.init(DC.state) : CC.apply(DC)
      }
    });
    let wC = CC => {
      let DC = setTimeout((() => CC()), 500);
      return () => clearTimeout(DC)
    };
    "undefined" != typeof requestIdleCallback && (wC = CC => {
      let DC = -1,
        lC = setTimeout((() => {
          DC = requestIdleCallback(CC, {
            timeout: 400
          })
        }), 100);
      return () => DC < 0 ? clearTimeout(lC) : cancelIdleCallback(DC)
    });
    const uC = "undefined" != typeof navigator && (null === (oC = navigator.scheduling) || void 0 === oC ? void 0 : oC.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      jC = AC.q.fromClass(class {
        constructor(CC) {
          this.view = CC, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(CC) {
          let DC = this.view.state.field(hC.state).context;
          (DC.updateViewport(CC.view.viewport) || this.view.viewport.to > DC.treeLen) && this.scheduleWork(), (CC.docChanged || CC.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(DC)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: CC
          } = this.view, DC = CC.field(hC.state);
          DC.tree == DC.context.tree && DC.context.isDone(CC.doc.length) || (this.working = wC(this.work))
        }
        work(CC) {
          this.working = null;
          let DC = Date.now();
          if (this.chunkEnd < DC && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = DC + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: lC,
            viewport: {
              to: oC
            }
          } = this.view, aC = lC.field(hC.state);
          if (aC.tree == aC.context.tree && aC.context.isDone(oC + 1e5)) return;
          let PC = Date.now() + Math.min(this.chunkBudget, 100, CC && !uC ? Math.max(25, CC.timeRemaining() - 5) : 1e9),
            AC = aC.context.treeLen < oC && lC.doc.length > oC + 1e3,
            KC = aC.context.work((() => uC && uC() || Date.now() > PC), oC + (AC ? 0 : 1e5));
          this.chunkBudget -= Date.now() - DC, (KC || this.chunkBudget <= 0) && (aC.context.takeTree(), this.view.dispatch({
            effects: hC.setState.of(new nC(aC.context))
          })), this.chunkBudget > 0 && (!KC || AC) && this.scheduleWork(), this.checkAsyncSchedule(aC.context)
        }
        checkAsyncSchedule(CC) {
          CC.scheduleOn && (this.workScheduled++, CC.scheduleOn.then((() => this.scheduleWork())).catch((CC => (0, AC.bb)(this.view.state, CC))).then((() => this.workScheduled--)), CC.scheduleOn = null)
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
      SC = PC.n.define({
        combine: CC => CC.length ? CC[0] : null,
        enables: CC => [hC.state, jC, AC.j.contentAttributes.compute([CC], (DC => {
          let lC = DC.facet(CC);
          return lC && lC.name ? {
            "data-language": lC.name
          } : {}
        }))]
      });
    class BC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = CC, this.support = DC, this.extension = [CC, DC]
      }
    }
    const sC = PC.n.define(),
      ZC = PC.n.define({
        combine: CC => {
          if (!CC.length) return "  ";
          let DC = CC[0];
          if (!DC || /\S/.test(DC) || Array.from(DC).some((CC => CC != DC[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(CC[0]));
          return DC
        }
      });

    function UC(CC) {
      let DC = CC.facet(ZC);
      return 9 == DC.charCodeAt(0) ? CC.tabSize * DC.length : DC.length
    }

    function TC(CC, DC) {
      let lC = "",
        oC = CC.tabSize,
        aC = CC.facet(ZC)[0];
      if ("\t" == aC) {
        for (; DC >= oC;) lC += "\t", DC -= oC;
        aC = " "
      }
      for (let PC = 0; PC < DC; PC++) lC += aC;
      return lC
    }

    function dC(CC, DC) {
      CC instanceof PC.k && (CC = new MC(CC));
      for (let oC of CC.state.facet(sC)) {
        let lC = oC(CC, DC);
        if (void 0 !== lC) return lC
      }
      let lC = rC(CC.state);
      return lC.length >= DC ? function(CC, DC, lC) {
        let oC = DC.resolveStack(lC),
          aC = DC.resolveInner(lC, -1).resolve(lC, 0).enterUnfinishedNodesBefore(lC);
        if (aC != oC.node) {
          let CC = [];
          for (let DC = aC; DC && !(DC.from < oC.node.from || DC.to > oC.node.to || DC.from == oC.node.from && DC.type == oC.node.type); DC = DC.parent) CC.push(DC);
          for (let DC = CC.length - 1; DC >= 0; DC--) oC = {
            node: CC[DC],
            next: oC
          }
        }
        return eC(oC, CC, lC)
      }(CC, lC, DC) : null
    }
    class MC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = CC, this.options = DC, this.unit = UC(CC)
      }
      lineAt(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          lC = this.state.doc.lineAt(CC),
          {
            simulateBreak: oC,
            simulateDoubleBreak: aC
          } = this.options;
        return null != oC && oC >= lC.from && oC <= lC.to ? aC && oC == CC ? {
          text: "",
          from: CC
        } : (DC < 0 ? oC < CC : oC <= CC) ? {
          text: lC.text.slice(oC - lC.from),
          from: oC
        } : {
          text: lC.text.slice(0, oC - lC.from),
          from: lC.from
        } : lC
      }
      textAfterPos(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && CC == this.options.simulateBreak) return "";
        let {
          text: lC,
          from: oC
        } = this.lineAt(CC, DC);
        return lC.slice(CC - oC, Math.min(lC.length, CC + 100 - oC))
      }
      column(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: lC,
            from: oC
          } = this.lineAt(CC, DC),
          aC = this.countColumn(lC, CC - oC),
          PC = this.options.overrideIndentation ? this.options.overrideIndentation(oC) : -1;
        return PC > -1 && (aC += PC - this.countColumn(lC, lC.search(/\S|$/))), aC
      }
      countColumn(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC.length;
        return (0, PC.U)(CC, this.state.tabSize, DC)
      }
      lineIndent(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: lC,
            from: oC
          } = this.lineAt(CC, DC),
          aC = this.options.overrideIndentation;
        if (aC) {
          let CC = aC(oC);
          if (CC > -1) return CC
        }
        return this.countColumn(lC, lC.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const IC = new aC.j;

    function eC(CC, DC, lC) {
      for (let oC = CC; oC; oC = oC.next) {
        let CC = qC(oC.node);
        if (CC) return CC(FC.create(DC, lC, oC))
      }
      return 0
    }

    function qC(CC) {
      let DC = CC.type.prop(IC);
      if (DC) return DC;
      let lC, oC = CC.firstChild;
      if (oC && (lC = oC.type.prop(aC.j.closedBy))) {
        let DC = CC.lastChild,
          oC = DC && lC.indexOf(DC.name) > -1;
        return CC => VC(CC, !0, 1, void 0, oC && ! function(CC) {
          return CC.pos == CC.options.simulateBreak && CC.options.simulateDoubleBreak
        }(CC) ? DC.from : void 0)
      }
      return null == CC.parent ? tC : null
    }

    function tC() {
      return 0
    }
    class FC extends MC {
      constructor(CC, DC, lC) {
        super(CC.state, CC.options), this.base = CC, this.pos = DC, this.context = lC
      }
      get node() {
        return this.context.node
      }
      static create(CC, DC, lC) {
        return new FC(CC, DC, lC)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(CC) {
        let DC = this.state.doc.lineAt(CC.from);
        for (;;) {
          let lC = CC.resolve(DC.from);
          for (; lC.parent && lC.parent.from == lC.from;) lC = lC.parent;
          if (JC(lC, CC)) break;
          DC = this.state.doc.lineAt(lC.from)
        }
        return this.lineIndent(DC.from)
      }
      continue () {
        return eC(this.context.next, this.base, this.pos)
      }
    }

    function JC(CC, DC) {
      for (let lC = DC; lC; lC = lC.parent)
        if (CC == lC) return !0;
      return !1
    }

    function OC(CC) {
      let {
        closing: DC,
        align: lC = !0,
        units: oC = 1
      } = CC;
      return CC => VC(CC, lC, oC, DC)
    }

    function VC(CC, DC, lC, oC, aC) {
      let PC = CC.textAfter,
        AC = PC.match(/^\s*/)[0].length,
        KC = oC && PC.slice(AC, AC + oC.length) == oC || aC == CC.pos + AC,
        LC = DC ? function(CC) {
          let DC = CC.node,
            lC = DC.childAfter(DC.from),
            oC = DC.lastChild;
          if (!lC) return null;
          let aC = CC.options.simulateBreak,
            PC = CC.state.doc.lineAt(lC.from),
            AC = null == aC || aC <= PC.from ? PC.to : Math.min(PC.to, aC);
          for (let KC = lC.to;;) {
            let CC = DC.childAfter(KC);
            if (!CC || CC == oC) return null;
            if (!CC.type.isSkipped) {
              if (CC.from >= AC) return null;
              let DC = /^ */.exec(PC.text.slice(lC.to - PC.from))[0].length;
              return {
                from: lC.from,
                to: lC.to + DC
              }
            }
            KC = CC.to
          }
        }(CC) : null;
      return LC ? KC ? CC.column(LC.from) : CC.column(LC.to) : CC.baseIndent + (KC ? 0 : CC.unit * lC)
    }
    const HC = CC => CC.baseIndent;

    function WC() {
      let {
        except: CC,
        units: DC = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return lC => {
        let oC = CC && CC.test(lC.textAfter);
        return lC.baseIndent + (oC ? 0 : DC * lC.unit)
      }
    }
    const mC = 200;

    function fC() {
      return PC.k.transactionFilter.of((CC => {
        if (!CC.docChanged || !CC.isUserEvent("input.type") && !CC.isUserEvent("input.complete")) return CC;
        let DC = CC.startState.languageDataAt("indentOnInput", CC.startState.selection.main.head);
        if (!DC.length) return CC;
        let lC = CC.newDoc,
          {
            head: oC
          } = CC.newSelection.main,
          aC = lC.lineAt(oC);
        if (oC > aC.from + mC) return CC;
        let PC = lC.sliceString(aC.from, oC);
        if (!DC.some((CC => CC.test(PC)))) return CC;
        let {
          state: AC
        } = CC, KC = -1, LC = [];
        for (let {
            head: vC
          }
          of AC.selection.Ey) {
          let CC = AC.doc.lineAt(vC);
          if (CC.from == KC) continue;
          KC = CC.from;
          let DC = dC(AC, CC.from);
          if (null == DC) continue;
          let lC = /^\s*/.exec(CC.text)[0],
            oC = TC(AC, DC);
          lC != oC && LC.push({
            from: CC.from,
            to: CC.from + lC.length,
            insert: oC
          })
        }
        return LC.length ? [CC, {
          changes: LC,
          sequential: !0
        }] : CC
      }))
    }
    const GC = PC.n.define(),
      gC = new aC.j;

    function zC(CC) {
      let DC = CC.firstChild,
        lC = CC.lastChild;
      return DC && DC.to < lC.from ? {
        from: DC.to,
        to: lC.type.isError ? CC.to : lC.from
      } : null
    }

    function YC(CC) {
      let DC = CC.lastChild;
      return DC && DC.to == CC.to && DC.type.isError
    }

    function NC(CC, DC, lC) {
      for (let oC of CC.facet(GC)) {
        let aC = oC(CC, DC, lC);
        if (aC) return aC
      }
      return function(CC, DC, lC) {
        let oC = rC(CC);
        if (oC.length < lC) return null;
        let aC = null;
        for (let PC = oC.resolveStack(lC, 1); PC; PC = PC.next) {
          let AC = PC.node;
          if (AC.to <= lC || AC.from > lC) continue;
          if (aC && AC.from < DC) break;
          let KC = AC.type.prop(gC);
          if (KC && (AC.to < oC.length - 50 || oC.length == CC.doc.length || !YC(AC))) {
            let oC = KC(AC, CC);
            oC && oC.from <= lC && oC.from >= DC && oC.to > lC && (aC = oC)
          }
        }
        return aC
      }(CC, DC, lC)
    }

    function pC(CC, DC) {
      let lC = DC.mapPos(CC.from, 1),
        oC = DC.mapPos(CC.to, -1);
      return lC >= oC ? void 0 : {
        from: lC,
        to: oC
      }
    }
    const CD = PC.D.define({
        map: pC
      }),
      DD = PC.D.define({
        map: pC
      });

    function lD(CC) {
      let DC = [];
      for (let {
          head: lC
        }
        of CC.state.selection.Ey) DC.some((CC => CC.from <= lC && CC.to >= lC)) || DC.push(CC.lineBlockAt(lC));
      return DC
    }
    const oD = PC.G.define({
      create: () => AC.d.none,
      update(CC, DC) {
        DC.isUserEvent("delete") && DC.changes.iterChangedRanges(((DC, lC) => CC = aD(CC, DC, lC))), CC = CC.map(DC.changes);
        for (let lC of DC.effects)
          if (lC.is(CD) && !AD(CC, lC.value.from, lC.value.to)) {
            let {
              preparePlaceholder: oC
            } = DC.state.facet(cD), aC = oC ? AC.d.replace({
              widget: new rD(oC(DC.state, lC.value))
            }) : QD;
            CC = CC.update({
              add: [aC.range(lC.value.from, lC.value.to)]
            })
          } else lC.is(DD) && (CC = CC.update({
            filter: (CC, DC) => lC.value.from != CC || lC.value.to != DC,
            filterFrom: lC.value.from,
            filterTo: lC.value.to
          }));
        return DC.selection && (CC = aD(CC, DC.selection.main.head)), CC
      },
      provide: CC => AC.j.Pl.from(CC),
      toJSON(CC, DC) {
        let lC = [];
        return CC.between(0, DC.doc.length, ((CC, DC) => {
          lC.push(CC, DC)
        })), lC
      },
      fromJSON(CC) {
        if (!Array.isArray(CC) || CC.length % 2) throw new RangeError("Invalid JSON for fold state");
        let DC = [];
        for (let lC = 0; lC < CC.length;) {
          let oC = CC[lC++],
            aC = CC[lC++];
          if ("number" != typeof oC || "number" != typeof aC) throw new RangeError("Invalid JSON for fold state");
          DC.push(QD.range(oC, aC))
        }
        return AC.d.set(DC, !0)
      }
    });

    function aD(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DC,
        oC = !1;
      return CC.between(DC, lC, ((CC, aC) => {
        CC < lC && aC > DC && (oC = !0)
      })), oC ? CC.update({
        filterFrom: DC,
        filterTo: lC,
        filter: (CC, oC) => CC >= lC || oC <= DC
      }) : CC
    }

    function PD(CC, DC, lC) {
      var oC;
      let aC = null;
      return null === (oC = CC.field(oD, !1)) || void 0 === oC || oC.between(DC, lC, ((CC, DC) => {
        (!aC || aC.from > CC) && (aC = {
          from: CC,
          to: DC
        })
      })), aC
    }

    function AD(CC, DC, lC) {
      let oC = !1;
      return CC.between(DC, DC, ((CC, aC) => {
        CC == DC && aC == lC && (oC = !0)
      })), oC
    }

    function KD(CC, DC) {
      return CC.field(oD, !1) ? DC : DC.concat(PC.D.appendConfig.of(hD()))
    }

    function LD(CC, DC) {
      let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        oC = CC.state.doc.lineAt(DC.from).number,
        aC = CC.state.doc.lineAt(DC.to).number;
      return AC.j.announce.of(`${CC.state.phrase(lC?"Folded lines":"Unfolded lines")} ${oC} ${CC.state.phrase("to")} ${aC}.`)
    }
    const vD = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: CC => {
          for (let DC of lD(CC)) {
            let lC = NC(CC.state, DC.from, DC.to);
            if (lC) return CC.dispatch({
              effects: KD(CC.state, [CD.of(lC), LD(CC, lC)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: CC => {
          if (!CC.state.field(oD, !1)) return !1;
          let DC = [];
          for (let lC of lD(CC)) {
            let oC = PD(CC.state, lC.from, lC.to);
            oC && DC.push(DD.of(oC), LD(CC, oC, !1))
          }
          return DC.length && CC.dispatch({
            effects: DC
          }), DC.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: CC => {
          let {
            state: DC
          } = CC, lC = [];
          for (let oC = 0; oC < DC.doc.length;) {
            let aC = CC.lineBlockAt(oC),
              PC = NC(DC, aC.from, aC.to);
            PC && lC.push(CD.of(PC)), oC = (PC ? CC.lineBlockAt(PC.to) : aC).to + 1
          }
          return lC.length && CC.dispatch({
            effects: KD(CC.state, lC)
          }), !!lC.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: CC => {
          let DC = CC.state.field(oD, !1);
          if (!DC || !DC.size) return !1;
          let lC = [];
          return DC.between(0, CC.state.doc.length, ((CC, DC) => {
            lC.push(DD.of({
              from: CC,
              to: DC
            }))
          })), CC.dispatch({
            effects: lC
          }), !0
        }
      }],
      bD = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      cD = PC.n.define({
        combine: CC => (0, PC.T)(CC, bD)
      });

    function hD(CC) {
      let DC = [oD, RD];
      return CC && DC.push(cD.of(CC)), DC
    }

    function kD(CC, DC) {
      let {
        state: lC
      } = CC, oC = lC.facet(cD), aC = DC => {
        let lC = CC.lineBlockAt(CC.posAtDOM(DC.target)),
          oC = PD(CC.state, lC.from, lC.to);
        oC && CC.dispatch({
          effects: DD.of(oC)
        }), DC.preventDefault()
      };
      if (oC.placeholderDOM) return oC.placeholderDOM(CC, aC, DC);
      let PC = document.createElement("span");
      return PC.textContent = oC.placeholderText, PC.setAttribute("aria-label", lC.phrase("folded code")), PC.title = lC.phrase("unfold"), PC.className = "cm-foldPlaceholder", PC.onclick = aC, PC
    }
    const QD = AC.d.replace({
      widget: new class extends AC.u {
        toDOM(CC) {
          return kD(CC, null)
        }
      }
    });
    class rD extends AC.u {
      constructor(CC) {
        super(), this.value = CC
      }
      eq(CC) {
        return this.value == CC.value
      }
      toDOM(CC) {
        return kD(CC, this.value)
      }
    }
    const yD = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class iD extends AC.m {
      constructor(CC, DC) {
        super(), this.config = CC, this.open = DC
      }
      eq(CC) {
        return this.config == CC.config && this.open == CC.open
      }
      toDOM(CC) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let DC = document.createElement("span");
        return DC.textContent = this.open ? this.config.openText : this.config.closedText, DC.title = CC.state.phrase(this.open ? "Fold line" : "Unfold line"), DC
      }
    }

    function XD() {
      let CC = {
          ...yD,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        DC = new iD(CC, !0),
        lC = new iD(CC, !1),
        oC = AC.q.fromClass(class {
          constructor(CC) {
            this.from = CC.viewport.from, this.markers = this.buildMarkers(CC)
          }
          update(DC) {
            (DC.docChanged || DC.viewportChanged || DC.startState.facet(SC) != DC.state.facet(SC) || DC.startState.field(oD, !1) != DC.state.field(oD, !1) || rC(DC.startState) != rC(DC.state) || CC.foldingChanged(DC)) && (this.markers = this.buildMarkers(DC.view))
          }
          buildMarkers(CC) {
            let oC = new PC.w;
            for (let aC of CC.viewportLineBlocks) {
              let PC = PD(CC.state, aC.from, aC.to) ? lC : NC(CC.state, aC.from, aC.to) ? DC : null;
              PC && oC.add(aC.from, aC.from, PC)
            }
            return oC.finish()
          }
        }),
        {
          domEventHandlers: aC
        } = CC;
      return [oC, (0, AC.H)({
        class: "cm-foldGutter",
        markers(CC) {
          var DC;
          return (null === (DC = CC.plugin(oC)) || void 0 === DC ? void 0 : DC.markers) || PC.z.empty
        },
        initialSpacer: () => new iD(CC, !1),
        domEventHandlers: {
          ...aC,
          click: (CC, DC, lC) => {
            if (aC.click && aC.click(CC, DC, lC)) return !0;
            let oC = PD(CC.state, DC.from, DC.to);
            if (oC) return CC.dispatch({
              effects: DD.of(oC)
            }), !0;
            let PC = NC(CC.state, DC.from, DC.to);
            return !!PC && (CC.dispatch({
              effects: CD.of(PC)
            }), !0)
          }
        }
      }), hD()]
    }
    const RD = AC.j.baseTheme({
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
    class ED {
      constructor(CC, DC) {
        let lC;

        function oC(CC) {
          let DC = LC.c.newName();
          return (lC || (lC = Object.create(null)))["." + DC] = CC, DC
        }
        this.specs = CC;
        const aC = "string" == typeof DC.all ? DC.all : DC.all ? oC(DC.all) : void 0,
          PC = DC.scope;
        this.scope = PC instanceof hC ? CC => CC.prop(vC) == PC.data : PC ? CC => CC == PC : void 0, this.style = (0, KC.k)(CC.map((CC => ({
          tag: CC.tag,
          class: CC.class || oC(Object.assign({}, CC, {
            tag: null
          }))
        }))), {
          all: aC
        }).style, this.module = lC ? new LC.c(lC) : null, this.themeType = DC.themeType
      }
      static define(CC, DC) {
        return new ED(CC, DC || {})
      }
    }
    const xD = PC.n.define(),
      nD = PC.n.define({
        combine: CC => CC.length ? [CC[0]] : null
      });

    function wD(CC) {
      let DC = CC.facet(xD);
      return DC.length ? DC : CC.facet(nD)
    }

    function uD(CC, DC) {
      let lC, oC = [SD];
      return CC instanceof ED && (CC.module && oC.push(AC.j.styleModule.of(CC.module)), lC = CC.themeType), (null === DC || void 0 === DC ? void 0 : DC.fallback) ? oC.push(nD.of(CC)) : lC ? oC.push(xD.computeN([AC.j.darkTheme], (DC => DC.facet(AC.j.darkTheme) == ("dark" == lC) ? [CC] : []))) : oC.push(xD.of(CC)), oC
    }
    class jD {
      constructor(CC) {
        this.markCache = Object.create(null), this.tree = rC(CC.state), this.Pl = this.buildDeco(CC, wD(CC.state)), this.decoratedTo = CC.viewport.to
      }
      update(CC) {
        let DC = rC(CC.state),
          lC = wD(CC.state),
          oC = lC != wD(CC.startState),
          {
            viewport: aC
          } = CC.view,
          PC = CC.changes.mapPos(this.decoratedTo, 1);
        DC.length < aC.to && !oC && DC.type == this.tree.type && PC >= aC.to ? (this.Pl = this.Pl.map(CC.changes), this.decoratedTo = PC) : (DC != this.tree || CC.viewportChanged || oC) && (this.tree = DC, this.Pl = this.buildDeco(CC.view, lC), this.decoratedTo = aC.to)
      }
      buildDeco(CC, DC) {
        if (!DC || !this.tree.length) return AC.d.none;
        let lC = new PC.w;
        for (let {
            from: oC,
            to: aC
          }
          of CC.xDC)(0, KC.c)(this.tree, DC, ((CC, DC, oC) => {
          lC.add(CC, DC, this.markCache[oC] || (this.markCache[oC] = AC.d.mark({
            class: oC
          })))
        }), oC, aC);
        return lC.finish()
      }
    }
    const SD = PC.u.high(AC.q.fromClass(jD, {
        Pl: CC => CC.Pl
      })),
      BD = ED.define([{
        tag: KC.m.meta,
        color: "#404740"
      }, {
        tag: KC.m.link,
        textDecoration: "underline"
      }, {
        tag: KC.m.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: KC.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: KC.m.strong,
        fontWeight: "bold"
      }, {
        tag: KC.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: KC.m.keyword,
        color: "#708"
      }, {
        tag: [KC.m.atom, KC.m.bool, KC.m.url, KC.m.contentSeparator, KC.m.labelName],
        color: "#219"
      }, {
        tag: [KC.m.literal, KC.m.inserted],
        color: "#164"
      }, {
        tag: [KC.m.string, KC.m.deleted],
        color: "#a11"
      }, {
        tag: [KC.m.regexp, KC.m.escape, KC.m.special(KC.m.string)],
        color: "#e40"
      }, {
        tag: KC.m.definition(KC.m.variableName),
        color: "#00f"
      }, {
        tag: KC.m.local(KC.m.variableName),
        color: "#30a"
      }, {
        tag: [KC.m.typeName, KC.m.namespace],
        color: "#085"
      }, {
        tag: KC.m.className,
        color: "#167"
      }, {
        tag: [KC.m.special(KC.m.variableName), KC.m.macroName],
        color: "#256"
      }, {
        tag: KC.m.definition(KC.m.propertyName),
        color: "#00c"
      }, {
        tag: KC.m.comment,
        color: "#940"
      }, {
        tag: KC.m.invalid,
        color: "#f00"
      }]),
      sD = AC.j.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      ZD = 1e4,
      UD = "()[]{}",
      TD = PC.n.define({
        combine: CC => (0, PC.T)(CC, {
          afterCursor: !0,
          brackets: UD,
          maxScanDistance: ZD,
          renderMatch: ID
        })
      }),
      dD = AC.d.mark({
        class: "cm-matchingBracket"
      }),
      MD = AC.d.mark({
        class: "cm-nonmatchingBracket"
      });

    function ID(CC) {
      let DC = [],
        lC = CC.matched ? dD : MD;
      return DC.push(lC.range(CC.start.from, CC.start.to)), CC.end && DC.push(lC.range(CC.end.from, CC.end.to)), DC
    }

    function eD(CC) {
      let DC = [],
        lC = CC.facet(TD);
      for (let oC of CC.selection.Ey) {
        if (!oC.empty) continue;
        let aC = VD(CC, oC.head, -1, lC) || oC.head > 0 && VD(CC, oC.head - 1, 1, lC) || lC.afterCursor && (VD(CC, oC.head, 1, lC) || oC.head < CC.doc.length && VD(CC, oC.head + 1, -1, lC));
        aC && (DC = DC.concat(lC.renderMatch(aC, CC)))
      }
      return AC.d.set(DC, !0)
    }
    const qD = [AC.q.fromClass(class {
      constructor(CC) {
        this.paused = !1, this.Pl = eD(CC.state)
      }
      update(CC) {
        (CC.docChanged || CC.selectionSet || this.paused) && (CC.view.composing ? (this.Pl = this.Pl.map(CC.changes), this.paused = !0) : (this.Pl = eD(CC.state), this.paused = !1))
      }
    }, {
      Pl: CC => CC.Pl
    }), sD];

    function tD() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [TD.of(CC), qD]
    }
    const FD = new aC.j;

    function JD(CC, DC, lC) {
      let oC = CC.prop(DC < 0 ? aC.j.openedBy : aC.j.closedBy);
      if (oC) return oC;
      if (1 == CC.name.length) {
        let oC = lC.indexOf(CC.name);
        if (oC > -1 && oC % 2 == (DC < 0 ? 1 : 0)) return [lC[oC + DC]]
      }
      return null
    }

    function OD(CC) {
      let DC = CC.type.prop(FD);
      return DC ? DC(CC.node) : CC
    }

    function VD(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        aC = oC.maxScanDistance || ZD,
        PC = oC.brackets || UD,
        AC = rC(CC),
        KC = AC.resolveInner(DC, lC);
      for (let LC = KC; LC; LC = LC.parent) {
        let oC = JD(LC.type, lC, PC);
        if (oC && LC.from < LC.to) {
          let aC = OD(LC);
          if (aC && (lC > 0 ? DC >= aC.from && DC < aC.to : DC > aC.from && DC <= aC.to)) return HD(CC, DC, lC, LC, aC, oC, PC)
        }
      }
      return function(CC, DC, lC, oC, aC, PC, AC) {
        if (lC < 0 ? !DC : DC == CC.doc.length) return null;
        let KC = lC < 0 ? CC.sliceDoc(DC - 1, DC) : CC.sliceDoc(DC, DC + 1),
          LC = AC.indexOf(KC);
        if (LC < 0 || LC % 2 == 0 != lC > 0) return null;
        let vC = {
            from: lC < 0 ? DC - 1 : DC,
            to: lC > 0 ? DC + 1 : DC
          },
          bC = CC.doc.iterRange(DC, lC > 0 ? CC.doc.length : 0),
          cC = 0;
        for (let hC = 0; !bC.next().done && hC <= PC;) {
          let CC = bC.value;
          lC < 0 && (hC += CC.length);
          let PC = DC + hC * lC;
          for (let DC = lC > 0 ? 0 : CC.length - 1, KC = lC > 0 ? CC.length : -1; DC != KC; DC += lC) {
            let KC = AC.indexOf(CC[DC]);
            if (!(KC < 0 || oC.resolveInner(PC + DC, 1).type != aC))
              if (KC % 2 == 0 == lC > 0) cC++;
              else {
                if (1 == cC) return {
                  start: vC,
                  end: {
                    from: PC + DC,
                    to: PC + DC + 1
                  },
                  matched: KC >> 1 == LC >> 1
                };
                cC--
              }
          }
          lC > 0 && (hC += CC.length)
        }
        return bC.done ? {
          start: vC,
          matched: !1
        } : null
      }(CC, DC, lC, AC, KC.type, aC, PC)
    }

    function HD(CC, DC, lC, oC, aC, PC, AC) {
      let KC = oC.parent,
        LC = {
          from: aC.from,
          to: aC.to
        },
        vC = 0,
        bC = null === KC || void 0 === KC ? void 0 : KC.cursor();
      if (bC && (lC < 0 ? bC.childBefore(oC.from) : bC.childAfter(oC.to)))
        do {
          if (lC < 0 ? bC.to <= oC.from : bC.from >= oC.to) {
            if (0 == vC && PC.indexOf(bC.type.name) > -1 && bC.from < bC.to) {
              let CC = OD(bC);
              return {
                start: LC,
                end: CC ? {
                  from: CC.from,
                  to: CC.to
                } : void 0,
                matched: !0
              }
            }
            if (JD(bC.type, lC, AC)) vC++;
            else if (JD(bC.type, -lC, AC)) {
              if (0 == vC) {
                let CC = OD(bC);
                return {
                  start: LC,
                  end: CC && CC.from < CC.to ? {
                    from: CC.from,
                    to: CC.to
                  } : void 0,
                  matched: !1
                }
              }
              vC--
            }
          }
        } while (lC < 0 ? bC.prevSibling() : bC.nextSibling());
      return {
        start: LC,
        matched: !1
      }
    }
    const WD = Object.create(null),
      mD = [aC.m.none],
      fD = [],
      GD = Object.create(null),
      gD = Object.create(null);
    for (let [ND, pD] of [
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
      ]) gD[ND] = YD(WD, pD);

    function zD(CC, DC) {
      fD.indexOf(CC) > -1 || (fD.push(CC), console.warn(DC))
    }

    function YD(CC, DC) {
      let lC = [];
      for (let aC of DC.split(" ")) {
        let DC = [];
        for (let lC of aC.split(".")) {
          let oC = CC[lC] || KC.m[lC];
          oC ? "function" == typeof oC ? DC.length ? DC = DC.map(oC) : zD(lC, `Modifier ${lC} used at start of tag`) : DC.length ? zD(lC, `Tag ${lC} used as modifier`) : DC = Array.isArray(oC) ? oC : [oC] : zD(lC, `Unknown highlighting tag ${lC}`)
        }
        for (let CC of DC) lC.push(CC)
      }
      if (!lC.length) return 0;
      let oC = DC.replace(/ /g, "_"),
        PC = oC + " " + lC.map((CC => CC.id)),
        AC = GD[PC];
      if (AC) return AC.id;
      let LC = GD[PC] = aC.m.define({
        id: mD.length,
        name: oC,
        props: [(0, KC.g)({
          [oC]: lC
        })]
      });
      return mD.push(LC), LC.id
    }
    AC.h.RTL, AC.h.LTR
  },
  54244: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => RC,
      e: () => wC
    });
    var oC = lC(54200),
      aC = lC(54195),
      PC = lC(54208);
    class AC {
      constructor(CC, DC, lC) {
        this.from = CC, this.to = DC, this.diagnostic = lC
      }
    }
    class KC {
      constructor(CC, DC, lC) {
        this.diagnostics = CC, this.panel = DC, this.selected = lC
      }
      static init(CC, DC, lC) {
        let PC = lC.facet(xC).markerFilter;
        PC && (CC = PC(CC, lC));
        let AC = CC.slice().sort(((CC, DC) => CC.from - DC.from || CC.to - DC.to)),
          vC = new aC.w,
          bC = [],
          cC = 0,
          hC = lC.doc.iter(),
          kC = 0,
          QC = lC.doc.length;
        for (let aC = 0;;) {
          let CC, DC, lC = aC == AC.length ? null : AC[aC];
          if (!lC && !bC.length) break;
          if (bC.length) CC = cC, DC = bC.reduce(((CC, DC) => Math.min(CC, DC.to)), lC && lC.from > CC ? lC.from : 1e8);
          else {
            if (CC = lC.from, CC > QC) break;
            DC = lC.to, bC.push(lC), aC++
          }
          for (; aC < AC.length;) {
            let lC = AC[aC];
            if (lC.from != CC || !(lC.to > lC.from || lC.to == CC)) {
              DC = Math.min(lC.from, DC);
              break
            }
            bC.push(lC), aC++, DC = Math.min(lC.to, DC)
          }
          DC = Math.min(DC, QC);
          let PC = !1;
          if (bC.some((lC => lC.from == CC && (lC.to == DC || DC == QC))) && (PC = CC == DC, !PC && DC - CC < 10)) {
            let lC = CC - (kC + hC.value.length);
            lC > 0 && (hC.next(lC), kC = CC);
            for (let oC = CC;;) {
              if (oC >= DC) {
                PC = !0;
                break
              }
              if (!hC.lineBreak && kC + hC.value.length > oC) break;
              oC = kC + hC.value.length, kC += hC.value.length, hC.next()
            }
          }
          let KC = MC(bC);
          if (PC) vC.add(CC, CC, oC.d.widget({
            widget: new SC(KC),
            diagnostics: bC.slice()
          }));
          else {
            let lC = bC.reduce(((CC, DC) => DC.markClass ? CC + " " + DC.markClass : CC), "");
            vC.add(CC, DC, oC.d.mark({
              class: "cm-lintRange cm-lintRange-" + KC + lC,
              diagnostics: bC.slice(),
              inclusiveEnd: bC.some((CC => CC.to > DC))
            }))
          }
          if (cC = DC, cC == QC) break;
          for (let oC = 0; oC < bC.length; oC++) bC[oC].to <= cC && bC.splice(oC--, 1)
        }
        let rC = vC.finish();
        return new KC(rC, DC, LC(rC))
      }
    }

    function LC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        oC = null;
      return CC.between(lC, 1e9, ((CC, lC, aC) => {
        let {
          spec: PC
        } = aC;
        if (!(DC && PC.diagnostics.indexOf(DC) < 0))
          if (oC) {
            if (PC.diagnostics.indexOf(oC.diagnostic) < 0) return !1;
            oC = new AC(oC.from, lC, oC.diagnostic)
          } else oC = new AC(CC, lC, DC || PC.diagnostics[0])
      })), oC
    }

    function vC(CC, DC) {
      let lC = DC.pos,
        oC = DC.end || lC,
        aC = CC.state.facet(xC).hideOn(CC, lC, oC);
      if (null != aC) return aC;
      let PC = CC.startState.doc.lineAt(DC.pos);
      return !(!CC.effects.some((CC => CC.is(cC))) && !CC.changes.touchesRange(PC.from, Math.max(PC.to, oC)))
    }

    function bC(CC, DC) {
      return CC.field(QC, !1) ? DC : DC.concat(aC.D.appendConfig.of(IC))
    }
    const cC = aC.D.define(),
      hC = aC.D.define(),
      kC = aC.D.define(),
      QC = aC.G.define({
        create: () => new KC(oC.d.none, null, null),
        update(CC, DC) {
          if (DC.docChanged && CC.diagnostics.size) {
            let lC = CC.diagnostics.map(DC.changes),
              oC = null,
              aC = CC.panel;
            if (CC.selected) {
              let aC = DC.changes.mapPos(CC.selected.from, 1);
              oC = LC(lC, CC.selected.diagnostic, aC) || LC(lC, null, aC)
            }!lC.size && aC && DC.state.facet(xC).autoPanel && (aC = null), CC = new KC(lC, aC, oC)
          }
          for (let lC of DC.effects)
            if (lC.is(cC)) {
              let oC = DC.state.facet(xC).autoPanel ? lC.value.length ? sC.open : null : CC.panel;
              CC = KC.init(lC.value, oC, DC.state)
            } else lC.is(hC) ? CC = new KC(CC.diagnostics, lC.value ? sC.open : null, CC.selected) : lC.is(kC) && (CC = new KC(CC.diagnostics, CC.panel, lC.value));
          return CC
        },
        provide: CC => [oC.hb.from(CC, (CC => CC.panel)), oC.j.Pl.from(CC, (CC => CC.diagnostics))]
      });
    const rC = oC.d.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function yC(CC, DC, lC) {
      let oC, {
          diagnostics: aC
        } = CC.state.field(QC),
        PC = -1,
        AC = -1;
      aC.between(DC - (lC < 0 ? 1 : 0), DC + (lC > 0 ? 1 : 0), ((CC, aC, KC) => {
        let {
          spec: LC
        } = KC;
        if (DC >= CC && DC <= aC && (CC == aC || (DC > CC || lC > 0) && (DC < aC || lC < 0))) return oC = LC.diagnostics, PC = CC, AC = aC, !1
      }));
      let KC = CC.state.facet(xC).tooltipFilter;
      return oC && KC && (oC = KC(oC, CC.state)), oC ? {
        pos: PC,
        end: AC,
        above: CC.state.doc.lineAt(PC).to < AC,
        create: () => ({
          dom: iC(CC, oC)
        })
      } : null
    }

    function iC(CC, DC) {
      return (0, PC.b)("ul", {
        class: "cm-tooltip-lint"
      }, DC.map((DC => jC(CC, DC, !1))))
    }
    const XC = CC => {
        let DC = CC.state.field(QC, !1);
        return !(!DC || !DC.panel) && (CC.dispatch({
          effects: hC.of(!1)
        }), !0)
      },
      RC = [{
        key: "Mod-Shift-m",
        run: CC => {
          let DC = CC.state.field(QC, !1);
          DC && DC.panel || CC.dispatch({
            effects: bC(CC.state, [hC.of(!0)])
          });
          let lC = (0, oC.C)(CC, sC.open);
          return lC && lC.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: CC => {
          let DC = CC.state.field(QC, !1);
          if (!DC) return !1;
          let lC = CC.state.selection.main,
            oC = LC(DC.diagnostics, null, lC.to + 1);
          return !(!oC && (oC = LC(DC.diagnostics, null, 0), !oC || oC.from == lC.from && oC.to == lC.to)) && (CC.dispatch({
            selection: {
              anchor: oC.from,
              head: oC.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      EC = oC.q.fromClass(class {
        constructor(CC) {
          this.view = CC, this.timeout = -1, this.set = !0;
          let {
            delay: DC
          } = CC.state.facet(xC);
          this.lintTime = Date.now() + DC, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, DC)
        }
        run() {
          clearTimeout(this.timeout);
          let CC = Date.now();
          if (CC < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - CC);
          else {
            this.set = !1;
            let {
              state: CC
            } = this.view, {
              sources: DC
            } = CC.facet(xC);
            DC.length && function(CC, DC, lC) {
              let oC = [],
                aC = -1;
              for (let PC of CC) PC.then((lC => {
                oC.push(lC), clearTimeout(aC), oC.length == CC.length ? DC(oC) : aC = setTimeout((() => DC(oC)), 200)
              }), lC)
            }(DC.map((CC => Promise.resolve(CC(this.view)))), (DC => {
              this.view.state.doc == CC.doc && this.view.dispatch(function(CC, DC) {
                return {
                  effects: bC(CC, [cC.of(DC)])
                }
              }(this.view.state, DC.reduce(((CC, DC) => CC.concat(DC)))))
            }), (CC => {
              (0, oC.bb)(this.view.state, CC)
            }))
          }
        }
        update(CC) {
          let DC = CC.state.facet(xC);
          (CC.docChanged || DC != CC.startState.facet(xC) || DC.needsRefresh && DC.needsRefresh(CC)) && (this.lintTime = Date.now() + DC.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, DC.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const xC = aC.n.define({
      combine: CC => ({
        sources: CC.map((CC => CC.source)).filter((CC => null != CC)),
        ...(0, aC.T)(CC.map((CC => CC.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: nC,
          tooltipFilter: nC,
          needsRefresh: (CC, DC) => CC ? DC ? lC => CC(lC) || DC(lC) : CC : DC,
          hideOn: (CC, DC) => CC ? DC ? (lC, oC, aC) => CC(lC, oC, aC) || DC(lC, oC, aC) : CC : DC,
          autoPanel: (CC, DC) => CC || DC
        })
      })
    });

    function nC(CC, DC) {
      return CC ? DC ? (lC, oC) => DC(CC(lC, oC), oC) : CC : DC
    }

    function wC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [xC.of({
        source: CC,
        config: DC
      }), EC, IC]
    }

    function uC(CC) {
      let DC = [];
      if (CC) CC: for (let {
          name: lC
        }
        of CC) {
        for (let CC = 0; CC < lC.length; CC++) {
          let oC = lC[CC];
          if (/[a-zA-Z]/.test(oC) && !DC.some((CC => CC.toLowerCase() == oC.toLowerCase()))) {
            DC.push(oC);
            continue CC
          }
        }
        DC.push("")
      }
      return DC
    }

    function jC(CC, DC, lC) {
      var oC;
      let aC = lC ? uC(DC.actions) : [];
      return (0, PC.b)("li", {
        class: "cm-diagnostic cm-diagnostic-" + DC.severity
      }, (0, PC.b)("span", {
        class: "cm-diagnosticText"
      }, DC.renderMessage ? DC.renderMessage(CC) : DC.message), null === (oC = DC.actions) || void 0 === oC ? void 0 : oC.map(((lC, oC) => {
        let AC = !1,
          KC = oC => {
            if (oC.preventDefault(), AC) return;
            AC = !0;
            let aC = LC(CC.state.field(QC).diagnostics, DC);
            aC && lC.apply(CC, aC.from, aC.to)
          },
          {
            name: vC
          } = lC,
          bC = aC[oC] ? vC.indexOf(aC[oC]) : -1,
          cC = bC < 0 ? vC : [vC.slice(0, bC), (0, PC.b)("u", vC.slice(bC, bC + 1)), vC.slice(bC + 1)],
          hC = lC.markClass ? " " + lC.markClass : "";
        return (0, PC.b)("button", {
          type: "button",
          class: "cm-diagnosticAction" + hC,
          onclick: KC,
          onmousedown: KC,
          "aria-label": ` Action: ${vC}${bC<0?"":` (access key "${aC[oC]})"`}.`
        }, cC)
      })), DC.source && (0, PC.b)("div", {
        class: "cm-diagnosticSource"
      }, DC.source))
    }
    class SC extends oC.u {
      constructor(CC) {
        super(), this.sev = CC
      }
      eq(CC) {
        return CC.sev == this.sev
      }
      toDOM() {
        return (0, PC.b)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class BC {
      constructor(CC, DC) {
        this.diagnostic = DC, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = jC(CC, DC, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class sC {
      constructor(CC) {
        this.view = CC, this.items = [];
        this.list = (0, PC.b)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: DC => {
            if (!(DC.ctrlKey || DC.altKey || DC.metaKey)) {
              if (27 == DC.keyCode) XC(this.view), this.view.focus();
              else if (38 == DC.keyCode || 33 == DC.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == DC.keyCode || 34 == DC.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == DC.keyCode) this.moveSelection(0);
              else if (35 == DC.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == DC.keyCode) this.view.focus();
              else {
                if (!(DC.keyCode >= 65 && DC.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: lC
                  } = this.items[this.selectedIndex], oC = uC(lC.actions);
                  for (let aC = 0; aC < oC.length; aC++)
                    if (oC[aC].toUpperCase().charCodeAt(0) == DC.keyCode) {
                      let DC = LC(this.view.state.field(QC).diagnostics, lC);
                      DC && lC.actions[aC].apply(CC, DC.from, DC.to)
                    }
                }
              }
              DC.preventDefault()
            }
          },
          onclick: CC => {
            for (let DC = 0; DC < this.items.length; DC++) this.items[DC].dom.contains(CC.target) && this.moveSelection(DC)
          }
        }), this.dom = (0, PC.b)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, PC.b)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => XC(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let CC = this.view.state.field(QC).selected;
        if (!CC) return -1;
        for (let DC = 0; DC < this.items.length; DC++)
          if (this.items[DC].diagnostic == CC.diagnostic) return DC;
        return -1
      }
      update() {
        let {
          diagnostics: CC,
          selected: DC
        } = this.view.state.field(QC), lC = 0, oC = !1, aC = null, PC = new Set;
        for (CC.between(0, this.view.state.doc.length, ((CC, AC, KC) => {
            let {
              spec: LC
            } = KC;
            for (let vC of LC.diagnostics) {
              if (PC.has(vC)) continue;
              PC.add(vC);
              let CC, AC = -1;
              for (let DC = lC; DC < this.items.length; DC++)
                if (this.items[DC].diagnostic == vC) {
                  AC = DC;
                  break
                } AC < 0 ? (CC = new BC(this.view, vC), this.items.splice(lC, 0, CC), oC = !0) : (CC = this.items[AC], AC > lC && (this.items.splice(lC, AC - lC), oC = !0)), DC && CC.diagnostic == DC.diagnostic ? CC.dom.hasAttribute("aria-selected") || (CC.dom.setAttribute("aria-selected", "true"), aC = CC) : CC.dom.hasAttribute("aria-selected") && CC.dom.removeAttribute("aria-selected"), lC++
            }
          })); lC < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) oC = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new BC(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), oC = !0), aC ? (this.list.setAttribute("aria-activedescendant", aC.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: aC.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: CC => {
            let {
              sel: DC,
              panel: lC
            } = CC, oC = lC.height / this.list.offsetHeight;
            DC.top < lC.top ? this.list.scrollTop -= (lC.top - DC.top) / oC : DC.bottom > lC.bottom && (this.list.scrollTop += (DC.bottom - lC.bottom) / oC)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), oC && this.sync()
      }
      sync() {
        let CC = this.list.firstChild;

        function DC() {
          let DC = CC;
          CC = DC.nextSibling, DC.remove()
        }
        for (let lC of this.items)
          if (lC.dom.parentNode == this.list) {
            for (; CC != lC.dom;) DC();
            CC = lC.dom.nextSibling
          } else this.list.insertBefore(lC.dom, CC);
        for (; CC;) DC()
      }
      moveSelection(CC) {
        if (this.selectedIndex < 0) return;
        let DC = LC(this.view.state.field(QC).diagnostics, this.items[CC].diagnostic);
        DC && this.view.dispatch({
          selection: {
            anchor: DC.from,
            head: DC.to
          },
          scrollIntoView: !0,
          effects: kC.of(DC)
        })
      }
      static open(CC) {
        return new sC(CC)
      }
    }

    function ZC(CC) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(CC)}</svg>')`
    }

    function UC(CC) {
      return ZC(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${CC}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const TC = oC.j.baseTheme({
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
        backgroundImage: UC("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: UC("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: UC("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: UC("#66d")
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

    function dC(CC) {
      return "error" == CC ? 4 : "warning" == CC ? 3 : "info" == CC ? 2 : 1
    }

    function MC(CC) {
      let DC = "hint",
        lC = 1;
      for (let oC of CC) {
        let CC = dC(oC.severity);
        CC > lC && (lC = CC, DC = oC.severity)
      }
      return DC
    }
    oC.m;
    const IC = [QC, oC.j.Pl.compute([QC], (CC => {
      let {
        selected: DC,
        panel: lC
      } = CC.field(QC);
      return DC && lC && DC.from != DC.to ? oC.d.set([rC.range(DC.from, DC.to)]) : oC.d.none
    })), (0, oC.U)(yC, {
      hideOn: vC
    }), TC]
  },
  54242: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => NC,
      f: () => iC,
      h: () => pC
    });
    var oC = lC(54200),
      aC = lC(54195),
      PC = lC(54208);
    const AC = "function" == typeof String.prototype.normalize ? CC => CC.normalize("NFKD") : CC => CC;
    class KC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC.length,
          aC = arguments.length > 4 ? arguments[4] : void 0,
          PC = arguments.length > 5 ? arguments[5] : void 0;
        this.test = PC, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = CC.iterRange(lC, oC), this.bufferStart = lC, this.normalize = aC ? CC => aC(AC(CC)) : AC, this.query = this.normalize(DC)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, aC.N)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let CC = this.peek();
          if (CC < 0) return this.done = !0, this;
          let DC = (0, aC.ab)(CC),
            lC = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, aC.Q)(CC);
          let oC = this.normalize(DC);
          if (oC.length)
            for (let aC = 0, PC = lC;; aC++) {
              let CC = oC.charCodeAt(aC),
                AC = this.match(CC, PC, this.bufferPos + this.bufferStart);
              if (aC == oC.length - 1) {
                if (AC) return this.value = AC, this;
                break
              }
              PC == lC && aC < DC.length && DC.charCodeAt(aC) == CC && PC++
            }
        }
      }
      match(CC, DC, lC) {
        let oC = null;
        for (let aC = 0; aC < this.matches.length; aC += 2) {
          let DC = this.matches[aC],
            PC = !1;
          this.query.charCodeAt(DC) == CC && (DC == this.query.length - 1 ? oC = {
            from: this.matches[aC + 1],
            to: lC
          } : (this.matches[aC]++, PC = !0)), PC || (this.matches.splice(aC, 2), aC -= 2)
        }
        return this.query.charCodeAt(0) == CC && (1 == this.query.length ? oC = {
          from: DC,
          to: lC
        } : this.matches.push(1, DC)), oC && this.test && !this.test(oC.from, oC.to, this.buffer, this.bufferStart) && (oC = null), oC
      }
    }
    "undefined" != typeof Symbol && (KC.prototype[Symbol.iterator] = function() {
      return this
    });
    const LC = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      vC = "gm" + (null == /x/.unicode ? "" : "u");
    class bC {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CC.length;
        if (this.text = CC, this.to = aC, this.curLine = "", this.done = !1, this.value = LC, /\\[sWDnr]|\n|\r|\[\^/.test(DC)) return new kC(CC, DC, lC, oC, aC);
        this.re = new RegExp(DC, vC + ((null === lC || void 0 === lC ? void 0 : lC.ignoreCase) ? "i" : "")), this.test = null === lC || void 0 === lC ? void 0 : lC.test, this.iter = CC.iter();
        let PC = CC.lineAt(oC);
        this.curLineStart = PC.from, this.matchPos = QC(CC, oC), this.getLine(this.curLineStart)
      }
      getLine(CC) {
        this.iter.next(CC), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let CC = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = CC;
          let DC = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (DC) {
            let lC = this.curLineStart + DC.index,
              oC = lC + DC[0].length;
            if (this.matchPos = QC(this.text, oC + (lC == oC ? 1 : 0)), lC == this.curLineStart + this.curLine.length && this.nextLine(), (lC < oC || lC > this.value.to) && (!this.test || this.test(lC, oC, DC))) return this.value = {
              from: lC,
              to: oC,
              match: DC
            }, this;
            CC = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), CC = 0
          }
        }
      }
    }
    const cC = new WeakMap;
    class hC {
      constructor(CC, DC) {
        this.from = CC, this.text = DC
      }
      get to() {
        return this.from + this.text.length
      }
      static get(CC, DC, lC) {
        let oC = cC.get(CC);
        if (!oC || oC.from >= lC || oC.to <= DC) {
          let oC = new hC(DC, CC.sliceString(DC, lC));
          return cC.set(CC, oC), oC
        }
        if (oC.from == DC && oC.to == lC) return oC;
        let {
          text: aC,
          from: PC
        } = oC;
        return PC > DC && (aC = CC.sliceString(DC, PC) + aC, PC = DC), oC.to < lC && (aC += CC.sliceString(oC.to, lC)), cC.set(CC, new hC(PC, aC)), new hC(DC, aC.slice(DC - PC, lC - PC))
      }
    }
    class kC {
      constructor(CC, DC, lC, oC, aC) {
        this.text = CC, this.to = aC, this.done = !1, this.value = LC, this.matchPos = QC(CC, oC), this.re = new RegExp(DC, vC + ((null === lC || void 0 === lC ? void 0 : lC.ignoreCase) ? "i" : "")), this.test = null === lC || void 0 === lC ? void 0 : lC.test, this.flat = hC.get(CC, oC, this.chunkEnd(oC + 5e3))
      }
      chunkEnd(CC) {
        return CC >= this.to ? this.to : this.text.lineAt(CC).to
      }
      next() {
        for (;;) {
          let CC = this.re.lastIndex = this.matchPos - this.flat.from,
            DC = this.re.exec(this.flat.text);
          if (DC && !DC[0] && DC.index == CC && (this.re.lastIndex = CC + 1, DC = this.re.exec(this.flat.text)), DC) {
            let CC = this.flat.from + DC.index,
              lC = CC + DC[0].length;
            if ((this.flat.to >= this.to || DC.index + DC[0].length <= this.flat.text.length - 10) && (!this.test || this.test(CC, lC, DC))) return this.value = {
              from: CC,
              to: lC,
              match: DC
            }, this.matchPos = QC(this.text, lC + (CC == lC ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = hC.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function QC(CC, DC) {
      if (DC >= CC.length) return DC;
      let lC, oC = CC.lineAt(DC);
      for (; DC < oC.to && (lC = oC.text.charCodeAt(DC - oC.from)) >= 56320 && lC < 57344;) DC++;
      return DC
    }
    "undefined" != typeof Symbol && (bC.prototype[Symbol.iterator] = kC.prototype[Symbol.iterator] = function() {
      return this
    });
    const rC = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      yC = aC.n.define({
        combine: CC => (0, aC.T)(CC, rC, {
          highlightWordAroundCursor: (CC, DC) => CC || DC,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function iC(CC) {
      let DC = [nC, xC];
      return CC && DC.push(yC.of(CC)), DC
    }
    const XC = oC.d.mark({
        class: "cm-selectionMatch"
      }),
      RC = oC.d.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function EC(CC, DC, lC, oC) {
      return (0 == lC || CC(DC.sliceDoc(lC - 1, lC)) != aC.i.Word) && (oC == DC.doc.length || CC(DC.sliceDoc(oC, oC + 1)) != aC.i.Word)
    }
    const xC = oC.q.fromClass(class {
        constructor(CC) {
          this.Pl = this.getDeco(CC)
        }
        update(CC) {
          (CC.selectionSet || CC.docChanged || CC.viewportChanged) && (this.Pl = this.getDeco(CC.view))
        }
        getDeco(CC) {
          let DC = CC.state.facet(yC),
            {
              state: lC
            } = CC,
            PC = lC.selection;
          if (PC.Ey.length > 1) return oC.d.none;
          let AC, LC = PC.main,
            vC = null;
          if (LC.empty) {
            if (!DC.highlightWordAroundCursor) return oC.d.none;
            let CC = lC.wordAt(LC.head);
            if (!CC) return oC.d.none;
            vC = lC.charCategorizer(LC.head), AC = lC.sliceDoc(CC.from, CC.to)
          } else {
            let CC = LC.to - LC.from;
            if (CC < DC.minSelectionLength || CC > 200) return oC.d.none;
            if (DC.wholeWords) {
              if (AC = lC.sliceDoc(LC.from, LC.to), vC = lC.charCategorizer(LC.head), !EC(vC, lC, LC.from, LC.to) || ! function(CC, DC, lC, oC) {
                  return CC(DC.sliceDoc(lC, lC + 1)) == aC.i.Word && CC(DC.sliceDoc(oC - 1, oC)) == aC.i.Word
                }(vC, lC, LC.from, LC.to)) return oC.d.none
            } else if (AC = lC.sliceDoc(LC.from, LC.to), !AC) return oC.d.none
          }
          let bC = [];
          for (let aC of CC.xDC) {
            let CC = new KC(lC.doc, AC, aC.from, aC.to);
            for (; !CC.next().done;) {
              let {
                from: aC,
                to: PC
              } = CC.value;
              if ((!vC || EC(vC, lC, aC, PC)) && (LC.empty && aC <= LC.from && PC >= LC.to ? bC.push(RC.range(aC, PC)) : (aC >= LC.to || PC <= LC.from) && bC.push(XC.range(aC, PC)), bC.length > DC.maxMatches)) return oC.d.none
            }
          }
          return oC.d.set(bC)
        }
      }, {
        Pl: CC => CC.Pl
      }),
      nC = oC.j.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const wC = aC.n.define({
      combine: CC => (0, aC.T)(CC, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: CC => new CD(CC),
        scrollToMatch: CC => oC.j.scrollIntoView(CC)
      })
    });
    class uC {
      constructor(CC) {
        this.search = CC.search, this.caseSensitive = !!CC.caseSensitive, this.literal = !!CC.literal, this.regexp = !!CC.regexp, this.replace = CC.replace || "", this.valid = !!this.search && (!this.regexp || function(CC) {
          try {
            return new RegExp(CC, vC), !0
          } catch (DC) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!CC.wholeWord, this.test = CC.test
      }
      unquote(CC) {
        return this.literal ? CC : CC.replace(/\\([nrt\\])/g, ((CC, DC) => "n" == DC ? "\n" : "r" == DC ? "\r" : "t" == DC ? "\t" : "\\"))
      }
      eq(CC) {
        return this.search == CC.search && this.replace == CC.replace && this.caseSensitive == CC.caseSensitive && this.regexp == CC.regexp && this.wholeWord == CC.wholeWord && this.test == CC.test
      }
      create() {
        return this.regexp ? new TC(this) : new BC(this)
      }
      getCursor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = CC.doc ? CC : aC.k.create({
            doc: CC
          });
        return null == lC && (lC = oC.doc.length), this.regexp ? sC(this, oC, DC, lC) : SC(this, oC, DC, lC)
      }
    }
    class jC {
      constructor(CC) {
        this.spec = CC
      }
    }

    function SC(CC, DC, lC, oC) {
      let PC;
      var AC, LC;
      return CC.wholeWord && (AC = DC.doc, LC = DC.charCategorizer(DC.selection.main.head), PC = (CC, DC, lC, oC) => ((oC > CC || oC + lC.length < DC) && (oC = Math.max(0, CC - 2), lC = AC.sliceString(oC, Math.min(AC.length, DC + 2))), (LC(ZC(lC, CC - oC)) != aC.i.Word || LC(UC(lC, CC - oC)) != aC.i.Word) && (LC(UC(lC, DC - oC)) != aC.i.Word || LC(ZC(lC, DC - oC)) != aC.i.Word))), CC.test && (PC = function(CC, DC, lC) {
        return (oC, aC, PC, AC) => {
          if (lC && !lC(oC, aC, PC, AC)) return !1;
          let KC = oC >= AC && aC <= AC + PC.length ? PC.slice(oC - AC, aC - AC) : DC.doc.sliceString(oC, aC);
          return CC(KC, DC, oC, aC)
        }
      }(CC.test, DC, PC)), new KC(DC.doc, CC.unquoted, lC, oC, CC.caseSensitive ? void 0 : CC => CC.toLowerCase(), PC)
    }
    class BC extends jC {
      constructor(CC) {
        super(CC)
      }
      nextMatch(CC, DC, lC) {
        let oC = SC(this.spec, CC, lC, CC.doc.length).nextOverlapping();
        if (oC.done) {
          let lC = Math.min(CC.doc.length, DC + this.spec.unquoted.length);
          oC = SC(this.spec, CC, 0, lC).nextOverlapping()
        }
        return oC.done || oC.value.from == DC && oC.value.to == lC ? null : oC.value
      }
      prevMatchInRange(CC, DC, lC) {
        for (let oC = lC;;) {
          let lC = Math.max(DC, oC - 1e4 - this.spec.unquoted.length),
            aC = SC(this.spec, CC, lC, oC),
            PC = null;
          for (; !aC.nextOverlapping().done;) PC = aC.value;
          if (PC) return PC;
          if (lC == DC) return null;
          oC -= 1e4
        }
      }
      prevMatch(CC, DC, lC) {
        let oC = this.prevMatchInRange(CC, 0, DC);
        return oC || (oC = this.prevMatchInRange(CC, Math.max(0, lC - this.spec.unquoted.length), CC.doc.length)), !oC || oC.from == DC && oC.to == lC ? null : oC
      }
      getReplacement(CC) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(CC, DC) {
        let lC = SC(this.spec, CC, 0, CC.doc.length),
          oC = [];
        for (; !lC.next().done;) {
          if (oC.length >= DC) return null;
          oC.push(lC.value)
        }
        return oC
      }
      highlight(CC, DC, lC, oC) {
        let aC = SC(this.spec, CC, Math.max(0, DC - this.spec.unquoted.length), Math.min(lC + this.spec.unquoted.length, CC.doc.length));
        for (; !aC.next().done;) oC(aC.value.from, aC.value.to)
      }
    }

    function sC(CC, DC, lC, oC) {
      let PC;
      var AC;
      return CC.wholeWord && (AC = DC.charCategorizer(DC.selection.main.head), PC = (CC, DC, lC) => !lC[0].length || (AC(ZC(lC.input, lC.index)) != aC.i.Word || AC(UC(lC.input, lC.index)) != aC.i.Word) && (AC(UC(lC.input, lC.index + lC[0].length)) != aC.i.Word || AC(ZC(lC.input, lC.index + lC[0].length)) != aC.i.Word)), CC.test && (PC = function(CC, DC, lC) {
        return (oC, aC, PC) => (!lC || lC(oC, aC, PC)) && CC(PC[0], DC, oC, aC)
      }(CC.test, DC, PC)), new bC(DC.doc, CC.search, {
        ignoreCase: !CC.caseSensitive,
        test: PC
      }, lC, oC)
    }

    function ZC(CC, DC) {
      return CC.slice((0, aC.V)(CC, DC, !1), DC)
    }

    function UC(CC, DC) {
      return CC.slice(DC, (0, aC.V)(CC, DC))
    }
    class TC extends jC {
      nextMatch(CC, DC, lC) {
        let oC = sC(this.spec, CC, lC, CC.doc.length).next();
        return oC.done && (oC = sC(this.spec, CC, 0, DC).next()), oC.done ? null : oC.value
      }
      prevMatchInRange(CC, DC, lC) {
        for (let oC = 1;; oC++) {
          let aC = Math.max(DC, lC - 1e4 * oC),
            PC = sC(this.spec, CC, aC, lC),
            AC = null;
          for (; !PC.next().done;) AC = PC.value;
          if (AC && (aC == DC || AC.from > aC + 10)) return AC;
          if (aC == DC) return null
        }
      }
      prevMatch(CC, DC, lC) {
        return this.prevMatchInRange(CC, 0, DC) || this.prevMatchInRange(CC, lC, CC.doc.length)
      }
      getReplacement(CC) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((DC, lC) => {
          if ("&" == lC) return CC.match[0];
          if ("$" == lC) return "$";
          for (let oC = lC.length; oC > 0; oC--) {
            let DC = +lC.slice(0, oC);
            if (DC > 0 && DC < CC.match.length) return CC.match[DC] + lC.slice(oC)
          }
          return DC
        }))
      }
      matchAll(CC, DC) {
        let lC = sC(this.spec, CC, 0, CC.doc.length),
          oC = [];
        for (; !lC.next().done;) {
          if (oC.length >= DC) return null;
          oC.push(lC.value)
        }
        return oC
      }
      highlight(CC, DC, lC, oC) {
        let aC = sC(this.spec, CC, Math.max(0, DC - 250), Math.min(lC + 250, CC.doc.length));
        for (; !aC.next().done;) oC(aC.value.from, aC.value.to)
      }
    }
    const dC = aC.D.define(),
      MC = aC.D.define(),
      IC = aC.G.define({
        create: CC => new eC(GC(CC).create(), null),
        update(CC, DC) {
          for (let lC of DC.effects) lC.is(dC) ? CC = new eC(lC.value.create(), CC.panel) : lC.is(MC) && (CC = new eC(CC.query, lC.value ? fC : null));
          return CC
        },
        provide: CC => oC.hb.from(CC, (CC => CC.panel))
      });
    class eC {
      constructor(CC, DC) {
        this.query = CC, this.panel = DC
      }
    }
    const qC = oC.d.mark({
        class: "cm-searchMatch"
      }),
      tC = oC.d.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      FC = oC.q.fromClass(class {
        constructor(CC) {
          this.view = CC, this.Pl = this.highlight(CC.state.field(IC))
        }
        update(CC) {
          let DC = CC.state.field(IC);
          (DC != CC.startState.field(IC) || CC.docChanged || CC.selectionSet || CC.viewportChanged) && (this.Pl = this.highlight(DC))
        }
        highlight(CC) {
          let {
            query: DC,
            panel: lC
          } = CC;
          if (!lC || !DC.spec.valid) return oC.d.none;
          let {
            view: PC
          } = this, AC = new aC.w;
          for (let oC = 0, aC = PC.xDC, KC = aC.length; oC < KC; oC++) {
            let {
              from: CC,
              to: lC
            } = aC[oC];
            for (; oC < KC - 1 && lC > aC[oC + 1].from - 500;) lC = aC[++oC].to;
            DC.highlight(PC.state, CC, lC, ((CC, DC) => {
              let lC = PC.state.selection.Ey.some((lC => lC.from == CC && lC.to == DC));
              AC.add(CC, DC, lC ? tC : qC)
            }))
          }
          return AC.finish()
        }
      }, {
        Pl: CC => CC.Pl
      });

    function JC(CC) {
      return DC => {
        let lC = DC.state.field(IC, !1);
        return lC && lC.query.spec.valid ? CC(DC, lC) : YC(DC)
      }
    }
    const OC = JC(((CC, DC) => {
        let {
          query: lC
        } = DC, {
          to: oC
        } = CC.state.selection.main, PC = lC.nextMatch(CC.state, oC, oC);
        if (!PC) return !1;
        let AC = aC.j.single(PC.from, PC.to),
          KC = CC.state.facet(wC);
        return CC.dispatch({
          selection: AC,
          effects: [aD(CC, PC), KC.scrollToMatch(AC.main, CC)],
          userEvent: "select.search"
        }), zC(CC), !0
      })),
      VC = JC(((CC, DC) => {
        let {
          query: lC
        } = DC, {
          state: oC
        } = CC, {
          from: PC
        } = oC.selection.main, AC = lC.prevMatch(oC, PC, PC);
        if (!AC) return !1;
        let KC = aC.j.single(AC.from, AC.to),
          LC = CC.state.facet(wC);
        return CC.dispatch({
          selection: KC,
          effects: [aD(CC, AC), LC.scrollToMatch(KC.main, CC)],
          userEvent: "select.search"
        }), zC(CC), !0
      })),
      HC = JC(((CC, DC) => {
        let {
          query: lC
        } = DC, oC = lC.matchAll(CC.state, 1e3);
        return !(!oC || !oC.length) && (CC.dispatch({
          selection: aC.j.create(oC.map((CC => aC.j.range(CC.from, CC.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      WC = JC(((CC, DC) => {
        let {
          query: lC
        } = DC, {
          state: PC
        } = CC, {
          from: AC,
          to: KC
        } = PC.selection.main;
        if (PC.readOnly) return !1;
        let LC = lC.nextMatch(PC, AC, AC);
        if (!LC) return !1;
        let vC, bC, cC = LC,
          hC = [],
          kC = [];
        cC.from == AC && cC.to == KC && (bC = PC.toText(lC.getReplacement(cC)), hC.push({
          from: cC.from,
          to: cC.to,
          insert: bC
        }), cC = lC.nextMatch(PC, cC.from, cC.to), kC.push(oC.j.announce.of(PC.phrase("replaced match on line $", PC.doc.lineAt(AC).number) + ".")));
        let QC = CC.state.changes(hC);
        return cC && (vC = aC.j.single(cC.from, cC.to).map(QC), kC.push(aD(CC, cC)), kC.push(PC.facet(wC).scrollToMatch(vC.main, CC))), CC.dispatch({
          changes: QC,
          selection: vC,
          effects: kC,
          userEvent: "input.replace"
        }), !0
      })),
      mC = JC(((CC, DC) => {
        let {
          query: lC
        } = DC;
        if (CC.state.readOnly) return !1;
        let aC = lC.matchAll(CC.state, 1e9).map((CC => {
          let {
            from: DC,
            to: oC
          } = CC;
          return {
            from: DC,
            to: oC,
            insert: lC.getReplacement(CC)
          }
        }));
        if (!aC.length) return !1;
        let PC = CC.state.phrase("replaced $ matches", aC.length) + ".";
        return CC.dispatch({
          changes: aC,
          effects: oC.j.announce.of(PC),
          userEvent: "input.replace.all"
        }), !0
      }));

    function fC(CC) {
      return CC.state.facet(wC).createPanel(CC)
    }

    function GC(CC, DC) {
      var lC, oC, aC, PC, AC;
      let KC = CC.selection.main,
        LC = KC.empty || KC.to > KC.from + 100 ? "" : CC.sliceDoc(KC.from, KC.to);
      if (DC && !LC) return DC;
      let vC = CC.facet(wC);
      return new uC({
        search: (null !== (lC = null === DC || void 0 === DC ? void 0 : DC.literal) && void 0 !== lC ? lC : vC.literal) ? LC : LC.replace(/\n/g, "\\n"),
        caseSensitive: null !== (oC = null === DC || void 0 === DC ? void 0 : DC.caseSensitive) && void 0 !== oC ? oC : vC.caseSensitive,
        literal: null !== (aC = null === DC || void 0 === DC ? void 0 : DC.literal) && void 0 !== aC ? aC : vC.literal,
        regexp: null !== (PC = null === DC || void 0 === DC ? void 0 : DC.regexp) && void 0 !== PC ? PC : vC.regexp,
        wholeWord: null !== (AC = null === DC || void 0 === DC ? void 0 : DC.wholeWord) && void 0 !== AC ? AC : vC.wholeWord
      })
    }

    function gC(CC) {
      let DC = (0, oC.C)(CC, fC);
      return DC && DC.dom.querySelector("[main-field]")
    }

    function zC(CC) {
      let DC = gC(CC);
      DC && DC == CC.root.activeElement && DC.select()
    }
    const YC = CC => {
        let DC = CC.state.field(IC, !1);
        if (DC && DC.panel) {
          let lC = gC(CC);
          if (lC && lC != CC.root.activeElement) {
            let oC = GC(CC.state, DC.query.spec);
            oC.valid && CC.dispatch({
              effects: dC.of(oC)
            }), lC.focus(), lC.select()
          }
        } else CC.dispatch({
          effects: [MC.of(!0), DC ? dC.of(GC(CC.state, DC.query.spec)) : aC.D.appendConfig.of(AD)]
        });
        return !0
      },
      NC = CC => {
        let DC = CC.state.field(IC, !1);
        if (!DC || !DC.panel) return !1;
        let lC = (0, oC.C)(CC, fC);
        return lC && lC.dom.contains(CC.root.activeElement) && CC.focus(), CC.dispatch({
          effects: MC.of(!1)
        }), !0
      },
      pC = [{
        key: "Mod-f",
        run: YC,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: OC,
        shift: VC,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: OC,
        shift: VC,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: NC,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: CC => {
          let {
            state: DC,
            dispatch: lC
          } = CC, oC = DC.selection;
          if (oC.Ey.length > 1 || oC.main.empty) return !1;
          let {
            from: PC,
            to: AC
          } = oC.main, LC = [], vC = 0;
          for (let bC = new KC(DC.doc, DC.sliceDoc(PC, AC)); !bC.next().done;) {
            if (LC.length > 1e3) return !1;
            bC.value.from == PC && (vC = LC.length), LC.push(aC.j.range(bC.value.from, bC.value.to))
          }
          return lC(DC.update({
            selection: aC.j.create(LC, vC),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: CC => {
          let {
            state: DC
          } = CC, lC = String(DC.doc.lineAt(CC.state.selection.main.head).number), {
            close: PC,
            result: AC
          } = (0, oC.gb)(CC, {
            label: DC.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: lC
            },
            focus: !0,
            submitLabel: DC.phrase("go")
          });
          return AC.then((lC => {
            let AC = lC && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(lC.elements.line.value);
            if (!AC) return void CC.dispatch({
              effects: PC
            });
            let KC = DC.doc.lineAt(DC.selection.main.head),
              [, LC, vC, bC, cC] = AC,
              hC = bC ? +bC.slice(1) : 0,
              kC = vC ? +vC : KC.number;
            if (vC && cC) {
              let CC = kC / 100;
              LC && (CC = CC * ("-" == LC ? -1 : 1) + KC.number / DC.doc.lines), kC = Math.round(DC.doc.lines * CC)
            } else vC && LC && (kC = kC * ("-" == LC ? -1 : 1) + KC.number);
            let QC = DC.doc.line(Math.max(1, Math.min(DC.doc.lines, kC))),
              rC = aC.j.cursor(QC.from + Math.max(0, Math.min(hC, QC.length)));
            CC.dispatch({
              effects: [PC, oC.j.scrollIntoView(rC.from, {
                y: "center"
              })],
              selection: rC
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: CC => {
          let {
            state: DC,
            dispatch: lC
          } = CC, {
            Ey: PC
          } = DC.selection;
          if (PC.some((CC => CC.from === CC.to))) return (CC => {
            let {
              state: DC,
              dispatch: lC
            } = CC, {
              selection: oC
            } = DC, PC = aC.j.create(oC.Ey.map((CC => DC.wordAt(CC.head) || aC.j.cursor(CC.head))), oC.mainIndex);
            return !PC.eq(oC) && (lC(DC.update({
              selection: PC
            })), !0)
          })({
            state: DC,
            dispatch: lC
          });
          let AC = DC.sliceDoc(PC[0].from, PC[0].to);
          if (DC.selection.Ey.some((CC => DC.sliceDoc(CC.from, CC.to) != AC))) return !1;
          let LC = function(CC, DC) {
            let {
              main: lC,
              Ey: oC
            } = CC.selection, aC = CC.wordAt(lC.head), PC = aC && aC.from == lC.from && aC.to == lC.to;
            for (let AC = !1, LC = new KC(CC.doc, DC, oC[oC.length - 1].to);;) {
              if (LC.next(), !LC.done) {
                if (AC && oC.some((CC => CC.from == LC.value.from))) continue;
                if (PC) {
                  let DC = CC.wordAt(LC.value.from);
                  if (!DC || DC.from != LC.value.from || DC.to != LC.value.to) continue
                }
                return LC.value
              }
              if (AC) return null;
              LC = new KC(CC.doc, DC, 0, Math.max(0, oC[oC.length - 1].from - 1)), AC = !0
            }
          }(DC, AC);
          return !!LC && (lC(DC.update({
            selection: DC.selection.addRange(aC.j.range(LC.from, LC.to), !1),
            effects: oC.j.scrollIntoView(LC.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class CD {
      constructor(CC) {
        this.view = CC;
        let DC = this.query = CC.state.field(IC).query.spec;

        function lC(CC, DC, lC) {
          return (0, PC.b)("button", {
            class: "cm-button",
            name: CC,
            onclick: DC,
            type: "button"
          }, lC)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, PC.b)("input", {
          value: DC.search,
          placeholder: DD(CC, "Find"),
          "aria-label": DD(CC, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, PC.b)("input", {
          value: DC.replace,
          placeholder: DD(CC, "Replace"),
          "aria-label": DD(CC, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, PC.b)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: DC.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, PC.b)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: DC.regexp,
          onchange: this.commit
        }), this.wordField = (0, PC.b)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: DC.wholeWord,
          onchange: this.commit
        }), this.dom = (0, PC.b)("div", {
          onkeydown: CC => this.keydown(CC),
          class: "cm-search"
        }, [this.searchField, lC("next", (() => OC(CC)), [DD(CC, "next")]), lC("prev", (() => VC(CC)), [DD(CC, "previous")]), lC("select", (() => HC(CC)), [DD(CC, "all")]), (0, PC.b)("label", null, [this.caseField, DD(CC, "match case")]), (0, PC.b)("label", null, [this.reField, DD(CC, "regexp")]), (0, PC.b)("label", null, [this.wordField, DD(CC, "by word")]), ...CC.state.readOnly ? [] : [(0, PC.b)("br"), this.replaceField, lC("replace", (() => WC(CC)), [DD(CC, "replace")]), lC("replaceAll", (() => mC(CC)), [DD(CC, "replace all")])], (0, PC.b)("button", {
          name: "close",
          onclick: () => NC(CC),
          "aria-label": DD(CC, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let CC = new uC({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        CC.eq(this.query) || (this.query = CC, this.view.dispatch({
          effects: dC.of(CC)
        }))
      }
      keydown(CC) {
        (0, oC.eb)(this.view, CC, "search-panel") ? CC.preventDefault(): 13 == CC.keyCode && CC.target == this.searchField ? (CC.preventDefault(), (CC.shiftKey ? VC : OC)(this.view)) : 13 == CC.keyCode && CC.target == this.replaceField && (CC.preventDefault(), WC(this.view))
      }
      update(CC) {
        for (let DC of CC.transactions)
          for (let CC of DC.effects) CC.is(dC) && !CC.value.eq(this.query) && this.setQuery(CC.value)
      }
      setQuery(CC) {
        this.query = CC, this.searchField.value = CC.search, this.replaceField.value = CC.replace, this.caseField.checked = CC.caseSensitive, this.reField.checked = CC.regexp, this.wordField.checked = CC.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(wC).top
      }
    }

    function DD(CC, DC) {
      return CC.state.phrase(DC)
    }
    const lD = 30,
      oD = /[\s\.,:;?!]/;

    function aD(CC, DC) {
      let {
        from: lC,
        to: aC
      } = DC, PC = CC.state.doc.lineAt(lC), AC = CC.state.doc.lineAt(aC).to, KC = Math.max(PC.from, lC - lD), LC = Math.min(AC, aC + lD), vC = CC.state.sliceDoc(KC, LC);
      if (KC != PC.from)
        for (let oC = 0; oC < lD; oC++)
          if (!oD.test(vC[oC + 1]) && oD.test(vC[oC])) {
            vC = vC.slice(oC);
            break
          } if (LC != AC)
        for (let oC = vC.length - 1; oC > vC.length - lD; oC--)
          if (!oD.test(vC[oC - 1]) && oD.test(vC[oC])) {
            vC = vC.slice(0, oC);
            break
          } return oC.j.announce.of(`${CC.state.phrase("current match")}. ${vC} ${CC.state.phrase("on line")} ${PC.number}.`)
    }
    const PD = oC.j.baseTheme({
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
      AD = [IC, aC.u.low(FC), PD]
  },
  54200: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => TC,
      h: () => vD,
      j: () => Ba,
      m: () => KA,
      q: () => zD,
      u: () => ZC,
      x: () => UP,
      y: () => Na,
      z: () => KP,
      C: () => NP,
      E: () => gP,
      H: () => hA,
      M: () => RP,
      J: () => TA,
      Q: () => rP,
      U: () => GP,
      V: () => ea,
      Z: () => BA,
      bb: () => mD,
      cb: () => wP,
      db: () => BP,
      eb: () => Fa,
      gb: () => oA,
      hb: () => lA,
      kb: () => OP
    });
    for (var oC = lC(54195), aC = lC(54203), PC = {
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
      }, AC = {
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
      }, KC = "undefined" != typeof navigator && /Mac/.test(navigator.platform), LC = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), vC = 0; vC < 10; vC++) PC[48 + vC] = PC[96 + vC] = String(vC);
    for (vC = 1; vC <= 24; vC++) PC[vC + 111] = "F" + vC;
    for (vC = 65; vC <= 90; vC++) PC[vC] = String.fromCharCode(vC + 32), AC[vC] = String.fromCharCode(vC);
    for (var bC in PC) AC.hasOwnProperty(bC) || (AC[bC] = PC[bC]);
    var cC = lC(54208);
    let hC = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      kC = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const QC = /Edge\/(\d+)/.exec(hC.userAgent),
      rC = /MSIE \d/.test(hC.userAgent),
      yC = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(hC.userAgent),
      iC = !!(rC || yC || QC),
      XC = !iC && /gecko\/(\d+)/i.test(hC.userAgent),
      RC = !iC && /Chrome\/(\d+)/.exec(hC.userAgent),
      EC = "webkitFontSmoothing" in kC.documentElement.style,
      xC = !iC && /Apple Computer/.test(hC.vendor),
      nC = xC && (/Mobile\/\w+/.test(hC.userAgent) || hC.maxTouchPoints > 2);
    var wC = {
      mac: nC || /Mac/.test(hC.platform),
      windows: /Win/.test(hC.platform),
      linux: /Linux|X11/.test(hC.platform),
      ie: iC,
      ie_version: rC ? kC.documentMode || 6 : yC ? +yC[1] : QC ? +QC[1] : 0,
      gecko: XC,
      gecko_version: XC ? +(/Firefox\/(\d+)/.exec(hC.userAgent) || [0, 0])[1] : 0,
      chrome: !!RC,
      chrome_version: RC ? +RC[1] : 0,
      ios: nC,
      android: /Android\b/.test(hC.userAgent),
      webkit: EC,
      webkit_version: EC ? +(/\bAppleWebKit\/(\d+)/.exec(hC.userAgent) || [0, 0])[1] : 0,
      safari: xC,
      safari_version: xC ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(hC.userAgent) || [0, 0])[1] : 0,
      tabSize: null != kC.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function uC(CC, DC) {
      for (let lC in CC) "class" == lC && DC.class ? DC.class += " " + CC.class : "style" == lC && DC.style ? DC.style += ";" + CC.style : DC[lC] = CC[lC];
      return DC
    }
    const jC = Object.create(null);

    function SC(CC, DC, lC) {
      if (CC == DC) return !0;
      CC || (CC = jC), DC || (DC = jC);
      let oC = Object.keys(CC),
        aC = Object.keys(DC);
      if (oC.length - (lC && oC.indexOf(lC) > -1 ? 1 : 0) != aC.length - (lC && aC.indexOf(lC) > -1 ? 1 : 0)) return !1;
      for (let PC of oC)
        if (PC != lC && (-1 == aC.indexOf(PC) || CC[PC] !== DC[PC])) return !1;
      return !0
    }

    function BC(CC, DC, lC) {
      let oC = !1;
      if (DC)
        for (let aC in DC) lC && aC in lC || (oC = !0, "style" == aC ? CC.style.cssText = "" : CC.removeAttribute(aC));
      if (lC)
        for (let aC in lC) DC && DC[aC] == lC[aC] || (oC = !0, "style" == aC ? CC.style.cssText = lC[aC] : CC.setAttribute(aC, lC[aC]));
      return oC
    }

    function sC(CC) {
      let DC = Object.create(null);
      for (let lC = 0; lC < CC.attributes.length; lC++) {
        let oC = CC.attributes[lC];
        DC[oC.name] = oC.value
      }
      return DC
    }
    class ZC {
      eq(CC) {
        return !1
      }
      updateDOM(CC, DC, lC) {
        return !1
      }
      compare(CC) {
        return this == CC || this.constructor == CC.constructor && this.eq(CC)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(CC) {
        return !0
      }
      coordsAt(CC, DC, lC) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(CC) {}
    }
    var UC = function(CC) {
      return CC[CC.Text = 0] = "Text", CC[CC.WidgetBefore = 1] = "WidgetBefore", CC[CC.WidgetAfter = 2] = "WidgetAfter", CC[CC.WidgetRange = 3] = "WidgetRange", CC
    }(UC || (UC = {}));
    class TC extends oC.A {
      constructor(CC, DC, lC, oC) {
        super(), this.startSide = CC, this.endSide = DC, this.widget = lC, this.spec = oC
      }
      get heightRelevant() {
        return !1
      }
      static mark(CC) {
        return new dC(CC)
      }
      static widget(CC) {
        let DC = Math.max(-1e4, Math.min(1e4, CC.side || 0)),
          lC = !!CC.block;
        return DC += lC && !CC.inlineOrder ? DC > 0 ? 3e8 : -4e8 : DC > 0 ? 1e8 : -1e8, new IC(CC, DC, DC, lC, CC.widget || null, !1)
      }
      static replace(CC) {
        let DC, lC, oC = !!CC.block;
        if (CC.isBlockGap) DC = -5e8, lC = 4e8;
        else {
          let {
            start: aC,
            end: PC
          } = eC(CC, oC);
          DC = (aC ? oC ? -3e8 : -1 : 5e8) - 1, lC = 1 + (PC ? oC ? 2e8 : 1 : -6e8)
        }
        return new IC(CC, DC, lC, oC, CC.widget || null, !0)
      }
      static line(CC) {
        return new MC(CC)
      }
      static set(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return oC.z.of(CC, DC)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    TC.none = oC.z.empty;
    class dC extends TC {
      constructor(CC) {
        let {
          start: DC,
          end: lC
        } = eC(CC);
        super(DC ? -1 : 5e8, lC ? 1 : -6e8, null, CC), this.tagName = CC.tagName || "span", this.attrs = CC.class && CC.attributes ? uC(CC.attributes, {
          class: CC.class
        }) : CC.class ? {
          class: CC.class
        } : CC.attributes || jC
      }
      eq(CC) {
        return this == CC || CC instanceof dC && this.tagName == CC.tagName && SC(this.attrs, CC.attrs)
      }
      range(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
        if (CC >= DC) throw new RangeError("Mark decorations may not be empty");
        return super.range(CC, DC)
      }
    }
    dC.prototype.point = !1;
    class MC extends TC {
      constructor(CC) {
        super(-2e8, -2e8, null, CC)
      }
      eq(CC) {
        return CC instanceof MC && this.spec.class == CC.spec.class && SC(this.spec.attributes, CC.spec.attributes)
      }
      range(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
        if (DC != CC) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(CC, DC)
      }
    }
    MC.prototype.mapMode = oC.r.TrackBefore, MC.prototype.point = !0;
    class IC extends TC {
      constructor(CC, DC, lC, aC, PC, AC) {
        super(DC, lC, PC, CC), this.block = aC, this.isReplace = AC, this.mapMode = aC ? DC <= 0 ? oC.r.TrackBefore : oC.r.TrackAfter : oC.r.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? UC.WidgetRange : this.startSide <= 0 ? UC.WidgetBefore : UC.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(CC) {
        return CC instanceof IC && (DC = this.widget, lC = CC.widget, DC == lC || !!(DC && lC && DC.compare(lC))) && this.block == CC.block && this.startSide == CC.startSide && this.endSide == CC.endSide;
        var DC, lC
      }
      range(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
        if (this.isReplace && (CC > DC || CC == DC && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && DC != CC) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(CC, DC)
      }
    }

    function eC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: lC,
          inclusiveEnd: oC
        } = CC;
      return null == lC && (lC = CC.inclusive), null == oC && (oC = CC.inclusive), {
        start: null !== lC && void 0 !== lC ? lC : DC,
        end: null !== oC && void 0 !== oC ? oC : DC
      }
    }

    function qC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aC = lC.length - 1;
      aC >= 0 && lC[aC] + oC >= CC ? lC[aC] = Math.max(lC[aC], DC) : lC.push(CC, DC)
    }
    IC.prototype.point = !0;
    class tC extends oC.A {
      constructor(CC, DC) {
        super(), this.tagName = CC, this.attributes = DC
      }
      eq(CC) {
        return CC == this || CC instanceof tC && this.tagName == CC.tagName && SC(this.attributes, CC.attributes)
      }
      static create(CC) {
        return new tC(CC.tagName, CC.attributes || jC)
      }
      static set(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return oC.z.of(CC, DC)
      }
    }

    function FC(CC) {
      let DC;
      return DC = 11 == CC.nodeType ? CC.getSelection ? CC : CC.ownerDocument : CC, DC.getSelection()
    }

    function JC(CC, DC) {
      return !!DC && (CC == DC || CC.contains(1 != DC.nodeType ? DC.parentNode : DC))
    }

    function OC(CC, DC) {
      if (!DC.anchorNode) return !1;
      try {
        return JC(CC, DC.anchorNode)
      } catch (lC) {
        return !1
      }
    }

    function VC(CC) {
      return 3 == CC.nodeType ? oD(CC, 0, CC.nodeValue.length).getClientRects() : 1 == CC.nodeType ? CC.getClientRects() : []
    }

    function HC(CC, DC, lC, oC) {
      return !!lC && (fC(CC, DC, lC, oC, -1) || fC(CC, DC, lC, oC, 1))
    }

    function WC(CC) {
      for (var DC = 0;; DC++)
        if (!(CC = CC.previousSibling)) return DC
    }

    function mC(CC) {
      return 1 == CC.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(CC.nodeName)
    }

    function fC(CC, DC, lC, oC, aC) {
      for (;;) {
        if (CC == lC && DC == oC) return !0;
        if (DC == (aC < 0 ? 0 : GC(CC))) {
          if ("DIV" == CC.nodeName) return !1;
          let lC = CC.parentNode;
          if (!lC || 1 != lC.nodeType) return !1;
          DC = WC(CC) + (aC < 0 ? 0 : 1), CC = lC
        } else {
          if (1 != CC.nodeType) return !1;
          if (1 == (CC = CC.childNodes[DC + (aC < 0 ? -1 : 0)]).nodeType && "false" == CC.contentEditable) return !1;
          DC = aC < 0 ? GC(CC) : 0
        }
      }
    }

    function GC(CC) {
      return 3 == CC.nodeType ? CC.nodeValue.length : CC.childNodes.length
    }

    function gC(CC, DC) {
      let lC = DC ? CC.left : CC.right;
      return {
        left: lC,
        right: lC,
        top: CC.top,
        bottom: CC.bottom
      }
    }

    function zC(CC) {
      let DC = CC.visualViewport;
      return DC ? {
        left: 0,
        right: DC.width,
        top: 0,
        bottom: DC.height
      } : {
        left: 0,
        right: CC.innerWidth,
        top: 0,
        bottom: CC.innerHeight
      }
    }

    function YC(CC, DC) {
      let lC = DC.width / CC.offsetWidth,
        oC = DC.height / CC.offsetHeight;
      return (lC > .995 && lC < 1.005 || !isFinite(lC) || Math.abs(DC.width - CC.offsetWidth) < 1) && (lC = 1), (oC > .995 && oC < 1.005 || !isFinite(oC) || Math.abs(DC.height - CC.offsetHeight) < 1) && (oC = 1), {
        scaleX: lC,
        scaleY: oC
      }
    }

    function NC(CC) {
      let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        lC = CC.ownerDocument,
        oC = null,
        aC = null;
      for (let PC = CC.parentNode; PC && (PC != lC.body && (DC && !oC || !aC));)
        if (1 == PC.nodeType) !aC && PC.scrollHeight > PC.clientHeight && (aC = PC), DC && !oC && PC.scrollWidth > PC.clientWidth && (oC = PC), PC = PC.assignedSlot || PC.parentNode;
        else {
          if (11 != PC.nodeType) break;
          PC = PC.host
        } return {
        x: oC,
        y: aC
      }
    }
    tC.prototype.startSide = tC.prototype.endSide = -1;
    class pC {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(CC) {
        return this.anchorNode == CC.anchorNode && this.anchorOffset == CC.anchorOffset && this.focusNode == CC.focusNode && this.focusOffset == CC.focusOffset
      }
      setRange(CC) {
        let {
          anchorNode: DC,
          focusNode: lC
        } = CC;
        this.set(DC, Math.min(CC.anchorOffset, DC ? GC(DC) : 0), lC, Math.min(CC.focusOffset, lC ? GC(lC) : 0))
      }
      set(CC, DC, lC, oC) {
        this.anchorNode = CC, this.anchorOffset = DC, this.focusNode = lC, this.focusOffset = oC
      }
    }
    let CD, DD = null;

    function lD(CC) {
      if (CC.setActive) return CC.setActive();
      if (DD) return CC.focus(DD);
      let DC = [];
      for (let lC = CC; lC && (DC.push(lC, lC.scrollTop, lC.scrollLeft), lC != lC.ownerDocument); lC = lC.parentNode);
      if (CC.focus(null == DD ? {
          get preventScroll() {
            return DD = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !DD) {
        DD = !1;
        for (let CC = 0; CC < DC.length;) {
          let lC = DC[CC++],
            oC = DC[CC++],
            aC = DC[CC++];
          lC.scrollTop != oC && (lC.scrollTop = oC), lC.scrollLeft != aC && (lC.scrollLeft = aC)
        }
      }
    }

    function oD(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DC,
        oC = CD || (CD = document.createRange());
      return oC.setEnd(CC, lC), oC.setStart(CC, DC), oC
    }

    function aD(CC, DC, lC, oC) {
      let aC = {
        key: DC,
        code: DC,
        keyCode: lC,
        which: lC,
        cancelable: !0
      };
      oC && ({
        altKey: aC.altKey,
        ctrlKey: aC.ctrlKey,
        shiftKey: aC.shiftKey,
        metaKey: aC.metaKey
      } = oC);
      let PC = new KeyboardEvent("keydown", aC);
      PC.synthetic = !0, CC.dispatchEvent(PC);
      let AC = new KeyboardEvent("keyup", aC);
      return AC.synthetic = !0, CC.dispatchEvent(AC), PC.defaultPrevented || AC.defaultPrevented
    }

    function PD(CC) {
      return CC instanceof Window ? CC.pageYOffset > Math.max(0, CC.document.documentElement.scrollHeight - CC.innerHeight - 4) : CC.scrollTop > Math.max(1, CC.scrollHeight - CC.clientHeight - 4)
    }

    function AD(CC, DC) {
      for (let lC = CC, oC = DC;;) {
        if (3 == lC.nodeType && oC > 0) return {
          node: lC,
          offset: oC
        };
        if (1 == lC.nodeType && oC > 0) {
          if ("false" == lC.contentEditable) return null;
          lC = lC.childNodes[oC - 1], oC = GC(lC)
        } else {
          if (!lC.parentNode || mC(lC)) return null;
          oC = WC(lC), lC = lC.parentNode
        }
      }
    }

    function KD(CC, DC) {
      for (let lC = CC, oC = DC;;) {
        if (3 == lC.nodeType && oC < lC.nodeValue.length) return {
          node: lC,
          offset: oC
        };
        if (1 == lC.nodeType && oC < lC.childNodes.length) {
          if ("false" == lC.contentEditable) return null;
          lC = lC.childNodes[oC], oC = 0
        } else {
          if (!lC.parentNode || mC(lC)) return null;
          oC = WC(lC) + 1, lC = lC.parentNode
        }
      }
    }
    wC.safari && wC.safari_version >= 26 && (DD = !1);
    class LD {
      constructor(CC, DC) {
        let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = CC, this.offset = DC, this.precise = lC
      }
      static before(CC, DC) {
        return new LD(CC.parentNode, WC(CC), DC)
      }
      static after(CC, DC) {
        return new LD(CC.parentNode, WC(CC) + 1, DC)
      }
    }
    var vD = function(CC) {
      return CC[CC.LTR = 0] = "LTR", CC[CC.RTL = 1] = "RTL", CC
    }(vD || (vD = {}));
    const bD = vD.LTR,
      cD = vD.RTL;

    function hD(CC) {
      let DC = [];
      for (let lC = 0; lC < CC.length; lC++) DC.push(1 << +CC[lC]);
      return DC
    }
    const kD = hD("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      QD = hD("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      rD = Object.create(null),
      yD = [];
    for (let dA of ["()", "[]", "{}"]) {
      let CC = dA.charCodeAt(0),
        DC = dA.charCodeAt(1);
      rD[CC] = DC, rD[DC] = -CC
    }

    function iD(CC) {
      return CC <= 247 ? kD[CC] : 1424 <= CC && CC <= 1524 ? 2 : 1536 <= CC && CC <= 1785 ? QD[CC - 1536] : 1774 <= CC && CC <= 2220 ? 4 : 8192 <= CC && CC <= 8204 ? 256 : 64336 <= CC && CC <= 65023 ? 4 : 1
    }
    const XD = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class RD {
      get dir() {
        return this.level % 2 ? cD : bD
      }
      constructor(CC, DC, lC) {
        this.from = CC, this.to = DC, this.level = lC
      }
      side(CC, DC) {
        return this.dir == DC == CC ? this.to : this.from
      }
      forward(CC, DC) {
        return CC == (this.dir == DC)
      }
      static find(CC, DC, lC, oC) {
        let aC = -1;
        for (let PC = 0; PC < CC.length; PC++) {
          let AC = CC[PC];
          if (AC.from <= DC && AC.to >= DC) {
            if (AC.level == lC) return PC;
            (aC < 0 || (0 != oC ? oC < 0 ? AC.from < DC : AC.to > DC : CC[aC].level > AC.level)) && (aC = PC)
          }
        }
        if (aC < 0) throw new RangeError("Index out of range");
        return aC
      }
    }

    function ED(CC, DC) {
      if (CC.length != DC.length) return !1;
      for (let lC = 0; lC < CC.length; lC++) {
        let oC = CC[lC],
          aC = DC[lC];
        if (oC.from != aC.from || oC.to != aC.to || oC.direction != aC.direction || !ED(oC.inner, aC.inner)) return !1
      }
      return !0
    }
    const xD = [];

    function nD(CC, DC, lC, oC, aC, PC, AC) {
      let KC = oC % 2 ? 2 : 1;
      if (oC % 2 == aC % 2)
        for (let LC = DC, vC = 0; LC < lC;) {
          let DC = !0,
            bC = !1;
          if (vC == PC.length || LC < PC[vC].from) {
            let CC = xD[LC];
            CC != KC && (DC = !1, bC = 16 == CC)
          }
          let cC = DC || 1 != KC ? null : [],
            hC = DC ? oC : oC + 1,
            kC = LC;
          CC: for (;;)
            if (vC < PC.length && kC == PC[vC].from) {
              if (bC) break CC;
              let QC = PC[vC];
              if (!DC)
                for (let CC = QC.to, DC = vC + 1;;) {
                  if (CC == lC) break CC;
                  if (!(DC < PC.length && PC[DC].from == CC)) {
                    if (xD[CC] == KC) break CC;
                    break
                  }
                  CC = PC[DC++].to
                }
              if (vC++, cC) cC.push(QC);
              else {
                QC.from > LC && AC.push(new RD(LC, QC.from, hC)), wD(CC, QC.direction == bD != !(hC % 2) ? oC + 1 : oC, aC, QC.inner, QC.from, QC.to, AC), LC = QC.to
              }
              kC = QC.to
            } else {
              if (kC == lC || (DC ? xD[kC] != KC : xD[kC] == KC)) break;
              kC++
            } cC ? nD(CC, LC, kC, oC + 1, aC, cC, AC) : LC < kC && AC.push(new RD(LC, kC, hC)), LC = kC
        } else
          for (let LC = lC, vC = PC.length; LC > DC;) {
            let lC = !0,
              bC = !1;
            if (!vC || LC > PC[vC - 1].to) {
              let CC = xD[LC - 1];
              CC != KC && (lC = !1, bC = 16 == CC)
            }
            let cC = lC || 1 != KC ? null : [],
              hC = lC ? oC : oC + 1,
              kC = LC;
            CC: for (;;)
              if (vC && kC == PC[vC - 1].to) {
                if (bC) break CC;
                let QC = PC[--vC];
                if (!lC)
                  for (let CC = QC.from, lC = vC;;) {
                    if (CC == DC) break CC;
                    if (!lC || PC[lC - 1].to != CC) {
                      if (xD[CC - 1] == KC) break CC;
                      break
                    }
                    CC = PC[--lC].from
                  }
                if (cC) cC.push(QC);
                else {
                  QC.to < LC && AC.push(new RD(QC.to, LC, hC)), wD(CC, QC.direction == bD != !(hC % 2) ? oC + 1 : oC, aC, QC.inner, QC.from, QC.to, AC), LC = QC.from
                }
                kC = QC.from
              } else {
                if (kC == DC || (lC ? xD[kC - 1] != KC : xD[kC - 1] == KC)) break;
                kC--
              } cC ? nD(CC, kC, LC, oC + 1, aC, cC, AC) : kC < LC && AC.push(new RD(kC, LC, hC)), LC = kC
          }
    }

    function wD(CC, DC, lC, oC, aC, PC, AC) {
      let KC = DC % 2 ? 2 : 1;
      ! function(CC, DC, lC, oC, aC) {
        for (let PC = 0; PC <= oC.length; PC++) {
          let AC = PC ? oC[PC - 1].to : DC,
            KC = PC < oC.length ? oC[PC].from : lC,
            LC = PC ? 256 : aC;
          for (let DC = AC, lC = LC, oC = LC; DC < KC; DC++) {
            let aC = iD(CC.charCodeAt(DC));
            512 == aC ? aC = lC : 8 == aC && 4 == oC && (aC = 16), xD[DC] = 4 == aC ? 2 : aC, 7 & aC && (oC = aC), lC = aC
          }
          for (let CC = AC, DC = LC, oC = LC; CC < KC; CC++) {
            let aC = xD[CC];
            if (128 == aC) CC < KC - 1 && DC == xD[CC + 1] && 24 & DC ? aC = xD[CC] = DC : xD[CC] = 256;
            else if (64 == aC) {
              let aC = CC + 1;
              for (; aC < KC && 64 == xD[aC];) aC++;
              let PC = CC && 8 == DC || aC < lC && 8 == xD[aC] ? 1 == oC ? 1 : 8 : 256;
              for (let DC = CC; DC < aC; DC++) xD[DC] = PC;
              CC = aC - 1
            } else 8 == aC && 1 == oC && (xD[CC] = 1);
            DC = aC, 7 & aC && (oC = aC)
          }
        }
      }(CC, aC, PC, oC, KC),
      function(CC, DC, lC, oC, aC) {
        let PC = 1 == aC ? 2 : 1;
        for (let AC = 0, KC = 0, LC = 0; AC <= oC.length; AC++) {
          let vC = AC ? oC[AC - 1].to : DC,
            bC = AC < oC.length ? oC[AC].from : lC;
          for (let DC, lC, oC, AC = vC; AC < bC; AC++)
            if (lC = rD[DC = CC.charCodeAt(AC)])
              if (lC < 0) {
                for (let CC = KC - 3; CC >= 0; CC -= 3)
                  if (yD[CC + 1] == -lC) {
                    let DC = yD[CC + 2],
                      lC = 2 & DC ? aC : 4 & DC ? 1 & DC ? PC : aC : 0;
                    lC && (xD[AC] = xD[yD[CC]] = lC), KC = CC;
                    break
                  }
              } else {
                if (189 == yD.length) break;
                yD[KC++] = AC, yD[KC++] = DC, yD[KC++] = LC
              }
          else if (2 == (oC = xD[AC]) || 1 == oC) {
            let CC = oC == aC;
            LC = CC ? 0 : 1;
            for (let DC = KC - 3; DC >= 0; DC -= 3) {
              let lC = yD[DC + 2];
              if (2 & lC) break;
              if (CC) yD[DC + 2] |= 2;
              else {
                if (4 & lC) break;
                yD[DC + 2] |= 4
              }
            }
          }
        }
      }(CC, aC, PC, oC, KC),
      function(CC, DC, lC, oC) {
        for (let aC = 0, PC = oC; aC <= lC.length; aC++) {
          let AC = aC ? lC[aC - 1].to : CC,
            KC = aC < lC.length ? lC[aC].from : DC;
          for (let LC = AC; LC < KC;) {
            let AC = xD[LC];
            if (256 == AC) {
              let AC = LC + 1;
              for (;;)
                if (AC == KC) {
                  if (aC == lC.length) break;
                  AC = lC[aC++].to, KC = aC < lC.length ? lC[aC].from : DC
                } else {
                  if (256 != xD[AC]) break;
                  AC++
                } let vC = 1 == PC,
                bC = vC == (1 == (AC < DC ? xD[AC] : oC)) ? vC ? 1 : 2 : oC;
              for (let DC = AC, oC = aC, PC = oC ? lC[oC - 1].to : CC; DC > LC;) DC == PC && (DC = lC[--oC].from, PC = oC ? lC[oC - 1].to : CC), xD[--DC] = bC;
              LC = AC
            } else PC = AC, LC++
          }
        }
      }(aC, PC, oC, KC), nD(CC, aC, PC, DC, lC, oC, AC)
    }

    function uD(CC, DC, lC) {
      if (!CC) return [new RD(0, 0, DC == cD ? 1 : 0)];
      if (DC == bD && !lC.length && !XD.test(CC)) return jD(CC.length);
      if (lC.length)
        for (; CC.length > xD.length;) xD[xD.length] = 256;
      let oC = [],
        aC = DC == bD ? 0 : 1;
      return wD(CC, aC, aC, lC, 0, CC.length, oC), oC
    }

    function jD(CC) {
      return [new RD(0, CC, 0)]
    }
    let SD = "";

    function BD(CC, DC, lC, aC, PC) {
      var AC;
      let KC = aC.head - CC.from,
        LC = RD.find(DC, KC, null !== (AC = aC.bidiLevel) && void 0 !== AC ? AC : -1, aC.assoc),
        vC = DC[LC],
        bC = vC.side(PC, lC);
      if (KC == bC) {
        let CC = LC += PC ? 1 : -1;
        if (CC < 0 || CC >= DC.length) return null;
        vC = DC[LC = CC], KC = vC.side(!PC, lC), bC = vC.side(PC, lC)
      }
      let cC = (0, oC.V)(CC.text, KC, vC.forward(PC, lC));
      (cC < vC.from || cC > vC.to) && (cC = bC), SD = CC.text.slice(Math.min(KC, cC), Math.max(KC, cC));
      let hC = LC == (PC ? DC.length - 1 : 0) ? null : DC[LC + (PC ? 1 : -1)];
      return hC && cC == bC && hC.level + (PC ? 0 : 1) < vC.level ? oC.j.cursor(hC.side(!PC, lC) + CC.from, hC.forward(PC, lC) ? 1 : -1, hC.level) : oC.j.cursor(cC + CC.from, vC.forward(PC, lC) ? -1 : 1, vC.level)
    }

    function sD(CC, DC, lC) {
      for (let oC = DC; oC < lC; oC++) {
        let DC = iD(CC.charCodeAt(oC));
        if (1 == DC) return bD;
        if (2 == DC || 4 == DC) return cD
      }
      return bD
    }
    const ZD = oC.n.define(),
      UD = oC.n.define(),
      TD = oC.n.define(),
      dD = oC.n.define(),
      MD = oC.n.define(),
      ID = oC.n.define(),
      eD = oC.n.define(),
      qD = oC.n.define(),
      tD = oC.n.define(),
      FD = oC.n.define({
        combine: CC => CC.some((CC => CC))
      }),
      JD = oC.n.define({
        combine: CC => CC.some((CC => CC))
      }),
      OD = oC.n.define();
    class VD {
      constructor(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = CC, this.y = DC, this.x = lC, this.yMargin = oC, this.xMargin = aC, this.isSnapshot = PC
      }
      map(CC) {
        return CC.empty ? this : new VD(this.range.map(CC), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(CC) {
        return this.range.to <= CC.doc.length ? this : new VD(oC.j.cursor(CC.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const HD = oC.D.define({
        map: (CC, DC) => CC.map(DC)
      }),
      WD = oC.D.define();

    function mD(CC, DC, lC) {
      let oC = CC.facet(dD);
      oC.length ? oC[0](DC) : window.onerror && window.onerror(String(DC), lC, void 0, void 0, DC) || (lC ? console.error(lC + ":", DC) : console.error(DC))
    }
    const fD = oC.n.define({
      combine: CC => !CC.length || CC[0]
    });
    let GD = 0;
    const gD = oC.n.define({
      combine: CC => CC.filter(((DC, lC) => {
        for (let oC = 0; oC < lC; oC++)
          if (CC[oC].plugin == DC.plugin) return !1;
        return !0
      }))
    });
    class zD {
      constructor(CC, DC, lC, oC, aC) {
        this.id = CC, this.create = DC, this.domEventHandlers = lC, this.domEventObservers = oC, this.baseExtensions = aC(this), this.extension = this.baseExtensions.concat(gD.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(CC) {
        return this.baseExtensions.concat(gD.of({
          plugin: this,
          arg: CC
        }))
      }
      static define(CC, DC) {
        const {
          eventHandlers: lC,
          eventObservers: oC,
          provide: aC,
          Pl: PC
        } = DC || {};
        return new zD(GD++, CC, lC, oC, (CC => {
          let DC = [];
          return PC && DC.push(Cl.of((DC => {
            let lC = DC.plugin(CC);
            return lC ? PC(lC) : TC.none
          }))), aC && DC.push(aC(CC)), DC
        }))
      }
      static fromClass(CC, DC) {
        return zD.define(((DC, lC) => new CC(DC, lC)), DC)
      }
    }
    class YD {
      constructor(CC) {
        this.spec = CC, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(CC) {
        if (this.value) {
          if (this.mustUpdate) {
            let CC = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(CC)
            } catch (DC) {
              if (mD(CC.state, DC, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (lC) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(CC, this.spec.arg)
        } catch (DC) {
          mD(CC.state, DC, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(CC) {
        var DC;
        if (null === (DC = this.value) || void 0 === DC ? void 0 : DC.destroy) try {
          this.value.destroy()
        } catch (lC) {
          mD(CC.state, lC, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const ND = oC.n.define(),
      pD = oC.n.define(),
      Cl = oC.n.define(),
      Dl = oC.n.define(),
      ll = oC.n.define(),
      ol = oC.n.define(),
      al = oC.n.define();

    function Pl(CC, DC) {
      let lC = CC.state.facet(al);
      if (!lC.length) return lC;
      let aC = lC.map((DC => DC instanceof Function ? DC(CC) : DC)),
        PC = [];
      return oC.z.spans(aC, DC.from, DC.to, {
        point() {},
        span(CC, lC, oC, aC) {
          let AC = CC - DC.from,
            KC = lC - DC.from,
            LC = PC;
          for (let PC = oC.length - 1; PC >= 0; PC--, aC--) {
            let CC, lC = oC[PC].spec.bidiIsolate;
            if (null == lC && (lC = sD(DC.text, AC, KC)), aC > 0 && LC.length && (CC = LC[LC.length - 1]).to == AC && CC.direction == lC) CC.to = KC, LC = CC.inner;
            else {
              let CC = {
                from: AC,
                to: KC,
                direction: lC,
                inner: []
              };
              LC.push(CC), LC = CC.inner
            }
          }
        }
      }), PC
    }
    const Al = oC.n.define();

    function Kl(CC) {
      let DC = 0,
        lC = 0,
        oC = 0,
        aC = 0;
      for (let PC of CC.state.facet(Al)) {
        let AC = PC(CC);
        AC && (null != AC.left && (DC = Math.max(DC, AC.left)), null != AC.right && (lC = Math.max(lC, AC.right)), null != AC.top && (oC = Math.max(oC, AC.top)), null != AC.bottom && (aC = Math.max(aC, AC.bottom)))
      }
      return {
        left: DC,
        right: lC,
        top: oC,
        bottom: aC
      }
    }
    const Ll = oC.n.define();
    class vl {
      constructor(CC, DC, lC, oC) {
        this.fromA = CC, this.toA = DC, this.fromB = lC, this.toB = oC
      }
      join(CC) {
        return new vl(Math.min(this.fromA, CC.fromA), Math.max(this.toA, CC.toA), Math.min(this.fromB, CC.fromB), Math.max(this.toB, CC.toB))
      }
      addToSet(CC) {
        let DC = CC.length,
          lC = this;
        for (; DC > 0; DC--) {
          let oC = CC[DC - 1];
          if (!(oC.fromA > lC.toA)) {
            if (oC.toA < lC.fromA) break;
            lC = lC.join(oC), CC.splice(DC - 1, 1)
          }
        }
        return CC.splice(DC, 0, lC), CC
      }
      static extendWithRanges(CC, DC) {
        if (0 == DC.length) return CC;
        let lC = [];
        for (let oC = 0, aC = 0, PC = 0;;) {
          let AC = oC < CC.length ? CC[oC].fromB : 1e9,
            KC = aC < DC.length ? DC[aC] : 1e9,
            LC = Math.min(AC, KC);
          if (1e9 == LC) break;
          let vC = LC + PC,
            bC = LC,
            cC = vC;
          for (;;)
            if (aC < DC.length && DC[aC] <= bC) {
              let lC = DC[aC + 1];
              aC += 2, bC = Math.max(bC, lC);
              for (let DC = oC; DC < CC.length && CC[DC].fromB <= bC; DC++) PC = CC[DC].toA - CC[DC].toB;
              cC = Math.max(cC, lC + PC)
            } else {
              if (!(oC < CC.length && CC[oC].fromB <= bC)) break;
              {
                let DC = CC[oC++];
                bC = Math.max(bC, DC.toB), cC = Math.max(cC, DC.toA), PC = DC.toA - DC.toB
              }
            } lC.push(new vl(vC, cC, LC, bC))
        }
        return lC
      }
    }
    class bl {
      constructor(CC, DC, lC) {
        this.view = CC, this.state = DC, this.transactions = lC, this.flags = 0, this.startState = CC.state, this.changes = oC.ChangeSet.empty(this.startState.doc.length);
        for (let oC of lC) this.changes = this.changes.compose(oC.changes);
        let aC = [];
        this.changes.iterChangedRanges(((CC, DC, lC, oC) => aC.push(new vl(CC, DC, lC, oC)))), this.changedRanges = aC
      }
      static create(CC, DC, lC) {
        return new bl(CC, DC, lC)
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
        return this.transactions.some((CC => CC.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const cl = [];
    class hl {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = CC, this.length = DC, this.flags = lC, this.parent = null, CC.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return cl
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
      sync(CC) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let CC = this.domAttrs;
          CC && function(CC, DC) {
            for (let lC = CC.attributes.length - 1; lC >= 0; lC--) {
              let oC = CC.attributes[lC].name;
              null == DC[oC] && CC.removeAttribute(oC)
            }
            for (let lC in DC) {
              let oC = DC[lC];
              "style" == lC ? CC.style.cssText = oC : CC.getAttribute(lC) != oC && CC.setAttribute(lC, oC)
            }
          }(this.dom, CC)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(CC) {
        this.dom = CC, CC.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let lC of this.children) {
          if (lC == CC) return DC;
          DC += lC.length + lC.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(CC) {
        return this.posBefore(CC) + CC.length
      }
      covers(CC) {
        return !0
      }
      coordsIn(CC, DC) {
        return null
      }
      domPosFor(CC, DC) {
        let lC = WC(this.dom),
          oC = this.length ? CC > 0 : DC > 0;
        return new LD(this.parent.dom, lC + (oC ? 1 : 0), 0 == CC || CC == this.length)
      }
      markDirty(CC) {
        this.flags &= -3, CC && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let CC = this; CC; CC = CC.parent)
          if (CC instanceof rl) return CC;
        return null
      }
      static get(CC) {
        return CC.cmTile
      }
    }
    class kl extends hl {
      constructor(CC) {
        super(CC, 0), this._children = []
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
      append(CC) {
        this.children.push(CC), CC.parent = this
      }
      sync(CC) {
        if (2 & this.flags) return;
        super.sync(CC);
        let DC, lC = this.dom,
          oC = null,
          aC = (null === CC || void 0 === CC ? void 0 : CC.node) == lC ? CC : null,
          PC = 0;
        for (let AC of this.children) {
          if (AC.sync(CC), PC += AC.length + AC.breakAfter, DC = oC ? oC.nextSibling : lC.firstChild, aC && DC != AC.dom && (aC.written = !0), AC.dom.parentNode == lC)
            for (; DC && DC != AC.dom;) DC = Ql(DC);
          else lC.insertBefore(AC.dom, DC);
          oC = AC.dom
        }
        for (DC = oC ? oC.nextSibling : lC.firstChild, aC && DC && (aC.written = !0); DC;) DC = Ql(DC);
        this.length = PC
      }
    }

    function Ql(CC) {
      let DC = CC.nextSibling;
      return CC.parentNode.removeChild(CC), DC
    }
    class rl extends kl {
      constructor(CC, DC) {
        super(DC), this.view = CC
      }
      owns(CC) {
        for (; CC; CC = CC.parent)
          if (CC == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(CC) {
        for (;;) {
          if (!CC) return null;
          let DC = hl.get(CC);
          if (DC && this.owns(DC)) return DC;
          CC = CC.parentNode
        }
      }
      blockTiles(CC) {
        for (let DC = [], lC = this, oC = 0, aC = 0;;)
          if (oC == lC.children.length) {
            if (!DC.length) return;
            lC = lC.parent, lC.breakAfter && aC++, oC = DC.pop()
          } else {
            let PC = lC.children[oC++];
            if (PC instanceof yl) DC.push(oC), lC = PC, oC = 0;
            else {
              let DC = aC + PC.length,
                lC = CC(PC, aC);
              if (void 0 !== lC) return lC;
              aC = DC + PC.breakAfter
            }
          }
      }
      resolveBlock(CC, DC) {
        let lC, oC, aC = -1,
          PC = -1;
        if (this.blockTiles(((AC, KC) => {
            let LC = KC + AC.length;
            if (CC >= KC && CC <= LC) {
              if (AC.isWidget() && DC >= -1 && DC <= 1) {
                if (32 & AC.flags) return !0;
                16 & AC.flags && (lC = void 0)
              }(KC < CC || CC == LC && (DC < -1 ? AC.length : AC.covers(1))) && (!lC || !AC.isWidget() && lC.isWidget()) && (lC = AC, aC = CC - KC), (LC > CC || CC == KC && (DC > 1 ? AC.length : AC.covers(-1))) && (!oC || !AC.isWidget() && oC.isWidget()) && (oC = AC, PC = CC - KC)
            }
          })), !lC && !oC) throw new Error("No tile at position " + CC);
        return lC && DC < 0 || !oC ? {
          tile: lC,
          offset: aC
        } : {
          tile: oC,
          offset: PC
        }
      }
    }
    class yl extends kl {
      constructor(CC, DC) {
        super(CC), this.wrapper = DC
      }
      isBlock() {
        return !0
      }
      covers(CC) {
        return !!this.children.length && (CC < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (CC, DC) {
        let lC = new yl(DC || document.createElement(CC.tagName), CC);
        return DC || (lC.flags |= 4), lC
      }
    }
    class il extends kl {
      constructor(CC, DC) {
        super(CC), this.attrs = DC
      }
      isLine() {
        return !0
      }
      static start(CC, DC, lC) {
        let oC = new il(DC || document.createElement("div"), CC);
        return DC && lC || (oC.flags |= 4), oC
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(CC, DC, lC) {
        let oC = null,
          aC = -1,
          PC = null,
          AC = -1;
        ! function CC(KC, LC) {
          for (let vC = 0, bC = 0; vC < KC.children.length && bC <= LC; vC++) {
            let cC = KC.children[vC],
              hC = bC + cC.length;
            hC >= LC && (cC.isComposite() ? CC(cC, LC - bC) : (!PC || PC.isHidden && (DC > 0 || lC && Xl(PC, cC))) && (hC > LC || 32 & cC.flags) ? (PC = cC, AC = LC - bC) : (bC < LC || 16 & cC.flags && !cC.isHidden) && (oC = cC, aC = LC - bC)), bC = hC
          }
        }(this, CC);
        let KC = (DC < 0 ? oC : PC) || oC || PC;
        return KC ? {
          tile: KC,
          offset: KC == oC ? aC : AC
        } : null
      }
      coordsIn(CC, DC) {
        let lC = this.resolveInline(CC, DC, !0);
        return lC ? lC.tile.coordsIn(Math.max(0, lC.offset), DC) : function(CC) {
          let DC = CC.dom.lastChild;
          if (!DC) return CC.dom.getBoundingClientRect();
          let lC = VC(DC);
          return lC[lC.length - 1] || null
        }(this)
      }
      domIn(CC, DC) {
        let lC = this.resolveInline(CC, DC);
        if (lC) {
          let {
            tile: CC,
            offset: oC
          } = lC;
          if (this.dom.contains(CC.dom)) return CC.isText() ? new LD(CC.dom, Math.min(CC.dom.nodeValue.length, oC)) : CC.domPosFor(oC, 16 & CC.flags ? 1 : 32 & CC.flags ? -1 : DC);
          let aC = lC.tile.parent,
            PC = !1;
          for (let DC of aC.children) {
            if (PC) return new LD(DC.dom, 0);
            DC == lC.tile && (PC = !0)
          }
        }
        return new LD(this.dom, 0)
      }
    }

    function Xl(CC, DC) {
      let lC = CC.coordsIn(0, 1),
        oC = DC.coordsIn(0, 1);
      return lC && oC && oC.top < lC.bottom
    }
    class Rl extends kl {
      constructor(CC, DC) {
        super(CC), this.mark = DC
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (CC, DC) {
        let lC = new Rl(DC || document.createElement(CC.tagName), CC);
        return DC || (lC.flags |= 4), lC
      }
    }
    class El extends hl {
      constructor(CC, DC) {
        super(CC, DC.length), this.text = DC
      }
      sync(CC) {
        2 & this.flags || (super.sync(CC), this.dom.nodeValue != this.text && (CC && CC.node == this.dom && (CC.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(CC, DC) {
        let lC = this.dom.nodeValue.length;
        CC > lC && (CC = lC);
        let oC = CC,
          aC = CC,
          PC = 0;
        0 == CC && DC < 0 || CC == lC && DC >= 0 ? wC.chrome || wC.gecko || (CC ? (oC--, PC = 1) : aC < lC && (aC++, PC = -1)) : DC < 0 ? oC-- : aC < lC && aC++;
        let AC = oD(this.dom, oC, aC).getClientRects();
        if (!AC.length) return null;
        let KC = AC[(PC ? PC < 0 : DC >= 0) ? 0 : AC.length - 1];
        return wC.safari && !PC && 0 == KC.width && (KC = Array.prototype.find.call(AC, (CC => CC.width)) || KC), PC ? gC(KC, PC < 0) : KC || null
      }
      static of (CC, DC) {
        let lC = new El(DC || document.createTextNode(CC), CC);
        return DC || (lC.flags |= 2), lC
      }
    }
    class xl extends hl {
      constructor(CC, DC, lC, oC) {
        super(CC, DC, oC), this.widget = lC
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(CC) {
        return !(48 & this.flags) && (this.flags & (CC < 0 ? 64 : 128)) > 0
      }
      coordsIn(CC, DC) {
        return this.coordsInWidget(CC, DC, !1)
      }
      coordsInWidget(CC, DC, lC) {
        let oC = this.widget.coordsAt(this.dom, CC, DC);
        if (oC) return oC;
        if (lC) return gC(this.dom.getBoundingClientRect(), this.length ? 0 == CC : DC <= 0);
        {
          let DC = this.dom.getClientRects(),
            lC = null;
          if (!DC.length) return null;
          let oC = !!(16 & this.flags) || !(32 & this.flags) && CC > 0;
          for (let aC = oC ? DC.length - 1 : 0; lC = DC[aC], !(CC > 0 ? 0 == aC : aC == DC.length - 1 || lC.top < lC.bottom); aC += oC ? -1 : 1);
          return gC(lC, !oC)
        }
      }
      get overrideDOMText() {
        if (!this.length) return oC.J.empty;
        let {
          root: CC
        } = this;
        if (!CC) return oC.J.empty;
        let DC = this.posAtStart;
        return CC.view.state.doc.slice(DC, DC + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (CC, DC, lC, oC, aC) {
        return aC || (aC = CC.toDOM(DC), CC.editable || (aC.contentEditable = "false")), new xl(aC, lC, CC, oC)
      }
    }
    class nl extends hl {
      constructor(CC) {
        let DC = document.createElement("img");
        DC.className = "cm-widgetBuffer", DC.setAttribute("aria-hidden", "true"), super(DC, 0, CC)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return oC.J.empty
      }
      coordsIn(CC) {
        return this.dom.getBoundingClientRect()
      }
    }
    class wl {
      constructor(CC) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = CC
      }
      advance(CC, DC, lC) {
        let {
          tile: oC,
          index: aC,
          beforeBreak: PC,
          parents: AC
        } = this;
        for (; CC || DC > 0;)
          if (oC.isComposite())
            if (PC) {
              if (!CC) break;
              lC && lC.break(), CC--, PC = !1
            } else if (aC == oC.children.length) {
          if (!CC && !AC.length) break;
          lC && lC.leave(oC), PC = !!oC.breakAfter, ({
            tile: oC,
            index: aC
          } = AC.pop()), aC++
        } else {
          let KC = oC.children[aC],
            LC = KC.breakAfter;
          !(DC > 0 ? KC.length <= CC : KC.length < CC) || lC && !1 === lC.skip(KC, 0, KC.length) && KC.isComposite ? (AC.push({
            tile: oC,
            index: aC
          }), oC = KC, aC = 0, lC && KC.isComposite() && lC.enter(KC)) : (PC = !!LC, aC++, CC -= KC.length)
        } else if (aC == oC.length) PC = !!oC.breakAfter, ({
          tile: oC,
          index: aC
        } = AC.pop()), aC++;
        else {
          if (!CC) break;
          {
            let DC = Math.min(CC, oC.length - aC);
            lC && lC.skip(oC, aC, aC + DC), CC -= DC, aC += DC
          }
        }
        return this.tile = oC, this.index = aC, this.beforeBreak = PC, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class ul {
      constructor(CC, DC, lC, oC) {
        this.from = CC, this.to = DC, this.wrapper = lC, this.rank = oC
      }
    }
    class jl {
      constructor(CC, DC, lC) {
        this.cache = CC, this.root = DC, this.blockWrappers = lC, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(CC, DC, lC, oC) {
        var aC;
        this.flushBuffer();
        let PC = this.ensureMarks(DC, lC),
          AC = PC.lastChild;
        if (AC && AC.isText() && !(8 & AC.flags) && AC.length + CC.length < 512) {
          this.cache.reused.set(AC, 2), (PC.children[PC.children.length - 1] = new El(AC.dom, AC.text + CC)).parent = PC
        } else PC.append(oC || El.of(CC, null === (aC = this.cache.find(El)) || void 0 === aC ? void 0 : aC.dom));
        this.pos += CC.length, this.afterWidget = null
      }
      addComposition(CC, DC) {
        let lC = this.curLine;
        lC.dom != DC.line.dom && (lC.setDOM(this.cache.reused.has(DC.line) ? dl(DC.line.dom) : DC.line.dom), this.cache.reused.set(DC.line, 2));
        let oC = lC;
        for (let AC = DC.marks.length - 1; AC >= 0; AC--) {
          let CC = DC.marks[AC],
            lC = oC.lastChild;
          if (lC instanceof Rl && lC.mark.eq(CC.mark)) lC.dom != CC.dom && lC.setDOM(dl(CC.dom)), oC = lC;
          else {
            if (this.cache.reused.get(CC)) {
              let DC = hl.get(CC.dom);
              DC && DC.setDOM(dl(CC.dom))
            }
            let DC = Rl.of(CC.mark, CC.dom);
            oC.append(DC), oC = DC
          }
          this.cache.reused.set(CC, 2)
        }
        let aC = hl.get(CC.text);
        aC && this.cache.reused.set(aC, 2);
        let PC = new El(CC.text, CC.text.nodeValue);
        PC.flags |= 8, oC.append(PC)
      }
      addInlineWidget(CC, DC, lC) {
        let oC = this.afterWidget && 48 & CC.flags && (48 & this.afterWidget.flags) == (48 & CC.flags);
        oC || this.flushBuffer();
        let aC = this.ensureMarks(DC, lC);
        oC || 16 & CC.flags || aC.append(this.getBuffer(1)), aC.append(CC), this.pos += CC.length, this.afterWidget = CC
      }
      addMark(CC, DC, lC) {
        this.flushBuffer(), this.ensureMarks(DC, lC).append(CC), this.pos += CC.length, this.afterWidget = null
      }
      addBlockWidget(CC) {
        this.getBlockPos().append(CC), this.pos += CC.length, this.lastBlock = CC, this.endLine()
      }
      continueWidget(CC) {
        (this.afterWidget || this.lastBlock).length += CC, this.pos += CC
      }
      addLineStart(CC, DC) {
        var lC;
        CC || (CC = Tl);
        let oC = il.start(CC, DC || (null === (lC = this.cache.find(il)) || void 0 === lC ? void 0 : lC.dom), !!DC);
        this.getBlockPos().append(this.lastBlock = this.curLine = oC)
      }
      addLine(CC) {
        this.getBlockPos().append(CC), this.pos += CC.length, this.lastBlock = CC, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(CC) {
        this.blockPosCovered() || this.addLineStart(CC)
      }
      ensureLine(CC) {
        this.curLine || this.addLineStart(CC)
      }
      ensureMarks(CC, DC) {
        var lC;
        let oC = this.curLine;
        for (let aC = CC.length - 1; aC >= 0; aC--) {
          let PC, AC = CC[aC];
          if (DC > 0 && (PC = oC.lastChild) && PC instanceof Rl && PC.mark.eq(AC)) oC = PC, DC--;
          else {
            let CC = Rl.of(AC, null === (lC = this.cache.find(Rl, (CC => CC.mark.eq(AC)))) || void 0 === lC ? void 0 : lC.dom);
            oC.append(CC), oC = CC, DC = 0
          }
        }
        return oC
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let CC = this.curLine.lastChild;
          CC && Ul(this.curLine, !1) && ("BR" == CC.dom.nodeName || !CC.isWidget() || wC.ios && Ul(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(Il, 0, 32) || new xl(Il.toDOM(), 0, Il, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let CC = this.wrappers.length - 1; CC >= 0; CC--) this.wrappers[CC].to < this.pos && this.wrappers.splice(CC, 1);
        for (let CC = this.blockWrappers; CC.value && CC.from <= this.pos; CC.next())
          if (CC.to >= this.pos) {
            let DC = new ul(CC.from, CC.to, CC.value, CC.rank),
              lC = this.wrappers.length;
            for (; lC > 0 && (this.wrappers[lC - 1].rank - DC.rank || this.wrappers[lC - 1].to - DC.to) < 0;) lC--;
            this.wrappers.splice(lC, 0, DC)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var CC;
        this.updateBlockWrappers();
        let DC = this.root;
        for (let lC of this.wrappers) {
          let oC = DC.lastChild;
          if (lC.from < this.pos && oC instanceof yl && oC.wrapper.eq(lC.wrapper)) DC = oC;
          else {
            let oC = yl.of(lC.wrapper, null === (CC = this.cache.find(yl, (CC => CC.wrapper.eq(lC.wrapper)))) || void 0 === CC ? void 0 : CC.dom);
            DC.append(oC), DC = oC
          }
        }
        return DC
      }
      blockPosCovered() {
        let CC = this.lastBlock;
        return null != CC && !CC.breakAfter && (!CC.isWidget() || (160 & CC.flags) > 0)
      }
      getBuffer(CC) {
        let DC = 2 | (CC < 0 ? 16 : 32),
          lC = this.cache.find(nl, void 0, 1);
        return lC && (lC.flags = DC), lC || new nl(DC)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class Sl {
      constructor(CC) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = CC.iter()
      }
      skip(CC) {
        this.textOff + CC <= this.text.length ? this.textOff += CC : (this.skipCount += CC - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(CC) {
        if (this.textOff == this.text.length) {
          let {
            value: DC,
            lineBreak: lC,
            done: oC
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, oC) throw new Error("Ran out of text content when drawing inline views");
          this.text = DC;
          let aC = this.textOff = Math.min(CC, DC.length);
          return lC ? null : DC.slice(0, aC)
        }
        let DC = Math.min(this.text.length, this.textOff + CC),
          lC = this.text.slice(this.textOff, DC);
        return this.textOff = DC, lC
      }
    }
    const Bl = [xl, il, El, Rl, nl, yl, rl];
    for (let dA = 0; dA < Bl.length; dA++) Bl[dA].bucket = dA;
    class sl {
      constructor(CC) {
        this.view = CC, this.buckets = Bl.map((() => [])), this.index = Bl.map((() => 0)), this.reused = new Map
      }
      add(CC) {
        let DC = CC.constructor.bucket,
          lC = this.buckets[DC];
        lC.length < 6 ? lC.push(CC) : lC[this.index[DC] = (this.index[DC] + 1) % 6] = CC
      }
      find(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          oC = CC.bucket,
          aC = this.buckets[oC],
          PC = this.index[oC];
        for (let AC = aC.length - 1; AC >= 0; AC--) {
          let CC = (AC + PC) % aC.length,
            KC = aC[CC];
          if ((!DC || DC(KC)) && !this.reused.has(KC)) return aC.splice(CC, 1), CC < PC && this.index[oC]--, this.reused.set(KC, lC), KC
        }
        return null
      }
      findWidget(CC, DC, lC) {
        let oC = this.buckets[0];
        if (oC.length)
          for (let aC = 0, PC = 0;; aC++) {
            if (aC == oC.length) {
              if (PC) return null;
              PC = 1, aC = 0
            }
            let AC = oC[aC];
            if (!this.reused.has(AC) && (0 == PC ? AC.widget.compare(CC) : AC.widget.constructor == CC.constructor && CC.updateDOM(AC.dom, this.view, AC.widget))) return oC.splice(aC, 1), aC < this.index[0] && this.index[0]--, AC.widget == CC && AC.length == DC && (497 & AC.flags) == lC ? (this.reused.set(AC, 1), AC) : (this.reused.set(AC, 2), new xl(AC.dom, DC, CC, -498 & AC.flags | lC))
          }
      }
      reuse(CC) {
        return this.reused.set(CC, 1), CC
      }
      maybeReuse(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(CC)) return this.reused.set(CC, DC), CC.dom
      }
      clear() {
        for (let CC = 0; CC < this.buckets.length; CC++) this.buckets[CC].length = this.index[CC] = 0
      }
    }
    class Zl {
      constructor(CC, DC, lC, aC, PC) {
        this.view = CC, this.Pl = aC, this.disallowBlockEffectsFor = PC, this.openWidget = !1, this.openMarks = 0, this.cache = new sl(CC), this.text = new Sl(CC.state.doc), this.builder = new jl(this.cache, new rl(CC, CC.contentDOM), oC.z.iter(lC)), this.cache.reused.set(DC, 2), this.old = new wl(DC), this.reuseWalker = {
          skip: (CC, DC, lC) => {
            if (this.cache.add(CC), CC.isComposite()) return !1
          },
          enter: CC => this.cache.add(CC),
          leave: () => {},
          break: () => {}
        }
      }
      run(CC, DC) {
        let lC = DC && this.getCompositionContext(DC.text);
        for (let oC = 0, aC = 0, PC = 0;;) {
          let AC = PC < CC.length ? CC[PC++] : null,
            KC = AC ? AC.fromA : this.old.root.length;
          if (KC > oC) {
            let CC = KC - oC;
            this.preserve(CC, !PC, !AC), oC = KC, aC += CC
          }
          if (!AC) break;
          DC && AC.fromA <= DC.range.fromA && AC.toA >= DC.range.toA ? (this.forward(AC.fromA, DC.range.fromA, DC.range.fromA < DC.range.toA ? 1 : -1), this.emit(aC, DC.range.fromB), this.cache.clear(), this.builder.addComposition(DC, lC), this.text.skip(DC.range.toB - DC.range.fromB), this.forward(DC.range.fromA, AC.toA), this.emit(DC.range.toB, AC.toB)) : (this.forward(AC.fromA, AC.toA), this.emit(aC, AC.toB)), aC = AC.toB, oC = AC.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(CC, DC, lC) {
        let oC = function(CC) {
            let DC = [];
            for (let lC = CC.parents.length; lC > 1; lC--) {
              let oC = lC == CC.parents.length ? CC.tile : CC.parents[lC].tile;
              oC instanceof Rl && DC.push(oC.mark)
            }
            return DC
          }(this.old),
          aC = this.openMarks;
        this.old.advance(CC, lC ? 1 : -1, {
          skip: (CC, DC, lC) => {
            if (CC.isWidget())
              if (this.openWidget) this.builder.continueWidget(lC - DC);
              else {
                let PC = lC > 0 || DC < CC.length ? xl.of(CC.widget, this.view, lC - DC, 496 & CC.flags, this.cache.maybeReuse(CC)) : this.cache.reuse(CC);
                256 & PC.flags ? (PC.flags &= -2, this.builder.addBlockWidget(PC)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(PC, oC, aC), aC = oC.length)
              }
            else if (CC.isText()) this.builder.ensureLine(null), DC || lC != CC.length || this.cache.reused.has(CC) ? (this.cache.add(CC), this.builder.addText(CC.text.slice(DC, lC), oC, aC)) : this.builder.addText(CC.text, oC, aC, this.cache.reuse(CC)), aC = oC.length;
            else if (CC.isLine()) CC.flags &= -2, this.cache.reused.set(CC, 1), this.builder.addLine(CC);
            else if (CC instanceof nl) this.cache.add(CC);
            else {
              if (!(CC instanceof Rl)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(CC, oC, aC), this.cache.reused.set(CC, 1), aC = oC.length
            }
            this.openWidget = !1
          },
          enter: CC => {
            CC.isLine() ? this.builder.addLineStart(CC.attrs, this.cache.maybeReuse(CC)) : (this.cache.add(CC), CC instanceof Rl && oC.unshift(CC.mark)), this.openWidget = !1
          },
          leave: CC => {
            CC.isLine() ? oC.length && (oC.length = aC = 0) : CC instanceof Rl && (oC.shift(), aC = Math.min(aC, oC.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(CC)
      }
      emit(CC, DC) {
        let lC = null,
          aC = this.builder,
          PC = 0,
          AC = oC.z.spans(this.Pl, CC, DC, {
            point: (CC, DC, oC, AC, KC, LC) => {
              if (oC instanceof IC) {
                if (this.disallowBlockEffectsFor[LC]) {
                  if (oC.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (DC > this.view.state.doc.lineAt(CC).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (PC = AC.length, KC > AC.length) aC.continueWidget(DC - CC);
                else {
                  let PC = oC.widget || (oC.block ? Ml.block : Ml.inline),
                    LC = function(CC) {
                      let DC = CC.isReplace ? (CC.startSide < 0 ? 64 : 0) | (CC.endSide > 0 ? 128 : 0) : CC.startSide > 0 ? 32 : 16;
                      CC.block && (DC |= 256);
                      return DC
                    }(oC),
                    vC = this.cache.findWidget(PC, DC - CC, LC) || xl.of(PC, this.view, DC - CC, LC);
                  oC.block ? (oC.startSide > 0 && aC.addLineStartIfNotCovered(lC), aC.addBlockWidget(vC)) : (aC.ensureLine(lC), aC.addInlineWidget(vC, AC, KC))
                }
                lC = null
              } else lC = function(CC, DC) {
                let lC = DC.spec.attributes,
                  oC = DC.spec.class;
                if (!lC && !oC) return CC;
                CC || (CC = {
                  class: "cm-line"
                });
                lC && uC(lC, CC);
                oC && (CC.class += " " + oC);
                return CC
              }(lC, oC);
              DC > CC && this.text.skip(DC - CC)
            },
            span: (CC, DC, oC, PC) => {
              for (let AC = CC; AC < DC;) {
                let KC = this.text.next(Math.min(512, DC - AC));
                null == KC ? (aC.addLineStartIfNotCovered(lC), aC.addBreak(), AC++) : (aC.ensureLine(lC), aC.addText(KC, oC, AC == CC ? PC : oC.length), AC += KC.length), lC = null
              }
            }
          });
        aC.addLineStartIfNotCovered(lC), this.openWidget = AC > PC, this.openMarks = AC
      }
      forward(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        DC - CC <= 10 ? this.old.advance(DC - CC, lC, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(DC - CC - 10, -1), this.old.advance(5, lC, this.reuseWalker))
      }
      getCompositionContext(CC) {
        let DC = [],
          lC = null;
        for (let oC = CC.parentNode;; oC = oC.parentNode) {
          let CC = hl.get(oC);
          if (oC == this.view.contentDOM) break;
          CC instanceof Rl ? DC.push(CC) : (null === CC || void 0 === CC ? void 0 : CC.isLine()) ? lC = CC : CC instanceof yl || ("DIV" != oC.nodeName || lC || oC == this.view.contentDOM ? lC || DC.push(Rl.of(new dC({
            tagName: oC.nodeName.toLowerCase(),
            attributes: sC(oC)
          }), oC)) : lC = new il(oC, Tl))
        }
        return {
          line: lC,
          marks: DC
        }
      }
    }

    function Ul(CC, DC) {
      let lC = CC => {
        for (let oC of CC.children)
          if ((DC ? oC.isText() : oC.length) || lC(oC)) return !0;
        return !1
      };
      return lC(CC)
    }
    const Tl = {
      class: "cm-line"
    };

    function dl(CC) {
      let DC = hl.get(CC);
      return DC && DC.setDOM(CC.cloneNode()), CC
    }
    class Ml extends ZC {
      constructor(CC) {
        super(), this.tag = CC
      }
      eq(CC) {
        return CC.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(CC) {
        return CC.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    Ml.inline = new Ml("span"), Ml.block = new Ml("div");
    const Il = new class extends ZC {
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
    class el {
      constructor(CC) {
        this.view = CC, this.Pl = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = TC.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new rl(CC, CC.contentDOM), this.updateInner([new vl(0, 0, 0, CC.state.doc.length)], null)
      }
      update(CC) {
        var DC;
        let lC = CC.changedRanges;
        this.minWidth > 0 && lC.length && (lC.every((CC => {
          let {
            fromA: DC,
            toA: lC
          } = CC;
          return lC < this.minWidthFrom || DC > this.minWidthTo
        })) ? (this.minWidthFrom = CC.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = CC.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(CC);
        let aC = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (DC = this.domChanged) || void 0 === DC ? void 0 : DC.newSel) ? aC = this.domChanged.newSel.head : function(CC, DC) {
          let lC = !1;
          DC && CC.iterChangedRanges(((CC, oC) => {
            CC < DC.to && oC > DC.from && (lC = !0)
          }));
          return lC
        }(CC.changes, this.hasComposition) || CC.selectionSet || (aC = CC.state.selection.main.head));
        let PC = aC > -1 ? function(CC, DC, lC) {
          let oC = tl(CC, lC);
          if (!oC) return null;
          let {
            node: aC,
            from: PC,
            to: AC
          } = oC, KC = aC.nodeValue;
          if (/[\n\r]/.test(KC)) return null;
          if (CC.state.doc.sliceString(oC.from, oC.to) != KC) return null;
          let LC = DC.invertedDesc;
          return {
            range: new vl(LC.mapPos(PC), LC.mapPos(AC), PC, AC),
            text: aC
          }
        }(this.view, CC.changes, aC) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: DC,
            to: oC
          } = this.hasComposition;
          lC = new vl(DC, oC, CC.changes.mapPos(DC, -1), CC.changes.mapPos(oC, 1)).addToSet(lC.slice())
        }
        this.hasComposition = PC ? {
          from: PC.range.fromB,
          to: PC.range.toB
        } : null, (wC.ie || wC.chrome) && !PC && CC && CC.state.doc.lines != CC.startState.doc.lines && (this.forceSelection = !0);
        let AC = this.Pl,
          KC = this.blockWrappers;
        this.updateDeco();
        let LC = function(CC, DC, lC) {
          let aC = new Fl;
          return oC.z.compare(CC, DC, lC, aC), aC.changes
        }(AC, this.Pl, CC.changes);
        LC.length && (lC = vl.extendWithRanges(lC, LC));
        let vC = function(CC, DC, lC) {
          let aC = new Jl;
          return oC.z.compare(CC, DC, lC, aC), aC.changes
        }(KC, this.blockWrappers, CC.changes);
        return vC.length && (lC = vl.extendWithRanges(lC, vC)), PC && !lC.some((CC => CC.fromA <= PC.range.fromA && CC.toA >= PC.range.toA)) && (lC = PC.range.addToSet(lC.slice())), !(2 & this.tile.flags && 0 == lC.length) && (this.updateInner(lC, PC), CC.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(CC, DC) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: lC
        } = this.view;
        lC.ignore((() => {
          if (DC || CC.length) {
            let lC = this.tile,
              oC = new Zl(this.view, lC, this.blockWrappers, this.Pl, this.dynamicDecorationMap);
            DC && hl.get(DC.text) && oC.cache.reused.set(hl.get(DC.text), 2), this.tile = oC.run(CC, DC), ql(lC, oC.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let oC = wC.chrome || wC.ios ? {
            node: lC.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(oC), !oC || !oC.written && lC.selectionRange.focusNode == oC.node && this.tile.dom.contains(oC.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let oC = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let aC of this.tile.children) aC.isWidget() && aC.widget instanceof Ol && oC.push(aC.dom);
        lC.updateGaps(oC)
      }
      updateEditContextFormatting(CC) {
        this.editContextFormatting = this.editContextFormatting.map(CC.changes);
        for (let DC of CC.transactions)
          for (let CC of DC.effects) CC.is(WD) && (this.editContextFormatting = CC.value)
      }
      updateSelection() {
        let CC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: DC
        } = this.tile, lC = this.view.root.activeElement, oC = lC == DC, aC = !oC && !(this.view.state.facet(fD) || DC.tabIndex > -1) && OC(DC, this.view.observer.selectionRange) && !(lC && DC.contains(lC));
        if (!(oC || CC || aC)) return;
        let PC = this.forceSelection;
        this.forceSelection = !1;
        let AC, KC, LC = this.view.state.selection.main;
        if (LC.empty ? KC = AC = this.inlineDOMNearPos(LC.anchor, LC.assoc || 1) : (KC = this.inlineDOMNearPos(LC.head, LC.head == LC.from ? 1 : -1), AC = this.inlineDOMNearPos(LC.anchor, LC.anchor == LC.from ? 1 : -1)), wC.gecko && LC.empty && !this.hasComposition && (1 == (vC = AC).node.nodeType && vC.node.firstChild && (0 == vC.offset || "false" == vC.node.childNodes[vC.offset - 1].contentEditable) && (vC.offset == vC.node.childNodes.length || "false" == vC.node.childNodes[vC.offset].contentEditable))) {
          let CC = document.createTextNode("");
          this.view.observer.ignore((() => AC.node.insertBefore(CC, AC.node.childNodes[AC.offset] || null))), AC = KC = new LD(CC, 0), PC = !0
        }
        var vC;
        let bC = this.view.observer.selectionRange;
        !PC && bC.focusNode && (HC(AC.node, AC.offset, bC.anchorNode, bC.anchorOffset) && HC(KC.node, KC.offset, bC.focusNode, bC.focusOffset) || this.suppressWidgetCursorChange(bC, LC)) || (this.view.observer.ignore((() => {
          wC.android && wC.chrome && DC.contains(bC.focusNode) && function(CC, DC) {
            for (let lC = CC; lC && lC != DC; lC = lC.assignedSlot || lC.parentNode)
              if (1 == lC.nodeType && "false" == lC.contentEditable) return !0;
            return !1
          }(bC.focusNode, DC) && (DC.blur(), DC.focus({
            preventScroll: !0
          }));
          let CC = FC(this.view.root);
          if (CC)
            if (LC.empty) {
              if (wC.gecko) {
                let CC = (oC = AC.node, PC = AC.offset, 1 != oC.nodeType ? 0 : (PC && "false" == oC.childNodes[PC - 1].contentEditable ? 1 : 0) | (PC < oC.childNodes.length && "false" == oC.childNodes[PC].contentEditable ? 2 : 0));
                if (CC && 3 != CC) {
                  let DC = (1 == CC ? AD : KD)(AC.node, AC.offset);
                  DC && (AC = new LD(DC.node, DC.offset))
                }
              }
              CC.collapse(AC.node, AC.offset), null != LC.bidiLevel && void 0 !== CC.caretBidiLevel && (CC.caretBidiLevel = LC.bidiLevel)
            } else if (CC.extend) {
            CC.collapse(AC.node, AC.offset);
            try {
              CC.extend(KC.node, KC.offset)
            } catch (vC) {}
          } else {
            let DC = document.createRange();
            LC.anchor > LC.head && ([AC, KC] = [KC, AC]), DC.setEnd(KC.node, KC.offset), DC.setStart(AC.node, AC.offset), CC.removeAllRanges(), CC.addRange(DC)
          } else;
          var oC, PC;
          aC && this.view.root.activeElement == DC && (DC.blur(), lC && lC.focus())
        })), this.view.observer.setSelectionRange(AC, KC)), this.impreciseAnchor = AC.precise ? null : new LD(bC.anchorNode, bC.anchorOffset), this.impreciseHead = KC.precise ? null : new LD(bC.focusNode, bC.focusOffset)
      }
      suppressWidgetCursorChange(CC, DC) {
        return this.hasComposition && DC.empty && HC(CC.focusNode, CC.focusOffset, CC.anchorNode, CC.anchorOffset) && this.posFromDOM(CC.focusNode, CC.focusOffset) == DC.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: CC
        } = this, DC = CC.state.selection.main, lC = FC(CC.root), {
          anchorNode: oC,
          anchorOffset: aC
        } = CC.observer.selectionRange;
        if (!lC || !DC.empty || !DC.assoc || !lC.modify) return;
        let PC = this.lineAt(DC.head, DC.assoc);
        if (!PC) return;
        let AC = PC.posAtStart;
        if (DC.head == AC || DC.head == AC + PC.length) return;
        let KC = this.coordsAt(DC.head, -1),
          LC = this.coordsAt(DC.head, 1);
        if (!KC || !LC || KC.bottom > LC.top) return;
        let vC = this.domAtPos(DC.head + DC.assoc, DC.assoc);
        lC.collapse(vC.node, vC.offset), lC.modify("move", DC.assoc < 0 ? "forward" : "backward", "lineboundary"), CC.observer.readSelectionRange();
        let bC = CC.observer.selectionRange;
        CC.docView.posFromDOM(bC.anchorNode, bC.anchorOffset) != DC.from && lC.collapse(oC, aC)
      }
      posFromDOM(CC, DC) {
        let lC = this.tile.nearest(CC);
        if (!lC) return 2 & this.tile.dom.compareDocumentPosition(CC) ? 0 : this.view.state.doc.length;
        let oC = lC.posAtStart;
        if (!lC.isComposite()) return lC.isText() ? CC == lC.dom ? oC + DC : oC + (DC ? lC.length : 0) : oC;
        {
          let aC;
          if (CC == lC.dom) aC = lC.dom.childNodes[DC];
          else {
            let oC = 0 == GC(CC) ? 0 : 0 == DC ? -1 : 1;
            for (;;) {
              let DC = CC.parentNode;
              if (DC == lC.dom) break;
              0 == oC && DC.firstChild != DC.lastChild && (oC = CC == DC.firstChild ? -1 : 1), CC = DC
            }
            aC = oC < 0 ? CC : CC.nextSibling
          }
          if (aC == lC.dom.firstChild) return oC;
          for (; aC && !hl.get(aC);) aC = aC.nextSibling;
          if (!aC) return oC + lC.length;
          for (let CC = 0, DC = oC;; CC++) {
            let oC = lC.children[CC];
            if (oC.dom == aC) return DC;
            DC += oC.length + oC.breakAfter
          }
        }
      }
      domAtPos(CC, DC) {
        let {
          tile: lC,
          offset: oC
        } = this.tile.resolveBlock(CC, DC);
        return lC.isWidget() ? lC.domPosFor(CC, DC) : lC.domIn(oC, DC)
      }
      inlineDOMNearPos(CC, DC) {
        let lC, oC, aC = -1,
          PC = !1,
          AC = -1,
          KC = !1;
        return this.tile.blockTiles(((DC, LC) => {
          if (DC.isWidget()) {
            if (32 & DC.flags && LC >= CC) return !0;
            16 & DC.flags && (PC = !0)
          } else {
            let vC = LC + DC.length;
            if (LC <= CC && (lC = DC, aC = CC - LC, PC = vC < CC), vC >= CC && !oC && (oC = DC, AC = CC - LC, KC = LC > CC), LC > CC && oC) return !0
          }
        })), lC || oC ? (PC && oC ? lC = null : KC && lC && (oC = null), lC && DC < 0 || !oC ? lC.domIn(aC, DC) : oC.domIn(AC, DC)) : this.domAtPos(CC, DC)
      }
      coordsAt(CC, DC) {
        let {
          tile: lC,
          offset: oC
        } = this.tile.resolveBlock(CC, DC);
        return lC.isWidget() ? lC.widget instanceof Ol ? null : lC.coordsInWidget(oC, DC, !0) : lC.coordsIn(oC, DC)
      }
      lineAt(CC, DC) {
        let {
          tile: lC
        } = this.tile.resolveBlock(CC, DC);
        return lC.isLine() ? lC : null
      }
      coordsForChar(CC) {
        let {
          tile: DC,
          offset: lC
        } = this.tile.resolveBlock(CC, 1);
        if (!DC.isLine()) return null;
        return function CC(DC, lC) {
          if (DC.isComposite())
            for (let oC of DC.children) {
              if (oC.length >= lC) {
                let DC = CC(oC, lC);
                if (DC) return DC
              }
              if ((lC -= oC.length) < 0) break
            } else if (DC.isText() && lC < DC.length) {
              let CC = (0, oC.V)(DC.text, lC);
              if (CC == lC) return null;
              let aC = oD(DC.dom, lC, CC).getClientRects();
              for (let DC = 0; DC < aC.length; DC++) {
                let CC = aC[DC];
                if (DC == aC.length - 1 || CC.top < CC.bottom && CC.left < CC.right) return CC
              }
            } return null
        }(DC, lC)
      }
      measureVisibleLineHeights(CC) {
        let DC = [],
          {
            from: lC,
            to: oC
          } = CC,
          aC = this.view.contentDOM.clientWidth,
          PC = aC > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          AC = -1,
          KC = this.view.textDirection == vD.LTR,
          LC = 0,
          vC = (CC, bC, cC) => {
            for (let hC = 0; hC < CC.children.length && !(bC > oC); hC++) {
              let oC = CC.children[hC],
                kC = bC + oC.length,
                QC = oC.dom.getBoundingClientRect(),
                {
                  height: rC
                } = QC;
              if (cC && !hC && (LC += QC.top - cC.top), oC instanceof yl) kC > lC && vC(oC, bC, QC);
              else if (bC >= lC && (LC > 0 && DC.push(-LC), DC.push(rC + LC), LC = 0, PC)) {
                let CC = oC.dom.lastChild,
                  DC = CC ? VC(CC) : [];
                if (DC.length) {
                  let CC = DC[DC.length - 1],
                    lC = KC ? CC.right - QC.left : QC.right - CC.left;
                  lC > AC && (AC = lC, this.minWidth = aC, this.minWidthFrom = bC, this.minWidthTo = kC)
                }
              }
              cC && hC == CC.children.length - 1 && (LC += cC.bottom - QC.bottom), bC = kC + oC.breakAfter
            }
          };
        return vC(this.tile, 0, null), DC
      }
      textDirectionAt(CC) {
        let {
          tile: DC
        } = this.tile.resolveBlock(CC, 1);
        return "rtl" == getComputedStyle(DC.dom).direction ? vD.RTL : vD.LTR
      }
      measureTextSize() {
        let CC = this.tile.blockTiles((CC => {
          if (CC.isLine() && CC.children.length && CC.length <= 20) {
            let DC, lC = 0;
            for (let oC of CC.children) {
              if (!oC.isText() || /[^ -~]/.test(oC.text)) return;
              let CC = VC(oC.dom);
              if (1 != CC.length) return;
              lC += CC[0].width, DC = CC[0].height
            }
            if (lC) return {
              lineHeight: CC.dom.getBoundingClientRect().height,
              charWidth: lC / CC.length,
              textHeight: DC
            }
          }
        }));
        if (CC) return CC;
        let DC, lC, oC, aC = document.createElement("div");
        return aC.className = "cm-line", aC.style.width = "99999px", aC.style.position = "absolute", aC.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(aC);
          let CC = VC(aC.firstChild)[0];
          DC = aC.getBoundingClientRect().height, lC = CC && CC.width ? CC.width / 27 : 7, oC = CC && CC.height ? CC.height : DC, aC.remove()
        })), {
          lineHeight: DC,
          charWidth: lC,
          textHeight: oC
        }
      }
      computeBlockGapDeco() {
        let CC = [],
          DC = this.view.viewState;
        for (let lC = 0, oC = 0;; oC++) {
          let aC = oC == DC.viewports.length ? null : DC.viewports[oC],
            PC = aC ? aC.from - 1 : this.view.state.doc.length;
          if (PC > lC) {
            let oC = (DC.lineBlockAt(PC).bottom - DC.lineBlockAt(lC).top) / this.view.scaleY;
            CC.push(TC.replace({
              widget: new Ol(oC),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(lC, PC))
          }
          if (!aC) break;
          lC = aC.to + 1
        }
        return TC.set(CC)
      }
      updateDeco() {
        let CC = 1,
          DC = this.view.state.facet(Cl).map((DC => (this.dynamicDecorationMap[CC++] = "function" == typeof DC) ? DC(this.view) : DC)),
          lC = !1,
          aC = this.view.state.facet(ll).map(((CC, DC) => {
            let oC = "function" == typeof CC;
            return oC && (lC = !0), oC ? CC(this.view) : CC
          }));
        for (aC.length && (this.dynamicDecorationMap[CC++] = lC, DC.push(oC.z.join(aC))), this.Pl = [this.editContextFormatting, ...DC, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; CC < this.Pl.length;) this.dynamicDecorationMap[CC++] = !1;
        this.blockWrappers = this.view.state.facet(Dl).map((CC => "function" == typeof CC ? CC(this.view) : CC))
      }
      scrollIntoView(CC) {
        var DC;
        if (CC.isSnapshot) {
          let DC = this.view.viewState.lineBlockAt(CC.range.head);
          return this.view.scrollDOM.scrollTop = DC.top - CC.yMargin, void(this.view.scrollDOM.scrollLeft = CC.xMargin)
        }
        for (let bC of this.view.state.facet(OD)) try {
          if (bC(this.view, CC.range, CC)) return !0
        } catch (vC) {
          mD(this.view.state, vC, "scroll handler")
        }
        let lC, {
            range: oC
          } = CC,
          aC = this.coordsAt(oC.head, null !== (DC = oC.assoc) && void 0 !== DC ? DC : oC.empty ? 0 : oC.head > oC.anchor ? -1 : 1);
        if (!aC) return;
        !oC.empty && (lC = this.coordsAt(oC.anchor, oC.anchor > oC.head ? -1 : 1)) && (aC = {
          left: Math.min(aC.left, lC.left),
          top: Math.min(aC.top, lC.top),
          right: Math.max(aC.right, lC.right),
          bottom: Math.max(aC.bottom, lC.bottom)
        });
        let PC = Kl(this.view),
          AC = {
            left: aC.left - PC.left,
            top: aC.top - PC.top,
            right: aC.right + PC.right,
            bottom: aC.bottom + PC.bottom
          },
          {
            offsetWidth: KC,
            offsetHeight: LC
          } = this.view.scrollDOM;
        if (function(CC, DC, lC, oC, aC, PC, AC, KC) {
            let LC = CC.ownerDocument,
              vC = LC.defaultView || window;
            for (let bC = CC, cC = !1; bC && !cC;)
              if (1 == bC.nodeType) {
                let CC, hC = bC == LC.body,
                  kC = 1,
                  QC = 1;
                if (hC) CC = zC(vC);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(bC).position) && (cC = !0), bC.scrollHeight <= bC.clientHeight && bC.scrollWidth <= bC.clientWidth) {
                    bC = bC.assignedSlot || bC.parentNode;
                    continue
                  }
                  let DC = bC.getBoundingClientRect();
                  ({
                    scaleX: kC,
                    scaleY: QC
                  } = YC(bC, DC)), CC = {
                    left: DC.left,
                    right: DC.left + bC.clientWidth * kC,
                    top: DC.top,
                    bottom: DC.top + bC.clientHeight * QC
                  }
                }
                let rC = 0,
                  yC = 0;
                if ("nearest" == aC) DC.top < CC.top + AC ? (yC = DC.top - (CC.top + AC), lC > 0 && DC.bottom > CC.bottom + yC && (yC = DC.bottom - CC.bottom + AC)) : DC.bottom > CC.bottom - AC && (yC = DC.bottom - CC.bottom + AC, lC < 0 && DC.top - yC < CC.top && (yC = DC.top - (CC.top + AC)));
                else {
                  let oC = DC.bottom - DC.top,
                    PC = CC.bottom - CC.top;
                  yC = ("center" == aC && oC <= PC ? DC.top + oC / 2 - PC / 2 : "start" == aC || "center" == aC && lC < 0 ? DC.top - AC : DC.bottom - PC + AC) - CC.top
                }
                if ("nearest" == oC ? DC.left < CC.left + PC ? (rC = DC.left - (CC.left + PC), lC > 0 && DC.right > CC.right + rC && (rC = DC.right - CC.right + PC)) : DC.right > CC.right - PC && (rC = DC.right - CC.right + PC, lC < 0 && DC.left < CC.left + rC && (rC = DC.left - (CC.left + PC))) : rC = ("center" == oC ? DC.left + (DC.right - DC.left) / 2 - (CC.right - CC.left) / 2 : "start" == oC == KC ? DC.left - PC : DC.right - (CC.right - CC.left) + PC) - CC.left, rC || yC)
                  if (hC) vC.scrollBy(rC, yC);
                  else {
                    let CC = 0,
                      lC = 0;
                    if (yC) {
                      let CC = bC.scrollTop;
                      bC.scrollTop += yC / QC, lC = (bC.scrollTop - CC) * QC
                    }
                    if (rC) {
                      let DC = bC.scrollLeft;
                      bC.scrollLeft += rC / kC, CC = (bC.scrollLeft - DC) * kC
                    }
                    DC = {
                      left: DC.left - CC,
                      top: DC.top - lC,
                      right: DC.right - CC,
                      bottom: DC.bottom - lC
                    }, CC && Math.abs(CC - rC) < 1 && (oC = "nearest"), lC && Math.abs(lC - yC) < 1 && (aC = "nearest")
                  } if (hC) break;
                (DC.top < CC.top || DC.bottom > CC.bottom || DC.left < CC.left || DC.right > CC.right) && (DC = {
                  left: Math.max(DC.left, CC.left),
                  right: Math.min(DC.right, CC.right),
                  top: Math.max(DC.top, CC.top),
                  bottom: Math.min(DC.bottom, CC.bottom)
                }), bC = bC.assignedSlot || bC.parentNode
              } else {
                if (11 != bC.nodeType) break;
                bC = bC.host
              }
          }(this.view.scrollDOM, AC, oC.head < oC.anchor ? -1 : 1, CC.x, CC.y, Math.max(Math.min(CC.xMargin, KC), -KC), Math.max(Math.min(CC.yMargin, LC), -LC), this.view.textDirection == vD.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (aC.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || aC.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let CC = this.view.docView.lineAt(oC.head, 1);
          CC && CC.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(CC) {
        let DC = CC => CC.isWidget() || CC.children.some(DC);
        return DC(this.tile.resolveBlock(CC, 1).tile)
      }
      destroy() {
        ql(this.tile)
      }
    }

    function ql(CC, DC) {
      let lC = null === DC || void 0 === DC ? void 0 : DC.get(CC);
      if (1 != lC) {
        null == lC && CC.destroy();
        for (let lC of CC.children) ql(lC, DC)
      }
    }

    function tl(CC, DC) {
      let lC = CC.observer.selectionRange;
      if (!lC.focusNode) return null;
      let oC = AD(lC.focusNode, lC.focusOffset),
        aC = KD(lC.focusNode, lC.focusOffset),
        PC = oC || aC;
      if (aC && oC && aC.node != oC.node) {
        let DC = hl.get(aC.node);
        if (!DC || DC.isText() && DC.text != aC.node.nodeValue) PC = aC;
        else if (CC.docView.lastCompositionAfterCursor) {
          let CC = hl.get(oC.node);
          !CC || CC.isText() && CC.text != oC.node.nodeValue || (PC = aC)
        }
      }
      if (CC.docView.lastCompositionAfterCursor = PC != oC, !PC) return null;
      let AC = DC - PC.offset;
      return {
        from: AC,
        to: AC + PC.node.nodeValue.length,
        node: PC.node
      }
    }
    let Fl = class {
      constructor() {
        this.changes = []
      }
      compareRange(CC, DC) {
        qC(CC, DC, this.changes)
      }
      comparePoint(CC, DC) {
        qC(CC, DC, this.changes)
      }
      boundChange(CC) {
        qC(CC, CC, this.changes)
      }
    };
    class Jl {
      constructor() {
        this.changes = []
      }
      compareRange(CC, DC) {
        qC(CC, DC, this.changes)
      }
      comparePoint() {}
      boundChange(CC) {
        qC(CC, CC, this.changes)
      }
    }
    class Ol extends ZC {
      constructor(CC) {
        super(), this.height = CC
      }
      toDOM() {
        let CC = document.createElement("div");
        return CC.className = "cm-gap", this.updateDOM(CC), CC
      }
      eq(CC) {
        return CC.height == this.height
      }
      updateDOM(CC) {
        return CC.style.height = this.height + "px", !0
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

    function Vl(CC, DC, lC) {
      let oC = CC.lineBlockAt(DC);
      if (Array.isArray(oC.type)) {
        let CC;
        for (let aC of oC.type) {
          if (aC.from > DC) break;
          if (!(aC.to < DC)) {
            if (aC.from < DC && aC.to > DC) return aC;
            CC && (aC.type != UC.Text || CC.type == aC.type && !(lC < 0 ? aC.from < DC : aC.to > DC)) || (CC = aC)
          }
        }
        return CC || oC
      }
      return oC
    }

    function Hl(CC, DC, lC, oC) {
      let aC = CC.state.doc.lineAt(DC.head),
        PC = CC.bidiSpans(aC),
        AC = CC.textDirectionAt(aC.from);
      for (let KC = DC, LC = null;;) {
        let DC = BD(aC, PC, AC, KC, lC),
          vC = SD;
        if (!DC) {
          if (aC.number == (lC ? CC.state.doc.lines : 1)) return KC;
          vC = "\n", aC = CC.state.doc.line(aC.number + (lC ? 1 : -1)), PC = CC.bidiSpans(aC), DC = CC.visualLineSide(aC, !lC)
        }
        if (LC) {
          if (!LC(vC)) return KC
        } else {
          if (!oC) return DC;
          LC = oC(vC)
        }
        KC = DC
      }
    }

    function Wl(CC, DC, lC) {
      for (;;) {
        let oC = 0;
        for (let aC of CC) aC.between(DC - 1, DC + 1, ((CC, aC, PC) => {
          if (DC > CC && DC < aC) {
            let PC = oC || lC || (DC - CC < aC - DC ? -1 : 1);
            DC = PC < 0 ? CC : aC, oC = PC
          }
        }));
        if (!oC) return DC
      }
    }

    function ml(CC, DC) {
      let lC = null;
      for (let aC = 0; aC < DC.Ey.length; aC++) {
        let PC = DC.Ey[aC],
          AC = null;
        if (PC.empty) {
          let DC = Wl(CC, PC.from, 0);
          DC != PC.from && (AC = oC.j.cursor(DC, -1))
        } else {
          let DC = Wl(CC, PC.from, -1),
            lC = Wl(CC, PC.to, 1);
          DC == PC.from && lC == PC.to || (AC = oC.j.range(PC.from == PC.anchor ? DC : lC, PC.from == PC.head ? DC : lC))
        }
        AC && (lC || (lC = DC.Ey.slice()), lC[aC] = AC)
      }
      return lC ? oC.j.create(lC, DC.mainIndex) : DC
    }

    function fl(CC, DC, lC) {
      let aC = Wl(CC.state.facet(ol).map((DC => DC(CC))), lC.from, DC.head > lC.from ? -1 : 1);
      return aC == lC.from ? lC : oC.j.cursor(aC, aC < lC.from ? 1 : -1)
    }
    class Gl {
      constructor(CC, DC) {
        this.pos = CC, this.assoc = DC
      }
    }

    function gl(CC, DC, lC, aC) {
      let PC, AC = CC.contentDOM.getBoundingClientRect(),
        KC = AC.top + CC.viewState.paddingTop,
        {
          x: LC,
          y: vC
        } = DC,
        bC = vC - KC;
      for (;;) {
        if (bC < 0) return new Gl(0, 1);
        if (bC > CC.viewState.docHeight) return new Gl(CC.state.doc.length, -1);
        if (PC = CC.elementAtHeight(bC), null == aC) break;
        if (PC.type == UC.Text) {
          if (aC < 0 ? PC.to < CC.viewport.from : PC.from > CC.viewport.to) break;
          let DC = CC.docView.coordsAt(aC < 0 ? PC.from : PC.to, aC > 0 ? -1 : 1);
          if (DC && (aC < 0 ? DC.top <= bC + KC : DC.bottom >= bC + KC)) break
        }
        let DC = CC.viewState.heightOracle.textHeight / 2;
        bC = aC > 0 ? PC.bottom + DC : PC.top - DC
      }
      if (CC.viewport.from >= PC.to || CC.viewport.to <= PC.from) {
        if (lC) return null;
        if (PC.type == UC.Text) {
          let DC = function(CC, DC, lC, aC, PC) {
            let AC = Math.round((aC - DC.left) * CC.defaultCharacterWidth);
            if (CC.lineWrapping && lC.height > 1.5 * CC.defaultLineHeight) {
              let DC = CC.viewState.heightOracle.textHeight;
              AC += Math.floor((PC - lC.top - .5 * (CC.defaultLineHeight - DC)) / DC) * CC.viewState.heightOracle.lineLength
            }
            let KC = CC.state.sliceDoc(lC.from, lC.to);
            return lC.from + (0, oC.Z)(KC, AC, CC.state.tabSize)
          }(CC, AC, PC, LC, vC);
          return new Gl(DC, DC == PC.from ? 1 : -1)
        }
      }
      if (PC.type != UC.Text) return bC < (PC.top + PC.bottom) / 2 ? new Gl(PC.from, 1) : new Gl(PC.to, -1);
      let cC = CC.docView.lineAt(PC.from, 2);
      return cC && cC.length == PC.length || (cC = CC.docView.lineAt(PC.from, -2)), new zl(CC, LC, vC, CC.textDirectionAt(PC.from)).scanTile(cC, PC.from)
    }
    class zl {
      constructor(CC, DC, lC, oC) {
        this.view = CC, this.x = DC, this.y = lC, this.baseDir = oC, this.line = null, this.spans = null
      }
      bidiSpansAt(CC) {
        return (!this.line || this.line.from > CC || this.line.to < CC) && (this.line = this.view.state.doc.lineAt(CC), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(CC, DC) {
        let {
          line: lC,
          spans: oC
        } = this.bidiSpansAt(CC);
        return oC[RD.find(oC, CC - lC.from, -1, DC)].level == this.baseDir
      }
      dirAt(CC, DC) {
        let {
          line: lC,
          spans: oC
        } = this.bidiSpansAt(CC);
        return oC[RD.find(oC, CC - lC.from, -1, DC)].dir
      }
      bidiIn(CC, DC) {
        let {
          spans: lC,
          line: oC
        } = this.bidiSpansAt(CC);
        return lC.length > 1 || lC.length && (lC[0].level != this.baseDir || lC[0].to + oC.from < DC)
      }
      scan(CC, DC) {
        let lC, oC, aC, PC = 0,
          AC = CC.length - 1,
          KC = new Set,
          LC = this.bidiIn(CC[0], CC[AC]),
          vC = -1,
          bC = 1e9;
        CC: for (; PC < AC;) {
          let cC = AC - PC,
            hC = PC + AC >> 1;
          DC: if (KC.has(hC)) {
            let CC = PC + Math.floor(Math.random() * cC);
            for (let DC = 0; DC < cC; DC++) {
              if (!KC.has(CC)) {
                hC = CC;
                break DC
              }
              CC++, CC == AC && (CC = PC)
            }
            break CC
          } KC.add(hC);
          let kC = DC(hC);
          if (kC)
            for (let DC = 0; DC < kC.length; DC++) {
              let KC = kC[DC],
                cC = 0;
              if (!(0 == KC.width && kC.length > 1)) {
                if (KC.bottom < this.y)(!lC || lC.bottom < KC.bottom) && (lC = KC), cC = 1;
                else if (KC.top > this.y)(!oC || oC.top > KC.top) && (oC = KC), cC = -1;
                else {
                  let CC = KC.left > this.x ? this.x - KC.left : KC.right < this.x ? this.x - KC.right : 0,
                    DC = Math.abs(CC);
                  DC < bC && (vC = hC, bC = DC, aC = KC), CC && (cC = CC < 0 == (this.baseDir == vD.LTR) ? -1 : 1)
                } - 1 != cC || LC && !this.baseDirAt(CC[hC], 1) ? 1 != cC || LC && !this.baseDirAt(CC[hC + 1], -1) || (PC = hC + 1) : AC = hC
              }
            }
        }
        if (!aC) {
          let aC = lC && (!oC || this.y - lC.bottom < oC.top - this.y) ? lC : oC;
          return this.y = (aC.top + aC.bottom) / 2, this.scan(CC, DC)
        }
        if (bC) {
          if (lC && lC.bottom > aC.top) return this.y = lC.bottom - 1, this.scan(CC, DC);
          if (oC && oC.top < aC.bottom) return this.y = oC.top + 1, this.scan(CC, DC)
        }
        let cC = (LC ? this.dirAt(CC[vC], 1) : this.baseDir) == vD.LTR;
        return {
          i: vC,
          after: this.x > (aC.left + aC.right) / 2 == cC
        }
      }
      scanText(CC, DC) {
        let lC = [];
        for (let PC = 0; PC < CC.length; PC = (0, oC.V)(CC.text, PC)) lC.push(DC + PC);
        lC.push(DC + CC.length);
        let aC = this.scan(lC, (oC => {
          let aC = lC[oC] - DC,
            PC = lC[oC + 1] - DC;
          return oD(CC.dom, aC, PC).getClientRects()
        }));
        return aC.after ? new Gl(lC[aC.i + 1], -1) : new Gl(lC[aC.i], 1)
      }
      scanTile(CC, DC) {
        if (!CC.length) return new Gl(DC, 1);
        if (1 == CC.children.length) {
          let lC = CC.children[0];
          if (lC.isText()) return this.scanText(lC, DC);
          if (lC.isComposite()) return this.scanTile(lC, DC)
        }
        let lC = [DC];
        for (let AC = 0, KC = DC; AC < CC.children.length; AC++) lC.push(KC += CC.children[AC].length);
        let oC = this.scan(lC, (DC => {
            let lC = CC.children[DC];
            return 48 & lC.flags ? null : (1 == lC.dom.nodeType ? lC.dom : oD(lC.dom, 0, lC.length)).getClientRects()
          })),
          aC = CC.children[oC.i],
          PC = lC[oC.i];
        return aC.isText() ? this.scanText(aC, PC) : aC.isComposite() ? this.scanTile(aC, PC) : oC.after ? new Gl(lC[oC.i + 1], -1) : new Gl(PC, 1)
      }
    }
    const Yl = "\uffff";
    class Nl {
      constructor(CC, DC) {
        this.points = CC, this.view = DC, this.text = "", this.lineSeparator = DC.state.facet(oC.k.lineSeparator)
      }
      append(CC) {
        this.text += CC
      }
      lineBreak() {
        this.text += Yl
      }
      readRange(CC, DC) {
        if (!CC) return this;
        let lC = CC.parentNode;
        for (let oC = CC;;) {
          this.findPointBefore(lC, oC);
          let CC = this.text.length;
          this.readNode(oC);
          let aC = hl.get(oC),
            PC = oC.nextSibling;
          if (PC == DC) {
            (null === aC || void 0 === aC ? void 0 : aC.breakAfter) && !PC && lC != this.view.contentDOM && this.lineBreak();
            break
          }
          let AC = hl.get(PC);
          (aC && AC ? aC.breakAfter : (aC ? aC.breakAfter : mC(oC)) || mC(PC) && ("BR" != oC.nodeName || (null === aC || void 0 === aC ? void 0 : aC.isWidget())) && this.text.length > CC) && !Co(PC, DC) && this.lineBreak(), oC = PC
        }
        return this.findPointBefore(lC, DC), this
      }
      readTextNode(CC) {
        let DC = CC.nodeValue;
        for (let lC of this.points) lC.node == CC && (lC.pos = this.text.length + Math.min(lC.offset, DC.length));
        for (let lC = 0, oC = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let aC, PC = -1,
            AC = 1;
          if (this.lineSeparator ? (PC = DC.indexOf(this.lineSeparator, lC), AC = this.lineSeparator.length) : (aC = oC.exec(DC)) && (PC = aC.index, AC = aC[0].length), this.append(DC.slice(lC, PC < 0 ? DC.length : PC)), PC < 0) break;
          if (this.lineBreak(), AC > 1)
            for (let DC of this.points) DC.node == CC && DC.pos > this.text.length && (DC.pos -= AC - 1);
          lC = PC + AC
        }
      }
      readNode(CC) {
        let DC = hl.get(CC),
          lC = DC && DC.overrideDOMText;
        if (null != lC) {
          this.findPointInside(CC, lC.length);
          for (let CC = lC.iter(); !CC.next().done;) CC.lineBreak ? this.lineBreak() : this.append(CC.value)
        } else 3 == CC.nodeType ? this.readTextNode(CC) : "BR" == CC.nodeName ? CC.nextSibling && this.lineBreak() : 1 == CC.nodeType && this.readRange(CC.firstChild, null)
      }
      findPointBefore(CC, DC) {
        for (let lC of this.points) lC.node == CC && CC.childNodes[lC.offset] == DC && (lC.pos = this.text.length)
      }
      findPointInside(CC, DC) {
        for (let lC of this.points)(3 == CC.nodeType ? lC.node == CC : CC.contains(lC.node)) && (lC.pos = this.text.length + (pl(CC, lC.node, lC.offset) ? DC : 0))
      }
    }

    function pl(CC, DC, lC) {
      for (;;) {
        if (!DC || lC < GC(DC)) return !1;
        if (DC == CC) return !0;
        lC = WC(DC) + 1, DC = DC.parentNode
      }
    }

    function Co(CC, DC) {
      let lC;
      for (; CC != DC && CC; CC = CC.nextSibling) {
        let DC = hl.get(CC);
        if (!(null === DC || void 0 === DC ? void 0 : DC.isWidget())) return !1;
        DC && (lC || (lC = [])).push(DC)
      }
      if (lC)
        for (let oC of lC) {
          let CC = oC.overrideDOMText;
          if (null === CC || void 0 === CC ? void 0 : CC.length) return !1
        }
      return !0
    }
    class Do {
      constructor(CC, DC) {
        this.node = CC, this.offset = DC, this.pos = -1
      }
    }
    class oo {
      constructor(CC, DC, lC, aC) {
        this.typeOver = aC, this.bounds = null, this.text = "", this.domChanged = DC > -1;
        let {
          impreciseHead: PC,
          impreciseAnchor: AC
        } = CC.docView, KC = CC.state.selection;
        if (CC.state.readOnly && DC > -1) this.newSel = null;
        else if (DC > -1 && (this.bounds = ao(CC.docView.tile, DC, lC, 0))) {
          let DC = PC || AC ? [] : function(CC) {
              let DC = [];
              if (CC.root.activeElement != CC.contentDOM) return DC;
              let {
                anchorNode: lC,
                anchorOffset: oC,
                focusNode: aC,
                focusOffset: PC
              } = CC.observer.selectionRange;
              lC && (DC.push(new Do(lC, oC)), aC == lC && PC == oC || DC.push(new Do(aC, PC)));
              return DC
            }(CC),
            lC = new Nl(DC, CC);
          lC.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = lC.text, this.newSel = function(CC, DC) {
            if (0 == CC.length) return null;
            let lC = CC[0].pos,
              aC = 2 == CC.length ? CC[1].pos : lC;
            return lC > -1 && aC > -1 ? oC.j.single(lC + DC, aC + DC) : null
          }(DC, this.bounds.from)
        } else {
          let DC = CC.observer.selectionRange,
            lC = PC && PC.node == DC.focusNode && PC.offset == DC.focusOffset || !JC(CC.contentDOM, DC.focusNode) ? KC.main.head : CC.docView.posFromDOM(DC.focusNode, DC.focusOffset),
            aC = AC && AC.node == DC.anchorNode && AC.offset == DC.anchorOffset || !JC(CC.contentDOM, DC.anchorNode) ? KC.main.anchor : CC.docView.posFromDOM(DC.anchorNode, DC.anchorOffset),
            LC = CC.viewport;
          if ((wC.ios || wC.chrome) && KC.main.empty && lC != aC && (LC.from > 0 || LC.to < CC.state.doc.length)) {
            let DC = Math.min(lC, aC),
              oC = Math.max(lC, aC),
              PC = LC.from - DC,
              AC = LC.to - oC;
            0 != PC && 1 != PC && 0 != DC || 0 != AC && -1 != AC && oC != CC.state.doc.length || (lC = 0, aC = CC.state.doc.length)
          }
          if (CC.inputState.composing > -1 && KC.Ey.length > 1) this.newSel = KC.replaceRange(oC.j.range(aC, lC));
          else if (CC.lineWrapping && aC == lC && (!KC.main.empty || KC.main.head != lC) && CC.inputState.lastTouchTime > Date.now() - 100) {
            let DC = CC.coordsAtPos(lC, -1),
              aC = 0;
            DC && (aC = CC.inputState.lastTouchY <= DC.bottom ? -1 : 1), this.newSel = oC.j.create([oC.j.cursor(lC, aC)])
          } else this.newSel = oC.j.single(aC, lC)
        }
      }
    }

    function ao(CC, DC, lC, oC) {
      if (CC.isComposite()) {
        let aC = -1,
          PC = -1,
          AC = -1,
          KC = -1;
        for (let LC = 0, vC = oC, bC = oC; LC < CC.children.length; LC++) {
          let oC = CC.children[LC],
            cC = vC + oC.length;
          if (vC < DC && cC > lC) return ao(oC, DC, lC, vC);
          if (cC >= DC && -1 == aC && (aC = LC, PC = vC), vC > lC && oC.dom.parentNode == CC.dom) {
            AC = LC, KC = bC;
            break
          }
          bC = cC, vC = cC + oC.breakAfter
        }
        return {
          from: PC,
          to: KC < 0 ? oC + CC.length : KC,
          startDOM: (aC ? CC.children[aC - 1].dom.nextSibling : null) || CC.dom.firstChild,
          endDOM: AC < CC.children.length && AC >= 0 ? CC.children[AC].dom : null
        }
      }
      return CC.isText() ? {
        from: oC,
        to: oC + CC.length,
        startDOM: CC.dom,
        endDOM: CC.dom.nextSibling
      } : null
    }

    function Po(CC, DC) {
      let lC, {
          newSel: aC
        } = DC,
        {
          state: PC
        } = CC,
        AC = PC.selection.main,
        KC = CC.inputState.lastKeyTime > Date.now() - 100 ? CC.inputState.lastKeyCode : -1;
      if (DC.bounds) {
        let {
          from: CC,
          to: aC
        } = DC.bounds, LC = AC.from, vC = null;
        (8 === KC || wC.android && DC.text.length < aC - CC) && (LC = AC.to, vC = "end");
        let bC, cC, hC = PC.doc.sliceString(CC, aC, Yl);
        !AC.empty && AC.from >= CC && AC.to <= aC && (DC.typeOver || hC != DC.text) && hC.slice(0, AC.from - CC) == DC.text.slice(0, AC.from - CC) && hC.slice(AC.to - CC) == DC.text.slice(bC = DC.text.length - (hC.length - (AC.to - CC))) ? lC = {
          from: AC.from,
          to: AC.to,
          insert: oC.J.of(DC.text.slice(AC.from - CC, bC).split(Yl))
        } : (cC = Ko(hC, DC.text, LC - CC, vC)) && (wC.chrome && 13 == KC && cC.toB == cC.from + 2 && DC.text.slice(cC.from, cC.toB) == Yl + Yl && cC.toB--, lC = {
          from: CC + cC.from,
          to: CC + cC.toA,
          insert: oC.J.of(DC.text.slice(cC.from, cC.toB).split(Yl))
        })
      } else aC && (!CC.hasFocus && PC.facet(fD) || Lo(aC, AC)) && (aC = null);
      if (!lC && !aC) return !1;
      if ((wC.mac || wC.android) && lC && lC.from == lC.to && lC.from == AC.head - 1 && /^\. ?$/.test(lC.insert.toString()) && "off" == CC.contentDOM.getAttribute("autocorrect") ? (aC && 2 == lC.insert.length && (aC = oC.j.single(aC.main.anchor - 1, aC.main.head - 1)), lC = {
          from: lC.from,
          to: lC.to,
          insert: oC.J.of([lC.insert.toString().replace(".", " ")])
        }) : PC.doc.lineAt(AC.from).to < AC.to && CC.docView.lineHasWidget(AC.to) && CC.inputState.insertingTextAt > Date.now() - 50 ? lC = {
          from: AC.from,
          to: AC.to,
          insert: PC.toText(CC.inputState.insertingText)
        } : wC.chrome && lC && lC.from == lC.to && lC.from == AC.head && "\n " == lC.insert.toString() && CC.lineWrapping && (aC && (aC = oC.j.single(aC.main.anchor - 1, aC.main.head - 1)), lC = {
          from: AC.from,
          to: AC.to,
          insert: oC.J.of([" "])
        }), lC) return Ao(CC, lC, aC, KC);
      if (aC && !Lo(aC, AC)) {
        let DC = !1,
          lC = "select";
        return CC.inputState.lastSelectionTime > Date.now() - 50 && ("select" == CC.inputState.lastSelectionOrigin && (DC = !0), lC = CC.inputState.lastSelectionOrigin, "select.pointer" == lC && (aC = ml(PC.facet(ol).map((DC => DC(CC))), aC))), CC.dispatch({
          selection: aC,
          scrollIntoView: DC,
          userEvent: lC
        }), !0
      }
      return !1
    }

    function Ao(CC, DC, lC) {
      let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (wC.ios && CC.inputState.flushIOSKey(DC)) return !0;
      let PC = CC.state.selection.main;
      if (wC.android && (DC.to == PC.to && (DC.from == PC.from || DC.from == PC.from - 1 && " " == CC.state.sliceDoc(DC.from, PC.from)) && 1 == DC.insert.length && 2 == DC.insert.lines && aD(CC.contentDOM, "Enter", 13) || (DC.from == PC.from - 1 && DC.to == PC.to && 0 == DC.insert.length || 8 == aC && DC.insert.length < DC.to - DC.from && DC.to > PC.head) && aD(CC.contentDOM, "Backspace", 8) || DC.from == PC.from && DC.to == PC.to + 1 && 0 == DC.insert.length && aD(CC.contentDOM, "Delete", 46))) return !0;
      let AC, KC = DC.insert.toString();
      CC.inputState.composing >= 0 && CC.inputState.composing++;
      let LC = () => AC || (AC = function(CC, DC, lC) {
        let aC, PC = CC.state,
          AC = PC.selection.main,
          KC = -1;
        if (DC.from == DC.to && DC.from < AC.from || DC.from > AC.to) {
          let lC = DC.from < AC.from ? -1 : 1,
            oC = lC < 0 ? AC.from : AC.to,
            aC = Wl(PC.facet(ol).map((DC => DC(CC))), oC, lC);
          DC.from == aC && (KC = aC)
        }
        if (KC > -1) aC = {
          changes: DC,
          selection: oC.j.cursor(DC.from + DC.insert.length, -1)
        };
        else if (DC.from >= AC.from && DC.to <= AC.to && DC.to - DC.from >= (AC.to - AC.from) / 3 && (!lC || lC.main.empty && lC.main.from == DC.from + DC.insert.length) && CC.inputState.composing < 0) {
          let lC = AC.from < DC.from ? PC.sliceDoc(AC.from, DC.from) : "",
            oC = AC.to > DC.to ? PC.sliceDoc(DC.to, AC.to) : "";
          aC = PC.replaceSelection(CC.state.toText(lC + DC.insert.sliceString(0, void 0, CC.state.lineBreak) + oC))
        } else {
          let KC = PC.changes(DC),
            LC = lC && lC.main.to <= KC.newLength ? lC.main : void 0;
          if (PC.selection.Ey.length > 1 && (CC.inputState.composing >= 0 || CC.inputState.compositionPendingChange) && DC.to <= AC.to + 10 && DC.to >= AC.to - 10) {
            let vC, bC = CC.state.sliceDoc(DC.from, DC.to),
              cC = lC && tl(CC, lC.main.head);
            if (cC) {
              let CC = DC.insert.length - (DC.to - DC.from);
              vC = {
                from: cC.from,
                to: cC.to - CC
              }
            } else vC = CC.state.doc.lineAt(AC.head);
            let hC = AC.to - DC.to;
            aC = PC.changeByRange((lC => {
              if (lC.from == AC.from && lC.to == AC.to) return {
                changes: KC,
                range: LC || lC.map(KC)
              };
              let aC = lC.to - hC,
                cC = aC - bC.length;
              if (CC.state.sliceDoc(cC, aC) != bC || aC >= vC.from && cC <= vC.to) return {
                range: lC
              };
              let kC = PC.changes({
                  from: cC,
                  to: aC,
                  insert: DC.insert
                }),
                QC = lC.to - AC.to;
              return {
                changes: kC,
                range: LC ? oC.j.range(Math.max(0, LC.anchor + QC), Math.max(0, LC.head + QC)) : lC.map(kC)
              }
            }))
          } else aC = {
            changes: KC,
            selection: LC && PC.selection.replaceRange(LC)
          }
        }
        let LC = "input.type";
        (CC.composing || CC.inputState.compositionPendingChange && CC.inputState.compositionEndedAt > Date.now() - 50) && (CC.inputState.compositionPendingChange = !1, LC += ".compose", CC.inputState.compositionFirstChange && (LC += ".start", CC.inputState.compositionFirstChange = !1));
        return PC.update(aC, {
          userEvent: LC,
          scrollIntoView: !0
        })
      }(CC, DC, lC));
      return CC.state.facet(ID).some((lC => lC(CC, DC.from, DC.to, KC, LC))) || CC.dispatch(LC()), !0
    }

    function Ko(CC, DC, lC, oC) {
      let aC = Math.min(CC.length, DC.length),
        PC = 0;
      for (; PC < aC && CC.charCodeAt(PC) == DC.charCodeAt(PC);) PC++;
      if (PC == aC && CC.length == DC.length) return null;
      let AC = CC.length,
        KC = DC.length;
      for (; AC > 0 && KC > 0 && CC.charCodeAt(AC - 1) == DC.charCodeAt(KC - 1);) AC--, KC--;
      if ("end" == oC) {
        lC -= AC + Math.max(0, PC - Math.min(AC, KC)) - PC
      }
      if (AC < PC && CC.length < DC.length) {
        PC -= lC <= PC && lC >= AC ? PC - lC : 0, KC = PC + (KC - AC), AC = PC
      } else if (KC < PC) {
        PC -= lC <= PC && lC >= KC ? PC - lC : 0, AC = PC + (AC - KC), KC = PC
      }
      return {
        from: PC,
        toA: AC,
        toB: KC
      }
    }

    function Lo(CC, DC) {
      return DC.head == CC.main.head && DC.anchor == CC.main.anchor
    }
    class vo {
      setSelectionOrigin(CC) {
        this.lastSelectionOrigin = CC, this.lastSelectionTime = Date.now()
      }
      constructor(CC) {
        this.view = CC, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = CC.hasFocus, wC.safari && CC.contentDOM.addEventListener("input", (() => null)), wC.gecko && function(CC) {
          Io.has(CC) || (Io.add(CC), CC.addEventListener("copy", (() => {})), CC.addEventListener("cut", (() => {})))
        }(CC.contentDOM.ownerDocument)
      }
      handleEvent(CC) {
        (function(CC, DC) {
          if (!DC.bubbles) return !0;
          if (DC.defaultPrevented) return !1;
          for (let lC, oC = DC.target; oC != CC.contentDOM; oC = oC.parentNode)
            if (!oC || 11 == oC.nodeType || (lC = hl.get(oC)) && lC.isWidget() && !lC.isHidden && lC.widget.ignoreEvent(DC)) return !1;
          return !0
        })(this.view, CC) && !this.ignoreDuringComposition(CC) && ("keydown" == CC.type && this.keydown(CC) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(CC.type, CC))) : this.runHandlers(CC.type, CC)))
      }
      runHandlers(CC, DC) {
        let lC = this.handlers[CC];
        if (lC) {
          for (let CC of lC.observers) CC(this.view, DC);
          for (let CC of lC.handlers) {
            if (DC.defaultPrevented) break;
            if (CC(this.view, DC)) {
              DC.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(CC) {
        let DC = co(CC),
          lC = this.handlers,
          oC = this.view.contentDOM;
        for (let aC in DC)
          if ("scroll" != aC) {
            let CC = !DC[aC].handlers.length,
              PC = lC[aC];
            PC && CC != !PC.handlers.length && (oC.removeEventListener(aC, this.handleEvent), PC = null), PC || oC.addEventListener(aC, this.handleEvent, {
              passive: CC
            })
          } for (let aC in lC) "scroll" == aC || DC[aC] || oC.removeEventListener(aC, this.handleEvent);
        this.handlers = DC
      }
      keydown(CC) {
        if (this.lastKeyCode = CC.keyCode, this.lastKeyTime = Date.now(), 9 == CC.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != CC.keyCode && Qo.indexOf(CC.keyCode) < 0 && (this.tabFocusMode = -1), wC.android && wC.chrome && !CC.synthetic && (13 == CC.keyCode || 8 == CC.keyCode)) return this.view.observer.delayAndroidKey(CC.key, CC.keyCode), !0;
        let DC;
        return !wC.ios || CC.synthetic || CC.altKey || CC.metaKey || CC.shiftKey || !((DC = ho.find((DC => DC.keyCode == CC.keyCode))) && !CC.ctrlKey || ko.indexOf(CC.key) > -1 && CC.ctrlKey) ? (229 != CC.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = DC || CC, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(CC) {
        let DC = this.pendingIOSKey;
        return !!DC && (!("Enter" == DC.key && CC && CC.from < CC.to && /^\S+$/.test(CC.insert.toString())) && (this.pendingIOSKey = void 0, aD(this.view.contentDOM, DC.key, DC.keyCode, DC instanceof KeyboardEvent ? DC : void 0)))
      }
      ignoreDuringComposition(CC) {
        return !(!/^key/.test(CC.type) || CC.synthetic) && (this.composing > 0 || !!(wC.safari && !wC.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(CC) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = CC
      }
      update(CC) {
        this.view.observer.update(CC), this.mouseSelection && this.mouseSelection.update(CC), this.draggedContent && CC.docChanged && (this.draggedContent = this.draggedContent.map(CC.changes)), CC.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function bo(CC, DC) {
      return (lC, oC) => {
        try {
          return DC.call(CC, oC, lC)
        } catch (aC) {
          mD(lC.state, aC)
        }
      }
    }

    function co(CC) {
      let DC = Object.create(null);

      function lC(CC) {
        return DC[CC] || (DC[CC] = {
          observers: [],
          handlers: []
        })
      }
      for (let oC of CC) {
        let CC = oC.spec,
          DC = CC && CC.plugin.domEventHandlers,
          aC = CC && CC.plugin.domEventObservers;
        if (DC)
          for (let PC in DC) {
            let CC = DC[PC];
            CC && lC(PC).handlers.push(bo(oC.value, CC))
          }
        if (aC)
          for (let PC in aC) {
            let CC = aC[PC];
            CC && lC(PC).observers.push(bo(oC.value, CC))
          }
      }
      for (let oC in io) lC(oC).handlers.push(io[oC]);
      for (let oC in Xo) lC(oC).observers.push(Xo[oC]);
      return DC
    }
    const ho = [{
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
      ko = "dthko",
      Qo = [16, 17, 18, 20, 91, 92, 224, 225];

    function ro(CC) {
      return .7 * Math.max(0, CC) + 8
    }
    class yo {
      constructor(CC, DC, lC, aC) {
        this.view = CC, this.startEvent = DC, this.style = lC, this.mustSelect = aC, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = DC, this.scrollParents = NC(CC.contentDOM), this.atoms = CC.state.facet(ol).map((DC => DC(CC)));
        let PC = CC.contentDOM.ownerDocument;
        PC.addEventListener("mousemove", this.move = this.move.bind(this)), PC.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = DC.shiftKey, this.multiple = CC.state.facet(oC.k.allowMultipleSelections) && function(CC, DC) {
          let lC = CC.state.facet(ZD);
          return lC.length ? lC[0](DC) : wC.mac ? DC.metaKey : DC.ctrlKey
        }(CC, DC), this.dragging = !(! function(CC, DC) {
          let {
            main: lC
          } = CC.state.selection;
          if (lC.empty) return !1;
          let oC = FC(CC.root);
          if (!oC || 0 == oC.rangeCount) return !0;
          let aC = oC.getRangeAt(0).getClientRects();
          for (let PC = 0; PC < aC.length; PC++) {
            let CC = aC[PC];
            if (CC.left <= DC.clientX && CC.right >= DC.clientX && CC.top <= DC.clientY && CC.bottom >= DC.clientY) return !0
          }
          return !1
        }(CC, DC) || 1 != Bo(DC)) && null
      }
      start(CC) {
        !1 === this.dragging && this.select(CC)
      }
      move(CC) {
        if (0 == CC.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (DC = this.startEvent, lC = CC, Math.max(Math.abs(DC.clientX - lC.clientX), Math.abs(DC.clientY - lC.clientY)) < 10)) return;
        var DC, lC;
        this.select(this.lastEvent = CC);
        let oC = 0,
          aC = 0,
          PC = 0,
          AC = 0,
          KC = this.view.win.innerWidth,
          LC = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: PC,
          right: KC
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: AC,
          bottom: LC
        } = this.scrollParents.y.getBoundingClientRect());
        let vC = Kl(this.view);
        CC.clientX - vC.left <= PC + 6 ? oC = -ro(PC - CC.clientX) : CC.clientX + vC.right >= KC - 6 && (oC = ro(CC.clientX - KC)), CC.clientY - vC.top <= AC + 6 ? aC = -ro(AC - CC.clientY) : CC.clientY + vC.bottom >= LC - 6 && (aC = ro(CC.clientY - LC)), this.setScrollSpeed(oC, aC)
      }
      up(CC) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || CC.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let CC = this.view.contentDOM.ownerDocument;
        CC.removeEventListener("mousemove", this.move), CC.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(CC, DC) {
        this.scrollSpeed = {
          x: CC,
          y: DC
        }, CC || DC ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: CC,
          y: DC
        } = this.scrollSpeed;
        CC && this.scrollParents.x && (this.scrollParents.x.scrollLeft += CC, CC = 0), DC && this.scrollParents.y && (this.scrollParents.y.scrollTop += DC, DC = 0), (CC || DC) && this.view.win.scrollBy(CC, DC), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(CC) {
        let {
          view: DC
        } = this, lC = ml(this.atoms, this.style.get(CC, this.extend, this.multiple));
        !this.mustSelect && lC.eq(DC.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: lC,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(CC) {
        CC.transactions.some((CC => CC.isUserEvent("input.type"))) ? this.destroy() : this.style.update(CC) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const io = Object.create(null),
      Xo = Object.create(null),
      Ro = wC.ie && wC.ie_version < 15 || wC.ios && wC.webkit_version < 604;

    function Eo(CC, DC, lC) {
      for (let oC of CC.facet(DC)) lC = oC(lC, CC);
      return lC
    }

    function xo(CC, DC) {
      DC = Eo(CC.state, qD, DC);
      let lC, {
          state: aC
        } = CC,
        PC = 1,
        AC = aC.toText(DC),
        KC = AC.lines == aC.selection.Ey.length;
      if (null != Zo && aC.selection.Ey.every((CC => CC.empty)) && Zo == AC.toString()) {
        let CC = -1;
        lC = aC.changeByRange((lC => {
          let LC = aC.doc.lineAt(lC.from);
          if (LC.from == CC) return {
            range: lC
          };
          CC = LC.from;
          let vC = aC.toText((KC ? AC.line(PC++).text : DC) + aC.lineBreak);
          return {
            changes: {
              from: LC.from,
              insert: vC
            },
            range: oC.j.cursor(lC.from + vC.length)
          }
        }))
      } else lC = KC ? aC.changeByRange((CC => {
        let DC = AC.line(PC++);
        return {
          changes: {
            from: CC.from,
            to: CC.to,
            insert: DC.text
          },
          range: oC.j.cursor(CC.from + DC.length)
        }
      })) : aC.replaceSelection(AC);
      CC.dispatch(lC, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function no(CC, DC, lC, aC) {
      if (1 == aC) return oC.j.cursor(DC, lC);
      if (2 == aC) return function(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          aC = CC.charCategorizer(DC),
          PC = CC.doc.lineAt(DC),
          AC = DC - PC.from;
        if (0 == PC.length) return oC.j.cursor(DC);
        0 == AC ? lC = 1 : AC == PC.length && (lC = -1);
        let KC = AC,
          LC = AC;
        lC < 0 ? KC = (0, oC.V)(PC.text, AC, !1) : LC = (0, oC.V)(PC.text, AC);
        let vC = aC(PC.text.slice(KC, LC));
        for (; KC > 0;) {
          let CC = (0, oC.V)(PC.text, KC, !1);
          if (aC(PC.text.slice(CC, KC)) != vC) break;
          KC = CC
        }
        for (; LC < PC.length;) {
          let CC = (0, oC.V)(PC.text, LC);
          if (aC(PC.text.slice(LC, CC)) != vC) break;
          LC = CC
        }
        return oC.j.range(KC + PC.from, LC + PC.from)
      }(CC.state, DC, lC);
      {
        let aC = CC.docView.lineAt(DC, lC),
          PC = CC.state.doc.lineAt(aC ? aC.posAtEnd : DC),
          AC = aC ? aC.posAtStart : PC.from,
          KC = aC ? aC.posAtEnd : PC.to;
        return KC < CC.state.doc.length && KC == PC.to && KC++, oC.j.range(AC, KC)
      }
    }
    Xo.scroll = CC => {
      CC.inputState.lastScrollTop = CC.scrollDOM.scrollTop, CC.inputState.lastScrollLeft = CC.scrollDOM.scrollLeft
    }, Xo.wheel = Xo.mousewheel = CC => {
      CC.inputState.lastWheelEvent = Date.now()
    }, io.keydown = (CC, DC) => (CC.inputState.setSelectionOrigin("select"), 27 == DC.keyCode && 0 != CC.inputState.tabFocusMode && (CC.inputState.tabFocusMode = Date.now() + 2e3), !1), Xo.touchstart = (CC, DC) => {
      let lC = CC.inputState,
        oC = DC.targetTouches[0];
      lC.lastTouchTime = Date.now(), oC && (lC.lastTouchX = oC.clientX, lC.lastTouchY = oC.clientY), lC.setSelectionOrigin("select.pointer")
    }, Xo.touchmove = CC => {
      CC.inputState.setSelectionOrigin("select.pointer")
    }, io.mousedown = (CC, DC) => {
      if (CC.observer.flush(), CC.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let lC = null;
      for (let oC of CC.state.facet(TD))
        if (lC = oC(CC, DC), lC) break;
      if (lC || 0 != DC.button || (lC = function(CC, DC) {
          let lC = CC.posAndSideAtCoords({
              x: DC.clientX,
              y: DC.clientY
            }, !1),
            aC = Bo(DC),
            PC = CC.state.selection;
          return {
            update(CC) {
              CC.docChanged && (lC.pos = CC.changes.mapPos(lC.pos), PC = PC.map(CC.changes))
            },
            get(DC, AC, KC) {
              let LC, vC = CC.posAndSideAtCoords({
                  x: DC.clientX,
                  y: DC.clientY
                }, !1),
                bC = no(CC, vC.pos, vC.assoc, aC);
              if (lC.pos != vC.pos && !AC) {
                let DC = no(CC, lC.pos, lC.assoc, aC),
                  PC = Math.min(DC.from, bC.from),
                  AC = Math.max(DC.to, bC.to);
                bC = PC < bC.from ? oC.j.range(PC, AC, bC.assoc) : oC.j.range(AC, PC, bC.assoc)
              }
              return AC ? PC.replaceRange(PC.main.extend(bC.from, bC.to, bC.assoc)) : KC && 1 == aC && PC.Ey.length > 1 && (LC = function(CC, DC) {
                for (let lC = 0; lC < CC.Ey.length; lC++) {
                  let {
                    from: aC,
                    to: PC
                  } = CC.Ey[lC];
                  if (aC <= DC && PC >= DC) return oC.j.create(CC.Ey.slice(0, lC).concat(CC.Ey.slice(lC + 1)), CC.mainIndex == lC ? 0 : CC.mainIndex - (CC.mainIndex > lC ? 1 : 0))
                }
                return null
              }(PC, vC.pos)) ? LC : KC ? PC.addRange(bC) : oC.j.create([bC])
            }
          }
        }(CC, DC)), lC) {
        let oC = !CC.hasFocus;
        CC.inputState.startMouseSelection(new yo(CC, DC, lC, oC)), oC && CC.observer.ignore((() => {
          lD(CC.contentDOM);
          let DC = CC.root.activeElement;
          DC && !DC.contains(CC.contentDOM) && DC.blur()
        }));
        let aC = CC.inputState.mouseSelection;
        if (aC) return aC.start(DC), !1 === aC.dragging
      } else CC.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const wo = wC.ie && wC.ie_version <= 11;
    let uo = null,
      jo = 0,
      So = 0;

    function Bo(CC) {
      if (!wo) return CC.detail;
      let DC = uo,
        lC = So;
      return uo = CC, So = Date.now(), jo = !DC || lC > Date.now() - 400 && Math.abs(DC.clientX - CC.clientX) < 2 && Math.abs(DC.clientY - CC.clientY) < 2 ? (jo + 1) % 3 : 1
    }

    function so(CC, DC, lC, oC) {
      if (!(lC = Eo(CC.state, qD, lC))) return;
      let aC = CC.posAtCoords({
          x: DC.clientX,
          y: DC.clientY
        }, !1),
        {
          draggedContent: PC
        } = CC.inputState,
        AC = oC && PC && function(CC, DC) {
          let lC = CC.state.facet(UD);
          return lC.length ? lC[0](DC) : wC.mac ? !DC.altKey : !DC.ctrlKey
        }(CC, DC) ? {
          from: PC.from,
          to: PC.to
        } : null,
        KC = {
          from: aC,
          insert: lC
        },
        LC = CC.state.changes(AC ? [AC, KC] : KC);
      CC.focus(), CC.dispatch({
        changes: LC,
        selection: {
          anchor: LC.mapPos(aC, -1),
          head: LC.mapPos(aC, 1)
        },
        userEvent: AC ? "move.drop" : "input.drop"
      }), CC.inputState.draggedContent = null
    }
    io.dragstart = (CC, DC) => {
      let {
        selection: {
          main: lC
        }
      } = CC.state;
      if (DC.target.draggable) {
        let aC = CC.docView.tile.nearest(DC.target);
        if (aC && aC.isWidget()) {
          let CC = aC.posAtStart,
            DC = CC + aC.length;
          (CC >= lC.to || DC <= lC.from) && (lC = oC.j.range(CC, DC))
        }
      }
      let {
        inputState: aC
      } = CC;
      return aC.mouseSelection && (aC.mouseSelection.dragging = !0), aC.draggedContent = lC, DC.dataTransfer && (DC.dataTransfer.setData("Text", Eo(CC.state, tD, CC.state.sliceDoc(lC.from, lC.to))), DC.dataTransfer.effectAllowed = "copyMove"), !1
    }, io.dragend = CC => (CC.inputState.draggedContent = null, !1), io.drop = (CC, DC) => {
      if (!DC.dataTransfer) return !1;
      if (CC.state.readOnly) return !0;
      let lC = DC.dataTransfer.files;
      if (lC && lC.length) {
        let oC = Array(lC.length),
          aC = 0,
          PC = () => {
            ++aC == lC.length && so(CC, DC, oC.filter((CC => null != CC)).join(CC.state.lineBreak), !1)
          };
        for (let CC = 0; CC < lC.length; CC++) {
          let DC = new FileReader;
          DC.onerror = PC, DC.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(DC.result) || (oC[CC] = DC.result), PC()
          }, DC.readAsText(lC[CC])
        }
        return !0
      } {
        let lC = DC.dataTransfer.getData("Text");
        if (lC) return so(CC, DC, lC, !0), !0
      }
      return !1
    }, io.paste = (CC, DC) => {
      if (CC.state.readOnly) return !0;
      CC.observer.flush();
      let lC = Ro ? null : DC.clipboardData;
      return lC ? (xo(CC, lC.getData("text/plain") || lC.getData("text/uri-list")), !0) : (function(CC) {
        let DC = CC.dom.parentNode;
        if (!DC) return;
        let lC = DC.appendChild(document.createElement("textarea"));
        lC.style.cssText = "position: fixed; left: -10000px; top: 10px", lC.focus(), setTimeout((() => {
          CC.focus(), lC.remove(), xo(CC, lC.value)
        }), 50)
      }(CC), !1)
    };
    let Zo = null;
    io.copy = io.cut = (CC, DC) => {
      if (!OC(CC.contentDOM, CC.observer.selectionRange)) return !1;
      let {
        text: lC,
        Ey: oC,
        linewise: aC
      } = function(CC) {
        let DC = [],
          lC = [],
          oC = !1;
        for (let aC of CC.selection.Ey) aC.empty || (DC.push(CC.sliceDoc(aC.from, aC.to)), lC.push(aC));
        if (!DC.length) {
          let aC = -1;
          for (let {
              from: oC
            }
            of CC.selection.Ey) {
            let PC = CC.doc.lineAt(oC);
            PC.number > aC && (DC.push(PC.text), lC.push({
              from: PC.from,
              to: Math.min(CC.doc.length, PC.to + 1)
            })), aC = PC.number
          }
          oC = !0
        }
        return {
          text: Eo(CC, tD, DC.join(CC.lineBreak)),
          Ey: lC,
          linewise: oC
        }
      }(CC.state);
      if (!lC && !aC) return !1;
      Zo = aC ? lC : null, "cut" != DC.type || CC.state.readOnly || CC.dispatch({
        changes: oC,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let PC = Ro ? null : DC.clipboardData;
      return PC ? (PC.clearData(), PC.setData("text/plain", lC), !0) : (function(CC, DC) {
        let lC = CC.dom.parentNode;
        if (!lC) return;
        let oC = lC.appendChild(document.createElement("textarea"));
        oC.style.cssText = "position: fixed; left: -10000px; top: 10px", oC.value = DC, oC.focus(), oC.selectionEnd = DC.length, oC.selectionStart = 0, setTimeout((() => {
          oC.remove(), CC.focus()
        }), 50)
      }(CC, lC), !1)
    };
    const Uo = oC.c.define();

    function To(CC, DC) {
      let lC = [];
      for (let oC of CC.facet(eD)) {
        let aC = oC(CC, DC);
        aC && lC.push(aC)
      }
      return lC.length ? CC.update({
        effects: lC,
        annotations: Uo.of(!0)
      }) : null
    }

    function Mo(CC) {
      setTimeout((() => {
        let DC = CC.hasFocus;
        if (DC != CC.inputState.notifiedFocused) {
          let lC = To(CC.state, DC);
          lC ? CC.dispatch(lC) : CC.update([])
        }
      }), 10)
    }
    Xo.focus = CC => {
      CC.inputState.lastFocusTime = Date.now(), CC.scrollDOM.scrollTop || !CC.inputState.lastScrollTop && !CC.inputState.lastScrollLeft || (CC.scrollDOM.scrollTop = CC.inputState.lastScrollTop, CC.scrollDOM.scrollLeft = CC.inputState.lastScrollLeft), Mo(CC)
    }, Xo.blur = CC => {
      CC.observer.clearSelectionRange(), Mo(CC)
    }, Xo.compositionstart = Xo.compositionupdate = CC => {
      CC.observer.editContext || (null == CC.inputState.compositionFirstChange && (CC.inputState.compositionFirstChange = !0), CC.inputState.composing < 0 && (CC.inputState.composing = 0))
    }, Xo.compositionend = CC => {
      CC.observer.editContext || (CC.inputState.composing = -1, CC.inputState.compositionEndedAt = Date.now(), CC.inputState.compositionPendingKey = !0, CC.inputState.compositionPendingChange = CC.observer.pendingRecords().length > 0, CC.inputState.compositionFirstChange = null, wC.chrome && wC.android ? CC.observer.flushSoon() : CC.inputState.compositionPendingChange ? Promise.resolve().then((() => CC.observer.flush())) : setTimeout((() => {
        CC.inputState.composing < 0 && CC.docView.hasComposition && CC.update([])
      }), 50))
    }, Xo.contextmenu = CC => {
      CC.inputState.lastContextMenu = Date.now()
    }, io.beforeinput = (CC, DC) => {
      var lC, oC;
      if ("insertText" != DC.inputType && "insertCompositionText" != DC.inputType || (CC.inputState.insertingText = DC.data, CC.inputState.insertingTextAt = Date.now()), "insertReplacementText" == DC.inputType && CC.observer.editContext) {
        let oC = null === (lC = DC.dataTransfer) || void 0 === lC ? void 0 : lC.getData("text/plain"),
          aC = DC.getTargetRanges();
        if (oC && aC.length) {
          let DC = aC[0],
            lC = CC.posAtDOM(DC.startContainer, DC.startOffset),
            PC = CC.posAtDOM(DC.endContainer, DC.endOffset);
          return Ao(CC, {
            from: lC,
            to: PC,
            insert: CC.state.toText(oC)
          }, null), !0
        }
      }
      let aC;
      if (wC.chrome && wC.android && (aC = ho.find((CC => CC.inputType == DC.inputType))) && (CC.observer.delayAndroidKey(aC.key, aC.keyCode), "Backspace" == aC.key || "Delete" == aC.key)) {
        let DC = (null === (oC = window.visualViewport) || void 0 === oC ? void 0 : oC.height) || 0;
        setTimeout((() => {
          var lC;
          ((null === (lC = window.visualViewport) || void 0 === lC ? void 0 : lC.height) || 0) > DC + 10 && CC.hasFocus && (CC.contentDOM.blur(), CC.focus())
        }), 100)
      }
      return wC.ios && "deleteContentForward" == DC.inputType && CC.observer.flushSoon(), wC.safari && "insertText" == DC.inputType && CC.inputState.composing >= 0 && setTimeout((() => Xo.compositionend(CC, DC)), 20), !1
    };
    const Io = new Set;
    const eo = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let qo = !1;

    function to() {
      qo = !1
    }
    class Fo {
      constructor(CC) {
        this.lineWrapping = CC, this.doc = oC.J.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(CC, DC) {
        let lC = this.doc.lineAt(DC).number - this.doc.lineAt(CC).number + 1;
        return this.lineWrapping && (lC += Math.max(0, Math.ceil((DC - CC - lC * this.lineLength * .5) / this.lineLength))), this.lineHeight * lC
      }
      heightForLine(CC) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((CC - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(CC) {
        return this.doc = CC, this
      }
      mustRefreshForWrapping(CC) {
        return eo.indexOf(CC) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(CC) {
        let DC = !1;
        for (let lC = 0; lC < CC.length; lC++) {
          let oC = CC[lC];
          oC < 0 ? lC++ : this.heightSamples[Math.floor(10 * oC)] || (DC = !0, this.heightSamples[Math.floor(10 * oC)] = !0)
        }
        return DC
      }
      refresh(CC, DC, lC, oC, aC, PC) {
        let AC = eo.indexOf(CC) > -1,
          KC = Math.abs(DC - this.lineHeight) > .3 || this.lineWrapping != AC || Math.abs(lC - this.charWidth) > .1;
        if (this.lineWrapping = AC, this.lineHeight = DC, this.charWidth = lC, this.textHeight = oC, this.lineLength = aC, KC) {
          this.heightSamples = {};
          for (let CC = 0; CC < PC.length; CC++) {
            let DC = PC[CC];
            DC < 0 ? CC++ : this.heightSamples[Math.floor(10 * DC)] = !0
          }
        }
        return KC
      }
    }
    class Jo {
      constructor(CC, DC) {
        this.from = CC, this.heights = DC, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Oo {
      constructor(CC, DC, lC, oC, aC) {
        this.from = CC, this.length = DC, this.top = lC, this.height = oC, this._content = aC
      }
      get type() {
        return "number" == typeof this._content ? UC.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof IC ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(CC) {
        let DC = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(CC._content) ? CC._content : [CC]);
        return new Oo(this.from, this.length + CC.length, this.top, this.height + CC.height, DC)
      }
    }
    var Vo = function(CC) {
      return CC[CC.ByPos = 0] = "ByPos", CC[CC.ByHeight = 1] = "ByHeight", CC[CC.ByPosNoHeight = 2] = "ByPosNoHeight", CC
    }(Vo || (Vo = {}));
    const Ho = .001;
    class Wo {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = CC, this.height = DC, this.flags = lC
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(CC) {
        this.flags = (CC ? 2 : 0) | -3 & this.flags
      }
      setHeight(CC) {
        this.height != CC && (Math.abs(this.height - CC) > Ho && (qo = !0), this.height = CC)
      }
      replace(CC, DC, lC) {
        return Wo.of(lC)
      }
      decomposeLeft(CC, DC) {
        DC.push(this)
      }
      decomposeRight(CC, DC) {
        DC.push(this)
      }
      applyChanges(CC, DC, lC, oC) {
        let aC = this,
          PC = lC.doc;
        for (let AC = oC.length - 1; AC >= 0; AC--) {
          let {
            fromA: KC,
            toA: LC,
            fromB: vC,
            toB: bC
          } = oC[AC], cC = aC.lineAt(KC, Vo.ByPosNoHeight, lC.setDoc(DC), 0, 0), hC = cC.to >= LC ? cC : aC.lineAt(LC, Vo.ByPosNoHeight, lC, 0, 0);
          for (bC += hC.to - LC, LC = hC.to; AC > 0 && cC.from <= oC[AC - 1].toA;) KC = oC[AC - 1].fromA, vC = oC[AC - 1].fromB, AC--, KC < cC.from && (cC = aC.lineAt(KC, Vo.ByPosNoHeight, lC, 0, 0));
          vC += cC.from - KC, KC = cC.from;
          let kC = po.build(lC.setDoc(PC), CC, vC, bC);
          aC = mo(aC, aC.replace(KC, LC, kC))
        }
        return aC.updateHeight(lC, 0)
      }
      static empty() {
        return new go(0, 0, 0)
      }
      static of (CC) {
        if (1 == CC.length) return CC[0];
        let DC = 0,
          lC = CC.length,
          oC = 0,
          aC = 0;
        for (;;)
          if (DC == lC)
            if (oC > 2 * aC) {
              let aC = CC[DC - 1];
              aC.break ? CC.splice(--DC, 1, aC.left, null, aC.right) : CC.splice(--DC, 1, aC.left, aC.right), lC += 1 + aC.break, oC -= aC.size
            } else {
              if (!(aC > 2 * oC)) break;
              {
                let DC = CC[lC];
                DC.break ? CC.splice(lC, 1, DC.left, null, DC.right) : CC.splice(lC, 1, DC.left, DC.right), lC += 2 + DC.break, aC -= DC.size
              }
            }
        else if (oC < aC) {
          let lC = CC[DC++];
          lC && (oC += lC.size)
        } else {
          let DC = CC[--lC];
          DC && (aC += DC.size)
        }
        let PC = 0;
        return null == CC[DC - 1] ? (PC = 1, DC--) : null == CC[DC] && (PC = 1, lC++), new Yo(Wo.of(CC.slice(0, DC)), PC, Wo.of(CC.slice(lC)))
      }
    }

    function mo(CC, DC) {
      return CC == DC ? CC : (CC.constructor != DC.constructor && (qo = !0), DC)
    }
    Wo.prototype.size = 1;
    const fo = TC.replace({});
    class Go extends Wo {
      constructor(CC, DC, lC) {
        super(CC, DC), this.deco = lC, this.spaceAbove = 0
      }
      mainBlock(CC, DC) {
        return new Oo(DC, this.length, CC + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(CC, DC, lC, oC) {
        return this.spaceAbove && CC < lC + this.spaceAbove ? new Oo(oC, 0, lC, this.spaceAbove, fo) : this.mainBlock(lC, oC)
      }
      lineAt(CC, DC, lC, oC, aC) {
        let PC = this.mainBlock(oC, aC);
        return this.spaceAbove ? this.blockAt(0, lC, oC, aC).join(PC) : PC
      }
      forEachLine(CC, DC, lC, oC, aC, PC) {
        CC <= aC + this.length && DC >= aC && PC(this.lineAt(0, Vo.ByPos, lC, oC, aC))
      }
      setMeasuredHeight(CC) {
        let DC = CC.heights[CC.index++];
        DC < 0 ? (this.spaceAbove = -DC, DC = CC.heights[CC.index++]) : this.spaceAbove = 0, this.setHeight(DC)
      }
      updateHeight(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 3 ? arguments[3] : void 0;
        return lC && lC.from <= DC && lC.more && this.setMeasuredHeight(lC), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class go extends Go {
      constructor(CC, DC, lC) {
        super(CC, DC, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = lC
      }
      mainBlock(CC, DC) {
        return new Oo(DC, this.length, CC + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(CC, DC, lC) {
        let oC = lC[0];
        return 1 == lC.length && (oC instanceof go || oC instanceof zo && 4 & oC.flags) && Math.abs(this.length - oC.length) < 10 ? (oC instanceof zo ? oC = new go(oC.length, this.height, this.spaceAbove) : oC.height = this.height, this.outdated || (oC.outdated = !1), oC) : Wo.of(lC)
      }
      updateHeight(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = arguments.length > 3 ? arguments[3] : void 0;
        return oC && oC.from <= DC && oC.more ? this.setMeasuredHeight(oC) : (lC || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, CC.heightForLine(this.length - this.collapsed)) + this.breaks * CC.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class zo extends Wo {
      constructor(CC) {
        super(CC, 0)
      }
      heightMetrics(CC, DC) {
        let lC, oC = CC.doc.lineAt(DC).number,
          aC = CC.doc.lineAt(DC + this.length).number,
          PC = aC - oC + 1,
          AC = 0;
        if (CC.lineWrapping) {
          let DC = Math.min(this.height, CC.lineHeight * PC);
          lC = DC / PC, this.length > PC + 1 && (AC = (this.height - DC) / (this.length - PC - 1))
        } else lC = this.height / PC;
        return {
          firstLine: oC,
          lastLine: aC,
          perLine: lC,
          perChar: AC
        }
      }
      blockAt(CC, DC, lC, oC) {
        let {
          firstLine: aC,
          lastLine: PC,
          perLine: AC,
          perChar: KC
        } = this.heightMetrics(DC, oC);
        if (DC.lineWrapping) {
          let aC = oC + (CC < DC.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (CC - lC) / this.height)) * this.length)),
            PC = DC.doc.lineAt(aC),
            LC = AC + PC.length * KC,
            vC = Math.max(lC, CC - LC / 2);
          return new Oo(PC.from, PC.length, vC, LC, 0)
        } {
          let oC = Math.max(0, Math.min(PC - aC, Math.floor((CC - lC) / AC))),
            {
              from: KC,
              length: LC
            } = DC.doc.line(aC + oC);
          return new Oo(KC, LC, lC + AC * oC, AC, 0)
        }
      }
      lineAt(CC, DC, lC, oC, aC) {
        if (DC == Vo.ByHeight) return this.blockAt(CC, lC, oC, aC);
        if (DC == Vo.ByPosNoHeight) {
          let {
            from: DC,
            to: oC
          } = lC.doc.lineAt(CC);
          return new Oo(DC, oC - DC, 0, 0, 0)
        }
        let {
          firstLine: PC,
          perLine: AC,
          perChar: KC
        } = this.heightMetrics(lC, aC), LC = lC.doc.lineAt(CC), vC = AC + LC.length * KC, bC = LC.number - PC, cC = oC + AC * bC + KC * (LC.from - aC - bC);
        return new Oo(LC.from, LC.length, Math.max(oC, Math.min(cC, oC + this.height - vC)), vC, 0)
      }
      forEachLine(CC, DC, lC, oC, aC, PC) {
        CC = Math.max(CC, aC), DC = Math.min(DC, aC + this.length);
        let {
          firstLine: AC,
          perLine: KC,
          perChar: LC
        } = this.heightMetrics(lC, aC);
        for (let vC = CC, bC = oC; vC <= DC;) {
          let DC = lC.doc.lineAt(vC);
          if (vC == CC) {
            let lC = DC.number - AC;
            bC += KC * lC + LC * (CC - aC - lC)
          }
          let oC = KC + LC * DC.length;
          PC(new Oo(DC.from, DC.length, bC, oC, 0)), bC += oC, vC = DC.to + 1
        }
      }
      replace(CC, DC, lC) {
        let oC = this.length - DC;
        if (oC > 0) {
          let CC = lC[lC.length - 1];
          CC instanceof zo ? lC[lC.length - 1] = new zo(CC.length + oC) : lC.push(null, new zo(oC - 1))
        }
        if (CC > 0) {
          let DC = lC[0];
          DC instanceof zo ? lC[0] = new zo(CC + DC.length) : lC.unshift(new zo(CC - 1), null)
        }
        return Wo.of(lC)
      }
      decomposeLeft(CC, DC) {
        DC.push(new zo(CC - 1), null)
      }
      decomposeRight(CC, DC) {
        DC.push(null, new zo(this.length - CC - 1))
      }
      updateHeight(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = arguments.length > 3 ? arguments[3] : void 0,
          aC = DC + this.length;
        if (oC && oC.from <= DC + this.length && oC.more) {
          let lC = [],
            PC = Math.max(DC, oC.from),
            AC = -1;
          for (oC.from > DC && lC.push(new zo(oC.from - DC - 1).updateHeight(CC, DC)); PC <= aC && oC.more;) {
            let DC = CC.doc.lineAt(PC).length;
            lC.length && lC.push(null);
            let aC = oC.heights[oC.index++],
              KC = 0;
            aC < 0 && (KC = -aC, aC = oC.heights[oC.index++]), -1 == AC ? AC = aC : Math.abs(aC - AC) >= Ho && (AC = -2);
            let LC = new go(DC, aC, KC);
            LC.outdated = !1, lC.push(LC), PC += DC + 1
          }
          PC <= aC && lC.push(null, new zo(aC - PC).updateHeight(CC, PC));
          let KC = Wo.of(lC);
          return (AC < 0 || Math.abs(KC.height - this.height) >= Ho || Math.abs(AC - this.heightMetrics(CC, DC).perLine) >= Ho) && (qo = !0), mo(this, KC)
        }
        return (lC || this.outdated) && (this.setHeight(CC.heightForGap(DC, DC + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class Yo extends Wo {
      constructor(CC, DC, lC) {
        super(CC.length + DC + lC.length, CC.height + lC.height, DC | (CC.outdated || lC.outdated ? 2 : 0)), this.left = CC, this.right = lC, this.size = CC.size + lC.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(CC, DC, lC, oC) {
        let aC = lC + this.left.height;
        return CC < aC ? this.left.blockAt(CC, DC, lC, oC) : this.right.blockAt(CC, DC, aC, oC + this.left.length + this.break)
      }
      lineAt(CC, DC, lC, oC, aC) {
        let PC = oC + this.left.height,
          AC = aC + this.left.length + this.break,
          KC = DC == Vo.ByHeight ? CC < PC : CC < AC,
          LC = KC ? this.left.lineAt(CC, DC, lC, oC, aC) : this.right.lineAt(CC, DC, lC, PC, AC);
        if (this.break || (KC ? LC.to < AC : LC.from > AC)) return LC;
        let vC = DC == Vo.ByPosNoHeight ? Vo.ByPosNoHeight : Vo.ByPos;
        return KC ? LC.join(this.right.lineAt(AC, vC, lC, PC, AC)) : this.left.lineAt(AC, vC, lC, oC, aC).join(LC)
      }
      forEachLine(CC, DC, lC, oC, aC, PC) {
        let AC = oC + this.left.height,
          KC = aC + this.left.length + this.break;
        if (this.break) CC < KC && this.left.forEachLine(CC, DC, lC, oC, aC, PC), DC >= KC && this.right.forEachLine(CC, DC, lC, AC, KC, PC);
        else {
          let LC = this.lineAt(KC, Vo.ByPos, lC, oC, aC);
          CC < LC.from && this.left.forEachLine(CC, LC.from - 1, lC, oC, aC, PC), LC.to >= CC && LC.from <= DC && PC(LC), DC > LC.to && this.right.forEachLine(LC.to + 1, DC, lC, AC, KC, PC)
        }
      }
      replace(CC, DC, lC) {
        let oC = this.left.length + this.break;
        if (DC < oC) return this.balanced(this.left.replace(CC, DC, lC), this.right);
        if (CC > this.left.length) return this.balanced(this.left, this.right.replace(CC - oC, DC - oC, lC));
        let aC = [];
        CC > 0 && this.decomposeLeft(CC, aC);
        let PC = aC.length;
        for (let AC of lC) aC.push(AC);
        if (CC > 0 && No(aC, PC - 1), DC < this.length) {
          let CC = aC.length;
          this.decomposeRight(DC, aC), No(aC, CC)
        }
        return Wo.of(aC)
      }
      decomposeLeft(CC, DC) {
        let lC = this.left.length;
        if (CC <= lC) return this.left.decomposeLeft(CC, DC);
        DC.push(this.left), this.break && (lC++, CC >= lC && DC.push(null)), CC > lC && this.right.decomposeLeft(CC - lC, DC)
      }
      decomposeRight(CC, DC) {
        let lC = this.left.length,
          oC = lC + this.break;
        if (CC >= oC) return this.right.decomposeRight(CC - oC, DC);
        CC < lC && this.left.decomposeRight(CC, DC), this.break && CC < oC && DC.push(null), DC.push(this.right)
      }
      balanced(CC, DC) {
        return CC.size > 2 * DC.size || DC.size > 2 * CC.size ? Wo.of(this.break ? [CC, null, DC] : [CC, DC]) : (this.left = mo(this.left, CC), this.right = mo(this.right, DC), this.setHeight(CC.height + DC.height), this.outdated = CC.outdated || DC.outdated, this.size = CC.size + DC.size, this.length = CC.length + this.break+DC.length, this)
      }
      updateHeight(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: aC,
            right: PC
          } = this,
          AC = DC + aC.length + this.break,
          KC = null;
        return oC && oC.from <= DC + aC.length && oC.more ? KC = aC = aC.updateHeight(CC, DC, lC, oC) : aC.updateHeight(CC, DC, lC), oC && oC.from <= AC + PC.length && oC.more ? KC = PC = PC.updateHeight(CC, AC, lC, oC) : PC.updateHeight(CC, AC, lC), KC ? this.balanced(aC, PC) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function No(CC, DC) {
      let lC, oC;
      null == CC[DC] && (lC = CC[DC - 1]) instanceof zo && (oC = CC[DC + 1]) instanceof zo && CC.splice(DC - 1, 3, new zo(lC.length + 1 + oC.length))
    }
    class po {
      constructor(CC, DC) {
        this.pos = CC, this.oracle = DC, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = CC
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(CC, DC) {
        if (this.lineStart > -1) {
          let CC = Math.min(DC, this.lineEnd),
            lC = this.nodes[this.nodes.length - 1];
          lC instanceof go ? lC.length += CC - this.pos : (CC > this.pos || !this.isCovered) && this.nodes.push(new go(CC - this.pos, -1, 0)), this.writtenTo = CC, DC > CC && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = DC
      }
      point(CC, DC, lC) {
        if (CC < DC || lC.heightRelevant) {
          let oC = lC.widget ? lC.widget.estimatedHeight : 0,
            aC = lC.widget ? lC.widget.lineBreaks : 0;
          oC < 0 && (oC = this.oracle.lineHeight);
          let PC = DC - CC;
          lC.block ? this.flC(new Go(PC, oC, lC)) : (PC || aC || oC >= 5) && this.addLineDeco(oC, aC, PC)
        } else DC > CC && this.span(CC, DC);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: CC,
          to: DC
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = CC, this.lineEnd = DC, this.writtenTo < CC && ((this.writtenTo < CC - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, CC - 1)), this.nodes.push(null)), this.pos > CC && this.nodes.push(new go(this.pos - CC, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(CC, DC) {
        let lC = new zo(DC - CC);
        return this.oracle.doc.lineAt(CC).to == DC && (lC.flags |= 4), lC
      }
      ensureLine() {
        this.enterLine();
        let CC = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (CC instanceof go) return CC;
        let DC = new go(0, -1, 0);
        return this.nodes.push(DC), DC
      }
      flC(CC) {
        this.enterLine();
        let DC = CC.deco;
        DC && DC.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(CC), this.writtenTo = this.pos = this.pos + CC.length, DC && DC.endSide > 0 && (this.covering = CC)
      }
      addLineDeco(CC, DC, lC) {
        let oC = this.ensureLine();
        oC.length += lC, oC.collapsed += lC, oC.widgetHeight = Math.max(oC.widgetHeight, CC), oC.breaks += DC, this.writtenTo = this.pos = this.pos + lC
      }
      finish(CC) {
        let DC = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || DC instanceof go || this.isCovered ? (this.writtenTo < this.pos || null == DC) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new go(0, -1, 0));
        let lC = CC;
        for (let oC of this.nodes) oC instanceof go && oC.updateHeight(this.oracle, lC), lC += oC ? oC.length : 1;
        return this.nodes
      }
      static build(CC, DC, lC, aC) {
        let PC = new po(lC, CC);
        return oC.z.spans(DC, lC, aC, PC, 0), PC.finish(lC)
      }
    }
    class Ca {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(CC, DC, lC, oC) {
        (CC < DC || lC && lC.heightRelevant || oC && oC.heightRelevant) && qC(CC, DC, this.changes, 5)
      }
    }

    function Da(CC, DC) {
      let lC = CC.getBoundingClientRect(),
        oC = CC.ownerDocument,
        aC = oC.defaultView || window,
        PC = Math.max(0, lC.left),
        AC = Math.min(aC.innerWidth, lC.right),
        KC = Math.max(0, lC.top),
        LC = Math.min(aC.innerHeight, lC.bottom);
      for (let vC = CC.parentNode; vC && vC != oC.body;)
        if (1 == vC.nodeType) {
          let DC = vC,
            lC = window.getComputedStyle(DC);
          if ((DC.scrollHeight > DC.clientHeight || DC.scrollWidth > DC.clientWidth) && "visible" != lC.overflow) {
            let lC = DC.getBoundingClientRect();
            PC = Math.max(PC, lC.left), AC = Math.min(AC, lC.right), KC = Math.max(KC, lC.top), LC = Math.min(vC == CC.parentNode ? aC.innerHeight : LC, lC.bottom)
          }
          vC = "absolute" == lC.position || "fixed" == lC.position ? DC.offsetParent : DC.parentNode
        } else {
          if (11 != vC.nodeType) break;
          vC = vC.host
        } return {
        left: PC - lC.left,
        right: Math.max(PC, AC) - lC.left,
        top: KC - (lC.top + DC),
        bottom: Math.max(KC, LC) - (lC.top + DC)
      }
    }

    function la(CC, DC) {
      let lC = CC.getBoundingClientRect();
      return {
        left: 0,
        right: lC.right - lC.left,
        top: DC,
        bottom: lC.bottom - (lC.top + DC)
      }
    }
    class oa {
      constructor(CC, DC, lC, oC) {
        this.from = CC, this.to = DC, this.size = lC, this.displaySize = oC
      }
      static same(CC, DC) {
        if (CC.length != DC.length) return !1;
        for (let lC = 0; lC < CC.length; lC++) {
          let oC = CC[lC],
            aC = DC[lC];
          if (oC.from != aC.from || oC.to != aC.to || oC.size != aC.size) return !1
        }
        return !0
      }
      draw(CC, DC) {
        return TC.replace({
          widget: new aa(this.displaySize * (DC ? CC.scaleY : CC.scaleX), DC)
        }).range(this.from, this.to)
      }
    }
    class aa extends ZC {
      constructor(CC, DC) {
        super(), this.size = CC, this.vertical = DC
      }
      eq(CC) {
        return CC.size == this.size && CC.vertical == this.vertical
      }
      toDOM() {
        let CC = document.createElement("div");
        return this.vertical ? CC.style.height = this.size + "px" : (CC.style.width = this.size + "px", CC.style.height = "2px", CC.style.display = "inline-block"), CC
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class Pa {
      constructor(CC, DC) {
        this.view = CC, this.state = DC, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = va, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = vD.LTR, this.xDC = [], this.mustEnforceCursorAssoc = !1;
        let lC = DC.facet(pD).some((CC => "function" != typeof CC && "cm-lineWrapping" == CC.class));
        this.heightOracle = new Fo(lC), this.stateDeco = ba(DC), this.heightMap = Wo.empty().applyChanges(this.stateDeco, oC.J.empty, this.heightOracle.setDoc(DC.doc), [new vl(0, 0, 0, DC.doc.length)]);
        for (let oC = 0; oC < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); oC++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = TC.set(this.lineGaps.map((CC => CC.draw(this, !1)))), this.scrollParent = CC.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let CC = [this.viewport],
          {
            main: DC
          } = this.state.selection;
        for (let lC = 0; lC <= 1; lC++) {
          let oC = lC ? DC.head : DC.anchor;
          if (!CC.some((CC => {
              let {
                from: DC,
                to: lC
              } = CC;
              return oC >= DC && oC <= lC
            }))) {
            let {
              from: DC,
              to: lC
            } = this.lineBlockAt(oC);
            CC.push(new Aa(DC, lC))
          }
        }
        return this.viewports = CC.sort(((CC, DC) => CC.from - DC.from)), this.updateScaler()
      }
      updateScaler() {
        let CC = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? va : new ca(this.heightOracle, this.heightMap, this.viewports), CC.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (CC => {
          this.viewportLines.push(ha(CC, this.scaler))
        }))
      }
      update(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = CC.state;
        let lC = this.stateDeco;
        this.stateDeco = ba(this.state);
        let aC = CC.changedRanges,
          PC = vl.extendWithRanges(aC, function(CC, DC, lC) {
            let aC = new Ca;
            return oC.z.compare(CC, DC, lC, aC, 0), aC.changes
          }(lC, this.stateDeco, CC ? CC.changes : oC.ChangeSet.empty(this.state.doc.length))),
          AC = this.heightMap.height,
          KC = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        to(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, CC.startState.doc, this.heightOracle.setDoc(this.state.doc), PC), (this.heightMap.height != AC || qo) && (CC.flags |= 2), KC ? (this.scrollAnchorPos = CC.changes.mapPos(KC.from, -1), this.scrollAnchorHeight = KC.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = AC);
        let LC = PC.length ? this.mapViewport(this.viewport, CC.changes) : this.viewport;
        (DC && (DC.range.head < LC.from || DC.range.head > LC.to) || !this.viewportIsAppropriate(LC)) && (LC = this.getViewport(0, DC));
        let vC = LC.from != this.viewport.from || LC.to != this.viewport.to;
        this.viewport = LC, CC.flags |= this.updateForViewport(), (vC || !CC.changes.empty || 2 & CC.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, CC.changes))), CC.flags |= this.computeVisibleRanges(CC.changes), DC && (this.scrollTarget = DC), !this.mustEnforceCursorAssoc && (CC.selectionSet || CC.focusChanged) && CC.view.lineWrapping && CC.state.selection.main.empty && CC.state.selection.main.assoc && !CC.state.facet(JD) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: CC
        } = this, DC = CC.contentDOM, lC = window.getComputedStyle(DC), aC = this.heightOracle, PC = lC.whiteSpace;
        this.defaultTextDirection = "rtl" == lC.direction ? vD.RTL : vD.LTR;
        let AC = this.heightOracle.mustRefreshForWrapping(PC) || "refresh" === this.mustMeasureContent,
          KC = DC.getBoundingClientRect(),
          LC = AC || this.mustMeasureContent || this.contentDOMHeight != KC.height;
        this.contentDOMHeight = KC.height, this.mustMeasureContent = !1;
        let vC = 0,
          bC = 0;
        if (KC.width && KC.height) {
          let {
            scaleX: CC,
            scaleY: lC
          } = YC(DC, KC);
          (CC > .005 && Math.abs(this.scaleX - CC) > .005 || lC > .005 && Math.abs(this.scaleY - lC) > .005) && (this.scaleX = CC, this.scaleY = lC, vC |= 16, AC = LC = !0)
        }
        let cC = (parseInt(lC.paddingTop) || 0) * this.scaleY,
          hC = (parseInt(lC.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == cC && this.paddingBottom == hC || (this.paddingTop = cC, this.paddingBottom = hC, vC |= 18), this.editorWidth != CC.scrollDOM.clientWidth && (aC.lineWrapping && (LC = !0), this.editorWidth = CC.scrollDOM.clientWidth, vC |= 16);
        let kC = NC(this.view.contentDOM, !1).y;
        kC != this.scrollParent && (this.scrollParent = kC, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let QC = this.getScrollOffset();
        this.scrollOffset != QC && (this.scrollAnchorHeight = -1, this.scrollOffset = QC), this.scrolledToBottom = PD(this.scrollParent || CC.win);
        let rC = (this.printing ? la : Da)(DC, this.paddingTop),
          yC = rC.top - this.pixelViewport.top,
          iC = rC.bottom - this.pixelViewport.bottom;
        this.pixelViewport = rC;
        let XC = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (XC != this.inView && (this.inView = XC, XC && (LC = !0)), !this.inView && !this.scrollTarget && ! function(CC) {
            let DC = CC.getBoundingClientRect(),
              lC = CC.ownerDocument.defaultView || window;
            return DC.left < lC.innerWidth && DC.right > 0 && DC.top < lC.innerHeight && DC.bottom > 0
          }(CC.dom)) return 0;
        let RC = KC.width;
        if (this.contentDOMWidth == RC && this.editorHeight == CC.scrollDOM.clientHeight || (this.contentDOMWidth = KC.width, this.editorHeight = CC.scrollDOM.clientHeight, vC |= 16), LC) {
          let DC = CC.docView.measureVisibleLineHeights(this.viewport);
          if (aC.mustRefreshForHeights(DC) && (AC = !0), AC || aC.lineWrapping && Math.abs(RC - this.contentDOMWidth) > aC.charWidth) {
            let {
              lineHeight: lC,
              charWidth: oC,
              textHeight: KC
            } = CC.docView.measureTextSize();
            AC = lC > 0 && aC.refresh(PC, lC, oC, KC, Math.max(5, RC / oC), DC), AC && (CC.docView.minWidth = 0, vC |= 16)
          }
          yC > 0 && iC > 0 ? bC = Math.max(yC, iC) : yC < 0 && iC < 0 && (bC = Math.min(yC, iC)), to();
          for (let lC of this.viewports) {
            let PC = lC.from == this.viewport.from ? DC : CC.docView.measureVisibleLineHeights(lC);
            this.heightMap = (AC ? Wo.empty().applyChanges(this.stateDeco, oC.J.empty, this.heightOracle, [new vl(0, 0, 0, CC.state.doc.length)]) : this.heightMap).updateHeight(aC, 0, AC, new Jo(lC.from, PC))
          }
          qo && (vC |= 2)
        }
        let EC = !this.viewportIsAppropriate(this.viewport, bC) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return EC && (2 & vC && (vC |= this.updateScaler()), this.viewport = this.getViewport(bC, this.scrollTarget), vC |= this.updateForViewport()), (2 & vC || EC) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(AC ? [] : this.lineGaps, CC)), vC |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, CC.docView.enforceCursorAssoc()), vC
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(CC, DC) {
        let lC = .5 - Math.max(-.5, Math.min(.5, CC / 1e3 / 2)),
          oC = this.heightMap,
          aC = this.heightOracle,
          {
            visibleTop: PC,
            visibleBottom: AC
          } = this,
          KC = new Aa(oC.lineAt(PC - 1e3 * lC, Vo.ByHeight, aC, 0, 0).from, oC.lineAt(AC + 1e3 * (1 - lC), Vo.ByHeight, aC, 0, 0).to);
        if (DC) {
          let {
            head: CC
          } = DC.range;
          if (CC < KC.from || CC > KC.to) {
            let lC, PC = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              AC = oC.lineAt(CC, Vo.ByPos, aC, 0, 0);
            lC = "center" == DC.y ? (AC.top + AC.bottom) / 2 - PC / 2 : "start" == DC.y || "nearest" == DC.y && CC < KC.from ? AC.top : AC.bottom - PC, KC = new Aa(oC.lineAt(lC - 500, Vo.ByHeight, aC, 0, 0).from, oC.lineAt(lC + PC + 500, Vo.ByHeight, aC, 0, 0).to)
          }
        }
        return KC
      }
      mapViewport(CC, DC) {
        let lC = DC.mapPos(CC.from, -1),
          oC = DC.mapPos(CC.to, 1);
        return new Aa(this.heightMap.lineAt(lC, Vo.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(oC, Vo.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(CC) {
        let {
          from: DC,
          to: lC
        } = CC, oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: aC
        } = this.heightMap.lineAt(DC, Vo.ByPos, this.heightOracle, 0, 0), {
          bottom: PC
        } = this.heightMap.lineAt(lC, Vo.ByPos, this.heightOracle, 0, 0), {
          visibleTop: AC,
          visibleBottom: KC
        } = this;
        return (0 == DC || aC <= AC - Math.max(10, Math.min(-oC, 250))) && (lC == this.state.doc.length || PC >= KC + Math.max(10, Math.min(oC, 250))) && aC > AC - 2e3 && PC < KC + 2e3
      }
      mapLineGaps(CC, DC) {
        if (!CC.length || DC.empty) return CC;
        let lC = [];
        for (let oC of CC) DC.touchesRange(oC.from, oC.to) || lC.push(new oa(DC.mapPos(oC.from), DC.mapPos(oC.to), oC.size, oC.displaySize));
        return lC
      }
      ensureLineGaps(CC, DC) {
        let lC = this.heightOracle.lineWrapping,
          aC = lC ? 1e4 : 2e3,
          PC = aC >> 1,
          AC = aC << 1;
        if (this.defaultTextDirection != vD.LTR && !lC) return [];
        let KC = [],
          LC = (aC, AC, vC, bC) => {
            if (AC - aC < PC) return;
            let cC = this.state.selection.main,
              hC = [cC.from];
            cC.empty || hC.push(cC.to);
            for (let CC of hC)
              if (CC > aC && CC < AC) return LC(aC, CC - 10, vC, bC), void LC(CC + 10, AC, vC, bC);
            let kC = function(CC, DC) {
              for (let lC of CC)
                if (DC(lC)) return lC;
              return
            }(CC, (CC => CC.from >= vC.from && CC.to <= vC.to && Math.abs(CC.from - aC) < PC && Math.abs(CC.to - AC) < PC && !hC.some((DC => CC.from < DC && CC.to > DC))));
            if (!kC) {
              if (AC < vC.to && DC && lC && DC.xDC.some((CC => CC.from <= AC && CC.to >= AC))) {
                let CC = DC.moveToLineBoundary(oC.j.cursor(AC), !1, !0).head;
                CC > aC && (AC = CC)
              }
              let CC = this.gapSize(vC, aC, AC, bC);
              kC = new oa(aC, AC, CC, lC || CC < 2e6 ? CC : 2e6)
            }
            KC.push(kC)
          },
          vC = DC => {
            if (DC.length < AC || DC.type != UC.Text) return;
            let PC = function(CC, DC, lC) {
              let aC = [],
                PC = CC,
                AC = 0;
              oC.z.spans(lC, CC, DC, {
                span() {},
                point(CC, DC) {
                  CC > PC && (aC.push({
                    from: PC,
                    to: CC
                  }), AC += CC - PC), PC = DC
                }
              }, 20), PC < DC && (aC.push({
                from: PC,
                to: DC
              }), AC += DC - PC);
              return {
                total: AC,
                Ey: aC
              }
            }(DC.from, DC.to, this.stateDeco);
            if (PC.total < AC) return;
            let KC, vC, bC = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (lC) {
              let CC, lC, oC = aC / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != bC) {
                let aC = La(PC, bC),
                  AC = ((this.visibleBottom - this.visibleTop) / 2 + oC) / DC.height;
                CC = aC - AC, lC = aC + AC
              } else CC = (this.visibleTop - DC.top - oC) / DC.height, lC = (this.visibleBottom - DC.top + oC) / DC.height;
              KC = Ka(PC, CC), vC = Ka(PC, lC)
            } else {
              let lC = PC.total * this.heightOracle.charWidth,
                oC = aC * this.heightOracle.charWidth,
                AC = 0;
              if (lC > 2e6)
                for (let aC of CC) aC.from >= DC.from && aC.from < DC.to && aC.size != aC.displaySize && aC.from * this.heightOracle.charWidth + AC < this.pixelViewport.left && (AC = aC.size - aC.displaySize);
              let LC, cC, hC = this.pixelViewport.left + AC,
                kC = this.pixelViewport.right + AC;
              if (null != bC) {
                let CC = La(PC, bC),
                  DC = ((kC - hC) / 2 + oC) / lC;
                LC = CC - DC, cC = CC + DC
              } else LC = (hC - oC) / lC, cC = (kC + oC) / lC;
              KC = Ka(PC, LC), vC = Ka(PC, cC)
            }
            KC > DC.from && LC(DC.from, KC, DC, PC), vC < DC.to && LC(vC, DC.to, DC, PC)
          };
        for (let oC of this.viewportLines) Array.isArray(oC.type) ? oC.type.forEach(vC) : vC(oC);
        return KC
      }
      gapSize(CC, DC, lC, oC) {
        let aC = La(oC, lC) - La(oC, DC);
        return this.heightOracle.lineWrapping ? CC.height * aC : oC.total * this.heightOracle.charWidth * aC
      }
      updateLineGaps(CC) {
        oa.same(CC, this.lineGaps) || (this.lineGaps = CC, this.lineGapDeco = TC.set(CC.map((CC => CC.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(CC) {
        let DC = this.stateDeco;
        this.lineGaps.length && (DC = DC.concat(this.lineGapDeco));
        let lC = [];
        oC.z.spans(DC, this.viewport.from, this.viewport.to, {
          span(CC, DC) {
            lC.push({
              from: CC,
              to: DC
            })
          },
          point() {}
        }, 20);
        let aC = 0;
        if (lC.length != this.xDC.length) aC = 12;
        else
          for (let oC = 0; oC < lC.length && !(8 & aC); oC++) {
            let DC = this.xDC[oC],
              PC = lC[oC];
            DC.from == PC.from && DC.to == PC.to || (aC |= 4, CC && CC.mapPos(DC.from, -1) == PC.from && CC.mapPos(DC.to, 1) == PC.to || (aC |= 8))
          }
        return this.xDC = lC, aC
      }
      lineBlockAt(CC) {
        return CC >= this.viewport.from && CC <= this.viewport.to && this.viewportLines.find((DC => DC.from <= CC && DC.to >= CC)) || ha(this.heightMap.lineAt(CC, Vo.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(CC) {
        return CC >= this.viewportLines[0].top && CC <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((DC => DC.top <= CC && DC.bottom >= CC)) || ha(this.heightMap.lineAt(this.scaler.fromDOM(CC), Vo.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(CC) {
        let DC = this.lineBlockAtHeight(CC + 8);
        return DC.from >= this.viewport.from || this.viewportLines[0].top - CC > 200 ? DC : this.viewportLines[0]
      }
      elementAtHeight(CC) {
        return ha(this.heightMap.blockAt(this.scaler.fromDOM(CC), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class Aa {
      constructor(CC, DC) {
        this.from = CC, this.to = DC
      }
    }

    function Ka(CC, DC) {
      let {
        total: lC,
        Ey: oC
      } = CC;
      if (DC <= 0) return oC[0].from;
      if (DC >= 1) return oC[oC.length - 1].to;
      let aC = Math.floor(lC * DC);
      for (let PC = 0;; PC++) {
        let {
          from: CC,
          to: DC
        } = oC[PC], lC = DC - CC;
        if (aC <= lC) return CC + aC;
        aC -= lC
      }
    }

    function La(CC, DC) {
      let lC = 0;
      for (let {
          from: oC,
          to: aC
        }
        of CC.Ey) {
        if (DC <= aC) {
          lC += DC - oC;
          break
        }
        lC += aC - oC
      }
      return lC / CC.total
    }
    const va = {
      toDOM: CC => CC,
      fromDOM: CC => CC,
      scale: 1,
      eq(CC) {
        return CC == this
      }
    };

    function ba(CC) {
      let DC = CC.facet(Cl).filter((CC => "function" != typeof CC)),
        lC = CC.facet(ll).filter((CC => "function" != typeof CC));
      return lC.length && DC.push(oC.z.join(lC)), DC
    }
    class ca {
      constructor(CC, DC, lC) {
        let oC = 0,
          aC = 0,
          PC = 0;
        this.viewports = lC.map((lC => {
          let {
            from: aC,
            to: PC
          } = lC, AC = DC.lineAt(aC, Vo.ByPos, CC, 0, 0).top, KC = DC.lineAt(PC, Vo.ByPos, CC, 0, 0).bottom;
          return oC += KC - AC, {
            from: aC,
            to: PC,
            top: AC,
            bottom: KC,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - oC) / (DC.height - oC);
        for (let AC of this.viewports) AC.domTop = PC + (AC.top - aC) * this.scale, PC = AC.domBottom = AC.domTop + (AC.bottom - AC.top), aC = AC.bottom
      }
      toDOM(CC) {
        for (let DC = 0, lC = 0, oC = 0;; DC++) {
          let aC = DC < this.viewports.length ? this.viewports[DC] : null;
          if (!aC || CC < aC.top) return oC + (CC - lC) * this.scale;
          if (CC <= aC.bottom) return aC.domTop + (CC - aC.top);
          lC = aC.bottom, oC = aC.domBottom
        }
      }
      fromDOM(CC) {
        for (let DC = 0, lC = 0, oC = 0;; DC++) {
          let aC = DC < this.viewports.length ? this.viewports[DC] : null;
          if (!aC || CC < aC.domTop) return lC + (CC - oC) / this.scale;
          if (CC <= aC.domBottom) return aC.top + (CC - aC.domTop);
          lC = aC.bottom, oC = aC.domBottom
        }
      }
      eq(CC) {
        return CC instanceof ca && (this.scale == CC.scale && this.viewports.length == CC.viewports.length && this.viewports.every(((DC, lC) => DC.from == CC.viewports[lC].from && DC.to == CC.viewports[lC].to)))
      }
    }

    function ha(CC, DC) {
      if (1 == DC.scale) return CC;
      let lC = DC.toDOM(CC.top),
        oC = DC.toDOM(CC.bottom);
      return new Oo(CC.from, CC.length, lC, oC - lC, Array.isArray(CC._content) ? CC._content.map((CC => ha(CC, DC))) : CC._content)
    }
    const ka = oC.n.define({
        combine: CC => CC.join(" ")
      }),
      Qa = oC.n.define({
        combine: CC => CC.indexOf(!0) > -1
      }),
      ra = aC.c.newName(),
      ya = aC.c.newName(),
      ia = aC.c.newName(),
      Xa = {
        "&light": "." + ya,
        "&dark": "." + ia
      };

    function Ra(CC, DC, lC) {
      return new aC.c(DC, {
        finish: DC => /&/.test(DC) ? DC.replace(/&\w*/, (DC => {
          if ("&" == DC) return CC;
          if (!lC || !lC[DC]) throw new RangeError(`Unsupported selector: ${DC}`);
          return lC[DC]
        })) : CC + " " + DC
      })
    }
    const Ea = Ra("." + ra, {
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
      }, Xa),
      xa = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      na = wC.ie && wC.ie_version <= 11;
    class wa {
      constructor(CC) {
        this.view = CC, this.active = !1, this.editContext = null, this.selectionRange = new pC, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = CC.contentDOM, this.observer = new MutationObserver((DC => {
          for (let CC of DC) this.queue.push(CC);
          (wC.ie && wC.ie_version <= 11 || wC.ios && CC.composing) && DC.some((CC => "childList" == CC.type && CC.removedNodes.length || "characterData" == CC.type && CC.oldValue.length > CC.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !wC.android || !1 === CC.constructor.EDIT_CONTEXT || wC.chrome && wC.chrome_version < 126 || (this.editContext = new Sa(CC), CC.state.facet(fD) && (CC.contentDOM.editContext = this.editContext.editContext)), na && (this.onCharData = CC => {
          this.queue.push({
            target: CC.target,
            type: "characterData",
            oldValue: CC.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.aE = this.aE.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var CC;
          (null === (CC = this.view.docView) || void 0 === CC ? void 0 : CC.lastUpdate) < Date.now() - 75 && this.aE()
        })), this.resizeScroll.observe(CC.scrollDOM)), this.addWindowListeners(this.win = CC.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((CC => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), CC.length > 0 && CC[CC.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((CC => {
          CC.length > 0 && CC[CC.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(CC) {
        this.view.inputState.runHandlers("scroll", CC), this.intersecting && this.view.measure()
      }
      onScroll(CC) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(CC)
      }
      aE() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(CC) {
        ("change" != CC.type && CC.type || CC.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(CC) {
        if (this.gapIntersection && (CC.length != this.gaps.length || this.gaps.some(((DC, lC) => DC != CC[lC])))) {
          this.gapIntersection.disconnect();
          for (let DC of CC) this.gapIntersection.observe(DC);
          this.gaps = CC
        }
      }
      onSelectionChange(CC) {
        let DC = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: lC
        } = this, oC = this.selectionRange;
        if (lC.state.facet(fD) ? lC.root.activeElement != this.dom : !OC(this.dom, oC)) return;
        let aC = oC.anchorNode && lC.docView.tile.nearest(oC.anchorNode);
        aC && aC.isWidget() && aC.widget.ignoreEvent(CC) ? DC || (this.selectionChanged = !1) : (wC.ie && wC.ie_version <= 11 || wC.android && wC.chrome) && !lC.state.selection.main.empty && oC.focusNode && HC(oC.focusNode, oC.focusOffset, oC.anchorNode, oC.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: CC
        } = this, DC = FC(CC.root);
        if (!DC) return !1;
        let lC = wC.safari && 11 == CC.root.nodeType && CC.root.activeElement == this.dom && function(CC, DC) {
          if (DC.getComposedRanges) {
            let lC = DC.getComposedRanges(CC.root)[0];
            if (lC) return ja(CC, lC)
          }
          let lC = null;

          function oC(CC) {
            CC.preventDefault(), CC.stopImmediatePropagation(), lC = CC.getTargetRanges()[0]
          }
          return CC.contentDOM.addEventListener("beforeinput", oC, !0), CC.dom.ownerDocument.execCommand("indent"), CC.contentDOM.removeEventListener("beforeinput", oC, !0), lC ? ja(CC, lC) : null
        }(this.view, DC) || DC;
        if (!lC || this.selectionRange.eq(lC)) return !1;
        let oC = OC(this.dom, lC);
        return oC && !this.selectionChanged && CC.inputState.lastFocusTime > Date.now() - 200 && CC.inputState.lastTouchTime < Date.now() - 300 && function(CC, DC) {
          let lC = DC.focusNode,
            oC = DC.focusOffset;
          if (!lC || DC.anchorNode != lC || DC.anchorOffset != oC) return !1;
          for (oC = Math.min(oC, GC(lC));;)
            if (oC) {
              if (1 != lC.nodeType) return !1;
              let CC = lC.childNodes[oC - 1];
              "false" == CC.contentEditable ? oC-- : (lC = CC, oC = GC(lC))
            } else {
              if (lC == CC) return !0;
              oC = WC(lC), lC = lC.parentNode
            }
        }(this.dom, lC) ? (this.view.inputState.lastFocusTime = 0, CC.docView.updateSelection(), !1) : (this.selectionRange.setRange(lC), oC && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(CC, DC) {
        this.selectionRange.set(CC.node, CC.offset, DC.node, DC.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let CC = 0,
          DC = null;
        for (let lC = this.dom; lC;)
          if (1 == lC.nodeType) !DC && CC < this.scrollTargets.length && this.scrollTargets[CC] == lC ? CC++ : DC || (DC = this.scrollTargets.slice(0, CC)), DC && DC.push(lC), lC = lC.assignedSlot || lC.parentNode;
          else {
            if (11 != lC.nodeType) break;
            lC = lC.host
          } if (CC < this.scrollTargets.length && !DC && (DC = this.scrollTargets.slice(0, CC)), DC) {
          for (let CC of this.scrollTargets) CC.removeEventListener("scroll", this.onScroll);
          for (let CC of this.scrollTargets = DC) CC.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(CC) {
        if (!this.active) return CC();
        try {
          return this.stop(), CC()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, xa), na && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), na && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(CC, DC) {
        var lC;
        if (!this.delayedAndroidKey) {
          let CC = () => {
            let CC = this.delayedAndroidKey;
            if (CC) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = CC.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && CC.force && aD(this.dom, CC.key, CC.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(CC)
        }
        this.delayedAndroidKey && "Enter" != CC || (this.delayedAndroidKey = {
          key: CC,
          keyCode: DC,
          force: this.lastChange < Date.now() - 50 || !!(null === (lC = this.delayedAndroidKey) || void 0 === lC ? void 0 : lC.force)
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
        for (let CC of this.observer.takeRecords()) this.queue.push(CC);
        return this.queue
      }
      processRecords() {
        let CC = this.pendingRecords();
        CC.length && (this.queue = []);
        let DC = -1,
          lC = -1,
          oC = !1;
        for (let aC of CC) {
          let CC = this.readMutation(aC);
          CC && (CC.typeOver && (oC = !0), -1 == DC ? ({
            from: DC,
            to: lC
          } = CC) : (DC = Math.min(CC.from, DC), lC = Math.max(CC.to, lC)))
        }
        return {
          from: DC,
          to: lC,
          typeOver: oC
        }
      }
      readChange() {
        let {
          from: CC,
          to: DC,
          typeOver: lC
        } = this.processRecords(), oC = this.selectionChanged && OC(this.dom, this.selectionRange);
        if (CC < 0 && !oC) return null;
        CC > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let aC = new oo(this.view, CC, DC, lC);
        return this.view.docView.domChanged = {
          newSel: aC.newSel ? aC.newSel.main : null
        }, aC
      }
      flush() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        CC && this.readSelectionRange();
        let DC = this.readChange();
        if (!DC) return this.view.requestMeasure(), !1;
        let lC = this.view.state,
          oC = Po(this.view, DC);
        return this.view.state == lC && (DC.domChanged || DC.newSel && !Lo(this.view.state.selection, DC.newSel.main)) && this.view.update([]), oC
      }
      readMutation(CC) {
        let DC = this.view.docView.tile.nearest(CC.target);
        if (!DC || DC.isWidget()) return null;
        if (DC.markDirty("attributes" == CC.type), "childList" == CC.type) {
          let lC = ua(DC, CC.previousSibling || CC.target.previousSibling, -1),
            oC = ua(DC, CC.nextSibling || CC.target.nextSibling, 1);
          return {
            from: lC ? DC.posAfter(lC) : DC.posAtStart,
            to: oC ? DC.posBefore(oC) : DC.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == CC.type ? {
          from: DC.posAtStart,
          to: DC.posAtEnd,
          typeOver: CC.target.nodeValue == CC.oldValue
        } : null
      }
      setWindow(CC) {
        CC != this.win && (this.removeWindowListeners(this.win), this.win = CC, this.addWindowListeners(this.win))
      }
      addWindowListeners(CC) {
        CC.addEventListener("resize", this.aE), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : CC.addEventListener("beforeprint", this.onPrint), CC.addEventListener("scroll", this.onScroll), CC.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(CC) {
        CC.removeEventListener("scroll", this.onScroll), CC.removeEventListener("resize", this.aE), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : CC.removeEventListener("beforeprint", this.onPrint), CC.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(CC) {
        this.editContext && (this.editContext.update(CC), CC.startState.facet(fD) != CC.state.facet(fD) && (CC.view.contentDOM.editContext = CC.state.facet(fD) ? this.editContext.editContext : null))
      }
      destroy() {
        var CC, DC, lC;
        this.stop(), null === (CC = this.intersection) || void 0 === CC || CC.disconnect(), null === (DC = this.gapIntersection) || void 0 === DC || DC.disconnect(), null === (lC = this.resizeScroll) || void 0 === lC || lC.disconnect();
        for (let oC of this.scrollTargets) oC.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function ua(CC, DC, lC) {
      for (; DC;) {
        let oC = hl.get(DC);
        if (oC && oC.parent == CC) return oC;
        let aC = DC.parentNode;
        DC = aC != CC.dom ? aC : lC > 0 ? DC.nextSibling : DC.previousSibling
      }
      return null
    }

    function ja(CC, DC) {
      let lC = DC.startContainer,
        oC = DC.startOffset,
        aC = DC.endContainer,
        PC = DC.endOffset,
        AC = CC.docView.domAtPos(CC.state.selection.main.anchor, 1);
      return HC(AC.node, AC.offset, aC, PC) && ([lC, oC, aC, PC] = [aC, PC, lC, oC]), {
        anchorNode: lC,
        anchorOffset: oC,
        focusNode: aC,
        focusOffset: PC
      }
    }
    class Sa {
      constructor(CC) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(CC.state);
        let DC = this.editContext = new window.EditContext({
          text: CC.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, CC.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(CC.state.selection.main.head)
        });
        this.handlers.textupdate = lC => {
          let aC = CC.state.selection.main,
            {
              anchor: PC,
              head: AC
            } = aC,
            KC = this.toEditorPos(lC.updateRangeStart),
            LC = this.toEditorPos(lC.updateRangeEnd);
          CC.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: lC.updateRangeStart,
            editorBase: KC,
            drifted: !1
          });
          let vC = LC - KC > lC.text.length;
          KC == this.from && PC < this.from ? KC = PC : LC == this.to && PC > this.to && (LC = PC);
          let bC = Ko(CC.state.sliceDoc(KC, LC), lC.text, (vC ? aC.from : aC.to) - KC, vC ? "end" : null);
          if (!bC) {
            let DC = oC.j.single(this.toEditorPos(lC.selectionStart), this.toEditorPos(lC.selectionEnd));
            return void(Lo(DC, aC) || CC.dispatch({
              selection: DC,
              userEvent: "select"
            }))
          }
          let cC = {
            from: bC.from + KC,
            to: bC.toA + KC,
            insert: oC.J.of(lC.text.slice(bC.from, bC.toB).split("\n"))
          };
          if ((wC.mac || wC.android) && cC.from == AC - 1 && /^\. ?$/.test(lC.text) && "off" == CC.contentDOM.getAttribute("autocorrect") && (cC = {
              from: KC,
              to: LC,
              insert: oC.J.of([lC.text.replace(".", " ")])
            }), this.pendingContextChange = cC, !CC.state.readOnly) {
            let DC = this.to - this.from + (cC.to - cC.from + cC.insert.length);
            Ao(CC, cC, oC.j.single(this.toEditorPos(lC.selectionStart, DC), this.toEditorPos(lC.selectionEnd, DC)))
          }
          this.pendingContextChange && (this.revertPending(CC.state), this.setSelection(CC.state)), cC.from < cC.to && !cC.insert.length && CC.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(DC.text.slice(Math.max(0, lC.updateRangeStart - 1), Math.min(DC.text.length, lC.updateRangeStart + 1))) && this.handlers.compositionend(lC)
        }, this.handlers.characterboundsupdate = lC => {
          let oC = [],
            aC = null;
          for (let DC = this.toEditorPos(lC.rangeStart), PC = this.toEditorPos(lC.rangeEnd); DC < PC; DC++) {
            let lC = CC.coordsForChar(DC);
            aC = lC && new DOMRect(lC.left, lC.top, lC.right - lC.left, lC.bottom - lC.top) || aC || new DOMRect, oC.push(aC)
          }
          DC.updateCharacterBounds(lC.rangeStart, oC)
        }, this.handlers.textformatupdate = DC => {
          let lC = [];
          for (let CC of DC.getTextFormats()) {
            let DC = CC.underlineStyle,
              oC = CC.underlineThickness;
            if (!/none/i.test(DC) && !/none/i.test(oC)) {
              let aC = this.toEditorPos(CC.rangeStart),
                PC = this.toEditorPos(CC.rangeEnd);
              if (aC < PC) {
                let CC = `text-decoration: underline ${/^[a-z]/.test(DC)?DC+" ":"Dashed"==DC?"dashed ":"Squiggle"==DC?"wavy ":""}${/thin/i.test(oC)?1:2}px`;
                lC.push(TC.mark({
                  attributes: {
                    style: CC
                  }
                }).range(aC, PC))
              }
            }
          }
          CC.dispatch({
            effects: WD.of(TC.set(lC))
          })
        }, this.handlers.compositionstart = () => {
          CC.inputState.composing < 0 && (CC.inputState.composing = 0, CC.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (CC.inputState.composing = -1, CC.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: DC
            } = this.composing;
            this.composing = null, DC && this.reset(CC.state)
          }
        };
        for (let lC in this.handlers) DC.addEventListener(lC, this.handlers[lC]);
        this.measureReq = {
          read: CC => {
            this.editContext.updateControlBounds(CC.contentDOM.getBoundingClientRect());
            let DC = FC(CC.root);
            DC && DC.rangeCount && this.editContext.updateSelectionBounds(DC.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(CC) {
        let DC = 0,
          lC = !1,
          oC = this.pendingContextChange;
        return CC.changes.iterChanges(((aC, PC, AC, KC, LC) => {
          if (lC) return;
          let vC = LC.length - (PC - aC);
          if (oC && PC >= oC.to) {
            if (oC.from == aC && oC.to == PC && oC.insert.eq(LC)) return oC = this.pendingContextChange = null, DC += vC, void(this.to += vC);
            oC = null, this.revertPending(CC.state)
          }
          if (aC += DC, (PC += DC) <= this.from) this.from += vC, this.to += vC;
          else if (aC < this.to) {
            if (aC < this.from || PC > this.to || this.to - this.from + LC.length > 3e4) return void(lC = !0);
            this.editContext.updateText(this.toContextPos(aC), this.toContextPos(PC), LC.toString()), this.to += vC
          }
          DC += vC
        })), oC && !lC && this.revertPending(CC.state), !lC
      }
      update(CC) {
        let DC = this.pendingContextChange,
          lC = CC.startState.selection.main;
        this.composing && (this.composing.drifted || !CC.changes.touchesRange(lC.from, lC.to) && CC.transactions.some((CC => !CC.isUserEvent("input.type") && CC.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = CC.changes.mapPos(this.composing.editorBase)) : this.applyEdits(CC) && this.rangeIsValid(CC.state) ? (CC.docChanged || CC.selectionSet || DC) && this.setSelection(CC.state) : (this.pendingContextChange = null, this.reset(CC.state)), (CC.geometryChanged || CC.docChanged || CC.selectionSet) && CC.view.requestMeasure(this.measureReq)
      }
      resetRange(CC) {
        let {
          head: DC
        } = CC.selection.main;
        this.from = Math.max(0, DC - 1e4), this.to = Math.min(CC.doc.length, DC + 1e4)
      }
      reset(CC) {
        this.resetRange(CC), this.editContext.updateText(0, this.editContext.text.length, CC.doc.sliceString(this.from, this.to)), this.setSelection(CC)
      }
      revertPending(CC) {
        let DC = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(DC.from), this.toContextPos(DC.from + DC.insert.length), CC.doc.sliceString(DC.from, DC.to))
      }
      setSelection(CC) {
        let {
          main: DC
        } = CC.selection, lC = this.toContextPos(Math.max(this.from, Math.min(this.to, DC.anchor))), oC = this.toContextPos(DC.head);
        this.editContext.selectionStart == lC && this.editContext.selectionEnd == oC || this.editContext.updateSelection(lC, oC)
      }
      rangeIsValid(CC) {
        let {
          head: DC
        } = CC.selection.main;
        return !(this.from > 0 && DC - this.from < 500 || this.to < CC.doc.length && this.to - DC < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        CC = Math.min(CC, DC);
        let lC = this.composing;
        return lC && lC.drifted ? lC.editorBase + (CC - lC.contextBase) : CC + this.from
      }
      toContextPos(CC) {
        let DC = this.composing;
        return DC && DC.drifted ? DC.contextBase + (CC - DC.editorBase) : CC - this.from
      }
      destroy() {
        for (let CC in this.handlers) this.editContext.removeEventListener(CC, this.handlers[CC])
      }
    }
    class Ba {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get xDC() {
        return this.viewState.xDC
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
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var DC;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), CC.parent && CC.parent.appendChild(this.dom);
        let {
          dispatch: lC
        } = CC;
        this.dispatchTransactions = CC.dispatchTransactions || lC && (CC => CC.forEach((CC => lC(CC, this)))) || (CC => this.update(CC)), this.dispatch = this.dispatch.bind(this), this._root = CC.root || function(CC) {
          for (; CC;) {
            if (CC && (9 == CC.nodeType || 11 == CC.nodeType && CC.host)) return CC;
            CC = CC.assignedSlot || CC.parentNode
          }
          return null
        }(CC.parent) || document, this.viewState = new Pa(this, CC.state || oC.k.create(CC)), CC.scrollTo && CC.scrollTo.is(HD) && (this.viewState.scrollTarget = CC.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(gD).map((CC => new YD(CC)));
        for (let oC of this.plugins) oC.update(this);
        this.observer = new wa(this), this.inputState = new vo(this), this.inputState.ensureHandlers(this.plugins), this.docView = new el(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (DC = document.fonts) || void 0 === DC ? void 0 : DC.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        let aC = 1 == DC.length && DC[0] instanceof oC.M ? DC : 1 == DC.length && Array.isArray(DC[0]) ? DC[0] : [this.state.update(...DC)];
        this.dispatchTransactions(aC, this)
      }
      update(CC) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let DC, lC = !1,
          aC = !1,
          PC = this.state;
        for (let oC of CC) {
          if (oC.startState != PC) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          PC = oC.state
        }
        if (this.destroyed) return void(this.viewState.state = PC);
        let AC = this.hasFocus,
          KC = 0,
          LC = null;
        CC.some((CC => CC.annotation(Uo))) ? (this.inputState.notifiedFocused = AC, KC = 1) : AC != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = AC, LC = To(PC, AC), LC || (KC = 1));
        let vC = this.observer.delayedAndroidKey,
          bC = null;
        if (vC ? (this.observer.clearDelayedAndroidKey(), bC = this.observer.readChange(), (bC && !this.state.doc.eq(PC.doc) || !this.state.selection.eq(PC.selection)) && (bC = null)) : this.observer.clear(), PC.facet(oC.k.phrases) != this.state.facet(oC.k.phrases)) return this.setState(PC);
        DC = bl.create(this, PC, CC), DC.flags |= KC;
        let cC = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let DC of CC) {
            if (cC && (cC = cC.map(DC.changes)), DC.scrollIntoView) {
              let {
                main: CC
              } = DC.state.selection, {
                x: lC,
                y: aC
              } = this.state.facet(Ba.cursorScrollMargin);
              cC = new VD(CC.empty ? CC : oC.j.cursor(CC.head, CC.head > CC.anchor ? -1 : 1), "nearest", "nearest", aC, lC)
            }
            for (let CC of DC.effects) CC.is(HD) && (cC = CC.value.clip(this.state))
          }
          this.viewState.update(DC, cC), this.bidiCache = Ua.update(this.bidiCache, DC.changes), DC.empty || (this.updatePlugins(DC), this.inputState.update(DC)), lC = this.docView.update(DC), this.state.facet(Ll) != this.styleModules && this.mountStyles(), aC = this.updateAttrs(), this.showAnnouncements(CC), this.docView.updateSelection(lC, CC.some((CC => CC.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (DC.startState.facet(ka) != DC.state.facet(ka) && (this.viewState.mustMeasureContent = !0), (lC || aC || cC || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), lC && this.docViewUpdate(), !DC.empty)
          for (let oC of this.state.facet(MD)) try {
            oC(DC)
          } catch (hC) {
            mD(this.state, hC, "update listener")
          }(LC || bC) && Promise.resolve().then((() => {
            LC && this.state == LC.startState && this.dispatch(LC), bC && !Po(this, bC) && vC.force && aD(this.contentDOM, vC.key, vC.keyCode)
          }))
      }
      setState(CC) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = CC);
        this.updateState = 2;
        let DC = this.hasFocus;
        try {
          for (let CC of this.plugins) CC.destroy(this);
          this.viewState = new Pa(this, CC), this.plugins = CC.facet(gD).map((CC => new YD(CC))), this.pluginMap.clear();
          for (let CC of this.plugins) CC.update(this);
          this.docView.destroy(), this.docView = new el(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        DC && this.focus(), this.requestMeasure()
      }
      updatePlugins(CC) {
        let DC = CC.startState.facet(gD),
          lC = CC.state.facet(gD);
        if (DC != lC) {
          let oC = [];
          for (let aC of lC) {
            let lC = DC.indexOf(aC);
            if (lC < 0) oC.push(new YD(aC));
            else {
              let DC = this.plugins[lC];
              DC.mustUpdate = CC, oC.push(DC)
            }
          }
          for (let DC of this.plugins) DC.mustUpdate != CC && DC.destroy(this);
          this.plugins = oC, this.pluginMap.clear()
        } else
          for (let oC of this.plugins) oC.mustUpdate = CC;
        for (let oC = 0; oC < this.plugins.length; oC++) this.plugins[oC].update(this);
        DC != lC && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let DC of this.plugins) {
          let lC = DC.value;
          if (lC && lC.docViewUpdate) try {
            lC.docViewUpdate(this)
          } catch (CC) {
            mD(this.state, CC, "doc view update listener")
          }
        }
      }
      measure() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, CC && this.observer.forceFlush();
        let DC = null,
          lC = this.viewState.scrollParent,
          oC = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: aC,
            scrollAnchorHeight: PC
          } = this.viewState;
        Math.abs(oC - this.viewState.scrollOffset) > 1 && (PC = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let CC = 0;; CC++) {
            if (PC < 0)
              if (PD(lC || this.win)) aC = -1, PC = this.viewState.heightMap.height;
              else {
                let CC = this.viewState.scrollAnchorAt(oC);
                aC = CC.from, PC = CC.top
              } this.updateState = 1;
            let KC = this.viewState.measure();
            if (!KC && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (CC > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let LC = [];
            4 & KC || ([this.measureRequests, LC] = [LC, this.measureRequests]);
            let vC = LC.map((CC => {
                try {
                  return CC.read(this)
                } catch (DC) {
                  return mD(this.state, DC), Za
                }
              })),
              bC = bl.create(this, this.state, []),
              cC = !1;
            bC.flags |= KC, DC ? DC.flags |= KC : DC = bC, this.updateState = 2, bC.empty || (this.updatePlugins(bC), this.inputState.update(bC), this.updateAttrs(), cC = this.docView.update(bC), cC && this.docViewUpdate());
            for (let CC = 0; CC < LC.length; CC++)
              if (vC[CC] != Za) try {
                let DC = LC[CC];
                DC.write && DC.write(vC[CC], this)
              } catch (AC) {
                mD(this.state, AC)
              }
            if (cC && this.docView.updateSelection(!0), !bC.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, PC = -1;
                  continue
                } {
                  let CC = ((aC < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(aC).top) - PC) / this.scaleY;
                  if ((CC > 1 || CC < -1) && (lC == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    oC += CC, lC ? lC.scrollTop += CC : this.win.scrollBy(0, CC), PC = -1;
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
        if (DC && !DC.empty)
          for (let KC of this.state.facet(MD)) KC(DC)
      }
      get themeClasses() {
        return ra + " " + (this.state.facet(Qa) ? ia : ya) + " " + this.state.facet(ka)
      }
      updateAttrs() {
        let CC = Ta(this, ND, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          DC = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(fD) ? "true" : "false",
            class: "cm-content",
            style: `${wC.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (DC["aria-readonly"] = "true"), Ta(this, pD, DC);
        let lC = this.observer.ignore((() => {
          let lC = BC(this.contentDOM, this.contentAttrs, DC),
            oC = BC(this.dom, this.editorAttrs, CC);
          return lC || oC
        }));
        return this.editorAttrs = CC, this.contentAttrs = DC, lC
      }
      showAnnouncements(CC) {
        let DC = !0;
        for (let lC of CC)
          for (let CC of lC.effects)
            if (CC.is(Ba.announce)) {
              DC && (this.announceDOM.textContent = ""), DC = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = CC.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(Ll);
        let CC = this.state.facet(Ba.cspNonce);
        aC.c.mount(this.root, this.styleModules.concat(Ea).reverse(), CC ? {
          nonce: CC
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(CC) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), CC) {
          if (this.measureRequests.indexOf(CC) > -1) return;
          if (null != CC.key)
            for (let DC = 0; DC < this.measureRequests.length; DC++)
              if (this.measureRequests[DC].key === CC.key) return void(this.measureRequests[DC] = CC);
          this.measureRequests.push(CC)
        }
      }
      plugin(CC) {
        let DC = this.pluginMap.get(CC);
        return (void 0 === DC || DC && DC.plugin != CC) && this.pluginMap.set(CC, DC = this.plugins.find((DC => DC.plugin == CC)) || null), DC && DC.update(this).value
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
      elementAtHeight(CC) {
        return this.readMeasured(), this.viewState.elementAtHeight(CC)
      }
      lineBlockAtHeight(CC) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(CC)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(CC) {
        return this.viewState.lineBlockAt(CC)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(CC, DC, lC) {
        return fl(this, CC, Hl(this, CC, DC, lC))
      }
      moveByGroup(CC, DC) {
        return fl(this, CC, Hl(this, CC, DC, (DC => function(CC, DC, lC) {
          let aC = CC.state.charCategorizer(DC),
            PC = aC(lC);
          return CC => {
            let DC = aC(CC);
            return PC == oC.i.Space && (PC = DC), PC == DC
          }
        }(this, CC.head, DC))))
      }
      visualLineSide(CC, DC) {
        let lC = this.bidiSpans(CC),
          aC = this.textDirectionAt(CC.from),
          PC = lC[DC ? lC.length - 1 : 0];
        return oC.j.cursor(PC.side(DC, aC) + CC.from, PC.forward(!DC, aC) ? 1 : -1)
      }
      moveToLineBoundary(CC, DC) {
        return function(CC, DC, lC, aC) {
          let PC = Vl(CC, DC.head, DC.assoc || -1),
            AC = aC && PC.type == UC.Text && (CC.lineWrapping || PC.widgetLineBreaks) ? CC.coordsAtPos(DC.assoc < 0 && DC.head > PC.from ? DC.head - 1 : DC.head) : null;
          if (AC) {
            let DC = CC.dom.getBoundingClientRect(),
              aC = CC.textDirectionAt(PC.from),
              KC = CC.posAtCoords({
                x: lC == (aC == vD.LTR) ? DC.right - 1 : DC.left + 1,
                y: (AC.top + AC.bottom) / 2
              });
            if (null != KC) return oC.j.cursor(KC, lC ? -1 : 1)
          }
          return oC.j.cursor(lC ? PC.to : PC.from, lC ? -1 : 1)
        }(this, CC, DC, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(CC, DC, lC) {
        return fl(this, CC, function(CC, DC, lC, aC) {
          let PC = DC.head,
            AC = lC ? 1 : -1;
          if (PC == (lC ? CC.state.doc.length : 0)) return oC.j.cursor(PC, DC.assoc);
          let KC, LC = DC.goalColumn,
            vC = CC.contentDOM.getBoundingClientRect(),
            bC = CC.coordsAtPos(PC, DC.assoc || ((DC.empty ? lC : DC.head == DC.from) ? 1 : -1)),
            cC = CC.documentTop;
          if (bC) null == LC && (LC = bC.left - vC.left), KC = AC < 0 ? bC.top : bC.bottom;
          else {
            let DC = CC.viewState.lineBlockAt(PC);
            null == LC && (LC = Math.min(vC.right - vC.left, CC.defaultCharacterWidth * (PC - DC.from))), KC = (AC < 0 ? DC.top : DC.bottom) + cC
          }
          let hC = vC.left + LC,
            kC = CC.viewState.heightOracle.textHeight >> 1,
            QC = null !== aC && void 0 !== aC ? aC : kC;
          for (let rC = 0;; rC += kC) {
            let DC = KC + (QC + rC) * AC,
              aC = gl(CC, {
                x: hC,
                y: DC
              }, !1, AC);
            if (lC ? DC > vC.bottom : DC < vC.top) return oC.j.cursor(aC.pos, aC.assoc);
            let PC = CC.coordsAtPos(aC.pos, aC.assoc),
              bC = PC ? (PC.top + PC.bottom) / 2 : 0;
            if (!PC || (lC ? bC > KC : bC < KC)) return oC.j.cursor(aC.pos, aC.assoc, void 0, LC)
          }
        }(this, CC, DC, lC))
      }
      domAtPos(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(CC, DC)
      }
      posAtDOM(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(CC, DC)
      }
      posAtCoords(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let lC = gl(this, CC, DC);
        return lC && lC.pos
      }
      posAndSideAtCoords(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), gl(this, CC, DC)
      }
      coordsAtPos(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let lC = this.docView.coordsAt(CC, DC);
        if (!lC || lC.left == lC.right) return lC;
        let oC = this.state.doc.lineAt(CC),
          aC = this.bidiSpans(oC);
        return gC(lC, aC[RD.find(aC, CC - oC.from, -1, DC)].dir == vD.LTR == DC > 0)
      }
      coordsForChar(CC) {
        return this.readMeasured(), this.docView.coordsForChar(CC)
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
      textDirectionAt(CC) {
        return !this.state.facet(FD) || CC < this.viewport.from || CC > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(CC))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(CC) {
        if (CC.length > sa) return jD(CC.length);
        let DC, lC = this.textDirectionAt(CC.from);
        for (let aC of this.bidiCache)
          if (aC.from == CC.from && aC.dir == lC && (aC.fresh || ED(aC.isolates, DC = Pl(this, CC)))) return aC.order;
        DC || (DC = Pl(this, CC));
        let oC = uD(CC.text, lC, DC);
        return this.bidiCache.push(new Ua(CC.from, CC.to, lC, DC, !0, oC)), oC
      }
      get hasFocus() {
        var CC;
        return (this.dom.ownerDocument.hasFocus() || wC.safari && (null === (CC = this.inputState) || void 0 === CC ? void 0 : CC.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          lD(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(CC) {
        this._root != CC && (this._root = CC, this.observer.setWindow((9 == CC.nodeType ? CC : CC.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let CC of this.plugins) CC.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var lC, aC, PC, AC;
        return HD.of(new VD("number" == typeof CC ? oC.j.cursor(CC) : CC, null !== (lC = DC.y) && void 0 !== lC ? lC : "nearest", null !== (aC = DC.x) && void 0 !== aC ? aC : "nearest", null !== (PC = DC.yMargin) && void 0 !== PC ? PC : 5, null !== (AC = DC.xMargin) && void 0 !== AC ? AC : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: CC,
          scrollLeft: DC
        } = this.scrollDOM, lC = this.viewState.scrollAnchorAt(CC);
        return HD.of(new VD(oC.j.cursor(lC.from), "start", "start", lC.top - CC, DC, !0))
      }
      setTabFocusMode(CC) {
        null == CC ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof CC ? this.inputState.tabFocusMode = CC ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + CC)
      }
      static domEventHandlers(CC) {
        return zD.define((() => ({})), {
          eventHandlers: CC
        })
      }
      static domEventObservers(CC) {
        return zD.define((() => ({})), {
          eventObservers: CC
        })
      }
      static theme(CC, DC) {
        let lC = aC.c.newName(),
          oC = [ka.of(lC), Ll.of(Ra(`.${lC}`, CC))];
        return DC && DC.dark && oC.push(Qa.of(!0)), oC
      }
      static baseTheme(CC) {
        return oC.u.lowest(Ll.of(Ra("." + ra, CC, Xa)))
      }
      static findFromDOM(CC) {
        var DC;
        let lC = CC.querySelector(".cm-content"),
          oC = lC && hl.get(lC) || hl.get(CC);
        return (null === (DC = null === oC || void 0 === oC ? void 0 : oC.root) || void 0 === DC ? void 0 : DC.view) || null
      }
    }
    Ba.styleModule = Ll, Ba.inputHandler = ID, Ba.clipboardInputFilter = qD, Ba.clipboardOutputFilter = tD, Ba.scrollHandler = OD, Ba.focusChangeEffect = eD, Ba.perLineTextDirection = FD, Ba.exceptionSink = dD, Ba.updateListener = MD, Ba.editable = fD, Ba.mouseSelectionStyle = TD, Ba.dragMovesSelection = UD, Ba.clickAddsSelectionRange = ZD, Ba.Pl = Cl, Ba.blockWrappers = Dl, Ba.outerDecorations = ll, Ba.atomicRanges = ol, Ba.bidiIsolatedRanges = al, Ba.cursorScrollMargin = oC.n.define({
      combine: CC => {
        let DC = 5,
          lC = 5;
        for (let oC of CC) "number" == typeof oC ? DC = lC = oC : ({
          x: DC,
          y: lC
        } = oC);
        return {
          x: DC,
          y: lC
        }
      }
    }), Ba.scrollMargins = Al, Ba.darkTheme = Qa, Ba.cspNonce = oC.n.define({
      combine: CC => CC.length ? CC[0] : ""
    }), Ba.contentAttributes = pD, Ba.editorAttributes = ND, Ba.lineWrapping = Ba.contentAttributes.of({
      class: "cm-lineWrapping"
    }), Ba.announce = oC.D.define();
    const sa = 4096,
      Za = {};
    class Ua {
      constructor(CC, DC, lC, oC, aC, PC) {
        this.from = CC, this.to = DC, this.dir = lC, this.isolates = oC, this.fresh = aC, this.order = PC
      }
      static update(CC, DC) {
        if (DC.empty && !CC.some((CC => CC.fresh))) return CC;
        let lC = [],
          oC = CC.length ? CC[CC.length - 1].dir : vD.LTR;
        for (let aC = Math.max(0, CC.length - 10); aC < CC.length; aC++) {
          let PC = CC[aC];
          PC.dir != oC || DC.touchesRange(PC.from, PC.to) || lC.push(new Ua(DC.mapPos(PC.from, 1), DC.mapPos(PC.to, -1), PC.dir, PC.isolates, !1, PC.order))
        }
        return lC
      }
    }

    function Ta(CC, DC, lC) {
      for (let oC = CC.state.facet(DC), aC = oC.length - 1; aC >= 0; aC--) {
        let DC = oC[aC],
          PC = "function" == typeof DC ? DC(CC) : DC;
        PC && uC(PC, lC)
      }
      return lC
    }
    const da = wC.mac ? "mac" : wC.windows ? "win" : wC.linux ? "linux" : "key";

    function Ma(CC, DC, lC) {
      return DC.altKey && (CC = "Alt-" + CC), DC.ctrlKey && (CC = "Ctrl-" + CC), DC.metaKey && (CC = "Meta-" + CC), !1 !== lC && DC.shiftKey && (CC = "Shift-" + CC), CC
    }
    const Ia = oC.u.default(Ba.domEventHandlers({
        keydown: (CC, DC) => Ha(ta(DC.state), CC, DC, "editor")
      })),
      ea = oC.n.define({
        enables: Ia
      }),
      qa = new WeakMap;

    function ta(CC) {
      let DC = CC.facet(ea),
        lC = qa.get(DC);
      return lC || qa.set(DC, lC = function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : da,
          lC = Object.create(null),
          oC = Object.create(null),
          aC = (CC, DC) => {
            let lC = oC[CC];
            if (null == lC) oC[CC] = DC;
            else if (lC != DC) throw new Error("Key binding " + CC + " is used both as a regular binding and as a multi-stroke prefix")
          },
          PC = (CC, oC, PC, AC, KC) => {
            var LC, vC;
            let bC = lC[CC] || (lC[CC] = Object.create(null)),
              cC = oC.split(/ (?!$)/).map((CC => function(CC, DC) {
                const lC = CC.split(/-(?!$)/);
                let oC, aC, PC, AC, KC = lC[lC.length - 1];
                "Space" == KC && (KC = " ");
                for (let LC = 0; LC < lC.length - 1; ++LC) {
                  const CC = lC[LC];
                  if (/^(cmd|meta|m)$/i.test(CC)) AC = !0;
                  else if (/^a(lt)?$/i.test(CC)) oC = !0;
                  else if (/^(c|ctrl|control)$/i.test(CC)) aC = !0;
                  else if (/^s(hift)?$/i.test(CC)) PC = !0;
                  else {
                    if (!/^mod$/i.test(CC)) throw new Error("Unrecognized modifier name: " + CC);
                    "mac" == DC ? AC = !0 : aC = !0
                  }
                }
                return oC && (KC = "Alt-" + KC), aC && (KC = "Ctrl-" + KC), AC && (KC = "Meta-" + KC), PC && (KC = "Shift-" + KC), KC
              }(CC, DC)));
            for (let DC = 1; DC < cC.length; DC++) {
              let lC = cC.slice(0, DC).join(" ");
              aC(lC, !0), bC[lC] || (bC[lC] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [DC => {
                  let oC = Ja = {
                    view: DC,
                    prefix: lC,
                    scope: CC
                  };
                  return setTimeout((() => {
                    Ja == oC && (Ja = null)
                  }), Oa), !0
                }]
              })
            }
            let hC = cC.join(" ");
            aC(hC, !1);
            let kC = bC[hC] || (bC[hC] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (vC = null === (LC = bC._any) || void 0 === LC ? void 0 : LC.run) || void 0 === vC ? void 0 : vC.slice()) || []
            });
            PC && kC.run.push(PC), AC && (kC.preventDefault = !0), KC && (kC.stopPropagation = !0)
          };
        for (let AC of CC) {
          let CC = AC.scope ? AC.scope.split(" ") : ["editor"];
          if (AC.any)
            for (let DC of CC) {
              let CC = lC[DC] || (lC[DC] = Object.create(null));
              CC._any || (CC._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: oC
              } = AC;
              for (let DC in CC) CC[DC].run.push((CC => oC(CC, Va)))
            }
          let oC = AC[DC] || AC.key;
          if (oC)
            for (let DC of CC) PC(DC, oC, AC.run, AC.preventDefault, AC.stopPropagation), AC.shift && PC(DC, "Shift-" + oC, AC.shift, AC.preventDefault, AC.stopPropagation)
        }
        return lC
      }(DC.reduce(((CC, DC) => CC.concat(DC)), []))), lC
    }

    function Fa(CC, DC, lC) {
      return Ha(ta(CC.state), DC, CC, lC)
    }
    let Ja = null;
    const Oa = 4e3;
    let Va = null;

    function Ha(CC, DC, lC, aC) {
      Va = DC;
      let vC = function(CC) {
          var DC = !(KC && CC.metaKey && CC.shiftKey && !CC.ctrlKey && !CC.altKey || LC && CC.shiftKey && CC.key && 1 == CC.key.length || "Unidentified" == CC.key) && CC.key || (CC.shiftKey ? AC : PC)[CC.keyCode] || CC.key || "Unidentified";
          return "Esc" == DC && (DC = "Escape"), "Del" == DC && (DC = "Delete"), "Left" == DC && (DC = "ArrowLeft"), "Up" == DC && (DC = "ArrowUp"), "Right" == DC && (DC = "ArrowRight"), "Down" == DC && (DC = "ArrowDown"), DC
        }(DC),
        bC = (0, oC.N)(vC, 0),
        cC = (0, oC.Q)(bC) == vC.length && " " != vC,
        hC = "",
        kC = !1,
        QC = !1,
        rC = !1;
      Ja && Ja.view == lC && Ja.scope == aC && (hC = Ja.prefix + " ", Qo.indexOf(DC.keyCode) < 0 && (QC = !0, Ja = null));
      let yC, iC, XC = new Set,
        RC = CC => {
          if (CC) {
            for (let DC of CC.run)
              if (!XC.has(DC) && (XC.add(DC), DC(lC))) return CC.stopPropagation && (rC = !0), !0;
            CC.preventDefault && (CC.stopPropagation && (rC = !0), QC = !0)
          }
          return !1
        },
        EC = CC[aC];
      return EC && (RC(EC[hC + Ma(vC, DC, !cC)]) ? kC = !0 : !cC || !(DC.altKey || DC.metaKey || DC.ctrlKey) || wC.windows && DC.ctrlKey && DC.altKey || wC.mac && DC.altKey && !DC.ctrlKey && !DC.metaKey || !(yC = PC[DC.keyCode]) || yC == vC ? cC && DC.shiftKey && RC(EC[hC + Ma(vC, DC, !0)]) && (kC = !0) : (RC(EC[hC + Ma(yC, DC, !0)]) || DC.shiftKey && (iC = AC[DC.keyCode]) != vC && iC != yC && RC(EC[hC + Ma(iC, DC, !1)])) && (kC = !0), !kC && RC(EC._any) && (kC = !0)), QC && (kC = !0), kC && rC && DC.stopPropagation(), Va = null, kC
    }
    class Wa {
      constructor(CC, DC, lC, oC, aC) {
        this.className = CC, this.left = DC, this.top = lC, this.width = oC, this.height = aC
      }
      draw() {
        let CC = document.createElement("div");
        return CC.className = this.className, this.adjust(CC), CC
      }
      update(CC, DC) {
        return DC.className == this.className && (this.adjust(CC), !0)
      }
      adjust(CC) {
        CC.style.left = this.left + "px", CC.style.top = this.top + "px", null != this.width && (CC.style.width = this.width + "px"), CC.style.height = this.height + "px"
      }
      eq(CC) {
        return this.left == CC.left && this.top == CC.top && this.width == CC.width && this.height == CC.height && this.className == CC.className
      }
      static forRange(CC, DC, lC) {
        if (lC.empty) {
          let oC = CC.coordsAtPos(lC.head, lC.assoc || 1);
          if (!oC) return [];
          let aC = ma(CC);
          return [new Wa(DC, oC.left - aC.left, oC.top - aC.top, null, oC.bottom - oC.top)]
        }
        return function(CC, DC, lC) {
          if (lC.to <= CC.viewport.from || lC.from >= CC.viewport.to) return [];
          let oC = Math.max(lC.from, CC.viewport.from),
            aC = Math.min(lC.to, CC.viewport.to),
            PC = CC.textDirection == vD.LTR,
            AC = CC.contentDOM,
            KC = AC.getBoundingClientRect(),
            LC = ma(CC),
            vC = AC.querySelector(".cm-line"),
            bC = vC && window.getComputedStyle(vC),
            cC = KC.left + (bC ? parseInt(bC.paddingLeft) + Math.min(0, parseInt(bC.textIndent)) : 0),
            hC = KC.right - (bC ? parseInt(bC.paddingRight) : 0),
            kC = Vl(CC, oC, 1),
            QC = Vl(CC, aC, -1),
            rC = kC.type == UC.Text ? kC : null,
            yC = QC.type == UC.Text ? QC : null;
          rC && (CC.lineWrapping || kC.widgetLineBreaks) && (rC = fa(CC, oC, 1, rC));
          yC && (CC.lineWrapping || QC.widgetLineBreaks) && (yC = fa(CC, aC, -1, yC));
          if (rC && yC && rC.from == yC.from && rC.to == yC.to) return XC(RC(lC.from, lC.to, rC));
          {
            let DC = rC ? RC(lC.from, null, rC) : EC(kC, !1),
              oC = yC ? RC(null, lC.to, yC) : EC(QC, !0),
              aC = [];
            return (rC || kC).to < (yC || QC).from - (rC && yC ? 1 : 0) || kC.widgetLineBreaks > 1 && DC.bottom + CC.defaultLineHeight / 2 < oC.top ? aC.push(iC(cC, DC.bottom, hC, oC.top)) : DC.bottom < oC.top && CC.elementAtHeight((DC.bottom + oC.top) / 2).type == UC.Text && (DC.bottom = oC.top = (DC.bottom + oC.top) / 2), XC(DC).concat(aC).concat(XC(oC))
          }

          function iC(CC, lC, oC, aC) {
            return new Wa(DC, CC - LC.left, lC - LC.top, Math.max(0, oC - CC), aC - lC)
          }

          function XC(CC) {
            let {
              top: DC,
              bottom: lC,
              horizontal: oC
            } = CC, aC = [];
            for (let PC = 0; PC < oC.length; PC += 2) aC.push(iC(oC[PC], DC, oC[PC + 1], lC));
            return aC
          }

          function RC(DC, lC, oC) {
            let aC = 1e9,
              AC = -1e9,
              KC = [];

            function LC(DC, lC, LC, vC, bC) {
              let kC = CC.coordsAtPos(DC, DC == oC.to ? -2 : 2),
                QC = CC.coordsAtPos(LC, LC == oC.from ? 2 : -2);
              kC && QC && (aC = Math.min(kC.top, QC.top, aC), AC = Math.max(kC.bottom, QC.bottom, AC), bC == vD.LTR ? KC.push(PC && lC ? cC : kC.left, PC && vC ? hC : QC.right) : KC.push(!PC && vC ? cC : QC.left, !PC && lC ? hC : kC.right))
            }
            let vC = null !== DC && void 0 !== DC ? DC : oC.from,
              bC = null !== lC && void 0 !== lC ? lC : oC.to;
            for (let PC of CC.xDC)
              if (PC.to > vC && PC.from < bC)
                for (let oC = Math.max(PC.from, vC), aC = Math.min(PC.to, bC);;) {
                  let PC = CC.state.doc.lineAt(oC);
                  for (let AC of CC.bidiSpans(PC)) {
                    let CC = AC.from + PC.from,
                      KC = AC.to + PC.from;
                    if (CC >= aC) break;
                    KC > oC && LC(Math.max(CC, oC), null == DC && CC <= vC, Math.min(KC, aC), null == lC && KC >= bC, AC.dir)
                  }
                  if (oC = PC.to + 1, oC >= aC) break
                }
            return 0 == KC.length && LC(vC, null == DC, bC, null == lC, CC.textDirection), {
              top: aC,
              bottom: AC,
              horizontal: KC
            }
          }

          function EC(CC, DC) {
            let lC = KC.top + (DC ? CC.top : CC.bottom);
            return {
              top: lC,
              bottom: lC,
              horizontal: []
            }
          }
        }(CC, DC, lC)
      }
    }

    function ma(CC) {
      let DC = CC.scrollDOM.getBoundingClientRect();
      return {
        left: (CC.textDirection == vD.LTR ? DC.left : DC.right - CC.scrollDOM.clientWidth * CC.scaleX) - CC.scrollDOM.scrollLeft * CC.scaleX,
        top: DC.top - CC.scrollDOM.scrollTop * CC.scaleY
      }
    }

    function fa(CC, DC, lC, oC) {
      let aC = CC.coordsAtPos(DC, 2 * lC);
      if (!aC) return oC;
      let PC = CC.dom.getBoundingClientRect(),
        AC = (aC.top + aC.bottom) / 2,
        KC = CC.posAtCoords({
          x: PC.left + 1,
          y: AC
        }),
        LC = CC.posAtCoords({
          x: PC.right - 1,
          y: AC
        });
      return null == KC || null == LC ? oC : {
        from: Math.max(oC.from, Math.min(KC, LC)),
        to: Math.min(oC.to, Math.max(KC, LC))
      }
    }
    class Ga {
      constructor(CC, DC) {
        this.view = CC, this.layer = DC, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = CC.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), DC.above && this.dom.classList.add("cm-layer-above"), DC.class && this.dom.classList.add(DC.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(CC.state), CC.requestMeasure(this.measureReq), DC.mount && DC.mount(this.dom, CC)
      }
      update(CC) {
        CC.startState.facet(ga) != CC.state.facet(ga) && this.setOrder(CC.state), (this.layer.update(CC, this.dom) || CC.geometryChanged) && (this.scale(), CC.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(CC) {
        !1 !== this.layer.updateOnDocViewUpdate && CC.requestMeasure(this.measureReq)
      }
      setOrder(CC) {
        let DC = 0,
          lC = CC.facet(ga);
        for (; DC < lC.length && lC[DC] != this.layer;) DC++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - DC)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: CC,
          scaleY: DC
        } = this.view;
        CC == this.scaleX && DC == this.scaleY || (this.scaleX = CC, this.scaleY = DC, this.dom.style.transform = `scale(${1/CC}, ${1/DC})`)
      }
      draw(CC) {
        if (CC.length != this.drawn.length || CC.some(((CC, DC) => {
            return lC = CC, oC = this.drawn[DC], !(lC.constructor == oC.constructor && lC.eq(oC));
            var lC, oC
          }))) {
          let DC = this.dom.firstChild,
            lC = 0;
          for (let oC of CC) oC.update && DC && oC.constructor && this.drawn[lC].constructor && oC.update(DC, this.drawn[lC]) ? (DC = DC.nextSibling, lC++) : this.dom.insertBefore(oC.draw(), DC);
          for (; DC;) {
            let CC = DC.nextSibling;
            DC.remove(), DC = CC
          }
          this.drawn = CC, wC.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const ga = oC.n.define();

    function za(CC) {
      return [zD.define((DC => new Ga(DC, CC))), ga.of(CC)]
    }
    const Ya = oC.n.define({
      combine: CC => (0, oC.T)(CC, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (CC, DC) => Math.min(CC, DC),
        drawRangeCursor: (CC, DC) => CC || DC
      })
    });

    function Na() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Ya.of(CC), CP, lP, oP, JD.of(!0)]
    }

    function pa(CC) {
      return CC.startState.facet(Ya) != CC.state.facet(Ya)
    }
    const CP = za({
      above: !0,
      markers(CC) {
        let {
          state: DC
        } = CC, lC = DC.facet(Ya), aC = [];
        for (let PC of DC.selection.Ey) {
          let AC = PC == DC.selection.main;
          if (PC.empty || lC.drawRangeCursor && !(AC && wC.ios && lC.iosSelectionHandles)) {
            let DC = AC ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              lC = PC.empty ? PC : oC.j.cursor(PC.head, PC.assoc);
            for (let oC of Wa.forRange(CC, DC, lC)) aC.push(oC)
          }
        }
        return aC
      },
      update(CC, DC) {
        CC.transactions.some((CC => CC.selection)) && (DC.style.animationName = "cm-blink" == DC.style.animationName ? "cm-blink2" : "cm-blink");
        let lC = pa(CC);
        return lC && DP(CC.state, DC), CC.docChanged || CC.selectionSet || lC
      },
      mount(CC, DC) {
        DP(DC.state, CC)
      },
      class: "cm-cursorLayer"
    });

    function DP(CC, DC) {
      DC.style.animationDuration = CC.facet(Ya).cursorBlinkRate + "ms"
    }
    const lP = za({
        above: !1,
        markers(CC) {
          let DC = [],
            {
              main: lC,
              Ey: aC
            } = CC.state.selection;
          for (let oC of aC)
            if (!oC.empty)
              for (let lC of Wa.forRange(CC, "cm-selectionBackground", oC)) DC.push(lC);
          if (wC.ios && !lC.empty && CC.state.facet(Ya).iosSelectionHandles) {
            for (let aC of Wa.forRange(CC, "cm-selectionHandle cm-selectionHandle-start", oC.j.cursor(lC.from, 1))) DC.push(aC);
            for (let aC of Wa.forRange(CC, "cm-selectionHandle cm-selectionHandle-end", oC.j.cursor(lC.to, 1))) DC.push(aC)
          }
          return DC
        },
        update: (CC, DC) => CC.docChanged || CC.selectionSet || CC.viewportChanged || pa(CC),
        class: "cm-selectionLayer"
      }),
      oP = oC.u.highest(Ba.theme({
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
      aP = oC.D.define({
        map: (CC, DC) => null == CC ? null : DC.mapPos(CC)
      }),
      PP = oC.G.define({
        create: () => null,
        update: (CC, DC) => (null != CC && (CC = DC.changes.mapPos(CC)), DC.effects.reduce(((CC, DC) => DC.is(aP) ? DC.value : CC), CC))
      }),
      AP = zD.fromClass(class {
        constructor(CC) {
          this.view = CC, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(CC) {
          var DC;
          let lC = CC.state.field(PP);
          null == lC ? null != this.cursor && (null === (DC = this.cursor) || void 0 === DC || DC.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (CC.startState.field(PP) != lC || CC.docChanged || CC.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: CC
          } = this, DC = CC.state.field(PP), lC = null != DC && CC.coordsAtPos(DC);
          if (!lC) return null;
          let oC = CC.scrollDOM.getBoundingClientRect();
          return {
            left: lC.left - oC.left + CC.scrollDOM.scrollLeft * CC.scaleX,
            top: lC.top - oC.top + CC.scrollDOM.scrollTop * CC.scaleY,
            height: lC.bottom - lC.top
          }
        }
        drawCursor(CC) {
          if (this.cursor) {
            let {
              scaleX: DC,
              scaleY: lC
            } = this.view;
            CC ? (this.cursor.style.left = CC.left / DC + "px", this.cursor.style.top = CC.top / lC + "px", this.cursor.style.height = CC.height / lC + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(CC) {
          this.view.state.field(PP) != CC && this.view.dispatch({
            effects: aP.of(CC)
          })
        }
      }, {
        eventObservers: {
          dragover(CC) {
            this.setDropPos(this.view.posAtCoords({
              x: CC.clientX,
              y: CC.clientY
            }))
          },
          dragleave(CC) {
            CC.target != this.view.contentDOM && this.view.contentDOM.contains(CC.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function KP() {
      return [PP, AP]
    }

    function LP(CC, DC, lC, oC, aC) {
      DC.lastIndex = 0;
      for (let PC, AC = CC.iterRange(lC, oC), KC = lC; !AC.next().done; KC += AC.value.length)
        if (!AC.lineBreak)
          for (; PC = DC.exec(AC.value);) aC(KC + PC.index, PC)
    }
    class vP {
      constructor(CC) {
        const {
          regexp: DC,
          decoration: lC,
          decorate: oC,
          boundary: aC,
          maxLength: PC = 1e3
        } = CC;
        if (!DC.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = DC, oC) this.addMatch = (CC, DC, lC, aC) => oC(aC, lC, lC + CC[0].length, CC, DC);
        else if ("function" == typeof lC) this.addMatch = (CC, DC, oC, aC) => {
          let PC = lC(CC, DC, oC);
          PC && aC(oC, oC + CC[0].length, PC)
        };
        else {
          if (!lC) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (CC, DC, oC, aC) => aC(oC, oC + CC[0].length, lC)
        }
        this.boundary = aC, this.maxLength = PC
      }
      createDeco(CC) {
        let DC = new oC.w,
          lC = DC.add.bind(DC);
        for (let {
            from: oC,
            to: aC
          }
          of
          function(CC, DC) {
            let lC = CC.xDC;
            if (1 == lC.length && lC[0].from == CC.viewport.from && lC[0].to == CC.viewport.to) return lC;
            let oC = [];
            for (let {
                from: aC,
                to: PC
              }
              of lC) aC = Math.max(CC.state.doc.lineAt(aC).from, aC - DC), PC = Math.min(CC.state.doc.lineAt(PC).to, PC + DC), oC.length && oC[oC.length - 1].to >= aC ? oC[oC.length - 1].to = PC : oC.push({
              from: aC,
              to: PC
            });
            return oC
          }(CC, this.maxLength)) LP(CC.state.doc, this.regexp, oC, aC, ((DC, oC) => this.addMatch(oC, CC, DC, lC)));
        return DC.finish()
      }
      updateDeco(CC, DC) {
        let lC = 1e9,
          oC = -1;
        return CC.docChanged && CC.changes.iterChanges(((DC, aC, PC, AC) => {
          AC >= CC.view.viewport.from && PC <= CC.view.viewport.to && (lC = Math.min(PC, lC), oC = Math.max(AC, oC))
        })), CC.viewportMoved || oC - lC > 1e3 ? this.createDeco(CC.view) : oC > -1 ? this.updateRange(CC.view, DC.map(CC.changes), lC, oC) : DC
      }
      updateRange(CC, DC, lC, oC) {
        for (let aC of CC.xDC) {
          let PC = Math.max(aC.from, lC),
            AC = Math.min(aC.to, oC);
          if (AC >= PC) {
            let lC = CC.state.doc.lineAt(PC),
              oC = lC.to < AC ? CC.state.doc.lineAt(AC) : lC,
              KC = Math.max(aC.from, lC.from),
              LC = Math.min(aC.to, oC.to);
            if (this.boundary) {
              for (; PC > lC.from; PC--)
                if (this.boundary.test(lC.text[PC - 1 - lC.from])) {
                  KC = PC;
                  break
                } for (; AC < oC.to; AC++)
                if (this.boundary.test(oC.text[AC - oC.from])) {
                  LC = AC;
                  break
                }
            }
            let vC, bC = [],
              cC = (CC, DC, lC) => bC.push(lC.range(CC, DC));
            if (lC == oC)
              for (this.regexp.lastIndex = KC - lC.from;
                (vC = this.regexp.exec(lC.text)) && vC.index < LC - lC.from;) this.addMatch(vC, CC, vC.index + lC.from, cC);
            else LP(CC.state.doc, this.regexp, KC, LC, ((DC, lC) => this.addMatch(lC, CC, DC, cC)));
            DC = DC.update({
              filterFrom: KC,
              filterTo: LC,
              filter: (CC, DC) => CC < KC || DC > LC,
              add: bC
            })
          }
        }
        return DC
      }
    }
    const bP = null != /x/.unicode ? "gu" : "g",
      cP = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", bP),
      hP = {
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
    let kP = null;
    const QP = oC.n.define({
      combine(CC) {
        let DC = (0, oC.T)(CC, {
          render: null,
          specialChars: cP,
          addSpecialChars: null
        });
        return (DC.replaceTabs = ! function() {
          var CC;
          if (null == kP && "undefined" != typeof document && document.body) {
            let DC = document.body.style;
            kP = null != (null !== (CC = DC.tabSize) && void 0 !== CC ? CC : DC.MozTabSize)
          }
          return kP || !1
        }()) && (DC.specialChars = new RegExp("\t|" + DC.specialChars.source, bP)), DC.addSpecialChars && (DC.specialChars = new RegExp(DC.specialChars.source + "|" + DC.addSpecialChars.source, bP)), DC
      }
    });

    function rP() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [QP.of(CC), yP || (yP = zD.fromClass(class {
        constructor(CC) {
          this.view = CC, this.Pl = TC.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(CC.state.facet(QP)), this.Pl = this.decorator.createDeco(CC)
        }
        makeDecorator(CC) {
          return new vP({
            regexp: CC.specialChars,
            decoration: (DC, lC, aC) => {
              let {
                doc: PC
              } = lC.state, AC = (0, oC.N)(DC[0], 0);
              if (9 == AC) {
                let CC = PC.lineAt(aC),
                  DC = lC.state.tabSize,
                  AC = (0, oC.U)(CC.text, DC, aC - CC.from);
                return TC.replace({
                  widget: new XP((DC - AC % DC) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[AC] || (this.decorationCache[AC] = TC.replace({
                widget: new iP(CC, AC)
              }))
            },
            boundary: CC.replaceTabs ? void 0 : /[^]/
          })
        }
        update(CC) {
          let DC = CC.state.facet(QP);
          CC.startState.facet(QP) != DC ? (this.decorator = this.makeDecorator(DC), this.Pl = this.decorator.createDeco(CC.view)) : this.Pl = this.decorator.updateDeco(CC, this.Pl)
        }
      }, {
        Pl: CC => CC.Pl
      }))]
    }
    let yP = null;
    class iP extends ZC {
      constructor(CC, DC) {
        super(), this.options = CC, this.code = DC
      }
      eq(CC) {
        return CC.code == this.code
      }
      toDOM(CC) {
        let DC = function(CC) {
            return CC >= 32 ? "\u2022" : 10 == CC ? "\u2424" : String.fromCharCode(9216 + CC)
          }(this.code),
          lC = CC.state.phrase("Control character") + " " + (hP[this.code] || "0x" + this.code.toString(16)),
          oC = this.options.render && this.options.render(this.code, lC, DC);
        if (oC) return oC;
        let aC = document.createElement("span");
        return aC.textContent = DC, aC.title = lC, aC.setAttribute("aria-label", lC), aC.className = "cm-specialChar", aC
      }
      ignoreEvent() {
        return !1
      }
    }
    class XP extends ZC {
      constructor(CC) {
        super(), this.width = CC
      }
      eq(CC) {
        return CC.width == this.width
      }
      toDOM() {
        let CC = document.createElement("span");
        return CC.textContent = "\t", CC.className = "cm-tab", CC.style.width = this.width + "px", CC
      }
      ignoreEvent() {
        return !1
      }
    }

    function RP() {
      return xP
    }
    const EP = TC.line({
        class: "cm-activeLine"
      }),
      xP = zD.fromClass(class {
        constructor(CC) {
          this.Pl = this.getDeco(CC)
        }
        update(CC) {
          (CC.docChanged || CC.selectionSet) && (this.Pl = this.getDeco(CC.view))
        }
        getDeco(CC) {
          let DC = -1,
            lC = [];
          for (let oC of CC.state.selection.Ey) {
            let aC = CC.lineBlockAt(oC.head);
            aC.from > DC && (lC.push(EP.range(aC.from)), DC = aC.from)
          }
          return TC.set(lC)
        }
      }, {
        Pl: CC => CC.Pl
      });
    class nP extends ZC {
      constructor(CC) {
        super(), this.content = CC
      }
      toDOM(CC) {
        let DC = document.createElement("span");
        return DC.className = "cm-placeholder", DC.style.pointerEvents = "none", DC.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(CC) : this.content.cloneNode(!0)), DC.setAttribute("aria-hidden", "true"), DC
      }
      coordsAt(CC) {
        let DC = CC.firstChild ? VC(CC.firstChild) : [];
        if (!DC.length) return null;
        let lC = window.getComputedStyle(CC.parentNode),
          oC = gC(DC[0], "rtl" != lC.direction),
          aC = parseInt(lC.lineHeight);
        return oC.bottom - oC.top > 1.5 * aC ? {
          left: oC.left,
          right: oC.right,
          top: oC.top,
          bottom: oC.top + aC
        } : oC
      }
      ignoreEvent() {
        return !1
      }
    }

    function wP(CC) {
      let DC = zD.fromClass(class {
        constructor(DC) {
          this.view = DC, this.placeholder = CC ? TC.set([TC.widget({
            widget: new nP(CC),
            side: 1
          }).range(0)]) : TC.none
        }
        get Pl() {
          return this.view.state.doc.length ? TC.none : this.placeholder
        }
      }, {
        Pl: CC => CC.Pl
      });
      return "string" == typeof CC ? [DC, Ba.contentAttributes.of({
        "aria-placeholder": CC
      })] : DC
    }
    const uP = 2e3;

    function jP(CC, DC) {
      let lC = CC.posAtCoords({
          x: DC.clientX,
          y: DC.clientY
        }, !1),
        aC = CC.state.doc.lineAt(lC),
        PC = lC - aC.from,
        AC = PC > uP ? -1 : PC == aC.length ? function(CC, DC) {
          let lC = CC.coordsAtPos(CC.viewport.from);
          return lC ? Math.round(Math.abs((lC.left - DC) / CC.defaultCharacterWidth)) : -1
        }(CC, DC.clientX) : (0, oC.U)(aC.text, CC.state.tabSize, lC - aC.from);
      return {
        line: aC.number,
        col: AC,
        off: PC
      }
    }

    function SP(CC, DC) {
      let lC = jP(CC, DC),
        aC = CC.state.selection;
      return lC ? {
        update(CC) {
          if (CC.docChanged) {
            let DC = CC.changes.mapPos(CC.startState.doc.line(lC.line).from),
              oC = CC.state.doc.lineAt(DC);
            lC = {
              line: oC.number,
              col: lC.col,
              off: Math.min(lC.off, oC.length)
            }, aC = aC.map(CC.changes)
          }
        },
        get(DC, PC, AC) {
          let KC = jP(CC, DC);
          if (!KC) return aC;
          let LC = function(CC, DC, lC) {
            let aC = Math.min(DC.line, lC.line),
              PC = Math.max(DC.line, lC.line),
              AC = [];
            if (DC.off > uP || lC.off > uP || DC.col < 0 || lC.col < 0) {
              let KC = Math.min(DC.off, lC.off),
                LC = Math.max(DC.off, lC.off);
              for (let DC = aC; DC <= PC; DC++) {
                let lC = CC.doc.line(DC);
                lC.length <= LC && AC.push(oC.j.range(lC.from + KC, lC.to + LC))
              }
            } else {
              let KC = Math.min(DC.col, lC.col),
                LC = Math.max(DC.col, lC.col);
              for (let DC = aC; DC <= PC; DC++) {
                let lC = CC.doc.line(DC),
                  aC = (0, oC.Z)(lC.text, KC, CC.tabSize, !0);
                if (aC < 0) AC.push(oC.j.cursor(lC.to));
                else {
                  let DC = (0, oC.Z)(lC.text, LC, CC.tabSize);
                  AC.push(oC.j.range(lC.from + aC, lC.from + DC))
                }
              }
            }
            return AC
          }(CC.state, lC, KC);
          return LC.length ? AC ? oC.j.create(LC.concat(aC.Ey)) : oC.j.create(LC) : aC
        }
      } : null
    }

    function BP(CC) {
      let DC = (null === CC || void 0 === CC ? void 0 : CC.eventFilter) || (CC => CC.altKey && 0 == CC.button);
      return Ba.mouseSelectionStyle.of(((CC, lC) => DC(lC) ? SP(CC, lC) : null))
    }
    const sP = {
        Alt: [18, CC => !!CC.altKey],
        Control: [17, CC => !!CC.ctrlKey],
        Shift: [16, CC => !!CC.shiftKey],
        Meta: [91, CC => !!CC.metaKey]
      },
      ZP = {
        style: "cursor: crosshair"
      };

    function UP() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [DC, lC] = sP[CC.key || "Alt"],
        oC = zD.fromClass(class {
          constructor(CC) {
            this.view = CC, this.isDown = !1
          }
          set(CC) {
            this.isDown != CC && (this.isDown = CC, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(CC) {
              this.set(CC.keyCode == DC || lC(CC))
            },
            keyup(CC) {
              CC.keyCode != DC && lC(CC) || this.set(!1)
            },
            mousemove(CC) {
              this.set(lC(CC))
            }
          }
        });
      return [oC, Ba.contentAttributes.of((CC => {
        var DC;
        return (null === (DC = CC.plugin(oC)) || void 0 === DC ? void 0 : DC.isDown) ? ZP : null
      }))]
    }
    const TP = "-10000px";
    class dP {
      constructor(CC, DC, lC, oC) {
        this.facet = DC, this.createTooltipView = lC, this.removeTooltipView = oC, this.input = CC.state.facet(DC), this.tooltips = this.input.filter((CC => CC));
        let aC = null;
        this.tooltipViews = this.tooltips.map((CC => aC = lC(CC, aC)))
      }
      update(CC, DC) {
        var lC;
        let oC = CC.state.facet(this.facet),
          aC = oC.filter((CC => CC));
        if (oC === this.input) {
          for (let DC of this.tooltipViews) DC.update && DC.update(CC);
          return !1
        }
        let PC = [],
          AC = DC ? [] : null;
        for (let KC = 0; KC < aC.length; KC++) {
          let lC = aC[KC],
            oC = -1;
          if (lC) {
            for (let CC = 0; CC < this.tooltips.length; CC++) {
              let DC = this.tooltips[CC];
              DC && DC.create == lC.create && (oC = CC)
            }
            if (oC < 0) PC[KC] = this.createTooltipView(lC, KC ? PC[KC - 1] : null), AC && (AC[KC] = !!lC.above);
            else {
              let lC = PC[KC] = this.tooltipViews[oC];
              AC && (AC[KC] = DC[oC]), lC.update && lC.update(CC)
            }
          }
        }
        for (let KC of this.tooltipViews) PC.indexOf(KC) < 0 && (this.removeTooltipView(KC), null === (lC = KC.destroy) || void 0 === lC || lC.call(KC));
        return DC && (AC.forEach(((CC, lC) => DC[lC] = CC)), DC.length = AC.length), this.input = oC, this.tooltips = aC, this.tooltipViews = PC, !0
      }
    }

    function MP(CC) {
      let DC = CC.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: DC.clientHeight,
        right: DC.clientWidth
      }
    }
    const IP = oC.n.define({
        combine: CC => {
          var DC, lC, oC;
          return {
            position: wC.ios ? "absolute" : (null === (DC = CC.find((CC => CC.position))) || void 0 === DC ? void 0 : DC.position) || "fixed",
            parent: (null === (lC = CC.find((CC => CC.parent))) || void 0 === lC ? void 0 : lC.parent) || null,
            tooltipSpace: (null === (oC = CC.find((CC => CC.tooltipSpace))) || void 0 === oC ? void 0 : oC.tooltipSpace) || MP
          }
        }
      }),
      eP = new WeakMap,
      qP = zD.fromClass(class {
        constructor(CC) {
          this.view = CC, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let DC = CC.state.facet(IP);
          this.position = DC.position, this.parent = DC.parent, this.classes = CC.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new dP(CC, OP, ((CC, DC) => this.createTooltip(CC, DC)), (CC => {
            this.resizeObserver && this.resizeObserver.unobserve(CC.dom), CC.dom.remove()
          })), this.above = this.manager.tooltips.map((CC => !!CC.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((CC => {
            Date.now() > this.lastTransaction - 50 && CC.length > 0 && CC[CC.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), CC.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let CC of this.manager.tooltipViews) this.intersectionObserver.observe(CC.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(CC) {
          CC.transactions.length && (this.lastTransaction = Date.now());
          let DC = this.manager.update(CC, this.above);
          DC && this.observeIntersection();
          let lC = DC || CC.geometryChanged,
            oC = CC.state.facet(IP);
          if (oC.position != this.position && !this.madeAbsolute) {
            this.position = oC.position;
            for (let CC of this.manager.tooltipViews) CC.dom.style.position = this.position;
            lC = !0
          }
          if (oC.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = oC.parent, this.createContainer();
            for (let CC of this.manager.tooltipViews) this.container.appendChild(CC.dom);
            lC = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          lC && this.maybeMeasure()
        }
        createTooltip(CC, DC) {
          let lC = CC.create(this.view),
            oC = DC ? DC.dom : null;
          if (lC.dom.classList.add("cm-tooltip"), CC.arrow && !lC.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let CC = document.createElement("div");
            CC.className = "cm-tooltip-arrow", lC.dom.appendChild(CC)
          }
          return lC.dom.style.position = this.position, lC.dom.style.top = TP, lC.dom.style.left = "0px", this.container.insertBefore(lC.dom, oC), lC.mount && lC.mount(this.view), this.resizeObserver && this.resizeObserver.observe(lC.dom), lC
        }
        destroy() {
          var CC, DC, lC;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let oC of this.manager.tooltipViews) oC.dom.remove(), null === (CC = oC.destroy) || void 0 === CC || CC.call(oC);
          this.parent && this.container.remove(), null === (DC = this.resizeObserver) || void 0 === DC || DC.disconnect(), null === (lC = this.intersectionObserver) || void 0 === lC || lC.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let CC = 1,
            DC = 1,
            lC = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: CC
            } = this.manager.tooltipViews[0];
            if (wC.safari) {
              let DC = CC.getBoundingClientRect();
              lC = Math.abs(DC.top + 1e4) > 1 || Math.abs(DC.left) > 1
            } else lC = !!CC.offsetParent && CC.offsetParent != this.container.ownerDocument.body
          }
          if (lC || "absolute" == this.position)
            if (this.parent) {
              let lC = this.parent.getBoundingClientRect();
              lC.width && lC.height && (CC = lC.width / this.parent.offsetWidth, DC = lC.height / this.parent.offsetHeight)
            } else({
              scaleX: CC,
              scaleY: DC
            } = this.view.viewState);
          let oC = this.view.scrollDOM.getBoundingClientRect(),
            aC = Kl(this.view);
          return {
            visible: {
              left: oC.left + aC.left,
              top: oC.top + aC.top,
              right: oC.right - aC.right,
              bottom: oC.bottom - aC.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((CC, DC) => {
              let lC = this.manager.tooltipViews[DC];
              return lC.getCoords ? lC.getCoords(CC.pos) : this.view.coordsAtPos(CC.pos)
            })),
            size: this.manager.tooltipViews.map((CC => {
              let {
                dom: DC
              } = CC;
              return DC.getBoundingClientRect()
            })),
            space: this.view.state.facet(IP).tooltipSpace(this.view),
            scaleX: CC,
            scaleY: DC,
            makeAbsolute: lC
          }
        }
        writeMeasure(CC) {
          var DC;
          if (CC.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let CC of this.manager.tooltipViews) CC.dom.style.position = "absolute"
          }
          let {
            visible: lC,
            space: oC,
            scaleX: aC,
            scaleY: PC
          } = CC, AC = [];
          for (let KC = 0; KC < this.manager.tooltips.length; KC++) {
            let LC = this.manager.tooltips[KC],
              vC = this.manager.tooltipViews[KC],
              {
                dom: bC
              } = vC,
              cC = CC.pos[KC],
              hC = CC.size[KC];
            if (!cC || !1 !== LC.clip && (cC.bottom <= Math.max(lC.top, oC.top) || cC.top >= Math.min(lC.bottom, oC.bottom) || cC.right < Math.max(lC.left, oC.left) - .1 || cC.left > Math.min(lC.right, oC.right) + .1)) {
              bC.style.top = TP;
              continue
            }
            let kC = LC.arrow ? vC.dom.querySelector(".cm-tooltip-arrow") : null,
              QC = kC ? 7 : 0,
              rC = hC.right - hC.left,
              yC = null !== (DC = eP.get(vC)) && void 0 !== DC ? DC : hC.bottom - hC.top,
              iC = vC.offset || JP,
              XC = this.view.textDirection == vD.LTR,
              RC = hC.width > oC.right - oC.left ? XC ? oC.left : oC.right - hC.width : XC ? Math.max(oC.left, Math.min(cC.left - (kC ? 14 : 0) + iC.x, oC.right - rC)) : Math.min(Math.max(oC.left, cC.left - rC + (kC ? 14 : 0) - iC.x), oC.right - rC),
              EC = this.above[KC];
            !LC.strictSide && (EC ? cC.top - yC - QC - iC.y < oC.top : cC.bottom + yC + QC + iC.y > oC.bottom) && EC == oC.bottom - cC.bottom > cC.top - oC.top && (EC = this.above[KC] = !EC);
            let xC = (EC ? cC.top - oC.top : oC.bottom - cC.bottom) - QC;
            if (xC < yC && !1 !== vC.resize) {
              if (xC < this.view.defaultLineHeight) {
                bC.style.top = TP;
                continue
              }
              eP.set(vC, yC), bC.style.height = (yC = xC) / PC + "px"
            } else bC.style.height && (bC.style.height = "");
            let nC = EC ? cC.top - yC - QC - iC.y : cC.bottom + QC + iC.y,
              wC = RC + rC;
            if (!0 !== vC.overlap)
              for (let CC of AC) CC.left < wC && CC.right > RC && CC.top < nC + yC && CC.bottom > nC && (nC = EC ? CC.top - yC - 2 - QC : CC.bottom + QC + 2);
            if ("absolute" == this.position ? (bC.style.top = (nC - CC.parent.top) / PC + "px", tP(bC, (RC - CC.parent.left) / aC)) : (bC.style.top = nC / PC + "px", tP(bC, RC / aC)), kC) {
              let CC = cC.left + (XC ? iC.x : -iC.x) - (RC + 14 - 7);
              kC.style.left = CC / aC + "px"
            }!0 !== vC.overlap && AC.push({
              left: RC,
              top: nC,
              right: wC,
              bottom: nC + yC
            }), bC.classList.toggle("cm-tooltip-above", EC), bC.classList.toggle("cm-tooltip-below", !EC), vC.positioned && vC.positioned(CC.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let CC of this.manager.tooltipViews) CC.dom.style.top = TP
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function tP(CC, DC) {
      let lC = parseInt(CC.style.left, 10);
      (isNaN(lC) || Math.abs(DC - lC) > 1) && (CC.style.left = DC + "px")
    }
    const FP = Ba.baseTheme({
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
      JP = {
        x: 0,
        y: 0
      },
      OP = oC.n.define({
        enables: [qP, FP]
      }),
      VP = oC.n.define({
        combine: CC => CC.reduce(((CC, DC) => CC.concat(DC)), [])
      });
    class HP {
      static create(CC) {
        return new HP(CC)
      }
      constructor(CC) {
        this.view = CC, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new dP(CC, VP, ((CC, DC) => this.createHostedView(CC, DC)), (CC => CC.dom.remove()))
      }
      createHostedView(CC, DC) {
        let lC = CC.create(this.view);
        return lC.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(lC.dom, DC ? DC.dom.nextSibling : this.dom.firstChild), this.mounted && lC.mount && lC.mount(this.view), lC
      }
      mount(CC) {
        for (let DC of this.manager.tooltipViews) DC.mount && DC.mount(CC);
        this.mounted = !0
      }
      positioned(CC) {
        for (let DC of this.manager.tooltipViews) DC.positioned && DC.positioned(CC)
      }
      update(CC) {
        this.manager.update(CC)
      }
      destroy() {
        var CC;
        for (let DC of this.manager.tooltipViews) null === (CC = DC.destroy) || void 0 === CC || CC.call(DC)
      }
      passProp(CC) {
        let DC;
        for (let lC of this.manager.tooltipViews) {
          let oC = lC[CC];
          if (void 0 !== oC)
            if (void 0 === DC) DC = oC;
            else if (DC !== oC) return
        }
        return DC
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
    const WP = OP.compute([VP], (CC => {
      let DC = CC.facet(VP);
      return 0 === DC.length ? null : {
        pos: Math.min(...DC.map((CC => CC.pos))),
        end: Math.max(...DC.map((CC => {
          var DC;
          return null !== (DC = CC.end) && void 0 !== DC ? DC : CC.pos
        }))),
        create: HP.create,
        above: DC[0].above,
        arrow: DC.some((CC => CC.arrow))
      }
    }));
    class mP {
      constructor(CC, DC, lC, oC, aC) {
        this.view = CC, this.source = DC, this.field = lC, this.setHover = oC, this.hoverTime = aC, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: CC.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), CC.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), CC.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let CC = Date.now() - this.lastMove.time;
        CC < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - CC) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: CC,
          lastMove: DC
        } = this, lC = CC.docView.tile.nearest(DC.target);
        if (!lC) return;
        let oC, aC = 1;
        if (lC.isWidget()) oC = lC.posAtStart;
        else {
          if (oC = CC.posAtCoords(DC), null == oC) return;
          let lC = CC.coordsAtPos(oC);
          if (!lC || DC.y < lC.top || DC.y > lC.bottom || DC.x < lC.left - CC.defaultCharacterWidth || DC.x > lC.right + CC.defaultCharacterWidth) return;
          let PC = CC.bidiSpans(CC.state.doc.lineAt(oC)).find((CC => CC.from <= oC && CC.to >= oC)),
            AC = PC && PC.dir == vD.RTL ? -1 : 1;
          aC = DC.x < lC.left ? -AC : AC
        }
        let PC = this.source(CC, oC, aC);
        if (null === PC || void 0 === PC ? void 0 : PC.then) {
          let DC = this.pending = {
            pos: oC
          };
          PC.then((lC => {
            this.pending == DC && (this.pending = null, !lC || Array.isArray(lC) && !lC.length || CC.dispatch({
              effects: this.setHover.of(Array.isArray(lC) ? lC : [lC])
            }))
          }), (DC => mD(CC.state, DC, "hover tooltip")))
        } else !PC || Array.isArray(PC) && !PC.length || CC.dispatch({
          effects: this.setHover.of(Array.isArray(PC) ? PC : [PC])
        })
      }
      get tooltip() {
        let CC = this.view.plugin(qP),
          DC = CC ? CC.manager.tooltips.findIndex((CC => CC.create == HP.create)) : -1;
        return DC > -1 ? CC.manager.tooltipViews[DC] : null
      }
      mousemove(CC) {
        var DC, lC;
        this.lastMove = {
          x: CC.clientX,
          y: CC.clientY,
          target: CC.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: oC,
          tooltip: aC
        } = this;
        if (oC.length && aC && ! function(CC, DC) {
            let lC, {
              left: oC,
              right: aC,
              top: PC,
              bottom: AC
            } = CC.getBoundingClientRect();
            if (lC = CC.querySelector(".cm-tooltip-arrow")) {
              let CC = lC.getBoundingClientRect();
              PC = Math.min(CC.top, PC), AC = Math.max(CC.bottom, AC)
            }
            return DC.clientX >= oC - fP && DC.clientX <= aC + fP && DC.clientY >= PC - fP && DC.clientY <= AC + fP
          }(aC.dom, CC) || this.pending) {
          let {
            pos: aC
          } = oC[0] || this.pending, PC = null !== (lC = null === (DC = oC[0]) || void 0 === DC ? void 0 : DC.end) && void 0 !== lC ? lC : aC;
          (aC == PC ? this.view.posAtCoords(this.lastMove) == aC : function(CC, DC, lC, oC, aC) {
            let PC = CC.scrollDOM.getBoundingClientRect(),
              AC = CC.documentTop + CC.documentPadding.top + CC.contentHeight;
            if (PC.left > oC || PC.right < oC || PC.top > aC || Math.min(PC.bottom, AC) < aC) return !1;
            let KC = CC.posAtCoords({
              x: oC,
              y: aC
            }, !1);
            return KC >= DC && KC <= lC
          }(this.view, aC, PC, CC.clientX, CC.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(CC) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: DC
        } = this;
        if (DC.length) {
          let {
            tooltip: DC
          } = this;
          DC && DC.dom.contains(CC.relatedTarget) ? this.watchTooltipLeave(DC.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(CC) {
        let DC = lC => {
          CC.removeEventListener("mouseleave", DC), this.active.length && !this.view.dom.contains(lC.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        CC.addEventListener("mouseleave", DC)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const fP = 4;

    function GP(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        lC = oC.D.define(),
        aC = oC.G.define({
          create: () => [],
          update(CC, aC) {
            if (CC.length && (DC.hideOnChange && (aC.docChanged || aC.selection) ? CC = [] : DC.hideOn && (CC = CC.filter((CC => !DC.hideOn(aC, CC)))), aC.docChanged)) {
              let DC = [];
              for (let lC of CC) {
                let CC = aC.changes.mapPos(lC.pos, -1, oC.r.TrackDel);
                if (null != CC) {
                  let oC = Object.assign(Object.create(null), lC);
                  oC.pos = CC, null != oC.end && (oC.end = aC.changes.mapPos(oC.end)), DC.push(oC)
                }
              }
              CC = DC
            }
            for (let DC of aC.effects) DC.is(lC) && (CC = DC.value), DC.is(zP) && (CC = []);
            return CC
          },
          provide: CC => VP.from(CC)
        });
      return {
        active: aC,
        extension: [aC, zD.define((oC => new mP(oC, CC, aC, lC, DC.hoverTime || 300))), WP]
      }
    }

    function gP(CC, DC) {
      let lC = CC.plugin(qP);
      if (!lC) return null;
      let oC = lC.manager.tooltips.indexOf(DC);
      return oC < 0 ? null : lC.manager.tooltipViews[oC]
    }
    const zP = oC.D.define();
    const YP = oC.n.define({
      combine(CC) {
        let DC, lC;
        for (let oC of CC) DC = DC || oC.topContainer, lC = lC || oC.bottomContainer;
        return {
          topContainer: DC,
          bottomContainer: lC
        }
      }
    });

    function NP(CC, DC) {
      let lC = CC.plugin(pP),
        oC = lC ? lC.specs.indexOf(DC) : -1;
      return oC > -1 ? lC.panels[oC] : null
    }
    const pP = zD.fromClass(class {
      constructor(CC) {
        this.input = CC.state.facet(lA), this.specs = this.input.filter((CC => CC)), this.panels = this.specs.map((DC => DC(CC)));
        let DC = CC.state.facet(YP);
        this.top = new CA(CC, !0, DC.topContainer), this.bottom = new CA(CC, !1, DC.bottomContainer), this.top.sync(this.panels.filter((CC => CC.top))), this.bottom.sync(this.panels.filter((CC => !CC.top)));
        for (let lC of this.panels) lC.dom.classList.add("cm-panel"), lC.mount && lC.mount()
      }
      update(CC) {
        let DC = CC.state.facet(YP);
        this.top.container != DC.topContainer && (this.top.sync([]), this.top = new CA(CC.view, !0, DC.topContainer)), this.bottom.container != DC.bottomContainer && (this.bottom.sync([]), this.bottom = new CA(CC.view, !1, DC.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let lC = CC.state.facet(lA);
        if (lC != this.input) {
          let DC = lC.filter((CC => CC)),
            oC = [],
            aC = [],
            PC = [],
            AC = [];
          for (let lC of DC) {
            let DC, KC = this.specs.indexOf(lC);
            KC < 0 ? (DC = lC(CC.view), AC.push(DC)) : (DC = this.panels[KC], DC.update && DC.update(CC)), oC.push(DC), (DC.top ? aC : PC).push(DC)
          }
          this.specs = DC, this.panels = oC, this.top.sync(aC), this.bottom.sync(PC);
          for (let CC of AC) CC.dom.classList.add("cm-panel"), CC.mount && CC.mount()
        } else
          for (let oC of this.panels) oC.update && oC.update(CC)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: CC => Ba.scrollMargins.of((DC => {
        let lC = DC.plugin(CC);
        return lC && {
          top: lC.top.scrollMargin(),
          bottom: lC.bottom.scrollMargin()
        }
      }))
    });
    class CA {
      constructor(CC, DC, lC) {
        this.view = CC, this.top = DC, this.container = lC, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(CC) {
        for (let DC of this.panels) DC.destroy && CC.indexOf(DC) < 0 && DC.destroy();
        this.panels = CC, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let CC = this.container || this.view.dom;
          CC.insertBefore(this.dom, this.top ? CC.firstChild : null)
        }
        let CC = this.dom.firstChild;
        for (let DC of this.panels)
          if (DC.dom.parentNode == this.dom) {
            for (; CC != DC.dom;) CC = DA(CC);
            CC = CC.nextSibling
          } else this.dom.insertBefore(DC.dom, CC);
        for (; CC;) CC = DA(CC)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let CC of this.classes.split(" ")) CC && this.container.classList.remove(CC);
          for (let CC of (this.classes = this.view.themeClasses).split(" ")) CC && this.container.classList.add(CC)
        }
      }
    }

    function DA(CC) {
      let DC = CC.nextSibling;
      return CC.remove(), DC
    }
    const lA = oC.n.define({
      enables: pP
    });

    function oA(CC, DC) {
      let lC, aC = new Promise((CC => lC = CC)),
        PC = CC => function(CC, DC, lC) {
          let oC = DC.content ? DC.content(CC, (() => AC(null))) : null;
          if (!oC) {
            if (oC = (0, cC.b)("form"), DC.input) {
              let CC = (0, cC.b)("input", DC.input);
              /^(text|password|number|email|tel|url)$/.test(CC.type) && CC.classList.add("cm-textfield"), CC.name || (CC.name = "input"), oC.appendChild((0, cC.b)("label", (DC.label || "") + ": ", CC))
            } else oC.appendChild(document.createTextNode(DC.label || ""));
            oC.appendChild(document.createTextNode(" ")), oC.appendChild((0, cC.b)("button", {
              class: "cm-button",
              type: "submit"
            }, DC.submitLabel || "OK"))
          }
          let aC = "FORM" == oC.nodeName ? [oC] : oC.querySelectorAll("form");
          for (let KC = 0; KC < aC.length; KC++) {
            let CC = aC[KC];
            CC.addEventListener("keydown", (DC => {
              27 == DC.keyCode ? (DC.preventDefault(), AC(null)) : 13 == DC.keyCode && (DC.preventDefault(), AC(CC))
            })), CC.addEventListener("submit", (DC => {
              DC.preventDefault(), AC(CC)
            }))
          }
          let PC = (0, cC.b)("div", oC, (0, cC.b)("button", {
            onclick: () => AC(null),
            "aria-label": CC.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          DC.class && (PC.className = DC.class);

          function AC(DC) {
            PC.contains(PC.ownerDocument.activeElement) && CC.focus(), lC(DC)
          }
          return PC.classList.add("cm-dialog"), {
            dom: PC,
            top: DC.top,
            mount: () => {
              if (DC.focus) {
                let CC;
                CC = "string" == typeof DC.focus ? oC.querySelector(DC.focus) : oC.querySelector("input") || oC.querySelector("button"), CC && "select" in CC ? CC.select() : CC && "focus" in CC && CC.focus()
              }
            }
          }
        }(CC, DC, lC);
      CC.state.field(aA, !1) ? CC.dispatch({
        effects: PA.of(PC)
      }) : CC.dispatch({
        effects: oC.D.appendConfig.of(aA.init((() => [PC])))
      });
      let AC = AA.of(PC);
      return {
        close: AC,
        result: aC.then((DC => ((CC.win.queueMicrotask || (DC => CC.win.setTimeout(DC, 10)))((() => {
          CC.state.field(aA).indexOf(PC) > -1 && CC.dispatch({
            effects: AC
          })
        })), DC)))
      }
    }
    const aA = oC.G.define({
        create: () => [],
        update(CC, DC) {
          for (let lC of DC.effects) lC.is(PA) ? CC = [lC.value].concat(CC) : lC.is(AA) && (CC = CC.filter((CC => CC != lC.value)));
          return CC
        },
        provide: CC => lA.computeN([CC], (DC => DC.field(CC)))
      }),
      PA = oC.D.define(),
      AA = oC.D.define();
    class KA extends oC.A {
      compare(CC) {
        return this == CC || this.constructor == CC.constructor && this.eq(CC)
      }
      eq(CC) {
        return !1
      }
      destroy(CC) {}
    }
    KA.prototype.elementClass = "", KA.prototype.toDOM = void 0, KA.prototype.mapMode = oC.r.TrackBefore, KA.prototype.startSide = KA.prototype.endSide = -1, KA.prototype.point = !0;
    const LA = oC.n.define(),
      vA = oC.n.define(),
      bA = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => oC.z.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      cA = oC.n.define();

    function hA(CC) {
      return [QA(), cA.of({
        ...bA,
        ...CC
      })]
    }
    const kA = oC.n.define({
      combine: CC => CC.some((CC => CC))
    });

    function QA(CC) {
      let DC = [rA];
      return CC && !1 === CC.fixed && DC.push(kA.of(!0)), DC
    }
    const rA = zD.fromClass(class {
      constructor(CC) {
        this.view = CC, this.domAfter = null, this.prevViewport = CC.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = CC.state.facet(cA).map((DC => new RA(CC, DC))), this.fixed = !CC.state.facet(kA);
        for (let DC of this.gutters) "after" == DC.config.side ? this.getDOMAfter().appendChild(DC.dom) : this.dom.appendChild(DC.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), CC.scrollDOM.insertBefore(this.dom, CC.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(CC) {
        if (this.updateGutters(CC)) {
          let DC = this.prevViewport,
            lC = CC.view.viewport,
            oC = Math.min(DC.to, lC.to) - Math.max(DC.from, lC.from);
          this.syncGutters(oC < .8 * (lC.to - lC.from))
        }
        if (CC.geometryChanged) {
          let CC = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = CC, this.domAfter && (this.domAfter.style.minHeight = CC)
        }
        this.view.state.facet(kA) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = CC.view.viewport
      }
      syncGutters(CC) {
        let DC = this.dom.nextSibling;
        CC && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let lC = oC.z.iter(this.view.state.facet(LA), this.view.viewport.from),
          aC = [],
          PC = this.gutters.map((CC => new XA(CC, this.view.viewport, -this.view.documentPadding.top)));
        for (let oC of this.view.viewportLineBlocks)
          if (aC.length && (aC = []), Array.isArray(oC.type)) {
            let CC = !0;
            for (let DC of oC.type)
              if (DC.type == UC.Text && CC) {
                iA(lC, aC, DC.from);
                for (let CC of PC) CC.line(this.view, DC, aC);
                CC = !1
              } else if (DC.widget)
              for (let CC of PC) CC.widget(this.view, DC)
          } else if (oC.type == UC.Text) {
          iA(lC, aC, oC.from);
          for (let CC of PC) CC.line(this.view, oC, aC)
        } else if (oC.widget)
          for (let CC of PC) CC.widget(this.view, oC);
        for (let oC of PC) oC.finish();
        CC && (this.view.scrollDOM.insertBefore(this.dom, DC), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(CC) {
        let DC = CC.startState.facet(cA),
          lC = CC.state.facet(cA),
          aC = CC.docChanged || CC.heightChanged || CC.viewportChanged || !oC.z.eq(CC.startState.facet(LA), CC.state.facet(LA), CC.view.viewport.from, CC.view.viewport.to);
        if (DC == lC)
          for (let oC of this.gutters) oC.update(CC) && (aC = !0);
        else {
          aC = !0;
          let oC = [];
          for (let aC of lC) {
            let lC = DC.indexOf(aC);
            lC < 0 ? oC.push(new RA(this.view, aC)) : (this.gutters[lC].update(CC), oC.push(this.gutters[lC]))
          }
          for (let CC of this.gutters) CC.dom.remove(), oC.indexOf(CC) < 0 && CC.destroy();
          for (let CC of oC) "after" == CC.config.side ? this.getDOMAfter().appendChild(CC.dom) : this.dom.appendChild(CC.dom);
          this.gutters = oC
        }
        return aC
      }
      destroy() {
        for (let CC of this.gutters) CC.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: CC => Ba.scrollMargins.of((DC => {
        let lC = DC.plugin(CC);
        if (!lC || 0 == lC.gutters.length || !lC.fixed) return null;
        let oC = lC.dom.offsetWidth * DC.scaleX,
          aC = lC.domAfter ? lC.domAfter.offsetWidth * DC.scaleX : 0;
        return DC.textDirection == vD.LTR ? {
          left: oC,
          right: aC
        } : {
          right: oC,
          left: aC
        }
      }))
    });

    function yA(CC) {
      return Array.isArray(CC) ? CC : [CC]
    }

    function iA(CC, DC, lC) {
      for (; CC.value && CC.from <= lC;) CC.from == lC && DC.push(CC.value), CC.next()
    }
    class XA {
      constructor(CC, DC, lC) {
        this.gutter = CC, this.height = lC, this.i = 0, this.cursor = oC.z.iter(CC.markers, DC.from)
      }
      addElement(CC, DC, lC) {
        let {
          gutter: oC
        } = this, aC = (DC.top - this.height) / CC.scaleY, PC = DC.height / CC.scaleY;
        if (this.i == oC.elements.length) {
          let DC = new EA(CC, PC, aC, lC);
          oC.elements.push(DC), oC.dom.appendChild(DC.dom)
        } else oC.elements[this.i].update(CC, PC, aC, lC);
        this.height = DC.bottom, this.i++
      }
      line(CC, DC, lC) {
        let oC = [];
        iA(this.cursor, oC, DC.from), lC.length && (oC = oC.concat(lC));
        let aC = this.gutter.config.lineMarker(CC, DC, oC);
        aC && oC.unshift(aC);
        let PC = this.gutter;
        (0 != oC.length || PC.config.renderEmptyElements) && this.addElement(CC, DC, oC)
      }
      widget(CC, DC) {
        let lC = this.gutter.config.widgetMarker(CC, DC.widget, DC),
          oC = lC ? [lC] : null;
        for (let aC of CC.state.facet(vA)) {
          let lC = aC(CC, DC.widget, DC);
          lC && (oC || (oC = [])).push(lC)
        }
        oC && this.addElement(CC, DC, oC)
      }
      finish() {
        let CC = this.gutter;
        for (; CC.elements.length > this.i;) {
          let DC = CC.elements.pop();
          CC.dom.removeChild(DC.dom), DC.destroy()
        }
      }
    }
    class RA {
      constructor(CC, DC) {
        this.view = CC, this.config = DC, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let lC in DC.domEventHandlers) this.dom.addEventListener(lC, (oC => {
          let aC, PC = oC.target;
          if (PC != this.dom && this.dom.contains(PC)) {
            for (; PC.parentNode != this.dom;) PC = PC.parentNode;
            let CC = PC.getBoundingClientRect();
            aC = (CC.top + CC.bottom) / 2
          } else aC = oC.clientY;
          let AC = CC.lineBlockAtHeight(aC - CC.documentTop);
          DC.domEventHandlers[lC](CC, AC, oC) && oC.preventDefault()
        }));
        this.markers = yA(DC.markers(CC)), DC.initialSpacer && (this.spacer = new EA(CC, 0, 0, [DC.initialSpacer(CC)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(CC) {
        let DC = this.markers;
        if (this.markers = yA(this.config.markers(CC.view)), this.spacer && this.config.updateSpacer) {
          let DC = this.config.updateSpacer(this.spacer.markers[0], CC);
          DC != this.spacer.markers[0] && this.spacer.update(CC.view, 0, 0, [DC])
        }
        let lC = CC.view.viewport;
        return !oC.z.eq(this.markers, DC, lC.from, lC.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(CC)
      }
      destroy() {
        for (let CC of this.elements) CC.destroy()
      }
    }
    class EA {
      constructor(CC, DC, lC, oC) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(CC, DC, lC, oC)
      }
      update(CC, DC, lC, oC) {
        this.height != DC && (this.height = DC, this.dom.style.height = DC + "px"), this.above != lC && (this.dom.style.marginTop = (this.above = lC) ? lC + "px" : ""),
          function(CC, DC) {
            if (CC.length != DC.length) return !1;
            for (let lC = 0; lC < CC.length; lC++)
              if (!CC[lC].compare(DC[lC])) return !1;
            return !0
          }(this.markers, oC) || this.setMarkers(CC, oC)
      }
      setMarkers(CC, DC) {
        let lC = "cm-gutterElement",
          oC = this.dom.firstChild;
        for (let aC = 0, PC = 0;;) {
          let AC = PC,
            KC = aC < DC.length ? DC[aC++] : null,
            LC = !1;
          if (KC) {
            let CC = KC.elementClass;
            CC && (lC += " " + CC);
            for (let DC = PC; DC < this.markers.length; DC++)
              if (this.markers[DC].compare(KC)) {
                AC = DC, LC = !0;
                break
              }
          } else AC = this.markers.length;
          for (; PC < AC;) {
            let CC = this.markers[PC++];
            if (CC.toDOM) {
              CC.destroy(oC);
              let DC = oC.nextSibling;
              oC.remove(), oC = DC
            }
          }
          if (!KC) break;
          KC.toDOM && (LC ? oC = oC.nextSibling : this.dom.insertBefore(KC.toDOM(CC), oC)), LC && PC++
        }
        this.dom.className = lC, this.markers = DC
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const xA = oC.n.define(),
      nA = oC.n.define(),
      wA = oC.n.define({
        combine: CC => (0, oC.T)(CC, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(CC, DC) {
            let lC = Object.assign({}, CC);
            for (let oC in DC) {
              let CC = lC[oC],
                aC = DC[oC];
              lC[oC] = CC ? (DC, lC, oC) => CC(DC, lC, oC) || aC(DC, lC, oC) : aC
            }
            return lC
          }
        })
      });
    class uA extends KA {
      constructor(CC) {
        super(), this.number = CC
      }
      eq(CC) {
        return this.number == CC.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function jA(CC, DC) {
      return CC.state.facet(wA).formatNumber(DC, CC.state)
    }
    const SA = cA.compute([wA], (CC => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: CC => CC.state.facet(xA),
      lineMarker: (CC, DC, lC) => lC.some((CC => CC.toDOM)) ? null : new uA(jA(CC, CC.state.doc.lineAt(DC.from).number)),
      widgetMarker: (CC, DC, lC) => {
        for (let oC of CC.state.facet(nA)) {
          let aC = oC(CC, DC, lC);
          if (aC) return aC
        }
        return null
      },
      lineMarkerChange: CC => CC.startState.facet(wA) != CC.state.facet(wA),
      initialSpacer: CC => new uA(jA(CC, sA(CC.state.doc.lines))),
      updateSpacer(CC, DC) {
        let lC = jA(DC.view, sA(DC.view.state.doc.lines));
        return lC == CC.number ? CC : new uA(lC)
      },
      domEventHandlers: CC.facet(wA).domEventHandlers,
      side: "before"
    })));

    function BA() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [wA.of(CC), QA(), SA]
    }

    function sA(CC) {
      let DC = 9;
      for (; DC < CC;) DC = 10 * DC + 9;
      return DC
    }
    const ZA = new class extends KA {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      UA = LA.compute(["selection"], (CC => {
        let DC = [],
          lC = -1;
        for (let oC of CC.selection.Ey) {
          let aC = CC.doc.lineAt(oC.head).from;
          aC > lC && (lC = aC, DC.push(ZA.range(aC)))
        }
        return oC.z.of(DC)
      }));

    function TA() {
      return UA
    }
  },
  54221: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC,
      f: () => kC,
      j: () => AC,
      k: () => bC,
      m: () => vC,
      o: () => dC,
      r: () => IC,
      u: () => MC,
      y: () => QC
    });
    const oC = 1024;
    let aC = 0;
    class PC {
      constructor(CC, DC) {
        this.from = CC, this.to = DC
      }
    }
    class AC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = aC++, this.perNode = !!CC.perNode, this.deserialize = CC.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = CC.combine || null
      }
      add(CC) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof CC && (CC = vC.match(CC)), DC => {
          let lC = CC(DC);
          return void 0 === lC ? null : [this, lC]
        }
      }
    }
    AC.closedBy = new AC({
      deserialize: CC => CC.split(" ")
    }), AC.openedBy = new AC({
      deserialize: CC => CC.split(" ")
    }), AC.group = new AC({
      deserialize: CC => CC.split(" ")
    }), AC.isolate = new AC({
      deserialize: CC => {
        if (CC && "rtl" != CC && "ltr" != CC && "auto" != CC) throw new RangeError("Invalid value for isolate: " + CC);
        return CC || "auto"
      }
    }), AC.contextHash = new AC({
      perNode: !0
    }), AC.lookAhead = new AC({
      perNode: !0
    }), AC.mounted = new AC({
      perNode: !0
    });
    class KC {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = CC, this.overlay = DC, this.parser = lC, this.bracketed = oC
      }
      static get(CC) {
        return CC && CC.props && CC.props[AC.mounted.id]
      }
    }
    const LC = Object.create(null);
    class vC {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = CC, this.props = DC, this.id = lC, this.flags = oC
      }
      static define(CC) {
        let DC = CC.props && CC.props.length ? Object.create(null) : LC,
          lC = (CC.top ? 1 : 0) | (CC.skipped ? 2 : 0) | (CC.error ? 4 : 0) | (null == CC.name ? 8 : 0),
          oC = new vC(CC.name || "", DC, CC.id, lC);
        if (CC.props)
          for (let aC of CC.props)
            if (Array.isArray(aC) || (aC = aC(oC)), aC) {
              if (aC[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              DC[aC[0].id] = aC[1]
            } return oC
      }
      prop(CC) {
        return this.props[CC.id]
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
      is(CC) {
        if ("string" == typeof CC) {
          if (this.name == CC) return !0;
          let DC = this.prop(AC.group);
          return !!DC && DC.indexOf(CC) > -1
        }
        return this.id == CC
      }
      static match(CC) {
        let DC = Object.create(null);
        for (let lC in CC)
          for (let oC of lC.split(" ")) DC[oC] = CC[lC];
        return CC => {
          for (let lC = CC.prop(AC.group), oC = -1; oC < (lC ? lC.length : 0); oC++) {
            let aC = DC[oC < 0 ? CC.name : lC[oC]];
            if (aC) return aC
          }
        }
      }
    }
    vC.none = new vC("", Object.create(null), 0, 8);
    class bC {
      constructor(CC) {
        this.types = CC;
        for (let DC = 0; DC < CC.length; DC++)
          if (CC[DC].id != DC) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let CC = [];
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        for (let aC of this.types) {
          let DC = null;
          for (let CC of lC) {
            let lC = CC(aC);
            if (lC) {
              DC || (DC = Object.assign({}, aC.props));
              let CC = lC[1],
                oC = lC[0];
              oC.combine && oC.id in DC && (CC = oC.combine(DC[oC.id], CC)), DC[oC.id] = CC
            }
          }
          CC.push(DC ? new vC(aC.name, DC, aC.id, aC.flags) : aC)
        }
        return new bC(CC)
      }
    }
    const cC = new WeakMap,
      hC = new WeakMap;
    var kC;
    ! function(CC) {
      CC[CC.ExcludeBuffers = 1] = "ExcludeBuffers", CC[CC.IncludeAnonymous = 2] = "IncludeAnonymous", CC[CC.IgnoreMounts = 4] = "IgnoreMounts", CC[CC.IgnoreOverlays = 8] = "IgnoreOverlays", CC[CC.EnterBracketed = 16] = "EnterBracketed"
    }(kC || (kC = {}));
    class QC {
      constructor(CC, DC, lC, oC, aC) {
        if (this.type = CC, this.children = DC, this.positions = lC, this.length = oC, this.props = null, aC && aC.length) {
          this.props = Object.create(null);
          for (let [CC, DC] of aC) this.props["number" == typeof CC ? CC : CC.id] = DC
        }
      }
      toString() {
        let CC = KC.get(this);
        if (CC && !CC.overlay) return CC.tree.toString();
        let DC = "";
        for (let lC of this.children) {
          let CC = lC.toString();
          CC && (DC && (DC += ","), DC += CC)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (DC.length ? "(" + DC + ")" : "") : DC
      }
      cursor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new BC(this.topNode, CC)
      }
      cursorAt(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = cC.get(this) || this.topNode,
          oC = new BC(lC);
        return oC.moveTo(CC, DC), cC.set(this, oC._tree), oC
      }
      get topNode() {
        return new EC(this, 0, 0, null)
      }
      resolve(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = XC(cC.get(this) || this.topNode, CC, DC, !1);
        return cC.set(this, lC), lC
      }
      resolveInner(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = XC(hC.get(this) || this.topNode, CC, DC, !0);
        return hC.set(this, lC), lC
      }
      resolveStack(CC) {
        return function(CC, DC, lC) {
          let oC = CC.resolveInner(DC, lC),
            aC = null;
          for (let PC = oC instanceof EC ? oC : oC.context.parent; PC; PC = PC.parent)
            if (PC.index < 0) {
              let CC = PC.parent;
              (aC || (aC = [oC])).push(CC.resolve(DC, lC)), PC = CC
            } else {
              let CC = KC.get(PC.tree);
              if (CC && CC.overlay && CC.overlay[0].from <= DC && CC.overlay[CC.overlay.length - 1].to >= DC) {
                let AC = new EC(CC.tree, CC.overlay[0].from + PC.from, -1, PC);
                (aC || (aC = [oC])).push(XC(AC, DC, lC, !1))
              }
            } return aC ? jC(aC) : oC
        }(this, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(CC) {
        let {
          enter: DC,
          leave: lC,
          from: oC = 0,
          to: aC = this.length
        } = CC, PC = CC.mode || 0, AC = (PC & kC.IncludeAnonymous) > 0;
        for (let KC = this.cursor(PC | kC.IncludeAnonymous);;) {
          let CC = !1;
          if (KC.from <= aC && KC.to >= oC && (!AC && KC.type.isAnonymous || !1 !== DC(KC))) {
            if (KC.firstChild()) continue;
            CC = !0
          }
          for (; CC && lC && (AC || !KC.type.isAnonymous) && lC(KC), !KC.nextSibling();) {
            if (!KC.parent()) return;
            CC = !0
          }
        }
      }
      prop(CC) {
        return CC.perNode ? this.props ? this.props[CC.id] : void 0 : this.type.prop(CC)
      }
      get propValues() {
        let CC = [];
        if (this.props)
          for (let DC in this.props) CC.push([+DC, this.props[DC]]);
        return CC
      }
      balance() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : TC(vC.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((CC, DC, lC) => new QC(this.type, CC, DC, lC, this.propValues)), CC.makeTree || ((CC, DC, lC) => new QC(vC.none, CC, DC, lC)))
      }
      static build(CC) {
        return function(CC) {
          var DC;
          let {
            buffer: lC,
            nodeSet: aC,
            maxBufferLength: PC = oC,
            reused: KC = [],
            minRepeatType: LC = aC.types.length
          } = CC, vC = Array.isArray(lC) ? new rC(lC, lC.length) : lC, bC = aC.types, cC = 0, hC = 0;

          function kC(CC, DC, lC, oC, AC, QC) {
            let {
              id: rC,
              start: wC,
              end: uC,
              size: jC
            } = vC, SC = hC, BC = cC;
            if (jC < 0) {
              if (vC.next(), -1 == jC) {
                let DC = KC[rC];
                return lC.push(DC), void oC.push(wC - CC)
              }
              if (-3 == jC) return void(cC = rC);
              if (-4 == jC) return void(hC = rC);
              throw new RangeError(`Unrecognized record size: ${jC}`)
            }
            let sC, ZC, UC = bC[rC],
              dC = wC - CC;
            if (uC - wC <= PC && (ZC = xC(vC.pos - DC, AC))) {
              let DC = new Uint16Array(ZC.size - ZC.skip),
                lC = vC.pos - ZC.size,
                oC = DC.length;
              for (; vC.pos > lC;) oC = nC(ZC.start, DC, oC);
              sC = new yC(DC, uC - ZC.start, aC), dC = ZC.start - CC
            } else {
              let CC = vC.pos - jC;
              vC.next();
              let DC = [],
                lC = [],
                oC = rC >= LC ? rC : -1,
                aC = 0,
                AC = uC;
              for (; vC.pos > CC;) oC >= 0 && vC.id == oC && vC.size >= 0 ? (vC.end <= AC - PC && (RC(DC, lC, wC, aC, vC.end, AC, oC, SC, BC), aC = DC.length, AC = vC.end), vC.next()) : QC > 2500 ? iC(wC, CC, DC, lC) : kC(wC, CC, DC, lC, oC, QC + 1);
              if (oC >= 0 && aC > 0 && aC < DC.length && RC(DC, lC, wC, aC, wC, AC, oC, SC, BC), DC.reverse(), lC.reverse(), oC > -1 && aC > 0) {
                let CC = XC(UC, BC);
                sC = TC(UC, DC, lC, 0, DC.length, 0, uC - wC, CC, CC)
              } else sC = EC(UC, DC, lC, uC - wC, SC - uC, BC)
            }
            lC.push(sC), oC.push(dC)
          }

          function iC(CC, DC, lC, oC) {
            let AC = [],
              KC = 0,
              LC = -1;
            for (; vC.pos > DC;) {
              let {
                id: CC,
                start: DC,
                end: lC,
                size: oC
              } = vC;
              if (oC > 4) vC.next();
              else {
                if (LC > -1 && DC < LC) break;
                LC < 0 && (LC = lC - PC), AC.push(CC, DC, lC), KC++, vC.next()
              }
            }
            if (KC) {
              let DC = new Uint16Array(4 * KC),
                PC = AC[AC.length - 2];
              for (let CC = AC.length - 3, lC = 0; CC >= 0; CC -= 3) DC[lC++] = AC[CC], DC[lC++] = AC[CC + 1] - PC, DC[lC++] = AC[CC + 2] - PC, DC[lC++] = lC;
              lC.push(new yC(DC, AC[2] - PC, aC)), oC.push(PC - CC)
            }
          }

          function XC(CC, DC) {
            return (lC, oC, aC) => {
              let PC, KC, LC = 0,
                vC = lC.length - 1;
              if (vC >= 0 && (PC = lC[vC]) instanceof QC) {
                if (!vC && PC.type == CC && PC.length == aC) return PC;
                (KC = PC.prop(AC.lookAhead)) && (LC = oC[vC] + PC.length + KC)
              }
              return EC(CC, lC, oC, aC, LC, DC)
            }
          }

          function RC(CC, DC, lC, oC, PC, AC, KC, LC, vC) {
            let bC = [],
              cC = [];
            for (; CC.length > oC;) bC.push(CC.pop()), cC.push(DC.pop() + lC - PC);
            CC.push(EC(aC.types[KC], bC, cC, AC - PC, LC - AC, vC)), DC.push(PC - lC)
          }

          function EC(CC, DC, lC, oC, aC, PC, KC) {
            if (PC) {
              let CC = [AC.contextHash, PC];
              KC = KC ? [CC].concat(KC) : [CC]
            }
            if (aC > 25) {
              let CC = [AC.lookAhead, aC];
              KC = KC ? [CC].concat(KC) : [CC]
            }
            return new QC(CC, DC, lC, oC, KC)
          }

          function xC(CC, DC) {
            let lC = vC.fork(),
              oC = 0,
              aC = 0,
              AC = 0,
              KC = lC.end - PC,
              bC = {
                size: 0,
                start: 0,
                skip: 0
              };
            CC: for (let PC = lC.pos - CC; lC.pos > PC;) {
              let CC = lC.size;
              if (lC.id == DC && CC >= 0) {
                bC.size = oC, bC.start = aC, bC.skip = AC, AC += 4, oC += 4, lC.next();
                continue
              }
              let vC = lC.pos - CC;
              if (CC < 0 || vC < PC || lC.start < KC) break;
              let cC = lC.id >= LC ? 4 : 0,
                hC = lC.start;
              for (lC.next(); lC.pos > vC;) {
                if (lC.size < 0) {
                  if (-3 != lC.size && -4 != lC.size) break CC;
                  cC += 4
                } else lC.id >= LC && (cC += 4);
                lC.next()
              }
              aC = hC, oC += CC, AC += cC
            }
            return (DC < 0 || oC == CC) && (bC.size = oC, bC.start = aC, bC.skip = AC), bC.size > 4 ? bC : void 0
          }

          function nC(CC, DC, lC) {
            let {
              id: oC,
              start: aC,
              end: PC,
              size: AC
            } = vC;
            if (vC.next(), AC >= 0 && oC < LC) {
              let KC = lC;
              if (AC > 4) {
                let oC = vC.pos - (AC - 4);
                for (; vC.pos > oC;) lC = nC(CC, DC, lC)
              }
              DC[--lC] = KC, DC[--lC] = PC - CC, DC[--lC] = aC - CC, DC[--lC] = oC
            } else - 3 == AC ? cC = oC : -4 == AC && (hC = oC);
            return lC
          }
          let wC = [],
            uC = [];
          for (; vC.pos > 0;) kC(CC.start || 0, CC.bufferStart || 0, wC, uC, -1, 0);
          let jC = null !== (DC = CC.length) && void 0 !== DC ? DC : wC.length ? uC[0] + wC[0].length : 0;
          return new QC(bC[CC.topID], wC.reverse(), uC.reverse(), jC)
        }(CC)
      }
    }
    QC.empty = new QC(vC.none, [], [], 0);
    class rC {
      constructor(CC, DC) {
        this.buffer = CC, this.index = DC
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
        return new rC(this.buffer, this.index)
      }
    }
    class yC {
      constructor(CC, DC, lC) {
        this.buffer = CC, this.length = DC, this.set = lC
      }
      get type() {
        return vC.none
      }
      toString() {
        let CC = [];
        for (let DC = 0; DC < this.buffer.length;) CC.push(this.childString(DC)), DC = this.buffer[DC + 3];
        return CC.join(",")
      }
      childString(CC) {
        let DC = this.buffer[CC],
          lC = this.buffer[CC + 3],
          oC = this.set.types[DC],
          aC = oC.name;
        if (/\W/.test(aC) && !oC.isError && (aC = JSON.stringify(aC)), lC == (CC += 4)) return aC;
        let PC = [];
        for (; CC < lC;) PC.push(this.childString(CC)), CC = this.buffer[CC + 3];
        return aC + "(" + PC.join(",") + ")"
      }
      findChild(CC, DC, lC, oC, aC) {
        let {
          buffer: PC
        } = this, AC = -1;
        for (let KC = CC; KC != DC && !(iC(aC, oC, PC[KC + 1], PC[KC + 2]) && (AC = KC, lC > 0)); KC = PC[KC + 3]);
        return AC
      }
      slice(CC, DC, lC) {
        let oC = this.buffer,
          aC = new Uint16Array(DC - CC),
          PC = 0;
        for (let AC = CC, KC = 0; AC < DC;) {
          aC[KC++] = oC[AC++], aC[KC++] = oC[AC++] - lC;
          let DC = aC[KC++] = oC[AC++] - lC;
          aC[KC++] = oC[AC++] - CC, PC = Math.max(PC, DC)
        }
        return new yC(aC, PC, this.set)
      }
    }

    function iC(CC, DC, lC, oC) {
      switch (CC) {
        case -2:
          return lC < DC;
        case -1:
          return oC >= DC && lC < DC;
        case 0:
          return lC < DC && oC > DC;
        case 1:
          return lC <= DC && oC > DC;
        case 2:
          return oC > DC;
        case 4:
          return !0
      }
    }

    function XC(CC, DC, lC, oC) {
      for (var aC; CC.from == CC.to || (lC < 1 ? CC.from >= DC : CC.from > DC) || (lC > -1 ? CC.to <= DC : CC.to < DC);) {
        let DC = !oC && CC instanceof EC && CC.index < 0 ? null : CC.parent;
        if (!DC) return CC;
        CC = DC
      }
      let PC = oC ? 0 : kC.IgnoreOverlays;
      if (oC)
        for (let AC = CC, KC = AC.parent; KC; AC = KC, KC = AC.parent) AC instanceof EC && AC.index < 0 && (null === (aC = KC.enter(DC, lC, PC)) || void 0 === aC ? void 0 : aC.from) != AC.from && (CC = KC);
      for (;;) {
        let oC = CC.enter(DC, lC, PC);
        if (!oC) return CC;
        CC = oC
      }
    }
    class RC {
      cursor() {
        return new BC(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(CC) {
        let DC = xC(this, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return DC.length ? DC[0] : null
      }
      getChildren(CC) {
        return xC(this, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(CC) {
        return XC(this, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(CC) {
        return XC(this, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(CC) {
        return nC(this.parent, CC)
      }
      enterUnfinishedNodesBefore(CC) {
        let DC = this.childBefore(CC),
          lC = this;
        for (; DC;) {
          let CC = DC.lastChild;
          if (!CC || CC.to != DC.to) break;
          CC.type.isError && CC.from == CC.to ? (lC = DC, DC = CC.prevSibling) : DC = CC
        }
        return lC
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class EC extends RC {
      constructor(CC, DC, lC, oC) {
        super(), this._tree = CC, this.from = DC, this.index = lC, this._parent = oC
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
      nextChild(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let PC = this;;) {
          for (let {
              children: AC,
              positions: LC
            } = PC._tree, vC = DC > 0 ? AC.length : -1; CC != vC; CC += DC) {
            let vC, bC = AC[CC],
              cC = LC[CC] + PC.from;
            if (aC & kC.EnterBracketed && bC instanceof QC && (vC = KC.get(bC)) && !vC.overlay && vC.bracketed && lC >= cC && lC <= cC + bC.length || iC(oC, lC, cC, cC + bC.length))
              if (bC instanceof yC) {
                if (aC & kC.ExcludeBuffers) continue;
                let AC = bC.findChild(0, bC.buffer.length, DC, lC - cC, oC);
                if (AC > -1) return new uC(new wC(PC, bC, CC, cC), null, AC)
              } else if (aC & kC.IncludeAnonymous || !bC.type.isAnonymous || sC(bC)) {
              let AC;
              if (!(aC & kC.IgnoreMounts) && (AC = KC.get(bC)) && !AC.overlay) return new EC(AC.tree, cC, CC, PC);
              let LC = new EC(bC, cC, CC, PC);
              return aC & kC.IncludeAnonymous || !LC.type.isAnonymous ? LC : LC.nextChild(DC < 0 ? bC.children.length - 1 : 0, DC, lC, oC, aC)
            }
          }
          if (aC & kC.IncludeAnonymous || !PC.type.isAnonymous) return null;
          if (CC = PC.index >= 0 ? PC.index + DC : DC < 0 ? -1 : PC._parent._tree.children.length, PC = PC._parent, !PC) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(CC) {
        return this.nextChild(0, 1, CC, 2)
      }
      childBefore(CC) {
        return this.nextChild(this._tree.children.length - 1, -1, CC, -2)
      }
      prop(CC) {
        return this._tree.prop(CC)
      }
      enter(CC, DC) {
        let lC, oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(oC & kC.IgnoreOverlays) && (lC = KC.get(this._tree)) && lC.overlay) {
          let aC = CC - this.from,
            PC = oC & kC.EnterBracketed && lC.bracketed;
          for (let {
              from: CC,
              to: oC
            }
            of lC.overlay)
            if ((DC > 0 || PC ? CC <= aC : CC < aC) && (DC < 0 || PC ? oC >= aC : oC > aC)) return new EC(lC.tree, lC.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, CC, DC, oC)
      }
      nextSignificantParent() {
        let CC = this;
        for (; CC.type.isAnonymous && CC._parent;) CC = CC._parent;
        return CC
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

    function xC(CC, DC, lC, oC) {
      let aC = CC.cursor(),
        PC = [];
      if (!aC.firstChild()) return PC;
      if (null != lC)
        for (let AC = !1; !AC;)
          if (AC = aC.type.is(lC), !aC.nextSibling()) return PC;
      for (;;) {
        if (null != oC && aC.type.is(oC)) return PC;
        if (aC.type.is(DC) && PC.push(aC.node), !aC.nextSibling()) return null == oC ? PC : []
      }
    }

    function nC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DC.length - 1;
      for (let oC = CC; lC >= 0; oC = oC.parent) {
        if (!oC) return !1;
        if (!oC.type.isAnonymous) {
          if (DC[lC] && DC[lC] != oC.name) return !1;
          lC--
        }
      }
      return !0
    }
    class wC {
      constructor(CC, DC, lC, oC) {
        this.parent = CC, this.buffer = DC, this.index = lC, this.start = oC
      }
    }
    class uC extends RC {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(CC, DC, lC) {
        super(), this.context = CC, this._parent = DC, this.index = lC, this.type = CC.buffer.set.types[CC.buffer.buffer[lC]]
      }
      child(CC, DC, lC) {
        let {
          buffer: oC
        } = this.context, aC = oC.findChild(this.index + 4, oC.buffer[this.index + 3], CC, DC - this.context.start, lC);
        return aC < 0 ? null : new uC(this.context, this, aC)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(CC) {
        return this.child(1, CC, 2)
      }
      childBefore(CC) {
        return this.child(-1, CC, -2)
      }
      prop(CC) {
        return this.type.prop(CC)
      }
      enter(CC, DC) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & kC.ExcludeBuffers) return null;
        let {
          buffer: lC
        } = this.context, oC = lC.findChild(this.index + 4, lC.buffer[this.index + 3], DC > 0 ? 1 : -1, CC - this.context.start, DC);
        return oC < 0 ? null : new uC(this.context, this, oC)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(CC) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + CC, CC, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: CC
        } = this.context, DC = CC.buffer[this.index + 3];
        return DC < (this._parent ? CC.buffer[this._parent.index + 3] : CC.buffer.length) ? new uC(this.context, this._parent, DC) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: CC
        } = this.context, DC = this._parent ? this._parent.index + 4 : 0;
        return this.index == DC ? this.externalSibling(-1) : new uC(this.context, this._parent, CC.findChild(DC, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let CC = [],
          DC = [],
          {
            buffer: lC
          } = this.context,
          oC = this.index + 4,
          aC = lC.buffer[this.index + 3];
        if (aC > oC) {
          let PC = lC.buffer[this.index + 1];
          CC.push(lC.slice(oC, aC, PC)), DC.push(0)
        }
        return new QC(this.type, CC, DC, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function jC(CC) {
      if (!CC.length) return null;
      let DC = 0,
        lC = CC[0];
      for (let PC = 1; PC < CC.length; PC++) {
        let oC = CC[PC];
        (oC.from > lC.from || oC.to < lC.to) && (lC = oC, DC = PC)
      }
      let oC = lC instanceof EC && lC.index < 0 ? null : lC.parent,
        aC = CC.slice();
      return oC ? aC[DC] = oC : aC.splice(DC, 1), new SC(aC, lC)
    }
    class SC {
      constructor(CC, DC) {
        this.heads = CC, this.node = DC
      }
      get next() {
        return jC(this.heads)
      }
    }
    class BC {
      get name() {
        return this.type.name
      }
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = DC & ~kC.EnterBracketed, CC instanceof EC) this.yieldNode(CC);
        else {
          this._tree = CC.context.parent, this.buffer = CC.context;
          for (let DC = CC._parent; DC; DC = DC._parent) this.stack.unshift(DC.index);
          this.bufferNode = CC, this.yieldBuf(CC.index)
        }
      }
      yieldNode(CC) {
        return !!CC && (this._tree = CC, this.type = CC.type, this.from = CC.from, this.to = CC.to, !0)
      }
      yieldBuf(CC, DC) {
        this.index = CC;
        let {
          start: lC,
          buffer: oC
        } = this.buffer;
        return this.type = DC || oC.set.types[oC.buffer[CC]], this.from = lC + oC.buffer[CC + 1], this.to = lC + oC.buffer[CC + 2], !0
      }
      yield(CC) {
        return !!CC && (CC instanceof EC ? (this.buffer = null, this.yieldNode(CC)) : (this.buffer = CC.context, this.yieldBuf(CC.index, CC.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(CC, DC, lC) {
        if (!this.buffer) return this.yield(this._tree.nextChild(CC < 0 ? this._tree._tree.children.length - 1 : 0, CC, DC, lC, this.mode));
        let {
          buffer: oC
        } = this.buffer, aC = oC.findChild(this.index + 4, oC.buffer[this.index + 3], CC, DC - this.buffer.start, lC);
        return !(aC < 0) && (this.stack.push(this.index), this.yieldBuf(aC))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(CC) {
        return this.enterChild(1, CC, 2)
      }
      childBefore(CC) {
        return this.enterChild(-1, CC, -2)
      }
      enter(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(lC & kC.ExcludeBuffers) && this.enterChild(1, CC, DC) : this.yield(this._tree.enter(CC, DC, lC))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & kC.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let CC = this.mode & kC.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(CC)
      }
      sibling(CC) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + CC, CC, 0, 4, this.mode));
        let {
          buffer: DC
        } = this.buffer, lC = this.stack.length - 1;
        if (CC < 0) {
          let CC = lC < 0 ? 0 : this.stack[lC] + 4;
          if (this.index != CC) return this.yieldBuf(DC.findChild(CC, this.index, -1, 0, 4))
        } else {
          let CC = DC.buffer[this.index + 3];
          if (CC < (lC < 0 ? DC.buffer.length : DC.buffer[this.stack[lC] + 3])) return this.yieldBuf(CC)
        }
        return lC < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + CC, CC, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(CC) {
        let DC, lC, {
          buffer: oC
        } = this;
        if (oC) {
          if (CC > 0) {
            if (this.index < oC.buffer.buffer.length) return !1
          } else
            for (let CC = 0; CC < this.index; CC++)
              if (oC.buffer.buffer[CC + 3] < this.index) return !1;
          ({
            index: DC,
            parent: lC
          } = oC)
        } else({
          index: DC,
          _parent: lC
        } = this._tree);
        for (; lC;
          ({
            index: DC,
            _parent: lC
          } = lC))
          if (DC > -1)
            for (let oC = DC + CC, aC = CC < 0 ? -1 : lC._tree.children.length; oC != aC; oC += CC) {
              let CC = lC._tree.children[oC];
              if (this.mode & kC.IncludeAnonymous || CC instanceof yC || !CC.type.isAnonymous || sC(CC)) return !1
            }
        return !0
      }
      move(CC, DC) {
        if (DC && this.enterChild(CC, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(CC)) return !0;
          if (this.atLastNode(CC) || !this.parent()) return !1
        }
      }
      next() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, CC)
      }
      prev() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, CC)
      }
      moveTo(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (DC < 1 ? this.from >= CC : this.from > CC) || (DC > -1 ? this.to <= CC : this.to < CC)) && this.parent(););
        for (; this.enterChild(1, CC, DC););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let CC = this.bufferNode,
          DC = null,
          lC = 0;
        if (CC && CC.context == this.buffer) CC: for (let oC = this.index, aC = this.stack.length; aC >= 0;) {
          for (let PC = CC; PC; PC = PC._parent)
            if (PC.index == oC) {
              if (oC == this.index) return PC;
              DC = PC, lC = aC + 1;
              break CC
            } oC = this.stack[--aC]
        }
        for (let oC = lC; oC < this.stack.length; oC++) DC = new uC(this.buffer, DC, this.stack[oC]);
        return this.bufferNode = new uC(this.buffer, DC, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(CC, DC) {
        for (let lC = 0;;) {
          let oC = !1;
          if (this.type.isAnonymous || !1 !== CC(this)) {
            if (this.firstChild()) {
              lC++;
              continue
            }
            this.type.isAnonymous || (oC = !0)
          }
          for (;;) {
            if (oC && DC && DC(this), oC = this.type.isAnonymous, !lC) return;
            if (this.nextSibling()) break;
            this.parent(), lC--, oC = !0
          }
        }
      }
      matchContext(CC) {
        if (!this.buffer) return nC(this.node.parent, CC);
        let {
          buffer: DC
        } = this.buffer, {
          types: lC
        } = DC.set;
        for (let oC = CC.length - 1, aC = this.stack.length - 1; oC >= 0; aC--) {
          if (aC < 0) return nC(this._tree, CC, oC);
          let PC = lC[DC.buffer[this.stack[aC]]];
          if (!PC.isAnonymous) {
            if (CC[oC] && CC[oC] != PC.name) return !1;
            oC--
          }
        }
        return !0
      }
    }

    function sC(CC) {
      return CC.children.some((CC => CC instanceof yC || !CC.type.isAnonymous || sC(CC)))
    }
    const ZC = new WeakMap;

    function UC(CC, DC) {
      if (!CC.isAnonymous || DC instanceof yC || DC.type != CC) return 1;
      let lC = ZC.get(DC);
      if (null == lC) {
        lC = 1;
        for (let oC of DC.children) {
          if (oC.type != CC || !(oC instanceof QC)) {
            lC = 1;
            break
          }
          lC += UC(CC, oC)
        }
        ZC.set(DC, lC)
      }
      return lC
    }

    function TC(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
      let vC = 0;
      for (let kC = oC; kC < aC; kC++) vC += UC(CC, DC[kC]);
      let bC = Math.ceil(1.5 * vC / 8),
        cC = [],
        hC = [];
      return function DC(lC, oC, aC, AC, KC) {
        for (let vC = aC; vC < AC;) {
          let aC = vC,
            kC = oC[vC],
            QC = UC(CC, lC[vC]);
          for (vC++; vC < AC; vC++) {
            let DC = UC(CC, lC[vC]);
            if (QC + DC >= bC) break;
            QC += DC
          }
          if (vC == aC + 1) {
            if (QC > bC) {
              let CC = lC[aC];
              DC(CC.children, CC.positions, 0, CC.children.length, oC[aC] + KC);
              continue
            }
            cC.push(lC[aC])
          } else {
            let DC = oC[vC - 1] + lC[vC - 1].length - kC;
            cC.push(TC(CC, lC, oC, aC, vC, kC, DC, null, LC))
          }
          hC.push(kC + KC - PC)
        }
      }(DC, lC, oC, aC, 0), (KC || LC)(cC, hC, AC)
    }
    class dC {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(CC, DC, lC) {
        let oC = this.map.get(CC);
        oC || this.map.set(CC, oC = new Map), oC.set(DC, lC)
      }
      getBuffer(CC, DC) {
        let lC = this.map.get(CC);
        return lC && lC.get(DC)
      }
      set(CC, DC) {
        CC instanceof uC ? this.setBuffer(CC.context.buffer, CC.index, DC) : CC instanceof EC && this.map.set(CC.tree, DC)
      }
      get(CC) {
        return CC instanceof uC ? this.getBuffer(CC.context.buffer, CC.index) : CC instanceof EC ? this.map.get(CC.tree) : void 0
      }
      cursorSet(CC, DC) {
        CC.buffer ? this.setBuffer(CC.buffer.buffer, CC.index, DC) : this.map.set(CC.tree, DC)
      }
      cursorGet(CC) {
        return CC.buffer ? this.getBuffer(CC.buffer.buffer, CC.index) : this.map.get(CC.tree)
      }
    }
    class MC {
      constructor(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = CC, this.to = DC, this.tree = lC, this.offset = oC, this.open = (aC ? 1 : 0) | (PC ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = [new MC(0, CC.length, CC, 0, !1, lC)];
        for (let aC of DC) aC.to > CC.length && oC.push(aC);
        return oC
      }
      static applyChanges(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!DC.length) return CC;
        let oC = [],
          aC = 1,
          PC = CC.length ? CC[0] : null;
        for (let AC = 0, KC = 0, LC = 0;; AC++) {
          let vC = AC < DC.length ? DC[AC] : null,
            bC = vC ? vC.fromA : 1e9;
          if (bC - KC >= lC)
            for (; PC && PC.from < bC;) {
              let DC = PC;
              if (KC >= DC.from || bC <= DC.to || LC) {
                let CC = Math.max(DC.from, KC) - LC,
                  lC = Math.min(DC.to, bC) - LC;
                DC = CC >= lC ? null : new MC(CC, lC, DC.tree, DC.offset + LC, AC > 0, !!vC)
              }
              if (DC && oC.push(DC), PC.to > bC) break;
              PC = aC < CC.length ? CC[aC++] : null
            }
          if (!vC) break;
          KC = vC.toA, LC = vC.toA - vC.toB
        }
        return oC
      }
    }
    class IC {
      startParse(CC, DC, lC) {
        return "string" == typeof CC && (CC = new eC(CC)), lC = lC ? lC.length ? lC.map((CC => new PC(CC.from, CC.to))) : [new PC(0, 0)] : [new PC(0, CC.length)], this.createParse(CC, DC || [], lC)
      }
      parse(CC, DC, lC) {
        let oC = this.startParse(CC, DC, lC);
        for (;;) {
          let CC = oC.advance();
          if (CC) return CC
        }
      }
    }
    class eC {
      constructor(CC) {
        this.string = CC
      }
      get length() {
        return this.string.length
      }
      chunk(CC) {
        return this.string.slice(CC)
      }
      get lineChunks() {
        return !1
      }
      read(CC, DC) {
        return this.string.slice(CC, DC)
      }
    }
    new AC({
      perNode: !0
    })
  },
  54227: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => hC,
      g: () => LC,
      k: () => cC,
      m: () => ZC
    });
    var oC = lC(54221);
    let aC = 0;
    class PC {
      constructor(CC, DC, lC, oC) {
        this.name = CC, this.set = DC, this.base = lC, this.modified = oC, this.id = aC++
      }
      toString() {
        let {
          name: CC
        } = this;
        for (let DC of this.modified) DC.name && (CC = `${DC.name}(${CC})`);
        return CC
      }
      static define(CC, DC) {
        let lC = "string" == typeof CC ? CC : "?";
        if (CC instanceof PC && (DC = CC), null === DC || void 0 === DC ? void 0 : DC.base) throw new Error("Can not derive from a modified tag");
        let oC = new PC(lC, [], null, []);
        if (oC.set.push(oC), DC)
          for (let aC of DC.set) oC.set.push(aC);
        return oC
      }
      static defineModifier(CC) {
        let DC = new KC(CC);
        return CC => CC.modified.indexOf(DC) > -1 ? CC : KC.get(CC.base || CC, CC.modified.concat(DC).sort(((CC, DC) => CC.id - DC.id)))
      }
    }
    let AC = 0;
    class KC {
      constructor(CC) {
        this.name = CC, this.instances = [], this.id = AC++
      }
      static get(CC, DC) {
        if (!DC.length) return CC;
        let lC = DC[0].instances.find((lC => {
          return lC.base == CC && (oC = DC, aC = lC.modified, oC.length == aC.length && oC.every(((CC, DC) => CC == aC[DC])));
          var oC, aC
        }));
        if (lC) return lC;
        let oC = [],
          aC = new PC(CC.name, oC, CC, DC);
        for (let PC of DC) PC.instances.push(aC);
        let AC = function(CC) {
          let DC = [
            []
          ];
          for (let lC = 0; lC < CC.length; lC++)
            for (let oC = 0, aC = DC.length; oC < aC; oC++) DC.push(DC[oC].concat(CC[lC]));
          return DC.sort(((CC, DC) => DC.length - CC.length))
        }(DC);
        for (let PC of CC.set)
          if (!PC.modified.length)
            for (let CC of AC) oC.push(KC.get(PC, CC));
        return aC
      }
    }

    function LC(CC) {
      let DC = Object.create(null);
      for (let lC in CC) {
        let oC = CC[lC];
        Array.isArray(oC) || (oC = [oC]);
        for (let CC of lC.split(" "))
          if (CC) {
            let lC = [],
              aC = 2,
              PC = CC;
            for (let DC = 0;;) {
              if ("..." == PC && DC > 0 && DC + 3 == CC.length) {
                aC = 1;
                break
              }
              let oC = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(PC);
              if (!oC) throw new RangeError("Invalid path: " + CC);
              if (lC.push("*" == oC[0] ? "" : '"' == oC[0][0] ? JSON.parse(oC[0]) : oC[0]), DC += oC[0].length, DC == CC.length) break;
              let AC = CC[DC++];
              if (DC == CC.length && "!" == AC) {
                aC = 0;
                break
              }
              if ("/" != AC) throw new RangeError("Invalid path: " + CC);
              PC = CC.slice(DC)
            }
            let AC = lC.length - 1,
              KC = lC[AC];
            if (!KC) throw new RangeError("Invalid path: " + CC);
            let LC = new bC(oC, aC, AC > 0 ? lC.slice(0, AC) : null);
            DC[KC] = LC.sort(DC[KC])
          }
      }
      return vC.add(DC)
    }
    const vC = new oC.j({
      combine(CC, DC) {
        let lC, oC, aC;
        for (; CC || DC;) {
          if (!CC || DC && CC.depth >= DC.depth ? (aC = DC, DC = DC.next) : (aC = CC, CC = CC.next), lC && lC.mode == aC.mode && !aC.context && !lC.context) continue;
          let PC = new bC(aC.tags, aC.mode, aC.context);
          lC ? lC.next = PC : oC = PC, lC = PC
        }
        return oC
      }
    });
    class bC {
      constructor(CC, DC, lC, oC) {
        this.tags = CC, this.mode = DC, this.context = lC, this.next = oC
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(CC) {
        return !CC || CC.depth < this.depth ? (this.next = CC, this) : (CC.next = this.sort(CC.next), CC)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function cC(CC, DC) {
      let lC = Object.create(null);
      for (let PC of CC)
        if (Array.isArray(PC.tag))
          for (let CC of PC.tag) lC[CC.id] = PC.class;
        else lC[PC.tag.id] = PC.class;
      let {
        scope: oC,
        all: aC = null
      } = DC || {};
      return {
        style: CC => {
          let DC = aC;
          for (let oC of CC)
            for (let CC of oC.set) {
              let oC = lC[CC.id];
              if (oC) {
                DC = DC ? DC + " " + oC : oC;
                break
              }
            }
          return DC
        },
        scope: oC
      }
    }

    function hC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CC.length,
        PC = new kC(oC, Array.isArray(DC) ? DC : [DC], lC);
      PC.highlightRange(CC.cursor(), oC, aC, "", PC.highlighters), PC.flush(aC)
    }
    bC.empty = new bC([], 2, null);
    class kC {
      constructor(CC, DC, lC) {
        this.at = CC, this.highlighters = DC, this.span = lC, this.class = ""
      }
      startSpan(CC, DC) {
        DC != this.class && (this.flush(CC), CC > this.at && (this.at = CC), this.class = DC)
      }
      flush(CC) {
        CC > this.at && this.class && this.span(this.at, CC, this.class)
      }
      highlightRange(CC, DC, lC, aC, PC) {
        let {
          type: AC,
          from: KC,
          to: LC
        } = CC;
        if (KC >= lC || LC <= DC) return;
        AC.isTop && (PC = this.highlighters.filter((CC => !CC.scope || CC.scope(AC))));
        let cC = aC,
          hC = function(CC) {
            let DC = CC.type.prop(vC);
            for (; DC && DC.context && !CC.matchContext(DC.context);) DC = DC.next;
            return DC || null
          }(CC) || bC.empty,
          kC = function(CC, DC) {
            let lC = null;
            for (let oC of CC) {
              let CC = oC.style(DC);
              CC && (lC = lC ? lC + " " + CC : CC)
            }
            return lC
          }(PC, hC.tags);
        if (kC && (cC && (cC += " "), cC += kC, 1 == hC.mode && (aC += (aC ? " " : "") + kC)), this.startSpan(Math.max(DC, KC), cC), hC.opaque) return;
        let QC = CC.tree && CC.tree.prop(oC.j.mounted);
        if (QC && QC.overlay) {
          let oC = CC.node.enter(QC.overlay[0].from + KC, 1),
            AC = this.highlighters.filter((CC => !CC.scope || CC.scope(QC.tree.type))),
            vC = CC.firstChild();
          for (let bC = 0, hC = KC;; bC++) {
            let kC = bC < QC.overlay.length ? QC.overlay[bC] : null,
              rC = kC ? kC.from + KC : LC,
              yC = Math.max(DC, hC),
              iC = Math.min(lC, rC);
            if (yC < iC && vC)
              for (; CC.from < iC && (this.highlightRange(CC, yC, iC, aC, PC), this.startSpan(Math.min(iC, CC.to), cC), !(CC.to >= rC) && CC.nextSibling()););
            if (!kC || rC > lC) break;
            hC = kC.to + KC, hC > DC && (this.highlightRange(oC.cursor(), Math.max(DC, kC.from + KC), Math.min(lC, hC), "", AC), this.startSpan(Math.min(lC, hC), cC))
          }
          vC && CC.parent()
        } else if (CC.firstChild()) {
          QC && (aC = "");
          do {
            if (!(CC.to <= DC)) {
              if (CC.from >= lC) break;
              this.highlightRange(CC, DC, lC, aC, PC), this.startSpan(Math.min(lC, CC.to), cC)
            }
          } while (CC.nextSibling());
          CC.parent()
        }
      }
    }
    const QC = PC.define,
      rC = QC(),
      yC = QC(),
      iC = QC(yC),
      XC = QC(yC),
      RC = QC(),
      EC = QC(RC),
      xC = QC(RC),
      nC = QC(),
      wC = QC(nC),
      uC = QC(),
      jC = QC(),
      SC = QC(),
      BC = QC(SC),
      sC = QC(),
      ZC = {
        comment: rC,
        lineComment: QC(rC),
        blockComment: QC(rC),
        docComment: QC(rC),
        name: yC,
        variableName: QC(yC),
        typeName: iC,
        tagName: QC(iC),
        propertyName: XC,
        attributeName: QC(XC),
        className: QC(yC),
        labelName: QC(yC),
        namespace: QC(yC),
        macroName: QC(yC),
        literal: RC,
        string: EC,
        docString: QC(EC),
        character: QC(EC),
        attributeValue: QC(EC),
        number: xC,
        integer: QC(xC),
        float: QC(xC),
        bool: QC(RC),
        regexp: QC(RC),
        escape: QC(RC),
        color: QC(RC),
        url: QC(RC),
        keyword: uC,
        self: QC(uC),
        null: QC(uC),
        atom: QC(uC),
        unit: QC(uC),
        modifier: QC(uC),
        operatorKeyword: QC(uC),
        controlKeyword: QC(uC),
        definitionKeyword: QC(uC),
        moduleKeyword: QC(uC),
        operator: jC,
        derefOperator: QC(jC),
        arithmeticOperator: QC(jC),
        logicOperator: QC(jC),
        bitwiseOperator: QC(jC),
        compareOperator: QC(jC),
        updateOperator: QC(jC),
        definitionOperator: QC(jC),
        typeOperator: QC(jC),
        controlOperator: QC(jC),
        punctuation: SC,
        separator: QC(SC),
        bracket: BC,
        angleBracket: QC(BC),
        squareBracket: QC(BC),
        paren: QC(BC),
        brace: QC(BC),
        content: nC,
        heading: wC,
        heading1: QC(wC),
        heading2: QC(wC),
        heading3: QC(wC),
        heading4: QC(wC),
        heading5: QC(wC),
        heading6: QC(wC),
        contentSeparator: QC(nC),
        list: QC(nC),
        quote: QC(nC),
        emphasis: QC(nC),
        strong: QC(nC),
        link: QC(nC),
        monospace: QC(nC),
        strikethrough: QC(nC),
        inserted: QC(),
        deleted: QC(),
        changed: QC(),
        invalid: QC(),
        meta: sC,
        documentMeta: QC(sC),
        annotation: QC(sC),
        processingInstruction: QC(sC),
        definition: PC.defineModifier("definition"),
        constant: PC.defineModifier("constant"),
        function: PC.defineModifier("function"),
        standard: PC.defineModifier("standard"),
        local: PC.defineModifier("local"),
        special: PC.defineModifier("special")
      };
    for (let UC in ZC) {
      let CC = ZC[UC];
      CC instanceof PC && (CC.name = UC)
    }
    cC([{
      tag: ZC.link,
      class: "tok-link"
    }, {
      tag: ZC.heading,
      class: "tok-heading"
    }, {
      tag: ZC.emphasis,
      class: "tok-emphasis"
    }, {
      tag: ZC.strong,
      class: "tok-strong"
    }, {
      tag: ZC.keyword,
      class: "tok-keyword"
    }, {
      tag: ZC.atom,
      class: "tok-atom"
    }, {
      tag: ZC.bool,
      class: "tok-bool"
    }, {
      tag: ZC.url,
      class: "tok-url"
    }, {
      tag: ZC.labelName,
      class: "tok-labelName"
    }, {
      tag: ZC.inserted,
      class: "tok-inserted"
    }, {
      tag: ZC.deleted,
      class: "tok-deleted"
    }, {
      tag: ZC.literal,
      class: "tok-literal"
    }, {
      tag: ZC.string,
      class: "tok-string"
    }, {
      tag: ZC.number,
      class: "tok-number"
    }, {
      tag: [ZC.regexp, ZC.escape, ZC.special(ZC.string)],
      class: "tok-string2"
    }, {
      tag: ZC.variableName,
      class: "tok-variableName"
    }, {
      tag: ZC.local(ZC.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: ZC.definition(ZC.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: ZC.special(ZC.variableName),
      class: "tok-variableName2"
    }, {
      tag: ZC.definition(ZC.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: ZC.typeName,
      class: "tok-typeName"
    }, {
      tag: ZC.namespace,
      class: "tok-namespace"
    }, {
      tag: ZC.className,
      class: "tok-className"
    }, {
      tag: ZC.macroName,
      class: "tok-macroName"
    }, {
      tag: ZC.propertyName,
      class: "tok-propertyName"
    }, {
      tag: ZC.operator,
      class: "tok-operator"
    }, {
      tag: ZC.comment,
      class: "tok-comment"
    }, {
      tag: ZC.meta,
      class: "tok-meta"
    }, {
      tag: ZC.invalid,
      class: "tok-invalid"
    }, {
      tag: ZC.punctuation,
      class: "tok-punctuation"
    }])
  },
  54239: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC.j,
      f: () => AC.u,
      h: () => AC.D,
      j: () => AC.G,
      m: () => KC.q,
      q: () => wl,
      t: () => KC.U,
      w: () => KC.kb
    });
    var oC = lC(1636),
      aC = lC(1631),
      PC = lC(81),
      AC = lC(54195),
      KC = lC(54200),
      LC = lC(54214),
      vC = lC(54221);

    function bC(CC, DC) {
      return lC => {
        let {
          state: oC,
          dispatch: aC
        } = lC;
        if (oC.readOnly) return !1;
        let PC = CC(DC, oC);
        return !!PC && (aC(oC.update(PC)), !0)
      }
    }
    const cC = bC(iC, 0),
      hC = bC(yC, 0),
      kC = bC(((CC, DC) => yC(CC, DC, function(CC) {
        let DC = [];
        for (let lC of CC.selection.Ey) {
          let oC = CC.doc.lineAt(lC.from),
            aC = lC.to <= oC.to ? oC : CC.doc.lineAt(lC.to);
          aC.from > oC.from && aC.from == lC.to && (aC = lC.to == oC.to + 1 ? oC : CC.doc.lineAt(lC.to - 1));
          let PC = DC.length - 1;
          PC >= 0 && DC[PC].to > oC.from ? DC[PC].to = aC.to : DC.push({
            from: oC.from + /^\s*/.exec(oC.text)[0].length,
            to: aC.to
          })
        }
        return DC
      }(DC))), 0);

    function QC(CC, DC) {
      let lC = CC.languageDataAt("commentTokens", DC, 1);
      return lC.length ? lC[0] : {}
    }
    const rC = 50;

    function yC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DC.selection.Ey,
        oC = lC.map((CC => QC(DC, CC.from).block));
      if (!oC.every((CC => CC))) return null;
      let aC = lC.map(((CC, lC) => function(CC, DC, lC, oC) {
        let aC, PC, {
            open: AC,
            close: KC
          } = DC,
          LC = CC.sliceDoc(lC - rC, lC),
          vC = CC.sliceDoc(oC, oC + rC),
          bC = /\s*$/.exec(LC)[0].length,
          cC = /^\s*/.exec(vC)[0].length,
          hC = LC.length - bC;
        if (LC.slice(hC - AC.length, hC) == AC && vC.slice(cC, cC + KC.length) == KC) return {
          open: {
            pos: lC - bC,
            margin: bC && 1
          },
          close: {
            pos: oC + cC,
            margin: cC && 1
          }
        };
        oC - lC <= 2 * rC ? aC = PC = CC.sliceDoc(lC, oC) : (aC = CC.sliceDoc(lC, lC + rC), PC = CC.sliceDoc(oC - rC, oC));
        let kC = /^\s*/.exec(aC)[0].length,
          QC = /\s*$/.exec(PC)[0].length,
          yC = PC.length - QC - KC.length;
        return aC.slice(kC, kC + AC.length) == AC && PC.slice(yC, yC + KC.length) == KC ? {
          open: {
            pos: lC + kC + AC.length,
            margin: /\s/.test(aC.charAt(kC + AC.length)) ? 1 : 0
          },
          close: {
            pos: oC - QC - KC.length,
            margin: /\s/.test(PC.charAt(yC - 1)) ? 1 : 0
          }
        } : null
      }(DC, oC[lC], CC.from, CC.to)));
      if (2 != CC && !aC.every((CC => CC))) return {
        changes: DC.changes(lC.map(((CC, DC) => aC[DC] ? [] : [{
          from: CC.from,
          insert: oC[DC].open + " "
        }, {
          from: CC.to,
          insert: " " + oC[DC].close
        }])))
      };
      if (1 != CC && aC.some((CC => CC))) {
        let CC = [];
        for (let DC, lC = 0; lC < aC.length; lC++)
          if (DC = aC[lC]) {
            let aC = oC[lC],
              {
                open: PC,
                close: AC
              } = DC;
            CC.push({
              from: PC.pos - aC.open.length,
              to: PC.pos + PC.margin
            }, {
              from: AC.pos - AC.margin,
              to: AC.pos + aC.close.length
            })
          } return {
          changes: CC
        }
      }
      return null
    }

    function iC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DC.selection.Ey,
        oC = [],
        aC = -1;
      CC: for (let {
          from: PC,
          to: AC
        }
        of lC) {
        let CC, lC = oC.length,
          KC = 1e9;
        for (let LC = PC; LC <= AC;) {
          let lC = DC.doc.lineAt(LC);
          if (void 0 == CC && (CC = QC(DC, lC.from).line, !CC)) continue CC;
          if (lC.from > aC && (PC == AC || AC > lC.from)) {
            aC = lC.from;
            let DC = /^\s*/.exec(lC.text)[0].length,
              PC = DC == lC.length,
              AC = lC.text.slice(DC, DC + CC.length) == CC ? DC : -1;
            DC < lC.text.length && DC < KC && (KC = DC), oC.push({
              line: lC,
              comment: AC,
              token: CC,
              indent: DC,
              empty: PC,
              single: !1
            })
          }
          LC = lC.to + 1
        }
        if (KC < 1e9)
          for (let DC = lC; DC < oC.length; DC++) oC[DC].indent < oC[DC].line.text.length && (oC[DC].indent = KC);
        oC.length == lC + 1 && (oC[lC].single = !0)
      }
      if (2 != CC && oC.some((CC => CC.comment < 0 && (!CC.empty || CC.single)))) {
        let CC = [];
        for (let {
            line: DC,
            token: aC,
            indent: PC,
            empty: AC,
            single: KC
          }
          of oC) !KC && AC || CC.push({
          from: DC.from + PC,
          insert: aC + " "
        });
        let lC = DC.changes(CC);
        return {
          changes: lC,
          selection: DC.selection.map(lC, 1)
        }
      }
      if (1 != CC && oC.some((CC => CC.comment >= 0))) {
        let CC = [];
        for (let {
            line: DC,
            comment: lC,
            token: aC
          }
          of oC)
          if (lC >= 0) {
            let oC = DC.from + lC,
              PC = oC + aC.length;
            " " == DC.text[PC - DC.from] && PC++, CC.push({
              from: oC,
              to: PC
            })
          } return {
          changes: CC
        }
      }
      return null
    }
    const XC = AC.c.define(),
      RC = AC.c.define(),
      EC = AC.n.define(),
      xC = AC.n.define({
        combine: CC => (0, AC.T)(CC, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (CC, DC) => DC
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (CC, DC) => (lC, oC) => CC(lC, oC) || DC(lC, oC)
        })
      }),
      nC = AC.G.define({
        create: () => FC.empty,
        update(CC, DC) {
          let lC = DC.state.facet(xC),
            oC = DC.annotation(XC);
          if (oC) {
            let aC = sC.fromTransaction(DC, oC.selection),
              PC = oC.side,
              AC = 0 == PC ? CC.undone : CC.done;
            return AC = aC ? ZC(AC, AC.length, lC.minDepth, aC) : MC(AC, DC.startState.selection), new FC(0 == PC ? oC.rest : AC, 0 == PC ? AC : oC.rest)
          }
          let aC = DC.annotation(RC);
          if ("full" != aC && "before" != aC || (CC = CC.isolate()), !1 === DC.annotation(AC.M.addToHistory)) return DC.changes.empty ? CC : CC.addMapping(DC.changes.desc);
          let PC = sC.fromTransaction(DC),
            KC = DC.annotation(AC.M.time),
            LC = DC.annotation(AC.M.userEvent);
          return PC ? CC = CC.addChanges(PC, KC, LC, lC, DC) : DC.selection && (CC = CC.addSelection(DC.startState.selection, KC, LC, lC.newGroupDelay)), "full" != aC && "after" != aC || (CC = CC.isolate()), CC
        },
        toJSON: CC => ({
          done: CC.done.map((CC => CC.toJSON())),
          undone: CC.undone.map((CC => CC.toJSON()))
        }),
        fromJSON: CC => new FC(CC.done.map(sC.fromJSON), CC.undone.map(sC.fromJSON))
      });

    function wC(CC, DC) {
      return function(lC) {
        let {
          state: oC,
          dispatch: aC
        } = lC;
        if (!DC && oC.readOnly) return !1;
        let PC = oC.field(nC, !1);
        if (!PC) return !1;
        let AC = PC.pop(CC, oC, DC);
        return !!AC && (aC(AC), !0)
      }
    }
    const uC = wC(0, !1),
      jC = wC(1, !1),
      SC = wC(0, !0),
      BC = wC(1, !0);
    class sC {
      constructor(CC, DC, lC, oC, aC) {
        this.changes = CC, this.effects = DC, this.mapped = lC, this.startSelection = oC, this.selectionsAfter = aC
      }
      setSelAfter(CC) {
        return new sC(this.changes, this.effects, this.mapped, this.startSelection, CC)
      }
      toJSON() {
        var CC, DC, lC;
        return {
          changes: null === (CC = this.changes) || void 0 === CC ? void 0 : CC.toJSON(),
          mapped: null === (DC = this.mapped) || void 0 === DC ? void 0 : DC.toJSON(),
          startSelection: null === (lC = this.startSelection) || void 0 === lC ? void 0 : lC.toJSON(),
          selectionsAfter: this.selectionsAfter.map((CC => CC.toJSON()))
        }
      }
      static fromJSON(CC) {
        return new sC(CC.changes && AC.ChangeSet.fromJSON(CC.changes), [], CC.mapped && AC.e.fromJSON(CC.mapped), CC.startSelection && AC.j.fromJSON(CC.startSelection), CC.selectionsAfter.map(AC.j.fromJSON))
      }
      static fromTransaction(CC, DC) {
        let lC = TC;
        for (let oC of CC.startState.facet(EC)) {
          let DC = oC(CC);
          DC.length && (lC = lC.concat(DC))
        }
        return !lC.length && CC.changes.empty ? null : new sC(CC.changes.invert(CC.startState.doc), lC, void 0, DC || CC.startState.selection, TC)
      }
      static selection(CC) {
        return new sC(void 0, TC, void 0, void 0, CC)
      }
    }

    function ZC(CC, DC, lC, oC) {
      let aC = DC + 1 > lC + 20 ? DC - lC - 1 : 0,
        PC = CC.slice(aC, DC);
      return PC.push(oC), PC
    }

    function UC(CC, DC) {
      return CC.length ? DC.length ? CC.concat(DC) : CC : DC
    }
    const TC = [],
      dC = 200;

    function MC(CC, DC) {
      if (CC.length) {
        let lC = CC[CC.length - 1],
          oC = lC.selectionsAfter.slice(Math.max(0, lC.selectionsAfter.length - dC));
        return oC.length && oC[oC.length - 1].eq(DC) ? CC : (oC.push(DC), ZC(CC, CC.length - 1, 1e9, lC.setSelAfter(oC)))
      }
      return [sC.selection([DC])]
    }

    function IC(CC) {
      let DC = CC[CC.length - 1],
        lC = CC.slice();
      return lC[CC.length - 1] = DC.setSelAfter(DC.selectionsAfter.slice(0, DC.selectionsAfter.length - 1)), lC
    }

    function eC(CC, DC) {
      if (!CC.length) return CC;
      let lC = CC.length,
        oC = TC;
      for (; lC;) {
        let aC = qC(CC[lC - 1], DC, oC);
        if (aC.changes && !aC.changes.empty || aC.effects.length) {
          let DC = CC.slice(0, lC);
          return DC[lC - 1] = aC, DC
        }
        DC = aC.mapped, lC--, oC = aC.selectionsAfter
      }
      return oC.length ? [sC.selection(oC)] : TC
    }

    function qC(CC, DC, lC) {
      let oC = UC(CC.selectionsAfter.length ? CC.selectionsAfter.map((CC => CC.map(DC))) : TC, lC);
      if (!CC.changes) return sC.selection(oC);
      let aC = CC.changes.map(DC),
        PC = DC.mapDesc(CC.changes, !0),
        KC = CC.mapped ? CC.mapped.composeDesc(PC) : PC;
      return new sC(aC, AC.D.mapEffects(CC.effects, DC), KC, CC.startSelection.map(PC), oC)
    }
    const tC = /^(input\.type|delete)($|\.)/;
    class FC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = CC, this.undone = DC, this.prevTime = lC, this.prevUserEvent = oC
      }
      isolate() {
        return this.prevTime ? new FC(this.done, this.undone) : this
      }
      addChanges(CC, DC, lC, oC, aC) {
        let PC = this.done,
          KC = PC[PC.length - 1];
        return PC = KC && KC.changes && !KC.changes.empty && CC.changes && (!lC || tC.test(lC)) && (!KC.selectionsAfter.length && DC - this.prevTime < oC.newGroupDelay && oC.joinToEvent(aC, function(CC, DC) {
          let lC = [],
            oC = !1;
          return CC.iterChangedRanges(((CC, DC) => lC.push(CC, DC))), DC.iterChangedRanges(((CC, DC, aC, PC) => {
            for (let AC = 0; AC < lC.length;) {
              let CC = lC[AC++],
                DC = lC[AC++];
              PC >= CC && aC <= DC && (oC = !0)
            }
          })), oC
        }(KC.changes, CC.changes)) || "input.type.compose" == lC) ? ZC(PC, PC.length - 1, oC.minDepth, new sC(CC.changes.compose(KC.changes), UC(AC.D.mapEffects(CC.effects, KC.changes), KC.effects), KC.mapped, KC.startSelection, TC)) : ZC(PC, PC.length, oC.minDepth, CC), new FC(PC, TC, DC, lC)
      }
      addSelection(CC, DC, lC, oC) {
        let aC = this.done.length ? this.done[this.done.length - 1].selectionsAfter : TC;
        return aC.length > 0 && DC - this.prevTime < oC && lC == this.prevUserEvent && lC && /^select($|\.)/.test(lC) && (PC = aC[aC.length - 1], AC = CC, PC.Ey.length == AC.Ey.length && 0 === PC.Ey.filter(((CC, DC) => CC.empty != AC.Ey[DC].empty)).length) ? this : new FC(MC(this.done, CC), this.undone, DC, lC);
        var PC, AC
      }
      addMapping(CC) {
        return new FC(eC(this.done, CC), eC(this.undone, CC), this.prevTime, this.prevUserEvent)
      }
      pop(CC, DC, lC) {
        let oC = 0 == CC ? this.done : this.undone;
        if (0 == oC.length) return null;
        let aC = oC[oC.length - 1],
          PC = aC.selectionsAfter[0] || (aC.startSelection ? aC.startSelection.map(aC.changes.invertedDesc, 1) : DC.selection);
        if (lC && aC.selectionsAfter.length) return DC.update({
          selection: aC.selectionsAfter[aC.selectionsAfter.length - 1],
          annotations: XC.of({
            side: CC,
            rest: IC(oC),
            selection: PC
          }),
          userEvent: 0 == CC ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (aC.changes) {
          let lC = 1 == oC.length ? TC : oC.slice(0, oC.length - 1);
          return aC.mapped && (lC = eC(lC, aC.mapped)), DC.update({
            changes: aC.changes,
            selection: aC.startSelection,
            effects: aC.effects,
            annotations: XC.of({
              side: CC,
              rest: lC,
              selection: PC
            }),
            filter: !1,
            userEvent: 0 == CC ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    FC.empty = new FC(TC, TC);
    const JC = [{
      key: "Mod-z",
      run: uC,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: jC,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: jC,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: SC,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: BC,
      preventDefault: !0
    }];

    function OC(CC, DC) {
      return AC.j.create(CC.Ey.map(DC), CC.mainIndex)
    }

    function VC(CC, DC) {
      return CC.update({
        selection: DC,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function HC(CC, DC) {
      let {
        state: lC,
        dispatch: oC
      } = CC, aC = OC(lC.selection, DC);
      return !aC.eq(lC.selection, !0) && (oC(VC(lC, aC)), !0)
    }

    function WC(CC, DC) {
      return AC.j.cursor(DC ? CC.to : CC.from)
    }

    function mC(CC, DC) {
      return HC(CC, (lC => lC.empty ? CC.moveByChar(lC, DC) : WC(lC, DC)))
    }

    function fC(CC) {
      return CC.textDirectionAt(CC.state.selection.main.head) == KC.h.LTR
    }
    const GC = CC => mC(CC, !fC(CC)),
      gC = CC => mC(CC, fC(CC));

    function zC(CC, DC) {
      return HC(CC, (lC => lC.empty ? CC.moveByGroup(lC, DC) : WC(lC, DC)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function YC(CC, DC, lC) {
      if (DC.type.prop(lC)) return !0;
      let oC = DC.to - DC.from;
      return oC && (oC > 2 || /[^\s,.;:]/.test(CC.sliceDoc(DC.from, DC.to))) || DC.firstChild
    }

    function NC(CC, DC, lC) {
      let oC, aC, PC = (0, LC.jb)(CC).resolveInner(DC.head),
        KC = lC ? vC.j.closedBy : vC.j.openedBy;
      for (let AC = DC.head;;) {
        let DC = lC ? PC.childAfter(AC) : PC.childBefore(AC);
        if (!DC) break;
        YC(CC, DC, KC) ? PC = DC : AC = lC ? DC.to : DC.from
      }
      return aC = PC.type.prop(KC) && (oC = lC ? (0, LC.$)(CC, PC.from, 1) : (0, LC.$)(CC, PC.to, -1)) && oC.matched ? lC ? oC.end.to : oC.end.from : lC ? PC.to : PC.from, AC.j.cursor(aC, lC ? -1 : 1)
    }

    function pC(CC, DC) {
      return HC(CC, (lC => {
        if (!lC.empty) return WC(lC, DC);
        let oC = CC.moveVertically(lC, DC);
        return oC.head != lC.head ? oC : CC.moveToLineBoundary(lC, DC)
      }))
    }
    const CD = CC => pC(CC, !1),
      DD = CC => pC(CC, !0);

    function lD(CC) {
      let DC, lC = CC.scrollDOM.clientHeight < CC.scrollDOM.scrollHeight - 2,
        oC = 0,
        aC = 0;
      if (lC) {
        for (let DC of CC.state.facet(KC.j.scrollMargins)) {
          let lC = DC(CC);
          (null === lC || void 0 === lC ? void 0 : lC.top) && (oC = Math.max(null === lC || void 0 === lC ? void 0 : lC.top, oC)), (null === lC || void 0 === lC ? void 0 : lC.bottom) && (aC = Math.max(null === lC || void 0 === lC ? void 0 : lC.bottom, aC))
        }
        DC = CC.scrollDOM.clientHeight - oC - aC
      } else DC = (CC.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: oC,
        marginBottom: aC,
        selfScroll: lC,
        height: Math.max(CC.defaultLineHeight, DC - 5)
      }
    }

    function oD(CC, DC) {
      let lC, oC = lD(CC),
        {
          state: aC
        } = CC,
        PC = OC(aC.selection, (lC => lC.empty ? CC.moveVertically(lC, DC, oC.height) : WC(lC, DC)));
      if (PC.eq(aC.selection)) return !1;
      if (oC.selfScroll) {
        let DC = CC.coordsAtPos(aC.selection.main.head),
          AC = CC.scrollDOM.getBoundingClientRect(),
          LC = AC.top + oC.marginTop,
          vC = AC.bottom - oC.marginBottom;
        DC && DC.top > LC && DC.bottom < vC && (lC = KC.j.scrollIntoView(PC.main.head, {
          y: "start",
          yMargin: DC.top - LC
        }))
      }
      return CC.dispatch(VC(aC, PC), {
        effects: lC
      }), !0
    }
    const aD = CC => oD(CC, !1),
      PD = CC => oD(CC, !0);

    function AD(CC, DC, lC) {
      let oC = CC.lineBlockAt(DC.head),
        aC = CC.moveToLineBoundary(DC, lC);
      if (aC.head == DC.head && aC.head != (lC ? oC.to : oC.from) && (aC = CC.moveToLineBoundary(DC, lC, !1)), !lC && aC.head == oC.from && oC.length) {
        let lC = /^\s*/.exec(CC.state.sliceDoc(oC.from, Math.min(oC.from + 100, oC.to)))[0].length;
        lC && DC.head != oC.from + lC && (aC = AC.j.cursor(oC.from + lC))
      }
      return aC
    }

    function KD(CC, DC, lC) {
      let oC = !1,
        aC = OC(CC.selection, (DC => {
          let aC = (0, LC.$)(CC, DC.head, -1) || (0, LC.$)(CC, DC.head, 1) || DC.head > 0 && (0, LC.$)(CC, DC.head - 1, 1) || DC.head < CC.doc.length && (0, LC.$)(CC, DC.head + 1, -1);
          if (!aC || !aC.end) return DC;
          oC = !0;
          let PC = aC.start.from == DC.head ? aC.end.to : aC.end.from;
          return lC ? AC.j.range(DC.anchor, PC) : AC.j.cursor(PC)
        }));
      return !!oC && (DC(VC(CC, aC)), !0)
    }

    function LD(CC, DC) {
      let lC = OC(CC.state.selection, (CC => {
        let lC = DC(CC);
        return AC.j.range(CC.anchor, lC.head, lC.goalColumn, lC.bidiLevel || void 0, lC.assoc)
      }));
      return !lC.eq(CC.state.selection) && (CC.dispatch(VC(CC.state, lC)), !0)
    }

    function vD(CC, DC) {
      return LD(CC, (lC => CC.moveByChar(lC, DC)))
    }
    const bD = CC => vD(CC, !fC(CC)),
      cD = CC => vD(CC, fC(CC));

    function hD(CC, DC) {
      return LD(CC, (lC => CC.moveByGroup(lC, DC)))
    }

    function kD(CC, DC) {
      return LD(CC, (lC => CC.moveVertically(lC, DC)))
    }
    const QD = CC => kD(CC, !1),
      rD = CC => kD(CC, !0);

    function yD(CC, DC) {
      return LD(CC, (lC => CC.moveVertically(lC, DC, lD(CC).height)))
    }
    const iD = CC => yD(CC, !1),
      XD = CC => yD(CC, !0),
      RD = CC => {
        let {
          state: DC,
          dispatch: lC
        } = CC;
        return lC(VC(DC, {
          anchor: 0
        })), !0
      },
      ED = CC => {
        let {
          state: DC,
          dispatch: lC
        } = CC;
        return lC(VC(DC, {
          anchor: DC.doc.length
        })), !0
      },
      xD = CC => {
        let {
          state: DC,
          dispatch: lC
        } = CC;
        return lC(VC(DC, {
          anchor: DC.selection.main.anchor,
          head: 0
        })), !0
      },
      nD = CC => {
        let {
          state: DC,
          dispatch: lC
        } = CC;
        return lC(VC(DC, {
          anchor: DC.selection.main.anchor,
          head: DC.doc.length
        })), !0
      };

    function wD(CC, DC) {
      let {
        state: lC
      } = CC, oC = lC.selection, aC = lC.selection.Ey.slice();
      for (let PC of lC.selection.Ey) {
        let oC = lC.doc.lineAt(PC.head);
        if (DC ? oC.to < CC.state.doc.length : oC.from > 0)
          for (let lC = PC;;) {
            let PC = CC.moveVertically(lC, DC);
            if (PC.head < oC.from || PC.head > oC.to) {
              aC.some((CC => CC.head == PC.head)) || aC.push(PC);
              break
            }
            if (PC.head == lC.head) break;
            lC = PC
          }
      }
      return aC.length != oC.Ey.length && (CC.dispatch(VC(lC, AC.j.create(aC, aC.length - 1))), !0)
    }

    function uD(CC, DC) {
      if (CC.state.readOnly) return !1;
      let lC = "delete.selection",
        {
          state: oC
        } = CC,
        aC = oC.changeByRange((oC => {
          let {
            from: aC,
            to: PC
          } = oC;
          if (aC == PC) {
            let AC = DC(oC);
            AC < aC ? (lC = "delete.backward", AC = jD(CC, AC, !1)) : AC > aC && (lC = "delete.forward", AC = jD(CC, AC, !0)), aC = Math.min(aC, AC), PC = Math.max(PC, AC)
          } else aC = jD(CC, aC, !1), PC = jD(CC, PC, !0);
          return aC == PC ? {
            range: oC
          } : {
            changes: {
              from: aC,
              to: PC
            },
            range: AC.j.cursor(aC, aC < oC.head ? -1 : 1)
          }
        }));
      return !aC.changes.empty && (CC.dispatch(oC.update(aC, {
        scrollIntoView: !0,
        userEvent: lC,
        effects: "delete.selection" == lC ? KC.j.announce.of(oC.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function jD(CC, DC, lC) {
      if (CC instanceof KC.j)
        for (let oC of CC.state.facet(KC.j.atomicRanges).map((DC => DC(CC)))) oC.between(DC, DC, ((CC, oC) => {
          CC < DC && oC > DC && (DC = lC ? oC : CC)
        }));
      return DC
    }
    const SD = (CC, DC, lC) => uD(CC, (oC => {
        let aC, PC, KC = oC.from,
          {
            state: vC
          } = CC,
          bC = vC.doc.lineAt(KC);
        if (lC && !DC && KC > bC.from && KC < bC.from + 200 && !/[^ \t]/.test(aC = bC.text.slice(0, KC - bC.from))) {
          if ("\t" == aC[aC.length - 1]) return KC - 1;
          let CC = (0, AC.U)(aC, vC.tabSize) % (0, LC.P)(vC) || (0, LC.P)(vC);
          for (let DC = 0; DC < CC && " " == aC[aC.length - 1 - DC]; DC++) KC--;
          PC = KC
        } else PC = (0, AC.V)(bC.text, KC - bC.from, DC, DC) + bC.from, PC == KC && bC.number != (DC ? vC.doc.lines : 1) ? PC += DC ? 1 : -1 : !DC && /[\ufe00-\ufe0f]/.test(bC.text.slice(PC - bC.from, KC - bC.from)) && (PC = (0, AC.V)(bC.text, PC - bC.from, !1, !1) + bC.from);
        return PC
      })),
      BD = CC => SD(CC, !1, !0),
      sD = CC => SD(CC, !0, !1),
      ZD = (CC, DC) => uD(CC, (lC => {
        let oC = lC.head,
          {
            state: aC
          } = CC,
          PC = aC.doc.lineAt(oC),
          KC = aC.charCategorizer(oC);
        for (let CC = null;;) {
          if (oC == (DC ? PC.to : PC.from)) {
            oC == lC.head && PC.number != (DC ? aC.doc.lines : 1) && (oC += DC ? 1 : -1);
            break
          }
          let LC = (0, AC.V)(PC.text, oC - PC.from, DC) + PC.from,
            vC = PC.text.slice(Math.min(oC, LC) - PC.from, Math.max(oC, LC) - PC.from),
            bC = KC(vC);
          if (null != CC && bC != CC) break;
          " " == vC && oC == lC.head || (CC = bC), oC = LC
        }
        return oC
      })),
      UD = CC => ZD(CC, !1);

    function TD(CC) {
      let DC = [],
        lC = -1;
      for (let oC of CC.selection.Ey) {
        let aC = CC.doc.lineAt(oC.from),
          PC = CC.doc.lineAt(oC.to);
        if (oC.empty || oC.to != PC.from || (PC = CC.doc.lineAt(oC.to - 1)), lC >= aC.number) {
          let CC = DC[DC.length - 1];
          CC.to = PC.to, CC.Ey.push(oC)
        } else DC.push({
          from: aC.from,
          to: PC.to,
          Ey: [oC]
        });
        lC = PC.number + 1
      }
      return DC
    }

    function dD(CC, DC, lC) {
      if (CC.readOnly) return !1;
      let oC = [],
        aC = [];
      for (let PC of TD(CC)) {
        if (lC ? PC.to == CC.doc.length : 0 == PC.from) continue;
        let DC = CC.doc.lineAt(lC ? PC.to + 1 : PC.from - 1),
          KC = DC.length + 1;
        if (lC) {
          oC.push({
            from: PC.to,
            to: DC.to
          }, {
            from: PC.from,
            insert: DC.text + CC.lineBreak
          });
          for (let DC of PC.Ey) aC.push(AC.j.range(Math.min(CC.doc.length, DC.anchor + KC), Math.min(CC.doc.length, DC.head + KC)))
        } else {
          oC.push({
            from: DC.from,
            to: PC.from
          }, {
            from: PC.to,
            insert: CC.lineBreak + DC.text
          });
          for (let CC of PC.Ey) aC.push(AC.j.range(CC.anchor - KC, CC.head - KC))
        }
      }
      return !!oC.length && (DC(CC.update({
        changes: oC,
        scrollIntoView: !0,
        selection: AC.j.create(aC, CC.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function MD(CC, DC, lC) {
      if (CC.readOnly) return !1;
      let oC = [];
      for (let PC of TD(CC)) lC ? oC.push({
        from: PC.from,
        insert: CC.doc.slice(PC.from, PC.to) + CC.lineBreak
      }) : oC.push({
        from: PC.to,
        insert: CC.lineBreak + CC.doc.slice(PC.from, PC.to)
      });
      let aC = CC.changes(oC);
      return DC(CC.update({
        changes: aC,
        selection: CC.selection.map(aC, lC ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const ID = eD(!1);

    function eD(CC) {
      return DC => {
        let {
          state: lC,
          dispatch: oC
        } = DC;
        if (lC.readOnly) return !1;
        let aC = lC.changeByRange((DC => {
          let {
            from: oC,
            to: aC
          } = DC, PC = lC.doc.lineAt(oC), KC = !CC && oC == aC && function(CC, DC) {
            if (/\(\)|\[\]|\{\}/.test(CC.sliceDoc(DC - 1, DC + 1))) return {
              from: DC,
              to: DC
            };
            let lC, oC = (0, LC.jb)(CC).resolveInner(DC),
              aC = oC.childBefore(DC),
              PC = oC.childAfter(DC);
            return aC && PC && aC.to <= DC && PC.from >= DC && (lC = aC.type.prop(vC.j.closedBy)) && lC.indexOf(PC.name) > -1 && CC.doc.lineAt(aC.to).from == CC.doc.lineAt(PC.from).from && !/\S/.test(CC.sliceDoc(aC.to, PC.from)) ? {
              from: aC.to,
              to: PC.from
            } : null
          }(lC, oC);
          CC && (oC = aC = (aC <= PC.to ? PC : lC.doc.lineAt(aC)).to);
          let bC = new LC.f(lC, {
              simulateBreak: oC,
              simulateDoubleBreak: !!KC
            }),
            cC = (0, LC.R)(bC, oC);
          for (null == cC && (cC = (0, AC.U)(/^\s*/.exec(lC.doc.lineAt(oC).text)[0], lC.tabSize)); aC < PC.to && /\s/.test(PC.text[aC - PC.from]);) aC++;
          KC ? ({
            from: oC,
            to: aC
          } = KC) : oC > PC.from && oC < PC.from + 100 && !/\S/.test(PC.text.slice(0, oC)) && (oC = PC.from);
          let hC = ["", (0, LC.V)(lC, cC)];
          return KC && hC.push((0, LC.V)(lC, bC.lineIndent(PC.from, -1))), {
            changes: {
              from: oC,
              to: aC,
              insert: AC.J.of(hC)
            },
            range: AC.j.cursor(oC + 1 + hC[1].length)
          }
        }));
        return oC(lC.update(aC, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function qD(CC, DC) {
      let lC = -1;
      return CC.changeByRange((oC => {
        let aC = [];
        for (let AC = oC.from; AC <= oC.to;) {
          let PC = CC.doc.lineAt(AC);
          PC.number > lC && (oC.empty || oC.to > PC.from) && (DC(PC, aC, oC), lC = PC.number), AC = PC.to + 1
        }
        let PC = CC.changes(aC);
        return {
          changes: aC,
          range: AC.j.range(PC.mapPos(oC.anchor, 1), PC.mapPos(oC.head, 1))
        }
      }))
    }
    const tD = CC => {
        let {
          state: DC,
          dispatch: lC
        } = CC;
        return !DC.readOnly && (lC(DC.update(qD(DC, ((CC, lC) => {
          lC.push({
            from: CC.from,
            insert: DC.facet(LC.Y)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      FD = CC => {
        let {
          state: DC,
          dispatch: lC
        } = CC;
        return !DC.readOnly && (lC(DC.update(qD(DC, ((CC, lC) => {
          let oC = /^\s*/.exec(CC.text)[0];
          if (!oC) return;
          let aC = (0, AC.U)(oC, DC.tabSize),
            PC = 0,
            KC = (0, LC.V)(DC, Math.max(0, aC - (0, LC.P)(DC)));
          for (; PC < oC.length && PC < KC.length && oC.charCodeAt(PC) == KC.charCodeAt(PC);) PC++;
          lC.push({
            from: CC.from + PC,
            to: CC.from + oC.length,
            insert: KC.slice(PC)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      JD = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: CC => HC(CC, (DC => NC(CC.state, DC, !fC(CC)))),
        shift: CC => LD(CC, (DC => NC(CC.state, DC, !fC(CC))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: CC => HC(CC, (DC => NC(CC.state, DC, fC(CC)))),
        shift: CC => LD(CC, (DC => NC(CC.state, DC, fC(CC))))
      }, {
        key: "Alt-ArrowUp",
        run: CC => {
          let {
            state: DC,
            dispatch: lC
          } = CC;
          return dD(DC, lC, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: CC => {
          let {
            state: DC,
            dispatch: lC
          } = CC;
          return MD(DC, lC, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: CC => {
          let {
            state: DC,
            dispatch: lC
          } = CC;
          return dD(DC, lC, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: CC => {
          let {
            state: DC,
            dispatch: lC
          } = CC;
          return MD(DC, lC, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: CC => wD(CC, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: CC => wD(CC, !0)
      }, {
        key: "Escape",
        run: CC => {
          let {
            state: DC,
            dispatch: lC
          } = CC, oC = DC.selection, aC = null;
          return oC.Ey.length > 1 ? aC = AC.j.create([oC.main]) : oC.main.empty || (aC = AC.j.create([AC.j.cursor(oC.main.head)])), !!aC && (lC(VC(DC, aC)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: eD(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: CC => {
          let {
            state: DC,
            dispatch: lC
          } = CC, oC = TD(DC).map((CC => {
            let {
              from: lC,
              to: oC
            } = CC;
            return AC.j.range(lC, Math.min(oC + 1, DC.doc.length))
          }));
          return lC(DC.update({
            selection: AC.j.create(oC),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: CC => {
          let {
            state: DC,
            dispatch: lC
          } = CC, oC = OC(DC.selection, (CC => {
            let lC = (0, LC.jb)(DC),
              oC = lC.resolveStack(CC.from, 1);
            if (CC.empty) {
              let DC = lC.resolveStack(CC.from, -1);
              DC.node.from >= oC.node.from && DC.node.to <= oC.node.to && (oC = DC)
            }
            for (let DC = oC; DC; DC = DC.next) {
              let {
                node: lC
              } = DC;
              if ((lC.from < CC.from && lC.to >= CC.to || lC.to > CC.to && lC.from <= CC.from) && DC.next) return AC.j.range(lC.to, lC.from)
            }
            return CC
          }));
          return !oC.eq(DC.selection) && (lC(VC(DC, oC)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: FD
      }, {
        key: "Mod-]",
        run: tD
      }, {
        key: "Mod-Alt-\\",
        run: CC => {
          let {
            state: DC,
            dispatch: lC
          } = CC;
          if (DC.readOnly) return !1;
          let oC = Object.create(null),
            aC = new LC.f(DC, {
              overrideIndentation: CC => {
                let DC = oC[CC];
                return null == DC ? -1 : DC
              }
            }),
            PC = qD(DC, ((CC, lC, PC) => {
              let AC = (0, LC.R)(aC, CC.from);
              if (null == AC) return;
              /\S/.test(CC.text) || (AC = 0);
              let KC = /^\s*/.exec(CC.text)[0],
                vC = (0, LC.V)(DC, AC);
              (KC != vC || PC.from < CC.from + KC.length) && (oC[CC.from] = AC, lC.push({
                from: CC.from,
                to: CC.from + KC.length,
                insert: vC
              }))
            }));
          return PC.changes.empty || lC(DC.update(PC, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: CC => {
          if (CC.state.readOnly) return !1;
          let {
            state: DC
          } = CC, lC = DC.changes(TD(DC).map((CC => {
            let {
              from: lC,
              to: oC
            } = CC;
            return lC > 0 ? lC-- : oC < DC.doc.length && oC++, {
              from: lC,
              to: oC
            }
          }))), oC = OC(DC.selection, (DC => {
            let lC;
            if (CC.lineWrapping) {
              let oC = CC.lineBlockAt(DC.head),
                aC = CC.coordsAtPos(DC.head, DC.assoc || 1);
              aC && (lC = oC.bottom + CC.documentTop - aC.bottom + CC.defaultLineHeight / 2)
            }
            return CC.moveVertically(DC, !0, lC)
          })).map(lC);
          return CC.dispatch({
            changes: lC,
            selection: oC,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: CC => {
          let {
            state: DC,
            dispatch: lC
          } = CC;
          return KD(DC, lC, !1)
        }
      }, {
        key: "Mod-/",
        run: CC => {
          let {
            state: DC
          } = CC, lC = DC.doc.lineAt(DC.selection.main.from), oC = QC(CC.state, lC.from);
          return oC.line ? cC(CC) : !!oC.block && kC(CC)
        }
      }, {
        key: "Alt-A",
        run: hC
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: CC => (CC.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: GC,
        shift: bD,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: CC => zC(CC, !fC(CC)),
        shift: CC => hD(CC, !fC(CC)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: CC => HC(CC, (DC => AD(CC, DC, !fC(CC)))),
        shift: CC => LD(CC, (DC => AD(CC, DC, !fC(CC)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: gC,
        shift: cD,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: CC => zC(CC, fC(CC)),
        shift: CC => hD(CC, fC(CC)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: CC => HC(CC, (DC => AD(CC, DC, fC(CC)))),
        shift: CC => LD(CC, (DC => AD(CC, DC, fC(CC)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: CD,
        shift: QD,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: RD,
        shift: xD
      }, {
        mac: "Ctrl-ArrowUp",
        run: aD,
        shift: iD
      }, {
        key: "ArrowDown",
        run: DD,
        shift: rD,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: ED,
        shift: nD
      }, {
        mac: "Ctrl-ArrowDown",
        run: PD,
        shift: XD
      }, {
        key: "PageUp",
        run: aD,
        shift: iD
      }, {
        key: "PageDown",
        run: PD,
        shift: XD
      }, {
        key: "Home",
        run: CC => HC(CC, (DC => AD(CC, DC, !1))),
        shift: CC => LD(CC, (DC => AD(CC, DC, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: RD,
        shift: xD
      }, {
        key: "End",
        run: CC => HC(CC, (DC => AD(CC, DC, !0))),
        shift: CC => LD(CC, (DC => AD(CC, DC, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: ED,
        shift: nD
      }, {
        key: "Enter",
        run: ID,
        shift: ID
      }, {
        key: "Mod-a",
        run: CC => {
          let {
            state: DC,
            dispatch: lC
          } = CC;
          return lC(DC.update({
            selection: {
              anchor: 0,
              head: DC.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: BD,
        shift: BD,
        preventDefault: !0
      }, {
        key: "Delete",
        run: sD,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: UD,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: CC => ZD(CC, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: CC => uD(CC, (DC => {
          let lC = CC.moveToLineBoundary(DC, !1).head;
          return DC.head > lC ? lC : Math.max(0, DC.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: CC => uD(CC, (DC => {
          let lC = CC.moveToLineBoundary(DC, !0).head;
          return DC.head < lC ? lC : Math.min(CC.state.doc.length, DC.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: GC,
        shift: bD,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: gC,
        shift: cD
      }, {
        key: "Ctrl-p",
        run: CD,
        shift: QD
      }, {
        key: "Ctrl-n",
        run: DD,
        shift: rD
      }, {
        key: "Ctrl-a",
        run: CC => HC(CC, (DC => AC.j.cursor(CC.lineBlockAt(DC.head).from, 1))),
        shift: CC => LD(CC, (DC => AC.j.cursor(CC.lineBlockAt(DC.head).from)))
      }, {
        key: "Ctrl-e",
        run: CC => HC(CC, (DC => AC.j.cursor(CC.lineBlockAt(DC.head).to, -1))),
        shift: CC => LD(CC, (DC => AC.j.cursor(CC.lineBlockAt(DC.head).to)))
      }, {
        key: "Ctrl-d",
        run: sD
      }, {
        key: "Ctrl-h",
        run: BD
      }, {
        key: "Ctrl-k",
        run: CC => uD(CC, (DC => {
          let lC = CC.lineBlockAt(DC.head).to;
          return DC.head < lC ? lC : Math.min(CC.state.doc.length, DC.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: UD
      }, {
        key: "Ctrl-o",
        run: CC => {
          let {
            state: DC,
            dispatch: lC
          } = CC;
          if (DC.readOnly) return !1;
          let oC = DC.changeByRange((CC => ({
            changes: {
              from: CC.from,
              to: CC.to,
              insert: AC.J.of(["", ""])
            },
            range: AC.j.cursor(CC.from)
          })));
          return lC(DC.update(oC, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: CC => {
          let {
            state: DC,
            dispatch: lC
          } = CC;
          if (DC.readOnly) return !1;
          let oC = DC.changeByRange((CC => {
            if (!CC.empty || 0 == CC.from || CC.from == DC.doc.length) return {
              range: CC
            };
            let lC = CC.from,
              oC = DC.doc.lineAt(lC),
              aC = lC == oC.from ? lC - 1 : (0, AC.V)(oC.text, lC - oC.from, !1) + oC.from,
              PC = lC == oC.to ? lC + 1 : (0, AC.V)(oC.text, lC - oC.from, !0) + oC.from;
            return {
              changes: {
                from: aC,
                to: PC,
                insert: DC.doc.slice(lC, PC).append(DC.doc.slice(aC, lC))
              },
              range: AC.j.cursor(PC)
            }
          }));
          return !oC.changes.empty && (lC(DC.update(oC, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: PD
      }].map((CC => ({
        mac: CC.key,
        run: CC.run,
        shift: CC.shift
      }))))),
      OD = {
        key: "Tab",
        run: tD,
        shift: FD
      };
    var VD = lC(54242),
      HD = lC(54187),
      WD = lC(54244),
      mD = function(CC) {
        void 0 === CC && (CC = {});
        var {
          crosshairCursor: DC = !1
        } = CC, lC = [];
        !1 !== CC.closeBracketsKeymap && (lC = lC.concat(HD.f)), !1 !== CC.defaultKeymap && (lC = lC.concat(JD)), !1 !== CC.searchKeymap && (lC = lC.concat(VD.h)), !1 !== CC.historyKeymap && (lC = lC.concat(JC)), !1 !== CC.foldKeymap && (lC = lC.concat(LC.K)), !1 !== CC.completionKeymap && (lC = lC.concat(HD.i)), !1 !== CC.lintKeymap && (lC = lC.concat(WD.d));
        var oC = [];
        return !1 !== CC.lineNumbers && oC.push((0, KC.Z)()), !1 !== CC.highlightActiveLineGutter && oC.push((0, KC.J)()), !1 !== CC.highlightSpecialChars && oC.push((0, KC.Q)()), !1 !== CC.history && oC.push(function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [nC, xC.of(CC), KC.j.domEventHandlers({
            beforeinput(CC, DC) {
              let lC = "historyUndo" == CC.inputType ? uC : "historyRedo" == CC.inputType ? jC : null;
              return !!lC && (CC.preventDefault(), lC(DC))
            }
          })]
        }()), !1 !== CC.foldGutter && oC.push((0, LC.E)()), !1 !== CC.drawSelection && oC.push((0, KC.y)()), !1 !== CC.dropCursor && oC.push((0, KC.z)()), !1 !== CC.allowMultipleSelections && oC.push(AC.k.allowMultipleSelections.of(!0)), !1 !== CC.indentOnInput && oC.push((0, LC.U)()), !1 !== CC.syntaxHighlighting && oC.push((0, LC.fb)(LC.u, {
          fallback: !0
        })), !1 !== CC.bracketMatching && oC.push((0, LC.p)()), !1 !== CC.closeBrackets && oC.push((0, HD.g)()), !1 !== CC.autocompletion && oC.push((0, HD.c)()), !1 !== CC.rectangularSelection && oC.push((0, KC.db)()), !1 !== DC && oC.push((0, KC.x)()), !1 !== CC.highlightActiveLine && oC.push((0, KC.M)()), !1 !== CC.highlightSelectionMatches && oC.push((0, VD.f)()), CC.tabSize && "number" === typeof CC.tabSize && oC.push(LC.Y.of(" ".repeat(CC.tabSize))), oC.concat([KC.V.of(lC.flat())]).filter(Boolean)
      },
      fD = lC(54227);
    const GD = "#e5c07b",
      gD = "#e06c75",
      zD = "#56b6c2",
      YD = "#ffffff",
      ND = "#abb2bf",
      pD = "#7d8799",
      Cl = "#61afef",
      Dl = "#98c379",
      ll = "#d19a66",
      ol = "#c678dd",
      al = "#21252b",
      Pl = "#2c313a",
      Al = "#282c34",
      Kl = "#353a42",
      Ll = "#3E4451",
      vl = "#528bff",
      bl = KC.j.theme({
        "&": {
          color: ND,
          backgroundColor: Al
        },
        ".cm-content": {
          caretColor: vl
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: vl
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: Ll
        },
        ".cm-panels": {
          backgroundColor: al,
          color: ND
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
          backgroundColor: Al,
          color: pD,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Pl
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Kl
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Kl,
          borderBottomColor: Kl
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Pl,
            color: ND
          }
        }
      }, {
        dark: !0
      }),
      cl = LC.c.define([{
        tag: fD.m.keyword,
        color: ol
      }, {
        tag: [fD.m.name, fD.m.deleted, fD.m.character, fD.m.propertyName, fD.m.macroName],
        color: gD
      }, {
        tag: [fD.m.function(fD.m.variableName), fD.m.labelName],
        color: Cl
      }, {
        tag: [fD.m.color, fD.m.constant(fD.m.name), fD.m.standard(fD.m.name)],
        color: ll
      }, {
        tag: [fD.m.definition(fD.m.name), fD.m.separator],
        color: ND
      }, {
        tag: [fD.m.typeName, fD.m.className, fD.m.number, fD.m.changed, fD.m.annotation, fD.m.modifier, fD.m.self, fD.m.namespace],
        color: GD
      }, {
        tag: [fD.m.operator, fD.m.operatorKeyword, fD.m.url, fD.m.escape, fD.m.regexp, fD.m.link, fD.m.special(fD.m.string)],
        color: zD
      }, {
        tag: [fD.m.meta, fD.m.comment],
        color: pD
      }, {
        tag: fD.m.strong,
        fontWeight: "bold"
      }, {
        tag: fD.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: fD.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: fD.m.link,
        color: pD,
        textDecoration: "underline"
      }, {
        tag: fD.m.heading,
        fontWeight: "bold",
        color: gD
      }, {
        tag: [fD.m.atom, fD.m.bool, fD.m.special(fD.m.variableName)],
        color: ll
      }, {
        tag: [fD.m.processingInstruction, fD.m.string, fD.m.inserted],
        color: Dl
      }, {
        tag: fD.m.invalid,
        color: YD
      }]),
      hl = [bl, (0, LC.fb)(cl)];
    var kl = KC.j.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class Ql {
      constructor(CC, DC) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = DC, this.timeoutMS = DC, this.callbacks.push(CC)
      }
      jc() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var CC = this.callbacks.slice();
          this.callbacks.length = 0, CC.forEach((CC => {
            try {
              CC()
            } catch (DC) {
              console.error("TimeoutLatch callback error:", DC)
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
    class rl {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(CC) {
        this.latches.add(CC), this.start()
      }
      remove(CC) {
        this.latches.delete(CC), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((CC => {
            CC.jc(), CC.isDone && this.remove(CC)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var yl = null,
      il = AC.c.define(),
      Xl = [];

    function Rl(CC) {
      var {
        value: DC,
        selection: lC,
        onChange: oC,
        onStatistics: aC,
        onCreateEditor: LC,
        onUpdate: vC,
        extensions: bC = Xl,
        autoFocus: cC,
        theme: hC = "light",
        height: kC = null,
        minHeight: QC = null,
        maxHeight: rC = null,
        width: yC = null,
        minWidth: iC = null,
        maxWidth: XC = null,
        placeholder: RC = "",
        editable: EC = !0,
        readOnly: xC = !1,
        indentWithTab: nC = !0,
        basicSetup: wC = !0,
        root: uC,
        initialState: jC
      } = CC, [SC, BC] = (0, PC.useState)(), [sC, ZC] = (0, PC.useState)(), [UC, TC] = (0, PC.useState)(), dC = (0, PC.useState)((() => ({
        current: null
      })))[0], MC = (0, PC.useState)((() => ({
        current: null
      })))[0], IC = KC.j.theme({
        "&": {
          height: kC,
          minHeight: QC,
          maxHeight: rC,
          width: yC,
          minWidth: iC,
          maxWidth: XC
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), eC = KC.j.updateListener.of((CC => {
        if (CC.docChanged && "function" === typeof oC && !CC.transactions.some((CC => CC.annotation(il)))) {
          dC.current ? dC.current.reset() : (dC.current = new Ql((() => {
            if (MC.current) {
              var CC = MC.current;
              MC.current = null, CC()
            }
            dC.current = null
          }), 200), ("undefined" === typeof window ? new rl : (yl || (yl = new rl), yl)).add(dC.current));
          var DC = CC.state.doc.toString();
          oC(DC, CC)
        }
        aC && aC((CC => ({
          line: CC.state.doc.lineAt(CC.state.selection.main.from),
          lineCount: CC.state.doc.lines,
          lineBreak: CC.state.lineBreak,
          length: CC.state.doc.length,
          readOnly: CC.state.readOnly,
          tabSize: CC.state.tabSize,
          selection: CC.state.selection,
          selectionAsSingle: CC.state.selection.asSingle().main,
          Ey: CC.state.selection.Ey,
          selectionCode: CC.state.sliceDoc(CC.state.selection.main.from, CC.state.selection.main.to),
          selections: CC.state.selection.Ey.map((DC => CC.state.sliceDoc(DC.from, DC.to))),
          selectedText: CC.state.selection.Ey.some((CC => !CC.empty))
        }))(CC))
      })), qC = function(CC) {
        void 0 === CC && (CC = {});
        var {
          indentWithTab: DC = !0,
          editable: lC = !0,
          readOnly: oC = !1,
          theme: aC = "light",
          placeholder: PC = "",
          basicSetup: LC = !0
        } = CC, vC = [];
        switch (DC && vC.unshift(KC.V.of([OD])), LC && ("boolean" === typeof LC ? vC.unshift(mD()) : vC.unshift(mD(LC))), PC && vC.unshift((0, KC.cb)(PC)), aC) {
          case "light":
            vC.push(kl);
            break;
          case "dark":
            vC.push(hl);
            break;
          case "none":
            break;
          default:
            vC.push(aC)
        }
        return !1 === lC && vC.push(KC.j.editable.of(!1)), oC && vC.push(AC.k.readOnly.of(!0)), [...vC]
      }({
        theme: hC,
        editable: EC,
        readOnly: xC,
        placeholder: RC,
        indentWithTab: nC,
        basicSetup: wC
      }), tC = [eC, IC, ...qC];
      return vC && "function" === typeof vC && tC.push(KC.j.updateListener.of(vC)), tC = tC.concat(bC), (0, PC.useLayoutEffect)((() => {
        if (SC && !UC) {
          var CC = {
              doc: DC,
              selection: lC,
              extensions: tC
            },
            oC = jC ? AC.k.fromJSON(jC.json, CC, jC.fields) : AC.k.create(CC);
          if (TC(oC), !sC) {
            var aC = new KC.j({
              state: oC,
              parent: SC,
              root: uC
            });
            ZC(aC), LC && LC(aC, oC)
          }
        }
        return () => {
          sC && (TC(void 0), ZC(void 0))
        }
      }), [SC, UC]), (0, PC.useEffect)((() => {
        CC.container && BC(CC.container)
      }), [CC.container]), (0, PC.useEffect)((() => () => {
        sC && (sC.destroy(), ZC(void 0)), dC.current && (dC.current.cancel(), dC.current = null)
      }), [sC]), (0, PC.useEffect)((() => {
        cC && sC && sC.focus()
      }), [cC, sC]), (0, PC.useEffect)((() => {
        sC && sC.dispatch({
          effects: AC.D.reconfigure.of(tC)
        })
      }), [hC, bC, kC, QC, rC, yC, iC, XC, RC, EC, xC, nC, wC, oC, vC]), (0, PC.useEffect)((() => {
        if (void 0 !== DC) {
          var CC = sC ? sC.state.doc.toString() : "";
          if (sC && DC !== CC) {
            var lC = () => {
              sC && DC !== sC.state.doc.toString() && sC.dispatch({
                changes: {
                  from: 0,
                  to: sC.state.doc.toString().length,
                  insert: DC || ""
                },
                annotations: [il.of(!0)]
              })
            };
            dC.current && !dC.current.isDone ? MC.current = lC : lC()
          }
        }
      }), [DC, sC]), {
        state: UC,
        setState: TC,
        view: sC,
        setView: ZC,
        container: SC,
        setContainer: BC
      }
    }
    var El = lC(1431),
      xl = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      nl = (0, PC.forwardRef)(((CC, DC) => {
        var {
          className: lC,
          value: AC = "",
          selection: KC,
          extensions: LC = [],
          onChange: vC,
          onStatistics: bC,
          onCreateEditor: cC,
          onUpdate: hC,
          autoFocus: kC,
          theme: QC = "light",
          height: rC,
          minHeight: yC,
          maxHeight: iC,
          width: XC,
          minWidth: RC,
          maxWidth: EC,
          basicSetup: xC,
          placeholder: nC,
          indentWithTab: wC,
          editable: uC,
          readOnly: jC,
          root: SC,
          initialState: BC
        } = CC, sC = (0, aC.d)(CC, xl), ZC = (0, PC.useRef)(null), {
          state: UC,
          view: TC,
          container: dC,
          setContainer: MC
        } = Rl({
          root: SC,
          value: AC,
          autoFocus: kC,
          theme: QC,
          height: rC,
          minHeight: yC,
          maxHeight: iC,
          width: XC,
          minWidth: RC,
          maxWidth: EC,
          basicSetup: xC,
          placeholder: nC,
          indentWithTab: wC,
          editable: uC,
          readOnly: jC,
          selection: KC,
          onChange: vC,
          onStatistics: bC,
          onCreateEditor: cC,
          onUpdate: hC,
          extensions: LC,
          initialState: BC
        });
        (0, PC.useImperativeHandle)(DC, (() => ({
          editor: ZC.current,
          state: UC,
          view: TC
        })), [ZC, dC, UC, TC]);
        var IC = (0, PC.useCallback)((CC => {
          ZC.current = CC, MC(CC)
        }), [MC]);
        if ("string" !== typeof AC) throw new Error("value must be typeof string but got " + typeof AC);
        var eC = "string" === typeof QC ? "cm-theme-" + QC : "cm-theme";
        return (0, El.jsx)("div", (0, oC.b)({
          ref: IC,
          className: eC + (lC ? " " + lC : "")
        }, sC))
      }));
    nl.displayName = "CodeMirror";
    const wl = nl
  },
  54208: (CC, DC, lC) => {
    function oC() {
      var CC = arguments[0];
      "string" == typeof CC && (CC = document.createElement(CC));
      var DC = 1,
        lC = arguments[1];
      if (lC && "object" == typeof lC && null == lC.nodeType && !Array.isArray(lC)) {
        for (var oC in lC)
          if (Object.prototype.hasOwnProperty.call(lC, oC)) {
            var PC = lC[oC];
            "string" == typeof PC ? CC.setAttribute(oC, PC) : null != PC && (CC[oC] = PC)
          } DC++
      }
      for (; DC < arguments.length; DC++) aC(CC, arguments[DC]);
      return CC
    }

    function aC(CC, DC) {
      if ("string" == typeof DC) CC.appendChild(document.createTextNode(DC));
      else if (null == DC);
      else if (null != DC.nodeType) CC.appendChild(DC);
      else {
        if (!Array.isArray(DC)) throw new RangeError("Unsupported child node: " + DC);
        for (var lC = 0; lC < DC.length; lC++) aC(CC, DC[lC])
      }
    }
    lC.d(DC, {
      b: () => oC
    })
  },
  54203: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    const oC = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      aC = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      PC = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class AC {
      constructor(CC, DC) {
        this.rules = [];
        let {
          finish: lC
        } = DC || {};

        function oC(CC) {
          return /^@/.test(CC) ? [CC] : CC.split(/,\s*/)
        }

        function aC(CC, DC, PC, AC) {
          let KC = [],
            LC = /^@(\w+)\b/.exec(CC[0]),
            vC = LC && "keyframes" == LC[1];
          if (LC && null == DC) return PC.push(CC[0] + ";");
          for (let lC in DC) {
            let AC = DC[lC];
            if (/&/.test(lC)) aC(lC.split(/,\s*/).map((DC => CC.map((CC => DC.replace(/&/, CC))))).reduce(((CC, DC) => CC.concat(DC))), AC, PC);
            else if (AC && "object" == typeof AC) {
              if (!LC) throw new RangeError("The value of a property (" + lC + ") should be a primitive value.");
              aC(oC(lC), AC, KC, vC)
            } else null != AC && KC.push(lC.replace(/_.*/, "").replace(/[A-Z]/g, (CC => "-" + CC.toLowerCase())) + ": " + AC + ";")
          }(KC.length || vC) && PC.push((!lC || LC || AC ? CC : CC.map(lC)).join(", ") + " {" + KC.join(" ") + "}")
        }
        for (let PC in CC) aC(oC(PC), CC[PC], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let CC = PC[oC] || 1;
        return PC[oC] = CC + 1, "\u037c" + CC.toString(36)
      }
      static mount(CC, DC, lC) {
        let oC = CC[aC],
          PC = lC && lC.nonce;
        oC ? PC && oC.setNonce(PC) : oC = new LC(CC, PC), oC.mount(Array.isArray(DC) ? DC : [DC], CC)
      }
    }
    let KC = new Map;
    class LC {
      constructor(CC, DC) {
        let lC = CC.ownerDocument || CC,
          oC = lC.defaultView;
        if (!CC.head && CC.adoptedStyleSheets && oC.CSSStyleSheet) {
          let DC = KC.get(lC);
          if (DC) return CC[aC] = DC;
          this.sheet = new oC.CSSStyleSheet, KC.set(lC, this)
        } else this.styleTag = lC.createElement("style"), DC && this.styleTag.setAttribute("nonce", DC);
        this.modules = [], CC[aC] = this
      }
      mount(CC, DC) {
        let lC = this.sheet,
          oC = 0,
          aC = 0;
        for (let PC = 0; PC < CC.length; PC++) {
          let DC = CC[PC],
            AC = this.modules.indexOf(DC);
          if (AC < aC && AC > -1 && (this.modules.splice(AC, 1), aC--, AC = -1), -1 == AC) {
            if (this.modules.splice(aC++, 0, DC), lC)
              for (let CC = 0; CC < DC.rules.length; CC++) lC.insertRule(DC.rules[CC], oC++)
          } else {
            for (; aC < AC;) oC += this.modules[aC++].rules.length;
            oC += DC.rules.length, aC++
          }
        }
        if (lC) DC.adoptedStyleSheets.indexOf(this.sheet) < 0 && (DC.adoptedStyleSheets = [this.sheet, ...DC.adoptedStyleSheets]);
        else {
          let CC = "";
          for (let DC = 0; DC < this.modules.length; DC++) CC += this.modules[DC].getRules() + "\n";
          this.styleTag.textContent = CC;
          let lC = DC.head || DC;
          this.styleTag.parentNode != lC && lC.insertBefore(this.styleTag, lC.firstChild)
        }
      }
      setNonce(CC) {
        this.styleTag && this.styleTag.getAttribute("nonce") != CC && this.styleTag.setAttribute("nonce", CC)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);