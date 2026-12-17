export const id = 367;
export const ids = [367];
export const modules = {
  55746: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => rj,
      g: () => Sj,
      h: () => fj,
      j: () => TU,
      k: () => Yj,
      n: () => wU,
      o: () => Aj
    });
    var nU = eU(55755),
      FU = eU(55757),
      OU = eU(55778);
    class pU {
      constructor(UU, jU, eU, nU) {
        this.state = UU, this.pos = jU, this.explicit = eU, this.view = nU, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(UU) {
        let jU = (0, OU.fb)(this.state).resolveInner(this.pos, -1);
        for (; jU && UU.indexOf(jU.name) < 0;) jU = jU.parent;
        return jU ? {
          from: jU.from,
          to: this.pos,
          text: this.state.sliceDoc(jU.from, this.pos),
          type: jU.type
        } : null
      }
      matchBefore(UU) {
        let jU = this.state.doc.lineAt(this.pos),
          eU = Math.max(jU.from, this.pos - 250),
          nU = jU.text.slice(eU - jU.from, this.pos - jU.from),
          FU = nU.search(AU(UU, !1));
        return FU < 0 ? null : {
          from: eU + FU,
          to: this.pos,
          text: nU.slice(FU)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(UU, jU, eU) {
        "abort" == UU && this.abortListeners && (this.abortListeners.push(jU), eU && eU.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function KU(UU) {
      let jU = Object.keys(UU).join(""),
        eU = /\w/.test(jU);
      return eU && (jU = jU.replace(/\w/g, "")), `[${eU?"\\w":""}${jU.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function TU(UU) {
      let jU = UU.map((UU => "string" == typeof UU ? {
          label: UU
        } : UU)),
        [eU, nU] = jU.every((UU => /^\w+$/.test(UU.label))) ? [/\w*$/, /\w+$/] : function(UU) {
          let jU = Object.create(null),
            eU = Object.create(null);
          for (let {
              label: FU
            }
            of UU) {
            jU[FU[0]] = !0;
            for (let UU = 1; UU < FU.length; UU++) eU[FU[UU]] = !0
          }
          let nU = KU(jU) + KU(eU) + "*$";
          return [new RegExp("^" + nU), new RegExp(nU)]
        }(jU);
      return UU => {
        let FU = UU.matchBefore(nU);
        return FU || UU.explicit ? {
          from: FU ? FU.from : UU.pos,
          options: jU,
          validFor: eU
        } : null
      }
    }

    function wU(UU, jU) {
      return eU => {
        for (let jU = (0, OU.fb)(eU.state).resolveInner(eU.pos, -1); jU; jU = jU.parent) {
          if (UU.indexOf(jU.name) > -1) return null;
          if (jU.type.isTop) break
        }
        return jU(eU)
      }
    }
    class qU {
      constructor(UU, jU, eU, nU) {
        this.completion = UU, this.source = jU, this.match = eU, this.score = nU
      }
    }

    function uU(UU) {
      return UU.selection.main.from
    }

    function AU(UU, jU) {
      var eU;
      let {
        source: nU
      } = UU, FU = jU && "^" != nU[0], OU = "$" != nU[nU.length - 1];
      return FU || OU ? new RegExp(`${FU?"^":""}(?:${nU})${OU?"$":""}`, null !== (eU = UU.flags) && void 0 !== eU ? eU : UU.ignoreCase ? "i" : "") : UU
    }
    const lU = nU.c.define();

    function JU(UU, jU, eU, FU) {
      let {
        main: OU
      } = UU.selection, pU = eU - OU.from, KU = FU - OU.from;
      return {
        ...UU.changeByRange((TU => {
          if (TU != OU && eU != FU && UU.sliceDoc(TU.from + pU, TU.from + KU) != UU.sliceDoc(eU, FU)) return {
            range: TU
          };
          let wU = UU.toText(jU);
          return {
            changes: {
              from: TU.from + pU,
              to: FU == OU.from ? TU.to : TU.from + KU,
              insert: wU
            },
            range: nU.l.cursor(TU.from + pU + wU.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const WU = new WeakMap;

    function aU(UU) {
      if (!Array.isArray(UU)) return UU;
      let jU = WU.get(UU);
      return jU || WU.set(UU, jU = TU(UU)), jU
    }
    const zU = nU.A.define(),
      fU = nU.A.define();
    class tU {
      constructor(UU) {
        this.pattern = UU, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let jU = 0; jU < UU.length;) {
          let eU = (0, nU.K)(UU, jU),
            FU = (0, nU.M)(eU);
          this.chars.push(eU);
          let OU = UU.slice(jU, jU + FU),
            pU = OU.toUpperCase();
          this.folded.push((0, nU.K)(pU == OU ? OU.toLowerCase() : pU, 0)), jU += FU
        }
        this.astral = UU.length != this.chars.length
      }
      ret(UU, jU) {
        return this.score = UU, this.matched = jU, this
      }
      match(UU) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (UU.length < this.pattern.length) return null;
        let {
          chars: jU,
          folded: eU,
          any: FU,
          precise: OU,
          byWord: pU
        } = this;
        if (1 == jU.length) {
          let FU = (0, nU.K)(UU, 0),
            OU = (0, nU.M)(FU),
            pU = OU == UU.length ? 0 : -100;
          if (FU == jU[0]);
          else {
            if (FU != eU[0]) return null;
            pU += -200
          }
          return this.ret(pU, [0, OU])
        }
        let KU = UU.indexOf(this.pattern);
        if (0 == KU) return this.ret(UU.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let TU = jU.length,
          wU = 0;
        if (KU < 0) {
          for (let OU = 0, pU = Math.min(UU.length, 200); OU < pU && wU < TU;) {
            let pU = (0, nU.K)(UU, OU);
            pU != jU[wU] && pU != eU[wU] || (FU[wU++] = OU), OU += (0, nU.M)(pU)
          }
          if (wU < TU) return null
        }
        let qU = 0,
          uU = 0,
          AU = !1,
          lU = 0,
          JU = -1,
          WU = -1,
          aU = /[a-z]/.test(UU),
          zU = !0;
        for (let fU = 0, tU = Math.min(UU.length, 200), HU = 0; fU < tU && uU < TU;) {
          let FU = (0, nU.K)(UU, fU);
          KU < 0 && (qU < TU && FU == jU[qU] && (OU[qU++] = fU), lU < TU && (FU == jU[lU] || FU == eU[lU] ? (0 == lU && (JU = fU), WU = fU + 1, lU++) : lU = 0));
          let wU, tU = FU < 255 ? FU >= 48 && FU <= 57 || FU >= 97 && FU <= 122 ? 2 : FU >= 65 && FU <= 90 ? 1 : 0 : (wU = (0, nU.ab)(FU)) != wU.toLowerCase() ? 1 : wU != wU.toUpperCase() ? 2 : 0;
          (!fU || 1 == tU && aU || 0 == HU && 0 != tU) && (jU[uU] == FU || eU[uU] == FU && (AU = !0) ? pU[uU++] = fU : pU.length && (zU = !1)), HU = tU, fU += (0, nU.M)(FU)
        }
        return uU == TU && 0 == pU[0] && zU ? this.result((AU ? -200 : 0) - 100, pU, UU) : lU == TU && 0 == JU ? this.ret(-200 - UU.length + (WU == UU.length ? 0 : -100), [0, WU]) : KU > -1 ? this.ret(-700 - UU.length, [KU, KU + this.pattern.length]) : lU == TU ? this.ret(-900 - UU.length, [JU, WU]) : uU == TU ? this.result((AU ? -200 : 0) - 100 - 700 + (zU ? 0 : -1100), pU, UU) : 2 == jU.length ? null : this.result((FU[0] ? -700 : 0) - 200 - 1100, FU, UU)
      }
      result(UU, jU, eU) {
        let FU = [],
          OU = 0;
        for (let pU of jU) {
          let UU = pU + (this.astral ? (0, nU.M)((0, nU.K)(eU, pU)) : 1);
          OU && FU[OU - 1] == pU ? FU[OU - 1] = UU : (FU[OU++] = pU, FU[OU++] = UU)
        }
        return this.ret(UU - eU.length, FU)
      }
    }
    class HU {
      constructor(UU) {
        this.pattern = UU, this.matched = [], this.score = 0, this.folded = UU.toLowerCase()
      }
      match(UU) {
        if (UU.length < this.pattern.length) return null;
        let jU = UU.slice(0, this.pattern.length),
          eU = jU == this.pattern ? 0 : jU.toLowerCase() == this.folded ? -200 : null;
        return null == eU ? null : (this.matched = [0, jU.length], this.score = eU + (UU.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const DU = nU.q.define({
      combine: UU => (0, nU.Q)(UU, {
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
        positionInfo: LU,
        filterStrict: !1,
        compareCompletions: (UU, jU) => (UU.sortText || UU.label).localeCompare(jU.sortText || jU.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (UU, jU) => UU && jU,
        closeOnBlur: (UU, jU) => UU && jU,
        icons: (UU, jU) => UU && jU,
        tooltipClass: (UU, jU) => eU => RU(UU(eU), jU(eU)),
        optionClass: (UU, jU) => eU => RU(UU(eU), jU(eU)),
        addToOptions: (UU, jU) => UU.concat(jU),
        filterStrict: (UU, jU) => UU || jU
      })
    });

    function RU(UU, jU) {
      return UU ? jU ? UU + " " + jU : UU : jU
    }

    function LU(UU, jU, eU, nU, OU, pU) {
      let KU, TU, wU = UU.textDirection == FU.f.RTL,
        qU = wU,
        uU = !1,
        AU = "top",
        lU = jU.left - OU.left,
        JU = OU.right - jU.right,
        WU = nU.right - nU.left,
        aU = nU.bottom - nU.top;
      if (qU && lU < Math.min(WU, JU) ? qU = !1 : !qU && JU < Math.min(WU, lU) && (qU = !0), WU <= (qU ? lU : JU)) KU = Math.max(OU.top, Math.min(eU.top, OU.bottom - aU)) - jU.top, TU = Math.min(400, qU ? lU : JU);
      else {
        uU = !0, TU = Math.min(400, (wU ? jU.right : OU.right - jU.left) - 30);
        let UU = OU.bottom - jU.bottom;
        UU >= aU || UU > jU.top ? KU = eU.bottom - jU.top : (AU = "bottom", KU = jU.bottom - eU.top)
      }
      return {
        style: `${AU}: ${KU/((jU.bottom-jU.top)/pU.offsetHeight)}px; max-width: ${TU/((jU.right-jU.left)/pU.offsetWidth)}px`,
        class: "cm-completionInfo-" + (uU ? wU ? "left-narrow" : "right-narrow" : qU ? "left" : "right")
      }
    }
    const SU = nU.A.define();

    function cU(UU, jU, eU) {
      if (UU <= eU) return {
        from: 0,
        to: UU
      };
      if (jU < 0 && (jU = 0), jU <= UU >> 1) {
        let UU = Math.floor(jU / eU);
        return {
          from: UU * eU,
          to: (UU + 1) * eU
        }
      }
      let nU = Math.floor((UU - jU) / eU);
      return {
        from: UU - (nU + 1) * eU,
        to: UU - nU * eU
      }
    }
    class NU {
      constructor(UU, jU, eU) {
        this.view = UU, this.stateField = jU, this.applyCompletion = eU, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: UU => this.placeInfo(UU),
          key: this
        }, this.space = null, this.currentClass = "";
        let nU = UU.state.field(jU),
          {
            options: FU,
            selected: OU
          } = nU.open,
          pU = UU.state.facet(DU);
        this.optionContent = function(UU) {
          let jU = UU.addToOptions.slice();
          return UU.icons && jU.push({
            render(UU) {
              let jU = document.createElement("div");
              return jU.classList.add("cm-completionIcon"), UU.type && jU.classList.add(...UU.type.split(/\s+/g).map((UU => "cm-completionIcon-" + UU))), jU.setAttribute("aria-hidden", "true"), jU
            },
            position: 20
          }), jU.push({
            render(UU, jU, eU, nU) {
              let FU = document.createElement("span");
              FU.className = "cm-completionLabel";
              let OU = UU.displayLabel || UU.label,
                pU = 0;
              for (let KU = 0; KU < nU.length;) {
                let UU = nU[KU++],
                  jU = nU[KU++];
                UU > pU && FU.appendChild(document.createTextNode(OU.slice(pU, UU)));
                let eU = FU.appendChild(document.createElement("span"));
                eU.appendChild(document.createTextNode(OU.slice(UU, jU))), eU.className = "cm-completionMatchedText", pU = jU
              }
              return pU < OU.length && FU.appendChild(document.createTextNode(OU.slice(pU))), FU
            },
            position: 50
          }, {
            render(UU) {
              if (!UU.detail) return null;
              let jU = document.createElement("span");
              return jU.className = "cm-completionDetail", jU.textContent = UU.detail, jU
            },
            position: 80
          }), jU.sort(((UU, jU) => UU.position - jU.position)).map((UU => UU.render))
        }(pU), this.optionClass = pU.optionClass, this.tooltipClass = pU.tooltipClass, this.range = cU(FU.length, OU, pU.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(UU.state), this.dom.addEventListener("mousedown", (eU => {
          let {
            options: nU
          } = UU.state.field(jU).open;
          for (let jU, FU = eU.target; FU && FU != this.dom; FU = FU.parentNode)
            if ("LI" == FU.nodeName && (jU = /-(\d+)$/.exec(FU.id)) && +jU[1] < nU.length) return this.applyCompletion(UU, nU[+jU[1]]), void eU.preventDefault();
          if (eU.target == this.list) {
            let jU = this.list.classList.contains("cm-completionListIncompleteTop") && eU.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && eU.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != jU && (UU.dispatch({
              effects: SU.of(jU)
            }), eU.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (jU => {
          let eU = UU.state.field(this.stateField, !1);
          eU && eU.tooltip && UU.state.facet(DU).closeOnBlur && jU.relatedTarget != UU.contentDOM && UU.dispatch({
            effects: fU.of(null)
          })
        })), this.showOptions(FU, nU.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(UU, jU) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(UU, jU, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(UU) {
        var jU;
        let eU = UU.state.field(this.stateField),
          nU = UU.startState.field(this.stateField);
        if (this.updateTooltipClass(UU.state), eU != nU) {
          let {
            options: FU,
            selected: OU,
            disabled: pU
          } = eU.open;
          nU.open && nU.open.options == FU || (this.range = cU(FU.length, OU, UU.state.facet(DU).maxRenderedOptions), this.showOptions(FU, eU.id)), this.updateSel(), pU != (null === (jU = nU.open) || void 0 === jU ? void 0 : jU.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!pU)
        }
      }
      updateTooltipClass(UU) {
        let jU = this.tooltipClass(UU);
        if (jU != this.currentClass) {
          for (let UU of this.currentClass.split(" ")) UU && this.dom.classList.remove(UU);
          for (let UU of jU.split(" ")) UU && this.dom.classList.add(UU);
          this.currentClass = jU
        }
      }
      positioned(UU) {
        this.space = UU, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let UU = this.view.state.field(this.stateField),
          jU = UU.open;
        (jU.selected > -1 && jU.selected < this.range.from || jU.selected >= this.range.to) && (this.range = cU(jU.options.length, jU.selected, this.view.state.facet(DU).maxRenderedOptions), this.showOptions(jU.options, UU.id));
        let eU = this.updateSelectedOption(jU.selected);
        if (eU) {
          this.destroyInfo();
          let {
            completion: nU
          } = jU.options[jU.selected], {
            info: OU
          } = nU;
          if (!OU) return;
          let pU = "string" === typeof OU ? document.createTextNode(OU) : OU(nU);
          if (!pU) return;
          "then" in pU ? pU.then((jU => {
            jU && this.view.state.field(this.stateField, !1) == UU && this.addInfoPane(jU, nU)
          })).catch((UU => (0, FU.T)(this.view.state, UU, "completion info"))) : (this.addInfoPane(pU, nU), eU.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(UU, jU) {
        this.destroyInfo();
        let eU = this.info = document.createElement("div");
        if (eU.className = "cm-tooltip cm-completionInfo", eU.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != UU.nodeType) eU.appendChild(UU), this.infoDestroy = null;
        else {
          let {
            dom: jU,
            destroy: nU
          } = UU;
          eU.appendChild(jU), this.infoDestroy = nU || null
        }
        this.dom.appendChild(eU), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(UU) {
        let jU = null;
        for (let eU = this.list.firstChild, nU = this.range.from; eU; eU = eU.nextSibling, nU++) "LI" == eU.nodeName && eU.id ? nU == UU ? eU.hasAttribute("aria-selected") || (eU.setAttribute("aria-selected", "true"), jU = eU) : eU.hasAttribute("aria-selected") && (eU.removeAttribute("aria-selected"), eU.removeAttribute("aria-describedby")) : nU--;
        return jU && function(UU, jU) {
          let eU = UU.getBoundingClientRect(),
            nU = jU.getBoundingClientRect(),
            FU = eU.height / UU.offsetHeight;
          nU.top < eU.top ? UU.scrollTop -= (eU.top - nU.top) / FU : nU.bottom > eU.bottom && (UU.scrollTop += (nU.bottom - eU.bottom) / FU)
        }(this.list, jU), jU
      }
      measureInfo() {
        let UU = this.dom.querySelector("[aria-selected]");
        if (!UU || !this.info) return null;
        let jU = this.dom.getBoundingClientRect(),
          eU = this.info.getBoundingClientRect(),
          nU = UU.getBoundingClientRect(),
          FU = this.space;
        if (!FU) {
          let UU = this.dom.ownerDocument.documentElement;
          FU = {
            left: 0,
            top: 0,
            right: UU.clientWidth,
            bottom: UU.clientHeight
          }
        }
        return nU.top > Math.min(FU.bottom, jU.bottom) - 10 || nU.bottom < Math.max(FU.top, jU.top) + 10 ? null : this.view.state.facet(DU).positionInfo(this.view, jU, nU, eU, FU, this.dom)
      }
      placeInfo(UU) {
        this.info && (UU ? (UU.style && (this.info.style.cssText = UU.style), this.info.className = "cm-tooltip cm-completionInfo " + (UU.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(UU, jU, eU) {
        const nU = document.createElement("ul");
        nU.id = jU, nU.setAttribute("role", "listbox"), nU.setAttribute("aria-expanded", "true"), nU.setAttribute("aria-label", this.view.state.phrase("Completions")), nU.addEventListener("mousedown", (UU => {
          UU.target == nU && UU.preventDefault()
        }));
        let FU = null;
        for (let OU = eU.from; OU < eU.to; OU++) {
          let {
            completion: pU,
            match: KU
          } = UU[OU], {
            section: TU
          } = pU;
          if (TU) {
            let UU = "string" == typeof TU ? TU : TU.name;
            if (UU != FU && (OU > eU.from || 0 == eU.from))
              if (FU = UU, "string" != typeof TU && TU.header) nU.appendChild(TU.header(TU));
              else {
                nU.appendChild(document.createElement("completion-section")).textContent = UU
              }
          }
          const wU = nU.appendChild(document.createElement("li"));
          wU.id = jU + "-" + OU, wU.setAttribute("role", "option");
          let qU = this.optionClass(pU);
          qU && (wU.className = qU);
          for (let UU of this.optionContent) {
            let jU = UU(pU, this.view.state, this.view, KU);
            jU && wU.appendChild(jU)
          }
        }
        return eU.from && nU.classList.add("cm-completionListIncompleteTop"), eU.to < UU.length && nU.classList.add("cm-completionListIncompleteBottom"), nU
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function XU(UU, jU) {
      return eU => new NU(eU, UU, jU)
    }

    function oU(UU) {
      return 100 * (UU.boost || 0) + (UU.apply ? 10 : 0) + (UU.info ? 5 : 0) + (UU.type ? 1 : 0)
    }
    class EU {
      constructor(UU, jU, eU, nU, FU, OU) {
        this.options = UU, this.attrs = jU, this.tooltip = eU, this.timestamp = nU, this.selected = FU, this.disabled = OU
      }
      setSelected(UU, jU) {
        return UU == this.selected || UU >= this.options.length ? this : new EU(this.options, YU(jU, UU), this.tooltip, this.timestamp, UU, this.disabled)
      }
      static build(UU, jU, eU, nU, FU, OU) {
        if (nU && !OU && UU.some((UU => UU.isPending))) return nU.setDisabled();
        let pU = function(UU, jU) {
          let eU = [],
            nU = null,
            FU = null,
            OU = UU => {
              eU.push(UU);
              let {
                section: jU
              } = UU.completion;
              if (jU) {
                nU || (nU = []);
                let UU = "string" == typeof jU ? jU : jU.name;
                nU.some((jU => jU.name == UU)) || nU.push("string" == typeof jU ? {
                  name: UU
                } : jU)
              }
            },
            pU = jU.facet(DU);
          for (let uU of UU)
            if (uU.hasResult()) {
              let UU = uU.result.getMatch;
              if (!1 === uU.result.filter)
                for (let jU of uU.result.options) OU(new qU(jU, uU.source, UU ? UU(jU) : [], 1e9 - eU.length));
              else {
                let eU, nU = jU.sliceDoc(uU.from, uU.to),
                  KU = pU.filterStrict ? new HU(nU) : new tU(nU);
                for (let jU of uU.result.options)
                  if (eU = KU.match(jU.label)) {
                    let nU = jU.displayLabel ? UU ? UU(jU, eU.matched) : [] : eU.matched,
                      pU = eU.score + (jU.boost || 0);
                    if (OU(new qU(jU, uU.source, nU, pU)), "object" == typeof jU.section && "dynamic" === jU.section.rank) {
                      let {
                        name: UU
                      } = jU.section;
                      FU || (FU = Object.create(null)), FU[UU] = Math.max(pU, FU[UU] || -1e9)
                    }
                  }
              }
            } if (nU) {
            let UU = Object.create(null),
              jU = 0,
              OU = (UU, jU) => ("dynamic" === UU.rank && "dynamic" === jU.rank ? FU[jU.name] - FU[UU.name] : 0) || ("number" == typeof UU.rank ? UU.rank : 1e9) - ("number" == typeof jU.rank ? jU.rank : 1e9) || (UU.name < jU.name ? -1 : 1);
            for (let eU of nU.sort(OU)) jU -= 1e5, UU[eU.name] = jU;
            for (let nU of eU) {
              let {
                section: jU
              } = nU.completion;
              jU && (nU.score += UU["string" == typeof jU ? jU : jU.name])
            }
          }
          let KU = [],
            TU = null,
            wU = pU.compareCompletions;
          for (let qU of eU.sort(((UU, jU) => jU.score - UU.score || wU(UU.completion, jU.completion)))) {
            let UU = qU.completion;
            !TU || TU.label != UU.label || TU.detail != UU.detail || null != TU.type && null != UU.type && TU.type != UU.type || TU.apply != UU.apply || TU.boost != UU.boost ? KU.push(qU) : oU(qU.completion) > oU(TU) && (KU[KU.length - 1] = qU), TU = qU.completion
          }
          return KU
        }(UU, jU);
        if (!pU.length) return nU && UU.some((UU => UU.isPending)) ? nU.setDisabled() : null;
        let KU = jU.facet(DU).selectOnOpen ? 0 : -1;
        if (nU && nU.selected != KU && -1 != nU.selected) {
          let UU = nU.options[nU.selected].completion;
          for (let jU = 0; jU < pU.length; jU++)
            if (pU[jU].completion == UU) {
              KU = jU;
              break
            }
        }
        return new EU(pU, YU(eU, KU), {
          pos: UU.reduce(((UU, jU) => jU.hasResult() ? Math.min(UU, jU.from) : UU), 1e8),
          create: QU,
          above: FU.aboveCursor
        }, nU ? nU.timestamp : Date.now(), KU, !1)
      }
      map(UU) {
        return new EU(this.options, this.attrs, {
          ...this.tooltip,
          pos: UU.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new EU(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class BU {
      constructor(UU, jU, eU) {
        this.active = UU, this.id = jU, this.open = eU
      }
      static start() {
        return new BU(IU, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(UU) {
        let {
          state: jU
        } = UU, eU = jU.facet(DU), nU = (eU.override || jU.languageDataAt("autocomplete", uU(jU)).map(aU)).map((jU => (this.active.find((UU => UU.source == jU)) || new hU(jU, this.active.some((UU => 0 != UU.state)) ? 1 : 0)).update(UU, eU)));
        nU.length == this.active.length && nU.every(((UU, jU) => UU == this.active[jU])) && (nU = this.active);
        let FU = this.open,
          OU = UU.effects.some((UU => UU.is(yU)));
        FU && UU.docChanged && (FU = FU.map(UU.changes)), UU.selection || nU.some((jU => jU.hasResult() && UU.changes.touchesRange(jU.from, jU.to))) || ! function(UU, jU) {
          if (UU == jU) return !0;
          for (let eU = 0, nU = 0;;) {
            for (; eU < UU.length && !UU[eU].hasResult();) eU++;
            for (; nU < jU.length && !jU[nU].hasResult();) nU++;
            let FU = eU == UU.length,
              OU = nU == jU.length;
            if (FU || OU) return FU == OU;
            if (UU[eU++].result != jU[nU++].result) return !1
          }
        }(nU, this.active) || OU ? FU = EU.build(nU, jU, this.id, FU, eU, OU) : FU && FU.disabled && !nU.some((UU => UU.isPending)) && (FU = null), !FU && nU.every((UU => !UU.isPending)) && nU.some((UU => UU.hasResult())) && (nU = nU.map((UU => UU.hasResult() ? new hU(UU.source, 0) : UU)));
        for (let pU of UU.effects) pU.is(SU) && (FU = FU && FU.setSelected(pU.value, this.id));
        return nU == this.active && FU == this.open ? this : new BU(nU, this.id, FU)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? ZU : rU
      }
    }
    const ZU = {
        "aria-autocomplete": "list"
      },
      rU = {};

    function YU(UU, jU) {
      let eU = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": UU
      };
      return jU > -1 && (eU["aria-activedescendant"] = UU + "-" + jU), eU
    }
    const IU = [];

    function GU(UU, jU) {
      if (UU.isUserEvent("input.complete")) {
        let eU = UU.annotation(lU);
        if (eU && jU.activateOnCompletion(eU)) return 12
      }
      let eU = UU.isUserEvent("input.type");
      return eU && jU.activateOnTyping ? 5 : eU ? 1 : UU.isUserEvent("delete.backward") ? 2 : UU.selection ? 8 : UU.docChanged ? 16 : 0
    }
    class hU {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = UU, this.state = jU, this.explicit = eU
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(UU, jU) {
        let eU = GU(UU, jU),
          nU = this;
        (8 & eU || 16 & eU && this.touches(UU)) && (nU = new hU(nU.source, 0)), 4 & eU && 0 == nU.state && (nU = new hU(this.source, 1)), nU = nU.updateFor(UU, eU);
        for (let FU of UU.effects)
          if (FU.is(zU)) nU = new hU(nU.source, 1, FU.value);
          else if (FU.is(fU)) nU = new hU(nU.source, 0);
        else if (FU.is(yU))
          for (let UU of FU.value) UU.source == nU.source && (nU = UU);
        return nU
      }
      updateFor(UU, jU) {
        return this.map(UU.changes)
      }
      map(UU) {
        return this
      }
      touches(UU) {
        return UU.changes.touchesRange(uU(UU.state))
      }
    }
    class VU extends hU {
      constructor(UU, jU, eU, nU, FU, OU) {
        super(UU, 3, jU), this.limit = eU, this.result = nU, this.from = FU, this.to = OU
      }
      hasResult() {
        return !0
      }
      updateFor(UU, jU) {
        var eU;
        if (!(3 & jU)) return this.map(UU.changes);
        let nU = this.result;
        nU.map && !UU.changes.empty && (nU = nU.map(nU, UU.changes));
        let FU = UU.changes.mapPos(this.from),
          OU = UU.changes.mapPos(this.to, 1),
          KU = uU(UU.state);
        if (KU > OU || !nU || 2 & jU && (uU(UU.startState) == this.from || KU < this.limit)) return new hU(this.source, 4 & jU ? 1 : 0);
        let TU = UU.changes.mapPos(this.limit);
        return function(UU, jU, eU, nU) {
          if (!UU) return !1;
          let FU = jU.sliceDoc(eU, nU);
          return "function" == typeof UU ? UU(FU, eU, nU, jU) : AU(UU, !0).test(FU)
        }(nU.validFor, UU.state, FU, OU) ? new VU(this.source, this.explicit, TU, nU, FU, OU) : nU.update && (nU = nU.update(nU, FU, OU, new pU(UU.state, KU, !1))) ? new VU(this.source, this.explicit, TU, nU, nU.from, null !== (eU = nU.to) && void 0 !== eU ? eU : uU(UU.state)) : new hU(this.source, 1, this.explicit)
      }
      map(UU) {
        if (UU.empty) return this;
        return (this.result.map ? this.result.map(this.result, UU) : this.result) ? new VU(this.source, this.explicit, UU.mapPos(this.limit), this.result, UU.mapPos(this.from), UU.mapPos(this.to, 1)) : new hU(this.source, 0)
      }
      touches(UU) {
        return UU.changes.touchesRange(this.from, this.to)
      }
    }
    const yU = nU.A.define({
        map: (UU, jU) => UU.map((UU => UU.map(jU)))
      }),
      iU = nU.B.define({
        create: () => BU.start(),
        update: (UU, jU) => UU.update(jU),
        provide: UU => [FU.gb.from(UU, (UU => UU.tooltip)), FU.i.contentAttributes.from(UU, (UU => UU.attrs))]
      });

    function gU(UU, jU) {
      const eU = jU.completion.apply || jU.completion.label;
      let nU = UU.state.field(iU).active.find((UU => UU.source == jU.source));
      return nU instanceof VU && ("string" == typeof eU ? UU.dispatch({
        ...JU(UU.state, eU, nU.from, nU.to),
        annotations: lU.of(jU.completion)
      }) : eU(UU, jU.completion, nU.from, nU.to), !0)
    }
    const QU = XU(iU, gU);

    function CU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return eU => {
        let nU = eU.state.field(iU, !1);
        if (!nU || !nU.open || nU.open.disabled || Date.now() - nU.open.timestamp < eU.state.facet(DU).interactionDelay) return !1;
        let OU, pU = 1;
        "page" == jU && (OU = (0, FU.A)(eU, nU.open.tooltip)) && (pU = Math.max(2, Math.floor(OU.dom.offsetHeight / OU.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: KU
        } = nU.open.options, TU = nU.open.selected > -1 ? nU.open.selected + pU * (UU ? 1 : -1) : UU ? 0 : KU - 1;
        return TU < 0 ? TU = "page" == jU ? 0 : KU - 1 : TU >= KU && (TU = "page" == jU ? KU - 1 : 0), eU.dispatch({
          effects: SU.of(TU)
        }), !0
      }
    }
    const mU = UU => !!UU.state.field(iU, !1) && (UU.dispatch({
      effects: zU.of(!0)
    }), !0);
    class kU {
      constructor(UU, jU) {
        this.active = UU, this.context = jU, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const sU = FU.k.fromClass(class {
        constructor(UU) {
          this.view = UU, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let jU of UU.state.field(iU).active) jU.isPending && this.startQuery(jU)
        }
        update(UU) {
          let jU = UU.state.field(iU),
            eU = UU.state.facet(DU);
          if (!UU.selectionSet && !UU.docChanged && UU.startState.field(iU) == jU) return;
          let nU = UU.transactions.some((UU => {
            let jU = GU(UU, eU);
            return 8 & jU || (UU.selection || UU.docChanged) && !(3 & jU)
          }));
          for (let KU = 0; KU < this.running.length; KU++) {
            let jU = this.running[KU];
            if (nU || jU.context.abortOnDocChange && UU.docChanged || jU.updates.length + UU.transactions.length > 50 && Date.now() - jU.time > 1e3) {
              for (let UU of jU.context.abortListeners) try {
                UU()
              } catch (pU) {
                (0, FU.T)(this.view.state, pU)
              }
              jU.context.abortListeners = null, this.running.splice(KU--, 1)
            } else jU.updates.push(...UU.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), UU.transactions.some((UU => UU.effects.some((UU => UU.is(zU))))) && (this.pendingStart = !0);
          let OU = this.pendingStart ? 50 : eU.activateOnTypingDelay;
          if (this.debounceUpdate = jU.active.some((UU => UU.isPending && !this.running.some((jU => jU.active.source == UU.source)))) ? setTimeout((() => this.startUpdate()), OU) : -1, 0 != this.composing)
            for (let FU of UU.transactions) FU.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && FU.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: UU
          } = this.view, jU = UU.field(iU);
          for (let eU of jU.active) eU.isPending && !this.running.some((UU => UU.active.source == eU.source)) && this.startQuery(eU);
          this.running.length && jU.open && jU.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(DU).updateSyncTime))
        }
        startQuery(UU) {
          let {
            state: jU
          } = this.view, eU = uU(jU), nU = new pU(jU, eU, UU.explicit, this.view), OU = new kU(UU, nU);
          this.running.push(OU), Promise.resolve(UU.source(nU)).then((UU => {
            OU.context.aborted || (OU.done = UU || null, this.scheduleAccept())
          }), (UU => {
            this.view.dispatch({
              effects: fU.of(null)
            }), (0, FU.T)(this.view.state, UU)
          }))
        }
        scheduleAccept() {
          this.running.every((UU => void 0 !== UU.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(DU).updateSyncTime))
        }
        accept() {
          var UU;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let jU = [],
            eU = this.view.state.facet(DU),
            nU = this.view.state.field(iU);
          for (let FU = 0; FU < this.running.length; FU++) {
            let OU = this.running[FU];
            if (void 0 === OU.done) continue;
            if (this.running.splice(FU--, 1), OU.done) {
              let nU = uU(OU.updates.length ? OU.updates[0].startState : this.view.state),
                FU = Math.min(nU, OU.done.from + (OU.active.explicit ? 0 : 1)),
                pU = new VU(OU.active.source, OU.active.explicit, FU, OU.done, OU.done.from, null !== (UU = OU.done.to) && void 0 !== UU ? UU : nU);
              for (let UU of OU.updates) pU = pU.update(UU, eU);
              if (pU.hasResult()) {
                jU.push(pU);
                continue
              }
            }
            let pU = nU.active.find((UU => UU.source == OU.active.source));
            if (pU && pU.isPending)
              if (null == OU.done) {
                let UU = new hU(OU.active.source, 0);
                for (let jU of OU.updates) UU = UU.update(jU, eU);
                UU.isPending || jU.push(UU)
              } else this.startQuery(pU)
          }(jU.length || nU.open && nU.open.disabled) && this.view.dispatch({
            effects: yU.of(jU)
          })
        }
      }, {
        eventHandlers: {
          blur(UU) {
            let jU = this.view.state.field(iU, !1);
            if (jU && jU.tooltip && this.view.state.facet(DU).closeOnBlur) {
              let eU = jU.open && (0, FU.A)(this.view, jU.open.tooltip);
              eU && eU.dom.contains(UU.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: fU.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: zU.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      bU = "object" == typeof navigator && /Win/.test(navigator.platform),
      MU = nU.v.highest(FU.i.domEventHandlers({
        keydown(UU, jU) {
          let eU = jU.state.field(iU, !1);
          if (!eU || !eU.open || eU.open.disabled || eU.open.selected < 0 || UU.key.length > 1 || UU.ctrlKey && (!bU || !UU.altKey) || UU.metaKey) return !1;
          let nU = eU.open.options[eU.open.selected],
            FU = eU.active.find((UU => UU.source == nU.source)),
            OU = nU.completion.commitCharacters || FU.result.commitCharacters;
          return OU && OU.indexOf(UU.key) > -1 && gU(jU, nU), !1
        }
      })),
      xU = FU.i.baseTheme({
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
    class vU {
      constructor(UU, jU, eU, nU) {
        this.field = UU, this.line = jU, this.from = eU, this.to = nU
      }
    }
    class PU {
      constructor(UU, jU, eU) {
        this.field = UU, this.from = jU, this.to = eU
      }
      map(UU) {
        let jU = UU.mapPos(this.from, -1, nU.r.TrackDel),
          eU = UU.mapPos(this.to, 1, nU.r.TrackDel);
        return null == jU || null == eU ? null : new PU(this.field, jU, eU)
      }
    }
    class dU {
      constructor(UU, jU) {
        this.lines = UU, this.fieldPositions = jU
      }
      instantiate(UU, jU) {
        let eU = [],
          nU = [jU],
          FU = UU.doc.lineAt(jU),
          pU = /^\s*/.exec(FU.text)[0];
        for (let TU of this.lines) {
          if (eU.length) {
            let eU = pU,
              FU = /^\t*/.exec(TU)[0].length;
            for (let jU = 0; jU < FU; jU++) eU += UU.facet(OU.W);
            nU.push(jU + eU.length - FU), TU = eU + TU.slice(FU)
          }
          eU.push(TU), jU += TU.length + 1
        }
        let KU = this.fieldPositions.map((UU => new PU(UU.field, nU[UU.line] + UU.from, nU[UU.line] + UU.to)));
        return {
          text: eU,
          pA: KU
        }
      }
      static parse(UU) {
        let jU, eU = [],
          nU = [],
          FU = [];
        for (let OU of UU.split(/\r\n?|\n/)) {
          for (; jU = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(OU);) {
            let UU = jU[1] ? +jU[1] : null,
              pU = jU[2] || jU[3] || "",
              KU = -1,
              TU = pU.replace(/\\[{}]/g, (UU => UU[1]));
            for (let jU = 0; jU < eU.length; jU++)(null != UU ? eU[jU].seq == UU : TU && eU[jU].name == TU) && (KU = jU);
            if (KU < 0) {
              let jU = 0;
              for (; jU < eU.length && (null == UU || null != eU[jU].seq && eU[jU].seq < UU);) jU++;
              eU.splice(jU, 0, {
                seq: UU,
                name: TU
              }), KU = jU;
              for (let UU of FU) UU.field >= KU && UU.field++
            }
            for (let eU of FU)
              if (eU.line == nU.length && eU.from > jU.index) {
                let UU = jU[2] ? 3 + (jU[1] || "").length : 2;
                eU.from -= UU, eU.to -= UU
              } FU.push(new vU(KU, nU.length, jU.index, jU.index + TU.length)), OU = OU.slice(0, jU.index) + pU + OU.slice(jU.index + jU[0].length)
          }
          OU = OU.replace(/\\([{}])/g, ((UU, jU, eU) => {
            for (let OU of FU) OU.line == nU.length && OU.from > eU && (OU.from--, OU.to--);
            return jU
          })), nU.push(OU)
        }
        return new dU(nU, FU)
      }
    }
    let Uj = FU.c.widget({
        widget: new class extends FU.m {
          toDOM() {
            let UU = document.createElement("span");
            return UU.className = "cm-snippetFieldPosition", UU
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      jj = FU.c.mark({
        class: "cm-snippetField"
      });
    class ej {
      constructor(UU, jU) {
        this.pA = UU, this.active = jU, this.deco = FU.c.set(UU.map((UU => (UU.from == UU.to ? Uj : jj).range(UU.from, UU.to))), !0)
      }
      map(UU) {
        let jU = [];
        for (let eU of this.pA) {
          let nU = eU.map(UU);
          if (!nU) return null;
          jU.push(nU)
        }
        return new ej(jU, this.active)
      }
      selectionInsideField(UU) {
        return UU.pA.every((UU => this.pA.some((jU => jU.field == this.active && jU.from <= UU.from && jU.to >= UU.to))))
      }
    }
    const nj = nU.A.define({
        map: (UU, jU) => UU && UU.map(jU)
      }),
      Fj = nU.A.define(),
      Oj = nU.B.define({
        create: () => null,
        update(UU, jU) {
          for (let eU of jU.effects) {
            if (eU.is(nj)) return eU.value;
            if (eU.is(Fj) && UU) return new ej(UU.pA, eU.value)
          }
          return UU && jU.docChanged && (UU = UU.map(jU.changes)), UU && jU.selection && !UU.selectionInsideField(jU.selection) && (UU = null), UU
        },
        provide: UU => FU.i.ZF.from(UU, (UU => UU ? UU.deco : FU.c.none))
      });

    function pj(UU, jU) {
      return nU.l.create(UU.filter((UU => UU.field == jU)).map((UU => nU.l.range(UU.from, UU.to))))
    }

    function Kj(UU) {
      let jU = dU.parse(UU);
      return (UU, eU, FU, OU) => {
        let {
          text: pU,
          pA: KU
        } = jU.instantiate(UU.state, FU), {
          main: TU
        } = UU.state.selection, wU = {
          changes: {
            from: FU,
            to: OU == TU.from ? TU.to : OU,
            insert: nU.F.of(pU)
          },
          scrollIntoView: !0,
          annotations: eU ? [lU.of(eU), nU.H.userEvent.of("input.complete")] : void 0
        };
        if (KU.length && (wU.selection = pj(KU, 0)), KU.some((UU => UU.field > 0))) {
          let jU = new ej(KU, 0),
            eU = wU.effects = [nj.of(jU)];
          void 0 === UU.state.field(Oj, !1) && eU.push(nU.A.appendConfig.of([Oj, uj, lj, xU]))
        }
        UU.dispatch(UU.state.update(wU))
      }
    }

    function Tj(UU) {
      return jU => {
        let {
          state: eU,
          dispatch: nU
        } = jU, FU = eU.field(Oj, !1);
        if (!FU || UU < 0 && 0 == FU.active) return !1;
        let OU = FU.active + UU,
          pU = UU > 0 && !FU.pA.some((jU => jU.field == OU + UU));
        return nU(eU.update({
          selection: pj(FU.pA, OU),
          effects: nj.of(pU ? null : new ej(FU.pA, OU)),
          scrollIntoView: !0
        })), !0
      }
    }
    const wj = [{
        key: "Tab",
        run: Tj(1),
        shift: Tj(-1)
      }, {
        key: "Escape",
        run: UU => {
          let {
            state: jU,
            dispatch: eU
          } = UU;
          return !!jU.field(Oj, !1) && (eU(jU.update({
            effects: nj.of(null)
          })), !0)
        }
      }],
      qj = nU.q.define({
        combine: UU => UU.length ? UU[0] : wj
      }),
      uj = nU.v.highest(FU.M.compute([qj], (UU => UU.facet(qj))));

    function Aj(UU, jU) {
      return {
        ...jU,
        apply: Kj(UU)
      }
    }
    const lj = FU.i.domEventHandlers({
      mousedown(UU, jU) {
        let eU, nU = jU.state.field(Oj, !1);
        if (!nU || null == (eU = jU.posAtCoords({
            x: UU.clientX,
            y: UU.clientY
          }))) return !1;
        let FU = nU.pA.find((UU => UU.from <= eU && UU.to >= eU));
        return !(!FU || FU.field == nU.active) && (jU.dispatch({
          selection: pj(nU.pA, FU.field),
          effects: nj.of(nU.pA.some((UU => UU.field > FU.field)) ? new ej(nU.pA, FU.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const Jj = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      Wj = nU.A.define({
        map(UU, jU) {
          let eU = jU.mapPos(UU, -1, nU.r.TrackAfter);
          return null == eU ? void 0 : eU
        }
      }),
      aj = new class extends nU.z {};
    aj.startSide = 1, aj.endSide = -1;
    const zj = nU.B.define({
      create: () => nU.y.empty,
      update(UU, jU) {
        if (UU = UU.map(jU.changes), jU.selection) {
          let eU = jU.state.doc.lineAt(jU.selection.main.head);
          UU = UU.update({
            filter: UU => UU >= eU.from && UU <= eU.to
          })
        }
        for (let eU of jU.effects) eU.is(Wj) && (UU = UU.update({
          add: [aj.range(eU.value, eU.value + 1)]
        }));
        return UU
      }
    });

    function fj() {
      return [Lj, zj]
    }
    const tj = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function Hj(UU) {
      for (let jU = 0; jU < 16; jU += 2)
        if (tj.charCodeAt(jU) == UU) return tj.charAt(jU + 1);
      return (0, nU.ab)(UU < 128 ? UU : UU + 1)
    }

    function Dj(UU, jU) {
      return UU.languageDataAt("closeBrackets", jU)[0] || Jj
    }
    const Rj = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Lj = FU.i.inputHandler.of(((UU, jU, eU, FU) => {
        if ((Rj ? UU.composing : UU.compositionStarted) || UU.state.readOnly) return !1;
        let OU = UU.state.selection.main;
        if (FU.length > 2 || 2 == FU.length && 1 == (0, nU.M)((0, nU.K)(FU, 0)) || jU != OU.from || eU != OU.to) return !1;
        let pU = function(UU, jU) {
          let eU = Dj(UU, UU.selection.main.head),
            FU = eU.brackets || Jj.brackets;
          for (let OU of FU) {
            let pU = Hj((0, nU.K)(OU, 0));
            if (jU == OU) return pU == OU ? Ej(UU, OU, FU.indexOf(OU + OU + OU) > -1, eU) : Xj(UU, OU, pU, eU.before || Jj.before);
            if (jU == pU && cj(UU, UU.selection.main.from)) return oj(UU, OU, pU)
          }
          return null
        }(UU.state, FU);
        return !!pU && (UU.dispatch(pU), !0)
      })),
      Sj = [{
        key: "Backspace",
        run: UU => {
          let {
            state: jU,
            dispatch: eU
          } = UU;
          if (jU.readOnly) return !1;
          let FU = Dj(jU, jU.selection.main.head).brackets || Jj.brackets,
            OU = null,
            pU = jU.changeByRange((UU => {
              if (UU.empty) {
                let eU = function(UU, jU) {
                  let eU = UU.sliceString(jU - 2, jU);
                  return (0, nU.M)((0, nU.K)(eU, 0)) == eU.length ? eU : eU.slice(1)
                }(jU.doc, UU.head);
                for (let OU of FU)
                  if (OU == eU && Nj(jU.doc, UU.head) == Hj((0, nU.K)(OU, 0))) return {
                    changes: {
                      from: UU.head - OU.length,
                      to: UU.head + OU.length
                    },
                    range: nU.l.cursor(UU.head - OU.length)
                  }
              }
              return {
                range: OU = UU
              }
            }));
          return OU || eU(jU.update(pU, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !OU
        }
      }];

    function cj(UU, jU) {
      let eU = !1;
      return UU.field(zj).between(0, UU.doc.length, (UU => {
        UU == jU && (eU = !0)
      })), eU
    }

    function Nj(UU, jU) {
      let eU = UU.sliceString(jU, jU + 2);
      return eU.slice(0, (0, nU.M)((0, nU.K)(eU, 0)))
    }

    function Xj(UU, jU, eU, FU) {
      let OU = null,
        pU = UU.changeByRange((pU => {
          if (!pU.empty) return {
            changes: [{
              insert: jU,
              from: pU.from
            }, {
              insert: eU,
              from: pU.to
            }],
            effects: Wj.of(pU.to + jU.length),
            range: nU.l.range(pU.anchor + jU.length, pU.head + jU.length)
          };
          let KU = Nj(UU.doc, pU.head);
          return !KU || /\s/.test(KU) || FU.indexOf(KU) > -1 ? {
            changes: {
              insert: jU + eU,
              from: pU.head
            },
            effects: Wj.of(pU.head + jU.length),
            range: nU.l.cursor(pU.head + jU.length)
          } : {
            range: OU = pU
          }
        }));
      return OU ? null : UU.update(pU, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function oj(UU, jU, eU) {
      let FU = null,
        OU = UU.changeByRange((jU => jU.empty && Nj(UU.doc, jU.head) == eU ? {
          changes: {
            from: jU.head,
            to: jU.head + eU.length,
            insert: eU
          },
          range: nU.l.cursor(jU.head + eU.length)
        } : FU = {
          range: jU
        }));
      return FU ? null : UU.update(OU, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Ej(UU, jU, eU, FU) {
      let pU = FU.stringPrefixes || Jj.stringPrefixes,
        KU = null,
        TU = UU.changeByRange((FU => {
          if (!FU.empty) return {
            changes: [{
              insert: jU,
              from: FU.from
            }, {
              insert: jU,
              from: FU.to
            }],
            effects: Wj.of(FU.to + jU.length),
            range: nU.l.range(FU.anchor + jU.length, FU.head + jU.length)
          };
          let TU, wU = FU.head,
            qU = Nj(UU.doc, wU);
          if (qU == jU) {
            if (Bj(UU, wU)) return {
              changes: {
                insert: jU + jU,
                from: wU
              },
              effects: Wj.of(wU + jU.length),
              range: nU.l.cursor(wU + jU.length)
            };
            if (cj(UU, wU)) {
              let FU = eU && UU.sliceDoc(wU, wU + 3 * jU.length) == jU + jU + jU ? jU + jU + jU : jU;
              return {
                changes: {
                  from: wU,
                  to: wU + FU.length,
                  insert: FU
                },
                range: nU.l.cursor(wU + FU.length)
              }
            }
          } else {
            if (eU && UU.sliceDoc(wU - 2 * jU.length, wU) == jU + jU && (TU = Zj(UU, wU - 2 * jU.length, pU)) > -1 && Bj(UU, TU)) return {
              changes: {
                insert: jU + jU + jU + jU,
                from: wU
              },
              effects: Wj.of(wU + jU.length),
              range: nU.l.cursor(wU + jU.length)
            };
            if (UU.charCategorizer(wU)(qU) != nU.h.Word && Zj(UU, wU, pU) > -1 && ! function(UU, jU, eU, nU) {
                let FU = (0, OU.fb)(UU).resolveInner(jU, -1),
                  pU = nU.reduce(((UU, jU) => Math.max(UU, jU.length)), 0);
                for (let OU = 0; OU < 5; OU++) {
                  let OU = UU.sliceDoc(FU.from, Math.min(FU.to, FU.from + eU.length + pU)),
                    KU = OU.indexOf(eU);
                  if (!KU || KU > -1 && nU.indexOf(OU.slice(0, KU)) > -1) {
                    let jU = FU.firstChild;
                    for (; jU && jU.from == FU.from && jU.to - jU.from > eU.length + KU;) {
                      if (UU.sliceDoc(jU.to - eU.length, jU.to) == eU) return !1;
                      jU = jU.firstChild
                    }
                    return !0
                  }
                  let TU = FU.to == jU && FU.parent;
                  if (!TU) break;
                  FU = TU
                }
                return !1
              }(UU, wU, jU, pU)) return {
              changes: {
                insert: jU + jU,
                from: wU
              },
              effects: Wj.of(wU + jU.length),
              range: nU.l.cursor(wU + jU.length)
            }
          }
          return {
            range: KU = FU
          }
        }));
      return KU ? null : UU.update(TU, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Bj(UU, jU) {
      let eU = (0, OU.fb)(UU).resolveInner(jU + 1);
      return eU.parent && eU.from == jU
    }

    function Zj(UU, jU, eU) {
      let FU = UU.charCategorizer(jU);
      if (FU(UU.sliceDoc(jU - 1, jU)) != nU.h.Word) return jU;
      for (let OU of eU) {
        let eU = jU - OU.length;
        if (UU.sliceDoc(eU, jU) == OU && FU(UU.sliceDoc(eU - 1, eU)) != nU.h.Word) return eU
      }
      return -1
    }

    function rj() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [MU, iU, DU.of(UU), sU, Ij, xU]
    }
    const Yj = [{
        key: "Ctrl-Space",
        run: mU
      }, {
        mac: "Alt-`",
        run: mU
      }, {
        mac: "Alt-i",
        run: mU
      }, {
        key: "Escape",
        run: UU => {
          let jU = UU.state.field(iU, !1);
          return !(!jU || !jU.active.some((UU => 0 != UU.state))) && (UU.dispatch({
            effects: fU.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: CU(!0)
      }, {
        key: "ArrowUp",
        run: CU(!1)
      }, {
        key: "PageDown",
        run: CU(!0, "page")
      }, {
        key: "PageUp",
        run: CU(!1, "page")
      }, {
        key: "Enter",
        run: UU => {
          let jU = UU.state.field(iU, !1);
          return !(UU.state.readOnly || !jU || !jU.open || jU.open.selected < 0 || jU.open.disabled || Date.now() - jU.open.timestamp < UU.state.facet(DU).interactionDelay) && gU(UU, jU.open.options[jU.open.selected])
        }
      }],
      Ij = nU.v.highest(FU.M.computeN([DU], (UU => UU.facet(DU).defaultKeymap ? [Yj] : [])))
  },
  55891: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => wU,
      c: () => AU,
      d: () => qU,
      e: () => uU
    });
    var nU = eU(55755);
    class FU {
      constructor(UU, jU, eU, nU) {
        this.origin = UU, this.changes = jU, this.effects = eU, this.clientID = nU
      }
    }
    class OU {
      constructor(UU, jU) {
        this.version = UU, this.unconfirmed = jU
      }
    }
    const pU = nU.q.define({
        combine(UU) {
          let jU = (0, nU.Q)(UU, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: UU => UU
          });
          return null == jU.clientID && (jU.clientID = UU.length && UU[0].generatedID || ""), jU
        }
      }),
      KU = nU.c.define(),
      TU = nU.B.define({
        create: UU => new OU(UU.facet(pU).startVersion, []),
        update(UU, jU) {
          let eU = jU.annotation(KU);
          if (eU) return eU;
          let {
            sharedEffects: nU,
            clientID: TU
          } = jU.startState.facet(pU), wU = nU(jU);
          return wU.length || !jU.changes.empty ? new OU(UU.version, UU.unconfirmed.concat(new FU(jU, jU.changes, wU, TU))) : UU
        }
      });

    function wU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [TU, pU.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, UU))]
    }

    function qU(UU, jU) {
      let {
        version: eU,
        unconfirmed: wU
      } = UU.field(TU), {
        clientID: qU
      } = UU.facet(pU);
      eU += jU.length;
      let uU = [],
        AU = null,
        lU = 0;
      for (let FU of jU) {
        let UU = lU < wU.length ? wU[lU] : null;
        UU && UU.clientID == FU.clientID ? (AU && (AU = AU.map(UU.changes, !0)), uU = nU.A.mapEffects(uU, FU.changes), lU++) : (uU = nU.A.mapEffects(uU, FU.changes), FU.effects && (uU = uU.concat(FU.effects)), AU = AU ? AU.compose(FU.changes) : FU.changes)
      }
      if (lU && (wU = wU.slice(lU)), wU.length && (AU && (wU = wU.map((UU => {
          let jU = UU.changes.map(AU);
          return AU = AU.map(UU.changes, !0), new FU(UU.origin, jU, nU.A.mapEffects(UU.effects, AU), qU)
        }))), uU.length)) {
        let UU = wU.reduce(((UU, jU) => UU.compose(jU.changes)), nU.ChangeSet.empty(wU[0].changes.length));
        uU = nU.A.mapEffects(uU, UU)
      }
      return AU ? UU.update({
        changes: AU,
        effects: uU,
        annotations: [nU.H.addToHistory.of(!1), nU.H.remote.of(!0), KU.of(new OU(eU, wU))],
        filter: !1
      }) : UU.update({
        annotations: [KU.of(new OU(eU, wU))]
      })
    }

    function uU(UU) {
      return UU.field(TU).unconfirmed
    }

    function AU(UU) {
      return UU.field(TU).version
    }
  },
  55796: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => Wj
    });
    var nU = eU(55785);
    class FU {
      constructor(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
        let wU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          qU = arguments.length > 10 ? arguments[10] : void 0;
        this.p = UU, this.stack = jU, this.state = eU, this.reducePos = nU, this.pos = FU, this.score = OU, this.buffer = pU, this.bufferBase = KU, this.curContext = TU, this.lookAhead = wU, this.parent = qU
      }
      toString() {
        return `[${this.stack.filter(((UU,jU)=>jU%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          nU = UU.parser.context;
        return new FU(UU, [], jU, eU, eU, 0, [], 0, nU ? new OU(nU, nU.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(UU, jU) {
        this.stack.push(this.state, jU, this.bufferBase + this.buffer.length), this.state = UU
      }
      reduce(UU) {
        var jU;
        let eU = UU >> 19,
          nU = 65535 & UU,
          {
            parser: FU
          } = this.p,
          OU = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          pU = FU.dynamicPrecedence(nU);
        if (pU && (this.score += pU), 0 == eU) return this.pushState(FU.getGoto(this.state, nU, !0), this.reducePos), nU < FU.minRepeatTerm && this.storeNode(nU, this.reducePos, this.reducePos, OU ? 8 : 4, !0), void this.reduceContext(nU, this.reducePos);
        let KU = this.stack.length - 3 * (eU - 1) - (262144 & UU ? 6 : 0),
          TU = KU ? this.stack[KU - 2] : this.p.pA[0].from,
          wU = this.reducePos - TU;
        wU >= 2e3 && !(null === (jU = this.p.parser.nodeSet.types[nU]) || void 0 === jU ? void 0 : jU.isAnonymous) && (TU == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = wU) : this.p.lastBigReductionSize < wU && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = TU, this.p.lastBigReductionSize = wU));
        let qU = KU ? this.stack[KU - 1] : 0,
          uU = this.bufferBase + this.buffer.length - qU;
        if (nU < FU.minRepeatTerm || 131072 & UU) {
          let UU = FU.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(nU, TU, UU, uU + 4, !0)
        }
        if (262144 & UU) this.state = this.stack[KU];
        else {
          let UU = this.stack[KU - 3];
          this.state = FU.getGoto(UU, nU, !0)
        }
        for (; this.stack.length > KU;) this.stack.pop();
        this.reduceContext(nU, TU)
      }
      storeNode(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          FU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == UU && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let UU = this,
            nU = this.buffer.length;
          if (0 == nU && UU.parent && (nU = UU.bufferBase - UU.parent.bufferBase, UU = UU.parent), nU > 0 && 0 == UU.buffer[nU - 4] && UU.buffer[nU - 1] > -1) {
            if (jU == eU) return;
            if (UU.buffer[nU - 2] >= jU) return void(UU.buffer[nU - 2] = eU)
          }
        }
        if (FU && this.pos != eU) {
          let FU = this.buffer.length;
          if (FU > 0 && (0 != this.buffer[FU - 4] || this.buffer[FU - 1] < 0)) {
            let UU = !1;
            for (let jU = FU; jU > 0 && this.buffer[jU - 2] > eU; jU -= 4)
              if (this.buffer[jU - 1] >= 0) {
                UU = !0;
                break
              } if (UU)
              for (; FU > 0 && this.buffer[FU - 2] > eU;) this.buffer[FU] = this.buffer[FU - 4], this.buffer[FU + 1] = this.buffer[FU - 3], this.buffer[FU + 2] = this.buffer[FU - 2], this.buffer[FU + 3] = this.buffer[FU - 1], FU -= 4, nU > 4 && (nU -= 4)
          }
          this.buffer[FU] = UU, this.buffer[FU + 1] = jU, this.buffer[FU + 2] = eU, this.buffer[FU + 3] = nU
        } else this.buffer.push(UU, jU, eU, nU)
      }
      shift(UU, jU, eU, nU) {
        if (131072 & UU) this.pushState(65535 & UU, this.pos);
        else if (0 == (262144 & UU)) {
          let FU = UU,
            {
              parser: OU
            } = this.p;
          this.pos = nU;
          let pU = OU.stateFlag(FU, 1);
          !pU && (nU > eU || jU <= OU.maxNode) && (this.reducePos = nU), this.pushState(FU, pU ? eU : Math.min(eU, this.reducePos)), this.shiftContext(jU, eU), jU <= OU.maxNode && this.buffer.push(jU, eU, nU, 4)
        } else this.pos = nU, this.shiftContext(jU, eU), jU <= this.p.parser.maxNode && this.buffer.push(jU, eU, nU, 4)
      }
      apply(UU, jU, eU, nU) {
        65536 & UU ? this.reduce(UU) : this.shift(UU, jU, eU, nU)
      }
      useNode(UU, jU) {
        let eU = this.p.reused.length - 1;
        (eU < 0 || this.p.reused[eU] != UU) && (this.p.reused.push(UU), eU++);
        let nU = this.pos;
        this.reducePos = this.pos = nU + UU.length, this.pushState(jU, nU), this.buffer.push(eU, nU, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, UU, this, this.p.stream.reset(this.pos - UU.length)))
      }
      split() {
        let UU = this,
          jU = UU.buffer.length;
        for (; jU > 0 && UU.buffer[jU - 2] > UU.reducePos;) jU -= 4;
        let eU = UU.buffer.slice(jU),
          nU = UU.bufferBase + jU;
        for (; UU && nU == UU.bufferBase;) UU = UU.parent;
        return new FU(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, eU, nU, this.curContext, this.lookAhead, UU)
      }
      recoverByDelete(UU, jU) {
        let eU = UU <= this.p.parser.maxNode;
        eU && this.storeNode(UU, this.pos, jU, 4), this.storeNode(0, this.pos, jU, eU ? 8 : 4), this.pos = this.reducePos = jU, this.score -= 190
      }
      canShift(UU) {
        for (let jU = new pU(this);;) {
          let eU = this.p.parser.stateSlot(jU.state, 4) || this.p.parser.hasAction(jU.state, UU);
          if (0 == eU) return !1;
          if (0 == (65536 & eU)) return !0;
          jU.reduce(eU)
        }
      }
      recoverByInsert(UU) {
        if (this.stack.length >= 300) return [];
        let jU = this.p.parser.nextStates(this.state);
        if (jU.length > 8 || this.stack.length >= 120) {
          let eU = [];
          for (let nU, FU = 0; FU < jU.length; FU += 2)(nU = jU[FU + 1]) != this.state && this.p.parser.hasAction(nU, UU) && eU.push(jU[FU], nU);
          if (this.stack.length < 120)
            for (let UU = 0; eU.length < 8 && UU < jU.length; UU += 2) {
              let nU = jU[UU + 1];
              eU.some(((UU, jU) => 1 & jU && UU == nU)) || eU.push(jU[UU], nU)
            }
          jU = eU
        }
        let eU = [];
        for (let nU = 0; nU < jU.length && eU.length < 4; nU += 2) {
          let UU = jU[nU + 1];
          if (UU == this.state) continue;
          let FU = this.split();
          FU.pushState(UU, this.pos), FU.storeNode(0, FU.pos, FU.pos, 4, !0), FU.shiftContext(jU[nU], this.pos), FU.reducePos = this.pos, FU.score -= 200, eU.push(FU)
        }
        return eU
      }
      forceReduce() {
        let {
          parser: UU
        } = this.p, jU = UU.stateSlot(this.state, 5);
        if (0 == (65536 & jU)) return !1;
        if (!UU.validAction(this.state, jU)) {
          let eU = jU >> 19,
            nU = 65535 & jU,
            FU = this.stack.length - 3 * eU;
          if (FU < 0 || UU.getGoto(this.stack[FU], nU, !1) < 0) {
            let UU = this.findForcedReduction();
            if (null == UU) return !1;
            jU = UU
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(jU), !0
      }
      findForcedReduction() {
        let {
          parser: UU
        } = this.p, jU = [], eU = (nU, FU) => {
          if (!jU.includes(nU)) return jU.push(nU), UU.allActions(nU, (jU => {
            if (393216 & jU);
            else if (65536 & jU) {
              let eU = (jU >> 19) - FU;
              if (eU > 1) {
                let nU = 65535 & jU,
                  FU = this.stack.length - 3 * eU;
                if (FU >= 0 && UU.getGoto(this.stack[FU], nU, !1) >= 0) return eU << 19 | 65536 | nU
              }
            } else {
              let UU = eU(jU, FU + 1);
              if (null != UU) return UU
            }
          }))
        };
        return eU(this.state, 0)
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
          parser: UU
        } = this.p;
        return 65535 == UU.data[UU.stateSlot(this.state, 1)] && !UU.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(UU) {
        if (this.state != UU.state || this.stack.length != UU.stack.length) return !1;
        for (let jU = 0; jU < this.stack.length; jU += 3)
          if (this.stack[jU] != UU.stack[jU]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(UU) {
        return this.p.parser.dialect.flags[UU]
      }
      shiftContext(UU, jU) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, UU, this, this.p.stream.reset(jU)))
      }
      reduceContext(UU, jU) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, UU, this, this.p.stream.reset(jU)))
      }
      emitContext() {
        let UU = this.buffer.length - 1;
        (UU < 0 || -3 != this.buffer[UU]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let UU = this.buffer.length - 1;
        (UU < 0 || -4 != this.buffer[UU]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(UU) {
        if (UU != this.curContext.context) {
          let jU = new OU(this.curContext.tracker, UU);
          jU.hash != this.curContext.hash && this.emitContext(), this.curContext = jU
        }
      }
      setLookAhead(UU) {
        return !(UU <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = UU, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class OU {
      constructor(UU, jU) {
        this.tracker = UU, this.context = jU, this.hash = UU.strict ? UU.hash(jU) : 0
      }
    }
    class pU {
      constructor(UU) {
        this.start = UU, this.state = UU.state, this.stack = UU.stack, this.base = this.stack.length
      }
      reduce(UU) {
        let jU = 65535 & UU,
          eU = UU >> 19;
        0 == eU ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (eU - 1);
        let nU = this.start.p.parser.getGoto(this.stack[this.base - 3], jU, !0);
        this.state = nU
      }
    }
    class KU {
      constructor(UU, jU, eU) {
        this.stack = UU, this.pos = jU, this.index = eU, this.buffer = UU.buffer, 0 == this.index && this.maybeNext()
      }
      static create(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.bufferBase + UU.buffer.length;
        return new KU(UU, jU, jU - UU.bufferBase)
      }
      maybeNext() {
        let UU = this.stack.parent;
        null != UU && (this.index = this.stack.bufferBase - UU.bufferBase, this.stack = UU, this.buffer = UU.buffer)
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
        return new KU(this.stack, this.pos, this.index)
      }
    }

    function TU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof UU) return UU;
      let eU = null;
      for (let nU = 0, FU = 0; nU < UU.length;) {
        let OU = 0;
        for (;;) {
          let jU = UU.charCodeAt(nU++),
            eU = !1;
          if (126 == jU) {
            OU = 65535;
            break
          }
          jU >= 92 && jU--, jU >= 34 && jU--;
          let FU = jU - 32;
          if (FU >= 46 && (FU -= 46, eU = !0), OU += FU, eU) break;
          OU *= 46
        }
        eU ? eU[FU++] = OU : eU = new jU(OU)
      }
      return eU
    }
    class wU {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const qU = new wU;
    class uU {
      constructor(UU, jU) {
        this.input = UU, this.pA = jU, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = qU, this.rangeIndex = 0, this.pos = this.chunkPos = jU[0].from, this.range = jU[0], this.end = jU[jU.length - 1].to, this.readNext()
      }
      resolveOffset(UU, jU) {
        let eU = this.range,
          nU = this.rangeIndex,
          FU = this.pos + UU;
        for (; FU < eU.from;) {
          if (!nU) return null;
          let UU = this.pA[--nU];
          FU -= eU.from - UU.to, eU = UU
        }
        for (; jU < 0 ? FU > eU.to : FU >= eU.to;) {
          if (nU == this.pA.length - 1) return null;
          let UU = this.pA[++nU];
          FU += UU.from - eU.to, eU = UU
        }
        return FU
      }
      clipPos(UU) {
        if (UU >= this.range.from && UU < this.range.to) return UU;
        for (let jU of this.pA)
          if (jU.to > UU) return Math.max(UU, jU.from);
        return this.end
      }
      peek(UU) {
        let jU, eU, nU = this.chunkOff + UU;
        if (nU >= 0 && nU < this.chunk.length) jU = this.pos + UU, eU = this.chunk.charCodeAt(nU);
        else {
          let nU = this.resolveOffset(UU, 1);
          if (null == nU) return -1;
          if (jU = nU, jU >= this.chunk2Pos && jU < this.chunk2Pos + this.chunk2.length) eU = this.chunk2.charCodeAt(jU - this.chunk2Pos);
          else {
            let UU = this.rangeIndex,
              nU = this.range;
            for (; nU.to <= jU;) nU = this.pA[++UU];
            this.chunk2 = this.input.chunk(this.chunk2Pos = jU), jU + this.chunk2.length > nU.to && (this.chunk2 = this.chunk2.slice(0, nU.to - jU)), eU = this.chunk2.charCodeAt(0)
          }
        }
        return jU >= this.token.lookAhead && (this.token.lookAhead = jU + 1), eU
      }
      acceptToken(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = jU ? this.resolveOffset(jU, -1) : this.pos;
        if (null == eU || eU < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = UU, this.token.end = eU
      }
      acceptTokenTo(UU, jU) {
        this.token.value = UU, this.token.end = jU
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: UU,
            chunkPos: jU
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = UU, this.chunk2Pos = jU, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let UU = this.input.chunk(this.pos),
            jU = this.pos + UU.length;
          this.chunk = jU > this.range.to ? UU.slice(0, this.range.to - this.pos) : UU, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += UU; this.pos + UU >= this.range.to;) {
          if (this.rangeIndex == this.pA.length - 1) return this.setDone();
          UU -= this.range.to - this.pos, this.range = this.pA[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += UU, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.pA[this.rangeIndex = this.pA.length - 1], this.chunk = "", this.next = -1
      }
      reset(UU, jU) {
        if (jU ? (this.token = jU, jU.start = UU, jU.lookAhead = UU + 1, jU.value = jU.extended = -1) : this.token = qU, this.pos != UU) {
          if (this.pos = UU, UU == this.end) return this.setDone(), this;
          for (; UU < this.range.from;) this.range = this.pA[--this.rangeIndex];
          for (; UU >= this.range.to;) this.range = this.pA[++this.rangeIndex];
          UU >= this.chunkPos && UU < this.chunkPos + this.chunk.length ? this.chunkOff = UU - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(UU, jU) {
        if (UU >= this.chunkPos && jU <= this.chunkPos + this.chunk.length) return this.chunk.slice(UU - this.chunkPos, jU - this.chunkPos);
        if (UU >= this.chunk2Pos && jU <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(UU - this.chunk2Pos, jU - this.chunk2Pos);
        if (UU >= this.range.from && jU <= this.range.to) return this.input.read(UU, jU);
        let eU = "";
        for (let nU of this.pA) {
          if (nU.from >= jU) break;
          nU.to > UU && (eU += this.input.read(Math.max(nU.from, UU), Math.min(nU.to, jU)))
        }
        return eU
      }
    }
    class AU {
      constructor(UU, jU) {
        this.data = UU, this.id = jU
      }
      token(UU, jU) {
        let {
          parser: eU
        } = jU.p;
        WU(this.data, UU, jU, this.id, eU.data, eU.tokenPrecTable)
      }
    }
    AU.prototype.contextual = AU.prototype.fallback = AU.prototype.extend = !1;
    class lU {
      constructor(UU, jU, eU) {
        this.precTable = jU, this.elseToken = eU, this.data = "string" == typeof UU ? TU(UU) : UU
      }
      token(UU, jU) {
        let eU = UU.pos,
          nU = 0;
        for (;;) {
          let eU = UU.next < 0,
            FU = UU.resolveOffset(1, 1);
          if (WU(this.data, UU, jU, 0, this.data, this.precTable), UU.token.value > -1) break;
          if (null == this.elseToken) return;
          if (eU || nU++, null == FU) break;
          UU.reset(FU, UU.token)
        }
        nU && (UU.reset(eU, UU.token), UU.acceptToken(this.elseToken, nU))
      }
    }
    lU.prototype.contextual = AU.prototype.fallback = AU.prototype.extend = !1;
    class JU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = UU, this.contextual = !!jU.contextual, this.fallback = !!jU.fallback, this.extend = !!jU.extend
      }
    }

    function WU(UU, jU, eU, nU, FU, OU) {
      let pU = 0,
        KU = 1 << nU,
        {
          dialect: TU
        } = eU.p.parser;
      UU: for (; 0 != (KU & UU[pU]);) {
        let eU = UU[pU + 1];
        for (let uU = pU + 3; uU < eU; uU += 2)
          if ((UU[uU + 1] & KU) > 0) {
            let eU = UU[uU];
            if (TU.allows(eU) && (-1 == jU.token.value || jU.token.value == eU || zU(eU, jU.token.value, FU, OU))) {
              jU.acceptToken(eU);
              break
            }
          } let nU = jU.next,
          wU = 0,
          qU = UU[pU + 2];
        if (!(jU.next < 0 && qU > wU && 65535 == UU[eU + 3 * qU - 3])) {
          for (; wU < qU;) {
            let FU = wU + qU >> 1,
              OU = eU + FU + (FU << 1),
              KU = UU[OU],
              TU = UU[OU + 1] || 65536;
            if (nU < KU) qU = FU;
            else {
              if (!(nU >= TU)) {
                pU = UU[OU + 2], jU.advance();
                continue UU
              }
              wU = FU + 1
            }
          }
          break
        }
        pU = UU[eU + 3 * qU - 1]
      }
    }

    function aU(UU, jU, eU) {
      for (let nU, FU = jU; 65535 != (nU = UU[FU]); FU++)
        if (nU == eU) return FU - jU;
      return -1
    }

    function zU(UU, jU, eU, nU) {
      let FU = aU(eU, nU, jU);
      return FU < 0 || aU(eU, nU, UU) < FU
    }
    const fU = "undefined" != typeof process && {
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
    let tU = null;

    function HU(UU, jU, eU) {
      let FU = UU.cursor(nU.f.IncludeAnonymous);
      for (FU.moveTo(jU);;)
        if (!(eU < 0 ? FU.childBefore(jU) : FU.childAfter(jU)))
          for (;;) {
            if ((eU < 0 ? FU.to < jU : FU.from > jU) && !FU.type.isError) return eU < 0 ? Math.max(0, Math.min(FU.to - 1, jU - 25)) : Math.min(UU.length, Math.max(FU.from + 1, jU + 25));
            if (eU < 0 ? FU.prevSibling() : FU.nextSibling()) break;
            if (!FU.parent()) return eU < 0 ? 0 : UU.length
          }
    }
    class DU {
      constructor(UU, jU) {
        this.fragments = UU, this.nodeSet = jU, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let UU = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (UU) {
          for (this.safeFrom = UU.openStart ? HU(UU.tree, UU.from + UU.offset, 1) - UU.offset : UU.from, this.safeTo = UU.openEnd ? HU(UU.tree, UU.to + UU.offset, -1) - UU.offset : UU.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(UU.tree), this.start.push(-UU.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(UU) {
        if (UU < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= UU;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let jU = this.trees.length - 1;
          if (jU < 0) return this.nextFragment(), null;
          let eU = this.trees[jU],
            FU = this.index[jU];
          if (FU == eU.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let OU = eU.children[FU],
            pU = this.start[jU] + eU.positions[FU];
          if (pU > UU) return this.nextStart = pU, null;
          if (OU instanceof nU.x) {
            if (pU == UU) {
              if (pU < this.safeFrom) return null;
              let UU = pU + OU.length;
              if (UU <= this.safeTo) {
                let jU = OU.prop(nU.h.lookAhead);
                if (!jU || UU + jU < this.fragment.to) return OU
              }
            }
            this.index[jU]++, pU + OU.length >= Math.max(this.safeFrom, UU) && (this.trees.push(OU), this.start.push(pU), this.index.push(0))
          } else this.index[jU]++, this.nextStart = pU + OU.length
        }
      }
    }
    class RU {
      constructor(UU, jU) {
        this.stream = jU, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = UU.tokenizers.map((UU => new wU))
      }
      getActions(UU) {
        let jU = 0,
          eU = null,
          {
            parser: nU
          } = UU.p,
          {
            tokenizers: FU
          } = nU,
          OU = nU.stateSlot(UU.state, 3),
          pU = UU.curContext ? UU.curContext.hash : 0,
          KU = 0;
        for (let TU = 0; TU < FU.length; TU++) {
          if (0 == (1 << TU & OU)) continue;
          let nU = FU[TU],
            wU = this.tokens[TU];
          if ((!eU || nU.fallback) && ((nU.contextual || wU.start != UU.pos || wU.mask != OU || wU.context != pU) && (this.updateCachedToken(wU, nU, UU), wU.mask = OU, wU.context = pU), wU.lookAhead > wU.end + 25 && (KU = Math.max(wU.lookAhead, KU)), 0 != wU.value)) {
            let FU = jU;
            if (wU.extended > -1 && (jU = this.addActions(UU, wU.extended, wU.end, jU)), jU = this.addActions(UU, wU.value, wU.end, jU), !nU.extend && (eU = wU, jU > FU)) break
          }
        }
        for (; this.actions.length > jU;) this.actions.pop();
        return KU && UU.setLookAhead(KU), eU || UU.pos != this.stream.end || (eU = new wU, eU.value = UU.p.parser.eofTerm, eU.start = eU.end = UU.pos, jU = this.addActions(UU, eU.value, eU.end, jU)), this.mainToken = eU, this.actions
      }
      getMainToken(UU) {
        if (this.mainToken) return this.mainToken;
        let jU = new wU,
          {
            pos: eU,
            p: nU
          } = UU;
        return jU.start = eU, jU.end = Math.min(eU + 1, nU.stream.end), jU.value = eU == nU.stream.end ? nU.parser.eofTerm : 0, jU
      }
      updateCachedToken(UU, jU, eU) {
        let nU = this.stream.clipPos(eU.pos);
        if (jU.token(this.stream.reset(nU, UU), eU), UU.value > -1) {
          let {
            parser: jU
          } = eU.p;
          for (let nU = 0; nU < jU.specialized.length; nU++)
            if (jU.specialized[nU] == UU.value) {
              let FU = jU.specializers[nU](this.stream.read(UU.start, UU.end), eU);
              if (FU >= 0 && eU.p.parser.dialect.allows(FU >> 1)) {
                0 == (1 & FU) ? UU.value = FU >> 1 : UU.extended = FU >> 1;
                break
              }
            }
        } else UU.value = 0, UU.end = this.stream.clipPos(nU + 1)
      }
      putAction(UU, jU, eU, nU) {
        for (let FU = 0; FU < nU; FU += 3)
          if (this.actions[FU] == UU) return nU;
        return this.actions[nU++] = UU, this.actions[nU++] = jU, this.actions[nU++] = eU, nU
      }
      addActions(UU, jU, eU, nU) {
        let {
          state: FU
        } = UU, {
          parser: OU
        } = UU.p, {
          data: pU
        } = OU;
        for (let KU = 0; KU < 2; KU++)
          for (let UU = OU.stateSlot(FU, KU ? 2 : 1);; UU += 3) {
            if (65535 == pU[UU]) {
              if (1 != pU[UU + 1]) {
                0 == nU && 2 == pU[UU + 1] && (nU = this.putAction(oU(pU, UU + 2), jU, eU, nU));
                break
              }
              UU = oU(pU, UU + 2)
            }
            pU[UU] == jU && (nU = this.putAction(oU(pU, UU + 1), jU, eU, nU))
          }
        return nU
      }
    }
    class LU {
      constructor(UU, jU, eU, nU) {
        this.parser = UU, this.input = jU, this.pA = nU, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new uU(jU, nU), this.tokens = new RU(UU, this.stream), this.topTerm = UU.top[1];
        let {
          from: OU
        } = nU[0];
        this.stacks = [FU.start(this, UU.top[0], OU)], this.fragments = eU.length && this.stream.end - OU > 4 * UU.bufferLength ? new DU(eU, UU.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let UU, jU, eU = this.stacks,
          nU = this.minStackPos,
          FU = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == eU.length) {
          let [UU] = eU;
          for (; UU.forceReduce() && UU.stack.length && UU.stack[UU.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let OU = 0; OU < eU.length; OU++) {
          let pU = eU[OU];
          for (;;) {
            if (this.tokens.mainToken = null, pU.pos > nU) FU.push(pU);
            else {
              if (this.advanceStack(pU, FU, eU)) continue;
              {
                UU || (UU = [], jU = []), UU.push(pU);
                let eU = this.tokens.getMainToken(pU);
                jU.push(eU.value, eU.end)
              }
            }
            break
          }
        }
        if (!FU.length) {
          let jU = UU && function(UU) {
            let jU = null;
            for (let eU of UU) {
              let UU = eU.p.stoppedAt;
              (eU.pos == eU.p.stream.end || null != UU && eU.pos > UU) && eU.p.parser.stateFlag(eU.state, 2) && (!jU || jU.score < eU.score) && (jU = eU)
            }
            return jU
          }(UU);
          if (jU) return fU && console.log("Finish with " + this.stackID(jU)), this.stackToTree(jU);
          if (this.parser.strict) throw fU && UU && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + nU);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && UU) {
          let eU = null != this.stoppedAt && UU[0].pos > this.stoppedAt ? UU[0] : this.runRecovery(UU, jU, FU);
          if (eU) return fU && console.log("Force-finish " + this.stackID(eU)), this.stackToTree(eU.forceAll())
        }
        if (this.recovering) {
          let UU = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (FU.length > UU)
            for (FU.sort(((UU, jU) => jU.score - UU.score)); FU.length > UU;) FU.pop();
          FU.some((UU => UU.reducePos > nU)) && this.recovering--
        } else if (FU.length > 1) {
          UU: for (let UU = 0; UU < FU.length - 1; UU++) {
            let jU = FU[UU];
            for (let eU = UU + 1; eU < FU.length; eU++) {
              let nU = FU[eU];
              if (jU.sameState(nU) || jU.buffer.length > 500 && nU.buffer.length > 500) {
                if (!((jU.score - nU.score || jU.buffer.length - nU.buffer.length) > 0)) {
                  FU.splice(UU--, 1);
                  continue UU
                }
                FU.splice(eU--, 1)
              }
            }
          }
          FU.length > 12 && (FU.sort(((UU, jU) => jU.score - UU.score)), FU.splice(12, FU.length - 12))
        }
        this.minStackPos = FU[0].pos;
        for (let OU = 1; OU < FU.length; OU++) FU[OU].pos < this.minStackPos && (this.minStackPos = FU[OU].pos);
        return null
      }
      stopAt(UU) {
        if (null != this.stoppedAt && this.stoppedAt < UU) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = UU
      }
      advanceStack(UU, jU, eU) {
        let FU = UU.pos,
          {
            parser: OU
          } = this,
          pU = fU ? this.stackID(UU) + " -> " : "";
        if (null != this.stoppedAt && FU > this.stoppedAt) return UU.forceReduce() ? UU : null;
        if (this.fragments) {
          let jU = UU.curContext && UU.curContext.tracker.strict,
            eU = jU ? UU.curContext.hash : 0;
          for (let KU = this.fragments.nodeAt(FU); KU;) {
            let FU = this.parser.nodeSet.types[KU.type.id] == KU.type ? OU.getGoto(UU.state, KU.type.id) : -1;
            if (FU > -1 && KU.length && (!jU || (KU.prop(nU.h.contextHash) || 0) == eU)) return UU.useNode(KU, FU), fU && console.log(pU + this.stackID(UU) + ` (via reuse of ${OU.getName(KU.type.id)})`), !0;
            if (!(KU instanceof nU.x) || 0 == KU.children.length || KU.positions[0] > 0) break;
            let TU = KU.children[0];
            if (!(TU instanceof nU.x && 0 == KU.positions[0])) break;
            KU = TU
          }
        }
        let KU = OU.stateSlot(UU.state, 4);
        if (KU > 0) return UU.reduce(KU), fU && console.log(pU + this.stackID(UU) + ` (via always-reduce ${OU.getName(65535&KU)})`), !0;
        if (UU.stack.length >= 8400)
          for (; UU.stack.length > 6e3 && UU.forceReduce(););
        let TU = this.tokens.getActions(UU);
        for (let nU = 0; nU < TU.length;) {
          let KU = TU[nU++],
            wU = TU[nU++],
            qU = TU[nU++],
            uU = nU == TU.length || !eU,
            AU = uU ? UU : UU.split(),
            lU = this.tokens.mainToken;
          if (AU.apply(KU, wU, lU ? lU.start : AU.pos, qU), fU && console.log(pU + this.stackID(AU) + ` (via ${0==(65536&KU)?"shift":`reduce of ${OU.getName(65535&KU)}`} for ${OU.getName(wU)} @ ${FU}${AU==UU?"":", split"})`), uU) return !0;
          AU.pos > FU ? jU.push(AU) : eU.push(AU)
        }
        return !1
      }
      advanceFully(UU, jU) {
        let eU = UU.pos;
        for (;;) {
          if (!this.advanceStack(UU, null, null)) return !1;
          if (UU.pos > eU) return SU(UU, jU), !0
        }
      }
      runRecovery(UU, jU, eU) {
        let nU = null,
          FU = !1;
        for (let OU = 0; OU < UU.length; OU++) {
          let pU = UU[OU],
            KU = jU[OU << 1],
            TU = jU[1 + (OU << 1)],
            wU = fU ? this.stackID(pU) + " -> " : "";
          if (pU.deadEnd) {
            if (FU) continue;
            if (FU = !0, pU.restart(), fU && console.log(wU + this.stackID(pU) + " (restarted)"), this.advanceFully(pU, eU)) continue
          }
          let qU = pU.split(),
            uU = wU;
          for (let UU = 0; UU < 10 && qU.forceReduce(); UU++) {
            if (fU && console.log(uU + this.stackID(qU) + " (via force-reduce)"), this.advanceFully(qU, eU)) break;
            fU && (uU = this.stackID(qU) + " -> ")
          }
          for (let UU of pU.recoverByInsert(KU)) fU && console.log(wU + this.stackID(UU) + " (via recover-insert)"), this.advanceFully(UU, eU);
          this.stream.end > pU.pos ? (TU == pU.pos && (TU++, KU = 0), pU.recoverByDelete(KU, TU), fU && console.log(wU + this.stackID(pU) + ` (via recover-delete ${this.parser.getName(KU)})`), SU(pU, eU)) : (!nU || nU.score < qU.score) && (nU = qU)
        }
        return nU
      }
      stackToTree(UU) {
        return UU.close(), nU.x.build({
          buffer: KU.create(UU),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.pA[0].from,
          length: UU.pos - this.pA[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(UU) {
        let jU = (tU || (tU = new WeakMap)).get(UU);
        return jU || tU.set(UU, jU = String.fromCodePoint(this.nextStackID++)), jU + UU
      }
    }

    function SU(UU, jU) {
      for (let eU = 0; eU < jU.length; eU++) {
        let nU = jU[eU];
        if (nU.pos == UU.pos && nU.sameState(UU)) return void(jU[eU].score < UU.score && (jU[eU] = UU))
      }
      jU.push(UU)
    }
    class cU {
      constructor(UU, jU, eU) {
        this.source = UU, this.flags = jU, this.disabled = eU
      }
      allows(UU) {
        return !this.disabled || 0 == this.disabled[UU]
      }
    }
    const NU = UU => UU;
    class XU extends nU.r {
      constructor(UU) {
        if (super(), this.wrappers = [], 14 != UU.version) throw new RangeError(`Parser version (${UU.version}) doesn't match runtime version (14)`);
        let jU = UU.nodeNames.split(" ");
        this.minRepeatTerm = jU.length;
        for (let nU = 0; nU < UU.repeatNodeCount; nU++) jU.push("");
        let eU = Object.keys(UU.topRules).map((jU => UU.topRules[jU][1])),
          FU = [];
        for (let nU = 0; nU < jU.length; nU++) FU.push([]);

        function OU(UU, jU, eU) {
          FU[UU].push([jU, jU.deserialize(String(eU))])
        }
        if (UU.nodeProps)
          for (let KU of UU.nodeProps) {
            let UU = KU[0];
            "string" == typeof UU && (UU = nU.h[UU]);
            for (let jU = 1; jU < KU.length;) {
              let eU = KU[jU++];
              if (eU >= 0) OU(eU, UU, KU[jU++]);
              else {
                let nU = KU[jU + -eU];
                for (let FU = -eU; FU > 0; FU--) OU(KU[jU++], UU, nU);
                jU++
              }
            }
          }
        this.nodeSet = new nU.k(jU.map(((jU, OU) => nU.m.define({
          name: OU >= this.minRepeatTerm ? void 0 : jU,
          id: OU,
          props: FU[OU],
          top: eU.indexOf(OU) > -1,
          error: 0 == OU,
          skipped: UU.skippedNodes && UU.skippedNodes.indexOf(OU) > -1
        })))), UU.propSources && (this.nodeSet = this.nodeSet.extend(...UU.propSources)), this.strict = !1, this.bufferLength = nU.e;
        let pU = TU(UU.tokenData);
        this.context = UU.context, this.specializerSpecs = UU.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let nU = 0; nU < this.specializerSpecs.length; nU++) this.specialized[nU] = this.specializerSpecs[nU].term;
        this.specializers = this.specializerSpecs.map(EU), this.states = TU(UU.states, Uint32Array), this.data = TU(UU.stateData), this.goto = TU(UU.goto), this.maxTerm = UU.maxTerm, this.tokenizers = UU.tokenizers.map((UU => "number" == typeof UU ? new AU(pU, UU) : UU)), this.topRules = UU.topRules, this.dialects = UU.dialects || {}, this.dynamicPrecedences = UU.dynamicPrecedences || null, this.tokenPrecTable = UU.tokenPrec, this.termNames = UU.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(UU, jU, eU) {
        let nU = new LU(this, UU, jU, eU);
        for (let FU of this.wrappers) nU = FU(nU, UU, jU, eU);
        return nU
      }
      getGoto(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          nU = this.goto;
        if (jU >= nU[0]) return -1;
        for (let FU = nU[jU + 1];;) {
          let jU = nU[FU++],
            OU = 1 & jU,
            pU = nU[FU++];
          if (OU && eU) return pU;
          for (let eU = FU + (jU >> 1); FU < eU; FU++)
            if (nU[FU] == UU) return pU;
          if (OU) return -1
        }
      }
      hasAction(UU, jU) {
        let eU = this.data;
        for (let nU = 0; nU < 2; nU++)
          for (let FU, OU = this.stateSlot(UU, nU ? 2 : 1);; OU += 3) {
            if (65535 == (FU = eU[OU])) {
              if (1 != eU[OU + 1]) {
                if (2 == eU[OU + 1]) return oU(eU, OU + 2);
                break
              }
              FU = eU[OU = oU(eU, OU + 2)]
            }
            if (FU == jU || 0 == FU) return oU(eU, OU + 1)
          }
        return 0
      }
      stateSlot(UU, jU) {
        return this.states[6 * UU + jU]
      }
      stateFlag(UU, jU) {
        return (this.stateSlot(UU, 0) & jU) > 0
      }
      validAction(UU, jU) {
        return !!this.allActions(UU, (UU => UU == jU || null))
      }
      allActions(UU, jU) {
        let eU = this.stateSlot(UU, 4),
          nU = eU ? jU(eU) : void 0;
        for (let FU = this.stateSlot(UU, 1); null == nU; FU += 3) {
          if (65535 == this.data[FU]) {
            if (1 != this.data[FU + 1]) break;
            FU = oU(this.data, FU + 2)
          }
          nU = jU(oU(this.data, FU + 1))
        }
        return nU
      }
      nextStates(UU) {
        let jU = [];
        for (let eU = this.stateSlot(UU, 1);; eU += 3) {
          if (65535 == this.data[eU]) {
            if (1 != this.data[eU + 1]) break;
            eU = oU(this.data, eU + 2)
          }
          if (0 == (1 & this.data[eU + 2])) {
            let UU = this.data[eU + 1];
            jU.some(((jU, eU) => 1 & eU && jU == UU)) || jU.push(this.data[eU], UU)
          }
        }
        return jU
      }
      configure(UU) {
        let jU = Object.assign(Object.create(XU.prototype), this);
        if (UU.props && (jU.nodeSet = this.nodeSet.extend(...UU.props)), UU.top) {
          let eU = this.topRules[UU.top];
          if (!eU) throw new RangeError(`Invalid top rule name ${UU.top}`);
          jU.top = eU
        }
        return UU.tokenizers && (jU.tokenizers = this.tokenizers.map((jU => {
          let eU = UU.tokenizers.find((UU => UU.from == jU));
          return eU ? eU.to : jU
        }))), UU.specializers && (jU.specializers = this.specializers.slice(), jU.specializerSpecs = this.specializerSpecs.map(((eU, nU) => {
          let FU = UU.specializers.find((UU => UU.from == eU.external));
          if (!FU) return eU;
          let OU = Object.assign(Object.assign({}, eU), {
            external: FU.to
          });
          return jU.specializers[nU] = EU(OU), OU
        }))), UU.contextTracker && (jU.context = UU.contextTracker), UU.dialect && (jU.dialect = this.parseDialect(UU.dialect)), null != UU.strict && (jU.strict = UU.strict), UU.wrap && (jU.wrappers = jU.wrappers.concat(UU.wrap)), null != UU.bufferLength && (jU.bufferLength = UU.bufferLength), jU
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(UU) {
        return this.termNames ? this.termNames[UU] : String(UU <= this.maxNode && this.nodeSet.types[UU].name || UU)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(UU) {
        let jU = this.dynamicPrecedences;
        return null == jU ? 0 : jU[UU] || 0
      }
      parseDialect(UU) {
        let jU = Object.keys(this.dialects),
          eU = jU.map((() => !1));
        if (UU)
          for (let FU of UU.split(" ")) {
            let UU = jU.indexOf(FU);
            UU >= 0 && (eU[UU] = !0)
          }
        let nU = null;
        for (let FU = 0; FU < jU.length; FU++)
          if (!eU[FU])
            for (let UU, eU = this.dialects[jU[FU]]; 65535 != (UU = this.data[eU++]);)(nU || (nU = new Uint8Array(this.maxTerm + 1)))[UU] = 1;
        return new cU(UU, eU, nU)
      }
      static deserialize(UU) {
        return new XU(UU)
      }
    }

    function oU(UU, jU) {
      return UU[jU] | UU[jU + 1] << 16
    }

    function EU(UU) {
      if (UU.external) {
        let jU = UU.extend ? 1 : 0;
        return (eU, nU) => UU.external(eU, nU) << 1 | jU
      }
      return UU.get
    }
    var BU = eU(55790);
    const ZU = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      rU = new class {
        constructor(UU) {
          this.start = UU.start, this.shift = UU.shift || NU, this.reduce = UU.reduce || NU, this.reuse = UU.reuse || NU, this.hash = UU.hash || (() => 0), this.strict = !1 !== UU.strict
        }
      }({
        start: !1,
        shift: (UU, jU) => 5 == jU || 6 == jU || 320 == jU ? UU : 321 == jU,
        strict: !1
      }),
      YU = new JU(((UU, jU) => {
        let {
          next: eU
        } = UU;
        (125 == eU || -1 == eU || jU.context) && UU.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      IU = new JU(((UU, jU) => {
        let eU, {
          next: nU
        } = UU;
        ZU.indexOf(nU) > -1 || (47 != nU || 47 != (eU = UU.peek(1)) && 42 != eU) && (125 == nU || 59 == nU || -1 == nU || jU.context || UU.acceptToken(316))
      }), {
        contextual: !0
      }),
      GU = new JU(((UU, jU) => {
        91 != UU.next || jU.context || UU.acceptToken(317)
      }), {
        contextual: !0
      }),
      hU = new JU(((UU, jU) => {
        let {
          next: eU
        } = UU;
        if (43 == eU || 45 == eU) {
          if (UU.advance(), eU == UU.next) {
            UU.advance();
            let eU = !jU.context && jU.canShift(1);
            UU.acceptToken(eU ? 1 : 2)
          }
        } else 63 == eU && 46 == UU.peek(1) && (UU.advance(), UU.advance(), (UU.next < 48 || UU.next > 57) && UU.acceptToken(3))
      }), {
        contextual: !0
      });

    function VU(UU, jU) {
      return UU >= 65 && UU <= 90 || UU >= 97 && UU <= 122 || 95 == UU || UU >= 192 || !jU && UU >= 48 && UU <= 57
    }
    const yU = new JU(((UU, jU) => {
        if (60 != UU.next || !jU.dialectEnabled(0)) return;
        if (UU.advance(), 47 == UU.next) return;
        let eU = 0;
        for (; ZU.indexOf(UU.next) > -1;) UU.advance(), eU++;
        if (VU(UU.next, !0)) {
          for (UU.advance(), eU++; VU(UU.next, !1);) UU.advance(), eU++;
          for (; ZU.indexOf(UU.next) > -1;) UU.advance(), eU++;
          if (44 == UU.next) return;
          for (let jU = 0;; jU++) {
            if (7 == jU) {
              if (!VU(UU.next, !0)) return;
              break
            }
            if (UU.next != "extends".charCodeAt(jU)) break;
            UU.advance(), eU++
          }
        }
        UU.acceptToken(4, -eU)
      })),
      iU = (0, BU.d)({
        "get set async static": BU.h.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": BU.h.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": BU.h.operatorKeyword,
        "let var const using function class extends": BU.h.definitionKeyword,
        "import export from": BU.h.moduleKeyword,
        "with debugger new": BU.h.keyword,
        TemplateString: BU.h.special(BU.h.string),
        super: BU.h.atom,
        BooleanLiteral: BU.h.bool,
        this: BU.h.self,
        null: BU.h.null,
        Star: BU.h.modifier,
        VariableName: BU.h.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": BU.h.function(BU.h.variableName),
        VariableDefinition: BU.h.definition(BU.h.variableName),
        Label: BU.h.labelName,
        PropertyName: BU.h.propertyName,
        PrivatePropertyName: BU.h.special(BU.h.propertyName),
        "CallExpression/MemberExpression/PropertyName": BU.h.function(BU.h.propertyName),
        "FunctionDeclaration/VariableDefinition": BU.h.function(BU.h.definition(BU.h.variableName)),
        "ClassDeclaration/VariableDefinition": BU.h.definition(BU.h.className),
        "NewExpression/VariableName": BU.h.className,
        PropertyDefinition: BU.h.definition(BU.h.propertyName),
        PrivatePropertyDefinition: BU.h.definition(BU.h.special(BU.h.propertyName)),
        UpdateOp: BU.h.updateOperator,
        "LineComment Hashbang": BU.h.lineComment,
        BlockComment: BU.h.blockComment,
        Number: BU.h.number,
        String: BU.h.string,
        Escape: BU.h.escape,
        ArithOp: BU.h.arithmeticOperator,
        LogicOp: BU.h.logicOperator,
        BitOp: BU.h.bitwiseOperator,
        CompareOp: BU.h.compareOperator,
        RegExp: BU.h.regexp,
        Equals: BU.h.definitionOperator,
        Arrow: BU.h.function(BU.h.punctuation),
        ": Spread": BU.h.punctuation,
        "( )": BU.h.paren,
        "[ ]": BU.h.squareBracket,
        "{ }": BU.h.brace,
        "InterpolationStart InterpolationEnd": BU.h.special(BU.h.brace),
        ".": BU.h.derefOperator,
        ", ;": BU.h.separator,
        "@": BU.h.meta,
        TypeName: BU.h.typeName,
        TypeDefinition: BU.h.definition(BU.h.typeName),
        "type enum interface implements namespace module declare": BU.h.definitionKeyword,
        "abstract global Privacy readonly override": BU.h.modifier,
        "is keyof unique infer asserts": BU.h.operatorKeyword,
        JSXAttributeValue: BU.h.attributeValue,
        JSXText: BU.h.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": BU.h.angleBracket,
        "JSXIdentifier JSXNameSpacedName": BU.h.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": BU.h.attributeName,
        "JSXBuiltin/JSXIdentifier": BU.h.standard(BU.h.tagName)
      }),
      gU = {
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
      QU = {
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
      CU = {
        __proto__: null,
        "<": 193
      },
      mU = XU.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: rU,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [iU],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [IU, GU, hU, yU, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, YU, new lU("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new lU("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: UU => gU[UU] || -1
        }, {
          term: 343,
          get: UU => QU[UU] || -1
        }, {
          term: 95,
          get: UU => CU[UU] || -1
        }],
        tokenPrec: 15201
      });
    var kU = eU(55778),
      sU = eU(55755),
      bU = eU(55757),
      MU = eU(55746);
    const xU = [(0, MU.o)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, MU.o)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, MU.o)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, MU.o)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, MU.o)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, MU.o)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, MU.o)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, MU.o)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, MU.o)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, MU.o)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, MU.o)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      vU = xU.concat([(0, MU.o)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, MU.o)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, MU.o)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      PU = new nU.n,
      dU = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function Uj(UU) {
      return (jU, eU) => {
        let nU = jU.node.getChild("VariableDefinition");
        return nU && eU(nU, UU), !0
      }
    }
    const jj = ["FunctionDeclaration"],
      ej = {
        FunctionDeclaration: Uj("function"),
        ClassDeclaration: Uj("class"),
        ClassExpression: () => !0,
        EnumDeclaration: Uj("constant"),
        TypeAliasDeclaration: Uj("type"),
        NamespaceDeclaration: Uj("namespace"),
        VariableDefinition(UU, jU) {
          UU.matchContext(jj) || jU(UU, "variable")
        },
        TypeDefinition(UU, jU) {
          jU(UU, "type")
        },
        __proto__: null
      };

    function nj(UU, jU) {
      let eU = PU.get(jU);
      if (eU) return eU;
      let FU = [],
        OU = !0;

      function pU(jU, eU) {
        let nU = UU.sliceString(jU.from, jU.to);
        FU.push({
          label: nU,
          type: eU
        })
      }
      return jU.cursor(nU.f.IncludeAnonymous).iterate((jU => {
        if (OU) OU = !1;
        else if (jU.name) {
          let UU = ej[jU.name];
          if (UU && UU(jU, pU) || dU.has(jU.name)) return !1
        } else if (jU.to - jU.from > 8192) {
          for (let eU of nj(UU, jU.node)) FU.push(eU);
          return !1
        }
      })), PU.set(jU, FU), FU
    }
    const Fj = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      Oj = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function pj(UU) {
      let jU = (0, kU.fb)(UU.state).resolveInner(UU.pos, -1);
      if (Oj.indexOf(jU.name) > -1) return null;
      let eU = "VariableName" == jU.name || jU.to - jU.from < 20 && Fj.test(UU.state.sliceDoc(jU.from, jU.to));
      if (!eU && !UU.explicit) return null;
      let nU = [];
      for (let FU = jU; FU; FU = FU.parent) dU.has(FU.name) && (nU = nU.concat(nj(UU.state.doc, FU)));
      return {
        options: nU,
        from: eU ? jU.from : UU.pos,
        validFor: Fj
      }
    }
    const Kj = kU.h.define({
        name: "javascript",
        parser: mU.configure({
          props: [kU.Q.add({
            IfStatement: (0, kU.p)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, kU.p)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: kU.z,
            SwitchBody: UU => {
              let jU = UU.textAfter,
                eU = /^\s*\}/.test(jU),
                nU = /^\s*(case|default)\b/.test(jU);
              return UU.baseIndent + (eU ? 0 : nU ? 1 : 2) * UU.unit
            },
            Block: (0, kU.x)({
              closing: "}"
            }),
            ArrowFunction: UU => UU.baseIndent + UU.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, kU.p)({
              except: /^\s*{/
            }),
            JSXElement(UU) {
              let jU = /^\s*<\//.test(UU.textAfter);
              return UU.lineIndent(UU.node.from) + (jU ? 0 : UU.unit)
            },
            JSXEscape(UU) {
              let jU = /\s*\}/.test(UU.textAfter);
              return UU.lineIndent(UU.node.from) + (jU ? 0 : UU.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": UU => UU.column(UU.node.from) + UU.unit
          }), kU.I.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": kU.E,
            BlockComment: UU => ({
              from: UU.from + 2,
              to: UU.to - 2
            }),
            JSXElement(UU) {
              let jU = UU.firstChild;
              if (!jU || "JSXSelfClosingTag" == jU.name) return null;
              let eU = UU.lastChild;
              return {
                from: jU.to,
                to: eU.type.isError ? UU.to : eU.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(UU) {
              var jU;
              let eU = null === (jU = UU.firstChild) || void 0 === jU ? void 0 : jU.nextSibling,
                nU = UU.lastChild;
              return !eU || eU.type.isError ? null : {
                from: eU.to,
                to: nU.type.isError ? UU.to : nU.from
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
      Tj = {
        test: UU => /^JSX/.test(UU.name),
        facet: (0, kU.t)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      wj = Kj.configure({
        dialect: "ts"
      }, "typescript"),
      qj = Kj.configure({
        dialect: "jsx",
        props: [kU._.add((UU => UU.isTop ? [Tj] : void 0))]
      }),
      uj = Kj.configure({
        dialect: "jsx ts",
        props: [kU._.add((UU => UU.isTop ? [Tj] : void 0))]
      }, "typescript");
    let Aj = UU => ({
      label: UU,
      type: "keyword"
    });
    const lj = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(Aj),
      Jj = lj.concat(["declare", "implements", "private", "protected", "public"].map(Aj));

    function Wj() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        jU = UU.jsx ? UU.typescript ? uj : qj : UU.typescript ? wj : Kj,
        eU = UU.typescript ? vU.concat(Jj) : xU.concat(lj);
      return new kU.k(jU, [Kj.data.of({
        autocomplete: (0, MU.n)(Oj, (0, MU.j)(eU))
      }), Kj.data.of({
        autocomplete: pj
      }), UU.jsx ? fj : []])
    }

    function aj(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UU.length;
      for (let nU = null === jU || void 0 === jU ? void 0 : jU.firstChild; nU; nU = nU.nextSibling)
        if ("JSXIdentifier" == nU.name || "JSXBuiltin" == nU.name || "JSXNamespacedName" == nU.name || "JSXMemberExpression" == nU.name) return UU.sliceString(nU.from, Math.min(nU.to, eU));
      return ""
    }
    const zj = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      fj = bU.i.inputHandler.of(((UU, jU, eU, nU, FU) => {
        if ((zj ? UU.composing : UU.compositionStarted) || UU.state.readOnly || jU != eU || ">" != nU && "/" != nU || !Kj.isActiveAt(UU.state, jU, -1)) return !1;
        let OU = FU(),
          {
            state: pU
          } = OU,
          KU = pU.changeByRange((UU => {
            var jU;
            let eU, {
                head: FU
              } = UU,
              OU = (0, kU.fb)(pU).resolveInner(FU - 1, -1);
            if ("JSXStartTag" == OU.name && (OU = OU.parent), pU.doc.sliceString(FU - 1, FU) != nU || "JSXAttributeValue" == OU.name && OU.to > FU);
            else {
              if (">" == nU && "JSXFragmentTag" == OU.name) return {
                range: UU,
                changes: {
                  from: FU,
                  insert: "</>"
                }
              };
              if ("/" == nU && "JSXStartCloseTag" == OU.name) {
                let UU = OU.parent,
                  nU = UU.parent;
                if (nU && UU.from == FU - 2 && ((eU = aj(pU.doc, nU.firstChild, FU)) || "JSXFragmentTag" == (null === (jU = nU.firstChild) || void 0 === jU ? void 0 : jU.name))) {
                  let UU = `${eU}>`;
                  return {
                    range: sU.l.cursor(FU + UU.length, -1),
                    changes: {
                      from: FU,
                      insert: UU
                    }
                  }
                }
              } else if (">" == nU) {
                let jU = function(UU) {
                  for (;;) {
                    if ("JSXOpenTag" == UU.name || "JSXSelfClosingTag" == UU.name || "JSXFragmentTag" == UU.name) return UU;
                    if ("JSXEscape" == UU.name || !UU.parent) return null;
                    UU = UU.parent
                  }
                }(OU);
                if (jU && "JSXOpenTag" == jU.name && !/^\/?>|^<\//.test(pU.doc.sliceString(FU, FU + 2)) && (eU = aj(pU.doc, jU, FU))) return {
                  range: UU,
                  changes: {
                    from: FU,
                    insert: `</${eU}>`
                  }
                }
              }
            }
            return {
              range: UU
            }
          }));
        return !KU.changes.empty && (UU.dispatch([OU, pU.update(KU, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55778: (UU, jU, eU) => {
    eU.d(jU, {
      B: () => fj,
      E: () => xU,
      G: () => wj,
      I: () => MU,
      L: () => zU,
      N: () => BU,
      O: () => rU,
      Q: () => IU,
      S: () => sU,
      U: () => ZU,
      W: () => EU,
      Y: () => Qj,
      _: () => uU,
      ab: () => Sj,
      bb: () => aU,
      d: () => Hj,
      f: () => YU,
      fb: () => WU,
      h: () => JU,
      k: () => XU,
      o: () => Vj,
      p: () => mU,
      r: () => Xj,
      t: () => qU,
      x: () => gU,
      z: () => CU
    });
    var nU, FU = eU(55785),
      OU = eU(55755),
      pU = eU(55757),
      KU = eU(55790),
      TU = eU(55765);
    const wU = new FU.h;

    function qU(UU) {
      return OU.q.define({
        combine: UU ? jU => jU.concat(UU) : void 0
      })
    }
    const uU = new FU.h;
    class AU {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = UU, this.name = nU, OU.n.prototype.hasOwnProperty("tree") || Object.defineProperty(OU.n.prototype, "tree", {
          get() {
            return WU(this)
          }
        }), this.parser = jU, this.extension = [NU.of(this), OU.n.languageData.of(((UU, jU, eU) => {
          let nU = lU(UU, jU, eU),
            FU = nU.type.prop(wU);
          if (!FU) return [];
          let OU = UU.facet(FU),
            pU = nU.type.prop(uU);
          if (pU) {
            let FU = nU.resolve(jU - nU.from, eU);
            for (let jU of pU)
              if (jU.test(FU, UU)) {
                let eU = UU.facet(jU.facet);
                return "replace" == jU.type ? eU : eU.concat(OU)
              }
          }
          return OU
        }))].concat(eU)
      }
      isActiveAt(UU, jU) {
        return lU(UU, jU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(wU) == this.data
      }
      findRegions(UU) {
        let jU = UU.facet(NU);
        if ((null === jU || void 0 === jU ? void 0 : jU.data) == this.data) return [{
          from: 0,
          to: UU.doc.length
        }];
        if (!jU || !jU.allowsNesting) return [];
        let eU = [],
          nU = (UU, jU) => {
            if (UU.prop(wU) == this.data) return void eU.push({
              from: jU,
              to: jU + UU.length
            });
            let OU = UU.prop(FU.h.mounted);
            if (OU) {
              if (OU.tree.prop(wU) == this.data) {
                if (OU.overlay)
                  for (let UU of OU.overlay) eU.push({
                    from: UU.from + jU,
                    to: UU.to + jU
                  });
                else eU.push({
                  from: jU,
                  to: jU + UU.length
                });
                return
              }
              if (OU.overlay) {
                let UU = eU.length;
                if (nU(OU.tree, OU.overlay[0].from + jU), eU.length > UU) return
              }
            }
            for (let eU = 0; eU < UU.children.length; eU++) {
              let OU = UU.children[eU];
              OU instanceof FU.x && nU(OU, UU.positions[eU] + jU)
            }
          };
        return nU(WU(UU), 0), eU
      }
      get allowsNesting() {
        return !0
      }
    }

    function lU(UU, jU, eU) {
      let nU = UU.facet(NU),
        OU = WU(UU).topNode;
      if (!nU || nU.allowsNesting)
        for (let pU = OU; pU; pU = pU.enter(jU, eU, FU.f.ExcludeBuffers | FU.f.EnterBracketed)) pU.type.isTop && (OU = pU);
      return OU
    }
    AU.setState = OU.A.define();
    class JU extends AU {
      constructor(UU, jU, eU) {
        super(UU, jU, [], eU), this.parser = jU
      }
      static define(UU) {
        let jU = qU(UU.languageData);
        return new JU(jU, UU.parser.configure({
          props: [wU.add((UU => UU.isTop ? jU : void 0))]
        }), UU.name)
      }
      configure(UU, jU) {
        return new JU(this.data, this.parser.configure(UU), jU || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function WU(UU) {
      let jU = UU.field(AU.state, !1);
      return jU ? jU.tree : FU.x.empty
    }

    function aU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.doc.length;
      var eU;
      return (null === (eU = UU.field(AU.state, !1)) || void 0 === eU ? void 0 : eU.context.isDone(jU)) || !1
    }

    function zU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.viewport.to,
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        nU = function(UU, jU) {
          let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var nU;
          let FU = null === (nU = UU.field(AU.state, !1)) || void 0 === nU ? void 0 : nU.context;
          if (!FU) return null;
          let OU = FU.viewport;
          FU.updateViewport({
            from: 0,
            to: jU
          });
          let pU = FU.isDone(jU) || FU.work(eU, jU) ? FU.tree : null;
          return FU.updateViewport(OU), pU
        }(UU.state, jU, eU);
      return nU != WU(UU.state) && UU.dispatch({}), !!nU
    }
    class fU {
      constructor(UU) {
        this.doc = UU, this.cursorPos = 0, this.string = "", this.cursor = UU.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(UU) {
        return this.string = this.cursor.next(UU - this.cursorPos).value, this.cursorPos = UU + this.string.length, this.cursorPos - this.string.length
      }
      chunk(UU) {
        return this.syncTo(UU), this.string
      }
      get lineChunks() {
        return !0
      }
      read(UU, jU) {
        let eU = this.cursorPos - this.string.length;
        return UU < eU || jU >= this.cursorPos ? this.doc.sliceString(UU, jU) : this.string.slice(UU - eU, jU - eU)
      }
    }
    let tU = null;
    class HU {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          nU = arguments.length > 3 ? arguments[3] : void 0,
          FU = arguments.length > 4 ? arguments[4] : void 0,
          OU = arguments.length > 5 ? arguments[5] : void 0,
          pU = arguments.length > 6 ? arguments[6] : void 0,
          KU = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = UU, this.state = jU, this.fragments = eU, this.tree = nU, this.treeLen = FU, this.viewport = OU, this.skipped = pU, this.scheduleOn = KU, this.parse = null, this.tempSkipped = []
      }
      static create(UU, jU, eU) {
        return new HU(UU, jU, [], FU.x.empty, 0, eU, [], null)
      }
      startParse() {
        return this.parser.startParse(new fU(this.state.doc), this.fragments)
      }
      work(UU, jU) {
        return null != jU && jU >= this.state.doc.length && (jU = void 0), this.tree != FU.x.empty && this.isDone(null !== jU && void 0 !== jU ? jU : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var eU;
          if ("number" == typeof UU) {
            let jU = Date.now() + UU;
            UU = () => Date.now() > jU
          }
          for (this.parse || (this.parse = this.startParse()), null != jU && (null == this.parse.stoppedAt || this.parse.stoppedAt > jU) && jU < this.state.doc.length && this.parse.stopAt(jU);;) {
            let nU = this.parse.advance();
            if (nU) {
              if (this.fragments = this.withoutTempSkipped(FU.u.addTree(nU, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (eU = this.parse.stoppedAt) && void 0 !== eU ? eU : this.state.doc.length, this.tree = nU, this.parse = null, !(this.treeLen < (null !== jU && void 0 !== jU ? jU : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (UU()) return !1
          }
        }))
      }
      takeTree() {
        let UU, jU;
        this.parse && (UU = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > UU) && this.parse.stopAt(UU), this.withContext((() => {
          for (; !(jU = this.parse.advance()););
        })), this.treeLen = UU, this.tree = jU, this.fragments = this.withoutTempSkipped(FU.u.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(UU) {
        let jU = tU;
        tU = this;
        try {
          return UU()
        } finally {
          tU = jU
        }
      }
      withoutTempSkipped(UU) {
        for (let jU; jU = this.tempSkipped.pop();) UU = DU(UU, jU.from, jU.to);
        return UU
      }
      changes(UU, jU) {
        let {
          fragments: eU,
          tree: nU,
          treeLen: OU,
          viewport: pU,
          skipped: KU
        } = this;
        if (this.takeTree(), !UU.empty) {
          let jU = [];
          if (UU.iterChangedRanges(((UU, eU, nU, FU) => jU.push({
              fromA: UU,
              toA: eU,
              fromB: nU,
              toB: FU
            }))), eU = FU.u.applyChanges(eU, jU), nU = FU.x.empty, OU = 0, pU = {
              from: UU.mapPos(pU.from, -1),
              to: UU.mapPos(pU.to, 1)
            }, this.skipped.length) {
            KU = [];
            for (let jU of this.skipped) {
              let eU = UU.mapPos(jU.from, 1),
                nU = UU.mapPos(jU.to, -1);
              eU < nU && KU.push({
                from: eU,
                to: nU
              })
            }
          }
        }
        return new HU(this.parser, jU, eU, nU, OU, pU, KU, this.scheduleOn)
      }
      updateViewport(UU) {
        if (this.viewport.from == UU.from && this.viewport.to == UU.to) return !1;
        this.viewport = UU;
        let jU = this.skipped.length;
        for (let eU = 0; eU < this.skipped.length; eU++) {
          let {
            from: jU,
            to: nU
          } = this.skipped[eU];
          jU < UU.to && nU > UU.from && (this.fragments = DU(this.fragments, jU, nU), this.skipped.splice(eU--, 1))
        }
        return !(this.skipped.length >= jU) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(UU, jU) {
        this.skipped.push({
          from: UU,
          to: jU
        })
      }
      static getSkippingParser(UU) {
        return new class extends FU.r {
          createParse(jU, eU, nU) {
            let OU = nU[0].from,
              pU = nU[nU.length - 1].to;
            return {
              parsedPos: OU,
              advance() {
                let jU = tU;
                if (jU) {
                  for (let UU of nU) jU.tempSkipped.push(UU);
                  UU && (jU.scheduleOn = jU.scheduleOn ? Promise.all([jU.scheduleOn, UU]) : UU)
                }
                return this.parsedPos = pU, new FU.x(FU.m.none, [], [], pU - OU)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(UU) {
        UU = Math.min(UU, this.state.doc.length);
        let jU = this.fragments;
        return this.treeLen >= UU && jU.length && 0 == jU[0].from && jU[0].to >= UU
      }
      static get() {
        return tU
      }
    }

    function DU(UU, jU, eU) {
      return FU.u.applyChanges(UU, [{
        fromA: jU,
        toA: eU,
        fromB: jU,
        toB: eU
      }])
    }
    class RU {
      constructor(UU) {
        this.context = UU, this.tree = UU.tree
      }
      apply(UU) {
        if (!UU.docChanged && this.tree == this.context.tree) return this;
        let jU = this.context.changes(UU.changes, UU.state),
          eU = this.context.treeLen == UU.startState.doc.length ? void 0 : Math.max(UU.changes.mapPos(this.context.treeLen), jU.viewport.to);
        return jU.work(20, eU) || jU.takeTree(), new RU(jU)
      }
      static init(UU) {
        let jU = Math.min(3e3, UU.doc.length),
          eU = HU.create(UU.facet(NU).parser, UU, {
            from: 0,
            to: jU
          });
        return eU.work(20, jU) || eU.takeTree(), new RU(eU)
      }
    }
    AU.state = OU.B.define({
      create: RU.init,
      update(UU, jU) {
        for (let eU of jU.effects)
          if (eU.is(AU.setState)) return eU.value;
        return jU.startState.facet(NU) != jU.state.facet(NU) ? RU.init(jU.state) : UU.apply(jU)
      }
    });
    let LU = UU => {
      let jU = setTimeout((() => UU()), 500);
      return () => clearTimeout(jU)
    };
    "undefined" != typeof requestIdleCallback && (LU = UU => {
      let jU = -1,
        eU = setTimeout((() => {
          jU = requestIdleCallback(UU, {
            timeout: 400
          })
        }), 100);
      return () => jU < 0 ? clearTimeout(eU) : cancelIdleCallback(jU)
    });
    const SU = "undefined" != typeof navigator && (null === (nU = navigator.scheduling) || void 0 === nU ? void 0 : nU.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      cU = pU.k.fromClass(class {
        constructor(UU) {
          this.view = UU, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(UU) {
          let jU = this.view.state.field(AU.state).context;
          (jU.updateViewport(UU.view.viewport) || this.view.viewport.to > jU.treeLen) && this.scheduleWork(), (UU.docChanged || UU.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(jU)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: UU
          } = this.view, jU = UU.field(AU.state);
          jU.tree == jU.context.tree && jU.context.isDone(UU.doc.length) || (this.working = LU(this.work))
        }
        work(UU) {
          this.working = null;
          let jU = Date.now();
          if (this.chunkEnd < jU && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = jU + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: eU,
            viewport: {
              to: nU
            }
          } = this.view, FU = eU.field(AU.state);
          if (FU.tree == FU.context.tree && FU.context.isDone(nU + 1e5)) return;
          let OU = Date.now() + Math.min(this.chunkBudget, 100, UU && !SU ? Math.max(25, UU.timeRemaining() - 5) : 1e9),
            pU = FU.context.treeLen < nU && eU.doc.length > nU + 1e3,
            KU = FU.context.work((() => SU && SU() || Date.now() > OU), nU + (pU ? 0 : 1e5));
          this.chunkBudget -= Date.now() - jU, (KU || this.chunkBudget <= 0) && (FU.context.takeTree(), this.view.dispatch({
            effects: AU.setState.of(new RU(FU.context))
          })), this.chunkBudget > 0 && (!KU || pU) && this.scheduleWork(), this.checkAsyncSchedule(FU.context)
        }
        checkAsyncSchedule(UU) {
          UU.scheduleOn && (this.workScheduled++, UU.scheduleOn.then((() => this.scheduleWork())).catch((UU => (0, pU.T)(this.view.state, UU))).then((() => this.workScheduled--)), UU.scheduleOn = null)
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
      NU = OU.q.define({
        combine: UU => UU.length ? UU[0] : null,
        enables: UU => [AU.state, cU, pU.i.contentAttributes.compute([UU], (jU => {
          let eU = jU.facet(UU);
          return eU && eU.name ? {
            "data-language": eU.name
          } : {}
        }))]
      });
    class XU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = UU, this.support = jU, this.extension = [UU, jU]
      }
    }
    const oU = OU.q.define(),
      EU = OU.q.define({
        combine: UU => {
          if (!UU.length) return "  ";
          let jU = UU[0];
          if (!jU || /\S/.test(jU) || Array.from(jU).some((UU => UU != jU[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(UU[0]));
          return jU
        }
      });

    function BU(UU) {
      let jU = UU.facet(EU);
      return 9 == jU.charCodeAt(0) ? UU.tabSize * jU.length : jU.length
    }

    function ZU(UU, jU) {
      let eU = "",
        nU = UU.tabSize,
        FU = UU.facet(EU)[0];
      if ("\t" == FU) {
        for (; jU >= nU;) eU += "\t", jU -= nU;
        FU = " "
      }
      for (let OU = 0; OU < jU; OU++) eU += FU;
      return eU
    }

    function rU(UU, jU) {
      UU instanceof OU.n && (UU = new YU(UU));
      for (let nU of UU.state.facet(oU)) {
        let eU = nU(UU, jU);
        if (void 0 !== eU) return eU
      }
      let eU = WU(UU.state);
      return eU.length >= jU ? function(UU, jU, eU) {
        let nU = jU.resolveStack(eU),
          FU = jU.resolveInner(eU, -1).resolve(eU, 0).enterUnfinishedNodesBefore(eU);
        if (FU != nU.node) {
          let UU = [];
          for (let jU = FU; jU && !(jU.from < nU.node.from || jU.to > nU.node.to || jU.from == nU.node.from && jU.type == nU.node.type); jU = jU.parent) UU.push(jU);
          for (let jU = UU.length - 1; jU >= 0; jU--) nU = {
            node: UU[jU],
            next: nU
          }
        }
        return GU(nU, UU, eU)
      }(UU, eU, jU) : null
    }
    class YU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = UU, this.options = jU, this.unit = BU(UU)
      }
      lineAt(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eU = this.state.doc.lineAt(UU),
          {
            simulateBreak: nU,
            simulateDoubleBreak: FU
          } = this.options;
        return null != nU && nU >= eU.from && nU <= eU.to ? FU && nU == UU ? {
          text: "",
          from: UU
        } : (jU < 0 ? nU < UU : nU <= UU) ? {
          text: eU.text.slice(nU - eU.from),
          from: nU
        } : {
          text: eU.text.slice(0, nU - eU.from),
          from: eU.from
        } : eU
      }
      textAfterPos(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && UU == this.options.simulateBreak) return "";
        let {
          text: eU,
          from: nU
        } = this.lineAt(UU, jU);
        return eU.slice(UU - nU, Math.min(eU.length, UU + 100 - nU))
      }
      column(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: eU,
            from: nU
          } = this.lineAt(UU, jU),
          FU = this.countColumn(eU, UU - nU),
          OU = this.options.overrideIndentation ? this.options.overrideIndentation(nU) : -1;
        return OU > -1 && (FU += OU - this.countColumn(eU, eU.search(/\S|$/))), FU
      }
      countColumn(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.length;
        return (0, OU.S)(UU, this.state.tabSize, jU)
      }
      lineIndent(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: eU,
            from: nU
          } = this.lineAt(UU, jU),
          FU = this.options.overrideIndentation;
        if (FU) {
          let UU = FU(nU);
          if (UU > -1) return UU
        }
        return this.countColumn(eU, eU.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const IU = new FU.h;

    function GU(UU, jU, eU) {
      for (let nU = UU; nU; nU = nU.next) {
        let UU = hU(nU.node);
        if (UU) return UU(yU.create(jU, eU, nU))
      }
      return 0
    }

    function hU(UU) {
      let jU = UU.type.prop(IU);
      if (jU) return jU;
      let eU, nU = UU.firstChild;
      if (nU && (eU = nU.type.prop(FU.h.closedBy))) {
        let jU = UU.lastChild,
          nU = jU && eU.indexOf(jU.name) > -1;
        return UU => QU(UU, !0, 1, void 0, nU && ! function(UU) {
          return UU.pos == UU.options.simulateBreak && UU.options.simulateDoubleBreak
        }(UU) ? jU.from : void 0)
      }
      return null == UU.parent ? VU : null
    }

    function VU() {
      return 0
    }
    class yU extends YU {
      constructor(UU, jU, eU) {
        super(UU.state, UU.options), this.base = UU, this.pos = jU, this.context = eU
      }
      get node() {
        return this.context.node
      }
      static create(UU, jU, eU) {
        return new yU(UU, jU, eU)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(UU) {
        let jU = this.state.doc.lineAt(UU.from);
        for (;;) {
          let eU = UU.resolve(jU.from);
          for (; eU.parent && eU.parent.from == eU.from;) eU = eU.parent;
          if (iU(eU, UU)) break;
          jU = this.state.doc.lineAt(eU.from)
        }
        return this.lineIndent(jU.from)
      }
      continue () {
        return GU(this.context.next, this.base, this.pos)
      }
    }

    function iU(UU, jU) {
      for (let eU = jU; eU; eU = eU.parent)
        if (UU == eU) return !0;
      return !1
    }

    function gU(UU) {
      let {
        closing: jU,
        align: eU = !0,
        units: nU = 1
      } = UU;
      return UU => QU(UU, eU, nU, jU)
    }

    function QU(UU, jU, eU, nU, FU) {
      let OU = UU.textAfter,
        pU = OU.match(/^\s*/)[0].length,
        KU = nU && OU.slice(pU, pU + nU.length) == nU || FU == UU.pos + pU,
        TU = jU ? function(UU) {
          let jU = UU.node,
            eU = jU.childAfter(jU.from),
            nU = jU.lastChild;
          if (!eU) return null;
          let FU = UU.options.simulateBreak,
            OU = UU.state.doc.lineAt(eU.from),
            pU = null == FU || FU <= OU.from ? OU.to : Math.min(OU.to, FU);
          for (let KU = eU.to;;) {
            let UU = jU.childAfter(KU);
            if (!UU || UU == nU) return null;
            if (!UU.type.isSkipped) {
              if (UU.from >= pU) return null;
              let jU = /^ */.exec(OU.text.slice(eU.to - OU.from))[0].length;
              return {
                from: eU.from,
                to: eU.to + jU
              }
            }
            KU = UU.to
          }
        }(UU) : null;
      return TU ? KU ? UU.column(TU.from) : UU.column(TU.to) : UU.baseIndent + (KU ? 0 : UU.unit * eU)
    }
    const CU = UU => UU.baseIndent;

    function mU() {
      let {
        except: UU,
        units: jU = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return eU => {
        let nU = UU && UU.test(eU.textAfter);
        return eU.baseIndent + (nU ? 0 : jU * eU.unit)
      }
    }
    const kU = 200;

    function sU() {
      return OU.n.transactionFilter.of((UU => {
        if (!UU.docChanged || !UU.isUserEvent("input.type") && !UU.isUserEvent("input.complete")) return UU;
        let jU = UU.startState.languageDataAt("indentOnInput", UU.startState.selection.main.head);
        if (!jU.length) return UU;
        let eU = UU.newDoc,
          {
            head: nU
          } = UU.newSelection.main,
          FU = eU.lineAt(nU);
        if (nU > FU.from + kU) return UU;
        let OU = eU.sliceString(FU.from, nU);
        if (!jU.some((UU => UU.test(OU)))) return UU;
        let {
          state: pU
        } = UU, KU = -1, TU = [];
        for (let {
            head: wU
          }
          of pU.selection.pA) {
          let UU = pU.doc.lineAt(wU);
          if (UU.from == KU) continue;
          KU = UU.from;
          let jU = rU(pU, UU.from);
          if (null == jU) continue;
          let eU = /^\s*/.exec(UU.text)[0],
            nU = ZU(pU, jU);
          eU != nU && TU.push({
            from: UU.from,
            to: UU.from + eU.length,
            insert: nU
          })
        }
        return TU.length ? [UU, {
          changes: TU,
          sequential: !0
        }] : UU
      }))
    }
    const bU = OU.q.define(),
      MU = new FU.h;

    function xU(UU) {
      let jU = UU.firstChild,
        eU = UU.lastChild;
      return jU && jU.to < eU.from ? {
        from: jU.to,
        to: eU.type.isError ? UU.to : eU.from
      } : null
    }

    function vU(UU) {
      let jU = UU.lastChild;
      return jU && jU.to == UU.to && jU.type.isError
    }

    function PU(UU, jU, eU) {
      for (let nU of UU.facet(bU)) {
        let FU = nU(UU, jU, eU);
        if (FU) return FU
      }
      return function(UU, jU, eU) {
        let nU = WU(UU);
        if (nU.length < eU) return null;
        let FU = null;
        for (let OU = nU.resolveStack(eU, 1); OU; OU = OU.next) {
          let pU = OU.node;
          if (pU.to <= eU || pU.from > eU) continue;
          if (FU && pU.from < jU) break;
          let KU = pU.type.prop(MU);
          if (KU && (pU.to < nU.length - 50 || nU.length == UU.doc.length || !vU(pU))) {
            let nU = KU(pU, UU);
            nU && nU.from <= eU && nU.from >= jU && nU.to > eU && (FU = nU)
          }
        }
        return FU
      }(UU, jU, eU)
    }

    function dU(UU, jU) {
      let eU = jU.mapPos(UU.from, 1),
        nU = jU.mapPos(UU.to, -1);
      return eU >= nU ? void 0 : {
        from: eU,
        to: nU
      }
    }
    const Uj = OU.A.define({
        map: dU
      }),
      jj = OU.A.define({
        map: dU
      });

    function ej(UU) {
      let jU = [];
      for (let {
          head: eU
        }
        of UU.state.selection.pA) jU.some((UU => UU.from <= eU && UU.to >= eU)) || jU.push(UU.lineBlockAt(eU));
      return jU
    }
    const nj = OU.B.define({
      create: () => pU.c.none,
      update(UU, jU) {
        jU.isUserEvent("delete") && jU.changes.iterChangedRanges(((jU, eU) => UU = Fj(UU, jU, eU))), UU = UU.map(jU.changes);
        for (let eU of jU.effects)
          if (eU.is(Uj) && !pj(UU, eU.value.from, eU.value.to)) {
            let {
              preparePlaceholder: nU
            } = jU.state.facet(uj), FU = nU ? pU.c.replace({
              widget: new Wj(nU(jU.state, eU.value))
            }) : Jj;
            UU = UU.update({
              add: [FU.range(eU.value.from, eU.value.to)]
            })
          } else eU.is(jj) && (UU = UU.update({
            filter: (UU, jU) => eU.value.from != UU || eU.value.to != jU,
            filterFrom: eU.value.from,
            filterTo: eU.value.to
          }));
        return jU.selection && (UU = Fj(UU, jU.selection.main.head)), UU
      },
      provide: UU => pU.i.ZF.from(UU),
      toJSON(UU, jU) {
        let eU = [];
        return UU.between(0, jU.doc.length, ((UU, jU) => {
          eU.push(UU, jU)
        })), eU
      },
      fromJSON(UU) {
        if (!Array.isArray(UU) || UU.length % 2) throw new RangeError("Invalid JSON for fold state");
        let jU = [];
        for (let eU = 0; eU < UU.length;) {
          let nU = UU[eU++],
            FU = UU[eU++];
          if ("number" != typeof nU || "number" != typeof FU) throw new RangeError("Invalid JSON for fold state");
          jU.push(Jj.range(nU, FU))
        }
        return pU.c.set(jU, !0)
      }
    });

    function Fj(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jU,
        nU = !1;
      return UU.between(jU, eU, ((UU, FU) => {
        UU < eU && FU > jU && (nU = !0)
      })), nU ? UU.update({
        filterFrom: jU,
        filterTo: eU,
        filter: (UU, nU) => UU >= eU || nU <= jU
      }) : UU
    }

    function Oj(UU, jU, eU) {
      var nU;
      let FU = null;
      return null === (nU = UU.field(nj, !1)) || void 0 === nU || nU.between(jU, eU, ((UU, jU) => {
        (!FU || FU.from > UU) && (FU = {
          from: UU,
          to: jU
        })
      })), FU
    }

    function pj(UU, jU, eU) {
      let nU = !1;
      return UU.between(jU, jU, ((UU, FU) => {
        UU == jU && FU == eU && (nU = !0)
      })), nU
    }

    function Kj(UU, jU) {
      return UU.field(nj, !1) ? jU : jU.concat(OU.A.appendConfig.of(Aj()))
    }

    function Tj(UU, jU) {
      let eU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        nU = UU.state.doc.lineAt(jU.from).number,
        FU = UU.state.doc.lineAt(jU.to).number;
      return pU.i.announce.of(`${UU.state.phrase(eU?"Folded lines":"Unfolded lines")} ${nU} ${UU.state.phrase("to")} ${FU}.`)
    }
    const wj = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: UU => {
          for (let jU of ej(UU)) {
            let eU = PU(UU.state, jU.from, jU.to);
            if (eU) return UU.dispatch({
              effects: Kj(UU.state, [Uj.of(eU), Tj(UU, eU)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: UU => {
          if (!UU.state.field(nj, !1)) return !1;
          let jU = [];
          for (let eU of ej(UU)) {
            let nU = Oj(UU.state, eU.from, eU.to);
            nU && jU.push(jj.of(nU), Tj(UU, nU, !1))
          }
          return jU.length && UU.dispatch({
            effects: jU
          }), jU.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: UU => {
          let {
            state: jU
          } = UU, eU = [];
          for (let nU = 0; nU < jU.doc.length;) {
            let FU = UU.lineBlockAt(nU),
              OU = PU(jU, FU.from, FU.to);
            OU && eU.push(Uj.of(OU)), nU = (OU ? UU.lineBlockAt(OU.to) : FU).to + 1
          }
          return eU.length && UU.dispatch({
            effects: Kj(UU.state, eU)
          }), !!eU.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: UU => {
          let jU = UU.state.field(nj, !1);
          if (!jU || !jU.size) return !1;
          let eU = [];
          return jU.between(0, UU.state.doc.length, ((UU, jU) => {
            eU.push(jj.of({
              from: UU,
              to: jU
            }))
          })), UU.dispatch({
            effects: eU
          }), !0
        }
      }],
      qj = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      uj = OU.q.define({
        combine: UU => (0, OU.Q)(UU, qj)
      });

    function Aj(UU) {
      let jU = [nj, tj];
      return UU && jU.push(uj.of(UU)), jU
    }

    function lj(UU, jU) {
      let {
        state: eU
      } = UU, nU = eU.facet(uj), FU = jU => {
        let eU = UU.lineBlockAt(UU.posAtDOM(jU.target)),
          nU = Oj(UU.state, eU.from, eU.to);
        nU && UU.dispatch({
          effects: jj.of(nU)
        }), jU.preventDefault()
      };
      if (nU.placeholderDOM) return nU.placeholderDOM(UU, FU, jU);
      let OU = document.createElement("span");
      return OU.textContent = nU.placeholderText, OU.setAttribute("aria-label", eU.phrase("folded code")), OU.title = eU.phrase("unfold"), OU.className = "cm-foldPlaceholder", OU.onclick = FU, OU
    }
    const Jj = pU.c.replace({
      widget: new class extends pU.m {
        toDOM(UU) {
          return lj(UU, null)
        }
      }
    });
    class Wj extends pU.m {
      constructor(UU) {
        super(), this.value = UU
      }
      eq(UU) {
        return this.value == UU.value
      }
      toDOM(UU) {
        return lj(UU, this.value)
      }
    }
    const aj = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class zj extends pU.j {
      constructor(UU, jU) {
        super(), this.config = UU, this.open = jU
      }
      eq(UU) {
        return this.config == UU.config && this.open == UU.open
      }
      toDOM(UU) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let jU = document.createElement("span");
        return jU.textContent = this.open ? this.config.openText : this.config.closedText, jU.title = UU.state.phrase(this.open ? "Fold line" : "Unfold line"), jU
      }
    }

    function fj() {
      let UU = {
          ...aj,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        jU = new zj(UU, !0),
        eU = new zj(UU, !1),
        nU = pU.k.fromClass(class {
          constructor(UU) {
            this.from = UU.viewport.from, this.markers = this.buildMarkers(UU)
          }
          update(jU) {
            (jU.docChanged || jU.viewportChanged || jU.startState.facet(NU) != jU.state.facet(NU) || jU.startState.field(nj, !1) != jU.state.field(nj, !1) || WU(jU.startState) != WU(jU.state) || UU.foldingChanged(jU)) && (this.markers = this.buildMarkers(jU.view))
          }
          buildMarkers(UU) {
            let nU = new OU.w;
            for (let FU of UU.viewportLineBlocks) {
              let OU = Oj(UU.state, FU.from, FU.to) ? eU : PU(UU.state, FU.from, FU.to) ? jU : null;
              OU && nU.add(FU.from, FU.from, OU)
            }
            return nU.finish()
          }
        }),
        {
          domEventHandlers: FU
        } = UU;
      return [nU, (0, pU.C)({
        class: "cm-foldGutter",
        markers(UU) {
          var jU;
          return (null === (jU = UU.plugin(nU)) || void 0 === jU ? void 0 : jU.markers) || OU.y.empty
        },
        initialSpacer: () => new zj(UU, !1),
        domEventHandlers: {
          ...FU,
          click: (UU, jU, eU) => {
            if (FU.click && FU.click(UU, jU, eU)) return !0;
            let nU = Oj(UU.state, jU.from, jU.to);
            if (nU) return UU.dispatch({
              effects: jj.of(nU)
            }), !0;
            let OU = PU(UU.state, jU.from, jU.to);
            return !!OU && (UU.dispatch({
              effects: Uj.of(OU)
            }), !0)
          }
        }
      }), Aj()]
    }
    const tj = pU.i.baseTheme({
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
    class Hj {
      constructor(UU, jU) {
        let eU;

        function nU(UU) {
          let jU = TU.b.newName();
          return (eU || (eU = Object.create(null)))["." + jU] = UU, jU
        }
        this.specs = UU;
        const FU = "string" == typeof jU.all ? jU.all : jU.all ? nU(jU.all) : void 0,
          OU = jU.scope;
        this.scope = OU instanceof AU ? UU => UU.prop(wU) == OU.data : OU ? UU => UU == OU : void 0, this.style = (0, KU.g)(UU.map((UU => ({
          tag: UU.tag,
          class: UU.class || nU(Object.assign({}, UU, {
            tag: null
          }))
        }))), {
          all: FU
        }).style, this.module = eU ? new TU.b(eU) : null, this.themeType = jU.themeType
      }
      static define(UU, jU) {
        return new Hj(UU, jU || {})
      }
    }
    const Dj = OU.q.define(),
      Rj = OU.q.define({
        combine: UU => UU.length ? [UU[0]] : null
      });

    function Lj(UU) {
      let jU = UU.facet(Dj);
      return jU.length ? jU : UU.facet(Rj)
    }

    function Sj(UU, jU) {
      let eU, nU = [Nj];
      return UU instanceof Hj && (UU.module && nU.push(pU.i.styleModule.of(UU.module)), eU = UU.themeType), (null === jU || void 0 === jU ? void 0 : jU.fallback) ? nU.push(Rj.of(UU)) : eU ? nU.push(Dj.computeN([pU.i.darkTheme], (jU => jU.facet(pU.i.darkTheme) == ("dark" == eU) ? [UU] : []))) : nU.push(Dj.of(UU)), nU
    }
    class cj {
      constructor(UU) {
        this.markCache = Object.create(null), this.tree = WU(UU.state), this.ZF = this.buildDeco(UU, Lj(UU.state)), this.decoratedTo = UU.viewport.to
      }
      update(UU) {
        let jU = WU(UU.state),
          eU = Lj(UU.state),
          nU = eU != Lj(UU.startState),
          {
            viewport: FU
          } = UU.view,
          OU = UU.changes.mapPos(this.decoratedTo, 1);
        jU.length < FU.to && !nU && jU.type == this.tree.type && OU >= FU.to ? (this.ZF = this.ZF.map(UU.changes), this.decoratedTo = OU) : (jU != this.tree || UU.viewportChanged || nU) && (this.tree = jU, this.ZF = this.buildDeco(UU.view, eU), this.decoratedTo = FU.to)
      }
      buildDeco(UU, jU) {
        if (!jU || !this.tree.length) return pU.c.none;
        let eU = new OU.w;
        for (let {
            from: nU,
            to: FU
          }
          of UU.zeU)(0, KU.b)(this.tree, jU, ((UU, jU, nU) => {
          eU.add(UU, jU, this.markCache[nU] || (this.markCache[nU] = pU.c.mark({
            class: nU
          })))
        }), nU, FU);
        return eU.finish()
      }
    }
    const Nj = OU.v.high(pU.k.fromClass(cj, {
        ZF: UU => UU.ZF
      })),
      Xj = Hj.define([{
        tag: KU.h.meta,
        color: "#404740"
      }, {
        tag: KU.h.link,
        textDecoration: "underline"
      }, {
        tag: KU.h.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: KU.h.emphasis,
        fontStyle: "italic"
      }, {
        tag: KU.h.strong,
        fontWeight: "bold"
      }, {
        tag: KU.h.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: KU.h.keyword,
        color: "#708"
      }, {
        tag: [KU.h.atom, KU.h.bool, KU.h.url, KU.h.contentSeparator, KU.h.labelName],
        color: "#219"
      }, {
        tag: [KU.h.literal, KU.h.inserted],
        color: "#164"
      }, {
        tag: [KU.h.string, KU.h.deleted],
        color: "#a11"
      }, {
        tag: [KU.h.regexp, KU.h.escape, KU.h.special(KU.h.string)],
        color: "#e40"
      }, {
        tag: KU.h.definition(KU.h.variableName),
        color: "#00f"
      }, {
        tag: KU.h.local(KU.h.variableName),
        color: "#30a"
      }, {
        tag: [KU.h.typeName, KU.h.namespace],
        color: "#085"
      }, {
        tag: KU.h.className,
        color: "#167"
      }, {
        tag: [KU.h.special(KU.h.variableName), KU.h.macroName],
        color: "#256"
      }, {
        tag: KU.h.definition(KU.h.propertyName),
        color: "#00c"
      }, {
        tag: KU.h.comment,
        color: "#940"
      }, {
        tag: KU.h.invalid,
        color: "#f00"
      }]),
      oj = pU.i.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      Ej = 1e4,
      Bj = "()[]{}",
      Zj = OU.q.define({
        combine: UU => (0, OU.Q)(UU, {
          afterCursor: !0,
          brackets: Bj,
          maxScanDistance: Ej,
          renderMatch: Ij
        })
      }),
      rj = pU.c.mark({
        class: "cm-matchingBracket"
      }),
      Yj = pU.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function Ij(UU) {
      let jU = [],
        eU = UU.matched ? rj : Yj;
      return jU.push(eU.range(UU.start.from, UU.start.to)), UU.end && jU.push(eU.range(UU.end.from, UU.end.to)), jU
    }

    function Gj(UU) {
      let jU = [],
        eU = UU.facet(Zj);
      for (let nU of UU.selection.pA) {
        if (!nU.empty) continue;
        let FU = Qj(UU, nU.head, -1, eU) || nU.head > 0 && Qj(UU, nU.head - 1, 1, eU) || eU.afterCursor && (Qj(UU, nU.head, 1, eU) || nU.head < UU.doc.length && Qj(UU, nU.head + 1, -1, eU));
        FU && (jU = jU.concat(eU.renderMatch(FU, UU)))
      }
      return pU.c.set(jU, !0)
    }
    const hj = [pU.k.fromClass(class {
      constructor(UU) {
        this.paused = !1, this.ZF = Gj(UU.state)
      }
      update(UU) {
        (UU.docChanged || UU.selectionSet || this.paused) && (UU.view.composing ? (this.ZF = this.ZF.map(UU.changes), this.paused = !0) : (this.ZF = Gj(UU.state), this.paused = !1))
      }
    }, {
      ZF: UU => UU.ZF
    }), oj];

    function Vj() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Zj.of(UU), hj]
    }
    const yj = new FU.h;

    function ij(UU, jU, eU) {
      let nU = UU.prop(jU < 0 ? FU.h.openedBy : FU.h.closedBy);
      if (nU) return nU;
      if (1 == UU.name.length) {
        let nU = eU.indexOf(UU.name);
        if (nU > -1 && nU % 2 == (jU < 0 ? 1 : 0)) return [eU[nU + jU]]
      }
      return null
    }

    function gj(UU) {
      let jU = UU.type.prop(yj);
      return jU ? jU(UU.node) : UU
    }

    function Qj(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        FU = nU.maxScanDistance || Ej,
        OU = nU.brackets || Bj,
        pU = WU(UU),
        KU = pU.resolveInner(jU, eU);
      for (let TU = KU; TU; TU = TU.parent) {
        let nU = ij(TU.type, eU, OU);
        if (nU && TU.from < TU.to) {
          let FU = gj(TU);
          if (FU && (eU > 0 ? jU >= FU.from && jU < FU.to : jU > FU.from && jU <= FU.to)) return Cj(UU, jU, eU, TU, FU, nU, OU)
        }
      }
      return function(UU, jU, eU, nU, FU, OU, pU) {
        if (eU < 0 ? !jU : jU == UU.doc.length) return null;
        let KU = eU < 0 ? UU.sliceDoc(jU - 1, jU) : UU.sliceDoc(jU, jU + 1),
          TU = pU.indexOf(KU);
        if (TU < 0 || TU % 2 == 0 != eU > 0) return null;
        let wU = {
            from: eU < 0 ? jU - 1 : jU,
            to: eU > 0 ? jU + 1 : jU
          },
          qU = UU.doc.iterRange(jU, eU > 0 ? UU.doc.length : 0),
          uU = 0;
        for (let AU = 0; !qU.next().done && AU <= OU;) {
          let UU = qU.value;
          eU < 0 && (AU += UU.length);
          let OU = jU + AU * eU;
          for (let jU = eU > 0 ? 0 : UU.length - 1, KU = eU > 0 ? UU.length : -1; jU != KU; jU += eU) {
            let KU = pU.indexOf(UU[jU]);
            if (!(KU < 0 || nU.resolveInner(OU + jU, 1).type != FU))
              if (KU % 2 == 0 == eU > 0) uU++;
              else {
                if (1 == uU) return {
                  start: wU,
                  end: {
                    from: OU + jU,
                    to: OU + jU + 1
                  },
                  matched: KU >> 1 == TU >> 1
                };
                uU--
              }
          }
          eU > 0 && (AU += UU.length)
        }
        return qU.done ? {
          start: wU,
          matched: !1
        } : null
      }(UU, jU, eU, pU, KU.type, FU, OU)
    }

    function Cj(UU, jU, eU, nU, FU, OU, pU) {
      let KU = nU.parent,
        TU = {
          from: FU.from,
          to: FU.to
        },
        wU = 0,
        qU = null === KU || void 0 === KU ? void 0 : KU.cursor();
      if (qU && (eU < 0 ? qU.childBefore(nU.from) : qU.childAfter(nU.to)))
        do {
          if (eU < 0 ? qU.to <= nU.from : qU.from >= nU.to) {
            if (0 == wU && OU.indexOf(qU.type.name) > -1 && qU.from < qU.to) {
              let UU = gj(qU);
              return {
                start: TU,
                end: UU ? {
                  from: UU.from,
                  to: UU.to
                } : void 0,
                matched: !0
              }
            }
            if (ij(qU.type, eU, pU)) wU++;
            else if (ij(qU.type, -eU, pU)) {
              if (0 == wU) {
                let UU = gj(qU);
                return {
                  start: TU,
                  end: UU && UU.from < UU.to ? {
                    from: UU.from,
                    to: UU.to
                  } : void 0,
                  matched: !1
                }
              }
              wU--
            }
          }
        } while (eU < 0 ? qU.prevSibling() : qU.nextSibling());
      return {
        start: TU,
        matched: !1
      }
    }
    const mj = Object.create(null),
      kj = [FU.m.none],
      sj = [],
      bj = Object.create(null),
      Mj = Object.create(null);
    for (let [Pj, dj] of [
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
      ]) Mj[Pj] = vj(mj, dj);

    function xj(UU, jU) {
      sj.indexOf(UU) > -1 || (sj.push(UU), console.warn(jU))
    }

    function vj(UU, jU) {
      let eU = [];
      for (let FU of jU.split(" ")) {
        let jU = [];
        for (let eU of FU.split(".")) {
          let nU = UU[eU] || KU.h[eU];
          nU ? "function" == typeof nU ? jU.length ? jU = jU.map(nU) : xj(eU, `Modifier ${eU} used at start of tag`) : jU.length ? xj(eU, `Tag ${eU} used as modifier`) : jU = Array.isArray(nU) ? nU : [nU] : xj(eU, `Unknown highlighting tag ${eU}`)
        }
        for (let UU of jU) eU.push(UU)
      }
      if (!eU.length) return 0;
      let nU = jU.replace(/ /g, "_"),
        OU = nU + " " + eU.map((UU => UU.id)),
        pU = bj[OU];
      if (pU) return pU.id;
      let TU = bj[OU] = FU.m.define({
        id: kj.length,
        name: nU,
        props: [(0, KU.d)({
          [nU]: eU
        })]
      });
      return kj.push(TU), TU.id
    }
    pU.f.RTL, pU.f.LTR
  },
  55812: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => tU,
      f: () => LU
    });
    var nU = eU(55757),
      FU = eU(55755),
      OU = eU(55769);
    class pU {
      constructor(UU, jU, eU) {
        this.from = UU, this.to = jU, this.diagnostic = eU
      }
    }
    class KU {
      constructor(UU, jU, eU) {
        this.diagnostics = UU, this.panel = jU, this.selected = eU
      }
      static init(UU, jU, eU) {
        let OU = eU.facet(DU).markerFilter;
        OU && (UU = OU(UU, eU));
        let pU = UU.slice().sort(((UU, jU) => UU.from - jU.from || UU.to - jU.to)),
          wU = new FU.w,
          qU = [],
          uU = 0,
          AU = eU.doc.iter(),
          lU = 0,
          JU = eU.doc.length;
        for (let FU = 0;;) {
          let UU, jU, eU = FU == pU.length ? null : pU[FU];
          if (!eU && !qU.length) break;
          if (qU.length) UU = uU, jU = qU.reduce(((UU, jU) => Math.min(UU, jU.to)), eU && eU.from > UU ? eU.from : 1e8);
          else {
            if (UU = eU.from, UU > JU) break;
            jU = eU.to, qU.push(eU), FU++
          }
          for (; FU < pU.length;) {
            let eU = pU[FU];
            if (eU.from != UU || !(eU.to > eU.from || eU.to == UU)) {
              jU = Math.min(eU.from, jU);
              break
            }
            qU.push(eU), FU++, jU = Math.min(eU.to, jU)
          }
          jU = Math.min(jU, JU);
          let OU = !1;
          if (qU.some((eU => eU.from == UU && (eU.to == jU || jU == JU))) && (OU = UU == jU, !OU && jU - UU < 10)) {
            let eU = UU - (lU + AU.value.length);
            eU > 0 && (AU.next(eU), lU = UU);
            for (let nU = UU;;) {
              if (nU >= jU) {
                OU = !0;
                break
              }
              if (!AU.lineBreak && lU + AU.value.length > nU) break;
              nU = lU + AU.value.length, lU += AU.value.length, AU.next()
            }
          }
          let KU = YU(qU);
          if (OU) wU.add(UU, UU, nU.c.widget({
            widget: new NU(KU),
            diagnostics: qU.slice()
          }));
          else {
            let eU = qU.reduce(((UU, jU) => jU.markClass ? UU + " " + jU.markClass : UU), "");
            wU.add(UU, jU, nU.c.mark({
              class: "cm-lintRange cm-lintRange-" + KU + eU,
              diagnostics: qU.slice(),
              inclusiveEnd: qU.some((UU => UU.to > jU))
            }))
          }
          if (uU = jU, uU == JU) break;
          for (let nU = 0; nU < qU.length; nU++) qU[nU].to <= uU && qU.splice(nU--, 1)
        }
        let WU = wU.finish();
        return new KU(WU, jU, TU(WU))
      }
    }

    function TU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        nU = null;
      return UU.between(eU, 1e9, ((UU, eU, FU) => {
        let {
          spec: OU
        } = FU;
        if (!(jU && OU.diagnostics.indexOf(jU) < 0))
          if (nU) {
            if (OU.diagnostics.indexOf(nU.diagnostic) < 0) return !1;
            nU = new pU(nU.from, eU, nU.diagnostic)
          } else nU = new pU(UU, eU, jU || OU.diagnostics[0])
      })), nU
    }

    function wU(UU, jU) {
      let eU = jU.pos,
        nU = jU.end || eU,
        FU = UU.state.facet(DU).hideOn(UU, eU, nU);
      if (null != FU) return FU;
      let OU = UU.startState.doc.lineAt(jU.pos);
      return !(!UU.effects.some((UU => UU.is(uU))) && !UU.changes.touchesRange(OU.from, Math.max(OU.to, nU)))
    }

    function qU(UU, jU) {
      return UU.field(JU, !1) ? jU : jU.concat(FU.A.appendConfig.of(IU))
    }
    const uU = FU.A.define(),
      AU = FU.A.define(),
      lU = FU.A.define(),
      JU = FU.B.define({
        create: () => new KU(nU.c.none, null, null),
        update(UU, jU) {
          if (jU.docChanged && UU.diagnostics.size) {
            let eU = UU.diagnostics.map(jU.changes),
              nU = null,
              FU = UU.panel;
            if (UU.selected) {
              let FU = jU.changes.mapPos(UU.selected.from, 1);
              nU = TU(eU, UU.selected.diagnostic, FU) || TU(eU, null, FU)
            }!eU.size && FU && jU.state.facet(DU).autoPanel && (FU = null), UU = new KU(eU, FU, nU)
          }
          for (let eU of jU.effects)
            if (eU.is(uU)) {
              let nU = jU.state.facet(DU).autoPanel ? eU.value.length ? oU.open : null : UU.panel;
              UU = KU.init(eU.value, nU, jU.state)
            } else eU.is(AU) ? UU = new KU(UU.diagnostics, eU.value ? oU.open : null, UU.selected) : eU.is(lU) && (UU = new KU(UU.diagnostics, UU.panel, eU.value));
          return UU
        },
        provide: UU => [nU.eb.from(UU, (UU => UU.panel)), nU.i.ZF.from(UU, (UU => UU.diagnostics))]
      });
    const WU = nU.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function aU(UU, jU, eU) {
      let nU, {
          diagnostics: FU
        } = UU.state.field(JU),
        OU = -1,
        pU = -1;
      FU.between(jU - (eU < 0 ? 1 : 0), jU + (eU > 0 ? 1 : 0), ((UU, FU, KU) => {
        let {
          spec: TU
        } = KU;
        if (jU >= UU && jU <= FU && (UU == FU || (jU > UU || eU > 0) && (jU < FU || eU < 0))) return nU = TU.diagnostics, OU = UU, pU = FU, !1
      }));
      let KU = UU.state.facet(DU).tooltipFilter;
      return nU && KU && (nU = KU(nU, UU.state)), nU ? {
        pos: OU,
        end: pU,
        above: UU.state.doc.lineAt(OU).to < pU,
        create: () => ({
          dom: zU(UU, nU)
        })
      } : null
    }

    function zU(UU, jU) {
      return (0, OU.e)("ul", {
        class: "cm-tooltip-lint"
      }, jU.map((jU => cU(UU, jU, !1))))
    }
    const fU = UU => {
        let jU = UU.state.field(JU, !1);
        return !(!jU || !jU.panel) && (UU.dispatch({
          effects: AU.of(!1)
        }), !0)
      },
      tU = [{
        key: "Mod-Shift-m",
        run: UU => {
          let jU = UU.state.field(JU, !1);
          jU && jU.panel || UU.dispatch({
            effects: qU(UU.state, [AU.of(!0)])
          });
          let eU = (0, nU.z)(UU, oU.open);
          return eU && eU.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: UU => {
          let jU = UU.state.field(JU, !1);
          if (!jU) return !1;
          let eU = UU.state.selection.main,
            nU = TU(jU.diagnostics, null, eU.to + 1);
          return !(!nU && (nU = TU(jU.diagnostics, null, 0), !nU || nU.from == eU.from && nU.to == eU.to)) && (UU.dispatch({
            selection: {
              anchor: nU.from,
              head: nU.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      HU = nU.k.fromClass(class {
        constructor(UU) {
          this.view = UU, this.timeout = -1, this.set = !0;
          let {
            delay: jU
          } = UU.state.facet(DU);
          this.lintTime = Date.now() + jU, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, jU)
        }
        run() {
          clearTimeout(this.timeout);
          let UU = Date.now();
          if (UU < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - UU);
          else {
            this.set = !1;
            let {
              state: UU
            } = this.view, {
              sources: jU
            } = UU.facet(DU);
            jU.length && function(UU, jU, eU) {
              let nU = [],
                FU = -1;
              for (let OU of UU) OU.then((eU => {
                nU.push(eU), clearTimeout(FU), nU.length == UU.length ? jU(nU) : FU = setTimeout((() => jU(nU)), 200)
              }), eU)
            }(jU.map((UU => Promise.resolve(UU(this.view)))), (jU => {
              this.view.state.doc == UU.doc && this.view.dispatch(function(UU, jU) {
                return {
                  effects: qU(UU, [uU.of(jU)])
                }
              }(this.view.state, jU.reduce(((UU, jU) => UU.concat(jU)))))
            }), (UU => {
              (0, nU.T)(this.view.state, UU)
            }))
          }
        }
        update(UU) {
          let jU = UU.state.facet(DU);
          (UU.docChanged || jU != UU.startState.facet(DU) || jU.needsRefresh && jU.needsRefresh(UU)) && (this.lintTime = Date.now() + jU.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, jU.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const DU = FU.q.define({
      combine: UU => ({
        sources: UU.map((UU => UU.source)).filter((UU => null != UU)),
        ...(0, FU.Q)(UU.map((UU => UU.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: RU,
          tooltipFilter: RU,
          needsRefresh: (UU, jU) => UU ? jU ? eU => UU(eU) || jU(eU) : UU : jU,
          hideOn: (UU, jU) => UU ? jU ? (eU, nU, FU) => UU(eU, nU, FU) || jU(eU, nU, FU) : UU : jU,
          autoPanel: (UU, jU) => UU || jU
        })
      })
    });

    function RU(UU, jU) {
      return UU ? jU ? (eU, nU) => jU(UU(eU, nU), nU) : UU : jU
    }

    function LU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [DU.of({
        source: UU,
        config: jU
      }), HU, IU]
    }

    function SU(UU) {
      let jU = [];
      if (UU) UU: for (let {
          name: eU
        }
        of UU) {
        for (let UU = 0; UU < eU.length; UU++) {
          let nU = eU[UU];
          if (/[a-zA-Z]/.test(nU) && !jU.some((UU => UU.toLowerCase() == nU.toLowerCase()))) {
            jU.push(nU);
            continue UU
          }
        }
        jU.push("")
      }
      return jU
    }

    function cU(UU, jU, eU) {
      var nU;
      let FU = eU ? SU(jU.actions) : [];
      return (0, OU.e)("li", {
        class: "cm-diagnostic cm-diagnostic-" + jU.severity
      }, (0, OU.e)("span", {
        class: "cm-diagnosticText"
      }, jU.renderMessage ? jU.renderMessage(UU) : jU.message), null === (nU = jU.actions) || void 0 === nU ? void 0 : nU.map(((eU, nU) => {
        let pU = !1,
          KU = nU => {
            if (nU.preventDefault(), pU) return;
            pU = !0;
            let FU = TU(UU.state.field(JU).diagnostics, jU);
            FU && eU.apply(UU, FU.from, FU.to)
          },
          {
            name: wU
          } = eU,
          qU = FU[nU] ? wU.indexOf(FU[nU]) : -1,
          uU = qU < 0 ? wU : [wU.slice(0, qU), (0, OU.e)("u", wU.slice(qU, qU + 1)), wU.slice(qU + 1)],
          AU = eU.markClass ? " " + eU.markClass : "";
        return (0, OU.e)("button", {
          type: "button",
          class: "cm-diagnosticAction" + AU,
          onclick: KU,
          onmousedown: KU,
          "aria-label": ` Action: ${wU}${qU<0?"":` (access key "${FU[nU]})"`}.`
        }, uU)
      })), jU.source && (0, OU.e)("div", {
        class: "cm-diagnosticSource"
      }, jU.source))
    }
    class NU extends nU.m {
      constructor(UU) {
        super(), this.sev = UU
      }
      eq(UU) {
        return UU.sev == this.sev
      }
      toDOM() {
        return (0, OU.e)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class XU {
      constructor(UU, jU) {
        this.diagnostic = jU, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = cU(UU, jU, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class oU {
      constructor(UU) {
        this.view = UU, this.items = [];
        this.list = (0, OU.e)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: jU => {
            if (!(jU.ctrlKey || jU.altKey || jU.metaKey)) {
              if (27 == jU.keyCode) fU(this.view), this.view.focus();
              else if (38 == jU.keyCode || 33 == jU.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == jU.keyCode || 34 == jU.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == jU.keyCode) this.moveSelection(0);
              else if (35 == jU.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == jU.keyCode) this.view.focus();
              else {
                if (!(jU.keyCode >= 65 && jU.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: eU
                  } = this.items[this.selectedIndex], nU = SU(eU.actions);
                  for (let FU = 0; FU < nU.length; FU++)
                    if (nU[FU].toUpperCase().charCodeAt(0) == jU.keyCode) {
                      let jU = TU(this.view.state.field(JU).diagnostics, eU);
                      jU && eU.actions[FU].apply(UU, jU.from, jU.to)
                    }
                }
              }
              jU.preventDefault()
            }
          },
          onclick: UU => {
            for (let jU = 0; jU < this.items.length; jU++) this.items[jU].dom.contains(UU.target) && this.moveSelection(jU)
          }
        }), this.dom = (0, OU.e)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, OU.e)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => fU(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let UU = this.view.state.field(JU).selected;
        if (!UU) return -1;
        for (let jU = 0; jU < this.items.length; jU++)
          if (this.items[jU].diagnostic == UU.diagnostic) return jU;
        return -1
      }
      update() {
        let {
          diagnostics: UU,
          selected: jU
        } = this.view.state.field(JU), eU = 0, nU = !1, FU = null, OU = new Set;
        for (UU.between(0, this.view.state.doc.length, ((UU, pU, KU) => {
            let {
              spec: TU
            } = KU;
            for (let wU of TU.diagnostics) {
              if (OU.has(wU)) continue;
              OU.add(wU);
              let UU, pU = -1;
              for (let jU = eU; jU < this.items.length; jU++)
                if (this.items[jU].diagnostic == wU) {
                  pU = jU;
                  break
                } pU < 0 ? (UU = new XU(this.view, wU), this.items.splice(eU, 0, UU), nU = !0) : (UU = this.items[pU], pU > eU && (this.items.splice(eU, pU - eU), nU = !0)), jU && UU.diagnostic == jU.diagnostic ? UU.dom.hasAttribute("aria-selected") || (UU.dom.setAttribute("aria-selected", "true"), FU = UU) : UU.dom.hasAttribute("aria-selected") && UU.dom.removeAttribute("aria-selected"), eU++
            }
          })); eU < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) nU = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new XU(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), nU = !0), FU ? (this.list.setAttribute("aria-activedescendant", FU.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: FU.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: UU => {
            let {
              sel: jU,
              panel: eU
            } = UU, nU = eU.height / this.list.offsetHeight;
            jU.top < eU.top ? this.list.scrollTop -= (eU.top - jU.top) / nU : jU.bottom > eU.bottom && (this.list.scrollTop += (jU.bottom - eU.bottom) / nU)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), nU && this.sync()
      }
      sync() {
        let UU = this.list.firstChild;

        function jU() {
          let jU = UU;
          UU = jU.nextSibling, jU.remove()
        }
        for (let eU of this.items)
          if (eU.dom.parentNode == this.list) {
            for (; UU != eU.dom;) jU();
            UU = eU.dom.nextSibling
          } else this.list.insertBefore(eU.dom, UU);
        for (; UU;) jU()
      }
      moveSelection(UU) {
        if (this.selectedIndex < 0) return;
        let jU = TU(this.view.state.field(JU).diagnostics, this.items[UU].diagnostic);
        jU && this.view.dispatch({
          selection: {
            anchor: jU.from,
            head: jU.to
          },
          scrollIntoView: !0,
          effects: lU.of(jU)
        })
      }
      static open(UU) {
        return new oU(UU)
      }
    }

    function EU(UU) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(UU)}</svg>')`
    }

    function BU(UU) {
      return EU(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${UU}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const ZU = nU.i.baseTheme({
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
        backgroundImage: BU("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: BU("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: BU("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: BU("#66d")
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

    function rU(UU) {
      return "error" == UU ? 4 : "warning" == UU ? 3 : "info" == UU ? 2 : 1
    }

    function YU(UU) {
      let jU = "hint",
        eU = 1;
      for (let nU of UU) {
        let UU = rU(nU.severity);
        UU > eU && (eU = UU, jU = nU.severity)
      }
      return jU
    }
    nU.j;
    const IU = [JU, nU.i.ZF.compute([JU], (UU => {
      let {
        selected: jU,
        panel: eU
      } = UU.field(JU);
      return jU && eU && jU.from != jU.to ? nU.c.set([WU.range(jU.from, jU.to)]) : nU.c.none
    })), (0, nU.L)(aU, {
      hideOn: wU
    }), ZU]
  },
  55806: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => PU,
      e: () => zU,
      i: () => dU
    });
    var nU = eU(55757),
      FU = eU(55755),
      OU = eU(55769);
    const pU = "function" == typeof String.prototype.normalize ? UU => UU.normalize("NFKD") : UU => UU;
    class KU {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.length,
          FU = arguments.length > 4 ? arguments[4] : void 0,
          OU = arguments.length > 5 ? arguments[5] : void 0;
        this.test = OU, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = UU.iterRange(eU, nU), this.bufferStart = eU, this.normalize = FU ? UU => FU(pU(UU)) : pU, this.query = this.normalize(jU)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, FU.K)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let UU = this.peek();
          if (UU < 0) return this.done = !0, this;
          let jU = (0, FU.ab)(UU),
            eU = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, FU.M)(UU);
          let nU = this.normalize(jU);
          if (nU.length)
            for (let FU = 0, OU = eU;; FU++) {
              let UU = nU.charCodeAt(FU),
                pU = this.match(UU, OU, this.bufferPos + this.bufferStart);
              if (FU == nU.length - 1) {
                if (pU) return this.value = pU, this;
                break
              }
              OU == eU && FU < jU.length && jU.charCodeAt(FU) == UU && OU++
            }
        }
      }
      match(UU, jU, eU) {
        let nU = null;
        for (let FU = 0; FU < this.matches.length; FU += 2) {
          let jU = this.matches[FU],
            OU = !1;
          this.query.charCodeAt(jU) == UU && (jU == this.query.length - 1 ? nU = {
            from: this.matches[FU + 1],
            to: eU
          } : (this.matches[FU]++, OU = !0)), OU || (this.matches.splice(FU, 2), FU -= 2)
        }
        return this.query.charCodeAt(0) == UU && (1 == this.query.length ? nU = {
          from: jU,
          to: eU
        } : this.matches.push(1, jU)), nU && this.test && !this.test(nU.from, nU.to, this.buffer, this.bufferStart) && (nU = null), nU
      }
    }
    "undefined" != typeof Symbol && (KU.prototype[Symbol.iterator] = function() {
      return this
    });
    const TU = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      wU = "gm" + (null == /x/.unicode ? "" : "u");
    class qU {
      constructor(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : UU.length;
        if (this.text = UU, this.to = FU, this.curLine = "", this.done = !1, this.value = TU, /\\[sWDnr]|\n|\r|\[\^/.test(jU)) return new lU(UU, jU, eU, nU, FU);
        this.re = new RegExp(jU, wU + ((null === eU || void 0 === eU ? void 0 : eU.ignoreCase) ? "i" : "")), this.test = null === eU || void 0 === eU ? void 0 : eU.test, this.iter = UU.iter();
        let OU = UU.lineAt(nU);
        this.curLineStart = OU.from, this.matchPos = JU(UU, nU), this.getLine(this.curLineStart)
      }
      getLine(UU) {
        this.iter.next(UU), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let UU = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = UU;
          let jU = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (jU) {
            let eU = this.curLineStart + jU.index,
              nU = eU + jU[0].length;
            if (this.matchPos = JU(this.text, nU + (eU == nU ? 1 : 0)), eU == this.curLineStart + this.curLine.length && this.nextLine(), (eU < nU || eU > this.value.to) && (!this.test || this.test(eU, nU, jU))) return this.value = {
              from: eU,
              to: nU,
              match: jU
            }, this;
            UU = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), UU = 0
          }
        }
      }
    }
    const uU = new WeakMap;
    class AU {
      constructor(UU, jU) {
        this.from = UU, this.text = jU
      }
      get to() {
        return this.from + this.text.length
      }
      static get(UU, jU, eU) {
        let nU = uU.get(UU);
        if (!nU || nU.from >= eU || nU.to <= jU) {
          let nU = new AU(jU, UU.sliceString(jU, eU));
          return uU.set(UU, nU), nU
        }
        if (nU.from == jU && nU.to == eU) return nU;
        let {
          text: FU,
          from: OU
        } = nU;
        return OU > jU && (FU = UU.sliceString(jU, OU) + FU, OU = jU), nU.to < eU && (FU += UU.sliceString(nU.to, eU)), uU.set(UU, new AU(OU, FU)), new AU(jU, FU.slice(jU - OU, eU - OU))
      }
    }
    class lU {
      constructor(UU, jU, eU, nU, FU) {
        this.text = UU, this.to = FU, this.done = !1, this.value = TU, this.matchPos = JU(UU, nU), this.re = new RegExp(jU, wU + ((null === eU || void 0 === eU ? void 0 : eU.ignoreCase) ? "i" : "")), this.test = null === eU || void 0 === eU ? void 0 : eU.test, this.flat = AU.get(UU, nU, this.chunkEnd(nU + 5e3))
      }
      chunkEnd(UU) {
        return UU >= this.to ? this.to : this.text.lineAt(UU).to
      }
      next() {
        for (;;) {
          let UU = this.re.lastIndex = this.matchPos - this.flat.from,
            jU = this.re.exec(this.flat.text);
          if (jU && !jU[0] && jU.index == UU && (this.re.lastIndex = UU + 1, jU = this.re.exec(this.flat.text)), jU) {
            let UU = this.flat.from + jU.index,
              eU = UU + jU[0].length;
            if ((this.flat.to >= this.to || jU.index + jU[0].length <= this.flat.text.length - 10) && (!this.test || this.test(UU, eU, jU))) return this.value = {
              from: UU,
              to: eU,
              match: jU
            }, this.matchPos = JU(this.text, eU + (UU == eU ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = AU.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function JU(UU, jU) {
      if (jU >= UU.length) return jU;
      let eU, nU = UU.lineAt(jU);
      for (; jU < nU.to && (eU = nU.text.charCodeAt(jU - nU.from)) >= 56320 && eU < 57344;) jU++;
      return jU
    }
    "undefined" != typeof Symbol && (qU.prototype[Symbol.iterator] = lU.prototype[Symbol.iterator] = function() {
      return this
    });
    const WU = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      aU = FU.q.define({
        combine: UU => (0, FU.Q)(UU, WU, {
          highlightWordAroundCursor: (UU, jU) => UU || jU,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function zU(UU) {
      let jU = [RU, DU];
      return UU && jU.push(aU.of(UU)), jU
    }
    const fU = nU.c.mark({
        class: "cm-selectionMatch"
      }),
      tU = nU.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function HU(UU, jU, eU, nU) {
      return (0 == eU || UU(jU.sliceDoc(eU - 1, eU)) != FU.h.Word) && (nU == jU.doc.length || UU(jU.sliceDoc(nU, nU + 1)) != FU.h.Word)
    }
    const DU = nU.k.fromClass(class {
        constructor(UU) {
          this.ZF = this.getDeco(UU)
        }
        update(UU) {
          (UU.selectionSet || UU.docChanged || UU.viewportChanged) && (this.ZF = this.getDeco(UU.view))
        }
        getDeco(UU) {
          let jU = UU.state.facet(aU),
            {
              state: eU
            } = UU,
            OU = eU.selection;
          if (OU.pA.length > 1) return nU.c.none;
          let pU, TU = OU.main,
            wU = null;
          if (TU.empty) {
            if (!jU.highlightWordAroundCursor) return nU.c.none;
            let UU = eU.wordAt(TU.head);
            if (!UU) return nU.c.none;
            wU = eU.charCategorizer(TU.head), pU = eU.sliceDoc(UU.from, UU.to)
          } else {
            let UU = TU.to - TU.from;
            if (UU < jU.minSelectionLength || UU > 200) return nU.c.none;
            if (jU.wholeWords) {
              if (pU = eU.sliceDoc(TU.from, TU.to), wU = eU.charCategorizer(TU.head), !HU(wU, eU, TU.from, TU.to) || ! function(UU, jU, eU, nU) {
                  return UU(jU.sliceDoc(eU, eU + 1)) == FU.h.Word && UU(jU.sliceDoc(nU - 1, nU)) == FU.h.Word
                }(wU, eU, TU.from, TU.to)) return nU.c.none
            } else if (pU = eU.sliceDoc(TU.from, TU.to), !pU) return nU.c.none
          }
          let qU = [];
          for (let FU of UU.zeU) {
            let UU = new KU(eU.doc, pU, FU.from, FU.to);
            for (; !UU.next().done;) {
              let {
                from: FU,
                to: OU
              } = UU.value;
              if ((!wU || HU(wU, eU, FU, OU)) && (TU.empty && FU <= TU.from && OU >= TU.to ? qU.push(tU.range(FU, OU)) : (FU >= TU.to || OU <= TU.from) && qU.push(fU.range(FU, OU)), qU.length > jU.maxMatches)) return nU.c.none
            }
          }
          return nU.c.set(qU)
        }
      }, {
        ZF: UU => UU.ZF
      }),
      RU = nU.i.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const LU = FU.q.define({
      combine: UU => (0, FU.Q)(UU, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: UU => new Uj(UU),
        scrollToMatch: UU => nU.i.scrollIntoView(UU)
      })
    });
    class SU {
      constructor(UU) {
        this.search = UU.search, this.caseSensitive = !!UU.caseSensitive, this.literal = !!UU.literal, this.regexp = !!UU.regexp, this.replace = UU.replace || "", this.valid = !!this.search && (!this.regexp || function(UU) {
          try {
            return new RegExp(UU, wU), !0
          } catch (jU) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!UU.wholeWord, this.test = UU.test
      }
      unquote(UU) {
        return this.literal ? UU : UU.replace(/\\([nrt\\])/g, ((UU, jU) => "n" == jU ? "\n" : "r" == jU ? "\r" : "t" == jU ? "\t" : "\\"))
      }
      eq(UU) {
        return this.search == UU.search && this.replace == UU.replace && this.caseSensitive == UU.caseSensitive && this.regexp == UU.regexp && this.wholeWord == UU.wholeWord && this.test == UU.test
      }
      create() {
        return this.regexp ? new ZU(this) : new XU(this)
      }
      getCursor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = arguments.length > 2 ? arguments[2] : void 0,
          nU = UU.doc ? UU : FU.n.create({
            doc: UU
          });
        return null == eU && (eU = nU.doc.length), this.regexp ? oU(this, nU, jU, eU) : NU(this, nU, jU, eU)
      }
    }
    class cU {
      constructor(UU) {
        this.spec = UU
      }
    }

    function NU(UU, jU, eU, nU) {
      let OU;
      var pU, TU;
      return UU.wholeWord && (pU = jU.doc, TU = jU.charCategorizer(jU.selection.main.head), OU = (UU, jU, eU, nU) => ((nU > UU || nU + eU.length < jU) && (nU = Math.max(0, UU - 2), eU = pU.sliceString(nU, Math.min(pU.length, jU + 2))), (TU(EU(eU, UU - nU)) != FU.h.Word || TU(BU(eU, UU - nU)) != FU.h.Word) && (TU(BU(eU, jU - nU)) != FU.h.Word || TU(EU(eU, jU - nU)) != FU.h.Word))), UU.test && (OU = function(UU, jU, eU) {
        return (nU, FU, OU, pU) => {
          if (eU && !eU(nU, FU, OU, pU)) return !1;
          let KU = nU >= pU && FU <= pU + OU.length ? OU.slice(nU - pU, FU - pU) : jU.doc.sliceString(nU, FU);
          return UU(KU, jU, nU, FU)
        }
      }(UU.test, jU, OU)), new KU(jU.doc, UU.unquoted, eU, nU, UU.caseSensitive ? void 0 : UU => UU.toLowerCase(), OU)
    }
    class XU extends cU {
      constructor(UU) {
        super(UU)
      }
      nextMatch(UU, jU, eU) {
        let nU = NU(this.spec, UU, eU, UU.doc.length).nextOverlapping();
        if (nU.done) {
          let eU = Math.min(UU.doc.length, jU + this.spec.unquoted.length);
          nU = NU(this.spec, UU, 0, eU).nextOverlapping()
        }
        return nU.done || nU.value.from == jU && nU.value.to == eU ? null : nU.value
      }
      prevMatchInRange(UU, jU, eU) {
        for (let nU = eU;;) {
          let eU = Math.max(jU, nU - 1e4 - this.spec.unquoted.length),
            FU = NU(this.spec, UU, eU, nU),
            OU = null;
          for (; !FU.nextOverlapping().done;) OU = FU.value;
          if (OU) return OU;
          if (eU == jU) return null;
          nU -= 1e4
        }
      }
      prevMatch(UU, jU, eU) {
        let nU = this.prevMatchInRange(UU, 0, jU);
        return nU || (nU = this.prevMatchInRange(UU, Math.max(0, eU - this.spec.unquoted.length), UU.doc.length)), !nU || nU.from == jU && nU.to == eU ? null : nU
      }
      getReplacement(UU) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(UU, jU) {
        let eU = NU(this.spec, UU, 0, UU.doc.length),
          nU = [];
        for (; !eU.next().done;) {
          if (nU.length >= jU) return null;
          nU.push(eU.value)
        }
        return nU
      }
      highlight(UU, jU, eU, nU) {
        let FU = NU(this.spec, UU, Math.max(0, jU - this.spec.unquoted.length), Math.min(eU + this.spec.unquoted.length, UU.doc.length));
        for (; !FU.next().done;) nU(FU.value.from, FU.value.to)
      }
    }

    function oU(UU, jU, eU, nU) {
      let OU;
      var pU;
      return UU.wholeWord && (pU = jU.charCategorizer(jU.selection.main.head), OU = (UU, jU, eU) => !eU[0].length || (pU(EU(eU.input, eU.index)) != FU.h.Word || pU(BU(eU.input, eU.index)) != FU.h.Word) && (pU(BU(eU.input, eU.index + eU[0].length)) != FU.h.Word || pU(EU(eU.input, eU.index + eU[0].length)) != FU.h.Word)), UU.test && (OU = function(UU, jU, eU) {
        return (nU, FU, OU) => (!eU || eU(nU, FU, OU)) && UU(OU[0], jU, nU, FU)
      }(UU.test, jU, OU)), new qU(jU.doc, UU.search, {
        ignoreCase: !UU.caseSensitive,
        test: OU
      }, eU, nU)
    }

    function EU(UU, jU) {
      return UU.slice((0, FU.V)(UU, jU, !1), jU)
    }

    function BU(UU, jU) {
      return UU.slice(jU, (0, FU.V)(UU, jU))
    }
    class ZU extends cU {
      nextMatch(UU, jU, eU) {
        let nU = oU(this.spec, UU, eU, UU.doc.length).next();
        return nU.done && (nU = oU(this.spec, UU, 0, jU).next()), nU.done ? null : nU.value
      }
      prevMatchInRange(UU, jU, eU) {
        for (let nU = 1;; nU++) {
          let FU = Math.max(jU, eU - 1e4 * nU),
            OU = oU(this.spec, UU, FU, eU),
            pU = null;
          for (; !OU.next().done;) pU = OU.value;
          if (pU && (FU == jU || pU.from > FU + 10)) return pU;
          if (FU == jU) return null
        }
      }
      prevMatch(UU, jU, eU) {
        return this.prevMatchInRange(UU, 0, jU) || this.prevMatchInRange(UU, eU, UU.doc.length)
      }
      getReplacement(UU) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((jU, eU) => {
          if ("&" == eU) return UU.match[0];
          if ("$" == eU) return "$";
          for (let nU = eU.length; nU > 0; nU--) {
            let jU = +eU.slice(0, nU);
            if (jU > 0 && jU < UU.match.length) return UU.match[jU] + eU.slice(nU)
          }
          return jU
        }))
      }
      matchAll(UU, jU) {
        let eU = oU(this.spec, UU, 0, UU.doc.length),
          nU = [];
        for (; !eU.next().done;) {
          if (nU.length >= jU) return null;
          nU.push(eU.value)
        }
        return nU
      }
      highlight(UU, jU, eU, nU) {
        let FU = oU(this.spec, UU, Math.max(0, jU - 250), Math.min(eU + 250, UU.doc.length));
        for (; !FU.next().done;) nU(FU.value.from, FU.value.to)
      }
    }
    const rU = FU.A.define(),
      YU = FU.A.define(),
      IU = FU.B.define({
        create: UU => new GU(bU(UU).create(), null),
        update(UU, jU) {
          for (let eU of jU.effects) eU.is(rU) ? UU = new GU(eU.value.create(), UU.panel) : eU.is(YU) && (UU = new GU(UU.query, eU.value ? sU : null));
          return UU
        },
        provide: UU => nU.eb.from(UU, (UU => UU.panel))
      });
    class GU {
      constructor(UU, jU) {
        this.query = UU, this.panel = jU
      }
    }
    const hU = nU.c.mark({
        class: "cm-searchMatch"
      }),
      VU = nU.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      yU = nU.k.fromClass(class {
        constructor(UU) {
          this.view = UU, this.ZF = this.highlight(UU.state.field(IU))
        }
        update(UU) {
          let jU = UU.state.field(IU);
          (jU != UU.startState.field(IU) || UU.docChanged || UU.selectionSet || UU.viewportChanged) && (this.ZF = this.highlight(jU))
        }
        highlight(UU) {
          let {
            query: jU,
            panel: eU
          } = UU;
          if (!eU || !jU.spec.valid) return nU.c.none;
          let {
            view: OU
          } = this, pU = new FU.w;
          for (let nU = 0, FU = OU.zeU, KU = FU.length; nU < KU; nU++) {
            let {
              from: UU,
              to: eU
            } = FU[nU];
            for (; nU < KU - 1 && eU > FU[nU + 1].from - 500;) eU = FU[++nU].to;
            jU.highlight(OU.state, UU, eU, ((UU, jU) => {
              let eU = OU.state.selection.pA.some((eU => eU.from == UU && eU.to == jU));
              pU.add(UU, jU, eU ? VU : hU)
            }))
          }
          return pU.finish()
        }
      }, {
        ZF: UU => UU.ZF
      });

    function iU(UU) {
      return jU => {
        let eU = jU.state.field(IU, !1);
        return eU && eU.query.spec.valid ? UU(jU, eU) : vU(jU)
      }
    }
    const gU = iU(((UU, jU) => {
        let {
          query: eU
        } = jU, {
          to: nU
        } = UU.state.selection.main, OU = eU.nextMatch(UU.state, nU, nU);
        if (!OU) return !1;
        let pU = FU.l.single(OU.from, OU.to),
          KU = UU.state.facet(LU);
        return UU.dispatch({
          selection: pU,
          effects: [Fj(UU, OU), KU.scrollToMatch(pU.main, UU)],
          userEvent: "select.search"
        }), xU(UU), !0
      })),
      QU = iU(((UU, jU) => {
        let {
          query: eU
        } = jU, {
          state: nU
        } = UU, {
          from: OU
        } = nU.selection.main, pU = eU.prevMatch(nU, OU, OU);
        if (!pU) return !1;
        let KU = FU.l.single(pU.from, pU.to),
          TU = UU.state.facet(LU);
        return UU.dispatch({
          selection: KU,
          effects: [Fj(UU, pU), TU.scrollToMatch(KU.main, UU)],
          userEvent: "select.search"
        }), xU(UU), !0
      })),
      CU = iU(((UU, jU) => {
        let {
          query: eU
        } = jU, nU = eU.matchAll(UU.state, 1e3);
        return !(!nU || !nU.length) && (UU.dispatch({
          selection: FU.l.create(nU.map((UU => FU.l.range(UU.from, UU.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      mU = iU(((UU, jU) => {
        let {
          query: eU
        } = jU, {
          state: OU
        } = UU, {
          from: pU,
          to: KU
        } = OU.selection.main;
        if (OU.readOnly) return !1;
        let TU = eU.nextMatch(OU, pU, pU);
        if (!TU) return !1;
        let wU, qU, uU = TU,
          AU = [],
          lU = [];
        uU.from == pU && uU.to == KU && (qU = OU.toText(eU.getReplacement(uU)), AU.push({
          from: uU.from,
          to: uU.to,
          insert: qU
        }), uU = eU.nextMatch(OU, uU.from, uU.to), lU.push(nU.i.announce.of(OU.phrase("replaced match on line $", OU.doc.lineAt(pU).number) + ".")));
        let JU = UU.state.changes(AU);
        return uU && (wU = FU.l.single(uU.from, uU.to).map(JU), lU.push(Fj(UU, uU)), lU.push(OU.facet(LU).scrollToMatch(wU.main, UU))), UU.dispatch({
          changes: JU,
          selection: wU,
          effects: lU,
          userEvent: "input.replace"
        }), !0
      })),
      kU = iU(((UU, jU) => {
        let {
          query: eU
        } = jU;
        if (UU.state.readOnly) return !1;
        let FU = eU.matchAll(UU.state, 1e9).map((UU => {
          let {
            from: jU,
            to: nU
          } = UU;
          return {
            from: jU,
            to: nU,
            insert: eU.getReplacement(UU)
          }
        }));
        if (!FU.length) return !1;
        let OU = UU.state.phrase("replaced $ matches", FU.length) + ".";
        return UU.dispatch({
          changes: FU,
          effects: nU.i.announce.of(OU),
          userEvent: "input.replace.all"
        }), !0
      }));

    function sU(UU) {
      return UU.state.facet(LU).createPanel(UU)
    }

    function bU(UU, jU) {
      var eU, nU, FU, OU, pU;
      let KU = UU.selection.main,
        TU = KU.empty || KU.to > KU.from + 100 ? "" : UU.sliceDoc(KU.from, KU.to);
      if (jU && !TU) return jU;
      let wU = UU.facet(LU);
      return new SU({
        search: (null !== (eU = null === jU || void 0 === jU ? void 0 : jU.literal) && void 0 !== eU ? eU : wU.literal) ? TU : TU.replace(/\n/g, "\\n"),
        caseSensitive: null !== (nU = null === jU || void 0 === jU ? void 0 : jU.caseSensitive) && void 0 !== nU ? nU : wU.caseSensitive,
        literal: null !== (FU = null === jU || void 0 === jU ? void 0 : jU.literal) && void 0 !== FU ? FU : wU.literal,
        regexp: null !== (OU = null === jU || void 0 === jU ? void 0 : jU.regexp) && void 0 !== OU ? OU : wU.regexp,
        wholeWord: null !== (pU = null === jU || void 0 === jU ? void 0 : jU.wholeWord) && void 0 !== pU ? pU : wU.wholeWord
      })
    }

    function MU(UU) {
      let jU = (0, nU.z)(UU, sU);
      return jU && jU.dom.querySelector("[main-field]")
    }

    function xU(UU) {
      let jU = MU(UU);
      jU && jU == UU.root.activeElement && jU.select()
    }
    const vU = UU => {
        let jU = UU.state.field(IU, !1);
        if (jU && jU.panel) {
          let eU = MU(UU);
          if (eU && eU != UU.root.activeElement) {
            let nU = bU(UU.state, jU.query.spec);
            nU.valid && UU.dispatch({
              effects: rU.of(nU)
            }), eU.focus(), eU.select()
          }
        } else UU.dispatch({
          effects: [YU.of(!0), jU ? rU.of(bU(UU.state, jU.query.spec)) : FU.A.appendConfig.of(pj)]
        });
        return !0
      },
      PU = UU => {
        let jU = UU.state.field(IU, !1);
        if (!jU || !jU.panel) return !1;
        let eU = (0, nU.z)(UU, sU);
        return eU && eU.dom.contains(UU.root.activeElement) && UU.focus(), UU.dispatch({
          effects: YU.of(!1)
        }), !0
      },
      dU = [{
        key: "Mod-f",
        run: vU,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: gU,
        shift: QU,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: gU,
        shift: QU,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: PU,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: UU => {
          let {
            state: jU,
            dispatch: eU
          } = UU, nU = jU.selection;
          if (nU.pA.length > 1 || nU.main.empty) return !1;
          let {
            from: OU,
            to: pU
          } = nU.main, TU = [], wU = 0;
          for (let qU = new KU(jU.doc, jU.sliceDoc(OU, pU)); !qU.next().done;) {
            if (TU.length > 1e3) return !1;
            qU.value.from == OU && (wU = TU.length), TU.push(FU.l.range(qU.value.from, qU.value.to))
          }
          return eU(jU.update({
            selection: FU.l.create(TU, wU),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: UU => {
          let {
            state: jU
          } = UU, eU = String(jU.doc.lineAt(UU.state.selection.main.head).number), {
            close: OU,
            result: pU
          } = (0, nU.cb)(UU, {
            label: jU.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: eU
            },
            focus: !0,
            submitLabel: jU.phrase("go")
          });
          return pU.then((eU => {
            let pU = eU && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(eU.elements.line.value);
            if (!pU) return void UU.dispatch({
              effects: OU
            });
            let KU = jU.doc.lineAt(jU.selection.main.head),
              [, TU, wU, qU, uU] = pU,
              AU = qU ? +qU.slice(1) : 0,
              lU = wU ? +wU : KU.number;
            if (wU && uU) {
              let UU = lU / 100;
              TU && (UU = UU * ("-" == TU ? -1 : 1) + KU.number / jU.doc.lines), lU = Math.round(jU.doc.lines * UU)
            } else wU && TU && (lU = lU * ("-" == TU ? -1 : 1) + KU.number);
            let JU = jU.doc.line(Math.max(1, Math.min(jU.doc.lines, lU))),
              WU = FU.l.cursor(JU.from + Math.max(0, Math.min(AU, JU.length)));
            UU.dispatch({
              effects: [OU, nU.i.scrollIntoView(WU.from, {
                y: "center"
              })],
              selection: WU
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: UU => {
          let {
            state: jU,
            dispatch: eU
          } = UU, {
            pA: OU
          } = jU.selection;
          if (OU.some((UU => UU.from === UU.to))) return (UU => {
            let {
              state: jU,
              dispatch: eU
            } = UU, {
              selection: nU
            } = jU, OU = FU.l.create(nU.pA.map((UU => jU.wordAt(UU.head) || FU.l.cursor(UU.head))), nU.mainIndex);
            return !OU.eq(nU) && (eU(jU.update({
              selection: OU
            })), !0)
          })({
            state: jU,
            dispatch: eU
          });
          let pU = jU.sliceDoc(OU[0].from, OU[0].to);
          if (jU.selection.pA.some((UU => jU.sliceDoc(UU.from, UU.to) != pU))) return !1;
          let TU = function(UU, jU) {
            let {
              main: eU,
              pA: nU
            } = UU.selection, FU = UU.wordAt(eU.head), OU = FU && FU.from == eU.from && FU.to == eU.to;
            for (let pU = !1, TU = new KU(UU.doc, jU, nU[nU.length - 1].to);;) {
              if (TU.next(), !TU.done) {
                if (pU && nU.some((UU => UU.from == TU.value.from))) continue;
                if (OU) {
                  let jU = UU.wordAt(TU.value.from);
                  if (!jU || jU.from != TU.value.from || jU.to != TU.value.to) continue
                }
                return TU.value
              }
              if (pU) return null;
              TU = new KU(UU.doc, jU, 0, Math.max(0, nU[nU.length - 1].from - 1)), pU = !0
            }
          }(jU, pU);
          return !!TU && (eU(jU.update({
            selection: jU.selection.addRange(FU.l.range(TU.from, TU.to), !1),
            effects: nU.i.scrollIntoView(TU.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class Uj {
      constructor(UU) {
        this.view = UU;
        let jU = this.query = UU.state.field(IU).query.spec;

        function eU(UU, jU, eU) {
          return (0, OU.e)("button", {
            class: "cm-button",
            name: UU,
            onclick: jU,
            type: "button"
          }, eU)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, OU.e)("input", {
          value: jU.search,
          placeholder: jj(UU, "Find"),
          "aria-label": jj(UU, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, OU.e)("input", {
          value: jU.replace,
          placeholder: jj(UU, "Replace"),
          "aria-label": jj(UU, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, OU.e)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: jU.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, OU.e)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: jU.regexp,
          onchange: this.commit
        }), this.wordField = (0, OU.e)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: jU.wholeWord,
          onchange: this.commit
        }), this.dom = (0, OU.e)("div", {
          onkeydown: UU => this.keydown(UU),
          class: "cm-search"
        }, [this.searchField, eU("next", (() => gU(UU)), [jj(UU, "next")]), eU("prev", (() => QU(UU)), [jj(UU, "previous")]), eU("select", (() => CU(UU)), [jj(UU, "all")]), (0, OU.e)("label", null, [this.caseField, jj(UU, "match case")]), (0, OU.e)("label", null, [this.reField, jj(UU, "regexp")]), (0, OU.e)("label", null, [this.wordField, jj(UU, "by word")]), ...UU.state.readOnly ? [] : [(0, OU.e)("br"), this.replaceField, eU("replace", (() => mU(UU)), [jj(UU, "replace")]), eU("replaceAll", (() => kU(UU)), [jj(UU, "replace all")])], (0, OU.e)("button", {
          name: "close",
          onclick: () => PU(UU),
          "aria-label": jj(UU, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let UU = new SU({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        UU.eq(this.query) || (this.query = UU, this.view.dispatch({
          effects: rU.of(UU)
        }))
      }
      keydown(UU) {
        (0, nU.$)(this.view, UU, "search-panel") ? UU.preventDefault(): 13 == UU.keyCode && UU.target == this.searchField ? (UU.preventDefault(), (UU.shiftKey ? QU : gU)(this.view)) : 13 == UU.keyCode && UU.target == this.replaceField && (UU.preventDefault(), mU(this.view))
      }
      update(UU) {
        for (let jU of UU.transactions)
          for (let UU of jU.effects) UU.is(rU) && !UU.value.eq(this.query) && this.setQuery(UU.value)
      }
      setQuery(UU) {
        this.query = UU, this.searchField.value = UU.search, this.replaceField.value = UU.replace, this.caseField.checked = UU.caseSensitive, this.reField.checked = UU.regexp, this.wordField.checked = UU.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(LU).top
      }
    }

    function jj(UU, jU) {
      return UU.state.phrase(jU)
    }
    const ej = 30,
      nj = /[\s\.,:;?!]/;

    function Fj(UU, jU) {
      let {
        from: eU,
        to: FU
      } = jU, OU = UU.state.doc.lineAt(eU), pU = UU.state.doc.lineAt(FU).to, KU = Math.max(OU.from, eU - ej), TU = Math.min(pU, FU + ej), wU = UU.state.sliceDoc(KU, TU);
      if (KU != OU.from)
        for (let nU = 0; nU < ej; nU++)
          if (!nj.test(wU[nU + 1]) && nj.test(wU[nU])) {
            wU = wU.slice(nU);
            break
          } if (TU != pU)
        for (let nU = wU.length - 1; nU > wU.length - ej; nU--)
          if (!nj.test(wU[nU - 1]) && nj.test(wU[nU])) {
            wU = wU.slice(0, nU);
            break
          } return nU.i.announce.of(`${UU.state.phrase("current match")}. ${wU} ${UU.state.phrase("on line")} ${OU.number}.`)
    }
    const Oj = nU.i.baseTheme({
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
      pj = [IU, FU.v.low(yU), Oj]
  },
  55757: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => ZU,
      f: () => wj,
      i: () => oF,
      j: () => Tp,
      k: () => xj,
      m: () => EU,
      o: () => ZO,
      s: () => dF,
      w: () => TO,
      z: () => dO,
      A: () => xO,
      C: () => Jp,
      F: () => HO,
      D: () => Yp,
      J: () => aO,
      L: () => MO,
      M: () => hF,
      Q: () => Ep,
      T: () => kj,
      V: () => SO,
      X: () => oO,
      $: () => iF,
      cb: () => Fp,
      eb: () => np,
      gb: () => QO
    });
    for (var nU = eU(55755), FU = eU(55765), OU = {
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
      }, pU = {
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
      }, KU = "undefined" != typeof navigator && /Mac/.test(navigator.platform), TU = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), wU = 0; wU < 10; wU++) OU[48 + wU] = OU[96 + wU] = String(wU);
    for (wU = 1; wU <= 24; wU++) OU[wU + 111] = "F" + wU;
    for (wU = 65; wU <= 90; wU++) OU[wU] = String.fromCharCode(wU + 32), pU[wU] = String.fromCharCode(wU);
    for (var qU in OU) pU.hasOwnProperty(qU) || (pU[qU] = OU[qU]);
    var uU = eU(55769);
    let AU = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      lU = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const JU = /Edge\/(\d+)/.exec(AU.userAgent),
      WU = /MSIE \d/.test(AU.userAgent),
      aU = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(AU.userAgent),
      zU = !!(WU || aU || JU),
      fU = !zU && /gecko\/(\d+)/i.test(AU.userAgent),
      tU = !zU && /Chrome\/(\d+)/.exec(AU.userAgent),
      HU = "webkitFontSmoothing" in lU.documentElement.style,
      DU = !zU && /Apple Computer/.test(AU.vendor),
      RU = DU && (/Mobile\/\w+/.test(AU.userAgent) || AU.maxTouchPoints > 2);
    var LU = {
      mac: RU || /Mac/.test(AU.platform),
      windows: /Win/.test(AU.platform),
      linux: /Linux|X11/.test(AU.platform),
      ie: zU,
      ie_version: WU ? lU.documentMode || 6 : aU ? +aU[1] : JU ? +JU[1] : 0,
      gecko: fU,
      gecko_version: fU ? +(/Firefox\/(\d+)/.exec(AU.userAgent) || [0, 0])[1] : 0,
      chrome: !!tU,
      chrome_version: tU ? +tU[1] : 0,
      ios: RU,
      android: /Android\b/.test(AU.userAgent),
      webkit: HU,
      webkit_version: HU ? +(/\bAppleWebKit\/(\d+)/.exec(AU.userAgent) || [0, 0])[1] : 0,
      safari: DU,
      safari_version: DU ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(AU.userAgent) || [0, 0])[1] : 0,
      tabSize: null != lU.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function SU(UU, jU) {
      for (let eU in UU) "class" == eU && jU.class ? jU.class += " " + UU.class : "style" == eU && jU.style ? jU.style += ";" + UU.style : jU[eU] = UU[eU];
      return jU
    }
    const cU = Object.create(null);

    function NU(UU, jU, eU) {
      if (UU == jU) return !0;
      UU || (UU = cU), jU || (jU = cU);
      let nU = Object.keys(UU),
        FU = Object.keys(jU);
      if (nU.length - (eU && nU.indexOf(eU) > -1 ? 1 : 0) != FU.length - (eU && FU.indexOf(eU) > -1 ? 1 : 0)) return !1;
      for (let OU of nU)
        if (OU != eU && (-1 == FU.indexOf(OU) || UU[OU] !== jU[OU])) return !1;
      return !0
    }

    function XU(UU, jU, eU) {
      let nU = !1;
      if (jU)
        for (let FU in jU) eU && FU in eU || (nU = !0, "style" == FU ? UU.style.cssText = "" : UU.removeAttribute(FU));
      if (eU)
        for (let FU in eU) jU && jU[FU] == eU[FU] || (nU = !0, "style" == FU ? UU.style.cssText = eU[FU] : UU.setAttribute(FU, eU[FU]));
      return nU
    }

    function oU(UU) {
      let jU = Object.create(null);
      for (let eU = 0; eU < UU.attributes.length; eU++) {
        let nU = UU.attributes[eU];
        jU[nU.name] = nU.value
      }
      return jU
    }
    class EU {
      eq(UU) {
        return !1
      }
      updateDOM(UU, jU, eU) {
        return !1
      }
      compare(UU) {
        return this == UU || this.constructor == UU.constructor && this.eq(UU)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(UU) {
        return !0
      }
      coordsAt(UU, jU, eU) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(UU) {}
    }
    var BU = function(UU) {
      return UU[UU.Text = 0] = "Text", UU[UU.WidgetBefore = 1] = "WidgetBefore", UU[UU.WidgetAfter = 2] = "WidgetAfter", UU[UU.WidgetRange = 3] = "WidgetRange", UU
    }(BU || (BU = {}));
    class ZU extends nU.z {
      constructor(UU, jU, eU, nU) {
        super(), this.startSide = UU, this.endSide = jU, this.widget = eU, this.spec = nU
      }
      get heightRelevant() {
        return !1
      }
      static mark(UU) {
        return new rU(UU)
      }
      static widget(UU) {
        let jU = Math.max(-1e4, Math.min(1e4, UU.side || 0)),
          eU = !!UU.block;
        return jU += eU && !UU.inlineOrder ? jU > 0 ? 3e8 : -4e8 : jU > 0 ? 1e8 : -1e8, new IU(UU, jU, jU, eU, UU.widget || null, !1)
      }
      static replace(UU) {
        let jU, eU, nU = !!UU.block;
        if (UU.isBlockGap) jU = -5e8, eU = 4e8;
        else {
          let {
            start: FU,
            end: OU
          } = GU(UU, nU);
          jU = (FU ? nU ? -3e8 : -1 : 5e8) - 1, eU = 1 + (OU ? nU ? 2e8 : 1 : -6e8)
        }
        return new IU(UU, jU, eU, nU, UU.widget || null, !0)
      }
      static line(UU) {
        return new YU(UU)
      }
      static set(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return nU.y.of(UU, jU)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    ZU.none = nU.y.empty;
    class rU extends ZU {
      constructor(UU) {
        let {
          start: jU,
          end: eU
        } = GU(UU);
        super(jU ? -1 : 5e8, eU ? 1 : -6e8, null, UU), this.tagName = UU.tagName || "span", this.attrs = UU.class && UU.attributes ? SU(UU.attributes, {
          class: UU.class
        }) : UU.class ? {
          class: UU.class
        } : UU.attributes || cU
      }
      eq(UU) {
        return this == UU || UU instanceof rU && this.tagName == UU.tagName && NU(this.attrs, UU.attrs)
      }
      range(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        if (UU >= jU) throw new RangeError("Mark decorations may not be empty");
        return super.range(UU, jU)
      }
    }
    rU.prototype.point = !1;
    class YU extends ZU {
      constructor(UU) {
        super(-2e8, -2e8, null, UU)
      }
      eq(UU) {
        return UU instanceof YU && this.spec.class == UU.spec.class && NU(this.spec.attributes, UU.spec.attributes)
      }
      range(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        if (jU != UU) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(UU, jU)
      }
    }
    YU.prototype.mapMode = nU.r.TrackBefore, YU.prototype.point = !0;
    class IU extends ZU {
      constructor(UU, jU, eU, FU, OU, pU) {
        super(jU, eU, OU, UU), this.block = FU, this.isReplace = pU, this.mapMode = FU ? jU <= 0 ? nU.r.TrackBefore : nU.r.TrackAfter : nU.r.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? BU.WidgetRange : this.startSide <= 0 ? BU.WidgetBefore : BU.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(UU) {
        return UU instanceof IU && (jU = this.widget, eU = UU.widget, jU == eU || !!(jU && eU && jU.compare(eU))) && this.block == UU.block && this.startSide == UU.startSide && this.endSide == UU.endSide;
        var jU, eU
      }
      range(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        if (this.isReplace && (UU > jU || UU == jU && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && jU != UU) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(UU, jU)
      }
    }

    function GU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: eU,
          inclusiveEnd: nU
        } = UU;
      return null == eU && (eU = UU.inclusive), null == nU && (nU = UU.inclusive), {
        start: null !== eU && void 0 !== eU ? eU : jU,
        end: null !== nU && void 0 !== nU ? nU : jU
      }
    }

    function hU(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        FU = eU.length - 1;
      FU >= 0 && eU[FU] + nU >= UU ? eU[FU] = Math.max(eU[FU], jU) : eU.push(UU, jU)
    }
    IU.prototype.point = !0;
    class VU extends nU.z {
      constructor(UU, jU) {
        super(), this.tagName = UU, this.attributes = jU
      }
      eq(UU) {
        return UU == this || UU instanceof VU && this.tagName == UU.tagName && NU(this.attributes, UU.attributes)
      }
      static create(UU) {
        return new VU(UU.tagName, UU.attributes || cU)
      }
      static set(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return nU.y.of(UU, jU)
      }
    }

    function yU(UU) {
      let jU;
      return jU = 11 == UU.nodeType ? UU.getSelection ? UU : UU.ownerDocument : UU, jU.getSelection()
    }

    function iU(UU, jU) {
      return !!jU && (UU == jU || UU.contains(1 != jU.nodeType ? jU.parentNode : jU))
    }

    function gU(UU, jU) {
      if (!jU.anchorNode) return !1;
      try {
        return iU(UU, jU.anchorNode)
      } catch (eU) {
        return !1
      }
    }

    function QU(UU) {
      return 3 == UU.nodeType ? nj(UU, 0, UU.nodeValue.length).getClientRects() : 1 == UU.nodeType ? UU.getClientRects() : []
    }

    function CU(UU, jU, eU, nU) {
      return !!eU && (sU(UU, jU, eU, nU, -1) || sU(UU, jU, eU, nU, 1))
    }

    function mU(UU) {
      for (var jU = 0;; jU++)
        if (!(UU = UU.previousSibling)) return jU
    }

    function kU(UU) {
      return 1 == UU.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(UU.nodeName)
    }

    function sU(UU, jU, eU, nU, FU) {
      for (;;) {
        if (UU == eU && jU == nU) return !0;
        if (jU == (FU < 0 ? 0 : bU(UU))) {
          if ("DIV" == UU.nodeName) return !1;
          let eU = UU.parentNode;
          if (!eU || 1 != eU.nodeType) return !1;
          jU = mU(UU) + (FU < 0 ? 0 : 1), UU = eU
        } else {
          if (1 != UU.nodeType) return !1;
          if (1 == (UU = UU.childNodes[jU + (FU < 0 ? -1 : 0)]).nodeType && "false" == UU.contentEditable) return !1;
          jU = FU < 0 ? bU(UU) : 0
        }
      }
    }

    function bU(UU) {
      return 3 == UU.nodeType ? UU.nodeValue.length : UU.childNodes.length
    }

    function MU(UU, jU) {
      let eU = jU ? UU.left : UU.right;
      return {
        left: eU,
        right: eU,
        top: UU.top,
        bottom: UU.bottom
      }
    }

    function xU(UU) {
      let jU = UU.visualViewport;
      return jU ? {
        left: 0,
        right: jU.width,
        top: 0,
        bottom: jU.height
      } : {
        left: 0,
        right: UU.innerWidth,
        top: 0,
        bottom: UU.innerHeight
      }
    }

    function vU(UU, jU) {
      let eU = jU.width / UU.offsetWidth,
        nU = jU.height / UU.offsetHeight;
      return (eU > .995 && eU < 1.005 || !isFinite(eU) || Math.abs(jU.width - UU.offsetWidth) < 1) && (eU = 1), (nU > .995 && nU < 1.005 || !isFinite(nU) || Math.abs(jU.height - UU.offsetHeight) < 1) && (nU = 1), {
        scaleX: eU,
        scaleY: nU
      }
    }

    function PU(UU) {
      let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        eU = UU.ownerDocument,
        nU = null,
        FU = null;
      for (let OU = UU.parentNode; OU && (OU != eU.body && (jU && !nU || !FU));)
        if (1 == OU.nodeType) !FU && OU.scrollHeight > OU.clientHeight && (FU = OU), jU && !nU && OU.scrollWidth > OU.clientWidth && (nU = OU), OU = OU.assignedSlot || OU.parentNode;
        else {
          if (11 != OU.nodeType) break;
          OU = OU.host
        } return {
        x: nU,
        y: FU
      }
    }
    VU.prototype.startSide = VU.prototype.endSide = -1;
    class dU {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(UU) {
        return this.anchorNode == UU.anchorNode && this.anchorOffset == UU.anchorOffset && this.focusNode == UU.focusNode && this.focusOffset == UU.focusOffset
      }
      setRange(UU) {
        let {
          anchorNode: jU,
          focusNode: eU
        } = UU;
        this.set(jU, Math.min(UU.anchorOffset, jU ? bU(jU) : 0), eU, Math.min(UU.focusOffset, eU ? bU(eU) : 0))
      }
      set(UU, jU, eU, nU) {
        this.anchorNode = UU, this.anchorOffset = jU, this.focusNode = eU, this.focusOffset = nU
      }
    }
    let Uj, jj = null;

    function ej(UU) {
      if (UU.setActive) return UU.setActive();
      if (jj) return UU.focus(jj);
      let jU = [];
      for (let eU = UU; eU && (jU.push(eU, eU.scrollTop, eU.scrollLeft), eU != eU.ownerDocument); eU = eU.parentNode);
      if (UU.focus(null == jj ? {
          get preventScroll() {
            return jj = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !jj) {
        jj = !1;
        for (let UU = 0; UU < jU.length;) {
          let eU = jU[UU++],
            nU = jU[UU++],
            FU = jU[UU++];
          eU.scrollTop != nU && (eU.scrollTop = nU), eU.scrollLeft != FU && (eU.scrollLeft = FU)
        }
      }
    }

    function nj(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jU,
        nU = Uj || (Uj = document.createRange());
      return nU.setEnd(UU, eU), nU.setStart(UU, jU), nU
    }

    function Fj(UU, jU, eU, nU) {
      let FU = {
        key: jU,
        code: jU,
        keyCode: eU,
        which: eU,
        cancelable: !0
      };
      nU && ({
        altKey: FU.altKey,
        ctrlKey: FU.ctrlKey,
        shiftKey: FU.shiftKey,
        metaKey: FU.metaKey
      } = nU);
      let OU = new KeyboardEvent("keydown", FU);
      OU.synthetic = !0, UU.dispatchEvent(OU);
      let pU = new KeyboardEvent("keyup", FU);
      return pU.synthetic = !0, UU.dispatchEvent(pU), OU.defaultPrevented || pU.defaultPrevented
    }

    function Oj(UU) {
      return UU instanceof Window ? UU.pageYOffset > Math.max(0, UU.document.documentElement.scrollHeight - UU.innerHeight - 4) : UU.scrollTop > Math.max(1, UU.scrollHeight - UU.clientHeight - 4)
    }

    function pj(UU, jU) {
      for (let eU = UU, nU = jU;;) {
        if (3 == eU.nodeType && nU > 0) return {
          node: eU,
          offset: nU
        };
        if (1 == eU.nodeType && nU > 0) {
          if ("false" == eU.contentEditable) return null;
          eU = eU.childNodes[nU - 1], nU = bU(eU)
        } else {
          if (!eU.parentNode || kU(eU)) return null;
          nU = mU(eU), eU = eU.parentNode
        }
      }
    }

    function Kj(UU, jU) {
      for (let eU = UU, nU = jU;;) {
        if (3 == eU.nodeType && nU < eU.nodeValue.length) return {
          node: eU,
          offset: nU
        };
        if (1 == eU.nodeType && nU < eU.childNodes.length) {
          if ("false" == eU.contentEditable) return null;
          eU = eU.childNodes[nU], nU = 0
        } else {
          if (!eU.parentNode || kU(eU)) return null;
          nU = mU(eU) + 1, eU = eU.parentNode
        }
      }
    }
    LU.safari && LU.safari_version >= 26 && (jj = !1);
    class Tj {
      constructor(UU, jU) {
        let eU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = UU, this.offset = jU, this.precise = eU
      }
      static before(UU, jU) {
        return new Tj(UU.parentNode, mU(UU), jU)
      }
      static after(UU, jU) {
        return new Tj(UU.parentNode, mU(UU) + 1, jU)
      }
    }
    var wj = function(UU) {
      return UU[UU.LTR = 0] = "LTR", UU[UU.RTL = 1] = "RTL", UU
    }(wj || (wj = {}));
    const qj = wj.LTR,
      uj = wj.RTL;

    function Aj(UU) {
      let jU = [];
      for (let eU = 0; eU < UU.length; eU++) jU.push(1 << +UU[eU]);
      return jU
    }
    const lj = Aj("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      Jj = Aj("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      Wj = Object.create(null),
      aj = [];
    for (let Ip of ["()", "[]", "{}"]) {
      let UU = Ip.charCodeAt(0),
        jU = Ip.charCodeAt(1);
      Wj[UU] = jU, Wj[jU] = -UU
    }

    function zj(UU) {
      return UU <= 247 ? lj[UU] : 1424 <= UU && UU <= 1524 ? 2 : 1536 <= UU && UU <= 1785 ? Jj[UU - 1536] : 1774 <= UU && UU <= 2220 ? 4 : 8192 <= UU && UU <= 8204 ? 256 : 64336 <= UU && UU <= 65023 ? 4 : 1
    }
    const fj = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class tj {
      get dir() {
        return this.level % 2 ? uj : qj
      }
      constructor(UU, jU, eU) {
        this.from = UU, this.to = jU, this.level = eU
      }
      side(UU, jU) {
        return this.dir == jU == UU ? this.to : this.from
      }
      forward(UU, jU) {
        return UU == (this.dir == jU)
      }
      static find(UU, jU, eU, nU) {
        let FU = -1;
        for (let OU = 0; OU < UU.length; OU++) {
          let pU = UU[OU];
          if (pU.from <= jU && pU.to >= jU) {
            if (pU.level == eU) return OU;
            (FU < 0 || (0 != nU ? nU < 0 ? pU.from < jU : pU.to > jU : UU[FU].level > pU.level)) && (FU = OU)
          }
        }
        if (FU < 0) throw new RangeError("Index out of range");
        return FU
      }
    }

    function Hj(UU, jU) {
      if (UU.length != jU.length) return !1;
      for (let eU = 0; eU < UU.length; eU++) {
        let nU = UU[eU],
          FU = jU[eU];
        if (nU.from != FU.from || nU.to != FU.to || nU.direction != FU.direction || !Hj(nU.inner, FU.inner)) return !1
      }
      return !0
    }
    const Dj = [];

    function Rj(UU, jU, eU, nU, FU, OU, pU) {
      let KU = nU % 2 ? 2 : 1;
      if (nU % 2 == FU % 2)
        for (let TU = jU, wU = 0; TU < eU;) {
          let jU = !0,
            qU = !1;
          if (wU == OU.length || TU < OU[wU].from) {
            let UU = Dj[TU];
            UU != KU && (jU = !1, qU = 16 == UU)
          }
          let uU = jU || 1 != KU ? null : [],
            AU = jU ? nU : nU + 1,
            lU = TU;
          UU: for (;;)
            if (wU < OU.length && lU == OU[wU].from) {
              if (qU) break UU;
              let JU = OU[wU];
              if (!jU)
                for (let UU = JU.to, jU = wU + 1;;) {
                  if (UU == eU) break UU;
                  if (!(jU < OU.length && OU[jU].from == UU)) {
                    if (Dj[UU] == KU) break UU;
                    break
                  }
                  UU = OU[jU++].to
                }
              if (wU++, uU) uU.push(JU);
              else {
                JU.from > TU && pU.push(new tj(TU, JU.from, AU)), Lj(UU, JU.direction == qj != !(AU % 2) ? nU + 1 : nU, FU, JU.inner, JU.from, JU.to, pU), TU = JU.to
              }
              lU = JU.to
            } else {
              if (lU == eU || (jU ? Dj[lU] != KU : Dj[lU] == KU)) break;
              lU++
            } uU ? Rj(UU, TU, lU, nU + 1, FU, uU, pU) : TU < lU && pU.push(new tj(TU, lU, AU)), TU = lU
        } else
          for (let TU = eU, wU = OU.length; TU > jU;) {
            let eU = !0,
              qU = !1;
            if (!wU || TU > OU[wU - 1].to) {
              let UU = Dj[TU - 1];
              UU != KU && (eU = !1, qU = 16 == UU)
            }
            let uU = eU || 1 != KU ? null : [],
              AU = eU ? nU : nU + 1,
              lU = TU;
            UU: for (;;)
              if (wU && lU == OU[wU - 1].to) {
                if (qU) break UU;
                let JU = OU[--wU];
                if (!eU)
                  for (let UU = JU.from, eU = wU;;) {
                    if (UU == jU) break UU;
                    if (!eU || OU[eU - 1].to != UU) {
                      if (Dj[UU - 1] == KU) break UU;
                      break
                    }
                    UU = OU[--eU].from
                  }
                if (uU) uU.push(JU);
                else {
                  JU.to < TU && pU.push(new tj(JU.to, TU, AU)), Lj(UU, JU.direction == qj != !(AU % 2) ? nU + 1 : nU, FU, JU.inner, JU.from, JU.to, pU), TU = JU.from
                }
                lU = JU.from
              } else {
                if (lU == jU || (eU ? Dj[lU - 1] != KU : Dj[lU - 1] == KU)) break;
                lU--
              } uU ? Rj(UU, lU, TU, nU + 1, FU, uU, pU) : lU < TU && pU.push(new tj(lU, TU, AU)), TU = lU
          }
    }

    function Lj(UU, jU, eU, nU, FU, OU, pU) {
      let KU = jU % 2 ? 2 : 1;
      ! function(UU, jU, eU, nU, FU) {
        for (let OU = 0; OU <= nU.length; OU++) {
          let pU = OU ? nU[OU - 1].to : jU,
            KU = OU < nU.length ? nU[OU].from : eU,
            TU = OU ? 256 : FU;
          for (let jU = pU, eU = TU, nU = TU; jU < KU; jU++) {
            let FU = zj(UU.charCodeAt(jU));
            512 == FU ? FU = eU : 8 == FU && 4 == nU && (FU = 16), Dj[jU] = 4 == FU ? 2 : FU, 7 & FU && (nU = FU), eU = FU
          }
          for (let UU = pU, jU = TU, nU = TU; UU < KU; UU++) {
            let FU = Dj[UU];
            if (128 == FU) UU < KU - 1 && jU == Dj[UU + 1] && 24 & jU ? FU = Dj[UU] = jU : Dj[UU] = 256;
            else if (64 == FU) {
              let FU = UU + 1;
              for (; FU < KU && 64 == Dj[FU];) FU++;
              let OU = UU && 8 == jU || FU < eU && 8 == Dj[FU] ? 1 == nU ? 1 : 8 : 256;
              for (let jU = UU; jU < FU; jU++) Dj[jU] = OU;
              UU = FU - 1
            } else 8 == FU && 1 == nU && (Dj[UU] = 1);
            jU = FU, 7 & FU && (nU = FU)
          }
        }
      }(UU, FU, OU, nU, KU),
      function(UU, jU, eU, nU, FU) {
        let OU = 1 == FU ? 2 : 1;
        for (let pU = 0, KU = 0, TU = 0; pU <= nU.length; pU++) {
          let wU = pU ? nU[pU - 1].to : jU,
            qU = pU < nU.length ? nU[pU].from : eU;
          for (let jU, eU, nU, pU = wU; pU < qU; pU++)
            if (eU = Wj[jU = UU.charCodeAt(pU)])
              if (eU < 0) {
                for (let UU = KU - 3; UU >= 0; UU -= 3)
                  if (aj[UU + 1] == -eU) {
                    let jU = aj[UU + 2],
                      eU = 2 & jU ? FU : 4 & jU ? 1 & jU ? OU : FU : 0;
                    eU && (Dj[pU] = Dj[aj[UU]] = eU), KU = UU;
                    break
                  }
              } else {
                if (189 == aj.length) break;
                aj[KU++] = pU, aj[KU++] = jU, aj[KU++] = TU
              }
          else if (2 == (nU = Dj[pU]) || 1 == nU) {
            let UU = nU == FU;
            TU = UU ? 0 : 1;
            for (let jU = KU - 3; jU >= 0; jU -= 3) {
              let eU = aj[jU + 2];
              if (2 & eU) break;
              if (UU) aj[jU + 2] |= 2;
              else {
                if (4 & eU) break;
                aj[jU + 2] |= 4
              }
            }
          }
        }
      }(UU, FU, OU, nU, KU),
      function(UU, jU, eU, nU) {
        for (let FU = 0, OU = nU; FU <= eU.length; FU++) {
          let pU = FU ? eU[FU - 1].to : UU,
            KU = FU < eU.length ? eU[FU].from : jU;
          for (let TU = pU; TU < KU;) {
            let pU = Dj[TU];
            if (256 == pU) {
              let pU = TU + 1;
              for (;;)
                if (pU == KU) {
                  if (FU == eU.length) break;
                  pU = eU[FU++].to, KU = FU < eU.length ? eU[FU].from : jU
                } else {
                  if (256 != Dj[pU]) break;
                  pU++
                } let wU = 1 == OU,
                qU = wU == (1 == (pU < jU ? Dj[pU] : nU)) ? wU ? 1 : 2 : nU;
              for (let jU = pU, nU = FU, OU = nU ? eU[nU - 1].to : UU; jU > TU;) jU == OU && (jU = eU[--nU].from, OU = nU ? eU[nU - 1].to : UU), Dj[--jU] = qU;
              TU = pU
            } else OU = pU, TU++
          }
        }
      }(FU, OU, nU, KU), Rj(UU, FU, OU, jU, eU, nU, pU)
    }

    function Sj(UU, jU, eU) {
      if (!UU) return [new tj(0, 0, jU == uj ? 1 : 0)];
      if (jU == qj && !eU.length && !fj.test(UU)) return cj(UU.length);
      if (eU.length)
        for (; UU.length > Dj.length;) Dj[Dj.length] = 256;
      let nU = [],
        FU = jU == qj ? 0 : 1;
      return Lj(UU, FU, FU, eU, 0, UU.length, nU), nU
    }

    function cj(UU) {
      return [new tj(0, UU, 0)]
    }
    let Nj = "";

    function Xj(UU, jU, eU, FU, OU) {
      var pU;
      let KU = FU.head - UU.from,
        TU = tj.find(jU, KU, null !== (pU = FU.bidiLevel) && void 0 !== pU ? pU : -1, FU.assoc),
        wU = jU[TU],
        qU = wU.side(OU, eU);
      if (KU == qU) {
        let UU = TU += OU ? 1 : -1;
        if (UU < 0 || UU >= jU.length) return null;
        wU = jU[TU = UU], KU = wU.side(!OU, eU), qU = wU.side(OU, eU)
      }
      let uU = (0, nU.V)(UU.text, KU, wU.forward(OU, eU));
      (uU < wU.from || uU > wU.to) && (uU = qU), Nj = UU.text.slice(Math.min(KU, uU), Math.max(KU, uU));
      let AU = TU == (OU ? jU.length - 1 : 0) ? null : jU[TU + (OU ? 1 : -1)];
      return AU && uU == qU && AU.level + (OU ? 0 : 1) < wU.level ? nU.l.cursor(AU.side(!OU, eU) + UU.from, AU.forward(OU, eU) ? 1 : -1, AU.level) : nU.l.cursor(uU + UU.from, wU.forward(OU, eU) ? -1 : 1, wU.level)
    }

    function oj(UU, jU, eU) {
      for (let nU = jU; nU < eU; nU++) {
        let jU = zj(UU.charCodeAt(nU));
        if (1 == jU) return qj;
        if (2 == jU || 4 == jU) return uj
      }
      return qj
    }
    const Ej = nU.q.define(),
      Bj = nU.q.define(),
      Zj = nU.q.define(),
      rj = nU.q.define(),
      Yj = nU.q.define(),
      Ij = nU.q.define(),
      Gj = nU.q.define(),
      hj = nU.q.define(),
      Vj = nU.q.define(),
      yj = nU.q.define({
        combine: UU => UU.some((UU => UU))
      }),
      ij = nU.q.define({
        combine: UU => UU.some((UU => UU))
      }),
      gj = nU.q.define();
    class Qj {
      constructor(UU, jU, eU, nU, FU) {
        let OU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = UU, this.y = jU, this.x = eU, this.yMargin = nU, this.xMargin = FU, this.isSnapshot = OU
      }
      map(UU) {
        return UU.empty ? this : new Qj(this.range.map(UU), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(UU) {
        return this.range.to <= UU.doc.length ? this : new Qj(nU.l.cursor(UU.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const Cj = nU.A.define({
        map: (UU, jU) => UU.map(jU)
      }),
      mj = nU.A.define();

    function kj(UU, jU, eU) {
      let nU = UU.facet(rj);
      nU.length ? nU[0](jU) : window.onerror && window.onerror(String(jU), eU, void 0, void 0, jU) || (eU ? console.error(eU + ":", jU) : console.error(jU))
    }
    const sj = nU.q.define({
      combine: UU => !UU.length || UU[0]
    });
    let bj = 0;
    const Mj = nU.q.define({
      combine: UU => UU.filter(((jU, eU) => {
        for (let nU = 0; nU < eU; nU++)
          if (UU[nU].plugin == jU.plugin) return !1;
        return !0
      }))
    });
    class xj {
      constructor(UU, jU, eU, nU, FU) {
        this.id = UU, this.create = jU, this.domEventHandlers = eU, this.domEventObservers = nU, this.baseExtensions = FU(this), this.extension = this.baseExtensions.concat(Mj.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(UU) {
        return this.baseExtensions.concat(Mj.of({
          plugin: this,
          arg: UU
        }))
      }
      static define(UU, jU) {
        const {
          eventHandlers: eU,
          eventObservers: nU,
          provide: FU,
          ZF: OU
        } = jU || {};
        return new xj(bj++, UU, eU, nU, (UU => {
          let jU = [];
          return OU && jU.push(Ue.of((jU => {
            let eU = jU.plugin(UU);
            return eU ? OU(eU) : ZU.none
          }))), FU && jU.push(FU(UU)), jU
        }))
      }
      static fromClass(UU, jU) {
        return xj.define(((jU, eU) => new UU(jU, eU)), jU)
      }
    }
    class vj {
      constructor(UU) {
        this.spec = UU, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(UU) {
        if (this.value) {
          if (this.mustUpdate) {
            let UU = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(UU)
            } catch (jU) {
              if (kj(UU.state, jU, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (eU) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(UU, this.spec.arg)
        } catch (jU) {
          kj(UU.state, jU, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(UU) {
        var jU;
        if (null === (jU = this.value) || void 0 === jU ? void 0 : jU.destroy) try {
          this.value.destroy()
        } catch (eU) {
          kj(UU.state, eU, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const Pj = nU.q.define(),
      dj = nU.q.define(),
      Ue = nU.q.define(),
      je = nU.q.define(),
      ee = nU.q.define(),
      ne = nU.q.define(),
      Fe = nU.q.define();

    function Oe(UU, jU) {
      let eU = UU.state.facet(Fe);
      if (!eU.length) return eU;
      let FU = eU.map((jU => jU instanceof Function ? jU(UU) : jU)),
        OU = [];
      return nU.y.spans(FU, jU.from, jU.to, {
        point() {},
        span(UU, eU, nU, FU) {
          let pU = UU - jU.from,
            KU = eU - jU.from,
            TU = OU;
          for (let OU = nU.length - 1; OU >= 0; OU--, FU--) {
            let UU, eU = nU[OU].spec.bidiIsolate;
            if (null == eU && (eU = oj(jU.text, pU, KU)), FU > 0 && TU.length && (UU = TU[TU.length - 1]).to == pU && UU.direction == eU) UU.to = KU, TU = UU.inner;
            else {
              let UU = {
                from: pU,
                to: KU,
                direction: eU,
                inner: []
              };
              TU.push(UU), TU = UU.inner
            }
          }
        }
      }), OU
    }
    const pe = nU.q.define();

    function Ke(UU) {
      let jU = 0,
        eU = 0,
        nU = 0,
        FU = 0;
      for (let OU of UU.state.facet(pe)) {
        let pU = OU(UU);
        pU && (null != pU.left && (jU = Math.max(jU, pU.left)), null != pU.right && (eU = Math.max(eU, pU.right)), null != pU.top && (nU = Math.max(nU, pU.top)), null != pU.bottom && (FU = Math.max(FU, pU.bottom)))
      }
      return {
        left: jU,
        right: eU,
        top: nU,
        bottom: FU
      }
    }
    const Te = nU.q.define();
    class we {
      constructor(UU, jU, eU, nU) {
        this.fromA = UU, this.toA = jU, this.fromB = eU, this.toB = nU
      }
      join(UU) {
        return new we(Math.min(this.fromA, UU.fromA), Math.max(this.toA, UU.toA), Math.min(this.fromB, UU.fromB), Math.max(this.toB, UU.toB))
      }
      addToSet(UU) {
        let jU = UU.length,
          eU = this;
        for (; jU > 0; jU--) {
          let nU = UU[jU - 1];
          if (!(nU.fromA > eU.toA)) {
            if (nU.toA < eU.fromA) break;
            eU = eU.join(nU), UU.splice(jU - 1, 1)
          }
        }
        return UU.splice(jU, 0, eU), UU
      }
      static extendWithRanges(UU, jU) {
        if (0 == jU.length) return UU;
        let eU = [];
        for (let nU = 0, FU = 0, OU = 0;;) {
          let pU = nU < UU.length ? UU[nU].fromB : 1e9,
            KU = FU < jU.length ? jU[FU] : 1e9,
            TU = Math.min(pU, KU);
          if (1e9 == TU) break;
          let wU = TU + OU,
            qU = TU,
            uU = wU;
          for (;;)
            if (FU < jU.length && jU[FU] <= qU) {
              let eU = jU[FU + 1];
              FU += 2, qU = Math.max(qU, eU);
              for (let jU = nU; jU < UU.length && UU[jU].fromB <= qU; jU++) OU = UU[jU].toA - UU[jU].toB;
              uU = Math.max(uU, eU + OU)
            } else {
              if (!(nU < UU.length && UU[nU].fromB <= qU)) break;
              {
                let jU = UU[nU++];
                qU = Math.max(qU, jU.toB), uU = Math.max(uU, jU.toA), OU = jU.toA - jU.toB
              }
            } eU.push(new we(wU, uU, TU, qU))
        }
        return eU
      }
    }
    class qe {
      constructor(UU, jU, eU) {
        this.view = UU, this.state = jU, this.transactions = eU, this.flags = 0, this.startState = UU.state, this.changes = nU.ChangeSet.empty(this.startState.doc.length);
        for (let nU of eU) this.changes = this.changes.compose(nU.changes);
        let FU = [];
        this.changes.iterChangedRanges(((UU, jU, eU, nU) => FU.push(new we(UU, jU, eU, nU)))), this.changedRanges = FU
      }
      static create(UU, jU, eU) {
        return new qe(UU, jU, eU)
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
        return this.transactions.some((UU => UU.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const ue = [];
    class Ae {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = UU, this.length = jU, this.flags = eU, this.parent = null, UU.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return ue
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
      sync(UU) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let UU = this.domAttrs;
          UU && function(UU, jU) {
            for (let eU = UU.attributes.length - 1; eU >= 0; eU--) {
              let nU = UU.attributes[eU].name;
              null == jU[nU] && UU.removeAttribute(nU)
            }
            for (let eU in jU) {
              let nU = jU[eU];
              "style" == eU ? UU.style.cssText = nU : UU.getAttribute(eU) != nU && UU.setAttribute(eU, nU)
            }
          }(this.dom, UU)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(UU) {
        this.dom = UU, UU.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let eU of this.children) {
          if (eU == UU) return jU;
          jU += eU.length + eU.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(UU) {
        return this.posBefore(UU) + UU.length
      }
      covers(UU) {
        return !0
      }
      coordsIn(UU, jU) {
        return null
      }
      domPosFor(UU, jU) {
        let eU = mU(this.dom),
          nU = this.length ? UU > 0 : jU > 0;
        return new Tj(this.parent.dom, eU + (nU ? 1 : 0), 0 == UU || UU == this.length)
      }
      markDirty(UU) {
        this.flags &= -3, UU && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let UU = this; UU; UU = UU.parent)
          if (UU instanceof We) return UU;
        return null
      }
      static get(UU) {
        return UU.cmTile
      }
    }
    class le extends Ae {
      constructor(UU) {
        super(UU, 0), this._children = []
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
      append(UU) {
        this.children.push(UU), UU.parent = this
      }
      sync(UU) {
        if (2 & this.flags) return;
        super.sync(UU);
        let jU, eU = this.dom,
          nU = null,
          FU = (null === UU || void 0 === UU ? void 0 : UU.node) == eU ? UU : null,
          OU = 0;
        for (let pU of this.children) {
          if (pU.sync(UU), OU += pU.length + pU.breakAfter, jU = nU ? nU.nextSibling : eU.firstChild, FU && jU != pU.dom && (FU.written = !0), pU.dom.parentNode == eU)
            for (; jU && jU != pU.dom;) jU = Je(jU);
          else eU.insertBefore(pU.dom, jU);
          nU = pU.dom
        }
        for (jU = nU ? nU.nextSibling : eU.firstChild, FU && jU && (FU.written = !0); jU;) jU = Je(jU);
        this.length = OU
      }
    }

    function Je(UU) {
      let jU = UU.nextSibling;
      return UU.parentNode.removeChild(UU), jU
    }
    class We extends le {
      constructor(UU, jU) {
        super(jU), this.view = UU
      }
      owns(UU) {
        for (; UU; UU = UU.parent)
          if (UU == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(UU) {
        for (;;) {
          if (!UU) return null;
          let jU = Ae.get(UU);
          if (jU && this.owns(jU)) return jU;
          UU = UU.parentNode
        }
      }
      blockTiles(UU) {
        for (let jU = [], eU = this, nU = 0, FU = 0;;)
          if (nU == eU.children.length) {
            if (!jU.length) return;
            eU = eU.parent, eU.breakAfter && FU++, nU = jU.pop()
          } else {
            let OU = eU.children[nU++];
            if (OU instanceof ae) jU.push(nU), eU = OU, nU = 0;
            else {
              let jU = FU + OU.length,
                eU = UU(OU, FU);
              if (void 0 !== eU) return eU;
              FU = jU + OU.breakAfter
            }
          }
      }
      resolveBlock(UU, jU) {
        let eU, nU, FU = -1,
          OU = -1;
        if (this.blockTiles(((pU, KU) => {
            let TU = KU + pU.length;
            if (UU >= KU && UU <= TU) {
              if (pU.isWidget() && jU >= -1 && jU <= 1) {
                if (32 & pU.flags) return !0;
                16 & pU.flags && (eU = void 0)
              }(KU < UU || UU == TU && (jU < -1 ? pU.length : pU.covers(1))) && (!eU || !pU.isWidget() && eU.isWidget()) && (eU = pU, FU = UU - KU), (TU > UU || UU == KU && (jU > 1 ? pU.length : pU.covers(-1))) && (!nU || !pU.isWidget() && nU.isWidget()) && (nU = pU, OU = UU - KU)
            }
          })), !eU && !nU) throw new Error("No tile at position " + UU);
        return eU && jU < 0 || !nU ? {
          tile: eU,
          offset: FU
        } : {
          tile: nU,
          offset: OU
        }
      }
    }
    class ae extends le {
      constructor(UU, jU) {
        super(UU), this.wrapper = jU
      }
      isBlock() {
        return !0
      }
      covers(UU) {
        return !!this.children.length && (UU < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (UU, jU) {
        let eU = new ae(jU || document.createElement(UU.tagName), UU);
        return jU || (eU.flags |= 4), eU
      }
    }
    class ze extends le {
      constructor(UU, jU) {
        super(UU), this.attrs = jU
      }
      isLine() {
        return !0
      }
      static start(UU, jU, eU) {
        let nU = new ze(jU || document.createElement("div"), UU);
        return jU && eU || (nU.flags |= 4), nU
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(UU, jU, eU) {
        let nU = null,
          FU = -1,
          OU = null,
          pU = -1;
        ! function UU(KU, TU) {
          for (let wU = 0, qU = 0; wU < KU.children.length && qU <= TU; wU++) {
            let uU = KU.children[wU],
              AU = qU + uU.length;
            AU >= TU && (uU.isComposite() ? UU(uU, TU - qU) : (!OU || OU.isHidden && (jU > 0 || eU && fe(OU, uU))) && (AU > TU || 32 & uU.flags) ? (OU = uU, pU = TU - qU) : (qU < TU || 16 & uU.flags && !uU.isHidden) && (nU = uU, FU = TU - qU)), qU = AU
          }
        }(this, UU);
        let KU = (jU < 0 ? nU : OU) || nU || OU;
        return KU ? {
          tile: KU,
          offset: KU == nU ? FU : pU
        } : null
      }
      coordsIn(UU, jU) {
        let eU = this.resolveInline(UU, jU, !0);
        return eU ? eU.tile.coordsIn(Math.max(0, eU.offset), jU) : function(UU) {
          let jU = UU.dom.lastChild;
          if (!jU) return UU.dom.getBoundingClientRect();
          let eU = QU(jU);
          return eU[eU.length - 1] || null
        }(this)
      }
      domIn(UU, jU) {
        let eU = this.resolveInline(UU, jU);
        if (eU) {
          let {
            tile: UU,
            offset: nU
          } = eU;
          if (this.dom.contains(UU.dom)) return UU.isText() ? new Tj(UU.dom, Math.min(UU.dom.nodeValue.length, nU)) : UU.domPosFor(nU, 16 & UU.flags ? 1 : 32 & UU.flags ? -1 : jU);
          let FU = eU.tile.parent,
            OU = !1;
          for (let jU of FU.children) {
            if (OU) return new Tj(jU.dom, 0);
            jU == eU.tile && (OU = !0)
          }
        }
        return new Tj(this.dom, 0)
      }
    }

    function fe(UU, jU) {
      let eU = UU.coordsIn(0, 1),
        nU = jU.coordsIn(0, 1);
      return eU && nU && nU.top < eU.bottom
    }
    class te extends le {
      constructor(UU, jU) {
        super(UU), this.mark = jU
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (UU, jU) {
        let eU = new te(jU || document.createElement(UU.tagName), UU);
        return jU || (eU.flags |= 4), eU
      }
    }
    class He extends Ae {
      constructor(UU, jU) {
        super(UU, jU.length), this.text = jU
      }
      sync(UU) {
        2 & this.flags || (super.sync(UU), this.dom.nodeValue != this.text && (UU && UU.node == this.dom && (UU.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(UU, jU) {
        let eU = this.dom.nodeValue.length;
        UU > eU && (UU = eU);
        let nU = UU,
          FU = UU,
          OU = 0;
        0 == UU && jU < 0 || UU == eU && jU >= 0 ? LU.chrome || LU.gecko || (UU ? (nU--, OU = 1) : FU < eU && (FU++, OU = -1)) : jU < 0 ? nU-- : FU < eU && FU++;
        let pU = nj(this.dom, nU, FU).getClientRects();
        if (!pU.length) return null;
        let KU = pU[(OU ? OU < 0 : jU >= 0) ? 0 : pU.length - 1];
        return LU.safari && !OU && 0 == KU.width && (KU = Array.prototype.find.call(pU, (UU => UU.width)) || KU), OU ? MU(KU, OU < 0) : KU || null
      }
      static of (UU, jU) {
        let eU = new He(jU || document.createTextNode(UU), UU);
        return jU || (eU.flags |= 2), eU
      }
    }
    class De extends Ae {
      constructor(UU, jU, eU, nU) {
        super(UU, jU, nU), this.widget = eU
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(UU) {
        return !(48 & this.flags) && (this.flags & (UU < 0 ? 64 : 128)) > 0
      }
      coordsIn(UU, jU) {
        return this.coordsInWidget(UU, jU, !1)
      }
      coordsInWidget(UU, jU, eU) {
        let nU = this.widget.coordsAt(this.dom, UU, jU);
        if (nU) return nU;
        if (eU) return MU(this.dom.getBoundingClientRect(), this.length ? 0 == UU : jU <= 0);
        {
          let jU = this.dom.getClientRects(),
            eU = null;
          if (!jU.length) return null;
          let nU = !!(16 & this.flags) || !(32 & this.flags) && UU > 0;
          for (let FU = nU ? jU.length - 1 : 0; eU = jU[FU], !(UU > 0 ? 0 == FU : FU == jU.length - 1 || eU.top < eU.bottom); FU += nU ? -1 : 1);
          return MU(eU, !nU)
        }
      }
      get overrideDOMText() {
        if (!this.length) return nU.F.empty;
        let {
          root: UU
        } = this;
        if (!UU) return nU.F.empty;
        let jU = this.posAtStart;
        return UU.view.state.doc.slice(jU, jU + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (UU, jU, eU, nU, FU) {
        return FU || (FU = UU.toDOM(jU), UU.editable || (FU.contentEditable = "false")), new De(FU, eU, UU, nU)
      }
    }
    class Re extends Ae {
      constructor(UU) {
        let jU = document.createElement("img");
        jU.className = "cm-widgetBuffer", jU.setAttribute("aria-hidden", "true"), super(jU, 0, UU)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return nU.F.empty
      }
      coordsIn(UU) {
        return this.dom.getBoundingClientRect()
      }
    }
    class Le {
      constructor(UU) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = UU
      }
      advance(UU, jU, eU) {
        let {
          tile: nU,
          index: FU,
          beforeBreak: OU,
          parents: pU
        } = this;
        for (; UU || jU > 0;)
          if (nU.isComposite())
            if (OU) {
              if (!UU) break;
              eU && eU.break(), UU--, OU = !1
            } else if (FU == nU.children.length) {
          if (!UU && !pU.length) break;
          eU && eU.leave(nU), OU = !!nU.breakAfter, ({
            tile: nU,
            index: FU
          } = pU.pop()), FU++
        } else {
          let KU = nU.children[FU],
            TU = KU.breakAfter;
          !(jU > 0 ? KU.length <= UU : KU.length < UU) || eU && !1 === eU.skip(KU, 0, KU.length) && KU.isComposite ? (pU.push({
            tile: nU,
            index: FU
          }), nU = KU, FU = 0, eU && KU.isComposite() && eU.enter(KU)) : (OU = !!TU, FU++, UU -= KU.length)
        } else if (FU == nU.length) OU = !!nU.breakAfter, ({
          tile: nU,
          index: FU
        } = pU.pop()), FU++;
        else {
          if (!UU) break;
          {
            let jU = Math.min(UU, nU.length - FU);
            eU && eU.skip(nU, FU, FU + jU), UU -= jU, FU += jU
          }
        }
        return this.tile = nU, this.index = FU, this.beforeBreak = OU, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Se {
      constructor(UU, jU, eU, nU) {
        this.from = UU, this.to = jU, this.wrapper = eU, this.rank = nU
      }
    }
    class ce {
      constructor(UU, jU, eU) {
        this.cache = UU, this.root = jU, this.blockWrappers = eU, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(UU, jU, eU, nU) {
        var FU;
        this.flushBuffer();
        let OU = this.ensureMarks(jU, eU),
          pU = OU.lastChild;
        if (pU && pU.isText() && !(8 & pU.flags) && pU.length + UU.length < 512) {
          this.cache.reused.set(pU, 2), (OU.children[OU.children.length - 1] = new He(pU.dom, pU.text + UU)).parent = OU
        } else OU.append(nU || He.of(UU, null === (FU = this.cache.find(He)) || void 0 === FU ? void 0 : FU.dom));
        this.pos += UU.length, this.afterWidget = null
      }
      addComposition(UU, jU) {
        let eU = this.curLine;
        eU.dom != jU.line.dom && (eU.setDOM(this.cache.reused.has(jU.line) ? re(jU.line.dom) : jU.line.dom), this.cache.reused.set(jU.line, 2));
        let nU = eU;
        for (let pU = jU.marks.length - 1; pU >= 0; pU--) {
          let UU = jU.marks[pU],
            eU = nU.lastChild;
          if (eU instanceof te && eU.mark.eq(UU.mark)) eU.dom != UU.dom && eU.setDOM(re(UU.dom)), nU = eU;
          else {
            if (this.cache.reused.get(UU)) {
              let jU = Ae.get(UU.dom);
              jU && jU.setDOM(re(UU.dom))
            }
            let jU = te.of(UU.mark, UU.dom);
            nU.append(jU), nU = jU
          }
          this.cache.reused.set(UU, 2)
        }
        let FU = Ae.get(UU.text);
        FU && this.cache.reused.set(FU, 2);
        let OU = new He(UU.text, UU.text.nodeValue);
        OU.flags |= 8, nU.append(OU)
      }
      addInlineWidget(UU, jU, eU) {
        let nU = this.afterWidget && 48 & UU.flags && (48 & this.afterWidget.flags) == (48 & UU.flags);
        nU || this.flushBuffer();
        let FU = this.ensureMarks(jU, eU);
        nU || 16 & UU.flags || FU.append(this.getBuffer(1)), FU.append(UU), this.pos += UU.length, this.afterWidget = UU
      }
      addMark(UU, jU, eU) {
        this.flushBuffer(), this.ensureMarks(jU, eU).append(UU), this.pos += UU.length, this.afterWidget = null
      }
      addBlockWidget(UU) {
        this.getBlockPos().append(UU), this.pos += UU.length, this.lastBlock = UU, this.endLine()
      }
      continueWidget(UU) {
        (this.afterWidget || this.lastBlock).length += UU, this.pos += UU
      }
      addLineStart(UU, jU) {
        var eU;
        UU || (UU = Ze);
        let nU = ze.start(UU, jU || (null === (eU = this.cache.find(ze)) || void 0 === eU ? void 0 : eU.dom), !!jU);
        this.getBlockPos().append(this.lastBlock = this.curLine = nU)
      }
      addLine(UU) {
        this.getBlockPos().append(UU), this.pos += UU.length, this.lastBlock = UU, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(UU) {
        this.blockPosCovered() || this.addLineStart(UU)
      }
      ensureLine(UU) {
        this.curLine || this.addLineStart(UU)
      }
      ensureMarks(UU, jU) {
        var eU;
        let nU = this.curLine;
        for (let FU = UU.length - 1; FU >= 0; FU--) {
          let OU, pU = UU[FU];
          if (jU > 0 && (OU = nU.lastChild) && OU instanceof te && OU.mark.eq(pU)) nU = OU, jU--;
          else {
            let UU = te.of(pU, null === (eU = this.cache.find(te, (UU => UU.mark.eq(pU)))) || void 0 === eU ? void 0 : eU.dom);
            nU.append(UU), nU = UU, jU = 0
          }
        }
        return nU
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let UU = this.curLine.lastChild;
          UU && Be(this.curLine, !1) && ("BR" == UU.dom.nodeName || !UU.isWidget() || LU.ios && Be(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(Ie, 0, 32) || new De(Ie.toDOM(), 0, Ie, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let UU = this.wrappers.length - 1; UU >= 0; UU--) this.wrappers[UU].to < this.pos && this.wrappers.splice(UU, 1);
        for (let UU = this.blockWrappers; UU.value && UU.from <= this.pos; UU.next())
          if (UU.to >= this.pos) {
            let jU = new Se(UU.from, UU.to, UU.value, UU.rank),
              eU = this.wrappers.length;
            for (; eU > 0 && (this.wrappers[eU - 1].rank - jU.rank || this.wrappers[eU - 1].to - jU.to) < 0;) eU--;
            this.wrappers.splice(eU, 0, jU)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var UU;
        this.updateBlockWrappers();
        let jU = this.root;
        for (let eU of this.wrappers) {
          let nU = jU.lastChild;
          if (eU.from < this.pos && nU instanceof ae && nU.wrapper.eq(eU.wrapper)) jU = nU;
          else {
            let nU = ae.of(eU.wrapper, null === (UU = this.cache.find(ae, (UU => UU.wrapper.eq(eU.wrapper)))) || void 0 === UU ? void 0 : UU.dom);
            jU.append(nU), jU = nU
          }
        }
        return jU
      }
      blockPosCovered() {
        let UU = this.lastBlock;
        return null != UU && !UU.breakAfter && (!UU.isWidget() || (160 & UU.flags) > 0)
      }
      getBuffer(UU) {
        let jU = 2 | (UU < 0 ? 16 : 32),
          eU = this.cache.find(Re, void 0, 1);
        return eU && (eU.flags = jU), eU || new Re(jU)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class Ne {
      constructor(UU) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = UU.iter()
      }
      skip(UU) {
        this.textOff + UU <= this.text.length ? this.textOff += UU : (this.skipCount += UU - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(UU) {
        if (this.textOff == this.text.length) {
          let {
            value: jU,
            lineBreak: eU,
            done: nU
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, nU) throw new Error("Ran out of text content when drawing inline views");
          this.text = jU;
          let FU = this.textOff = Math.min(UU, jU.length);
          return eU ? null : jU.slice(0, FU)
        }
        let jU = Math.min(this.text.length, this.textOff + UU),
          eU = this.text.slice(this.textOff, jU);
        return this.textOff = jU, eU
      }
    }
    const Xe = [De, ze, He, te, Re, ae, We];
    for (let Ip = 0; Ip < Xe.length; Ip++) Xe[Ip].bucket = Ip;
    class oe {
      constructor(UU) {
        this.view = UU, this.buckets = Xe.map((() => [])), this.index = Xe.map((() => 0)), this.reused = new Map
      }
      add(UU) {
        let jU = UU.constructor.bucket,
          eU = this.buckets[jU];
        eU.length < 6 ? eU.push(UU) : eU[this.index[jU] = (this.index[jU] + 1) % 6] = UU
      }
      find(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          nU = UU.bucket,
          FU = this.buckets[nU],
          OU = this.index[nU];
        for (let pU = FU.length - 1; pU >= 0; pU--) {
          let UU = (pU + OU) % FU.length,
            KU = FU[UU];
          if ((!jU || jU(KU)) && !this.reused.has(KU)) return FU.splice(UU, 1), UU < OU && this.index[nU]--, this.reused.set(KU, eU), KU
        }
        return null
      }
      findWidget(UU, jU, eU) {
        let nU = this.buckets[0];
        if (nU.length)
          for (let FU = 0, OU = 0;; FU++) {
            if (FU == nU.length) {
              if (OU) return null;
              OU = 1, FU = 0
            }
            let pU = nU[FU];
            if (!this.reused.has(pU) && (0 == OU ? pU.widget.compare(UU) : pU.widget.constructor == UU.constructor && UU.updateDOM(pU.dom, this.view, pU.widget))) return nU.splice(FU, 1), FU < this.index[0] && this.index[0]--, pU.widget == UU && pU.length == jU && (497 & pU.flags) == eU ? (this.reused.set(pU, 1), pU) : (this.reused.set(pU, 2), new De(pU.dom, jU, UU, -498 & pU.flags | eU))
          }
      }
      reuse(UU) {
        return this.reused.set(UU, 1), UU
      }
      maybeReuse(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(UU)) return this.reused.set(UU, jU), UU.dom
      }
      clear() {
        for (let UU = 0; UU < this.buckets.length; UU++) this.buckets[UU].length = this.index[UU] = 0
      }
    }
    class Ee {
      constructor(UU, jU, eU, FU, OU) {
        this.view = UU, this.ZF = FU, this.disallowBlockEffectsFor = OU, this.openWidget = !1, this.openMarks = 0, this.cache = new oe(UU), this.text = new Ne(UU.state.doc), this.builder = new ce(this.cache, new We(UU, UU.contentDOM), nU.y.iter(eU)), this.cache.reused.set(jU, 2), this.old = new Le(jU), this.reuseWalker = {
          skip: (UU, jU, eU) => {
            if (this.cache.add(UU), UU.isComposite()) return !1
          },
          enter: UU => this.cache.add(UU),
          leave: () => {},
          break: () => {}
        }
      }
      run(UU, jU) {
        let eU = jU && this.getCompositionContext(jU.text);
        for (let nU = 0, FU = 0, OU = 0;;) {
          let pU = OU < UU.length ? UU[OU++] : null,
            KU = pU ? pU.fromA : this.old.root.length;
          if (KU > nU) {
            let UU = KU - nU;
            this.preserve(UU, !OU, !pU), nU = KU, FU += UU
          }
          if (!pU) break;
          jU && pU.fromA <= jU.range.fromA && pU.toA >= jU.range.toA ? (this.forward(pU.fromA, jU.range.fromA, jU.range.fromA < jU.range.toA ? 1 : -1), this.emit(FU, jU.range.fromB), this.cache.clear(), this.builder.addComposition(jU, eU), this.text.skip(jU.range.toB - jU.range.fromB), this.forward(jU.range.fromA, pU.toA), this.emit(jU.range.toB, pU.toB)) : (this.forward(pU.fromA, pU.toA), this.emit(FU, pU.toB)), FU = pU.toB, nU = pU.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(UU, jU, eU) {
        let nU = function(UU) {
            let jU = [];
            for (let eU = UU.parents.length; eU > 1; eU--) {
              let nU = eU == UU.parents.length ? UU.tile : UU.parents[eU].tile;
              nU instanceof te && jU.push(nU.mark)
            }
            return jU
          }(this.old),
          FU = this.openMarks;
        this.old.advance(UU, eU ? 1 : -1, {
          skip: (UU, jU, eU) => {
            if (UU.isWidget())
              if (this.openWidget) this.builder.continueWidget(eU - jU);
              else {
                let OU = eU > 0 || jU < UU.length ? De.of(UU.widget, this.view, eU - jU, 496 & UU.flags, this.cache.maybeReuse(UU)) : this.cache.reuse(UU);
                256 & OU.flags ? (OU.flags &= -2, this.builder.addBlockWidget(OU)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(OU, nU, FU), FU = nU.length)
              }
            else if (UU.isText()) this.builder.ensureLine(null), jU || eU != UU.length || this.cache.reused.has(UU) ? (this.cache.add(UU), this.builder.addText(UU.text.slice(jU, eU), nU, FU)) : this.builder.addText(UU.text, nU, FU, this.cache.reuse(UU)), FU = nU.length;
            else if (UU.isLine()) UU.flags &= -2, this.cache.reused.set(UU, 1), this.builder.addLine(UU);
            else if (UU instanceof Re) this.cache.add(UU);
            else {
              if (!(UU instanceof te)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(UU, nU, FU), this.cache.reused.set(UU, 1), FU = nU.length
            }
            this.openWidget = !1
          },
          enter: UU => {
            UU.isLine() ? this.builder.addLineStart(UU.attrs, this.cache.maybeReuse(UU)) : (this.cache.add(UU), UU instanceof te && nU.unshift(UU.mark)), this.openWidget = !1
          },
          leave: UU => {
            UU.isLine() ? nU.length && (nU.length = FU = 0) : UU instanceof te && (nU.shift(), FU = Math.min(FU, nU.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(UU)
      }
      emit(UU, jU) {
        let eU = null,
          FU = this.builder,
          OU = 0,
          pU = nU.y.spans(this.ZF, UU, jU, {
            point: (UU, jU, nU, pU, KU, TU) => {
              if (nU instanceof IU) {
                if (this.disallowBlockEffectsFor[TU]) {
                  if (nU.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (jU > this.view.state.doc.lineAt(UU).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (OU = pU.length, KU > pU.length) FU.continueWidget(jU - UU);
                else {
                  let OU = nU.widget || (nU.block ? Ye.block : Ye.inline),
                    TU = function(UU) {
                      let jU = UU.isReplace ? (UU.startSide < 0 ? 64 : 0) | (UU.endSide > 0 ? 128 : 0) : UU.startSide > 0 ? 32 : 16;
                      UU.block && (jU |= 256);
                      return jU
                    }(nU),
                    wU = this.cache.findWidget(OU, jU - UU, TU) || De.of(OU, this.view, jU - UU, TU);
                  nU.block ? (nU.startSide > 0 && FU.addLineStartIfNotCovered(eU), FU.addBlockWidget(wU)) : (FU.ensureLine(eU), FU.addInlineWidget(wU, pU, KU))
                }
                eU = null
              } else eU = function(UU, jU) {
                let eU = jU.spec.attributes,
                  nU = jU.spec.class;
                if (!eU && !nU) return UU;
                UU || (UU = {
                  class: "cm-line"
                });
                eU && SU(eU, UU);
                nU && (UU.class += " " + nU);
                return UU
              }(eU, nU);
              jU > UU && this.text.skip(jU - UU)
            },
            span: (UU, jU, nU, OU) => {
              for (let pU = UU; pU < jU;) {
                let KU = this.text.next(Math.min(512, jU - pU));
                null == KU ? (FU.addLineStartIfNotCovered(eU), FU.addBreak(), pU++) : (FU.ensureLine(eU), FU.addText(KU, nU, pU == UU ? OU : nU.length), pU += KU.length), eU = null
              }
            }
          });
        FU.addLineStartIfNotCovered(eU), this.openWidget = pU > OU, this.openMarks = pU
      }
      forward(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        jU - UU <= 10 ? this.old.advance(jU - UU, eU, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(jU - UU - 10, -1), this.old.advance(5, eU, this.reuseWalker))
      }
      getCompositionContext(UU) {
        let jU = [],
          eU = null;
        for (let nU = UU.parentNode;; nU = nU.parentNode) {
          let UU = Ae.get(nU);
          if (nU == this.view.contentDOM) break;
          UU instanceof te ? jU.push(UU) : (null === UU || void 0 === UU ? void 0 : UU.isLine()) ? eU = UU : UU instanceof ae || ("DIV" != nU.nodeName || eU || nU == this.view.contentDOM ? eU || jU.push(te.of(new rU({
            tagName: nU.nodeName.toLowerCase(),
            attributes: oU(nU)
          }), nU)) : eU = new ze(nU, Ze))
        }
        return {
          line: eU,
          marks: jU
        }
      }
    }

    function Be(UU, jU) {
      let eU = UU => {
        for (let nU of UU.children)
          if ((jU ? nU.isText() : nU.length) || eU(nU)) return !0;
        return !1
      };
      return eU(UU)
    }
    const Ze = {
      class: "cm-line"
    };

    function re(UU) {
      let jU = Ae.get(UU);
      return jU && jU.setDOM(UU.cloneNode()), UU
    }
    class Ye extends EU {
      constructor(UU) {
        super(), this.tag = UU
      }
      eq(UU) {
        return UU.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(UU) {
        return UU.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    Ye.inline = new Ye("span"), Ye.block = new Ye("div");
    const Ie = new class extends EU {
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
    class Ge {
      constructor(UU) {
        this.view = UU, this.ZF = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = ZU.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new We(UU, UU.contentDOM), this.updateInner([new we(0, 0, 0, UU.state.doc.length)], null)
      }
      update(UU) {
        var jU;
        let eU = UU.changedRanges;
        this.minWidth > 0 && eU.length && (eU.every((UU => {
          let {
            fromA: jU,
            toA: eU
          } = UU;
          return eU < this.minWidthFrom || jU > this.minWidthTo
        })) ? (this.minWidthFrom = UU.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = UU.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(UU);
        let FU = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (jU = this.domChanged) || void 0 === jU ? void 0 : jU.newSel) ? FU = this.domChanged.newSel.head : function(UU, jU) {
          let eU = !1;
          jU && UU.iterChangedRanges(((UU, nU) => {
            UU < jU.to && nU > jU.from && (eU = !0)
          }));
          return eU
        }(UU.changes, this.hasComposition) || UU.selectionSet || (FU = UU.state.selection.main.head));
        let OU = FU > -1 ? function(UU, jU, eU) {
          let nU = Ve(UU, eU);
          if (!nU) return null;
          let {
            node: FU,
            from: OU,
            to: pU
          } = nU, KU = FU.nodeValue;
          if (/[\n\r]/.test(KU)) return null;
          if (UU.state.doc.sliceString(nU.from, nU.to) != KU) return null;
          let TU = jU.invertedDesc;
          return {
            range: new we(TU.mapPos(OU), TU.mapPos(pU), OU, pU),
            text: FU
          }
        }(this.view, UU.changes, FU) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: jU,
            to: nU
          } = this.hasComposition;
          eU = new we(jU, nU, UU.changes.mapPos(jU, -1), UU.changes.mapPos(nU, 1)).addToSet(eU.slice())
        }
        this.hasComposition = OU ? {
          from: OU.range.fromB,
          to: OU.range.toB
        } : null, (LU.ie || LU.chrome) && !OU && UU && UU.state.doc.lines != UU.startState.doc.lines && (this.forceSelection = !0);
        let pU = this.ZF,
          KU = this.blockWrappers;
        this.updateDeco();
        let TU = function(UU, jU, eU) {
          let FU = new ye;
          return nU.y.compare(UU, jU, eU, FU), FU.changes
        }(pU, this.ZF, UU.changes);
        TU.length && (eU = we.extendWithRanges(eU, TU));
        let wU = function(UU, jU, eU) {
          let FU = new ie;
          return nU.y.compare(UU, jU, eU, FU), FU.changes
        }(KU, this.blockWrappers, UU.changes);
        return wU.length && (eU = we.extendWithRanges(eU, wU)), OU && !eU.some((UU => UU.fromA <= OU.range.fromA && UU.toA >= OU.range.toA)) && (eU = OU.range.addToSet(eU.slice())), !(2 & this.tile.flags && 0 == eU.length) && (this.updateInner(eU, OU), UU.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(UU, jU) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: eU
        } = this.view;
        eU.ignore((() => {
          if (jU || UU.length) {
            let eU = this.tile,
              nU = new Ee(this.view, eU, this.blockWrappers, this.ZF, this.dynamicDecorationMap);
            jU && Ae.get(jU.text) && nU.cache.reused.set(Ae.get(jU.text), 2), this.tile = nU.run(UU, jU), he(eU, nU.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let nU = LU.chrome || LU.ios ? {
            node: eU.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(nU), !nU || !nU.written && eU.selectionRange.focusNode == nU.node && this.tile.dom.contains(nU.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let nU = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let FU of this.tile.children) FU.isWidget() && FU.widget instanceof ge && nU.push(FU.dom);
        eU.updateGaps(nU)
      }
      updateEditContextFormatting(UU) {
        this.editContextFormatting = this.editContextFormatting.map(UU.changes);
        for (let jU of UU.transactions)
          for (let UU of jU.effects) UU.is(mj) && (this.editContextFormatting = UU.value)
      }
      updateSelection() {
        let UU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: jU
        } = this.tile, eU = this.view.root.activeElement, nU = eU == jU, FU = !nU && !(this.view.state.facet(sj) || jU.tabIndex > -1) && gU(jU, this.view.observer.selectionRange) && !(eU && jU.contains(eU));
        if (!(nU || UU || FU)) return;
        let OU = this.forceSelection;
        this.forceSelection = !1;
        let pU, KU, TU = this.view.state.selection.main;
        if (TU.empty ? KU = pU = this.inlineDOMNearPos(TU.anchor, TU.assoc || 1) : (KU = this.inlineDOMNearPos(TU.head, TU.head == TU.from ? 1 : -1), pU = this.inlineDOMNearPos(TU.anchor, TU.anchor == TU.from ? 1 : -1)), LU.gecko && TU.empty && !this.hasComposition && (1 == (wU = pU).node.nodeType && wU.node.firstChild && (0 == wU.offset || "false" == wU.node.childNodes[wU.offset - 1].contentEditable) && (wU.offset == wU.node.childNodes.length || "false" == wU.node.childNodes[wU.offset].contentEditable))) {
          let UU = document.createTextNode("");
          this.view.observer.ignore((() => pU.node.insertBefore(UU, pU.node.childNodes[pU.offset] || null))), pU = KU = new Tj(UU, 0), OU = !0
        }
        var wU;
        let qU = this.view.observer.selectionRange;
        !OU && qU.focusNode && (CU(pU.node, pU.offset, qU.anchorNode, qU.anchorOffset) && CU(KU.node, KU.offset, qU.focusNode, qU.focusOffset) || this.suppressWidgetCursorChange(qU, TU)) || (this.view.observer.ignore((() => {
          LU.android && LU.chrome && jU.contains(qU.focusNode) && function(UU, jU) {
            for (let eU = UU; eU && eU != jU; eU = eU.assignedSlot || eU.parentNode)
              if (1 == eU.nodeType && "false" == eU.contentEditable) return !0;
            return !1
          }(qU.focusNode, jU) && (jU.blur(), jU.focus({
            preventScroll: !0
          }));
          let UU = yU(this.view.root);
          if (UU)
            if (TU.empty) {
              if (LU.gecko) {
                let UU = (nU = pU.node, OU = pU.offset, 1 != nU.nodeType ? 0 : (OU && "false" == nU.childNodes[OU - 1].contentEditable ? 1 : 0) | (OU < nU.childNodes.length && "false" == nU.childNodes[OU].contentEditable ? 2 : 0));
                if (UU && 3 != UU) {
                  let jU = (1 == UU ? pj : Kj)(pU.node, pU.offset);
                  jU && (pU = new Tj(jU.node, jU.offset))
                }
              }
              UU.collapse(pU.node, pU.offset), null != TU.bidiLevel && void 0 !== UU.caretBidiLevel && (UU.caretBidiLevel = TU.bidiLevel)
            } else if (UU.extend) {
            UU.collapse(pU.node, pU.offset);
            try {
              UU.extend(KU.node, KU.offset)
            } catch (wU) {}
          } else {
            let jU = document.createRange();
            TU.anchor > TU.head && ([pU, KU] = [KU, pU]), jU.setEnd(KU.node, KU.offset), jU.setStart(pU.node, pU.offset), UU.removeAllRanges(), UU.addRange(jU)
          } else;
          var nU, OU;
          FU && this.view.root.activeElement == jU && (jU.blur(), eU && eU.focus())
        })), this.view.observer.setSelectionRange(pU, KU)), this.impreciseAnchor = pU.precise ? null : new Tj(qU.anchorNode, qU.anchorOffset), this.impreciseHead = KU.precise ? null : new Tj(qU.focusNode, qU.focusOffset)
      }
      suppressWidgetCursorChange(UU, jU) {
        return this.hasComposition && jU.empty && CU(UU.focusNode, UU.focusOffset, UU.anchorNode, UU.anchorOffset) && this.posFromDOM(UU.focusNode, UU.focusOffset) == jU.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: UU
        } = this, jU = UU.state.selection.main, eU = yU(UU.root), {
          anchorNode: nU,
          anchorOffset: FU
        } = UU.observer.selectionRange;
        if (!eU || !jU.empty || !jU.assoc || !eU.modify) return;
        let OU = this.lineAt(jU.head, jU.assoc);
        if (!OU) return;
        let pU = OU.posAtStart;
        if (jU.head == pU || jU.head == pU + OU.length) return;
        let KU = this.coordsAt(jU.head, -1),
          TU = this.coordsAt(jU.head, 1);
        if (!KU || !TU || KU.bottom > TU.top) return;
        let wU = this.domAtPos(jU.head + jU.assoc, jU.assoc);
        eU.collapse(wU.node, wU.offset), eU.modify("move", jU.assoc < 0 ? "forward" : "backward", "lineboundary"), UU.observer.readSelectionRange();
        let qU = UU.observer.selectionRange;
        UU.docView.posFromDOM(qU.anchorNode, qU.anchorOffset) != jU.from && eU.collapse(nU, FU)
      }
      posFromDOM(UU, jU) {
        let eU = this.tile.nearest(UU);
        if (!eU) return 2 & this.tile.dom.compareDocumentPosition(UU) ? 0 : this.view.state.doc.length;
        let nU = eU.posAtStart;
        if (!eU.isComposite()) return eU.isText() ? UU == eU.dom ? nU + jU : nU + (jU ? eU.length : 0) : nU;
        {
          let FU;
          if (UU == eU.dom) FU = eU.dom.childNodes[jU];
          else {
            let nU = 0 == bU(UU) ? 0 : 0 == jU ? -1 : 1;
            for (;;) {
              let jU = UU.parentNode;
              if (jU == eU.dom) break;
              0 == nU && jU.firstChild != jU.lastChild && (nU = UU == jU.firstChild ? -1 : 1), UU = jU
            }
            FU = nU < 0 ? UU : UU.nextSibling
          }
          if (FU == eU.dom.firstChild) return nU;
          for (; FU && !Ae.get(FU);) FU = FU.nextSibling;
          if (!FU) return nU + eU.length;
          for (let UU = 0, jU = nU;; UU++) {
            let nU = eU.children[UU];
            if (nU.dom == FU) return jU;
            jU += nU.length + nU.breakAfter
          }
        }
      }
      domAtPos(UU, jU) {
        let {
          tile: eU,
          offset: nU
        } = this.tile.resolveBlock(UU, jU);
        return eU.isWidget() ? eU.domPosFor(UU, jU) : eU.domIn(nU, jU)
      }
      inlineDOMNearPos(UU, jU) {
        let eU, nU, FU = -1,
          OU = !1,
          pU = -1,
          KU = !1;
        return this.tile.blockTiles(((jU, TU) => {
          if (jU.isWidget()) {
            if (32 & jU.flags && TU >= UU) return !0;
            16 & jU.flags && (OU = !0)
          } else {
            let wU = TU + jU.length;
            if (TU <= UU && (eU = jU, FU = UU - TU, OU = wU < UU), wU >= UU && !nU && (nU = jU, pU = UU - TU, KU = TU > UU), TU > UU && nU) return !0
          }
        })), eU || nU ? (OU && nU ? eU = null : KU && eU && (nU = null), eU && jU < 0 || !nU ? eU.domIn(FU, jU) : nU.domIn(pU, jU)) : this.domAtPos(UU, jU)
      }
      coordsAt(UU, jU) {
        let {
          tile: eU,
          offset: nU
        } = this.tile.resolveBlock(UU, jU);
        return eU.isWidget() ? eU.widget instanceof ge ? null : eU.coordsInWidget(nU, jU, !0) : eU.coordsIn(nU, jU)
      }
      lineAt(UU, jU) {
        let {
          tile: eU
        } = this.tile.resolveBlock(UU, jU);
        return eU.isLine() ? eU : null
      }
      coordsForChar(UU) {
        let {
          tile: jU,
          offset: eU
        } = this.tile.resolveBlock(UU, 1);
        if (!jU.isLine()) return null;
        return function UU(jU, eU) {
          if (jU.isComposite())
            for (let nU of jU.children) {
              if (nU.length >= eU) {
                let jU = UU(nU, eU);
                if (jU) return jU
              }
              if ((eU -= nU.length) < 0) break
            } else if (jU.isText() && eU < jU.length) {
              let UU = (0, nU.V)(jU.text, eU);
              if (UU == eU) return null;
              let FU = nj(jU.dom, eU, UU).getClientRects();
              for (let jU = 0; jU < FU.length; jU++) {
                let UU = FU[jU];
                if (jU == FU.length - 1 || UU.top < UU.bottom && UU.left < UU.right) return UU
              }
            } return null
        }(jU, eU)
      }
      measureVisibleLineHeights(UU) {
        let jU = [],
          {
            from: eU,
            to: nU
          } = UU,
          FU = this.view.contentDOM.clientWidth,
          OU = FU > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          pU = -1,
          KU = this.view.textDirection == wj.LTR,
          TU = 0,
          wU = (UU, qU, uU) => {
            for (let AU = 0; AU < UU.children.length && !(qU > nU); AU++) {
              let nU = UU.children[AU],
                lU = qU + nU.length,
                JU = nU.dom.getBoundingClientRect(),
                {
                  height: WU
                } = JU;
              if (uU && !AU && (TU += JU.top - uU.top), nU instanceof ae) lU > eU && wU(nU, qU, JU);
              else if (qU >= eU && (TU > 0 && jU.push(-TU), jU.push(WU + TU), TU = 0, OU)) {
                let UU = nU.dom.lastChild,
                  jU = UU ? QU(UU) : [];
                if (jU.length) {
                  let UU = jU[jU.length - 1],
                    eU = KU ? UU.right - JU.left : JU.right - UU.left;
                  eU > pU && (pU = eU, this.minWidth = FU, this.minWidthFrom = qU, this.minWidthTo = lU)
                }
              }
              uU && AU == UU.children.length - 1 && (TU += uU.bottom - JU.bottom), qU = lU + nU.breakAfter
            }
          };
        return wU(this.tile, 0, null), jU
      }
      textDirectionAt(UU) {
        let {
          tile: jU
        } = this.tile.resolveBlock(UU, 1);
        return "rtl" == getComputedStyle(jU.dom).direction ? wj.RTL : wj.LTR
      }
      measureTextSize() {
        let UU = this.tile.blockTiles((UU => {
          if (UU.isLine() && UU.children.length && UU.length <= 20) {
            let jU, eU = 0;
            for (let nU of UU.children) {
              if (!nU.isText() || /[^ -~]/.test(nU.text)) return;
              let UU = QU(nU.dom);
              if (1 != UU.length) return;
              eU += UU[0].width, jU = UU[0].height
            }
            if (eU) return {
              lineHeight: UU.dom.getBoundingClientRect().height,
              charWidth: eU / UU.length,
              textHeight: jU
            }
          }
        }));
        if (UU) return UU;
        let jU, eU, nU, FU = document.createElement("div");
        return FU.className = "cm-line", FU.style.width = "99999px", FU.style.position = "absolute", FU.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(FU);
          let UU = QU(FU.firstChild)[0];
          jU = FU.getBoundingClientRect().height, eU = UU && UU.width ? UU.width / 27 : 7, nU = UU && UU.height ? UU.height : jU, FU.remove()
        })), {
          lineHeight: jU,
          charWidth: eU,
          textHeight: nU
        }
      }
      computeBlockGapDeco() {
        let UU = [],
          jU = this.view.viewState;
        for (let eU = 0, nU = 0;; nU++) {
          let FU = nU == jU.viewports.length ? null : jU.viewports[nU],
            OU = FU ? FU.from - 1 : this.view.state.doc.length;
          if (OU > eU) {
            let nU = (jU.lineBlockAt(OU).bottom - jU.lineBlockAt(eU).top) / this.view.scaleY;
            UU.push(ZU.replace({
              widget: new ge(nU),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(eU, OU))
          }
          if (!FU) break;
          eU = FU.to + 1
        }
        return ZU.set(UU)
      }
      updateDeco() {
        let UU = 1,
          jU = this.view.state.facet(Ue).map((jU => (this.dynamicDecorationMap[UU++] = "function" == typeof jU) ? jU(this.view) : jU)),
          eU = !1,
          FU = this.view.state.facet(ee).map(((UU, jU) => {
            let nU = "function" == typeof UU;
            return nU && (eU = !0), nU ? UU(this.view) : UU
          }));
        for (FU.length && (this.dynamicDecorationMap[UU++] = eU, jU.push(nU.y.join(FU))), this.ZF = [this.editContextFormatting, ...jU, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; UU < this.ZF.length;) this.dynamicDecorationMap[UU++] = !1;
        this.blockWrappers = this.view.state.facet(je).map((UU => "function" == typeof UU ? UU(this.view) : UU))
      }
      scrollIntoView(UU) {
        var jU;
        if (UU.isSnapshot) {
          let jU = this.view.viewState.lineBlockAt(UU.range.head);
          return this.view.scrollDOM.scrollTop = jU.top - UU.yMargin, void(this.view.scrollDOM.scrollLeft = UU.xMargin)
        }
        for (let qU of this.view.state.facet(gj)) try {
          if (qU(this.view, UU.range, UU)) return !0
        } catch (wU) {
          kj(this.view.state, wU, "scroll handler")
        }
        let eU, {
            range: nU
          } = UU,
          FU = this.coordsAt(nU.head, null !== (jU = nU.assoc) && void 0 !== jU ? jU : nU.empty ? 0 : nU.head > nU.anchor ? -1 : 1);
        if (!FU) return;
        !nU.empty && (eU = this.coordsAt(nU.anchor, nU.anchor > nU.head ? -1 : 1)) && (FU = {
          left: Math.min(FU.left, eU.left),
          top: Math.min(FU.top, eU.top),
          right: Math.max(FU.right, eU.right),
          bottom: Math.max(FU.bottom, eU.bottom)
        });
        let OU = Ke(this.view),
          pU = {
            left: FU.left - OU.left,
            top: FU.top - OU.top,
            right: FU.right + OU.right,
            bottom: FU.bottom + OU.bottom
          },
          {
            offsetWidth: KU,
            offsetHeight: TU
          } = this.view.scrollDOM;
        if (function(UU, jU, eU, nU, FU, OU, pU, KU) {
            let TU = UU.ownerDocument,
              wU = TU.defaultView || window;
            for (let qU = UU, uU = !1; qU && !uU;)
              if (1 == qU.nodeType) {
                let UU, AU = qU == TU.body,
                  lU = 1,
                  JU = 1;
                if (AU) UU = xU(wU);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(qU).position) && (uU = !0), qU.scrollHeight <= qU.clientHeight && qU.scrollWidth <= qU.clientWidth) {
                    qU = qU.assignedSlot || qU.parentNode;
                    continue
                  }
                  let jU = qU.getBoundingClientRect();
                  ({
                    scaleX: lU,
                    scaleY: JU
                  } = vU(qU, jU)), UU = {
                    left: jU.left,
                    right: jU.left + qU.clientWidth * lU,
                    top: jU.top,
                    bottom: jU.top + qU.clientHeight * JU
                  }
                }
                let WU = 0,
                  aU = 0;
                if ("nearest" == FU) jU.top < UU.top + pU ? (aU = jU.top - (UU.top + pU), eU > 0 && jU.bottom > UU.bottom + aU && (aU = jU.bottom - UU.bottom + pU)) : jU.bottom > UU.bottom - pU && (aU = jU.bottom - UU.bottom + pU, eU < 0 && jU.top - aU < UU.top && (aU = jU.top - (UU.top + pU)));
                else {
                  let nU = jU.bottom - jU.top,
                    OU = UU.bottom - UU.top;
                  aU = ("center" == FU && nU <= OU ? jU.top + nU / 2 - OU / 2 : "start" == FU || "center" == FU && eU < 0 ? jU.top - pU : jU.bottom - OU + pU) - UU.top
                }
                if ("nearest" == nU ? jU.left < UU.left + OU ? (WU = jU.left - (UU.left + OU), eU > 0 && jU.right > UU.right + WU && (WU = jU.right - UU.right + OU)) : jU.right > UU.right - OU && (WU = jU.right - UU.right + OU, eU < 0 && jU.left < UU.left + WU && (WU = jU.left - (UU.left + OU))) : WU = ("center" == nU ? jU.left + (jU.right - jU.left) / 2 - (UU.right - UU.left) / 2 : "start" == nU == KU ? jU.left - OU : jU.right - (UU.right - UU.left) + OU) - UU.left, WU || aU)
                  if (AU) wU.scrollBy(WU, aU);
                  else {
                    let UU = 0,
                      eU = 0;
                    if (aU) {
                      let UU = qU.scrollTop;
                      qU.scrollTop += aU / JU, eU = (qU.scrollTop - UU) * JU
                    }
                    if (WU) {
                      let jU = qU.scrollLeft;
                      qU.scrollLeft += WU / lU, UU = (qU.scrollLeft - jU) * lU
                    }
                    jU = {
                      left: jU.left - UU,
                      top: jU.top - eU,
                      right: jU.right - UU,
                      bottom: jU.bottom - eU
                    }, UU && Math.abs(UU - WU) < 1 && (nU = "nearest"), eU && Math.abs(eU - aU) < 1 && (FU = "nearest")
                  } if (AU) break;
                (jU.top < UU.top || jU.bottom > UU.bottom || jU.left < UU.left || jU.right > UU.right) && (jU = {
                  left: Math.max(jU.left, UU.left),
                  right: Math.min(jU.right, UU.right),
                  top: Math.max(jU.top, UU.top),
                  bottom: Math.min(jU.bottom, UU.bottom)
                }), qU = qU.assignedSlot || qU.parentNode
              } else {
                if (11 != qU.nodeType) break;
                qU = qU.host
              }
          }(this.view.scrollDOM, pU, nU.head < nU.anchor ? -1 : 1, UU.x, UU.y, Math.max(Math.min(UU.xMargin, KU), -KU), Math.max(Math.min(UU.yMargin, TU), -TU), this.view.textDirection == wj.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (FU.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || FU.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let UU = this.view.docView.lineAt(nU.head, 1);
          UU && UU.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(UU) {
        let jU = UU => UU.isWidget() || UU.children.some(jU);
        return jU(this.tile.resolveBlock(UU, 1).tile)
      }
      destroy() {
        he(this.tile)
      }
    }

    function he(UU, jU) {
      let eU = null === jU || void 0 === jU ? void 0 : jU.get(UU);
      if (1 != eU) {
        null == eU && UU.destroy();
        for (let eU of UU.children) he(eU, jU)
      }
    }

    function Ve(UU, jU) {
      let eU = UU.observer.selectionRange;
      if (!eU.focusNode) return null;
      let nU = pj(eU.focusNode, eU.focusOffset),
        FU = Kj(eU.focusNode, eU.focusOffset),
        OU = nU || FU;
      if (FU && nU && FU.node != nU.node) {
        let jU = Ae.get(FU.node);
        if (!jU || jU.isText() && jU.text != FU.node.nodeValue) OU = FU;
        else if (UU.docView.lastCompositionAfterCursor) {
          let UU = Ae.get(nU.node);
          !UU || UU.isText() && UU.text != nU.node.nodeValue || (OU = FU)
        }
      }
      if (UU.docView.lastCompositionAfterCursor = OU != nU, !OU) return null;
      let pU = jU - OU.offset;
      return {
        from: pU,
        to: pU + OU.node.nodeValue.length,
        node: OU.node
      }
    }
    let ye = class {
      constructor() {
        this.changes = []
      }
      compareRange(UU, jU) {
        hU(UU, jU, this.changes)
      }
      comparePoint(UU, jU) {
        hU(UU, jU, this.changes)
      }
      boundChange(UU) {
        hU(UU, UU, this.changes)
      }
    };
    class ie {
      constructor() {
        this.changes = []
      }
      compareRange(UU, jU) {
        hU(UU, jU, this.changes)
      }
      comparePoint() {}
      boundChange(UU) {
        hU(UU, UU, this.changes)
      }
    }
    class ge extends EU {
      constructor(UU) {
        super(), this.height = UU
      }
      toDOM() {
        let UU = document.createElement("div");
        return UU.className = "cm-gap", this.updateDOM(UU), UU
      }
      eq(UU) {
        return UU.height == this.height
      }
      updateDOM(UU) {
        return UU.style.height = this.height + "px", !0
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

    function Qe(UU, jU, eU) {
      let nU = UU.lineBlockAt(jU);
      if (Array.isArray(nU.type)) {
        let UU;
        for (let FU of nU.type) {
          if (FU.from > jU) break;
          if (!(FU.to < jU)) {
            if (FU.from < jU && FU.to > jU) return FU;
            UU && (FU.type != BU.Text || UU.type == FU.type && !(eU < 0 ? FU.from < jU : FU.to > jU)) || (UU = FU)
          }
        }
        return UU || nU
      }
      return nU
    }

    function Ce(UU, jU, eU, nU) {
      let FU = UU.state.doc.lineAt(jU.head),
        OU = UU.bidiSpans(FU),
        pU = UU.textDirectionAt(FU.from);
      for (let KU = jU, TU = null;;) {
        let jU = Xj(FU, OU, pU, KU, eU),
          wU = Nj;
        if (!jU) {
          if (FU.number == (eU ? UU.state.doc.lines : 1)) return KU;
          wU = "\n", FU = UU.state.doc.line(FU.number + (eU ? 1 : -1)), OU = UU.bidiSpans(FU), jU = UU.visualLineSide(FU, !eU)
        }
        if (TU) {
          if (!TU(wU)) return KU
        } else {
          if (!nU) return jU;
          TU = nU(wU)
        }
        KU = jU
      }
    }

    function me(UU, jU, eU) {
      for (;;) {
        let nU = 0;
        for (let FU of UU) FU.between(jU - 1, jU + 1, ((UU, FU, OU) => {
          if (jU > UU && jU < FU) {
            let OU = nU || eU || (jU - UU < FU - jU ? -1 : 1);
            jU = OU < 0 ? UU : FU, nU = OU
          }
        }));
        if (!nU) return jU
      }
    }

    function ke(UU, jU) {
      let eU = null;
      for (let FU = 0; FU < jU.pA.length; FU++) {
        let OU = jU.pA[FU],
          pU = null;
        if (OU.empty) {
          let jU = me(UU, OU.from, 0);
          jU != OU.from && (pU = nU.l.cursor(jU, -1))
        } else {
          let jU = me(UU, OU.from, -1),
            eU = me(UU, OU.to, 1);
          jU == OU.from && eU == OU.to || (pU = nU.l.range(OU.from == OU.anchor ? jU : eU, OU.from == OU.head ? jU : eU))
        }
        pU && (eU || (eU = jU.pA.slice()), eU[FU] = pU)
      }
      return eU ? nU.l.create(eU, jU.mainIndex) : jU
    }

    function se(UU, jU, eU) {
      let FU = me(UU.state.facet(ne).map((jU => jU(UU))), eU.from, jU.head > eU.from ? -1 : 1);
      return FU == eU.from ? eU : nU.l.cursor(FU, FU < eU.from ? 1 : -1)
    }
    class be {
      constructor(UU, jU) {
        this.pos = UU, this.assoc = jU
      }
    }

    function Me(UU, jU, eU, FU) {
      let OU, pU = UU.contentDOM.getBoundingClientRect(),
        KU = pU.top + UU.viewState.paddingTop,
        {
          x: TU,
          y: wU
        } = jU,
        qU = wU - KU;
      for (;;) {
        if (qU < 0) return new be(0, 1);
        if (qU > UU.viewState.docHeight) return new be(UU.state.doc.length, -1);
        if (OU = UU.elementAtHeight(qU), null == FU) break;
        if (OU.type == BU.Text) {
          if (FU < 0 ? OU.to < UU.viewport.from : OU.from > UU.viewport.to) break;
          let jU = UU.docView.coordsAt(FU < 0 ? OU.from : OU.to, FU > 0 ? -1 : 1);
          if (jU && (FU < 0 ? jU.top <= qU + KU : jU.bottom >= qU + KU)) break
        }
        let jU = UU.viewState.heightOracle.textHeight / 2;
        qU = FU > 0 ? OU.bottom + jU : OU.top - jU
      }
      if (UU.viewport.from >= OU.to || UU.viewport.to <= OU.from) {
        if (eU) return null;
        if (OU.type == BU.Text) {
          let jU = function(UU, jU, eU, FU, OU) {
            let pU = Math.round((FU - jU.left) * UU.defaultCharacterWidth);
            if (UU.lineWrapping && eU.height > 1.5 * UU.defaultLineHeight) {
              let jU = UU.viewState.heightOracle.textHeight;
              pU += Math.floor((OU - eU.top - .5 * (UU.defaultLineHeight - jU)) / jU) * UU.viewState.heightOracle.lineLength
            }
            let KU = UU.state.sliceDoc(eU.from, eU.to);
            return eU.from + (0, nU.Y)(KU, pU, UU.state.tabSize)
          }(UU, pU, OU, TU, wU);
          return new be(jU, jU == OU.from ? 1 : -1)
        }
      }
      if (OU.type != BU.Text) return qU < (OU.top + OU.bottom) / 2 ? new be(OU.from, 1) : new be(OU.to, -1);
      let uU = UU.docView.lineAt(OU.from, 2);
      return uU && uU.length == OU.length || (uU = UU.docView.lineAt(OU.from, -2)), new xe(UU, TU, wU, UU.textDirectionAt(OU.from)).scanTile(uU, OU.from)
    }
    class xe {
      constructor(UU, jU, eU, nU) {
        this.view = UU, this.x = jU, this.y = eU, this.baseDir = nU, this.line = null, this.spans = null
      }
      bidiSpansAt(UU) {
        return (!this.line || this.line.from > UU || this.line.to < UU) && (this.line = this.view.state.doc.lineAt(UU), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(UU, jU) {
        let {
          line: eU,
          spans: nU
        } = this.bidiSpansAt(UU);
        return nU[tj.find(nU, UU - eU.from, -1, jU)].level == this.baseDir
      }
      dirAt(UU, jU) {
        let {
          line: eU,
          spans: nU
        } = this.bidiSpansAt(UU);
        return nU[tj.find(nU, UU - eU.from, -1, jU)].dir
      }
      bidiIn(UU, jU) {
        let {
          spans: eU,
          line: nU
        } = this.bidiSpansAt(UU);
        return eU.length > 1 || eU.length && (eU[0].level != this.baseDir || eU[0].to + nU.from < jU)
      }
      scan(UU, jU) {
        let eU, nU, FU, OU = 0,
          pU = UU.length - 1,
          KU = new Set,
          TU = this.bidiIn(UU[0], UU[pU]),
          wU = -1,
          qU = 1e9;
        UU: for (; OU < pU;) {
          let uU = pU - OU,
            AU = OU + pU >> 1;
          jU: if (KU.has(AU)) {
            let UU = OU + Math.floor(Math.random() * uU);
            for (let jU = 0; jU < uU; jU++) {
              if (!KU.has(UU)) {
                AU = UU;
                break jU
              }
              UU++, UU == pU && (UU = OU)
            }
            break UU
          } KU.add(AU);
          let lU = jU(AU);
          if (lU)
            for (let jU = 0; jU < lU.length; jU++) {
              let KU = lU[jU],
                uU = 0;
              if (!(0 == KU.width && lU.length > 1)) {
                if (KU.bottom < this.y)(!eU || eU.bottom < KU.bottom) && (eU = KU), uU = 1;
                else if (KU.top > this.y)(!nU || nU.top > KU.top) && (nU = KU), uU = -1;
                else {
                  let UU = KU.left > this.x ? this.x - KU.left : KU.right < this.x ? this.x - KU.right : 0,
                    jU = Math.abs(UU);
                  jU < qU && (wU = AU, qU = jU, FU = KU), UU && (uU = UU < 0 == (this.baseDir == wj.LTR) ? -1 : 1)
                } - 1 != uU || TU && !this.baseDirAt(UU[AU], 1) ? 1 != uU || TU && !this.baseDirAt(UU[AU + 1], -1) || (OU = AU + 1) : pU = AU
              }
            }
        }
        if (!FU) {
          let FU = eU && (!nU || this.y - eU.bottom < nU.top - this.y) ? eU : nU;
          return this.y = (FU.top + FU.bottom) / 2, this.scan(UU, jU)
        }
        if (qU) {
          if (eU && eU.bottom > FU.top) return this.y = eU.bottom - 1, this.scan(UU, jU);
          if (nU && nU.top < FU.bottom) return this.y = nU.top + 1, this.scan(UU, jU)
        }
        let uU = (TU ? this.dirAt(UU[wU], 1) : this.baseDir) == wj.LTR;
        return {
          i: wU,
          after: this.x > (FU.left + FU.right) / 2 == uU
        }
      }
      scanText(UU, jU) {
        let eU = [];
        for (let OU = 0; OU < UU.length; OU = (0, nU.V)(UU.text, OU)) eU.push(jU + OU);
        eU.push(jU + UU.length);
        let FU = this.scan(eU, (nU => {
          let FU = eU[nU] - jU,
            OU = eU[nU + 1] - jU;
          return nj(UU.dom, FU, OU).getClientRects()
        }));
        return FU.after ? new be(eU[FU.i + 1], -1) : new be(eU[FU.i], 1)
      }
      scanTile(UU, jU) {
        if (!UU.length) return new be(jU, 1);
        if (1 == UU.children.length) {
          let eU = UU.children[0];
          if (eU.isText()) return this.scanText(eU, jU);
          if (eU.isComposite()) return this.scanTile(eU, jU)
        }
        let eU = [jU];
        for (let pU = 0, KU = jU; pU < UU.children.length; pU++) eU.push(KU += UU.children[pU].length);
        let nU = this.scan(eU, (jU => {
            let eU = UU.children[jU];
            return 48 & eU.flags ? null : (1 == eU.dom.nodeType ? eU.dom : nj(eU.dom, 0, eU.length)).getClientRects()
          })),
          FU = UU.children[nU.i],
          OU = eU[nU.i];
        return FU.isText() ? this.scanText(FU, OU) : FU.isComposite() ? this.scanTile(FU, OU) : nU.after ? new be(eU[nU.i + 1], -1) : new be(OU, 1)
      }
    }
    const ve = "\uffff";
    class Pe {
      constructor(UU, jU) {
        this.points = UU, this.view = jU, this.text = "", this.lineSeparator = jU.state.facet(nU.n.lineSeparator)
      }
      append(UU) {
        this.text += UU
      }
      lineBreak() {
        this.text += ve
      }
      readRange(UU, jU) {
        if (!UU) return this;
        let eU = UU.parentNode;
        for (let nU = UU;;) {
          this.findPointBefore(eU, nU);
          let UU = this.text.length;
          this.readNode(nU);
          let FU = Ae.get(nU),
            OU = nU.nextSibling;
          if (OU == jU) {
            (null === FU || void 0 === FU ? void 0 : FU.breakAfter) && !OU && eU != this.view.contentDOM && this.lineBreak();
            break
          }
          let pU = Ae.get(OU);
          (FU && pU ? FU.breakAfter : (FU ? FU.breakAfter : kU(nU)) || kU(OU) && ("BR" != nU.nodeName || (null === FU || void 0 === FU ? void 0 : FU.isWidget())) && this.text.length > UU) && !Un(OU, jU) && this.lineBreak(), nU = OU
        }
        return this.findPointBefore(eU, jU), this
      }
      readTextNode(UU) {
        let jU = UU.nodeValue;
        for (let eU of this.points) eU.node == UU && (eU.pos = this.text.length + Math.min(eU.offset, jU.length));
        for (let eU = 0, nU = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let FU, OU = -1,
            pU = 1;
          if (this.lineSeparator ? (OU = jU.indexOf(this.lineSeparator, eU), pU = this.lineSeparator.length) : (FU = nU.exec(jU)) && (OU = FU.index, pU = FU[0].length), this.append(jU.slice(eU, OU < 0 ? jU.length : OU)), OU < 0) break;
          if (this.lineBreak(), pU > 1)
            for (let jU of this.points) jU.node == UU && jU.pos > this.text.length && (jU.pos -= pU - 1);
          eU = OU + pU
        }
      }
      readNode(UU) {
        let jU = Ae.get(UU),
          eU = jU && jU.overrideDOMText;
        if (null != eU) {
          this.findPointInside(UU, eU.length);
          for (let UU = eU.iter(); !UU.next().done;) UU.lineBreak ? this.lineBreak() : this.append(UU.value)
        } else 3 == UU.nodeType ? this.readTextNode(UU) : "BR" == UU.nodeName ? UU.nextSibling && this.lineBreak() : 1 == UU.nodeType && this.readRange(UU.firstChild, null)
      }
      findPointBefore(UU, jU) {
        for (let eU of this.points) eU.node == UU && UU.childNodes[eU.offset] == jU && (eU.pos = this.text.length)
      }
      findPointInside(UU, jU) {
        for (let eU of this.points)(3 == UU.nodeType ? eU.node == UU : UU.contains(eU.node)) && (eU.pos = this.text.length + (de(UU, eU.node, eU.offset) ? jU : 0))
      }
    }

    function de(UU, jU, eU) {
      for (;;) {
        if (!jU || eU < bU(jU)) return !1;
        if (jU == UU) return !0;
        eU = mU(jU) + 1, jU = jU.parentNode
      }
    }

    function Un(UU, jU) {
      let eU;
      for (; UU != jU && UU; UU = UU.nextSibling) {
        let jU = Ae.get(UU);
        if (!(null === jU || void 0 === jU ? void 0 : jU.isWidget())) return !1;
        jU && (eU || (eU = [])).push(jU)
      }
      if (eU)
        for (let nU of eU) {
          let UU = nU.overrideDOMText;
          if (null === UU || void 0 === UU ? void 0 : UU.length) return !1
        }
      return !0
    }
    class jn {
      constructor(UU, jU) {
        this.node = UU, this.offset = jU, this.pos = -1
      }
    }
    class en {
      constructor(UU, jU, eU, FU) {
        this.typeOver = FU, this.bounds = null, this.text = "", this.domChanged = jU > -1;
        let {
          impreciseHead: OU,
          impreciseAnchor: pU
        } = UU.docView, KU = UU.state.selection;
        if (UU.state.readOnly && jU > -1) this.newSel = null;
        else if (jU > -1 && (this.bounds = nn(UU.docView.tile, jU, eU, 0))) {
          let jU = OU || pU ? [] : function(UU) {
              let jU = [];
              if (UU.root.activeElement != UU.contentDOM) return jU;
              let {
                anchorNode: eU,
                anchorOffset: nU,
                focusNode: FU,
                focusOffset: OU
              } = UU.observer.selectionRange;
              eU && (jU.push(new jn(eU, nU)), FU == eU && OU == nU || jU.push(new jn(FU, OU)));
              return jU
            }(UU),
            eU = new Pe(jU, UU);
          eU.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = eU.text, this.newSel = function(UU, jU) {
            if (0 == UU.length) return null;
            let eU = UU[0].pos,
              FU = 2 == UU.length ? UU[1].pos : eU;
            return eU > -1 && FU > -1 ? nU.l.single(eU + jU, FU + jU) : null
          }(jU, this.bounds.from)
        } else {
          let jU = UU.observer.selectionRange,
            eU = OU && OU.node == jU.focusNode && OU.offset == jU.focusOffset || !iU(UU.contentDOM, jU.focusNode) ? KU.main.head : UU.docView.posFromDOM(jU.focusNode, jU.focusOffset),
            FU = pU && pU.node == jU.anchorNode && pU.offset == jU.anchorOffset || !iU(UU.contentDOM, jU.anchorNode) ? KU.main.anchor : UU.docView.posFromDOM(jU.anchorNode, jU.anchorOffset),
            TU = UU.viewport;
          if ((LU.ios || LU.chrome) && KU.main.empty && eU != FU && (TU.from > 0 || TU.to < UU.state.doc.length)) {
            let jU = Math.min(eU, FU),
              nU = Math.max(eU, FU),
              OU = TU.from - jU,
              pU = TU.to - nU;
            0 != OU && 1 != OU && 0 != jU || 0 != pU && -1 != pU && nU != UU.state.doc.length || (eU = 0, FU = UU.state.doc.length)
          }
          if (UU.inputState.composing > -1 && KU.pA.length > 1) this.newSel = KU.replaceRange(nU.l.range(FU, eU));
          else if (UU.lineWrapping && FU == eU && (!KU.main.empty || KU.main.head != eU) && UU.inputState.lastTouchTime > Date.now() - 100) {
            let jU = UU.coordsAtPos(eU, -1),
              FU = 0;
            jU && (FU = UU.inputState.lastTouchY <= jU.bottom ? -1 : 1), this.newSel = nU.l.create([nU.l.cursor(eU, FU)])
          } else this.newSel = nU.l.single(FU, eU)
        }
      }
    }

    function nn(UU, jU, eU, nU) {
      if (UU.isComposite()) {
        let FU = -1,
          OU = -1,
          pU = -1,
          KU = -1;
        for (let TU = 0, wU = nU, qU = nU; TU < UU.children.length; TU++) {
          let nU = UU.children[TU],
            uU = wU + nU.length;
          if (wU < jU && uU > eU) return nn(nU, jU, eU, wU);
          if (uU >= jU && -1 == FU && (FU = TU, OU = wU), wU > eU && nU.dom.parentNode == UU.dom) {
            pU = TU, KU = qU;
            break
          }
          qU = uU, wU = uU + nU.breakAfter
        }
        return {
          from: OU,
          to: KU < 0 ? nU + UU.length : KU,
          startDOM: (FU ? UU.children[FU - 1].dom.nextSibling : null) || UU.dom.firstChild,
          endDOM: pU < UU.children.length && pU >= 0 ? UU.children[pU].dom : null
        }
      }
      return UU.isText() ? {
        from: nU,
        to: nU + UU.length,
        startDOM: UU.dom,
        endDOM: UU.dom.nextSibling
      } : null
    }

    function Fn(UU, jU) {
      let eU, {
          newSel: FU
        } = jU,
        {
          state: OU
        } = UU,
        pU = OU.selection.main,
        KU = UU.inputState.lastKeyTime > Date.now() - 100 ? UU.inputState.lastKeyCode : -1;
      if (jU.bounds) {
        let {
          from: UU,
          to: FU
        } = jU.bounds, TU = pU.from, wU = null;
        (8 === KU || LU.android && jU.text.length < FU - UU) && (TU = pU.to, wU = "end");
        let qU, uU, AU = OU.doc.sliceString(UU, FU, ve);
        !pU.empty && pU.from >= UU && pU.to <= FU && (jU.typeOver || AU != jU.text) && AU.slice(0, pU.from - UU) == jU.text.slice(0, pU.from - UU) && AU.slice(pU.to - UU) == jU.text.slice(qU = jU.text.length - (AU.length - (pU.to - UU))) ? eU = {
          from: pU.from,
          to: pU.to,
          insert: nU.F.of(jU.text.slice(pU.from - UU, qU).split(ve))
        } : (uU = pn(AU, jU.text, TU - UU, wU)) && (LU.chrome && 13 == KU && uU.toB == uU.from + 2 && jU.text.slice(uU.from, uU.toB) == ve + ve && uU.toB--, eU = {
          from: UU + uU.from,
          to: UU + uU.toA,
          insert: nU.F.of(jU.text.slice(uU.from, uU.toB).split(ve))
        })
      } else FU && (!UU.hasFocus && OU.facet(sj) || Kn(FU, pU)) && (FU = null);
      if (!eU && !FU) return !1;
      if ((LU.mac || LU.android) && eU && eU.from == eU.to && eU.from == pU.head - 1 && /^\. ?$/.test(eU.insert.toString()) && "off" == UU.contentDOM.getAttribute("autocorrect") ? (FU && 2 == eU.insert.length && (FU = nU.l.single(FU.main.anchor - 1, FU.main.head - 1)), eU = {
          from: eU.from,
          to: eU.to,
          insert: nU.F.of([eU.insert.toString().replace(".", " ")])
        }) : OU.doc.lineAt(pU.from).to < pU.to && UU.docView.lineHasWidget(pU.to) && UU.inputState.insertingTextAt > Date.now() - 50 ? eU = {
          from: pU.from,
          to: pU.to,
          insert: OU.toText(UU.inputState.insertingText)
        } : LU.chrome && eU && eU.from == eU.to && eU.from == pU.head && "\n " == eU.insert.toString() && UU.lineWrapping && (FU && (FU = nU.l.single(FU.main.anchor - 1, FU.main.head - 1)), eU = {
          from: pU.from,
          to: pU.to,
          insert: nU.F.of([" "])
        }), eU) return On(UU, eU, FU, KU);
      if (FU && !Kn(FU, pU)) {
        let jU = !1,
          eU = "select";
        return UU.inputState.lastSelectionTime > Date.now() - 50 && ("select" == UU.inputState.lastSelectionOrigin && (jU = !0), eU = UU.inputState.lastSelectionOrigin, "select.pointer" == eU && (FU = ke(OU.facet(ne).map((jU => jU(UU))), FU))), UU.dispatch({
          selection: FU,
          scrollIntoView: jU,
          userEvent: eU
        }), !0
      }
      return !1
    }

    function On(UU, jU, eU) {
      let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (LU.ios && UU.inputState.flushIOSKey(jU)) return !0;
      let OU = UU.state.selection.main;
      if (LU.android && (jU.to == OU.to && (jU.from == OU.from || jU.from == OU.from - 1 && " " == UU.state.sliceDoc(jU.from, OU.from)) && 1 == jU.insert.length && 2 == jU.insert.lines && Fj(UU.contentDOM, "Enter", 13) || (jU.from == OU.from - 1 && jU.to == OU.to && 0 == jU.insert.length || 8 == FU && jU.insert.length < jU.to - jU.from && jU.to > OU.head) && Fj(UU.contentDOM, "Backspace", 8) || jU.from == OU.from && jU.to == OU.to + 1 && 0 == jU.insert.length && Fj(UU.contentDOM, "Delete", 46))) return !0;
      let pU, KU = jU.insert.toString();
      UU.inputState.composing >= 0 && UU.inputState.composing++;
      let TU = () => pU || (pU = function(UU, jU, eU) {
        let FU, OU = UU.state,
          pU = OU.selection.main,
          KU = -1;
        if (jU.from == jU.to && jU.from < pU.from || jU.from > pU.to) {
          let eU = jU.from < pU.from ? -1 : 1,
            nU = eU < 0 ? pU.from : pU.to,
            FU = me(OU.facet(ne).map((jU => jU(UU))), nU, eU);
          jU.from == FU && (KU = FU)
        }
        if (KU > -1) FU = {
          changes: jU,
          selection: nU.l.cursor(jU.from + jU.insert.length, -1)
        };
        else if (jU.from >= pU.from && jU.to <= pU.to && jU.to - jU.from >= (pU.to - pU.from) / 3 && (!eU || eU.main.empty && eU.main.from == jU.from + jU.insert.length) && UU.inputState.composing < 0) {
          let eU = pU.from < jU.from ? OU.sliceDoc(pU.from, jU.from) : "",
            nU = pU.to > jU.to ? OU.sliceDoc(jU.to, pU.to) : "";
          FU = OU.replaceSelection(UU.state.toText(eU + jU.insert.sliceString(0, void 0, UU.state.lineBreak) + nU))
        } else {
          let KU = OU.changes(jU),
            TU = eU && eU.main.to <= KU.newLength ? eU.main : void 0;
          if (OU.selection.pA.length > 1 && (UU.inputState.composing >= 0 || UU.inputState.compositionPendingChange) && jU.to <= pU.to + 10 && jU.to >= pU.to - 10) {
            let wU, qU = UU.state.sliceDoc(jU.from, jU.to),
              uU = eU && Ve(UU, eU.main.head);
            if (uU) {
              let UU = jU.insert.length - (jU.to - jU.from);
              wU = {
                from: uU.from,
                to: uU.to - UU
              }
            } else wU = UU.state.doc.lineAt(pU.head);
            let AU = pU.to - jU.to;
            FU = OU.changeByRange((eU => {
              if (eU.from == pU.from && eU.to == pU.to) return {
                changes: KU,
                range: TU || eU.map(KU)
              };
              let FU = eU.to - AU,
                uU = FU - qU.length;
              if (UU.state.sliceDoc(uU, FU) != qU || FU >= wU.from && uU <= wU.to) return {
                range: eU
              };
              let lU = OU.changes({
                  from: uU,
                  to: FU,
                  insert: jU.insert
                }),
                JU = eU.to - pU.to;
              return {
                changes: lU,
                range: TU ? nU.l.range(Math.max(0, TU.anchor + JU), Math.max(0, TU.head + JU)) : eU.map(lU)
              }
            }))
          } else FU = {
            changes: KU,
            selection: TU && OU.selection.replaceRange(TU)
          }
        }
        let TU = "input.type";
        (UU.composing || UU.inputState.compositionPendingChange && UU.inputState.compositionEndedAt > Date.now() - 50) && (UU.inputState.compositionPendingChange = !1, TU += ".compose", UU.inputState.compositionFirstChange && (TU += ".start", UU.inputState.compositionFirstChange = !1));
        return OU.update(FU, {
          userEvent: TU,
          scrollIntoView: !0
        })
      }(UU, jU, eU));
      return UU.state.facet(Ij).some((eU => eU(UU, jU.from, jU.to, KU, TU))) || UU.dispatch(TU()), !0
    }

    function pn(UU, jU, eU, nU) {
      let FU = Math.min(UU.length, jU.length),
        OU = 0;
      for (; OU < FU && UU.charCodeAt(OU) == jU.charCodeAt(OU);) OU++;
      if (OU == FU && UU.length == jU.length) return null;
      let pU = UU.length,
        KU = jU.length;
      for (; pU > 0 && KU > 0 && UU.charCodeAt(pU - 1) == jU.charCodeAt(KU - 1);) pU--, KU--;
      if ("end" == nU) {
        eU -= pU + Math.max(0, OU - Math.min(pU, KU)) - OU
      }
      if (pU < OU && UU.length < jU.length) {
        OU -= eU <= OU && eU >= pU ? OU - eU : 0, KU = OU + (KU - pU), pU = OU
      } else if (KU < OU) {
        OU -= eU <= OU && eU >= KU ? OU - eU : 0, pU = OU + (pU - KU), KU = OU
      }
      return {
        from: OU,
        toA: pU,
        toB: KU
      }
    }

    function Kn(UU, jU) {
      return jU.head == UU.main.head && jU.anchor == UU.main.anchor
    }
    class Tn {
      setSelectionOrigin(UU) {
        this.lastSelectionOrigin = UU, this.lastSelectionTime = Date.now()
      }
      constructor(UU) {
        this.view = UU, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = UU.hasFocus, LU.safari && UU.contentDOM.addEventListener("input", (() => null)), LU.gecko && function(UU) {
          In.has(UU) || (In.add(UU), UU.addEventListener("copy", (() => {})), UU.addEventListener("cut", (() => {})))
        }(UU.contentDOM.ownerDocument)
      }
      handleEvent(UU) {
        (function(UU, jU) {
          if (!jU.bubbles) return !0;
          if (jU.defaultPrevented) return !1;
          for (let eU, nU = jU.target; nU != UU.contentDOM; nU = nU.parentNode)
            if (!nU || 11 == nU.nodeType || (eU = Ae.get(nU)) && eU.isWidget() && !eU.isHidden && eU.widget.ignoreEvent(jU)) return !1;
          return !0
        })(this.view, UU) && !this.ignoreDuringComposition(UU) && ("keydown" == UU.type && this.keydown(UU) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(UU.type, UU))) : this.runHandlers(UU.type, UU)))
      }
      runHandlers(UU, jU) {
        let eU = this.handlers[UU];
        if (eU) {
          for (let UU of eU.observers) UU(this.view, jU);
          for (let UU of eU.handlers) {
            if (jU.defaultPrevented) break;
            if (UU(this.view, jU)) {
              jU.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(UU) {
        let jU = qn(UU),
          eU = this.handlers,
          nU = this.view.contentDOM;
        for (let FU in jU)
          if ("scroll" != FU) {
            let UU = !jU[FU].handlers.length,
              OU = eU[FU];
            OU && UU != !OU.handlers.length && (nU.removeEventListener(FU, this.handleEvent), OU = null), OU || nU.addEventListener(FU, this.handleEvent, {
              passive: UU
            })
          } for (let FU in eU) "scroll" == FU || jU[FU] || nU.removeEventListener(FU, this.handleEvent);
        this.handlers = jU
      }
      keydown(UU) {
        if (this.lastKeyCode = UU.keyCode, this.lastKeyTime = Date.now(), 9 == UU.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != UU.keyCode && Jn.indexOf(UU.keyCode) < 0 && (this.tabFocusMode = -1), LU.android && LU.chrome && !UU.synthetic && (13 == UU.keyCode || 8 == UU.keyCode)) return this.view.observer.delayAndroidKey(UU.key, UU.keyCode), !0;
        let jU;
        return !LU.ios || UU.synthetic || UU.altKey || UU.metaKey || UU.shiftKey || !((jU = un.find((jU => jU.keyCode == UU.keyCode))) && !UU.ctrlKey || An.indexOf(UU.key) > -1 && UU.ctrlKey) ? (229 != UU.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = jU || UU, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(UU) {
        let jU = this.pendingIOSKey;
        return !!jU && (!("Enter" == jU.key && UU && UU.from < UU.to && /^\S+$/.test(UU.insert.toString())) && (this.pendingIOSKey = void 0, Fj(this.view.contentDOM, jU.key, jU.keyCode, jU instanceof KeyboardEvent ? jU : void 0)))
      }
      ignoreDuringComposition(UU) {
        return !(!/^key/.test(UU.type) || UU.synthetic) && (this.composing > 0 || !!(LU.safari && !LU.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(UU) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = UU
      }
      update(UU) {
        this.view.observer.update(UU), this.mouseSelection && this.mouseSelection.update(UU), this.draggedContent && UU.docChanged && (this.draggedContent = this.draggedContent.map(UU.changes)), UU.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function wn(UU, jU) {
      return (eU, nU) => {
        try {
          return jU.call(UU, nU, eU)
        } catch (FU) {
          kj(eU.state, FU)
        }
      }
    }

    function qn(UU) {
      let jU = Object.create(null);

      function eU(UU) {
        return jU[UU] || (jU[UU] = {
          observers: [],
          handlers: []
        })
      }
      for (let nU of UU) {
        let UU = nU.spec,
          jU = UU && UU.plugin.domEventHandlers,
          FU = UU && UU.plugin.domEventObservers;
        if (jU)
          for (let OU in jU) {
            let UU = jU[OU];
            UU && eU(OU).handlers.push(wn(nU.value, UU))
          }
        if (FU)
          for (let OU in FU) {
            let UU = FU[OU];
            UU && eU(OU).observers.push(wn(nU.value, UU))
          }
      }
      for (let nU in zn) eU(nU).handlers.push(zn[nU]);
      for (let nU in fn) eU(nU).observers.push(fn[nU]);
      return jU
    }
    const un = [{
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
      An = "dthko",
      Jn = [16, 17, 18, 20, 91, 92, 224, 225];

    function Wn(UU) {
      return .7 * Math.max(0, UU) + 8
    }
    class an {
      constructor(UU, jU, eU, FU) {
        this.view = UU, this.startEvent = jU, this.style = eU, this.mustSelect = FU, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = jU, this.scrollParents = PU(UU.contentDOM), this.atoms = UU.state.facet(ne).map((jU => jU(UU)));
        let OU = UU.contentDOM.ownerDocument;
        OU.addEventListener("mousemove", this.move = this.move.bind(this)), OU.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = jU.shiftKey, this.multiple = UU.state.facet(nU.n.allowMultipleSelections) && function(UU, jU) {
          let eU = UU.state.facet(Ej);
          return eU.length ? eU[0](jU) : LU.mac ? jU.metaKey : jU.ctrlKey
        }(UU, jU), this.dragging = !(! function(UU, jU) {
          let {
            main: eU
          } = UU.state.selection;
          if (eU.empty) return !1;
          let nU = yU(UU.root);
          if (!nU || 0 == nU.rangeCount) return !0;
          let FU = nU.getRangeAt(0).getClientRects();
          for (let OU = 0; OU < FU.length; OU++) {
            let UU = FU[OU];
            if (UU.left <= jU.clientX && UU.right >= jU.clientX && UU.top <= jU.clientY && UU.bottom >= jU.clientY) return !0
          }
          return !1
        }(UU, jU) || 1 != Xn(jU)) && null
      }
      start(UU) {
        !1 === this.dragging && this.select(UU)
      }
      move(UU) {
        if (0 == UU.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (jU = this.startEvent, eU = UU, Math.max(Math.abs(jU.clientX - eU.clientX), Math.abs(jU.clientY - eU.clientY)) < 10)) return;
        var jU, eU;
        this.select(this.lastEvent = UU);
        let nU = 0,
          FU = 0,
          OU = 0,
          pU = 0,
          KU = this.view.win.innerWidth,
          TU = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: OU,
          right: KU
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: pU,
          bottom: TU
        } = this.scrollParents.y.getBoundingClientRect());
        let wU = Ke(this.view);
        UU.clientX - wU.left <= OU + 6 ? nU = -Wn(OU - UU.clientX) : UU.clientX + wU.right >= KU - 6 && (nU = Wn(UU.clientX - KU)), UU.clientY - wU.top <= pU + 6 ? FU = -Wn(pU - UU.clientY) : UU.clientY + wU.bottom >= TU - 6 && (FU = Wn(UU.clientY - TU)), this.setScrollSpeed(nU, FU)
      }
      up(UU) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || UU.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let UU = this.view.contentDOM.ownerDocument;
        UU.removeEventListener("mousemove", this.move), UU.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(UU, jU) {
        this.scrollSpeed = {
          x: UU,
          y: jU
        }, UU || jU ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: UU,
          y: jU
        } = this.scrollSpeed;
        UU && this.scrollParents.x && (this.scrollParents.x.scrollLeft += UU, UU = 0), jU && this.scrollParents.y && (this.scrollParents.y.scrollTop += jU, jU = 0), (UU || jU) && this.view.win.scrollBy(UU, jU), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(UU) {
        let {
          view: jU
        } = this, eU = ke(this.atoms, this.style.get(UU, this.extend, this.multiple));
        !this.mustSelect && eU.eq(jU.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: eU,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(UU) {
        UU.transactions.some((UU => UU.isUserEvent("input.type"))) ? this.destroy() : this.style.update(UU) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const zn = Object.create(null),
      fn = Object.create(null),
      tn = LU.ie && LU.ie_version < 15 || LU.ios && LU.webkit_version < 604;

    function Hn(UU, jU, eU) {
      for (let nU of UU.facet(jU)) eU = nU(eU, UU);
      return eU
    }

    function Dn(UU, jU) {
      jU = Hn(UU.state, hj, jU);
      let eU, {
          state: FU
        } = UU,
        OU = 1,
        pU = FU.toText(jU),
        KU = pU.lines == FU.selection.pA.length;
      if (null != Bn && FU.selection.pA.every((UU => UU.empty)) && Bn == pU.toString()) {
        let UU = -1;
        eU = FU.changeByRange((eU => {
          let TU = FU.doc.lineAt(eU.from);
          if (TU.from == UU) return {
            range: eU
          };
          UU = TU.from;
          let wU = FU.toText((KU ? pU.line(OU++).text : jU) + FU.lineBreak);
          return {
            changes: {
              from: TU.from,
              insert: wU
            },
            range: nU.l.cursor(eU.from + wU.length)
          }
        }))
      } else eU = KU ? FU.changeByRange((UU => {
        let jU = pU.line(OU++);
        return {
          changes: {
            from: UU.from,
            to: UU.to,
            insert: jU.text
          },
          range: nU.l.cursor(UU.from + jU.length)
        }
      })) : FU.replaceSelection(pU);
      UU.dispatch(eU, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function Rn(UU, jU, eU, FU) {
      if (1 == FU) return nU.l.cursor(jU, eU);
      if (2 == FU) return function(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          FU = UU.charCategorizer(jU),
          OU = UU.doc.lineAt(jU),
          pU = jU - OU.from;
        if (0 == OU.length) return nU.l.cursor(jU);
        0 == pU ? eU = 1 : pU == OU.length && (eU = -1);
        let KU = pU,
          TU = pU;
        eU < 0 ? KU = (0, nU.V)(OU.text, pU, !1) : TU = (0, nU.V)(OU.text, pU);
        let wU = FU(OU.text.slice(KU, TU));
        for (; KU > 0;) {
          let UU = (0, nU.V)(OU.text, KU, !1);
          if (FU(OU.text.slice(UU, KU)) != wU) break;
          KU = UU
        }
        for (; TU < OU.length;) {
          let UU = (0, nU.V)(OU.text, TU);
          if (FU(OU.text.slice(TU, UU)) != wU) break;
          TU = UU
        }
        return nU.l.range(KU + OU.from, TU + OU.from)
      }(UU.state, jU, eU);
      {
        let FU = UU.docView.lineAt(jU, eU),
          OU = UU.state.doc.lineAt(FU ? FU.posAtEnd : jU),
          pU = FU ? FU.posAtStart : OU.from,
          KU = FU ? FU.posAtEnd : OU.to;
        return KU < UU.state.doc.length && KU == OU.to && KU++, nU.l.range(pU, KU)
      }
    }
    fn.scroll = UU => {
      UU.inputState.lastScrollTop = UU.scrollDOM.scrollTop, UU.inputState.lastScrollLeft = UU.scrollDOM.scrollLeft
    }, fn.wheel = fn.mousewheel = UU => {
      UU.inputState.lastWheelEvent = Date.now()
    }, zn.keydown = (UU, jU) => (UU.inputState.setSelectionOrigin("select"), 27 == jU.keyCode && 0 != UU.inputState.tabFocusMode && (UU.inputState.tabFocusMode = Date.now() + 2e3), !1), fn.touchstart = (UU, jU) => {
      let eU = UU.inputState,
        nU = jU.targetTouches[0];
      eU.lastTouchTime = Date.now(), nU && (eU.lastTouchX = nU.clientX, eU.lastTouchY = nU.clientY), eU.setSelectionOrigin("select.pointer")
    }, fn.touchmove = UU => {
      UU.inputState.setSelectionOrigin("select.pointer")
    }, zn.mousedown = (UU, jU) => {
      if (UU.observer.flush(), UU.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let eU = null;
      for (let nU of UU.state.facet(Zj))
        if (eU = nU(UU, jU), eU) break;
      if (eU || 0 != jU.button || (eU = function(UU, jU) {
          let eU = UU.posAndSideAtCoords({
              x: jU.clientX,
              y: jU.clientY
            }, !1),
            FU = Xn(jU),
            OU = UU.state.selection;
          return {
            update(UU) {
              UU.docChanged && (eU.pos = UU.changes.mapPos(eU.pos), OU = OU.map(UU.changes))
            },
            get(jU, pU, KU) {
              let TU, wU = UU.posAndSideAtCoords({
                  x: jU.clientX,
                  y: jU.clientY
                }, !1),
                qU = Rn(UU, wU.pos, wU.assoc, FU);
              if (eU.pos != wU.pos && !pU) {
                let jU = Rn(UU, eU.pos, eU.assoc, FU),
                  OU = Math.min(jU.from, qU.from),
                  pU = Math.max(jU.to, qU.to);
                qU = OU < qU.from ? nU.l.range(OU, pU, qU.assoc) : nU.l.range(pU, OU, qU.assoc)
              }
              return pU ? OU.replaceRange(OU.main.extend(qU.from, qU.to, qU.assoc)) : KU && 1 == FU && OU.pA.length > 1 && (TU = function(UU, jU) {
                for (let eU = 0; eU < UU.pA.length; eU++) {
                  let {
                    from: FU,
                    to: OU
                  } = UU.pA[eU];
                  if (FU <= jU && OU >= jU) return nU.l.create(UU.pA.slice(0, eU).concat(UU.pA.slice(eU + 1)), UU.mainIndex == eU ? 0 : UU.mainIndex - (UU.mainIndex > eU ? 1 : 0))
                }
                return null
              }(OU, wU.pos)) ? TU : KU ? OU.addRange(qU) : nU.l.create([qU])
            }
          }
        }(UU, jU)), eU) {
        let nU = !UU.hasFocus;
        UU.inputState.startMouseSelection(new an(UU, jU, eU, nU)), nU && UU.observer.ignore((() => {
          ej(UU.contentDOM);
          let jU = UU.root.activeElement;
          jU && !jU.contains(UU.contentDOM) && jU.blur()
        }));
        let FU = UU.inputState.mouseSelection;
        if (FU) return FU.start(jU), !1 === FU.dragging
      } else UU.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Ln = LU.ie && LU.ie_version <= 11;
    let Sn = null,
      cn = 0,
      Nn = 0;

    function Xn(UU) {
      if (!Ln) return UU.detail;
      let jU = Sn,
        eU = Nn;
      return Sn = UU, Nn = Date.now(), cn = !jU || eU > Date.now() - 400 && Math.abs(jU.clientX - UU.clientX) < 2 && Math.abs(jU.clientY - UU.clientY) < 2 ? (cn + 1) % 3 : 1
    }

    function En(UU, jU, eU, nU) {
      if (!(eU = Hn(UU.state, hj, eU))) return;
      let FU = UU.posAtCoords({
          x: jU.clientX,
          y: jU.clientY
        }, !1),
        {
          draggedContent: OU
        } = UU.inputState,
        pU = nU && OU && function(UU, jU) {
          let eU = UU.state.facet(Bj);
          return eU.length ? eU[0](jU) : LU.mac ? !jU.altKey : !jU.ctrlKey
        }(UU, jU) ? {
          from: OU.from,
          to: OU.to
        } : null,
        KU = {
          from: FU,
          insert: eU
        },
        TU = UU.state.changes(pU ? [pU, KU] : KU);
      UU.focus(), UU.dispatch({
        changes: TU,
        selection: {
          anchor: TU.mapPos(FU, -1),
          head: TU.mapPos(FU, 1)
        },
        userEvent: pU ? "move.drop" : "input.drop"
      }), UU.inputState.draggedContent = null
    }
    zn.dragstart = (UU, jU) => {
      let {
        selection: {
          main: eU
        }
      } = UU.state;
      if (jU.target.draggable) {
        let FU = UU.docView.tile.nearest(jU.target);
        if (FU && FU.isWidget()) {
          let UU = FU.posAtStart,
            jU = UU + FU.length;
          (UU >= eU.to || jU <= eU.from) && (eU = nU.l.range(UU, jU))
        }
      }
      let {
        inputState: FU
      } = UU;
      return FU.mouseSelection && (FU.mouseSelection.dragging = !0), FU.draggedContent = eU, jU.dataTransfer && (jU.dataTransfer.setData("Text", Hn(UU.state, Vj, UU.state.sliceDoc(eU.from, eU.to))), jU.dataTransfer.effectAllowed = "copyMove"), !1
    }, zn.dragend = UU => (UU.inputState.draggedContent = null, !1), zn.drop = (UU, jU) => {
      if (!jU.dataTransfer) return !1;
      if (UU.state.readOnly) return !0;
      let eU = jU.dataTransfer.files;
      if (eU && eU.length) {
        let nU = Array(eU.length),
          FU = 0,
          OU = () => {
            ++FU == eU.length && En(UU, jU, nU.filter((UU => null != UU)).join(UU.state.lineBreak), !1)
          };
        for (let UU = 0; UU < eU.length; UU++) {
          let jU = new FileReader;
          jU.onerror = OU, jU.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(jU.result) || (nU[UU] = jU.result), OU()
          }, jU.readAsText(eU[UU])
        }
        return !0
      } {
        let eU = jU.dataTransfer.getData("Text");
        if (eU) return En(UU, jU, eU, !0), !0
      }
      return !1
    }, zn.paste = (UU, jU) => {
      if (UU.state.readOnly) return !0;
      UU.observer.flush();
      let eU = tn ? null : jU.clipboardData;
      return eU ? (Dn(UU, eU.getData("text/plain") || eU.getData("text/uri-list")), !0) : (function(UU) {
        let jU = UU.dom.parentNode;
        if (!jU) return;
        let eU = jU.appendChild(document.createElement("textarea"));
        eU.style.cssText = "position: fixed; left: -10000px; top: 10px", eU.focus(), setTimeout((() => {
          UU.focus(), eU.remove(), Dn(UU, eU.value)
        }), 50)
      }(UU), !1)
    };
    let Bn = null;
    zn.copy = zn.cut = (UU, jU) => {
      if (!gU(UU.contentDOM, UU.observer.selectionRange)) return !1;
      let {
        text: eU,
        pA: nU,
        linewise: FU
      } = function(UU) {
        let jU = [],
          eU = [],
          nU = !1;
        for (let FU of UU.selection.pA) FU.empty || (jU.push(UU.sliceDoc(FU.from, FU.to)), eU.push(FU));
        if (!jU.length) {
          let FU = -1;
          for (let {
              from: nU
            }
            of UU.selection.pA) {
            let OU = UU.doc.lineAt(nU);
            OU.number > FU && (jU.push(OU.text), eU.push({
              from: OU.from,
              to: Math.min(UU.doc.length, OU.to + 1)
            })), FU = OU.number
          }
          nU = !0
        }
        return {
          text: Hn(UU, Vj, jU.join(UU.lineBreak)),
          pA: eU,
          linewise: nU
        }
      }(UU.state);
      if (!eU && !FU) return !1;
      Bn = FU ? eU : null, "cut" != jU.type || UU.state.readOnly || UU.dispatch({
        changes: nU,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let OU = tn ? null : jU.clipboardData;
      return OU ? (OU.clearData(), OU.setData("text/plain", eU), !0) : (function(UU, jU) {
        let eU = UU.dom.parentNode;
        if (!eU) return;
        let nU = eU.appendChild(document.createElement("textarea"));
        nU.style.cssText = "position: fixed; left: -10000px; top: 10px", nU.value = jU, nU.focus(), nU.selectionEnd = jU.length, nU.selectionStart = 0, setTimeout((() => {
          nU.remove(), UU.focus()
        }), 50)
      }(UU, eU), !1)
    };
    const Zn = nU.c.define();

    function rn(UU, jU) {
      let eU = [];
      for (let nU of UU.facet(Gj)) {
        let FU = nU(UU, jU);
        FU && eU.push(FU)
      }
      return eU.length ? UU.update({
        effects: eU,
        annotations: Zn.of(!0)
      }) : null
    }

    function Yn(UU) {
      setTimeout((() => {
        let jU = UU.hasFocus;
        if (jU != UU.inputState.notifiedFocused) {
          let eU = rn(UU.state, jU);
          eU ? UU.dispatch(eU) : UU.update([])
        }
      }), 10)
    }
    fn.focus = UU => {
      UU.inputState.lastFocusTime = Date.now(), UU.scrollDOM.scrollTop || !UU.inputState.lastScrollTop && !UU.inputState.lastScrollLeft || (UU.scrollDOM.scrollTop = UU.inputState.lastScrollTop, UU.scrollDOM.scrollLeft = UU.inputState.lastScrollLeft), Yn(UU)
    }, fn.blur = UU => {
      UU.observer.clearSelectionRange(), Yn(UU)
    }, fn.compositionstart = fn.compositionupdate = UU => {
      UU.observer.editContext || (null == UU.inputState.compositionFirstChange && (UU.inputState.compositionFirstChange = !0), UU.inputState.composing < 0 && (UU.inputState.composing = 0))
    }, fn.compositionend = UU => {
      UU.observer.editContext || (UU.inputState.composing = -1, UU.inputState.compositionEndedAt = Date.now(), UU.inputState.compositionPendingKey = !0, UU.inputState.compositionPendingChange = UU.observer.pendingRecords().length > 0, UU.inputState.compositionFirstChange = null, LU.chrome && LU.android ? UU.observer.flushSoon() : UU.inputState.compositionPendingChange ? Promise.resolve().then((() => UU.observer.flush())) : setTimeout((() => {
        UU.inputState.composing < 0 && UU.docView.hasComposition && UU.update([])
      }), 50))
    }, fn.contextmenu = UU => {
      UU.inputState.lastContextMenu = Date.now()
    }, zn.beforeinput = (UU, jU) => {
      var eU, nU;
      if ("insertText" != jU.inputType && "insertCompositionText" != jU.inputType || (UU.inputState.insertingText = jU.data, UU.inputState.insertingTextAt = Date.now()), "insertReplacementText" == jU.inputType && UU.observer.editContext) {
        let nU = null === (eU = jU.dataTransfer) || void 0 === eU ? void 0 : eU.getData("text/plain"),
          FU = jU.getTargetRanges();
        if (nU && FU.length) {
          let jU = FU[0],
            eU = UU.posAtDOM(jU.startContainer, jU.startOffset),
            OU = UU.posAtDOM(jU.endContainer, jU.endOffset);
          return On(UU, {
            from: eU,
            to: OU,
            insert: UU.state.toText(nU)
          }, null), !0
        }
      }
      let FU;
      if (LU.chrome && LU.android && (FU = un.find((UU => UU.inputType == jU.inputType))) && (UU.observer.delayAndroidKey(FU.key, FU.keyCode), "Backspace" == FU.key || "Delete" == FU.key)) {
        let jU = (null === (nU = window.visualViewport) || void 0 === nU ? void 0 : nU.height) || 0;
        setTimeout((() => {
          var eU;
          ((null === (eU = window.visualViewport) || void 0 === eU ? void 0 : eU.height) || 0) > jU + 10 && UU.hasFocus && (UU.contentDOM.blur(), UU.focus())
        }), 100)
      }
      return LU.ios && "deleteContentForward" == jU.inputType && UU.observer.flushSoon(), LU.safari && "insertText" == jU.inputType && UU.inputState.composing >= 0 && setTimeout((() => fn.compositionend(UU, jU)), 20), !1
    };
    const In = new Set;
    const Gn = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let hn = !1;

    function Vn() {
      hn = !1
    }
    class yn {
      constructor(UU) {
        this.lineWrapping = UU, this.doc = nU.F.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(UU, jU) {
        let eU = this.doc.lineAt(jU).number - this.doc.lineAt(UU).number + 1;
        return this.lineWrapping && (eU += Math.max(0, Math.ceil((jU - UU - eU * this.lineLength * .5) / this.lineLength))), this.lineHeight * eU
      }
      heightForLine(UU) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((UU - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(UU) {
        return this.doc = UU, this
      }
      mustRefreshForWrapping(UU) {
        return Gn.indexOf(UU) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(UU) {
        let jU = !1;
        for (let eU = 0; eU < UU.length; eU++) {
          let nU = UU[eU];
          nU < 0 ? eU++ : this.heightSamples[Math.floor(10 * nU)] || (jU = !0, this.heightSamples[Math.floor(10 * nU)] = !0)
        }
        return jU
      }
      refresh(UU, jU, eU, nU, FU, OU) {
        let pU = Gn.indexOf(UU) > -1,
          KU = Math.abs(jU - this.lineHeight) > .3 || this.lineWrapping != pU || Math.abs(eU - this.charWidth) > .1;
        if (this.lineWrapping = pU, this.lineHeight = jU, this.charWidth = eU, this.textHeight = nU, this.lineLength = FU, KU) {
          this.heightSamples = {};
          for (let UU = 0; UU < OU.length; UU++) {
            let jU = OU[UU];
            jU < 0 ? UU++ : this.heightSamples[Math.floor(10 * jU)] = !0
          }
        }
        return KU
      }
    }
    class gn {
      constructor(UU, jU) {
        this.from = UU, this.heights = jU, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Qn {
      constructor(UU, jU, eU, nU, FU) {
        this.from = UU, this.length = jU, this.top = eU, this.height = nU, this._content = FU
      }
      get type() {
        return "number" == typeof this._content ? BU.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof IU ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(UU) {
        let jU = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(UU._content) ? UU._content : [UU]);
        return new Qn(this.from, this.length + UU.length, this.top, this.height + UU.height, jU)
      }
    }
    var Cn = function(UU) {
      return UU[UU.ByPos = 0] = "ByPos", UU[UU.ByHeight = 1] = "ByHeight", UU[UU.ByPosNoHeight = 2] = "ByPosNoHeight", UU
    }(Cn || (Cn = {}));
    const mn = .001;
    class kn {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = UU, this.height = jU, this.flags = eU
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(UU) {
        this.flags = (UU ? 2 : 0) | -3 & this.flags
      }
      setHeight(UU) {
        this.height != UU && (Math.abs(this.height - UU) > mn && (hn = !0), this.height = UU)
      }
      replace(UU, jU, eU) {
        return kn.of(eU)
      }
      decomposeLeft(UU, jU) {
        jU.push(this)
      }
      decomposeRight(UU, jU) {
        jU.push(this)
      }
      applyChanges(UU, jU, eU, nU) {
        let FU = this,
          OU = eU.doc;
        for (let pU = nU.length - 1; pU >= 0; pU--) {
          let {
            fromA: KU,
            toA: TU,
            fromB: wU,
            toB: qU
          } = nU[pU], uU = FU.lineAt(KU, Cn.ByPosNoHeight, eU.setDoc(jU), 0, 0), AU = uU.to >= TU ? uU : FU.lineAt(TU, Cn.ByPosNoHeight, eU, 0, 0);
          for (qU += AU.to - TU, TU = AU.to; pU > 0 && uU.from <= nU[pU - 1].toA;) KU = nU[pU - 1].fromA, wU = nU[pU - 1].fromB, pU--, KU < uU.from && (uU = FU.lineAt(KU, Cn.ByPosNoHeight, eU, 0, 0));
          wU += uU.from - KU, KU = uU.from;
          let lU = UF.build(eU.setDoc(OU), UU, wU, qU);
          FU = sn(FU, FU.replace(KU, TU, lU))
        }
        return FU.updateHeight(eU, 0)
      }
      static empty() {
        return new xn(0, 0, 0)
      }
      static of (UU) {
        if (1 == UU.length) return UU[0];
        let jU = 0,
          eU = UU.length,
          nU = 0,
          FU = 0;
        for (;;)
          if (jU == eU)
            if (nU > 2 * FU) {
              let FU = UU[jU - 1];
              FU.break ? UU.splice(--jU, 1, FU.left, null, FU.right) : UU.splice(--jU, 1, FU.left, FU.right), eU += 1 + FU.break, nU -= FU.size
            } else {
              if (!(FU > 2 * nU)) break;
              {
                let jU = UU[eU];
                jU.break ? UU.splice(eU, 1, jU.left, null, jU.right) : UU.splice(eU, 1, jU.left, jU.right), eU += 2 + jU.break, FU -= jU.size
              }
            }
        else if (nU < FU) {
          let eU = UU[jU++];
          eU && (nU += eU.size)
        } else {
          let jU = UU[--eU];
          jU && (FU += jU.size)
        }
        let OU = 0;
        return null == UU[jU - 1] ? (OU = 1, jU--) : null == UU[jU] && (OU = 1, eU++), new Pn(kn.of(UU.slice(0, jU)), OU, kn.of(UU.slice(eU)))
      }
    }

    function sn(UU, jU) {
      return UU == jU ? UU : (UU.constructor != jU.constructor && (hn = !0), jU)
    }
    kn.prototype.size = 1;
    const bn = ZU.replace({});
    class Mn extends kn {
      constructor(UU, jU, eU) {
        super(UU, jU), this.deco = eU, this.spaceAbove = 0
      }
      mainBlock(UU, jU) {
        return new Qn(jU, this.length, UU + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(UU, jU, eU, nU) {
        return this.spaceAbove && UU < eU + this.spaceAbove ? new Qn(nU, 0, eU, this.spaceAbove, bn) : this.mainBlock(eU, nU)
      }
      lineAt(UU, jU, eU, nU, FU) {
        let OU = this.mainBlock(nU, FU);
        return this.spaceAbove ? this.blockAt(0, eU, nU, FU).join(OU) : OU
      }
      forEachLine(UU, jU, eU, nU, FU, OU) {
        UU <= FU + this.length && jU >= FU && OU(this.lineAt(0, Cn.ByPos, eU, nU, FU))
      }
      setMeasuredHeight(UU) {
        let jU = UU.heights[UU.index++];
        jU < 0 ? (this.spaceAbove = -jU, jU = UU.heights[UU.index++]) : this.spaceAbove = 0, this.setHeight(jU)
      }
      updateHeight(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = arguments.length > 3 ? arguments[3] : void 0;
        return eU && eU.from <= jU && eU.more && this.setMeasuredHeight(eU), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class xn extends Mn {
      constructor(UU, jU, eU) {
        super(UU, jU, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = eU
      }
      mainBlock(UU, jU) {
        return new Qn(jU, this.length, UU + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(UU, jU, eU) {
        let nU = eU[0];
        return 1 == eU.length && (nU instanceof xn || nU instanceof vn && 4 & nU.flags) && Math.abs(this.length - nU.length) < 10 ? (nU instanceof vn ? nU = new xn(nU.length, this.height, this.spaceAbove) : nU.height = this.height, this.outdated || (nU.outdated = !1), nU) : kn.of(eU)
      }
      updateHeight(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          nU = arguments.length > 3 ? arguments[3] : void 0;
        return nU && nU.from <= jU && nU.more ? this.setMeasuredHeight(nU) : (eU || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, UU.heightForLine(this.length - this.collapsed)) + this.breaks * UU.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class vn extends kn {
      constructor(UU) {
        super(UU, 0)
      }
      heightMetrics(UU, jU) {
        let eU, nU = UU.doc.lineAt(jU).number,
          FU = UU.doc.lineAt(jU + this.length).number,
          OU = FU - nU + 1,
          pU = 0;
        if (UU.lineWrapping) {
          let jU = Math.min(this.height, UU.lineHeight * OU);
          eU = jU / OU, this.length > OU + 1 && (pU = (this.height - jU) / (this.length - OU - 1))
        } else eU = this.height / OU;
        return {
          firstLine: nU,
          lastLine: FU,
          perLine: eU,
          perChar: pU
        }
      }
      blockAt(UU, jU, eU, nU) {
        let {
          firstLine: FU,
          lastLine: OU,
          perLine: pU,
          perChar: KU
        } = this.heightMetrics(jU, nU);
        if (jU.lineWrapping) {
          let FU = nU + (UU < jU.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (UU - eU) / this.height)) * this.length)),
            OU = jU.doc.lineAt(FU),
            TU = pU + OU.length * KU,
            wU = Math.max(eU, UU - TU / 2);
          return new Qn(OU.from, OU.length, wU, TU, 0)
        } {
          let nU = Math.max(0, Math.min(OU - FU, Math.floor((UU - eU) / pU))),
            {
              from: KU,
              length: TU
            } = jU.doc.line(FU + nU);
          return new Qn(KU, TU, eU + pU * nU, pU, 0)
        }
      }
      lineAt(UU, jU, eU, nU, FU) {
        if (jU == Cn.ByHeight) return this.blockAt(UU, eU, nU, FU);
        if (jU == Cn.ByPosNoHeight) {
          let {
            from: jU,
            to: nU
          } = eU.doc.lineAt(UU);
          return new Qn(jU, nU - jU, 0, 0, 0)
        }
        let {
          firstLine: OU,
          perLine: pU,
          perChar: KU
        } = this.heightMetrics(eU, FU), TU = eU.doc.lineAt(UU), wU = pU + TU.length * KU, qU = TU.number - OU, uU = nU + pU * qU + KU * (TU.from - FU - qU);
        return new Qn(TU.from, TU.length, Math.max(nU, Math.min(uU, nU + this.height - wU)), wU, 0)
      }
      forEachLine(UU, jU, eU, nU, FU, OU) {
        UU = Math.max(UU, FU), jU = Math.min(jU, FU + this.length);
        let {
          firstLine: pU,
          perLine: KU,
          perChar: TU
        } = this.heightMetrics(eU, FU);
        for (let wU = UU, qU = nU; wU <= jU;) {
          let jU = eU.doc.lineAt(wU);
          if (wU == UU) {
            let eU = jU.number - pU;
            qU += KU * eU + TU * (UU - FU - eU)
          }
          let nU = KU + TU * jU.length;
          OU(new Qn(jU.from, jU.length, qU, nU, 0)), qU += nU, wU = jU.to + 1
        }
      }
      replace(UU, jU, eU) {
        let nU = this.length - jU;
        if (nU > 0) {
          let UU = eU[eU.length - 1];
          UU instanceof vn ? eU[eU.length - 1] = new vn(UU.length + nU) : eU.push(null, new vn(nU - 1))
        }
        if (UU > 0) {
          let jU = eU[0];
          jU instanceof vn ? eU[0] = new vn(UU + jU.length) : eU.unshift(new vn(UU - 1), null)
        }
        return kn.of(eU)
      }
      decomposeLeft(UU, jU) {
        jU.push(new vn(UU - 1), null)
      }
      decomposeRight(UU, jU) {
        jU.push(null, new vn(this.length - UU - 1))
      }
      updateHeight(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          nU = arguments.length > 3 ? arguments[3] : void 0,
          FU = jU + this.length;
        if (nU && nU.from <= jU + this.length && nU.more) {
          let eU = [],
            OU = Math.max(jU, nU.from),
            pU = -1;
          for (nU.from > jU && eU.push(new vn(nU.from - jU - 1).updateHeight(UU, jU)); OU <= FU && nU.more;) {
            let jU = UU.doc.lineAt(OU).length;
            eU.length && eU.push(null);
            let FU = nU.heights[nU.index++],
              KU = 0;
            FU < 0 && (KU = -FU, FU = nU.heights[nU.index++]), -1 == pU ? pU = FU : Math.abs(FU - pU) >= mn && (pU = -2);
            let TU = new xn(jU, FU, KU);
            TU.outdated = !1, eU.push(TU), OU += jU + 1
          }
          OU <= FU && eU.push(null, new vn(FU - OU).updateHeight(UU, OU));
          let KU = kn.of(eU);
          return (pU < 0 || Math.abs(KU.height - this.height) >= mn || Math.abs(pU - this.heightMetrics(UU, jU).perLine) >= mn) && (hn = !0), sn(this, KU)
        }
        return (eU || this.outdated) && (this.setHeight(UU.heightForGap(jU, jU + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class Pn extends kn {
      constructor(UU, jU, eU) {
        super(UU.length + jU + eU.length, UU.height + eU.height, jU | (UU.outdated || eU.outdated ? 2 : 0)), this.left = UU, this.right = eU, this.size = UU.size + eU.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(UU, jU, eU, nU) {
        let FU = eU + this.left.height;
        return UU < FU ? this.left.blockAt(UU, jU, eU, nU) : this.right.blockAt(UU, jU, FU, nU + this.left.length + this.break)
      }
      lineAt(UU, jU, eU, nU, FU) {
        let OU = nU + this.left.height,
          pU = FU + this.left.length + this.break,
          KU = jU == Cn.ByHeight ? UU < OU : UU < pU,
          TU = KU ? this.left.lineAt(UU, jU, eU, nU, FU) : this.right.lineAt(UU, jU, eU, OU, pU);
        if (this.break || (KU ? TU.to < pU : TU.from > pU)) return TU;
        let wU = jU == Cn.ByPosNoHeight ? Cn.ByPosNoHeight : Cn.ByPos;
        return KU ? TU.join(this.right.lineAt(pU, wU, eU, OU, pU)) : this.left.lineAt(pU, wU, eU, nU, FU).join(TU)
      }
      forEachLine(UU, jU, eU, nU, FU, OU) {
        let pU = nU + this.left.height,
          KU = FU + this.left.length + this.break;
        if (this.break) UU < KU && this.left.forEachLine(UU, jU, eU, nU, FU, OU), jU >= KU && this.right.forEachLine(UU, jU, eU, pU, KU, OU);
        else {
          let TU = this.lineAt(KU, Cn.ByPos, eU, nU, FU);
          UU < TU.from && this.left.forEachLine(UU, TU.from - 1, eU, nU, FU, OU), TU.to >= UU && TU.from <= jU && OU(TU), jU > TU.to && this.right.forEachLine(TU.to + 1, jU, eU, pU, KU, OU)
        }
      }
      replace(UU, jU, eU) {
        let nU = this.left.length + this.break;
        if (jU < nU) return this.balanced(this.left.replace(UU, jU, eU), this.right);
        if (UU > this.left.length) return this.balanced(this.left, this.right.replace(UU - nU, jU - nU, eU));
        let FU = [];
        UU > 0 && this.decomposeLeft(UU, FU);
        let OU = FU.length;
        for (let pU of eU) FU.push(pU);
        if (UU > 0 && dn(FU, OU - 1), jU < this.length) {
          let UU = FU.length;
          this.decomposeRight(jU, FU), dn(FU, UU)
        }
        return kn.of(FU)
      }
      decomposeLeft(UU, jU) {
        let eU = this.left.length;
        if (UU <= eU) return this.left.decomposeLeft(UU, jU);
        jU.push(this.left), this.break && (eU++, UU >= eU && jU.push(null)), UU > eU && this.right.decomposeLeft(UU - eU, jU)
      }
      decomposeRight(UU, jU) {
        let eU = this.left.length,
          nU = eU + this.break;
        if (UU >= nU) return this.right.decomposeRight(UU - nU, jU);
        UU < eU && this.left.decomposeRight(UU, jU), this.break && UU < nU && jU.push(null), jU.push(this.right)
      }
      balanced(UU, jU) {
        return UU.size > 2 * jU.size || jU.size > 2 * UU.size ? kn.of(this.break ? [UU, null, jU] : [UU, jU]) : (this.left = sn(this.left, UU), this.right = sn(this.right, jU), this.setHeight(UU.height + jU.height), this.outdated = UU.outdated || jU.outdated, this.size = UU.size + jU.size, this.length = UU.length + this.break+jU.length, this)
      }
      updateHeight(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          nU = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: FU,
            right: OU
          } = this,
          pU = jU + FU.length + this.break,
          KU = null;
        return nU && nU.from <= jU + FU.length && nU.more ? KU = FU = FU.updateHeight(UU, jU, eU, nU) : FU.updateHeight(UU, jU, eU), nU && nU.from <= pU + OU.length && nU.more ? KU = OU = OU.updateHeight(UU, pU, eU, nU) : OU.updateHeight(UU, pU, eU), KU ? this.balanced(FU, OU) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function dn(UU, jU) {
      let eU, nU;
      null == UU[jU] && (eU = UU[jU - 1]) instanceof vn && (nU = UU[jU + 1]) instanceof vn && UU.splice(jU - 1, 3, new vn(eU.length + 1 + nU.length))
    }
    class UF {
      constructor(UU, jU) {
        this.pos = UU, this.oracle = jU, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = UU
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(UU, jU) {
        if (this.lineStart > -1) {
          let UU = Math.min(jU, this.lineEnd),
            eU = this.nodes[this.nodes.length - 1];
          eU instanceof xn ? eU.length += UU - this.pos : (UU > this.pos || !this.isCovered) && this.nodes.push(new xn(UU - this.pos, -1, 0)), this.writtenTo = UU, jU > UU && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = jU
      }
      point(UU, jU, eU) {
        if (UU < jU || eU.heightRelevant) {
          let nU = eU.widget ? eU.widget.estimatedHeight : 0,
            FU = eU.widget ? eU.widget.lineBreaks : 0;
          nU < 0 && (nU = this.oracle.lineHeight);
          let OU = jU - UU;
          eU.block ? this.HFU(new Mn(OU, nU, eU)) : (OU || FU || nU >= 5) && this.addLineDeco(nU, FU, OU)
        } else jU > UU && this.span(UU, jU);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: UU,
          to: jU
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = UU, this.lineEnd = jU, this.writtenTo < UU && ((this.writtenTo < UU - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, UU - 1)), this.nodes.push(null)), this.pos > UU && this.nodes.push(new xn(this.pos - UU, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(UU, jU) {
        let eU = new vn(jU - UU);
        return this.oracle.doc.lineAt(UU).to == jU && (eU.flags |= 4), eU
      }
      ensureLine() {
        this.enterLine();
        let UU = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (UU instanceof xn) return UU;
        let jU = new xn(0, -1, 0);
        return this.nodes.push(jU), jU
      }
      HFU(UU) {
        this.enterLine();
        let jU = UU.deco;
        jU && jU.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(UU), this.writtenTo = this.pos = this.pos + UU.length, jU && jU.endSide > 0 && (this.covering = UU)
      }
      addLineDeco(UU, jU, eU) {
        let nU = this.ensureLine();
        nU.length += eU, nU.collapsed += eU, nU.widgetHeight = Math.max(nU.widgetHeight, UU), nU.breaks += jU, this.writtenTo = this.pos = this.pos + eU
      }
      finish(UU) {
        let jU = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || jU instanceof xn || this.isCovered ? (this.writtenTo < this.pos || null == jU) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new xn(0, -1, 0));
        let eU = UU;
        for (let nU of this.nodes) nU instanceof xn && nU.updateHeight(this.oracle, eU), eU += nU ? nU.length : 1;
        return this.nodes
      }
      static build(UU, jU, eU, FU) {
        let OU = new UF(eU, UU);
        return nU.y.spans(jU, eU, FU, OU, 0), OU.finish(eU)
      }
    }
    class jF {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(UU, jU, eU, nU) {
        (UU < jU || eU && eU.heightRelevant || nU && nU.heightRelevant) && hU(UU, jU, this.changes, 5)
      }
    }

    function eF(UU, jU) {
      let eU = UU.getBoundingClientRect(),
        nU = UU.ownerDocument,
        FU = nU.defaultView || window,
        OU = Math.max(0, eU.left),
        pU = Math.min(FU.innerWidth, eU.right),
        KU = Math.max(0, eU.top),
        TU = Math.min(FU.innerHeight, eU.bottom);
      for (let wU = UU.parentNode; wU && wU != nU.body;)
        if (1 == wU.nodeType) {
          let jU = wU,
            eU = window.getComputedStyle(jU);
          if ((jU.scrollHeight > jU.clientHeight || jU.scrollWidth > jU.clientWidth) && "visible" != eU.overflow) {
            let eU = jU.getBoundingClientRect();
            OU = Math.max(OU, eU.left), pU = Math.min(pU, eU.right), KU = Math.max(KU, eU.top), TU = Math.min(wU == UU.parentNode ? FU.innerHeight : TU, eU.bottom)
          }
          wU = "absolute" == eU.position || "fixed" == eU.position ? jU.offsetParent : jU.parentNode
        } else {
          if (11 != wU.nodeType) break;
          wU = wU.host
        } return {
        left: OU - eU.left,
        right: Math.max(OU, pU) - eU.left,
        top: KU - (eU.top + jU),
        bottom: Math.max(KU, TU) - (eU.top + jU)
      }
    }

    function nF(UU, jU) {
      let eU = UU.getBoundingClientRect();
      return {
        left: 0,
        right: eU.right - eU.left,
        top: jU,
        bottom: eU.bottom - (eU.top + jU)
      }
    }
    class FF {
      constructor(UU, jU, eU, nU) {
        this.from = UU, this.to = jU, this.size = eU, this.displaySize = nU
      }
      static same(UU, jU) {
        if (UU.length != jU.length) return !1;
        for (let eU = 0; eU < UU.length; eU++) {
          let nU = UU[eU],
            FU = jU[eU];
          if (nU.from != FU.from || nU.to != FU.to || nU.size != FU.size) return !1
        }
        return !0
      }
      draw(UU, jU) {
        return ZU.replace({
          widget: new OF(this.displaySize * (jU ? UU.scaleY : UU.scaleX), jU)
        }).range(this.from, this.to)
      }
    }
    class OF extends EU {
      constructor(UU, jU) {
        super(), this.size = UU, this.vertical = jU
      }
      eq(UU) {
        return UU.size == this.size && UU.vertical == this.vertical
      }
      toDOM() {
        let UU = document.createElement("div");
        return this.vertical ? UU.style.height = this.size + "px" : (UU.style.width = this.size + "px", UU.style.height = "2px", UU.style.display = "inline-block"), UU
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class pF {
      constructor(UU, jU) {
        this.view = UU, this.state = jU, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = qF, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = wj.LTR, this.zeU = [], this.mustEnforceCursorAssoc = !1;
        let eU = jU.facet(dj).some((UU => "function" != typeof UU && "cm-lineWrapping" == UU.class));
        this.heightOracle = new yn(eU), this.stateDeco = uF(jU), this.heightMap = kn.empty().applyChanges(this.stateDeco, nU.F.empty, this.heightOracle.setDoc(jU.doc), [new we(0, 0, 0, jU.doc.length)]);
        for (let nU = 0; nU < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); nU++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = ZU.set(this.lineGaps.map((UU => UU.draw(this, !1)))), this.scrollParent = UU.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let UU = [this.viewport],
          {
            main: jU
          } = this.state.selection;
        for (let eU = 0; eU <= 1; eU++) {
          let nU = eU ? jU.head : jU.anchor;
          if (!UU.some((UU => {
              let {
                from: jU,
                to: eU
              } = UU;
              return nU >= jU && nU <= eU
            }))) {
            let {
              from: jU,
              to: eU
            } = this.lineBlockAt(nU);
            UU.push(new KF(jU, eU))
          }
        }
        return this.viewports = UU.sort(((UU, jU) => UU.from - jU.from)), this.updateScaler()
      }
      updateScaler() {
        let UU = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? qF : new AF(this.heightOracle, this.heightMap, this.viewports), UU.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (UU => {
          this.viewportLines.push(lF(UU, this.scaler))
        }))
      }
      update(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = UU.state;
        let eU = this.stateDeco;
        this.stateDeco = uF(this.state);
        let FU = UU.changedRanges,
          OU = we.extendWithRanges(FU, function(UU, jU, eU) {
            let FU = new jF;
            return nU.y.compare(UU, jU, eU, FU, 0), FU.changes
          }(eU, this.stateDeco, UU ? UU.changes : nU.ChangeSet.empty(this.state.doc.length))),
          pU = this.heightMap.height,
          KU = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Vn(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, UU.startState.doc, this.heightOracle.setDoc(this.state.doc), OU), (this.heightMap.height != pU || hn) && (UU.flags |= 2), KU ? (this.scrollAnchorPos = UU.changes.mapPos(KU.from, -1), this.scrollAnchorHeight = KU.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = pU);
        let TU = OU.length ? this.mapViewport(this.viewport, UU.changes) : this.viewport;
        (jU && (jU.range.head < TU.from || jU.range.head > TU.to) || !this.viewportIsAppropriate(TU)) && (TU = this.getViewport(0, jU));
        let wU = TU.from != this.viewport.from || TU.to != this.viewport.to;
        this.viewport = TU, UU.flags |= this.updateForViewport(), (wU || !UU.changes.empty || 2 & UU.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, UU.changes))), UU.flags |= this.computeVisibleRanges(UU.changes), jU && (this.scrollTarget = jU), !this.mustEnforceCursorAssoc && (UU.selectionSet || UU.focusChanged) && UU.view.lineWrapping && UU.state.selection.main.empty && UU.state.selection.main.assoc && !UU.state.facet(ij) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: UU
        } = this, jU = UU.contentDOM, eU = window.getComputedStyle(jU), FU = this.heightOracle, OU = eU.whiteSpace;
        this.defaultTextDirection = "rtl" == eU.direction ? wj.RTL : wj.LTR;
        let pU = this.heightOracle.mustRefreshForWrapping(OU) || "refresh" === this.mustMeasureContent,
          KU = jU.getBoundingClientRect(),
          TU = pU || this.mustMeasureContent || this.contentDOMHeight != KU.height;
        this.contentDOMHeight = KU.height, this.mustMeasureContent = !1;
        let wU = 0,
          qU = 0;
        if (KU.width && KU.height) {
          let {
            scaleX: UU,
            scaleY: eU
          } = vU(jU, KU);
          (UU > .005 && Math.abs(this.scaleX - UU) > .005 || eU > .005 && Math.abs(this.scaleY - eU) > .005) && (this.scaleX = UU, this.scaleY = eU, wU |= 16, pU = TU = !0)
        }
        let uU = (parseInt(eU.paddingTop) || 0) * this.scaleY,
          AU = (parseInt(eU.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == uU && this.paddingBottom == AU || (this.paddingTop = uU, this.paddingBottom = AU, wU |= 18), this.editorWidth != UU.scrollDOM.clientWidth && (FU.lineWrapping && (TU = !0), this.editorWidth = UU.scrollDOM.clientWidth, wU |= 16);
        let lU = PU(this.view.contentDOM, !1).y;
        lU != this.scrollParent && (this.scrollParent = lU, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let JU = this.getScrollOffset();
        this.scrollOffset != JU && (this.scrollAnchorHeight = -1, this.scrollOffset = JU), this.scrolledToBottom = Oj(this.scrollParent || UU.win);
        let WU = (this.printing ? nF : eF)(jU, this.paddingTop),
          aU = WU.top - this.pixelViewport.top,
          zU = WU.bottom - this.pixelViewport.bottom;
        this.pixelViewport = WU;
        let fU = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (fU != this.inView && (this.inView = fU, fU && (TU = !0)), !this.inView && !this.scrollTarget && ! function(UU) {
            let jU = UU.getBoundingClientRect(),
              eU = UU.ownerDocument.defaultView || window;
            return jU.left < eU.innerWidth && jU.right > 0 && jU.top < eU.innerHeight && jU.bottom > 0
          }(UU.dom)) return 0;
        let tU = KU.width;
        if (this.contentDOMWidth == tU && this.editorHeight == UU.scrollDOM.clientHeight || (this.contentDOMWidth = KU.width, this.editorHeight = UU.scrollDOM.clientHeight, wU |= 16), TU) {
          let jU = UU.docView.measureVisibleLineHeights(this.viewport);
          if (FU.mustRefreshForHeights(jU) && (pU = !0), pU || FU.lineWrapping && Math.abs(tU - this.contentDOMWidth) > FU.charWidth) {
            let {
              lineHeight: eU,
              charWidth: nU,
              textHeight: KU
            } = UU.docView.measureTextSize();
            pU = eU > 0 && FU.refresh(OU, eU, nU, KU, Math.max(5, tU / nU), jU), pU && (UU.docView.minWidth = 0, wU |= 16)
          }
          aU > 0 && zU > 0 ? qU = Math.max(aU, zU) : aU < 0 && zU < 0 && (qU = Math.min(aU, zU)), Vn();
          for (let eU of this.viewports) {
            let OU = eU.from == this.viewport.from ? jU : UU.docView.measureVisibleLineHeights(eU);
            this.heightMap = (pU ? kn.empty().applyChanges(this.stateDeco, nU.F.empty, this.heightOracle, [new we(0, 0, 0, UU.state.doc.length)]) : this.heightMap).updateHeight(FU, 0, pU, new gn(eU.from, OU))
          }
          hn && (wU |= 2)
        }
        let HU = !this.viewportIsAppropriate(this.viewport, qU) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return HU && (2 & wU && (wU |= this.updateScaler()), this.viewport = this.getViewport(qU, this.scrollTarget), wU |= this.updateForViewport()), (2 & wU || HU) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(pU ? [] : this.lineGaps, UU)), wU |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, UU.docView.enforceCursorAssoc()), wU
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(UU, jU) {
        let eU = .5 - Math.max(-.5, Math.min(.5, UU / 1e3 / 2)),
          nU = this.heightMap,
          FU = this.heightOracle,
          {
            visibleTop: OU,
            visibleBottom: pU
          } = this,
          KU = new KF(nU.lineAt(OU - 1e3 * eU, Cn.ByHeight, FU, 0, 0).from, nU.lineAt(pU + 1e3 * (1 - eU), Cn.ByHeight, FU, 0, 0).to);
        if (jU) {
          let {
            head: UU
          } = jU.range;
          if (UU < KU.from || UU > KU.to) {
            let eU, OU = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              pU = nU.lineAt(UU, Cn.ByPos, FU, 0, 0);
            eU = "center" == jU.y ? (pU.top + pU.bottom) / 2 - OU / 2 : "start" == jU.y || "nearest" == jU.y && UU < KU.from ? pU.top : pU.bottom - OU, KU = new KF(nU.lineAt(eU - 500, Cn.ByHeight, FU, 0, 0).from, nU.lineAt(eU + OU + 500, Cn.ByHeight, FU, 0, 0).to)
          }
        }
        return KU
      }
      mapViewport(UU, jU) {
        let eU = jU.mapPos(UU.from, -1),
          nU = jU.mapPos(UU.to, 1);
        return new KF(this.heightMap.lineAt(eU, Cn.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(nU, Cn.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(UU) {
        let {
          from: jU,
          to: eU
        } = UU, nU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: FU
        } = this.heightMap.lineAt(jU, Cn.ByPos, this.heightOracle, 0, 0), {
          bottom: OU
        } = this.heightMap.lineAt(eU, Cn.ByPos, this.heightOracle, 0, 0), {
          visibleTop: pU,
          visibleBottom: KU
        } = this;
        return (0 == jU || FU <= pU - Math.max(10, Math.min(-nU, 250))) && (eU == this.state.doc.length || OU >= KU + Math.max(10, Math.min(nU, 250))) && FU > pU - 2e3 && OU < KU + 2e3
      }
      mapLineGaps(UU, jU) {
        if (!UU.length || jU.empty) return UU;
        let eU = [];
        for (let nU of UU) jU.touchesRange(nU.from, nU.to) || eU.push(new FF(jU.mapPos(nU.from), jU.mapPos(nU.to), nU.size, nU.displaySize));
        return eU
      }
      ensureLineGaps(UU, jU) {
        let eU = this.heightOracle.lineWrapping,
          FU = eU ? 1e4 : 2e3,
          OU = FU >> 1,
          pU = FU << 1;
        if (this.defaultTextDirection != wj.LTR && !eU) return [];
        let KU = [],
          TU = (FU, pU, wU, qU) => {
            if (pU - FU < OU) return;
            let uU = this.state.selection.main,
              AU = [uU.from];
            uU.empty || AU.push(uU.to);
            for (let UU of AU)
              if (UU > FU && UU < pU) return TU(FU, UU - 10, wU, qU), void TU(UU + 10, pU, wU, qU);
            let lU = function(UU, jU) {
              for (let eU of UU)
                if (jU(eU)) return eU;
              return
            }(UU, (UU => UU.from >= wU.from && UU.to <= wU.to && Math.abs(UU.from - FU) < OU && Math.abs(UU.to - pU) < OU && !AU.some((jU => UU.from < jU && UU.to > jU))));
            if (!lU) {
              if (pU < wU.to && jU && eU && jU.zeU.some((UU => UU.from <= pU && UU.to >= pU))) {
                let UU = jU.moveToLineBoundary(nU.l.cursor(pU), !1, !0).head;
                UU > FU && (pU = UU)
              }
              let UU = this.gapSize(wU, FU, pU, qU);
              lU = new FF(FU, pU, UU, eU || UU < 2e6 ? UU : 2e6)
            }
            KU.push(lU)
          },
          wU = jU => {
            if (jU.length < pU || jU.type != BU.Text) return;
            let OU = function(UU, jU, eU) {
              let FU = [],
                OU = UU,
                pU = 0;
              nU.y.spans(eU, UU, jU, {
                span() {},
                point(UU, jU) {
                  UU > OU && (FU.push({
                    from: OU,
                    to: UU
                  }), pU += UU - OU), OU = jU
                }
              }, 20), OU < jU && (FU.push({
                from: OU,
                to: jU
              }), pU += jU - OU);
              return {
                total: pU,
                pA: FU
              }
            }(jU.from, jU.to, this.stateDeco);
            if (OU.total < pU) return;
            let KU, wU, qU = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (eU) {
              let UU, eU, nU = FU / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != qU) {
                let FU = wF(OU, qU),
                  pU = ((this.visibleBottom - this.visibleTop) / 2 + nU) / jU.height;
                UU = FU - pU, eU = FU + pU
              } else UU = (this.visibleTop - jU.top - nU) / jU.height, eU = (this.visibleBottom - jU.top + nU) / jU.height;
              KU = TF(OU, UU), wU = TF(OU, eU)
            } else {
              let eU = OU.total * this.heightOracle.charWidth,
                nU = FU * this.heightOracle.charWidth,
                pU = 0;
              if (eU > 2e6)
                for (let FU of UU) FU.from >= jU.from && FU.from < jU.to && FU.size != FU.displaySize && FU.from * this.heightOracle.charWidth + pU < this.pixelViewport.left && (pU = FU.size - FU.displaySize);
              let TU, uU, AU = this.pixelViewport.left + pU,
                lU = this.pixelViewport.right + pU;
              if (null != qU) {
                let UU = wF(OU, qU),
                  jU = ((lU - AU) / 2 + nU) / eU;
                TU = UU - jU, uU = UU + jU
              } else TU = (AU - nU) / eU, uU = (lU + nU) / eU;
              KU = TF(OU, TU), wU = TF(OU, uU)
            }
            KU > jU.from && TU(jU.from, KU, jU, OU), wU < jU.to && TU(wU, jU.to, jU, OU)
          };
        for (let nU of this.viewportLines) Array.isArray(nU.type) ? nU.type.forEach(wU) : wU(nU);
        return KU
      }
      gapSize(UU, jU, eU, nU) {
        let FU = wF(nU, eU) - wF(nU, jU);
        return this.heightOracle.lineWrapping ? UU.height * FU : nU.total * this.heightOracle.charWidth * FU
      }
      updateLineGaps(UU) {
        FF.same(UU, this.lineGaps) || (this.lineGaps = UU, this.lineGapDeco = ZU.set(UU.map((UU => UU.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(UU) {
        let jU = this.stateDeco;
        this.lineGaps.length && (jU = jU.concat(this.lineGapDeco));
        let eU = [];
        nU.y.spans(jU, this.viewport.from, this.viewport.to, {
          span(UU, jU) {
            eU.push({
              from: UU,
              to: jU
            })
          },
          point() {}
        }, 20);
        let FU = 0;
        if (eU.length != this.zeU.length) FU = 12;
        else
          for (let nU = 0; nU < eU.length && !(8 & FU); nU++) {
            let jU = this.zeU[nU],
              OU = eU[nU];
            jU.from == OU.from && jU.to == OU.to || (FU |= 4, UU && UU.mapPos(jU.from, -1) == OU.from && UU.mapPos(jU.to, 1) == OU.to || (FU |= 8))
          }
        return this.zeU = eU, FU
      }
      lineBlockAt(UU) {
        return UU >= this.viewport.from && UU <= this.viewport.to && this.viewportLines.find((jU => jU.from <= UU && jU.to >= UU)) || lF(this.heightMap.lineAt(UU, Cn.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(UU) {
        return UU >= this.viewportLines[0].top && UU <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((jU => jU.top <= UU && jU.bottom >= UU)) || lF(this.heightMap.lineAt(this.scaler.fromDOM(UU), Cn.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(UU) {
        let jU = this.lineBlockAtHeight(UU + 8);
        return jU.from >= this.viewport.from || this.viewportLines[0].top - UU > 200 ? jU : this.viewportLines[0]
      }
      elementAtHeight(UU) {
        return lF(this.heightMap.blockAt(this.scaler.fromDOM(UU), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class KF {
      constructor(UU, jU) {
        this.from = UU, this.to = jU
      }
    }

    function TF(UU, jU) {
      let {
        total: eU,
        pA: nU
      } = UU;
      if (jU <= 0) return nU[0].from;
      if (jU >= 1) return nU[nU.length - 1].to;
      let FU = Math.floor(eU * jU);
      for (let OU = 0;; OU++) {
        let {
          from: UU,
          to: jU
        } = nU[OU], eU = jU - UU;
        if (FU <= eU) return UU + FU;
        FU -= eU
      }
    }

    function wF(UU, jU) {
      let eU = 0;
      for (let {
          from: nU,
          to: FU
        }
        of UU.pA) {
        if (jU <= FU) {
          eU += jU - nU;
          break
        }
        eU += FU - nU
      }
      return eU / UU.total
    }
    const qF = {
      toDOM: UU => UU,
      fromDOM: UU => UU,
      scale: 1,
      eq(UU) {
        return UU == this
      }
    };

    function uF(UU) {
      let jU = UU.facet(Ue).filter((UU => "function" != typeof UU)),
        eU = UU.facet(ee).filter((UU => "function" != typeof UU));
      return eU.length && jU.push(nU.y.join(eU)), jU
    }
    class AF {
      constructor(UU, jU, eU) {
        let nU = 0,
          FU = 0,
          OU = 0;
        this.viewports = eU.map((eU => {
          let {
            from: FU,
            to: OU
          } = eU, pU = jU.lineAt(FU, Cn.ByPos, UU, 0, 0).top, KU = jU.lineAt(OU, Cn.ByPos, UU, 0, 0).bottom;
          return nU += KU - pU, {
            from: FU,
            to: OU,
            top: pU,
            bottom: KU,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - nU) / (jU.height - nU);
        for (let pU of this.viewports) pU.domTop = OU + (pU.top - FU) * this.scale, OU = pU.domBottom = pU.domTop + (pU.bottom - pU.top), FU = pU.bottom
      }
      toDOM(UU) {
        for (let jU = 0, eU = 0, nU = 0;; jU++) {
          let FU = jU < this.viewports.length ? this.viewports[jU] : null;
          if (!FU || UU < FU.top) return nU + (UU - eU) * this.scale;
          if (UU <= FU.bottom) return FU.domTop + (UU - FU.top);
          eU = FU.bottom, nU = FU.domBottom
        }
      }
      fromDOM(UU) {
        for (let jU = 0, eU = 0, nU = 0;; jU++) {
          let FU = jU < this.viewports.length ? this.viewports[jU] : null;
          if (!FU || UU < FU.domTop) return eU + (UU - nU) / this.scale;
          if (UU <= FU.domBottom) return FU.top + (UU - FU.domTop);
          eU = FU.bottom, nU = FU.domBottom
        }
      }
      eq(UU) {
        return UU instanceof AF && (this.scale == UU.scale && this.viewports.length == UU.viewports.length && this.viewports.every(((jU, eU) => jU.from == UU.viewports[eU].from && jU.to == UU.viewports[eU].to)))
      }
    }

    function lF(UU, jU) {
      if (1 == jU.scale) return UU;
      let eU = jU.toDOM(UU.top),
        nU = jU.toDOM(UU.bottom);
      return new Qn(UU.from, UU.length, eU, nU - eU, Array.isArray(UU._content) ? UU._content.map((UU => lF(UU, jU))) : UU._content)
    }
    const JF = nU.q.define({
        combine: UU => UU.join(" ")
      }),
      WF = nU.q.define({
        combine: UU => UU.indexOf(!0) > -1
      }),
      aF = FU.b.newName(),
      zF = FU.b.newName(),
      fF = FU.b.newName(),
      tF = {
        "&light": "." + zF,
        "&dark": "." + fF
      };

    function HF(UU, jU, eU) {
      return new FU.b(jU, {
        finish: jU => /&/.test(jU) ? jU.replace(/&\w*/, (jU => {
          if ("&" == jU) return UU;
          if (!eU || !eU[jU]) throw new RangeError(`Unsupported selector: ${jU}`);
          return eU[jU]
        })) : UU + " " + jU
      })
    }
    const DF = HF("." + aF, {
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
      }, tF),
      RF = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      LF = LU.ie && LU.ie_version <= 11;
    class SF {
      constructor(UU) {
        this.view = UU, this.active = !1, this.editContext = null, this.selectionRange = new dU, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = UU.contentDOM, this.observer = new MutationObserver((jU => {
          for (let UU of jU) this.queue.push(UU);
          (LU.ie && LU.ie_version <= 11 || LU.ios && UU.composing) && jU.some((UU => "childList" == UU.type && UU.removedNodes.length || "characterData" == UU.type && UU.oldValue.length > UU.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !LU.android || !1 === UU.constructor.EDIT_CONTEXT || LU.chrome && LU.chrome_version < 126 || (this.editContext = new XF(UU), UU.state.facet(sj) && (UU.contentDOM.editContext = this.editContext.editContext)), LF && (this.onCharData = UU => {
          this.queue.push({
            target: UU.target,
            type: "characterData",
            oldValue: UU.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.nD = this.nD.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var UU;
          (null === (UU = this.view.docView) || void 0 === UU ? void 0 : UU.lastUpdate) < Date.now() - 75 && this.nD()
        })), this.resizeScroll.observe(UU.scrollDOM)), this.addWindowListeners(this.win = UU.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((UU => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), UU.length > 0 && UU[UU.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((UU => {
          UU.length > 0 && UU[UU.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(UU) {
        this.view.inputState.runHandlers("scroll", UU), this.intersecting && this.view.measure()
      }
      onScroll(UU) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(UU)
      }
      nD() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(UU) {
        ("change" != UU.type && UU.type || UU.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(UU) {
        if (this.gapIntersection && (UU.length != this.gaps.length || this.gaps.some(((jU, eU) => jU != UU[eU])))) {
          this.gapIntersection.disconnect();
          for (let jU of UU) this.gapIntersection.observe(jU);
          this.gaps = UU
        }
      }
      onSelectionChange(UU) {
        let jU = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: eU
        } = this, nU = this.selectionRange;
        if (eU.state.facet(sj) ? eU.root.activeElement != this.dom : !gU(this.dom, nU)) return;
        let FU = nU.anchorNode && eU.docView.tile.nearest(nU.anchorNode);
        FU && FU.isWidget() && FU.widget.ignoreEvent(UU) ? jU || (this.selectionChanged = !1) : (LU.ie && LU.ie_version <= 11 || LU.android && LU.chrome) && !eU.state.selection.main.empty && nU.focusNode && CU(nU.focusNode, nU.focusOffset, nU.anchorNode, nU.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: UU
        } = this, jU = yU(UU.root);
        if (!jU) return !1;
        let eU = LU.safari && 11 == UU.root.nodeType && UU.root.activeElement == this.dom && function(UU, jU) {
          if (jU.getComposedRanges) {
            let eU = jU.getComposedRanges(UU.root)[0];
            if (eU) return NF(UU, eU)
          }
          let eU = null;

          function nU(UU) {
            UU.preventDefault(), UU.stopImmediatePropagation(), eU = UU.getTargetRanges()[0]
          }
          return UU.contentDOM.addEventListener("beforeinput", nU, !0), UU.dom.ownerDocument.execCommand("indent"), UU.contentDOM.removeEventListener("beforeinput", nU, !0), eU ? NF(UU, eU) : null
        }(this.view, jU) || jU;
        if (!eU || this.selectionRange.eq(eU)) return !1;
        let nU = gU(this.dom, eU);
        return nU && !this.selectionChanged && UU.inputState.lastFocusTime > Date.now() - 200 && UU.inputState.lastTouchTime < Date.now() - 300 && function(UU, jU) {
          let eU = jU.focusNode,
            nU = jU.focusOffset;
          if (!eU || jU.anchorNode != eU || jU.anchorOffset != nU) return !1;
          for (nU = Math.min(nU, bU(eU));;)
            if (nU) {
              if (1 != eU.nodeType) return !1;
              let UU = eU.childNodes[nU - 1];
              "false" == UU.contentEditable ? nU-- : (eU = UU, nU = bU(eU))
            } else {
              if (eU == UU) return !0;
              nU = mU(eU), eU = eU.parentNode
            }
        }(this.dom, eU) ? (this.view.inputState.lastFocusTime = 0, UU.docView.updateSelection(), !1) : (this.selectionRange.setRange(eU), nU && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(UU, jU) {
        this.selectionRange.set(UU.node, UU.offset, jU.node, jU.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let UU = 0,
          jU = null;
        for (let eU = this.dom; eU;)
          if (1 == eU.nodeType) !jU && UU < this.scrollTargets.length && this.scrollTargets[UU] == eU ? UU++ : jU || (jU = this.scrollTargets.slice(0, UU)), jU && jU.push(eU), eU = eU.assignedSlot || eU.parentNode;
          else {
            if (11 != eU.nodeType) break;
            eU = eU.host
          } if (UU < this.scrollTargets.length && !jU && (jU = this.scrollTargets.slice(0, UU)), jU) {
          for (let UU of this.scrollTargets) UU.removeEventListener("scroll", this.onScroll);
          for (let UU of this.scrollTargets = jU) UU.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(UU) {
        if (!this.active) return UU();
        try {
          return this.stop(), UU()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, RF), LF && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), LF && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(UU, jU) {
        var eU;
        if (!this.delayedAndroidKey) {
          let UU = () => {
            let UU = this.delayedAndroidKey;
            if (UU) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = UU.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && UU.force && Fj(this.dom, UU.key, UU.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(UU)
        }
        this.delayedAndroidKey && "Enter" != UU || (this.delayedAndroidKey = {
          key: UU,
          keyCode: jU,
          force: this.lastChange < Date.now() - 50 || !!(null === (eU = this.delayedAndroidKey) || void 0 === eU ? void 0 : eU.force)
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
        for (let UU of this.observer.takeRecords()) this.queue.push(UU);
        return this.queue
      }
      processRecords() {
        let UU = this.pendingRecords();
        UU.length && (this.queue = []);
        let jU = -1,
          eU = -1,
          nU = !1;
        for (let FU of UU) {
          let UU = this.readMutation(FU);
          UU && (UU.typeOver && (nU = !0), -1 == jU ? ({
            from: jU,
            to: eU
          } = UU) : (jU = Math.min(UU.from, jU), eU = Math.max(UU.to, eU)))
        }
        return {
          from: jU,
          to: eU,
          typeOver: nU
        }
      }
      readChange() {
        let {
          from: UU,
          to: jU,
          typeOver: eU
        } = this.processRecords(), nU = this.selectionChanged && gU(this.dom, this.selectionRange);
        if (UU < 0 && !nU) return null;
        UU > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let FU = new en(this.view, UU, jU, eU);
        return this.view.docView.domChanged = {
          newSel: FU.newSel ? FU.newSel.main : null
        }, FU
      }
      flush() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        UU && this.readSelectionRange();
        let jU = this.readChange();
        if (!jU) return this.view.requestMeasure(), !1;
        let eU = this.view.state,
          nU = Fn(this.view, jU);
        return this.view.state == eU && (jU.domChanged || jU.newSel && !Kn(this.view.state.selection, jU.newSel.main)) && this.view.update([]), nU
      }
      readMutation(UU) {
        let jU = this.view.docView.tile.nearest(UU.target);
        if (!jU || jU.isWidget()) return null;
        if (jU.markDirty("attributes" == UU.type), "childList" == UU.type) {
          let eU = cF(jU, UU.previousSibling || UU.target.previousSibling, -1),
            nU = cF(jU, UU.nextSibling || UU.target.nextSibling, 1);
          return {
            from: eU ? jU.posAfter(eU) : jU.posAtStart,
            to: nU ? jU.posBefore(nU) : jU.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == UU.type ? {
          from: jU.posAtStart,
          to: jU.posAtEnd,
          typeOver: UU.target.nodeValue == UU.oldValue
        } : null
      }
      setWindow(UU) {
        UU != this.win && (this.removeWindowListeners(this.win), this.win = UU, this.addWindowListeners(this.win))
      }
      addWindowListeners(UU) {
        UU.addEventListener("resize", this.nD), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : UU.addEventListener("beforeprint", this.onPrint), UU.addEventListener("scroll", this.onScroll), UU.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(UU) {
        UU.removeEventListener("scroll", this.onScroll), UU.removeEventListener("resize", this.nD), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : UU.removeEventListener("beforeprint", this.onPrint), UU.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(UU) {
        this.editContext && (this.editContext.update(UU), UU.startState.facet(sj) != UU.state.facet(sj) && (UU.view.contentDOM.editContext = UU.state.facet(sj) ? this.editContext.editContext : null))
      }
      destroy() {
        var UU, jU, eU;
        this.stop(), null === (UU = this.intersection) || void 0 === UU || UU.disconnect(), null === (jU = this.gapIntersection) || void 0 === jU || jU.disconnect(), null === (eU = this.resizeScroll) || void 0 === eU || eU.disconnect();
        for (let nU of this.scrollTargets) nU.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function cF(UU, jU, eU) {
      for (; jU;) {
        let nU = Ae.get(jU);
        if (nU && nU.parent == UU) return nU;
        let FU = jU.parentNode;
        jU = FU != UU.dom ? FU : eU > 0 ? jU.nextSibling : jU.previousSibling
      }
      return null
    }

    function NF(UU, jU) {
      let eU = jU.startContainer,
        nU = jU.startOffset,
        FU = jU.endContainer,
        OU = jU.endOffset,
        pU = UU.docView.domAtPos(UU.state.selection.main.anchor, 1);
      return CU(pU.node, pU.offset, FU, OU) && ([eU, nU, FU, OU] = [FU, OU, eU, nU]), {
        anchorNode: eU,
        anchorOffset: nU,
        focusNode: FU,
        focusOffset: OU
      }
    }
    class XF {
      constructor(UU) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(UU.state);
        let jU = this.editContext = new window.EditContext({
          text: UU.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, UU.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(UU.state.selection.main.head)
        });
        this.handlers.textupdate = eU => {
          let FU = UU.state.selection.main,
            {
              anchor: OU,
              head: pU
            } = FU,
            KU = this.toEditorPos(eU.updateRangeStart),
            TU = this.toEditorPos(eU.updateRangeEnd);
          UU.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: eU.updateRangeStart,
            editorBase: KU,
            drifted: !1
          });
          let wU = TU - KU > eU.text.length;
          KU == this.from && OU < this.from ? KU = OU : TU == this.to && OU > this.to && (TU = OU);
          let qU = pn(UU.state.sliceDoc(KU, TU), eU.text, (wU ? FU.from : FU.to) - KU, wU ? "end" : null);
          if (!qU) {
            let jU = nU.l.single(this.toEditorPos(eU.selectionStart), this.toEditorPos(eU.selectionEnd));
            return void(Kn(jU, FU) || UU.dispatch({
              selection: jU,
              userEvent: "select"
            }))
          }
          let uU = {
            from: qU.from + KU,
            to: qU.toA + KU,
            insert: nU.F.of(eU.text.slice(qU.from, qU.toB).split("\n"))
          };
          if ((LU.mac || LU.android) && uU.from == pU - 1 && /^\. ?$/.test(eU.text) && "off" == UU.contentDOM.getAttribute("autocorrect") && (uU = {
              from: KU,
              to: TU,
              insert: nU.F.of([eU.text.replace(".", " ")])
            }), this.pendingContextChange = uU, !UU.state.readOnly) {
            let jU = this.to - this.from + (uU.to - uU.from + uU.insert.length);
            On(UU, uU, nU.l.single(this.toEditorPos(eU.selectionStart, jU), this.toEditorPos(eU.selectionEnd, jU)))
          }
          this.pendingContextChange && (this.revertPending(UU.state), this.setSelection(UU.state)), uU.from < uU.to && !uU.insert.length && UU.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(jU.text.slice(Math.max(0, eU.updateRangeStart - 1), Math.min(jU.text.length, eU.updateRangeStart + 1))) && this.handlers.compositionend(eU)
        }, this.handlers.characterboundsupdate = eU => {
          let nU = [],
            FU = null;
          for (let jU = this.toEditorPos(eU.rangeStart), OU = this.toEditorPos(eU.rangeEnd); jU < OU; jU++) {
            let eU = UU.coordsForChar(jU);
            FU = eU && new DOMRect(eU.left, eU.top, eU.right - eU.left, eU.bottom - eU.top) || FU || new DOMRect, nU.push(FU)
          }
          jU.updateCharacterBounds(eU.rangeStart, nU)
        }, this.handlers.textformatupdate = jU => {
          let eU = [];
          for (let UU of jU.getTextFormats()) {
            let jU = UU.underlineStyle,
              nU = UU.underlineThickness;
            if (!/none/i.test(jU) && !/none/i.test(nU)) {
              let FU = this.toEditorPos(UU.rangeStart),
                OU = this.toEditorPos(UU.rangeEnd);
              if (FU < OU) {
                let UU = `text-decoration: underline ${/^[a-z]/.test(jU)?jU+" ":"Dashed"==jU?"dashed ":"Squiggle"==jU?"wavy ":""}${/thin/i.test(nU)?1:2}px`;
                eU.push(ZU.mark({
                  attributes: {
                    style: UU
                  }
                }).range(FU, OU))
              }
            }
          }
          UU.dispatch({
            effects: mj.of(ZU.set(eU))
          })
        }, this.handlers.compositionstart = () => {
          UU.inputState.composing < 0 && (UU.inputState.composing = 0, UU.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (UU.inputState.composing = -1, UU.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: jU
            } = this.composing;
            this.composing = null, jU && this.reset(UU.state)
          }
        };
        for (let eU in this.handlers) jU.addEventListener(eU, this.handlers[eU]);
        this.measureReq = {
          read: UU => {
            this.editContext.updateControlBounds(UU.contentDOM.getBoundingClientRect());
            let jU = yU(UU.root);
            jU && jU.rangeCount && this.editContext.updateSelectionBounds(jU.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(UU) {
        let jU = 0,
          eU = !1,
          nU = this.pendingContextChange;
        return UU.changes.iterChanges(((FU, OU, pU, KU, TU) => {
          if (eU) return;
          let wU = TU.length - (OU - FU);
          if (nU && OU >= nU.to) {
            if (nU.from == FU && nU.to == OU && nU.insert.eq(TU)) return nU = this.pendingContextChange = null, jU += wU, void(this.to += wU);
            nU = null, this.revertPending(UU.state)
          }
          if (FU += jU, (OU += jU) <= this.from) this.from += wU, this.to += wU;
          else if (FU < this.to) {
            if (FU < this.from || OU > this.to || this.to - this.from + TU.length > 3e4) return void(eU = !0);
            this.editContext.updateText(this.toContextPos(FU), this.toContextPos(OU), TU.toString()), this.to += wU
          }
          jU += wU
        })), nU && !eU && this.revertPending(UU.state), !eU
      }
      update(UU) {
        let jU = this.pendingContextChange,
          eU = UU.startState.selection.main;
        this.composing && (this.composing.drifted || !UU.changes.touchesRange(eU.from, eU.to) && UU.transactions.some((UU => !UU.isUserEvent("input.type") && UU.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = UU.changes.mapPos(this.composing.editorBase)) : this.applyEdits(UU) && this.rangeIsValid(UU.state) ? (UU.docChanged || UU.selectionSet || jU) && this.setSelection(UU.state) : (this.pendingContextChange = null, this.reset(UU.state)), (UU.geometryChanged || UU.docChanged || UU.selectionSet) && UU.view.requestMeasure(this.measureReq)
      }
      resetRange(UU) {
        let {
          head: jU
        } = UU.selection.main;
        this.from = Math.max(0, jU - 1e4), this.to = Math.min(UU.doc.length, jU + 1e4)
      }
      reset(UU) {
        this.resetRange(UU), this.editContext.updateText(0, this.editContext.text.length, UU.doc.sliceString(this.from, this.to)), this.setSelection(UU)
      }
      revertPending(UU) {
        let jU = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(jU.from), this.toContextPos(jU.from + jU.insert.length), UU.doc.sliceString(jU.from, jU.to))
      }
      setSelection(UU) {
        let {
          main: jU
        } = UU.selection, eU = this.toContextPos(Math.max(this.from, Math.min(this.to, jU.anchor))), nU = this.toContextPos(jU.head);
        this.editContext.selectionStart == eU && this.editContext.selectionEnd == nU || this.editContext.updateSelection(eU, nU)
      }
      rangeIsValid(UU) {
        let {
          head: jU
        } = UU.selection.main;
        return !(this.from > 0 && jU - this.from < 500 || this.to < UU.doc.length && this.to - jU < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        UU = Math.min(UU, jU);
        let eU = this.composing;
        return eU && eU.drifted ? eU.editorBase + (UU - eU.contextBase) : UU + this.from
      }
      toContextPos(UU) {
        let jU = this.composing;
        return jU && jU.drifted ? jU.contextBase + (UU - jU.editorBase) : UU - this.from
      }
      destroy() {
        for (let UU in this.handlers) this.editContext.removeEventListener(UU, this.handlers[UU])
      }
    }
    class oF {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get zeU() {
        return this.viewState.zeU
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
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var jU;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), UU.parent && UU.parent.appendChild(this.dom);
        let {
          dispatch: eU
        } = UU;
        this.dispatchTransactions = UU.dispatchTransactions || eU && (UU => UU.forEach((UU => eU(UU, this)))) || (UU => this.update(UU)), this.dispatch = this.dispatch.bind(this), this._root = UU.root || function(UU) {
          for (; UU;) {
            if (UU && (9 == UU.nodeType || 11 == UU.nodeType && UU.host)) return UU;
            UU = UU.assignedSlot || UU.parentNode
          }
          return null
        }(UU.parent) || document, this.viewState = new pF(this, UU.state || nU.n.create(UU)), UU.scrollTo && UU.scrollTo.is(Cj) && (this.viewState.scrollTarget = UU.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(Mj).map((UU => new vj(UU)));
        for (let nU of this.plugins) nU.update(this);
        this.observer = new SF(this), this.inputState = new Tn(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Ge(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (jU = document.fonts) || void 0 === jU ? void 0 : jU.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        let FU = 1 == jU.length && jU[0] instanceof nU.H ? jU : 1 == jU.length && Array.isArray(jU[0]) ? jU[0] : [this.state.update(...jU)];
        this.dispatchTransactions(FU, this)
      }
      update(UU) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let jU, eU = !1,
          FU = !1,
          OU = this.state;
        for (let nU of UU) {
          if (nU.startState != OU) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          OU = nU.state
        }
        if (this.destroyed) return void(this.viewState.state = OU);
        let pU = this.hasFocus,
          KU = 0,
          TU = null;
        UU.some((UU => UU.annotation(Zn))) ? (this.inputState.notifiedFocused = pU, KU = 1) : pU != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = pU, TU = rn(OU, pU), TU || (KU = 1));
        let wU = this.observer.delayedAndroidKey,
          qU = null;
        if (wU ? (this.observer.clearDelayedAndroidKey(), qU = this.observer.readChange(), (qU && !this.state.doc.eq(OU.doc) || !this.state.selection.eq(OU.selection)) && (qU = null)) : this.observer.clear(), OU.facet(nU.n.phrases) != this.state.facet(nU.n.phrases)) return this.setState(OU);
        jU = qe.create(this, OU, UU), jU.flags |= KU;
        let uU = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let jU of UU) {
            if (uU && (uU = uU.map(jU.changes)), jU.scrollIntoView) {
              let {
                main: UU
              } = jU.state.selection, {
                x: eU,
                y: FU
              } = this.state.facet(oF.cursorScrollMargin);
              uU = new Qj(UU.empty ? UU : nU.l.cursor(UU.head, UU.head > UU.anchor ? -1 : 1), "nearest", "nearest", FU, eU)
            }
            for (let UU of jU.effects) UU.is(Cj) && (uU = UU.value.clip(this.state))
          }
          this.viewState.update(jU, uU), this.bidiCache = ZF.update(this.bidiCache, jU.changes), jU.empty || (this.updatePlugins(jU), this.inputState.update(jU)), eU = this.docView.update(jU), this.state.facet(Te) != this.styleModules && this.mountStyles(), FU = this.updateAttrs(), this.showAnnouncements(UU), this.docView.updateSelection(eU, UU.some((UU => UU.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (jU.startState.facet(JF) != jU.state.facet(JF) && (this.viewState.mustMeasureContent = !0), (eU || FU || uU || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), eU && this.docViewUpdate(), !jU.empty)
          for (let nU of this.state.facet(Yj)) try {
            nU(jU)
          } catch (AU) {
            kj(this.state, AU, "update listener")
          }(TU || qU) && Promise.resolve().then((() => {
            TU && this.state == TU.startState && this.dispatch(TU), qU && !Fn(this, qU) && wU.force && Fj(this.contentDOM, wU.key, wU.keyCode)
          }))
      }
      setState(UU) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = UU);
        this.updateState = 2;
        let jU = this.hasFocus;
        try {
          for (let UU of this.plugins) UU.destroy(this);
          this.viewState = new pF(this, UU), this.plugins = UU.facet(Mj).map((UU => new vj(UU))), this.pluginMap.clear();
          for (let UU of this.plugins) UU.update(this);
          this.docView.destroy(), this.docView = new Ge(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        jU && this.focus(), this.requestMeasure()
      }
      updatePlugins(UU) {
        let jU = UU.startState.facet(Mj),
          eU = UU.state.facet(Mj);
        if (jU != eU) {
          let nU = [];
          for (let FU of eU) {
            let eU = jU.indexOf(FU);
            if (eU < 0) nU.push(new vj(FU));
            else {
              let jU = this.plugins[eU];
              jU.mustUpdate = UU, nU.push(jU)
            }
          }
          for (let jU of this.plugins) jU.mustUpdate != UU && jU.destroy(this);
          this.plugins = nU, this.pluginMap.clear()
        } else
          for (let nU of this.plugins) nU.mustUpdate = UU;
        for (let nU = 0; nU < this.plugins.length; nU++) this.plugins[nU].update(this);
        jU != eU && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let jU of this.plugins) {
          let eU = jU.value;
          if (eU && eU.docViewUpdate) try {
            eU.docViewUpdate(this)
          } catch (UU) {
            kj(this.state, UU, "doc view update listener")
          }
        }
      }
      measure() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, UU && this.observer.forceFlush();
        let jU = null,
          eU = this.viewState.scrollParent,
          nU = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: FU,
            scrollAnchorHeight: OU
          } = this.viewState;
        Math.abs(nU - this.viewState.scrollOffset) > 1 && (OU = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let UU = 0;; UU++) {
            if (OU < 0)
              if (Oj(eU || this.win)) FU = -1, OU = this.viewState.heightMap.height;
              else {
                let UU = this.viewState.scrollAnchorAt(nU);
                FU = UU.from, OU = UU.top
              } this.updateState = 1;
            let KU = this.viewState.measure();
            if (!KU && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (UU > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let TU = [];
            4 & KU || ([this.measureRequests, TU] = [TU, this.measureRequests]);
            let wU = TU.map((UU => {
                try {
                  return UU.read(this)
                } catch (jU) {
                  return kj(this.state, jU), BF
                }
              })),
              qU = qe.create(this, this.state, []),
              uU = !1;
            qU.flags |= KU, jU ? jU.flags |= KU : jU = qU, this.updateState = 2, qU.empty || (this.updatePlugins(qU), this.inputState.update(qU), this.updateAttrs(), uU = this.docView.update(qU), uU && this.docViewUpdate());
            for (let UU = 0; UU < TU.length; UU++)
              if (wU[UU] != BF) try {
                let jU = TU[UU];
                jU.write && jU.write(wU[UU], this)
              } catch (pU) {
                kj(this.state, pU)
              }
            if (uU && this.docView.updateSelection(!0), !qU.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, OU = -1;
                  continue
                } {
                  let UU = ((FU < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(FU).top) - OU) / this.scaleY;
                  if ((UU > 1 || UU < -1) && (eU == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    nU += UU, eU ? eU.scrollTop += UU : this.win.scrollBy(0, UU), OU = -1;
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
        if (jU && !jU.empty)
          for (let KU of this.state.facet(Yj)) KU(jU)
      }
      get themeClasses() {
        return aF + " " + (this.state.facet(WF) ? fF : zF) + " " + this.state.facet(JF)
      }
      updateAttrs() {
        let UU = rF(this, Pj, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          jU = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(sj) ? "true" : "false",
            class: "cm-content",
            style: `${LU.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (jU["aria-readonly"] = "true"), rF(this, dj, jU);
        let eU = this.observer.ignore((() => {
          let eU = XU(this.contentDOM, this.contentAttrs, jU),
            nU = XU(this.dom, this.editorAttrs, UU);
          return eU || nU
        }));
        return this.editorAttrs = UU, this.contentAttrs = jU, eU
      }
      showAnnouncements(UU) {
        let jU = !0;
        for (let eU of UU)
          for (let UU of eU.effects)
            if (UU.is(oF.announce)) {
              jU && (this.announceDOM.textContent = ""), jU = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = UU.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(Te);
        let UU = this.state.facet(oF.cspNonce);
        FU.b.mount(this.root, this.styleModules.concat(DF).reverse(), UU ? {
          nonce: UU
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(UU) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), UU) {
          if (this.measureRequests.indexOf(UU) > -1) return;
          if (null != UU.key)
            for (let jU = 0; jU < this.measureRequests.length; jU++)
              if (this.measureRequests[jU].key === UU.key) return void(this.measureRequests[jU] = UU);
          this.measureRequests.push(UU)
        }
      }
      plugin(UU) {
        let jU = this.pluginMap.get(UU);
        return (void 0 === jU || jU && jU.plugin != UU) && this.pluginMap.set(UU, jU = this.plugins.find((jU => jU.plugin == UU)) || null), jU && jU.update(this).value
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
      elementAtHeight(UU) {
        return this.readMeasured(), this.viewState.elementAtHeight(UU)
      }
      lineBlockAtHeight(UU) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(UU)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(UU) {
        return this.viewState.lineBlockAt(UU)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(UU, jU, eU) {
        return se(this, UU, Ce(this, UU, jU, eU))
      }
      moveByGroup(UU, jU) {
        return se(this, UU, Ce(this, UU, jU, (jU => function(UU, jU, eU) {
          let FU = UU.state.charCategorizer(jU),
            OU = FU(eU);
          return UU => {
            let jU = FU(UU);
            return OU == nU.h.Space && (OU = jU), OU == jU
          }
        }(this, UU.head, jU))))
      }
      visualLineSide(UU, jU) {
        let eU = this.bidiSpans(UU),
          FU = this.textDirectionAt(UU.from),
          OU = eU[jU ? eU.length - 1 : 0];
        return nU.l.cursor(OU.side(jU, FU) + UU.from, OU.forward(!jU, FU) ? 1 : -1)
      }
      moveToLineBoundary(UU, jU) {
        return function(UU, jU, eU, FU) {
          let OU = Qe(UU, jU.head, jU.assoc || -1),
            pU = FU && OU.type == BU.Text && (UU.lineWrapping || OU.widgetLineBreaks) ? UU.coordsAtPos(jU.assoc < 0 && jU.head > OU.from ? jU.head - 1 : jU.head) : null;
          if (pU) {
            let jU = UU.dom.getBoundingClientRect(),
              FU = UU.textDirectionAt(OU.from),
              KU = UU.posAtCoords({
                x: eU == (FU == wj.LTR) ? jU.right - 1 : jU.left + 1,
                y: (pU.top + pU.bottom) / 2
              });
            if (null != KU) return nU.l.cursor(KU, eU ? -1 : 1)
          }
          return nU.l.cursor(eU ? OU.to : OU.from, eU ? -1 : 1)
        }(this, UU, jU, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(UU, jU, eU) {
        return se(this, UU, function(UU, jU, eU, FU) {
          let OU = jU.head,
            pU = eU ? 1 : -1;
          if (OU == (eU ? UU.state.doc.length : 0)) return nU.l.cursor(OU, jU.assoc);
          let KU, TU = jU.goalColumn,
            wU = UU.contentDOM.getBoundingClientRect(),
            qU = UU.coordsAtPos(OU, jU.assoc || ((jU.empty ? eU : jU.head == jU.from) ? 1 : -1)),
            uU = UU.documentTop;
          if (qU) null == TU && (TU = qU.left - wU.left), KU = pU < 0 ? qU.top : qU.bottom;
          else {
            let jU = UU.viewState.lineBlockAt(OU);
            null == TU && (TU = Math.min(wU.right - wU.left, UU.defaultCharacterWidth * (OU - jU.from))), KU = (pU < 0 ? jU.top : jU.bottom) + uU
          }
          let AU = wU.left + TU,
            lU = UU.viewState.heightOracle.textHeight >> 1,
            JU = null !== FU && void 0 !== FU ? FU : lU;
          for (let WU = 0;; WU += lU) {
            let jU = KU + (JU + WU) * pU,
              FU = Me(UU, {
                x: AU,
                y: jU
              }, !1, pU);
            if (eU ? jU > wU.bottom : jU < wU.top) return nU.l.cursor(FU.pos, FU.assoc);
            let OU = UU.coordsAtPos(FU.pos, FU.assoc),
              qU = OU ? (OU.top + OU.bottom) / 2 : 0;
            if (!OU || (eU ? qU > KU : qU < KU)) return nU.l.cursor(FU.pos, FU.assoc, void 0, TU)
          }
        }(this, UU, jU, eU))
      }
      domAtPos(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(UU, jU)
      }
      posAtDOM(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(UU, jU)
      }
      posAtCoords(UU) {
        let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let eU = Me(this, UU, jU);
        return eU && eU.pos
      }
      posAndSideAtCoords(UU) {
        let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), Me(this, UU, jU)
      }
      coordsAtPos(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let eU = this.docView.coordsAt(UU, jU);
        if (!eU || eU.left == eU.right) return eU;
        let nU = this.state.doc.lineAt(UU),
          FU = this.bidiSpans(nU);
        return MU(eU, FU[tj.find(FU, UU - nU.from, -1, jU)].dir == wj.LTR == jU > 0)
      }
      coordsForChar(UU) {
        return this.readMeasured(), this.docView.coordsForChar(UU)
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
      textDirectionAt(UU) {
        return !this.state.facet(yj) || UU < this.viewport.from || UU > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(UU))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(UU) {
        if (UU.length > EF) return cj(UU.length);
        let jU, eU = this.textDirectionAt(UU.from);
        for (let FU of this.bidiCache)
          if (FU.from == UU.from && FU.dir == eU && (FU.fresh || Hj(FU.isolates, jU = Oe(this, UU)))) return FU.order;
        jU || (jU = Oe(this, UU));
        let nU = Sj(UU.text, eU, jU);
        return this.bidiCache.push(new ZF(UU.from, UU.to, eU, jU, !0, nU)), nU
      }
      get hasFocus() {
        var UU;
        return (this.dom.ownerDocument.hasFocus() || LU.safari && (null === (UU = this.inputState) || void 0 === UU ? void 0 : UU.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          ej(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(UU) {
        this._root != UU && (this._root = UU, this.observer.setWindow((9 == UU.nodeType ? UU : UU.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let UU of this.plugins) UU.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var eU, FU, OU, pU;
        return Cj.of(new Qj("number" == typeof UU ? nU.l.cursor(UU) : UU, null !== (eU = jU.y) && void 0 !== eU ? eU : "nearest", null !== (FU = jU.x) && void 0 !== FU ? FU : "nearest", null !== (OU = jU.yMargin) && void 0 !== OU ? OU : 5, null !== (pU = jU.xMargin) && void 0 !== pU ? pU : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: UU,
          scrollLeft: jU
        } = this.scrollDOM, eU = this.viewState.scrollAnchorAt(UU);
        return Cj.of(new Qj(nU.l.cursor(eU.from), "start", "start", eU.top - UU, jU, !0))
      }
      setTabFocusMode(UU) {
        null == UU ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof UU ? this.inputState.tabFocusMode = UU ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + UU)
      }
      static domEventHandlers(UU) {
        return xj.define((() => ({})), {
          eventHandlers: UU
        })
      }
      static domEventObservers(UU) {
        return xj.define((() => ({})), {
          eventObservers: UU
        })
      }
      static theme(UU, jU) {
        let eU = FU.b.newName(),
          nU = [JF.of(eU), Te.of(HF(`.${eU}`, UU))];
        return jU && jU.dark && nU.push(WF.of(!0)), nU
      }
      static baseTheme(UU) {
        return nU.v.lowest(Te.of(HF("." + aF, UU, tF)))
      }
      static findFromDOM(UU) {
        var jU;
        let eU = UU.querySelector(".cm-content"),
          nU = eU && Ae.get(eU) || Ae.get(UU);
        return (null === (jU = null === nU || void 0 === nU ? void 0 : nU.root) || void 0 === jU ? void 0 : jU.view) || null
      }
    }
    oF.styleModule = Te, oF.inputHandler = Ij, oF.clipboardInputFilter = hj, oF.clipboardOutputFilter = Vj, oF.scrollHandler = gj, oF.focusChangeEffect = Gj, oF.perLineTextDirection = yj, oF.exceptionSink = rj, oF.updateListener = Yj, oF.editable = sj, oF.mouseSelectionStyle = Zj, oF.dragMovesSelection = Bj, oF.clickAddsSelectionRange = Ej, oF.ZF = Ue, oF.blockWrappers = je, oF.outerDecorations = ee, oF.atomicRanges = ne, oF.bidiIsolatedRanges = Fe, oF.cursorScrollMargin = nU.q.define({
      combine: UU => {
        let jU = 5,
          eU = 5;
        for (let nU of UU) "number" == typeof nU ? jU = eU = nU : ({
          x: jU,
          y: eU
        } = nU);
        return {
          x: jU,
          y: eU
        }
      }
    }), oF.scrollMargins = pe, oF.darkTheme = WF, oF.cspNonce = nU.q.define({
      combine: UU => UU.length ? UU[0] : ""
    }), oF.contentAttributes = dj, oF.editorAttributes = Pj, oF.lineWrapping = oF.contentAttributes.of({
      class: "cm-lineWrapping"
    }), oF.announce = nU.A.define();
    const EF = 4096,
      BF = {};
    class ZF {
      constructor(UU, jU, eU, nU, FU, OU) {
        this.from = UU, this.to = jU, this.dir = eU, this.isolates = nU, this.fresh = FU, this.order = OU
      }
      static update(UU, jU) {
        if (jU.empty && !UU.some((UU => UU.fresh))) return UU;
        let eU = [],
          nU = UU.length ? UU[UU.length - 1].dir : wj.LTR;
        for (let FU = Math.max(0, UU.length - 10); FU < UU.length; FU++) {
          let OU = UU[FU];
          OU.dir != nU || jU.touchesRange(OU.from, OU.to) || eU.push(new ZF(jU.mapPos(OU.from, 1), jU.mapPos(OU.to, -1), OU.dir, OU.isolates, !1, OU.order))
        }
        return eU
      }
    }

    function rF(UU, jU, eU) {
      for (let nU = UU.state.facet(jU), FU = nU.length - 1; FU >= 0; FU--) {
        let jU = nU[FU],
          OU = "function" == typeof jU ? jU(UU) : jU;
        OU && SU(OU, eU)
      }
      return eU
    }
    const YF = LU.mac ? "mac" : LU.windows ? "win" : LU.linux ? "linux" : "key";

    function IF(UU, jU, eU) {
      return jU.altKey && (UU = "Alt-" + UU), jU.ctrlKey && (UU = "Ctrl-" + UU), jU.metaKey && (UU = "Meta-" + UU), !1 !== eU && jU.shiftKey && (UU = "Shift-" + UU), UU
    }
    const GF = nU.v.default(oF.domEventHandlers({
        keydown: (UU, jU) => mF(yF(jU.state), UU, jU, "editor")
      })),
      hF = nU.q.define({
        enables: GF
      }),
      VF = new WeakMap;

    function yF(UU) {
      let jU = UU.facet(hF),
        eU = VF.get(jU);
      return eU || VF.set(jU, eU = function(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YF,
          eU = Object.create(null),
          nU = Object.create(null),
          FU = (UU, jU) => {
            let eU = nU[UU];
            if (null == eU) nU[UU] = jU;
            else if (eU != jU) throw new Error("Key binding " + UU + " is used both as a regular binding and as a multi-stroke prefix")
          },
          OU = (UU, nU, OU, pU, KU) => {
            var TU, wU;
            let qU = eU[UU] || (eU[UU] = Object.create(null)),
              uU = nU.split(/ (?!$)/).map((UU => function(UU, jU) {
                const eU = UU.split(/-(?!$)/);
                let nU, FU, OU, pU, KU = eU[eU.length - 1];
                "Space" == KU && (KU = " ");
                for (let TU = 0; TU < eU.length - 1; ++TU) {
                  const UU = eU[TU];
                  if (/^(cmd|meta|m)$/i.test(UU)) pU = !0;
                  else if (/^a(lt)?$/i.test(UU)) nU = !0;
                  else if (/^(c|ctrl|control)$/i.test(UU)) FU = !0;
                  else if (/^s(hift)?$/i.test(UU)) OU = !0;
                  else {
                    if (!/^mod$/i.test(UU)) throw new Error("Unrecognized modifier name: " + UU);
                    "mac" == jU ? pU = !0 : FU = !0
                  }
                }
                return nU && (KU = "Alt-" + KU), FU && (KU = "Ctrl-" + KU), pU && (KU = "Meta-" + KU), OU && (KU = "Shift-" + KU), KU
              }(UU, jU)));
            for (let jU = 1; jU < uU.length; jU++) {
              let eU = uU.slice(0, jU).join(" ");
              FU(eU, !0), qU[eU] || (qU[eU] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [jU => {
                  let nU = gF = {
                    view: jU,
                    prefix: eU,
                    scope: UU
                  };
                  return setTimeout((() => {
                    gF == nU && (gF = null)
                  }), QF), !0
                }]
              })
            }
            let AU = uU.join(" ");
            FU(AU, !1);
            let lU = qU[AU] || (qU[AU] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (wU = null === (TU = qU._any) || void 0 === TU ? void 0 : TU.run) || void 0 === wU ? void 0 : wU.slice()) || []
            });
            OU && lU.run.push(OU), pU && (lU.preventDefault = !0), KU && (lU.stopPropagation = !0)
          };
        for (let pU of UU) {
          let UU = pU.scope ? pU.scope.split(" ") : ["editor"];
          if (pU.any)
            for (let jU of UU) {
              let UU = eU[jU] || (eU[jU] = Object.create(null));
              UU._any || (UU._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: nU
              } = pU;
              for (let jU in UU) UU[jU].run.push((UU => nU(UU, CF)))
            }
          let nU = pU[jU] || pU.key;
          if (nU)
            for (let jU of UU) OU(jU, nU, pU.run, pU.preventDefault, pU.stopPropagation), pU.shift && OU(jU, "Shift-" + nU, pU.shift, pU.preventDefault, pU.stopPropagation)
        }
        return eU
      }(jU.reduce(((UU, jU) => UU.concat(jU)), []))), eU
    }

    function iF(UU, jU, eU) {
      return mF(yF(UU.state), jU, UU, eU)
    }
    let gF = null;
    const QF = 4e3;
    let CF = null;

    function mF(UU, jU, eU, FU) {
      CF = jU;
      let wU = function(UU) {
          var jU = !(KU && UU.metaKey && UU.shiftKey && !UU.ctrlKey && !UU.altKey || TU && UU.shiftKey && UU.key && 1 == UU.key.length || "Unidentified" == UU.key) && UU.key || (UU.shiftKey ? pU : OU)[UU.keyCode] || UU.key || "Unidentified";
          return "Esc" == jU && (jU = "Escape"), "Del" == jU && (jU = "Delete"), "Left" == jU && (jU = "ArrowLeft"), "Up" == jU && (jU = "ArrowUp"), "Right" == jU && (jU = "ArrowRight"), "Down" == jU && (jU = "ArrowDown"), jU
        }(jU),
        qU = (0, nU.K)(wU, 0),
        uU = (0, nU.M)(qU) == wU.length && " " != wU,
        AU = "",
        lU = !1,
        JU = !1,
        WU = !1;
      gF && gF.view == eU && gF.scope == FU && (AU = gF.prefix + " ", Jn.indexOf(jU.keyCode) < 0 && (JU = !0, gF = null));
      let aU, zU, fU = new Set,
        tU = UU => {
          if (UU) {
            for (let jU of UU.run)
              if (!fU.has(jU) && (fU.add(jU), jU(eU))) return UU.stopPropagation && (WU = !0), !0;
            UU.preventDefault && (UU.stopPropagation && (WU = !0), JU = !0)
          }
          return !1
        },
        HU = UU[FU];
      return HU && (tU(HU[AU + IF(wU, jU, !uU)]) ? lU = !0 : !uU || !(jU.altKey || jU.metaKey || jU.ctrlKey) || LU.windows && jU.ctrlKey && jU.altKey || LU.mac && jU.altKey && !jU.ctrlKey && !jU.metaKey || !(aU = OU[jU.keyCode]) || aU == wU ? uU && jU.shiftKey && tU(HU[AU + IF(wU, jU, !0)]) && (lU = !0) : (tU(HU[AU + IF(aU, jU, !0)]) || jU.shiftKey && (zU = pU[jU.keyCode]) != wU && zU != aU && tU(HU[AU + IF(zU, jU, !1)])) && (lU = !0), !lU && tU(HU._any) && (lU = !0)), JU && (lU = !0), lU && WU && jU.stopPropagation(), CF = null, lU
    }
    class kF {
      constructor(UU, jU, eU, nU, FU) {
        this.className = UU, this.left = jU, this.top = eU, this.width = nU, this.height = FU
      }
      draw() {
        let UU = document.createElement("div");
        return UU.className = this.className, this.adjust(UU), UU
      }
      update(UU, jU) {
        return jU.className == this.className && (this.adjust(UU), !0)
      }
      adjust(UU) {
        UU.style.left = this.left + "px", UU.style.top = this.top + "px", null != this.width && (UU.style.width = this.width + "px"), UU.style.height = this.height + "px"
      }
      eq(UU) {
        return this.left == UU.left && this.top == UU.top && this.width == UU.width && this.height == UU.height && this.className == UU.className
      }
      static forRange(UU, jU, eU) {
        if (eU.empty) {
          let nU = UU.coordsAtPos(eU.head, eU.assoc || 1);
          if (!nU) return [];
          let FU = sF(UU);
          return [new kF(jU, nU.left - FU.left, nU.top - FU.top, null, nU.bottom - nU.top)]
        }
        return function(UU, jU, eU) {
          if (eU.to <= UU.viewport.from || eU.from >= UU.viewport.to) return [];
          let nU = Math.max(eU.from, UU.viewport.from),
            FU = Math.min(eU.to, UU.viewport.to),
            OU = UU.textDirection == wj.LTR,
            pU = UU.contentDOM,
            KU = pU.getBoundingClientRect(),
            TU = sF(UU),
            wU = pU.querySelector(".cm-line"),
            qU = wU && window.getComputedStyle(wU),
            uU = KU.left + (qU ? parseInt(qU.paddingLeft) + Math.min(0, parseInt(qU.textIndent)) : 0),
            AU = KU.right - (qU ? parseInt(qU.paddingRight) : 0),
            lU = Qe(UU, nU, 1),
            JU = Qe(UU, FU, -1),
            WU = lU.type == BU.Text ? lU : null,
            aU = JU.type == BU.Text ? JU : null;
          WU && (UU.lineWrapping || lU.widgetLineBreaks) && (WU = bF(UU, nU, 1, WU));
          aU && (UU.lineWrapping || JU.widgetLineBreaks) && (aU = bF(UU, FU, -1, aU));
          if (WU && aU && WU.from == aU.from && WU.to == aU.to) return fU(tU(eU.from, eU.to, WU));
          {
            let jU = WU ? tU(eU.from, null, WU) : HU(lU, !1),
              nU = aU ? tU(null, eU.to, aU) : HU(JU, !0),
              FU = [];
            return (WU || lU).to < (aU || JU).from - (WU && aU ? 1 : 0) || lU.widgetLineBreaks > 1 && jU.bottom + UU.defaultLineHeight / 2 < nU.top ? FU.push(zU(uU, jU.bottom, AU, nU.top)) : jU.bottom < nU.top && UU.elementAtHeight((jU.bottom + nU.top) / 2).type == BU.Text && (jU.bottom = nU.top = (jU.bottom + nU.top) / 2), fU(jU).concat(FU).concat(fU(nU))
          }

          function zU(UU, eU, nU, FU) {
            return new kF(jU, UU - TU.left, eU - TU.top, Math.max(0, nU - UU), FU - eU)
          }

          function fU(UU) {
            let {
              top: jU,
              bottom: eU,
              horizontal: nU
            } = UU, FU = [];
            for (let OU = 0; OU < nU.length; OU += 2) FU.push(zU(nU[OU], jU, nU[OU + 1], eU));
            return FU
          }

          function tU(jU, eU, nU) {
            let FU = 1e9,
              pU = -1e9,
              KU = [];

            function TU(jU, eU, TU, wU, qU) {
              let lU = UU.coordsAtPos(jU, jU == nU.to ? -2 : 2),
                JU = UU.coordsAtPos(TU, TU == nU.from ? 2 : -2);
              lU && JU && (FU = Math.min(lU.top, JU.top, FU), pU = Math.max(lU.bottom, JU.bottom, pU), qU == wj.LTR ? KU.push(OU && eU ? uU : lU.left, OU && wU ? AU : JU.right) : KU.push(!OU && wU ? uU : JU.left, !OU && eU ? AU : lU.right))
            }
            let wU = null !== jU && void 0 !== jU ? jU : nU.from,
              qU = null !== eU && void 0 !== eU ? eU : nU.to;
            for (let OU of UU.zeU)
              if (OU.to > wU && OU.from < qU)
                for (let nU = Math.max(OU.from, wU), FU = Math.min(OU.to, qU);;) {
                  let OU = UU.state.doc.lineAt(nU);
                  for (let pU of UU.bidiSpans(OU)) {
                    let UU = pU.from + OU.from,
                      KU = pU.to + OU.from;
                    if (UU >= FU) break;
                    KU > nU && TU(Math.max(UU, nU), null == jU && UU <= wU, Math.min(KU, FU), null == eU && KU >= qU, pU.dir)
                  }
                  if (nU = OU.to + 1, nU >= FU) break
                }
            return 0 == KU.length && TU(wU, null == jU, qU, null == eU, UU.textDirection), {
              top: FU,
              bottom: pU,
              horizontal: KU
            }
          }

          function HU(UU, jU) {
            let eU = KU.top + (jU ? UU.top : UU.bottom);
            return {
              top: eU,
              bottom: eU,
              horizontal: []
            }
          }
        }(UU, jU, eU)
      }
    }

    function sF(UU) {
      let jU = UU.scrollDOM.getBoundingClientRect();
      return {
        left: (UU.textDirection == wj.LTR ? jU.left : jU.right - UU.scrollDOM.clientWidth * UU.scaleX) - UU.scrollDOM.scrollLeft * UU.scaleX,
        top: jU.top - UU.scrollDOM.scrollTop * UU.scaleY
      }
    }

    function bF(UU, jU, eU, nU) {
      let FU = UU.coordsAtPos(jU, 2 * eU);
      if (!FU) return nU;
      let OU = UU.dom.getBoundingClientRect(),
        pU = (FU.top + FU.bottom) / 2,
        KU = UU.posAtCoords({
          x: OU.left + 1,
          y: pU
        }),
        TU = UU.posAtCoords({
          x: OU.right - 1,
          y: pU
        });
      return null == KU || null == TU ? nU : {
        from: Math.max(nU.from, Math.min(KU, TU)),
        to: Math.min(nU.to, Math.max(KU, TU))
      }
    }
    class MF {
      constructor(UU, jU) {
        this.view = UU, this.layer = jU, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = UU.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), jU.above && this.dom.classList.add("cm-layer-above"), jU.class && this.dom.classList.add(jU.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(UU.state), UU.requestMeasure(this.measureReq), jU.mount && jU.mount(this.dom, UU)
      }
      update(UU) {
        UU.startState.facet(xF) != UU.state.facet(xF) && this.setOrder(UU.state), (this.layer.update(UU, this.dom) || UU.geometryChanged) && (this.scale(), UU.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(UU) {
        !1 !== this.layer.updateOnDocViewUpdate && UU.requestMeasure(this.measureReq)
      }
      setOrder(UU) {
        let jU = 0,
          eU = UU.facet(xF);
        for (; jU < eU.length && eU[jU] != this.layer;) jU++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - jU)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: UU,
          scaleY: jU
        } = this.view;
        UU == this.scaleX && jU == this.scaleY || (this.scaleX = UU, this.scaleY = jU, this.dom.style.transform = `scale(${1/UU}, ${1/jU})`)
      }
      draw(UU) {
        if (UU.length != this.drawn.length || UU.some(((UU, jU) => {
            return eU = UU, nU = this.drawn[jU], !(eU.constructor == nU.constructor && eU.eq(nU));
            var eU, nU
          }))) {
          let jU = this.dom.firstChild,
            eU = 0;
          for (let nU of UU) nU.update && jU && nU.constructor && this.drawn[eU].constructor && nU.update(jU, this.drawn[eU]) ? (jU = jU.nextSibling, eU++) : this.dom.insertBefore(nU.draw(), jU);
          for (; jU;) {
            let UU = jU.nextSibling;
            jU.remove(), jU = UU
          }
          this.drawn = UU, LU.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const xF = nU.q.define();

    function vF(UU) {
      return [xj.define((jU => new MF(jU, UU))), xF.of(UU)]
    }
    const PF = nU.q.define({
      combine: UU => (0, nU.Q)(UU, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (UU, jU) => Math.min(UU, jU),
        drawRangeCursor: (UU, jU) => UU || jU
      })
    });

    function dF() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [PF.of(UU), jO, nO, FO, ij.of(!0)]
    }

    function UO(UU) {
      return UU.startState.facet(PF) != UU.state.facet(PF)
    }
    const jO = vF({
      above: !0,
      markers(UU) {
        let {
          state: jU
        } = UU, eU = jU.facet(PF), FU = [];
        for (let OU of jU.selection.pA) {
          let pU = OU == jU.selection.main;
          if (OU.empty || eU.drawRangeCursor && !(pU && LU.ios && eU.iosSelectionHandles)) {
            let jU = pU ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              eU = OU.empty ? OU : nU.l.cursor(OU.head, OU.assoc);
            for (let nU of kF.forRange(UU, jU, eU)) FU.push(nU)
          }
        }
        return FU
      },
      update(UU, jU) {
        UU.transactions.some((UU => UU.selection)) && (jU.style.animationName = "cm-blink" == jU.style.animationName ? "cm-blink2" : "cm-blink");
        let eU = UO(UU);
        return eU && eO(UU.state, jU), UU.docChanged || UU.selectionSet || eU
      },
      mount(UU, jU) {
        eO(jU.state, UU)
      },
      class: "cm-cursorLayer"
    });

    function eO(UU, jU) {
      jU.style.animationDuration = UU.facet(PF).cursorBlinkRate + "ms"
    }
    const nO = vF({
        above: !1,
        markers(UU) {
          let jU = [],
            {
              main: eU,
              pA: FU
            } = UU.state.selection;
          for (let nU of FU)
            if (!nU.empty)
              for (let eU of kF.forRange(UU, "cm-selectionBackground", nU)) jU.push(eU);
          if (LU.ios && !eU.empty && UU.state.facet(PF).iosSelectionHandles) {
            for (let FU of kF.forRange(UU, "cm-selectionHandle cm-selectionHandle-start", nU.l.cursor(eU.from, 1))) jU.push(FU);
            for (let FU of kF.forRange(UU, "cm-selectionHandle cm-selectionHandle-end", nU.l.cursor(eU.to, 1))) jU.push(FU)
          }
          return jU
        },
        update: (UU, jU) => UU.docChanged || UU.selectionSet || UU.viewportChanged || UO(UU),
        class: "cm-selectionLayer"
      }),
      FO = nU.v.highest(oF.theme({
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
      OO = nU.A.define({
        map: (UU, jU) => null == UU ? null : jU.mapPos(UU)
      }),
      pO = nU.B.define({
        create: () => null,
        update: (UU, jU) => (null != UU && (UU = jU.changes.mapPos(UU)), jU.effects.reduce(((UU, jU) => jU.is(OO) ? jU.value : UU), UU))
      }),
      KO = xj.fromClass(class {
        constructor(UU) {
          this.view = UU, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(UU) {
          var jU;
          let eU = UU.state.field(pO);
          null == eU ? null != this.cursor && (null === (jU = this.cursor) || void 0 === jU || jU.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (UU.startState.field(pO) != eU || UU.docChanged || UU.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: UU
          } = this, jU = UU.state.field(pO), eU = null != jU && UU.coordsAtPos(jU);
          if (!eU) return null;
          let nU = UU.scrollDOM.getBoundingClientRect();
          return {
            left: eU.left - nU.left + UU.scrollDOM.scrollLeft * UU.scaleX,
            top: eU.top - nU.top + UU.scrollDOM.scrollTop * UU.scaleY,
            height: eU.bottom - eU.top
          }
        }
        drawCursor(UU) {
          if (this.cursor) {
            let {
              scaleX: jU,
              scaleY: eU
            } = this.view;
            UU ? (this.cursor.style.left = UU.left / jU + "px", this.cursor.style.top = UU.top / eU + "px", this.cursor.style.height = UU.height / eU + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(UU) {
          this.view.state.field(pO) != UU && this.view.dispatch({
            effects: OO.of(UU)
          })
        }
      }, {
        eventObservers: {
          dragover(UU) {
            this.setDropPos(this.view.posAtCoords({
              x: UU.clientX,
              y: UU.clientY
            }))
          },
          dragleave(UU) {
            UU.target != this.view.contentDOM && this.view.contentDOM.contains(UU.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function TO() {
      return [pO, KO]
    }

    function wO(UU, jU, eU, nU, FU) {
      jU.lastIndex = 0;
      for (let OU, pU = UU.iterRange(eU, nU), KU = eU; !pU.next().done; KU += pU.value.length)
        if (!pU.lineBreak)
          for (; OU = jU.exec(pU.value);) FU(KU + OU.index, OU)
    }
    class qO {
      constructor(UU) {
        const {
          regexp: jU,
          decoration: eU,
          decorate: nU,
          boundary: FU,
          maxLength: OU = 1e3
        } = UU;
        if (!jU.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = jU, nU) this.addMatch = (UU, jU, eU, FU) => nU(FU, eU, eU + UU[0].length, UU, jU);
        else if ("function" == typeof eU) this.addMatch = (UU, jU, nU, FU) => {
          let OU = eU(UU, jU, nU);
          OU && FU(nU, nU + UU[0].length, OU)
        };
        else {
          if (!eU) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (UU, jU, nU, FU) => FU(nU, nU + UU[0].length, eU)
        }
        this.boundary = FU, this.maxLength = OU
      }
      createDeco(UU) {
        let jU = new nU.w,
          eU = jU.add.bind(jU);
        for (let {
            from: nU,
            to: FU
          }
          of
          function(UU, jU) {
            let eU = UU.zeU;
            if (1 == eU.length && eU[0].from == UU.viewport.from && eU[0].to == UU.viewport.to) return eU;
            let nU = [];
            for (let {
                from: FU,
                to: OU
              }
              of eU) FU = Math.max(UU.state.doc.lineAt(FU).from, FU - jU), OU = Math.min(UU.state.doc.lineAt(OU).to, OU + jU), nU.length && nU[nU.length - 1].to >= FU ? nU[nU.length - 1].to = OU : nU.push({
              from: FU,
              to: OU
            });
            return nU
          }(UU, this.maxLength)) wO(UU.state.doc, this.regexp, nU, FU, ((jU, nU) => this.addMatch(nU, UU, jU, eU)));
        return jU.finish()
      }
      updateDeco(UU, jU) {
        let eU = 1e9,
          nU = -1;
        return UU.docChanged && UU.changes.iterChanges(((jU, FU, OU, pU) => {
          pU >= UU.view.viewport.from && OU <= UU.view.viewport.to && (eU = Math.min(OU, eU), nU = Math.max(pU, nU))
        })), UU.viewportMoved || nU - eU > 1e3 ? this.createDeco(UU.view) : nU > -1 ? this.updateRange(UU.view, jU.map(UU.changes), eU, nU) : jU
      }
      updateRange(UU, jU, eU, nU) {
        for (let FU of UU.zeU) {
          let OU = Math.max(FU.from, eU),
            pU = Math.min(FU.to, nU);
          if (pU >= OU) {
            let eU = UU.state.doc.lineAt(OU),
              nU = eU.to < pU ? UU.state.doc.lineAt(pU) : eU,
              KU = Math.max(FU.from, eU.from),
              TU = Math.min(FU.to, nU.to);
            if (this.boundary) {
              for (; OU > eU.from; OU--)
                if (this.boundary.test(eU.text[OU - 1 - eU.from])) {
                  KU = OU;
                  break
                } for (; pU < nU.to; pU++)
                if (this.boundary.test(nU.text[pU - nU.from])) {
                  TU = pU;
                  break
                }
            }
            let wU, qU = [],
              uU = (UU, jU, eU) => qU.push(eU.range(UU, jU));
            if (eU == nU)
              for (this.regexp.lastIndex = KU - eU.from;
                (wU = this.regexp.exec(eU.text)) && wU.index < TU - eU.from;) this.addMatch(wU, UU, wU.index + eU.from, uU);
            else wO(UU.state.doc, this.regexp, KU, TU, ((jU, eU) => this.addMatch(eU, UU, jU, uU)));
            jU = jU.update({
              filterFrom: KU,
              filterTo: TU,
              filter: (UU, jU) => UU < KU || jU > TU,
              add: qU
            })
          }
        }
        return jU
      }
    }
    const uO = null != /x/.unicode ? "gu" : "g",
      AO = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", uO),
      lO = {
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
    let JO = null;
    const WO = nU.q.define({
      combine(UU) {
        let jU = (0, nU.Q)(UU, {
          render: null,
          specialChars: AO,
          addSpecialChars: null
        });
        return (jU.replaceTabs = ! function() {
          var UU;
          if (null == JO && "undefined" != typeof document && document.body) {
            let jU = document.body.style;
            JO = null != (null !== (UU = jU.tabSize) && void 0 !== UU ? UU : jU.MozTabSize)
          }
          return JO || !1
        }()) && (jU.specialChars = new RegExp("\t|" + jU.specialChars.source, uO)), jU.addSpecialChars && (jU.specialChars = new RegExp(jU.specialChars.source + "|" + jU.addSpecialChars.source, uO)), jU
      }
    });

    function aO() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [WO.of(UU), zO || (zO = xj.fromClass(class {
        constructor(UU) {
          this.view = UU, this.ZF = ZU.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(UU.state.facet(WO)), this.ZF = this.decorator.createDeco(UU)
        }
        makeDecorator(UU) {
          return new qO({
            regexp: UU.specialChars,
            decoration: (jU, eU, FU) => {
              let {
                doc: OU
              } = eU.state, pU = (0, nU.K)(jU[0], 0);
              if (9 == pU) {
                let UU = OU.lineAt(FU),
                  jU = eU.state.tabSize,
                  pU = (0, nU.S)(UU.text, jU, FU - UU.from);
                return ZU.replace({
                  widget: new tO((jU - pU % jU) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[pU] || (this.decorationCache[pU] = ZU.replace({
                widget: new fO(UU, pU)
              }))
            },
            boundary: UU.replaceTabs ? void 0 : /[^]/
          })
        }
        update(UU) {
          let jU = UU.state.facet(WO);
          UU.startState.facet(WO) != jU ? (this.decorator = this.makeDecorator(jU), this.ZF = this.decorator.createDeco(UU.view)) : this.ZF = this.decorator.updateDeco(UU, this.ZF)
        }
      }, {
        ZF: UU => UU.ZF
      }))]
    }
    let zO = null;
    class fO extends EU {
      constructor(UU, jU) {
        super(), this.options = UU, this.code = jU
      }
      eq(UU) {
        return UU.code == this.code
      }
      toDOM(UU) {
        let jU = function(UU) {
            return UU >= 32 ? "\u2022" : 10 == UU ? "\u2424" : String.fromCharCode(9216 + UU)
          }(this.code),
          eU = UU.state.phrase("Control character") + " " + (lO[this.code] || "0x" + this.code.toString(16)),
          nU = this.options.render && this.options.render(this.code, eU, jU);
        if (nU) return nU;
        let FU = document.createElement("span");
        return FU.textContent = jU, FU.title = eU, FU.setAttribute("aria-label", eU), FU.className = "cm-specialChar", FU
      }
      ignoreEvent() {
        return !1
      }
    }
    class tO extends EU {
      constructor(UU) {
        super(), this.width = UU
      }
      eq(UU) {
        return UU.width == this.width
      }
      toDOM() {
        let UU = document.createElement("span");
        return UU.textContent = "\t", UU.className = "cm-tab", UU.style.width = this.width + "px", UU
      }
      ignoreEvent() {
        return !1
      }
    }

    function HO() {
      return RO
    }
    const DO = ZU.line({
        class: "cm-activeLine"
      }),
      RO = xj.fromClass(class {
        constructor(UU) {
          this.ZF = this.getDeco(UU)
        }
        update(UU) {
          (UU.docChanged || UU.selectionSet) && (this.ZF = this.getDeco(UU.view))
        }
        getDeco(UU) {
          let jU = -1,
            eU = [];
          for (let nU of UU.state.selection.pA) {
            let FU = UU.lineBlockAt(nU.head);
            FU.from > jU && (eU.push(DO.range(FU.from)), jU = FU.from)
          }
          return ZU.set(eU)
        }
      }, {
        ZF: UU => UU.ZF
      });
    class LO extends EU {
      constructor(UU) {
        super(), this.content = UU
      }
      toDOM(UU) {
        let jU = document.createElement("span");
        return jU.className = "cm-placeholder", jU.style.pointerEvents = "none", jU.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(UU) : this.content.cloneNode(!0)), jU.setAttribute("aria-hidden", "true"), jU
      }
      coordsAt(UU) {
        let jU = UU.firstChild ? QU(UU.firstChild) : [];
        if (!jU.length) return null;
        let eU = window.getComputedStyle(UU.parentNode),
          nU = MU(jU[0], "rtl" != eU.direction),
          FU = parseInt(eU.lineHeight);
        return nU.bottom - nU.top > 1.5 * FU ? {
          left: nU.left,
          right: nU.right,
          top: nU.top,
          bottom: nU.top + FU
        } : nU
      }
      ignoreEvent() {
        return !1
      }
    }

    function SO(UU) {
      let jU = xj.fromClass(class {
        constructor(jU) {
          this.view = jU, this.placeholder = UU ? ZU.set([ZU.widget({
            widget: new LO(UU),
            side: 1
          }).range(0)]) : ZU.none
        }
        get ZF() {
          return this.view.state.doc.length ? ZU.none : this.placeholder
        }
      }, {
        ZF: UU => UU.ZF
      });
      return "string" == typeof UU ? [jU, oF.contentAttributes.of({
        "aria-placeholder": UU
      })] : jU
    }
    const cO = 2e3;

    function NO(UU, jU) {
      let eU = UU.posAtCoords({
          x: jU.clientX,
          y: jU.clientY
        }, !1),
        FU = UU.state.doc.lineAt(eU),
        OU = eU - FU.from,
        pU = OU > cO ? -1 : OU == FU.length ? function(UU, jU) {
          let eU = UU.coordsAtPos(UU.viewport.from);
          return eU ? Math.round(Math.abs((eU.left - jU) / UU.defaultCharacterWidth)) : -1
        }(UU, jU.clientX) : (0, nU.S)(FU.text, UU.state.tabSize, eU - FU.from);
      return {
        line: FU.number,
        col: pU,
        off: OU
      }
    }

    function XO(UU, jU) {
      let eU = NO(UU, jU),
        FU = UU.state.selection;
      return eU ? {
        update(UU) {
          if (UU.docChanged) {
            let jU = UU.changes.mapPos(UU.startState.doc.line(eU.line).from),
              nU = UU.state.doc.lineAt(jU);
            eU = {
              line: nU.number,
              col: eU.col,
              off: Math.min(eU.off, nU.length)
            }, FU = FU.map(UU.changes)
          }
        },
        get(jU, OU, pU) {
          let KU = NO(UU, jU);
          if (!KU) return FU;
          let TU = function(UU, jU, eU) {
            let FU = Math.min(jU.line, eU.line),
              OU = Math.max(jU.line, eU.line),
              pU = [];
            if (jU.off > cO || eU.off > cO || jU.col < 0 || eU.col < 0) {
              let KU = Math.min(jU.off, eU.off),
                TU = Math.max(jU.off, eU.off);
              for (let jU = FU; jU <= OU; jU++) {
                let eU = UU.doc.line(jU);
                eU.length <= TU && pU.push(nU.l.range(eU.from + KU, eU.to + TU))
              }
            } else {
              let KU = Math.min(jU.col, eU.col),
                TU = Math.max(jU.col, eU.col);
              for (let jU = FU; jU <= OU; jU++) {
                let eU = UU.doc.line(jU),
                  FU = (0, nU.Y)(eU.text, KU, UU.tabSize, !0);
                if (FU < 0) pU.push(nU.l.cursor(eU.to));
                else {
                  let jU = (0, nU.Y)(eU.text, TU, UU.tabSize);
                  pU.push(nU.l.range(eU.from + FU, eU.from + jU))
                }
              }
            }
            return pU
          }(UU.state, eU, KU);
          return TU.length ? pU ? nU.l.create(TU.concat(FU.pA)) : nU.l.create(TU) : FU
        }
      } : null
    }

    function oO(UU) {
      let jU = (null === UU || void 0 === UU ? void 0 : UU.eventFilter) || (UU => UU.altKey && 0 == UU.button);
      return oF.mouseSelectionStyle.of(((UU, eU) => jU(eU) ? XO(UU, eU) : null))
    }
    const EO = {
        Alt: [18, UU => !!UU.altKey],
        Control: [17, UU => !!UU.ctrlKey],
        Shift: [16, UU => !!UU.shiftKey],
        Meta: [91, UU => !!UU.metaKey]
      },
      BO = {
        style: "cursor: crosshair"
      };

    function ZO() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [jU, eU] = EO[UU.key || "Alt"],
        nU = xj.fromClass(class {
          constructor(UU) {
            this.view = UU, this.isDown = !1
          }
          set(UU) {
            this.isDown != UU && (this.isDown = UU, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(UU) {
              this.set(UU.keyCode == jU || eU(UU))
            },
            keyup(UU) {
              UU.keyCode != jU && eU(UU) || this.set(!1)
            },
            mousemove(UU) {
              this.set(eU(UU))
            }
          }
        });
      return [nU, oF.contentAttributes.of((UU => {
        var jU;
        return (null === (jU = UU.plugin(nU)) || void 0 === jU ? void 0 : jU.isDown) ? BO : null
      }))]
    }
    const rO = "-10000px";
    class YO {
      constructor(UU, jU, eU, nU) {
        this.facet = jU, this.createTooltipView = eU, this.removeTooltipView = nU, this.input = UU.state.facet(jU), this.tooltips = this.input.filter((UU => UU));
        let FU = null;
        this.tooltipViews = this.tooltips.map((UU => FU = eU(UU, FU)))
      }
      update(UU, jU) {
        var eU;
        let nU = UU.state.facet(this.facet),
          FU = nU.filter((UU => UU));
        if (nU === this.input) {
          for (let jU of this.tooltipViews) jU.update && jU.update(UU);
          return !1
        }
        let OU = [],
          pU = jU ? [] : null;
        for (let KU = 0; KU < FU.length; KU++) {
          let eU = FU[KU],
            nU = -1;
          if (eU) {
            for (let UU = 0; UU < this.tooltips.length; UU++) {
              let jU = this.tooltips[UU];
              jU && jU.create == eU.create && (nU = UU)
            }
            if (nU < 0) OU[KU] = this.createTooltipView(eU, KU ? OU[KU - 1] : null), pU && (pU[KU] = !!eU.above);
            else {
              let eU = OU[KU] = this.tooltipViews[nU];
              pU && (pU[KU] = jU[nU]), eU.update && eU.update(UU)
            }
          }
        }
        for (let KU of this.tooltipViews) OU.indexOf(KU) < 0 && (this.removeTooltipView(KU), null === (eU = KU.destroy) || void 0 === eU || eU.call(KU));
        return jU && (pU.forEach(((UU, eU) => jU[eU] = UU)), jU.length = pU.length), this.input = nU, this.tooltips = FU, this.tooltipViews = OU, !0
      }
    }

    function IO(UU) {
      let jU = UU.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: jU.clientHeight,
        right: jU.clientWidth
      }
    }
    const GO = nU.q.define({
        combine: UU => {
          var jU, eU, nU;
          return {
            position: LU.ios ? "absolute" : (null === (jU = UU.find((UU => UU.position))) || void 0 === jU ? void 0 : jU.position) || "fixed",
            parent: (null === (eU = UU.find((UU => UU.parent))) || void 0 === eU ? void 0 : eU.parent) || null,
            tooltipSpace: (null === (nU = UU.find((UU => UU.tooltipSpace))) || void 0 === nU ? void 0 : nU.tooltipSpace) || IO
          }
        }
      }),
      hO = new WeakMap,
      VO = xj.fromClass(class {
        constructor(UU) {
          this.view = UU, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let jU = UU.state.facet(GO);
          this.position = jU.position, this.parent = jU.parent, this.classes = UU.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new YO(UU, QO, ((UU, jU) => this.createTooltip(UU, jU)), (UU => {
            this.resizeObserver && this.resizeObserver.unobserve(UU.dom), UU.dom.remove()
          })), this.above = this.manager.tooltips.map((UU => !!UU.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((UU => {
            Date.now() > this.lastTransaction - 50 && UU.length > 0 && UU[UU.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), UU.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let UU of this.manager.tooltipViews) this.intersectionObserver.observe(UU.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(UU) {
          UU.transactions.length && (this.lastTransaction = Date.now());
          let jU = this.manager.update(UU, this.above);
          jU && this.observeIntersection();
          let eU = jU || UU.geometryChanged,
            nU = UU.state.facet(GO);
          if (nU.position != this.position && !this.madeAbsolute) {
            this.position = nU.position;
            for (let UU of this.manager.tooltipViews) UU.dom.style.position = this.position;
            eU = !0
          }
          if (nU.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = nU.parent, this.createContainer();
            for (let UU of this.manager.tooltipViews) this.container.appendChild(UU.dom);
            eU = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          eU && this.maybeMeasure()
        }
        createTooltip(UU, jU) {
          let eU = UU.create(this.view),
            nU = jU ? jU.dom : null;
          if (eU.dom.classList.add("cm-tooltip"), UU.arrow && !eU.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let UU = document.createElement("div");
            UU.className = "cm-tooltip-arrow", eU.dom.appendChild(UU)
          }
          return eU.dom.style.position = this.position, eU.dom.style.top = rO, eU.dom.style.left = "0px", this.container.insertBefore(eU.dom, nU), eU.mount && eU.mount(this.view), this.resizeObserver && this.resizeObserver.observe(eU.dom), eU
        }
        destroy() {
          var UU, jU, eU;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let nU of this.manager.tooltipViews) nU.dom.remove(), null === (UU = nU.destroy) || void 0 === UU || UU.call(nU);
          this.parent && this.container.remove(), null === (jU = this.resizeObserver) || void 0 === jU || jU.disconnect(), null === (eU = this.intersectionObserver) || void 0 === eU || eU.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let UU = 1,
            jU = 1,
            eU = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: UU
            } = this.manager.tooltipViews[0];
            if (LU.safari) {
              let jU = UU.getBoundingClientRect();
              eU = Math.abs(jU.top + 1e4) > 1 || Math.abs(jU.left) > 1
            } else eU = !!UU.offsetParent && UU.offsetParent != this.container.ownerDocument.body
          }
          if (eU || "absolute" == this.position)
            if (this.parent) {
              let eU = this.parent.getBoundingClientRect();
              eU.width && eU.height && (UU = eU.width / this.parent.offsetWidth, jU = eU.height / this.parent.offsetHeight)
            } else({
              scaleX: UU,
              scaleY: jU
            } = this.view.viewState);
          let nU = this.view.scrollDOM.getBoundingClientRect(),
            FU = Ke(this.view);
          return {
            visible: {
              left: nU.left + FU.left,
              top: nU.top + FU.top,
              right: nU.right - FU.right,
              bottom: nU.bottom - FU.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((UU, jU) => {
              let eU = this.manager.tooltipViews[jU];
              return eU.getCoords ? eU.getCoords(UU.pos) : this.view.coordsAtPos(UU.pos)
            })),
            size: this.manager.tooltipViews.map((UU => {
              let {
                dom: jU
              } = UU;
              return jU.getBoundingClientRect()
            })),
            space: this.view.state.facet(GO).tooltipSpace(this.view),
            scaleX: UU,
            scaleY: jU,
            makeAbsolute: eU
          }
        }
        writeMeasure(UU) {
          var jU;
          if (UU.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let UU of this.manager.tooltipViews) UU.dom.style.position = "absolute"
          }
          let {
            visible: eU,
            space: nU,
            scaleX: FU,
            scaleY: OU
          } = UU, pU = [];
          for (let KU = 0; KU < this.manager.tooltips.length; KU++) {
            let TU = this.manager.tooltips[KU],
              wU = this.manager.tooltipViews[KU],
              {
                dom: qU
              } = wU,
              uU = UU.pos[KU],
              AU = UU.size[KU];
            if (!uU || !1 !== TU.clip && (uU.bottom <= Math.max(eU.top, nU.top) || uU.top >= Math.min(eU.bottom, nU.bottom) || uU.right < Math.max(eU.left, nU.left) - .1 || uU.left > Math.min(eU.right, nU.right) + .1)) {
              qU.style.top = rO;
              continue
            }
            let lU = TU.arrow ? wU.dom.querySelector(".cm-tooltip-arrow") : null,
              JU = lU ? 7 : 0,
              WU = AU.right - AU.left,
              aU = null !== (jU = hO.get(wU)) && void 0 !== jU ? jU : AU.bottom - AU.top,
              zU = wU.offset || gO,
              fU = this.view.textDirection == wj.LTR,
              tU = AU.width > nU.right - nU.left ? fU ? nU.left : nU.right - AU.width : fU ? Math.max(nU.left, Math.min(uU.left - (lU ? 14 : 0) + zU.x, nU.right - WU)) : Math.min(Math.max(nU.left, uU.left - WU + (lU ? 14 : 0) - zU.x), nU.right - WU),
              HU = this.above[KU];
            !TU.strictSide && (HU ? uU.top - aU - JU - zU.y < nU.top : uU.bottom + aU + JU + zU.y > nU.bottom) && HU == nU.bottom - uU.bottom > uU.top - nU.top && (HU = this.above[KU] = !HU);
            let DU = (HU ? uU.top - nU.top : nU.bottom - uU.bottom) - JU;
            if (DU < aU && !1 !== wU.resize) {
              if (DU < this.view.defaultLineHeight) {
                qU.style.top = rO;
                continue
              }
              hO.set(wU, aU), qU.style.height = (aU = DU) / OU + "px"
            } else qU.style.height && (qU.style.height = "");
            let RU = HU ? uU.top - aU - JU - zU.y : uU.bottom + JU + zU.y,
              LU = tU + WU;
            if (!0 !== wU.overlap)
              for (let UU of pU) UU.left < LU && UU.right > tU && UU.top < RU + aU && UU.bottom > RU && (RU = HU ? UU.top - aU - 2 - JU : UU.bottom + JU + 2);
            if ("absolute" == this.position ? (qU.style.top = (RU - UU.parent.top) / OU + "px", yO(qU, (tU - UU.parent.left) / FU)) : (qU.style.top = RU / OU + "px", yO(qU, tU / FU)), lU) {
              let UU = uU.left + (fU ? zU.x : -zU.x) - (tU + 14 - 7);
              lU.style.left = UU / FU + "px"
            }!0 !== wU.overlap && pU.push({
              left: tU,
              top: RU,
              right: LU,
              bottom: RU + aU
            }), qU.classList.toggle("cm-tooltip-above", HU), qU.classList.toggle("cm-tooltip-below", !HU), wU.positioned && wU.positioned(UU.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let UU of this.manager.tooltipViews) UU.dom.style.top = rO
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function yO(UU, jU) {
      let eU = parseInt(UU.style.left, 10);
      (isNaN(eU) || Math.abs(jU - eU) > 1) && (UU.style.left = jU + "px")
    }
    const iO = oF.baseTheme({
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
      gO = {
        x: 0,
        y: 0
      },
      QO = nU.q.define({
        enables: [VO, iO]
      }),
      CO = nU.q.define({
        combine: UU => UU.reduce(((UU, jU) => UU.concat(jU)), [])
      });
    class mO {
      static create(UU) {
        return new mO(UU)
      }
      constructor(UU) {
        this.view = UU, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new YO(UU, CO, ((UU, jU) => this.createHostedView(UU, jU)), (UU => UU.dom.remove()))
      }
      createHostedView(UU, jU) {
        let eU = UU.create(this.view);
        return eU.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(eU.dom, jU ? jU.dom.nextSibling : this.dom.firstChild), this.mounted && eU.mount && eU.mount(this.view), eU
      }
      mount(UU) {
        for (let jU of this.manager.tooltipViews) jU.mount && jU.mount(UU);
        this.mounted = !0
      }
      positioned(UU) {
        for (let jU of this.manager.tooltipViews) jU.positioned && jU.positioned(UU)
      }
      update(UU) {
        this.manager.update(UU)
      }
      destroy() {
        var UU;
        for (let jU of this.manager.tooltipViews) null === (UU = jU.destroy) || void 0 === UU || UU.call(jU)
      }
      passProp(UU) {
        let jU;
        for (let eU of this.manager.tooltipViews) {
          let nU = eU[UU];
          if (void 0 !== nU)
            if (void 0 === jU) jU = nU;
            else if (jU !== nU) return
        }
        return jU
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
    const kO = QO.compute([CO], (UU => {
      let jU = UU.facet(CO);
      return 0 === jU.length ? null : {
        pos: Math.min(...jU.map((UU => UU.pos))),
        end: Math.max(...jU.map((UU => {
          var jU;
          return null !== (jU = UU.end) && void 0 !== jU ? jU : UU.pos
        }))),
        create: mO.create,
        above: jU[0].above,
        arrow: jU.some((UU => UU.arrow))
      }
    }));
    class sO {
      constructor(UU, jU, eU, nU, FU) {
        this.view = UU, this.source = jU, this.field = eU, this.setHover = nU, this.hoverTime = FU, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: UU.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), UU.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), UU.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let UU = Date.now() - this.lastMove.time;
        UU < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - UU) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: UU,
          lastMove: jU
        } = this, eU = UU.docView.tile.nearest(jU.target);
        if (!eU) return;
        let nU, FU = 1;
        if (eU.isWidget()) nU = eU.posAtStart;
        else {
          if (nU = UU.posAtCoords(jU), null == nU) return;
          let eU = UU.coordsAtPos(nU);
          if (!eU || jU.y < eU.top || jU.y > eU.bottom || jU.x < eU.left - UU.defaultCharacterWidth || jU.x > eU.right + UU.defaultCharacterWidth) return;
          let OU = UU.bidiSpans(UU.state.doc.lineAt(nU)).find((UU => UU.from <= nU && UU.to >= nU)),
            pU = OU && OU.dir == wj.RTL ? -1 : 1;
          FU = jU.x < eU.left ? -pU : pU
        }
        let OU = this.source(UU, nU, FU);
        if (null === OU || void 0 === OU ? void 0 : OU.then) {
          let jU = this.pending = {
            pos: nU
          };
          OU.then((eU => {
            this.pending == jU && (this.pending = null, !eU || Array.isArray(eU) && !eU.length || UU.dispatch({
              effects: this.setHover.of(Array.isArray(eU) ? eU : [eU])
            }))
          }), (jU => kj(UU.state, jU, "hover tooltip")))
        } else !OU || Array.isArray(OU) && !OU.length || UU.dispatch({
          effects: this.setHover.of(Array.isArray(OU) ? OU : [OU])
        })
      }
      get tooltip() {
        let UU = this.view.plugin(VO),
          jU = UU ? UU.manager.tooltips.findIndex((UU => UU.create == mO.create)) : -1;
        return jU > -1 ? UU.manager.tooltipViews[jU] : null
      }
      mousemove(UU) {
        var jU, eU;
        this.lastMove = {
          x: UU.clientX,
          y: UU.clientY,
          target: UU.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: nU,
          tooltip: FU
        } = this;
        if (nU.length && FU && ! function(UU, jU) {
            let eU, {
              left: nU,
              right: FU,
              top: OU,
              bottom: pU
            } = UU.getBoundingClientRect();
            if (eU = UU.querySelector(".cm-tooltip-arrow")) {
              let UU = eU.getBoundingClientRect();
              OU = Math.min(UU.top, OU), pU = Math.max(UU.bottom, pU)
            }
            return jU.clientX >= nU - bO && jU.clientX <= FU + bO && jU.clientY >= OU - bO && jU.clientY <= pU + bO
          }(FU.dom, UU) || this.pending) {
          let {
            pos: FU
          } = nU[0] || this.pending, OU = null !== (eU = null === (jU = nU[0]) || void 0 === jU ? void 0 : jU.end) && void 0 !== eU ? eU : FU;
          (FU == OU ? this.view.posAtCoords(this.lastMove) == FU : function(UU, jU, eU, nU, FU) {
            let OU = UU.scrollDOM.getBoundingClientRect(),
              pU = UU.documentTop + UU.documentPadding.top + UU.contentHeight;
            if (OU.left > nU || OU.right < nU || OU.top > FU || Math.min(OU.bottom, pU) < FU) return !1;
            let KU = UU.posAtCoords({
              x: nU,
              y: FU
            }, !1);
            return KU >= jU && KU <= eU
          }(this.view, FU, OU, UU.clientX, UU.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(UU) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: jU
        } = this;
        if (jU.length) {
          let {
            tooltip: jU
          } = this;
          jU && jU.dom.contains(UU.relatedTarget) ? this.watchTooltipLeave(jU.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(UU) {
        let jU = eU => {
          UU.removeEventListener("mouseleave", jU), this.active.length && !this.view.dom.contains(eU.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        UU.addEventListener("mouseleave", jU)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const bO = 4;

    function MO(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        eU = nU.A.define(),
        FU = nU.B.define({
          create: () => [],
          update(UU, FU) {
            if (UU.length && (jU.hideOnChange && (FU.docChanged || FU.selection) ? UU = [] : jU.hideOn && (UU = UU.filter((UU => !jU.hideOn(FU, UU)))), FU.docChanged)) {
              let jU = [];
              for (let eU of UU) {
                let UU = FU.changes.mapPos(eU.pos, -1, nU.r.TrackDel);
                if (null != UU) {
                  let nU = Object.assign(Object.create(null), eU);
                  nU.pos = UU, null != nU.end && (nU.end = FU.changes.mapPos(nU.end)), jU.push(nU)
                }
              }
              UU = jU
            }
            for (let jU of FU.effects) jU.is(eU) && (UU = jU.value), jU.is(vO) && (UU = []);
            return UU
          },
          provide: UU => CO.from(UU)
        });
      return {
        active: FU,
        extension: [FU, xj.define((nU => new sO(nU, UU, FU, eU, jU.hoverTime || 300))), kO]
      }
    }

    function xO(UU, jU) {
      let eU = UU.plugin(VO);
      if (!eU) return null;
      let nU = eU.manager.tooltips.indexOf(jU);
      return nU < 0 ? null : eU.manager.tooltipViews[nU]
    }
    const vO = nU.A.define();
    const PO = nU.q.define({
      combine(UU) {
        let jU, eU;
        for (let nU of UU) jU = jU || nU.topContainer, eU = eU || nU.bottomContainer;
        return {
          topContainer: jU,
          bottomContainer: eU
        }
      }
    });

    function dO(UU, jU) {
      let eU = UU.plugin(Up),
        nU = eU ? eU.specs.indexOf(jU) : -1;
      return nU > -1 ? eU.panels[nU] : null
    }
    const Up = xj.fromClass(class {
      constructor(UU) {
        this.input = UU.state.facet(np), this.specs = this.input.filter((UU => UU)), this.panels = this.specs.map((jU => jU(UU)));
        let jU = UU.state.facet(PO);
        this.top = new jp(UU, !0, jU.topContainer), this.bottom = new jp(UU, !1, jU.bottomContainer), this.top.sync(this.panels.filter((UU => UU.top))), this.bottom.sync(this.panels.filter((UU => !UU.top)));
        for (let eU of this.panels) eU.dom.classList.add("cm-panel"), eU.mount && eU.mount()
      }
      update(UU) {
        let jU = UU.state.facet(PO);
        this.top.container != jU.topContainer && (this.top.sync([]), this.top = new jp(UU.view, !0, jU.topContainer)), this.bottom.container != jU.bottomContainer && (this.bottom.sync([]), this.bottom = new jp(UU.view, !1, jU.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let eU = UU.state.facet(np);
        if (eU != this.input) {
          let jU = eU.filter((UU => UU)),
            nU = [],
            FU = [],
            OU = [],
            pU = [];
          for (let eU of jU) {
            let jU, KU = this.specs.indexOf(eU);
            KU < 0 ? (jU = eU(UU.view), pU.push(jU)) : (jU = this.panels[KU], jU.update && jU.update(UU)), nU.push(jU), (jU.top ? FU : OU).push(jU)
          }
          this.specs = jU, this.panels = nU, this.top.sync(FU), this.bottom.sync(OU);
          for (let UU of pU) UU.dom.classList.add("cm-panel"), UU.mount && UU.mount()
        } else
          for (let nU of this.panels) nU.update && nU.update(UU)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: UU => oF.scrollMargins.of((jU => {
        let eU = jU.plugin(UU);
        return eU && {
          top: eU.top.scrollMargin(),
          bottom: eU.bottom.scrollMargin()
        }
      }))
    });
    class jp {
      constructor(UU, jU, eU) {
        this.view = UU, this.top = jU, this.container = eU, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(UU) {
        for (let jU of this.panels) jU.destroy && UU.indexOf(jU) < 0 && jU.destroy();
        this.panels = UU, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let UU = this.container || this.view.dom;
          UU.insertBefore(this.dom, this.top ? UU.firstChild : null)
        }
        let UU = this.dom.firstChild;
        for (let jU of this.panels)
          if (jU.dom.parentNode == this.dom) {
            for (; UU != jU.dom;) UU = ep(UU);
            UU = UU.nextSibling
          } else this.dom.insertBefore(jU.dom, UU);
        for (; UU;) UU = ep(UU)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let UU of this.classes.split(" ")) UU && this.container.classList.remove(UU);
          for (let UU of (this.classes = this.view.themeClasses).split(" ")) UU && this.container.classList.add(UU)
        }
      }
    }

    function ep(UU) {
      let jU = UU.nextSibling;
      return UU.remove(), jU
    }
    const np = nU.q.define({
      enables: Up
    });

    function Fp(UU, jU) {
      let eU, FU = new Promise((UU => eU = UU)),
        OU = UU => function(UU, jU, eU) {
          let nU = jU.content ? jU.content(UU, (() => pU(null))) : null;
          if (!nU) {
            if (nU = (0, uU.e)("form"), jU.input) {
              let UU = (0, uU.e)("input", jU.input);
              /^(text|password|number|email|tel|url)$/.test(UU.type) && UU.classList.add("cm-textfield"), UU.name || (UU.name = "input"), nU.appendChild((0, uU.e)("label", (jU.label || "") + ": ", UU))
            } else nU.appendChild(document.createTextNode(jU.label || ""));
            nU.appendChild(document.createTextNode(" ")), nU.appendChild((0, uU.e)("button", {
              class: "cm-button",
              type: "submit"
            }, jU.submitLabel || "OK"))
          }
          let FU = "FORM" == nU.nodeName ? [nU] : nU.querySelectorAll("form");
          for (let KU = 0; KU < FU.length; KU++) {
            let UU = FU[KU];
            UU.addEventListener("keydown", (jU => {
              27 == jU.keyCode ? (jU.preventDefault(), pU(null)) : 13 == jU.keyCode && (jU.preventDefault(), pU(UU))
            })), UU.addEventListener("submit", (jU => {
              jU.preventDefault(), pU(UU)
            }))
          }
          let OU = (0, uU.e)("div", nU, (0, uU.e)("button", {
            onclick: () => pU(null),
            "aria-label": UU.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          jU.class && (OU.className = jU.class);

          function pU(jU) {
            OU.contains(OU.ownerDocument.activeElement) && UU.focus(), eU(jU)
          }
          return OU.classList.add("cm-dialog"), {
            dom: OU,
            top: jU.top,
            mount: () => {
              if (jU.focus) {
                let UU;
                UU = "string" == typeof jU.focus ? nU.querySelector(jU.focus) : nU.querySelector("input") || nU.querySelector("button"), UU && "select" in UU ? UU.select() : UU && "focus" in UU && UU.focus()
              }
            }
          }
        }(UU, jU, eU);
      UU.state.field(Op, !1) ? UU.dispatch({
        effects: pp.of(OU)
      }) : UU.dispatch({
        effects: nU.A.appendConfig.of(Op.init((() => [OU])))
      });
      let pU = Kp.of(OU);
      return {
        close: pU,
        result: FU.then((jU => ((UU.win.queueMicrotask || (jU => UU.win.setTimeout(jU, 10)))((() => {
          UU.state.field(Op).indexOf(OU) > -1 && UU.dispatch({
            effects: pU
          })
        })), jU)))
      }
    }
    const Op = nU.B.define({
        create: () => [],
        update(UU, jU) {
          for (let eU of jU.effects) eU.is(pp) ? UU = [eU.value].concat(UU) : eU.is(Kp) && (UU = UU.filter((UU => UU != eU.value)));
          return UU
        },
        provide: UU => np.computeN([UU], (jU => jU.field(UU)))
      }),
      pp = nU.A.define(),
      Kp = nU.A.define();
    class Tp extends nU.z {
      compare(UU) {
        return this == UU || this.constructor == UU.constructor && this.eq(UU)
      }
      eq(UU) {
        return !1
      }
      destroy(UU) {}
    }
    Tp.prototype.elementClass = "", Tp.prototype.toDOM = void 0, Tp.prototype.mapMode = nU.r.TrackBefore, Tp.prototype.startSide = Tp.prototype.endSide = -1, Tp.prototype.point = !0;
    const wp = nU.q.define(),
      qp = nU.q.define(),
      Ap = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => nU.y.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      lp = nU.q.define();

    function Jp(UU) {
      return [ap(), lp.of({
        ...Ap,
        ...UU
      })]
    }
    const Wp = nU.q.define({
      combine: UU => UU.some((UU => UU))
    });

    function ap(UU) {
      let jU = [zp];
      return UU && !1 === UU.fixed && jU.push(Wp.of(!0)), jU
    }
    const zp = xj.fromClass(class {
      constructor(UU) {
        this.view = UU, this.domAfter = null, this.prevViewport = UU.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = UU.state.facet(lp).map((jU => new Dp(UU, jU))), this.fixed = !UU.state.facet(Wp);
        for (let jU of this.gutters) "after" == jU.config.side ? this.getDOMAfter().appendChild(jU.dom) : this.dom.appendChild(jU.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), UU.scrollDOM.insertBefore(this.dom, UU.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(UU) {
        if (this.updateGutters(UU)) {
          let jU = this.prevViewport,
            eU = UU.view.viewport,
            nU = Math.min(jU.to, eU.to) - Math.max(jU.from, eU.from);
          this.syncGutters(nU < .8 * (eU.to - eU.from))
        }
        if (UU.geometryChanged) {
          let UU = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = UU, this.domAfter && (this.domAfter.style.minHeight = UU)
        }
        this.view.state.facet(Wp) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = UU.view.viewport
      }
      syncGutters(UU) {
        let jU = this.dom.nextSibling;
        UU && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let eU = nU.y.iter(this.view.state.facet(wp), this.view.viewport.from),
          FU = [],
          OU = this.gutters.map((UU => new Hp(UU, this.view.viewport, -this.view.documentPadding.top)));
        for (let nU of this.view.viewportLineBlocks)
          if (FU.length && (FU = []), Array.isArray(nU.type)) {
            let UU = !0;
            for (let jU of nU.type)
              if (jU.type == BU.Text && UU) {
                tp(eU, FU, jU.from);
                for (let UU of OU) UU.line(this.view, jU, FU);
                UU = !1
              } else if (jU.widget)
              for (let UU of OU) UU.widget(this.view, jU)
          } else if (nU.type == BU.Text) {
          tp(eU, FU, nU.from);
          for (let UU of OU) UU.line(this.view, nU, FU)
        } else if (nU.widget)
          for (let UU of OU) UU.widget(this.view, nU);
        for (let nU of OU) nU.finish();
        UU && (this.view.scrollDOM.insertBefore(this.dom, jU), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(UU) {
        let jU = UU.startState.facet(lp),
          eU = UU.state.facet(lp),
          FU = UU.docChanged || UU.heightChanged || UU.viewportChanged || !nU.y.eq(UU.startState.facet(wp), UU.state.facet(wp), UU.view.viewport.from, UU.view.viewport.to);
        if (jU == eU)
          for (let nU of this.gutters) nU.update(UU) && (FU = !0);
        else {
          FU = !0;
          let nU = [];
          for (let FU of eU) {
            let eU = jU.indexOf(FU);
            eU < 0 ? nU.push(new Dp(this.view, FU)) : (this.gutters[eU].update(UU), nU.push(this.gutters[eU]))
          }
          for (let UU of this.gutters) UU.dom.remove(), nU.indexOf(UU) < 0 && UU.destroy();
          for (let UU of nU) "after" == UU.config.side ? this.getDOMAfter().appendChild(UU.dom) : this.dom.appendChild(UU.dom);
          this.gutters = nU
        }
        return FU
      }
      destroy() {
        for (let UU of this.gutters) UU.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: UU => oF.scrollMargins.of((jU => {
        let eU = jU.plugin(UU);
        if (!eU || 0 == eU.gutters.length || !eU.fixed) return null;
        let nU = eU.dom.offsetWidth * jU.scaleX,
          FU = eU.domAfter ? eU.domAfter.offsetWidth * jU.scaleX : 0;
        return jU.textDirection == wj.LTR ? {
          left: nU,
          right: FU
        } : {
          right: nU,
          left: FU
        }
      }))
    });

    function fp(UU) {
      return Array.isArray(UU) ? UU : [UU]
    }

    function tp(UU, jU, eU) {
      for (; UU.value && UU.from <= eU;) UU.from == eU && jU.push(UU.value), UU.next()
    }
    class Hp {
      constructor(UU, jU, eU) {
        this.gutter = UU, this.height = eU, this.i = 0, this.cursor = nU.y.iter(UU.markers, jU.from)
      }
      addElement(UU, jU, eU) {
        let {
          gutter: nU
        } = this, FU = (jU.top - this.height) / UU.scaleY, OU = jU.height / UU.scaleY;
        if (this.i == nU.elements.length) {
          let jU = new Rp(UU, OU, FU, eU);
          nU.elements.push(jU), nU.dom.appendChild(jU.dom)
        } else nU.elements[this.i].update(UU, OU, FU, eU);
        this.height = jU.bottom, this.i++
      }
      line(UU, jU, eU) {
        let nU = [];
        tp(this.cursor, nU, jU.from), eU.length && (nU = nU.concat(eU));
        let FU = this.gutter.config.lineMarker(UU, jU, nU);
        FU && nU.unshift(FU);
        let OU = this.gutter;
        (0 != nU.length || OU.config.renderEmptyElements) && this.addElement(UU, jU, nU)
      }
      widget(UU, jU) {
        let eU = this.gutter.config.widgetMarker(UU, jU.widget, jU),
          nU = eU ? [eU] : null;
        for (let FU of UU.state.facet(qp)) {
          let eU = FU(UU, jU.widget, jU);
          eU && (nU || (nU = [])).push(eU)
        }
        nU && this.addElement(UU, jU, nU)
      }
      finish() {
        let UU = this.gutter;
        for (; UU.elements.length > this.i;) {
          let jU = UU.elements.pop();
          UU.dom.removeChild(jU.dom), jU.destroy()
        }
      }
    }
    class Dp {
      constructor(UU, jU) {
        this.view = UU, this.config = jU, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let eU in jU.domEventHandlers) this.dom.addEventListener(eU, (nU => {
          let FU, OU = nU.target;
          if (OU != this.dom && this.dom.contains(OU)) {
            for (; OU.parentNode != this.dom;) OU = OU.parentNode;
            let UU = OU.getBoundingClientRect();
            FU = (UU.top + UU.bottom) / 2
          } else FU = nU.clientY;
          let pU = UU.lineBlockAtHeight(FU - UU.documentTop);
          jU.domEventHandlers[eU](UU, pU, nU) && nU.preventDefault()
        }));
        this.markers = fp(jU.markers(UU)), jU.initialSpacer && (this.spacer = new Rp(UU, 0, 0, [jU.initialSpacer(UU)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(UU) {
        let jU = this.markers;
        if (this.markers = fp(this.config.markers(UU.view)), this.spacer && this.config.updateSpacer) {
          let jU = this.config.updateSpacer(this.spacer.markers[0], UU);
          jU != this.spacer.markers[0] && this.spacer.update(UU.view, 0, 0, [jU])
        }
        let eU = UU.view.viewport;
        return !nU.y.eq(this.markers, jU, eU.from, eU.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(UU)
      }
      destroy() {
        for (let UU of this.elements) UU.destroy()
      }
    }
    class Rp {
      constructor(UU, jU, eU, nU) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(UU, jU, eU, nU)
      }
      update(UU, jU, eU, nU) {
        this.height != jU && (this.height = jU, this.dom.style.height = jU + "px"), this.above != eU && (this.dom.style.marginTop = (this.above = eU) ? eU + "px" : ""),
          function(UU, jU) {
            if (UU.length != jU.length) return !1;
            for (let eU = 0; eU < UU.length; eU++)
              if (!UU[eU].compare(jU[eU])) return !1;
            return !0
          }(this.markers, nU) || this.setMarkers(UU, nU)
      }
      setMarkers(UU, jU) {
        let eU = "cm-gutterElement",
          nU = this.dom.firstChild;
        for (let FU = 0, OU = 0;;) {
          let pU = OU,
            KU = FU < jU.length ? jU[FU++] : null,
            TU = !1;
          if (KU) {
            let UU = KU.elementClass;
            UU && (eU += " " + UU);
            for (let jU = OU; jU < this.markers.length; jU++)
              if (this.markers[jU].compare(KU)) {
                pU = jU, TU = !0;
                break
              }
          } else pU = this.markers.length;
          for (; OU < pU;) {
            let UU = this.markers[OU++];
            if (UU.toDOM) {
              UU.destroy(nU);
              let jU = nU.nextSibling;
              nU.remove(), nU = jU
            }
          }
          if (!KU) break;
          KU.toDOM && (TU ? nU = nU.nextSibling : this.dom.insertBefore(KU.toDOM(UU), nU)), TU && OU++
        }
        this.dom.className = eU, this.markers = jU
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const Lp = nU.q.define(),
      Sp = nU.q.define(),
      cp = nU.q.define({
        combine: UU => (0, nU.Q)(UU, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(UU, jU) {
            let eU = Object.assign({}, UU);
            for (let nU in jU) {
              let UU = eU[nU],
                FU = jU[nU];
              eU[nU] = UU ? (jU, eU, nU) => UU(jU, eU, nU) || FU(jU, eU, nU) : FU
            }
            return eU
          }
        })
      });
    class Np extends Tp {
      constructor(UU) {
        super(), this.number = UU
      }
      eq(UU) {
        return this.number == UU.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function Xp(UU, jU) {
      return UU.state.facet(cp).formatNumber(jU, UU.state)
    }
    const op = lp.compute([cp], (UU => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: UU => UU.state.facet(Lp),
      lineMarker: (UU, jU, eU) => eU.some((UU => UU.toDOM)) ? null : new Np(Xp(UU, UU.state.doc.lineAt(jU.from).number)),
      widgetMarker: (UU, jU, eU) => {
        for (let nU of UU.state.facet(Sp)) {
          let FU = nU(UU, jU, eU);
          if (FU) return FU
        }
        return null
      },
      lineMarkerChange: UU => UU.startState.facet(cp) != UU.state.facet(cp),
      initialSpacer: UU => new Np(Xp(UU, Bp(UU.state.doc.lines))),
      updateSpacer(UU, jU) {
        let eU = Xp(jU.view, Bp(jU.view.state.doc.lines));
        return eU == UU.number ? UU : new Np(eU)
      },
      domEventHandlers: UU.facet(cp).domEventHandlers,
      side: "before"
    })));

    function Ep() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [cp.of(UU), ap(), op]
    }

    function Bp(UU) {
      let jU = 9;
      for (; jU < UU;) jU = 10 * jU + 9;
      return jU
    }
    const Zp = new class extends Tp {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      rp = wp.compute(["selection"], (UU => {
        let jU = [],
          eU = -1;
        for (let nU of UU.selection.pA) {
          let FU = UU.doc.lineAt(nU.head).from;
          FU > eU && (eU = FU, jU.push(Zp.range(FU)))
        }
        return nU.y.of(jU)
      }));

    function Yp() {
      return rp
    }
  },
  55785: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU,
      f: () => lU,
      h: () => pU,
      k: () => qU,
      m: () => wU,
      n: () => rU,
      r: () => IU,
      u: () => YU,
      x: () => JU
    });
    const nU = 1024;
    let FU = 0;
    class OU {
      constructor(UU, jU) {
        this.from = UU, this.to = jU
      }
    }
    class pU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = FU++, this.perNode = !!UU.perNode, this.deserialize = UU.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = UU.combine || null
      }
      add(UU) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof UU && (UU = wU.match(UU)), jU => {
          let eU = UU(jU);
          return void 0 === eU ? null : [this, eU]
        }
      }
    }
    pU.closedBy = new pU({
      deserialize: UU => UU.split(" ")
    }), pU.openedBy = new pU({
      deserialize: UU => UU.split(" ")
    }), pU.group = new pU({
      deserialize: UU => UU.split(" ")
    }), pU.isolate = new pU({
      deserialize: UU => {
        if (UU && "rtl" != UU && "ltr" != UU && "auto" != UU) throw new RangeError("Invalid value for isolate: " + UU);
        return UU || "auto"
      }
    }), pU.contextHash = new pU({
      perNode: !0
    }), pU.lookAhead = new pU({
      perNode: !0
    }), pU.mounted = new pU({
      perNode: !0
    });
    class KU {
      constructor(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = UU, this.overlay = jU, this.parser = eU, this.bracketed = nU
      }
      static get(UU) {
        return UU && UU.props && UU.props[pU.mounted.id]
      }
    }
    const TU = Object.create(null);
    class wU {
      constructor(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = UU, this.props = jU, this.id = eU, this.flags = nU
      }
      static define(UU) {
        let jU = UU.props && UU.props.length ? Object.create(null) : TU,
          eU = (UU.top ? 1 : 0) | (UU.skipped ? 2 : 0) | (UU.error ? 4 : 0) | (null == UU.name ? 8 : 0),
          nU = new wU(UU.name || "", jU, UU.id, eU);
        if (UU.props)
          for (let FU of UU.props)
            if (Array.isArray(FU) || (FU = FU(nU)), FU) {
              if (FU[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              jU[FU[0].id] = FU[1]
            } return nU
      }
      prop(UU) {
        return this.props[UU.id]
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
      is(UU) {
        if ("string" == typeof UU) {
          if (this.name == UU) return !0;
          let jU = this.prop(pU.group);
          return !!jU && jU.indexOf(UU) > -1
        }
        return this.id == UU
      }
      static match(UU) {
        let jU = Object.create(null);
        for (let eU in UU)
          for (let nU of eU.split(" ")) jU[nU] = UU[eU];
        return UU => {
          for (let eU = UU.prop(pU.group), nU = -1; nU < (eU ? eU.length : 0); nU++) {
            let FU = jU[nU < 0 ? UU.name : eU[nU]];
            if (FU) return FU
          }
        }
      }
    }
    wU.none = new wU("", Object.create(null), 0, 8);
    class qU {
      constructor(UU) {
        this.types = UU;
        for (let jU = 0; jU < UU.length; jU++)
          if (UU[jU].id != jU) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let UU = [];
        for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        for (let FU of this.types) {
          let jU = null;
          for (let UU of eU) {
            let eU = UU(FU);
            if (eU) {
              jU || (jU = Object.assign({}, FU.props));
              let UU = eU[1],
                nU = eU[0];
              nU.combine && nU.id in jU && (UU = nU.combine(jU[nU.id], UU)), jU[nU.id] = UU
            }
          }
          UU.push(jU ? new wU(FU.name, jU, FU.id, FU.flags) : FU)
        }
        return new qU(UU)
      }
    }
    const uU = new WeakMap,
      AU = new WeakMap;
    var lU;
    ! function(UU) {
      UU[UU.ExcludeBuffers = 1] = "ExcludeBuffers", UU[UU.IncludeAnonymous = 2] = "IncludeAnonymous", UU[UU.IgnoreMounts = 4] = "IgnoreMounts", UU[UU.IgnoreOverlays = 8] = "IgnoreOverlays", UU[UU.EnterBracketed = 16] = "EnterBracketed"
    }(lU || (lU = {}));
    class JU {
      constructor(UU, jU, eU, nU, FU) {
        if (this.type = UU, this.children = jU, this.positions = eU, this.length = nU, this.props = null, FU && FU.length) {
          this.props = Object.create(null);
          for (let [UU, jU] of FU) this.props["number" == typeof UU ? UU : UU.id] = jU
        }
      }
      toString() {
        let UU = KU.get(this);
        if (UU && !UU.overlay) return UU.tree.toString();
        let jU = "";
        for (let eU of this.children) {
          let UU = eU.toString();
          UU && (jU && (jU += ","), jU += UU)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (jU.length ? "(" + jU + ")" : "") : jU
      }
      cursor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new XU(this.topNode, UU)
      }
      cursorAt(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = uU.get(this) || this.topNode,
          nU = new XU(eU);
        return nU.moveTo(UU, jU), uU.set(this, nU._tree), nU
      }
      get topNode() {
        return new HU(this, 0, 0, null)
      }
      resolve(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = fU(uU.get(this) || this.topNode, UU, jU, !1);
        return uU.set(this, eU), eU
      }
      resolveInner(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = fU(AU.get(this) || this.topNode, UU, jU, !0);
        return AU.set(this, eU), eU
      }
      resolveStack(UU) {
        return function(UU, jU, eU) {
          let nU = UU.resolveInner(jU, eU),
            FU = null;
          for (let OU = nU instanceof HU ? nU : nU.context.parent; OU; OU = OU.parent)
            if (OU.index < 0) {
              let UU = OU.parent;
              (FU || (FU = [nU])).push(UU.resolve(jU, eU)), OU = UU
            } else {
              let UU = KU.get(OU.tree);
              if (UU && UU.overlay && UU.overlay[0].from <= jU && UU.overlay[UU.overlay.length - 1].to >= jU) {
                let pU = new HU(UU.tree, UU.overlay[0].from + OU.from, -1, OU);
                (FU || (FU = [nU])).push(fU(pU, jU, eU, !1))
              }
            } return FU ? cU(FU) : nU
        }(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(UU) {
        let {
          enter: jU,
          leave: eU,
          from: nU = 0,
          to: FU = this.length
        } = UU, OU = UU.mode || 0, pU = (OU & lU.IncludeAnonymous) > 0;
        for (let KU = this.cursor(OU | lU.IncludeAnonymous);;) {
          let UU = !1;
          if (KU.from <= FU && KU.to >= nU && (!pU && KU.type.isAnonymous || !1 !== jU(KU))) {
            if (KU.firstChild()) continue;
            UU = !0
          }
          for (; UU && eU && (pU || !KU.type.isAnonymous) && eU(KU), !KU.nextSibling();) {
            if (!KU.parent()) return;
            UU = !0
          }
        }
      }
      prop(UU) {
        return UU.perNode ? this.props ? this.props[UU.id] : void 0 : this.type.prop(UU)
      }
      get propValues() {
        let UU = [];
        if (this.props)
          for (let jU in this.props) UU.push([+jU, this.props[jU]]);
        return UU
      }
      balance() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : ZU(wU.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((UU, jU, eU) => new JU(this.type, UU, jU, eU, this.propValues)), UU.makeTree || ((UU, jU, eU) => new JU(wU.none, UU, jU, eU)))
      }
      static build(UU) {
        return function(UU) {
          var jU;
          let {
            buffer: eU,
            nodeSet: FU,
            maxBufferLength: OU = nU,
            reused: KU = [],
            minRepeatType: TU = FU.types.length
          } = UU, wU = Array.isArray(eU) ? new WU(eU, eU.length) : eU, qU = FU.types, uU = 0, AU = 0;

          function lU(UU, jU, eU, nU, pU, JU) {
            let {
              id: WU,
              start: LU,
              end: SU,
              size: cU
            } = wU, NU = AU, XU = uU;
            if (cU < 0) {
              if (wU.next(), -1 == cU) {
                let jU = KU[WU];
                return eU.push(jU), void nU.push(LU - UU)
              }
              if (-3 == cU) return void(uU = WU);
              if (-4 == cU) return void(AU = WU);
              throw new RangeError(`Unrecognized record size: ${cU}`)
            }
            let oU, EU, BU = qU[WU],
              rU = LU - UU;
            if (SU - LU <= OU && (EU = DU(wU.pos - jU, pU))) {
              let jU = new Uint16Array(EU.size - EU.skip),
                eU = wU.pos - EU.size,
                nU = jU.length;
              for (; wU.pos > eU;) nU = RU(EU.start, jU, nU);
              oU = new aU(jU, SU - EU.start, FU), rU = EU.start - UU
            } else {
              let UU = wU.pos - cU;
              wU.next();
              let jU = [],
                eU = [],
                nU = WU >= TU ? WU : -1,
                FU = 0,
                pU = SU;
              for (; wU.pos > UU;) nU >= 0 && wU.id == nU && wU.size >= 0 ? (wU.end <= pU - OU && (tU(jU, eU, LU, FU, wU.end, pU, nU, NU, XU), FU = jU.length, pU = wU.end), wU.next()) : JU > 2500 ? zU(LU, UU, jU, eU) : lU(LU, UU, jU, eU, nU, JU + 1);
              if (nU >= 0 && FU > 0 && FU < jU.length && tU(jU, eU, LU, FU, LU, pU, nU, NU, XU), jU.reverse(), eU.reverse(), nU > -1 && FU > 0) {
                let UU = fU(BU, XU);
                oU = ZU(BU, jU, eU, 0, jU.length, 0, SU - LU, UU, UU)
              } else oU = HU(BU, jU, eU, SU - LU, NU - SU, XU)
            }
            eU.push(oU), nU.push(rU)
          }

          function zU(UU, jU, eU, nU) {
            let pU = [],
              KU = 0,
              TU = -1;
            for (; wU.pos > jU;) {
              let {
                id: UU,
                start: jU,
                end: eU,
                size: nU
              } = wU;
              if (nU > 4) wU.next();
              else {
                if (TU > -1 && jU < TU) break;
                TU < 0 && (TU = eU - OU), pU.push(UU, jU, eU), KU++, wU.next()
              }
            }
            if (KU) {
              let jU = new Uint16Array(4 * KU),
                OU = pU[pU.length - 2];
              for (let UU = pU.length - 3, eU = 0; UU >= 0; UU -= 3) jU[eU++] = pU[UU], jU[eU++] = pU[UU + 1] - OU, jU[eU++] = pU[UU + 2] - OU, jU[eU++] = eU;
              eU.push(new aU(jU, pU[2] - OU, FU)), nU.push(OU - UU)
            }
          }

          function fU(UU, jU) {
            return (eU, nU, FU) => {
              let OU, KU, TU = 0,
                wU = eU.length - 1;
              if (wU >= 0 && (OU = eU[wU]) instanceof JU) {
                if (!wU && OU.type == UU && OU.length == FU) return OU;
                (KU = OU.prop(pU.lookAhead)) && (TU = nU[wU] + OU.length + KU)
              }
              return HU(UU, eU, nU, FU, TU, jU)
            }
          }

          function tU(UU, jU, eU, nU, OU, pU, KU, TU, wU) {
            let qU = [],
              uU = [];
            for (; UU.length > nU;) qU.push(UU.pop()), uU.push(jU.pop() + eU - OU);
            UU.push(HU(FU.types[KU], qU, uU, pU - OU, TU - pU, wU)), jU.push(OU - eU)
          }

          function HU(UU, jU, eU, nU, FU, OU, KU) {
            if (OU) {
              let UU = [pU.contextHash, OU];
              KU = KU ? [UU].concat(KU) : [UU]
            }
            if (FU > 25) {
              let UU = [pU.lookAhead, FU];
              KU = KU ? [UU].concat(KU) : [UU]
            }
            return new JU(UU, jU, eU, nU, KU)
          }

          function DU(UU, jU) {
            let eU = wU.fork(),
              nU = 0,
              FU = 0,
              pU = 0,
              KU = eU.end - OU,
              qU = {
                size: 0,
                start: 0,
                skip: 0
              };
            UU: for (let OU = eU.pos - UU; eU.pos > OU;) {
              let UU = eU.size;
              if (eU.id == jU && UU >= 0) {
                qU.size = nU, qU.start = FU, qU.skip = pU, pU += 4, nU += 4, eU.next();
                continue
              }
              let wU = eU.pos - UU;
              if (UU < 0 || wU < OU || eU.start < KU) break;
              let uU = eU.id >= TU ? 4 : 0,
                AU = eU.start;
              for (eU.next(); eU.pos > wU;) {
                if (eU.size < 0) {
                  if (-3 != eU.size && -4 != eU.size) break UU;
                  uU += 4
                } else eU.id >= TU && (uU += 4);
                eU.next()
              }
              FU = AU, nU += UU, pU += uU
            }
            return (jU < 0 || nU == UU) && (qU.size = nU, qU.start = FU, qU.skip = pU), qU.size > 4 ? qU : void 0
          }

          function RU(UU, jU, eU) {
            let {
              id: nU,
              start: FU,
              end: OU,
              size: pU
            } = wU;
            if (wU.next(), pU >= 0 && nU < TU) {
              let KU = eU;
              if (pU > 4) {
                let nU = wU.pos - (pU - 4);
                for (; wU.pos > nU;) eU = RU(UU, jU, eU)
              }
              jU[--eU] = KU, jU[--eU] = OU - UU, jU[--eU] = FU - UU, jU[--eU] = nU
            } else - 3 == pU ? uU = nU : -4 == pU && (AU = nU);
            return eU
          }
          let LU = [],
            SU = [];
          for (; wU.pos > 0;) lU(UU.start || 0, UU.bufferStart || 0, LU, SU, -1, 0);
          let cU = null !== (jU = UU.length) && void 0 !== jU ? jU : LU.length ? SU[0] + LU[0].length : 0;
          return new JU(qU[UU.topID], LU.reverse(), SU.reverse(), cU)
        }(UU)
      }
    }
    JU.empty = new JU(wU.none, [], [], 0);
    class WU {
      constructor(UU, jU) {
        this.buffer = UU, this.index = jU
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
        return new WU(this.buffer, this.index)
      }
    }
    class aU {
      constructor(UU, jU, eU) {
        this.buffer = UU, this.length = jU, this.set = eU
      }
      get type() {
        return wU.none
      }
      toString() {
        let UU = [];
        for (let jU = 0; jU < this.buffer.length;) UU.push(this.childString(jU)), jU = this.buffer[jU + 3];
        return UU.join(",")
      }
      childString(UU) {
        let jU = this.buffer[UU],
          eU = this.buffer[UU + 3],
          nU = this.set.types[jU],
          FU = nU.name;
        if (/\W/.test(FU) && !nU.isError && (FU = JSON.stringify(FU)), eU == (UU += 4)) return FU;
        let OU = [];
        for (; UU < eU;) OU.push(this.childString(UU)), UU = this.buffer[UU + 3];
        return FU + "(" + OU.join(",") + ")"
      }
      findChild(UU, jU, eU, nU, FU) {
        let {
          buffer: OU
        } = this, pU = -1;
        for (let KU = UU; KU != jU && !(zU(FU, nU, OU[KU + 1], OU[KU + 2]) && (pU = KU, eU > 0)); KU = OU[KU + 3]);
        return pU
      }
      slice(UU, jU, eU) {
        let nU = this.buffer,
          FU = new Uint16Array(jU - UU),
          OU = 0;
        for (let pU = UU, KU = 0; pU < jU;) {
          FU[KU++] = nU[pU++], FU[KU++] = nU[pU++] - eU;
          let jU = FU[KU++] = nU[pU++] - eU;
          FU[KU++] = nU[pU++] - UU, OU = Math.max(OU, jU)
        }
        return new aU(FU, OU, this.set)
      }
    }

    function zU(UU, jU, eU, nU) {
      switch (UU) {
        case -2:
          return eU < jU;
        case -1:
          return nU >= jU && eU < jU;
        case 0:
          return eU < jU && nU > jU;
        case 1:
          return eU <= jU && nU > jU;
        case 2:
          return nU > jU;
        case 4:
          return !0
      }
    }

    function fU(UU, jU, eU, nU) {
      for (var FU; UU.from == UU.to || (eU < 1 ? UU.from >= jU : UU.from > jU) || (eU > -1 ? UU.to <= jU : UU.to < jU);) {
        let jU = !nU && UU instanceof HU && UU.index < 0 ? null : UU.parent;
        if (!jU) return UU;
        UU = jU
      }
      let OU = nU ? 0 : lU.IgnoreOverlays;
      if (nU)
        for (let pU = UU, KU = pU.parent; KU; pU = KU, KU = pU.parent) pU instanceof HU && pU.index < 0 && (null === (FU = KU.enter(jU, eU, OU)) || void 0 === FU ? void 0 : FU.from) != pU.from && (UU = KU);
      for (;;) {
        let nU = UU.enter(jU, eU, OU);
        if (!nU) return UU;
        UU = nU
      }
    }
    class tU {
      cursor() {
        return new XU(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(UU) {
        let jU = DU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return jU.length ? jU[0] : null
      }
      getChildren(UU) {
        return DU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(UU) {
        return fU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(UU) {
        return fU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(UU) {
        return RU(this.parent, UU)
      }
      enterUnfinishedNodesBefore(UU) {
        let jU = this.childBefore(UU),
          eU = this;
        for (; jU;) {
          let UU = jU.lastChild;
          if (!UU || UU.to != jU.to) break;
          UU.type.isError && UU.from == UU.to ? (eU = jU, jU = UU.prevSibling) : jU = UU
        }
        return eU
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class HU extends tU {
      constructor(UU, jU, eU, nU) {
        super(), this._tree = UU, this.from = jU, this.index = eU, this._parent = nU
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
      nextChild(UU, jU, eU, nU) {
        let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let OU = this;;) {
          for (let {
              children: pU,
              positions: TU
            } = OU._tree, wU = jU > 0 ? pU.length : -1; UU != wU; UU += jU) {
            let wU, qU = pU[UU],
              uU = TU[UU] + OU.from;
            if (FU & lU.EnterBracketed && qU instanceof JU && (wU = KU.get(qU)) && !wU.overlay && wU.bracketed && eU >= uU && eU <= uU + qU.length || zU(nU, eU, uU, uU + qU.length))
              if (qU instanceof aU) {
                if (FU & lU.ExcludeBuffers) continue;
                let pU = qU.findChild(0, qU.buffer.length, jU, eU - uU, nU);
                if (pU > -1) return new SU(new LU(OU, qU, UU, uU), null, pU)
              } else if (FU & lU.IncludeAnonymous || !qU.type.isAnonymous || oU(qU)) {
              let pU;
              if (!(FU & lU.IgnoreMounts) && (pU = KU.get(qU)) && !pU.overlay) return new HU(pU.tree, uU, UU, OU);
              let TU = new HU(qU, uU, UU, OU);
              return FU & lU.IncludeAnonymous || !TU.type.isAnonymous ? TU : TU.nextChild(jU < 0 ? qU.children.length - 1 : 0, jU, eU, nU, FU)
            }
          }
          if (FU & lU.IncludeAnonymous || !OU.type.isAnonymous) return null;
          if (UU = OU.index >= 0 ? OU.index + jU : jU < 0 ? -1 : OU._parent._tree.children.length, OU = OU._parent, !OU) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(UU) {
        return this.nextChild(0, 1, UU, 2)
      }
      childBefore(UU) {
        return this.nextChild(this._tree.children.length - 1, -1, UU, -2)
      }
      prop(UU) {
        return this._tree.prop(UU)
      }
      enter(UU, jU) {
        let eU, nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(nU & lU.IgnoreOverlays) && (eU = KU.get(this._tree)) && eU.overlay) {
          let FU = UU - this.from,
            OU = nU & lU.EnterBracketed && eU.bracketed;
          for (let {
              from: UU,
              to: nU
            }
            of eU.overlay)
            if ((jU > 0 || OU ? UU <= FU : UU < FU) && (jU < 0 || OU ? nU >= FU : nU > FU)) return new HU(eU.tree, eU.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, UU, jU, nU)
      }
      nextSignificantParent() {
        let UU = this;
        for (; UU.type.isAnonymous && UU._parent;) UU = UU._parent;
        return UU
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

    function DU(UU, jU, eU, nU) {
      let FU = UU.cursor(),
        OU = [];
      if (!FU.firstChild()) return OU;
      if (null != eU)
        for (let pU = !1; !pU;)
          if (pU = FU.type.is(eU), !FU.nextSibling()) return OU;
      for (;;) {
        if (null != nU && FU.type.is(nU)) return OU;
        if (FU.type.is(jU) && OU.push(FU.node), !FU.nextSibling()) return null == nU ? OU : []
      }
    }

    function RU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jU.length - 1;
      for (let nU = UU; eU >= 0; nU = nU.parent) {
        if (!nU) return !1;
        if (!nU.type.isAnonymous) {
          if (jU[eU] && jU[eU] != nU.name) return !1;
          eU--
        }
      }
      return !0
    }
    class LU {
      constructor(UU, jU, eU, nU) {
        this.parent = UU, this.buffer = jU, this.index = eU, this.start = nU
      }
    }
    class SU extends tU {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(UU, jU, eU) {
        super(), this.context = UU, this._parent = jU, this.index = eU, this.type = UU.buffer.set.types[UU.buffer.buffer[eU]]
      }
      child(UU, jU, eU) {
        let {
          buffer: nU
        } = this.context, FU = nU.findChild(this.index + 4, nU.buffer[this.index + 3], UU, jU - this.context.start, eU);
        return FU < 0 ? null : new SU(this.context, this, FU)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(UU) {
        return this.child(1, UU, 2)
      }
      childBefore(UU) {
        return this.child(-1, UU, -2)
      }
      prop(UU) {
        return this.type.prop(UU)
      }
      enter(UU, jU) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & lU.ExcludeBuffers) return null;
        let {
          buffer: eU
        } = this.context, nU = eU.findChild(this.index + 4, eU.buffer[this.index + 3], jU > 0 ? 1 : -1, UU - this.context.start, jU);
        return nU < 0 ? null : new SU(this.context, this, nU)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(UU) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + UU, UU, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: UU
        } = this.context, jU = UU.buffer[this.index + 3];
        return jU < (this._parent ? UU.buffer[this._parent.index + 3] : UU.buffer.length) ? new SU(this.context, this._parent, jU) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: UU
        } = this.context, jU = this._parent ? this._parent.index + 4 : 0;
        return this.index == jU ? this.externalSibling(-1) : new SU(this.context, this._parent, UU.findChild(jU, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let UU = [],
          jU = [],
          {
            buffer: eU
          } = this.context,
          nU = this.index + 4,
          FU = eU.buffer[this.index + 3];
        if (FU > nU) {
          let OU = eU.buffer[this.index + 1];
          UU.push(eU.slice(nU, FU, OU)), jU.push(0)
        }
        return new JU(this.type, UU, jU, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function cU(UU) {
      if (!UU.length) return null;
      let jU = 0,
        eU = UU[0];
      for (let OU = 1; OU < UU.length; OU++) {
        let nU = UU[OU];
        (nU.from > eU.from || nU.to < eU.to) && (eU = nU, jU = OU)
      }
      let nU = eU instanceof HU && eU.index < 0 ? null : eU.parent,
        FU = UU.slice();
      return nU ? FU[jU] = nU : FU.splice(jU, 1), new NU(FU, eU)
    }
    class NU {
      constructor(UU, jU) {
        this.heads = UU, this.node = jU
      }
      get next() {
        return cU(this.heads)
      }
    }
    class XU {
      get name() {
        return this.type.name
      }
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = jU & ~lU.EnterBracketed, UU instanceof HU) this.yieldNode(UU);
        else {
          this._tree = UU.context.parent, this.buffer = UU.context;
          for (let jU = UU._parent; jU; jU = jU._parent) this.stack.unshift(jU.index);
          this.bufferNode = UU, this.yieldBuf(UU.index)
        }
      }
      yieldNode(UU) {
        return !!UU && (this._tree = UU, this.type = UU.type, this.from = UU.from, this.to = UU.to, !0)
      }
      yieldBuf(UU, jU) {
        this.index = UU;
        let {
          start: eU,
          buffer: nU
        } = this.buffer;
        return this.type = jU || nU.set.types[nU.buffer[UU]], this.from = eU + nU.buffer[UU + 1], this.to = eU + nU.buffer[UU + 2], !0
      }
      yield(UU) {
        return !!UU && (UU instanceof HU ? (this.buffer = null, this.yieldNode(UU)) : (this.buffer = UU.context, this.yieldBuf(UU.index, UU.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(UU, jU, eU) {
        if (!this.buffer) return this.yield(this._tree.nextChild(UU < 0 ? this._tree._tree.children.length - 1 : 0, UU, jU, eU, this.mode));
        let {
          buffer: nU
        } = this.buffer, FU = nU.findChild(this.index + 4, nU.buffer[this.index + 3], UU, jU - this.buffer.start, eU);
        return !(FU < 0) && (this.stack.push(this.index), this.yieldBuf(FU))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(UU) {
        return this.enterChild(1, UU, 2)
      }
      childBefore(UU) {
        return this.enterChild(-1, UU, -2)
      }
      enter(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(eU & lU.ExcludeBuffers) && this.enterChild(1, UU, jU) : this.yield(this._tree.enter(UU, jU, eU))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & lU.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let UU = this.mode & lU.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(UU)
      }
      sibling(UU) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + UU, UU, 0, 4, this.mode));
        let {
          buffer: jU
        } = this.buffer, eU = this.stack.length - 1;
        if (UU < 0) {
          let UU = eU < 0 ? 0 : this.stack[eU] + 4;
          if (this.index != UU) return this.yieldBuf(jU.findChild(UU, this.index, -1, 0, 4))
        } else {
          let UU = jU.buffer[this.index + 3];
          if (UU < (eU < 0 ? jU.buffer.length : jU.buffer[this.stack[eU] + 3])) return this.yieldBuf(UU)
        }
        return eU < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + UU, UU, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(UU) {
        let jU, eU, {
          buffer: nU
        } = this;
        if (nU) {
          if (UU > 0) {
            if (this.index < nU.buffer.buffer.length) return !1
          } else
            for (let UU = 0; UU < this.index; UU++)
              if (nU.buffer.buffer[UU + 3] < this.index) return !1;
          ({
            index: jU,
            parent: eU
          } = nU)
        } else({
          index: jU,
          _parent: eU
        } = this._tree);
        for (; eU;
          ({
            index: jU,
            _parent: eU
          } = eU))
          if (jU > -1)
            for (let nU = jU + UU, FU = UU < 0 ? -1 : eU._tree.children.length; nU != FU; nU += UU) {
              let UU = eU._tree.children[nU];
              if (this.mode & lU.IncludeAnonymous || UU instanceof aU || !UU.type.isAnonymous || oU(UU)) return !1
            }
        return !0
      }
      move(UU, jU) {
        if (jU && this.enterChild(UU, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(UU)) return !0;
          if (this.atLastNode(UU) || !this.parent()) return !1
        }
      }
      next() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, UU)
      }
      prev() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, UU)
      }
      moveTo(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (jU < 1 ? this.from >= UU : this.from > UU) || (jU > -1 ? this.to <= UU : this.to < UU)) && this.parent(););
        for (; this.enterChild(1, UU, jU););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let UU = this.bufferNode,
          jU = null,
          eU = 0;
        if (UU && UU.context == this.buffer) UU: for (let nU = this.index, FU = this.stack.length; FU >= 0;) {
          for (let OU = UU; OU; OU = OU._parent)
            if (OU.index == nU) {
              if (nU == this.index) return OU;
              jU = OU, eU = FU + 1;
              break UU
            } nU = this.stack[--FU]
        }
        for (let nU = eU; nU < this.stack.length; nU++) jU = new SU(this.buffer, jU, this.stack[nU]);
        return this.bufferNode = new SU(this.buffer, jU, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(UU, jU) {
        for (let eU = 0;;) {
          let nU = !1;
          if (this.type.isAnonymous || !1 !== UU(this)) {
            if (this.firstChild()) {
              eU++;
              continue
            }
            this.type.isAnonymous || (nU = !0)
          }
          for (;;) {
            if (nU && jU && jU(this), nU = this.type.isAnonymous, !eU) return;
            if (this.nextSibling()) break;
            this.parent(), eU--, nU = !0
          }
        }
      }
      matchContext(UU) {
        if (!this.buffer) return RU(this.node.parent, UU);
        let {
          buffer: jU
        } = this.buffer, {
          types: eU
        } = jU.set;
        for (let nU = UU.length - 1, FU = this.stack.length - 1; nU >= 0; FU--) {
          if (FU < 0) return RU(this._tree, UU, nU);
          let OU = eU[jU.buffer[this.stack[FU]]];
          if (!OU.isAnonymous) {
            if (UU[nU] && UU[nU] != OU.name) return !1;
            nU--
          }
        }
        return !0
      }
    }

    function oU(UU) {
      return UU.children.some((UU => UU instanceof aU || !UU.type.isAnonymous || oU(UU)))
    }
    const EU = new WeakMap;

    function BU(UU, jU) {
      if (!UU.isAnonymous || jU instanceof aU || jU.type != UU) return 1;
      let eU = EU.get(jU);
      if (null == eU) {
        eU = 1;
        for (let nU of jU.children) {
          if (nU.type != UU || !(nU instanceof JU)) {
            eU = 1;
            break
          }
          eU += BU(UU, nU)
        }
        EU.set(jU, eU)
      }
      return eU
    }

    function ZU(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
      let wU = 0;
      for (let lU = nU; lU < FU; lU++) wU += BU(UU, jU[lU]);
      let qU = Math.ceil(1.5 * wU / 8),
        uU = [],
        AU = [];
      return function jU(eU, nU, FU, pU, KU) {
        for (let wU = FU; wU < pU;) {
          let FU = wU,
            lU = nU[wU],
            JU = BU(UU, eU[wU]);
          for (wU++; wU < pU; wU++) {
            let jU = BU(UU, eU[wU]);
            if (JU + jU >= qU) break;
            JU += jU
          }
          if (wU == FU + 1) {
            if (JU > qU) {
              let UU = eU[FU];
              jU(UU.children, UU.positions, 0, UU.children.length, nU[FU] + KU);
              continue
            }
            uU.push(eU[FU])
          } else {
            let jU = nU[wU - 1] + eU[wU - 1].length - lU;
            uU.push(ZU(UU, eU, nU, FU, wU, lU, jU, null, TU))
          }
          AU.push(lU + KU - OU)
        }
      }(jU, eU, nU, FU, 0), (KU || TU)(uU, AU, pU)
    }
    class rU {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(UU, jU, eU) {
        let nU = this.map.get(UU);
        nU || this.map.set(UU, nU = new Map), nU.set(jU, eU)
      }
      getBuffer(UU, jU) {
        let eU = this.map.get(UU);
        return eU && eU.get(jU)
      }
      set(UU, jU) {
        UU instanceof SU ? this.setBuffer(UU.context.buffer, UU.index, jU) : UU instanceof HU && this.map.set(UU.tree, jU)
      }
      get(UU) {
        return UU instanceof SU ? this.getBuffer(UU.context.buffer, UU.index) : UU instanceof HU ? this.map.get(UU.tree) : void 0
      }
      cursorSet(UU, jU) {
        UU.buffer ? this.setBuffer(UU.buffer.buffer, UU.index, jU) : this.map.set(UU.tree, jU)
      }
      cursorGet(UU) {
        return UU.buffer ? this.getBuffer(UU.buffer.buffer, UU.index) : this.map.get(UU.tree)
      }
    }
    class YU {
      constructor(UU, jU, eU, nU) {
        let FU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          OU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = UU, this.to = jU, this.tree = eU, this.offset = nU, this.open = (FU ? 1 : 0) | (OU ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          nU = [new YU(0, UU.length, UU, 0, !1, eU)];
        for (let FU of jU) FU.to > UU.length && nU.push(FU);
        return nU
      }
      static applyChanges(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!jU.length) return UU;
        let nU = [],
          FU = 1,
          OU = UU.length ? UU[0] : null;
        for (let pU = 0, KU = 0, TU = 0;; pU++) {
          let wU = pU < jU.length ? jU[pU] : null,
            qU = wU ? wU.fromA : 1e9;
          if (qU - KU >= eU)
            for (; OU && OU.from < qU;) {
              let jU = OU;
              if (KU >= jU.from || qU <= jU.to || TU) {
                let UU = Math.max(jU.from, KU) - TU,
                  eU = Math.min(jU.to, qU) - TU;
                jU = UU >= eU ? null : new YU(UU, eU, jU.tree, jU.offset + TU, pU > 0, !!wU)
              }
              if (jU && nU.push(jU), OU.to > qU) break;
              OU = FU < UU.length ? UU[FU++] : null
            }
          if (!wU) break;
          KU = wU.toA, TU = wU.toA - wU.toB
        }
        return nU
      }
    }
    class IU {
      startParse(UU, jU, eU) {
        return "string" == typeof UU && (UU = new GU(UU)), eU = eU ? eU.length ? eU.map((UU => new OU(UU.from, UU.to))) : [new OU(0, 0)] : [new OU(0, UU.length)], this.createParse(UU, jU || [], eU)
      }
      parse(UU, jU, eU) {
        let nU = this.startParse(UU, jU, eU);
        for (;;) {
          let UU = nU.advance();
          if (UU) return UU
        }
      }
    }
    class GU {
      constructor(UU) {
        this.string = UU
      }
      get length() {
        return this.string.length
      }
      chunk(UU) {
        return this.string.slice(UU)
      }
      get lineChunks() {
        return !1
      }
      read(UU, jU) {
        return this.string.slice(UU, jU)
      }
    }
    new pU({
      perNode: !0
    })
  },
  55790: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => AU,
      d: () => TU,
      g: () => uU,
      h: () => EU
    });
    var nU = eU(55785);
    let FU = 0;
    class OU {
      constructor(UU, jU, eU, nU) {
        this.name = UU, this.set = jU, this.base = eU, this.modified = nU, this.id = FU++
      }
      toString() {
        let {
          name: UU
        } = this;
        for (let jU of this.modified) jU.name && (UU = `${jU.name}(${UU})`);
        return UU
      }
      static define(UU, jU) {
        let eU = "string" == typeof UU ? UU : "?";
        if (UU instanceof OU && (jU = UU), null === jU || void 0 === jU ? void 0 : jU.base) throw new Error("Can not derive from a modified tag");
        let nU = new OU(eU, [], null, []);
        if (nU.set.push(nU), jU)
          for (let FU of jU.set) nU.set.push(FU);
        return nU
      }
      static defineModifier(UU) {
        let jU = new KU(UU);
        return UU => UU.modified.indexOf(jU) > -1 ? UU : KU.get(UU.base || UU, UU.modified.concat(jU).sort(((UU, jU) => UU.id - jU.id)))
      }
    }
    let pU = 0;
    class KU {
      constructor(UU) {
        this.name = UU, this.instances = [], this.id = pU++
      }
      static get(UU, jU) {
        if (!jU.length) return UU;
        let eU = jU[0].instances.find((eU => {
          return eU.base == UU && (nU = jU, FU = eU.modified, nU.length == FU.length && nU.every(((UU, jU) => UU == FU[jU])));
          var nU, FU
        }));
        if (eU) return eU;
        let nU = [],
          FU = new OU(UU.name, nU, UU, jU);
        for (let OU of jU) OU.instances.push(FU);
        let pU = function(UU) {
          let jU = [
            []
          ];
          for (let eU = 0; eU < UU.length; eU++)
            for (let nU = 0, FU = jU.length; nU < FU; nU++) jU.push(jU[nU].concat(UU[eU]));
          return jU.sort(((UU, jU) => jU.length - UU.length))
        }(jU);
        for (let OU of UU.set)
          if (!OU.modified.length)
            for (let UU of pU) nU.push(KU.get(OU, UU));
        return FU
      }
    }

    function TU(UU) {
      let jU = Object.create(null);
      for (let eU in UU) {
        let nU = UU[eU];
        Array.isArray(nU) || (nU = [nU]);
        for (let UU of eU.split(" "))
          if (UU) {
            let eU = [],
              FU = 2,
              OU = UU;
            for (let jU = 0;;) {
              if ("..." == OU && jU > 0 && jU + 3 == UU.length) {
                FU = 1;
                break
              }
              let nU = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(OU);
              if (!nU) throw new RangeError("Invalid path: " + UU);
              if (eU.push("*" == nU[0] ? "" : '"' == nU[0][0] ? JSON.parse(nU[0]) : nU[0]), jU += nU[0].length, jU == UU.length) break;
              let pU = UU[jU++];
              if (jU == UU.length && "!" == pU) {
                FU = 0;
                break
              }
              if ("/" != pU) throw new RangeError("Invalid path: " + UU);
              OU = UU.slice(jU)
            }
            let pU = eU.length - 1,
              KU = eU[pU];
            if (!KU) throw new RangeError("Invalid path: " + UU);
            let TU = new qU(nU, FU, pU > 0 ? eU.slice(0, pU) : null);
            jU[KU] = TU.sort(jU[KU])
          }
      }
      return wU.add(jU)
    }
    const wU = new nU.h({
      combine(UU, jU) {
        let eU, nU, FU;
        for (; UU || jU;) {
          if (!UU || jU && UU.depth >= jU.depth ? (FU = jU, jU = jU.next) : (FU = UU, UU = UU.next), eU && eU.mode == FU.mode && !FU.context && !eU.context) continue;
          let OU = new qU(FU.tags, FU.mode, FU.context);
          eU ? eU.next = OU : nU = OU, eU = OU
        }
        return nU
      }
    });
    class qU {
      constructor(UU, jU, eU, nU) {
        this.tags = UU, this.mode = jU, this.context = eU, this.next = nU
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(UU) {
        return !UU || UU.depth < this.depth ? (this.next = UU, this) : (UU.next = this.sort(UU.next), UU)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function uU(UU, jU) {
      let eU = Object.create(null);
      for (let OU of UU)
        if (Array.isArray(OU.tag))
          for (let UU of OU.tag) eU[UU.id] = OU.class;
        else eU[OU.tag.id] = OU.class;
      let {
        scope: nU,
        all: FU = null
      } = jU || {};
      return {
        style: UU => {
          let jU = FU;
          for (let nU of UU)
            for (let UU of nU.set) {
              let nU = eU[UU.id];
              if (nU) {
                jU = jU ? jU + " " + nU : nU;
                break
              }
            }
          return jU
        },
        scope: nU
      }
    }

    function AU(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : UU.length,
        OU = new lU(nU, Array.isArray(jU) ? jU : [jU], eU);
      OU.highlightRange(UU.cursor(), nU, FU, "", OU.highlighters), OU.flush(FU)
    }
    qU.empty = new qU([], 2, null);
    class lU {
      constructor(UU, jU, eU) {
        this.at = UU, this.highlighters = jU, this.span = eU, this.class = ""
      }
      startSpan(UU, jU) {
        jU != this.class && (this.flush(UU), UU > this.at && (this.at = UU), this.class = jU)
      }
      flush(UU) {
        UU > this.at && this.class && this.span(this.at, UU, this.class)
      }
      highlightRange(UU, jU, eU, FU, OU) {
        let {
          type: pU,
          from: KU,
          to: TU
        } = UU;
        if (KU >= eU || TU <= jU) return;
        pU.isTop && (OU = this.highlighters.filter((UU => !UU.scope || UU.scope(pU))));
        let uU = FU,
          AU = function(UU) {
            let jU = UU.type.prop(wU);
            for (; jU && jU.context && !UU.matchContext(jU.context);) jU = jU.next;
            return jU || null
          }(UU) || qU.empty,
          lU = function(UU, jU) {
            let eU = null;
            for (let nU of UU) {
              let UU = nU.style(jU);
              UU && (eU = eU ? eU + " " + UU : UU)
            }
            return eU
          }(OU, AU.tags);
        if (lU && (uU && (uU += " "), uU += lU, 1 == AU.mode && (FU += (FU ? " " : "") + lU)), this.startSpan(Math.max(jU, KU), uU), AU.opaque) return;
        let JU = UU.tree && UU.tree.prop(nU.h.mounted);
        if (JU && JU.overlay) {
          let nU = UU.node.enter(JU.overlay[0].from + KU, 1),
            pU = this.highlighters.filter((UU => !UU.scope || UU.scope(JU.tree.type))),
            wU = UU.firstChild();
          for (let qU = 0, AU = KU;; qU++) {
            let lU = qU < JU.overlay.length ? JU.overlay[qU] : null,
              WU = lU ? lU.from + KU : TU,
              aU = Math.max(jU, AU),
              zU = Math.min(eU, WU);
            if (aU < zU && wU)
              for (; UU.from < zU && (this.highlightRange(UU, aU, zU, FU, OU), this.startSpan(Math.min(zU, UU.to), uU), !(UU.to >= WU) && UU.nextSibling()););
            if (!lU || WU > eU) break;
            AU = lU.to + KU, AU > jU && (this.highlightRange(nU.cursor(), Math.max(jU, lU.from + KU), Math.min(eU, AU), "", pU), this.startSpan(Math.min(eU, AU), uU))
          }
          wU && UU.parent()
        } else if (UU.firstChild()) {
          JU && (FU = "");
          do {
            if (!(UU.to <= jU)) {
              if (UU.from >= eU) break;
              this.highlightRange(UU, jU, eU, FU, OU), this.startSpan(Math.min(eU, UU.to), uU)
            }
          } while (UU.nextSibling());
          UU.parent()
        }
      }
    }
    const JU = OU.define,
      WU = JU(),
      aU = JU(),
      zU = JU(aU),
      fU = JU(aU),
      tU = JU(),
      HU = JU(tU),
      DU = JU(tU),
      RU = JU(),
      LU = JU(RU),
      SU = JU(),
      cU = JU(),
      NU = JU(),
      XU = JU(NU),
      oU = JU(),
      EU = {
        comment: WU,
        lineComment: JU(WU),
        blockComment: JU(WU),
        docComment: JU(WU),
        name: aU,
        variableName: JU(aU),
        typeName: zU,
        tagName: JU(zU),
        propertyName: fU,
        attributeName: JU(fU),
        className: JU(aU),
        labelName: JU(aU),
        namespace: JU(aU),
        macroName: JU(aU),
        literal: tU,
        string: HU,
        docString: JU(HU),
        character: JU(HU),
        attributeValue: JU(HU),
        number: DU,
        integer: JU(DU),
        float: JU(DU),
        bool: JU(tU),
        regexp: JU(tU),
        escape: JU(tU),
        color: JU(tU),
        url: JU(tU),
        keyword: SU,
        self: JU(SU),
        null: JU(SU),
        atom: JU(SU),
        unit: JU(SU),
        modifier: JU(SU),
        operatorKeyword: JU(SU),
        controlKeyword: JU(SU),
        definitionKeyword: JU(SU),
        moduleKeyword: JU(SU),
        operator: cU,
        derefOperator: JU(cU),
        arithmeticOperator: JU(cU),
        logicOperator: JU(cU),
        bitwiseOperator: JU(cU),
        compareOperator: JU(cU),
        updateOperator: JU(cU),
        definitionOperator: JU(cU),
        typeOperator: JU(cU),
        controlOperator: JU(cU),
        punctuation: NU,
        separator: JU(NU),
        bracket: XU,
        angleBracket: JU(XU),
        squareBracket: JU(XU),
        paren: JU(XU),
        brace: JU(XU),
        content: RU,
        heading: LU,
        heading1: JU(LU),
        heading2: JU(LU),
        heading3: JU(LU),
        heading4: JU(LU),
        heading5: JU(LU),
        heading6: JU(LU),
        contentSeparator: JU(RU),
        list: JU(RU),
        quote: JU(RU),
        emphasis: JU(RU),
        strong: JU(RU),
        link: JU(RU),
        monospace: JU(RU),
        strikethrough: JU(RU),
        inserted: JU(),
        deleted: JU(),
        changed: JU(),
        invalid: JU(),
        meta: oU,
        documentMeta: JU(oU),
        annotation: JU(oU),
        processingInstruction: JU(oU),
        definition: OU.defineModifier("definition"),
        constant: OU.defineModifier("constant"),
        function: OU.defineModifier("function"),
        standard: OU.defineModifier("standard"),
        local: OU.defineModifier("local"),
        special: OU.defineModifier("special")
      };
    for (let BU in EU) {
      let UU = EU[BU];
      UU instanceof OU && (UU.name = BU)
    }
    uU([{
      tag: EU.link,
      class: "tok-link"
    }, {
      tag: EU.heading,
      class: "tok-heading"
    }, {
      tag: EU.emphasis,
      class: "tok-emphasis"
    }, {
      tag: EU.strong,
      class: "tok-strong"
    }, {
      tag: EU.keyword,
      class: "tok-keyword"
    }, {
      tag: EU.atom,
      class: "tok-atom"
    }, {
      tag: EU.bool,
      class: "tok-bool"
    }, {
      tag: EU.url,
      class: "tok-url"
    }, {
      tag: EU.labelName,
      class: "tok-labelName"
    }, {
      tag: EU.inserted,
      class: "tok-inserted"
    }, {
      tag: EU.deleted,
      class: "tok-deleted"
    }, {
      tag: EU.literal,
      class: "tok-literal"
    }, {
      tag: EU.string,
      class: "tok-string"
    }, {
      tag: EU.number,
      class: "tok-number"
    }, {
      tag: [EU.regexp, EU.escape, EU.special(EU.string)],
      class: "tok-string2"
    }, {
      tag: EU.variableName,
      class: "tok-variableName"
    }, {
      tag: EU.local(EU.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: EU.definition(EU.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: EU.special(EU.variableName),
      class: "tok-variableName2"
    }, {
      tag: EU.definition(EU.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: EU.typeName,
      class: "tok-typeName"
    }, {
      tag: EU.namespace,
      class: "tok-namespace"
    }, {
      tag: EU.className,
      class: "tok-className"
    }, {
      tag: EU.macroName,
      class: "tok-macroName"
    }, {
      tag: EU.propertyName,
      class: "tok-propertyName"
    }, {
      tag: EU.operator,
      class: "tok-operator"
    }, {
      tag: EU.comment,
      class: "tok-comment"
    }, {
      tag: EU.meta,
      class: "tok-meta"
    }, {
      tag: EU.invalid,
      class: "tok-invalid"
    }, {
      tag: EU.punctuation,
      class: "tok-punctuation"
    }])
  },
  55800: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU.i,
      g: () => pU.v,
      j: () => pU.A,
      k: () => pU.B,
      l: () => KU.k,
      o: () => Le,
      s: () => KU.L,
      w: () => KU.gb
    });
    var nU = eU(1882),
      FU = eU(1877),
      OU = eU(70),
      pU = eU(55755),
      KU = eU(55757),
      TU = eU(55778),
      wU = eU(55785);

    function qU(UU, jU) {
      return eU => {
        let {
          state: nU,
          dispatch: FU
        } = eU;
        if (nU.readOnly) return !1;
        let OU = UU(jU, nU);
        return !!OU && (FU(nU.update(OU)), !0)
      }
    }
    const uU = qU(zU, 0),
      AU = qU(aU, 0),
      lU = qU(((UU, jU) => aU(UU, jU, function(UU) {
        let jU = [];
        for (let eU of UU.selection.pA) {
          let nU = UU.doc.lineAt(eU.from),
            FU = eU.to <= nU.to ? nU : UU.doc.lineAt(eU.to);
          FU.from > nU.from && FU.from == eU.to && (FU = eU.to == nU.to + 1 ? nU : UU.doc.lineAt(eU.to - 1));
          let OU = jU.length - 1;
          OU >= 0 && jU[OU].to > nU.from ? jU[OU].to = FU.to : jU.push({
            from: nU.from + /^\s*/.exec(nU.text)[0].length,
            to: FU.to
          })
        }
        return jU
      }(jU))), 0);

    function JU(UU, jU) {
      let eU = UU.languageDataAt("commentTokens", jU, 1);
      return eU.length ? eU[0] : {}
    }
    const WU = 50;

    function aU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jU.selection.pA,
        nU = eU.map((UU => JU(jU, UU.from).block));
      if (!nU.every((UU => UU))) return null;
      let FU = eU.map(((UU, eU) => function(UU, jU, eU, nU) {
        let FU, OU, {
            open: pU,
            close: KU
          } = jU,
          TU = UU.sliceDoc(eU - WU, eU),
          wU = UU.sliceDoc(nU, nU + WU),
          qU = /\s*$/.exec(TU)[0].length,
          uU = /^\s*/.exec(wU)[0].length,
          AU = TU.length - qU;
        if (TU.slice(AU - pU.length, AU) == pU && wU.slice(uU, uU + KU.length) == KU) return {
          open: {
            pos: eU - qU,
            margin: qU && 1
          },
          close: {
            pos: nU + uU,
            margin: uU && 1
          }
        };
        nU - eU <= 2 * WU ? FU = OU = UU.sliceDoc(eU, nU) : (FU = UU.sliceDoc(eU, eU + WU), OU = UU.sliceDoc(nU - WU, nU));
        let lU = /^\s*/.exec(FU)[0].length,
          JU = /\s*$/.exec(OU)[0].length,
          aU = OU.length - JU - KU.length;
        return FU.slice(lU, lU + pU.length) == pU && OU.slice(aU, aU + KU.length) == KU ? {
          open: {
            pos: eU + lU + pU.length,
            margin: /\s/.test(FU.charAt(lU + pU.length)) ? 1 : 0
          },
          close: {
            pos: nU - JU - KU.length,
            margin: /\s/.test(OU.charAt(aU - 1)) ? 1 : 0
          }
        } : null
      }(jU, nU[eU], UU.from, UU.to)));
      if (2 != UU && !FU.every((UU => UU))) return {
        changes: jU.changes(eU.map(((UU, jU) => FU[jU] ? [] : [{
          from: UU.from,
          insert: nU[jU].open + " "
        }, {
          from: UU.to,
          insert: " " + nU[jU].close
        }])))
      };
      if (1 != UU && FU.some((UU => UU))) {
        let UU = [];
        for (let jU, eU = 0; eU < FU.length; eU++)
          if (jU = FU[eU]) {
            let FU = nU[eU],
              {
                open: OU,
                close: pU
              } = jU;
            UU.push({
              from: OU.pos - FU.open.length,
              to: OU.pos + OU.margin
            }, {
              from: pU.pos - pU.margin,
              to: pU.pos + FU.close.length
            })
          } return {
          changes: UU
        }
      }
      return null
    }

    function zU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jU.selection.pA,
        nU = [],
        FU = -1;
      UU: for (let {
          from: OU,
          to: pU
        }
        of eU) {
        let UU, eU = nU.length,
          KU = 1e9;
        for (let TU = OU; TU <= pU;) {
          let eU = jU.doc.lineAt(TU);
          if (void 0 == UU && (UU = JU(jU, eU.from).line, !UU)) continue UU;
          if (eU.from > FU && (OU == pU || pU > eU.from)) {
            FU = eU.from;
            let jU = /^\s*/.exec(eU.text)[0].length,
              OU = jU == eU.length,
              pU = eU.text.slice(jU, jU + UU.length) == UU ? jU : -1;
            jU < eU.text.length && jU < KU && (KU = jU), nU.push({
              line: eU,
              comment: pU,
              token: UU,
              indent: jU,
              empty: OU,
              single: !1
            })
          }
          TU = eU.to + 1
        }
        if (KU < 1e9)
          for (let jU = eU; jU < nU.length; jU++) nU[jU].indent < nU[jU].line.text.length && (nU[jU].indent = KU);
        nU.length == eU + 1 && (nU[eU].single = !0)
      }
      if (2 != UU && nU.some((UU => UU.comment < 0 && (!UU.empty || UU.single)))) {
        let UU = [];
        for (let {
            line: jU,
            token: FU,
            indent: OU,
            empty: pU,
            single: KU
          }
          of nU) !KU && pU || UU.push({
          from: jU.from + OU,
          insert: FU + " "
        });
        let eU = jU.changes(UU);
        return {
          changes: eU,
          selection: jU.selection.map(eU, 1)
        }
      }
      if (1 != UU && nU.some((UU => UU.comment >= 0))) {
        let UU = [];
        for (let {
            line: jU,
            comment: eU,
            token: FU
          }
          of nU)
          if (eU >= 0) {
            let nU = jU.from + eU,
              OU = nU + FU.length;
            " " == jU.text[OU - jU.from] && OU++, UU.push({
              from: nU,
              to: OU
            })
          } return {
          changes: UU
        }
      }
      return null
    }
    const fU = pU.c.define(),
      tU = pU.c.define(),
      HU = pU.q.define(),
      DU = pU.q.define({
        combine: UU => (0, pU.Q)(UU, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (UU, jU) => jU
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (UU, jU) => (eU, nU) => UU(eU, nU) || jU(eU, nU)
        })
      }),
      RU = pU.B.define({
        create: () => yU.empty,
        update(UU, jU) {
          let eU = jU.state.facet(DU),
            nU = jU.annotation(fU);
          if (nU) {
            let FU = oU.fromTransaction(jU, nU.selection),
              OU = nU.side,
              pU = 0 == OU ? UU.undone : UU.done;
            return pU = FU ? EU(pU, pU.length, eU.minDepth, FU) : YU(pU, jU.startState.selection), new yU(0 == OU ? nU.rest : pU, 0 == OU ? pU : nU.rest)
          }
          let FU = jU.annotation(tU);
          if ("full" != FU && "before" != FU || (UU = UU.isolate()), !1 === jU.annotation(pU.H.addToHistory)) return jU.changes.empty ? UU : UU.addMapping(jU.changes.desc);
          let OU = oU.fromTransaction(jU),
            KU = jU.annotation(pU.H.time),
            TU = jU.annotation(pU.H.userEvent);
          return OU ? UU = UU.addChanges(OU, KU, TU, eU, jU) : jU.selection && (UU = UU.addSelection(jU.startState.selection, KU, TU, eU.newGroupDelay)), "full" != FU && "after" != FU || (UU = UU.isolate()), UU
        },
        toJSON: UU => ({
          done: UU.done.map((UU => UU.toJSON())),
          undone: UU.undone.map((UU => UU.toJSON()))
        }),
        fromJSON: UU => new yU(UU.done.map(oU.fromJSON), UU.undone.map(oU.fromJSON))
      });

    function LU(UU, jU) {
      return function(eU) {
        let {
          state: nU,
          dispatch: FU
        } = eU;
        if (!jU && nU.readOnly) return !1;
        let OU = nU.field(RU, !1);
        if (!OU) return !1;
        let pU = OU.pop(UU, nU, jU);
        return !!pU && (FU(pU), !0)
      }
    }
    const SU = LU(0, !1),
      cU = LU(1, !1),
      NU = LU(0, !0),
      XU = LU(1, !0);
    class oU {
      constructor(UU, jU, eU, nU, FU) {
        this.changes = UU, this.effects = jU, this.mapped = eU, this.startSelection = nU, this.selectionsAfter = FU
      }
      setSelAfter(UU) {
        return new oU(this.changes, this.effects, this.mapped, this.startSelection, UU)
      }
      toJSON() {
        var UU, jU, eU;
        return {
          changes: null === (UU = this.changes) || void 0 === UU ? void 0 : UU.toJSON(),
          mapped: null === (jU = this.mapped) || void 0 === jU ? void 0 : jU.toJSON(),
          startSelection: null === (eU = this.startSelection) || void 0 === eU ? void 0 : eU.toJSON(),
          selectionsAfter: this.selectionsAfter.map((UU => UU.toJSON()))
        }
      }
      static fromJSON(UU) {
        return new oU(UU.changes && pU.ChangeSet.fromJSON(UU.changes), [], UU.mapped && pU.f.fromJSON(UU.mapped), UU.startSelection && pU.l.fromJSON(UU.startSelection), UU.selectionsAfter.map(pU.l.fromJSON))
      }
      static fromTransaction(UU, jU) {
        let eU = ZU;
        for (let nU of UU.startState.facet(HU)) {
          let jU = nU(UU);
          jU.length && (eU = eU.concat(jU))
        }
        return !eU.length && UU.changes.empty ? null : new oU(UU.changes.invert(UU.startState.doc), eU, void 0, jU || UU.startState.selection, ZU)
      }
      static selection(UU) {
        return new oU(void 0, ZU, void 0, void 0, UU)
      }
    }

    function EU(UU, jU, eU, nU) {
      let FU = jU + 1 > eU + 20 ? jU - eU - 1 : 0,
        OU = UU.slice(FU, jU);
      return OU.push(nU), OU
    }

    function BU(UU, jU) {
      return UU.length ? jU.length ? UU.concat(jU) : UU : jU
    }
    const ZU = [],
      rU = 200;

    function YU(UU, jU) {
      if (UU.length) {
        let eU = UU[UU.length - 1],
          nU = eU.selectionsAfter.slice(Math.max(0, eU.selectionsAfter.length - rU));
        return nU.length && nU[nU.length - 1].eq(jU) ? UU : (nU.push(jU), EU(UU, UU.length - 1, 1e9, eU.setSelAfter(nU)))
      }
      return [oU.selection([jU])]
    }

    function IU(UU) {
      let jU = UU[UU.length - 1],
        eU = UU.slice();
      return eU[UU.length - 1] = jU.setSelAfter(jU.selectionsAfter.slice(0, jU.selectionsAfter.length - 1)), eU
    }

    function GU(UU, jU) {
      if (!UU.length) return UU;
      let eU = UU.length,
        nU = ZU;
      for (; eU;) {
        let FU = hU(UU[eU - 1], jU, nU);
        if (FU.changes && !FU.changes.empty || FU.effects.length) {
          let jU = UU.slice(0, eU);
          return jU[eU - 1] = FU, jU
        }
        jU = FU.mapped, eU--, nU = FU.selectionsAfter
      }
      return nU.length ? [oU.selection(nU)] : ZU
    }

    function hU(UU, jU, eU) {
      let nU = BU(UU.selectionsAfter.length ? UU.selectionsAfter.map((UU => UU.map(jU))) : ZU, eU);
      if (!UU.changes) return oU.selection(nU);
      let FU = UU.changes.map(jU),
        OU = jU.mapDesc(UU.changes, !0),
        KU = UU.mapped ? UU.mapped.composeDesc(OU) : OU;
      return new oU(FU, pU.A.mapEffects(UU.effects, jU), KU, UU.startSelection.map(OU), nU)
    }
    const VU = /^(input\.type|delete)($|\.)/;
    class yU {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = UU, this.undone = jU, this.prevTime = eU, this.prevUserEvent = nU
      }
      isolate() {
        return this.prevTime ? new yU(this.done, this.undone) : this
      }
      addChanges(UU, jU, eU, nU, FU) {
        let OU = this.done,
          KU = OU[OU.length - 1];
        return OU = KU && KU.changes && !KU.changes.empty && UU.changes && (!eU || VU.test(eU)) && (!KU.selectionsAfter.length && jU - this.prevTime < nU.newGroupDelay && nU.joinToEvent(FU, function(UU, jU) {
          let eU = [],
            nU = !1;
          return UU.iterChangedRanges(((UU, jU) => eU.push(UU, jU))), jU.iterChangedRanges(((UU, jU, FU, OU) => {
            for (let pU = 0; pU < eU.length;) {
              let UU = eU[pU++],
                jU = eU[pU++];
              OU >= UU && FU <= jU && (nU = !0)
            }
          })), nU
        }(KU.changes, UU.changes)) || "input.type.compose" == eU) ? EU(OU, OU.length - 1, nU.minDepth, new oU(UU.changes.compose(KU.changes), BU(pU.A.mapEffects(UU.effects, KU.changes), KU.effects), KU.mapped, KU.startSelection, ZU)) : EU(OU, OU.length, nU.minDepth, UU), new yU(OU, ZU, jU, eU)
      }
      addSelection(UU, jU, eU, nU) {
        let FU = this.done.length ? this.done[this.done.length - 1].selectionsAfter : ZU;
        return FU.length > 0 && jU - this.prevTime < nU && eU == this.prevUserEvent && eU && /^select($|\.)/.test(eU) && (OU = FU[FU.length - 1], pU = UU, OU.pA.length == pU.pA.length && 0 === OU.pA.filter(((UU, jU) => UU.empty != pU.pA[jU].empty)).length) ? this : new yU(YU(this.done, UU), this.undone, jU, eU);
        var OU, pU
      }
      addMapping(UU) {
        return new yU(GU(this.done, UU), GU(this.undone, UU), this.prevTime, this.prevUserEvent)
      }
      pop(UU, jU, eU) {
        let nU = 0 == UU ? this.done : this.undone;
        if (0 == nU.length) return null;
        let FU = nU[nU.length - 1],
          OU = FU.selectionsAfter[0] || (FU.startSelection ? FU.startSelection.map(FU.changes.invertedDesc, 1) : jU.selection);
        if (eU && FU.selectionsAfter.length) return jU.update({
          selection: FU.selectionsAfter[FU.selectionsAfter.length - 1],
          annotations: fU.of({
            side: UU,
            rest: IU(nU),
            selection: OU
          }),
          userEvent: 0 == UU ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (FU.changes) {
          let eU = 1 == nU.length ? ZU : nU.slice(0, nU.length - 1);
          return FU.mapped && (eU = GU(eU, FU.mapped)), jU.update({
            changes: FU.changes,
            selection: FU.startSelection,
            effects: FU.effects,
            annotations: fU.of({
              side: UU,
              rest: eU,
              selection: OU
            }),
            filter: !1,
            userEvent: 0 == UU ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    yU.empty = new yU(ZU, ZU);
    const iU = [{
      key: "Mod-z",
      run: SU,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: cU,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: cU,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: NU,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: XU,
      preventDefault: !0
    }];

    function gU(UU, jU) {
      return pU.l.create(UU.pA.map(jU), UU.mainIndex)
    }

    function QU(UU, jU) {
      return UU.update({
        selection: jU,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function CU(UU, jU) {
      let {
        state: eU,
        dispatch: nU
      } = UU, FU = gU(eU.selection, jU);
      return !FU.eq(eU.selection, !0) && (nU(QU(eU, FU)), !0)
    }

    function mU(UU, jU) {
      return pU.l.cursor(jU ? UU.to : UU.from)
    }

    function kU(UU, jU) {
      return CU(UU, (eU => eU.empty ? UU.moveByChar(eU, jU) : mU(eU, jU)))
    }

    function sU(UU) {
      return UU.textDirectionAt(UU.state.selection.main.head) == KU.f.LTR
    }
    const bU = UU => kU(UU, !sU(UU)),
      MU = UU => kU(UU, sU(UU));

    function xU(UU, jU) {
      return CU(UU, (eU => eU.empty ? UU.moveByGroup(eU, jU) : mU(eU, jU)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function vU(UU, jU, eU) {
      if (jU.type.prop(eU)) return !0;
      let nU = jU.to - jU.from;
      return nU && (nU > 2 || /[^\s,.;:]/.test(UU.sliceDoc(jU.from, jU.to))) || jU.firstChild
    }

    function PU(UU, jU, eU) {
      let nU, FU, OU = (0, TU.fb)(UU).resolveInner(jU.head),
        KU = eU ? wU.h.closedBy : wU.h.openedBy;
      for (let pU = jU.head;;) {
        let jU = eU ? OU.childAfter(pU) : OU.childBefore(pU);
        if (!jU) break;
        vU(UU, jU, KU) ? OU = jU : pU = eU ? jU.to : jU.from
      }
      return FU = OU.type.prop(KU) && (nU = eU ? (0, TU.Y)(UU, OU.from, 1) : (0, TU.Y)(UU, OU.to, -1)) && nU.matched ? eU ? nU.end.to : nU.end.from : eU ? OU.to : OU.from, pU.l.cursor(FU, eU ? -1 : 1)
    }

    function dU(UU, jU) {
      return CU(UU, (eU => {
        if (!eU.empty) return mU(eU, jU);
        let nU = UU.moveVertically(eU, jU);
        return nU.head != eU.head ? nU : UU.moveToLineBoundary(eU, jU)
      }))
    }
    const Uj = UU => dU(UU, !1),
      jj = UU => dU(UU, !0);

    function ej(UU) {
      let jU, eU = UU.scrollDOM.clientHeight < UU.scrollDOM.scrollHeight - 2,
        nU = 0,
        FU = 0;
      if (eU) {
        for (let jU of UU.state.facet(KU.i.scrollMargins)) {
          let eU = jU(UU);
          (null === eU || void 0 === eU ? void 0 : eU.top) && (nU = Math.max(null === eU || void 0 === eU ? void 0 : eU.top, nU)), (null === eU || void 0 === eU ? void 0 : eU.bottom) && (FU = Math.max(null === eU || void 0 === eU ? void 0 : eU.bottom, FU))
        }
        jU = UU.scrollDOM.clientHeight - nU - FU
      } else jU = (UU.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: nU,
        marginBottom: FU,
        selfScroll: eU,
        height: Math.max(UU.defaultLineHeight, jU - 5)
      }
    }

    function nj(UU, jU) {
      let eU, nU = ej(UU),
        {
          state: FU
        } = UU,
        OU = gU(FU.selection, (eU => eU.empty ? UU.moveVertically(eU, jU, nU.height) : mU(eU, jU)));
      if (OU.eq(FU.selection)) return !1;
      if (nU.selfScroll) {
        let jU = UU.coordsAtPos(FU.selection.main.head),
          pU = UU.scrollDOM.getBoundingClientRect(),
          TU = pU.top + nU.marginTop,
          wU = pU.bottom - nU.marginBottom;
        jU && jU.top > TU && jU.bottom < wU && (eU = KU.i.scrollIntoView(OU.main.head, {
          y: "start",
          yMargin: jU.top - TU
        }))
      }
      return UU.dispatch(QU(FU, OU), {
        effects: eU
      }), !0
    }
    const Fj = UU => nj(UU, !1),
      Oj = UU => nj(UU, !0);

    function pj(UU, jU, eU) {
      let nU = UU.lineBlockAt(jU.head),
        FU = UU.moveToLineBoundary(jU, eU);
      if (FU.head == jU.head && FU.head != (eU ? nU.to : nU.from) && (FU = UU.moveToLineBoundary(jU, eU, !1)), !eU && FU.head == nU.from && nU.length) {
        let eU = /^\s*/.exec(UU.state.sliceDoc(nU.from, Math.min(nU.from + 100, nU.to)))[0].length;
        eU && jU.head != nU.from + eU && (FU = pU.l.cursor(nU.from + eU))
      }
      return FU
    }

    function Kj(UU, jU, eU) {
      let nU = !1,
        FU = gU(UU.selection, (jU => {
          let FU = (0, TU.Y)(UU, jU.head, -1) || (0, TU.Y)(UU, jU.head, 1) || jU.head > 0 && (0, TU.Y)(UU, jU.head - 1, 1) || jU.head < UU.doc.length && (0, TU.Y)(UU, jU.head + 1, -1);
          if (!FU || !FU.end) return jU;
          nU = !0;
          let OU = FU.start.from == jU.head ? FU.end.to : FU.end.from;
          return eU ? pU.l.range(jU.anchor, OU) : pU.l.cursor(OU)
        }));
      return !!nU && (jU(QU(UU, FU)), !0)
    }

    function Tj(UU, jU) {
      let eU = gU(UU.state.selection, (UU => {
        let eU = jU(UU);
        return pU.l.range(UU.anchor, eU.head, eU.goalColumn, eU.bidiLevel || void 0, eU.assoc)
      }));
      return !eU.eq(UU.state.selection) && (UU.dispatch(QU(UU.state, eU)), !0)
    }

    function wj(UU, jU) {
      return Tj(UU, (eU => UU.moveByChar(eU, jU)))
    }
    const qj = UU => wj(UU, !sU(UU)),
      uj = UU => wj(UU, sU(UU));

    function Aj(UU, jU) {
      return Tj(UU, (eU => UU.moveByGroup(eU, jU)))
    }

    function lj(UU, jU) {
      return Tj(UU, (eU => UU.moveVertically(eU, jU)))
    }
    const Jj = UU => lj(UU, !1),
      Wj = UU => lj(UU, !0);

    function aj(UU, jU) {
      return Tj(UU, (eU => UU.moveVertically(eU, jU, ej(UU).height)))
    }
    const zj = UU => aj(UU, !1),
      fj = UU => aj(UU, !0),
      tj = UU => {
        let {
          state: jU,
          dispatch: eU
        } = UU;
        return eU(QU(jU, {
          anchor: 0
        })), !0
      },
      Hj = UU => {
        let {
          state: jU,
          dispatch: eU
        } = UU;
        return eU(QU(jU, {
          anchor: jU.doc.length
        })), !0
      },
      Dj = UU => {
        let {
          state: jU,
          dispatch: eU
        } = UU;
        return eU(QU(jU, {
          anchor: jU.selection.main.anchor,
          head: 0
        })), !0
      },
      Rj = UU => {
        let {
          state: jU,
          dispatch: eU
        } = UU;
        return eU(QU(jU, {
          anchor: jU.selection.main.anchor,
          head: jU.doc.length
        })), !0
      };

    function Lj(UU, jU) {
      let {
        state: eU
      } = UU, nU = eU.selection, FU = eU.selection.pA.slice();
      for (let OU of eU.selection.pA) {
        let nU = eU.doc.lineAt(OU.head);
        if (jU ? nU.to < UU.state.doc.length : nU.from > 0)
          for (let eU = OU;;) {
            let OU = UU.moveVertically(eU, jU);
            if (OU.head < nU.from || OU.head > nU.to) {
              FU.some((UU => UU.head == OU.head)) || FU.push(OU);
              break
            }
            if (OU.head == eU.head) break;
            eU = OU
          }
      }
      return FU.length != nU.pA.length && (UU.dispatch(QU(eU, pU.l.create(FU, FU.length - 1))), !0)
    }

    function Sj(UU, jU) {
      if (UU.state.readOnly) return !1;
      let eU = "delete.selection",
        {
          state: nU
        } = UU,
        FU = nU.changeByRange((nU => {
          let {
            from: FU,
            to: OU
          } = nU;
          if (FU == OU) {
            let pU = jU(nU);
            pU < FU ? (eU = "delete.backward", pU = cj(UU, pU, !1)) : pU > FU && (eU = "delete.forward", pU = cj(UU, pU, !0)), FU = Math.min(FU, pU), OU = Math.max(OU, pU)
          } else FU = cj(UU, FU, !1), OU = cj(UU, OU, !0);
          return FU == OU ? {
            range: nU
          } : {
            changes: {
              from: FU,
              to: OU
            },
            range: pU.l.cursor(FU, FU < nU.head ? -1 : 1)
          }
        }));
      return !FU.changes.empty && (UU.dispatch(nU.update(FU, {
        scrollIntoView: !0,
        userEvent: eU,
        effects: "delete.selection" == eU ? KU.i.announce.of(nU.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function cj(UU, jU, eU) {
      if (UU instanceof KU.i)
        for (let nU of UU.state.facet(KU.i.atomicRanges).map((jU => jU(UU)))) nU.between(jU, jU, ((UU, nU) => {
          UU < jU && nU > jU && (jU = eU ? nU : UU)
        }));
      return jU
    }
    const Nj = (UU, jU, eU) => Sj(UU, (nU => {
        let FU, OU, KU = nU.from,
          {
            state: wU
          } = UU,
          qU = wU.doc.lineAt(KU);
        if (eU && !jU && KU > qU.from && KU < qU.from + 200 && !/[^ \t]/.test(FU = qU.text.slice(0, KU - qU.from))) {
          if ("\t" == FU[FU.length - 1]) return KU - 1;
          let UU = (0, pU.S)(FU, wU.tabSize) % (0, TU.N)(wU) || (0, TU.N)(wU);
          for (let jU = 0; jU < UU && " " == FU[FU.length - 1 - jU]; jU++) KU--;
          OU = KU
        } else OU = (0, pU.V)(qU.text, KU - qU.from, jU, jU) + qU.from, OU == KU && qU.number != (jU ? wU.doc.lines : 1) ? OU += jU ? 1 : -1 : !jU && /[\ufe00-\ufe0f]/.test(qU.text.slice(OU - qU.from, KU - qU.from)) && (OU = (0, pU.V)(qU.text, OU - qU.from, !1, !1) + qU.from);
        return OU
      })),
      Xj = UU => Nj(UU, !1, !0),
      oj = UU => Nj(UU, !0, !1),
      Ej = (UU, jU) => Sj(UU, (eU => {
        let nU = eU.head,
          {
            state: FU
          } = UU,
          OU = FU.doc.lineAt(nU),
          KU = FU.charCategorizer(nU);
        for (let UU = null;;) {
          if (nU == (jU ? OU.to : OU.from)) {
            nU == eU.head && OU.number != (jU ? FU.doc.lines : 1) && (nU += jU ? 1 : -1);
            break
          }
          let TU = (0, pU.V)(OU.text, nU - OU.from, jU) + OU.from,
            wU = OU.text.slice(Math.min(nU, TU) - OU.from, Math.max(nU, TU) - OU.from),
            qU = KU(wU);
          if (null != UU && qU != UU) break;
          " " == wU && nU == eU.head || (UU = qU), nU = TU
        }
        return nU
      })),
      Bj = UU => Ej(UU, !1);

    function Zj(UU) {
      let jU = [],
        eU = -1;
      for (let nU of UU.selection.pA) {
        let FU = UU.doc.lineAt(nU.from),
          OU = UU.doc.lineAt(nU.to);
        if (nU.empty || nU.to != OU.from || (OU = UU.doc.lineAt(nU.to - 1)), eU >= FU.number) {
          let UU = jU[jU.length - 1];
          UU.to = OU.to, UU.pA.push(nU)
        } else jU.push({
          from: FU.from,
          to: OU.to,
          pA: [nU]
        });
        eU = OU.number + 1
      }
      return jU
    }

    function rj(UU, jU, eU) {
      if (UU.readOnly) return !1;
      let nU = [],
        FU = [];
      for (let OU of Zj(UU)) {
        if (eU ? OU.to == UU.doc.length : 0 == OU.from) continue;
        let jU = UU.doc.lineAt(eU ? OU.to + 1 : OU.from - 1),
          KU = jU.length + 1;
        if (eU) {
          nU.push({
            from: OU.to,
            to: jU.to
          }, {
            from: OU.from,
            insert: jU.text + UU.lineBreak
          });
          for (let jU of OU.pA) FU.push(pU.l.range(Math.min(UU.doc.length, jU.anchor + KU), Math.min(UU.doc.length, jU.head + KU)))
        } else {
          nU.push({
            from: jU.from,
            to: OU.from
          }, {
            from: OU.to,
            insert: UU.lineBreak + jU.text
          });
          for (let UU of OU.pA) FU.push(pU.l.range(UU.anchor - KU, UU.head - KU))
        }
      }
      return !!nU.length && (jU(UU.update({
        changes: nU,
        scrollIntoView: !0,
        selection: pU.l.create(FU, UU.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function Yj(UU, jU, eU) {
      if (UU.readOnly) return !1;
      let nU = [];
      for (let OU of Zj(UU)) eU ? nU.push({
        from: OU.from,
        insert: UU.doc.slice(OU.from, OU.to) + UU.lineBreak
      }) : nU.push({
        from: OU.to,
        insert: UU.lineBreak + UU.doc.slice(OU.from, OU.to)
      });
      let FU = UU.changes(nU);
      return jU(UU.update({
        changes: FU,
        selection: UU.selection.map(FU, eU ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const Ij = Gj(!1);

    function Gj(UU) {
      return jU => {
        let {
          state: eU,
          dispatch: nU
        } = jU;
        if (eU.readOnly) return !1;
        let FU = eU.changeByRange((jU => {
          let {
            from: nU,
            to: FU
          } = jU, OU = eU.doc.lineAt(nU), KU = !UU && nU == FU && function(UU, jU) {
            if (/\(\)|\[\]|\{\}/.test(UU.sliceDoc(jU - 1, jU + 1))) return {
              from: jU,
              to: jU
            };
            let eU, nU = (0, TU.fb)(UU).resolveInner(jU),
              FU = nU.childBefore(jU),
              OU = nU.childAfter(jU);
            return FU && OU && FU.to <= jU && OU.from >= jU && (eU = FU.type.prop(wU.h.closedBy)) && eU.indexOf(OU.name) > -1 && UU.doc.lineAt(FU.to).from == UU.doc.lineAt(OU.from).from && !/\S/.test(UU.sliceDoc(FU.to, OU.from)) ? {
              from: FU.to,
              to: OU.from
            } : null
          }(eU, nU);
          UU && (nU = FU = (FU <= OU.to ? OU : eU.doc.lineAt(FU)).to);
          let qU = new TU.f(eU, {
              simulateBreak: nU,
              simulateDoubleBreak: !!KU
            }),
            uU = (0, TU.O)(qU, nU);
          for (null == uU && (uU = (0, pU.S)(/^\s*/.exec(eU.doc.lineAt(nU).text)[0], eU.tabSize)); FU < OU.to && /\s/.test(OU.text[FU - OU.from]);) FU++;
          KU ? ({
            from: nU,
            to: FU
          } = KU) : nU > OU.from && nU < OU.from + 100 && !/\S/.test(OU.text.slice(0, nU)) && (nU = OU.from);
          let AU = ["", (0, TU.U)(eU, uU)];
          return KU && AU.push((0, TU.U)(eU, qU.lineIndent(OU.from, -1))), {
            changes: {
              from: nU,
              to: FU,
              insert: pU.F.of(AU)
            },
            range: pU.l.cursor(nU + 1 + AU[1].length)
          }
        }));
        return nU(eU.update(FU, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function hj(UU, jU) {
      let eU = -1;
      return UU.changeByRange((nU => {
        let FU = [];
        for (let pU = nU.from; pU <= nU.to;) {
          let OU = UU.doc.lineAt(pU);
          OU.number > eU && (nU.empty || nU.to > OU.from) && (jU(OU, FU, nU), eU = OU.number), pU = OU.to + 1
        }
        let OU = UU.changes(FU);
        return {
          changes: FU,
          range: pU.l.range(OU.mapPos(nU.anchor, 1), OU.mapPos(nU.head, 1))
        }
      }))
    }
    const Vj = UU => {
        let {
          state: jU,
          dispatch: eU
        } = UU;
        return !jU.readOnly && (eU(jU.update(hj(jU, ((UU, eU) => {
          eU.push({
            from: UU.from,
            insert: jU.facet(TU.W)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      yj = UU => {
        let {
          state: jU,
          dispatch: eU
        } = UU;
        return !jU.readOnly && (eU(jU.update(hj(jU, ((UU, eU) => {
          let nU = /^\s*/.exec(UU.text)[0];
          if (!nU) return;
          let FU = (0, pU.S)(nU, jU.tabSize),
            OU = 0,
            KU = (0, TU.U)(jU, Math.max(0, FU - (0, TU.N)(jU)));
          for (; OU < nU.length && OU < KU.length && nU.charCodeAt(OU) == KU.charCodeAt(OU);) OU++;
          eU.push({
            from: UU.from + OU,
            to: UU.from + nU.length,
            insert: KU.slice(OU)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      ij = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: UU => CU(UU, (jU => PU(UU.state, jU, !sU(UU)))),
        shift: UU => Tj(UU, (jU => PU(UU.state, jU, !sU(UU))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: UU => CU(UU, (jU => PU(UU.state, jU, sU(UU)))),
        shift: UU => Tj(UU, (jU => PU(UU.state, jU, sU(UU))))
      }, {
        key: "Alt-ArrowUp",
        run: UU => {
          let {
            state: jU,
            dispatch: eU
          } = UU;
          return rj(jU, eU, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: UU => {
          let {
            state: jU,
            dispatch: eU
          } = UU;
          return Yj(jU, eU, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: UU => {
          let {
            state: jU,
            dispatch: eU
          } = UU;
          return rj(jU, eU, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: UU => {
          let {
            state: jU,
            dispatch: eU
          } = UU;
          return Yj(jU, eU, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: UU => Lj(UU, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: UU => Lj(UU, !0)
      }, {
        key: "Escape",
        run: UU => {
          let {
            state: jU,
            dispatch: eU
          } = UU, nU = jU.selection, FU = null;
          return nU.pA.length > 1 ? FU = pU.l.create([nU.main]) : nU.main.empty || (FU = pU.l.create([pU.l.cursor(nU.main.head)])), !!FU && (eU(QU(jU, FU)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: Gj(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: UU => {
          let {
            state: jU,
            dispatch: eU
          } = UU, nU = Zj(jU).map((UU => {
            let {
              from: eU,
              to: nU
            } = UU;
            return pU.l.range(eU, Math.min(nU + 1, jU.doc.length))
          }));
          return eU(jU.update({
            selection: pU.l.create(nU),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: UU => {
          let {
            state: jU,
            dispatch: eU
          } = UU, nU = gU(jU.selection, (UU => {
            let eU = (0, TU.fb)(jU),
              nU = eU.resolveStack(UU.from, 1);
            if (UU.empty) {
              let jU = eU.resolveStack(UU.from, -1);
              jU.node.from >= nU.node.from && jU.node.to <= nU.node.to && (nU = jU)
            }
            for (let jU = nU; jU; jU = jU.next) {
              let {
                node: eU
              } = jU;
              if ((eU.from < UU.from && eU.to >= UU.to || eU.to > UU.to && eU.from <= UU.from) && jU.next) return pU.l.range(eU.to, eU.from)
            }
            return UU
          }));
          return !nU.eq(jU.selection) && (eU(QU(jU, nU)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: yj
      }, {
        key: "Mod-]",
        run: Vj
      }, {
        key: "Mod-Alt-\\",
        run: UU => {
          let {
            state: jU,
            dispatch: eU
          } = UU;
          if (jU.readOnly) return !1;
          let nU = Object.create(null),
            FU = new TU.f(jU, {
              overrideIndentation: UU => {
                let jU = nU[UU];
                return null == jU ? -1 : jU
              }
            }),
            OU = hj(jU, ((UU, eU, OU) => {
              let pU = (0, TU.O)(FU, UU.from);
              if (null == pU) return;
              /\S/.test(UU.text) || (pU = 0);
              let KU = /^\s*/.exec(UU.text)[0],
                wU = (0, TU.U)(jU, pU);
              (KU != wU || OU.from < UU.from + KU.length) && (nU[UU.from] = pU, eU.push({
                from: UU.from,
                to: UU.from + KU.length,
                insert: wU
              }))
            }));
          return OU.changes.empty || eU(jU.update(OU, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: UU => {
          if (UU.state.readOnly) return !1;
          let {
            state: jU
          } = UU, eU = jU.changes(Zj(jU).map((UU => {
            let {
              from: eU,
              to: nU
            } = UU;
            return eU > 0 ? eU-- : nU < jU.doc.length && nU++, {
              from: eU,
              to: nU
            }
          }))), nU = gU(jU.selection, (jU => {
            let eU;
            if (UU.lineWrapping) {
              let nU = UU.lineBlockAt(jU.head),
                FU = UU.coordsAtPos(jU.head, jU.assoc || 1);
              FU && (eU = nU.bottom + UU.documentTop - FU.bottom + UU.defaultLineHeight / 2)
            }
            return UU.moveVertically(jU, !0, eU)
          })).map(eU);
          return UU.dispatch({
            changes: eU,
            selection: nU,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: UU => {
          let {
            state: jU,
            dispatch: eU
          } = UU;
          return Kj(jU, eU, !1)
        }
      }, {
        key: "Mod-/",
        run: UU => {
          let {
            state: jU
          } = UU, eU = jU.doc.lineAt(jU.selection.main.from), nU = JU(UU.state, eU.from);
          return nU.line ? uU(UU) : !!nU.block && lU(UU)
        }
      }, {
        key: "Alt-A",
        run: AU
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: UU => (UU.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: bU,
        shift: qj,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: UU => xU(UU, !sU(UU)),
        shift: UU => Aj(UU, !sU(UU)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: UU => CU(UU, (jU => pj(UU, jU, !sU(UU)))),
        shift: UU => Tj(UU, (jU => pj(UU, jU, !sU(UU)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: MU,
        shift: uj,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: UU => xU(UU, sU(UU)),
        shift: UU => Aj(UU, sU(UU)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: UU => CU(UU, (jU => pj(UU, jU, sU(UU)))),
        shift: UU => Tj(UU, (jU => pj(UU, jU, sU(UU)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: Uj,
        shift: Jj,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: tj,
        shift: Dj
      }, {
        mac: "Ctrl-ArrowUp",
        run: Fj,
        shift: zj
      }, {
        key: "ArrowDown",
        run: jj,
        shift: Wj,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: Hj,
        shift: Rj
      }, {
        mac: "Ctrl-ArrowDown",
        run: Oj,
        shift: fj
      }, {
        key: "PageUp",
        run: Fj,
        shift: zj
      }, {
        key: "PageDown",
        run: Oj,
        shift: fj
      }, {
        key: "Home",
        run: UU => CU(UU, (jU => pj(UU, jU, !1))),
        shift: UU => Tj(UU, (jU => pj(UU, jU, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: tj,
        shift: Dj
      }, {
        key: "End",
        run: UU => CU(UU, (jU => pj(UU, jU, !0))),
        shift: UU => Tj(UU, (jU => pj(UU, jU, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: Hj,
        shift: Rj
      }, {
        key: "Enter",
        run: Ij,
        shift: Ij
      }, {
        key: "Mod-a",
        run: UU => {
          let {
            state: jU,
            dispatch: eU
          } = UU;
          return eU(jU.update({
            selection: {
              anchor: 0,
              head: jU.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: Xj,
        shift: Xj,
        preventDefault: !0
      }, {
        key: "Delete",
        run: oj,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: Bj,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: UU => Ej(UU, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: UU => Sj(UU, (jU => {
          let eU = UU.moveToLineBoundary(jU, !1).head;
          return jU.head > eU ? eU : Math.max(0, jU.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: UU => Sj(UU, (jU => {
          let eU = UU.moveToLineBoundary(jU, !0).head;
          return jU.head < eU ? eU : Math.min(UU.state.doc.length, jU.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: bU,
        shift: qj,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: MU,
        shift: uj
      }, {
        key: "Ctrl-p",
        run: Uj,
        shift: Jj
      }, {
        key: "Ctrl-n",
        run: jj,
        shift: Wj
      }, {
        key: "Ctrl-a",
        run: UU => CU(UU, (jU => pU.l.cursor(UU.lineBlockAt(jU.head).from, 1))),
        shift: UU => Tj(UU, (jU => pU.l.cursor(UU.lineBlockAt(jU.head).from)))
      }, {
        key: "Ctrl-e",
        run: UU => CU(UU, (jU => pU.l.cursor(UU.lineBlockAt(jU.head).to, -1))),
        shift: UU => Tj(UU, (jU => pU.l.cursor(UU.lineBlockAt(jU.head).to)))
      }, {
        key: "Ctrl-d",
        run: oj
      }, {
        key: "Ctrl-h",
        run: Xj
      }, {
        key: "Ctrl-k",
        run: UU => Sj(UU, (jU => {
          let eU = UU.lineBlockAt(jU.head).to;
          return jU.head < eU ? eU : Math.min(UU.state.doc.length, jU.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: Bj
      }, {
        key: "Ctrl-o",
        run: UU => {
          let {
            state: jU,
            dispatch: eU
          } = UU;
          if (jU.readOnly) return !1;
          let nU = jU.changeByRange((UU => ({
            changes: {
              from: UU.from,
              to: UU.to,
              insert: pU.F.of(["", ""])
            },
            range: pU.l.cursor(UU.from)
          })));
          return eU(jU.update(nU, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: UU => {
          let {
            state: jU,
            dispatch: eU
          } = UU;
          if (jU.readOnly) return !1;
          let nU = jU.changeByRange((UU => {
            if (!UU.empty || 0 == UU.from || UU.from == jU.doc.length) return {
              range: UU
            };
            let eU = UU.from,
              nU = jU.doc.lineAt(eU),
              FU = eU == nU.from ? eU - 1 : (0, pU.V)(nU.text, eU - nU.from, !1) + nU.from,
              OU = eU == nU.to ? eU + 1 : (0, pU.V)(nU.text, eU - nU.from, !0) + nU.from;
            return {
              changes: {
                from: FU,
                to: OU,
                insert: jU.doc.slice(eU, OU).append(jU.doc.slice(FU, eU))
              },
              range: pU.l.cursor(OU)
            }
          }));
          return !nU.changes.empty && (eU(jU.update(nU, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: Oj
      }].map((UU => ({
        mac: UU.key,
        run: UU.run,
        shift: UU.shift
      }))))),
      gj = {
        key: "Tab",
        run: Vj,
        shift: yj
      };
    var Qj = eU(55806),
      Cj = eU(55746),
      mj = eU(55812),
      kj = function(UU) {
        void 0 === UU && (UU = {});
        var {
          crosshairCursor: jU = !1
        } = UU, eU = [];
        !1 !== UU.closeBracketsKeymap && (eU = eU.concat(Cj.g)), !1 !== UU.defaultKeymap && (eU = eU.concat(ij)), !1 !== UU.searchKeymap && (eU = eU.concat(Qj.i)), !1 !== UU.historyKeymap && (eU = eU.concat(iU)), !1 !== UU.foldKeymap && (eU = eU.concat(TU.G)), !1 !== UU.completionKeymap && (eU = eU.concat(Cj.k)), !1 !== UU.lintKeymap && (eU = eU.concat(mj.d));
        var nU = [];
        return !1 !== UU.lineNumbers && nU.push((0, KU.Q)()), !1 !== UU.highlightActiveLineGutter && nU.push((0, KU.D)()), !1 !== UU.highlightSpecialChars && nU.push((0, KU.J)()), !1 !== UU.history && nU.push(function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [RU, DU.of(UU), KU.i.domEventHandlers({
            beforeinput(UU, jU) {
              let eU = "historyUndo" == UU.inputType ? SU : "historyRedo" == UU.inputType ? cU : null;
              return !!eU && (UU.preventDefault(), eU(jU))
            }
          })]
        }()), !1 !== UU.foldGutter && nU.push((0, TU.B)()), !1 !== UU.drawSelection && nU.push((0, KU.s)()), !1 !== UU.dropCursor && nU.push((0, KU.w)()), !1 !== UU.allowMultipleSelections && nU.push(pU.n.allowMultipleSelections.of(!0)), !1 !== UU.indentOnInput && nU.push((0, TU.S)()), !1 !== UU.syntaxHighlighting && nU.push((0, TU.ab)(TU.r, {
          fallback: !0
        })), !1 !== UU.bracketMatching && nU.push((0, TU.o)()), !1 !== UU.closeBrackets && nU.push((0, Cj.h)()), !1 !== UU.autocompletion && nU.push((0, Cj.e)()), !1 !== UU.rectangularSelection && nU.push((0, KU.X)()), !1 !== jU && nU.push((0, KU.o)()), !1 !== UU.highlightActiveLine && nU.push((0, KU.F)()), !1 !== UU.highlightSelectionMatches && nU.push((0, Qj.e)()), UU.tabSize && "number" === typeof UU.tabSize && nU.push(TU.W.of(" ".repeat(UU.tabSize))), nU.concat([KU.M.of(eU.flat())]).filter(Boolean)
      },
      sj = eU(55790);
    const bj = "#e5c07b",
      Mj = "#e06c75",
      xj = "#56b6c2",
      vj = "#ffffff",
      Pj = "#abb2bf",
      dj = "#7d8799",
      Ue = "#61afef",
      je = "#98c379",
      ee = "#d19a66",
      ne = "#c678dd",
      Fe = "#21252b",
      Oe = "#2c313a",
      pe = "#282c34",
      Ke = "#353a42",
      Te = "#3E4451",
      we = "#528bff",
      qe = KU.i.theme({
        "&": {
          color: Pj,
          backgroundColor: pe
        },
        ".cm-content": {
          caretColor: we
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: we
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: Te
        },
        ".cm-panels": {
          backgroundColor: Fe,
          color: Pj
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
          backgroundColor: pe,
          color: dj,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Oe
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Ke
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Ke,
          borderBottomColor: Ke
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Oe,
            color: Pj
          }
        }
      }, {
        dark: !0
      }),
      ue = TU.d.define([{
        tag: sj.h.keyword,
        color: ne
      }, {
        tag: [sj.h.name, sj.h.deleted, sj.h.character, sj.h.propertyName, sj.h.macroName],
        color: Mj
      }, {
        tag: [sj.h.function(sj.h.variableName), sj.h.labelName],
        color: Ue
      }, {
        tag: [sj.h.color, sj.h.constant(sj.h.name), sj.h.standard(sj.h.name)],
        color: ee
      }, {
        tag: [sj.h.definition(sj.h.name), sj.h.separator],
        color: Pj
      }, {
        tag: [sj.h.typeName, sj.h.className, sj.h.number, sj.h.changed, sj.h.annotation, sj.h.modifier, sj.h.self, sj.h.namespace],
        color: bj
      }, {
        tag: [sj.h.operator, sj.h.operatorKeyword, sj.h.url, sj.h.escape, sj.h.regexp, sj.h.link, sj.h.special(sj.h.string)],
        color: xj
      }, {
        tag: [sj.h.meta, sj.h.comment],
        color: dj
      }, {
        tag: sj.h.strong,
        fontWeight: "bold"
      }, {
        tag: sj.h.emphasis,
        fontStyle: "italic"
      }, {
        tag: sj.h.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: sj.h.link,
        color: dj,
        textDecoration: "underline"
      }, {
        tag: sj.h.heading,
        fontWeight: "bold",
        color: Mj
      }, {
        tag: [sj.h.atom, sj.h.bool, sj.h.special(sj.h.variableName)],
        color: ee
      }, {
        tag: [sj.h.processingInstruction, sj.h.string, sj.h.inserted],
        color: je
      }, {
        tag: sj.h.invalid,
        color: vj
      }]),
      Ae = [qe, (0, TU.ab)(ue)];
    var le = KU.i.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class Je {
      constructor(UU, jU) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = jU, this.timeoutMS = jU, this.callbacks.push(UU)
      }
      yu() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var UU = this.callbacks.slice();
          this.callbacks.length = 0, UU.forEach((UU => {
            try {
              UU()
            } catch (jU) {
              console.error("TimeoutLatch callback error:", jU)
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
    class We {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(UU) {
        this.latches.add(UU), this.start()
      }
      remove(UU) {
        this.latches.delete(UU), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((UU => {
            UU.yu(), UU.isDone && this.remove(UU)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var ae = null,
      ze = pU.c.define(),
      fe = [];

    function te(UU) {
      var {
        value: jU,
        selection: eU,
        onChange: nU,
        onStatistics: FU,
        onCreateEditor: TU,
        onUpdate: wU,
        extensions: qU = fe,
        autoFocus: uU,
        theme: AU = "light",
        height: lU = null,
        minHeight: JU = null,
        maxHeight: WU = null,
        width: aU = null,
        minWidth: zU = null,
        maxWidth: fU = null,
        placeholder: tU = "",
        editable: HU = !0,
        readOnly: DU = !1,
        indentWithTab: RU = !0,
        basicSetup: LU = !0,
        root: SU,
        initialState: cU
      } = UU, [NU, XU] = (0, OU.useState)(), [oU, EU] = (0, OU.useState)(), [BU, ZU] = (0, OU.useState)(), rU = (0, OU.useState)((() => ({
        current: null
      })))[0], YU = (0, OU.useState)((() => ({
        current: null
      })))[0], IU = KU.i.theme({
        "&": {
          height: lU,
          minHeight: JU,
          maxHeight: WU,
          width: aU,
          minWidth: zU,
          maxWidth: fU
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), GU = KU.i.updateListener.of((UU => {
        if (UU.docChanged && "function" === typeof nU && !UU.transactions.some((UU => UU.annotation(ze)))) {
          rU.current ? rU.current.reset() : (rU.current = new Je((() => {
            if (YU.current) {
              var UU = YU.current;
              YU.current = null, UU()
            }
            rU.current = null
          }), 200), ("undefined" === typeof window ? new We : (ae || (ae = new We), ae)).add(rU.current));
          var jU = UU.state.doc.toString();
          nU(jU, UU)
        }
        FU && FU((UU => ({
          line: UU.state.doc.lineAt(UU.state.selection.main.from),
          lineCount: UU.state.doc.lines,
          lineBreak: UU.state.lineBreak,
          length: UU.state.doc.length,
          readOnly: UU.state.readOnly,
          tabSize: UU.state.tabSize,
          selection: UU.state.selection,
          selectionAsSingle: UU.state.selection.asSingle().main,
          pA: UU.state.selection.pA,
          selectionCode: UU.state.sliceDoc(UU.state.selection.main.from, UU.state.selection.main.to),
          selections: UU.state.selection.pA.map((jU => UU.state.sliceDoc(jU.from, jU.to))),
          selectedText: UU.state.selection.pA.some((UU => !UU.empty))
        }))(UU))
      })), hU = function(UU) {
        void 0 === UU && (UU = {});
        var {
          indentWithTab: jU = !0,
          editable: eU = !0,
          readOnly: nU = !1,
          theme: FU = "light",
          placeholder: OU = "",
          basicSetup: TU = !0
        } = UU, wU = [];
        switch (jU && wU.unshift(KU.M.of([gj])), TU && ("boolean" === typeof TU ? wU.unshift(kj()) : wU.unshift(kj(TU))), OU && wU.unshift((0, KU.V)(OU)), FU) {
          case "light":
            wU.push(le);
            break;
          case "dark":
            wU.push(Ae);
            break;
          case "none":
            break;
          default:
            wU.push(FU)
        }
        return !1 === eU && wU.push(KU.i.editable.of(!1)), nU && wU.push(pU.n.readOnly.of(!0)), [...wU]
      }({
        theme: AU,
        editable: HU,
        readOnly: DU,
        placeholder: tU,
        indentWithTab: RU,
        basicSetup: LU
      }), VU = [GU, IU, ...hU];
      return wU && "function" === typeof wU && VU.push(KU.i.updateListener.of(wU)), VU = VU.concat(qU), (0, OU.useLayoutEffect)((() => {
        if (NU && !BU) {
          var UU = {
              doc: jU,
              selection: eU,
              extensions: VU
            },
            nU = cU ? pU.n.fromJSON(cU.json, UU, cU.fields) : pU.n.create(UU);
          if (ZU(nU), !oU) {
            var FU = new KU.i({
              state: nU,
              parent: NU,
              root: SU
            });
            EU(FU), TU && TU(FU, nU)
          }
        }
        return () => {
          oU && (ZU(void 0), EU(void 0))
        }
      }), [NU, BU]), (0, OU.useEffect)((() => {
        UU.container && XU(UU.container)
      }), [UU.container]), (0, OU.useEffect)((() => () => {
        oU && (oU.destroy(), EU(void 0)), rU.current && (rU.current.cancel(), rU.current = null)
      }), [oU]), (0, OU.useEffect)((() => {
        uU && oU && oU.focus()
      }), [uU, oU]), (0, OU.useEffect)((() => {
        oU && oU.dispatch({
          effects: pU.A.reconfigure.of(VU)
        })
      }), [AU, qU, lU, JU, WU, aU, zU, fU, tU, HU, DU, RU, LU, nU, wU]), (0, OU.useEffect)((() => {
        if (void 0 !== jU) {
          var UU = oU ? oU.state.doc.toString() : "";
          if (oU && jU !== UU) {
            var eU = () => {
              oU && jU !== oU.state.doc.toString() && oU.dispatch({
                changes: {
                  from: 0,
                  to: oU.state.doc.toString().length,
                  insert: jU || ""
                },
                annotations: [ze.of(!0)]
              })
            };
            rU.current && !rU.current.isDone ? YU.current = eU : eU()
          }
        }
      }), [jU, oU]), {
        state: BU,
        setState: ZU,
        view: oU,
        setView: EU,
        container: NU,
        setContainer: XU
      }
    }
    var He = eU(1435),
      De = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      Re = (0, OU.forwardRef)(((UU, jU) => {
        var {
          className: eU,
          value: pU = "",
          selection: KU,
          extensions: TU = [],
          onChange: wU,
          onStatistics: qU,
          onCreateEditor: uU,
          onUpdate: AU,
          autoFocus: lU,
          theme: JU = "light",
          height: WU,
          minHeight: aU,
          maxHeight: zU,
          width: fU,
          minWidth: tU,
          maxWidth: HU,
          basicSetup: DU,
          placeholder: RU,
          indentWithTab: LU,
          editable: SU,
          readOnly: cU,
          root: NU,
          initialState: XU
        } = UU, oU = (0, FU.d)(UU, De), EU = (0, OU.useRef)(null), {
          state: BU,
          view: ZU,
          container: rU,
          setContainer: YU
        } = te({
          root: NU,
          value: pU,
          autoFocus: lU,
          theme: JU,
          height: WU,
          minHeight: aU,
          maxHeight: zU,
          width: fU,
          minWidth: tU,
          maxWidth: HU,
          basicSetup: DU,
          placeholder: RU,
          indentWithTab: LU,
          editable: SU,
          readOnly: cU,
          selection: KU,
          onChange: wU,
          onStatistics: qU,
          onCreateEditor: uU,
          onUpdate: AU,
          extensions: TU,
          initialState: XU
        });
        (0, OU.useImperativeHandle)(jU, (() => ({
          editor: EU.current,
          state: BU,
          view: ZU
        })), [EU, rU, BU, ZU]);
        var IU = (0, OU.useCallback)((UU => {
          EU.current = UU, YU(UU)
        }), [YU]);
        if ("string" !== typeof pU) throw new Error("value must be typeof string but got " + typeof pU);
        var GU = "string" === typeof JU ? "cm-theme-" + JU : "cm-theme";
        return (0, He.jsx)("div", (0, nU.d)({
          ref: IU,
          className: GU + (eU ? " " + eU : "")
        }, oU))
      }));
    Re.displayName = "CodeMirror";
    const Le = Re
  },
  55769: (UU, jU, eU) => {
    function nU() {
      var UU = arguments[0];
      "string" == typeof UU && (UU = document.createElement(UU));
      var jU = 1,
        eU = arguments[1];
      if (eU && "object" == typeof eU && null == eU.nodeType && !Array.isArray(eU)) {
        for (var nU in eU)
          if (Object.prototype.hasOwnProperty.call(eU, nU)) {
            var OU = eU[nU];
            "string" == typeof OU ? UU.setAttribute(nU, OU) : null != OU && (UU[nU] = OU)
          } jU++
      }
      for (; jU < arguments.length; jU++) FU(UU, arguments[jU]);
      return UU
    }

    function FU(UU, jU) {
      if ("string" == typeof jU) UU.appendChild(document.createTextNode(jU));
      else if (null == jU);
      else if (null != jU.nodeType) UU.appendChild(jU);
      else {
        if (!Array.isArray(jU)) throw new RangeError("Unsupported child node: " + jU);
        for (var eU = 0; eU < jU.length; eU++) FU(UU, jU[eU])
      }
    }
    eU.d(jU, {
      e: () => nU
    })
  },
  55765: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    const nU = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      FU = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      OU = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class pU {
      constructor(UU, jU) {
        this.rules = [];
        let {
          finish: eU
        } = jU || {};

        function nU(UU) {
          return /^@/.test(UU) ? [UU] : UU.split(/,\s*/)
        }

        function FU(UU, jU, OU, pU) {
          let KU = [],
            TU = /^@(\w+)\b/.exec(UU[0]),
            wU = TU && "keyframes" == TU[1];
          if (TU && null == jU) return OU.push(UU[0] + ";");
          for (let eU in jU) {
            let pU = jU[eU];
            if (/&/.test(eU)) FU(eU.split(/,\s*/).map((jU => UU.map((UU => jU.replace(/&/, UU))))).reduce(((UU, jU) => UU.concat(jU))), pU, OU);
            else if (pU && "object" == typeof pU) {
              if (!TU) throw new RangeError("The value of a property (" + eU + ") should be a primitive value.");
              FU(nU(eU), pU, KU, wU)
            } else null != pU && KU.push(eU.replace(/_.*/, "").replace(/[A-Z]/g, (UU => "-" + UU.toLowerCase())) + ": " + pU + ";")
          }(KU.length || wU) && OU.push((!eU || TU || pU ? UU : UU.map(eU)).join(", ") + " {" + KU.join(" ") + "}")
        }
        for (let OU in UU) FU(nU(OU), UU[OU], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let UU = OU[nU] || 1;
        return OU[nU] = UU + 1, "\u037c" + UU.toString(36)
      }
      static mount(UU, jU, eU) {
        let nU = UU[FU],
          OU = eU && eU.nonce;
        nU ? OU && nU.setNonce(OU) : nU = new TU(UU, OU), nU.mount(Array.isArray(jU) ? jU : [jU], UU)
      }
    }
    let KU = new Map;
    class TU {
      constructor(UU, jU) {
        let eU = UU.ownerDocument || UU,
          nU = eU.defaultView;
        if (!UU.head && UU.adoptedStyleSheets && nU.CSSStyleSheet) {
          let jU = KU.get(eU);
          if (jU) return UU[FU] = jU;
          this.sheet = new nU.CSSStyleSheet, KU.set(eU, this)
        } else this.styleTag = eU.createElement("style"), jU && this.styleTag.setAttribute("nonce", jU);
        this.modules = [], UU[FU] = this
      }
      mount(UU, jU) {
        let eU = this.sheet,
          nU = 0,
          FU = 0;
        for (let OU = 0; OU < UU.length; OU++) {
          let jU = UU[OU],
            pU = this.modules.indexOf(jU);
          if (pU < FU && pU > -1 && (this.modules.splice(pU, 1), FU--, pU = -1), -1 == pU) {
            if (this.modules.splice(FU++, 0, jU), eU)
              for (let UU = 0; UU < jU.rules.length; UU++) eU.insertRule(jU.rules[UU], nU++)
          } else {
            for (; FU < pU;) nU += this.modules[FU++].rules.length;
            nU += jU.rules.length, FU++
          }
        }
        if (eU) jU.adoptedStyleSheets.indexOf(this.sheet) < 0 && (jU.adoptedStyleSheets = [this.sheet, ...jU.adoptedStyleSheets]);
        else {
          let UU = "";
          for (let jU = 0; jU < this.modules.length; jU++) UU += this.modules[jU].getRules() + "\n";
          this.styleTag.textContent = UU;
          let eU = jU.head || jU;
          this.styleTag.parentNode != eU && eU.insertBefore(this.styleTag, eU.firstChild)
        }
      }
      setNonce(UU) {
        this.styleTag && this.styleTag.getAttribute("nonce") != UU && this.styleTag.setAttribute("nonce", UU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);