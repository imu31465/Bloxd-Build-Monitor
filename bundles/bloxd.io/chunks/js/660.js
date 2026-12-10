export const id = 660;
export const ids = [660];
export const modules = {
  57406: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => Dn,
      e: () => Zn,
      h: () => Rn,
      l: () => HN,
      m: () => pn,
      p: () => FN,
      s: () => dn
    });
    var tN = eN(57415),
      ON = eN(57419),
      VN = eN(57439);
    class uN {
      constructor(NN, nN, eN, tN) {
        this.state = NN, this.pos = nN, this.explicit = eN, this.view = tN, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(NN) {
        let nN = (0, VN.qb)(this.state).resolveInner(this.pos, -1);
        for (; nN && NN.indexOf(nN.name) < 0;) nN = nN.parent;
        return nN ? {
          from: nN.from,
          to: this.pos,
          text: this.state.sliceDoc(nN.from, this.pos),
          type: nN.type
        } : null
      }
      matchBefore(NN) {
        let nN = this.state.doc.lineAt(this.pos),
          eN = Math.max(nN.from, this.pos - 250),
          tN = nN.text.slice(eN - nN.from, this.pos - nN.from),
          ON = tN.search(dN(NN, !1));
        return ON < 0 ? null : {
          from: eN + ON,
          to: this.pos,
          text: tN.slice(ON)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(NN, nN, eN) {
        "abort" == NN && this.abortListeners && (this.abortListeners.push(nN), eN && eN.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function KN(NN) {
      let nN = Object.keys(NN).join(""),
        eN = /\w/.test(nN);
      return eN && (nN = nN.replace(/\w/g, "")), `[${eN?"\\w":""}${nN.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function HN(NN) {
      let nN = NN.map((NN => "string" == typeof NN ? {
          label: NN
        } : NN)),
        [eN, tN] = nN.every((NN => /^\w+$/.test(NN.label))) ? [/\w*$/, /\w+$/] : function(NN) {
          let nN = Object.create(null),
            eN = Object.create(null);
          for (let {
              label: ON
            }
            of NN) {
            nN[ON[0]] = !0;
            for (let NN = 1; NN < ON.length; NN++) eN[ON[NN]] = !0
          }
          let tN = KN(nN) + KN(eN) + "*$";
          return [new RegExp("^" + tN), new RegExp(tN)]
        }(nN);
      return NN => {
        let ON = NN.matchBefore(tN);
        return ON || NN.explicit ? {
          from: ON ? ON.from : NN.pos,
          options: nN,
          validFor: eN
        } : null
      }
    }

    function FN(NN, nN) {
      return eN => {
        for (let nN = (0, VN.qb)(eN.state).resolveInner(eN.pos, -1); nN; nN = nN.parent) {
          if (NN.indexOf(nN.name) > -1) return null;
          if (nN.type.isTop) break
        }
        return nN(eN)
      }
    }
    class fN {
      constructor(NN, nN, eN, tN) {
        this.completion = NN, this.source = nN, this.match = eN, this.score = tN
      }
    }

    function rN(NN) {
      return NN.selection.main.from
    }

    function dN(NN, nN) {
      var eN;
      let {
        source: tN
      } = NN, ON = nN && "^" != tN[0], VN = "$" != tN[tN.length - 1];
      return ON || VN ? new RegExp(`${ON?"^":""}(?:${tN})${VN?"$":""}`, null !== (eN = NN.flags) && void 0 !== eN ? eN : NN.ignoreCase ? "i" : "") : NN
    }
    const LN = tN.c.define();

    function BN(NN, nN, eN, ON) {
      let {
        main: VN
      } = NN.selection, uN = eN - VN.from, KN = ON - VN.from;
      return {
        ...NN.changeByRange((HN => {
          if (HN != VN && eN != ON && NN.sliceDoc(HN.from + uN, HN.from + KN) != NN.sliceDoc(eN, ON)) return {
            range: HN
          };
          let FN = NN.toText(nN);
          return {
            changes: {
              from: HN.from + uN,
              to: ON == VN.from ? HN.to : HN.from + KN,
              insert: FN
            },
            range: tN.o.cursor(HN.from + uN + FN.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const jN = new WeakMap;

    function TN(NN) {
      if (!Array.isArray(NN)) return NN;
      let nN = jN.get(NN);
      return nN || jN.set(NN, nN = HN(NN)), nN
    }
    const hN = tN.L.define(),
      RN = tN.L.define();
    class XN {
      constructor(NN) {
        this.pattern = NN, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let nN = 0; nN < NN.length;) {
          let eN = (0, tN.W)(NN, nN),
            ON = (0, tN.Z)(eN);
          this.chars.push(eN);
          let VN = NN.slice(nN, nN + ON),
            uN = VN.toUpperCase();
          this.folded.push((0, tN.W)(uN == VN ? VN.toLowerCase() : uN, 0)), nN += ON
        }
        this.astral = NN.length != this.chars.length
      }
      ret(NN, nN) {
        return this.score = NN, this.matched = nN, this
      }
      match(NN) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (NN.length < this.pattern.length) return null;
        let {
          chars: nN,
          folded: eN,
          any: ON,
          precise: VN,
          byWord: uN
        } = this;
        if (1 == nN.length) {
          let ON = (0, tN.W)(NN, 0),
            VN = (0, tN.Z)(ON),
            uN = VN == NN.length ? 0 : -100;
          if (ON == nN[0]);
          else {
            if (ON != eN[0]) return null;
            uN += -200
          }
          return this.ret(uN, [0, VN])
        }
        let KN = NN.indexOf(this.pattern);
        if (0 == KN) return this.ret(NN.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let HN = nN.length,
          FN = 0;
        if (KN < 0) {
          for (let VN = 0, uN = Math.min(NN.length, 200); VN < uN && FN < HN;) {
            let uN = (0, tN.W)(NN, VN);
            uN != nN[FN] && uN != eN[FN] || (ON[FN++] = VN), VN += (0, tN.Z)(uN)
          }
          if (FN < HN) return null
        }
        let fN = 0,
          rN = 0,
          dN = !1,
          LN = 0,
          BN = -1,
          jN = -1,
          TN = /[a-z]/.test(NN),
          hN = !0;
        for (let RN = 0, XN = Math.min(NN.length, 200), YN = 0; RN < XN && rN < HN;) {
          let ON = (0, tN.W)(NN, RN);
          KN < 0 && (fN < HN && ON == nN[fN] && (VN[fN++] = RN), LN < HN && (ON == nN[LN] || ON == eN[LN] ? (0 == LN && (BN = RN), jN = RN + 1, LN++) : LN = 0));
          let FN, XN = ON < 255 ? ON >= 48 && ON <= 57 || ON >= 97 && ON <= 122 ? 2 : ON >= 65 && ON <= 90 ? 1 : 0 : (FN = (0, tN.ib)(ON)) != FN.toLowerCase() ? 1 : FN != FN.toUpperCase() ? 2 : 0;
          (!RN || 1 == XN && TN || 0 == YN && 0 != XN) && (nN[rN] == ON || eN[rN] == ON && (dN = !0) ? uN[rN++] = RN : uN.length && (hN = !1)), YN = XN, RN += (0, tN.Z)(ON)
        }
        return rN == HN && 0 == uN[0] && hN ? this.result((dN ? -200 : 0) - 100, uN, NN) : LN == HN && 0 == BN ? this.ret(-200 - NN.length + (jN == NN.length ? 0 : -100), [0, jN]) : KN > -1 ? this.ret(-700 - NN.length, [KN, KN + this.pattern.length]) : LN == HN ? this.ret(-900 - NN.length, [BN, jN]) : rN == HN ? this.result((dN ? -200 : 0) - 100 - 700 + (hN ? 0 : -1100), uN, NN) : 2 == nN.length ? null : this.result((ON[0] ? -700 : 0) - 200 - 1100, ON, NN)
      }
      result(NN, nN, eN) {
        let ON = [],
          VN = 0;
        for (let uN of nN) {
          let NN = uN + (this.astral ? (0, tN.Z)((0, tN.W)(eN, uN)) : 1);
          VN && ON[VN - 1] == uN ? ON[VN - 1] = NN : (ON[VN++] = uN, ON[VN++] = NN)
        }
        return this.ret(NN - eN.length, ON)
      }
    }
    class YN {
      constructor(NN) {
        this.pattern = NN, this.matched = [], this.score = 0, this.folded = NN.toLowerCase()
      }
      match(NN) {
        if (NN.length < this.pattern.length) return null;
        let nN = NN.slice(0, this.pattern.length),
          eN = nN == this.pattern ? 0 : nN.toLowerCase() == this.folded ? -200 : null;
        return null == eN ? null : (this.matched = [0, nN.length], this.score = eN + (NN.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const gN = tN.r.define({
      combine: NN => (0, tN.bb)(NN, {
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
        positionInfo: iN,
        filterStrict: !1,
        compareCompletions: (NN, nN) => (NN.sortText || NN.label).localeCompare(nN.sortText || nN.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (NN, nN) => NN && nN,
        closeOnBlur: (NN, nN) => NN && nN,
        icons: (NN, nN) => NN && nN,
        tooltipClass: (NN, nN) => eN => JN(NN(eN), nN(eN)),
        optionClass: (NN, nN) => eN => JN(NN(eN), nN(eN)),
        addToOptions: (NN, nN) => NN.concat(nN),
        filterStrict: (NN, nN) => NN || nN
      })
    });

    function JN(NN, nN) {
      return NN ? nN ? NN + " " + nN : NN : nN
    }

    function iN(NN, nN, eN, tN, VN, uN) {
      let KN, HN, FN = NN.textDirection == ON.g.RTL,
        fN = FN,
        rN = !1,
        dN = "top",
        LN = nN.left - VN.left,
        BN = VN.right - nN.right,
        jN = tN.right - tN.left,
        TN = tN.bottom - tN.top;
      if (fN && LN < Math.min(jN, BN) ? fN = !1 : !fN && BN < Math.min(jN, LN) && (fN = !0), jN <= (fN ? LN : BN)) KN = Math.max(VN.top, Math.min(eN.top, VN.bottom - TN)) - nN.top, HN = Math.min(400, fN ? LN : BN);
      else {
        rN = !0, HN = Math.min(400, (FN ? nN.right : VN.right - nN.left) - 30);
        let NN = VN.bottom - nN.bottom;
        NN >= TN || NN > nN.top ? KN = eN.bottom - nN.top : (dN = "bottom", KN = nN.bottom - eN.top)
      }
      return {
        style: `${dN}: ${KN/((nN.bottom-nN.top)/uN.offsetHeight)}px; max-width: ${HN/((nN.right-nN.left)/uN.offsetWidth)}px`,
        class: "cm-completionInfo-" + (rN ? FN ? "left-narrow" : "right-narrow" : fN ? "left" : "right")
      }
    }
    const wN = tN.L.define();

    function ZN(NN, nN, eN) {
      if (NN <= eN) return {
        from: 0,
        to: NN
      };
      if (nN < 0 && (nN = 0), nN <= NN >> 1) {
        let NN = Math.floor(nN / eN);
        return {
          from: NN * eN,
          to: (NN + 1) * eN
        }
      }
      let tN = Math.floor((NN - nN) / eN);
      return {
        from: NN - (tN + 1) * eN,
        to: NN - tN * eN
      }
    }
    class bN {
      constructor(NN, nN, eN) {
        this.view = NN, this.stateField = nN, this.applyCompletion = eN, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: NN => this.placeInfo(NN),
          key: this
        }, this.space = null, this.currentClass = "";
        let tN = NN.state.field(nN),
          {
            options: ON,
            selected: VN
          } = tN.open,
          uN = NN.state.facet(gN);
        this.optionContent = function(NN) {
          let nN = NN.addToOptions.slice();
          return NN.icons && nN.push({
            render(NN) {
              let nN = document.createElement("div");
              return nN.classList.add("cm-completionIcon"), NN.type && nN.classList.add(...NN.type.split(/\s+/g).map((NN => "cm-completionIcon-" + NN))), nN.setAttribute("aria-hidden", "true"), nN
            },
            position: 20
          }), nN.push({
            render(NN, nN, eN, tN) {
              let ON = document.createElement("span");
              ON.className = "cm-completionLabel";
              let VN = NN.displayLabel || NN.label,
                uN = 0;
              for (let KN = 0; KN < tN.length;) {
                let NN = tN[KN++],
                  nN = tN[KN++];
                NN > uN && ON.appendChild(document.createTextNode(VN.slice(uN, NN)));
                let eN = ON.appendChild(document.createElement("span"));
                eN.appendChild(document.createTextNode(VN.slice(NN, nN))), eN.className = "cm-completionMatchedText", uN = nN
              }
              return uN < VN.length && ON.appendChild(document.createTextNode(VN.slice(uN))), ON
            },
            position: 50
          }, {
            render(NN) {
              if (!NN.detail) return null;
              let nN = document.createElement("span");
              return nN.className = "cm-completionDetail", nN.textContent = NN.detail, nN
            },
            position: 80
          }), nN.sort(((NN, nN) => NN.position - nN.position)).map((NN => NN.render))
        }(uN), this.optionClass = uN.optionClass, this.tooltipClass = uN.tooltipClass, this.range = ZN(ON.length, VN, uN.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(NN.state), this.dom.addEventListener("mousedown", (eN => {
          let {
            options: tN
          } = NN.state.field(nN).open;
          for (let nN, ON = eN.target; ON && ON != this.dom; ON = ON.parentNode)
            if ("LI" == ON.nodeName && (nN = /-(\d+)$/.exec(ON.id)) && +nN[1] < tN.length) return this.applyCompletion(NN, tN[+nN[1]]), void eN.preventDefault();
          if (eN.target == this.list) {
            let nN = this.list.classList.contains("cm-completionListIncompleteTop") && eN.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && eN.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != nN && (NN.dispatch({
              effects: wN.of(nN)
            }), eN.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (nN => {
          let eN = NN.state.field(this.stateField, !1);
          eN && eN.tooltip && NN.state.facet(gN).closeOnBlur && nN.relatedTarget != NN.contentDOM && NN.dispatch({
            effects: RN.of(null)
          })
        })), this.showOptions(ON, tN.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(NN, nN) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(NN, nN, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(NN) {
        var nN;
        let eN = NN.state.field(this.stateField),
          tN = NN.startState.field(this.stateField);
        if (this.updateTooltipClass(NN.state), eN != tN) {
          let {
            options: ON,
            selected: VN,
            disabled: uN
          } = eN.open;
          tN.open && tN.open.options == ON || (this.range = ZN(ON.length, VN, NN.state.facet(gN).maxRenderedOptions), this.showOptions(ON, eN.id)), this.updateSel(), uN != (null === (nN = tN.open) || void 0 === nN ? void 0 : nN.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!uN)
        }
      }
      updateTooltipClass(NN) {
        let nN = this.tooltipClass(NN);
        if (nN != this.currentClass) {
          for (let NN of this.currentClass.split(" ")) NN && this.dom.classList.remove(NN);
          for (let NN of nN.split(" ")) NN && this.dom.classList.add(NN);
          this.currentClass = nN
        }
      }
      positioned(NN) {
        this.space = NN, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let NN = this.view.state.field(this.stateField),
          nN = NN.open;
        (nN.selected > -1 && nN.selected < this.range.from || nN.selected >= this.range.to) && (this.range = ZN(nN.options.length, nN.selected, this.view.state.facet(gN).maxRenderedOptions), this.showOptions(nN.options, NN.id));
        let eN = this.updateSelectedOption(nN.selected);
        if (eN) {
          this.destroyInfo();
          let {
            completion: tN
          } = nN.options[nN.selected], {
            info: VN
          } = tN;
          if (!VN) return;
          let uN = "string" === typeof VN ? document.createTextNode(VN) : VN(tN);
          if (!uN) return;
          "then" in uN ? uN.then((nN => {
            nN && this.view.state.field(this.stateField, !1) == NN && this.addInfoPane(nN, tN)
          })).catch((NN => (0, ON.W)(this.view.state, NN, "completion info"))) : (this.addInfoPane(uN, tN), eN.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(NN, nN) {
        this.destroyInfo();
        let eN = this.info = document.createElement("div");
        if (eN.className = "cm-tooltip cm-completionInfo", eN.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != NN.nodeType) eN.appendChild(NN), this.infoDestroy = null;
        else {
          let {
            dom: nN,
            destroy: tN
          } = NN;
          eN.appendChild(nN), this.infoDestroy = tN || null
        }
        this.dom.appendChild(eN), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(NN) {
        let nN = null;
        for (let eN = this.list.firstChild, tN = this.range.from; eN; eN = eN.nextSibling, tN++) "LI" == eN.nodeName && eN.id ? tN == NN ? eN.hasAttribute("aria-selected") || (eN.setAttribute("aria-selected", "true"), nN = eN) : eN.hasAttribute("aria-selected") && (eN.removeAttribute("aria-selected"), eN.removeAttribute("aria-describedby")) : tN--;
        return nN && function(NN, nN) {
          let eN = NN.getBoundingClientRect(),
            tN = nN.getBoundingClientRect(),
            ON = eN.height / NN.offsetHeight;
          tN.top < eN.top ? NN.scrollTop -= (eN.top - tN.top) / ON : tN.bottom > eN.bottom && (NN.scrollTop += (tN.bottom - eN.bottom) / ON)
        }(this.list, nN), nN
      }
      measureInfo() {
        let NN = this.dom.querySelector("[aria-selected]");
        if (!NN || !this.info) return null;
        let nN = this.dom.getBoundingClientRect(),
          eN = this.info.getBoundingClientRect(),
          tN = NN.getBoundingClientRect(),
          ON = this.space;
        if (!ON) {
          let NN = this.dom.ownerDocument.documentElement;
          ON = {
            left: 0,
            top: 0,
            right: NN.clientWidth,
            bottom: NN.clientHeight
          }
        }
        return tN.top > Math.min(ON.bottom, nN.bottom) - 10 || tN.bottom < Math.max(ON.top, nN.top) + 10 ? null : this.view.state.facet(gN).positionInfo(this.view, nN, tN, eN, ON, this.dom)
      }
      placeInfo(NN) {
        this.info && (NN ? (NN.style && (this.info.style.cssText = NN.style), this.info.className = "cm-tooltip cm-completionInfo " + (NN.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(NN, nN, eN) {
        const tN = document.createElement("ul");
        tN.id = nN, tN.setAttribute("role", "listbox"), tN.setAttribute("aria-expanded", "true"), tN.setAttribute("aria-label", this.view.state.phrase("Completions")), tN.addEventListener("mousedown", (NN => {
          NN.target == tN && NN.preventDefault()
        }));
        let ON = null;
        for (let VN = eN.from; VN < eN.to; VN++) {
          let {
            completion: uN,
            match: KN
          } = NN[VN], {
            section: HN
          } = uN;
          if (HN) {
            let NN = "string" == typeof HN ? HN : HN.name;
            if (NN != ON && (VN > eN.from || 0 == eN.from))
              if (ON = NN, "string" != typeof HN && HN.header) tN.appendChild(HN.header(HN));
              else {
                tN.appendChild(document.createElement("completion-section")).textContent = NN
              }
          }
          const FN = tN.appendChild(document.createElement("li"));
          FN.id = nN + "-" + VN, FN.setAttribute("role", "option");
          let fN = this.optionClass(uN);
          fN && (FN.className = fN);
          for (let NN of this.optionContent) {
            let nN = NN(uN, this.view.state, this.view, KN);
            nN && FN.appendChild(nN)
          }
        }
        return eN.from && tN.classList.add("cm-completionListIncompleteTop"), eN.to < NN.length && tN.classList.add("cm-completionListIncompleteBottom"), tN
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function GN(NN, nN) {
      return eN => new bN(eN, NN, nN)
    }

    function sN(NN) {
      return 100 * (NN.boost || 0) + (NN.apply ? 10 : 0) + (NN.info ? 5 : 0) + (NN.type ? 1 : 0)
    }
    class cN {
      constructor(NN, nN, eN, tN, ON, VN) {
        this.options = NN, this.attrs = nN, this.tooltip = eN, this.timestamp = tN, this.selected = ON, this.disabled = VN
      }
      setSelected(NN, nN) {
        return NN == this.selected || NN >= this.options.length ? this : new cN(this.options, MN(nN, NN), this.tooltip, this.timestamp, NN, this.disabled)
      }
      static build(NN, nN, eN, tN, ON, VN) {
        if (tN && !VN && NN.some((NN => NN.isPending))) return tN.setDisabled();
        let uN = function(NN, nN) {
          let eN = [],
            tN = null,
            ON = null,
            VN = NN => {
              eN.push(NN);
              let {
                section: nN
              } = NN.completion;
              if (nN) {
                tN || (tN = []);
                let NN = "string" == typeof nN ? nN : nN.name;
                tN.some((nN => nN.name == NN)) || tN.push("string" == typeof nN ? {
                  name: NN
                } : nN)
              }
            },
            uN = nN.facet(gN);
          for (let rN of NN)
            if (rN.hasResult()) {
              let NN = rN.result.getMatch;
              if (!1 === rN.result.filter)
                for (let nN of rN.result.options) VN(new fN(nN, rN.source, NN ? NN(nN) : [], 1e9 - eN.length));
              else {
                let eN, tN = nN.sliceDoc(rN.from, rN.to),
                  KN = uN.filterStrict ? new YN(tN) : new XN(tN);
                for (let nN of rN.result.options)
                  if (eN = KN.match(nN.label)) {
                    let tN = nN.displayLabel ? NN ? NN(nN, eN.matched) : [] : eN.matched,
                      uN = eN.score + (nN.boost || 0);
                    if (VN(new fN(nN, rN.source, tN, uN)), "object" == typeof nN.section && "dynamic" === nN.section.rank) {
                      let {
                        name: NN
                      } = nN.section;
                      ON || (ON = Object.create(null)), ON[NN] = Math.max(uN, ON[NN] || -1e9)
                    }
                  }
              }
            } if (tN) {
            let NN = Object.create(null),
              nN = 0,
              VN = (NN, nN) => ("dynamic" === NN.rank && "dynamic" === nN.rank ? ON[nN.name] - ON[NN.name] : 0) || ("number" == typeof NN.rank ? NN.rank : 1e9) - ("number" == typeof nN.rank ? nN.rank : 1e9) || (NN.name < nN.name ? -1 : 1);
            for (let eN of tN.sort(VN)) nN -= 1e5, NN[eN.name] = nN;
            for (let tN of eN) {
              let {
                section: nN
              } = tN.completion;
              nN && (tN.score += NN["string" == typeof nN ? nN : nN.name])
            }
          }
          let KN = [],
            HN = null,
            FN = uN.compareCompletions;
          for (let fN of eN.sort(((NN, nN) => nN.score - NN.score || FN(NN.completion, nN.completion)))) {
            let NN = fN.completion;
            !HN || HN.label != NN.label || HN.detail != NN.detail || null != HN.type && null != NN.type && HN.type != NN.type || HN.apply != NN.apply || HN.boost != NN.boost ? KN.push(fN) : sN(fN.completion) > sN(HN) && (KN[KN.length - 1] = fN), HN = fN.completion
          }
          return KN
        }(NN, nN);
        if (!uN.length) return tN && NN.some((NN => NN.isPending)) ? tN.setDisabled() : null;
        let KN = nN.facet(gN).selectOnOpen ? 0 : -1;
        if (tN && tN.selected != KN && -1 != tN.selected) {
          let NN = tN.options[tN.selected].completion;
          for (let nN = 0; nN < uN.length; nN++)
            if (uN[nN].completion == NN) {
              KN = nN;
              break
            }
        }
        return new cN(uN, MN(eN, KN), {
          pos: NN.reduce(((NN, nN) => nN.hasResult() ? Math.min(NN, nN.from) : NN), 1e8),
          create: QN,
          above: ON.aboveCursor
        }, tN ? tN.timestamp : Date.now(), KN, !1)
      }
      map(NN) {
        return new cN(this.options, this.attrs, {
          ...this.tooltip,
          pos: NN.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new cN(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class oN {
      constructor(NN, nN, eN) {
        this.active = NN, this.id = nN, this.open = eN
      }
      static start() {
        return new oN(DN, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(NN) {
        let {
          state: nN
        } = NN, eN = nN.facet(gN), tN = (eN.override || nN.languageDataAt("autocomplete", rN(nN)).map(TN)).map((nN => (this.active.find((NN => NN.source == nN)) || new vN(nN, this.active.some((NN => 0 != NN.state)) ? 1 : 0)).update(NN, eN)));
        tN.length == this.active.length && tN.every(((NN, nN) => NN == this.active[nN])) && (tN = this.active);
        let ON = this.open,
          VN = NN.effects.some((NN => NN.is(SN)));
        ON && NN.docChanged && (ON = ON.map(NN.changes)), NN.selection || tN.some((nN => nN.hasResult() && NN.changes.touchesRange(nN.from, nN.to))) || ! function(NN, nN) {
          if (NN == nN) return !0;
          for (let eN = 0, tN = 0;;) {
            for (; eN < NN.length && !NN[eN].hasResult();) eN++;
            for (; tN < nN.length && !nN[tN].hasResult();) tN++;
            let ON = eN == NN.length,
              VN = tN == nN.length;
            if (ON || VN) return ON == VN;
            if (NN[eN++].result != nN[tN++].result) return !1
          }
        }(tN, this.active) || VN ? ON = cN.build(tN, nN, this.id, ON, eN, VN) : ON && ON.disabled && !tN.some((NN => NN.isPending)) && (ON = null), !ON && tN.every((NN => !NN.isPending)) && tN.some((NN => NN.hasResult())) && (tN = tN.map((NN => NN.hasResult() ? new vN(NN.source, 0) : NN)));
        for (let uN of NN.effects) uN.is(wN) && (ON = ON && ON.setSelected(uN.value, this.id));
        return tN == this.active && ON == this.open ? this : new oN(tN, this.id, ON)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? yN : CN
      }
    }
    const yN = {
        "aria-autocomplete": "list"
      },
      CN = {};

    function MN(NN, nN) {
      let eN = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": NN
      };
      return nN > -1 && (eN["aria-activedescendant"] = NN + "-" + nN), eN
    }
    const DN = [];

    function pN(NN, nN) {
      if (NN.isUserEvent("input.complete")) {
        let eN = NN.annotation(LN);
        if (eN && nN.activateOnCompletion(eN)) return 12
      }
      let eN = NN.isUserEvent("input.type");
      return eN && nN.activateOnTyping ? 5 : eN ? 1 : NN.isUserEvent("delete.backward") ? 2 : NN.selection ? 8 : NN.docChanged ? 16 : 0
    }
    class vN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = NN, this.state = nN, this.explicit = eN
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(NN, nN) {
        let eN = pN(NN, nN),
          tN = this;
        (8 & eN || 16 & eN && this.touches(NN)) && (tN = new vN(tN.source, 0)), 4 & eN && 0 == tN.state && (tN = new vN(this.source, 1)), tN = tN.updateFor(NN, eN);
        for (let ON of NN.effects)
          if (ON.is(hN)) tN = new vN(tN.source, 1, ON.value);
          else if (ON.is(RN)) tN = new vN(tN.source, 0);
        else if (ON.is(SN))
          for (let NN of ON.value) NN.source == tN.source && (tN = NN);
        return tN
      }
      updateFor(NN, nN) {
        return this.map(NN.changes)
      }
      map(NN) {
        return this
      }
      touches(NN) {
        return NN.changes.touchesRange(rN(NN.state))
      }
    }
    class IN extends vN {
      constructor(NN, nN, eN, tN, ON, VN) {
        super(NN, 3, nN), this.limit = eN, this.result = tN, this.from = ON, this.to = VN
      }
      hasResult() {
        return !0
      }
      updateFor(NN, nN) {
        var eN;
        if (!(3 & nN)) return this.map(NN.changes);
        let tN = this.result;
        tN.map && !NN.changes.empty && (tN = tN.map(tN, NN.changes));
        let ON = NN.changes.mapPos(this.from),
          VN = NN.changes.mapPos(this.to, 1),
          KN = rN(NN.state);
        if (KN > VN || !tN || 2 & nN && (rN(NN.startState) == this.from || KN < this.limit)) return new vN(this.source, 4 & nN ? 1 : 0);
        let HN = NN.changes.mapPos(this.limit);
        return function(NN, nN, eN, tN) {
          if (!NN) return !1;
          let ON = nN.sliceDoc(eN, tN);
          return "function" == typeof NN ? NN(ON, eN, tN, nN) : dN(NN, !0).test(ON)
        }(tN.validFor, NN.state, ON, VN) ? new IN(this.source, this.explicit, HN, tN, ON, VN) : tN.update && (tN = tN.update(tN, ON, VN, new uN(NN.state, KN, !1))) ? new IN(this.source, this.explicit, HN, tN, tN.from, null !== (eN = tN.to) && void 0 !== eN ? eN : rN(NN.state)) : new vN(this.source, 1, this.explicit)
      }
      map(NN) {
        if (NN.empty) return this;
        return (this.result.map ? this.result.map(this.result, NN) : this.result) ? new IN(this.source, this.explicit, NN.mapPos(this.limit), this.result, NN.mapPos(this.from), NN.mapPos(this.to, 1)) : new vN(this.source, 0)
      }
      touches(NN) {
        return NN.changes.touchesRange(this.from, this.to)
      }
    }
    const SN = tN.L.define({
        map: (NN, nN) => NN.map((NN => NN.map(nN)))
      }),
      kN = tN.O.define({
        create: () => oN.start(),
        update: (NN, nN) => NN.update(nN),
        provide: NN => [ON.mb.from(NN, (NN => NN.tooltip)), ON.k.contentAttributes.from(NN, (NN => NN.attrs))]
      });

    function UN(NN, nN) {
      const eN = nN.completion.apply || nN.completion.label;
      let tN = NN.state.field(kN).active.find((NN => NN.source == nN.source));
      return tN instanceof IN && ("string" == typeof eN ? NN.dispatch({
        ...BN(NN.state, eN, tN.from, tN.to),
        annotations: LN.of(nN.completion)
      }) : eN(NN, nN.completion, tN.from, tN.to), !0)
    }
    const QN = GN(kN, UN);

    function lN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return eN => {
        let tN = eN.state.field(kN, !1);
        if (!tN || !tN.open || tN.open.disabled || Date.now() - tN.open.timestamp < eN.state.facet(gN).interactionDelay) return !1;
        let VN, uN = 1;
        "page" == nN && (VN = (0, ON.B)(eN, tN.open.tooltip)) && (uN = Math.max(2, Math.floor(VN.dom.offsetHeight / VN.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: KN
        } = tN.open.options, HN = tN.open.selected > -1 ? tN.open.selected + uN * (NN ? 1 : -1) : NN ? 0 : KN - 1;
        return HN < 0 ? HN = "page" == nN ? 0 : KN - 1 : HN >= KN && (HN = "page" == nN ? KN - 1 : 0), eN.dispatch({
          effects: wN.of(HN)
        }), !0
      }
    }
    const xN = NN => !!NN.state.field(kN, !1) && (NN.dispatch({
      effects: hN.of(!0)
    }), !0);
    class aN {
      constructor(NN, nN) {
        this.active = NN, this.context = nN, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const PN = ON.p.fromClass(class {
        constructor(NN) {
          this.view = NN, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let nN of NN.state.field(kN).active) nN.isPending && this.startQuery(nN)
        }
        update(NN) {
          let nN = NN.state.field(kN),
            eN = NN.state.facet(gN);
          if (!NN.selectionSet && !NN.docChanged && NN.startState.field(kN) == nN) return;
          let tN = NN.transactions.some((NN => {
            let nN = pN(NN, eN);
            return 8 & nN || (NN.selection || NN.docChanged) && !(3 & nN)
          }));
          for (let KN = 0; KN < this.running.length; KN++) {
            let nN = this.running[KN];
            if (tN || nN.context.abortOnDocChange && NN.docChanged || nN.updates.length + NN.transactions.length > 50 && Date.now() - nN.time > 1e3) {
              for (let NN of nN.context.abortListeners) try {
                NN()
              } catch (uN) {
                (0, ON.W)(this.view.state, uN)
              }
              nN.context.abortListeners = null, this.running.splice(KN--, 1)
            } else nN.updates.push(...NN.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), NN.transactions.some((NN => NN.effects.some((NN => NN.is(hN))))) && (this.pendingStart = !0);
          let VN = this.pendingStart ? 50 : eN.activateOnTypingDelay;
          if (this.debounceUpdate = nN.active.some((NN => NN.isPending && !this.running.some((nN => nN.active.source == NN.source)))) ? setTimeout((() => this.startUpdate()), VN) : -1, 0 != this.composing)
            for (let ON of NN.transactions) ON.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && ON.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: NN
          } = this.view, nN = NN.field(kN);
          for (let eN of nN.active) eN.isPending && !this.running.some((NN => NN.active.source == eN.source)) && this.startQuery(eN);
          this.running.length && nN.open && nN.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(gN).updateSyncTime))
        }
        startQuery(NN) {
          let {
            state: nN
          } = this.view, eN = rN(nN), tN = new uN(nN, eN, NN.explicit, this.view), VN = new aN(NN, tN);
          this.running.push(VN), Promise.resolve(NN.source(tN)).then((NN => {
            VN.context.aborted || (VN.done = NN || null, this.scheduleAccept())
          }), (NN => {
            this.view.dispatch({
              effects: RN.of(null)
            }), (0, ON.W)(this.view.state, NN)
          }))
        }
        scheduleAccept() {
          this.running.every((NN => void 0 !== NN.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(gN).updateSyncTime))
        }
        accept() {
          var NN;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let nN = [],
            eN = this.view.state.facet(gN),
            tN = this.view.state.field(kN);
          for (let ON = 0; ON < this.running.length; ON++) {
            let VN = this.running[ON];
            if (void 0 === VN.done) continue;
            if (this.running.splice(ON--, 1), VN.done) {
              let tN = rN(VN.updates.length ? VN.updates[0].startState : this.view.state),
                ON = Math.min(tN, VN.done.from + (VN.active.explicit ? 0 : 1)),
                uN = new IN(VN.active.source, VN.active.explicit, ON, VN.done, VN.done.from, null !== (NN = VN.done.to) && void 0 !== NN ? NN : tN);
              for (let NN of VN.updates) uN = uN.update(NN, eN);
              if (uN.hasResult()) {
                nN.push(uN);
                continue
              }
            }
            let uN = tN.active.find((NN => NN.source == VN.active.source));
            if (uN && uN.isPending)
              if (null == VN.done) {
                let NN = new vN(VN.active.source, 0);
                for (let nN of VN.updates) NN = NN.update(nN, eN);
                NN.isPending || nN.push(NN)
              } else this.startQuery(uN)
          }(nN.length || tN.open && tN.open.disabled) && this.view.dispatch({
            effects: SN.of(nN)
          })
        }
      }, {
        eventHandlers: {
          blur(NN) {
            let nN = this.view.state.field(kN, !1);
            if (nN && nN.tooltip && this.view.state.facet(gN).closeOnBlur) {
              let eN = nN.open && (0, ON.B)(this.view, nN.open.tooltip);
              eN && eN.dom.contains(NN.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: RN.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: hN.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      EN = "object" == typeof navigator && /Win/.test(navigator.platform),
      mN = tN.y.highest(ON.k.domEventHandlers({
        keydown(NN, nN) {
          let eN = nN.state.field(kN, !1);
          if (!eN || !eN.open || eN.open.disabled || eN.open.selected < 0 || NN.key.length > 1 || NN.ctrlKey && (!EN || !NN.altKey) || NN.metaKey) return !1;
          let tN = eN.open.options[eN.open.selected],
            ON = eN.active.find((NN => NN.source == tN.source)),
            VN = tN.completion.commitCharacters || ON.result.commitCharacters;
          return VN && VN.indexOf(NN.key) > -1 && UN(nN, tN), !1
        }
      })),
      WN = ON.k.baseTheme({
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
    class zN {
      constructor(NN, nN, eN, tN) {
        this.field = NN, this.line = nN, this.from = eN, this.to = tN
      }
    }
    class qN {
      constructor(NN, nN, eN) {
        this.field = NN, this.from = nN, this.to = eN
      }
      map(NN) {
        let nN = NN.mapPos(this.from, -1, tN.u.TrackDel),
          eN = NN.mapPos(this.to, 1, tN.u.TrackDel);
        return null == nN || null == eN ? null : new qN(this.field, nN, eN)
      }
    }
    class AN {
      constructor(NN, nN) {
        this.lines = NN, this.fieldPositions = nN
      }
      instantiate(NN, nN) {
        let eN = [],
          tN = [nN],
          ON = NN.doc.lineAt(nN),
          uN = /^\s*/.exec(ON.text)[0];
        for (let HN of this.lines) {
          if (eN.length) {
            let eN = uN,
              ON = /^\t*/.exec(HN)[0].length;
            for (let nN = 0; nN < ON; nN++) eN += NN.facet(VN.eb);
            tN.push(nN + eN.length - ON), HN = eN + HN.slice(ON)
          }
          eN.push(HN), nN += HN.length + 1
        }
        let KN = this.fieldPositions.map((NN => new qN(NN.field, tN[NN.line] + NN.from, tN[NN.line] + NN.to)));
        return {
          text: eN,
          bT: KN
        }
      }
      static parse(NN) {
        let nN, eN = [],
          tN = [],
          ON = [];
        for (let VN of NN.split(/\r\n?|\n/)) {
          for (; nN = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(VN);) {
            let NN = nN[1] ? +nN[1] : null,
              uN = nN[2] || nN[3] || "",
              KN = -1,
              HN = uN.replace(/\\[{}]/g, (NN => NN[1]));
            for (let nN = 0; nN < eN.length; nN++)(null != NN ? eN[nN].seq == NN : HN && eN[nN].name == HN) && (KN = nN);
            if (KN < 0) {
              let nN = 0;
              for (; nN < eN.length && (null == NN || null != eN[nN].seq && eN[nN].seq < NN);) nN++;
              eN.splice(nN, 0, {
                seq: NN,
                name: HN
              }), KN = nN;
              for (let NN of ON) NN.field >= KN && NN.field++
            }
            for (let eN of ON)
              if (eN.line == tN.length && eN.from > nN.index) {
                let NN = nN[2] ? 3 + (nN[1] || "").length : 2;
                eN.from -= NN, eN.to -= NN
              } ON.push(new zN(KN, tN.length, nN.index, nN.index + HN.length)), VN = VN.slice(0, nN.index) + uN + VN.slice(nN.index + nN[0].length)
          }
          VN = VN.replace(/\\([{}])/g, ((NN, nN, eN) => {
            for (let VN of ON) VN.line == tN.length && VN.from > eN && (VN.from--, VN.to--);
            return nN
          })), tN.push(VN)
        }
        return new AN(tN, ON)
      }
    }
    let Nn = ON.c.widget({
        widget: new class extends ON.s {
          toDOM() {
            let NN = document.createElement("span");
            return NN.className = "cm-snippetFieldPosition", NN
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      nn = ON.c.mark({
        class: "cm-snippetField"
      });
    class en {
      constructor(NN, nN) {
        this.bT = NN, this.active = nN, this.deco = ON.c.set(NN.map((NN => (NN.from == NN.to ? Nn : nn).range(NN.from, NN.to))), !0)
      }
      map(NN) {
        let nN = [];
        for (let eN of this.bT) {
          let tN = eN.map(NN);
          if (!tN) return null;
          nN.push(tN)
        }
        return new en(nN, this.active)
      }
      selectionInsideField(NN) {
        return NN.bT.every((NN => this.bT.some((nN => nN.field == this.active && nN.from <= NN.from && nN.to >= NN.to))))
      }
    }
    const tn = tN.L.define({
        map: (NN, nN) => NN && NN.map(nN)
      }),
      On = tN.L.define(),
      Vn = tN.O.define({
        create: () => null,
        update(NN, nN) {
          for (let eN of nN.effects) {
            if (eN.is(tn)) return eN.value;
            if (eN.is(On) && NN) return new en(NN.bT, eN.value)
          }
          return NN && nN.docChanged && (NN = NN.map(nN.changes)), NN && nN.selection && !NN.selectionInsideField(nN.selection) && (NN = null), NN
        },
        provide: NN => ON.k.Yn.from(NN, (NN => NN ? NN.deco : ON.c.none))
      });

    function un(NN, nN) {
      return tN.o.create(NN.filter((NN => NN.field == nN)).map((NN => tN.o.range(NN.from, NN.to))))
    }

    function Kn(NN) {
      let nN = AN.parse(NN);
      return (NN, eN, ON, VN) => {
        let {
          text: uN,
          bT: KN
        } = nN.instantiate(NN.state, ON), {
          main: HN
        } = NN.state.selection, FN = {
          changes: {
            from: ON,
            to: VN == HN.from ? HN.to : VN,
            insert: tN.Q.of(uN)
          },
          scrollIntoView: !0,
          annotations: eN ? [LN.of(eN), tN.S.userEvent.of("input.complete")] : void 0
        };
        if (KN.length && (FN.selection = un(KN, 0)), KN.some((NN => NN.field > 0))) {
          let nN = new en(KN, 0),
            eN = FN.effects = [tn.of(nN)];
          void 0 === NN.state.field(Vn, !1) && eN.push(tN.L.appendConfig.of([Vn, rn, Ln, WN]))
        }
        NN.dispatch(NN.state.update(FN))
      }
    }

    function Hn(NN) {
      return nN => {
        let {
          state: eN,
          dispatch: tN
        } = nN, ON = eN.field(Vn, !1);
        if (!ON || NN < 0 && 0 == ON.active) return !1;
        let VN = ON.active + NN,
          uN = NN > 0 && !ON.bT.some((nN => nN.field == VN + NN));
        return tN(eN.update({
          selection: un(ON.bT, VN),
          effects: tn.of(uN ? null : new en(ON.bT, VN)),
          scrollIntoView: !0
        })), !0
      }
    }
    const Fn = [{
        key: "Tab",
        run: Hn(1),
        shift: Hn(-1)
      }, {
        key: "Escape",
        run: NN => {
          let {
            state: nN,
            dispatch: eN
          } = NN;
          return !!nN.field(Vn, !1) && (eN(nN.update({
            effects: tn.of(null)
          })), !0)
        }
      }],
      fn = tN.r.define({
        combine: NN => NN.length ? NN[0] : Fn
      }),
      rn = tN.y.highest(ON.O.compute([fn], (NN => NN.facet(fn))));

    function dn(NN, nN) {
      return {
        ...nN,
        apply: Kn(NN)
      }
    }
    const Ln = ON.k.domEventHandlers({
      mousedown(NN, nN) {
        let eN, tN = nN.state.field(Vn, !1);
        if (!tN || null == (eN = nN.posAtCoords({
            x: NN.clientX,
            y: NN.clientY
          }))) return !1;
        let ON = tN.bT.find((NN => NN.from <= eN && NN.to >= eN));
        return !(!ON || ON.field == tN.active) && (nN.dispatch({
          selection: un(tN.bT, ON.field),
          effects: tn.of(tN.bT.some((NN => NN.field > ON.field)) ? new en(tN.bT, ON.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const Bn = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      jn = tN.L.define({
        map(NN, nN) {
          let eN = nN.mapPos(NN, -1, tN.u.TrackAfter);
          return null == eN ? void 0 : eN
        }
      }),
      Tn = new class extends tN.J {};
    Tn.startSide = 1, Tn.endSide = -1;
    const hn = tN.O.define({
      create: () => tN.G.empty,
      update(NN, nN) {
        if (NN = NN.map(nN.changes), nN.selection) {
          let eN = nN.state.doc.lineAt(nN.selection.main.head);
          NN = NN.update({
            filter: NN => NN >= eN.from && NN <= eN.to
          })
        }
        for (let eN of nN.effects) eN.is(jn) && (NN = NN.update({
          add: [Tn.range(eN.value, eN.value + 1)]
        }));
        return NN
      }
    });

    function Rn() {
      return [wn, hn]
    }
    const Xn = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function Yn(NN) {
      for (let nN = 0; nN < 16; nN += 2)
        if (Xn.charCodeAt(nN) == NN) return Xn.charAt(nN + 1);
      return (0, tN.ib)(NN < 128 ? NN : NN + 1)
    }

    function gn(NN, nN) {
      return NN.languageDataAt("closeBrackets", nN)[0] || Bn
    }
    const Jn = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      wn = ON.k.inputHandler.of(((NN, nN, eN, ON) => {
        if ((Jn ? NN.composing : NN.compositionStarted) || NN.state.readOnly) return !1;
        let VN = NN.state.selection.main;
        if (ON.length > 2 || 2 == ON.length && 1 == (0, tN.Z)((0, tN.W)(ON, 0)) || nN != VN.from || eN != VN.to) return !1;
        let uN = function(NN, nN) {
          let eN = gn(NN, NN.selection.main.head),
            ON = eN.brackets || Bn.brackets;
          for (let VN of ON) {
            let uN = Yn((0, tN.W)(VN, 0));
            if (nN == VN) return uN == VN ? yn(NN, VN, ON.indexOf(VN + VN + VN) > -1, eN) : sn(NN, VN, uN, eN.before || Bn.before);
            if (nN == uN && bn(NN, NN.selection.main.from)) return cn(NN, VN, uN)
          }
          return null
        }(NN.state, ON);
        return !!uN && (NN.dispatch(uN), !0)
      })),
      Zn = [{
        key: "Backspace",
        run: NN => {
          let {
            state: nN,
            dispatch: eN
          } = NN;
          if (nN.readOnly) return !1;
          let ON = gn(nN, nN.selection.main.head).brackets || Bn.brackets,
            VN = null,
            uN = nN.changeByRange((NN => {
              if (NN.empty) {
                let eN = function(NN, nN) {
                  let eN = NN.sliceString(nN - 2, nN);
                  return (0, tN.Z)((0, tN.W)(eN, 0)) == eN.length ? eN : eN.slice(1)
                }(nN.doc, NN.head);
                for (let VN of ON)
                  if (VN == eN && Gn(nN.doc, NN.head) == Yn((0, tN.W)(VN, 0))) return {
                    changes: {
                      from: NN.head - VN.length,
                      to: NN.head + VN.length
                    },
                    range: tN.o.cursor(NN.head - VN.length)
                  }
              }
              return {
                range: VN = NN
              }
            }));
          return VN || eN(nN.update(uN, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !VN
        }
      }];

    function bn(NN, nN) {
      let eN = !1;
      return NN.field(hn).between(0, NN.doc.length, (NN => {
        NN == nN && (eN = !0)
      })), eN
    }

    function Gn(NN, nN) {
      let eN = NN.sliceString(nN, nN + 2);
      return eN.slice(0, (0, tN.Z)((0, tN.W)(eN, 0)))
    }

    function sn(NN, nN, eN, ON) {
      let VN = null,
        uN = NN.changeByRange((uN => {
          if (!uN.empty) return {
            changes: [{
              insert: nN,
              from: uN.from
            }, {
              insert: eN,
              from: uN.to
            }],
            effects: jn.of(uN.to + nN.length),
            range: tN.o.range(uN.anchor + nN.length, uN.head + nN.length)
          };
          let KN = Gn(NN.doc, uN.head);
          return !KN || /\s/.test(KN) || ON.indexOf(KN) > -1 ? {
            changes: {
              insert: nN + eN,
              from: uN.head
            },
            effects: jn.of(uN.head + nN.length),
            range: tN.o.cursor(uN.head + nN.length)
          } : {
            range: VN = uN
          }
        }));
      return VN ? null : NN.update(uN, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function cn(NN, nN, eN) {
      let ON = null,
        VN = NN.changeByRange((nN => nN.empty && Gn(NN.doc, nN.head) == eN ? {
          changes: {
            from: nN.head,
            to: nN.head + eN.length,
            insert: eN
          },
          range: tN.o.cursor(nN.head + eN.length)
        } : ON = {
          range: nN
        }));
      return ON ? null : NN.update(VN, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function yn(NN, nN, eN, ON) {
      let uN = ON.stringPrefixes || Bn.stringPrefixes,
        KN = null,
        HN = NN.changeByRange((ON => {
          if (!ON.empty) return {
            changes: [{
              insert: nN,
              from: ON.from
            }, {
              insert: nN,
              from: ON.to
            }],
            effects: jn.of(ON.to + nN.length),
            range: tN.o.range(ON.anchor + nN.length, ON.head + nN.length)
          };
          let HN, FN = ON.head,
            fN = Gn(NN.doc, FN);
          if (fN == nN) {
            if (Cn(NN, FN)) return {
              changes: {
                insert: nN + nN,
                from: FN
              },
              effects: jn.of(FN + nN.length),
              range: tN.o.cursor(FN + nN.length)
            };
            if (bn(NN, FN)) {
              let ON = eN && NN.sliceDoc(FN, FN + 3 * nN.length) == nN + nN + nN ? nN + nN + nN : nN;
              return {
                changes: {
                  from: FN,
                  to: FN + ON.length,
                  insert: ON
                },
                range: tN.o.cursor(FN + ON.length)
              }
            }
          } else {
            if (eN && NN.sliceDoc(FN - 2 * nN.length, FN) == nN + nN && (HN = Mn(NN, FN - 2 * nN.length, uN)) > -1 && Cn(NN, HN)) return {
              changes: {
                insert: nN + nN + nN + nN,
                from: FN
              },
              effects: jn.of(FN + nN.length),
              range: tN.o.cursor(FN + nN.length)
            };
            if (NN.charCategorizer(FN)(fN) != tN.k.Word && Mn(NN, FN, uN) > -1 && ! function(NN, nN, eN, tN) {
                let ON = (0, VN.qb)(NN).resolveInner(nN, -1),
                  uN = tN.reduce(((NN, nN) => Math.max(NN, nN.length)), 0);
                for (let VN = 0; VN < 5; VN++) {
                  let VN = NN.sliceDoc(ON.from, Math.min(ON.to, ON.from + eN.length + uN)),
                    KN = VN.indexOf(eN);
                  if (!KN || KN > -1 && tN.indexOf(VN.slice(0, KN)) > -1) {
                    let nN = ON.firstChild;
                    for (; nN && nN.from == ON.from && nN.to - nN.from > eN.length + KN;) {
                      if (NN.sliceDoc(nN.to - eN.length, nN.to) == eN) return !1;
                      nN = nN.firstChild
                    }
                    return !0
                  }
                  let HN = ON.to == nN && ON.parent;
                  if (!HN) break;
                  ON = HN
                }
                return !1
              }(NN, FN, nN, uN)) return {
              changes: {
                insert: nN + nN,
                from: FN
              },
              effects: jn.of(FN + nN.length),
              range: tN.o.cursor(FN + nN.length)
            }
          }
          return {
            range: KN = ON
          }
        }));
      return KN ? null : NN.update(HN, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Cn(NN, nN) {
      let eN = (0, VN.qb)(NN).resolveInner(nN + 1);
      return eN.parent && eN.from == nN
    }

    function Mn(NN, nN, eN) {
      let ON = NN.charCategorizer(nN);
      if (ON(NN.sliceDoc(nN - 1, nN)) != tN.k.Word) return nN;
      for (let VN of eN) {
        let eN = nN - VN.length;
        if (NN.sliceDoc(eN, nN) == VN && ON(NN.sliceDoc(eN - 1, eN)) != tN.k.Word) return eN
      }
      return -1
    }

    function Dn() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [mN, kN, gN.of(NN), PN, vn, WN]
    }
    const pn = [{
        key: "Ctrl-Space",
        run: xN
      }, {
        mac: "Alt-`",
        run: xN
      }, {
        mac: "Alt-i",
        run: xN
      }, {
        key: "Escape",
        run: NN => {
          let nN = NN.state.field(kN, !1);
          return !(!nN || !nN.active.some((NN => 0 != NN.state))) && (NN.dispatch({
            effects: RN.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: lN(!0)
      }, {
        key: "ArrowUp",
        run: lN(!1)
      }, {
        key: "PageDown",
        run: lN(!0, "page")
      }, {
        key: "PageUp",
        run: lN(!1, "page")
      }, {
        key: "Enter",
        run: NN => {
          let nN = NN.state.field(kN, !1);
          return !(NN.state.readOnly || !nN || !nN.open || nN.open.selected < 0 || nN.open.disabled || Date.now() - nN.open.timestamp < NN.state.facet(gN).interactionDelay) && UN(NN, nN.open.options[nN.open.selected])
        }
      }],
      vn = tN.y.highest(ON.O.computeN([gN], (NN => NN.facet(gN).defaultKeymap ? [pn] : [])))
  },
  57561: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => FN,
      h: () => dN,
      k: () => fN,
      m: () => rN
    });
    var tN = eN(57415);
    class ON {
      constructor(NN, nN, eN, tN) {
        this.origin = NN, this.changes = nN, this.effects = eN, this.clientID = tN
      }
    }
    class VN {
      constructor(NN, nN) {
        this.version = NN, this.unconfirmed = nN
      }
    }
    const uN = tN.r.define({
        combine(NN) {
          let nN = (0, tN.bb)(NN, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: NN => NN
          });
          return null == nN.clientID && (nN.clientID = NN.length && NN[0].generatedID || ""), nN
        }
      }),
      KN = tN.c.define(),
      HN = tN.O.define({
        create: NN => new VN(NN.facet(uN).startVersion, []),
        update(NN, nN) {
          let eN = nN.annotation(KN);
          if (eN) return eN;
          let {
            sharedEffects: tN,
            clientID: HN
          } = nN.startState.facet(uN), FN = tN(nN);
          return FN.length || !nN.changes.empty ? new VN(NN.version, NN.unconfirmed.concat(new ON(nN, nN.changes, FN, HN))) : NN
        }
      });

    function FN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [HN, uN.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, NN))]
    }

    function fN(NN, nN) {
      let {
        version: eN,
        unconfirmed: FN
      } = NN.field(HN), {
        clientID: fN
      } = NN.facet(uN);
      eN += nN.length;
      let rN = [],
        dN = null,
        LN = 0;
      for (let ON of nN) {
        let NN = LN < FN.length ? FN[LN] : null;
        NN && NN.clientID == ON.clientID ? (dN && (dN = dN.map(NN.changes, !0)), rN = tN.L.mapEffects(rN, ON.changes), LN++) : (rN = tN.L.mapEffects(rN, ON.changes), ON.effects && (rN = rN.concat(ON.effects)), dN = dN ? dN.compose(ON.changes) : ON.changes)
      }
      if (LN && (FN = FN.slice(LN)), FN.length && (dN && (FN = FN.map((NN => {
          let nN = NN.changes.map(dN);
          return dN = dN.map(NN.changes, !0), new ON(NN.origin, nN, tN.L.mapEffects(NN.effects, dN), fN)
        }))), rN.length)) {
        let NN = FN.reduce(((NN, nN) => NN.compose(nN.changes)), tN.ChangeSet.empty(FN[0].changes.length));
        rN = tN.L.mapEffects(rN, NN)
      }
      return dN ? NN.update({
        changes: dN,
        effects: rN,
        annotations: [tN.S.addToHistory.of(!1), tN.S.remote.of(!0), KN.of(new VN(eN, FN))],
        filter: !1
      }) : NN.update({
        annotations: [KN.of(new VN(eN, FN))]
      })
    }

    function rN(NN) {
      return NN.field(HN).unconfirmed
    }

    function dN(NN) {
      return NN.field(HN).version
    }
  },
  57451: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => jn
    });
    var tN = eN(57441);
    class ON {
      constructor(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        let FN = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          fN = arguments.length > 10 ? arguments[10] : void 0;
        this.p = NN, this.stack = nN, this.state = eN, this.reducePos = tN, this.pos = ON, this.score = VN, this.buffer = uN, this.bufferBase = KN, this.curContext = HN, this.lookAhead = FN, this.parent = fN
      }
      toString() {
        return `[${this.stack.filter(((NN,nN)=>nN%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tN = NN.parser.context;
        return new ON(NN, [], nN, eN, eN, 0, [], 0, tN ? new VN(tN, tN.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(NN, nN) {
        this.stack.push(this.state, nN, this.bufferBase + this.buffer.length), this.state = NN
      }
      reduce(NN) {
        var nN;
        let eN = NN >> 19,
          tN = 65535 & NN,
          {
            parser: ON
          } = this.p,
          VN = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          uN = ON.dynamicPrecedence(tN);
        if (uN && (this.score += uN), 0 == eN) return this.pushState(ON.getGoto(this.state, tN, !0), this.reducePos), tN < ON.minRepeatTerm && this.storeNode(tN, this.reducePos, this.reducePos, VN ? 8 : 4, !0), void this.reduceContext(tN, this.reducePos);
        let KN = this.stack.length - 3 * (eN - 1) - (262144 & NN ? 6 : 0),
          HN = KN ? this.stack[KN - 2] : this.p.bT[0].from,
          FN = this.reducePos - HN;
        FN >= 2e3 && !(null === (nN = this.p.parser.nodeSet.types[tN]) || void 0 === nN ? void 0 : nN.isAnonymous) && (HN == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = FN) : this.p.lastBigReductionSize < FN && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = HN, this.p.lastBigReductionSize = FN));
        let fN = KN ? this.stack[KN - 1] : 0,
          rN = this.bufferBase + this.buffer.length - fN;
        if (tN < ON.minRepeatTerm || 131072 & NN) {
          let NN = ON.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(tN, HN, NN, rN + 4, !0)
        }
        if (262144 & NN) this.state = this.stack[KN];
        else {
          let NN = this.stack[KN - 3];
          this.state = ON.getGoto(NN, tN, !0)
        }
        for (; this.stack.length > KN;) this.stack.pop();
        this.reduceContext(tN, HN)
      }
      storeNode(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == NN && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let NN = this,
            tN = this.buffer.length;
          if (0 == tN && NN.parent && (tN = NN.bufferBase - NN.parent.bufferBase, NN = NN.parent), tN > 0 && 0 == NN.buffer[tN - 4] && NN.buffer[tN - 1] > -1) {
            if (nN == eN) return;
            if (NN.buffer[tN - 2] >= nN) return void(NN.buffer[tN - 2] = eN)
          }
        }
        if (ON && this.pos != eN) {
          let ON = this.buffer.length;
          if (ON > 0 && (0 != this.buffer[ON - 4] || this.buffer[ON - 1] < 0)) {
            let NN = !1;
            for (let nN = ON; nN > 0 && this.buffer[nN - 2] > eN; nN -= 4)
              if (this.buffer[nN - 1] >= 0) {
                NN = !0;
                break
              } if (NN)
              for (; ON > 0 && this.buffer[ON - 2] > eN;) this.buffer[ON] = this.buffer[ON - 4], this.buffer[ON + 1] = this.buffer[ON - 3], this.buffer[ON + 2] = this.buffer[ON - 2], this.buffer[ON + 3] = this.buffer[ON - 1], ON -= 4, tN > 4 && (tN -= 4)
          }
          this.buffer[ON] = NN, this.buffer[ON + 1] = nN, this.buffer[ON + 2] = eN, this.buffer[ON + 3] = tN
        } else this.buffer.push(NN, nN, eN, tN)
      }
      shift(NN, nN, eN, tN) {
        if (131072 & NN) this.pushState(65535 & NN, this.pos);
        else if (0 == (262144 & NN)) {
          let ON = NN,
            {
              parser: VN
            } = this.p;
          this.pos = tN;
          let uN = VN.stateFlag(ON, 1);
          !uN && (tN > eN || nN <= VN.maxNode) && (this.reducePos = tN), this.pushState(ON, uN ? eN : Math.min(eN, this.reducePos)), this.shiftContext(nN, eN), nN <= VN.maxNode && this.buffer.push(nN, eN, tN, 4)
        } else this.pos = tN, this.shiftContext(nN, eN), nN <= this.p.parser.maxNode && this.buffer.push(nN, eN, tN, 4)
      }
      apply(NN, nN, eN, tN) {
        65536 & NN ? this.reduce(NN) : this.shift(NN, nN, eN, tN)
      }
      useNode(NN, nN) {
        let eN = this.p.reused.length - 1;
        (eN < 0 || this.p.reused[eN] != NN) && (this.p.reused.push(NN), eN++);
        let tN = this.pos;
        this.reducePos = this.pos = tN + NN.length, this.pushState(nN, tN), this.buffer.push(eN, tN, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, NN, this, this.p.stream.reset(this.pos - NN.length)))
      }
      split() {
        let NN = this,
          nN = NN.buffer.length;
        for (; nN > 0 && NN.buffer[nN - 2] > NN.reducePos;) nN -= 4;
        let eN = NN.buffer.slice(nN),
          tN = NN.bufferBase + nN;
        for (; NN && tN == NN.bufferBase;) NN = NN.parent;
        return new ON(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, eN, tN, this.curContext, this.lookAhead, NN)
      }
      recoverByDelete(NN, nN) {
        let eN = NN <= this.p.parser.maxNode;
        eN && this.storeNode(NN, this.pos, nN, 4), this.storeNode(0, this.pos, nN, eN ? 8 : 4), this.pos = this.reducePos = nN, this.score -= 190
      }
      canShift(NN) {
        for (let nN = new uN(this);;) {
          let eN = this.p.parser.stateSlot(nN.state, 4) || this.p.parser.hasAction(nN.state, NN);
          if (0 == eN) return !1;
          if (0 == (65536 & eN)) return !0;
          nN.reduce(eN)
        }
      }
      recoverByInsert(NN) {
        if (this.stack.length >= 300) return [];
        let nN = this.p.parser.nextStates(this.state);
        if (nN.length > 8 || this.stack.length >= 120) {
          let eN = [];
          for (let tN, ON = 0; ON < nN.length; ON += 2)(tN = nN[ON + 1]) != this.state && this.p.parser.hasAction(tN, NN) && eN.push(nN[ON], tN);
          if (this.stack.length < 120)
            for (let NN = 0; eN.length < 8 && NN < nN.length; NN += 2) {
              let tN = nN[NN + 1];
              eN.some(((NN, nN) => 1 & nN && NN == tN)) || eN.push(nN[NN], tN)
            }
          nN = eN
        }
        let eN = [];
        for (let tN = 0; tN < nN.length && eN.length < 4; tN += 2) {
          let NN = nN[tN + 1];
          if (NN == this.state) continue;
          let ON = this.split();
          ON.pushState(NN, this.pos), ON.storeNode(0, ON.pos, ON.pos, 4, !0), ON.shiftContext(nN[tN], this.pos), ON.reducePos = this.pos, ON.score -= 200, eN.push(ON)
        }
        return eN
      }
      forceReduce() {
        let {
          parser: NN
        } = this.p, nN = NN.stateSlot(this.state, 5);
        if (0 == (65536 & nN)) return !1;
        if (!NN.validAction(this.state, nN)) {
          let eN = nN >> 19,
            tN = 65535 & nN,
            ON = this.stack.length - 3 * eN;
          if (ON < 0 || NN.getGoto(this.stack[ON], tN, !1) < 0) {
            let NN = this.findForcedReduction();
            if (null == NN) return !1;
            nN = NN
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(nN), !0
      }
      findForcedReduction() {
        let {
          parser: NN
        } = this.p, nN = [], eN = (tN, ON) => {
          if (!nN.includes(tN)) return nN.push(tN), NN.allActions(tN, (nN => {
            if (393216 & nN);
            else if (65536 & nN) {
              let eN = (nN >> 19) - ON;
              if (eN > 1) {
                let tN = 65535 & nN,
                  ON = this.stack.length - 3 * eN;
                if (ON >= 0 && NN.getGoto(this.stack[ON], tN, !1) >= 0) return eN << 19 | 65536 | tN
              }
            } else {
              let NN = eN(nN, ON + 1);
              if (null != NN) return NN
            }
          }))
        };
        return eN(this.state, 0)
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
          parser: NN
        } = this.p;
        return 65535 == NN.data[NN.stateSlot(this.state, 1)] && !NN.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(NN) {
        if (this.state != NN.state || this.stack.length != NN.stack.length) return !1;
        for (let nN = 0; nN < this.stack.length; nN += 3)
          if (this.stack[nN] != NN.stack[nN]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(NN) {
        return this.p.parser.dialect.flags[NN]
      }
      shiftContext(NN, nN) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, NN, this, this.p.stream.reset(nN)))
      }
      reduceContext(NN, nN) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, NN, this, this.p.stream.reset(nN)))
      }
      emitContext() {
        let NN = this.buffer.length - 1;
        (NN < 0 || -3 != this.buffer[NN]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let NN = this.buffer.length - 1;
        (NN < 0 || -4 != this.buffer[NN]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(NN) {
        if (NN != this.curContext.context) {
          let nN = new VN(this.curContext.tracker, NN);
          nN.hash != this.curContext.hash && this.emitContext(), this.curContext = nN
        }
      }
      setLookAhead(NN) {
        return !(NN <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = NN, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class VN {
      constructor(NN, nN) {
        this.tracker = NN, this.context = nN, this.hash = NN.strict ? NN.hash(nN) : 0
      }
    }
    class uN {
      constructor(NN) {
        this.start = NN, this.state = NN.state, this.stack = NN.stack, this.base = this.stack.length
      }
      reduce(NN) {
        let nN = 65535 & NN,
          eN = NN >> 19;
        0 == eN ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (eN - 1);
        let tN = this.start.p.parser.getGoto(this.stack[this.base - 3], nN, !0);
        this.state = tN
      }
    }
    class KN {
      constructor(NN, nN, eN) {
        this.stack = NN, this.pos = nN, this.index = eN, this.buffer = NN.buffer, 0 == this.index && this.maybeNext()
      }
      static create(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN.bufferBase + NN.buffer.length;
        return new KN(NN, nN, nN - NN.bufferBase)
      }
      maybeNext() {
        let NN = this.stack.parent;
        null != NN && (this.index = this.stack.bufferBase - NN.bufferBase, this.stack = NN, this.buffer = NN.buffer)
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
        return new KN(this.stack, this.pos, this.index)
      }
    }

    function HN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof NN) return NN;
      let eN = null;
      for (let tN = 0, ON = 0; tN < NN.length;) {
        let VN = 0;
        for (;;) {
          let nN = NN.charCodeAt(tN++),
            eN = !1;
          if (126 == nN) {
            VN = 65535;
            break
          }
          nN >= 92 && nN--, nN >= 34 && nN--;
          let ON = nN - 32;
          if (ON >= 46 && (ON -= 46, eN = !0), VN += ON, eN) break;
          VN *= 46
        }
        eN ? eN[ON++] = VN : eN = new nN(VN)
      }
      return eN
    }
    class FN {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const fN = new FN;
    class rN {
      constructor(NN, nN) {
        this.input = NN, this.bT = nN, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = fN, this.rangeIndex = 0, this.pos = this.chunkPos = nN[0].from, this.range = nN[0], this.end = nN[nN.length - 1].to, this.readNext()
      }
      resolveOffset(NN, nN) {
        let eN = this.range,
          tN = this.rangeIndex,
          ON = this.pos + NN;
        for (; ON < eN.from;) {
          if (!tN) return null;
          let NN = this.bT[--tN];
          ON -= eN.from - NN.to, eN = NN
        }
        for (; nN < 0 ? ON > eN.to : ON >= eN.to;) {
          if (tN == this.bT.length - 1) return null;
          let NN = this.bT[++tN];
          ON += NN.from - eN.to, eN = NN
        }
        return ON
      }
      clipPos(NN) {
        if (NN >= this.range.from && NN < this.range.to) return NN;
        for (let nN of this.bT)
          if (nN.to > NN) return Math.max(NN, nN.from);
        return this.end
      }
      peek(NN) {
        let nN, eN, tN = this.chunkOff + NN;
        if (tN >= 0 && tN < this.chunk.length) nN = this.pos + NN, eN = this.chunk.charCodeAt(tN);
        else {
          let tN = this.resolveOffset(NN, 1);
          if (null == tN) return -1;
          if (nN = tN, nN >= this.chunk2Pos && nN < this.chunk2Pos + this.chunk2.length) eN = this.chunk2.charCodeAt(nN - this.chunk2Pos);
          else {
            let NN = this.rangeIndex,
              tN = this.range;
            for (; tN.to <= nN;) tN = this.bT[++NN];
            this.chunk2 = this.input.chunk(this.chunk2Pos = nN), nN + this.chunk2.length > tN.to && (this.chunk2 = this.chunk2.slice(0, tN.to - nN)), eN = this.chunk2.charCodeAt(0)
          }
        }
        return nN >= this.token.lookAhead && (this.token.lookAhead = nN + 1), eN
      }
      acceptToken(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = nN ? this.resolveOffset(nN, -1) : this.pos;
        if (null == eN || eN < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = NN, this.token.end = eN
      }
      acceptTokenTo(NN, nN) {
        this.token.value = NN, this.token.end = nN
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: NN,
            chunkPos: nN
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = NN, this.chunk2Pos = nN, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let NN = this.input.chunk(this.pos),
            nN = this.pos + NN.length;
          this.chunk = nN > this.range.to ? NN.slice(0, this.range.to - this.pos) : NN, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += NN; this.pos + NN >= this.range.to;) {
          if (this.rangeIndex == this.bT.length - 1) return this.setDone();
          NN -= this.range.to - this.pos, this.range = this.bT[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += NN, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.bT[this.rangeIndex = this.bT.length - 1], this.chunk = "", this.next = -1
      }
      reset(NN, nN) {
        if (nN ? (this.token = nN, nN.start = NN, nN.lookAhead = NN + 1, nN.value = nN.extended = -1) : this.token = fN, this.pos != NN) {
          if (this.pos = NN, NN == this.end) return this.setDone(), this;
          for (; NN < this.range.from;) this.range = this.bT[--this.rangeIndex];
          for (; NN >= this.range.to;) this.range = this.bT[++this.rangeIndex];
          NN >= this.chunkPos && NN < this.chunkPos + this.chunk.length ? this.chunkOff = NN - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(NN, nN) {
        if (NN >= this.chunkPos && nN <= this.chunkPos + this.chunk.length) return this.chunk.slice(NN - this.chunkPos, nN - this.chunkPos);
        if (NN >= this.chunk2Pos && nN <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(NN - this.chunk2Pos, nN - this.chunk2Pos);
        if (NN >= this.range.from && nN <= this.range.to) return this.input.read(NN, nN);
        let eN = "";
        for (let tN of this.bT) {
          if (tN.from >= nN) break;
          tN.to > NN && (eN += this.input.read(Math.max(tN.from, NN), Math.min(tN.to, nN)))
        }
        return eN
      }
    }
    class dN {
      constructor(NN, nN) {
        this.data = NN, this.id = nN
      }
      token(NN, nN) {
        let {
          parser: eN
        } = nN.p;
        jN(this.data, NN, nN, this.id, eN.data, eN.tokenPrecTable)
      }
    }
    dN.prototype.contextual = dN.prototype.fallback = dN.prototype.extend = !1;
    class LN {
      constructor(NN, nN, eN) {
        this.precTable = nN, this.elseToken = eN, this.data = "string" == typeof NN ? HN(NN) : NN
      }
      token(NN, nN) {
        let eN = NN.pos,
          tN = 0;
        for (;;) {
          let eN = NN.next < 0,
            ON = NN.resolveOffset(1, 1);
          if (jN(this.data, NN, nN, 0, this.data, this.precTable), NN.token.value > -1) break;
          if (null == this.elseToken) return;
          if (eN || tN++, null == ON) break;
          NN.reset(ON, NN.token)
        }
        tN && (NN.reset(eN, NN.token), NN.acceptToken(this.elseToken, tN))
      }
    }
    LN.prototype.contextual = dN.prototype.fallback = dN.prototype.extend = !1;
    class BN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = NN, this.contextual = !!nN.contextual, this.fallback = !!nN.fallback, this.extend = !!nN.extend
      }
    }

    function jN(NN, nN, eN, tN, ON, VN) {
      let uN = 0,
        KN = 1 << tN,
        {
          dialect: HN
        } = eN.p.parser;
      NN: for (; 0 != (KN & NN[uN]);) {
        let eN = NN[uN + 1];
        for (let rN = uN + 3; rN < eN; rN += 2)
          if ((NN[rN + 1] & KN) > 0) {
            let eN = NN[rN];
            if (HN.allows(eN) && (-1 == nN.token.value || nN.token.value == eN || hN(eN, nN.token.value, ON, VN))) {
              nN.acceptToken(eN);
              break
            }
          } let tN = nN.next,
          FN = 0,
          fN = NN[uN + 2];
        if (!(nN.next < 0 && fN > FN && 65535 == NN[eN + 3 * fN - 3])) {
          for (; FN < fN;) {
            let ON = FN + fN >> 1,
              VN = eN + ON + (ON << 1),
              KN = NN[VN],
              HN = NN[VN + 1] || 65536;
            if (tN < KN) fN = ON;
            else {
              if (!(tN >= HN)) {
                uN = NN[VN + 2], nN.advance();
                continue NN
              }
              FN = ON + 1
            }
          }
          break
        }
        uN = NN[eN + 3 * fN - 1]
      }
    }

    function TN(NN, nN, eN) {
      for (let tN, ON = nN; 65535 != (tN = NN[ON]); ON++)
        if (tN == eN) return ON - nN;
      return -1
    }

    function hN(NN, nN, eN, tN) {
      let ON = TN(eN, tN, nN);
      return ON < 0 || TN(eN, tN, NN) < ON
    }
    const RN = "undefined" != typeof process && {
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
    let XN = null;

    function YN(NN, nN, eN) {
      let ON = NN.cursor(tN.h.IncludeAnonymous);
      for (ON.moveTo(nN);;)
        if (!(eN < 0 ? ON.childBefore(nN) : ON.childAfter(nN)))
          for (;;) {
            if ((eN < 0 ? ON.to < nN : ON.from > nN) && !ON.type.isError) return eN < 0 ? Math.max(0, Math.min(ON.to - 1, nN - 25)) : Math.min(NN.length, Math.max(ON.from + 1, nN + 25));
            if (eN < 0 ? ON.prevSibling() : ON.nextSibling()) break;
            if (!ON.parent()) return eN < 0 ? 0 : NN.length
          }
    }
    class gN {
      constructor(NN, nN) {
        this.fragments = NN, this.nodeSet = nN, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let NN = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (NN) {
          for (this.safeFrom = NN.openStart ? YN(NN.tree, NN.from + NN.offset, 1) - NN.offset : NN.from, this.safeTo = NN.openEnd ? YN(NN.tree, NN.to + NN.offset, -1) - NN.offset : NN.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(NN.tree), this.start.push(-NN.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(NN) {
        if (NN < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= NN;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let nN = this.trees.length - 1;
          if (nN < 0) return this.nextFragment(), null;
          let eN = this.trees[nN],
            ON = this.index[nN];
          if (ON == eN.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let VN = eN.children[ON],
            uN = this.start[nN] + eN.positions[ON];
          if (uN > NN) return this.nextStart = uN, null;
          if (VN instanceof tN.z) {
            if (uN == NN) {
              if (uN < this.safeFrom) return null;
              let NN = uN + VN.length;
              if (NN <= this.safeTo) {
                let nN = VN.prop(tN.i.lookAhead);
                if (!nN || NN + nN < this.fragment.to) return VN
              }
            }
            this.index[nN]++, uN + VN.length >= Math.max(this.safeFrom, NN) && (this.trees.push(VN), this.start.push(uN), this.index.push(0))
          } else this.index[nN]++, this.nextStart = uN + VN.length
        }
      }
    }
    class JN {
      constructor(NN, nN) {
        this.stream = nN, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = NN.tokenizers.map((NN => new FN))
      }
      getActions(NN) {
        let nN = 0,
          eN = null,
          {
            parser: tN
          } = NN.p,
          {
            tokenizers: ON
          } = tN,
          VN = tN.stateSlot(NN.state, 3),
          uN = NN.curContext ? NN.curContext.hash : 0,
          KN = 0;
        for (let HN = 0; HN < ON.length; HN++) {
          if (0 == (1 << HN & VN)) continue;
          let tN = ON[HN],
            FN = this.tokens[HN];
          if ((!eN || tN.fallback) && ((tN.contextual || FN.start != NN.pos || FN.mask != VN || FN.context != uN) && (this.updateCachedToken(FN, tN, NN), FN.mask = VN, FN.context = uN), FN.lookAhead > FN.end + 25 && (KN = Math.max(FN.lookAhead, KN)), 0 != FN.value)) {
            let ON = nN;
            if (FN.extended > -1 && (nN = this.addActions(NN, FN.extended, FN.end, nN)), nN = this.addActions(NN, FN.value, FN.end, nN), !tN.extend && (eN = FN, nN > ON)) break
          }
        }
        for (; this.actions.length > nN;) this.actions.pop();
        return KN && NN.setLookAhead(KN), eN || NN.pos != this.stream.end || (eN = new FN, eN.value = NN.p.parser.eofTerm, eN.start = eN.end = NN.pos, nN = this.addActions(NN, eN.value, eN.end, nN)), this.mainToken = eN, this.actions
      }
      getMainToken(NN) {
        if (this.mainToken) return this.mainToken;
        let nN = new FN,
          {
            pos: eN,
            p: tN
          } = NN;
        return nN.start = eN, nN.end = Math.min(eN + 1, tN.stream.end), nN.value = eN == tN.stream.end ? tN.parser.eofTerm : 0, nN
      }
      updateCachedToken(NN, nN, eN) {
        let tN = this.stream.clipPos(eN.pos);
        if (nN.token(this.stream.reset(tN, NN), eN), NN.value > -1) {
          let {
            parser: nN
          } = eN.p;
          for (let tN = 0; tN < nN.specialized.length; tN++)
            if (nN.specialized[tN] == NN.value) {
              let ON = nN.specializers[tN](this.stream.read(NN.start, NN.end), eN);
              if (ON >= 0 && eN.p.parser.dialect.allows(ON >> 1)) {
                0 == (1 & ON) ? NN.value = ON >> 1 : NN.extended = ON >> 1;
                break
              }
            }
        } else NN.value = 0, NN.end = this.stream.clipPos(tN + 1)
      }
      putAction(NN, nN, eN, tN) {
        for (let ON = 0; ON < tN; ON += 3)
          if (this.actions[ON] == NN) return tN;
        return this.actions[tN++] = NN, this.actions[tN++] = nN, this.actions[tN++] = eN, tN
      }
      addActions(NN, nN, eN, tN) {
        let {
          state: ON
        } = NN, {
          parser: VN
        } = NN.p, {
          data: uN
        } = VN;
        for (let KN = 0; KN < 2; KN++)
          for (let NN = VN.stateSlot(ON, KN ? 2 : 1);; NN += 3) {
            if (65535 == uN[NN]) {
              if (1 != uN[NN + 1]) {
                0 == tN && 2 == uN[NN + 1] && (tN = this.putAction(sN(uN, NN + 2), nN, eN, tN));
                break
              }
              NN = sN(uN, NN + 2)
            }
            uN[NN] == nN && (tN = this.putAction(sN(uN, NN + 1), nN, eN, tN))
          }
        return tN
      }
    }
    class iN {
      constructor(NN, nN, eN, tN) {
        this.parser = NN, this.input = nN, this.bT = tN, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new rN(nN, tN), this.tokens = new JN(NN, this.stream), this.topTerm = NN.top[1];
        let {
          from: VN
        } = tN[0];
        this.stacks = [ON.start(this, NN.top[0], VN)], this.fragments = eN.length && this.stream.end - VN > 4 * NN.bufferLength ? new gN(eN, NN.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let NN, nN, eN = this.stacks,
          tN = this.minStackPos,
          ON = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == eN.length) {
          let [NN] = eN;
          for (; NN.forceReduce() && NN.stack.length && NN.stack[NN.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let VN = 0; VN < eN.length; VN++) {
          let uN = eN[VN];
          for (;;) {
            if (this.tokens.mainToken = null, uN.pos > tN) ON.push(uN);
            else {
              if (this.advanceStack(uN, ON, eN)) continue;
              {
                NN || (NN = [], nN = []), NN.push(uN);
                let eN = this.tokens.getMainToken(uN);
                nN.push(eN.value, eN.end)
              }
            }
            break
          }
        }
        if (!ON.length) {
          let nN = NN && function(NN) {
            let nN = null;
            for (let eN of NN) {
              let NN = eN.p.stoppedAt;
              (eN.pos == eN.p.stream.end || null != NN && eN.pos > NN) && eN.p.parser.stateFlag(eN.state, 2) && (!nN || nN.score < eN.score) && (nN = eN)
            }
            return nN
          }(NN);
          if (nN) return RN && console.log("Finish with " + this.stackID(nN)), this.stackToTree(nN);
          if (this.parser.strict) throw RN && NN && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + tN);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && NN) {
          let eN = null != this.stoppedAt && NN[0].pos > this.stoppedAt ? NN[0] : this.runRecovery(NN, nN, ON);
          if (eN) return RN && console.log("Force-finish " + this.stackID(eN)), this.stackToTree(eN.forceAll())
        }
        if (this.recovering) {
          let NN = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (ON.length > NN)
            for (ON.sort(((NN, nN) => nN.score - NN.score)); ON.length > NN;) ON.pop();
          ON.some((NN => NN.reducePos > tN)) && this.recovering--
        } else if (ON.length > 1) {
          NN: for (let NN = 0; NN < ON.length - 1; NN++) {
            let nN = ON[NN];
            for (let eN = NN + 1; eN < ON.length; eN++) {
              let tN = ON[eN];
              if (nN.sameState(tN) || nN.buffer.length > 500 && tN.buffer.length > 500) {
                if (!((nN.score - tN.score || nN.buffer.length - tN.buffer.length) > 0)) {
                  ON.splice(NN--, 1);
                  continue NN
                }
                ON.splice(eN--, 1)
              }
            }
          }
          ON.length > 12 && (ON.sort(((NN, nN) => nN.score - NN.score)), ON.splice(12, ON.length - 12))
        }
        this.minStackPos = ON[0].pos;
        for (let VN = 1; VN < ON.length; VN++) ON[VN].pos < this.minStackPos && (this.minStackPos = ON[VN].pos);
        return null
      }
      stopAt(NN) {
        if (null != this.stoppedAt && this.stoppedAt < NN) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = NN
      }
      advanceStack(NN, nN, eN) {
        let ON = NN.pos,
          {
            parser: VN
          } = this,
          uN = RN ? this.stackID(NN) + " -> " : "";
        if (null != this.stoppedAt && ON > this.stoppedAt) return NN.forceReduce() ? NN : null;
        if (this.fragments) {
          let nN = NN.curContext && NN.curContext.tracker.strict,
            eN = nN ? NN.curContext.hash : 0;
          for (let KN = this.fragments.nodeAt(ON); KN;) {
            let ON = this.parser.nodeSet.types[KN.type.id] == KN.type ? VN.getGoto(NN.state, KN.type.id) : -1;
            if (ON > -1 && KN.length && (!nN || (KN.prop(tN.i.contextHash) || 0) == eN)) return NN.useNode(KN, ON), RN && console.log(uN + this.stackID(NN) + ` (via reuse of ${VN.getName(KN.type.id)})`), !0;
            if (!(KN instanceof tN.z) || 0 == KN.children.length || KN.positions[0] > 0) break;
            let HN = KN.children[0];
            if (!(HN instanceof tN.z && 0 == KN.positions[0])) break;
            KN = HN
          }
        }
        let KN = VN.stateSlot(NN.state, 4);
        if (KN > 0) return NN.reduce(KN), RN && console.log(uN + this.stackID(NN) + ` (via always-reduce ${VN.getName(65535&KN)})`), !0;
        if (NN.stack.length >= 8400)
          for (; NN.stack.length > 6e3 && NN.forceReduce(););
        let HN = this.tokens.getActions(NN);
        for (let tN = 0; tN < HN.length;) {
          let KN = HN[tN++],
            FN = HN[tN++],
            fN = HN[tN++],
            rN = tN == HN.length || !eN,
            dN = rN ? NN : NN.split(),
            LN = this.tokens.mainToken;
          if (dN.apply(KN, FN, LN ? LN.start : dN.pos, fN), RN && console.log(uN + this.stackID(dN) + ` (via ${0==(65536&KN)?"shift":`reduce of ${VN.getName(65535&KN)}`} for ${VN.getName(FN)} @ ${ON}${dN==NN?"":", split"})`), rN) return !0;
          dN.pos > ON ? nN.push(dN) : eN.push(dN)
        }
        return !1
      }
      advanceFully(NN, nN) {
        let eN = NN.pos;
        for (;;) {
          if (!this.advanceStack(NN, null, null)) return !1;
          if (NN.pos > eN) return wN(NN, nN), !0
        }
      }
      runRecovery(NN, nN, eN) {
        let tN = null,
          ON = !1;
        for (let VN = 0; VN < NN.length; VN++) {
          let uN = NN[VN],
            KN = nN[VN << 1],
            HN = nN[1 + (VN << 1)],
            FN = RN ? this.stackID(uN) + " -> " : "";
          if (uN.deadEnd) {
            if (ON) continue;
            if (ON = !0, uN.restart(), RN && console.log(FN + this.stackID(uN) + " (restarted)"), this.advanceFully(uN, eN)) continue
          }
          let fN = uN.split(),
            rN = FN;
          for (let NN = 0; NN < 10 && fN.forceReduce(); NN++) {
            if (RN && console.log(rN + this.stackID(fN) + " (via force-reduce)"), this.advanceFully(fN, eN)) break;
            RN && (rN = this.stackID(fN) + " -> ")
          }
          for (let NN of uN.recoverByInsert(KN)) RN && console.log(FN + this.stackID(NN) + " (via recover-insert)"), this.advanceFully(NN, eN);
          this.stream.end > uN.pos ? (HN == uN.pos && (HN++, KN = 0), uN.recoverByDelete(KN, HN), RN && console.log(FN + this.stackID(uN) + ` (via recover-delete ${this.parser.getName(KN)})`), wN(uN, eN)) : (!tN || tN.score < fN.score) && (tN = fN)
        }
        return tN
      }
      stackToTree(NN) {
        return NN.close(), tN.z.build({
          buffer: KN.create(NN),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.bT[0].from,
          length: NN.pos - this.bT[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(NN) {
        let nN = (XN || (XN = new WeakMap)).get(NN);
        return nN || XN.set(NN, nN = String.fromCodePoint(this.nextStackID++)), nN + NN
      }
    }

    function wN(NN, nN) {
      for (let eN = 0; eN < nN.length; eN++) {
        let tN = nN[eN];
        if (tN.pos == NN.pos && tN.sameState(NN)) return void(nN[eN].score < NN.score && (nN[eN] = NN))
      }
      nN.push(NN)
    }
    class ZN {
      constructor(NN, nN, eN) {
        this.source = NN, this.flags = nN, this.disabled = eN
      }
      allows(NN) {
        return !this.disabled || 0 == this.disabled[NN]
      }
    }
    const bN = NN => NN;
    class GN extends tN.v {
      constructor(NN) {
        if (super(), this.wrappers = [], 14 != NN.version) throw new RangeError(`Parser version (${NN.version}) doesn't match runtime version (14)`);
        let nN = NN.nodeNames.split(" ");
        this.minRepeatTerm = nN.length;
        for (let tN = 0; tN < NN.repeatNodeCount; tN++) nN.push("");
        let eN = Object.keys(NN.topRules).map((nN => NN.topRules[nN][1])),
          ON = [];
        for (let tN = 0; tN < nN.length; tN++) ON.push([]);

        function VN(NN, nN, eN) {
          ON[NN].push([nN, nN.deserialize(String(eN))])
        }
        if (NN.nodeProps)
          for (let KN of NN.nodeProps) {
            let NN = KN[0];
            "string" == typeof NN && (NN = tN.i[NN]);
            for (let nN = 1; nN < KN.length;) {
              let eN = KN[nN++];
              if (eN >= 0) VN(eN, NN, KN[nN++]);
              else {
                let tN = KN[nN + -eN];
                for (let ON = -eN; ON > 0; ON--) VN(KN[nN++], NN, tN);
                nN++
              }
            }
          }
        this.nodeSet = new tN.m(nN.map(((nN, VN) => tN.n.define({
          name: VN >= this.minRepeatTerm ? void 0 : nN,
          id: VN,
          props: ON[VN],
          top: eN.indexOf(VN) > -1,
          error: 0 == VN,
          skipped: NN.skippedNodes && NN.skippedNodes.indexOf(VN) > -1
        })))), NN.propSources && (this.nodeSet = this.nodeSet.extend(...NN.propSources)), this.strict = !1, this.bufferLength = tN.d;
        let uN = HN(NN.tokenData);
        this.context = NN.context, this.specializerSpecs = NN.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let tN = 0; tN < this.specializerSpecs.length; tN++) this.specialized[tN] = this.specializerSpecs[tN].term;
        this.specializers = this.specializerSpecs.map(cN), this.states = HN(NN.states, Uint32Array), this.data = HN(NN.stateData), this.goto = HN(NN.goto), this.maxTerm = NN.maxTerm, this.tokenizers = NN.tokenizers.map((NN => "number" == typeof NN ? new dN(uN, NN) : NN)), this.topRules = NN.topRules, this.dialects = NN.dialects || {}, this.dynamicPrecedences = NN.dynamicPrecedences || null, this.tokenPrecTable = NN.tokenPrec, this.termNames = NN.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(NN, nN, eN) {
        let tN = new iN(this, NN, nN, eN);
        for (let ON of this.wrappers) tN = ON(tN, NN, nN, eN);
        return tN
      }
      getGoto(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = this.goto;
        if (nN >= tN[0]) return -1;
        for (let ON = tN[nN + 1];;) {
          let nN = tN[ON++],
            VN = 1 & nN,
            uN = tN[ON++];
          if (VN && eN) return uN;
          for (let eN = ON + (nN >> 1); ON < eN; ON++)
            if (tN[ON] == NN) return uN;
          if (VN) return -1
        }
      }
      hasAction(NN, nN) {
        let eN = this.data;
        for (let tN = 0; tN < 2; tN++)
          for (let ON, VN = this.stateSlot(NN, tN ? 2 : 1);; VN += 3) {
            if (65535 == (ON = eN[VN])) {
              if (1 != eN[VN + 1]) {
                if (2 == eN[VN + 1]) return sN(eN, VN + 2);
                break
              }
              ON = eN[VN = sN(eN, VN + 2)]
            }
            if (ON == nN || 0 == ON) return sN(eN, VN + 1)
          }
        return 0
      }
      stateSlot(NN, nN) {
        return this.states[6 * NN + nN]
      }
      stateFlag(NN, nN) {
        return (this.stateSlot(NN, 0) & nN) > 0
      }
      validAction(NN, nN) {
        return !!this.allActions(NN, (NN => NN == nN || null))
      }
      allActions(NN, nN) {
        let eN = this.stateSlot(NN, 4),
          tN = eN ? nN(eN) : void 0;
        for (let ON = this.stateSlot(NN, 1); null == tN; ON += 3) {
          if (65535 == this.data[ON]) {
            if (1 != this.data[ON + 1]) break;
            ON = sN(this.data, ON + 2)
          }
          tN = nN(sN(this.data, ON + 1))
        }
        return tN
      }
      nextStates(NN) {
        let nN = [];
        for (let eN = this.stateSlot(NN, 1);; eN += 3) {
          if (65535 == this.data[eN]) {
            if (1 != this.data[eN + 1]) break;
            eN = sN(this.data, eN + 2)
          }
          if (0 == (1 & this.data[eN + 2])) {
            let NN = this.data[eN + 1];
            nN.some(((nN, eN) => 1 & eN && nN == NN)) || nN.push(this.data[eN], NN)
          }
        }
        return nN
      }
      configure(NN) {
        let nN = Object.assign(Object.create(GN.prototype), this);
        if (NN.props && (nN.nodeSet = this.nodeSet.extend(...NN.props)), NN.top) {
          let eN = this.topRules[NN.top];
          if (!eN) throw new RangeError(`Invalid top rule name ${NN.top}`);
          nN.top = eN
        }
        return NN.tokenizers && (nN.tokenizers = this.tokenizers.map((nN => {
          let eN = NN.tokenizers.find((NN => NN.from == nN));
          return eN ? eN.to : nN
        }))), NN.specializers && (nN.specializers = this.specializers.slice(), nN.specializerSpecs = this.specializerSpecs.map(((eN, tN) => {
          let ON = NN.specializers.find((NN => NN.from == eN.external));
          if (!ON) return eN;
          let VN = Object.assign(Object.assign({}, eN), {
            external: ON.to
          });
          return nN.specializers[tN] = cN(VN), VN
        }))), NN.contextTracker && (nN.context = NN.contextTracker), NN.dialect && (nN.dialect = this.parseDialect(NN.dialect)), null != NN.strict && (nN.strict = NN.strict), NN.wrap && (nN.wrappers = nN.wrappers.concat(NN.wrap)), null != NN.bufferLength && (nN.bufferLength = NN.bufferLength), nN
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(NN) {
        return this.termNames ? this.termNames[NN] : String(NN <= this.maxNode && this.nodeSet.types[NN].name || NN)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(NN) {
        let nN = this.dynamicPrecedences;
        return null == nN ? 0 : nN[NN] || 0
      }
      parseDialect(NN) {
        let nN = Object.keys(this.dialects),
          eN = nN.map((() => !1));
        if (NN)
          for (let ON of NN.split(" ")) {
            let NN = nN.indexOf(ON);
            NN >= 0 && (eN[NN] = !0)
          }
        let tN = null;
        for (let ON = 0; ON < nN.length; ON++)
          if (!eN[ON])
            for (let NN, eN = this.dialects[nN[ON]]; 65535 != (NN = this.data[eN++]);)(tN || (tN = new Uint8Array(this.maxTerm + 1)))[NN] = 1;
        return new ZN(NN, eN, tN)
      }
      static deserialize(NN) {
        return new GN(NN)
      }
    }

    function sN(NN, nN) {
      return NN[nN] | NN[nN + 1] << 16
    }

    function cN(NN) {
      if (NN.external) {
        let nN = NN.extend ? 1 : 0;
        return (eN, tN) => NN.external(eN, tN) << 1 | nN
      }
      return NN.get
    }
    var oN = eN(57447);
    const yN = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      CN = new class {
        constructor(NN) {
          this.start = NN.start, this.shift = NN.shift || bN, this.reduce = NN.reduce || bN, this.reuse = NN.reuse || bN, this.hash = NN.hash || (() => 0), this.strict = !1 !== NN.strict
        }
      }({
        start: !1,
        shift: (NN, nN) => 5 == nN || 6 == nN || 320 == nN ? NN : 321 == nN,
        strict: !1
      }),
      MN = new BN(((NN, nN) => {
        let {
          next: eN
        } = NN;
        (125 == eN || -1 == eN || nN.context) && NN.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      DN = new BN(((NN, nN) => {
        let eN, {
          next: tN
        } = NN;
        yN.indexOf(tN) > -1 || (47 != tN || 47 != (eN = NN.peek(1)) && 42 != eN) && (125 == tN || 59 == tN || -1 == tN || nN.context || NN.acceptToken(316))
      }), {
        contextual: !0
      }),
      pN = new BN(((NN, nN) => {
        91 != NN.next || nN.context || NN.acceptToken(317)
      }), {
        contextual: !0
      }),
      vN = new BN(((NN, nN) => {
        let {
          next: eN
        } = NN;
        if (43 == eN || 45 == eN) {
          if (NN.advance(), eN == NN.next) {
            NN.advance();
            let eN = !nN.context && nN.canShift(1);
            NN.acceptToken(eN ? 1 : 2)
          }
        } else 63 == eN && 46 == NN.peek(1) && (NN.advance(), NN.advance(), (NN.next < 48 || NN.next > 57) && NN.acceptToken(3))
      }), {
        contextual: !0
      });

    function IN(NN, nN) {
      return NN >= 65 && NN <= 90 || NN >= 97 && NN <= 122 || 95 == NN || NN >= 192 || !nN && NN >= 48 && NN <= 57
    }
    const SN = new BN(((NN, nN) => {
        if (60 != NN.next || !nN.dialectEnabled(0)) return;
        if (NN.advance(), 47 == NN.next) return;
        let eN = 0;
        for (; yN.indexOf(NN.next) > -1;) NN.advance(), eN++;
        if (IN(NN.next, !0)) {
          for (NN.advance(), eN++; IN(NN.next, !1);) NN.advance(), eN++;
          for (; yN.indexOf(NN.next) > -1;) NN.advance(), eN++;
          if (44 == NN.next) return;
          for (let nN = 0;; nN++) {
            if (7 == nN) {
              if (!IN(NN.next, !0)) return;
              break
            }
            if (NN.next != "extends".charCodeAt(nN)) break;
            NN.advance(), eN++
          }
        }
        NN.acceptToken(4, -eN)
      })),
      kN = (0, oN.f)({
        "get set async static": oN.m.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": oN.m.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": oN.m.operatorKeyword,
        "let var const using function class extends": oN.m.definitionKeyword,
        "import export from": oN.m.moduleKeyword,
        "with debugger new": oN.m.keyword,
        TemplateString: oN.m.special(oN.m.string),
        super: oN.m.atom,
        BooleanLiteral: oN.m.bool,
        this: oN.m.self,
        null: oN.m.null,
        Star: oN.m.modifier,
        VariableName: oN.m.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": oN.m.function(oN.m.variableName),
        VariableDefinition: oN.m.definition(oN.m.variableName),
        Label: oN.m.labelName,
        PropertyName: oN.m.propertyName,
        PrivatePropertyName: oN.m.special(oN.m.propertyName),
        "CallExpression/MemberExpression/PropertyName": oN.m.function(oN.m.propertyName),
        "FunctionDeclaration/VariableDefinition": oN.m.function(oN.m.definition(oN.m.variableName)),
        "ClassDeclaration/VariableDefinition": oN.m.definition(oN.m.className),
        "NewExpression/VariableName": oN.m.className,
        PropertyDefinition: oN.m.definition(oN.m.propertyName),
        PrivatePropertyDefinition: oN.m.definition(oN.m.special(oN.m.propertyName)),
        UpdateOp: oN.m.updateOperator,
        "LineComment Hashbang": oN.m.lineComment,
        BlockComment: oN.m.blockComment,
        Number: oN.m.number,
        String: oN.m.string,
        Escape: oN.m.escape,
        ArithOp: oN.m.arithmeticOperator,
        LogicOp: oN.m.logicOperator,
        BitOp: oN.m.bitwiseOperator,
        CompareOp: oN.m.compareOperator,
        RegExp: oN.m.regexp,
        Equals: oN.m.definitionOperator,
        Arrow: oN.m.function(oN.m.punctuation),
        ": Spread": oN.m.punctuation,
        "( )": oN.m.paren,
        "[ ]": oN.m.squareBracket,
        "{ }": oN.m.brace,
        "InterpolationStart InterpolationEnd": oN.m.special(oN.m.brace),
        ".": oN.m.derefOperator,
        ", ;": oN.m.separator,
        "@": oN.m.meta,
        TypeName: oN.m.typeName,
        TypeDefinition: oN.m.definition(oN.m.typeName),
        "type enum interface implements namespace module declare": oN.m.definitionKeyword,
        "abstract global Privacy readonly override": oN.m.modifier,
        "is keyof unique infer asserts": oN.m.operatorKeyword,
        JSXAttributeValue: oN.m.attributeValue,
        JSXText: oN.m.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": oN.m.angleBracket,
        "JSXIdentifier JSXNameSpacedName": oN.m.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": oN.m.attributeName,
        "JSXBuiltin/JSXIdentifier": oN.m.standard(oN.m.tagName)
      }),
      UN = {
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
      QN = {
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
      lN = {
        __proto__: null,
        "<": 193
      },
      xN = GN.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: CN,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [kN],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [DN, pN, vN, SN, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, MN, new LN("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new LN("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: NN => UN[NN] || -1
        }, {
          term: 343,
          get: NN => QN[NN] || -1
        }, {
          term: 95,
          get: NN => lN[NN] || -1
        }],
        tokenPrec: 15201
      });
    var aN = eN(57439),
      PN = eN(57415),
      EN = eN(57419),
      mN = eN(57406);
    const WN = [(0, mN.s)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, mN.s)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, mN.s)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, mN.s)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, mN.s)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, mN.s)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, mN.s)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, mN.s)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, mN.s)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, mN.s)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, mN.s)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      zN = WN.concat([(0, mN.s)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, mN.s)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, mN.s)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      qN = new tN.r,
      AN = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function Nn(NN) {
      return (nN, eN) => {
        let tN = nN.node.getChild("VariableDefinition");
        return tN && eN(tN, NN), !0
      }
    }
    const nn = ["FunctionDeclaration"],
      en = {
        FunctionDeclaration: Nn("function"),
        ClassDeclaration: Nn("class"),
        ClassExpression: () => !0,
        EnumDeclaration: Nn("constant"),
        TypeAliasDeclaration: Nn("type"),
        NamespaceDeclaration: Nn("namespace"),
        VariableDefinition(NN, nN) {
          NN.matchContext(nn) || nN(NN, "variable")
        },
        TypeDefinition(NN, nN) {
          nN(NN, "type")
        },
        __proto__: null
      };

    function tn(NN, nN) {
      let eN = qN.get(nN);
      if (eN) return eN;
      let ON = [],
        VN = !0;

      function uN(nN, eN) {
        let tN = NN.sliceString(nN.from, nN.to);
        ON.push({
          label: tN,
          type: eN
        })
      }
      return nN.cursor(tN.h.IncludeAnonymous).iterate((nN => {
        if (VN) VN = !1;
        else if (nN.name) {
          let NN = en[nN.name];
          if (NN && NN(nN, uN) || AN.has(nN.name)) return !1
        } else if (nN.to - nN.from > 8192) {
          for (let eN of tn(NN, nN.node)) ON.push(eN);
          return !1
        }
      })), qN.set(nN, ON), ON
    }
    const On = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      Vn = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function un(NN) {
      let nN = (0, aN.qb)(NN.state).resolveInner(NN.pos, -1);
      if (Vn.indexOf(nN.name) > -1) return null;
      let eN = "VariableName" == nN.name || nN.to - nN.from < 20 && On.test(NN.state.sliceDoc(nN.from, nN.to));
      if (!eN && !NN.explicit) return null;
      let tN = [];
      for (let ON = nN; ON; ON = ON.parent) AN.has(ON.name) && (tN = tN.concat(tn(NN.state.doc, ON)));
      return {
        options: tN,
        from: eN ? nN.from : NN.pos,
        validFor: On
      }
    }
    const Kn = aN.k.define({
        name: "javascript",
        parser: xN.configure({
          props: [aN.ab.add({
            IfStatement: (0, aN.q)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, aN.q)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: aN.D,
            SwitchBody: NN => {
              let nN = NN.textAfter,
                eN = /^\s*\}/.test(nN),
                tN = /^\s*(case|default)\b/.test(nN);
              return NN.baseIndent + (eN ? 0 : tN ? 1 : 2) * NN.unit
            },
            Block: (0, aN.z)({
              closing: "}"
            }),
            ArrowFunction: NN => NN.baseIndent + NN.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, aN.q)({
              except: /^\s*{/
            }),
            JSXElement(NN) {
              let nN = /^\s*<\//.test(NN.textAfter);
              return NN.lineIndent(NN.node.from) + (nN ? 0 : NN.unit)
            },
            JSXEscape(NN) {
              let nN = /\s*\}/.test(NN.textAfter);
              return NN.lineIndent(NN.node.from) + (nN ? 0 : NN.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": NN => NN.column(NN.node.from) + NN.unit
          }), aN.R.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": aN.J,
            BlockComment: NN => ({
              from: NN.from + 2,
              to: NN.to - 2
            }),
            JSXElement(NN) {
              let nN = NN.firstChild;
              if (!nN || "JSXSelfClosingTag" == nN.name) return null;
              let eN = NN.lastChild;
              return {
                from: nN.to,
                to: eN.type.isError ? NN.to : eN.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(NN) {
              var nN;
              let eN = null === (nN = NN.firstChild) || void 0 === nN ? void 0 : nN.nextSibling,
                tN = NN.lastChild;
              return !eN || eN.type.isError ? null : {
                from: eN.to,
                to: tN.type.isError ? NN.to : tN.from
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
      Hn = {
        test: NN => /^JSX/.test(NN.name),
        facet: (0, aN.x)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      Fn = Kn.configure({
        dialect: "ts"
      }, "typescript"),
      fn = Kn.configure({
        dialect: "jsx",
        props: [aN.mb.add((NN => NN.isTop ? [Hn] : void 0))]
      }),
      rn = Kn.configure({
        dialect: "jsx ts",
        props: [aN.mb.add((NN => NN.isTop ? [Hn] : void 0))]
      }, "typescript");
    let dn = NN => ({
      label: NN,
      type: "keyword"
    });
    const Ln = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(dn),
      Bn = Ln.concat(["declare", "implements", "private", "protected", "public"].map(dn));

    function jn() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        nN = NN.jsx ? NN.typescript ? rn : fn : NN.typescript ? Fn : Kn,
        eN = NN.typescript ? zN.concat(Bn) : WN.concat(Ln);
      return new aN.o(nN, [Kn.data.of({
        autocomplete: (0, mN.p)(Vn, (0, mN.l)(eN))
      }), Kn.data.of({
        autocomplete: un
      }), NN.jsx ? Rn : []])
    }

    function Tn(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NN.length;
      for (let tN = null === nN || void 0 === nN ? void 0 : nN.firstChild; tN; tN = tN.nextSibling)
        if ("JSXIdentifier" == tN.name || "JSXBuiltin" == tN.name || "JSXNamespacedName" == tN.name || "JSXMemberExpression" == tN.name) return NN.sliceString(tN.from, Math.min(tN.to, eN));
      return ""
    }
    const hn = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Rn = EN.k.inputHandler.of(((NN, nN, eN, tN, ON) => {
        if ((hn ? NN.composing : NN.compositionStarted) || NN.state.readOnly || nN != eN || ">" != tN && "/" != tN || !Kn.isActiveAt(NN.state, nN, -1)) return !1;
        let VN = ON(),
          {
            state: uN
          } = VN,
          KN = uN.changeByRange((NN => {
            var nN;
            let eN, {
                head: ON
              } = NN,
              VN = (0, aN.qb)(uN).resolveInner(ON - 1, -1);
            if ("JSXStartTag" == VN.name && (VN = VN.parent), uN.doc.sliceString(ON - 1, ON) != tN || "JSXAttributeValue" == VN.name && VN.to > ON);
            else {
              if (">" == tN && "JSXFragmentTag" == VN.name) return {
                range: NN,
                changes: {
                  from: ON,
                  insert: "</>"
                }
              };
              if ("/" == tN && "JSXStartCloseTag" == VN.name) {
                let NN = VN.parent,
                  tN = NN.parent;
                if (tN && NN.from == ON - 2 && ((eN = Tn(uN.doc, tN.firstChild, ON)) || "JSXFragmentTag" == (null === (nN = tN.firstChild) || void 0 === nN ? void 0 : nN.name))) {
                  let NN = `${eN}>`;
                  return {
                    range: PN.o.cursor(ON + NN.length, -1),
                    changes: {
                      from: ON,
                      insert: NN
                    }
                  }
                }
              } else if (">" == tN) {
                let nN = function(NN) {
                  for (;;) {
                    if ("JSXOpenTag" == NN.name || "JSXSelfClosingTag" == NN.name || "JSXFragmentTag" == NN.name) return NN;
                    if ("JSXEscape" == NN.name || !NN.parent) return null;
                    NN = NN.parent
                  }
                }(VN);
                if (nN && "JSXOpenTag" == nN.name && !/^\/?>|^<\//.test(uN.doc.sliceString(ON, ON + 2)) && (eN = Tn(uN.doc, nN, ON))) return {
                  range: NN,
                  changes: {
                    from: ON,
                    insert: `</${eN}>`
                  }
                }
              }
            }
            return {
              range: NN
            }
          }));
        return !KN.changes.empty && (NN.dispatch([VN, uN.update(KN, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  57439: (NN, nN, eN) => {
    eN.d(nN, {
      D: () => lN,
      G: () => Rn,
      J: () => WN,
      N: () => Fn,
      R: () => mN,
      V: () => hN,
      X: () => oN,
      Z: () => CN,
      ab: () => DN,
      cb: () => PN,
      d: () => Yn,
      db: () => yN,
      eb: () => cN,
      h: () => MN,
      ib: () => an,
      k: () => BN,
      mb: () => rN,
      o: () => GN,
      ob: () => Zn,
      p: () => kn,
      pb: () => TN,
      q: () => xN,
      qb: () => jN,
      t: () => sn,
      x: () => fN,
      z: () => UN
    });
    var tN, ON = eN(57441),
      VN = eN(57415),
      uN = eN(57419),
      KN = eN(57447),
      HN = eN(57422);
    const FN = new ON.i;

    function fN(NN) {
      return VN.r.define({
        combine: NN ? nN => nN.concat(NN) : void 0
      })
    }
    const rN = new ON.i;
    class dN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = NN, this.name = tN, VN.p.prototype.hasOwnProperty("tree") || Object.defineProperty(VN.p.prototype, "tree", {
          get() {
            return jN(this)
          }
        }), this.parser = nN, this.extension = [bN.of(this), VN.p.languageData.of(((NN, nN, eN) => {
          let tN = LN(NN, nN, eN),
            ON = tN.type.prop(FN);
          if (!ON) return [];
          let VN = NN.facet(ON),
            uN = tN.type.prop(rN);
          if (uN) {
            let ON = tN.resolve(nN - tN.from, eN);
            for (let nN of uN)
              if (nN.test(ON, NN)) {
                let eN = NN.facet(nN.facet);
                return "replace" == nN.type ? eN : eN.concat(VN)
              }
          }
          return VN
        }))].concat(eN)
      }
      isActiveAt(NN, nN) {
        return LN(NN, nN, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(FN) == this.data
      }
      findRegions(NN) {
        let nN = NN.facet(bN);
        if ((null === nN || void 0 === nN ? void 0 : nN.data) == this.data) return [{
          from: 0,
          to: NN.doc.length
        }];
        if (!nN || !nN.allowsNesting) return [];
        let eN = [],
          tN = (NN, nN) => {
            if (NN.prop(FN) == this.data) return void eN.push({
              from: nN,
              to: nN + NN.length
            });
            let VN = NN.prop(ON.i.mounted);
            if (VN) {
              if (VN.tree.prop(FN) == this.data) {
                if (VN.overlay)
                  for (let NN of VN.overlay) eN.push({
                    from: NN.from + nN,
                    to: NN.to + nN
                  });
                else eN.push({
                  from: nN,
                  to: nN + NN.length
                });
                return
              }
              if (VN.overlay) {
                let NN = eN.length;
                if (tN(VN.tree, VN.overlay[0].from + nN), eN.length > NN) return
              }
            }
            for (let eN = 0; eN < NN.children.length; eN++) {
              let VN = NN.children[eN];
              VN instanceof ON.z && tN(VN, NN.positions[eN] + nN)
            }
          };
        return tN(jN(NN), 0), eN
      }
      get allowsNesting() {
        return !0
      }
    }

    function LN(NN, nN, eN) {
      let tN = NN.facet(bN),
        VN = jN(NN).topNode;
      if (!tN || tN.allowsNesting)
        for (let uN = VN; uN; uN = uN.enter(nN, eN, ON.h.ExcludeBuffers | ON.h.EnterBracketed)) uN.type.isTop && (VN = uN);
      return VN
    }
    dN.setState = VN.L.define();
    class BN extends dN {
      constructor(NN, nN, eN) {
        super(NN, nN, [], eN), this.parser = nN
      }
      static define(NN) {
        let nN = fN(NN.languageData);
        return new BN(nN, NN.parser.configure({
          props: [FN.add((NN => NN.isTop ? nN : void 0))]
        }), NN.name)
      }
      configure(NN, nN) {
        return new BN(this.data, this.parser.configure(NN), nN || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function jN(NN) {
      let nN = NN.field(dN.state, !1);
      return nN ? nN.tree : ON.z.empty
    }

    function TN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN.doc.length;
      var eN;
      return (null === (eN = NN.field(dN.state, !1)) || void 0 === eN ? void 0 : eN.context.isDone(nN)) || !1
    }

    function hN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN.viewport.to,
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        tN = function(NN, nN) {
          let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var tN;
          let ON = null === (tN = NN.field(dN.state, !1)) || void 0 === tN ? void 0 : tN.context;
          if (!ON) return null;
          let VN = ON.viewport;
          ON.updateViewport({
            from: 0,
            to: nN
          });
          let uN = ON.isDone(nN) || ON.work(eN, nN) ? ON.tree : null;
          return ON.updateViewport(VN), uN
        }(NN.state, nN, eN);
      return tN != jN(NN.state) && NN.dispatch({}), !!tN
    }
    class RN {
      constructor(NN) {
        this.doc = NN, this.cursorPos = 0, this.string = "", this.cursor = NN.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(NN) {
        return this.string = this.cursor.next(NN - this.cursorPos).value, this.cursorPos = NN + this.string.length, this.cursorPos - this.string.length
      }
      chunk(NN) {
        return this.syncTo(NN), this.string
      }
      get lineChunks() {
        return !0
      }
      read(NN, nN) {
        let eN = this.cursorPos - this.string.length;
        return NN < eN || nN >= this.cursorPos ? this.doc.sliceString(NN, nN) : this.string.slice(NN - eN, nN - eN)
      }
    }
    let XN = null;
    class YN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          tN = arguments.length > 3 ? arguments[3] : void 0,
          ON = arguments.length > 4 ? arguments[4] : void 0,
          VN = arguments.length > 5 ? arguments[5] : void 0,
          uN = arguments.length > 6 ? arguments[6] : void 0,
          KN = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = NN, this.state = nN, this.fragments = eN, this.tree = tN, this.treeLen = ON, this.viewport = VN, this.skipped = uN, this.scheduleOn = KN, this.parse = null, this.tempSkipped = []
      }
      static create(NN, nN, eN) {
        return new YN(NN, nN, [], ON.z.empty, 0, eN, [], null)
      }
      startParse() {
        return this.parser.startParse(new RN(this.state.doc), this.fragments)
      }
      work(NN, nN) {
        return null != nN && nN >= this.state.doc.length && (nN = void 0), this.tree != ON.z.empty && this.isDone(null !== nN && void 0 !== nN ? nN : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var eN;
          if ("number" == typeof NN) {
            let nN = Date.now() + NN;
            NN = () => Date.now() > nN
          }
          for (this.parse || (this.parse = this.startParse()), null != nN && (null == this.parse.stoppedAt || this.parse.stoppedAt > nN) && nN < this.state.doc.length && this.parse.stopAt(nN);;) {
            let tN = this.parse.advance();
            if (tN) {
              if (this.fragments = this.withoutTempSkipped(ON.y.addTree(tN, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (eN = this.parse.stoppedAt) && void 0 !== eN ? eN : this.state.doc.length, this.tree = tN, this.parse = null, !(this.treeLen < (null !== nN && void 0 !== nN ? nN : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (NN()) return !1
          }
        }))
      }
      takeTree() {
        let NN, nN;
        this.parse && (NN = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > NN) && this.parse.stopAt(NN), this.withContext((() => {
          for (; !(nN = this.parse.advance()););
        })), this.treeLen = NN, this.tree = nN, this.fragments = this.withoutTempSkipped(ON.y.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(NN) {
        let nN = XN;
        XN = this;
        try {
          return NN()
        } finally {
          XN = nN
        }
      }
      withoutTempSkipped(NN) {
        for (let nN; nN = this.tempSkipped.pop();) NN = gN(NN, nN.from, nN.to);
        return NN
      }
      changes(NN, nN) {
        let {
          fragments: eN,
          tree: tN,
          treeLen: VN,
          viewport: uN,
          skipped: KN
        } = this;
        if (this.takeTree(), !NN.empty) {
          let nN = [];
          if (NN.iterChangedRanges(((NN, eN, tN, ON) => nN.push({
              fromA: NN,
              toA: eN,
              fromB: tN,
              toB: ON
            }))), eN = ON.y.applyChanges(eN, nN), tN = ON.z.empty, VN = 0, uN = {
              from: NN.mapPos(uN.from, -1),
              to: NN.mapPos(uN.to, 1)
            }, this.skipped.length) {
            KN = [];
            for (let nN of this.skipped) {
              let eN = NN.mapPos(nN.from, 1),
                tN = NN.mapPos(nN.to, -1);
              eN < tN && KN.push({
                from: eN,
                to: tN
              })
            }
          }
        }
        return new YN(this.parser, nN, eN, tN, VN, uN, KN, this.scheduleOn)
      }
      updateViewport(NN) {
        if (this.viewport.from == NN.from && this.viewport.to == NN.to) return !1;
        this.viewport = NN;
        let nN = this.skipped.length;
        for (let eN = 0; eN < this.skipped.length; eN++) {
          let {
            from: nN,
            to: tN
          } = this.skipped[eN];
          nN < NN.to && tN > NN.from && (this.fragments = gN(this.fragments, nN, tN), this.skipped.splice(eN--, 1))
        }
        return !(this.skipped.length >= nN) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(NN, nN) {
        this.skipped.push({
          from: NN,
          to: nN
        })
      }
      static getSkippingParser(NN) {
        return new class extends ON.v {
          createParse(nN, eN, tN) {
            let VN = tN[0].from,
              uN = tN[tN.length - 1].to;
            return {
              parsedPos: VN,
              advance() {
                let nN = XN;
                if (nN) {
                  for (let NN of tN) nN.tempSkipped.push(NN);
                  NN && (nN.scheduleOn = nN.scheduleOn ? Promise.all([nN.scheduleOn, NN]) : NN)
                }
                return this.parsedPos = uN, new ON.z(ON.n.none, [], [], uN - VN)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(NN) {
        NN = Math.min(NN, this.state.doc.length);
        let nN = this.fragments;
        return this.treeLen >= NN && nN.length && 0 == nN[0].from && nN[0].to >= NN
      }
      static get() {
        return XN
      }
    }

    function gN(NN, nN, eN) {
      return ON.y.applyChanges(NN, [{
        fromA: nN,
        toA: eN,
        fromB: nN,
        toB: eN
      }])
    }
    class JN {
      constructor(NN) {
        this.context = NN, this.tree = NN.tree
      }
      apply(NN) {
        if (!NN.docChanged && this.tree == this.context.tree) return this;
        let nN = this.context.changes(NN.changes, NN.state),
          eN = this.context.treeLen == NN.startState.doc.length ? void 0 : Math.max(NN.changes.mapPos(this.context.treeLen), nN.viewport.to);
        return nN.work(20, eN) || nN.takeTree(), new JN(nN)
      }
      static init(NN) {
        let nN = Math.min(3e3, NN.doc.length),
          eN = YN.create(NN.facet(bN).parser, NN, {
            from: 0,
            to: nN
          });
        return eN.work(20, nN) || eN.takeTree(), new JN(eN)
      }
    }
    dN.state = VN.O.define({
      create: JN.init,
      update(NN, nN) {
        for (let eN of nN.effects)
          if (eN.is(dN.setState)) return eN.value;
        return nN.startState.facet(bN) != nN.state.facet(bN) ? JN.init(nN.state) : NN.apply(nN)
      }
    });
    let iN = NN => {
      let nN = setTimeout((() => NN()), 500);
      return () => clearTimeout(nN)
    };
    "undefined" != typeof requestIdleCallback && (iN = NN => {
      let nN = -1,
        eN = setTimeout((() => {
          nN = requestIdleCallback(NN, {
            timeout: 400
          })
        }), 100);
      return () => nN < 0 ? clearTimeout(eN) : cancelIdleCallback(nN)
    });
    const wN = "undefined" != typeof navigator && (null === (tN = navigator.scheduling) || void 0 === tN ? void 0 : tN.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      ZN = uN.p.fromClass(class {
        constructor(NN) {
          this.view = NN, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(NN) {
          let nN = this.view.state.field(dN.state).context;
          (nN.updateViewport(NN.view.viewport) || this.view.viewport.to > nN.treeLen) && this.scheduleWork(), (NN.docChanged || NN.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(nN)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: NN
          } = this.view, nN = NN.field(dN.state);
          nN.tree == nN.context.tree && nN.context.isDone(NN.doc.length) || (this.working = iN(this.work))
        }
        work(NN) {
          this.working = null;
          let nN = Date.now();
          if (this.chunkEnd < nN && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = nN + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: eN,
            viewport: {
              to: tN
            }
          } = this.view, ON = eN.field(dN.state);
          if (ON.tree == ON.context.tree && ON.context.isDone(tN + 1e5)) return;
          let VN = Date.now() + Math.min(this.chunkBudget, 100, NN && !wN ? Math.max(25, NN.timeRemaining() - 5) : 1e9),
            uN = ON.context.treeLen < tN && eN.doc.length > tN + 1e3,
            KN = ON.context.work((() => wN && wN() || Date.now() > VN), tN + (uN ? 0 : 1e5));
          this.chunkBudget -= Date.now() - nN, (KN || this.chunkBudget <= 0) && (ON.context.takeTree(), this.view.dispatch({
            effects: dN.setState.of(new JN(ON.context))
          })), this.chunkBudget > 0 && (!KN || uN) && this.scheduleWork(), this.checkAsyncSchedule(ON.context)
        }
        checkAsyncSchedule(NN) {
          NN.scheduleOn && (this.workScheduled++, NN.scheduleOn.then((() => this.scheduleWork())).catch((NN => (0, uN.W)(this.view.state, NN))).then((() => this.workScheduled--)), NN.scheduleOn = null)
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
      bN = VN.r.define({
        combine: NN => NN.length ? NN[0] : null,
        enables: NN => [dN.state, ZN, uN.k.contentAttributes.compute([NN], (nN => {
          let eN = nN.facet(NN);
          return eN && eN.name ? {
            "data-language": eN.name
          } : {}
        }))]
      });
    class GN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = NN, this.support = nN, this.extension = [NN, nN]
      }
    }
    const sN = VN.r.define(),
      cN = VN.r.define({
        combine: NN => {
          if (!NN.length) return "  ";
          let nN = NN[0];
          if (!nN || /\S/.test(nN) || Array.from(nN).some((NN => NN != nN[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(NN[0]));
          return nN
        }
      });

    function oN(NN) {
      let nN = NN.facet(cN);
      return 9 == nN.charCodeAt(0) ? NN.tabSize * nN.length : nN.length
    }

    function yN(NN, nN) {
      let eN = "",
        tN = NN.tabSize,
        ON = NN.facet(cN)[0];
      if ("\t" == ON) {
        for (; nN >= tN;) eN += "\t", nN -= tN;
        ON = " "
      }
      for (let VN = 0; VN < nN; VN++) eN += ON;
      return eN
    }

    function CN(NN, nN) {
      NN instanceof VN.p && (NN = new MN(NN));
      for (let tN of NN.state.facet(sN)) {
        let eN = tN(NN, nN);
        if (void 0 !== eN) return eN
      }
      let eN = jN(NN.state);
      return eN.length >= nN ? function(NN, nN, eN) {
        let tN = nN.resolveStack(eN),
          ON = nN.resolveInner(eN, -1).resolve(eN, 0).enterUnfinishedNodesBefore(eN);
        if (ON != tN.node) {
          let NN = [];
          for (let nN = ON; nN && !(nN.from < tN.node.from || nN.to > tN.node.to || nN.from == tN.node.from && nN.type == tN.node.type); nN = nN.parent) NN.push(nN);
          for (let nN = NN.length - 1; nN >= 0; nN--) tN = {
            node: NN[nN],
            next: tN
          }
        }
        return pN(tN, NN, eN)
      }(NN, eN, nN) : null
    }
    class MN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = NN, this.options = nN, this.unit = oN(NN)
      }
      lineAt(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eN = this.state.doc.lineAt(NN),
          {
            simulateBreak: tN,
            simulateDoubleBreak: ON
          } = this.options;
        return null != tN && tN >= eN.from && tN <= eN.to ? ON && tN == NN ? {
          text: "",
          from: NN
        } : (nN < 0 ? tN < NN : tN <= NN) ? {
          text: eN.text.slice(tN - eN.from),
          from: tN
        } : {
          text: eN.text.slice(0, tN - eN.from),
          from: eN.from
        } : eN
      }
      textAfterPos(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && NN == this.options.simulateBreak) return "";
        let {
          text: eN,
          from: tN
        } = this.lineAt(NN, nN);
        return eN.slice(NN - tN, Math.min(eN.length, NN + 100 - tN))
      }
      column(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: eN,
            from: tN
          } = this.lineAt(NN, nN),
          ON = this.countColumn(eN, NN - tN),
          VN = this.options.overrideIndentation ? this.options.overrideIndentation(tN) : -1;
        return VN > -1 && (ON += VN - this.countColumn(eN, eN.search(/\S|$/))), ON
      }
      countColumn(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN.length;
        return (0, VN.cb)(NN, this.state.tabSize, nN)
      }
      lineIndent(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: eN,
            from: tN
          } = this.lineAt(NN, nN),
          ON = this.options.overrideIndentation;
        if (ON) {
          let NN = ON(tN);
          if (NN > -1) return NN
        }
        return this.countColumn(eN, eN.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const DN = new ON.i;

    function pN(NN, nN, eN) {
      for (let tN = NN; tN; tN = tN.next) {
        let NN = vN(tN.node);
        if (NN) return NN(SN.create(nN, eN, tN))
      }
      return 0
    }

    function vN(NN) {
      let nN = NN.type.prop(DN);
      if (nN) return nN;
      let eN, tN = NN.firstChild;
      if (tN && (eN = tN.type.prop(ON.i.closedBy))) {
        let nN = NN.lastChild,
          tN = nN && eN.indexOf(nN.name) > -1;
        return NN => QN(NN, !0, 1, void 0, tN && ! function(NN) {
          return NN.pos == NN.options.simulateBreak && NN.options.simulateDoubleBreak
        }(NN) ? nN.from : void 0)
      }
      return null == NN.parent ? IN : null
    }

    function IN() {
      return 0
    }
    class SN extends MN {
      constructor(NN, nN, eN) {
        super(NN.state, NN.options), this.base = NN, this.pos = nN, this.context = eN
      }
      get node() {
        return this.context.node
      }
      static create(NN, nN, eN) {
        return new SN(NN, nN, eN)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(NN) {
        let nN = this.state.doc.lineAt(NN.from);
        for (;;) {
          let eN = NN.resolve(nN.from);
          for (; eN.parent && eN.parent.from == eN.from;) eN = eN.parent;
          if (kN(eN, NN)) break;
          nN = this.state.doc.lineAt(eN.from)
        }
        return this.lineIndent(nN.from)
      }
      continue () {
        return pN(this.context.next, this.base, this.pos)
      }
    }

    function kN(NN, nN) {
      for (let eN = nN; eN; eN = eN.parent)
        if (NN == eN) return !0;
      return !1
    }

    function UN(NN) {
      let {
        closing: nN,
        align: eN = !0,
        units: tN = 1
      } = NN;
      return NN => QN(NN, eN, tN, nN)
    }

    function QN(NN, nN, eN, tN, ON) {
      let VN = NN.textAfter,
        uN = VN.match(/^\s*/)[0].length,
        KN = tN && VN.slice(uN, uN + tN.length) == tN || ON == NN.pos + uN,
        HN = nN ? function(NN) {
          let nN = NN.node,
            eN = nN.childAfter(nN.from),
            tN = nN.lastChild;
          if (!eN) return null;
          let ON = NN.options.simulateBreak,
            VN = NN.state.doc.lineAt(eN.from),
            uN = null == ON || ON <= VN.from ? VN.to : Math.min(VN.to, ON);
          for (let KN = eN.to;;) {
            let NN = nN.childAfter(KN);
            if (!NN || NN == tN) return null;
            if (!NN.type.isSkipped) {
              if (NN.from >= uN) return null;
              let nN = /^ */.exec(VN.text.slice(eN.to - VN.from))[0].length;
              return {
                from: eN.from,
                to: eN.to + nN
              }
            }
            KN = NN.to
          }
        }(NN) : null;
      return HN ? KN ? NN.column(HN.from) : NN.column(HN.to) : NN.baseIndent + (KN ? 0 : NN.unit * eN)
    }
    const lN = NN => NN.baseIndent;

    function xN() {
      let {
        except: NN,
        units: nN = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return eN => {
        let tN = NN && NN.test(eN.textAfter);
        return eN.baseIndent + (tN ? 0 : nN * eN.unit)
      }
    }
    const aN = 200;

    function PN() {
      return VN.p.transactionFilter.of((NN => {
        if (!NN.docChanged || !NN.isUserEvent("input.type") && !NN.isUserEvent("input.complete")) return NN;
        let nN = NN.startState.languageDataAt("indentOnInput", NN.startState.selection.main.head);
        if (!nN.length) return NN;
        let eN = NN.newDoc,
          {
            head: tN
          } = NN.newSelection.main,
          ON = eN.lineAt(tN);
        if (tN > ON.from + aN) return NN;
        let VN = eN.sliceString(ON.from, tN);
        if (!nN.some((NN => NN.test(VN)))) return NN;
        let {
          state: uN
        } = NN, KN = -1, HN = [];
        for (let {
            head: FN
          }
          of uN.selection.bT) {
          let NN = uN.doc.lineAt(FN);
          if (NN.from == KN) continue;
          KN = NN.from;
          let nN = CN(uN, NN.from);
          if (null == nN) continue;
          let eN = /^\s*/.exec(NN.text)[0],
            tN = yN(uN, nN);
          eN != tN && HN.push({
            from: NN.from,
            to: NN.from + eN.length,
            insert: tN
          })
        }
        return HN.length ? [NN, {
          changes: HN,
          sequential: !0
        }] : NN
      }))
    }
    const EN = VN.r.define(),
      mN = new ON.i;

    function WN(NN) {
      let nN = NN.firstChild,
        eN = NN.lastChild;
      return nN && nN.to < eN.from ? {
        from: nN.to,
        to: eN.type.isError ? NN.to : eN.from
      } : null
    }

    function zN(NN) {
      let nN = NN.lastChild;
      return nN && nN.to == NN.to && nN.type.isError
    }

    function qN(NN, nN, eN) {
      for (let tN of NN.facet(EN)) {
        let ON = tN(NN, nN, eN);
        if (ON) return ON
      }
      return function(NN, nN, eN) {
        let tN = jN(NN);
        if (tN.length < eN) return null;
        let ON = null;
        for (let VN = tN.resolveStack(eN, 1); VN; VN = VN.next) {
          let uN = VN.node;
          if (uN.to <= eN || uN.from > eN) continue;
          if (ON && uN.from < nN) break;
          let KN = uN.type.prop(mN);
          if (KN && (uN.to < tN.length - 50 || tN.length == NN.doc.length || !zN(uN))) {
            let tN = KN(uN, NN);
            tN && tN.from <= eN && tN.from >= nN && tN.to > eN && (ON = tN)
          }
        }
        return ON
      }(NN, nN, eN)
    }

    function AN(NN, nN) {
      let eN = nN.mapPos(NN.from, 1),
        tN = nN.mapPos(NN.to, -1);
      return eN >= tN ? void 0 : {
        from: eN,
        to: tN
      }
    }
    const Nn = VN.L.define({
        map: AN
      }),
      nn = VN.L.define({
        map: AN
      });

    function en(NN) {
      let nN = [];
      for (let {
          head: eN
        }
        of NN.state.selection.bT) nN.some((NN => NN.from <= eN && NN.to >= eN)) || nN.push(NN.lineBlockAt(eN));
      return nN
    }
    const tn = VN.O.define({
      create: () => uN.c.none,
      update(NN, nN) {
        nN.isUserEvent("delete") && nN.changes.iterChangedRanges(((nN, eN) => NN = On(NN, nN, eN))), NN = NN.map(nN.changes);
        for (let eN of nN.effects)
          if (eN.is(Nn) && !un(NN, eN.value.from, eN.value.to)) {
            let {
              preparePlaceholder: tN
            } = nN.state.facet(rn), ON = tN ? uN.c.replace({
              widget: new jn(tN(nN.state, eN.value))
            }) : Bn;
            NN = NN.update({
              add: [ON.range(eN.value.from, eN.value.to)]
            })
          } else eN.is(nn) && (NN = NN.update({
            filter: (NN, nN) => eN.value.from != NN || eN.value.to != nN,
            filterFrom: eN.value.from,
            filterTo: eN.value.to
          }));
        return nN.selection && (NN = On(NN, nN.selection.main.head)), NN
      },
      provide: NN => uN.k.Yn.from(NN),
      toJSON(NN, nN) {
        let eN = [];
        return NN.between(0, nN.doc.length, ((NN, nN) => {
          eN.push(NN, nN)
        })), eN
      },
      fromJSON(NN) {
        if (!Array.isArray(NN) || NN.length % 2) throw new RangeError("Invalid JSON for fold state");
        let nN = [];
        for (let eN = 0; eN < NN.length;) {
          let tN = NN[eN++],
            ON = NN[eN++];
          if ("number" != typeof tN || "number" != typeof ON) throw new RangeError("Invalid JSON for fold state");
          nN.push(Bn.range(tN, ON))
        }
        return uN.c.set(nN, !0)
      }
    });

    function On(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nN,
        tN = !1;
      return NN.between(nN, eN, ((NN, ON) => {
        NN < eN && ON > nN && (tN = !0)
      })), tN ? NN.update({
        filterFrom: nN,
        filterTo: eN,
        filter: (NN, tN) => NN >= eN || tN <= nN
      }) : NN
    }

    function Vn(NN, nN, eN) {
      var tN;
      let ON = null;
      return null === (tN = NN.field(tn, !1)) || void 0 === tN || tN.between(nN, eN, ((NN, nN) => {
        (!ON || ON.from > NN) && (ON = {
          from: NN,
          to: nN
        })
      })), ON
    }

    function un(NN, nN, eN) {
      let tN = !1;
      return NN.between(nN, nN, ((NN, ON) => {
        NN == nN && ON == eN && (tN = !0)
      })), tN
    }

    function Kn(NN, nN) {
      return NN.field(tn, !1) ? nN : nN.concat(VN.L.appendConfig.of(dn()))
    }

    function Hn(NN, nN) {
      let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        tN = NN.state.doc.lineAt(nN.from).number,
        ON = NN.state.doc.lineAt(nN.to).number;
      return uN.k.announce.of(`${NN.state.phrase(eN?"Folded lines":"Unfolded lines")} ${tN} ${NN.state.phrase("to")} ${ON}.`)
    }
    const Fn = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: NN => {
          for (let nN of en(NN)) {
            let eN = qN(NN.state, nN.from, nN.to);
            if (eN) return NN.dispatch({
              effects: Kn(NN.state, [Nn.of(eN), Hn(NN, eN)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: NN => {
          if (!NN.state.field(tn, !1)) return !1;
          let nN = [];
          for (let eN of en(NN)) {
            let tN = Vn(NN.state, eN.from, eN.to);
            tN && nN.push(nn.of(tN), Hn(NN, tN, !1))
          }
          return nN.length && NN.dispatch({
            effects: nN
          }), nN.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: NN => {
          let {
            state: nN
          } = NN, eN = [];
          for (let tN = 0; tN < nN.doc.length;) {
            let ON = NN.lineBlockAt(tN),
              VN = qN(nN, ON.from, ON.to);
            VN && eN.push(Nn.of(VN)), tN = (VN ? NN.lineBlockAt(VN.to) : ON).to + 1
          }
          return eN.length && NN.dispatch({
            effects: Kn(NN.state, eN)
          }), !!eN.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: NN => {
          let nN = NN.state.field(tn, !1);
          if (!nN || !nN.size) return !1;
          let eN = [];
          return nN.between(0, NN.state.doc.length, ((NN, nN) => {
            eN.push(nn.of({
              from: NN,
              to: nN
            }))
          })), NN.dispatch({
            effects: eN
          }), !0
        }
      }],
      fn = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      rn = VN.r.define({
        combine: NN => (0, VN.bb)(NN, fn)
      });

    function dn(NN) {
      let nN = [tn, Xn];
      return NN && nN.push(rn.of(NN)), nN
    }

    function Ln(NN, nN) {
      let {
        state: eN
      } = NN, tN = eN.facet(rn), ON = nN => {
        let eN = NN.lineBlockAt(NN.posAtDOM(nN.target)),
          tN = Vn(NN.state, eN.from, eN.to);
        tN && NN.dispatch({
          effects: nn.of(tN)
        }), nN.preventDefault()
      };
      if (tN.placeholderDOM) return tN.placeholderDOM(NN, ON, nN);
      let VN = document.createElement("span");
      return VN.textContent = tN.placeholderText, VN.setAttribute("aria-label", eN.phrase("folded code")), VN.title = eN.phrase("unfold"), VN.className = "cm-foldPlaceholder", VN.onclick = ON, VN
    }
    const Bn = uN.c.replace({
      widget: new class extends uN.s {
        toDOM(NN) {
          return Ln(NN, null)
        }
      }
    });
    class jn extends uN.s {
      constructor(NN) {
        super(), this.value = NN
      }
      eq(NN) {
        return this.value == NN.value
      }
      toDOM(NN) {
        return Ln(NN, this.value)
      }
    }
    const Tn = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class hn extends uN.m {
      constructor(NN, nN) {
        super(), this.config = NN, this.open = nN
      }
      eq(NN) {
        return this.config == NN.config && this.open == NN.open
      }
      toDOM(NN) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let nN = document.createElement("span");
        return nN.textContent = this.open ? this.config.openText : this.config.closedText, nN.title = NN.state.phrase(this.open ? "Fold line" : "Unfold line"), nN
      }
    }

    function Rn() {
      let NN = {
          ...Tn,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        nN = new hn(NN, !0),
        eN = new hn(NN, !1),
        tN = uN.p.fromClass(class {
          constructor(NN) {
            this.from = NN.viewport.from, this.markers = this.buildMarkers(NN)
          }
          update(nN) {
            (nN.docChanged || nN.viewportChanged || nN.startState.facet(bN) != nN.state.facet(bN) || nN.startState.field(tn, !1) != nN.state.field(tn, !1) || jN(nN.startState) != jN(nN.state) || NN.foldingChanged(nN)) && (this.markers = this.buildMarkers(nN.view))
          }
          buildMarkers(NN) {
            let tN = new VN.C;
            for (let ON of NN.viewportLineBlocks) {
              let VN = Vn(NN.state, ON.from, ON.to) ? eN : qN(NN.state, ON.from, ON.to) ? nN : null;
              VN && tN.add(ON.from, ON.from, VN)
            }
            return tN.finish()
          }
        }),
        {
          domEventHandlers: ON
        } = NN;
      return [tN, (0, uN.C)({
        class: "cm-foldGutter",
        markers(NN) {
          var nN;
          return (null === (nN = NN.plugin(tN)) || void 0 === nN ? void 0 : nN.markers) || VN.G.empty
        },
        initialSpacer: () => new hn(NN, !1),
        domEventHandlers: {
          ...ON,
          click: (NN, nN, eN) => {
            if (ON.click && ON.click(NN, nN, eN)) return !0;
            let tN = Vn(NN.state, nN.from, nN.to);
            if (tN) return NN.dispatch({
              effects: nn.of(tN)
            }), !0;
            let VN = qN(NN.state, nN.from, nN.to);
            return !!VN && (NN.dispatch({
              effects: Nn.of(VN)
            }), !0)
          }
        }
      }), dn()]
    }
    const Xn = uN.k.baseTheme({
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
    class Yn {
      constructor(NN, nN) {
        let eN;

        function tN(NN) {
          let nN = HN.e.newName();
          return (eN || (eN = Object.create(null)))["." + nN] = NN, nN
        }
        this.specs = NN;
        const ON = "string" == typeof nN.all ? nN.all : nN.all ? tN(nN.all) : void 0,
          VN = nN.scope;
        this.scope = VN instanceof dN ? NN => NN.prop(FN) == VN.data : VN ? NN => NN == VN : void 0, this.style = (0, KN.j)(NN.map((NN => ({
          tag: NN.tag,
          class: NN.class || tN(Object.assign({}, NN, {
            tag: null
          }))
        }))), {
          all: ON
        }).style, this.module = eN ? new HN.e(eN) : null, this.themeType = nN.themeType
      }
      static define(NN, nN) {
        return new Yn(NN, nN || {})
      }
    }
    const gn = VN.r.define(),
      Jn = VN.r.define({
        combine: NN => NN.length ? [NN[0]] : null
      });

    function wn(NN) {
      let nN = NN.facet(gn);
      return nN.length ? nN : NN.facet(Jn)
    }

    function Zn(NN, nN) {
      let eN, tN = [Gn];
      return NN instanceof Yn && (NN.module && tN.push(uN.k.styleModule.of(NN.module)), eN = NN.themeType), (null === nN || void 0 === nN ? void 0 : nN.fallback) ? tN.push(Jn.of(NN)) : eN ? tN.push(gn.computeN([uN.k.darkTheme], (nN => nN.facet(uN.k.darkTheme) == ("dark" == eN) ? [NN] : []))) : tN.push(gn.of(NN)), tN
    }
    class bn {
      constructor(NN) {
        this.markCache = Object.create(null), this.tree = jN(NN.state), this.Yn = this.buildDeco(NN, wn(NN.state)), this.decoratedTo = NN.viewport.to
      }
      update(NN) {
        let nN = jN(NN.state),
          eN = wn(NN.state),
          tN = eN != wn(NN.startState),
          {
            viewport: ON
          } = NN.view,
          VN = NN.changes.mapPos(this.decoratedTo, 1);
        nN.length < ON.to && !tN && nN.type == this.tree.type && VN >= ON.to ? (this.Yn = this.Yn.map(NN.changes), this.decoratedTo = VN) : (nN != this.tree || NN.viewportChanged || tN) && (this.tree = nN, this.Yn = this.buildDeco(NN.view, eN), this.decoratedTo = ON.to)
      }
      buildDeco(NN, nN) {
        if (!nN || !this.tree.length) return uN.c.none;
        let eN = new VN.C;
        for (let {
            from: tN,
            to: ON
          }
          of NN.ftN)(0, KN.c)(this.tree, nN, ((NN, nN, tN) => {
          eN.add(NN, nN, this.markCache[tN] || (this.markCache[tN] = uN.c.mark({
            class: tN
          })))
        }), tN, ON);
        return eN.finish()
      }
    }
    const Gn = VN.y.high(uN.p.fromClass(bn, {
        Yn: NN => NN.Yn
      })),
      sn = Yn.define([{
        tag: KN.m.meta,
        color: "#404740"
      }, {
        tag: KN.m.link,
        textDecoration: "underline"
      }, {
        tag: KN.m.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: KN.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: KN.m.strong,
        fontWeight: "bold"
      }, {
        tag: KN.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: KN.m.keyword,
        color: "#708"
      }, {
        tag: [KN.m.atom, KN.m.bool, KN.m.url, KN.m.contentSeparator, KN.m.labelName],
        color: "#219"
      }, {
        tag: [KN.m.literal, KN.m.inserted],
        color: "#164"
      }, {
        tag: [KN.m.string, KN.m.deleted],
        color: "#a11"
      }, {
        tag: [KN.m.regexp, KN.m.escape, KN.m.special(KN.m.string)],
        color: "#e40"
      }, {
        tag: KN.m.definition(KN.m.variableName),
        color: "#00f"
      }, {
        tag: KN.m.local(KN.m.variableName),
        color: "#30a"
      }, {
        tag: [KN.m.typeName, KN.m.namespace],
        color: "#085"
      }, {
        tag: KN.m.className,
        color: "#167"
      }, {
        tag: [KN.m.special(KN.m.variableName), KN.m.macroName],
        color: "#256"
      }, {
        tag: KN.m.definition(KN.m.propertyName),
        color: "#00c"
      }, {
        tag: KN.m.comment,
        color: "#940"
      }, {
        tag: KN.m.invalid,
        color: "#f00"
      }]),
      cn = uN.k.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      yn = 1e4,
      Cn = "()[]{}",
      Mn = VN.r.define({
        combine: NN => (0, VN.bb)(NN, {
          afterCursor: !0,
          brackets: Cn,
          maxScanDistance: yn,
          renderMatch: vn
        })
      }),
      Dn = uN.c.mark({
        class: "cm-matchingBracket"
      }),
      pn = uN.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function vn(NN) {
      let nN = [],
        eN = NN.matched ? Dn : pn;
      return nN.push(eN.range(NN.start.from, NN.start.to)), NN.end && nN.push(eN.range(NN.end.from, NN.end.to)), nN
    }

    function In(NN) {
      let nN = [],
        eN = NN.facet(Mn);
      for (let tN of NN.selection.bT) {
        if (!tN.empty) continue;
        let ON = an(NN, tN.head, -1, eN) || tN.head > 0 && an(NN, tN.head - 1, 1, eN) || eN.afterCursor && (an(NN, tN.head, 1, eN) || tN.head < NN.doc.length && an(NN, tN.head + 1, -1, eN));
        ON && (nN = nN.concat(eN.renderMatch(ON, NN)))
      }
      return uN.c.set(nN, !0)
    }
    const Sn = [uN.p.fromClass(class {
      constructor(NN) {
        this.paused = !1, this.Yn = In(NN.state)
      }
      update(NN) {
        (NN.docChanged || NN.selectionSet || this.paused) && (NN.view.composing ? (this.Yn = this.Yn.map(NN.changes), this.paused = !0) : (this.Yn = In(NN.state), this.paused = !1))
      }
    }, {
      Yn: NN => NN.Yn
    }), cn];

    function kn() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Mn.of(NN), Sn]
    }
    const Un = new ON.i;

    function Qn(NN, nN, eN) {
      let tN = NN.prop(nN < 0 ? ON.i.openedBy : ON.i.closedBy);
      if (tN) return tN;
      if (1 == NN.name.length) {
        let tN = eN.indexOf(NN.name);
        if (tN > -1 && tN % 2 == (nN < 0 ? 1 : 0)) return [eN[tN + nN]]
      }
      return null
    }

    function xn(NN) {
      let nN = NN.type.prop(Un);
      return nN ? nN(NN.node) : NN
    }

    function an(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        ON = tN.maxScanDistance || yn,
        VN = tN.brackets || Cn,
        uN = jN(NN),
        KN = uN.resolveInner(nN, eN);
      for (let HN = KN; HN; HN = HN.parent) {
        let tN = Qn(HN.type, eN, VN);
        if (tN && HN.from < HN.to) {
          let ON = xn(HN);
          if (ON && (eN > 0 ? nN >= ON.from && nN < ON.to : nN > ON.from && nN <= ON.to)) return Pn(NN, nN, eN, HN, ON, tN, VN)
        }
      }
      return function(NN, nN, eN, tN, ON, VN, uN) {
        if (eN < 0 ? !nN : nN == NN.doc.length) return null;
        let KN = eN < 0 ? NN.sliceDoc(nN - 1, nN) : NN.sliceDoc(nN, nN + 1),
          HN = uN.indexOf(KN);
        if (HN < 0 || HN % 2 == 0 != eN > 0) return null;
        let FN = {
            from: eN < 0 ? nN - 1 : nN,
            to: eN > 0 ? nN + 1 : nN
          },
          fN = NN.doc.iterRange(nN, eN > 0 ? NN.doc.length : 0),
          rN = 0;
        for (let dN = 0; !fN.next().done && dN <= VN;) {
          let NN = fN.value;
          eN < 0 && (dN += NN.length);
          let VN = nN + dN * eN;
          for (let nN = eN > 0 ? 0 : NN.length - 1, KN = eN > 0 ? NN.length : -1; nN != KN; nN += eN) {
            let KN = uN.indexOf(NN[nN]);
            if (!(KN < 0 || tN.resolveInner(VN + nN, 1).type != ON))
              if (KN % 2 == 0 == eN > 0) rN++;
              else {
                if (1 == rN) return {
                  start: FN,
                  end: {
                    from: VN + nN,
                    to: VN + nN + 1
                  },
                  matched: KN >> 1 == HN >> 1
                };
                rN--
              }
          }
          eN > 0 && (dN += NN.length)
        }
        return fN.done ? {
          start: FN,
          matched: !1
        } : null
      }(NN, nN, eN, uN, KN.type, ON, VN)
    }

    function Pn(NN, nN, eN, tN, ON, VN, uN) {
      let KN = tN.parent,
        HN = {
          from: ON.from,
          to: ON.to
        },
        FN = 0,
        fN = null === KN || void 0 === KN ? void 0 : KN.cursor();
      if (fN && (eN < 0 ? fN.childBefore(tN.from) : fN.childAfter(tN.to)))
        do {
          if (eN < 0 ? fN.to <= tN.from : fN.from >= tN.to) {
            if (0 == FN && VN.indexOf(fN.type.name) > -1 && fN.from < fN.to) {
              let NN = xn(fN);
              return {
                start: HN,
                end: NN ? {
                  from: NN.from,
                  to: NN.to
                } : void 0,
                matched: !0
              }
            }
            if (Qn(fN.type, eN, uN)) FN++;
            else if (Qn(fN.type, -eN, uN)) {
              if (0 == FN) {
                let NN = xn(fN);
                return {
                  start: HN,
                  end: NN && NN.from < NN.to ? {
                    from: NN.from,
                    to: NN.to
                  } : void 0,
                  matched: !1
                }
              }
              FN--
            }
          }
        } while (eN < 0 ? fN.prevSibling() : fN.nextSibling());
      return {
        start: HN,
        matched: !1
      }
    }
    const En = Object.create(null),
      mn = [ON.n.none],
      Wn = [],
      zn = Object.create(null),
      qn = Object.create(null);
    for (let [ne, ee] of [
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
      ]) qn[ne] = Ne(En, ee);

    function An(NN, nN) {
      Wn.indexOf(NN) > -1 || (Wn.push(NN), console.warn(nN))
    }

    function Ne(NN, nN) {
      let eN = [];
      for (let ON of nN.split(" ")) {
        let nN = [];
        for (let eN of ON.split(".")) {
          let tN = NN[eN] || KN.m[eN];
          tN ? "function" == typeof tN ? nN.length ? nN = nN.map(tN) : An(eN, `Modifier ${eN} used at start of tag`) : nN.length ? An(eN, `Tag ${eN} used as modifier`) : nN = Array.isArray(tN) ? tN : [tN] : An(eN, `Unknown highlighting tag ${eN}`)
        }
        for (let NN of nN) eN.push(NN)
      }
      if (!eN.length) return 0;
      let tN = nN.replace(/ /g, "_"),
        VN = tN + " " + eN.map((NN => NN.id)),
        uN = zn[VN];
      if (uN) return uN.id;
      let HN = zn[VN] = ON.n.define({
        id: mn.length,
        name: tN,
        props: [(0, KN.f)({
          [tN]: eN
        })]
      });
      return mn.push(HN), HN.id
    }
    uN.g.RTL, uN.g.LTR
  },
  57461: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => XN,
      i: () => iN
    });
    var tN = eN(57419),
      ON = eN(57415),
      VN = eN(57431);
    class uN {
      constructor(NN, nN, eN) {
        this.from = NN, this.to = nN, this.diagnostic = eN
      }
    }
    class KN {
      constructor(NN, nN, eN) {
        this.diagnostics = NN, this.panel = nN, this.selected = eN
      }
      static init(NN, nN, eN) {
        let VN = eN.facet(gN).markerFilter;
        VN && (NN = VN(NN, eN));
        let uN = NN.slice().sort(((NN, nN) => NN.from - nN.from || NN.to - nN.to)),
          FN = new ON.C,
          fN = [],
          rN = 0,
          dN = eN.doc.iter(),
          LN = 0,
          BN = eN.doc.length;
        for (let ON = 0;;) {
          let NN, nN, eN = ON == uN.length ? null : uN[ON];
          if (!eN && !fN.length) break;
          if (fN.length) NN = rN, nN = fN.reduce(((NN, nN) => Math.min(NN, nN.to)), eN && eN.from > NN ? eN.from : 1e8);
          else {
            if (NN = eN.from, NN > BN) break;
            nN = eN.to, fN.push(eN), ON++
          }
          for (; ON < uN.length;) {
            let eN = uN[ON];
            if (eN.from != NN || !(eN.to > eN.from || eN.to == NN)) {
              nN = Math.min(eN.from, nN);
              break
            }
            fN.push(eN), ON++, nN = Math.min(eN.to, nN)
          }
          nN = Math.min(nN, BN);
          let VN = !1;
          if (fN.some((eN => eN.from == NN && (eN.to == nN || nN == BN))) && (VN = NN == nN, !VN && nN - NN < 10)) {
            let eN = NN - (LN + dN.value.length);
            eN > 0 && (dN.next(eN), LN = NN);
            for (let tN = NN;;) {
              if (tN >= nN) {
                VN = !0;
                break
              }
              if (!dN.lineBreak && LN + dN.value.length > tN) break;
              tN = LN + dN.value.length, LN += dN.value.length, dN.next()
            }
          }
          let KN = MN(fN);
          if (VN) FN.add(NN, NN, tN.c.widget({
            widget: new bN(KN),
            diagnostics: fN.slice()
          }));
          else {
            let eN = fN.reduce(((NN, nN) => nN.markClass ? NN + " " + nN.markClass : NN), "");
            FN.add(NN, nN, tN.c.mark({
              class: "cm-lintRange cm-lintRange-" + KN + eN,
              diagnostics: fN.slice(),
              inclusiveEnd: fN.some((NN => NN.to > nN))
            }))
          }
          if (rN = nN, rN == BN) break;
          for (let tN = 0; tN < fN.length; tN++) fN[tN].to <= rN && fN.splice(tN--, 1)
        }
        let jN = FN.finish();
        return new KN(jN, nN, HN(jN))
      }
    }

    function HN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tN = null;
      return NN.between(eN, 1e9, ((NN, eN, ON) => {
        let {
          spec: VN
        } = ON;
        if (!(nN && VN.diagnostics.indexOf(nN) < 0))
          if (tN) {
            if (VN.diagnostics.indexOf(tN.diagnostic) < 0) return !1;
            tN = new uN(tN.from, eN, tN.diagnostic)
          } else tN = new uN(NN, eN, nN || VN.diagnostics[0])
      })), tN
    }

    function FN(NN, nN) {
      let eN = nN.pos,
        tN = nN.end || eN,
        ON = NN.state.facet(gN).hideOn(NN, eN, tN);
      if (null != ON) return ON;
      let VN = NN.startState.doc.lineAt(nN.pos);
      return !(!NN.effects.some((NN => NN.is(rN))) && !NN.changes.touchesRange(VN.from, Math.max(VN.to, tN)))
    }

    function fN(NN, nN) {
      return NN.field(BN, !1) ? nN : nN.concat(ON.L.appendConfig.of(DN))
    }
    const rN = ON.L.define(),
      dN = ON.L.define(),
      LN = ON.L.define(),
      BN = ON.O.define({
        create: () => new KN(tN.c.none, null, null),
        update(NN, nN) {
          if (nN.docChanged && NN.diagnostics.size) {
            let eN = NN.diagnostics.map(nN.changes),
              tN = null,
              ON = NN.panel;
            if (NN.selected) {
              let ON = nN.changes.mapPos(NN.selected.from, 1);
              tN = HN(eN, NN.selected.diagnostic, ON) || HN(eN, null, ON)
            }!eN.size && ON && nN.state.facet(gN).autoPanel && (ON = null), NN = new KN(eN, ON, tN)
          }
          for (let eN of nN.effects)
            if (eN.is(rN)) {
              let tN = nN.state.facet(gN).autoPanel ? eN.value.length ? sN.open : null : NN.panel;
              NN = KN.init(eN.value, tN, nN.state)
            } else eN.is(dN) ? NN = new KN(NN.diagnostics, eN.value ? sN.open : null, NN.selected) : eN.is(LN) && (NN = new KN(NN.diagnostics, NN.panel, eN.value));
          return NN
        },
        provide: NN => [tN.lb.from(NN, (NN => NN.panel)), tN.k.Yn.from(NN, (NN => NN.diagnostics))]
      });
    const jN = tN.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function TN(NN, nN, eN) {
      let tN, {
          diagnostics: ON
        } = NN.state.field(BN),
        VN = -1,
        uN = -1;
      ON.between(nN - (eN < 0 ? 1 : 0), nN + (eN > 0 ? 1 : 0), ((NN, ON, KN) => {
        let {
          spec: HN
        } = KN;
        if (nN >= NN && nN <= ON && (NN == ON || (nN > NN || eN > 0) && (nN < ON || eN < 0))) return tN = HN.diagnostics, VN = NN, uN = ON, !1
      }));
      let KN = NN.state.facet(gN).tooltipFilter;
      return tN && KN && (tN = KN(tN, NN.state)), tN ? {
        pos: VN,
        end: uN,
        above: NN.state.doc.lineAt(VN).to < uN,
        create: () => ({
          dom: hN(NN, tN)
        })
      } : null
    }

    function hN(NN, nN) {
      return (0, VN.b)("ul", {
        class: "cm-tooltip-lint"
      }, nN.map((nN => ZN(NN, nN, !1))))
    }
    const RN = NN => {
        let nN = NN.state.field(BN, !1);
        return !(!nN || !nN.panel) && (NN.dispatch({
          effects: dN.of(!1)
        }), !0)
      },
      XN = [{
        key: "Mod-Shift-m",
        run: NN => {
          let nN = NN.state.field(BN, !1);
          nN && nN.panel || NN.dispatch({
            effects: fN(NN.state, [dN.of(!0)])
          });
          let eN = (0, tN.A)(NN, sN.open);
          return eN && eN.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: NN => {
          let nN = NN.state.field(BN, !1);
          if (!nN) return !1;
          let eN = NN.state.selection.main,
            tN = HN(nN.diagnostics, null, eN.to + 1);
          return !(!tN && (tN = HN(nN.diagnostics, null, 0), !tN || tN.from == eN.from && tN.to == eN.to)) && (NN.dispatch({
            selection: {
              anchor: tN.from,
              head: tN.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      YN = tN.p.fromClass(class {
        constructor(NN) {
          this.view = NN, this.timeout = -1, this.set = !0;
          let {
            delay: nN
          } = NN.state.facet(gN);
          this.lintTime = Date.now() + nN, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, nN)
        }
        run() {
          clearTimeout(this.timeout);
          let NN = Date.now();
          if (NN < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - NN);
          else {
            this.set = !1;
            let {
              state: NN
            } = this.view, {
              sources: nN
            } = NN.facet(gN);
            nN.length && function(NN, nN, eN) {
              let tN = [],
                ON = -1;
              for (let VN of NN) VN.then((eN => {
                tN.push(eN), clearTimeout(ON), tN.length == NN.length ? nN(tN) : ON = setTimeout((() => nN(tN)), 200)
              }), eN)
            }(nN.map((NN => Promise.resolve(NN(this.view)))), (nN => {
              this.view.state.doc == NN.doc && this.view.dispatch(function(NN, nN) {
                return {
                  effects: fN(NN, [rN.of(nN)])
                }
              }(this.view.state, nN.reduce(((NN, nN) => NN.concat(nN)))))
            }), (NN => {
              (0, tN.W)(this.view.state, NN)
            }))
          }
        }
        update(NN) {
          let nN = NN.state.facet(gN);
          (NN.docChanged || nN != NN.startState.facet(gN) || nN.needsRefresh && nN.needsRefresh(NN)) && (this.lintTime = Date.now() + nN.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, nN.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const gN = ON.r.define({
      combine: NN => ({
        sources: NN.map((NN => NN.source)).filter((NN => null != NN)),
        ...(0, ON.bb)(NN.map((NN => NN.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: JN,
          tooltipFilter: JN,
          needsRefresh: (NN, nN) => NN ? nN ? eN => NN(eN) || nN(eN) : NN : nN,
          hideOn: (NN, nN) => NN ? nN ? (eN, tN, ON) => NN(eN, tN, ON) || nN(eN, tN, ON) : NN : nN,
          autoPanel: (NN, nN) => NN || nN
        })
      })
    });

    function JN(NN, nN) {
      return NN ? nN ? (eN, tN) => nN(NN(eN, tN), tN) : NN : nN
    }

    function iN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [gN.of({
        source: NN,
        config: nN
      }), YN, DN]
    }

    function wN(NN) {
      let nN = [];
      if (NN) NN: for (let {
          name: eN
        }
        of NN) {
        for (let NN = 0; NN < eN.length; NN++) {
          let tN = eN[NN];
          if (/[a-zA-Z]/.test(tN) && !nN.some((NN => NN.toLowerCase() == tN.toLowerCase()))) {
            nN.push(tN);
            continue NN
          }
        }
        nN.push("")
      }
      return nN
    }

    function ZN(NN, nN, eN) {
      var tN;
      let ON = eN ? wN(nN.actions) : [];
      return (0, VN.b)("li", {
        class: "cm-diagnostic cm-diagnostic-" + nN.severity
      }, (0, VN.b)("span", {
        class: "cm-diagnosticText"
      }, nN.renderMessage ? nN.renderMessage(NN) : nN.message), null === (tN = nN.actions) || void 0 === tN ? void 0 : tN.map(((eN, tN) => {
        let uN = !1,
          KN = tN => {
            if (tN.preventDefault(), uN) return;
            uN = !0;
            let ON = HN(NN.state.field(BN).diagnostics, nN);
            ON && eN.apply(NN, ON.from, ON.to)
          },
          {
            name: FN
          } = eN,
          fN = ON[tN] ? FN.indexOf(ON[tN]) : -1,
          rN = fN < 0 ? FN : [FN.slice(0, fN), (0, VN.b)("u", FN.slice(fN, fN + 1)), FN.slice(fN + 1)],
          dN = eN.markClass ? " " + eN.markClass : "";
        return (0, VN.b)("button", {
          type: "button",
          class: "cm-diagnosticAction" + dN,
          onclick: KN,
          onmousedown: KN,
          "aria-label": ` Action: ${FN}${fN<0?"":` (access key "${ON[tN]})"`}.`
        }, rN)
      })), nN.source && (0, VN.b)("div", {
        class: "cm-diagnosticSource"
      }, nN.source))
    }
    class bN extends tN.s {
      constructor(NN) {
        super(), this.sev = NN
      }
      eq(NN) {
        return NN.sev == this.sev
      }
      toDOM() {
        return (0, VN.b)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class GN {
      constructor(NN, nN) {
        this.diagnostic = nN, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = ZN(NN, nN, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class sN {
      constructor(NN) {
        this.view = NN, this.items = [];
        this.list = (0, VN.b)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: nN => {
            if (!(nN.ctrlKey || nN.altKey || nN.metaKey)) {
              if (27 == nN.keyCode) RN(this.view), this.view.focus();
              else if (38 == nN.keyCode || 33 == nN.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == nN.keyCode || 34 == nN.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == nN.keyCode) this.moveSelection(0);
              else if (35 == nN.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == nN.keyCode) this.view.focus();
              else {
                if (!(nN.keyCode >= 65 && nN.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: eN
                  } = this.items[this.selectedIndex], tN = wN(eN.actions);
                  for (let ON = 0; ON < tN.length; ON++)
                    if (tN[ON].toUpperCase().charCodeAt(0) == nN.keyCode) {
                      let nN = HN(this.view.state.field(BN).diagnostics, eN);
                      nN && eN.actions[ON].apply(NN, nN.from, nN.to)
                    }
                }
              }
              nN.preventDefault()
            }
          },
          onclick: NN => {
            for (let nN = 0; nN < this.items.length; nN++) this.items[nN].dom.contains(NN.target) && this.moveSelection(nN)
          }
        }), this.dom = (0, VN.b)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, VN.b)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => RN(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let NN = this.view.state.field(BN).selected;
        if (!NN) return -1;
        for (let nN = 0; nN < this.items.length; nN++)
          if (this.items[nN].diagnostic == NN.diagnostic) return nN;
        return -1
      }
      update() {
        let {
          diagnostics: NN,
          selected: nN
        } = this.view.state.field(BN), eN = 0, tN = !1, ON = null, VN = new Set;
        for (NN.between(0, this.view.state.doc.length, ((NN, uN, KN) => {
            let {
              spec: HN
            } = KN;
            for (let FN of HN.diagnostics) {
              if (VN.has(FN)) continue;
              VN.add(FN);
              let NN, uN = -1;
              for (let nN = eN; nN < this.items.length; nN++)
                if (this.items[nN].diagnostic == FN) {
                  uN = nN;
                  break
                } uN < 0 ? (NN = new GN(this.view, FN), this.items.splice(eN, 0, NN), tN = !0) : (NN = this.items[uN], uN > eN && (this.items.splice(eN, uN - eN), tN = !0)), nN && NN.diagnostic == nN.diagnostic ? NN.dom.hasAttribute("aria-selected") || (NN.dom.setAttribute("aria-selected", "true"), ON = NN) : NN.dom.hasAttribute("aria-selected") && NN.dom.removeAttribute("aria-selected"), eN++
            }
          })); eN < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) tN = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new GN(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), tN = !0), ON ? (this.list.setAttribute("aria-activedescendant", ON.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: ON.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: NN => {
            let {
              sel: nN,
              panel: eN
            } = NN, tN = eN.height / this.list.offsetHeight;
            nN.top < eN.top ? this.list.scrollTop -= (eN.top - nN.top) / tN : nN.bottom > eN.bottom && (this.list.scrollTop += (nN.bottom - eN.bottom) / tN)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), tN && this.sync()
      }
      sync() {
        let NN = this.list.firstChild;

        function nN() {
          let nN = NN;
          NN = nN.nextSibling, nN.remove()
        }
        for (let eN of this.items)
          if (eN.dom.parentNode == this.list) {
            for (; NN != eN.dom;) nN();
            NN = eN.dom.nextSibling
          } else this.list.insertBefore(eN.dom, NN);
        for (; NN;) nN()
      }
      moveSelection(NN) {
        if (this.selectedIndex < 0) return;
        let nN = HN(this.view.state.field(BN).diagnostics, this.items[NN].diagnostic);
        nN && this.view.dispatch({
          selection: {
            anchor: nN.from,
            head: nN.to
          },
          scrollIntoView: !0,
          effects: LN.of(nN)
        })
      }
      static open(NN) {
        return new sN(NN)
      }
    }

    function cN(NN) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(NN)}</svg>')`
    }

    function oN(NN) {
      return cN(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${NN}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const yN = tN.k.baseTheme({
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
        backgroundImage: oN("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: oN("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: oN("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: oN("#66d")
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

    function CN(NN) {
      return "error" == NN ? 4 : "warning" == NN ? 3 : "info" == NN ? 2 : 1
    }

    function MN(NN) {
      let nN = "hint",
        eN = 1;
      for (let tN of NN) {
        let NN = CN(tN.severity);
        NN > eN && (eN = NN, nN = tN.severity)
      }
      return nN
    }
    tN.m;
    const DN = [BN, tN.k.Yn.compute([BN], (NN => {
      let {
        selected: nN,
        panel: eN
      } = NN.field(BN);
      return nN && eN && nN.from != nN.to ? tN.c.set([jN.range(nN.from, nN.to)]) : tN.c.none
    })), (0, tN.N)(TN, {
      hideOn: FN
    }), yN]
  },
  57459: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => qN,
      c: () => hN,
      f: () => AN
    });
    var tN = eN(57419),
      ON = eN(57415),
      VN = eN(57431);
    const uN = "function" == typeof String.prototype.normalize ? NN => NN.normalize("NFKD") : NN => NN;
    class KN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : NN.length,
          ON = arguments.length > 4 ? arguments[4] : void 0,
          VN = arguments.length > 5 ? arguments[5] : void 0;
        this.test = VN, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = NN.iterRange(eN, tN), this.bufferStart = eN, this.normalize = ON ? NN => ON(uN(NN)) : uN, this.query = this.normalize(nN)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, ON.W)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let NN = this.peek();
          if (NN < 0) return this.done = !0, this;
          let nN = (0, ON.ib)(NN),
            eN = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, ON.Z)(NN);
          let tN = this.normalize(nN);
          if (tN.length)
            for (let ON = 0, VN = eN;; ON++) {
              let NN = tN.charCodeAt(ON),
                uN = this.match(NN, VN, this.bufferPos + this.bufferStart);
              if (ON == tN.length - 1) {
                if (uN) return this.value = uN, this;
                break
              }
              VN == eN && ON < nN.length && nN.charCodeAt(ON) == NN && VN++
            }
        }
      }
      match(NN, nN, eN) {
        let tN = null;
        for (let ON = 0; ON < this.matches.length; ON += 2) {
          let nN = this.matches[ON],
            VN = !1;
          this.query.charCodeAt(nN) == NN && (nN == this.query.length - 1 ? tN = {
            from: this.matches[ON + 1],
            to: eN
          } : (this.matches[ON]++, VN = !0)), VN || (this.matches.splice(ON, 2), ON -= 2)
        }
        return this.query.charCodeAt(0) == NN && (1 == this.query.length ? tN = {
          from: nN,
          to: eN
        } : this.matches.push(1, nN)), tN && this.test && !this.test(tN.from, tN.to, this.buffer, this.bufferStart) && (tN = null), tN
      }
    }
    "undefined" != typeof Symbol && (KN.prototype[Symbol.iterator] = function() {
      return this
    });
    const HN = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      FN = "gm" + (null == /x/.unicode ? "" : "u");
    class fN {
      constructor(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : NN.length;
        if (this.text = NN, this.to = ON, this.curLine = "", this.done = !1, this.value = HN, /\\[sWDnr]|\n|\r|\[\^/.test(nN)) return new LN(NN, nN, eN, tN, ON);
        this.re = new RegExp(nN, FN + ((null === eN || void 0 === eN ? void 0 : eN.ignoreCase) ? "i" : "")), this.test = null === eN || void 0 === eN ? void 0 : eN.test, this.iter = NN.iter();
        let VN = NN.lineAt(tN);
        this.curLineStart = VN.from, this.matchPos = BN(NN, tN), this.getLine(this.curLineStart)
      }
      getLine(NN) {
        this.iter.next(NN), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let NN = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = NN;
          let nN = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (nN) {
            let eN = this.curLineStart + nN.index,
              tN = eN + nN[0].length;
            if (this.matchPos = BN(this.text, tN + (eN == tN ? 1 : 0)), eN == this.curLineStart + this.curLine.length && this.nextLine(), (eN < tN || eN > this.value.to) && (!this.test || this.test(eN, tN, nN))) return this.value = {
              from: eN,
              to: tN,
              match: nN
            }, this;
            NN = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), NN = 0
          }
        }
      }
    }
    const rN = new WeakMap;
    class dN {
      constructor(NN, nN) {
        this.from = NN, this.text = nN
      }
      get to() {
        return this.from + this.text.length
      }
      static get(NN, nN, eN) {
        let tN = rN.get(NN);
        if (!tN || tN.from >= eN || tN.to <= nN) {
          let tN = new dN(nN, NN.sliceString(nN, eN));
          return rN.set(NN, tN), tN
        }
        if (tN.from == nN && tN.to == eN) return tN;
        let {
          text: ON,
          from: VN
        } = tN;
        return VN > nN && (ON = NN.sliceString(nN, VN) + ON, VN = nN), tN.to < eN && (ON += NN.sliceString(tN.to, eN)), rN.set(NN, new dN(VN, ON)), new dN(nN, ON.slice(nN - VN, eN - VN))
      }
    }
    class LN {
      constructor(NN, nN, eN, tN, ON) {
        this.text = NN, this.to = ON, this.done = !1, this.value = HN, this.matchPos = BN(NN, tN), this.re = new RegExp(nN, FN + ((null === eN || void 0 === eN ? void 0 : eN.ignoreCase) ? "i" : "")), this.test = null === eN || void 0 === eN ? void 0 : eN.test, this.flat = dN.get(NN, tN, this.chunkEnd(tN + 5e3))
      }
      chunkEnd(NN) {
        return NN >= this.to ? this.to : this.text.lineAt(NN).to
      }
      next() {
        for (;;) {
          let NN = this.re.lastIndex = this.matchPos - this.flat.from,
            nN = this.re.exec(this.flat.text);
          if (nN && !nN[0] && nN.index == NN && (this.re.lastIndex = NN + 1, nN = this.re.exec(this.flat.text)), nN) {
            let NN = this.flat.from + nN.index,
              eN = NN + nN[0].length;
            if ((this.flat.to >= this.to || nN.index + nN[0].length <= this.flat.text.length - 10) && (!this.test || this.test(NN, eN, nN))) return this.value = {
              from: NN,
              to: eN,
              match: nN
            }, this.matchPos = BN(this.text, eN + (NN == eN ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = dN.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function BN(NN, nN) {
      if (nN >= NN.length) return nN;
      let eN, tN = NN.lineAt(nN);
      for (; nN < tN.to && (eN = tN.text.charCodeAt(nN - tN.from)) >= 56320 && eN < 57344;) nN++;
      return nN
    }
    "undefined" != typeof Symbol && (fN.prototype[Symbol.iterator] = LN.prototype[Symbol.iterator] = function() {
      return this
    });
    const jN = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      TN = ON.r.define({
        combine: NN => (0, ON.bb)(NN, jN, {
          highlightWordAroundCursor: (NN, nN) => NN || nN,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function hN(NN) {
      let nN = [JN, gN];
      return NN && nN.push(TN.of(NN)), nN
    }
    const RN = tN.c.mark({
        class: "cm-selectionMatch"
      }),
      XN = tN.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function YN(NN, nN, eN, tN) {
      return (0 == eN || NN(nN.sliceDoc(eN - 1, eN)) != ON.k.Word) && (tN == nN.doc.length || NN(nN.sliceDoc(tN, tN + 1)) != ON.k.Word)
    }
    const gN = tN.p.fromClass(class {
        constructor(NN) {
          this.Yn = this.getDeco(NN)
        }
        update(NN) {
          (NN.selectionSet || NN.docChanged || NN.viewportChanged) && (this.Yn = this.getDeco(NN.view))
        }
        getDeco(NN) {
          let nN = NN.state.facet(TN),
            {
              state: eN
            } = NN,
            VN = eN.selection;
          if (VN.bT.length > 1) return tN.c.none;
          let uN, HN = VN.main,
            FN = null;
          if (HN.empty) {
            if (!nN.highlightWordAroundCursor) return tN.c.none;
            let NN = eN.wordAt(HN.head);
            if (!NN) return tN.c.none;
            FN = eN.charCategorizer(HN.head), uN = eN.sliceDoc(NN.from, NN.to)
          } else {
            let NN = HN.to - HN.from;
            if (NN < nN.minSelectionLength || NN > 200) return tN.c.none;
            if (nN.wholeWords) {
              if (uN = eN.sliceDoc(HN.from, HN.to), FN = eN.charCategorizer(HN.head), !YN(FN, eN, HN.from, HN.to) || ! function(NN, nN, eN, tN) {
                  return NN(nN.sliceDoc(eN, eN + 1)) == ON.k.Word && NN(nN.sliceDoc(tN - 1, tN)) == ON.k.Word
                }(FN, eN, HN.from, HN.to)) return tN.c.none
            } else if (uN = eN.sliceDoc(HN.from, HN.to), !uN) return tN.c.none
          }
          let fN = [];
          for (let ON of NN.ftN) {
            let NN = new KN(eN.doc, uN, ON.from, ON.to);
            for (; !NN.next().done;) {
              let {
                from: ON,
                to: VN
              } = NN.value;
              if ((!FN || YN(FN, eN, ON, VN)) && (HN.empty && ON <= HN.from && VN >= HN.to ? fN.push(XN.range(ON, VN)) : (ON >= HN.to || VN <= HN.from) && fN.push(RN.range(ON, VN)), fN.length > nN.maxMatches)) return tN.c.none
            }
          }
          return tN.c.set(fN)
        }
      }, {
        Yn: NN => NN.Yn
      }),
      JN = tN.k.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const iN = ON.r.define({
      combine: NN => (0, ON.bb)(NN, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: NN => new Nn(NN),
        scrollToMatch: NN => tN.k.scrollIntoView(NN)
      })
    });
    class wN {
      constructor(NN) {
        this.search = NN.search, this.caseSensitive = !!NN.caseSensitive, this.literal = !!NN.literal, this.regexp = !!NN.regexp, this.replace = NN.replace || "", this.valid = !!this.search && (!this.regexp || function(NN) {
          try {
            return new RegExp(NN, FN), !0
          } catch (nN) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!NN.wholeWord, this.test = NN.test
      }
      unquote(NN) {
        return this.literal ? NN : NN.replace(/\\([nrt\\])/g, ((NN, nN) => "n" == nN ? "\n" : "r" == nN ? "\r" : "t" == nN ? "\t" : "\\"))
      }
      eq(NN) {
        return this.search == NN.search && this.replace == NN.replace && this.caseSensitive == NN.caseSensitive && this.regexp == NN.regexp && this.wholeWord == NN.wholeWord && this.test == NN.test
      }
      create() {
        return this.regexp ? new yN(this) : new GN(this)
      }
      getCursor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = NN.doc ? NN : ON.p.create({
            doc: NN
          });
        return null == eN && (eN = tN.doc.length), this.regexp ? sN(this, tN, nN, eN) : bN(this, tN, nN, eN)
      }
    }
    class ZN {
      constructor(NN) {
        this.spec = NN
      }
    }

    function bN(NN, nN, eN, tN) {
      let VN;
      var uN, HN;
      return NN.wholeWord && (uN = nN.doc, HN = nN.charCategorizer(nN.selection.main.head), VN = (NN, nN, eN, tN) => ((tN > NN || tN + eN.length < nN) && (tN = Math.max(0, NN - 2), eN = uN.sliceString(tN, Math.min(uN.length, nN + 2))), (HN(cN(eN, NN - tN)) != ON.k.Word || HN(oN(eN, NN - tN)) != ON.k.Word) && (HN(oN(eN, nN - tN)) != ON.k.Word || HN(cN(eN, nN - tN)) != ON.k.Word))), NN.test && (VN = function(NN, nN, eN) {
        return (tN, ON, VN, uN) => {
          if (eN && !eN(tN, ON, VN, uN)) return !1;
          let KN = tN >= uN && ON <= uN + VN.length ? VN.slice(tN - uN, ON - uN) : nN.doc.sliceString(tN, ON);
          return NN(KN, nN, tN, ON)
        }
      }(NN.test, nN, VN)), new KN(nN.doc, NN.unquoted, eN, tN, NN.caseSensitive ? void 0 : NN => NN.toLowerCase(), VN)
    }
    class GN extends ZN {
      constructor(NN) {
        super(NN)
      }
      nextMatch(NN, nN, eN) {
        let tN = bN(this.spec, NN, eN, NN.doc.length).nextOverlapping();
        if (tN.done) {
          let eN = Math.min(NN.doc.length, nN + this.spec.unquoted.length);
          tN = bN(this.spec, NN, 0, eN).nextOverlapping()
        }
        return tN.done || tN.value.from == nN && tN.value.to == eN ? null : tN.value
      }
      prevMatchInRange(NN, nN, eN) {
        for (let tN = eN;;) {
          let eN = Math.max(nN, tN - 1e4 - this.spec.unquoted.length),
            ON = bN(this.spec, NN, eN, tN),
            VN = null;
          for (; !ON.nextOverlapping().done;) VN = ON.value;
          if (VN) return VN;
          if (eN == nN) return null;
          tN -= 1e4
        }
      }
      prevMatch(NN, nN, eN) {
        let tN = this.prevMatchInRange(NN, 0, nN);
        return tN || (tN = this.prevMatchInRange(NN, Math.max(0, eN - this.spec.unquoted.length), NN.doc.length)), !tN || tN.from == nN && tN.to == eN ? null : tN
      }
      getReplacement(NN) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(NN, nN) {
        let eN = bN(this.spec, NN, 0, NN.doc.length),
          tN = [];
        for (; !eN.next().done;) {
          if (tN.length >= nN) return null;
          tN.push(eN.value)
        }
        return tN
      }
      highlight(NN, nN, eN, tN) {
        let ON = bN(this.spec, NN, Math.max(0, nN - this.spec.unquoted.length), Math.min(eN + this.spec.unquoted.length, NN.doc.length));
        for (; !ON.next().done;) tN(ON.value.from, ON.value.to)
      }
    }

    function sN(NN, nN, eN, tN) {
      let VN;
      var uN;
      return NN.wholeWord && (uN = nN.charCategorizer(nN.selection.main.head), VN = (NN, nN, eN) => !eN[0].length || (uN(cN(eN.input, eN.index)) != ON.k.Word || uN(oN(eN.input, eN.index)) != ON.k.Word) && (uN(oN(eN.input, eN.index + eN[0].length)) != ON.k.Word || uN(cN(eN.input, eN.index + eN[0].length)) != ON.k.Word)), NN.test && (VN = function(NN, nN, eN) {
        return (tN, ON, VN) => (!eN || eN(tN, ON, VN)) && NN(VN[0], nN, tN, ON)
      }(NN.test, nN, VN)), new fN(nN.doc, NN.search, {
        ignoreCase: !NN.caseSensitive,
        test: VN
      }, eN, tN)
    }

    function cN(NN, nN) {
      return NN.slice((0, ON.fb)(NN, nN, !1), nN)
    }

    function oN(NN, nN) {
      return NN.slice(nN, (0, ON.fb)(NN, nN))
    }
    class yN extends ZN {
      nextMatch(NN, nN, eN) {
        let tN = sN(this.spec, NN, eN, NN.doc.length).next();
        return tN.done && (tN = sN(this.spec, NN, 0, nN).next()), tN.done ? null : tN.value
      }
      prevMatchInRange(NN, nN, eN) {
        for (let tN = 1;; tN++) {
          let ON = Math.max(nN, eN - 1e4 * tN),
            VN = sN(this.spec, NN, ON, eN),
            uN = null;
          for (; !VN.next().done;) uN = VN.value;
          if (uN && (ON == nN || uN.from > ON + 10)) return uN;
          if (ON == nN) return null
        }
      }
      prevMatch(NN, nN, eN) {
        return this.prevMatchInRange(NN, 0, nN) || this.prevMatchInRange(NN, eN, NN.doc.length)
      }
      getReplacement(NN) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((nN, eN) => {
          if ("&" == eN) return NN.match[0];
          if ("$" == eN) return "$";
          for (let tN = eN.length; tN > 0; tN--) {
            let nN = +eN.slice(0, tN);
            if (nN > 0 && nN < NN.match.length) return NN.match[nN] + eN.slice(tN)
          }
          return nN
        }))
      }
      matchAll(NN, nN) {
        let eN = sN(this.spec, NN, 0, NN.doc.length),
          tN = [];
        for (; !eN.next().done;) {
          if (tN.length >= nN) return null;
          tN.push(eN.value)
        }
        return tN
      }
      highlight(NN, nN, eN, tN) {
        let ON = sN(this.spec, NN, Math.max(0, nN - 250), Math.min(eN + 250, NN.doc.length));
        for (; !ON.next().done;) tN(ON.value.from, ON.value.to)
      }
    }
    const CN = ON.L.define(),
      MN = ON.L.define(),
      DN = ON.O.define({
        create: NN => new pN(EN(NN).create(), null),
        update(NN, nN) {
          for (let eN of nN.effects) eN.is(CN) ? NN = new pN(eN.value.create(), NN.panel) : eN.is(MN) && (NN = new pN(NN.query, eN.value ? PN : null));
          return NN
        },
        provide: NN => tN.lb.from(NN, (NN => NN.panel))
      });
    class pN {
      constructor(NN, nN) {
        this.query = NN, this.panel = nN
      }
    }
    const vN = tN.c.mark({
        class: "cm-searchMatch"
      }),
      IN = tN.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      SN = tN.p.fromClass(class {
        constructor(NN) {
          this.view = NN, this.Yn = this.highlight(NN.state.field(DN))
        }
        update(NN) {
          let nN = NN.state.field(DN);
          (nN != NN.startState.field(DN) || NN.docChanged || NN.selectionSet || NN.viewportChanged) && (this.Yn = this.highlight(nN))
        }
        highlight(NN) {
          let {
            query: nN,
            panel: eN
          } = NN;
          if (!eN || !nN.spec.valid) return tN.c.none;
          let {
            view: VN
          } = this, uN = new ON.C;
          for (let tN = 0, ON = VN.ftN, KN = ON.length; tN < KN; tN++) {
            let {
              from: NN,
              to: eN
            } = ON[tN];
            for (; tN < KN - 1 && eN > ON[tN + 1].from - 500;) eN = ON[++tN].to;
            nN.highlight(VN.state, NN, eN, ((NN, nN) => {
              let eN = VN.state.selection.bT.some((eN => eN.from == NN && eN.to == nN));
              uN.add(NN, nN, eN ? IN : vN)
            }))
          }
          return uN.finish()
        }
      }, {
        Yn: NN => NN.Yn
      });

    function kN(NN) {
      return nN => {
        let eN = nN.state.field(DN, !1);
        return eN && eN.query.spec.valid ? NN(nN, eN) : zN(nN)
      }
    }
    const UN = kN(((NN, nN) => {
        let {
          query: eN
        } = nN, {
          to: tN
        } = NN.state.selection.main, VN = eN.nextMatch(NN.state, tN, tN);
        if (!VN) return !1;
        let uN = ON.o.single(VN.from, VN.to),
          KN = NN.state.facet(iN);
        return NN.dispatch({
          selection: uN,
          effects: [On(NN, VN), KN.scrollToMatch(uN.main, NN)],
          userEvent: "select.search"
        }), WN(NN), !0
      })),
      QN = kN(((NN, nN) => {
        let {
          query: eN
        } = nN, {
          state: tN
        } = NN, {
          from: VN
        } = tN.selection.main, uN = eN.prevMatch(tN, VN, VN);
        if (!uN) return !1;
        let KN = ON.o.single(uN.from, uN.to),
          HN = NN.state.facet(iN);
        return NN.dispatch({
          selection: KN,
          effects: [On(NN, uN), HN.scrollToMatch(KN.main, NN)],
          userEvent: "select.search"
        }), WN(NN), !0
      })),
      lN = kN(((NN, nN) => {
        let {
          query: eN
        } = nN, tN = eN.matchAll(NN.state, 1e3);
        return !(!tN || !tN.length) && (NN.dispatch({
          selection: ON.o.create(tN.map((NN => ON.o.range(NN.from, NN.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      xN = kN(((NN, nN) => {
        let {
          query: eN
        } = nN, {
          state: VN
        } = NN, {
          from: uN,
          to: KN
        } = VN.selection.main;
        if (VN.readOnly) return !1;
        let HN = eN.nextMatch(VN, uN, uN);
        if (!HN) return !1;
        let FN, fN, rN = HN,
          dN = [],
          LN = [];
        rN.from == uN && rN.to == KN && (fN = VN.toText(eN.getReplacement(rN)), dN.push({
          from: rN.from,
          to: rN.to,
          insert: fN
        }), rN = eN.nextMatch(VN, rN.from, rN.to), LN.push(tN.k.announce.of(VN.phrase("replaced match on line $", VN.doc.lineAt(uN).number) + ".")));
        let BN = NN.state.changes(dN);
        return rN && (FN = ON.o.single(rN.from, rN.to).map(BN), LN.push(On(NN, rN)), LN.push(VN.facet(iN).scrollToMatch(FN.main, NN))), NN.dispatch({
          changes: BN,
          selection: FN,
          effects: LN,
          userEvent: "input.replace"
        }), !0
      })),
      aN = kN(((NN, nN) => {
        let {
          query: eN
        } = nN;
        if (NN.state.readOnly) return !1;
        let ON = eN.matchAll(NN.state, 1e9).map((NN => {
          let {
            from: nN,
            to: tN
          } = NN;
          return {
            from: nN,
            to: tN,
            insert: eN.getReplacement(NN)
          }
        }));
        if (!ON.length) return !1;
        let VN = NN.state.phrase("replaced $ matches", ON.length) + ".";
        return NN.dispatch({
          changes: ON,
          effects: tN.k.announce.of(VN),
          userEvent: "input.replace.all"
        }), !0
      }));

    function PN(NN) {
      return NN.state.facet(iN).createPanel(NN)
    }

    function EN(NN, nN) {
      var eN, tN, ON, VN, uN;
      let KN = NN.selection.main,
        HN = KN.empty || KN.to > KN.from + 100 ? "" : NN.sliceDoc(KN.from, KN.to);
      if (nN && !HN) return nN;
      let FN = NN.facet(iN);
      return new wN({
        search: (null !== (eN = null === nN || void 0 === nN ? void 0 : nN.literal) && void 0 !== eN ? eN : FN.literal) ? HN : HN.replace(/\n/g, "\\n"),
        caseSensitive: null !== (tN = null === nN || void 0 === nN ? void 0 : nN.caseSensitive) && void 0 !== tN ? tN : FN.caseSensitive,
        literal: null !== (ON = null === nN || void 0 === nN ? void 0 : nN.literal) && void 0 !== ON ? ON : FN.literal,
        regexp: null !== (VN = null === nN || void 0 === nN ? void 0 : nN.regexp) && void 0 !== VN ? VN : FN.regexp,
        wholeWord: null !== (uN = null === nN || void 0 === nN ? void 0 : nN.wholeWord) && void 0 !== uN ? uN : FN.wholeWord
      })
    }

    function mN(NN) {
      let nN = (0, tN.A)(NN, PN);
      return nN && nN.dom.querySelector("[main-field]")
    }

    function WN(NN) {
      let nN = mN(NN);
      nN && nN == NN.root.activeElement && nN.select()
    }
    const zN = NN => {
        let nN = NN.state.field(DN, !1);
        if (nN && nN.panel) {
          let eN = mN(NN);
          if (eN && eN != NN.root.activeElement) {
            let tN = EN(NN.state, nN.query.spec);
            tN.valid && NN.dispatch({
              effects: CN.of(tN)
            }), eN.focus(), eN.select()
          }
        } else NN.dispatch({
          effects: [MN.of(!0), nN ? CN.of(EN(NN.state, nN.query.spec)) : ON.L.appendConfig.of(un)]
        });
        return !0
      },
      qN = NN => {
        let nN = NN.state.field(DN, !1);
        if (!nN || !nN.panel) return !1;
        let eN = (0, tN.A)(NN, PN);
        return eN && eN.dom.contains(NN.root.activeElement) && NN.focus(), NN.dispatch({
          effects: MN.of(!1)
        }), !0
      },
      AN = [{
        key: "Mod-f",
        run: zN,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: UN,
        shift: QN,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: UN,
        shift: QN,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: qN,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: NN => {
          let {
            state: nN,
            dispatch: eN
          } = NN, tN = nN.selection;
          if (tN.bT.length > 1 || tN.main.empty) return !1;
          let {
            from: VN,
            to: uN
          } = tN.main, HN = [], FN = 0;
          for (let fN = new KN(nN.doc, nN.sliceDoc(VN, uN)); !fN.next().done;) {
            if (HN.length > 1e3) return !1;
            fN.value.from == VN && (FN = HN.length), HN.push(ON.o.range(fN.value.from, fN.value.to))
          }
          return eN(nN.update({
            selection: ON.o.create(HN, FN),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: NN => {
          let {
            state: nN
          } = NN, eN = String(nN.doc.lineAt(NN.state.selection.main.head).number), {
            close: VN,
            result: uN
          } = (0, tN.ib)(NN, {
            label: nN.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: eN
            },
            focus: !0,
            submitLabel: nN.phrase("go")
          });
          return uN.then((eN => {
            let uN = eN && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(eN.elements.line.value);
            if (!uN) return void NN.dispatch({
              effects: VN
            });
            let KN = nN.doc.lineAt(nN.selection.main.head),
              [, HN, FN, fN, rN] = uN,
              dN = fN ? +fN.slice(1) : 0,
              LN = FN ? +FN : KN.number;
            if (FN && rN) {
              let NN = LN / 100;
              HN && (NN = NN * ("-" == HN ? -1 : 1) + KN.number / nN.doc.lines), LN = Math.round(nN.doc.lines * NN)
            } else FN && HN && (LN = LN * ("-" == HN ? -1 : 1) + KN.number);
            let BN = nN.doc.line(Math.max(1, Math.min(nN.doc.lines, LN))),
              jN = ON.o.cursor(BN.from + Math.max(0, Math.min(dN, BN.length)));
            NN.dispatch({
              effects: [VN, tN.k.scrollIntoView(jN.from, {
                y: "center"
              })],
              selection: jN
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: NN => {
          let {
            state: nN,
            dispatch: eN
          } = NN, {
            bT: VN
          } = nN.selection;
          if (VN.some((NN => NN.from === NN.to))) return (NN => {
            let {
              state: nN,
              dispatch: eN
            } = NN, {
              selection: tN
            } = nN, VN = ON.o.create(tN.bT.map((NN => nN.wordAt(NN.head) || ON.o.cursor(NN.head))), tN.mainIndex);
            return !VN.eq(tN) && (eN(nN.update({
              selection: VN
            })), !0)
          })({
            state: nN,
            dispatch: eN
          });
          let uN = nN.sliceDoc(VN[0].from, VN[0].to);
          if (nN.selection.bT.some((NN => nN.sliceDoc(NN.from, NN.to) != uN))) return !1;
          let HN = function(NN, nN) {
            let {
              main: eN,
              bT: tN
            } = NN.selection, ON = NN.wordAt(eN.head), VN = ON && ON.from == eN.from && ON.to == eN.to;
            for (let uN = !1, HN = new KN(NN.doc, nN, tN[tN.length - 1].to);;) {
              if (HN.next(), !HN.done) {
                if (uN && tN.some((NN => NN.from == HN.value.from))) continue;
                if (VN) {
                  let nN = NN.wordAt(HN.value.from);
                  if (!nN || nN.from != HN.value.from || nN.to != HN.value.to) continue
                }
                return HN.value
              }
              if (uN) return null;
              HN = new KN(NN.doc, nN, 0, Math.max(0, tN[tN.length - 1].from - 1)), uN = !0
            }
          }(nN, uN);
          return !!HN && (eN(nN.update({
            selection: nN.selection.addRange(ON.o.range(HN.from, HN.to), !1),
            effects: tN.k.scrollIntoView(HN.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class Nn {
      constructor(NN) {
        this.view = NN;
        let nN = this.query = NN.state.field(DN).query.spec;

        function eN(NN, nN, eN) {
          return (0, VN.b)("button", {
            class: "cm-button",
            name: NN,
            onclick: nN,
            type: "button"
          }, eN)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, VN.b)("input", {
          value: nN.search,
          placeholder: nn(NN, "Find"),
          "aria-label": nn(NN, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, VN.b)("input", {
          value: nN.replace,
          placeholder: nn(NN, "Replace"),
          "aria-label": nn(NN, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, VN.b)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: nN.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, VN.b)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: nN.regexp,
          onchange: this.commit
        }), this.wordField = (0, VN.b)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: nN.wholeWord,
          onchange: this.commit
        }), this.dom = (0, VN.b)("div", {
          onkeydown: NN => this.keydown(NN),
          class: "cm-search"
        }, [this.searchField, eN("next", (() => UN(NN)), [nn(NN, "next")]), eN("prev", (() => QN(NN)), [nn(NN, "previous")]), eN("select", (() => lN(NN)), [nn(NN, "all")]), (0, VN.b)("label", null, [this.caseField, nn(NN, "match case")]), (0, VN.b)("label", null, [this.reField, nn(NN, "regexp")]), (0, VN.b)("label", null, [this.wordField, nn(NN, "by word")]), ...NN.state.readOnly ? [] : [(0, VN.b)("br"), this.replaceField, eN("replace", (() => xN(NN)), [nn(NN, "replace")]), eN("replaceAll", (() => aN(NN)), [nn(NN, "replace all")])], (0, VN.b)("button", {
          name: "close",
          onclick: () => qN(NN),
          "aria-label": nn(NN, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let NN = new wN({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        NN.eq(this.query) || (this.query = NN, this.view.dispatch({
          effects: CN.of(NN)
        }))
      }
      keydown(NN) {
        (0, tN.eb)(this.view, NN, "search-panel") ? NN.preventDefault(): 13 == NN.keyCode && NN.target == this.searchField ? (NN.preventDefault(), (NN.shiftKey ? QN : UN)(this.view)) : 13 == NN.keyCode && NN.target == this.replaceField && (NN.preventDefault(), xN(this.view))
      }
      update(NN) {
        for (let nN of NN.transactions)
          for (let NN of nN.effects) NN.is(CN) && !NN.value.eq(this.query) && this.setQuery(NN.value)
      }
      setQuery(NN) {
        this.query = NN, this.searchField.value = NN.search, this.replaceField.value = NN.replace, this.caseField.checked = NN.caseSensitive, this.reField.checked = NN.regexp, this.wordField.checked = NN.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(iN).top
      }
    }

    function nn(NN, nN) {
      return NN.state.phrase(nN)
    }
    const en = 30,
      tn = /[\s\.,:;?!]/;

    function On(NN, nN) {
      let {
        from: eN,
        to: ON
      } = nN, VN = NN.state.doc.lineAt(eN), uN = NN.state.doc.lineAt(ON).to, KN = Math.max(VN.from, eN - en), HN = Math.min(uN, ON + en), FN = NN.state.sliceDoc(KN, HN);
      if (KN != VN.from)
        for (let tN = 0; tN < en; tN++)
          if (!tn.test(FN[tN + 1]) && tn.test(FN[tN])) {
            FN = FN.slice(tN);
            break
          } if (HN != uN)
        for (let tN = FN.length - 1; tN > FN.length - en; tN--)
          if (!tn.test(FN[tN - 1]) && tn.test(FN[tN])) {
            FN = FN.slice(0, tN);
            break
          } return tN.k.announce.of(`${NN.state.phrase("current match")}. ${FN} ${NN.state.phrase("on line")} ${VN.number}.`)
    }
    const Vn = tN.k.baseTheme({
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
      un = [DN, ON.y.low(SN), Vn]
  },
  57419: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => yN,
      g: () => Fn,
      k: () => cO,
      m: () => Fu,
      p: () => An,
      s: () => cN,
      w: () => CV,
      x: () => NV,
      z: () => FV,
      A: () => Nu,
      B: () => zV,
      C: () => Bu,
      G: () => gV,
      E: () => Mu,
      J: () => hV,
      N: () => WV,
      O: () => IO,
      S: () => cu,
      W: () => mn,
      Z: () => ZV,
      ab: () => cV,
      eb: () => UO,
      ib: () => Vu,
      lb: () => Ou,
      mb: () => lV
    });
    for (var tN = eN(57415), ON = eN(57422), VN = {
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
      }, uN = {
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
      }, KN = "undefined" != typeof navigator && /Mac/.test(navigator.platform), HN = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), FN = 0; FN < 10; FN++) VN[48 + FN] = VN[96 + FN] = String(FN);
    for (FN = 1; FN <= 24; FN++) VN[FN + 111] = "F" + FN;
    for (FN = 65; FN <= 90; FN++) VN[FN] = String.fromCharCode(FN + 32), uN[FN] = String.fromCharCode(FN);
    for (var fN in VN) uN.hasOwnProperty(fN) || (uN[fN] = VN[fN]);
    var rN = eN(57431);
    let dN = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      LN = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const BN = /Edge\/(\d+)/.exec(dN.userAgent),
      jN = /MSIE \d/.test(dN.userAgent),
      TN = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(dN.userAgent),
      hN = !!(jN || TN || BN),
      RN = !hN && /gecko\/(\d+)/i.test(dN.userAgent),
      XN = !hN && /Chrome\/(\d+)/.exec(dN.userAgent),
      YN = "webkitFontSmoothing" in LN.documentElement.style,
      gN = !hN && /Apple Computer/.test(dN.vendor),
      JN = gN && (/Mobile\/\w+/.test(dN.userAgent) || dN.maxTouchPoints > 2);
    var iN = {
      mac: JN || /Mac/.test(dN.platform),
      windows: /Win/.test(dN.platform),
      linux: /Linux|X11/.test(dN.platform),
      ie: hN,
      ie_version: jN ? LN.documentMode || 6 : TN ? +TN[1] : BN ? +BN[1] : 0,
      gecko: RN,
      gecko_version: RN ? +(/Firefox\/(\d+)/.exec(dN.userAgent) || [0, 0])[1] : 0,
      chrome: !!XN,
      chrome_version: XN ? +XN[1] : 0,
      ios: JN,
      android: /Android\b/.test(dN.userAgent),
      webkit: YN,
      webkit_version: YN ? +(/\bAppleWebKit\/(\d+)/.exec(dN.userAgent) || [0, 0])[1] : 0,
      safari: gN,
      safari_version: gN ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(dN.userAgent) || [0, 0])[1] : 0,
      tabSize: null != LN.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function wN(NN, nN) {
      for (let eN in NN) "class" == eN && nN.class ? nN.class += " " + NN.class : "style" == eN && nN.style ? nN.style += ";" + NN.style : nN[eN] = NN[eN];
      return nN
    }
    const ZN = Object.create(null);

    function bN(NN, nN, eN) {
      if (NN == nN) return !0;
      NN || (NN = ZN), nN || (nN = ZN);
      let tN = Object.keys(NN),
        ON = Object.keys(nN);
      if (tN.length - (eN && tN.indexOf(eN) > -1 ? 1 : 0) != ON.length - (eN && ON.indexOf(eN) > -1 ? 1 : 0)) return !1;
      for (let VN of tN)
        if (VN != eN && (-1 == ON.indexOf(VN) || NN[VN] !== nN[VN])) return !1;
      return !0
    }

    function GN(NN, nN, eN) {
      let tN = !1;
      if (nN)
        for (let ON in nN) eN && ON in eN || (tN = !0, "style" == ON ? NN.style.cssText = "" : NN.removeAttribute(ON));
      if (eN)
        for (let ON in eN) nN && nN[ON] == eN[ON] || (tN = !0, "style" == ON ? NN.style.cssText = eN[ON] : NN.setAttribute(ON, eN[ON]));
      return tN
    }

    function sN(NN) {
      let nN = Object.create(null);
      for (let eN = 0; eN < NN.attributes.length; eN++) {
        let tN = NN.attributes[eN];
        nN[tN.name] = tN.value
      }
      return nN
    }
    class cN {
      eq(NN) {
        return !1
      }
      updateDOM(NN, nN, eN) {
        return !1
      }
      compare(NN) {
        return this == NN || this.constructor == NN.constructor && this.eq(NN)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(NN) {
        return !0
      }
      coordsAt(NN, nN, eN) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(NN) {}
    }
    var oN = function(NN) {
      return NN[NN.Text = 0] = "Text", NN[NN.WidgetBefore = 1] = "WidgetBefore", NN[NN.WidgetAfter = 2] = "WidgetAfter", NN[NN.WidgetRange = 3] = "WidgetRange", NN
    }(oN || (oN = {}));
    class yN extends tN.J {
      constructor(NN, nN, eN, tN) {
        super(), this.startSide = NN, this.endSide = nN, this.widget = eN, this.spec = tN
      }
      get heightRelevant() {
        return !1
      }
      static mark(NN) {
        return new CN(NN)
      }
      static widget(NN) {
        let nN = Math.max(-1e4, Math.min(1e4, NN.side || 0)),
          eN = !!NN.block;
        return nN += eN && !NN.inlineOrder ? nN > 0 ? 3e8 : -4e8 : nN > 0 ? 1e8 : -1e8, new DN(NN, nN, nN, eN, NN.widget || null, !1)
      }
      static replace(NN) {
        let nN, eN, tN = !!NN.block;
        if (NN.isBlockGap) nN = -5e8, eN = 4e8;
        else {
          let {
            start: ON,
            end: VN
          } = pN(NN, tN);
          nN = (ON ? tN ? -3e8 : -1 : 5e8) - 1, eN = 1 + (VN ? tN ? 2e8 : 1 : -6e8)
        }
        return new DN(NN, nN, eN, tN, NN.widget || null, !0)
      }
      static line(NN) {
        return new MN(NN)
      }
      static set(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return tN.G.of(NN, nN)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    yN.none = tN.G.empty;
    class CN extends yN {
      constructor(NN) {
        let {
          start: nN,
          end: eN
        } = pN(NN);
        super(nN ? -1 : 5e8, eN ? 1 : -6e8, null, NN), this.tagName = NN.tagName || "span", this.attrs = NN.class && NN.attributes ? wN(NN.attributes, {
          class: NN.class
        }) : NN.class ? {
          class: NN.class
        } : NN.attributes || ZN
      }
      eq(NN) {
        return this == NN || NN instanceof CN && this.tagName == NN.tagName && bN(this.attrs, NN.attrs)
      }
      range(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN;
        if (NN >= nN) throw new RangeError("Mark decorations may not be empty");
        return super.range(NN, nN)
      }
    }
    CN.prototype.point = !1;
    class MN extends yN {
      constructor(NN) {
        super(-2e8, -2e8, null, NN)
      }
      eq(NN) {
        return NN instanceof MN && this.spec.class == NN.spec.class && bN(this.spec.attributes, NN.spec.attributes)
      }
      range(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN;
        if (nN != NN) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(NN, nN)
      }
    }
    MN.prototype.mapMode = tN.u.TrackBefore, MN.prototype.point = !0;
    class DN extends yN {
      constructor(NN, nN, eN, ON, VN, uN) {
        super(nN, eN, VN, NN), this.block = ON, this.isReplace = uN, this.mapMode = ON ? nN <= 0 ? tN.u.TrackBefore : tN.u.TrackAfter : tN.u.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? oN.WidgetRange : this.startSide <= 0 ? oN.WidgetBefore : oN.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(NN) {
        return NN instanceof DN && (nN = this.widget, eN = NN.widget, nN == eN || !!(nN && eN && nN.compare(eN))) && this.block == NN.block && this.startSide == NN.startSide && this.endSide == NN.endSide;
        var nN, eN
      }
      range(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN;
        if (this.isReplace && (NN > nN || NN == nN && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && nN != NN) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(NN, nN)
      }
    }

    function pN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: eN,
          inclusiveEnd: tN
        } = NN;
      return null == eN && (eN = NN.inclusive), null == tN && (tN = NN.inclusive), {
        start: null !== eN && void 0 !== eN ? eN : nN,
        end: null !== tN && void 0 !== tN ? tN : nN
      }
    }

    function vN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ON = eN.length - 1;
      ON >= 0 && eN[ON] + tN >= NN ? eN[ON] = Math.max(eN[ON], nN) : eN.push(NN, nN)
    }
    DN.prototype.point = !0;
    class IN extends tN.J {
      constructor(NN, nN) {
        super(), this.tagName = NN, this.attributes = nN
      }
      eq(NN) {
        return NN == this || NN instanceof IN && this.tagName == NN.tagName && bN(this.attributes, NN.attributes)
      }
      static create(NN) {
        return new IN(NN.tagName, NN.attributes || ZN)
      }
      static set(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return tN.G.of(NN, nN)
      }
    }

    function SN(NN) {
      let nN;
      return nN = 11 == NN.nodeType ? NN.getSelection ? NN : NN.ownerDocument : NN, nN.getSelection()
    }

    function kN(NN, nN) {
      return !!nN && (NN == nN || NN.contains(1 != nN.nodeType ? nN.parentNode : nN))
    }

    function UN(NN, nN) {
      if (!nN.anchorNode) return !1;
      try {
        return kN(NN, nN.anchorNode)
      } catch (eN) {
        return !1
      }
    }

    function QN(NN) {
      return 3 == NN.nodeType ? tn(NN, 0, NN.nodeValue.length).getClientRects() : 1 == NN.nodeType ? NN.getClientRects() : []
    }

    function lN(NN, nN, eN, tN) {
      return !!eN && (PN(NN, nN, eN, tN, -1) || PN(NN, nN, eN, tN, 1))
    }

    function xN(NN) {
      for (var nN = 0;; nN++)
        if (!(NN = NN.previousSibling)) return nN
    }

    function aN(NN) {
      return 1 == NN.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(NN.nodeName)
    }

    function PN(NN, nN, eN, tN, ON) {
      for (;;) {
        if (NN == eN && nN == tN) return !0;
        if (nN == (ON < 0 ? 0 : EN(NN))) {
          if ("DIV" == NN.nodeName) return !1;
          let eN = NN.parentNode;
          if (!eN || 1 != eN.nodeType) return !1;
          nN = xN(NN) + (ON < 0 ? 0 : 1), NN = eN
        } else {
          if (1 != NN.nodeType) return !1;
          if (1 == (NN = NN.childNodes[nN + (ON < 0 ? -1 : 0)]).nodeType && "false" == NN.contentEditable) return !1;
          nN = ON < 0 ? EN(NN) : 0
        }
      }
    }

    function EN(NN) {
      return 3 == NN.nodeType ? NN.nodeValue.length : NN.childNodes.length
    }

    function mN(NN, nN) {
      let eN = nN ? NN.left : NN.right;
      return {
        left: eN,
        right: eN,
        top: NN.top,
        bottom: NN.bottom
      }
    }

    function WN(NN) {
      let nN = NN.visualViewport;
      return nN ? {
        left: 0,
        right: nN.width,
        top: 0,
        bottom: nN.height
      } : {
        left: 0,
        right: NN.innerWidth,
        top: 0,
        bottom: NN.innerHeight
      }
    }

    function zN(NN, nN) {
      let eN = nN.width / NN.offsetWidth,
        tN = nN.height / NN.offsetHeight;
      return (eN > .995 && eN < 1.005 || !isFinite(eN) || Math.abs(nN.width - NN.offsetWidth) < 1) && (eN = 1), (tN > .995 && tN < 1.005 || !isFinite(tN) || Math.abs(nN.height - NN.offsetHeight) < 1) && (tN = 1), {
        scaleX: eN,
        scaleY: tN
      }
    }

    function qN(NN) {
      let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        eN = NN.ownerDocument,
        tN = null,
        ON = null;
      for (let VN = NN.parentNode; VN && (VN != eN.body && (nN && !tN || !ON));)
        if (1 == VN.nodeType) !ON && VN.scrollHeight > VN.clientHeight && (ON = VN), nN && !tN && VN.scrollWidth > VN.clientWidth && (tN = VN), VN = VN.assignedSlot || VN.parentNode;
        else {
          if (11 != VN.nodeType) break;
          VN = VN.host
        } return {
        x: tN,
        y: ON
      }
    }
    IN.prototype.startSide = IN.prototype.endSide = -1;
    class AN {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(NN) {
        return this.anchorNode == NN.anchorNode && this.anchorOffset == NN.anchorOffset && this.focusNode == NN.focusNode && this.focusOffset == NN.focusOffset
      }
      setRange(NN) {
        let {
          anchorNode: nN,
          focusNode: eN
        } = NN;
        this.set(nN, Math.min(NN.anchorOffset, nN ? EN(nN) : 0), eN, Math.min(NN.focusOffset, eN ? EN(eN) : 0))
      }
      set(NN, nN, eN, tN) {
        this.anchorNode = NN, this.anchorOffset = nN, this.focusNode = eN, this.focusOffset = tN
      }
    }
    let Nn, nn = null;

    function en(NN) {
      if (NN.setActive) return NN.setActive();
      if (nn) return NN.focus(nn);
      let nN = [];
      for (let eN = NN; eN && (nN.push(eN, eN.scrollTop, eN.scrollLeft), eN != eN.ownerDocument); eN = eN.parentNode);
      if (NN.focus(null == nn ? {
          get preventScroll() {
            return nn = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !nn) {
        nn = !1;
        for (let NN = 0; NN < nN.length;) {
          let eN = nN[NN++],
            tN = nN[NN++],
            ON = nN[NN++];
          eN.scrollTop != tN && (eN.scrollTop = tN), eN.scrollLeft != ON && (eN.scrollLeft = ON)
        }
      }
    }

    function tn(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nN,
        tN = Nn || (Nn = document.createRange());
      return tN.setEnd(NN, eN), tN.setStart(NN, nN), tN
    }

    function On(NN, nN, eN, tN) {
      let ON = {
        key: nN,
        code: nN,
        keyCode: eN,
        which: eN,
        cancelable: !0
      };
      tN && ({
        altKey: ON.altKey,
        ctrlKey: ON.ctrlKey,
        shiftKey: ON.shiftKey,
        metaKey: ON.metaKey
      } = tN);
      let VN = new KeyboardEvent("keydown", ON);
      VN.synthetic = !0, NN.dispatchEvent(VN);
      let uN = new KeyboardEvent("keyup", ON);
      return uN.synthetic = !0, NN.dispatchEvent(uN), VN.defaultPrevented || uN.defaultPrevented
    }

    function Vn(NN) {
      return NN instanceof Window ? NN.pageYOffset > Math.max(0, NN.document.documentElement.scrollHeight - NN.innerHeight - 4) : NN.scrollTop > Math.max(1, NN.scrollHeight - NN.clientHeight - 4)
    }

    function un(NN, nN) {
      for (let eN = NN, tN = nN;;) {
        if (3 == eN.nodeType && tN > 0) return {
          node: eN,
          offset: tN
        };
        if (1 == eN.nodeType && tN > 0) {
          if ("false" == eN.contentEditable) return null;
          eN = eN.childNodes[tN - 1], tN = EN(eN)
        } else {
          if (!eN.parentNode || aN(eN)) return null;
          tN = xN(eN), eN = eN.parentNode
        }
      }
    }

    function Kn(NN, nN) {
      for (let eN = NN, tN = nN;;) {
        if (3 == eN.nodeType && tN < eN.nodeValue.length) return {
          node: eN,
          offset: tN
        };
        if (1 == eN.nodeType && tN < eN.childNodes.length) {
          if ("false" == eN.contentEditable) return null;
          eN = eN.childNodes[tN], tN = 0
        } else {
          if (!eN.parentNode || aN(eN)) return null;
          tN = xN(eN) + 1, eN = eN.parentNode
        }
      }
    }
    iN.safari && iN.safari_version >= 26 && (nn = !1);
    class Hn {
      constructor(NN, nN) {
        let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = NN, this.offset = nN, this.precise = eN
      }
      static before(NN, nN) {
        return new Hn(NN.parentNode, xN(NN), nN)
      }
      static after(NN, nN) {
        return new Hn(NN.parentNode, xN(NN) + 1, nN)
      }
    }
    var Fn = function(NN) {
      return NN[NN.LTR = 0] = "LTR", NN[NN.RTL = 1] = "RTL", NN
    }(Fn || (Fn = {}));
    const fn = Fn.LTR,
      rn = Fn.RTL;

    function dn(NN) {
      let nN = [];
      for (let eN = 0; eN < NN.length; eN++) nN.push(1 << +NN[eN]);
      return nN
    }
    const Ln = dn("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      Bn = dn("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      jn = Object.create(null),
      Tn = [];
    for (let Du of ["()", "[]", "{}"]) {
      let NN = Du.charCodeAt(0),
        nN = Du.charCodeAt(1);
      jn[NN] = nN, jn[nN] = -NN
    }

    function hn(NN) {
      return NN <= 247 ? Ln[NN] : 1424 <= NN && NN <= 1524 ? 2 : 1536 <= NN && NN <= 1785 ? Bn[NN - 1536] : 1774 <= NN && NN <= 2220 ? 4 : 8192 <= NN && NN <= 8204 ? 256 : 64336 <= NN && NN <= 65023 ? 4 : 1
    }
    const Rn = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class Xn {
      get dir() {
        return this.level % 2 ? rn : fn
      }
      constructor(NN, nN, eN) {
        this.from = NN, this.to = nN, this.level = eN
      }
      side(NN, nN) {
        return this.dir == nN == NN ? this.to : this.from
      }
      forward(NN, nN) {
        return NN == (this.dir == nN)
      }
      static find(NN, nN, eN, tN) {
        let ON = -1;
        for (let VN = 0; VN < NN.length; VN++) {
          let uN = NN[VN];
          if (uN.from <= nN && uN.to >= nN) {
            if (uN.level == eN) return VN;
            (ON < 0 || (0 != tN ? tN < 0 ? uN.from < nN : uN.to > nN : NN[ON].level > uN.level)) && (ON = VN)
          }
        }
        if (ON < 0) throw new RangeError("Index out of range");
        return ON
      }
    }

    function Yn(NN, nN) {
      if (NN.length != nN.length) return !1;
      for (let eN = 0; eN < NN.length; eN++) {
        let tN = NN[eN],
          ON = nN[eN];
        if (tN.from != ON.from || tN.to != ON.to || tN.direction != ON.direction || !Yn(tN.inner, ON.inner)) return !1
      }
      return !0
    }
    const gn = [];

    function Jn(NN, nN, eN, tN, ON, VN, uN) {
      let KN = tN % 2 ? 2 : 1;
      if (tN % 2 == ON % 2)
        for (let HN = nN, FN = 0; HN < eN;) {
          let nN = !0,
            fN = !1;
          if (FN == VN.length || HN < VN[FN].from) {
            let NN = gn[HN];
            NN != KN && (nN = !1, fN = 16 == NN)
          }
          let rN = nN || 1 != KN ? null : [],
            dN = nN ? tN : tN + 1,
            LN = HN;
          NN: for (;;)
            if (FN < VN.length && LN == VN[FN].from) {
              if (fN) break NN;
              let BN = VN[FN];
              if (!nN)
                for (let NN = BN.to, nN = FN + 1;;) {
                  if (NN == eN) break NN;
                  if (!(nN < VN.length && VN[nN].from == NN)) {
                    if (gn[NN] == KN) break NN;
                    break
                  }
                  NN = VN[nN++].to
                }
              if (FN++, rN) rN.push(BN);
              else {
                BN.from > HN && uN.push(new Xn(HN, BN.from, dN)), wn(NN, BN.direction == fn != !(dN % 2) ? tN + 1 : tN, ON, BN.inner, BN.from, BN.to, uN), HN = BN.to
              }
              LN = BN.to
            } else {
              if (LN == eN || (nN ? gn[LN] != KN : gn[LN] == KN)) break;
              LN++
            } rN ? Jn(NN, HN, LN, tN + 1, ON, rN, uN) : HN < LN && uN.push(new Xn(HN, LN, dN)), HN = LN
        } else
          for (let HN = eN, FN = VN.length; HN > nN;) {
            let eN = !0,
              fN = !1;
            if (!FN || HN > VN[FN - 1].to) {
              let NN = gn[HN - 1];
              NN != KN && (eN = !1, fN = 16 == NN)
            }
            let rN = eN || 1 != KN ? null : [],
              dN = eN ? tN : tN + 1,
              LN = HN;
            NN: for (;;)
              if (FN && LN == VN[FN - 1].to) {
                if (fN) break NN;
                let BN = VN[--FN];
                if (!eN)
                  for (let NN = BN.from, eN = FN;;) {
                    if (NN == nN) break NN;
                    if (!eN || VN[eN - 1].to != NN) {
                      if (gn[NN - 1] == KN) break NN;
                      break
                    }
                    NN = VN[--eN].from
                  }
                if (rN) rN.push(BN);
                else {
                  BN.to < HN && uN.push(new Xn(BN.to, HN, dN)), wn(NN, BN.direction == fn != !(dN % 2) ? tN + 1 : tN, ON, BN.inner, BN.from, BN.to, uN), HN = BN.from
                }
                LN = BN.from
              } else {
                if (LN == nN || (eN ? gn[LN - 1] != KN : gn[LN - 1] == KN)) break;
                LN--
              } rN ? Jn(NN, LN, HN, tN + 1, ON, rN, uN) : LN < HN && uN.push(new Xn(LN, HN, dN)), HN = LN
          }
    }

    function wn(NN, nN, eN, tN, ON, VN, uN) {
      let KN = nN % 2 ? 2 : 1;
      ! function(NN, nN, eN, tN, ON) {
        for (let VN = 0; VN <= tN.length; VN++) {
          let uN = VN ? tN[VN - 1].to : nN,
            KN = VN < tN.length ? tN[VN].from : eN,
            HN = VN ? 256 : ON;
          for (let nN = uN, eN = HN, tN = HN; nN < KN; nN++) {
            let ON = hn(NN.charCodeAt(nN));
            512 == ON ? ON = eN : 8 == ON && 4 == tN && (ON = 16), gn[nN] = 4 == ON ? 2 : ON, 7 & ON && (tN = ON), eN = ON
          }
          for (let NN = uN, nN = HN, tN = HN; NN < KN; NN++) {
            let ON = gn[NN];
            if (128 == ON) NN < KN - 1 && nN == gn[NN + 1] && 24 & nN ? ON = gn[NN] = nN : gn[NN] = 256;
            else if (64 == ON) {
              let ON = NN + 1;
              for (; ON < KN && 64 == gn[ON];) ON++;
              let VN = NN && 8 == nN || ON < eN && 8 == gn[ON] ? 1 == tN ? 1 : 8 : 256;
              for (let nN = NN; nN < ON; nN++) gn[nN] = VN;
              NN = ON - 1
            } else 8 == ON && 1 == tN && (gn[NN] = 1);
            nN = ON, 7 & ON && (tN = ON)
          }
        }
      }(NN, ON, VN, tN, KN),
      function(NN, nN, eN, tN, ON) {
        let VN = 1 == ON ? 2 : 1;
        for (let uN = 0, KN = 0, HN = 0; uN <= tN.length; uN++) {
          let FN = uN ? tN[uN - 1].to : nN,
            fN = uN < tN.length ? tN[uN].from : eN;
          for (let nN, eN, tN, uN = FN; uN < fN; uN++)
            if (eN = jn[nN = NN.charCodeAt(uN)])
              if (eN < 0) {
                for (let NN = KN - 3; NN >= 0; NN -= 3)
                  if (Tn[NN + 1] == -eN) {
                    let nN = Tn[NN + 2],
                      eN = 2 & nN ? ON : 4 & nN ? 1 & nN ? VN : ON : 0;
                    eN && (gn[uN] = gn[Tn[NN]] = eN), KN = NN;
                    break
                  }
              } else {
                if (189 == Tn.length) break;
                Tn[KN++] = uN, Tn[KN++] = nN, Tn[KN++] = HN
              }
          else if (2 == (tN = gn[uN]) || 1 == tN) {
            let NN = tN == ON;
            HN = NN ? 0 : 1;
            for (let nN = KN - 3; nN >= 0; nN -= 3) {
              let eN = Tn[nN + 2];
              if (2 & eN) break;
              if (NN) Tn[nN + 2] |= 2;
              else {
                if (4 & eN) break;
                Tn[nN + 2] |= 4
              }
            }
          }
        }
      }(NN, ON, VN, tN, KN),
      function(NN, nN, eN, tN) {
        for (let ON = 0, VN = tN; ON <= eN.length; ON++) {
          let uN = ON ? eN[ON - 1].to : NN,
            KN = ON < eN.length ? eN[ON].from : nN;
          for (let HN = uN; HN < KN;) {
            let uN = gn[HN];
            if (256 == uN) {
              let uN = HN + 1;
              for (;;)
                if (uN == KN) {
                  if (ON == eN.length) break;
                  uN = eN[ON++].to, KN = ON < eN.length ? eN[ON].from : nN
                } else {
                  if (256 != gn[uN]) break;
                  uN++
                } let FN = 1 == VN,
                fN = FN == (1 == (uN < nN ? gn[uN] : tN)) ? FN ? 1 : 2 : tN;
              for (let nN = uN, tN = ON, VN = tN ? eN[tN - 1].to : NN; nN > HN;) nN == VN && (nN = eN[--tN].from, VN = tN ? eN[tN - 1].to : NN), gn[--nN] = fN;
              HN = uN
            } else VN = uN, HN++
          }
        }
      }(ON, VN, tN, KN), Jn(NN, ON, VN, nN, eN, tN, uN)
    }

    function Zn(NN, nN, eN) {
      if (!NN) return [new Xn(0, 0, nN == rn ? 1 : 0)];
      if (nN == fn && !eN.length && !Rn.test(NN)) return bn(NN.length);
      if (eN.length)
        for (; NN.length > gn.length;) gn[gn.length] = 256;
      let tN = [],
        ON = nN == fn ? 0 : 1;
      return wn(NN, ON, ON, eN, 0, NN.length, tN), tN
    }

    function bn(NN) {
      return [new Xn(0, NN, 0)]
    }
    let Gn = "";

    function sn(NN, nN, eN, ON, VN) {
      var uN;
      let KN = ON.head - NN.from,
        HN = Xn.find(nN, KN, null !== (uN = ON.bidiLevel) && void 0 !== uN ? uN : -1, ON.assoc),
        FN = nN[HN],
        fN = FN.side(VN, eN);
      if (KN == fN) {
        let NN = HN += VN ? 1 : -1;
        if (NN < 0 || NN >= nN.length) return null;
        FN = nN[HN = NN], KN = FN.side(!VN, eN), fN = FN.side(VN, eN)
      }
      let rN = (0, tN.fb)(NN.text, KN, FN.forward(VN, eN));
      (rN < FN.from || rN > FN.to) && (rN = fN), Gn = NN.text.slice(Math.min(KN, rN), Math.max(KN, rN));
      let dN = HN == (VN ? nN.length - 1 : 0) ? null : nN[HN + (VN ? 1 : -1)];
      return dN && rN == fN && dN.level + (VN ? 0 : 1) < FN.level ? tN.o.cursor(dN.side(!VN, eN) + NN.from, dN.forward(VN, eN) ? 1 : -1, dN.level) : tN.o.cursor(rN + NN.from, FN.forward(VN, eN) ? -1 : 1, FN.level)
    }

    function cn(NN, nN, eN) {
      for (let tN = nN; tN < eN; tN++) {
        let nN = hn(NN.charCodeAt(tN));
        if (1 == nN) return fn;
        if (2 == nN || 4 == nN) return rn
      }
      return fn
    }
    const yn = tN.r.define(),
      Cn = tN.r.define(),
      Mn = tN.r.define(),
      Dn = tN.r.define(),
      pn = tN.r.define(),
      vn = tN.r.define(),
      In = tN.r.define(),
      Sn = tN.r.define(),
      kn = tN.r.define(),
      Un = tN.r.define({
        combine: NN => NN.some((NN => NN))
      }),
      Qn = tN.r.define({
        combine: NN => NN.some((NN => NN))
      }),
      xn = tN.r.define();
    class an {
      constructor(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = NN, this.y = nN, this.x = eN, this.yMargin = tN, this.xMargin = ON, this.isSnapshot = VN
      }
      map(NN) {
        return NN.empty ? this : new an(this.range.map(NN), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(NN) {
        return this.range.to <= NN.doc.length ? this : new an(tN.o.cursor(NN.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const Pn = tN.L.define({
        map: (NN, nN) => NN.map(nN)
      }),
      En = tN.L.define();

    function mn(NN, nN, eN) {
      let tN = NN.facet(Dn);
      tN.length ? tN[0](nN) : window.onerror && window.onerror(String(nN), eN, void 0, void 0, nN) || (eN ? console.error(eN + ":", nN) : console.error(nN))
    }
    const Wn = tN.r.define({
      combine: NN => !NN.length || NN[0]
    });
    let zn = 0;
    const qn = tN.r.define({
      combine: NN => NN.filter(((nN, eN) => {
        for (let tN = 0; tN < eN; tN++)
          if (NN[tN].plugin == nN.plugin) return !1;
        return !0
      }))
    });
    class An {
      constructor(NN, nN, eN, tN, ON) {
        this.id = NN, this.create = nN, this.domEventHandlers = eN, this.domEventObservers = tN, this.baseExtensions = ON(this), this.extension = this.baseExtensions.concat(qn.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(NN) {
        return this.baseExtensions.concat(qn.of({
          plugin: this,
          arg: NN
        }))
      }
      static define(NN, nN) {
        const {
          eventHandlers: eN,
          eventObservers: tN,
          provide: ON,
          Yn: VN
        } = nN || {};
        return new An(zn++, NN, eN, tN, (NN => {
          let nN = [];
          return VN && nN.push(te.of((nN => {
            let eN = nN.plugin(NN);
            return eN ? VN(eN) : yN.none
          }))), ON && nN.push(ON(NN)), nN
        }))
      }
      static fromClass(NN, nN) {
        return An.define(((nN, eN) => new NN(nN, eN)), nN)
      }
    }
    class Ne {
      constructor(NN) {
        this.spec = NN, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(NN) {
        if (this.value) {
          if (this.mustUpdate) {
            let NN = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(NN)
            } catch (nN) {
              if (mn(NN.state, nN, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (eN) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(NN, this.spec.arg)
        } catch (nN) {
          mn(NN.state, nN, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(NN) {
        var nN;
        if (null === (nN = this.value) || void 0 === nN ? void 0 : nN.destroy) try {
          this.value.destroy()
        } catch (eN) {
          mn(NN.state, eN, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const ne = tN.r.define(),
      ee = tN.r.define(),
      te = tN.r.define(),
      Oe = tN.r.define(),
      Ve = tN.r.define(),
      ue = tN.r.define(),
      Ke = tN.r.define();

    function He(NN, nN) {
      let eN = NN.state.facet(Ke);
      if (!eN.length) return eN;
      let ON = eN.map((nN => nN instanceof Function ? nN(NN) : nN)),
        VN = [];
      return tN.G.spans(ON, nN.from, nN.to, {
        point() {},
        span(NN, eN, tN, ON) {
          let uN = NN - nN.from,
            KN = eN - nN.from,
            HN = VN;
          for (let VN = tN.length - 1; VN >= 0; VN--, ON--) {
            let NN, eN = tN[VN].spec.bidiIsolate;
            if (null == eN && (eN = cn(nN.text, uN, KN)), ON > 0 && HN.length && (NN = HN[HN.length - 1]).to == uN && NN.direction == eN) NN.to = KN, HN = NN.inner;
            else {
              let NN = {
                from: uN,
                to: KN,
                direction: eN,
                inner: []
              };
              HN.push(NN), HN = NN.inner
            }
          }
        }
      }), VN
    }
    const Fe = tN.r.define();

    function fe(NN) {
      let nN = 0,
        eN = 0,
        tN = 0,
        ON = 0;
      for (let VN of NN.state.facet(Fe)) {
        let uN = VN(NN);
        uN && (null != uN.left && (nN = Math.max(nN, uN.left)), null != uN.right && (eN = Math.max(eN, uN.right)), null != uN.top && (tN = Math.max(tN, uN.top)), null != uN.bottom && (ON = Math.max(ON, uN.bottom)))
      }
      return {
        left: nN,
        right: eN,
        top: tN,
        bottom: ON
      }
    }
    const re = tN.r.define();
    class de {
      constructor(NN, nN, eN, tN) {
        this.fromA = NN, this.toA = nN, this.fromB = eN, this.toB = tN
      }
      join(NN) {
        return new de(Math.min(this.fromA, NN.fromA), Math.max(this.toA, NN.toA), Math.min(this.fromB, NN.fromB), Math.max(this.toB, NN.toB))
      }
      addToSet(NN) {
        let nN = NN.length,
          eN = this;
        for (; nN > 0; nN--) {
          let tN = NN[nN - 1];
          if (!(tN.fromA > eN.toA)) {
            if (tN.toA < eN.fromA) break;
            eN = eN.join(tN), NN.splice(nN - 1, 1)
          }
        }
        return NN.splice(nN, 0, eN), NN
      }
      static extendWithRanges(NN, nN) {
        if (0 == nN.length) return NN;
        let eN = [];
        for (let tN = 0, ON = 0, VN = 0;;) {
          let uN = tN < NN.length ? NN[tN].fromB : 1e9,
            KN = ON < nN.length ? nN[ON] : 1e9,
            HN = Math.min(uN, KN);
          if (1e9 == HN) break;
          let FN = HN + VN,
            fN = HN,
            rN = FN;
          for (;;)
            if (ON < nN.length && nN[ON] <= fN) {
              let eN = nN[ON + 1];
              ON += 2, fN = Math.max(fN, eN);
              for (let nN = tN; nN < NN.length && NN[nN].fromB <= fN; nN++) VN = NN[nN].toA - NN[nN].toB;
              rN = Math.max(rN, eN + VN)
            } else {
              if (!(tN < NN.length && NN[tN].fromB <= fN)) break;
              {
                let nN = NN[tN++];
                fN = Math.max(fN, nN.toB), rN = Math.max(rN, nN.toA), VN = nN.toA - nN.toB
              }
            } eN.push(new de(FN, rN, HN, fN))
        }
        return eN
      }
    }
    class Le {
      constructor(NN, nN, eN) {
        this.view = NN, this.state = nN, this.transactions = eN, this.flags = 0, this.startState = NN.state, this.changes = tN.ChangeSet.empty(this.startState.doc.length);
        for (let tN of eN) this.changes = this.changes.compose(tN.changes);
        let ON = [];
        this.changes.iterChangedRanges(((NN, nN, eN, tN) => ON.push(new de(NN, nN, eN, tN)))), this.changedRanges = ON
      }
      static create(NN, nN, eN) {
        return new Le(NN, nN, eN)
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
        return this.transactions.some((NN => NN.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const Be = [];
    class je {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = NN, this.length = nN, this.flags = eN, this.parent = null, NN.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return Be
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
      sync(NN) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let NN = this.domAttrs;
          NN && function(NN, nN) {
            for (let eN = NN.attributes.length - 1; eN >= 0; eN--) {
              let tN = NN.attributes[eN].name;
              null == nN[tN] && NN.removeAttribute(tN)
            }
            for (let eN in nN) {
              let tN = nN[eN];
              "style" == eN ? NN.style.cssText = tN : NN.getAttribute(eN) != tN && NN.setAttribute(eN, tN)
            }
          }(this.dom, NN)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(NN) {
        this.dom = NN, NN.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let eN of this.children) {
          if (eN == NN) return nN;
          nN += eN.length + eN.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(NN) {
        return this.posBefore(NN) + NN.length
      }
      covers(NN) {
        return !0
      }
      coordsIn(NN, nN) {
        return null
      }
      domPosFor(NN, nN) {
        let eN = xN(this.dom),
          tN = this.length ? NN > 0 : nN > 0;
        return new Hn(this.parent.dom, eN + (tN ? 1 : 0), 0 == NN || NN == this.length)
      }
      markDirty(NN) {
        this.flags &= -3, NN && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let NN = this; NN; NN = NN.parent)
          if (NN instanceof Re) return NN;
        return null
      }
      static get(NN) {
        return NN.cmTile
      }
    }
    class Te extends je {
      constructor(NN) {
        super(NN, 0), this._children = []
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
      append(NN) {
        this.children.push(NN), NN.parent = this
      }
      sync(NN) {
        if (2 & this.flags) return;
        super.sync(NN);
        let nN, eN = this.dom,
          tN = null,
          ON = (null === NN || void 0 === NN ? void 0 : NN.node) == eN ? NN : null,
          VN = 0;
        for (let uN of this.children) {
          if (uN.sync(NN), VN += uN.length + uN.breakAfter, nN = tN ? tN.nextSibling : eN.firstChild, ON && nN != uN.dom && (ON.written = !0), uN.dom.parentNode == eN)
            for (; nN && nN != uN.dom;) nN = he(nN);
          else eN.insertBefore(uN.dom, nN);
          tN = uN.dom
        }
        for (nN = tN ? tN.nextSibling : eN.firstChild, ON && nN && (ON.written = !0); nN;) nN = he(nN);
        this.length = VN
      }
    }

    function he(NN) {
      let nN = NN.nextSibling;
      return NN.parentNode.removeChild(NN), nN
    }
    class Re extends Te {
      constructor(NN, nN) {
        super(nN), this.view = NN
      }
      owns(NN) {
        for (; NN; NN = NN.parent)
          if (NN == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(NN) {
        for (;;) {
          if (!NN) return null;
          let nN = je.get(NN);
          if (nN && this.owns(nN)) return nN;
          NN = NN.parentNode
        }
      }
      blockTiles(NN) {
        for (let nN = [], eN = this, tN = 0, ON = 0;;)
          if (tN == eN.children.length) {
            if (!nN.length) return;
            eN = eN.parent, eN.breakAfter && ON++, tN = nN.pop()
          } else {
            let VN = eN.children[tN++];
            if (VN instanceof Xe) nN.push(tN), eN = VN, tN = 0;
            else {
              let nN = ON + VN.length,
                eN = NN(VN, ON);
              if (void 0 !== eN) return eN;
              ON = nN + VN.breakAfter
            }
          }
      }
      resolveBlock(NN, nN) {
        let eN, tN, ON = -1,
          VN = -1;
        if (this.blockTiles(((uN, KN) => {
            let HN = KN + uN.length;
            if (NN >= KN && NN <= HN) {
              if (uN.isWidget() && nN >= -1 && nN <= 1) {
                if (32 & uN.flags) return !0;
                16 & uN.flags && (eN = void 0)
              }(KN < NN || NN == HN && (nN < -1 ? uN.length : uN.covers(1))) && (!eN || !uN.isWidget() && eN.isWidget()) && (eN = uN, ON = NN - KN), (HN > NN || NN == KN && (nN > 1 ? uN.length : uN.covers(-1))) && (!tN || !uN.isWidget() && tN.isWidget()) && (tN = uN, VN = NN - KN)
            }
          })), !eN && !tN) throw new Error("No tile at position " + NN);
        return eN && nN < 0 || !tN ? {
          tile: eN,
          offset: ON
        } : {
          tile: tN,
          offset: VN
        }
      }
    }
    class Xe extends Te {
      constructor(NN, nN) {
        super(NN), this.wrapper = nN
      }
      isBlock() {
        return !0
      }
      covers(NN) {
        return !!this.children.length && (NN < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (NN, nN) {
        let eN = new Xe(nN || document.createElement(NN.tagName), NN);
        return nN || (eN.flags |= 4), eN
      }
    }
    class Ye extends Te {
      constructor(NN, nN) {
        super(NN), this.attrs = nN
      }
      isLine() {
        return !0
      }
      static start(NN, nN, eN) {
        let tN = new Ye(nN || document.createElement("div"), NN);
        return nN && eN || (tN.flags |= 4), tN
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(NN, nN, eN) {
        let tN = null,
          ON = -1,
          VN = null,
          uN = -1;
        ! function NN(KN, HN) {
          for (let FN = 0, fN = 0; FN < KN.children.length && fN <= HN; FN++) {
            let rN = KN.children[FN],
              dN = fN + rN.length;
            dN >= HN && (rN.isComposite() ? NN(rN, HN - fN) : (!VN || VN.isHidden && (nN > 0 || eN && ge(VN, rN))) && (dN > HN || 32 & rN.flags) ? (VN = rN, uN = HN - fN) : (fN < HN || 16 & rN.flags && !rN.isHidden) && (tN = rN, ON = HN - fN)), fN = dN
          }
        }(this, NN);
        let KN = (nN < 0 ? tN : VN) || tN || VN;
        return KN ? {
          tile: KN,
          offset: KN == tN ? ON : uN
        } : null
      }
      coordsIn(NN, nN) {
        let eN = this.resolveInline(NN, nN, !0);
        return eN ? eN.tile.coordsIn(Math.max(0, eN.offset), nN) : function(NN) {
          let nN = NN.dom.lastChild;
          if (!nN) return NN.dom.getBoundingClientRect();
          let eN = QN(nN);
          return eN[eN.length - 1] || null
        }(this)
      }
      domIn(NN, nN) {
        let eN = this.resolveInline(NN, nN);
        if (eN) {
          let {
            tile: NN,
            offset: tN
          } = eN;
          if (this.dom.contains(NN.dom)) return NN.isText() ? new Hn(NN.dom, Math.min(NN.dom.nodeValue.length, tN)) : NN.domPosFor(tN, 16 & NN.flags ? 1 : 32 & NN.flags ? -1 : nN);
          let ON = eN.tile.parent,
            VN = !1;
          for (let nN of ON.children) {
            if (VN) return new Hn(nN.dom, 0);
            nN == eN.tile && (VN = !0)
          }
        }
        return new Hn(this.dom, 0)
      }
    }

    function ge(NN, nN) {
      let eN = NN.coordsIn(0, 1),
        tN = nN.coordsIn(0, 1);
      return eN && tN && tN.top < eN.bottom
    }
    class Je extends Te {
      constructor(NN, nN) {
        super(NN), this.mark = nN
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (NN, nN) {
        let eN = new Je(nN || document.createElement(NN.tagName), NN);
        return nN || (eN.flags |= 4), eN
      }
    }
    class ie extends je {
      constructor(NN, nN) {
        super(NN, nN.length), this.text = nN
      }
      sync(NN) {
        2 & this.flags || (super.sync(NN), this.dom.nodeValue != this.text && (NN && NN.node == this.dom && (NN.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(NN, nN) {
        let eN = this.dom.nodeValue.length;
        NN > eN && (NN = eN);
        let tN = NN,
          ON = NN,
          VN = 0;
        0 == NN && nN < 0 || NN == eN && nN >= 0 ? iN.chrome || iN.gecko || (NN ? (tN--, VN = 1) : ON < eN && (ON++, VN = -1)) : nN < 0 ? tN-- : ON < eN && ON++;
        let uN = tn(this.dom, tN, ON).getClientRects();
        if (!uN.length) return null;
        let KN = uN[(VN ? VN < 0 : nN >= 0) ? 0 : uN.length - 1];
        return iN.safari && !VN && 0 == KN.width && (KN = Array.prototype.find.call(uN, (NN => NN.width)) || KN), VN ? mN(KN, VN < 0) : KN || null
      }
      static of (NN, nN) {
        let eN = new ie(nN || document.createTextNode(NN), NN);
        return nN || (eN.flags |= 2), eN
      }
    }
    class we extends je {
      constructor(NN, nN, eN, tN) {
        super(NN, nN, tN), this.widget = eN
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(NN) {
        return !(48 & this.flags) && (this.flags & (NN < 0 ? 64 : 128)) > 0
      }
      coordsIn(NN, nN) {
        return this.coordsInWidget(NN, nN, !1)
      }
      coordsInWidget(NN, nN, eN) {
        let tN = this.widget.coordsAt(this.dom, NN, nN);
        if (tN) return tN;
        if (eN) return mN(this.dom.getBoundingClientRect(), this.length ? 0 == NN : nN <= 0);
        {
          let nN = this.dom.getClientRects(),
            eN = null;
          if (!nN.length) return null;
          let tN = !!(16 & this.flags) || !(32 & this.flags) && NN > 0;
          for (let ON = tN ? nN.length - 1 : 0; eN = nN[ON], !(NN > 0 ? 0 == ON : ON == nN.length - 1 || eN.top < eN.bottom); ON += tN ? -1 : 1);
          return mN(eN, !tN)
        }
      }
      get overrideDOMText() {
        if (!this.length) return tN.Q.empty;
        let {
          root: NN
        } = this;
        if (!NN) return tN.Q.empty;
        let nN = this.posAtStart;
        return NN.view.state.doc.slice(nN, nN + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (NN, nN, eN, tN, ON) {
        return ON || (ON = NN.toDOM(nN), NN.editable || (ON.contentEditable = "false")), new we(ON, eN, NN, tN)
      }
    }
    class Ze extends je {
      constructor(NN) {
        let nN = document.createElement("img");
        nN.className = "cm-widgetBuffer", nN.setAttribute("aria-hidden", "true"), super(nN, 0, NN)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return tN.Q.empty
      }
      coordsIn(NN) {
        return this.dom.getBoundingClientRect()
      }
    }
    class be {
      constructor(NN) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = NN
      }
      advance(NN, nN, eN) {
        let {
          tile: tN,
          index: ON,
          beforeBreak: VN,
          parents: uN
        } = this;
        for (; NN || nN > 0;)
          if (tN.isComposite())
            if (VN) {
              if (!NN) break;
              eN && eN.break(), NN--, VN = !1
            } else if (ON == tN.children.length) {
          if (!NN && !uN.length) break;
          eN && eN.leave(tN), VN = !!tN.breakAfter, ({
            tile: tN,
            index: ON
          } = uN.pop()), ON++
        } else {
          let KN = tN.children[ON],
            HN = KN.breakAfter;
          !(nN > 0 ? KN.length <= NN : KN.length < NN) || eN && !1 === eN.skip(KN, 0, KN.length) && KN.isComposite ? (uN.push({
            tile: tN,
            index: ON
          }), tN = KN, ON = 0, eN && KN.isComposite() && eN.enter(KN)) : (VN = !!HN, ON++, NN -= KN.length)
        } else if (ON == tN.length) VN = !!tN.breakAfter, ({
          tile: tN,
          index: ON
        } = uN.pop()), ON++;
        else {
          if (!NN) break;
          {
            let nN = Math.min(NN, tN.length - ON);
            eN && eN.skip(tN, ON, ON + nN), NN -= nN, ON += nN
          }
        }
        return this.tile = tN, this.index = ON, this.beforeBreak = VN, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Ge {
      constructor(NN, nN, eN, tN) {
        this.from = NN, this.to = nN, this.wrapper = eN, this.rank = tN
      }
    }
    class se {
      constructor(NN, nN, eN) {
        this.cache = NN, this.root = nN, this.blockWrappers = eN, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(NN, nN, eN, tN) {
        var ON;
        this.flushBuffer();
        let VN = this.ensureMarks(nN, eN),
          uN = VN.lastChild;
        if (uN && uN.isText() && !(8 & uN.flags) && uN.length + NN.length < 512) {
          this.cache.reused.set(uN, 2), (VN.children[VN.children.length - 1] = new ie(uN.dom, uN.text + NN)).parent = VN
        } else VN.append(tN || ie.of(NN, null === (ON = this.cache.find(ie)) || void 0 === ON ? void 0 : ON.dom));
        this.pos += NN.length, this.afterWidget = null
      }
      addComposition(NN, nN) {
        let eN = this.curLine;
        eN.dom != nN.line.dom && (eN.setDOM(this.cache.reused.has(nN.line) ? pe(nN.line.dom) : nN.line.dom), this.cache.reused.set(nN.line, 2));
        let tN = eN;
        for (let uN = nN.marks.length - 1; uN >= 0; uN--) {
          let NN = nN.marks[uN],
            eN = tN.lastChild;
          if (eN instanceof Je && eN.mark.eq(NN.mark)) eN.dom != NN.dom && eN.setDOM(pe(NN.dom)), tN = eN;
          else {
            if (this.cache.reused.get(NN)) {
              let nN = je.get(NN.dom);
              nN && nN.setDOM(pe(NN.dom))
            }
            let nN = Je.of(NN.mark, NN.dom);
            tN.append(nN), tN = nN
          }
          this.cache.reused.set(NN, 2)
        }
        let ON = je.get(NN.text);
        ON && this.cache.reused.set(ON, 2);
        let VN = new ie(NN.text, NN.text.nodeValue);
        VN.flags |= 8, tN.append(VN)
      }
      addInlineWidget(NN, nN, eN) {
        let tN = this.afterWidget && 48 & NN.flags && (48 & this.afterWidget.flags) == (48 & NN.flags);
        tN || this.flushBuffer();
        let ON = this.ensureMarks(nN, eN);
        tN || 16 & NN.flags || ON.append(this.getBuffer(1)), ON.append(NN), this.pos += NN.length, this.afterWidget = NN
      }
      addMark(NN, nN, eN) {
        this.flushBuffer(), this.ensureMarks(nN, eN).append(NN), this.pos += NN.length, this.afterWidget = null
      }
      addBlockWidget(NN) {
        this.getBlockPos().append(NN), this.pos += NN.length, this.lastBlock = NN, this.endLine()
      }
      continueWidget(NN) {
        (this.afterWidget || this.lastBlock).length += NN, this.pos += NN
      }
      addLineStart(NN, nN) {
        var eN;
        NN || (NN = De);
        let tN = Ye.start(NN, nN || (null === (eN = this.cache.find(Ye)) || void 0 === eN ? void 0 : eN.dom), !!nN);
        this.getBlockPos().append(this.lastBlock = this.curLine = tN)
      }
      addLine(NN) {
        this.getBlockPos().append(NN), this.pos += NN.length, this.lastBlock = NN, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(NN) {
        this.blockPosCovered() || this.addLineStart(NN)
      }
      ensureLine(NN) {
        this.curLine || this.addLineStart(NN)
      }
      ensureMarks(NN, nN) {
        var eN;
        let tN = this.curLine;
        for (let ON = NN.length - 1; ON >= 0; ON--) {
          let VN, uN = NN[ON];
          if (nN > 0 && (VN = tN.lastChild) && VN instanceof Je && VN.mark.eq(uN)) tN = VN, nN--;
          else {
            let NN = Je.of(uN, null === (eN = this.cache.find(Je, (NN => NN.mark.eq(uN)))) || void 0 === eN ? void 0 : eN.dom);
            tN.append(NN), tN = NN, nN = 0
          }
        }
        return tN
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let NN = this.curLine.lastChild;
          NN && Me(this.curLine, !1) && ("BR" == NN.dom.nodeName || !NN.isWidget() || iN.ios && Me(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(Ie, 0, 32) || new we(Ie.toDOM(), 0, Ie, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let NN = this.wrappers.length - 1; NN >= 0; NN--) this.wrappers[NN].to < this.pos && this.wrappers.splice(NN, 1);
        for (let NN = this.blockWrappers; NN.value && NN.from <= this.pos; NN.next())
          if (NN.to >= this.pos) {
            let nN = new Ge(NN.from, NN.to, NN.value, NN.rank),
              eN = this.wrappers.length;
            for (; eN > 0 && (this.wrappers[eN - 1].rank - nN.rank || this.wrappers[eN - 1].to - nN.to) < 0;) eN--;
            this.wrappers.splice(eN, 0, nN)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var NN;
        this.updateBlockWrappers();
        let nN = this.root;
        for (let eN of this.wrappers) {
          let tN = nN.lastChild;
          if (eN.from < this.pos && tN instanceof Xe && tN.wrapper.eq(eN.wrapper)) nN = tN;
          else {
            let tN = Xe.of(eN.wrapper, null === (NN = this.cache.find(Xe, (NN => NN.wrapper.eq(eN.wrapper)))) || void 0 === NN ? void 0 : NN.dom);
            nN.append(tN), nN = tN
          }
        }
        return nN
      }
      blockPosCovered() {
        let NN = this.lastBlock;
        return null != NN && !NN.breakAfter && (!NN.isWidget() || (160 & NN.flags) > 0)
      }
      getBuffer(NN) {
        let nN = 2 | (NN < 0 ? 16 : 32),
          eN = this.cache.find(Ze, void 0, 1);
        return eN && (eN.flags = nN), eN || new Ze(nN)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class ce {
      constructor(NN) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = NN.iter()
      }
      skip(NN) {
        this.textOff + NN <= this.text.length ? this.textOff += NN : (this.skipCount += NN - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(NN) {
        if (this.textOff == this.text.length) {
          let {
            value: nN,
            lineBreak: eN,
            done: tN
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, tN) throw new Error("Ran out of text content when drawing inline views");
          this.text = nN;
          let ON = this.textOff = Math.min(NN, nN.length);
          return eN ? null : nN.slice(0, ON)
        }
        let nN = Math.min(this.text.length, this.textOff + NN),
          eN = this.text.slice(this.textOff, nN);
        return this.textOff = nN, eN
      }
    }
    const oe = [we, Ye, ie, Je, Ze, Xe, Re];
    for (let Du = 0; Du < oe.length; Du++) oe[Du].bucket = Du;
    class ye {
      constructor(NN) {
        this.view = NN, this.buckets = oe.map((() => [])), this.index = oe.map((() => 0)), this.reused = new Map
      }
      add(NN) {
        let nN = NN.constructor.bucket,
          eN = this.buckets[nN];
        eN.length < 6 ? eN.push(NN) : eN[this.index[nN] = (this.index[nN] + 1) % 6] = NN
      }
      find(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          tN = NN.bucket,
          ON = this.buckets[tN],
          VN = this.index[tN];
        for (let uN = ON.length - 1; uN >= 0; uN--) {
          let NN = (uN + VN) % ON.length,
            KN = ON[NN];
          if ((!nN || nN(KN)) && !this.reused.has(KN)) return ON.splice(NN, 1), NN < VN && this.index[tN]--, this.reused.set(KN, eN), KN
        }
        return null
      }
      findWidget(NN, nN, eN) {
        let tN = this.buckets[0];
        if (tN.length)
          for (let ON = 0, VN = 0;; ON++) {
            if (ON == tN.length) {
              if (VN) return null;
              VN = 1, ON = 0
            }
            let uN = tN[ON];
            if (!this.reused.has(uN) && (0 == VN ? uN.widget.compare(NN) : uN.widget.constructor == NN.constructor && NN.updateDOM(uN.dom, this.view, uN.widget))) return tN.splice(ON, 1), ON < this.index[0] && this.index[0]--, uN.widget == NN && uN.length == nN && (497 & uN.flags) == eN ? (this.reused.set(uN, 1), uN) : (this.reused.set(uN, 2), new we(uN.dom, nN, NN, -498 & uN.flags | eN))
          }
      }
      reuse(NN) {
        return this.reused.set(NN, 1), NN
      }
      maybeReuse(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(NN)) return this.reused.set(NN, nN), NN.dom
      }
      clear() {
        for (let NN = 0; NN < this.buckets.length; NN++) this.buckets[NN].length = this.index[NN] = 0
      }
    }
    class Ce {
      constructor(NN, nN, eN, ON, VN) {
        this.view = NN, this.Yn = ON, this.disallowBlockEffectsFor = VN, this.openWidget = !1, this.openMarks = 0, this.cache = new ye(NN), this.text = new ce(NN.state.doc), this.builder = new se(this.cache, new Re(NN, NN.contentDOM), tN.G.iter(eN)), this.cache.reused.set(nN, 2), this.old = new be(nN), this.reuseWalker = {
          skip: (NN, nN, eN) => {
            if (this.cache.add(NN), NN.isComposite()) return !1
          },
          enter: NN => this.cache.add(NN),
          leave: () => {},
          break: () => {}
        }
      }
      run(NN, nN) {
        let eN = nN && this.getCompositionContext(nN.text);
        for (let tN = 0, ON = 0, VN = 0;;) {
          let uN = VN < NN.length ? NN[VN++] : null,
            KN = uN ? uN.fromA : this.old.root.length;
          if (KN > tN) {
            let NN = KN - tN;
            this.preserve(NN, !VN, !uN), tN = KN, ON += NN
          }
          if (!uN) break;
          nN && uN.fromA <= nN.range.fromA && uN.toA >= nN.range.toA ? (this.forward(uN.fromA, nN.range.fromA, nN.range.fromA < nN.range.toA ? 1 : -1), this.emit(ON, nN.range.fromB), this.cache.clear(), this.builder.addComposition(nN, eN), this.text.skip(nN.range.toB - nN.range.fromB), this.forward(nN.range.fromA, uN.toA), this.emit(nN.range.toB, uN.toB)) : (this.forward(uN.fromA, uN.toA), this.emit(ON, uN.toB)), ON = uN.toB, tN = uN.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(NN, nN, eN) {
        let tN = function(NN) {
            let nN = [];
            for (let eN = NN.parents.length; eN > 1; eN--) {
              let tN = eN == NN.parents.length ? NN.tile : NN.parents[eN].tile;
              tN instanceof Je && nN.push(tN.mark)
            }
            return nN
          }(this.old),
          ON = this.openMarks;
        this.old.advance(NN, eN ? 1 : -1, {
          skip: (NN, nN, eN) => {
            if (NN.isWidget())
              if (this.openWidget) this.builder.continueWidget(eN - nN);
              else {
                let VN = eN > 0 || nN < NN.length ? we.of(NN.widget, this.view, eN - nN, 496 & NN.flags, this.cache.maybeReuse(NN)) : this.cache.reuse(NN);
                256 & VN.flags ? (VN.flags &= -2, this.builder.addBlockWidget(VN)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(VN, tN, ON), ON = tN.length)
              }
            else if (NN.isText()) this.builder.ensureLine(null), nN || eN != NN.length || this.cache.reused.has(NN) ? (this.cache.add(NN), this.builder.addText(NN.text.slice(nN, eN), tN, ON)) : this.builder.addText(NN.text, tN, ON, this.cache.reuse(NN)), ON = tN.length;
            else if (NN.isLine()) NN.flags &= -2, this.cache.reused.set(NN, 1), this.builder.addLine(NN);
            else if (NN instanceof Ze) this.cache.add(NN);
            else {
              if (!(NN instanceof Je)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(NN, tN, ON), this.cache.reused.set(NN, 1), ON = tN.length
            }
            this.openWidget = !1
          },
          enter: NN => {
            NN.isLine() ? this.builder.addLineStart(NN.attrs, this.cache.maybeReuse(NN)) : (this.cache.add(NN), NN instanceof Je && tN.unshift(NN.mark)), this.openWidget = !1
          },
          leave: NN => {
            NN.isLine() ? tN.length && (tN.length = ON = 0) : NN instanceof Je && (tN.shift(), ON = Math.min(ON, tN.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(NN)
      }
      emit(NN, nN) {
        let eN = null,
          ON = this.builder,
          VN = 0,
          uN = tN.G.spans(this.Yn, NN, nN, {
            point: (NN, nN, tN, uN, KN, HN) => {
              if (tN instanceof DN) {
                if (this.disallowBlockEffectsFor[HN]) {
                  if (tN.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (nN > this.view.state.doc.lineAt(NN).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (VN = uN.length, KN > uN.length) ON.continueWidget(nN - NN);
                else {
                  let VN = tN.widget || (tN.block ? ve.block : ve.inline),
                    HN = function(NN) {
                      let nN = NN.isReplace ? (NN.startSide < 0 ? 64 : 0) | (NN.endSide > 0 ? 128 : 0) : NN.startSide > 0 ? 32 : 16;
                      NN.block && (nN |= 256);
                      return nN
                    }(tN),
                    FN = this.cache.findWidget(VN, nN - NN, HN) || we.of(VN, this.view, nN - NN, HN);
                  tN.block ? (tN.startSide > 0 && ON.addLineStartIfNotCovered(eN), ON.addBlockWidget(FN)) : (ON.ensureLine(eN), ON.addInlineWidget(FN, uN, KN))
                }
                eN = null
              } else eN = function(NN, nN) {
                let eN = nN.spec.attributes,
                  tN = nN.spec.class;
                if (!eN && !tN) return NN;
                NN || (NN = {
                  class: "cm-line"
                });
                eN && wN(eN, NN);
                tN && (NN.class += " " + tN);
                return NN
              }(eN, tN);
              nN > NN && this.text.skip(nN - NN)
            },
            span: (NN, nN, tN, VN) => {
              for (let uN = NN; uN < nN;) {
                let KN = this.text.next(Math.min(512, nN - uN));
                null == KN ? (ON.addLineStartIfNotCovered(eN), ON.addBreak(), uN++) : (ON.ensureLine(eN), ON.addText(KN, tN, uN == NN ? VN : tN.length), uN += KN.length), eN = null
              }
            }
          });
        ON.addLineStartIfNotCovered(eN), this.openWidget = uN > VN, this.openMarks = uN
      }
      forward(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        nN - NN <= 10 ? this.old.advance(nN - NN, eN, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(nN - NN - 10, -1), this.old.advance(5, eN, this.reuseWalker))
      }
      getCompositionContext(NN) {
        let nN = [],
          eN = null;
        for (let tN = NN.parentNode;; tN = tN.parentNode) {
          let NN = je.get(tN);
          if (tN == this.view.contentDOM) break;
          NN instanceof Je ? nN.push(NN) : (null === NN || void 0 === NN ? void 0 : NN.isLine()) ? eN = NN : NN instanceof Xe || ("DIV" != tN.nodeName || eN || tN == this.view.contentDOM ? eN || nN.push(Je.of(new CN({
            tagName: tN.nodeName.toLowerCase(),
            attributes: sN(tN)
          }), tN)) : eN = new Ye(tN, De))
        }
        return {
          line: eN,
          marks: nN
        }
      }
    }

    function Me(NN, nN) {
      let eN = NN => {
        for (let tN of NN.children)
          if ((nN ? tN.isText() : tN.length) || eN(tN)) return !0;
        return !1
      };
      return eN(NN)
    }
    const De = {
      class: "cm-line"
    };

    function pe(NN) {
      let nN = je.get(NN);
      return nN && nN.setDOM(NN.cloneNode()), NN
    }
    class ve extends cN {
      constructor(NN) {
        super(), this.tag = NN
      }
      eq(NN) {
        return NN.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(NN) {
        return NN.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    ve.inline = new ve("span"), ve.block = new ve("div");
    const Ie = new class extends cN {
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
    class Se {
      constructor(NN) {
        this.view = NN, this.Yn = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = yN.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new Re(NN, NN.contentDOM), this.updateInner([new de(0, 0, 0, NN.state.doc.length)], null)
      }
      update(NN) {
        var nN;
        let eN = NN.changedRanges;
        this.minWidth > 0 && eN.length && (eN.every((NN => {
          let {
            fromA: nN,
            toA: eN
          } = NN;
          return eN < this.minWidthFrom || nN > this.minWidthTo
        })) ? (this.minWidthFrom = NN.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = NN.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(NN);
        let ON = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (nN = this.domChanged) || void 0 === nN ? void 0 : nN.newSel) ? ON = this.domChanged.newSel.head : function(NN, nN) {
          let eN = !1;
          nN && NN.iterChangedRanges(((NN, tN) => {
            NN < nN.to && tN > nN.from && (eN = !0)
          }));
          return eN
        }(NN.changes, this.hasComposition) || NN.selectionSet || (ON = NN.state.selection.main.head));
        let VN = ON > -1 ? function(NN, nN, eN) {
          let tN = Ue(NN, eN);
          if (!tN) return null;
          let {
            node: ON,
            from: VN,
            to: uN
          } = tN, KN = ON.nodeValue;
          if (/[\n\r]/.test(KN)) return null;
          if (NN.state.doc.sliceString(tN.from, tN.to) != KN) return null;
          let HN = nN.invertedDesc;
          return {
            range: new de(HN.mapPos(VN), HN.mapPos(uN), VN, uN),
            text: ON
          }
        }(this.view, NN.changes, ON) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: nN,
            to: tN
          } = this.hasComposition;
          eN = new de(nN, tN, NN.changes.mapPos(nN, -1), NN.changes.mapPos(tN, 1)).addToSet(eN.slice())
        }
        this.hasComposition = VN ? {
          from: VN.range.fromB,
          to: VN.range.toB
        } : null, (iN.ie || iN.chrome) && !VN && NN && NN.state.doc.lines != NN.startState.doc.lines && (this.forceSelection = !0);
        let uN = this.Yn,
          KN = this.blockWrappers;
        this.updateDeco();
        let HN = function(NN, nN, eN) {
          let ON = new Qe;
          return tN.G.compare(NN, nN, eN, ON), ON.changes
        }(uN, this.Yn, NN.changes);
        HN.length && (eN = de.extendWithRanges(eN, HN));
        let FN = function(NN, nN, eN) {
          let ON = new le;
          return tN.G.compare(NN, nN, eN, ON), ON.changes
        }(KN, this.blockWrappers, NN.changes);
        return FN.length && (eN = de.extendWithRanges(eN, FN)), VN && !eN.some((NN => NN.fromA <= VN.range.fromA && NN.toA >= VN.range.toA)) && (eN = VN.range.addToSet(eN.slice())), !(2 & this.tile.flags && 0 == eN.length) && (this.updateInner(eN, VN), NN.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(NN, nN) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: eN
        } = this.view;
        eN.ignore((() => {
          if (nN || NN.length) {
            let eN = this.tile,
              tN = new Ce(this.view, eN, this.blockWrappers, this.Yn, this.dynamicDecorationMap);
            nN && je.get(nN.text) && tN.cache.reused.set(je.get(nN.text), 2), this.tile = tN.run(NN, nN), ke(eN, tN.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let tN = iN.chrome || iN.ios ? {
            node: eN.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(tN), !tN || !tN.written && eN.selectionRange.focusNode == tN.node && this.tile.dom.contains(tN.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let tN = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let ON of this.tile.children) ON.isWidget() && ON.widget instanceof xe && tN.push(ON.dom);
        eN.updateGaps(tN)
      }
      updateEditContextFormatting(NN) {
        this.editContextFormatting = this.editContextFormatting.map(NN.changes);
        for (let nN of NN.transactions)
          for (let NN of nN.effects) NN.is(En) && (this.editContextFormatting = NN.value)
      }
      updateSelection() {
        let NN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: nN
        } = this.tile, eN = this.view.root.activeElement, tN = eN == nN, ON = !tN && !(this.view.state.facet(Wn) || nN.tabIndex > -1) && UN(nN, this.view.observer.selectionRange) && !(eN && nN.contains(eN));
        if (!(tN || NN || ON)) return;
        let VN = this.forceSelection;
        this.forceSelection = !1;
        let uN, KN, HN = this.view.state.selection.main;
        if (HN.empty ? KN = uN = this.inlineDOMNearPos(HN.anchor, HN.assoc || 1) : (KN = this.inlineDOMNearPos(HN.head, HN.head == HN.from ? 1 : -1), uN = this.inlineDOMNearPos(HN.anchor, HN.anchor == HN.from ? 1 : -1)), iN.gecko && HN.empty && !this.hasComposition && (1 == (FN = uN).node.nodeType && FN.node.firstChild && (0 == FN.offset || "false" == FN.node.childNodes[FN.offset - 1].contentEditable) && (FN.offset == FN.node.childNodes.length || "false" == FN.node.childNodes[FN.offset].contentEditable))) {
          let NN = document.createTextNode("");
          this.view.observer.ignore((() => uN.node.insertBefore(NN, uN.node.childNodes[uN.offset] || null))), uN = KN = new Hn(NN, 0), VN = !0
        }
        var FN;
        let fN = this.view.observer.selectionRange;
        !VN && fN.focusNode && (lN(uN.node, uN.offset, fN.anchorNode, fN.anchorOffset) && lN(KN.node, KN.offset, fN.focusNode, fN.focusOffset) || this.suppressWidgetCursorChange(fN, HN)) || (this.view.observer.ignore((() => {
          iN.android && iN.chrome && nN.contains(fN.focusNode) && function(NN, nN) {
            for (let eN = NN; eN && eN != nN; eN = eN.assignedSlot || eN.parentNode)
              if (1 == eN.nodeType && "false" == eN.contentEditable) return !0;
            return !1
          }(fN.focusNode, nN) && (nN.blur(), nN.focus({
            preventScroll: !0
          }));
          let NN = SN(this.view.root);
          if (NN)
            if (HN.empty) {
              if (iN.gecko) {
                let NN = (tN = uN.node, VN = uN.offset, 1 != tN.nodeType ? 0 : (VN && "false" == tN.childNodes[VN - 1].contentEditable ? 1 : 0) | (VN < tN.childNodes.length && "false" == tN.childNodes[VN].contentEditable ? 2 : 0));
                if (NN && 3 != NN) {
                  let nN = (1 == NN ? un : Kn)(uN.node, uN.offset);
                  nN && (uN = new Hn(nN.node, nN.offset))
                }
              }
              NN.collapse(uN.node, uN.offset), null != HN.bidiLevel && void 0 !== NN.caretBidiLevel && (NN.caretBidiLevel = HN.bidiLevel)
            } else if (NN.extend) {
            NN.collapse(uN.node, uN.offset);
            try {
              NN.extend(KN.node, KN.offset)
            } catch (FN) {}
          } else {
            let nN = document.createRange();
            HN.anchor > HN.head && ([uN, KN] = [KN, uN]), nN.setEnd(KN.node, KN.offset), nN.setStart(uN.node, uN.offset), NN.removeAllRanges(), NN.addRange(nN)
          } else;
          var tN, VN;
          ON && this.view.root.activeElement == nN && (nN.blur(), eN && eN.focus())
        })), this.view.observer.setSelectionRange(uN, KN)), this.impreciseAnchor = uN.precise ? null : new Hn(fN.anchorNode, fN.anchorOffset), this.impreciseHead = KN.precise ? null : new Hn(fN.focusNode, fN.focusOffset)
      }
      suppressWidgetCursorChange(NN, nN) {
        return this.hasComposition && nN.empty && lN(NN.focusNode, NN.focusOffset, NN.anchorNode, NN.anchorOffset) && this.posFromDOM(NN.focusNode, NN.focusOffset) == nN.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: NN
        } = this, nN = NN.state.selection.main, eN = SN(NN.root), {
          anchorNode: tN,
          anchorOffset: ON
        } = NN.observer.selectionRange;
        if (!eN || !nN.empty || !nN.assoc || !eN.modify) return;
        let VN = this.lineAt(nN.head, nN.assoc);
        if (!VN) return;
        let uN = VN.posAtStart;
        if (nN.head == uN || nN.head == uN + VN.length) return;
        let KN = this.coordsAt(nN.head, -1),
          HN = this.coordsAt(nN.head, 1);
        if (!KN || !HN || KN.bottom > HN.top) return;
        let FN = this.domAtPos(nN.head + nN.assoc, nN.assoc);
        eN.collapse(FN.node, FN.offset), eN.modify("move", nN.assoc < 0 ? "forward" : "backward", "lineboundary"), NN.observer.readSelectionRange();
        let fN = NN.observer.selectionRange;
        NN.docView.posFromDOM(fN.anchorNode, fN.anchorOffset) != nN.from && eN.collapse(tN, ON)
      }
      posFromDOM(NN, nN) {
        let eN = this.tile.nearest(NN);
        if (!eN) return 2 & this.tile.dom.compareDocumentPosition(NN) ? 0 : this.view.state.doc.length;
        let tN = eN.posAtStart;
        if (!eN.isComposite()) return eN.isText() ? NN == eN.dom ? tN + nN : tN + (nN ? eN.length : 0) : tN;
        {
          let ON;
          if (NN == eN.dom) ON = eN.dom.childNodes[nN];
          else {
            let tN = 0 == EN(NN) ? 0 : 0 == nN ? -1 : 1;
            for (;;) {
              let nN = NN.parentNode;
              if (nN == eN.dom) break;
              0 == tN && nN.firstChild != nN.lastChild && (tN = NN == nN.firstChild ? -1 : 1), NN = nN
            }
            ON = tN < 0 ? NN : NN.nextSibling
          }
          if (ON == eN.dom.firstChild) return tN;
          for (; ON && !je.get(ON);) ON = ON.nextSibling;
          if (!ON) return tN + eN.length;
          for (let NN = 0, nN = tN;; NN++) {
            let tN = eN.children[NN];
            if (tN.dom == ON) return nN;
            nN += tN.length + tN.breakAfter
          }
        }
      }
      domAtPos(NN, nN) {
        let {
          tile: eN,
          offset: tN
        } = this.tile.resolveBlock(NN, nN);
        return eN.isWidget() ? eN.domPosFor(NN, nN) : eN.domIn(tN, nN)
      }
      inlineDOMNearPos(NN, nN) {
        let eN, tN, ON = -1,
          VN = !1,
          uN = -1,
          KN = !1;
        return this.tile.blockTiles(((nN, HN) => {
          if (nN.isWidget()) {
            if (32 & nN.flags && HN >= NN) return !0;
            16 & nN.flags && (VN = !0)
          } else {
            let FN = HN + nN.length;
            if (HN <= NN && (eN = nN, ON = NN - HN, VN = FN < NN), FN >= NN && !tN && (tN = nN, uN = NN - HN, KN = HN > NN), HN > NN && tN) return !0
          }
        })), eN || tN ? (VN && tN ? eN = null : KN && eN && (tN = null), eN && nN < 0 || !tN ? eN.domIn(ON, nN) : tN.domIn(uN, nN)) : this.domAtPos(NN, nN)
      }
      coordsAt(NN, nN) {
        let {
          tile: eN,
          offset: tN
        } = this.tile.resolveBlock(NN, nN);
        return eN.isWidget() ? eN.widget instanceof xe ? null : eN.coordsInWidget(tN, nN, !0) : eN.coordsIn(tN, nN)
      }
      lineAt(NN, nN) {
        let {
          tile: eN
        } = this.tile.resolveBlock(NN, nN);
        return eN.isLine() ? eN : null
      }
      coordsForChar(NN) {
        let {
          tile: nN,
          offset: eN
        } = this.tile.resolveBlock(NN, 1);
        if (!nN.isLine()) return null;
        return function NN(nN, eN) {
          if (nN.isComposite())
            for (let tN of nN.children) {
              if (tN.length >= eN) {
                let nN = NN(tN, eN);
                if (nN) return nN
              }
              if ((eN -= tN.length) < 0) break
            } else if (nN.isText() && eN < nN.length) {
              let NN = (0, tN.fb)(nN.text, eN);
              if (NN == eN) return null;
              let ON = tn(nN.dom, eN, NN).getClientRects();
              for (let nN = 0; nN < ON.length; nN++) {
                let NN = ON[nN];
                if (nN == ON.length - 1 || NN.top < NN.bottom && NN.left < NN.right) return NN
              }
            } return null
        }(nN, eN)
      }
      measureVisibleLineHeights(NN) {
        let nN = [],
          {
            from: eN,
            to: tN
          } = NN,
          ON = this.view.contentDOM.clientWidth,
          VN = ON > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          uN = -1,
          KN = this.view.textDirection == Fn.LTR,
          HN = 0,
          FN = (NN, fN, rN) => {
            for (let dN = 0; dN < NN.children.length && !(fN > tN); dN++) {
              let tN = NN.children[dN],
                LN = fN + tN.length,
                BN = tN.dom.getBoundingClientRect(),
                {
                  height: jN
                } = BN;
              if (rN && !dN && (HN += BN.top - rN.top), tN instanceof Xe) LN > eN && FN(tN, fN, BN);
              else if (fN >= eN && (HN > 0 && nN.push(-HN), nN.push(jN + HN), HN = 0, VN)) {
                let NN = tN.dom.lastChild,
                  nN = NN ? QN(NN) : [];
                if (nN.length) {
                  let NN = nN[nN.length - 1],
                    eN = KN ? NN.right - BN.left : BN.right - NN.left;
                  eN > uN && (uN = eN, this.minWidth = ON, this.minWidthFrom = fN, this.minWidthTo = LN)
                }
              }
              rN && dN == NN.children.length - 1 && (HN += rN.bottom - BN.bottom), fN = LN + tN.breakAfter
            }
          };
        return FN(this.tile, 0, null), nN
      }
      textDirectionAt(NN) {
        let {
          tile: nN
        } = this.tile.resolveBlock(NN, 1);
        return "rtl" == getComputedStyle(nN.dom).direction ? Fn.RTL : Fn.LTR
      }
      measureTextSize() {
        let NN = this.tile.blockTiles((NN => {
          if (NN.isLine() && NN.children.length && NN.length <= 20) {
            let nN, eN = 0;
            for (let tN of NN.children) {
              if (!tN.isText() || /[^ -~]/.test(tN.text)) return;
              let NN = QN(tN.dom);
              if (1 != NN.length) return;
              eN += NN[0].width, nN = NN[0].height
            }
            if (eN) return {
              lineHeight: NN.dom.getBoundingClientRect().height,
              charWidth: eN / NN.length,
              textHeight: nN
            }
          }
        }));
        if (NN) return NN;
        let nN, eN, tN, ON = document.createElement("div");
        return ON.className = "cm-line", ON.style.width = "99999px", ON.style.position = "absolute", ON.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(ON);
          let NN = QN(ON.firstChild)[0];
          nN = ON.getBoundingClientRect().height, eN = NN && NN.width ? NN.width / 27 : 7, tN = NN && NN.height ? NN.height : nN, ON.remove()
        })), {
          lineHeight: nN,
          charWidth: eN,
          textHeight: tN
        }
      }
      computeBlockGapDeco() {
        let NN = [],
          nN = this.view.viewState;
        for (let eN = 0, tN = 0;; tN++) {
          let ON = tN == nN.viewports.length ? null : nN.viewports[tN],
            VN = ON ? ON.from - 1 : this.view.state.doc.length;
          if (VN > eN) {
            let tN = (nN.lineBlockAt(VN).bottom - nN.lineBlockAt(eN).top) / this.view.scaleY;
            NN.push(yN.replace({
              widget: new xe(tN),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(eN, VN))
          }
          if (!ON) break;
          eN = ON.to + 1
        }
        return yN.set(NN)
      }
      updateDeco() {
        let NN = 1,
          nN = this.view.state.facet(te).map((nN => (this.dynamicDecorationMap[NN++] = "function" == typeof nN) ? nN(this.view) : nN)),
          eN = !1,
          ON = this.view.state.facet(Ve).map(((NN, nN) => {
            let tN = "function" == typeof NN;
            return tN && (eN = !0), tN ? NN(this.view) : NN
          }));
        for (ON.length && (this.dynamicDecorationMap[NN++] = eN, nN.push(tN.G.join(ON))), this.Yn = [this.editContextFormatting, ...nN, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; NN < this.Yn.length;) this.dynamicDecorationMap[NN++] = !1;
        this.blockWrappers = this.view.state.facet(Oe).map((NN => "function" == typeof NN ? NN(this.view) : NN))
      }
      scrollIntoView(NN) {
        var nN;
        if (NN.isSnapshot) {
          let nN = this.view.viewState.lineBlockAt(NN.range.head);
          return this.view.scrollDOM.scrollTop = nN.top - NN.yMargin, void(this.view.scrollDOM.scrollLeft = NN.xMargin)
        }
        for (let fN of this.view.state.facet(xn)) try {
          if (fN(this.view, NN.range, NN)) return !0
        } catch (FN) {
          mn(this.view.state, FN, "scroll handler")
        }
        let eN, {
            range: tN
          } = NN,
          ON = this.coordsAt(tN.head, null !== (nN = tN.assoc) && void 0 !== nN ? nN : tN.empty ? 0 : tN.head > tN.anchor ? -1 : 1);
        if (!ON) return;
        !tN.empty && (eN = this.coordsAt(tN.anchor, tN.anchor > tN.head ? -1 : 1)) && (ON = {
          left: Math.min(ON.left, eN.left),
          top: Math.min(ON.top, eN.top),
          right: Math.max(ON.right, eN.right),
          bottom: Math.max(ON.bottom, eN.bottom)
        });
        let VN = fe(this.view),
          uN = {
            left: ON.left - VN.left,
            top: ON.top - VN.top,
            right: ON.right + VN.right,
            bottom: ON.bottom + VN.bottom
          },
          {
            offsetWidth: KN,
            offsetHeight: HN
          } = this.view.scrollDOM;
        if (function(NN, nN, eN, tN, ON, VN, uN, KN) {
            let HN = NN.ownerDocument,
              FN = HN.defaultView || window;
            for (let fN = NN, rN = !1; fN && !rN;)
              if (1 == fN.nodeType) {
                let NN, dN = fN == HN.body,
                  LN = 1,
                  BN = 1;
                if (dN) NN = WN(FN);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(fN).position) && (rN = !0), fN.scrollHeight <= fN.clientHeight && fN.scrollWidth <= fN.clientWidth) {
                    fN = fN.assignedSlot || fN.parentNode;
                    continue
                  }
                  let nN = fN.getBoundingClientRect();
                  ({
                    scaleX: LN,
                    scaleY: BN
                  } = zN(fN, nN)), NN = {
                    left: nN.left,
                    right: nN.left + fN.clientWidth * LN,
                    top: nN.top,
                    bottom: nN.top + fN.clientHeight * BN
                  }
                }
                let jN = 0,
                  TN = 0;
                if ("nearest" == ON) nN.top < NN.top + uN ? (TN = nN.top - (NN.top + uN), eN > 0 && nN.bottom > NN.bottom + TN && (TN = nN.bottom - NN.bottom + uN)) : nN.bottom > NN.bottom - uN && (TN = nN.bottom - NN.bottom + uN, eN < 0 && nN.top - TN < NN.top && (TN = nN.top - (NN.top + uN)));
                else {
                  let tN = nN.bottom - nN.top,
                    VN = NN.bottom - NN.top;
                  TN = ("center" == ON && tN <= VN ? nN.top + tN / 2 - VN / 2 : "start" == ON || "center" == ON && eN < 0 ? nN.top - uN : nN.bottom - VN + uN) - NN.top
                }
                if ("nearest" == tN ? nN.left < NN.left + VN ? (jN = nN.left - (NN.left + VN), eN > 0 && nN.right > NN.right + jN && (jN = nN.right - NN.right + VN)) : nN.right > NN.right - VN && (jN = nN.right - NN.right + VN, eN < 0 && nN.left < NN.left + jN && (jN = nN.left - (NN.left + VN))) : jN = ("center" == tN ? nN.left + (nN.right - nN.left) / 2 - (NN.right - NN.left) / 2 : "start" == tN == KN ? nN.left - VN : nN.right - (NN.right - NN.left) + VN) - NN.left, jN || TN)
                  if (dN) FN.scrollBy(jN, TN);
                  else {
                    let NN = 0,
                      eN = 0;
                    if (TN) {
                      let NN = fN.scrollTop;
                      fN.scrollTop += TN / BN, eN = (fN.scrollTop - NN) * BN
                    }
                    if (jN) {
                      let nN = fN.scrollLeft;
                      fN.scrollLeft += jN / LN, NN = (fN.scrollLeft - nN) * LN
                    }
                    nN = {
                      left: nN.left - NN,
                      top: nN.top - eN,
                      right: nN.right - NN,
                      bottom: nN.bottom - eN
                    }, NN && Math.abs(NN - jN) < 1 && (tN = "nearest"), eN && Math.abs(eN - TN) < 1 && (ON = "nearest")
                  } if (dN) break;
                (nN.top < NN.top || nN.bottom > NN.bottom || nN.left < NN.left || nN.right > NN.right) && (nN = {
                  left: Math.max(nN.left, NN.left),
                  right: Math.min(nN.right, NN.right),
                  top: Math.max(nN.top, NN.top),
                  bottom: Math.min(nN.bottom, NN.bottom)
                }), fN = fN.assignedSlot || fN.parentNode
              } else {
                if (11 != fN.nodeType) break;
                fN = fN.host
              }
          }(this.view.scrollDOM, uN, tN.head < tN.anchor ? -1 : 1, NN.x, NN.y, Math.max(Math.min(NN.xMargin, KN), -KN), Math.max(Math.min(NN.yMargin, HN), -HN), this.view.textDirection == Fn.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (ON.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || ON.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let NN = this.view.docView.lineAt(tN.head, 1);
          NN && NN.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(NN) {
        let nN = NN => NN.isWidget() || NN.children.some(nN);
        return nN(this.tile.resolveBlock(NN, 1).tile)
      }
      destroy() {
        ke(this.tile)
      }
    }

    function ke(NN, nN) {
      let eN = null === nN || void 0 === nN ? void 0 : nN.get(NN);
      if (1 != eN) {
        null == eN && NN.destroy();
        for (let eN of NN.children) ke(eN, nN)
      }
    }

    function Ue(NN, nN) {
      let eN = NN.observer.selectionRange;
      if (!eN.focusNode) return null;
      let tN = un(eN.focusNode, eN.focusOffset),
        ON = Kn(eN.focusNode, eN.focusOffset),
        VN = tN || ON;
      if (ON && tN && ON.node != tN.node) {
        let nN = je.get(ON.node);
        if (!nN || nN.isText() && nN.text != ON.node.nodeValue) VN = ON;
        else if (NN.docView.lastCompositionAfterCursor) {
          let NN = je.get(tN.node);
          !NN || NN.isText() && NN.text != tN.node.nodeValue || (VN = ON)
        }
      }
      if (NN.docView.lastCompositionAfterCursor = VN != tN, !VN) return null;
      let uN = nN - VN.offset;
      return {
        from: uN,
        to: uN + VN.node.nodeValue.length,
        node: VN.node
      }
    }
    let Qe = class {
      constructor() {
        this.changes = []
      }
      compareRange(NN, nN) {
        vN(NN, nN, this.changes)
      }
      comparePoint(NN, nN) {
        vN(NN, nN, this.changes)
      }
      boundChange(NN) {
        vN(NN, NN, this.changes)
      }
    };
    class le {
      constructor() {
        this.changes = []
      }
      compareRange(NN, nN) {
        vN(NN, nN, this.changes)
      }
      comparePoint() {}
      boundChange(NN) {
        vN(NN, NN, this.changes)
      }
    }
    class xe extends cN {
      constructor(NN) {
        super(), this.height = NN
      }
      toDOM() {
        let NN = document.createElement("div");
        return NN.className = "cm-gap", this.updateDOM(NN), NN
      }
      eq(NN) {
        return NN.height == this.height
      }
      updateDOM(NN) {
        return NN.style.height = this.height + "px", !0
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

    function ae(NN, nN, eN) {
      let tN = NN.lineBlockAt(nN);
      if (Array.isArray(tN.type)) {
        let NN;
        for (let ON of tN.type) {
          if (ON.from > nN) break;
          if (!(ON.to < nN)) {
            if (ON.from < nN && ON.to > nN) return ON;
            NN && (ON.type != oN.Text || NN.type == ON.type && !(eN < 0 ? ON.from < nN : ON.to > nN)) || (NN = ON)
          }
        }
        return NN || tN
      }
      return tN
    }

    function Pe(NN, nN, eN, tN) {
      let ON = NN.state.doc.lineAt(nN.head),
        VN = NN.bidiSpans(ON),
        uN = NN.textDirectionAt(ON.from);
      for (let KN = nN, HN = null;;) {
        let nN = sn(ON, VN, uN, KN, eN),
          FN = Gn;
        if (!nN) {
          if (ON.number == (eN ? NN.state.doc.lines : 1)) return KN;
          FN = "\n", ON = NN.state.doc.line(ON.number + (eN ? 1 : -1)), VN = NN.bidiSpans(ON), nN = NN.visualLineSide(ON, !eN)
        }
        if (HN) {
          if (!HN(FN)) return KN
        } else {
          if (!tN) return nN;
          HN = tN(FN)
        }
        KN = nN
      }
    }

    function Ee(NN, nN, eN) {
      for (;;) {
        let tN = 0;
        for (let ON of NN) ON.between(nN - 1, nN + 1, ((NN, ON, VN) => {
          if (nN > NN && nN < ON) {
            let VN = tN || eN || (nN - NN < ON - nN ? -1 : 1);
            nN = VN < 0 ? NN : ON, tN = VN
          }
        }));
        if (!tN) return nN
      }
    }

    function me(NN, nN) {
      let eN = null;
      for (let ON = 0; ON < nN.bT.length; ON++) {
        let VN = nN.bT[ON],
          uN = null;
        if (VN.empty) {
          let nN = Ee(NN, VN.from, 0);
          nN != VN.from && (uN = tN.o.cursor(nN, -1))
        } else {
          let nN = Ee(NN, VN.from, -1),
            eN = Ee(NN, VN.to, 1);
          nN == VN.from && eN == VN.to || (uN = tN.o.range(VN.from == VN.anchor ? nN : eN, VN.from == VN.head ? nN : eN))
        }
        uN && (eN || (eN = nN.bT.slice()), eN[ON] = uN)
      }
      return eN ? tN.o.create(eN, nN.mainIndex) : nN
    }

    function We(NN, nN, eN) {
      let ON = Ee(NN.state.facet(ue).map((nN => nN(NN))), eN.from, nN.head > eN.from ? -1 : 1);
      return ON == eN.from ? eN : tN.o.cursor(ON, ON < eN.from ? 1 : -1)
    }
    class ze {
      constructor(NN, nN) {
        this.pos = NN, this.assoc = nN
      }
    }

    function qe(NN, nN, eN, ON) {
      let VN, uN = NN.contentDOM.getBoundingClientRect(),
        KN = uN.top + NN.viewState.paddingTop,
        {
          x: HN,
          y: FN
        } = nN,
        fN = FN - KN;
      for (;;) {
        if (fN < 0) return new ze(0, 1);
        if (fN > NN.viewState.docHeight) return new ze(NN.state.doc.length, -1);
        if (VN = NN.elementAtHeight(fN), null == ON) break;
        if (VN.type == oN.Text) {
          if (ON < 0 ? VN.to < NN.viewport.from : VN.from > NN.viewport.to) break;
          let nN = NN.docView.coordsAt(ON < 0 ? VN.from : VN.to, ON > 0 ? -1 : 1);
          if (nN && (ON < 0 ? nN.top <= fN + KN : nN.bottom >= fN + KN)) break
        }
        let nN = NN.viewState.heightOracle.textHeight / 2;
        fN = ON > 0 ? VN.bottom + nN : VN.top - nN
      }
      if (NN.viewport.from >= VN.to || NN.viewport.to <= VN.from) {
        if (eN) return null;
        if (VN.type == oN.Text) {
          let nN = function(NN, nN, eN, ON, VN) {
            let uN = Math.round((ON - nN.left) * NN.defaultCharacterWidth);
            if (NN.lineWrapping && eN.height > 1.5 * NN.defaultLineHeight) {
              let nN = NN.viewState.heightOracle.textHeight;
              uN += Math.floor((VN - eN.top - .5 * (NN.defaultLineHeight - nN)) / nN) * NN.viewState.heightOracle.lineLength
            }
            let KN = NN.state.sliceDoc(eN.from, eN.to);
            return eN.from + (0, tN.gb)(KN, uN, NN.state.tabSize)
          }(NN, uN, VN, HN, FN);
          return new ze(nN, nN == VN.from ? 1 : -1)
        }
      }
      if (VN.type != oN.Text) return fN < (VN.top + VN.bottom) / 2 ? new ze(VN.from, 1) : new ze(VN.to, -1);
      let rN = NN.docView.lineAt(VN.from, 2);
      return rN && rN.length == VN.length || (rN = NN.docView.lineAt(VN.from, -2)), new Ae(NN, HN, FN, NN.textDirectionAt(VN.from)).scanTile(rN, VN.from)
    }
    class Ae {
      constructor(NN, nN, eN, tN) {
        this.view = NN, this.x = nN, this.y = eN, this.baseDir = tN, this.line = null, this.spans = null
      }
      bidiSpansAt(NN) {
        return (!this.line || this.line.from > NN || this.line.to < NN) && (this.line = this.view.state.doc.lineAt(NN), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(NN, nN) {
        let {
          line: eN,
          spans: tN
        } = this.bidiSpansAt(NN);
        return tN[Xn.find(tN, NN - eN.from, -1, nN)].level == this.baseDir
      }
      dirAt(NN, nN) {
        let {
          line: eN,
          spans: tN
        } = this.bidiSpansAt(NN);
        return tN[Xn.find(tN, NN - eN.from, -1, nN)].dir
      }
      bidiIn(NN, nN) {
        let {
          spans: eN,
          line: tN
        } = this.bidiSpansAt(NN);
        return eN.length > 1 || eN.length && (eN[0].level != this.baseDir || eN[0].to + tN.from < nN)
      }
      scan(NN, nN) {
        let eN, tN, ON, VN = 0,
          uN = NN.length - 1,
          KN = new Set,
          HN = this.bidiIn(NN[0], NN[uN]),
          FN = -1,
          fN = 1e9;
        NN: for (; VN < uN;) {
          let rN = uN - VN,
            dN = VN + uN >> 1;
          nN: if (KN.has(dN)) {
            let NN = VN + Math.floor(Math.random() * rN);
            for (let nN = 0; nN < rN; nN++) {
              if (!KN.has(NN)) {
                dN = NN;
                break nN
              }
              NN++, NN == uN && (NN = VN)
            }
            break NN
          } KN.add(dN);
          let LN = nN(dN);
          if (LN)
            for (let nN = 0; nN < LN.length; nN++) {
              let KN = LN[nN],
                rN = 0;
              if (!(0 == KN.width && LN.length > 1)) {
                if (KN.bottom < this.y)(!eN || eN.bottom < KN.bottom) && (eN = KN), rN = 1;
                else if (KN.top > this.y)(!tN || tN.top > KN.top) && (tN = KN), rN = -1;
                else {
                  let NN = KN.left > this.x ? this.x - KN.left : KN.right < this.x ? this.x - KN.right : 0,
                    nN = Math.abs(NN);
                  nN < fN && (FN = dN, fN = nN, ON = KN), NN && (rN = NN < 0 == (this.baseDir == Fn.LTR) ? -1 : 1)
                } - 1 != rN || HN && !this.baseDirAt(NN[dN], 1) ? 1 != rN || HN && !this.baseDirAt(NN[dN + 1], -1) || (VN = dN + 1) : uN = dN
              }
            }
        }
        if (!ON) {
          let ON = eN && (!tN || this.y - eN.bottom < tN.top - this.y) ? eN : tN;
          return this.y = (ON.top + ON.bottom) / 2, this.scan(NN, nN)
        }
        if (fN) {
          if (eN && eN.bottom > ON.top) return this.y = eN.bottom - 1, this.scan(NN, nN);
          if (tN && tN.top < ON.bottom) return this.y = tN.top + 1, this.scan(NN, nN)
        }
        let rN = (HN ? this.dirAt(NN[FN], 1) : this.baseDir) == Fn.LTR;
        return {
          i: FN,
          after: this.x > (ON.left + ON.right) / 2 == rN
        }
      }
      scanText(NN, nN) {
        let eN = [];
        for (let VN = 0; VN < NN.length; VN = (0, tN.fb)(NN.text, VN)) eN.push(nN + VN);
        eN.push(nN + NN.length);
        let ON = this.scan(eN, (tN => {
          let ON = eN[tN] - nN,
            VN = eN[tN + 1] - nN;
          return tn(NN.dom, ON, VN).getClientRects()
        }));
        return ON.after ? new ze(eN[ON.i + 1], -1) : new ze(eN[ON.i], 1)
      }
      scanTile(NN, nN) {
        if (!NN.length) return new ze(nN, 1);
        if (1 == NN.children.length) {
          let eN = NN.children[0];
          if (eN.isText()) return this.scanText(eN, nN);
          if (eN.isComposite()) return this.scanTile(eN, nN)
        }
        let eN = [nN];
        for (let uN = 0, KN = nN; uN < NN.children.length; uN++) eN.push(KN += NN.children[uN].length);
        let tN = this.scan(eN, (nN => {
            let eN = NN.children[nN];
            return 48 & eN.flags ? null : (1 == eN.dom.nodeType ? eN.dom : tn(eN.dom, 0, eN.length)).getClientRects()
          })),
          ON = NN.children[tN.i],
          VN = eN[tN.i];
        return ON.isText() ? this.scanText(ON, VN) : ON.isComposite() ? this.scanTile(ON, VN) : tN.after ? new ze(eN[tN.i + 1], -1) : new ze(VN, 1)
      }
    }
    const Nt = "\uffff";
    class nt {
      constructor(NN, nN) {
        this.points = NN, this.view = nN, this.text = "", this.lineSeparator = nN.state.facet(tN.p.lineSeparator)
      }
      append(NN) {
        this.text += NN
      }
      lineBreak() {
        this.text += Nt
      }
      readRange(NN, nN) {
        if (!NN) return this;
        let eN = NN.parentNode;
        for (let tN = NN;;) {
          this.findPointBefore(eN, tN);
          let NN = this.text.length;
          this.readNode(tN);
          let ON = je.get(tN),
            VN = tN.nextSibling;
          if (VN == nN) {
            (null === ON || void 0 === ON ? void 0 : ON.breakAfter) && !VN && eN != this.view.contentDOM && this.lineBreak();
            break
          }
          let uN = je.get(VN);
          (ON && uN ? ON.breakAfter : (ON ? ON.breakAfter : aN(tN)) || aN(VN) && ("BR" != tN.nodeName || (null === ON || void 0 === ON ? void 0 : ON.isWidget())) && this.text.length > NN) && !tt(VN, nN) && this.lineBreak(), tN = VN
        }
        return this.findPointBefore(eN, nN), this
      }
      readTextNode(NN) {
        let nN = NN.nodeValue;
        for (let eN of this.points) eN.node == NN && (eN.pos = this.text.length + Math.min(eN.offset, nN.length));
        for (let eN = 0, tN = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let ON, VN = -1,
            uN = 1;
          if (this.lineSeparator ? (VN = nN.indexOf(this.lineSeparator, eN), uN = this.lineSeparator.length) : (ON = tN.exec(nN)) && (VN = ON.index, uN = ON[0].length), this.append(nN.slice(eN, VN < 0 ? nN.length : VN)), VN < 0) break;
          if (this.lineBreak(), uN > 1)
            for (let nN of this.points) nN.node == NN && nN.pos > this.text.length && (nN.pos -= uN - 1);
          eN = VN + uN
        }
      }
      readNode(NN) {
        let nN = je.get(NN),
          eN = nN && nN.overrideDOMText;
        if (null != eN) {
          this.findPointInside(NN, eN.length);
          for (let NN = eN.iter(); !NN.next().done;) NN.lineBreak ? this.lineBreak() : this.append(NN.value)
        } else 3 == NN.nodeType ? this.readTextNode(NN) : "BR" == NN.nodeName ? NN.nextSibling && this.lineBreak() : 1 == NN.nodeType && this.readRange(NN.firstChild, null)
      }
      findPointBefore(NN, nN) {
        for (let eN of this.points) eN.node == NN && NN.childNodes[eN.offset] == nN && (eN.pos = this.text.length)
      }
      findPointInside(NN, nN) {
        for (let eN of this.points)(3 == NN.nodeType ? eN.node == NN : NN.contains(eN.node)) && (eN.pos = this.text.length + (et(NN, eN.node, eN.offset) ? nN : 0))
      }
    }

    function et(NN, nN, eN) {
      for (;;) {
        if (!nN || eN < EN(nN)) return !1;
        if (nN == NN) return !0;
        eN = xN(nN) + 1, nN = nN.parentNode
      }
    }

    function tt(NN, nN) {
      let eN;
      for (; NN != nN && NN; NN = NN.nextSibling) {
        let nN = je.get(NN);
        if (!(null === nN || void 0 === nN ? void 0 : nN.isWidget())) return !1;
        nN && (eN || (eN = [])).push(nN)
      }
      if (eN)
        for (let tN of eN) {
          let NN = tN.overrideDOMText;
          if (null === NN || void 0 === NN ? void 0 : NN.length) return !1
        }
      return !0
    }
    class Ot {
      constructor(NN, nN) {
        this.node = NN, this.offset = nN, this.pos = -1
      }
    }
    class Vt {
      constructor(NN, nN, eN, ON) {
        this.typeOver = ON, this.bounds = null, this.text = "", this.domChanged = nN > -1;
        let {
          impreciseHead: VN,
          impreciseAnchor: uN
        } = NN.docView, KN = NN.state.selection;
        if (NN.state.readOnly && nN > -1) this.newSel = null;
        else if (nN > -1 && (this.bounds = ut(NN.docView.tile, nN, eN, 0))) {
          let nN = VN || uN ? [] : function(NN) {
              let nN = [];
              if (NN.root.activeElement != NN.contentDOM) return nN;
              let {
                anchorNode: eN,
                anchorOffset: tN,
                focusNode: ON,
                focusOffset: VN
              } = NN.observer.selectionRange;
              eN && (nN.push(new Ot(eN, tN)), ON == eN && VN == tN || nN.push(new Ot(ON, VN)));
              return nN
            }(NN),
            eN = new nt(nN, NN);
          eN.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = eN.text, this.newSel = function(NN, nN) {
            if (0 == NN.length) return null;
            let eN = NN[0].pos,
              ON = 2 == NN.length ? NN[1].pos : eN;
            return eN > -1 && ON > -1 ? tN.o.single(eN + nN, ON + nN) : null
          }(nN, this.bounds.from)
        } else {
          let nN = NN.observer.selectionRange,
            eN = VN && VN.node == nN.focusNode && VN.offset == nN.focusOffset || !kN(NN.contentDOM, nN.focusNode) ? KN.main.head : NN.docView.posFromDOM(nN.focusNode, nN.focusOffset),
            ON = uN && uN.node == nN.anchorNode && uN.offset == nN.anchorOffset || !kN(NN.contentDOM, nN.anchorNode) ? KN.main.anchor : NN.docView.posFromDOM(nN.anchorNode, nN.anchorOffset),
            HN = NN.viewport;
          if ((iN.ios || iN.chrome) && KN.main.empty && eN != ON && (HN.from > 0 || HN.to < NN.state.doc.length)) {
            let nN = Math.min(eN, ON),
              tN = Math.max(eN, ON),
              VN = HN.from - nN,
              uN = HN.to - tN;
            0 != VN && 1 != VN && 0 != nN || 0 != uN && -1 != uN && tN != NN.state.doc.length || (eN = 0, ON = NN.state.doc.length)
          }
          if (NN.inputState.composing > -1 && KN.bT.length > 1) this.newSel = KN.replaceRange(tN.o.range(ON, eN));
          else if (NN.lineWrapping && ON == eN && (!KN.main.empty || KN.main.head != eN) && NN.inputState.lastTouchTime > Date.now() - 100) {
            let nN = NN.coordsAtPos(eN, -1),
              ON = 0;
            nN && (ON = NN.inputState.lastTouchY <= nN.bottom ? -1 : 1), this.newSel = tN.o.create([tN.o.cursor(eN, ON)])
          } else this.newSel = tN.o.single(ON, eN)
        }
      }
    }

    function ut(NN, nN, eN, tN) {
      if (NN.isComposite()) {
        let ON = -1,
          VN = -1,
          uN = -1,
          KN = -1;
        for (let HN = 0, FN = tN, fN = tN; HN < NN.children.length; HN++) {
          let tN = NN.children[HN],
            rN = FN + tN.length;
          if (FN < nN && rN > eN) return ut(tN, nN, eN, FN);
          if (rN >= nN && -1 == ON && (ON = HN, VN = FN), FN > eN && tN.dom.parentNode == NN.dom) {
            uN = HN, KN = fN;
            break
          }
          fN = rN, FN = rN + tN.breakAfter
        }
        return {
          from: VN,
          to: KN < 0 ? tN + NN.length : KN,
          startDOM: (ON ? NN.children[ON - 1].dom.nextSibling : null) || NN.dom.firstChild,
          endDOM: uN < NN.children.length && uN >= 0 ? NN.children[uN].dom : null
        }
      }
      return NN.isText() ? {
        from: tN,
        to: tN + NN.length,
        startDOM: NN.dom,
        endDOM: NN.dom.nextSibling
      } : null
    }

    function Kt(NN, nN) {
      let eN, {
          newSel: ON
        } = nN,
        {
          state: VN
        } = NN,
        uN = VN.selection.main,
        KN = NN.inputState.lastKeyTime > Date.now() - 100 ? NN.inputState.lastKeyCode : -1;
      if (nN.bounds) {
        let {
          from: NN,
          to: ON
        } = nN.bounds, HN = uN.from, FN = null;
        (8 === KN || iN.android && nN.text.length < ON - NN) && (HN = uN.to, FN = "end");
        let fN, rN, dN = VN.doc.sliceString(NN, ON, Nt);
        !uN.empty && uN.from >= NN && uN.to <= ON && (nN.typeOver || dN != nN.text) && dN.slice(0, uN.from - NN) == nN.text.slice(0, uN.from - NN) && dN.slice(uN.to - NN) == nN.text.slice(fN = nN.text.length - (dN.length - (uN.to - NN))) ? eN = {
          from: uN.from,
          to: uN.to,
          insert: tN.Q.of(nN.text.slice(uN.from - NN, fN).split(Nt))
        } : (rN = Ft(dN, nN.text, HN - NN, FN)) && (iN.chrome && 13 == KN && rN.toB == rN.from + 2 && nN.text.slice(rN.from, rN.toB) == Nt + Nt && rN.toB--, eN = {
          from: NN + rN.from,
          to: NN + rN.toA,
          insert: tN.Q.of(nN.text.slice(rN.from, rN.toB).split(Nt))
        })
      } else ON && (!NN.hasFocus && VN.facet(Wn) || ft(ON, uN)) && (ON = null);
      if (!eN && !ON) return !1;
      if ((iN.mac || iN.android) && eN && eN.from == eN.to && eN.from == uN.head - 1 && /^\. ?$/.test(eN.insert.toString()) && "off" == NN.contentDOM.getAttribute("autocorrect") ? (ON && 2 == eN.insert.length && (ON = tN.o.single(ON.main.anchor - 1, ON.main.head - 1)), eN = {
          from: eN.from,
          to: eN.to,
          insert: tN.Q.of([eN.insert.toString().replace(".", " ")])
        }) : VN.doc.lineAt(uN.from).to < uN.to && NN.docView.lineHasWidget(uN.to) && NN.inputState.insertingTextAt > Date.now() - 50 ? eN = {
          from: uN.from,
          to: uN.to,
          insert: VN.toText(NN.inputState.insertingText)
        } : iN.chrome && eN && eN.from == eN.to && eN.from == uN.head && "\n " == eN.insert.toString() && NN.lineWrapping && (ON && (ON = tN.o.single(ON.main.anchor - 1, ON.main.head - 1)), eN = {
          from: uN.from,
          to: uN.to,
          insert: tN.Q.of([" "])
        }), eN) return Ht(NN, eN, ON, KN);
      if (ON && !ft(ON, uN)) {
        let nN = !1,
          eN = "select";
        return NN.inputState.lastSelectionTime > Date.now() - 50 && ("select" == NN.inputState.lastSelectionOrigin && (nN = !0), eN = NN.inputState.lastSelectionOrigin, "select.pointer" == eN && (ON = me(VN.facet(ue).map((nN => nN(NN))), ON))), NN.dispatch({
          selection: ON,
          scrollIntoView: nN,
          userEvent: eN
        }), !0
      }
      return !1
    }

    function Ht(NN, nN, eN) {
      let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (iN.ios && NN.inputState.flushIOSKey(nN)) return !0;
      let VN = NN.state.selection.main;
      if (iN.android && (nN.to == VN.to && (nN.from == VN.from || nN.from == VN.from - 1 && " " == NN.state.sliceDoc(nN.from, VN.from)) && 1 == nN.insert.length && 2 == nN.insert.lines && On(NN.contentDOM, "Enter", 13) || (nN.from == VN.from - 1 && nN.to == VN.to && 0 == nN.insert.length || 8 == ON && nN.insert.length < nN.to - nN.from && nN.to > VN.head) && On(NN.contentDOM, "Backspace", 8) || nN.from == VN.from && nN.to == VN.to + 1 && 0 == nN.insert.length && On(NN.contentDOM, "Delete", 46))) return !0;
      let uN, KN = nN.insert.toString();
      NN.inputState.composing >= 0 && NN.inputState.composing++;
      let HN = () => uN || (uN = function(NN, nN, eN) {
        let ON, VN = NN.state,
          uN = VN.selection.main,
          KN = -1;
        if (nN.from == nN.to && nN.from < uN.from || nN.from > uN.to) {
          let eN = nN.from < uN.from ? -1 : 1,
            tN = eN < 0 ? uN.from : uN.to,
            ON = Ee(VN.facet(ue).map((nN => nN(NN))), tN, eN);
          nN.from == ON && (KN = ON)
        }
        if (KN > -1) ON = {
          changes: nN,
          selection: tN.o.cursor(nN.from + nN.insert.length, -1)
        };
        else if (nN.from >= uN.from && nN.to <= uN.to && nN.to - nN.from >= (uN.to - uN.from) / 3 && (!eN || eN.main.empty && eN.main.from == nN.from + nN.insert.length) && NN.inputState.composing < 0) {
          let eN = uN.from < nN.from ? VN.sliceDoc(uN.from, nN.from) : "",
            tN = uN.to > nN.to ? VN.sliceDoc(nN.to, uN.to) : "";
          ON = VN.replaceSelection(NN.state.toText(eN + nN.insert.sliceString(0, void 0, NN.state.lineBreak) + tN))
        } else {
          let KN = VN.changes(nN),
            HN = eN && eN.main.to <= KN.newLength ? eN.main : void 0;
          if (VN.selection.bT.length > 1 && (NN.inputState.composing >= 0 || NN.inputState.compositionPendingChange) && nN.to <= uN.to + 10 && nN.to >= uN.to - 10) {
            let FN, fN = NN.state.sliceDoc(nN.from, nN.to),
              rN = eN && Ue(NN, eN.main.head);
            if (rN) {
              let NN = nN.insert.length - (nN.to - nN.from);
              FN = {
                from: rN.from,
                to: rN.to - NN
              }
            } else FN = NN.state.doc.lineAt(uN.head);
            let dN = uN.to - nN.to;
            ON = VN.changeByRange((eN => {
              if (eN.from == uN.from && eN.to == uN.to) return {
                changes: KN,
                range: HN || eN.map(KN)
              };
              let ON = eN.to - dN,
                rN = ON - fN.length;
              if (NN.state.sliceDoc(rN, ON) != fN || ON >= FN.from && rN <= FN.to) return {
                range: eN
              };
              let LN = VN.changes({
                  from: rN,
                  to: ON,
                  insert: nN.insert
                }),
                BN = eN.to - uN.to;
              return {
                changes: LN,
                range: HN ? tN.o.range(Math.max(0, HN.anchor + BN), Math.max(0, HN.head + BN)) : eN.map(LN)
              }
            }))
          } else ON = {
            changes: KN,
            selection: HN && VN.selection.replaceRange(HN)
          }
        }
        let HN = "input.type";
        (NN.composing || NN.inputState.compositionPendingChange && NN.inputState.compositionEndedAt > Date.now() - 50) && (NN.inputState.compositionPendingChange = !1, HN += ".compose", NN.inputState.compositionFirstChange && (HN += ".start", NN.inputState.compositionFirstChange = !1));
        return VN.update(ON, {
          userEvent: HN,
          scrollIntoView: !0
        })
      }(NN, nN, eN));
      return NN.state.facet(vn).some((eN => eN(NN, nN.from, nN.to, KN, HN))) || NN.dispatch(HN()), !0
    }

    function Ft(NN, nN, eN, tN) {
      let ON = Math.min(NN.length, nN.length),
        VN = 0;
      for (; VN < ON && NN.charCodeAt(VN) == nN.charCodeAt(VN);) VN++;
      if (VN == ON && NN.length == nN.length) return null;
      let uN = NN.length,
        KN = nN.length;
      for (; uN > 0 && KN > 0 && NN.charCodeAt(uN - 1) == nN.charCodeAt(KN - 1);) uN--, KN--;
      if ("end" == tN) {
        eN -= uN + Math.max(0, VN - Math.min(uN, KN)) - VN
      }
      if (uN < VN && NN.length < nN.length) {
        VN -= eN <= VN && eN >= uN ? VN - eN : 0, KN = VN + (KN - uN), uN = VN
      } else if (KN < VN) {
        VN -= eN <= VN && eN >= KN ? VN - eN : 0, uN = VN + (uN - KN), KN = VN
      }
      return {
        from: VN,
        toA: uN,
        toB: KN
      }
    }

    function ft(NN, nN) {
      return nN.head == NN.main.head && nN.anchor == NN.main.anchor
    }
    class rt {
      setSelectionOrigin(NN) {
        this.lastSelectionOrigin = NN, this.lastSelectionTime = Date.now()
      }
      constructor(NN) {
        this.view = NN, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = NN.hasFocus, iN.safari && NN.contentDOM.addEventListener("input", (() => null)), iN.gecko && function(NN) {
          pt.has(NN) || (pt.add(NN), NN.addEventListener("copy", (() => {})), NN.addEventListener("cut", (() => {})))
        }(NN.contentDOM.ownerDocument)
      }
      handleEvent(NN) {
        (function(NN, nN) {
          if (!nN.bubbles) return !0;
          if (nN.defaultPrevented) return !1;
          for (let eN, tN = nN.target; tN != NN.contentDOM; tN = tN.parentNode)
            if (!tN || 11 == tN.nodeType || (eN = je.get(tN)) && eN.isWidget() && !eN.isHidden && eN.widget.ignoreEvent(nN)) return !1;
          return !0
        })(this.view, NN) && !this.ignoreDuringComposition(NN) && ("keydown" == NN.type && this.keydown(NN) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(NN.type, NN))) : this.runHandlers(NN.type, NN)))
      }
      runHandlers(NN, nN) {
        let eN = this.handlers[NN];
        if (eN) {
          for (let NN of eN.observers) NN(this.view, nN);
          for (let NN of eN.handlers) {
            if (nN.defaultPrevented) break;
            if (NN(this.view, nN)) {
              nN.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(NN) {
        let nN = Lt(NN),
          eN = this.handlers,
          tN = this.view.contentDOM;
        for (let ON in nN)
          if ("scroll" != ON) {
            let NN = !nN[ON].handlers.length,
              VN = eN[ON];
            VN && NN != !VN.handlers.length && (tN.removeEventListener(ON, this.handleEvent), VN = null), VN || tN.addEventListener(ON, this.handleEvent, {
              passive: NN
            })
          } for (let ON in eN) "scroll" == ON || nN[ON] || tN.removeEventListener(ON, this.handleEvent);
        this.handlers = nN
      }
      keydown(NN) {
        if (this.lastKeyCode = NN.keyCode, this.lastKeyTime = Date.now(), 9 == NN.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != NN.keyCode && Tt.indexOf(NN.keyCode) < 0 && (this.tabFocusMode = -1), iN.android && iN.chrome && !NN.synthetic && (13 == NN.keyCode || 8 == NN.keyCode)) return this.view.observer.delayAndroidKey(NN.key, NN.keyCode), !0;
        let nN;
        return !iN.ios || NN.synthetic || NN.altKey || NN.metaKey || NN.shiftKey || !((nN = Bt.find((nN => nN.keyCode == NN.keyCode))) && !NN.ctrlKey || jt.indexOf(NN.key) > -1 && NN.ctrlKey) ? (229 != NN.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = nN || NN, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(NN) {
        let nN = this.pendingIOSKey;
        return !!nN && (!("Enter" == nN.key && NN && NN.from < NN.to && /^\S+$/.test(NN.insert.toString())) && (this.pendingIOSKey = void 0, On(this.view.contentDOM, nN.key, nN.keyCode, nN instanceof KeyboardEvent ? nN : void 0)))
      }
      ignoreDuringComposition(NN) {
        return !(!/^key/.test(NN.type) || NN.synthetic) && (this.composing > 0 || !!(iN.safari && !iN.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(NN) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = NN
      }
      update(NN) {
        this.view.observer.update(NN), this.mouseSelection && this.mouseSelection.update(NN), this.draggedContent && NN.docChanged && (this.draggedContent = this.draggedContent.map(NN.changes)), NN.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function dt(NN, nN) {
      return (eN, tN) => {
        try {
          return nN.call(NN, tN, eN)
        } catch (ON) {
          mn(eN.state, ON)
        }
      }
    }

    function Lt(NN) {
      let nN = Object.create(null);

      function eN(NN) {
        return nN[NN] || (nN[NN] = {
          observers: [],
          handlers: []
        })
      }
      for (let tN of NN) {
        let NN = tN.spec,
          nN = NN && NN.plugin.domEventHandlers,
          ON = NN && NN.plugin.domEventObservers;
        if (nN)
          for (let VN in nN) {
            let NN = nN[VN];
            NN && eN(VN).handlers.push(dt(tN.value, NN))
          }
        if (ON)
          for (let VN in ON) {
            let NN = ON[VN];
            NN && eN(VN).observers.push(dt(tN.value, NN))
          }
      }
      for (let tN in Xt) eN(tN).handlers.push(Xt[tN]);
      for (let tN in Yt) eN(tN).observers.push(Yt[tN]);
      return nN
    }
    const Bt = [{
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
      jt = "dthko",
      Tt = [16, 17, 18, 20, 91, 92, 224, 225];

    function ht(NN) {
      return .7 * Math.max(0, NN) + 8
    }
    class Rt {
      constructor(NN, nN, eN, ON) {
        this.view = NN, this.startEvent = nN, this.style = eN, this.mustSelect = ON, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = nN, this.scrollParents = qN(NN.contentDOM), this.atoms = NN.state.facet(ue).map((nN => nN(NN)));
        let VN = NN.contentDOM.ownerDocument;
        VN.addEventListener("mousemove", this.move = this.move.bind(this)), VN.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = nN.shiftKey, this.multiple = NN.state.facet(tN.p.allowMultipleSelections) && function(NN, nN) {
          let eN = NN.state.facet(yn);
          return eN.length ? eN[0](nN) : iN.mac ? nN.metaKey : nN.ctrlKey
        }(NN, nN), this.dragging = !(! function(NN, nN) {
          let {
            main: eN
          } = NN.state.selection;
          if (eN.empty) return !1;
          let tN = SN(NN.root);
          if (!tN || 0 == tN.rangeCount) return !0;
          let ON = tN.getRangeAt(0).getClientRects();
          for (let VN = 0; VN < ON.length; VN++) {
            let NN = ON[VN];
            if (NN.left <= nN.clientX && NN.right >= nN.clientX && NN.top <= nN.clientY && NN.bottom >= nN.clientY) return !0
          }
          return !1
        }(NN, nN) || 1 != ct(nN)) && null
      }
      start(NN) {
        !1 === this.dragging && this.select(NN)
      }
      move(NN) {
        if (0 == NN.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (nN = this.startEvent, eN = NN, Math.max(Math.abs(nN.clientX - eN.clientX), Math.abs(nN.clientY - eN.clientY)) < 10)) return;
        var nN, eN;
        this.select(this.lastEvent = NN);
        let tN = 0,
          ON = 0,
          VN = 0,
          uN = 0,
          KN = this.view.win.innerWidth,
          HN = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: VN,
          right: KN
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: uN,
          bottom: HN
        } = this.scrollParents.y.getBoundingClientRect());
        let FN = fe(this.view);
        NN.clientX - FN.left <= VN + 6 ? tN = -ht(VN - NN.clientX) : NN.clientX + FN.right >= KN - 6 && (tN = ht(NN.clientX - KN)), NN.clientY - FN.top <= uN + 6 ? ON = -ht(uN - NN.clientY) : NN.clientY + FN.bottom >= HN - 6 && (ON = ht(NN.clientY - HN)), this.setScrollSpeed(tN, ON)
      }
      up(NN) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || NN.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let NN = this.view.contentDOM.ownerDocument;
        NN.removeEventListener("mousemove", this.move), NN.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(NN, nN) {
        this.scrollSpeed = {
          x: NN,
          y: nN
        }, NN || nN ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: NN,
          y: nN
        } = this.scrollSpeed;
        NN && this.scrollParents.x && (this.scrollParents.x.scrollLeft += NN, NN = 0), nN && this.scrollParents.y && (this.scrollParents.y.scrollTop += nN, nN = 0), (NN || nN) && this.view.win.scrollBy(NN, nN), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(NN) {
        let {
          view: nN
        } = this, eN = me(this.atoms, this.style.get(NN, this.extend, this.multiple));
        !this.mustSelect && eN.eq(nN.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: eN,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(NN) {
        NN.transactions.some((NN => NN.isUserEvent("input.type"))) ? this.destroy() : this.style.update(NN) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const Xt = Object.create(null),
      Yt = Object.create(null),
      gt = iN.ie && iN.ie_version < 15 || iN.ios && iN.webkit_version < 604;

    function Jt(NN, nN, eN) {
      for (let tN of NN.facet(nN)) eN = tN(eN, NN);
      return eN
    }

    function it(NN, nN) {
      nN = Jt(NN.state, Sn, nN);
      let eN, {
          state: ON
        } = NN,
        VN = 1,
        uN = ON.toText(nN),
        KN = uN.lines == ON.selection.bT.length;
      if (null != yt && ON.selection.bT.every((NN => NN.empty)) && yt == uN.toString()) {
        let NN = -1;
        eN = ON.changeByRange((eN => {
          let HN = ON.doc.lineAt(eN.from);
          if (HN.from == NN) return {
            range: eN
          };
          NN = HN.from;
          let FN = ON.toText((KN ? uN.line(VN++).text : nN) + ON.lineBreak);
          return {
            changes: {
              from: HN.from,
              insert: FN
            },
            range: tN.o.cursor(eN.from + FN.length)
          }
        }))
      } else eN = KN ? ON.changeByRange((NN => {
        let nN = uN.line(VN++);
        return {
          changes: {
            from: NN.from,
            to: NN.to,
            insert: nN.text
          },
          range: tN.o.cursor(NN.from + nN.length)
        }
      })) : ON.replaceSelection(uN);
      NN.dispatch(eN, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function wt(NN, nN, eN, ON) {
      if (1 == ON) return tN.o.cursor(nN, eN);
      if (2 == ON) return function(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          ON = NN.charCategorizer(nN),
          VN = NN.doc.lineAt(nN),
          uN = nN - VN.from;
        if (0 == VN.length) return tN.o.cursor(nN);
        0 == uN ? eN = 1 : uN == VN.length && (eN = -1);
        let KN = uN,
          HN = uN;
        eN < 0 ? KN = (0, tN.fb)(VN.text, uN, !1) : HN = (0, tN.fb)(VN.text, uN);
        let FN = ON(VN.text.slice(KN, HN));
        for (; KN > 0;) {
          let NN = (0, tN.fb)(VN.text, KN, !1);
          if (ON(VN.text.slice(NN, KN)) != FN) break;
          KN = NN
        }
        for (; HN < VN.length;) {
          let NN = (0, tN.fb)(VN.text, HN);
          if (ON(VN.text.slice(HN, NN)) != FN) break;
          HN = NN
        }
        return tN.o.range(KN + VN.from, HN + VN.from)
      }(NN.state, nN, eN);
      {
        let ON = NN.docView.lineAt(nN, eN),
          VN = NN.state.doc.lineAt(ON ? ON.posAtEnd : nN),
          uN = ON ? ON.posAtStart : VN.from,
          KN = ON ? ON.posAtEnd : VN.to;
        return KN < NN.state.doc.length && KN == VN.to && KN++, tN.o.range(uN, KN)
      }
    }
    Yt.scroll = NN => {
      NN.inputState.lastScrollTop = NN.scrollDOM.scrollTop, NN.inputState.lastScrollLeft = NN.scrollDOM.scrollLeft
    }, Yt.wheel = Yt.mousewheel = NN => {
      NN.inputState.lastWheelEvent = Date.now()
    }, Xt.keydown = (NN, nN) => (NN.inputState.setSelectionOrigin("select"), 27 == nN.keyCode && 0 != NN.inputState.tabFocusMode && (NN.inputState.tabFocusMode = Date.now() + 2e3), !1), Yt.touchstart = (NN, nN) => {
      let eN = NN.inputState,
        tN = nN.targetTouches[0];
      eN.lastTouchTime = Date.now(), tN && (eN.lastTouchX = tN.clientX, eN.lastTouchY = tN.clientY), eN.setSelectionOrigin("select.pointer")
    }, Yt.touchmove = NN => {
      NN.inputState.setSelectionOrigin("select.pointer")
    }, Xt.mousedown = (NN, nN) => {
      if (NN.observer.flush(), NN.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let eN = null;
      for (let tN of NN.state.facet(Mn))
        if (eN = tN(NN, nN), eN) break;
      if (eN || 0 != nN.button || (eN = function(NN, nN) {
          let eN = NN.posAndSideAtCoords({
              x: nN.clientX,
              y: nN.clientY
            }, !1),
            ON = ct(nN),
            VN = NN.state.selection;
          return {
            update(NN) {
              NN.docChanged && (eN.pos = NN.changes.mapPos(eN.pos), VN = VN.map(NN.changes))
            },
            get(nN, uN, KN) {
              let HN, FN = NN.posAndSideAtCoords({
                  x: nN.clientX,
                  y: nN.clientY
                }, !1),
                fN = wt(NN, FN.pos, FN.assoc, ON);
              if (eN.pos != FN.pos && !uN) {
                let nN = wt(NN, eN.pos, eN.assoc, ON),
                  VN = Math.min(nN.from, fN.from),
                  uN = Math.max(nN.to, fN.to);
                fN = VN < fN.from ? tN.o.range(VN, uN, fN.assoc) : tN.o.range(uN, VN, fN.assoc)
              }
              return uN ? VN.replaceRange(VN.main.extend(fN.from, fN.to, fN.assoc)) : KN && 1 == ON && VN.bT.length > 1 && (HN = function(NN, nN) {
                for (let eN = 0; eN < NN.bT.length; eN++) {
                  let {
                    from: ON,
                    to: VN
                  } = NN.bT[eN];
                  if (ON <= nN && VN >= nN) return tN.o.create(NN.bT.slice(0, eN).concat(NN.bT.slice(eN + 1)), NN.mainIndex == eN ? 0 : NN.mainIndex - (NN.mainIndex > eN ? 1 : 0))
                }
                return null
              }(VN, FN.pos)) ? HN : KN ? VN.addRange(fN) : tN.o.create([fN])
            }
          }
        }(NN, nN)), eN) {
        let tN = !NN.hasFocus;
        NN.inputState.startMouseSelection(new Rt(NN, nN, eN, tN)), tN && NN.observer.ignore((() => {
          en(NN.contentDOM);
          let nN = NN.root.activeElement;
          nN && !nN.contains(NN.contentDOM) && nN.blur()
        }));
        let ON = NN.inputState.mouseSelection;
        if (ON) return ON.start(nN), !1 === ON.dragging
      } else NN.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Zt = iN.ie && iN.ie_version <= 11;
    let bt = null,
      Gt = 0,
      st = 0;

    function ct(NN) {
      if (!Zt) return NN.detail;
      let nN = bt,
        eN = st;
      return bt = NN, st = Date.now(), Gt = !nN || eN > Date.now() - 400 && Math.abs(nN.clientX - NN.clientX) < 2 && Math.abs(nN.clientY - NN.clientY) < 2 ? (Gt + 1) % 3 : 1
    }

    function ot(NN, nN, eN, tN) {
      if (!(eN = Jt(NN.state, Sn, eN))) return;
      let ON = NN.posAtCoords({
          x: nN.clientX,
          y: nN.clientY
        }, !1),
        {
          draggedContent: VN
        } = NN.inputState,
        uN = tN && VN && function(NN, nN) {
          let eN = NN.state.facet(Cn);
          return eN.length ? eN[0](nN) : iN.mac ? !nN.altKey : !nN.ctrlKey
        }(NN, nN) ? {
          from: VN.from,
          to: VN.to
        } : null,
        KN = {
          from: ON,
          insert: eN
        },
        HN = NN.state.changes(uN ? [uN, KN] : KN);
      NN.focus(), NN.dispatch({
        changes: HN,
        selection: {
          anchor: HN.mapPos(ON, -1),
          head: HN.mapPos(ON, 1)
        },
        userEvent: uN ? "move.drop" : "input.drop"
      }), NN.inputState.draggedContent = null
    }
    Xt.dragstart = (NN, nN) => {
      let {
        selection: {
          main: eN
        }
      } = NN.state;
      if (nN.target.draggable) {
        let ON = NN.docView.tile.nearest(nN.target);
        if (ON && ON.isWidget()) {
          let NN = ON.posAtStart,
            nN = NN + ON.length;
          (NN >= eN.to || nN <= eN.from) && (eN = tN.o.range(NN, nN))
        }
      }
      let {
        inputState: ON
      } = NN;
      return ON.mouseSelection && (ON.mouseSelection.dragging = !0), ON.draggedContent = eN, nN.dataTransfer && (nN.dataTransfer.setData("Text", Jt(NN.state, kn, NN.state.sliceDoc(eN.from, eN.to))), nN.dataTransfer.effectAllowed = "copyMove"), !1
    }, Xt.dragend = NN => (NN.inputState.draggedContent = null, !1), Xt.drop = (NN, nN) => {
      if (!nN.dataTransfer) return !1;
      if (NN.state.readOnly) return !0;
      let eN = nN.dataTransfer.files;
      if (eN && eN.length) {
        let tN = Array(eN.length),
          ON = 0,
          VN = () => {
            ++ON == eN.length && ot(NN, nN, tN.filter((NN => null != NN)).join(NN.state.lineBreak), !1)
          };
        for (let NN = 0; NN < eN.length; NN++) {
          let nN = new FileReader;
          nN.onerror = VN, nN.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(nN.result) || (tN[NN] = nN.result), VN()
          }, nN.readAsText(eN[NN])
        }
        return !0
      } {
        let eN = nN.dataTransfer.getData("Text");
        if (eN) return ot(NN, nN, eN, !0), !0
      }
      return !1
    }, Xt.paste = (NN, nN) => {
      if (NN.state.readOnly) return !0;
      NN.observer.flush();
      let eN = gt ? null : nN.clipboardData;
      return eN ? (it(NN, eN.getData("text/plain") || eN.getData("text/uri-list")), !0) : (function(NN) {
        let nN = NN.dom.parentNode;
        if (!nN) return;
        let eN = nN.appendChild(document.createElement("textarea"));
        eN.style.cssText = "position: fixed; left: -10000px; top: 10px", eN.focus(), setTimeout((() => {
          NN.focus(), eN.remove(), it(NN, eN.value)
        }), 50)
      }(NN), !1)
    };
    let yt = null;
    Xt.copy = Xt.cut = (NN, nN) => {
      if (!UN(NN.contentDOM, NN.observer.selectionRange)) return !1;
      let {
        text: eN,
        bT: tN,
        linewise: ON
      } = function(NN) {
        let nN = [],
          eN = [],
          tN = !1;
        for (let ON of NN.selection.bT) ON.empty || (nN.push(NN.sliceDoc(ON.from, ON.to)), eN.push(ON));
        if (!nN.length) {
          let ON = -1;
          for (let {
              from: tN
            }
            of NN.selection.bT) {
            let VN = NN.doc.lineAt(tN);
            VN.number > ON && (nN.push(VN.text), eN.push({
              from: VN.from,
              to: Math.min(NN.doc.length, VN.to + 1)
            })), ON = VN.number
          }
          tN = !0
        }
        return {
          text: Jt(NN, kn, nN.join(NN.lineBreak)),
          bT: eN,
          linewise: tN
        }
      }(NN.state);
      if (!eN && !ON) return !1;
      yt = ON ? eN : null, "cut" != nN.type || NN.state.readOnly || NN.dispatch({
        changes: tN,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let VN = gt ? null : nN.clipboardData;
      return VN ? (VN.clearData(), VN.setData("text/plain", eN), !0) : (function(NN, nN) {
        let eN = NN.dom.parentNode;
        if (!eN) return;
        let tN = eN.appendChild(document.createElement("textarea"));
        tN.style.cssText = "position: fixed; left: -10000px; top: 10px", tN.value = nN, tN.focus(), tN.selectionEnd = nN.length, tN.selectionStart = 0, setTimeout((() => {
          tN.remove(), NN.focus()
        }), 50)
      }(NN, eN), !1)
    };
    const Ct = tN.c.define();

    function Mt(NN, nN) {
      let eN = [];
      for (let tN of NN.facet(In)) {
        let ON = tN(NN, nN);
        ON && eN.push(ON)
      }
      return eN.length ? NN.update({
        effects: eN,
        annotations: Ct.of(!0)
      }) : null
    }

    function Dt(NN) {
      setTimeout((() => {
        let nN = NN.hasFocus;
        if (nN != NN.inputState.notifiedFocused) {
          let eN = Mt(NN.state, nN);
          eN ? NN.dispatch(eN) : NN.update([])
        }
      }), 10)
    }
    Yt.focus = NN => {
      NN.inputState.lastFocusTime = Date.now(), NN.scrollDOM.scrollTop || !NN.inputState.lastScrollTop && !NN.inputState.lastScrollLeft || (NN.scrollDOM.scrollTop = NN.inputState.lastScrollTop, NN.scrollDOM.scrollLeft = NN.inputState.lastScrollLeft), Dt(NN)
    }, Yt.blur = NN => {
      NN.observer.clearSelectionRange(), Dt(NN)
    }, Yt.compositionstart = Yt.compositionupdate = NN => {
      NN.observer.editContext || (null == NN.inputState.compositionFirstChange && (NN.inputState.compositionFirstChange = !0), NN.inputState.composing < 0 && (NN.inputState.composing = 0))
    }, Yt.compositionend = NN => {
      NN.observer.editContext || (NN.inputState.composing = -1, NN.inputState.compositionEndedAt = Date.now(), NN.inputState.compositionPendingKey = !0, NN.inputState.compositionPendingChange = NN.observer.pendingRecords().length > 0, NN.inputState.compositionFirstChange = null, iN.chrome && iN.android ? NN.observer.flushSoon() : NN.inputState.compositionPendingChange ? Promise.resolve().then((() => NN.observer.flush())) : setTimeout((() => {
        NN.inputState.composing < 0 && NN.docView.hasComposition && NN.update([])
      }), 50))
    }, Yt.contextmenu = NN => {
      NN.inputState.lastContextMenu = Date.now()
    }, Xt.beforeinput = (NN, nN) => {
      var eN, tN;
      if ("insertText" != nN.inputType && "insertCompositionText" != nN.inputType || (NN.inputState.insertingText = nN.data, NN.inputState.insertingTextAt = Date.now()), "insertReplacementText" == nN.inputType && NN.observer.editContext) {
        let tN = null === (eN = nN.dataTransfer) || void 0 === eN ? void 0 : eN.getData("text/plain"),
          ON = nN.getTargetRanges();
        if (tN && ON.length) {
          let nN = ON[0],
            eN = NN.posAtDOM(nN.startContainer, nN.startOffset),
            VN = NN.posAtDOM(nN.endContainer, nN.endOffset);
          return Ht(NN, {
            from: eN,
            to: VN,
            insert: NN.state.toText(tN)
          }, null), !0
        }
      }
      let ON;
      if (iN.chrome && iN.android && (ON = Bt.find((NN => NN.inputType == nN.inputType))) && (NN.observer.delayAndroidKey(ON.key, ON.keyCode), "Backspace" == ON.key || "Delete" == ON.key)) {
        let nN = (null === (tN = window.visualViewport) || void 0 === tN ? void 0 : tN.height) || 0;
        setTimeout((() => {
          var eN;
          ((null === (eN = window.visualViewport) || void 0 === eN ? void 0 : eN.height) || 0) > nN + 10 && NN.hasFocus && (NN.contentDOM.blur(), NN.focus())
        }), 100)
      }
      return iN.ios && "deleteContentForward" == nN.inputType && NN.observer.flushSoon(), iN.safari && "insertText" == nN.inputType && NN.inputState.composing >= 0 && setTimeout((() => Yt.compositionend(NN, nN)), 20), !1
    };
    const pt = new Set;
    const vt = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let It = !1;

    function St() {
      It = !1
    }
    class kt {
      constructor(NN) {
        this.lineWrapping = NN, this.doc = tN.Q.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(NN, nN) {
        let eN = this.doc.lineAt(nN).number - this.doc.lineAt(NN).number + 1;
        return this.lineWrapping && (eN += Math.max(0, Math.ceil((nN - NN - eN * this.lineLength * .5) / this.lineLength))), this.lineHeight * eN
      }
      heightForLine(NN) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((NN - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(NN) {
        return this.doc = NN, this
      }
      mustRefreshForWrapping(NN) {
        return vt.indexOf(NN) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(NN) {
        let nN = !1;
        for (let eN = 0; eN < NN.length; eN++) {
          let tN = NN[eN];
          tN < 0 ? eN++ : this.heightSamples[Math.floor(10 * tN)] || (nN = !0, this.heightSamples[Math.floor(10 * tN)] = !0)
        }
        return nN
      }
      refresh(NN, nN, eN, tN, ON, VN) {
        let uN = vt.indexOf(NN) > -1,
          KN = Math.abs(nN - this.lineHeight) > .3 || this.lineWrapping != uN || Math.abs(eN - this.charWidth) > .1;
        if (this.lineWrapping = uN, this.lineHeight = nN, this.charWidth = eN, this.textHeight = tN, this.lineLength = ON, KN) {
          this.heightSamples = {};
          for (let NN = 0; NN < VN.length; NN++) {
            let nN = VN[NN];
            nN < 0 ? NN++ : this.heightSamples[Math.floor(10 * nN)] = !0
          }
        }
        return KN
      }
    }
    class Ut {
      constructor(NN, nN) {
        this.from = NN, this.heights = nN, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Qt {
      constructor(NN, nN, eN, tN, ON) {
        this.from = NN, this.length = nN, this.top = eN, this.height = tN, this._content = ON
      }
      get type() {
        return "number" == typeof this._content ? oN.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof DN ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(NN) {
        let nN = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(NN._content) ? NN._content : [NN]);
        return new Qt(this.from, this.length + NN.length, this.top, this.height + NN.height, nN)
      }
    }
    var lt = function(NN) {
      return NN[NN.ByPos = 0] = "ByPos", NN[NN.ByHeight = 1] = "ByHeight", NN[NN.ByPosNoHeight = 2] = "ByPosNoHeight", NN
    }(lt || (lt = {}));
    const xt = .001;
    class Pt {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = NN, this.height = nN, this.flags = eN
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(NN) {
        this.flags = (NN ? 2 : 0) | -3 & this.flags
      }
      setHeight(NN) {
        this.height != NN && (Math.abs(this.height - NN) > xt && (It = !0), this.height = NN)
      }
      replace(NN, nN, eN) {
        return Pt.of(eN)
      }
      decomposeLeft(NN, nN) {
        nN.push(this)
      }
      decomposeRight(NN, nN) {
        nN.push(this)
      }
      applyChanges(NN, nN, eN, tN) {
        let ON = this,
          VN = eN.doc;
        for (let uN = tN.length - 1; uN >= 0; uN--) {
          let {
            fromA: KN,
            toA: HN,
            fromB: FN,
            toB: fN
          } = tN[uN], rN = ON.lineAt(KN, lt.ByPosNoHeight, eN.setDoc(nN), 0, 0), dN = rN.to >= HN ? rN : ON.lineAt(HN, lt.ByPosNoHeight, eN, 0, 0);
          for (fN += dN.to - HN, HN = dN.to; uN > 0 && rN.from <= tN[uN - 1].toA;) KN = tN[uN - 1].fromA, FN = tN[uN - 1].fromB, uN--, KN < rN.from && (rN = ON.lineAt(KN, lt.ByPosNoHeight, eN, 0, 0));
          FN += rN.from - KN, KN = rN.from;
          let LN = nO.build(eN.setDoc(VN), NN, FN, fN);
          ON = Et(ON, ON.replace(KN, HN, LN))
        }
        return ON.updateHeight(eN, 0)
      }
      static empty() {
        return new zt(0, 0, 0)
      }
      static of (NN) {
        if (1 == NN.length) return NN[0];
        let nN = 0,
          eN = NN.length,
          tN = 0,
          ON = 0;
        for (;;)
          if (nN == eN)
            if (tN > 2 * ON) {
              let ON = NN[nN - 1];
              ON.break ? NN.splice(--nN, 1, ON.left, null, ON.right) : NN.splice(--nN, 1, ON.left, ON.right), eN += 1 + ON.break, tN -= ON.size
            } else {
              if (!(ON > 2 * tN)) break;
              {
                let nN = NN[eN];
                nN.break ? NN.splice(eN, 1, nN.left, null, nN.right) : NN.splice(eN, 1, nN.left, nN.right), eN += 2 + nN.break, ON -= nN.size
              }
            }
        else if (tN < ON) {
          let eN = NN[nN++];
          eN && (tN += eN.size)
        } else {
          let nN = NN[--eN];
          nN && (ON += nN.size)
        }
        let VN = 0;
        return null == NN[nN - 1] ? (VN = 1, nN--) : null == NN[nN] && (VN = 1, eN++), new At(Pt.of(NN.slice(0, nN)), VN, Pt.of(NN.slice(eN)))
      }
    }

    function Et(NN, nN) {
      return NN == nN ? NN : (NN.constructor != nN.constructor && (It = !0), nN)
    }
    Pt.prototype.size = 1;
    const mt = yN.replace({});
    class Wt extends Pt {
      constructor(NN, nN, eN) {
        super(NN, nN), this.deco = eN, this.spaceAbove = 0
      }
      mainBlock(NN, nN) {
        return new Qt(nN, this.length, NN + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(NN, nN, eN, tN) {
        return this.spaceAbove && NN < eN + this.spaceAbove ? new Qt(tN, 0, eN, this.spaceAbove, mt) : this.mainBlock(eN, tN)
      }
      lineAt(NN, nN, eN, tN, ON) {
        let VN = this.mainBlock(tN, ON);
        return this.spaceAbove ? this.blockAt(0, eN, tN, ON).join(VN) : VN
      }
      forEachLine(NN, nN, eN, tN, ON, VN) {
        NN <= ON + this.length && nN >= ON && VN(this.lineAt(0, lt.ByPos, eN, tN, ON))
      }
      setMeasuredHeight(NN) {
        let nN = NN.heights[NN.index++];
        nN < 0 ? (this.spaceAbove = -nN, nN = NN.heights[NN.index++]) : this.spaceAbove = 0, this.setHeight(nN)
      }
      updateHeight(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 3 ? arguments[3] : void 0;
        return eN && eN.from <= nN && eN.more && this.setMeasuredHeight(eN), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class zt extends Wt {
      constructor(NN, nN, eN) {
        super(NN, nN, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = eN
      }
      mainBlock(NN, nN) {
        return new Qt(nN, this.length, NN + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(NN, nN, eN) {
        let tN = eN[0];
        return 1 == eN.length && (tN instanceof zt || tN instanceof qt && 4 & tN.flags) && Math.abs(this.length - tN.length) < 10 ? (tN instanceof qt ? tN = new zt(tN.length, this.height, this.spaceAbove) : tN.height = this.height, this.outdated || (tN.outdated = !1), tN) : Pt.of(eN)
      }
      updateHeight(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = arguments.length > 3 ? arguments[3] : void 0;
        return tN && tN.from <= nN && tN.more ? this.setMeasuredHeight(tN) : (eN || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, NN.heightForLine(this.length - this.collapsed)) + this.breaks * NN.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class qt extends Pt {
      constructor(NN) {
        super(NN, 0)
      }
      heightMetrics(NN, nN) {
        let eN, tN = NN.doc.lineAt(nN).number,
          ON = NN.doc.lineAt(nN + this.length).number,
          VN = ON - tN + 1,
          uN = 0;
        if (NN.lineWrapping) {
          let nN = Math.min(this.height, NN.lineHeight * VN);
          eN = nN / VN, this.length > VN + 1 && (uN = (this.height - nN) / (this.length - VN - 1))
        } else eN = this.height / VN;
        return {
          firstLine: tN,
          lastLine: ON,
          perLine: eN,
          perChar: uN
        }
      }
      blockAt(NN, nN, eN, tN) {
        let {
          firstLine: ON,
          lastLine: VN,
          perLine: uN,
          perChar: KN
        } = this.heightMetrics(nN, tN);
        if (nN.lineWrapping) {
          let ON = tN + (NN < nN.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (NN - eN) / this.height)) * this.length)),
            VN = nN.doc.lineAt(ON),
            HN = uN + VN.length * KN,
            FN = Math.max(eN, NN - HN / 2);
          return new Qt(VN.from, VN.length, FN, HN, 0)
        } {
          let tN = Math.max(0, Math.min(VN - ON, Math.floor((NN - eN) / uN))),
            {
              from: KN,
              length: HN
            } = nN.doc.line(ON + tN);
          return new Qt(KN, HN, eN + uN * tN, uN, 0)
        }
      }
      lineAt(NN, nN, eN, tN, ON) {
        if (nN == lt.ByHeight) return this.blockAt(NN, eN, tN, ON);
        if (nN == lt.ByPosNoHeight) {
          let {
            from: nN,
            to: tN
          } = eN.doc.lineAt(NN);
          return new Qt(nN, tN - nN, 0, 0, 0)
        }
        let {
          firstLine: VN,
          perLine: uN,
          perChar: KN
        } = this.heightMetrics(eN, ON), HN = eN.doc.lineAt(NN), FN = uN + HN.length * KN, fN = HN.number - VN, rN = tN + uN * fN + KN * (HN.from - ON - fN);
        return new Qt(HN.from, HN.length, Math.max(tN, Math.min(rN, tN + this.height - FN)), FN, 0)
      }
      forEachLine(NN, nN, eN, tN, ON, VN) {
        NN = Math.max(NN, ON), nN = Math.min(nN, ON + this.length);
        let {
          firstLine: uN,
          perLine: KN,
          perChar: HN
        } = this.heightMetrics(eN, ON);
        for (let FN = NN, fN = tN; FN <= nN;) {
          let nN = eN.doc.lineAt(FN);
          if (FN == NN) {
            let eN = nN.number - uN;
            fN += KN * eN + HN * (NN - ON - eN)
          }
          let tN = KN + HN * nN.length;
          VN(new Qt(nN.from, nN.length, fN, tN, 0)), fN += tN, FN = nN.to + 1
        }
      }
      replace(NN, nN, eN) {
        let tN = this.length - nN;
        if (tN > 0) {
          let NN = eN[eN.length - 1];
          NN instanceof qt ? eN[eN.length - 1] = new qt(NN.length + tN) : eN.push(null, new qt(tN - 1))
        }
        if (NN > 0) {
          let nN = eN[0];
          nN instanceof qt ? eN[0] = new qt(NN + nN.length) : eN.unshift(new qt(NN - 1), null)
        }
        return Pt.of(eN)
      }
      decomposeLeft(NN, nN) {
        nN.push(new qt(NN - 1), null)
      }
      decomposeRight(NN, nN) {
        nN.push(null, new qt(this.length - NN - 1))
      }
      updateHeight(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = arguments.length > 3 ? arguments[3] : void 0,
          ON = nN + this.length;
        if (tN && tN.from <= nN + this.length && tN.more) {
          let eN = [],
            VN = Math.max(nN, tN.from),
            uN = -1;
          for (tN.from > nN && eN.push(new qt(tN.from - nN - 1).updateHeight(NN, nN)); VN <= ON && tN.more;) {
            let nN = NN.doc.lineAt(VN).length;
            eN.length && eN.push(null);
            let ON = tN.heights[tN.index++],
              KN = 0;
            ON < 0 && (KN = -ON, ON = tN.heights[tN.index++]), -1 == uN ? uN = ON : Math.abs(ON - uN) >= xt && (uN = -2);
            let HN = new zt(nN, ON, KN);
            HN.outdated = !1, eN.push(HN), VN += nN + 1
          }
          VN <= ON && eN.push(null, new qt(ON - VN).updateHeight(NN, VN));
          let KN = Pt.of(eN);
          return (uN < 0 || Math.abs(KN.height - this.height) >= xt || Math.abs(uN - this.heightMetrics(NN, nN).perLine) >= xt) && (It = !0), Et(this, KN)
        }
        return (eN || this.outdated) && (this.setHeight(NN.heightForGap(nN, nN + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class At extends Pt {
      constructor(NN, nN, eN) {
        super(NN.length + nN + eN.length, NN.height + eN.height, nN | (NN.outdated || eN.outdated ? 2 : 0)), this.left = NN, this.right = eN, this.size = NN.size + eN.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(NN, nN, eN, tN) {
        let ON = eN + this.left.height;
        return NN < ON ? this.left.blockAt(NN, nN, eN, tN) : this.right.blockAt(NN, nN, ON, tN + this.left.length + this.break)
      }
      lineAt(NN, nN, eN, tN, ON) {
        let VN = tN + this.left.height,
          uN = ON + this.left.length + this.break,
          KN = nN == lt.ByHeight ? NN < VN : NN < uN,
          HN = KN ? this.left.lineAt(NN, nN, eN, tN, ON) : this.right.lineAt(NN, nN, eN, VN, uN);
        if (this.break || (KN ? HN.to < uN : HN.from > uN)) return HN;
        let FN = nN == lt.ByPosNoHeight ? lt.ByPosNoHeight : lt.ByPos;
        return KN ? HN.join(this.right.lineAt(uN, FN, eN, VN, uN)) : this.left.lineAt(uN, FN, eN, tN, ON).join(HN)
      }
      forEachLine(NN, nN, eN, tN, ON, VN) {
        let uN = tN + this.left.height,
          KN = ON + this.left.length + this.break;
        if (this.break) NN < KN && this.left.forEachLine(NN, nN, eN, tN, ON, VN), nN >= KN && this.right.forEachLine(NN, nN, eN, uN, KN, VN);
        else {
          let HN = this.lineAt(KN, lt.ByPos, eN, tN, ON);
          NN < HN.from && this.left.forEachLine(NN, HN.from - 1, eN, tN, ON, VN), HN.to >= NN && HN.from <= nN && VN(HN), nN > HN.to && this.right.forEachLine(HN.to + 1, nN, eN, uN, KN, VN)
        }
      }
      replace(NN, nN, eN) {
        let tN = this.left.length + this.break;
        if (nN < tN) return this.balanced(this.left.replace(NN, nN, eN), this.right);
        if (NN > this.left.length) return this.balanced(this.left, this.right.replace(NN - tN, nN - tN, eN));
        let ON = [];
        NN > 0 && this.decomposeLeft(NN, ON);
        let VN = ON.length;
        for (let uN of eN) ON.push(uN);
        if (NN > 0 && NO(ON, VN - 1), nN < this.length) {
          let NN = ON.length;
          this.decomposeRight(nN, ON), NO(ON, NN)
        }
        return Pt.of(ON)
      }
      decomposeLeft(NN, nN) {
        let eN = this.left.length;
        if (NN <= eN) return this.left.decomposeLeft(NN, nN);
        nN.push(this.left), this.break && (eN++, NN >= eN && nN.push(null)), NN > eN && this.right.decomposeLeft(NN - eN, nN)
      }
      decomposeRight(NN, nN) {
        let eN = this.left.length,
          tN = eN + this.break;
        if (NN >= tN) return this.right.decomposeRight(NN - tN, nN);
        NN < eN && this.left.decomposeRight(NN, nN), this.break && NN < tN && nN.push(null), nN.push(this.right)
      }
      balanced(NN, nN) {
        return NN.size > 2 * nN.size || nN.size > 2 * NN.size ? Pt.of(this.break ? [NN, null, nN] : [NN, nN]) : (this.left = Et(this.left, NN), this.right = Et(this.right, nN), this.setHeight(NN.height + nN.height), this.outdated = NN.outdated || nN.outdated, this.size = NN.size + nN.size, this.length = NN.length + this.break+nN.length, this)
      }
      updateHeight(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: ON,
            right: VN
          } = this,
          uN = nN + ON.length + this.break,
          KN = null;
        return tN && tN.from <= nN + ON.length && tN.more ? KN = ON = ON.updateHeight(NN, nN, eN, tN) : ON.updateHeight(NN, nN, eN), tN && tN.from <= uN + VN.length && tN.more ? KN = VN = VN.updateHeight(NN, uN, eN, tN) : VN.updateHeight(NN, uN, eN), KN ? this.balanced(ON, VN) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function NO(NN, nN) {
      let eN, tN;
      null == NN[nN] && (eN = NN[nN - 1]) instanceof qt && (tN = NN[nN + 1]) instanceof qt && NN.splice(nN - 1, 3, new qt(eN.length + 1 + tN.length))
    }
    class nO {
      constructor(NN, nN) {
        this.pos = NN, this.oracle = nN, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = NN
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(NN, nN) {
        if (this.lineStart > -1) {
          let NN = Math.min(nN, this.lineEnd),
            eN = this.nodes[this.nodes.length - 1];
          eN instanceof zt ? eN.length += NN - this.pos : (NN > this.pos || !this.isCovered) && this.nodes.push(new zt(NN - this.pos, -1, 0)), this.writtenTo = NN, nN > NN && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = nN
      }
      point(NN, nN, eN) {
        if (NN < nN || eN.heightRelevant) {
          let tN = eN.widget ? eN.widget.estimatedHeight : 0,
            ON = eN.widget ? eN.widget.lineBreaks : 0;
          tN < 0 && (tN = this.oracle.lineHeight);
          let VN = nN - NN;
          eN.block ? this.MON(new Wt(VN, tN, eN)) : (VN || ON || tN >= 5) && this.addLineDeco(tN, ON, VN)
        } else nN > NN && this.span(NN, nN);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: NN,
          to: nN
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = NN, this.lineEnd = nN, this.writtenTo < NN && ((this.writtenTo < NN - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, NN - 1)), this.nodes.push(null)), this.pos > NN && this.nodes.push(new zt(this.pos - NN, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(NN, nN) {
        let eN = new qt(nN - NN);
        return this.oracle.doc.lineAt(NN).to == nN && (eN.flags |= 4), eN
      }
      ensureLine() {
        this.enterLine();
        let NN = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (NN instanceof zt) return NN;
        let nN = new zt(0, -1, 0);
        return this.nodes.push(nN), nN
      }
      MON(NN) {
        this.enterLine();
        let nN = NN.deco;
        nN && nN.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(NN), this.writtenTo = this.pos = this.pos + NN.length, nN && nN.endSide > 0 && (this.covering = NN)
      }
      addLineDeco(NN, nN, eN) {
        let tN = this.ensureLine();
        tN.length += eN, tN.collapsed += eN, tN.widgetHeight = Math.max(tN.widgetHeight, NN), tN.breaks += nN, this.writtenTo = this.pos = this.pos + eN
      }
      finish(NN) {
        let nN = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || nN instanceof zt || this.isCovered ? (this.writtenTo < this.pos || null == nN) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new zt(0, -1, 0));
        let eN = NN;
        for (let tN of this.nodes) tN instanceof zt && tN.updateHeight(this.oracle, eN), eN += tN ? tN.length : 1;
        return this.nodes
      }
      static build(NN, nN, eN, ON) {
        let VN = new nO(eN, NN);
        return tN.G.spans(nN, eN, ON, VN, 0), VN.finish(eN)
      }
    }
    class eO {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(NN, nN, eN, tN) {
        (NN < nN || eN && eN.heightRelevant || tN && tN.heightRelevant) && vN(NN, nN, this.changes, 5)
      }
    }

    function tO(NN, nN) {
      let eN = NN.getBoundingClientRect(),
        tN = NN.ownerDocument,
        ON = tN.defaultView || window,
        VN = Math.max(0, eN.left),
        uN = Math.min(ON.innerWidth, eN.right),
        KN = Math.max(0, eN.top),
        HN = Math.min(ON.innerHeight, eN.bottom);
      for (let FN = NN.parentNode; FN && FN != tN.body;)
        if (1 == FN.nodeType) {
          let nN = FN,
            eN = window.getComputedStyle(nN);
          if ((nN.scrollHeight > nN.clientHeight || nN.scrollWidth > nN.clientWidth) && "visible" != eN.overflow) {
            let eN = nN.getBoundingClientRect();
            VN = Math.max(VN, eN.left), uN = Math.min(uN, eN.right), KN = Math.max(KN, eN.top), HN = Math.min(FN == NN.parentNode ? ON.innerHeight : HN, eN.bottom)
          }
          FN = "absolute" == eN.position || "fixed" == eN.position ? nN.offsetParent : nN.parentNode
        } else {
          if (11 != FN.nodeType) break;
          FN = FN.host
        } return {
        left: VN - eN.left,
        right: Math.max(VN, uN) - eN.left,
        top: KN - (eN.top + nN),
        bottom: Math.max(KN, HN) - (eN.top + nN)
      }
    }

    function OO(NN, nN) {
      let eN = NN.getBoundingClientRect();
      return {
        left: 0,
        right: eN.right - eN.left,
        top: nN,
        bottom: eN.bottom - (eN.top + nN)
      }
    }
    class VO {
      constructor(NN, nN, eN, tN) {
        this.from = NN, this.to = nN, this.size = eN, this.displaySize = tN
      }
      static same(NN, nN) {
        if (NN.length != nN.length) return !1;
        for (let eN = 0; eN < NN.length; eN++) {
          let tN = NN[eN],
            ON = nN[eN];
          if (tN.from != ON.from || tN.to != ON.to || tN.size != ON.size) return !1
        }
        return !0
      }
      draw(NN, nN) {
        return yN.replace({
          widget: new uO(this.displaySize * (nN ? NN.scaleY : NN.scaleX), nN)
        }).range(this.from, this.to)
      }
    }
    class uO extends cN {
      constructor(NN, nN) {
        super(), this.size = NN, this.vertical = nN
      }
      eq(NN) {
        return NN.size == this.size && NN.vertical == this.vertical
      }
      toDOM() {
        let NN = document.createElement("div");
        return this.vertical ? NN.style.height = this.size + "px" : (NN.style.width = this.size + "px", NN.style.height = "2px", NN.style.display = "inline-block"), NN
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class KO {
      constructor(NN, nN) {
        this.view = NN, this.state = nN, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = rO, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = Fn.LTR, this.ftN = [], this.mustEnforceCursorAssoc = !1;
        let eN = nN.facet(ee).some((NN => "function" != typeof NN && "cm-lineWrapping" == NN.class));
        this.heightOracle = new kt(eN), this.stateDeco = dO(nN), this.heightMap = Pt.empty().applyChanges(this.stateDeco, tN.Q.empty, this.heightOracle.setDoc(nN.doc), [new de(0, 0, 0, nN.doc.length)]);
        for (let tN = 0; tN < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); tN++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = yN.set(this.lineGaps.map((NN => NN.draw(this, !1)))), this.scrollParent = NN.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let NN = [this.viewport],
          {
            main: nN
          } = this.state.selection;
        for (let eN = 0; eN <= 1; eN++) {
          let tN = eN ? nN.head : nN.anchor;
          if (!NN.some((NN => {
              let {
                from: nN,
                to: eN
              } = NN;
              return tN >= nN && tN <= eN
            }))) {
            let {
              from: nN,
              to: eN
            } = this.lineBlockAt(tN);
            NN.push(new HO(nN, eN))
          }
        }
        return this.viewports = NN.sort(((NN, nN) => NN.from - nN.from)), this.updateScaler()
      }
      updateScaler() {
        let NN = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? rO : new LO(this.heightOracle, this.heightMap, this.viewports), NN.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (NN => {
          this.viewportLines.push(BO(NN, this.scaler))
        }))
      }
      update(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = NN.state;
        let eN = this.stateDeco;
        this.stateDeco = dO(this.state);
        let ON = NN.changedRanges,
          VN = de.extendWithRanges(ON, function(NN, nN, eN) {
            let ON = new eO;
            return tN.G.compare(NN, nN, eN, ON, 0), ON.changes
          }(eN, this.stateDeco, NN ? NN.changes : tN.ChangeSet.empty(this.state.doc.length))),
          uN = this.heightMap.height,
          KN = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        St(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, NN.startState.doc, this.heightOracle.setDoc(this.state.doc), VN), (this.heightMap.height != uN || It) && (NN.flags |= 2), KN ? (this.scrollAnchorPos = NN.changes.mapPos(KN.from, -1), this.scrollAnchorHeight = KN.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = uN);
        let HN = VN.length ? this.mapViewport(this.viewport, NN.changes) : this.viewport;
        (nN && (nN.range.head < HN.from || nN.range.head > HN.to) || !this.viewportIsAppropriate(HN)) && (HN = this.getViewport(0, nN));
        let FN = HN.from != this.viewport.from || HN.to != this.viewport.to;
        this.viewport = HN, NN.flags |= this.updateForViewport(), (FN || !NN.changes.empty || 2 & NN.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, NN.changes))), NN.flags |= this.computeVisibleRanges(NN.changes), nN && (this.scrollTarget = nN), !this.mustEnforceCursorAssoc && (NN.selectionSet || NN.focusChanged) && NN.view.lineWrapping && NN.state.selection.main.empty && NN.state.selection.main.assoc && !NN.state.facet(Qn) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: NN
        } = this, nN = NN.contentDOM, eN = window.getComputedStyle(nN), ON = this.heightOracle, VN = eN.whiteSpace;
        this.defaultTextDirection = "rtl" == eN.direction ? Fn.RTL : Fn.LTR;
        let uN = this.heightOracle.mustRefreshForWrapping(VN) || "refresh" === this.mustMeasureContent,
          KN = nN.getBoundingClientRect(),
          HN = uN || this.mustMeasureContent || this.contentDOMHeight != KN.height;
        this.contentDOMHeight = KN.height, this.mustMeasureContent = !1;
        let FN = 0,
          fN = 0;
        if (KN.width && KN.height) {
          let {
            scaleX: NN,
            scaleY: eN
          } = zN(nN, KN);
          (NN > .005 && Math.abs(this.scaleX - NN) > .005 || eN > .005 && Math.abs(this.scaleY - eN) > .005) && (this.scaleX = NN, this.scaleY = eN, FN |= 16, uN = HN = !0)
        }
        let rN = (parseInt(eN.paddingTop) || 0) * this.scaleY,
          dN = (parseInt(eN.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == rN && this.paddingBottom == dN || (this.paddingTop = rN, this.paddingBottom = dN, FN |= 18), this.editorWidth != NN.scrollDOM.clientWidth && (ON.lineWrapping && (HN = !0), this.editorWidth = NN.scrollDOM.clientWidth, FN |= 16);
        let LN = qN(this.view.contentDOM, !1).y;
        LN != this.scrollParent && (this.scrollParent = LN, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let BN = this.getScrollOffset();
        this.scrollOffset != BN && (this.scrollAnchorHeight = -1, this.scrollOffset = BN), this.scrolledToBottom = Vn(this.scrollParent || NN.win);
        let jN = (this.printing ? OO : tO)(nN, this.paddingTop),
          TN = jN.top - this.pixelViewport.top,
          hN = jN.bottom - this.pixelViewport.bottom;
        this.pixelViewport = jN;
        let RN = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (RN != this.inView && (this.inView = RN, RN && (HN = !0)), !this.inView && !this.scrollTarget && ! function(NN) {
            let nN = NN.getBoundingClientRect(),
              eN = NN.ownerDocument.defaultView || window;
            return nN.left < eN.innerWidth && nN.right > 0 && nN.top < eN.innerHeight && nN.bottom > 0
          }(NN.dom)) return 0;
        let XN = KN.width;
        if (this.contentDOMWidth == XN && this.editorHeight == NN.scrollDOM.clientHeight || (this.contentDOMWidth = KN.width, this.editorHeight = NN.scrollDOM.clientHeight, FN |= 16), HN) {
          let nN = NN.docView.measureVisibleLineHeights(this.viewport);
          if (ON.mustRefreshForHeights(nN) && (uN = !0), uN || ON.lineWrapping && Math.abs(XN - this.contentDOMWidth) > ON.charWidth) {
            let {
              lineHeight: eN,
              charWidth: tN,
              textHeight: KN
            } = NN.docView.measureTextSize();
            uN = eN > 0 && ON.refresh(VN, eN, tN, KN, Math.max(5, XN / tN), nN), uN && (NN.docView.minWidth = 0, FN |= 16)
          }
          TN > 0 && hN > 0 ? fN = Math.max(TN, hN) : TN < 0 && hN < 0 && (fN = Math.min(TN, hN)), St();
          for (let eN of this.viewports) {
            let VN = eN.from == this.viewport.from ? nN : NN.docView.measureVisibleLineHeights(eN);
            this.heightMap = (uN ? Pt.empty().applyChanges(this.stateDeco, tN.Q.empty, this.heightOracle, [new de(0, 0, 0, NN.state.doc.length)]) : this.heightMap).updateHeight(ON, 0, uN, new Ut(eN.from, VN))
          }
          It && (FN |= 2)
        }
        let YN = !this.viewportIsAppropriate(this.viewport, fN) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return YN && (2 & FN && (FN |= this.updateScaler()), this.viewport = this.getViewport(fN, this.scrollTarget), FN |= this.updateForViewport()), (2 & FN || YN) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(uN ? [] : this.lineGaps, NN)), FN |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, NN.docView.enforceCursorAssoc()), FN
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(NN, nN) {
        let eN = .5 - Math.max(-.5, Math.min(.5, NN / 1e3 / 2)),
          tN = this.heightMap,
          ON = this.heightOracle,
          {
            visibleTop: VN,
            visibleBottom: uN
          } = this,
          KN = new HO(tN.lineAt(VN - 1e3 * eN, lt.ByHeight, ON, 0, 0).from, tN.lineAt(uN + 1e3 * (1 - eN), lt.ByHeight, ON, 0, 0).to);
        if (nN) {
          let {
            head: NN
          } = nN.range;
          if (NN < KN.from || NN > KN.to) {
            let eN, VN = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              uN = tN.lineAt(NN, lt.ByPos, ON, 0, 0);
            eN = "center" == nN.y ? (uN.top + uN.bottom) / 2 - VN / 2 : "start" == nN.y || "nearest" == nN.y && NN < KN.from ? uN.top : uN.bottom - VN, KN = new HO(tN.lineAt(eN - 500, lt.ByHeight, ON, 0, 0).from, tN.lineAt(eN + VN + 500, lt.ByHeight, ON, 0, 0).to)
          }
        }
        return KN
      }
      mapViewport(NN, nN) {
        let eN = nN.mapPos(NN.from, -1),
          tN = nN.mapPos(NN.to, 1);
        return new HO(this.heightMap.lineAt(eN, lt.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(tN, lt.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(NN) {
        let {
          from: nN,
          to: eN
        } = NN, tN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: ON
        } = this.heightMap.lineAt(nN, lt.ByPos, this.heightOracle, 0, 0), {
          bottom: VN
        } = this.heightMap.lineAt(eN, lt.ByPos, this.heightOracle, 0, 0), {
          visibleTop: uN,
          visibleBottom: KN
        } = this;
        return (0 == nN || ON <= uN - Math.max(10, Math.min(-tN, 250))) && (eN == this.state.doc.length || VN >= KN + Math.max(10, Math.min(tN, 250))) && ON > uN - 2e3 && VN < KN + 2e3
      }
      mapLineGaps(NN, nN) {
        if (!NN.length || nN.empty) return NN;
        let eN = [];
        for (let tN of NN) nN.touchesRange(tN.from, tN.to) || eN.push(new VO(nN.mapPos(tN.from), nN.mapPos(tN.to), tN.size, tN.displaySize));
        return eN
      }
      ensureLineGaps(NN, nN) {
        let eN = this.heightOracle.lineWrapping,
          ON = eN ? 1e4 : 2e3,
          VN = ON >> 1,
          uN = ON << 1;
        if (this.defaultTextDirection != Fn.LTR && !eN) return [];
        let KN = [],
          HN = (ON, uN, FN, fN) => {
            if (uN - ON < VN) return;
            let rN = this.state.selection.main,
              dN = [rN.from];
            rN.empty || dN.push(rN.to);
            for (let NN of dN)
              if (NN > ON && NN < uN) return HN(ON, NN - 10, FN, fN), void HN(NN + 10, uN, FN, fN);
            let LN = function(NN, nN) {
              for (let eN of NN)
                if (nN(eN)) return eN;
              return
            }(NN, (NN => NN.from >= FN.from && NN.to <= FN.to && Math.abs(NN.from - ON) < VN && Math.abs(NN.to - uN) < VN && !dN.some((nN => NN.from < nN && NN.to > nN))));
            if (!LN) {
              if (uN < FN.to && nN && eN && nN.ftN.some((NN => NN.from <= uN && NN.to >= uN))) {
                let NN = nN.moveToLineBoundary(tN.o.cursor(uN), !1, !0).head;
                NN > ON && (uN = NN)
              }
              let NN = this.gapSize(FN, ON, uN, fN);
              LN = new VO(ON, uN, NN, eN || NN < 2e6 ? NN : 2e6)
            }
            KN.push(LN)
          },
          FN = nN => {
            if (nN.length < uN || nN.type != oN.Text) return;
            let VN = function(NN, nN, eN) {
              let ON = [],
                VN = NN,
                uN = 0;
              tN.G.spans(eN, NN, nN, {
                span() {},
                point(NN, nN) {
                  NN > VN && (ON.push({
                    from: VN,
                    to: NN
                  }), uN += NN - VN), VN = nN
                }
              }, 20), VN < nN && (ON.push({
                from: VN,
                to: nN
              }), uN += nN - VN);
              return {
                total: uN,
                bT: ON
              }
            }(nN.from, nN.to, this.stateDeco);
            if (VN.total < uN) return;
            let KN, FN, fN = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (eN) {
              let NN, eN, tN = ON / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != fN) {
                let ON = fO(VN, fN),
                  uN = ((this.visibleBottom - this.visibleTop) / 2 + tN) / nN.height;
                NN = ON - uN, eN = ON + uN
              } else NN = (this.visibleTop - nN.top - tN) / nN.height, eN = (this.visibleBottom - nN.top + tN) / nN.height;
              KN = FO(VN, NN), FN = FO(VN, eN)
            } else {
              let eN = VN.total * this.heightOracle.charWidth,
                tN = ON * this.heightOracle.charWidth,
                uN = 0;
              if (eN > 2e6)
                for (let ON of NN) ON.from >= nN.from && ON.from < nN.to && ON.size != ON.displaySize && ON.from * this.heightOracle.charWidth + uN < this.pixelViewport.left && (uN = ON.size - ON.displaySize);
              let HN, rN, dN = this.pixelViewport.left + uN,
                LN = this.pixelViewport.right + uN;
              if (null != fN) {
                let NN = fO(VN, fN),
                  nN = ((LN - dN) / 2 + tN) / eN;
                HN = NN - nN, rN = NN + nN
              } else HN = (dN - tN) / eN, rN = (LN + tN) / eN;
              KN = FO(VN, HN), FN = FO(VN, rN)
            }
            KN > nN.from && HN(nN.from, KN, nN, VN), FN < nN.to && HN(FN, nN.to, nN, VN)
          };
        for (let tN of this.viewportLines) Array.isArray(tN.type) ? tN.type.forEach(FN) : FN(tN);
        return KN
      }
      gapSize(NN, nN, eN, tN) {
        let ON = fO(tN, eN) - fO(tN, nN);
        return this.heightOracle.lineWrapping ? NN.height * ON : tN.total * this.heightOracle.charWidth * ON
      }
      updateLineGaps(NN) {
        VO.same(NN, this.lineGaps) || (this.lineGaps = NN, this.lineGapDeco = yN.set(NN.map((NN => NN.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(NN) {
        let nN = this.stateDeco;
        this.lineGaps.length && (nN = nN.concat(this.lineGapDeco));
        let eN = [];
        tN.G.spans(nN, this.viewport.from, this.viewport.to, {
          span(NN, nN) {
            eN.push({
              from: NN,
              to: nN
            })
          },
          point() {}
        }, 20);
        let ON = 0;
        if (eN.length != this.ftN.length) ON = 12;
        else
          for (let tN = 0; tN < eN.length && !(8 & ON); tN++) {
            let nN = this.ftN[tN],
              VN = eN[tN];
            nN.from == VN.from && nN.to == VN.to || (ON |= 4, NN && NN.mapPos(nN.from, -1) == VN.from && NN.mapPos(nN.to, 1) == VN.to || (ON |= 8))
          }
        return this.ftN = eN, ON
      }
      lineBlockAt(NN) {
        return NN >= this.viewport.from && NN <= this.viewport.to && this.viewportLines.find((nN => nN.from <= NN && nN.to >= NN)) || BO(this.heightMap.lineAt(NN, lt.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(NN) {
        return NN >= this.viewportLines[0].top && NN <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((nN => nN.top <= NN && nN.bottom >= NN)) || BO(this.heightMap.lineAt(this.scaler.fromDOM(NN), lt.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(NN) {
        let nN = this.lineBlockAtHeight(NN + 8);
        return nN.from >= this.viewport.from || this.viewportLines[0].top - NN > 200 ? nN : this.viewportLines[0]
      }
      elementAtHeight(NN) {
        return BO(this.heightMap.blockAt(this.scaler.fromDOM(NN), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class HO {
      constructor(NN, nN) {
        this.from = NN, this.to = nN
      }
    }

    function FO(NN, nN) {
      let {
        total: eN,
        bT: tN
      } = NN;
      if (nN <= 0) return tN[0].from;
      if (nN >= 1) return tN[tN.length - 1].to;
      let ON = Math.floor(eN * nN);
      for (let VN = 0;; VN++) {
        let {
          from: NN,
          to: nN
        } = tN[VN], eN = nN - NN;
        if (ON <= eN) return NN + ON;
        ON -= eN
      }
    }

    function fO(NN, nN) {
      let eN = 0;
      for (let {
          from: tN,
          to: ON
        }
        of NN.bT) {
        if (nN <= ON) {
          eN += nN - tN;
          break
        }
        eN += ON - tN
      }
      return eN / NN.total
    }
    const rO = {
      toDOM: NN => NN,
      fromDOM: NN => NN,
      scale: 1,
      eq(NN) {
        return NN == this
      }
    };

    function dO(NN) {
      let nN = NN.facet(te).filter((NN => "function" != typeof NN)),
        eN = NN.facet(Ve).filter((NN => "function" != typeof NN));
      return eN.length && nN.push(tN.G.join(eN)), nN
    }
    class LO {
      constructor(NN, nN, eN) {
        let tN = 0,
          ON = 0,
          VN = 0;
        this.viewports = eN.map((eN => {
          let {
            from: ON,
            to: VN
          } = eN, uN = nN.lineAt(ON, lt.ByPos, NN, 0, 0).top, KN = nN.lineAt(VN, lt.ByPos, NN, 0, 0).bottom;
          return tN += KN - uN, {
            from: ON,
            to: VN,
            top: uN,
            bottom: KN,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - tN) / (nN.height - tN);
        for (let uN of this.viewports) uN.domTop = VN + (uN.top - ON) * this.scale, VN = uN.domBottom = uN.domTop + (uN.bottom - uN.top), ON = uN.bottom
      }
      toDOM(NN) {
        for (let nN = 0, eN = 0, tN = 0;; nN++) {
          let ON = nN < this.viewports.length ? this.viewports[nN] : null;
          if (!ON || NN < ON.top) return tN + (NN - eN) * this.scale;
          if (NN <= ON.bottom) return ON.domTop + (NN - ON.top);
          eN = ON.bottom, tN = ON.domBottom
        }
      }
      fromDOM(NN) {
        for (let nN = 0, eN = 0, tN = 0;; nN++) {
          let ON = nN < this.viewports.length ? this.viewports[nN] : null;
          if (!ON || NN < ON.domTop) return eN + (NN - tN) / this.scale;
          if (NN <= ON.domBottom) return ON.top + (NN - ON.domTop);
          eN = ON.bottom, tN = ON.domBottom
        }
      }
      eq(NN) {
        return NN instanceof LO && (this.scale == NN.scale && this.viewports.length == NN.viewports.length && this.viewports.every(((nN, eN) => nN.from == NN.viewports[eN].from && nN.to == NN.viewports[eN].to)))
      }
    }

    function BO(NN, nN) {
      if (1 == nN.scale) return NN;
      let eN = nN.toDOM(NN.top),
        tN = nN.toDOM(NN.bottom);
      return new Qt(NN.from, NN.length, eN, tN - eN, Array.isArray(NN._content) ? NN._content.map((NN => BO(NN, nN))) : NN._content)
    }
    const jO = tN.r.define({
        combine: NN => NN.join(" ")
      }),
      TO = tN.r.define({
        combine: NN => NN.indexOf(!0) > -1
      }),
      hO = ON.e.newName(),
      RO = ON.e.newName(),
      XO = ON.e.newName(),
      YO = {
        "&light": "." + RO,
        "&dark": "." + XO
      };

    function gO(NN, nN, eN) {
      return new ON.e(nN, {
        finish: nN => /&/.test(nN) ? nN.replace(/&\w*/, (nN => {
          if ("&" == nN) return NN;
          if (!eN || !eN[nN]) throw new RangeError(`Unsupported selector: ${nN}`);
          return eN[nN]
        })) : NN + " " + nN
      })
    }
    const JO = gO("." + hO, {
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
      }, YO),
      iO = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      wO = iN.ie && iN.ie_version <= 11;
    class ZO {
      constructor(NN) {
        this.view = NN, this.active = !1, this.editContext = null, this.selectionRange = new AN, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = NN.contentDOM, this.observer = new MutationObserver((nN => {
          for (let NN of nN) this.queue.push(NN);
          (iN.ie && iN.ie_version <= 11 || iN.ios && NN.composing) && nN.some((NN => "childList" == NN.type && NN.removedNodes.length || "characterData" == NN.type && NN.oldValue.length > NN.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !iN.android || !1 === NN.constructor.EDIT_CONTEXT || iN.chrome && iN.chrome_version < 126 || (this.editContext = new sO(NN), NN.state.facet(Wn) && (NN.contentDOM.editContext = this.editContext.editContext)), wO && (this.onCharData = NN => {
          this.queue.push({
            target: NN.target,
            type: "characterData",
            oldValue: NN.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.ZY = this.ZY.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var NN;
          (null === (NN = this.view.docView) || void 0 === NN ? void 0 : NN.lastUpdate) < Date.now() - 75 && this.ZY()
        })), this.resizeScroll.observe(NN.scrollDOM)), this.addWindowListeners(this.win = NN.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((NN => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), NN.length > 0 && NN[NN.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((NN => {
          NN.length > 0 && NN[NN.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(NN) {
        this.view.inputState.runHandlers("scroll", NN), this.intersecting && this.view.measure()
      }
      onScroll(NN) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(NN)
      }
      ZY() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(NN) {
        ("change" != NN.type && NN.type || NN.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(NN) {
        if (this.gapIntersection && (NN.length != this.gaps.length || this.gaps.some(((nN, eN) => nN != NN[eN])))) {
          this.gapIntersection.disconnect();
          for (let nN of NN) this.gapIntersection.observe(nN);
          this.gaps = NN
        }
      }
      onSelectionChange(NN) {
        let nN = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: eN
        } = this, tN = this.selectionRange;
        if (eN.state.facet(Wn) ? eN.root.activeElement != this.dom : !UN(this.dom, tN)) return;
        let ON = tN.anchorNode && eN.docView.tile.nearest(tN.anchorNode);
        ON && ON.isWidget() && ON.widget.ignoreEvent(NN) ? nN || (this.selectionChanged = !1) : (iN.ie && iN.ie_version <= 11 || iN.android && iN.chrome) && !eN.state.selection.main.empty && tN.focusNode && lN(tN.focusNode, tN.focusOffset, tN.anchorNode, tN.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: NN
        } = this, nN = SN(NN.root);
        if (!nN) return !1;
        let eN = iN.safari && 11 == NN.root.nodeType && NN.root.activeElement == this.dom && function(NN, nN) {
          if (nN.getComposedRanges) {
            let eN = nN.getComposedRanges(NN.root)[0];
            if (eN) return GO(NN, eN)
          }
          let eN = null;

          function tN(NN) {
            NN.preventDefault(), NN.stopImmediatePropagation(), eN = NN.getTargetRanges()[0]
          }
          return NN.contentDOM.addEventListener("beforeinput", tN, !0), NN.dom.ownerDocument.execCommand("indent"), NN.contentDOM.removeEventListener("beforeinput", tN, !0), eN ? GO(NN, eN) : null
        }(this.view, nN) || nN;
        if (!eN || this.selectionRange.eq(eN)) return !1;
        let tN = UN(this.dom, eN);
        return tN && !this.selectionChanged && NN.inputState.lastFocusTime > Date.now() - 200 && NN.inputState.lastTouchTime < Date.now() - 300 && function(NN, nN) {
          let eN = nN.focusNode,
            tN = nN.focusOffset;
          if (!eN || nN.anchorNode != eN || nN.anchorOffset != tN) return !1;
          for (tN = Math.min(tN, EN(eN));;)
            if (tN) {
              if (1 != eN.nodeType) return !1;
              let NN = eN.childNodes[tN - 1];
              "false" == NN.contentEditable ? tN-- : (eN = NN, tN = EN(eN))
            } else {
              if (eN == NN) return !0;
              tN = xN(eN), eN = eN.parentNode
            }
        }(this.dom, eN) ? (this.view.inputState.lastFocusTime = 0, NN.docView.updateSelection(), !1) : (this.selectionRange.setRange(eN), tN && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(NN, nN) {
        this.selectionRange.set(NN.node, NN.offset, nN.node, nN.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let NN = 0,
          nN = null;
        for (let eN = this.dom; eN;)
          if (1 == eN.nodeType) !nN && NN < this.scrollTargets.length && this.scrollTargets[NN] == eN ? NN++ : nN || (nN = this.scrollTargets.slice(0, NN)), nN && nN.push(eN), eN = eN.assignedSlot || eN.parentNode;
          else {
            if (11 != eN.nodeType) break;
            eN = eN.host
          } if (NN < this.scrollTargets.length && !nN && (nN = this.scrollTargets.slice(0, NN)), nN) {
          for (let NN of this.scrollTargets) NN.removeEventListener("scroll", this.onScroll);
          for (let NN of this.scrollTargets = nN) NN.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(NN) {
        if (!this.active) return NN();
        try {
          return this.stop(), NN()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, iO), wO && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), wO && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(NN, nN) {
        var eN;
        if (!this.delayedAndroidKey) {
          let NN = () => {
            let NN = this.delayedAndroidKey;
            if (NN) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = NN.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && NN.force && On(this.dom, NN.key, NN.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(NN)
        }
        this.delayedAndroidKey && "Enter" != NN || (this.delayedAndroidKey = {
          key: NN,
          keyCode: nN,
          force: this.lastChange < Date.now() - 50 || !!(null === (eN = this.delayedAndroidKey) || void 0 === eN ? void 0 : eN.force)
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
        for (let NN of this.observer.takeRecords()) this.queue.push(NN);
        return this.queue
      }
      processRecords() {
        let NN = this.pendingRecords();
        NN.length && (this.queue = []);
        let nN = -1,
          eN = -1,
          tN = !1;
        for (let ON of NN) {
          let NN = this.readMutation(ON);
          NN && (NN.typeOver && (tN = !0), -1 == nN ? ({
            from: nN,
            to: eN
          } = NN) : (nN = Math.min(NN.from, nN), eN = Math.max(NN.to, eN)))
        }
        return {
          from: nN,
          to: eN,
          typeOver: tN
        }
      }
      readChange() {
        let {
          from: NN,
          to: nN,
          typeOver: eN
        } = this.processRecords(), tN = this.selectionChanged && UN(this.dom, this.selectionRange);
        if (NN < 0 && !tN) return null;
        NN > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let ON = new Vt(this.view, NN, nN, eN);
        return this.view.docView.domChanged = {
          newSel: ON.newSel ? ON.newSel.main : null
        }, ON
      }
      flush() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        NN && this.readSelectionRange();
        let nN = this.readChange();
        if (!nN) return this.view.requestMeasure(), !1;
        let eN = this.view.state,
          tN = Kt(this.view, nN);
        return this.view.state == eN && (nN.domChanged || nN.newSel && !ft(this.view.state.selection, nN.newSel.main)) && this.view.update([]), tN
      }
      readMutation(NN) {
        let nN = this.view.docView.tile.nearest(NN.target);
        if (!nN || nN.isWidget()) return null;
        if (nN.markDirty("attributes" == NN.type), "childList" == NN.type) {
          let eN = bO(nN, NN.previousSibling || NN.target.previousSibling, -1),
            tN = bO(nN, NN.nextSibling || NN.target.nextSibling, 1);
          return {
            from: eN ? nN.posAfter(eN) : nN.posAtStart,
            to: tN ? nN.posBefore(tN) : nN.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == NN.type ? {
          from: nN.posAtStart,
          to: nN.posAtEnd,
          typeOver: NN.target.nodeValue == NN.oldValue
        } : null
      }
      setWindow(NN) {
        NN != this.win && (this.removeWindowListeners(this.win), this.win = NN, this.addWindowListeners(this.win))
      }
      addWindowListeners(NN) {
        NN.addEventListener("resize", this.ZY), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : NN.addEventListener("beforeprint", this.onPrint), NN.addEventListener("scroll", this.onScroll), NN.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(NN) {
        NN.removeEventListener("scroll", this.onScroll), NN.removeEventListener("resize", this.ZY), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : NN.removeEventListener("beforeprint", this.onPrint), NN.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(NN) {
        this.editContext && (this.editContext.update(NN), NN.startState.facet(Wn) != NN.state.facet(Wn) && (NN.view.contentDOM.editContext = NN.state.facet(Wn) ? this.editContext.editContext : null))
      }
      destroy() {
        var NN, nN, eN;
        this.stop(), null === (NN = this.intersection) || void 0 === NN || NN.disconnect(), null === (nN = this.gapIntersection) || void 0 === nN || nN.disconnect(), null === (eN = this.resizeScroll) || void 0 === eN || eN.disconnect();
        for (let tN of this.scrollTargets) tN.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function bO(NN, nN, eN) {
      for (; nN;) {
        let tN = je.get(nN);
        if (tN && tN.parent == NN) return tN;
        let ON = nN.parentNode;
        nN = ON != NN.dom ? ON : eN > 0 ? nN.nextSibling : nN.previousSibling
      }
      return null
    }

    function GO(NN, nN) {
      let eN = nN.startContainer,
        tN = nN.startOffset,
        ON = nN.endContainer,
        VN = nN.endOffset,
        uN = NN.docView.domAtPos(NN.state.selection.main.anchor, 1);
      return lN(uN.node, uN.offset, ON, VN) && ([eN, tN, ON, VN] = [ON, VN, eN, tN]), {
        anchorNode: eN,
        anchorOffset: tN,
        focusNode: ON,
        focusOffset: VN
      }
    }
    class sO {
      constructor(NN) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(NN.state);
        let nN = this.editContext = new window.EditContext({
          text: NN.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, NN.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(NN.state.selection.main.head)
        });
        this.handlers.textupdate = eN => {
          let ON = NN.state.selection.main,
            {
              anchor: VN,
              head: uN
            } = ON,
            KN = this.toEditorPos(eN.updateRangeStart),
            HN = this.toEditorPos(eN.updateRangeEnd);
          NN.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: eN.updateRangeStart,
            editorBase: KN,
            drifted: !1
          });
          let FN = HN - KN > eN.text.length;
          KN == this.from && VN < this.from ? KN = VN : HN == this.to && VN > this.to && (HN = VN);
          let fN = Ft(NN.state.sliceDoc(KN, HN), eN.text, (FN ? ON.from : ON.to) - KN, FN ? "end" : null);
          if (!fN) {
            let nN = tN.o.single(this.toEditorPos(eN.selectionStart), this.toEditorPos(eN.selectionEnd));
            return void(ft(nN, ON) || NN.dispatch({
              selection: nN,
              userEvent: "select"
            }))
          }
          let rN = {
            from: fN.from + KN,
            to: fN.toA + KN,
            insert: tN.Q.of(eN.text.slice(fN.from, fN.toB).split("\n"))
          };
          if ((iN.mac || iN.android) && rN.from == uN - 1 && /^\. ?$/.test(eN.text) && "off" == NN.contentDOM.getAttribute("autocorrect") && (rN = {
              from: KN,
              to: HN,
              insert: tN.Q.of([eN.text.replace(".", " ")])
            }), this.pendingContextChange = rN, !NN.state.readOnly) {
            let nN = this.to - this.from + (rN.to - rN.from + rN.insert.length);
            Ht(NN, rN, tN.o.single(this.toEditorPos(eN.selectionStart, nN), this.toEditorPos(eN.selectionEnd, nN)))
          }
          this.pendingContextChange && (this.revertPending(NN.state), this.setSelection(NN.state)), rN.from < rN.to && !rN.insert.length && NN.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(nN.text.slice(Math.max(0, eN.updateRangeStart - 1), Math.min(nN.text.length, eN.updateRangeStart + 1))) && this.handlers.compositionend(eN)
        }, this.handlers.characterboundsupdate = eN => {
          let tN = [],
            ON = null;
          for (let nN = this.toEditorPos(eN.rangeStart), VN = this.toEditorPos(eN.rangeEnd); nN < VN; nN++) {
            let eN = NN.coordsForChar(nN);
            ON = eN && new DOMRect(eN.left, eN.top, eN.right - eN.left, eN.bottom - eN.top) || ON || new DOMRect, tN.push(ON)
          }
          nN.updateCharacterBounds(eN.rangeStart, tN)
        }, this.handlers.textformatupdate = nN => {
          let eN = [];
          for (let NN of nN.getTextFormats()) {
            let nN = NN.underlineStyle,
              tN = NN.underlineThickness;
            if (!/none/i.test(nN) && !/none/i.test(tN)) {
              let ON = this.toEditorPos(NN.rangeStart),
                VN = this.toEditorPos(NN.rangeEnd);
              if (ON < VN) {
                let NN = `text-decoration: underline ${/^[a-z]/.test(nN)?nN+" ":"Dashed"==nN?"dashed ":"Squiggle"==nN?"wavy ":""}${/thin/i.test(tN)?1:2}px`;
                eN.push(yN.mark({
                  attributes: {
                    style: NN
                  }
                }).range(ON, VN))
              }
            }
          }
          NN.dispatch({
            effects: En.of(yN.set(eN))
          })
        }, this.handlers.compositionstart = () => {
          NN.inputState.composing < 0 && (NN.inputState.composing = 0, NN.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (NN.inputState.composing = -1, NN.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: nN
            } = this.composing;
            this.composing = null, nN && this.reset(NN.state)
          }
        };
        for (let eN in this.handlers) nN.addEventListener(eN, this.handlers[eN]);
        this.measureReq = {
          read: NN => {
            this.editContext.updateControlBounds(NN.contentDOM.getBoundingClientRect());
            let nN = SN(NN.root);
            nN && nN.rangeCount && this.editContext.updateSelectionBounds(nN.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(NN) {
        let nN = 0,
          eN = !1,
          tN = this.pendingContextChange;
        return NN.changes.iterChanges(((ON, VN, uN, KN, HN) => {
          if (eN) return;
          let FN = HN.length - (VN - ON);
          if (tN && VN >= tN.to) {
            if (tN.from == ON && tN.to == VN && tN.insert.eq(HN)) return tN = this.pendingContextChange = null, nN += FN, void(this.to += FN);
            tN = null, this.revertPending(NN.state)
          }
          if (ON += nN, (VN += nN) <= this.from) this.from += FN, this.to += FN;
          else if (ON < this.to) {
            if (ON < this.from || VN > this.to || this.to - this.from + HN.length > 3e4) return void(eN = !0);
            this.editContext.updateText(this.toContextPos(ON), this.toContextPos(VN), HN.toString()), this.to += FN
          }
          nN += FN
        })), tN && !eN && this.revertPending(NN.state), !eN
      }
      update(NN) {
        let nN = this.pendingContextChange,
          eN = NN.startState.selection.main;
        this.composing && (this.composing.drifted || !NN.changes.touchesRange(eN.from, eN.to) && NN.transactions.some((NN => !NN.isUserEvent("input.type") && NN.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = NN.changes.mapPos(this.composing.editorBase)) : this.applyEdits(NN) && this.rangeIsValid(NN.state) ? (NN.docChanged || NN.selectionSet || nN) && this.setSelection(NN.state) : (this.pendingContextChange = null, this.reset(NN.state)), (NN.geometryChanged || NN.docChanged || NN.selectionSet) && NN.view.requestMeasure(this.measureReq)
      }
      resetRange(NN) {
        let {
          head: nN
        } = NN.selection.main;
        this.from = Math.max(0, nN - 1e4), this.to = Math.min(NN.doc.length, nN + 1e4)
      }
      reset(NN) {
        this.resetRange(NN), this.editContext.updateText(0, this.editContext.text.length, NN.doc.sliceString(this.from, this.to)), this.setSelection(NN)
      }
      revertPending(NN) {
        let nN = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(nN.from), this.toContextPos(nN.from + nN.insert.length), NN.doc.sliceString(nN.from, nN.to))
      }
      setSelection(NN) {
        let {
          main: nN
        } = NN.selection, eN = this.toContextPos(Math.max(this.from, Math.min(this.to, nN.anchor))), tN = this.toContextPos(nN.head);
        this.editContext.selectionStart == eN && this.editContext.selectionEnd == tN || this.editContext.updateSelection(eN, tN)
      }
      rangeIsValid(NN) {
        let {
          head: nN
        } = NN.selection.main;
        return !(this.from > 0 && nN - this.from < 500 || this.to < NN.doc.length && this.to - nN < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        NN = Math.min(NN, nN);
        let eN = this.composing;
        return eN && eN.drifted ? eN.editorBase + (NN - eN.contextBase) : NN + this.from
      }
      toContextPos(NN) {
        let nN = this.composing;
        return nN && nN.drifted ? nN.contextBase + (NN - nN.editorBase) : NN - this.from
      }
      destroy() {
        for (let NN in this.handlers) this.editContext.removeEventListener(NN, this.handlers[NN])
      }
    }
    class cO {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get ftN() {
        return this.viewState.ftN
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
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var nN;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), NN.parent && NN.parent.appendChild(this.dom);
        let {
          dispatch: eN
        } = NN;
        this.dispatchTransactions = NN.dispatchTransactions || eN && (NN => NN.forEach((NN => eN(NN, this)))) || (NN => this.update(NN)), this.dispatch = this.dispatch.bind(this), this._root = NN.root || function(NN) {
          for (; NN;) {
            if (NN && (9 == NN.nodeType || 11 == NN.nodeType && NN.host)) return NN;
            NN = NN.assignedSlot || NN.parentNode
          }
          return null
        }(NN.parent) || document, this.viewState = new KO(this, NN.state || tN.p.create(NN)), NN.scrollTo && NN.scrollTo.is(Pn) && (this.viewState.scrollTarget = NN.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(qn).map((NN => new Ne(NN)));
        for (let tN of this.plugins) tN.update(this);
        this.observer = new ZO(this), this.inputState = new rt(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Se(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (nN = document.fonts) || void 0 === nN ? void 0 : nN.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        let ON = 1 == nN.length && nN[0] instanceof tN.S ? nN : 1 == nN.length && Array.isArray(nN[0]) ? nN[0] : [this.state.update(...nN)];
        this.dispatchTransactions(ON, this)
      }
      update(NN) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let nN, eN = !1,
          ON = !1,
          VN = this.state;
        for (let tN of NN) {
          if (tN.startState != VN) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          VN = tN.state
        }
        if (this.destroyed) return void(this.viewState.state = VN);
        let uN = this.hasFocus,
          KN = 0,
          HN = null;
        NN.some((NN => NN.annotation(Ct))) ? (this.inputState.notifiedFocused = uN, KN = 1) : uN != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = uN, HN = Mt(VN, uN), HN || (KN = 1));
        let FN = this.observer.delayedAndroidKey,
          fN = null;
        if (FN ? (this.observer.clearDelayedAndroidKey(), fN = this.observer.readChange(), (fN && !this.state.doc.eq(VN.doc) || !this.state.selection.eq(VN.selection)) && (fN = null)) : this.observer.clear(), VN.facet(tN.p.phrases) != this.state.facet(tN.p.phrases)) return this.setState(VN);
        nN = Le.create(this, VN, NN), nN.flags |= KN;
        let rN = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let nN of NN) {
            if (rN && (rN = rN.map(nN.changes)), nN.scrollIntoView) {
              let {
                main: NN
              } = nN.state.selection, {
                x: eN,
                y: ON
              } = this.state.facet(cO.cursorScrollMargin);
              rN = new an(NN.empty ? NN : tN.o.cursor(NN.head, NN.head > NN.anchor ? -1 : 1), "nearest", "nearest", ON, eN)
            }
            for (let NN of nN.effects) NN.is(Pn) && (rN = NN.value.clip(this.state))
          }
          this.viewState.update(nN, rN), this.bidiCache = CO.update(this.bidiCache, nN.changes), nN.empty || (this.updatePlugins(nN), this.inputState.update(nN)), eN = this.docView.update(nN), this.state.facet(re) != this.styleModules && this.mountStyles(), ON = this.updateAttrs(), this.showAnnouncements(NN), this.docView.updateSelection(eN, NN.some((NN => NN.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (nN.startState.facet(jO) != nN.state.facet(jO) && (this.viewState.mustMeasureContent = !0), (eN || ON || rN || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), eN && this.docViewUpdate(), !nN.empty)
          for (let tN of this.state.facet(pn)) try {
            tN(nN)
          } catch (dN) {
            mn(this.state, dN, "update listener")
          }(HN || fN) && Promise.resolve().then((() => {
            HN && this.state == HN.startState && this.dispatch(HN), fN && !Kt(this, fN) && FN.force && On(this.contentDOM, FN.key, FN.keyCode)
          }))
      }
      setState(NN) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = NN);
        this.updateState = 2;
        let nN = this.hasFocus;
        try {
          for (let NN of this.plugins) NN.destroy(this);
          this.viewState = new KO(this, NN), this.plugins = NN.facet(qn).map((NN => new Ne(NN))), this.pluginMap.clear();
          for (let NN of this.plugins) NN.update(this);
          this.docView.destroy(), this.docView = new Se(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        nN && this.focus(), this.requestMeasure()
      }
      updatePlugins(NN) {
        let nN = NN.startState.facet(qn),
          eN = NN.state.facet(qn);
        if (nN != eN) {
          let tN = [];
          for (let ON of eN) {
            let eN = nN.indexOf(ON);
            if (eN < 0) tN.push(new Ne(ON));
            else {
              let nN = this.plugins[eN];
              nN.mustUpdate = NN, tN.push(nN)
            }
          }
          for (let nN of this.plugins) nN.mustUpdate != NN && nN.destroy(this);
          this.plugins = tN, this.pluginMap.clear()
        } else
          for (let tN of this.plugins) tN.mustUpdate = NN;
        for (let tN = 0; tN < this.plugins.length; tN++) this.plugins[tN].update(this);
        nN != eN && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let nN of this.plugins) {
          let eN = nN.value;
          if (eN && eN.docViewUpdate) try {
            eN.docViewUpdate(this)
          } catch (NN) {
            mn(this.state, NN, "doc view update listener")
          }
        }
      }
      measure() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, NN && this.observer.forceFlush();
        let nN = null,
          eN = this.viewState.scrollParent,
          tN = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: ON,
            scrollAnchorHeight: VN
          } = this.viewState;
        Math.abs(tN - this.viewState.scrollOffset) > 1 && (VN = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let NN = 0;; NN++) {
            if (VN < 0)
              if (Vn(eN || this.win)) ON = -1, VN = this.viewState.heightMap.height;
              else {
                let NN = this.viewState.scrollAnchorAt(tN);
                ON = NN.from, VN = NN.top
              } this.updateState = 1;
            let KN = this.viewState.measure();
            if (!KN && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (NN > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let HN = [];
            4 & KN || ([this.measureRequests, HN] = [HN, this.measureRequests]);
            let FN = HN.map((NN => {
                try {
                  return NN.read(this)
                } catch (nN) {
                  return mn(this.state, nN), yO
                }
              })),
              fN = Le.create(this, this.state, []),
              rN = !1;
            fN.flags |= KN, nN ? nN.flags |= KN : nN = fN, this.updateState = 2, fN.empty || (this.updatePlugins(fN), this.inputState.update(fN), this.updateAttrs(), rN = this.docView.update(fN), rN && this.docViewUpdate());
            for (let NN = 0; NN < HN.length; NN++)
              if (FN[NN] != yO) try {
                let nN = HN[NN];
                nN.write && nN.write(FN[NN], this)
              } catch (uN) {
                mn(this.state, uN)
              }
            if (rN && this.docView.updateSelection(!0), !fN.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, VN = -1;
                  continue
                } {
                  let NN = ((ON < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(ON).top) - VN) / this.scaleY;
                  if ((NN > 1 || NN < -1) && (eN == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    tN += NN, eN ? eN.scrollTop += NN : this.win.scrollBy(0, NN), VN = -1;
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
        if (nN && !nN.empty)
          for (let KN of this.state.facet(pn)) KN(nN)
      }
      get themeClasses() {
        return hO + " " + (this.state.facet(TO) ? XO : RO) + " " + this.state.facet(jO)
      }
      updateAttrs() {
        let NN = MO(this, ne, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          nN = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(Wn) ? "true" : "false",
            class: "cm-content",
            style: `${iN.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (nN["aria-readonly"] = "true"), MO(this, ee, nN);
        let eN = this.observer.ignore((() => {
          let eN = GN(this.contentDOM, this.contentAttrs, nN),
            tN = GN(this.dom, this.editorAttrs, NN);
          return eN || tN
        }));
        return this.editorAttrs = NN, this.contentAttrs = nN, eN
      }
      showAnnouncements(NN) {
        let nN = !0;
        for (let eN of NN)
          for (let NN of eN.effects)
            if (NN.is(cO.announce)) {
              nN && (this.announceDOM.textContent = ""), nN = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = NN.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(re);
        let NN = this.state.facet(cO.cspNonce);
        ON.e.mount(this.root, this.styleModules.concat(JO).reverse(), NN ? {
          nonce: NN
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(NN) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), NN) {
          if (this.measureRequests.indexOf(NN) > -1) return;
          if (null != NN.key)
            for (let nN = 0; nN < this.measureRequests.length; nN++)
              if (this.measureRequests[nN].key === NN.key) return void(this.measureRequests[nN] = NN);
          this.measureRequests.push(NN)
        }
      }
      plugin(NN) {
        let nN = this.pluginMap.get(NN);
        return (void 0 === nN || nN && nN.plugin != NN) && this.pluginMap.set(NN, nN = this.plugins.find((nN => nN.plugin == NN)) || null), nN && nN.update(this).value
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
      elementAtHeight(NN) {
        return this.readMeasured(), this.viewState.elementAtHeight(NN)
      }
      lineBlockAtHeight(NN) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(NN)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(NN) {
        return this.viewState.lineBlockAt(NN)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(NN, nN, eN) {
        return We(this, NN, Pe(this, NN, nN, eN))
      }
      moveByGroup(NN, nN) {
        return We(this, NN, Pe(this, NN, nN, (nN => function(NN, nN, eN) {
          let ON = NN.state.charCategorizer(nN),
            VN = ON(eN);
          return NN => {
            let nN = ON(NN);
            return VN == tN.k.Space && (VN = nN), VN == nN
          }
        }(this, NN.head, nN))))
      }
      visualLineSide(NN, nN) {
        let eN = this.bidiSpans(NN),
          ON = this.textDirectionAt(NN.from),
          VN = eN[nN ? eN.length - 1 : 0];
        return tN.o.cursor(VN.side(nN, ON) + NN.from, VN.forward(!nN, ON) ? 1 : -1)
      }
      moveToLineBoundary(NN, nN) {
        return function(NN, nN, eN, ON) {
          let VN = ae(NN, nN.head, nN.assoc || -1),
            uN = ON && VN.type == oN.Text && (NN.lineWrapping || VN.widgetLineBreaks) ? NN.coordsAtPos(nN.assoc < 0 && nN.head > VN.from ? nN.head - 1 : nN.head) : null;
          if (uN) {
            let nN = NN.dom.getBoundingClientRect(),
              ON = NN.textDirectionAt(VN.from),
              KN = NN.posAtCoords({
                x: eN == (ON == Fn.LTR) ? nN.right - 1 : nN.left + 1,
                y: (uN.top + uN.bottom) / 2
              });
            if (null != KN) return tN.o.cursor(KN, eN ? -1 : 1)
          }
          return tN.o.cursor(eN ? VN.to : VN.from, eN ? -1 : 1)
        }(this, NN, nN, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(NN, nN, eN) {
        return We(this, NN, function(NN, nN, eN, ON) {
          let VN = nN.head,
            uN = eN ? 1 : -1;
          if (VN == (eN ? NN.state.doc.length : 0)) return tN.o.cursor(VN, nN.assoc);
          let KN, HN = nN.goalColumn,
            FN = NN.contentDOM.getBoundingClientRect(),
            fN = NN.coordsAtPos(VN, nN.assoc || ((nN.empty ? eN : nN.head == nN.from) ? 1 : -1)),
            rN = NN.documentTop;
          if (fN) null == HN && (HN = fN.left - FN.left), KN = uN < 0 ? fN.top : fN.bottom;
          else {
            let nN = NN.viewState.lineBlockAt(VN);
            null == HN && (HN = Math.min(FN.right - FN.left, NN.defaultCharacterWidth * (VN - nN.from))), KN = (uN < 0 ? nN.top : nN.bottom) + rN
          }
          let dN = FN.left + HN,
            LN = NN.viewState.heightOracle.textHeight >> 1,
            BN = null !== ON && void 0 !== ON ? ON : LN;
          for (let jN = 0;; jN += LN) {
            let nN = KN + (BN + jN) * uN,
              ON = qe(NN, {
                x: dN,
                y: nN
              }, !1, uN);
            if (eN ? nN > FN.bottom : nN < FN.top) return tN.o.cursor(ON.pos, ON.assoc);
            let VN = NN.coordsAtPos(ON.pos, ON.assoc),
              fN = VN ? (VN.top + VN.bottom) / 2 : 0;
            if (!VN || (eN ? fN > KN : fN < KN)) return tN.o.cursor(ON.pos, ON.assoc, void 0, HN)
          }
        }(this, NN, nN, eN))
      }
      domAtPos(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(NN, nN)
      }
      posAtDOM(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(NN, nN)
      }
      posAtCoords(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let eN = qe(this, NN, nN);
        return eN && eN.pos
      }
      posAndSideAtCoords(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), qe(this, NN, nN)
      }
      coordsAtPos(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let eN = this.docView.coordsAt(NN, nN);
        if (!eN || eN.left == eN.right) return eN;
        let tN = this.state.doc.lineAt(NN),
          ON = this.bidiSpans(tN);
        return mN(eN, ON[Xn.find(ON, NN - tN.from, -1, nN)].dir == Fn.LTR == nN > 0)
      }
      coordsForChar(NN) {
        return this.readMeasured(), this.docView.coordsForChar(NN)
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
      textDirectionAt(NN) {
        return !this.state.facet(Un) || NN < this.viewport.from || NN > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(NN))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(NN) {
        if (NN.length > oO) return bn(NN.length);
        let nN, eN = this.textDirectionAt(NN.from);
        for (let ON of this.bidiCache)
          if (ON.from == NN.from && ON.dir == eN && (ON.fresh || Yn(ON.isolates, nN = He(this, NN)))) return ON.order;
        nN || (nN = He(this, NN));
        let tN = Zn(NN.text, eN, nN);
        return this.bidiCache.push(new CO(NN.from, NN.to, eN, nN, !0, tN)), tN
      }
      get hasFocus() {
        var NN;
        return (this.dom.ownerDocument.hasFocus() || iN.safari && (null === (NN = this.inputState) || void 0 === NN ? void 0 : NN.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          en(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(NN) {
        this._root != NN && (this._root = NN, this.observer.setWindow((9 == NN.nodeType ? NN : NN.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let NN of this.plugins) NN.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var eN, ON, VN, uN;
        return Pn.of(new an("number" == typeof NN ? tN.o.cursor(NN) : NN, null !== (eN = nN.y) && void 0 !== eN ? eN : "nearest", null !== (ON = nN.x) && void 0 !== ON ? ON : "nearest", null !== (VN = nN.yMargin) && void 0 !== VN ? VN : 5, null !== (uN = nN.xMargin) && void 0 !== uN ? uN : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: NN,
          scrollLeft: nN
        } = this.scrollDOM, eN = this.viewState.scrollAnchorAt(NN);
        return Pn.of(new an(tN.o.cursor(eN.from), "start", "start", eN.top - NN, nN, !0))
      }
      setTabFocusMode(NN) {
        null == NN ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof NN ? this.inputState.tabFocusMode = NN ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + NN)
      }
      static domEventHandlers(NN) {
        return An.define((() => ({})), {
          eventHandlers: NN
        })
      }
      static domEventObservers(NN) {
        return An.define((() => ({})), {
          eventObservers: NN
        })
      }
      static theme(NN, nN) {
        let eN = ON.e.newName(),
          tN = [jO.of(eN), re.of(gO(`.${eN}`, NN))];
        return nN && nN.dark && tN.push(TO.of(!0)), tN
      }
      static baseTheme(NN) {
        return tN.y.lowest(re.of(gO("." + hO, NN, YO)))
      }
      static findFromDOM(NN) {
        var nN;
        let eN = NN.querySelector(".cm-content"),
          tN = eN && je.get(eN) || je.get(NN);
        return (null === (nN = null === tN || void 0 === tN ? void 0 : tN.root) || void 0 === nN ? void 0 : nN.view) || null
      }
    }
    cO.styleModule = re, cO.inputHandler = vn, cO.clipboardInputFilter = Sn, cO.clipboardOutputFilter = kn, cO.scrollHandler = xn, cO.focusChangeEffect = In, cO.perLineTextDirection = Un, cO.exceptionSink = Dn, cO.updateListener = pn, cO.editable = Wn, cO.mouseSelectionStyle = Mn, cO.dragMovesSelection = Cn, cO.clickAddsSelectionRange = yn, cO.Yn = te, cO.blockWrappers = Oe, cO.outerDecorations = Ve, cO.atomicRanges = ue, cO.bidiIsolatedRanges = Ke, cO.cursorScrollMargin = tN.r.define({
      combine: NN => {
        let nN = 5,
          eN = 5;
        for (let tN of NN) "number" == typeof tN ? nN = eN = tN : ({
          x: nN,
          y: eN
        } = tN);
        return {
          x: nN,
          y: eN
        }
      }
    }), cO.scrollMargins = Fe, cO.darkTheme = TO, cO.cspNonce = tN.r.define({
      combine: NN => NN.length ? NN[0] : ""
    }), cO.contentAttributes = ee, cO.editorAttributes = ne, cO.lineWrapping = cO.contentAttributes.of({
      class: "cm-lineWrapping"
    }), cO.announce = tN.L.define();
    const oO = 4096,
      yO = {};
    class CO {
      constructor(NN, nN, eN, tN, ON, VN) {
        this.from = NN, this.to = nN, this.dir = eN, this.isolates = tN, this.fresh = ON, this.order = VN
      }
      static update(NN, nN) {
        if (nN.empty && !NN.some((NN => NN.fresh))) return NN;
        let eN = [],
          tN = NN.length ? NN[NN.length - 1].dir : Fn.LTR;
        for (let ON = Math.max(0, NN.length - 10); ON < NN.length; ON++) {
          let VN = NN[ON];
          VN.dir != tN || nN.touchesRange(VN.from, VN.to) || eN.push(new CO(nN.mapPos(VN.from, 1), nN.mapPos(VN.to, -1), VN.dir, VN.isolates, !1, VN.order))
        }
        return eN
      }
    }

    function MO(NN, nN, eN) {
      for (let tN = NN.state.facet(nN), ON = tN.length - 1; ON >= 0; ON--) {
        let nN = tN[ON],
          VN = "function" == typeof nN ? nN(NN) : nN;
        VN && wN(VN, eN)
      }
      return eN
    }
    const DO = iN.mac ? "mac" : iN.windows ? "win" : iN.linux ? "linux" : "key";

    function pO(NN, nN, eN) {
      return nN.altKey && (NN = "Alt-" + NN), nN.ctrlKey && (NN = "Ctrl-" + NN), nN.metaKey && (NN = "Meta-" + NN), !1 !== eN && nN.shiftKey && (NN = "Shift-" + NN), NN
    }
    const vO = tN.y.default(cO.domEventHandlers({
        keydown: (NN, nN) => aO(kO(nN.state), NN, nN, "editor")
      })),
      IO = tN.r.define({
        enables: vO
      }),
      SO = new WeakMap;

    function kO(NN) {
      let nN = NN.facet(IO),
        eN = SO.get(nN);
      return eN || SO.set(nN, eN = function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DO,
          eN = Object.create(null),
          tN = Object.create(null),
          ON = (NN, nN) => {
            let eN = tN[NN];
            if (null == eN) tN[NN] = nN;
            else if (eN != nN) throw new Error("Key binding " + NN + " is used both as a regular binding and as a multi-stroke prefix")
          },
          VN = (NN, tN, VN, uN, KN) => {
            var HN, FN;
            let fN = eN[NN] || (eN[NN] = Object.create(null)),
              rN = tN.split(/ (?!$)/).map((NN => function(NN, nN) {
                const eN = NN.split(/-(?!$)/);
                let tN, ON, VN, uN, KN = eN[eN.length - 1];
                "Space" == KN && (KN = " ");
                for (let HN = 0; HN < eN.length - 1; ++HN) {
                  const NN = eN[HN];
                  if (/^(cmd|meta|m)$/i.test(NN)) uN = !0;
                  else if (/^a(lt)?$/i.test(NN)) tN = !0;
                  else if (/^(c|ctrl|control)$/i.test(NN)) ON = !0;
                  else if (/^s(hift)?$/i.test(NN)) VN = !0;
                  else {
                    if (!/^mod$/i.test(NN)) throw new Error("Unrecognized modifier name: " + NN);
                    "mac" == nN ? uN = !0 : ON = !0
                  }
                }
                return tN && (KN = "Alt-" + KN), ON && (KN = "Ctrl-" + KN), uN && (KN = "Meta-" + KN), VN && (KN = "Shift-" + KN), KN
              }(NN, nN)));
            for (let nN = 1; nN < rN.length; nN++) {
              let eN = rN.slice(0, nN).join(" ");
              ON(eN, !0), fN[eN] || (fN[eN] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [nN => {
                  let tN = QO = {
                    view: nN,
                    prefix: eN,
                    scope: NN
                  };
                  return setTimeout((() => {
                    QO == tN && (QO = null)
                  }), lO), !0
                }]
              })
            }
            let dN = rN.join(" ");
            ON(dN, !1);
            let LN = fN[dN] || (fN[dN] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (FN = null === (HN = fN._any) || void 0 === HN ? void 0 : HN.run) || void 0 === FN ? void 0 : FN.slice()) || []
            });
            VN && LN.run.push(VN), uN && (LN.preventDefault = !0), KN && (LN.stopPropagation = !0)
          };
        for (let uN of NN) {
          let NN = uN.scope ? uN.scope.split(" ") : ["editor"];
          if (uN.any)
            for (let nN of NN) {
              let NN = eN[nN] || (eN[nN] = Object.create(null));
              NN._any || (NN._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: tN
              } = uN;
              for (let nN in NN) NN[nN].run.push((NN => tN(NN, xO)))
            }
          let tN = uN[nN] || uN.key;
          if (tN)
            for (let nN of NN) VN(nN, tN, uN.run, uN.preventDefault, uN.stopPropagation), uN.shift && VN(nN, "Shift-" + tN, uN.shift, uN.preventDefault, uN.stopPropagation)
        }
        return eN
      }(nN.reduce(((NN, nN) => NN.concat(nN)), []))), eN
    }

    function UO(NN, nN, eN) {
      return aO(kO(NN.state), nN, NN, eN)
    }
    let QO = null;
    const lO = 4e3;
    let xO = null;

    function aO(NN, nN, eN, ON) {
      xO = nN;
      let FN = function(NN) {
          var nN = !(KN && NN.metaKey && NN.shiftKey && !NN.ctrlKey && !NN.altKey || HN && NN.shiftKey && NN.key && 1 == NN.key.length || "Unidentified" == NN.key) && NN.key || (NN.shiftKey ? uN : VN)[NN.keyCode] || NN.key || "Unidentified";
          return "Esc" == nN && (nN = "Escape"), "Del" == nN && (nN = "Delete"), "Left" == nN && (nN = "ArrowLeft"), "Up" == nN && (nN = "ArrowUp"), "Right" == nN && (nN = "ArrowRight"), "Down" == nN && (nN = "ArrowDown"), nN
        }(nN),
        fN = (0, tN.W)(FN, 0),
        rN = (0, tN.Z)(fN) == FN.length && " " != FN,
        dN = "",
        LN = !1,
        BN = !1,
        jN = !1;
      QO && QO.view == eN && QO.scope == ON && (dN = QO.prefix + " ", Tt.indexOf(nN.keyCode) < 0 && (BN = !0, QO = null));
      let TN, hN, RN = new Set,
        XN = NN => {
          if (NN) {
            for (let nN of NN.run)
              if (!RN.has(nN) && (RN.add(nN), nN(eN))) return NN.stopPropagation && (jN = !0), !0;
            NN.preventDefault && (NN.stopPropagation && (jN = !0), BN = !0)
          }
          return !1
        },
        YN = NN[ON];
      return YN && (XN(YN[dN + pO(FN, nN, !rN)]) ? LN = !0 : !rN || !(nN.altKey || nN.metaKey || nN.ctrlKey) || iN.windows && nN.ctrlKey && nN.altKey || iN.mac && nN.altKey && !nN.ctrlKey && !nN.metaKey || !(TN = VN[nN.keyCode]) || TN == FN ? rN && nN.shiftKey && XN(YN[dN + pO(FN, nN, !0)]) && (LN = !0) : (XN(YN[dN + pO(TN, nN, !0)]) || nN.shiftKey && (hN = uN[nN.keyCode]) != FN && hN != TN && XN(YN[dN + pO(hN, nN, !1)])) && (LN = !0), !LN && XN(YN._any) && (LN = !0)), BN && (LN = !0), LN && jN && nN.stopPropagation(), xO = null, LN
    }
    class PO {
      constructor(NN, nN, eN, tN, ON) {
        this.className = NN, this.left = nN, this.top = eN, this.width = tN, this.height = ON
      }
      draw() {
        let NN = document.createElement("div");
        return NN.className = this.className, this.adjust(NN), NN
      }
      update(NN, nN) {
        return nN.className == this.className && (this.adjust(NN), !0)
      }
      adjust(NN) {
        NN.style.left = this.left + "px", NN.style.top = this.top + "px", null != this.width && (NN.style.width = this.width + "px"), NN.style.height = this.height + "px"
      }
      eq(NN) {
        return this.left == NN.left && this.top == NN.top && this.width == NN.width && this.height == NN.height && this.className == NN.className
      }
      static forRange(NN, nN, eN) {
        if (eN.empty) {
          let tN = NN.coordsAtPos(eN.head, eN.assoc || 1);
          if (!tN) return [];
          let ON = EO(NN);
          return [new PO(nN, tN.left - ON.left, tN.top - ON.top, null, tN.bottom - tN.top)]
        }
        return function(NN, nN, eN) {
          if (eN.to <= NN.viewport.from || eN.from >= NN.viewport.to) return [];
          let tN = Math.max(eN.from, NN.viewport.from),
            ON = Math.min(eN.to, NN.viewport.to),
            VN = NN.textDirection == Fn.LTR,
            uN = NN.contentDOM,
            KN = uN.getBoundingClientRect(),
            HN = EO(NN),
            FN = uN.querySelector(".cm-line"),
            fN = FN && window.getComputedStyle(FN),
            rN = KN.left + (fN ? parseInt(fN.paddingLeft) + Math.min(0, parseInt(fN.textIndent)) : 0),
            dN = KN.right - (fN ? parseInt(fN.paddingRight) : 0),
            LN = ae(NN, tN, 1),
            BN = ae(NN, ON, -1),
            jN = LN.type == oN.Text ? LN : null,
            TN = BN.type == oN.Text ? BN : null;
          jN && (NN.lineWrapping || LN.widgetLineBreaks) && (jN = mO(NN, tN, 1, jN));
          TN && (NN.lineWrapping || BN.widgetLineBreaks) && (TN = mO(NN, ON, -1, TN));
          if (jN && TN && jN.from == TN.from && jN.to == TN.to) return RN(XN(eN.from, eN.to, jN));
          {
            let nN = jN ? XN(eN.from, null, jN) : YN(LN, !1),
              tN = TN ? XN(null, eN.to, TN) : YN(BN, !0),
              ON = [];
            return (jN || LN).to < (TN || BN).from - (jN && TN ? 1 : 0) || LN.widgetLineBreaks > 1 && nN.bottom + NN.defaultLineHeight / 2 < tN.top ? ON.push(hN(rN, nN.bottom, dN, tN.top)) : nN.bottom < tN.top && NN.elementAtHeight((nN.bottom + tN.top) / 2).type == oN.Text && (nN.bottom = tN.top = (nN.bottom + tN.top) / 2), RN(nN).concat(ON).concat(RN(tN))
          }

          function hN(NN, eN, tN, ON) {
            return new PO(nN, NN - HN.left, eN - HN.top, Math.max(0, tN - NN), ON - eN)
          }

          function RN(NN) {
            let {
              top: nN,
              bottom: eN,
              horizontal: tN
            } = NN, ON = [];
            for (let VN = 0; VN < tN.length; VN += 2) ON.push(hN(tN[VN], nN, tN[VN + 1], eN));
            return ON
          }

          function XN(nN, eN, tN) {
            let ON = 1e9,
              uN = -1e9,
              KN = [];

            function HN(nN, eN, HN, FN, fN) {
              let LN = NN.coordsAtPos(nN, nN == tN.to ? -2 : 2),
                BN = NN.coordsAtPos(HN, HN == tN.from ? 2 : -2);
              LN && BN && (ON = Math.min(LN.top, BN.top, ON), uN = Math.max(LN.bottom, BN.bottom, uN), fN == Fn.LTR ? KN.push(VN && eN ? rN : LN.left, VN && FN ? dN : BN.right) : KN.push(!VN && FN ? rN : BN.left, !VN && eN ? dN : LN.right))
            }
            let FN = null !== nN && void 0 !== nN ? nN : tN.from,
              fN = null !== eN && void 0 !== eN ? eN : tN.to;
            for (let VN of NN.ftN)
              if (VN.to > FN && VN.from < fN)
                for (let tN = Math.max(VN.from, FN), ON = Math.min(VN.to, fN);;) {
                  let VN = NN.state.doc.lineAt(tN);
                  for (let uN of NN.bidiSpans(VN)) {
                    let NN = uN.from + VN.from,
                      KN = uN.to + VN.from;
                    if (NN >= ON) break;
                    KN > tN && HN(Math.max(NN, tN), null == nN && NN <= FN, Math.min(KN, ON), null == eN && KN >= fN, uN.dir)
                  }
                  if (tN = VN.to + 1, tN >= ON) break
                }
            return 0 == KN.length && HN(FN, null == nN, fN, null == eN, NN.textDirection), {
              top: ON,
              bottom: uN,
              horizontal: KN
            }
          }

          function YN(NN, nN) {
            let eN = KN.top + (nN ? NN.top : NN.bottom);
            return {
              top: eN,
              bottom: eN,
              horizontal: []
            }
          }
        }(NN, nN, eN)
      }
    }

    function EO(NN) {
      let nN = NN.scrollDOM.getBoundingClientRect();
      return {
        left: (NN.textDirection == Fn.LTR ? nN.left : nN.right - NN.scrollDOM.clientWidth * NN.scaleX) - NN.scrollDOM.scrollLeft * NN.scaleX,
        top: nN.top - NN.scrollDOM.scrollTop * NN.scaleY
      }
    }

    function mO(NN, nN, eN, tN) {
      let ON = NN.coordsAtPos(nN, 2 * eN);
      if (!ON) return tN;
      let VN = NN.dom.getBoundingClientRect(),
        uN = (ON.top + ON.bottom) / 2,
        KN = NN.posAtCoords({
          x: VN.left + 1,
          y: uN
        }),
        HN = NN.posAtCoords({
          x: VN.right - 1,
          y: uN
        });
      return null == KN || null == HN ? tN : {
        from: Math.max(tN.from, Math.min(KN, HN)),
        to: Math.min(tN.to, Math.max(KN, HN))
      }
    }
    class WO {
      constructor(NN, nN) {
        this.view = NN, this.layer = nN, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = NN.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), nN.above && this.dom.classList.add("cm-layer-above"), nN.class && this.dom.classList.add(nN.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(NN.state), NN.requestMeasure(this.measureReq), nN.mount && nN.mount(this.dom, NN)
      }
      update(NN) {
        NN.startState.facet(zO) != NN.state.facet(zO) && this.setOrder(NN.state), (this.layer.update(NN, this.dom) || NN.geometryChanged) && (this.scale(), NN.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(NN) {
        !1 !== this.layer.updateOnDocViewUpdate && NN.requestMeasure(this.measureReq)
      }
      setOrder(NN) {
        let nN = 0,
          eN = NN.facet(zO);
        for (; nN < eN.length && eN[nN] != this.layer;) nN++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - nN)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: NN,
          scaleY: nN
        } = this.view;
        NN == this.scaleX && nN == this.scaleY || (this.scaleX = NN, this.scaleY = nN, this.dom.style.transform = `scale(${1/NN}, ${1/nN})`)
      }
      draw(NN) {
        if (NN.length != this.drawn.length || NN.some(((NN, nN) => {
            return eN = NN, tN = this.drawn[nN], !(eN.constructor == tN.constructor && eN.eq(tN));
            var eN, tN
          }))) {
          let nN = this.dom.firstChild,
            eN = 0;
          for (let tN of NN) tN.update && nN && tN.constructor && this.drawn[eN].constructor && tN.update(nN, this.drawn[eN]) ? (nN = nN.nextSibling, eN++) : this.dom.insertBefore(tN.draw(), nN);
          for (; nN;) {
            let NN = nN.nextSibling;
            nN.remove(), nN = NN
          }
          this.drawn = NN, iN.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const zO = tN.r.define();

    function qO(NN) {
      return [An.define((nN => new WO(nN, NN))), zO.of(NN)]
    }
    const AO = tN.r.define({
      combine: NN => (0, tN.bb)(NN, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (NN, nN) => Math.min(NN, nN),
        drawRangeCursor: (NN, nN) => NN || nN
      })
    });

    function NV() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [AO.of(NN), eV, OV, VV, Qn.of(!0)]
    }

    function nV(NN) {
      return NN.startState.facet(AO) != NN.state.facet(AO)
    }
    const eV = qO({
      above: !0,
      markers(NN) {
        let {
          state: nN
        } = NN, eN = nN.facet(AO), ON = [];
        for (let VN of nN.selection.bT) {
          let uN = VN == nN.selection.main;
          if (VN.empty || eN.drawRangeCursor && !(uN && iN.ios && eN.iosSelectionHandles)) {
            let nN = uN ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              eN = VN.empty ? VN : tN.o.cursor(VN.head, VN.assoc);
            for (let tN of PO.forRange(NN, nN, eN)) ON.push(tN)
          }
        }
        return ON
      },
      update(NN, nN) {
        NN.transactions.some((NN => NN.selection)) && (nN.style.animationName = "cm-blink" == nN.style.animationName ? "cm-blink2" : "cm-blink");
        let eN = nV(NN);
        return eN && tV(NN.state, nN), NN.docChanged || NN.selectionSet || eN
      },
      mount(NN, nN) {
        tV(nN.state, NN)
      },
      class: "cm-cursorLayer"
    });

    function tV(NN, nN) {
      nN.style.animationDuration = NN.facet(AO).cursorBlinkRate + "ms"
    }
    const OV = qO({
        above: !1,
        markers(NN) {
          let nN = [],
            {
              main: eN,
              bT: ON
            } = NN.state.selection;
          for (let tN of ON)
            if (!tN.empty)
              for (let eN of PO.forRange(NN, "cm-selectionBackground", tN)) nN.push(eN);
          if (iN.ios && !eN.empty && NN.state.facet(AO).iosSelectionHandles) {
            for (let ON of PO.forRange(NN, "cm-selectionHandle cm-selectionHandle-start", tN.o.cursor(eN.from, 1))) nN.push(ON);
            for (let ON of PO.forRange(NN, "cm-selectionHandle cm-selectionHandle-end", tN.o.cursor(eN.to, 1))) nN.push(ON)
          }
          return nN
        },
        update: (NN, nN) => NN.docChanged || NN.selectionSet || NN.viewportChanged || nV(NN),
        class: "cm-selectionLayer"
      }),
      VV = tN.y.highest(cO.theme({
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
      uV = tN.L.define({
        map: (NN, nN) => null == NN ? null : nN.mapPos(NN)
      }),
      KV = tN.O.define({
        create: () => null,
        update: (NN, nN) => (null != NN && (NN = nN.changes.mapPos(NN)), nN.effects.reduce(((NN, nN) => nN.is(uV) ? nN.value : NN), NN))
      }),
      HV = An.fromClass(class {
        constructor(NN) {
          this.view = NN, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(NN) {
          var nN;
          let eN = NN.state.field(KV);
          null == eN ? null != this.cursor && (null === (nN = this.cursor) || void 0 === nN || nN.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (NN.startState.field(KV) != eN || NN.docChanged || NN.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: NN
          } = this, nN = NN.state.field(KV), eN = null != nN && NN.coordsAtPos(nN);
          if (!eN) return null;
          let tN = NN.scrollDOM.getBoundingClientRect();
          return {
            left: eN.left - tN.left + NN.scrollDOM.scrollLeft * NN.scaleX,
            top: eN.top - tN.top + NN.scrollDOM.scrollTop * NN.scaleY,
            height: eN.bottom - eN.top
          }
        }
        drawCursor(NN) {
          if (this.cursor) {
            let {
              scaleX: nN,
              scaleY: eN
            } = this.view;
            NN ? (this.cursor.style.left = NN.left / nN + "px", this.cursor.style.top = NN.top / eN + "px", this.cursor.style.height = NN.height / eN + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(NN) {
          this.view.state.field(KV) != NN && this.view.dispatch({
            effects: uV.of(NN)
          })
        }
      }, {
        eventObservers: {
          dragover(NN) {
            this.setDropPos(this.view.posAtCoords({
              x: NN.clientX,
              y: NN.clientY
            }))
          },
          dragleave(NN) {
            NN.target != this.view.contentDOM && this.view.contentDOM.contains(NN.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function FV() {
      return [KV, HV]
    }

    function fV(NN, nN, eN, tN, ON) {
      nN.lastIndex = 0;
      for (let VN, uN = NN.iterRange(eN, tN), KN = eN; !uN.next().done; KN += uN.value.length)
        if (!uN.lineBreak)
          for (; VN = nN.exec(uN.value);) ON(KN + VN.index, VN)
    }
    class rV {
      constructor(NN) {
        const {
          regexp: nN,
          decoration: eN,
          decorate: tN,
          boundary: ON,
          maxLength: VN = 1e3
        } = NN;
        if (!nN.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = nN, tN) this.addMatch = (NN, nN, eN, ON) => tN(ON, eN, eN + NN[0].length, NN, nN);
        else if ("function" == typeof eN) this.addMatch = (NN, nN, tN, ON) => {
          let VN = eN(NN, nN, tN);
          VN && ON(tN, tN + NN[0].length, VN)
        };
        else {
          if (!eN) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (NN, nN, tN, ON) => ON(tN, tN + NN[0].length, eN)
        }
        this.boundary = ON, this.maxLength = VN
      }
      createDeco(NN) {
        let nN = new tN.C,
          eN = nN.add.bind(nN);
        for (let {
            from: tN,
            to: ON
          }
          of
          function(NN, nN) {
            let eN = NN.ftN;
            if (1 == eN.length && eN[0].from == NN.viewport.from && eN[0].to == NN.viewport.to) return eN;
            let tN = [];
            for (let {
                from: ON,
                to: VN
              }
              of eN) ON = Math.max(NN.state.doc.lineAt(ON).from, ON - nN), VN = Math.min(NN.state.doc.lineAt(VN).to, VN + nN), tN.length && tN[tN.length - 1].to >= ON ? tN[tN.length - 1].to = VN : tN.push({
              from: ON,
              to: VN
            });
            return tN
          }(NN, this.maxLength)) fV(NN.state.doc, this.regexp, tN, ON, ((nN, tN) => this.addMatch(tN, NN, nN, eN)));
        return nN.finish()
      }
      updateDeco(NN, nN) {
        let eN = 1e9,
          tN = -1;
        return NN.docChanged && NN.changes.iterChanges(((nN, ON, VN, uN) => {
          uN >= NN.view.viewport.from && VN <= NN.view.viewport.to && (eN = Math.min(VN, eN), tN = Math.max(uN, tN))
        })), NN.viewportMoved || tN - eN > 1e3 ? this.createDeco(NN.view) : tN > -1 ? this.updateRange(NN.view, nN.map(NN.changes), eN, tN) : nN
      }
      updateRange(NN, nN, eN, tN) {
        for (let ON of NN.ftN) {
          let VN = Math.max(ON.from, eN),
            uN = Math.min(ON.to, tN);
          if (uN >= VN) {
            let eN = NN.state.doc.lineAt(VN),
              tN = eN.to < uN ? NN.state.doc.lineAt(uN) : eN,
              KN = Math.max(ON.from, eN.from),
              HN = Math.min(ON.to, tN.to);
            if (this.boundary) {
              for (; VN > eN.from; VN--)
                if (this.boundary.test(eN.text[VN - 1 - eN.from])) {
                  KN = VN;
                  break
                } for (; uN < tN.to; uN++)
                if (this.boundary.test(tN.text[uN - tN.from])) {
                  HN = uN;
                  break
                }
            }
            let FN, fN = [],
              rN = (NN, nN, eN) => fN.push(eN.range(NN, nN));
            if (eN == tN)
              for (this.regexp.lastIndex = KN - eN.from;
                (FN = this.regexp.exec(eN.text)) && FN.index < HN - eN.from;) this.addMatch(FN, NN, FN.index + eN.from, rN);
            else fV(NN.state.doc, this.regexp, KN, HN, ((nN, eN) => this.addMatch(eN, NN, nN, rN)));
            nN = nN.update({
              filterFrom: KN,
              filterTo: HN,
              filter: (NN, nN) => NN < KN || nN > HN,
              add: fN
            })
          }
        }
        return nN
      }
    }
    const dV = null != /x/.unicode ? "gu" : "g",
      LV = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", dV),
      BV = {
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
    let jV = null;
    const TV = tN.r.define({
      combine(NN) {
        let nN = (0, tN.bb)(NN, {
          render: null,
          specialChars: LV,
          addSpecialChars: null
        });
        return (nN.replaceTabs = ! function() {
          var NN;
          if (null == jV && "undefined" != typeof document && document.body) {
            let nN = document.body.style;
            jV = null != (null !== (NN = nN.tabSize) && void 0 !== NN ? NN : nN.MozTabSize)
          }
          return jV || !1
        }()) && (nN.specialChars = new RegExp("\t|" + nN.specialChars.source, dV)), nN.addSpecialChars && (nN.specialChars = new RegExp(nN.specialChars.source + "|" + nN.addSpecialChars.source, dV)), nN
      }
    });

    function hV() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [TV.of(NN), RV || (RV = An.fromClass(class {
        constructor(NN) {
          this.view = NN, this.Yn = yN.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(NN.state.facet(TV)), this.Yn = this.decorator.createDeco(NN)
        }
        makeDecorator(NN) {
          return new rV({
            regexp: NN.specialChars,
            decoration: (nN, eN, ON) => {
              let {
                doc: VN
              } = eN.state, uN = (0, tN.W)(nN[0], 0);
              if (9 == uN) {
                let NN = VN.lineAt(ON),
                  nN = eN.state.tabSize,
                  uN = (0, tN.cb)(NN.text, nN, ON - NN.from);
                return yN.replace({
                  widget: new YV((nN - uN % nN) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[uN] || (this.decorationCache[uN] = yN.replace({
                widget: new XV(NN, uN)
              }))
            },
            boundary: NN.replaceTabs ? void 0 : /[^]/
          })
        }
        update(NN) {
          let nN = NN.state.facet(TV);
          NN.startState.facet(TV) != nN ? (this.decorator = this.makeDecorator(nN), this.Yn = this.decorator.createDeco(NN.view)) : this.Yn = this.decorator.updateDeco(NN, this.Yn)
        }
      }, {
        Yn: NN => NN.Yn
      }))]
    }
    let RV = null;
    class XV extends cN {
      constructor(NN, nN) {
        super(), this.options = NN, this.code = nN
      }
      eq(NN) {
        return NN.code == this.code
      }
      toDOM(NN) {
        let nN = function(NN) {
            return NN >= 32 ? "\u2022" : 10 == NN ? "\u2424" : String.fromCharCode(9216 + NN)
          }(this.code),
          eN = NN.state.phrase("Control character") + " " + (BV[this.code] || "0x" + this.code.toString(16)),
          tN = this.options.render && this.options.render(this.code, eN, nN);
        if (tN) return tN;
        let ON = document.createElement("span");
        return ON.textContent = nN, ON.title = eN, ON.setAttribute("aria-label", eN), ON.className = "cm-specialChar", ON
      }
      ignoreEvent() {
        return !1
      }
    }
    class YV extends cN {
      constructor(NN) {
        super(), this.width = NN
      }
      eq(NN) {
        return NN.width == this.width
      }
      toDOM() {
        let NN = document.createElement("span");
        return NN.textContent = "\t", NN.className = "cm-tab", NN.style.width = this.width + "px", NN
      }
      ignoreEvent() {
        return !1
      }
    }

    function gV() {
      return iV
    }
    const JV = yN.line({
        class: "cm-activeLine"
      }),
      iV = An.fromClass(class {
        constructor(NN) {
          this.Yn = this.getDeco(NN)
        }
        update(NN) {
          (NN.docChanged || NN.selectionSet) && (this.Yn = this.getDeco(NN.view))
        }
        getDeco(NN) {
          let nN = -1,
            eN = [];
          for (let tN of NN.state.selection.bT) {
            let ON = NN.lineBlockAt(tN.head);
            ON.from > nN && (eN.push(JV.range(ON.from)), nN = ON.from)
          }
          return yN.set(eN)
        }
      }, {
        Yn: NN => NN.Yn
      });
    class wV extends cN {
      constructor(NN) {
        super(), this.content = NN
      }
      toDOM(NN) {
        let nN = document.createElement("span");
        return nN.className = "cm-placeholder", nN.style.pointerEvents = "none", nN.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(NN) : this.content.cloneNode(!0)), nN.setAttribute("aria-hidden", "true"), nN
      }
      coordsAt(NN) {
        let nN = NN.firstChild ? QN(NN.firstChild) : [];
        if (!nN.length) return null;
        let eN = window.getComputedStyle(NN.parentNode),
          tN = mN(nN[0], "rtl" != eN.direction),
          ON = parseInt(eN.lineHeight);
        return tN.bottom - tN.top > 1.5 * ON ? {
          left: tN.left,
          right: tN.right,
          top: tN.top,
          bottom: tN.top + ON
        } : tN
      }
      ignoreEvent() {
        return !1
      }
    }

    function ZV(NN) {
      let nN = An.fromClass(class {
        constructor(nN) {
          this.view = nN, this.placeholder = NN ? yN.set([yN.widget({
            widget: new wV(NN),
            side: 1
          }).range(0)]) : yN.none
        }
        get Yn() {
          return this.view.state.doc.length ? yN.none : this.placeholder
        }
      }, {
        Yn: NN => NN.Yn
      });
      return "string" == typeof NN ? [nN, cO.contentAttributes.of({
        "aria-placeholder": NN
      })] : nN
    }
    const bV = 2e3;

    function GV(NN, nN) {
      let eN = NN.posAtCoords({
          x: nN.clientX,
          y: nN.clientY
        }, !1),
        ON = NN.state.doc.lineAt(eN),
        VN = eN - ON.from,
        uN = VN > bV ? -1 : VN == ON.length ? function(NN, nN) {
          let eN = NN.coordsAtPos(NN.viewport.from);
          return eN ? Math.round(Math.abs((eN.left - nN) / NN.defaultCharacterWidth)) : -1
        }(NN, nN.clientX) : (0, tN.cb)(ON.text, NN.state.tabSize, eN - ON.from);
      return {
        line: ON.number,
        col: uN,
        off: VN
      }
    }

    function sV(NN, nN) {
      let eN = GV(NN, nN),
        ON = NN.state.selection;
      return eN ? {
        update(NN) {
          if (NN.docChanged) {
            let nN = NN.changes.mapPos(NN.startState.doc.line(eN.line).from),
              tN = NN.state.doc.lineAt(nN);
            eN = {
              line: tN.number,
              col: eN.col,
              off: Math.min(eN.off, tN.length)
            }, ON = ON.map(NN.changes)
          }
        },
        get(nN, VN, uN) {
          let KN = GV(NN, nN);
          if (!KN) return ON;
          let HN = function(NN, nN, eN) {
            let ON = Math.min(nN.line, eN.line),
              VN = Math.max(nN.line, eN.line),
              uN = [];
            if (nN.off > bV || eN.off > bV || nN.col < 0 || eN.col < 0) {
              let KN = Math.min(nN.off, eN.off),
                HN = Math.max(nN.off, eN.off);
              for (let nN = ON; nN <= VN; nN++) {
                let eN = NN.doc.line(nN);
                eN.length <= HN && uN.push(tN.o.range(eN.from + KN, eN.to + HN))
              }
            } else {
              let KN = Math.min(nN.col, eN.col),
                HN = Math.max(nN.col, eN.col);
              for (let nN = ON; nN <= VN; nN++) {
                let eN = NN.doc.line(nN),
                  ON = (0, tN.gb)(eN.text, KN, NN.tabSize, !0);
                if (ON < 0) uN.push(tN.o.cursor(eN.to));
                else {
                  let nN = (0, tN.gb)(eN.text, HN, NN.tabSize);
                  uN.push(tN.o.range(eN.from + ON, eN.from + nN))
                }
              }
            }
            return uN
          }(NN.state, eN, KN);
          return HN.length ? uN ? tN.o.create(HN.concat(ON.bT)) : tN.o.create(HN) : ON
        }
      } : null
    }

    function cV(NN) {
      let nN = (null === NN || void 0 === NN ? void 0 : NN.eventFilter) || (NN => NN.altKey && 0 == NN.button);
      return cO.mouseSelectionStyle.of(((NN, eN) => nN(eN) ? sV(NN, eN) : null))
    }
    const oV = {
        Alt: [18, NN => !!NN.altKey],
        Control: [17, NN => !!NN.ctrlKey],
        Shift: [16, NN => !!NN.shiftKey],
        Meta: [91, NN => !!NN.metaKey]
      },
      yV = {
        style: "cursor: crosshair"
      };

    function CV() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [nN, eN] = oV[NN.key || "Alt"],
        tN = An.fromClass(class {
          constructor(NN) {
            this.view = NN, this.isDown = !1
          }
          set(NN) {
            this.isDown != NN && (this.isDown = NN, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(NN) {
              this.set(NN.keyCode == nN || eN(NN))
            },
            keyup(NN) {
              NN.keyCode != nN && eN(NN) || this.set(!1)
            },
            mousemove(NN) {
              this.set(eN(NN))
            }
          }
        });
      return [tN, cO.contentAttributes.of((NN => {
        var nN;
        return (null === (nN = NN.plugin(tN)) || void 0 === nN ? void 0 : nN.isDown) ? yV : null
      }))]
    }
    const MV = "-10000px";
    class DV {
      constructor(NN, nN, eN, tN) {
        this.facet = nN, this.createTooltipView = eN, this.removeTooltipView = tN, this.input = NN.state.facet(nN), this.tooltips = this.input.filter((NN => NN));
        let ON = null;
        this.tooltipViews = this.tooltips.map((NN => ON = eN(NN, ON)))
      }
      update(NN, nN) {
        var eN;
        let tN = NN.state.facet(this.facet),
          ON = tN.filter((NN => NN));
        if (tN === this.input) {
          for (let nN of this.tooltipViews) nN.update && nN.update(NN);
          return !1
        }
        let VN = [],
          uN = nN ? [] : null;
        for (let KN = 0; KN < ON.length; KN++) {
          let eN = ON[KN],
            tN = -1;
          if (eN) {
            for (let NN = 0; NN < this.tooltips.length; NN++) {
              let nN = this.tooltips[NN];
              nN && nN.create == eN.create && (tN = NN)
            }
            if (tN < 0) VN[KN] = this.createTooltipView(eN, KN ? VN[KN - 1] : null), uN && (uN[KN] = !!eN.above);
            else {
              let eN = VN[KN] = this.tooltipViews[tN];
              uN && (uN[KN] = nN[tN]), eN.update && eN.update(NN)
            }
          }
        }
        for (let KN of this.tooltipViews) VN.indexOf(KN) < 0 && (this.removeTooltipView(KN), null === (eN = KN.destroy) || void 0 === eN || eN.call(KN));
        return nN && (uN.forEach(((NN, eN) => nN[eN] = NN)), nN.length = uN.length), this.input = tN, this.tooltips = ON, this.tooltipViews = VN, !0
      }
    }

    function pV(NN) {
      let nN = NN.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: nN.clientHeight,
        right: nN.clientWidth
      }
    }
    const vV = tN.r.define({
        combine: NN => {
          var nN, eN, tN;
          return {
            position: iN.ios ? "absolute" : (null === (nN = NN.find((NN => NN.position))) || void 0 === nN ? void 0 : nN.position) || "fixed",
            parent: (null === (eN = NN.find((NN => NN.parent))) || void 0 === eN ? void 0 : eN.parent) || null,
            tooltipSpace: (null === (tN = NN.find((NN => NN.tooltipSpace))) || void 0 === tN ? void 0 : tN.tooltipSpace) || pV
          }
        }
      }),
      IV = new WeakMap,
      SV = An.fromClass(class {
        constructor(NN) {
          this.view = NN, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let nN = NN.state.facet(vV);
          this.position = nN.position, this.parent = nN.parent, this.classes = NN.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new DV(NN, lV, ((NN, nN) => this.createTooltip(NN, nN)), (NN => {
            this.resizeObserver && this.resizeObserver.unobserve(NN.dom), NN.dom.remove()
          })), this.above = this.manager.tooltips.map((NN => !!NN.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((NN => {
            Date.now() > this.lastTransaction - 50 && NN.length > 0 && NN[NN.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), NN.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let NN of this.manager.tooltipViews) this.intersectionObserver.observe(NN.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(NN) {
          NN.transactions.length && (this.lastTransaction = Date.now());
          let nN = this.manager.update(NN, this.above);
          nN && this.observeIntersection();
          let eN = nN || NN.geometryChanged,
            tN = NN.state.facet(vV);
          if (tN.position != this.position && !this.madeAbsolute) {
            this.position = tN.position;
            for (let NN of this.manager.tooltipViews) NN.dom.style.position = this.position;
            eN = !0
          }
          if (tN.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = tN.parent, this.createContainer();
            for (let NN of this.manager.tooltipViews) this.container.appendChild(NN.dom);
            eN = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          eN && this.maybeMeasure()
        }
        createTooltip(NN, nN) {
          let eN = NN.create(this.view),
            tN = nN ? nN.dom : null;
          if (eN.dom.classList.add("cm-tooltip"), NN.arrow && !eN.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let NN = document.createElement("div");
            NN.className = "cm-tooltip-arrow", eN.dom.appendChild(NN)
          }
          return eN.dom.style.position = this.position, eN.dom.style.top = MV, eN.dom.style.left = "0px", this.container.insertBefore(eN.dom, tN), eN.mount && eN.mount(this.view), this.resizeObserver && this.resizeObserver.observe(eN.dom), eN
        }
        destroy() {
          var NN, nN, eN;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let tN of this.manager.tooltipViews) tN.dom.remove(), null === (NN = tN.destroy) || void 0 === NN || NN.call(tN);
          this.parent && this.container.remove(), null === (nN = this.resizeObserver) || void 0 === nN || nN.disconnect(), null === (eN = this.intersectionObserver) || void 0 === eN || eN.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let NN = 1,
            nN = 1,
            eN = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: NN
            } = this.manager.tooltipViews[0];
            if (iN.safari) {
              let nN = NN.getBoundingClientRect();
              eN = Math.abs(nN.top + 1e4) > 1 || Math.abs(nN.left) > 1
            } else eN = !!NN.offsetParent && NN.offsetParent != this.container.ownerDocument.body
          }
          if (eN || "absolute" == this.position)
            if (this.parent) {
              let eN = this.parent.getBoundingClientRect();
              eN.width && eN.height && (NN = eN.width / this.parent.offsetWidth, nN = eN.height / this.parent.offsetHeight)
            } else({
              scaleX: NN,
              scaleY: nN
            } = this.view.viewState);
          let tN = this.view.scrollDOM.getBoundingClientRect(),
            ON = fe(this.view);
          return {
            visible: {
              left: tN.left + ON.left,
              top: tN.top + ON.top,
              right: tN.right - ON.right,
              bottom: tN.bottom - ON.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((NN, nN) => {
              let eN = this.manager.tooltipViews[nN];
              return eN.getCoords ? eN.getCoords(NN.pos) : this.view.coordsAtPos(NN.pos)
            })),
            size: this.manager.tooltipViews.map((NN => {
              let {
                dom: nN
              } = NN;
              return nN.getBoundingClientRect()
            })),
            space: this.view.state.facet(vV).tooltipSpace(this.view),
            scaleX: NN,
            scaleY: nN,
            makeAbsolute: eN
          }
        }
        writeMeasure(NN) {
          var nN;
          if (NN.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let NN of this.manager.tooltipViews) NN.dom.style.position = "absolute"
          }
          let {
            visible: eN,
            space: tN,
            scaleX: ON,
            scaleY: VN
          } = NN, uN = [];
          for (let KN = 0; KN < this.manager.tooltips.length; KN++) {
            let HN = this.manager.tooltips[KN],
              FN = this.manager.tooltipViews[KN],
              {
                dom: fN
              } = FN,
              rN = NN.pos[KN],
              dN = NN.size[KN];
            if (!rN || !1 !== HN.clip && (rN.bottom <= Math.max(eN.top, tN.top) || rN.top >= Math.min(eN.bottom, tN.bottom) || rN.right < Math.max(eN.left, tN.left) - .1 || rN.left > Math.min(eN.right, tN.right) + .1)) {
              fN.style.top = MV;
              continue
            }
            let LN = HN.arrow ? FN.dom.querySelector(".cm-tooltip-arrow") : null,
              BN = LN ? 7 : 0,
              jN = dN.right - dN.left,
              TN = null !== (nN = IV.get(FN)) && void 0 !== nN ? nN : dN.bottom - dN.top,
              hN = FN.offset || QV,
              RN = this.view.textDirection == Fn.LTR,
              XN = dN.width > tN.right - tN.left ? RN ? tN.left : tN.right - dN.width : RN ? Math.max(tN.left, Math.min(rN.left - (LN ? 14 : 0) + hN.x, tN.right - jN)) : Math.min(Math.max(tN.left, rN.left - jN + (LN ? 14 : 0) - hN.x), tN.right - jN),
              YN = this.above[KN];
            !HN.strictSide && (YN ? rN.top - TN - BN - hN.y < tN.top : rN.bottom + TN + BN + hN.y > tN.bottom) && YN == tN.bottom - rN.bottom > rN.top - tN.top && (YN = this.above[KN] = !YN);
            let gN = (YN ? rN.top - tN.top : tN.bottom - rN.bottom) - BN;
            if (gN < TN && !1 !== FN.resize) {
              if (gN < this.view.defaultLineHeight) {
                fN.style.top = MV;
                continue
              }
              IV.set(FN, TN), fN.style.height = (TN = gN) / VN + "px"
            } else fN.style.height && (fN.style.height = "");
            let JN = YN ? rN.top - TN - BN - hN.y : rN.bottom + BN + hN.y,
              iN = XN + jN;
            if (!0 !== FN.overlap)
              for (let NN of uN) NN.left < iN && NN.right > XN && NN.top < JN + TN && NN.bottom > JN && (JN = YN ? NN.top - TN - 2 - BN : NN.bottom + BN + 2);
            if ("absolute" == this.position ? (fN.style.top = (JN - NN.parent.top) / VN + "px", kV(fN, (XN - NN.parent.left) / ON)) : (fN.style.top = JN / VN + "px", kV(fN, XN / ON)), LN) {
              let NN = rN.left + (RN ? hN.x : -hN.x) - (XN + 14 - 7);
              LN.style.left = NN / ON + "px"
            }!0 !== FN.overlap && uN.push({
              left: XN,
              top: JN,
              right: iN,
              bottom: JN + TN
            }), fN.classList.toggle("cm-tooltip-above", YN), fN.classList.toggle("cm-tooltip-below", !YN), FN.positioned && FN.positioned(NN.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let NN of this.manager.tooltipViews) NN.dom.style.top = MV
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function kV(NN, nN) {
      let eN = parseInt(NN.style.left, 10);
      (isNaN(eN) || Math.abs(nN - eN) > 1) && (NN.style.left = nN + "px")
    }
    const UV = cO.baseTheme({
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
      QV = {
        x: 0,
        y: 0
      },
      lV = tN.r.define({
        enables: [SV, UV]
      }),
      xV = tN.r.define({
        combine: NN => NN.reduce(((NN, nN) => NN.concat(nN)), [])
      });
    class aV {
      static create(NN) {
        return new aV(NN)
      }
      constructor(NN) {
        this.view = NN, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new DV(NN, xV, ((NN, nN) => this.createHostedView(NN, nN)), (NN => NN.dom.remove()))
      }
      createHostedView(NN, nN) {
        let eN = NN.create(this.view);
        return eN.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(eN.dom, nN ? nN.dom.nextSibling : this.dom.firstChild), this.mounted && eN.mount && eN.mount(this.view), eN
      }
      mount(NN) {
        for (let nN of this.manager.tooltipViews) nN.mount && nN.mount(NN);
        this.mounted = !0
      }
      positioned(NN) {
        for (let nN of this.manager.tooltipViews) nN.positioned && nN.positioned(NN)
      }
      update(NN) {
        this.manager.update(NN)
      }
      destroy() {
        var NN;
        for (let nN of this.manager.tooltipViews) null === (NN = nN.destroy) || void 0 === NN || NN.call(nN)
      }
      passProp(NN) {
        let nN;
        for (let eN of this.manager.tooltipViews) {
          let tN = eN[NN];
          if (void 0 !== tN)
            if (void 0 === nN) nN = tN;
            else if (nN !== tN) return
        }
        return nN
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
    const PV = lV.compute([xV], (NN => {
      let nN = NN.facet(xV);
      return 0 === nN.length ? null : {
        pos: Math.min(...nN.map((NN => NN.pos))),
        end: Math.max(...nN.map((NN => {
          var nN;
          return null !== (nN = NN.end) && void 0 !== nN ? nN : NN.pos
        }))),
        create: aV.create,
        above: nN[0].above,
        arrow: nN.some((NN => NN.arrow))
      }
    }));
    class EV {
      constructor(NN, nN, eN, tN, ON) {
        this.view = NN, this.source = nN, this.field = eN, this.setHover = tN, this.hoverTime = ON, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: NN.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), NN.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), NN.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let NN = Date.now() - this.lastMove.time;
        NN < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - NN) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: NN,
          lastMove: nN
        } = this, eN = NN.docView.tile.nearest(nN.target);
        if (!eN) return;
        let tN, ON = 1;
        if (eN.isWidget()) tN = eN.posAtStart;
        else {
          if (tN = NN.posAtCoords(nN), null == tN) return;
          let eN = NN.coordsAtPos(tN);
          if (!eN || nN.y < eN.top || nN.y > eN.bottom || nN.x < eN.left - NN.defaultCharacterWidth || nN.x > eN.right + NN.defaultCharacterWidth) return;
          let VN = NN.bidiSpans(NN.state.doc.lineAt(tN)).find((NN => NN.from <= tN && NN.to >= tN)),
            uN = VN && VN.dir == Fn.RTL ? -1 : 1;
          ON = nN.x < eN.left ? -uN : uN
        }
        let VN = this.source(NN, tN, ON);
        if (null === VN || void 0 === VN ? void 0 : VN.then) {
          let nN = this.pending = {
            pos: tN
          };
          VN.then((eN => {
            this.pending == nN && (this.pending = null, !eN || Array.isArray(eN) && !eN.length || NN.dispatch({
              effects: this.setHover.of(Array.isArray(eN) ? eN : [eN])
            }))
          }), (nN => mn(NN.state, nN, "hover tooltip")))
        } else !VN || Array.isArray(VN) && !VN.length || NN.dispatch({
          effects: this.setHover.of(Array.isArray(VN) ? VN : [VN])
        })
      }
      get tooltip() {
        let NN = this.view.plugin(SV),
          nN = NN ? NN.manager.tooltips.findIndex((NN => NN.create == aV.create)) : -1;
        return nN > -1 ? NN.manager.tooltipViews[nN] : null
      }
      mousemove(NN) {
        var nN, eN;
        this.lastMove = {
          x: NN.clientX,
          y: NN.clientY,
          target: NN.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: tN,
          tooltip: ON
        } = this;
        if (tN.length && ON && ! function(NN, nN) {
            let eN, {
              left: tN,
              right: ON,
              top: VN,
              bottom: uN
            } = NN.getBoundingClientRect();
            if (eN = NN.querySelector(".cm-tooltip-arrow")) {
              let NN = eN.getBoundingClientRect();
              VN = Math.min(NN.top, VN), uN = Math.max(NN.bottom, uN)
            }
            return nN.clientX >= tN - mV && nN.clientX <= ON + mV && nN.clientY >= VN - mV && nN.clientY <= uN + mV
          }(ON.dom, NN) || this.pending) {
          let {
            pos: ON
          } = tN[0] || this.pending, VN = null !== (eN = null === (nN = tN[0]) || void 0 === nN ? void 0 : nN.end) && void 0 !== eN ? eN : ON;
          (ON == VN ? this.view.posAtCoords(this.lastMove) == ON : function(NN, nN, eN, tN, ON) {
            let VN = NN.scrollDOM.getBoundingClientRect(),
              uN = NN.documentTop + NN.documentPadding.top + NN.contentHeight;
            if (VN.left > tN || VN.right < tN || VN.top > ON || Math.min(VN.bottom, uN) < ON) return !1;
            let KN = NN.posAtCoords({
              x: tN,
              y: ON
            }, !1);
            return KN >= nN && KN <= eN
          }(this.view, ON, VN, NN.clientX, NN.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(NN) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: nN
        } = this;
        if (nN.length) {
          let {
            tooltip: nN
          } = this;
          nN && nN.dom.contains(NN.relatedTarget) ? this.watchTooltipLeave(nN.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(NN) {
        let nN = eN => {
          NN.removeEventListener("mouseleave", nN), this.active.length && !this.view.dom.contains(eN.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        NN.addEventListener("mouseleave", nN)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const mV = 4;

    function WV(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        eN = tN.L.define(),
        ON = tN.O.define({
          create: () => [],
          update(NN, ON) {
            if (NN.length && (nN.hideOnChange && (ON.docChanged || ON.selection) ? NN = [] : nN.hideOn && (NN = NN.filter((NN => !nN.hideOn(ON, NN)))), ON.docChanged)) {
              let nN = [];
              for (let eN of NN) {
                let NN = ON.changes.mapPos(eN.pos, -1, tN.u.TrackDel);
                if (null != NN) {
                  let tN = Object.assign(Object.create(null), eN);
                  tN.pos = NN, null != tN.end && (tN.end = ON.changes.mapPos(tN.end)), nN.push(tN)
                }
              }
              NN = nN
            }
            for (let nN of ON.effects) nN.is(eN) && (NN = nN.value), nN.is(qV) && (NN = []);
            return NN
          },
          provide: NN => xV.from(NN)
        });
      return {
        active: ON,
        extension: [ON, An.define((tN => new EV(tN, NN, ON, eN, nN.hoverTime || 300))), PV]
      }
    }

    function zV(NN, nN) {
      let eN = NN.plugin(SV);
      if (!eN) return null;
      let tN = eN.manager.tooltips.indexOf(nN);
      return tN < 0 ? null : eN.manager.tooltipViews[tN]
    }
    const qV = tN.L.define();
    const AV = tN.r.define({
      combine(NN) {
        let nN, eN;
        for (let tN of NN) nN = nN || tN.topContainer, eN = eN || tN.bottomContainer;
        return {
          topContainer: nN,
          bottomContainer: eN
        }
      }
    });

    function Nu(NN, nN) {
      let eN = NN.plugin(nu),
        tN = eN ? eN.specs.indexOf(nN) : -1;
      return tN > -1 ? eN.panels[tN] : null
    }
    const nu = An.fromClass(class {
      constructor(NN) {
        this.input = NN.state.facet(Ou), this.specs = this.input.filter((NN => NN)), this.panels = this.specs.map((nN => nN(NN)));
        let nN = NN.state.facet(AV);
        this.top = new eu(NN, !0, nN.topContainer), this.bottom = new eu(NN, !1, nN.bottomContainer), this.top.sync(this.panels.filter((NN => NN.top))), this.bottom.sync(this.panels.filter((NN => !NN.top)));
        for (let eN of this.panels) eN.dom.classList.add("cm-panel"), eN.mount && eN.mount()
      }
      update(NN) {
        let nN = NN.state.facet(AV);
        this.top.container != nN.topContainer && (this.top.sync([]), this.top = new eu(NN.view, !0, nN.topContainer)), this.bottom.container != nN.bottomContainer && (this.bottom.sync([]), this.bottom = new eu(NN.view, !1, nN.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let eN = NN.state.facet(Ou);
        if (eN != this.input) {
          let nN = eN.filter((NN => NN)),
            tN = [],
            ON = [],
            VN = [],
            uN = [];
          for (let eN of nN) {
            let nN, KN = this.specs.indexOf(eN);
            KN < 0 ? (nN = eN(NN.view), uN.push(nN)) : (nN = this.panels[KN], nN.update && nN.update(NN)), tN.push(nN), (nN.top ? ON : VN).push(nN)
          }
          this.specs = nN, this.panels = tN, this.top.sync(ON), this.bottom.sync(VN);
          for (let NN of uN) NN.dom.classList.add("cm-panel"), NN.mount && NN.mount()
        } else
          for (let tN of this.panels) tN.update && tN.update(NN)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: NN => cO.scrollMargins.of((nN => {
        let eN = nN.plugin(NN);
        return eN && {
          top: eN.top.scrollMargin(),
          bottom: eN.bottom.scrollMargin()
        }
      }))
    });
    class eu {
      constructor(NN, nN, eN) {
        this.view = NN, this.top = nN, this.container = eN, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(NN) {
        for (let nN of this.panels) nN.destroy && NN.indexOf(nN) < 0 && nN.destroy();
        this.panels = NN, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let NN = this.container || this.view.dom;
          NN.insertBefore(this.dom, this.top ? NN.firstChild : null)
        }
        let NN = this.dom.firstChild;
        for (let nN of this.panels)
          if (nN.dom.parentNode == this.dom) {
            for (; NN != nN.dom;) NN = tu(NN);
            NN = NN.nextSibling
          } else this.dom.insertBefore(nN.dom, NN);
        for (; NN;) NN = tu(NN)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let NN of this.classes.split(" ")) NN && this.container.classList.remove(NN);
          for (let NN of (this.classes = this.view.themeClasses).split(" ")) NN && this.container.classList.add(NN)
        }
      }
    }

    function tu(NN) {
      let nN = NN.nextSibling;
      return NN.remove(), nN
    }
    const Ou = tN.r.define({
      enables: nu
    });

    function Vu(NN, nN) {
      let eN, ON = new Promise((NN => eN = NN)),
        VN = NN => function(NN, nN, eN) {
          let tN = nN.content ? nN.content(NN, (() => uN(null))) : null;
          if (!tN) {
            if (tN = (0, rN.b)("form"), nN.input) {
              let NN = (0, rN.b)("input", nN.input);
              /^(text|password|number|email|tel|url)$/.test(NN.type) && NN.classList.add("cm-textfield"), NN.name || (NN.name = "input"), tN.appendChild((0, rN.b)("label", (nN.label || "") + ": ", NN))
            } else tN.appendChild(document.createTextNode(nN.label || ""));
            tN.appendChild(document.createTextNode(" ")), tN.appendChild((0, rN.b)("button", {
              class: "cm-button",
              type: "submit"
            }, nN.submitLabel || "OK"))
          }
          let ON = "FORM" == tN.nodeName ? [tN] : tN.querySelectorAll("form");
          for (let KN = 0; KN < ON.length; KN++) {
            let NN = ON[KN];
            NN.addEventListener("keydown", (nN => {
              27 == nN.keyCode ? (nN.preventDefault(), uN(null)) : 13 == nN.keyCode && (nN.preventDefault(), uN(NN))
            })), NN.addEventListener("submit", (nN => {
              nN.preventDefault(), uN(NN)
            }))
          }
          let VN = (0, rN.b)("div", tN, (0, rN.b)("button", {
            onclick: () => uN(null),
            "aria-label": NN.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          nN.class && (VN.className = nN.class);

          function uN(nN) {
            VN.contains(VN.ownerDocument.activeElement) && NN.focus(), eN(nN)
          }
          return VN.classList.add("cm-dialog"), {
            dom: VN,
            top: nN.top,
            mount: () => {
              if (nN.focus) {
                let NN;
                NN = "string" == typeof nN.focus ? tN.querySelector(nN.focus) : tN.querySelector("input") || tN.querySelector("button"), NN && "select" in NN ? NN.select() : NN && "focus" in NN && NN.focus()
              }
            }
          }
        }(NN, nN, eN);
      NN.state.field(uu, !1) ? NN.dispatch({
        effects: Ku.of(VN)
      }) : NN.dispatch({
        effects: tN.L.appendConfig.of(uu.init((() => [VN])))
      });
      let uN = Hu.of(VN);
      return {
        close: uN,
        result: ON.then((nN => ((NN.win.queueMicrotask || (nN => NN.win.setTimeout(nN, 10)))((() => {
          NN.state.field(uu).indexOf(VN) > -1 && NN.dispatch({
            effects: uN
          })
        })), nN)))
      }
    }
    const uu = tN.O.define({
        create: () => [],
        update(NN, nN) {
          for (let eN of nN.effects) eN.is(Ku) ? NN = [eN.value].concat(NN) : eN.is(Hu) && (NN = NN.filter((NN => NN != eN.value)));
          return NN
        },
        provide: NN => Ou.computeN([NN], (nN => nN.field(NN)))
      }),
      Ku = tN.L.define(),
      Hu = tN.L.define();
    class Fu extends tN.J {
      compare(NN) {
        return this == NN || this.constructor == NN.constructor && this.eq(NN)
      }
      eq(NN) {
        return !1
      }
      destroy(NN) {}
    }
    Fu.prototype.elementClass = "", Fu.prototype.toDOM = void 0, Fu.prototype.mapMode = tN.u.TrackBefore, Fu.prototype.startSide = Fu.prototype.endSide = -1, Fu.prototype.point = !0;
    const fu = tN.r.define(),
      ru = tN.r.define(),
      du = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => tN.G.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      Lu = tN.r.define();

    function Bu(NN) {
      return [Tu(), Lu.of({
        ...du,
        ...NN
      })]
    }
    const ju = tN.r.define({
      combine: NN => NN.some((NN => NN))
    });

    function Tu(NN) {
      let nN = [hu];
      return NN && !1 === NN.fixed && nN.push(ju.of(!0)), nN
    }
    const hu = An.fromClass(class {
      constructor(NN) {
        this.view = NN, this.domAfter = null, this.prevViewport = NN.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = NN.state.facet(Lu).map((nN => new gu(NN, nN))), this.fixed = !NN.state.facet(ju);
        for (let nN of this.gutters) "after" == nN.config.side ? this.getDOMAfter().appendChild(nN.dom) : this.dom.appendChild(nN.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), NN.scrollDOM.insertBefore(this.dom, NN.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(NN) {
        if (this.updateGutters(NN)) {
          let nN = this.prevViewport,
            eN = NN.view.viewport,
            tN = Math.min(nN.to, eN.to) - Math.max(nN.from, eN.from);
          this.syncGutters(tN < .8 * (eN.to - eN.from))
        }
        if (NN.geometryChanged) {
          let NN = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = NN, this.domAfter && (this.domAfter.style.minHeight = NN)
        }
        this.view.state.facet(ju) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = NN.view.viewport
      }
      syncGutters(NN) {
        let nN = this.dom.nextSibling;
        NN && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let eN = tN.G.iter(this.view.state.facet(fu), this.view.viewport.from),
          ON = [],
          VN = this.gutters.map((NN => new Yu(NN, this.view.viewport, -this.view.documentPadding.top)));
        for (let tN of this.view.viewportLineBlocks)
          if (ON.length && (ON = []), Array.isArray(tN.type)) {
            let NN = !0;
            for (let nN of tN.type)
              if (nN.type == oN.Text && NN) {
                Xu(eN, ON, nN.from);
                for (let NN of VN) NN.line(this.view, nN, ON);
                NN = !1
              } else if (nN.widget)
              for (let NN of VN) NN.widget(this.view, nN)
          } else if (tN.type == oN.Text) {
          Xu(eN, ON, tN.from);
          for (let NN of VN) NN.line(this.view, tN, ON)
        } else if (tN.widget)
          for (let NN of VN) NN.widget(this.view, tN);
        for (let tN of VN) tN.finish();
        NN && (this.view.scrollDOM.insertBefore(this.dom, nN), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(NN) {
        let nN = NN.startState.facet(Lu),
          eN = NN.state.facet(Lu),
          ON = NN.docChanged || NN.heightChanged || NN.viewportChanged || !tN.G.eq(NN.startState.facet(fu), NN.state.facet(fu), NN.view.viewport.from, NN.view.viewport.to);
        if (nN == eN)
          for (let tN of this.gutters) tN.update(NN) && (ON = !0);
        else {
          ON = !0;
          let tN = [];
          for (let ON of eN) {
            let eN = nN.indexOf(ON);
            eN < 0 ? tN.push(new gu(this.view, ON)) : (this.gutters[eN].update(NN), tN.push(this.gutters[eN]))
          }
          for (let NN of this.gutters) NN.dom.remove(), tN.indexOf(NN) < 0 && NN.destroy();
          for (let NN of tN) "after" == NN.config.side ? this.getDOMAfter().appendChild(NN.dom) : this.dom.appendChild(NN.dom);
          this.gutters = tN
        }
        return ON
      }
      destroy() {
        for (let NN of this.gutters) NN.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: NN => cO.scrollMargins.of((nN => {
        let eN = nN.plugin(NN);
        if (!eN || 0 == eN.gutters.length || !eN.fixed) return null;
        let tN = eN.dom.offsetWidth * nN.scaleX,
          ON = eN.domAfter ? eN.domAfter.offsetWidth * nN.scaleX : 0;
        return nN.textDirection == Fn.LTR ? {
          left: tN,
          right: ON
        } : {
          right: tN,
          left: ON
        }
      }))
    });

    function Ru(NN) {
      return Array.isArray(NN) ? NN : [NN]
    }

    function Xu(NN, nN, eN) {
      for (; NN.value && NN.from <= eN;) NN.from == eN && nN.push(NN.value), NN.next()
    }
    class Yu {
      constructor(NN, nN, eN) {
        this.gutter = NN, this.height = eN, this.i = 0, this.cursor = tN.G.iter(NN.markers, nN.from)
      }
      addElement(NN, nN, eN) {
        let {
          gutter: tN
        } = this, ON = (nN.top - this.height) / NN.scaleY, VN = nN.height / NN.scaleY;
        if (this.i == tN.elements.length) {
          let nN = new Ju(NN, VN, ON, eN);
          tN.elements.push(nN), tN.dom.appendChild(nN.dom)
        } else tN.elements[this.i].update(NN, VN, ON, eN);
        this.height = nN.bottom, this.i++
      }
      line(NN, nN, eN) {
        let tN = [];
        Xu(this.cursor, tN, nN.from), eN.length && (tN = tN.concat(eN));
        let ON = this.gutter.config.lineMarker(NN, nN, tN);
        ON && tN.unshift(ON);
        let VN = this.gutter;
        (0 != tN.length || VN.config.renderEmptyElements) && this.addElement(NN, nN, tN)
      }
      widget(NN, nN) {
        let eN = this.gutter.config.widgetMarker(NN, nN.widget, nN),
          tN = eN ? [eN] : null;
        for (let ON of NN.state.facet(ru)) {
          let eN = ON(NN, nN.widget, nN);
          eN && (tN || (tN = [])).push(eN)
        }
        tN && this.addElement(NN, nN, tN)
      }
      finish() {
        let NN = this.gutter;
        for (; NN.elements.length > this.i;) {
          let nN = NN.elements.pop();
          NN.dom.removeChild(nN.dom), nN.destroy()
        }
      }
    }
    class gu {
      constructor(NN, nN) {
        this.view = NN, this.config = nN, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let eN in nN.domEventHandlers) this.dom.addEventListener(eN, (tN => {
          let ON, VN = tN.target;
          if (VN != this.dom && this.dom.contains(VN)) {
            for (; VN.parentNode != this.dom;) VN = VN.parentNode;
            let NN = VN.getBoundingClientRect();
            ON = (NN.top + NN.bottom) / 2
          } else ON = tN.clientY;
          let uN = NN.lineBlockAtHeight(ON - NN.documentTop);
          nN.domEventHandlers[eN](NN, uN, tN) && tN.preventDefault()
        }));
        this.markers = Ru(nN.markers(NN)), nN.initialSpacer && (this.spacer = new Ju(NN, 0, 0, [nN.initialSpacer(NN)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(NN) {
        let nN = this.markers;
        if (this.markers = Ru(this.config.markers(NN.view)), this.spacer && this.config.updateSpacer) {
          let nN = this.config.updateSpacer(this.spacer.markers[0], NN);
          nN != this.spacer.markers[0] && this.spacer.update(NN.view, 0, 0, [nN])
        }
        let eN = NN.view.viewport;
        return !tN.G.eq(this.markers, nN, eN.from, eN.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(NN)
      }
      destroy() {
        for (let NN of this.elements) NN.destroy()
      }
    }
    class Ju {
      constructor(NN, nN, eN, tN) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(NN, nN, eN, tN)
      }
      update(NN, nN, eN, tN) {
        this.height != nN && (this.height = nN, this.dom.style.height = nN + "px"), this.above != eN && (this.dom.style.marginTop = (this.above = eN) ? eN + "px" : ""),
          function(NN, nN) {
            if (NN.length != nN.length) return !1;
            for (let eN = 0; eN < NN.length; eN++)
              if (!NN[eN].compare(nN[eN])) return !1;
            return !0
          }(this.markers, tN) || this.setMarkers(NN, tN)
      }
      setMarkers(NN, nN) {
        let eN = "cm-gutterElement",
          tN = this.dom.firstChild;
        for (let ON = 0, VN = 0;;) {
          let uN = VN,
            KN = ON < nN.length ? nN[ON++] : null,
            HN = !1;
          if (KN) {
            let NN = KN.elementClass;
            NN && (eN += " " + NN);
            for (let nN = VN; nN < this.markers.length; nN++)
              if (this.markers[nN].compare(KN)) {
                uN = nN, HN = !0;
                break
              }
          } else uN = this.markers.length;
          for (; VN < uN;) {
            let NN = this.markers[VN++];
            if (NN.toDOM) {
              NN.destroy(tN);
              let nN = tN.nextSibling;
              tN.remove(), tN = nN
            }
          }
          if (!KN) break;
          KN.toDOM && (HN ? tN = tN.nextSibling : this.dom.insertBefore(KN.toDOM(NN), tN)), HN && VN++
        }
        this.dom.className = eN, this.markers = nN
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const iu = tN.r.define(),
      wu = tN.r.define(),
      Zu = tN.r.define({
        combine: NN => (0, tN.bb)(NN, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(NN, nN) {
            let eN = Object.assign({}, NN);
            for (let tN in nN) {
              let NN = eN[tN],
                ON = nN[tN];
              eN[tN] = NN ? (nN, eN, tN) => NN(nN, eN, tN) || ON(nN, eN, tN) : ON
            }
            return eN
          }
        })
      });
    class bu extends Fu {
      constructor(NN) {
        super(), this.number = NN
      }
      eq(NN) {
        return this.number == NN.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function Gu(NN, nN) {
      return NN.state.facet(Zu).formatNumber(nN, NN.state)
    }
    const su = Lu.compute([Zu], (NN => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: NN => NN.state.facet(iu),
      lineMarker: (NN, nN, eN) => eN.some((NN => NN.toDOM)) ? null : new bu(Gu(NN, NN.state.doc.lineAt(nN.from).number)),
      widgetMarker: (NN, nN, eN) => {
        for (let tN of NN.state.facet(wu)) {
          let ON = tN(NN, nN, eN);
          if (ON) return ON
        }
        return null
      },
      lineMarkerChange: NN => NN.startState.facet(Zu) != NN.state.facet(Zu),
      initialSpacer: NN => new bu(Gu(NN, ou(NN.state.doc.lines))),
      updateSpacer(NN, nN) {
        let eN = Gu(nN.view, ou(nN.view.state.doc.lines));
        return eN == NN.number ? NN : new bu(eN)
      },
      domEventHandlers: NN.facet(Zu).domEventHandlers,
      side: "before"
    })));

    function cu() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Zu.of(NN), Tu(), su]
    }

    function ou(NN) {
      let nN = 9;
      for (; nN < NN;) nN = 10 * nN + 9;
      return nN
    }
    const yu = new class extends Fu {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      Cu = fu.compute(["selection"], (NN => {
        let nN = [],
          eN = -1;
        for (let tN of NN.selection.bT) {
          let ON = NN.doc.lineAt(tN.head).from;
          ON > eN && (eN = ON, nN.push(yu.range(ON)))
        }
        return tN.G.of(nN)
      }));

    function Mu() {
      return Cu
    }
  },
  57441: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      h: () => LN,
      i: () => uN,
      m: () => fN,
      n: () => FN,
      r: () => CN,
      v: () => DN,
      y: () => MN,
      z: () => BN
    });
    const tN = 1024;
    let ON = 0;
    class VN {
      constructor(NN, nN) {
        this.from = NN, this.to = nN
      }
    }
    class uN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = ON++, this.perNode = !!NN.perNode, this.deserialize = NN.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = NN.combine || null
      }
      add(NN) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof NN && (NN = FN.match(NN)), nN => {
          let eN = NN(nN);
          return void 0 === eN ? null : [this, eN]
        }
      }
    }
    uN.closedBy = new uN({
      deserialize: NN => NN.split(" ")
    }), uN.openedBy = new uN({
      deserialize: NN => NN.split(" ")
    }), uN.group = new uN({
      deserialize: NN => NN.split(" ")
    }), uN.isolate = new uN({
      deserialize: NN => {
        if (NN && "rtl" != NN && "ltr" != NN && "auto" != NN) throw new RangeError("Invalid value for isolate: " + NN);
        return NN || "auto"
      }
    }), uN.contextHash = new uN({
      perNode: !0
    }), uN.lookAhead = new uN({
      perNode: !0
    }), uN.mounted = new uN({
      perNode: !0
    });
    class KN {
      constructor(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = NN, this.overlay = nN, this.parser = eN, this.bracketed = tN
      }
      static get(NN) {
        return NN && NN.props && NN.props[uN.mounted.id]
      }
    }
    const HN = Object.create(null);
    class FN {
      constructor(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = NN, this.props = nN, this.id = eN, this.flags = tN
      }
      static define(NN) {
        let nN = NN.props && NN.props.length ? Object.create(null) : HN,
          eN = (NN.top ? 1 : 0) | (NN.skipped ? 2 : 0) | (NN.error ? 4 : 0) | (null == NN.name ? 8 : 0),
          tN = new FN(NN.name || "", nN, NN.id, eN);
        if (NN.props)
          for (let ON of NN.props)
            if (Array.isArray(ON) || (ON = ON(tN)), ON) {
              if (ON[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              nN[ON[0].id] = ON[1]
            } return tN
      }
      prop(NN) {
        return this.props[NN.id]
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
      is(NN) {
        if ("string" == typeof NN) {
          if (this.name == NN) return !0;
          let nN = this.prop(uN.group);
          return !!nN && nN.indexOf(NN) > -1
        }
        return this.id == NN
      }
      static match(NN) {
        let nN = Object.create(null);
        for (let eN in NN)
          for (let tN of eN.split(" ")) nN[tN] = NN[eN];
        return NN => {
          for (let eN = NN.prop(uN.group), tN = -1; tN < (eN ? eN.length : 0); tN++) {
            let ON = nN[tN < 0 ? NN.name : eN[tN]];
            if (ON) return ON
          }
        }
      }
    }
    FN.none = new FN("", Object.create(null), 0, 8);
    class fN {
      constructor(NN) {
        this.types = NN;
        for (let nN = 0; nN < NN.length; nN++)
          if (NN[nN].id != nN) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let NN = [];
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        for (let ON of this.types) {
          let nN = null;
          for (let NN of eN) {
            let eN = NN(ON);
            if (eN) {
              nN || (nN = Object.assign({}, ON.props));
              let NN = eN[1],
                tN = eN[0];
              tN.combine && tN.id in nN && (NN = tN.combine(nN[tN.id], NN)), nN[tN.id] = NN
            }
          }
          NN.push(nN ? new FN(ON.name, nN, ON.id, ON.flags) : ON)
        }
        return new fN(NN)
      }
    }
    const rN = new WeakMap,
      dN = new WeakMap;
    var LN;
    ! function(NN) {
      NN[NN.ExcludeBuffers = 1] = "ExcludeBuffers", NN[NN.IncludeAnonymous = 2] = "IncludeAnonymous", NN[NN.IgnoreMounts = 4] = "IgnoreMounts", NN[NN.IgnoreOverlays = 8] = "IgnoreOverlays", NN[NN.EnterBracketed = 16] = "EnterBracketed"
    }(LN || (LN = {}));
    class BN {
      constructor(NN, nN, eN, tN, ON) {
        if (this.type = NN, this.children = nN, this.positions = eN, this.length = tN, this.props = null, ON && ON.length) {
          this.props = Object.create(null);
          for (let [NN, nN] of ON) this.props["number" == typeof NN ? NN : NN.id] = nN
        }
      }
      toString() {
        let NN = KN.get(this);
        if (NN && !NN.overlay) return NN.tree.toString();
        let nN = "";
        for (let eN of this.children) {
          let NN = eN.toString();
          NN && (nN && (nN += ","), nN += NN)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (nN.length ? "(" + nN + ")" : "") : nN
      }
      cursor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new GN(this.topNode, NN)
      }
      cursorAt(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = rN.get(this) || this.topNode,
          tN = new GN(eN);
        return tN.moveTo(NN, nN), rN.set(this, tN._tree), tN
      }
      get topNode() {
        return new YN(this, 0, 0, null)
      }
      resolve(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = RN(rN.get(this) || this.topNode, NN, nN, !1);
        return rN.set(this, eN), eN
      }
      resolveInner(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = RN(dN.get(this) || this.topNode, NN, nN, !0);
        return dN.set(this, eN), eN
      }
      resolveStack(NN) {
        return function(NN, nN, eN) {
          let tN = NN.resolveInner(nN, eN),
            ON = null;
          for (let VN = tN instanceof YN ? tN : tN.context.parent; VN; VN = VN.parent)
            if (VN.index < 0) {
              let NN = VN.parent;
              (ON || (ON = [tN])).push(NN.resolve(nN, eN)), VN = NN
            } else {
              let NN = KN.get(VN.tree);
              if (NN && NN.overlay && NN.overlay[0].from <= nN && NN.overlay[NN.overlay.length - 1].to >= nN) {
                let uN = new YN(NN.tree, NN.overlay[0].from + VN.from, -1, VN);
                (ON || (ON = [tN])).push(RN(uN, nN, eN, !1))
              }
            } return ON ? ZN(ON) : tN
        }(this, NN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(NN) {
        let {
          enter: nN,
          leave: eN,
          from: tN = 0,
          to: ON = this.length
        } = NN, VN = NN.mode || 0, uN = (VN & LN.IncludeAnonymous) > 0;
        for (let KN = this.cursor(VN | LN.IncludeAnonymous);;) {
          let NN = !1;
          if (KN.from <= ON && KN.to >= tN && (!uN && KN.type.isAnonymous || !1 !== nN(KN))) {
            if (KN.firstChild()) continue;
            NN = !0
          }
          for (; NN && eN && (uN || !KN.type.isAnonymous) && eN(KN), !KN.nextSibling();) {
            if (!KN.parent()) return;
            NN = !0
          }
        }
      }
      prop(NN) {
        return NN.perNode ? this.props ? this.props[NN.id] : void 0 : this.type.prop(NN)
      }
      get propValues() {
        let NN = [];
        if (this.props)
          for (let nN in this.props) NN.push([+nN, this.props[nN]]);
        return NN
      }
      balance() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : yN(FN.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((NN, nN, eN) => new BN(this.type, NN, nN, eN, this.propValues)), NN.makeTree || ((NN, nN, eN) => new BN(FN.none, NN, nN, eN)))
      }
      static build(NN) {
        return function(NN) {
          var nN;
          let {
            buffer: eN,
            nodeSet: ON,
            maxBufferLength: VN = tN,
            reused: KN = [],
            minRepeatType: HN = ON.types.length
          } = NN, FN = Array.isArray(eN) ? new jN(eN, eN.length) : eN, fN = ON.types, rN = 0, dN = 0;

          function LN(NN, nN, eN, tN, uN, BN) {
            let {
              id: jN,
              start: iN,
              end: wN,
              size: ZN
            } = FN, bN = dN, GN = rN;
            if (ZN < 0) {
              if (FN.next(), -1 == ZN) {
                let nN = KN[jN];
                return eN.push(nN), void tN.push(iN - NN)
              }
              if (-3 == ZN) return void(rN = jN);
              if (-4 == ZN) return void(dN = jN);
              throw new RangeError(`Unrecognized record size: ${ZN}`)
            }
            let sN, cN, oN = fN[jN],
              CN = iN - NN;
            if (wN - iN <= VN && (cN = gN(FN.pos - nN, uN))) {
              let nN = new Uint16Array(cN.size - cN.skip),
                eN = FN.pos - cN.size,
                tN = nN.length;
              for (; FN.pos > eN;) tN = JN(cN.start, nN, tN);
              sN = new TN(nN, wN - cN.start, ON), CN = cN.start - NN
            } else {
              let NN = FN.pos - ZN;
              FN.next();
              let nN = [],
                eN = [],
                tN = jN >= HN ? jN : -1,
                ON = 0,
                uN = wN;
              for (; FN.pos > NN;) tN >= 0 && FN.id == tN && FN.size >= 0 ? (FN.end <= uN - VN && (XN(nN, eN, iN, ON, FN.end, uN, tN, bN, GN), ON = nN.length, uN = FN.end), FN.next()) : BN > 2500 ? hN(iN, NN, nN, eN) : LN(iN, NN, nN, eN, tN, BN + 1);
              if (tN >= 0 && ON > 0 && ON < nN.length && XN(nN, eN, iN, ON, iN, uN, tN, bN, GN), nN.reverse(), eN.reverse(), tN > -1 && ON > 0) {
                let NN = RN(oN, GN);
                sN = yN(oN, nN, eN, 0, nN.length, 0, wN - iN, NN, NN)
              } else sN = YN(oN, nN, eN, wN - iN, bN - wN, GN)
            }
            eN.push(sN), tN.push(CN)
          }

          function hN(NN, nN, eN, tN) {
            let uN = [],
              KN = 0,
              HN = -1;
            for (; FN.pos > nN;) {
              let {
                id: NN,
                start: nN,
                end: eN,
                size: tN
              } = FN;
              if (tN > 4) FN.next();
              else {
                if (HN > -1 && nN < HN) break;
                HN < 0 && (HN = eN - VN), uN.push(NN, nN, eN), KN++, FN.next()
              }
            }
            if (KN) {
              let nN = new Uint16Array(4 * KN),
                VN = uN[uN.length - 2];
              for (let NN = uN.length - 3, eN = 0; NN >= 0; NN -= 3) nN[eN++] = uN[NN], nN[eN++] = uN[NN + 1] - VN, nN[eN++] = uN[NN + 2] - VN, nN[eN++] = eN;
              eN.push(new TN(nN, uN[2] - VN, ON)), tN.push(VN - NN)
            }
          }

          function RN(NN, nN) {
            return (eN, tN, ON) => {
              let VN, KN, HN = 0,
                FN = eN.length - 1;
              if (FN >= 0 && (VN = eN[FN]) instanceof BN) {
                if (!FN && VN.type == NN && VN.length == ON) return VN;
                (KN = VN.prop(uN.lookAhead)) && (HN = tN[FN] + VN.length + KN)
              }
              return YN(NN, eN, tN, ON, HN, nN)
            }
          }

          function XN(NN, nN, eN, tN, VN, uN, KN, HN, FN) {
            let fN = [],
              rN = [];
            for (; NN.length > tN;) fN.push(NN.pop()), rN.push(nN.pop() + eN - VN);
            NN.push(YN(ON.types[KN], fN, rN, uN - VN, HN - uN, FN)), nN.push(VN - eN)
          }

          function YN(NN, nN, eN, tN, ON, VN, KN) {
            if (VN) {
              let NN = [uN.contextHash, VN];
              KN = KN ? [NN].concat(KN) : [NN]
            }
            if (ON > 25) {
              let NN = [uN.lookAhead, ON];
              KN = KN ? [NN].concat(KN) : [NN]
            }
            return new BN(NN, nN, eN, tN, KN)
          }

          function gN(NN, nN) {
            let eN = FN.fork(),
              tN = 0,
              ON = 0,
              uN = 0,
              KN = eN.end - VN,
              fN = {
                size: 0,
                start: 0,
                skip: 0
              };
            NN: for (let VN = eN.pos - NN; eN.pos > VN;) {
              let NN = eN.size;
              if (eN.id == nN && NN >= 0) {
                fN.size = tN, fN.start = ON, fN.skip = uN, uN += 4, tN += 4, eN.next();
                continue
              }
              let FN = eN.pos - NN;
              if (NN < 0 || FN < VN || eN.start < KN) break;
              let rN = eN.id >= HN ? 4 : 0,
                dN = eN.start;
              for (eN.next(); eN.pos > FN;) {
                if (eN.size < 0) {
                  if (-3 != eN.size && -4 != eN.size) break NN;
                  rN += 4
                } else eN.id >= HN && (rN += 4);
                eN.next()
              }
              ON = dN, tN += NN, uN += rN
            }
            return (nN < 0 || tN == NN) && (fN.size = tN, fN.start = ON, fN.skip = uN), fN.size > 4 ? fN : void 0
          }

          function JN(NN, nN, eN) {
            let {
              id: tN,
              start: ON,
              end: VN,
              size: uN
            } = FN;
            if (FN.next(), uN >= 0 && tN < HN) {
              let KN = eN;
              if (uN > 4) {
                let tN = FN.pos - (uN - 4);
                for (; FN.pos > tN;) eN = JN(NN, nN, eN)
              }
              nN[--eN] = KN, nN[--eN] = VN - NN, nN[--eN] = ON - NN, nN[--eN] = tN
            } else - 3 == uN ? rN = tN : -4 == uN && (dN = tN);
            return eN
          }
          let iN = [],
            wN = [];
          for (; FN.pos > 0;) LN(NN.start || 0, NN.bufferStart || 0, iN, wN, -1, 0);
          let ZN = null !== (nN = NN.length) && void 0 !== nN ? nN : iN.length ? wN[0] + iN[0].length : 0;
          return new BN(fN[NN.topID], iN.reverse(), wN.reverse(), ZN)
        }(NN)
      }
    }
    BN.empty = new BN(FN.none, [], [], 0);
    class jN {
      constructor(NN, nN) {
        this.buffer = NN, this.index = nN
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
        return new jN(this.buffer, this.index)
      }
    }
    class TN {
      constructor(NN, nN, eN) {
        this.buffer = NN, this.length = nN, this.set = eN
      }
      get type() {
        return FN.none
      }
      toString() {
        let NN = [];
        for (let nN = 0; nN < this.buffer.length;) NN.push(this.childString(nN)), nN = this.buffer[nN + 3];
        return NN.join(",")
      }
      childString(NN) {
        let nN = this.buffer[NN],
          eN = this.buffer[NN + 3],
          tN = this.set.types[nN],
          ON = tN.name;
        if (/\W/.test(ON) && !tN.isError && (ON = JSON.stringify(ON)), eN == (NN += 4)) return ON;
        let VN = [];
        for (; NN < eN;) VN.push(this.childString(NN)), NN = this.buffer[NN + 3];
        return ON + "(" + VN.join(",") + ")"
      }
      findChild(NN, nN, eN, tN, ON) {
        let {
          buffer: VN
        } = this, uN = -1;
        for (let KN = NN; KN != nN && !(hN(ON, tN, VN[KN + 1], VN[KN + 2]) && (uN = KN, eN > 0)); KN = VN[KN + 3]);
        return uN
      }
      slice(NN, nN, eN) {
        let tN = this.buffer,
          ON = new Uint16Array(nN - NN),
          VN = 0;
        for (let uN = NN, KN = 0; uN < nN;) {
          ON[KN++] = tN[uN++], ON[KN++] = tN[uN++] - eN;
          let nN = ON[KN++] = tN[uN++] - eN;
          ON[KN++] = tN[uN++] - NN, VN = Math.max(VN, nN)
        }
        return new TN(ON, VN, this.set)
      }
    }

    function hN(NN, nN, eN, tN) {
      switch (NN) {
        case -2:
          return eN < nN;
        case -1:
          return tN >= nN && eN < nN;
        case 0:
          return eN < nN && tN > nN;
        case 1:
          return eN <= nN && tN > nN;
        case 2:
          return tN > nN;
        case 4:
          return !0
      }
    }

    function RN(NN, nN, eN, tN) {
      for (var ON; NN.from == NN.to || (eN < 1 ? NN.from >= nN : NN.from > nN) || (eN > -1 ? NN.to <= nN : NN.to < nN);) {
        let nN = !tN && NN instanceof YN && NN.index < 0 ? null : NN.parent;
        if (!nN) return NN;
        NN = nN
      }
      let VN = tN ? 0 : LN.IgnoreOverlays;
      if (tN)
        for (let uN = NN, KN = uN.parent; KN; uN = KN, KN = uN.parent) uN instanceof YN && uN.index < 0 && (null === (ON = KN.enter(nN, eN, VN)) || void 0 === ON ? void 0 : ON.from) != uN.from && (NN = KN);
      for (;;) {
        let tN = NN.enter(nN, eN, VN);
        if (!tN) return NN;
        NN = tN
      }
    }
    class XN {
      cursor() {
        return new GN(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(NN) {
        let nN = gN(this, NN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return nN.length ? nN[0] : null
      }
      getChildren(NN) {
        return gN(this, NN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(NN) {
        return RN(this, NN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(NN) {
        return RN(this, NN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(NN) {
        return JN(this.parent, NN)
      }
      enterUnfinishedNodesBefore(NN) {
        let nN = this.childBefore(NN),
          eN = this;
        for (; nN;) {
          let NN = nN.lastChild;
          if (!NN || NN.to != nN.to) break;
          NN.type.isError && NN.from == NN.to ? (eN = nN, nN = NN.prevSibling) : nN = NN
        }
        return eN
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class YN extends XN {
      constructor(NN, nN, eN, tN) {
        super(), this._tree = NN, this.from = nN, this.index = eN, this._parent = tN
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
      nextChild(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let VN = this;;) {
          for (let {
              children: uN,
              positions: HN
            } = VN._tree, FN = nN > 0 ? uN.length : -1; NN != FN; NN += nN) {
            let FN, fN = uN[NN],
              rN = HN[NN] + VN.from;
            if (ON & LN.EnterBracketed && fN instanceof BN && (FN = KN.get(fN)) && !FN.overlay && FN.bracketed && eN >= rN && eN <= rN + fN.length || hN(tN, eN, rN, rN + fN.length))
              if (fN instanceof TN) {
                if (ON & LN.ExcludeBuffers) continue;
                let uN = fN.findChild(0, fN.buffer.length, nN, eN - rN, tN);
                if (uN > -1) return new wN(new iN(VN, fN, NN, rN), null, uN)
              } else if (ON & LN.IncludeAnonymous || !fN.type.isAnonymous || sN(fN)) {
              let uN;
              if (!(ON & LN.IgnoreMounts) && (uN = KN.get(fN)) && !uN.overlay) return new YN(uN.tree, rN, NN, VN);
              let HN = new YN(fN, rN, NN, VN);
              return ON & LN.IncludeAnonymous || !HN.type.isAnonymous ? HN : HN.nextChild(nN < 0 ? fN.children.length - 1 : 0, nN, eN, tN, ON)
            }
          }
          if (ON & LN.IncludeAnonymous || !VN.type.isAnonymous) return null;
          if (NN = VN.index >= 0 ? VN.index + nN : nN < 0 ? -1 : VN._parent._tree.children.length, VN = VN._parent, !VN) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(NN) {
        return this.nextChild(0, 1, NN, 2)
      }
      childBefore(NN) {
        return this.nextChild(this._tree.children.length - 1, -1, NN, -2)
      }
      prop(NN) {
        return this._tree.prop(NN)
      }
      enter(NN, nN) {
        let eN, tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(tN & LN.IgnoreOverlays) && (eN = KN.get(this._tree)) && eN.overlay) {
          let ON = NN - this.from,
            VN = tN & LN.EnterBracketed && eN.bracketed;
          for (let {
              from: NN,
              to: tN
            }
            of eN.overlay)
            if ((nN > 0 || VN ? NN <= ON : NN < ON) && (nN < 0 || VN ? tN >= ON : tN > ON)) return new YN(eN.tree, eN.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, NN, nN, tN)
      }
      nextSignificantParent() {
        let NN = this;
        for (; NN.type.isAnonymous && NN._parent;) NN = NN._parent;
        return NN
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

    function gN(NN, nN, eN, tN) {
      let ON = NN.cursor(),
        VN = [];
      if (!ON.firstChild()) return VN;
      if (null != eN)
        for (let uN = !1; !uN;)
          if (uN = ON.type.is(eN), !ON.nextSibling()) return VN;
      for (;;) {
        if (null != tN && ON.type.is(tN)) return VN;
        if (ON.type.is(nN) && VN.push(ON.node), !ON.nextSibling()) return null == tN ? VN : []
      }
    }

    function JN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nN.length - 1;
      for (let tN = NN; eN >= 0; tN = tN.parent) {
        if (!tN) return !1;
        if (!tN.type.isAnonymous) {
          if (nN[eN] && nN[eN] != tN.name) return !1;
          eN--
        }
      }
      return !0
    }
    class iN {
      constructor(NN, nN, eN, tN) {
        this.parent = NN, this.buffer = nN, this.index = eN, this.start = tN
      }
    }
    class wN extends XN {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(NN, nN, eN) {
        super(), this.context = NN, this._parent = nN, this.index = eN, this.type = NN.buffer.set.types[NN.buffer.buffer[eN]]
      }
      child(NN, nN, eN) {
        let {
          buffer: tN
        } = this.context, ON = tN.findChild(this.index + 4, tN.buffer[this.index + 3], NN, nN - this.context.start, eN);
        return ON < 0 ? null : new wN(this.context, this, ON)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(NN) {
        return this.child(1, NN, 2)
      }
      childBefore(NN) {
        return this.child(-1, NN, -2)
      }
      prop(NN) {
        return this.type.prop(NN)
      }
      enter(NN, nN) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & LN.ExcludeBuffers) return null;
        let {
          buffer: eN
        } = this.context, tN = eN.findChild(this.index + 4, eN.buffer[this.index + 3], nN > 0 ? 1 : -1, NN - this.context.start, nN);
        return tN < 0 ? null : new wN(this.context, this, tN)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(NN) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + NN, NN, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: NN
        } = this.context, nN = NN.buffer[this.index + 3];
        return nN < (this._parent ? NN.buffer[this._parent.index + 3] : NN.buffer.length) ? new wN(this.context, this._parent, nN) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: NN
        } = this.context, nN = this._parent ? this._parent.index + 4 : 0;
        return this.index == nN ? this.externalSibling(-1) : new wN(this.context, this._parent, NN.findChild(nN, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let NN = [],
          nN = [],
          {
            buffer: eN
          } = this.context,
          tN = this.index + 4,
          ON = eN.buffer[this.index + 3];
        if (ON > tN) {
          let VN = eN.buffer[this.index + 1];
          NN.push(eN.slice(tN, ON, VN)), nN.push(0)
        }
        return new BN(this.type, NN, nN, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function ZN(NN) {
      if (!NN.length) return null;
      let nN = 0,
        eN = NN[0];
      for (let VN = 1; VN < NN.length; VN++) {
        let tN = NN[VN];
        (tN.from > eN.from || tN.to < eN.to) && (eN = tN, nN = VN)
      }
      let tN = eN instanceof YN && eN.index < 0 ? null : eN.parent,
        ON = NN.slice();
      return tN ? ON[nN] = tN : ON.splice(nN, 1), new bN(ON, eN)
    }
    class bN {
      constructor(NN, nN) {
        this.heads = NN, this.node = nN
      }
      get next() {
        return ZN(this.heads)
      }
    }
    class GN {
      get name() {
        return this.type.name
      }
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = nN & ~LN.EnterBracketed, NN instanceof YN) this.yieldNode(NN);
        else {
          this._tree = NN.context.parent, this.buffer = NN.context;
          for (let nN = NN._parent; nN; nN = nN._parent) this.stack.unshift(nN.index);
          this.bufferNode = NN, this.yieldBuf(NN.index)
        }
      }
      yieldNode(NN) {
        return !!NN && (this._tree = NN, this.type = NN.type, this.from = NN.from, this.to = NN.to, !0)
      }
      yieldBuf(NN, nN) {
        this.index = NN;
        let {
          start: eN,
          buffer: tN
        } = this.buffer;
        return this.type = nN || tN.set.types[tN.buffer[NN]], this.from = eN + tN.buffer[NN + 1], this.to = eN + tN.buffer[NN + 2], !0
      }
      yield(NN) {
        return !!NN && (NN instanceof YN ? (this.buffer = null, this.yieldNode(NN)) : (this.buffer = NN.context, this.yieldBuf(NN.index, NN.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(NN, nN, eN) {
        if (!this.buffer) return this.yield(this._tree.nextChild(NN < 0 ? this._tree._tree.children.length - 1 : 0, NN, nN, eN, this.mode));
        let {
          buffer: tN
        } = this.buffer, ON = tN.findChild(this.index + 4, tN.buffer[this.index + 3], NN, nN - this.buffer.start, eN);
        return !(ON < 0) && (this.stack.push(this.index), this.yieldBuf(ON))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(NN) {
        return this.enterChild(1, NN, 2)
      }
      childBefore(NN) {
        return this.enterChild(-1, NN, -2)
      }
      enter(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(eN & LN.ExcludeBuffers) && this.enterChild(1, NN, nN) : this.yield(this._tree.enter(NN, nN, eN))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & LN.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let NN = this.mode & LN.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(NN)
      }
      sibling(NN) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + NN, NN, 0, 4, this.mode));
        let {
          buffer: nN
        } = this.buffer, eN = this.stack.length - 1;
        if (NN < 0) {
          let NN = eN < 0 ? 0 : this.stack[eN] + 4;
          if (this.index != NN) return this.yieldBuf(nN.findChild(NN, this.index, -1, 0, 4))
        } else {
          let NN = nN.buffer[this.index + 3];
          if (NN < (eN < 0 ? nN.buffer.length : nN.buffer[this.stack[eN] + 3])) return this.yieldBuf(NN)
        }
        return eN < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + NN, NN, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(NN) {
        let nN, eN, {
          buffer: tN
        } = this;
        if (tN) {
          if (NN > 0) {
            if (this.index < tN.buffer.buffer.length) return !1
          } else
            for (let NN = 0; NN < this.index; NN++)
              if (tN.buffer.buffer[NN + 3] < this.index) return !1;
          ({
            index: nN,
            parent: eN
          } = tN)
        } else({
          index: nN,
          _parent: eN
        } = this._tree);
        for (; eN;
          ({
            index: nN,
            _parent: eN
          } = eN))
          if (nN > -1)
            for (let tN = nN + NN, ON = NN < 0 ? -1 : eN._tree.children.length; tN != ON; tN += NN) {
              let NN = eN._tree.children[tN];
              if (this.mode & LN.IncludeAnonymous || NN instanceof TN || !NN.type.isAnonymous || sN(NN)) return !1
            }
        return !0
      }
      move(NN, nN) {
        if (nN && this.enterChild(NN, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(NN)) return !0;
          if (this.atLastNode(NN) || !this.parent()) return !1
        }
      }
      next() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, NN)
      }
      prev() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, NN)
      }
      moveTo(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (nN < 1 ? this.from >= NN : this.from > NN) || (nN > -1 ? this.to <= NN : this.to < NN)) && this.parent(););
        for (; this.enterChild(1, NN, nN););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let NN = this.bufferNode,
          nN = null,
          eN = 0;
        if (NN && NN.context == this.buffer) NN: for (let tN = this.index, ON = this.stack.length; ON >= 0;) {
          for (let VN = NN; VN; VN = VN._parent)
            if (VN.index == tN) {
              if (tN == this.index) return VN;
              nN = VN, eN = ON + 1;
              break NN
            } tN = this.stack[--ON]
        }
        for (let tN = eN; tN < this.stack.length; tN++) nN = new wN(this.buffer, nN, this.stack[tN]);
        return this.bufferNode = new wN(this.buffer, nN, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(NN, nN) {
        for (let eN = 0;;) {
          let tN = !1;
          if (this.type.isAnonymous || !1 !== NN(this)) {
            if (this.firstChild()) {
              eN++;
              continue
            }
            this.type.isAnonymous || (tN = !0)
          }
          for (;;) {
            if (tN && nN && nN(this), tN = this.type.isAnonymous, !eN) return;
            if (this.nextSibling()) break;
            this.parent(), eN--, tN = !0
          }
        }
      }
      matchContext(NN) {
        if (!this.buffer) return JN(this.node.parent, NN);
        let {
          buffer: nN
        } = this.buffer, {
          types: eN
        } = nN.set;
        for (let tN = NN.length - 1, ON = this.stack.length - 1; tN >= 0; ON--) {
          if (ON < 0) return JN(this._tree, NN, tN);
          let VN = eN[nN.buffer[this.stack[ON]]];
          if (!VN.isAnonymous) {
            if (NN[tN] && NN[tN] != VN.name) return !1;
            tN--
          }
        }
        return !0
      }
    }

    function sN(NN) {
      return NN.children.some((NN => NN instanceof TN || !NN.type.isAnonymous || sN(NN)))
    }
    const cN = new WeakMap;

    function oN(NN, nN) {
      if (!NN.isAnonymous || nN instanceof TN || nN.type != NN) return 1;
      let eN = cN.get(nN);
      if (null == eN) {
        eN = 1;
        for (let tN of nN.children) {
          if (tN.type != NN || !(tN instanceof BN)) {
            eN = 1;
            break
          }
          eN += oN(NN, tN)
        }
        cN.set(nN, eN)
      }
      return eN
    }

    function yN(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
      let FN = 0;
      for (let LN = tN; LN < ON; LN++) FN += oN(NN, nN[LN]);
      let fN = Math.ceil(1.5 * FN / 8),
        rN = [],
        dN = [];
      return function nN(eN, tN, ON, uN, KN) {
        for (let FN = ON; FN < uN;) {
          let ON = FN,
            LN = tN[FN],
            BN = oN(NN, eN[FN]);
          for (FN++; FN < uN; FN++) {
            let nN = oN(NN, eN[FN]);
            if (BN + nN >= fN) break;
            BN += nN
          }
          if (FN == ON + 1) {
            if (BN > fN) {
              let NN = eN[ON];
              nN(NN.children, NN.positions, 0, NN.children.length, tN[ON] + KN);
              continue
            }
            rN.push(eN[ON])
          } else {
            let nN = tN[FN - 1] + eN[FN - 1].length - LN;
            rN.push(yN(NN, eN, tN, ON, FN, LN, nN, null, HN))
          }
          dN.push(LN + KN - VN)
        }
      }(nN, eN, tN, ON, 0), (KN || HN)(rN, dN, uN)
    }
    class CN {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(NN, nN, eN) {
        let tN = this.map.get(NN);
        tN || this.map.set(NN, tN = new Map), tN.set(nN, eN)
      }
      getBuffer(NN, nN) {
        let eN = this.map.get(NN);
        return eN && eN.get(nN)
      }
      set(NN, nN) {
        NN instanceof wN ? this.setBuffer(NN.context.buffer, NN.index, nN) : NN instanceof YN && this.map.set(NN.tree, nN)
      }
      get(NN) {
        return NN instanceof wN ? this.getBuffer(NN.context.buffer, NN.index) : NN instanceof YN ? this.map.get(NN.tree) : void 0
      }
      cursorSet(NN, nN) {
        NN.buffer ? this.setBuffer(NN.buffer.buffer, NN.index, nN) : this.map.set(NN.tree, nN)
      }
      cursorGet(NN) {
        return NN.buffer ? this.getBuffer(NN.buffer.buffer, NN.index) : this.map.get(NN.tree)
      }
    }
    class MN {
      constructor(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = NN, this.to = nN, this.tree = eN, this.offset = tN, this.open = (ON ? 1 : 0) | (VN ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = [new MN(0, NN.length, NN, 0, !1, eN)];
        for (let ON of nN) ON.to > NN.length && tN.push(ON);
        return tN
      }
      static applyChanges(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!nN.length) return NN;
        let tN = [],
          ON = 1,
          VN = NN.length ? NN[0] : null;
        for (let uN = 0, KN = 0, HN = 0;; uN++) {
          let FN = uN < nN.length ? nN[uN] : null,
            fN = FN ? FN.fromA : 1e9;
          if (fN - KN >= eN)
            for (; VN && VN.from < fN;) {
              let nN = VN;
              if (KN >= nN.from || fN <= nN.to || HN) {
                let NN = Math.max(nN.from, KN) - HN,
                  eN = Math.min(nN.to, fN) - HN;
                nN = NN >= eN ? null : new MN(NN, eN, nN.tree, nN.offset + HN, uN > 0, !!FN)
              }
              if (nN && tN.push(nN), VN.to > fN) break;
              VN = ON < NN.length ? NN[ON++] : null
            }
          if (!FN) break;
          KN = FN.toA, HN = FN.toA - FN.toB
        }
        return tN
      }
    }
    class DN {
      startParse(NN, nN, eN) {
        return "string" == typeof NN && (NN = new pN(NN)), eN = eN ? eN.length ? eN.map((NN => new VN(NN.from, NN.to))) : [new VN(0, 0)] : [new VN(0, NN.length)], this.createParse(NN, nN || [], eN)
      }
      parse(NN, nN, eN) {
        let tN = this.startParse(NN, nN, eN);
        for (;;) {
          let NN = tN.advance();
          if (NN) return NN
        }
      }
    }
    class pN {
      constructor(NN) {
        this.string = NN
      }
      get length() {
        return this.string.length
      }
      chunk(NN) {
        return this.string.slice(NN)
      }
      get lineChunks() {
        return !1
      }
      read(NN, nN) {
        return this.string.slice(NN, nN)
      }
    }
    new uN({
      perNode: !0
    })
  },
  57447: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => dN,
      f: () => HN,
      j: () => rN,
      m: () => cN
    });
    var tN = eN(57441);
    let ON = 0;
    class VN {
      constructor(NN, nN, eN, tN) {
        this.name = NN, this.set = nN, this.base = eN, this.modified = tN, this.id = ON++
      }
      toString() {
        let {
          name: NN
        } = this;
        for (let nN of this.modified) nN.name && (NN = `${nN.name}(${NN})`);
        return NN
      }
      static define(NN, nN) {
        let eN = "string" == typeof NN ? NN : "?";
        if (NN instanceof VN && (nN = NN), null === nN || void 0 === nN ? void 0 : nN.base) throw new Error("Can not derive from a modified tag");
        let tN = new VN(eN, [], null, []);
        if (tN.set.push(tN), nN)
          for (let ON of nN.set) tN.set.push(ON);
        return tN
      }
      static defineModifier(NN) {
        let nN = new KN(NN);
        return NN => NN.modified.indexOf(nN) > -1 ? NN : KN.get(NN.base || NN, NN.modified.concat(nN).sort(((NN, nN) => NN.id - nN.id)))
      }
    }
    let uN = 0;
    class KN {
      constructor(NN) {
        this.name = NN, this.instances = [], this.id = uN++
      }
      static get(NN, nN) {
        if (!nN.length) return NN;
        let eN = nN[0].instances.find((eN => {
          return eN.base == NN && (tN = nN, ON = eN.modified, tN.length == ON.length && tN.every(((NN, nN) => NN == ON[nN])));
          var tN, ON
        }));
        if (eN) return eN;
        let tN = [],
          ON = new VN(NN.name, tN, NN, nN);
        for (let VN of nN) VN.instances.push(ON);
        let uN = function(NN) {
          let nN = [
            []
          ];
          for (let eN = 0; eN < NN.length; eN++)
            for (let tN = 0, ON = nN.length; tN < ON; tN++) nN.push(nN[tN].concat(NN[eN]));
          return nN.sort(((NN, nN) => nN.length - NN.length))
        }(nN);
        for (let VN of NN.set)
          if (!VN.modified.length)
            for (let NN of uN) tN.push(KN.get(VN, NN));
        return ON
      }
    }

    function HN(NN) {
      let nN = Object.create(null);
      for (let eN in NN) {
        let tN = NN[eN];
        Array.isArray(tN) || (tN = [tN]);
        for (let NN of eN.split(" "))
          if (NN) {
            let eN = [],
              ON = 2,
              VN = NN;
            for (let nN = 0;;) {
              if ("..." == VN && nN > 0 && nN + 3 == NN.length) {
                ON = 1;
                break
              }
              let tN = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(VN);
              if (!tN) throw new RangeError("Invalid path: " + NN);
              if (eN.push("*" == tN[0] ? "" : '"' == tN[0][0] ? JSON.parse(tN[0]) : tN[0]), nN += tN[0].length, nN == NN.length) break;
              let uN = NN[nN++];
              if (nN == NN.length && "!" == uN) {
                ON = 0;
                break
              }
              if ("/" != uN) throw new RangeError("Invalid path: " + NN);
              VN = NN.slice(nN)
            }
            let uN = eN.length - 1,
              KN = eN[uN];
            if (!KN) throw new RangeError("Invalid path: " + NN);
            let HN = new fN(tN, ON, uN > 0 ? eN.slice(0, uN) : null);
            nN[KN] = HN.sort(nN[KN])
          }
      }
      return FN.add(nN)
    }
    const FN = new tN.i({
      combine(NN, nN) {
        let eN, tN, ON;
        for (; NN || nN;) {
          if (!NN || nN && NN.depth >= nN.depth ? (ON = nN, nN = nN.next) : (ON = NN, NN = NN.next), eN && eN.mode == ON.mode && !ON.context && !eN.context) continue;
          let VN = new fN(ON.tags, ON.mode, ON.context);
          eN ? eN.next = VN : tN = VN, eN = VN
        }
        return tN
      }
    });
    class fN {
      constructor(NN, nN, eN, tN) {
        this.tags = NN, this.mode = nN, this.context = eN, this.next = tN
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(NN) {
        return !NN || NN.depth < this.depth ? (this.next = NN, this) : (NN.next = this.sort(NN.next), NN)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function rN(NN, nN) {
      let eN = Object.create(null);
      for (let VN of NN)
        if (Array.isArray(VN.tag))
          for (let NN of VN.tag) eN[NN.id] = VN.class;
        else eN[VN.tag.id] = VN.class;
      let {
        scope: tN,
        all: ON = null
      } = nN || {};
      return {
        style: NN => {
          let nN = ON;
          for (let tN of NN)
            for (let NN of tN.set) {
              let tN = eN[NN.id];
              if (tN) {
                nN = nN ? nN + " " + tN : tN;
                break
              }
            }
          return nN
        },
        scope: tN
      }
    }

    function dN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : NN.length,
        VN = new LN(tN, Array.isArray(nN) ? nN : [nN], eN);
      VN.highlightRange(NN.cursor(), tN, ON, "", VN.highlighters), VN.flush(ON)
    }
    fN.empty = new fN([], 2, null);
    class LN {
      constructor(NN, nN, eN) {
        this.at = NN, this.highlighters = nN, this.span = eN, this.class = ""
      }
      startSpan(NN, nN) {
        nN != this.class && (this.flush(NN), NN > this.at && (this.at = NN), this.class = nN)
      }
      flush(NN) {
        NN > this.at && this.class && this.span(this.at, NN, this.class)
      }
      highlightRange(NN, nN, eN, ON, VN) {
        let {
          type: uN,
          from: KN,
          to: HN
        } = NN;
        if (KN >= eN || HN <= nN) return;
        uN.isTop && (VN = this.highlighters.filter((NN => !NN.scope || NN.scope(uN))));
        let rN = ON,
          dN = function(NN) {
            let nN = NN.type.prop(FN);
            for (; nN && nN.context && !NN.matchContext(nN.context);) nN = nN.next;
            return nN || null
          }(NN) || fN.empty,
          LN = function(NN, nN) {
            let eN = null;
            for (let tN of NN) {
              let NN = tN.style(nN);
              NN && (eN = eN ? eN + " " + NN : NN)
            }
            return eN
          }(VN, dN.tags);
        if (LN && (rN && (rN += " "), rN += LN, 1 == dN.mode && (ON += (ON ? " " : "") + LN)), this.startSpan(Math.max(nN, KN), rN), dN.opaque) return;
        let BN = NN.tree && NN.tree.prop(tN.i.mounted);
        if (BN && BN.overlay) {
          let tN = NN.node.enter(BN.overlay[0].from + KN, 1),
            uN = this.highlighters.filter((NN => !NN.scope || NN.scope(BN.tree.type))),
            FN = NN.firstChild();
          for (let fN = 0, dN = KN;; fN++) {
            let LN = fN < BN.overlay.length ? BN.overlay[fN] : null,
              jN = LN ? LN.from + KN : HN,
              TN = Math.max(nN, dN),
              hN = Math.min(eN, jN);
            if (TN < hN && FN)
              for (; NN.from < hN && (this.highlightRange(NN, TN, hN, ON, VN), this.startSpan(Math.min(hN, NN.to), rN), !(NN.to >= jN) && NN.nextSibling()););
            if (!LN || jN > eN) break;
            dN = LN.to + KN, dN > nN && (this.highlightRange(tN.cursor(), Math.max(nN, LN.from + KN), Math.min(eN, dN), "", uN), this.startSpan(Math.min(eN, dN), rN))
          }
          FN && NN.parent()
        } else if (NN.firstChild()) {
          BN && (ON = "");
          do {
            if (!(NN.to <= nN)) {
              if (NN.from >= eN) break;
              this.highlightRange(NN, nN, eN, ON, VN), this.startSpan(Math.min(eN, NN.to), rN)
            }
          } while (NN.nextSibling());
          NN.parent()
        }
      }
    }
    const BN = VN.define,
      jN = BN(),
      TN = BN(),
      hN = BN(TN),
      RN = BN(TN),
      XN = BN(),
      YN = BN(XN),
      gN = BN(XN),
      JN = BN(),
      iN = BN(JN),
      wN = BN(),
      ZN = BN(),
      bN = BN(),
      GN = BN(bN),
      sN = BN(),
      cN = {
        comment: jN,
        lineComment: BN(jN),
        blockComment: BN(jN),
        docComment: BN(jN),
        name: TN,
        variableName: BN(TN),
        typeName: hN,
        tagName: BN(hN),
        propertyName: RN,
        attributeName: BN(RN),
        className: BN(TN),
        labelName: BN(TN),
        namespace: BN(TN),
        macroName: BN(TN),
        literal: XN,
        string: YN,
        docString: BN(YN),
        character: BN(YN),
        attributeValue: BN(YN),
        number: gN,
        integer: BN(gN),
        float: BN(gN),
        bool: BN(XN),
        regexp: BN(XN),
        escape: BN(XN),
        color: BN(XN),
        url: BN(XN),
        keyword: wN,
        self: BN(wN),
        null: BN(wN),
        atom: BN(wN),
        unit: BN(wN),
        modifier: BN(wN),
        operatorKeyword: BN(wN),
        controlKeyword: BN(wN),
        definitionKeyword: BN(wN),
        moduleKeyword: BN(wN),
        operator: ZN,
        derefOperator: BN(ZN),
        arithmeticOperator: BN(ZN),
        logicOperator: BN(ZN),
        bitwiseOperator: BN(ZN),
        compareOperator: BN(ZN),
        updateOperator: BN(ZN),
        definitionOperator: BN(ZN),
        typeOperator: BN(ZN),
        controlOperator: BN(ZN),
        punctuation: bN,
        separator: BN(bN),
        bracket: GN,
        angleBracket: BN(GN),
        squareBracket: BN(GN),
        paren: BN(GN),
        brace: BN(GN),
        content: JN,
        heading: iN,
        heading1: BN(iN),
        heading2: BN(iN),
        heading3: BN(iN),
        heading4: BN(iN),
        heading5: BN(iN),
        heading6: BN(iN),
        contentSeparator: BN(JN),
        list: BN(JN),
        quote: BN(JN),
        emphasis: BN(JN),
        strong: BN(JN),
        link: BN(JN),
        monospace: BN(JN),
        strikethrough: BN(JN),
        inserted: BN(),
        deleted: BN(),
        changed: BN(),
        invalid: BN(),
        meta: sN,
        documentMeta: BN(sN),
        annotation: BN(sN),
        processingInstruction: BN(sN),
        definition: VN.defineModifier("definition"),
        constant: VN.defineModifier("constant"),
        function: VN.defineModifier("function"),
        standard: VN.defineModifier("standard"),
        local: VN.defineModifier("local"),
        special: VN.defineModifier("special")
      };
    for (let oN in cN) {
      let NN = cN[oN];
      NN instanceof VN && (NN.name = oN)
    }
    rN([{
      tag: cN.link,
      class: "tok-link"
    }, {
      tag: cN.heading,
      class: "tok-heading"
    }, {
      tag: cN.emphasis,
      class: "tok-emphasis"
    }, {
      tag: cN.strong,
      class: "tok-strong"
    }, {
      tag: cN.keyword,
      class: "tok-keyword"
    }, {
      tag: cN.atom,
      class: "tok-atom"
    }, {
      tag: cN.bool,
      class: "tok-bool"
    }, {
      tag: cN.url,
      class: "tok-url"
    }, {
      tag: cN.labelName,
      class: "tok-labelName"
    }, {
      tag: cN.inserted,
      class: "tok-inserted"
    }, {
      tag: cN.deleted,
      class: "tok-deleted"
    }, {
      tag: cN.literal,
      class: "tok-literal"
    }, {
      tag: cN.string,
      class: "tok-string"
    }, {
      tag: cN.number,
      class: "tok-number"
    }, {
      tag: [cN.regexp, cN.escape, cN.special(cN.string)],
      class: "tok-string2"
    }, {
      tag: cN.variableName,
      class: "tok-variableName"
    }, {
      tag: cN.local(cN.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: cN.definition(cN.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: cN.special(cN.variableName),
      class: "tok-variableName2"
    }, {
      tag: cN.definition(cN.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: cN.typeName,
      class: "tok-typeName"
    }, {
      tag: cN.namespace,
      class: "tok-namespace"
    }, {
      tag: cN.className,
      class: "tok-className"
    }, {
      tag: cN.macroName,
      class: "tok-macroName"
    }, {
      tag: cN.propertyName,
      class: "tok-propertyName"
    }, {
      tag: cN.operator,
      class: "tok-operator"
    }, {
      tag: cN.comment,
      class: "tok-comment"
    }, {
      tag: cN.meta,
      class: "tok-meta"
    }, {
      tag: cN.invalid,
      class: "tok-invalid"
    }, {
      tag: cN.punctuation,
      class: "tok-punctuation"
    }])
  },
  57457: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN.k,
      e: () => uN.y,
      g: () => uN.L,
      i: () => uN.O,
      j: () => KN.p,
      l: () => be,
      n: () => KN.N,
      q: () => KN.mb
    });
    var tN = eN(1700),
      ON = eN(1693),
      VN = eN(77),
      uN = eN(57415),
      KN = eN(57419),
      HN = eN(57439),
      FN = eN(57441);

    function fN(NN, nN) {
      return eN => {
        let {
          state: tN,
          dispatch: ON
        } = eN;
        if (tN.readOnly) return !1;
        let VN = NN(nN, tN);
        return !!VN && (ON(tN.update(VN)), !0)
      }
    }
    const rN = fN(hN, 0),
      dN = fN(TN, 0),
      LN = fN(((NN, nN) => TN(NN, nN, function(NN) {
        let nN = [];
        for (let eN of NN.selection.bT) {
          let tN = NN.doc.lineAt(eN.from),
            ON = eN.to <= tN.to ? tN : NN.doc.lineAt(eN.to);
          ON.from > tN.from && ON.from == eN.to && (ON = eN.to == tN.to + 1 ? tN : NN.doc.lineAt(eN.to - 1));
          let VN = nN.length - 1;
          VN >= 0 && nN[VN].to > tN.from ? nN[VN].to = ON.to : nN.push({
            from: tN.from + /^\s*/.exec(tN.text)[0].length,
            to: ON.to
          })
        }
        return nN
      }(nN))), 0);

    function BN(NN, nN) {
      let eN = NN.languageDataAt("commentTokens", nN, 1);
      return eN.length ? eN[0] : {}
    }
    const jN = 50;

    function TN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nN.selection.bT,
        tN = eN.map((NN => BN(nN, NN.from).block));
      if (!tN.every((NN => NN))) return null;
      let ON = eN.map(((NN, eN) => function(NN, nN, eN, tN) {
        let ON, VN, {
            open: uN,
            close: KN
          } = nN,
          HN = NN.sliceDoc(eN - jN, eN),
          FN = NN.sliceDoc(tN, tN + jN),
          fN = /\s*$/.exec(HN)[0].length,
          rN = /^\s*/.exec(FN)[0].length,
          dN = HN.length - fN;
        if (HN.slice(dN - uN.length, dN) == uN && FN.slice(rN, rN + KN.length) == KN) return {
          open: {
            pos: eN - fN,
            margin: fN && 1
          },
          close: {
            pos: tN + rN,
            margin: rN && 1
          }
        };
        tN - eN <= 2 * jN ? ON = VN = NN.sliceDoc(eN, tN) : (ON = NN.sliceDoc(eN, eN + jN), VN = NN.sliceDoc(tN - jN, tN));
        let LN = /^\s*/.exec(ON)[0].length,
          BN = /\s*$/.exec(VN)[0].length,
          TN = VN.length - BN - KN.length;
        return ON.slice(LN, LN + uN.length) == uN && VN.slice(TN, TN + KN.length) == KN ? {
          open: {
            pos: eN + LN + uN.length,
            margin: /\s/.test(ON.charAt(LN + uN.length)) ? 1 : 0
          },
          close: {
            pos: tN - BN - KN.length,
            margin: /\s/.test(VN.charAt(TN - 1)) ? 1 : 0
          }
        } : null
      }(nN, tN[eN], NN.from, NN.to)));
      if (2 != NN && !ON.every((NN => NN))) return {
        changes: nN.changes(eN.map(((NN, nN) => ON[nN] ? [] : [{
          from: NN.from,
          insert: tN[nN].open + " "
        }, {
          from: NN.to,
          insert: " " + tN[nN].close
        }])))
      };
      if (1 != NN && ON.some((NN => NN))) {
        let NN = [];
        for (let nN, eN = 0; eN < ON.length; eN++)
          if (nN = ON[eN]) {
            let ON = tN[eN],
              {
                open: VN,
                close: uN
              } = nN;
            NN.push({
              from: VN.pos - ON.open.length,
              to: VN.pos + VN.margin
            }, {
              from: uN.pos - uN.margin,
              to: uN.pos + ON.close.length
            })
          } return {
          changes: NN
        }
      }
      return null
    }

    function hN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nN.selection.bT,
        tN = [],
        ON = -1;
      NN: for (let {
          from: VN,
          to: uN
        }
        of eN) {
        let NN, eN = tN.length,
          KN = 1e9;
        for (let HN = VN; HN <= uN;) {
          let eN = nN.doc.lineAt(HN);
          if (void 0 == NN && (NN = BN(nN, eN.from).line, !NN)) continue NN;
          if (eN.from > ON && (VN == uN || uN > eN.from)) {
            ON = eN.from;
            let nN = /^\s*/.exec(eN.text)[0].length,
              VN = nN == eN.length,
              uN = eN.text.slice(nN, nN + NN.length) == NN ? nN : -1;
            nN < eN.text.length && nN < KN && (KN = nN), tN.push({
              line: eN,
              comment: uN,
              token: NN,
              indent: nN,
              empty: VN,
              single: !1
            })
          }
          HN = eN.to + 1
        }
        if (KN < 1e9)
          for (let nN = eN; nN < tN.length; nN++) tN[nN].indent < tN[nN].line.text.length && (tN[nN].indent = KN);
        tN.length == eN + 1 && (tN[eN].single = !0)
      }
      if (2 != NN && tN.some((NN => NN.comment < 0 && (!NN.empty || NN.single)))) {
        let NN = [];
        for (let {
            line: nN,
            token: ON,
            indent: VN,
            empty: uN,
            single: KN
          }
          of tN) !KN && uN || NN.push({
          from: nN.from + VN,
          insert: ON + " "
        });
        let eN = nN.changes(NN);
        return {
          changes: eN,
          selection: nN.selection.map(eN, 1)
        }
      }
      if (1 != NN && tN.some((NN => NN.comment >= 0))) {
        let NN = [];
        for (let {
            line: nN,
            comment: eN,
            token: ON
          }
          of tN)
          if (eN >= 0) {
            let tN = nN.from + eN,
              VN = tN + ON.length;
            " " == nN.text[VN - nN.from] && VN++, NN.push({
              from: tN,
              to: VN
            })
          } return {
          changes: NN
        }
      }
      return null
    }
    const RN = uN.c.define(),
      XN = uN.c.define(),
      YN = uN.r.define(),
      gN = uN.r.define({
        combine: NN => (0, uN.bb)(NN, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (NN, nN) => nN
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (NN, nN) => (eN, tN) => NN(eN, tN) || nN(eN, tN)
        })
      }),
      JN = uN.O.define({
        create: () => SN.empty,
        update(NN, nN) {
          let eN = nN.state.facet(gN),
            tN = nN.annotation(RN);
          if (tN) {
            let ON = sN.fromTransaction(nN, tN.selection),
              VN = tN.side,
              uN = 0 == VN ? NN.undone : NN.done;
            return uN = ON ? cN(uN, uN.length, eN.minDepth, ON) : MN(uN, nN.startState.selection), new SN(0 == VN ? tN.rest : uN, 0 == VN ? uN : tN.rest)
          }
          let ON = nN.annotation(XN);
          if ("full" != ON && "before" != ON || (NN = NN.isolate()), !1 === nN.annotation(uN.S.addToHistory)) return nN.changes.empty ? NN : NN.addMapping(nN.changes.desc);
          let VN = sN.fromTransaction(nN),
            KN = nN.annotation(uN.S.time),
            HN = nN.annotation(uN.S.userEvent);
          return VN ? NN = NN.addChanges(VN, KN, HN, eN, nN) : nN.selection && (NN = NN.addSelection(nN.startState.selection, KN, HN, eN.newGroupDelay)), "full" != ON && "after" != ON || (NN = NN.isolate()), NN
        },
        toJSON: NN => ({
          done: NN.done.map((NN => NN.toJSON())),
          undone: NN.undone.map((NN => NN.toJSON()))
        }),
        fromJSON: NN => new SN(NN.done.map(sN.fromJSON), NN.undone.map(sN.fromJSON))
      });

    function iN(NN, nN) {
      return function(eN) {
        let {
          state: tN,
          dispatch: ON
        } = eN;
        if (!nN && tN.readOnly) return !1;
        let VN = tN.field(JN, !1);
        if (!VN) return !1;
        let uN = VN.pop(NN, tN, nN);
        return !!uN && (ON(uN), !0)
      }
    }
    const wN = iN(0, !1),
      ZN = iN(1, !1),
      bN = iN(0, !0),
      GN = iN(1, !0);
    class sN {
      constructor(NN, nN, eN, tN, ON) {
        this.changes = NN, this.effects = nN, this.mapped = eN, this.startSelection = tN, this.selectionsAfter = ON
      }
      setSelAfter(NN) {
        return new sN(this.changes, this.effects, this.mapped, this.startSelection, NN)
      }
      toJSON() {
        var NN, nN, eN;
        return {
          changes: null === (NN = this.changes) || void 0 === NN ? void 0 : NN.toJSON(),
          mapped: null === (nN = this.mapped) || void 0 === nN ? void 0 : nN.toJSON(),
          startSelection: null === (eN = this.startSelection) || void 0 === eN ? void 0 : eN.toJSON(),
          selectionsAfter: this.selectionsAfter.map((NN => NN.toJSON()))
        }
      }
      static fromJSON(NN) {
        return new sN(NN.changes && uN.ChangeSet.fromJSON(NN.changes), [], NN.mapped && uN.g.fromJSON(NN.mapped), NN.startSelection && uN.o.fromJSON(NN.startSelection), NN.selectionsAfter.map(uN.o.fromJSON))
      }
      static fromTransaction(NN, nN) {
        let eN = yN;
        for (let tN of NN.startState.facet(YN)) {
          let nN = tN(NN);
          nN.length && (eN = eN.concat(nN))
        }
        return !eN.length && NN.changes.empty ? null : new sN(NN.changes.invert(NN.startState.doc), eN, void 0, nN || NN.startState.selection, yN)
      }
      static selection(NN) {
        return new sN(void 0, yN, void 0, void 0, NN)
      }
    }

    function cN(NN, nN, eN, tN) {
      let ON = nN + 1 > eN + 20 ? nN - eN - 1 : 0,
        VN = NN.slice(ON, nN);
      return VN.push(tN), VN
    }

    function oN(NN, nN) {
      return NN.length ? nN.length ? NN.concat(nN) : NN : nN
    }
    const yN = [],
      CN = 200;

    function MN(NN, nN) {
      if (NN.length) {
        let eN = NN[NN.length - 1],
          tN = eN.selectionsAfter.slice(Math.max(0, eN.selectionsAfter.length - CN));
        return tN.length && tN[tN.length - 1].eq(nN) ? NN : (tN.push(nN), cN(NN, NN.length - 1, 1e9, eN.setSelAfter(tN)))
      }
      return [sN.selection([nN])]
    }

    function DN(NN) {
      let nN = NN[NN.length - 1],
        eN = NN.slice();
      return eN[NN.length - 1] = nN.setSelAfter(nN.selectionsAfter.slice(0, nN.selectionsAfter.length - 1)), eN
    }

    function pN(NN, nN) {
      if (!NN.length) return NN;
      let eN = NN.length,
        tN = yN;
      for (; eN;) {
        let ON = vN(NN[eN - 1], nN, tN);
        if (ON.changes && !ON.changes.empty || ON.effects.length) {
          let nN = NN.slice(0, eN);
          return nN[eN - 1] = ON, nN
        }
        nN = ON.mapped, eN--, tN = ON.selectionsAfter
      }
      return tN.length ? [sN.selection(tN)] : yN
    }

    function vN(NN, nN, eN) {
      let tN = oN(NN.selectionsAfter.length ? NN.selectionsAfter.map((NN => NN.map(nN))) : yN, eN);
      if (!NN.changes) return sN.selection(tN);
      let ON = NN.changes.map(nN),
        VN = nN.mapDesc(NN.changes, !0),
        KN = NN.mapped ? NN.mapped.composeDesc(VN) : VN;
      return new sN(ON, uN.L.mapEffects(NN.effects, nN), KN, NN.startSelection.map(VN), tN)
    }
    const IN = /^(input\.type|delete)($|\.)/;
    class SN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = NN, this.undone = nN, this.prevTime = eN, this.prevUserEvent = tN
      }
      isolate() {
        return this.prevTime ? new SN(this.done, this.undone) : this
      }
      addChanges(NN, nN, eN, tN, ON) {
        let VN = this.done,
          KN = VN[VN.length - 1];
        return VN = KN && KN.changes && !KN.changes.empty && NN.changes && (!eN || IN.test(eN)) && (!KN.selectionsAfter.length && nN - this.prevTime < tN.newGroupDelay && tN.joinToEvent(ON, function(NN, nN) {
          let eN = [],
            tN = !1;
          return NN.iterChangedRanges(((NN, nN) => eN.push(NN, nN))), nN.iterChangedRanges(((NN, nN, ON, VN) => {
            for (let uN = 0; uN < eN.length;) {
              let NN = eN[uN++],
                nN = eN[uN++];
              VN >= NN && ON <= nN && (tN = !0)
            }
          })), tN
        }(KN.changes, NN.changes)) || "input.type.compose" == eN) ? cN(VN, VN.length - 1, tN.minDepth, new sN(NN.changes.compose(KN.changes), oN(uN.L.mapEffects(NN.effects, KN.changes), KN.effects), KN.mapped, KN.startSelection, yN)) : cN(VN, VN.length, tN.minDepth, NN), new SN(VN, yN, nN, eN)
      }
      addSelection(NN, nN, eN, tN) {
        let ON = this.done.length ? this.done[this.done.length - 1].selectionsAfter : yN;
        return ON.length > 0 && nN - this.prevTime < tN && eN == this.prevUserEvent && eN && /^select($|\.)/.test(eN) && (VN = ON[ON.length - 1], uN = NN, VN.bT.length == uN.bT.length && 0 === VN.bT.filter(((NN, nN) => NN.empty != uN.bT[nN].empty)).length) ? this : new SN(MN(this.done, NN), this.undone, nN, eN);
        var VN, uN
      }
      addMapping(NN) {
        return new SN(pN(this.done, NN), pN(this.undone, NN), this.prevTime, this.prevUserEvent)
      }
      pop(NN, nN, eN) {
        let tN = 0 == NN ? this.done : this.undone;
        if (0 == tN.length) return null;
        let ON = tN[tN.length - 1],
          VN = ON.selectionsAfter[0] || (ON.startSelection ? ON.startSelection.map(ON.changes.invertedDesc, 1) : nN.selection);
        if (eN && ON.selectionsAfter.length) return nN.update({
          selection: ON.selectionsAfter[ON.selectionsAfter.length - 1],
          annotations: RN.of({
            side: NN,
            rest: DN(tN),
            selection: VN
          }),
          userEvent: 0 == NN ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (ON.changes) {
          let eN = 1 == tN.length ? yN : tN.slice(0, tN.length - 1);
          return ON.mapped && (eN = pN(eN, ON.mapped)), nN.update({
            changes: ON.changes,
            selection: ON.startSelection,
            effects: ON.effects,
            annotations: RN.of({
              side: NN,
              rest: eN,
              selection: VN
            }),
            filter: !1,
            userEvent: 0 == NN ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    SN.empty = new SN(yN, yN);
    const kN = [{
      key: "Mod-z",
      run: wN,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: ZN,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: ZN,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: bN,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: GN,
      preventDefault: !0
    }];

    function UN(NN, nN) {
      return uN.o.create(NN.bT.map(nN), NN.mainIndex)
    }

    function QN(NN, nN) {
      return NN.update({
        selection: nN,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function lN(NN, nN) {
      let {
        state: eN,
        dispatch: tN
      } = NN, ON = UN(eN.selection, nN);
      return !ON.eq(eN.selection, !0) && (tN(QN(eN, ON)), !0)
    }

    function xN(NN, nN) {
      return uN.o.cursor(nN ? NN.to : NN.from)
    }

    function aN(NN, nN) {
      return lN(NN, (eN => eN.empty ? NN.moveByChar(eN, nN) : xN(eN, nN)))
    }

    function PN(NN) {
      return NN.textDirectionAt(NN.state.selection.main.head) == KN.g.LTR
    }
    const EN = NN => aN(NN, !PN(NN)),
      mN = NN => aN(NN, PN(NN));

    function WN(NN, nN) {
      return lN(NN, (eN => eN.empty ? NN.moveByGroup(eN, nN) : xN(eN, nN)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function zN(NN, nN, eN) {
      if (nN.type.prop(eN)) return !0;
      let tN = nN.to - nN.from;
      return tN && (tN > 2 || /[^\s,.;:]/.test(NN.sliceDoc(nN.from, nN.to))) || nN.firstChild
    }

    function qN(NN, nN, eN) {
      let tN, ON, VN = (0, HN.qb)(NN).resolveInner(nN.head),
        KN = eN ? FN.i.closedBy : FN.i.openedBy;
      for (let uN = nN.head;;) {
        let nN = eN ? VN.childAfter(uN) : VN.childBefore(uN);
        if (!nN) break;
        zN(NN, nN, KN) ? VN = nN : uN = eN ? nN.to : nN.from
      }
      return ON = VN.type.prop(KN) && (tN = eN ? (0, HN.ib)(NN, VN.from, 1) : (0, HN.ib)(NN, VN.to, -1)) && tN.matched ? eN ? tN.end.to : tN.end.from : eN ? VN.to : VN.from, uN.o.cursor(ON, eN ? -1 : 1)
    }

    function AN(NN, nN) {
      return lN(NN, (eN => {
        if (!eN.empty) return xN(eN, nN);
        let tN = NN.moveVertically(eN, nN);
        return tN.head != eN.head ? tN : NN.moveToLineBoundary(eN, nN)
      }))
    }
    const Nn = NN => AN(NN, !1),
      nn = NN => AN(NN, !0);

    function en(NN) {
      let nN, eN = NN.scrollDOM.clientHeight < NN.scrollDOM.scrollHeight - 2,
        tN = 0,
        ON = 0;
      if (eN) {
        for (let nN of NN.state.facet(KN.k.scrollMargins)) {
          let eN = nN(NN);
          (null === eN || void 0 === eN ? void 0 : eN.top) && (tN = Math.max(null === eN || void 0 === eN ? void 0 : eN.top, tN)), (null === eN || void 0 === eN ? void 0 : eN.bottom) && (ON = Math.max(null === eN || void 0 === eN ? void 0 : eN.bottom, ON))
        }
        nN = NN.scrollDOM.clientHeight - tN - ON
      } else nN = (NN.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: tN,
        marginBottom: ON,
        selfScroll: eN,
        height: Math.max(NN.defaultLineHeight, nN - 5)
      }
    }

    function tn(NN, nN) {
      let eN, tN = en(NN),
        {
          state: ON
        } = NN,
        VN = UN(ON.selection, (eN => eN.empty ? NN.moveVertically(eN, nN, tN.height) : xN(eN, nN)));
      if (VN.eq(ON.selection)) return !1;
      if (tN.selfScroll) {
        let nN = NN.coordsAtPos(ON.selection.main.head),
          uN = NN.scrollDOM.getBoundingClientRect(),
          HN = uN.top + tN.marginTop,
          FN = uN.bottom - tN.marginBottom;
        nN && nN.top > HN && nN.bottom < FN && (eN = KN.k.scrollIntoView(VN.main.head, {
          y: "start",
          yMargin: nN.top - HN
        }))
      }
      return NN.dispatch(QN(ON, VN), {
        effects: eN
      }), !0
    }
    const On = NN => tn(NN, !1),
      Vn = NN => tn(NN, !0);

    function un(NN, nN, eN) {
      let tN = NN.lineBlockAt(nN.head),
        ON = NN.moveToLineBoundary(nN, eN);
      if (ON.head == nN.head && ON.head != (eN ? tN.to : tN.from) && (ON = NN.moveToLineBoundary(nN, eN, !1)), !eN && ON.head == tN.from && tN.length) {
        let eN = /^\s*/.exec(NN.state.sliceDoc(tN.from, Math.min(tN.from + 100, tN.to)))[0].length;
        eN && nN.head != tN.from + eN && (ON = uN.o.cursor(tN.from + eN))
      }
      return ON
    }

    function Kn(NN, nN, eN) {
      let tN = !1,
        ON = UN(NN.selection, (nN => {
          let ON = (0, HN.ib)(NN, nN.head, -1) || (0, HN.ib)(NN, nN.head, 1) || nN.head > 0 && (0, HN.ib)(NN, nN.head - 1, 1) || nN.head < NN.doc.length && (0, HN.ib)(NN, nN.head + 1, -1);
          if (!ON || !ON.end) return nN;
          tN = !0;
          let VN = ON.start.from == nN.head ? ON.end.to : ON.end.from;
          return eN ? uN.o.range(nN.anchor, VN) : uN.o.cursor(VN)
        }));
      return !!tN && (nN(QN(NN, ON)), !0)
    }

    function Hn(NN, nN) {
      let eN = UN(NN.state.selection, (NN => {
        let eN = nN(NN);
        return uN.o.range(NN.anchor, eN.head, eN.goalColumn, eN.bidiLevel || void 0, eN.assoc)
      }));
      return !eN.eq(NN.state.selection) && (NN.dispatch(QN(NN.state, eN)), !0)
    }

    function Fn(NN, nN) {
      return Hn(NN, (eN => NN.moveByChar(eN, nN)))
    }
    const fn = NN => Fn(NN, !PN(NN)),
      rn = NN => Fn(NN, PN(NN));

    function dn(NN, nN) {
      return Hn(NN, (eN => NN.moveByGroup(eN, nN)))
    }

    function Ln(NN, nN) {
      return Hn(NN, (eN => NN.moveVertically(eN, nN)))
    }
    const Bn = NN => Ln(NN, !1),
      jn = NN => Ln(NN, !0);

    function Tn(NN, nN) {
      return Hn(NN, (eN => NN.moveVertically(eN, nN, en(NN).height)))
    }
    const hn = NN => Tn(NN, !1),
      Rn = NN => Tn(NN, !0),
      Xn = NN => {
        let {
          state: nN,
          dispatch: eN
        } = NN;
        return eN(QN(nN, {
          anchor: 0
        })), !0
      },
      Yn = NN => {
        let {
          state: nN,
          dispatch: eN
        } = NN;
        return eN(QN(nN, {
          anchor: nN.doc.length
        })), !0
      },
      gn = NN => {
        let {
          state: nN,
          dispatch: eN
        } = NN;
        return eN(QN(nN, {
          anchor: nN.selection.main.anchor,
          head: 0
        })), !0
      },
      Jn = NN => {
        let {
          state: nN,
          dispatch: eN
        } = NN;
        return eN(QN(nN, {
          anchor: nN.selection.main.anchor,
          head: nN.doc.length
        })), !0
      };

    function wn(NN, nN) {
      let {
        state: eN
      } = NN, tN = eN.selection, ON = eN.selection.bT.slice();
      for (let VN of eN.selection.bT) {
        let tN = eN.doc.lineAt(VN.head);
        if (nN ? tN.to < NN.state.doc.length : tN.from > 0)
          for (let eN = VN;;) {
            let VN = NN.moveVertically(eN, nN);
            if (VN.head < tN.from || VN.head > tN.to) {
              ON.some((NN => NN.head == VN.head)) || ON.push(VN);
              break
            }
            if (VN.head == eN.head) break;
            eN = VN
          }
      }
      return ON.length != tN.bT.length && (NN.dispatch(QN(eN, uN.o.create(ON, ON.length - 1))), !0)
    }

    function Zn(NN, nN) {
      if (NN.state.readOnly) return !1;
      let eN = "delete.selection",
        {
          state: tN
        } = NN,
        ON = tN.changeByRange((tN => {
          let {
            from: ON,
            to: VN
          } = tN;
          if (ON == VN) {
            let uN = nN(tN);
            uN < ON ? (eN = "delete.backward", uN = bn(NN, uN, !1)) : uN > ON && (eN = "delete.forward", uN = bn(NN, uN, !0)), ON = Math.min(ON, uN), VN = Math.max(VN, uN)
          } else ON = bn(NN, ON, !1), VN = bn(NN, VN, !0);
          return ON == VN ? {
            range: tN
          } : {
            changes: {
              from: ON,
              to: VN
            },
            range: uN.o.cursor(ON, ON < tN.head ? -1 : 1)
          }
        }));
      return !ON.changes.empty && (NN.dispatch(tN.update(ON, {
        scrollIntoView: !0,
        userEvent: eN,
        effects: "delete.selection" == eN ? KN.k.announce.of(tN.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function bn(NN, nN, eN) {
      if (NN instanceof KN.k)
        for (let tN of NN.state.facet(KN.k.atomicRanges).map((nN => nN(NN)))) tN.between(nN, nN, ((NN, tN) => {
          NN < nN && tN > nN && (nN = eN ? tN : NN)
        }));
      return nN
    }
    const Gn = (NN, nN, eN) => Zn(NN, (tN => {
        let ON, VN, KN = tN.from,
          {
            state: FN
          } = NN,
          fN = FN.doc.lineAt(KN);
        if (eN && !nN && KN > fN.from && KN < fN.from + 200 && !/[^ \t]/.test(ON = fN.text.slice(0, KN - fN.from))) {
          if ("\t" == ON[ON.length - 1]) return KN - 1;
          let NN = (0, uN.cb)(ON, FN.tabSize) % (0, HN.X)(FN) || (0, HN.X)(FN);
          for (let nN = 0; nN < NN && " " == ON[ON.length - 1 - nN]; nN++) KN--;
          VN = KN
        } else VN = (0, uN.fb)(fN.text, KN - fN.from, nN, nN) + fN.from, VN == KN && fN.number != (nN ? FN.doc.lines : 1) ? VN += nN ? 1 : -1 : !nN && /[\ufe00-\ufe0f]/.test(fN.text.slice(VN - fN.from, KN - fN.from)) && (VN = (0, uN.fb)(fN.text, VN - fN.from, !1, !1) + fN.from);
        return VN
      })),
      sn = NN => Gn(NN, !1, !0),
      cn = NN => Gn(NN, !0, !1),
      yn = (NN, nN) => Zn(NN, (eN => {
        let tN = eN.head,
          {
            state: ON
          } = NN,
          VN = ON.doc.lineAt(tN),
          KN = ON.charCategorizer(tN);
        for (let NN = null;;) {
          if (tN == (nN ? VN.to : VN.from)) {
            tN == eN.head && VN.number != (nN ? ON.doc.lines : 1) && (tN += nN ? 1 : -1);
            break
          }
          let HN = (0, uN.fb)(VN.text, tN - VN.from, nN) + VN.from,
            FN = VN.text.slice(Math.min(tN, HN) - VN.from, Math.max(tN, HN) - VN.from),
            fN = KN(FN);
          if (null != NN && fN != NN) break;
          " " == FN && tN == eN.head || (NN = fN), tN = HN
        }
        return tN
      })),
      Cn = NN => yn(NN, !1);

    function Mn(NN) {
      let nN = [],
        eN = -1;
      for (let tN of NN.selection.bT) {
        let ON = NN.doc.lineAt(tN.from),
          VN = NN.doc.lineAt(tN.to);
        if (tN.empty || tN.to != VN.from || (VN = NN.doc.lineAt(tN.to - 1)), eN >= ON.number) {
          let NN = nN[nN.length - 1];
          NN.to = VN.to, NN.bT.push(tN)
        } else nN.push({
          from: ON.from,
          to: VN.to,
          bT: [tN]
        });
        eN = VN.number + 1
      }
      return nN
    }

    function Dn(NN, nN, eN) {
      if (NN.readOnly) return !1;
      let tN = [],
        ON = [];
      for (let VN of Mn(NN)) {
        if (eN ? VN.to == NN.doc.length : 0 == VN.from) continue;
        let nN = NN.doc.lineAt(eN ? VN.to + 1 : VN.from - 1),
          KN = nN.length + 1;
        if (eN) {
          tN.push({
            from: VN.to,
            to: nN.to
          }, {
            from: VN.from,
            insert: nN.text + NN.lineBreak
          });
          for (let nN of VN.bT) ON.push(uN.o.range(Math.min(NN.doc.length, nN.anchor + KN), Math.min(NN.doc.length, nN.head + KN)))
        } else {
          tN.push({
            from: nN.from,
            to: VN.from
          }, {
            from: VN.to,
            insert: NN.lineBreak + nN.text
          });
          for (let NN of VN.bT) ON.push(uN.o.range(NN.anchor - KN, NN.head - KN))
        }
      }
      return !!tN.length && (nN(NN.update({
        changes: tN,
        scrollIntoView: !0,
        selection: uN.o.create(ON, NN.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function pn(NN, nN, eN) {
      if (NN.readOnly) return !1;
      let tN = [];
      for (let VN of Mn(NN)) eN ? tN.push({
        from: VN.from,
        insert: NN.doc.slice(VN.from, VN.to) + NN.lineBreak
      }) : tN.push({
        from: VN.to,
        insert: NN.lineBreak + NN.doc.slice(VN.from, VN.to)
      });
      let ON = NN.changes(tN);
      return nN(NN.update({
        changes: ON,
        selection: NN.selection.map(ON, eN ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const vn = In(!1);

    function In(NN) {
      return nN => {
        let {
          state: eN,
          dispatch: tN
        } = nN;
        if (eN.readOnly) return !1;
        let ON = eN.changeByRange((nN => {
          let {
            from: tN,
            to: ON
          } = nN, VN = eN.doc.lineAt(tN), KN = !NN && tN == ON && function(NN, nN) {
            if (/\(\)|\[\]|\{\}/.test(NN.sliceDoc(nN - 1, nN + 1))) return {
              from: nN,
              to: nN
            };
            let eN, tN = (0, HN.qb)(NN).resolveInner(nN),
              ON = tN.childBefore(nN),
              VN = tN.childAfter(nN);
            return ON && VN && ON.to <= nN && VN.from >= nN && (eN = ON.type.prop(FN.i.closedBy)) && eN.indexOf(VN.name) > -1 && NN.doc.lineAt(ON.to).from == NN.doc.lineAt(VN.from).from && !/\S/.test(NN.sliceDoc(ON.to, VN.from)) ? {
              from: ON.to,
              to: VN.from
            } : null
          }(eN, tN);
          NN && (tN = ON = (ON <= VN.to ? VN : eN.doc.lineAt(ON)).to);
          let fN = new HN.h(eN, {
              simulateBreak: tN,
              simulateDoubleBreak: !!KN
            }),
            rN = (0, HN.Z)(fN, tN);
          for (null == rN && (rN = (0, uN.cb)(/^\s*/.exec(eN.doc.lineAt(tN).text)[0], eN.tabSize)); ON < VN.to && /\s/.test(VN.text[ON - VN.from]);) ON++;
          KN ? ({
            from: tN,
            to: ON
          } = KN) : tN > VN.from && tN < VN.from + 100 && !/\S/.test(VN.text.slice(0, tN)) && (tN = VN.from);
          let dN = ["", (0, HN.db)(eN, rN)];
          return KN && dN.push((0, HN.db)(eN, fN.lineIndent(VN.from, -1))), {
            changes: {
              from: tN,
              to: ON,
              insert: uN.Q.of(dN)
            },
            range: uN.o.cursor(tN + 1 + dN[1].length)
          }
        }));
        return tN(eN.update(ON, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function Sn(NN, nN) {
      let eN = -1;
      return NN.changeByRange((tN => {
        let ON = [];
        for (let uN = tN.from; uN <= tN.to;) {
          let VN = NN.doc.lineAt(uN);
          VN.number > eN && (tN.empty || tN.to > VN.from) && (nN(VN, ON, tN), eN = VN.number), uN = VN.to + 1
        }
        let VN = NN.changes(ON);
        return {
          changes: ON,
          range: uN.o.range(VN.mapPos(tN.anchor, 1), VN.mapPos(tN.head, 1))
        }
      }))
    }
    const kn = NN => {
        let {
          state: nN,
          dispatch: eN
        } = NN;
        return !nN.readOnly && (eN(nN.update(Sn(nN, ((NN, eN) => {
          eN.push({
            from: NN.from,
            insert: nN.facet(HN.eb)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      Un = NN => {
        let {
          state: nN,
          dispatch: eN
        } = NN;
        return !nN.readOnly && (eN(nN.update(Sn(nN, ((NN, eN) => {
          let tN = /^\s*/.exec(NN.text)[0];
          if (!tN) return;
          let ON = (0, uN.cb)(tN, nN.tabSize),
            VN = 0,
            KN = (0, HN.db)(nN, Math.max(0, ON - (0, HN.X)(nN)));
          for (; VN < tN.length && VN < KN.length && tN.charCodeAt(VN) == KN.charCodeAt(VN);) VN++;
          eN.push({
            from: NN.from + VN,
            to: NN.from + tN.length,
            insert: KN.slice(VN)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      Qn = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: NN => lN(NN, (nN => qN(NN.state, nN, !PN(NN)))),
        shift: NN => Hn(NN, (nN => qN(NN.state, nN, !PN(NN))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: NN => lN(NN, (nN => qN(NN.state, nN, PN(NN)))),
        shift: NN => Hn(NN, (nN => qN(NN.state, nN, PN(NN))))
      }, {
        key: "Alt-ArrowUp",
        run: NN => {
          let {
            state: nN,
            dispatch: eN
          } = NN;
          return Dn(nN, eN, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: NN => {
          let {
            state: nN,
            dispatch: eN
          } = NN;
          return pn(nN, eN, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: NN => {
          let {
            state: nN,
            dispatch: eN
          } = NN;
          return Dn(nN, eN, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: NN => {
          let {
            state: nN,
            dispatch: eN
          } = NN;
          return pn(nN, eN, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: NN => wn(NN, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: NN => wn(NN, !0)
      }, {
        key: "Escape",
        run: NN => {
          let {
            state: nN,
            dispatch: eN
          } = NN, tN = nN.selection, ON = null;
          return tN.bT.length > 1 ? ON = uN.o.create([tN.main]) : tN.main.empty || (ON = uN.o.create([uN.o.cursor(tN.main.head)])), !!ON && (eN(QN(nN, ON)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: In(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: NN => {
          let {
            state: nN,
            dispatch: eN
          } = NN, tN = Mn(nN).map((NN => {
            let {
              from: eN,
              to: tN
            } = NN;
            return uN.o.range(eN, Math.min(tN + 1, nN.doc.length))
          }));
          return eN(nN.update({
            selection: uN.o.create(tN),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: NN => {
          let {
            state: nN,
            dispatch: eN
          } = NN, tN = UN(nN.selection, (NN => {
            let eN = (0, HN.qb)(nN),
              tN = eN.resolveStack(NN.from, 1);
            if (NN.empty) {
              let nN = eN.resolveStack(NN.from, -1);
              nN.node.from >= tN.node.from && nN.node.to <= tN.node.to && (tN = nN)
            }
            for (let nN = tN; nN; nN = nN.next) {
              let {
                node: eN
              } = nN;
              if ((eN.from < NN.from && eN.to >= NN.to || eN.to > NN.to && eN.from <= NN.from) && nN.next) return uN.o.range(eN.to, eN.from)
            }
            return NN
          }));
          return !tN.eq(nN.selection) && (eN(QN(nN, tN)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: Un
      }, {
        key: "Mod-]",
        run: kn
      }, {
        key: "Mod-Alt-\\",
        run: NN => {
          let {
            state: nN,
            dispatch: eN
          } = NN;
          if (nN.readOnly) return !1;
          let tN = Object.create(null),
            ON = new HN.h(nN, {
              overrideIndentation: NN => {
                let nN = tN[NN];
                return null == nN ? -1 : nN
              }
            }),
            VN = Sn(nN, ((NN, eN, VN) => {
              let uN = (0, HN.Z)(ON, NN.from);
              if (null == uN) return;
              /\S/.test(NN.text) || (uN = 0);
              let KN = /^\s*/.exec(NN.text)[0],
                FN = (0, HN.db)(nN, uN);
              (KN != FN || VN.from < NN.from + KN.length) && (tN[NN.from] = uN, eN.push({
                from: NN.from,
                to: NN.from + KN.length,
                insert: FN
              }))
            }));
          return VN.changes.empty || eN(nN.update(VN, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: NN => {
          if (NN.state.readOnly) return !1;
          let {
            state: nN
          } = NN, eN = nN.changes(Mn(nN).map((NN => {
            let {
              from: eN,
              to: tN
            } = NN;
            return eN > 0 ? eN-- : tN < nN.doc.length && tN++, {
              from: eN,
              to: tN
            }
          }))), tN = UN(nN.selection, (nN => {
            let eN;
            if (NN.lineWrapping) {
              let tN = NN.lineBlockAt(nN.head),
                ON = NN.coordsAtPos(nN.head, nN.assoc || 1);
              ON && (eN = tN.bottom + NN.documentTop - ON.bottom + NN.defaultLineHeight / 2)
            }
            return NN.moveVertically(nN, !0, eN)
          })).map(eN);
          return NN.dispatch({
            changes: eN,
            selection: tN,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: NN => {
          let {
            state: nN,
            dispatch: eN
          } = NN;
          return Kn(nN, eN, !1)
        }
      }, {
        key: "Mod-/",
        run: NN => {
          let {
            state: nN
          } = NN, eN = nN.doc.lineAt(nN.selection.main.from), tN = BN(NN.state, eN.from);
          return tN.line ? rN(NN) : !!tN.block && LN(NN)
        }
      }, {
        key: "Alt-A",
        run: dN
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: NN => (NN.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: EN,
        shift: fn,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: NN => WN(NN, !PN(NN)),
        shift: NN => dn(NN, !PN(NN)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: NN => lN(NN, (nN => un(NN, nN, !PN(NN)))),
        shift: NN => Hn(NN, (nN => un(NN, nN, !PN(NN)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: mN,
        shift: rn,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: NN => WN(NN, PN(NN)),
        shift: NN => dn(NN, PN(NN)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: NN => lN(NN, (nN => un(NN, nN, PN(NN)))),
        shift: NN => Hn(NN, (nN => un(NN, nN, PN(NN)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: Nn,
        shift: Bn,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: Xn,
        shift: gn
      }, {
        mac: "Ctrl-ArrowUp",
        run: On,
        shift: hn
      }, {
        key: "ArrowDown",
        run: nn,
        shift: jn,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: Yn,
        shift: Jn
      }, {
        mac: "Ctrl-ArrowDown",
        run: Vn,
        shift: Rn
      }, {
        key: "PageUp",
        run: On,
        shift: hn
      }, {
        key: "PageDown",
        run: Vn,
        shift: Rn
      }, {
        key: "Home",
        run: NN => lN(NN, (nN => un(NN, nN, !1))),
        shift: NN => Hn(NN, (nN => un(NN, nN, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: Xn,
        shift: gn
      }, {
        key: "End",
        run: NN => lN(NN, (nN => un(NN, nN, !0))),
        shift: NN => Hn(NN, (nN => un(NN, nN, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: Yn,
        shift: Jn
      }, {
        key: "Enter",
        run: vn,
        shift: vn
      }, {
        key: "Mod-a",
        run: NN => {
          let {
            state: nN,
            dispatch: eN
          } = NN;
          return eN(nN.update({
            selection: {
              anchor: 0,
              head: nN.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: sn,
        shift: sn,
        preventDefault: !0
      }, {
        key: "Delete",
        run: cn,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: Cn,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: NN => yn(NN, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: NN => Zn(NN, (nN => {
          let eN = NN.moveToLineBoundary(nN, !1).head;
          return nN.head > eN ? eN : Math.max(0, nN.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: NN => Zn(NN, (nN => {
          let eN = NN.moveToLineBoundary(nN, !0).head;
          return nN.head < eN ? eN : Math.min(NN.state.doc.length, nN.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: EN,
        shift: fn,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: mN,
        shift: rn
      }, {
        key: "Ctrl-p",
        run: Nn,
        shift: Bn
      }, {
        key: "Ctrl-n",
        run: nn,
        shift: jn
      }, {
        key: "Ctrl-a",
        run: NN => lN(NN, (nN => uN.o.cursor(NN.lineBlockAt(nN.head).from, 1))),
        shift: NN => Hn(NN, (nN => uN.o.cursor(NN.lineBlockAt(nN.head).from)))
      }, {
        key: "Ctrl-e",
        run: NN => lN(NN, (nN => uN.o.cursor(NN.lineBlockAt(nN.head).to, -1))),
        shift: NN => Hn(NN, (nN => uN.o.cursor(NN.lineBlockAt(nN.head).to)))
      }, {
        key: "Ctrl-d",
        run: cn
      }, {
        key: "Ctrl-h",
        run: sn
      }, {
        key: "Ctrl-k",
        run: NN => Zn(NN, (nN => {
          let eN = NN.lineBlockAt(nN.head).to;
          return nN.head < eN ? eN : Math.min(NN.state.doc.length, nN.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: Cn
      }, {
        key: "Ctrl-o",
        run: NN => {
          let {
            state: nN,
            dispatch: eN
          } = NN;
          if (nN.readOnly) return !1;
          let tN = nN.changeByRange((NN => ({
            changes: {
              from: NN.from,
              to: NN.to,
              insert: uN.Q.of(["", ""])
            },
            range: uN.o.cursor(NN.from)
          })));
          return eN(nN.update(tN, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: NN => {
          let {
            state: nN,
            dispatch: eN
          } = NN;
          if (nN.readOnly) return !1;
          let tN = nN.changeByRange((NN => {
            if (!NN.empty || 0 == NN.from || NN.from == nN.doc.length) return {
              range: NN
            };
            let eN = NN.from,
              tN = nN.doc.lineAt(eN),
              ON = eN == tN.from ? eN - 1 : (0, uN.fb)(tN.text, eN - tN.from, !1) + tN.from,
              VN = eN == tN.to ? eN + 1 : (0, uN.fb)(tN.text, eN - tN.from, !0) + tN.from;
            return {
              changes: {
                from: ON,
                to: VN,
                insert: nN.doc.slice(eN, VN).append(nN.doc.slice(ON, eN))
              },
              range: uN.o.cursor(VN)
            }
          }));
          return !tN.changes.empty && (eN(nN.update(tN, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: Vn
      }].map((NN => ({
        mac: NN.key,
        run: NN.run,
        shift: NN.shift
      }))))),
      xn = {
        key: "Tab",
        run: kn,
        shift: Un
      };
    var an = eN(57459),
      Pn = eN(57406),
      En = eN(57461),
      mn = function(NN) {
        void 0 === NN && (NN = {});
        var {
          crosshairCursor: nN = !1
        } = NN, eN = [];
        !1 !== NN.closeBracketsKeymap && (eN = eN.concat(Pn.e)), !1 !== NN.defaultKeymap && (eN = eN.concat(Qn)), !1 !== NN.searchKeymap && (eN = eN.concat(an.f)), !1 !== NN.historyKeymap && (eN = eN.concat(kN)), !1 !== NN.foldKeymap && (eN = eN.concat(HN.N)), !1 !== NN.completionKeymap && (eN = eN.concat(Pn.m)), !1 !== NN.lintKeymap && (eN = eN.concat(En.e));
        var tN = [];
        return !1 !== NN.lineNumbers && tN.push((0, KN.S)()), !1 !== NN.highlightActiveLineGutter && tN.push((0, KN.E)()), !1 !== NN.highlightSpecialChars && tN.push((0, KN.J)()), !1 !== NN.history && tN.push(function() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [JN, gN.of(NN), KN.k.domEventHandlers({
            beforeinput(NN, nN) {
              let eN = "historyUndo" == NN.inputType ? wN : "historyRedo" == NN.inputType ? ZN : null;
              return !!eN && (NN.preventDefault(), eN(nN))
            }
          })]
        }()), !1 !== NN.foldGutter && tN.push((0, HN.G)()), !1 !== NN.drawSelection && tN.push((0, KN.x)()), !1 !== NN.dropCursor && tN.push((0, KN.z)()), !1 !== NN.allowMultipleSelections && tN.push(uN.p.allowMultipleSelections.of(!0)), !1 !== NN.indentOnInput && tN.push((0, HN.cb)()), !1 !== NN.syntaxHighlighting && tN.push((0, HN.ob)(HN.t, {
          fallback: !0
        })), !1 !== NN.bracketMatching && tN.push((0, HN.p)()), !1 !== NN.closeBrackets && tN.push((0, Pn.h)()), !1 !== NN.autocompletion && tN.push((0, Pn.d)()), !1 !== NN.rectangularSelection && tN.push((0, KN.ab)()), !1 !== nN && tN.push((0, KN.w)()), !1 !== NN.highlightActiveLine && tN.push((0, KN.G)()), !1 !== NN.highlightSelectionMatches && tN.push((0, an.c)()), NN.tabSize && "number" === typeof NN.tabSize && tN.push(HN.eb.of(" ".repeat(NN.tabSize))), tN.concat([KN.O.of(eN.flat())]).filter(Boolean)
      },
      Wn = eN(57447);
    const zn = "#e5c07b",
      qn = "#e06c75",
      An = "#56b6c2",
      Ne = "#ffffff",
      ne = "#abb2bf",
      ee = "#7d8799",
      te = "#61afef",
      Oe = "#98c379",
      Ve = "#d19a66",
      ue = "#c678dd",
      Ke = "#21252b",
      He = "#2c313a",
      Fe = "#282c34",
      fe = "#353a42",
      re = "#3E4451",
      de = "#528bff",
      Le = KN.k.theme({
        "&": {
          color: ne,
          backgroundColor: Fe
        },
        ".cm-content": {
          caretColor: de
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: de
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: re
        },
        ".cm-panels": {
          backgroundColor: Ke,
          color: ne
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
          backgroundColor: Fe,
          color: ee,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: He
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: fe
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: fe,
          borderBottomColor: fe
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: He,
            color: ne
          }
        }
      }, {
        dark: !0
      }),
      Be = HN.d.define([{
        tag: Wn.m.keyword,
        color: ue
      }, {
        tag: [Wn.m.name, Wn.m.deleted, Wn.m.character, Wn.m.propertyName, Wn.m.macroName],
        color: qn
      }, {
        tag: [Wn.m.function(Wn.m.variableName), Wn.m.labelName],
        color: te
      }, {
        tag: [Wn.m.color, Wn.m.constant(Wn.m.name), Wn.m.standard(Wn.m.name)],
        color: Ve
      }, {
        tag: [Wn.m.definition(Wn.m.name), Wn.m.separator],
        color: ne
      }, {
        tag: [Wn.m.typeName, Wn.m.className, Wn.m.number, Wn.m.changed, Wn.m.annotation, Wn.m.modifier, Wn.m.self, Wn.m.namespace],
        color: zn
      }, {
        tag: [Wn.m.operator, Wn.m.operatorKeyword, Wn.m.url, Wn.m.escape, Wn.m.regexp, Wn.m.link, Wn.m.special(Wn.m.string)],
        color: An
      }, {
        tag: [Wn.m.meta, Wn.m.comment],
        color: ee
      }, {
        tag: Wn.m.strong,
        fontWeight: "bold"
      }, {
        tag: Wn.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: Wn.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Wn.m.link,
        color: ee,
        textDecoration: "underline"
      }, {
        tag: Wn.m.heading,
        fontWeight: "bold",
        color: qn
      }, {
        tag: [Wn.m.atom, Wn.m.bool, Wn.m.special(Wn.m.variableName)],
        color: Ve
      }, {
        tag: [Wn.m.processingInstruction, Wn.m.string, Wn.m.inserted],
        color: Oe
      }, {
        tag: Wn.m.invalid,
        color: Ne
      }]),
      je = [Le, (0, HN.ob)(Be)];
    var Te = KN.k.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class he {
      constructor(NN, nN) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = nN, this.timeoutMS = nN, this.callbacks.push(NN)
      }
      kr() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var NN = this.callbacks.slice();
          this.callbacks.length = 0, NN.forEach((NN => {
            try {
              NN()
            } catch (nN) {
              console.error("TimeoutLatch callback error:", nN)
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
    class Re {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(NN) {
        this.latches.add(NN), this.start()
      }
      remove(NN) {
        this.latches.delete(NN), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((NN => {
            NN.kr(), NN.isDone && this.remove(NN)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var Xe = null,
      Ye = uN.c.define(),
      ge = [];

    function Je(NN) {
      var {
        value: nN,
        selection: eN,
        onChange: tN,
        onStatistics: ON,
        onCreateEditor: HN,
        onUpdate: FN,
        extensions: fN = ge,
        autoFocus: rN,
        theme: dN = "light",
        height: LN = null,
        minHeight: BN = null,
        maxHeight: jN = null,
        width: TN = null,
        minWidth: hN = null,
        maxWidth: RN = null,
        placeholder: XN = "",
        editable: YN = !0,
        readOnly: gN = !1,
        indentWithTab: JN = !0,
        basicSetup: iN = !0,
        root: wN,
        initialState: ZN
      } = NN, [bN, GN] = (0, VN.useState)(), [sN, cN] = (0, VN.useState)(), [oN, yN] = (0, VN.useState)(), CN = (0, VN.useState)((() => ({
        current: null
      })))[0], MN = (0, VN.useState)((() => ({
        current: null
      })))[0], DN = KN.k.theme({
        "&": {
          height: LN,
          minHeight: BN,
          maxHeight: jN,
          width: TN,
          minWidth: hN,
          maxWidth: RN
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), pN = KN.k.updateListener.of((NN => {
        if (NN.docChanged && "function" === typeof tN && !NN.transactions.some((NN => NN.annotation(Ye)))) {
          CN.current ? CN.current.reset() : (CN.current = new he((() => {
            if (MN.current) {
              var NN = MN.current;
              MN.current = null, NN()
            }
            CN.current = null
          }), 200), ("undefined" === typeof window ? new Re : (Xe || (Xe = new Re), Xe)).add(CN.current));
          var nN = NN.state.doc.toString();
          tN(nN, NN)
        }
        ON && ON((NN => ({
          line: NN.state.doc.lineAt(NN.state.selection.main.from),
          lineCount: NN.state.doc.lines,
          lineBreak: NN.state.lineBreak,
          length: NN.state.doc.length,
          readOnly: NN.state.readOnly,
          tabSize: NN.state.tabSize,
          selection: NN.state.selection,
          selectionAsSingle: NN.state.selection.asSingle().main,
          bT: NN.state.selection.bT,
          selectionCode: NN.state.sliceDoc(NN.state.selection.main.from, NN.state.selection.main.to),
          selections: NN.state.selection.bT.map((nN => NN.state.sliceDoc(nN.from, nN.to))),
          selectedText: NN.state.selection.bT.some((NN => !NN.empty))
        }))(NN))
      })), vN = function(NN) {
        void 0 === NN && (NN = {});
        var {
          indentWithTab: nN = !0,
          editable: eN = !0,
          readOnly: tN = !1,
          theme: ON = "light",
          placeholder: VN = "",
          basicSetup: HN = !0
        } = NN, FN = [];
        switch (nN && FN.unshift(KN.O.of([xn])), HN && ("boolean" === typeof HN ? FN.unshift(mn()) : FN.unshift(mn(HN))), VN && FN.unshift((0, KN.Z)(VN)), ON) {
          case "light":
            FN.push(Te);
            break;
          case "dark":
            FN.push(je);
            break;
          case "none":
            break;
          default:
            FN.push(ON)
        }
        return !1 === eN && FN.push(KN.k.editable.of(!1)), tN && FN.push(uN.p.readOnly.of(!0)), [...FN]
      }({
        theme: dN,
        editable: YN,
        readOnly: gN,
        placeholder: XN,
        indentWithTab: JN,
        basicSetup: iN
      }), IN = [pN, DN, ...vN];
      return FN && "function" === typeof FN && IN.push(KN.k.updateListener.of(FN)), IN = IN.concat(fN), (0, VN.useLayoutEffect)((() => {
        if (bN && !oN) {
          var NN = {
              doc: nN,
              selection: eN,
              extensions: IN
            },
            tN = ZN ? uN.p.fromJSON(ZN.json, NN, ZN.fields) : uN.p.create(NN);
          if (yN(tN), !sN) {
            var ON = new KN.k({
              state: tN,
              parent: bN,
              root: wN
            });
            cN(ON), HN && HN(ON, tN)
          }
        }
        return () => {
          sN && (yN(void 0), cN(void 0))
        }
      }), [bN, oN]), (0, VN.useEffect)((() => {
        NN.container && GN(NN.container)
      }), [NN.container]), (0, VN.useEffect)((() => () => {
        sN && (sN.destroy(), cN(void 0)), CN.current && (CN.current.cancel(), CN.current = null)
      }), [sN]), (0, VN.useEffect)((() => {
        rN && sN && sN.focus()
      }), [rN, sN]), (0, VN.useEffect)((() => {
        sN && sN.dispatch({
          effects: uN.L.reconfigure.of(IN)
        })
      }), [dN, fN, LN, BN, jN, TN, hN, RN, XN, YN, gN, JN, iN, tN, FN]), (0, VN.useEffect)((() => {
        if (void 0 !== nN) {
          var NN = sN ? sN.state.doc.toString() : "";
          if (sN && nN !== NN) {
            var eN = () => {
              sN && nN !== sN.state.doc.toString() && sN.dispatch({
                changes: {
                  from: 0,
                  to: sN.state.doc.toString().length,
                  insert: nN || ""
                },
                annotations: [Ye.of(!0)]
              })
            };
            CN.current && !CN.current.isDone ? MN.current = eN : eN()
          }
        }
      }), [nN, sN]), {
        state: oN,
        setState: yN,
        view: sN,
        setView: cN,
        container: bN,
        setContainer: GN
      }
    }
    var ie = eN(1521),
      we = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      Ze = (0, VN.forwardRef)(((NN, nN) => {
        var {
          className: eN,
          value: uN = "",
          selection: KN,
          extensions: HN = [],
          onChange: FN,
          onStatistics: fN,
          onCreateEditor: rN,
          onUpdate: dN,
          autoFocus: LN,
          theme: BN = "light",
          height: jN,
          minHeight: TN,
          maxHeight: hN,
          width: RN,
          minWidth: XN,
          maxWidth: YN,
          basicSetup: gN,
          placeholder: JN,
          indentWithTab: iN,
          editable: wN,
          readOnly: ZN,
          root: bN,
          initialState: GN
        } = NN, sN = (0, ON.c)(NN, we), cN = (0, VN.useRef)(null), {
          state: oN,
          view: yN,
          container: CN,
          setContainer: MN
        } = Je({
          root: bN,
          value: uN,
          autoFocus: LN,
          theme: BN,
          height: jN,
          minHeight: TN,
          maxHeight: hN,
          width: RN,
          minWidth: XN,
          maxWidth: YN,
          basicSetup: gN,
          placeholder: JN,
          indentWithTab: iN,
          editable: wN,
          readOnly: ZN,
          selection: KN,
          onChange: FN,
          onStatistics: fN,
          onCreateEditor: rN,
          onUpdate: dN,
          extensions: HN,
          initialState: GN
        });
        (0, VN.useImperativeHandle)(nN, (() => ({
          editor: cN.current,
          state: oN,
          view: yN
        })), [cN, CN, oN, yN]);
        var DN = (0, VN.useCallback)((NN => {
          cN.current = NN, MN(NN)
        }), [MN]);
        if ("string" !== typeof uN) throw new Error("value must be typeof string but got " + typeof uN);
        var pN = "string" === typeof BN ? "cm-theme-" + BN : "cm-theme";
        return (0, ie.jsx)("div", (0, tN.b)({
          ref: DN,
          className: pN + (eN ? " " + eN : "")
        }, sN))
      }));
    Ze.displayName = "CodeMirror";
    const be = Ze
  },
  57431: (NN, nN, eN) => {
    function tN() {
      var NN = arguments[0];
      "string" == typeof NN && (NN = document.createElement(NN));
      var nN = 1,
        eN = arguments[1];
      if (eN && "object" == typeof eN && null == eN.nodeType && !Array.isArray(eN)) {
        for (var tN in eN)
          if (Object.prototype.hasOwnProperty.call(eN, tN)) {
            var VN = eN[tN];
            "string" == typeof VN ? NN.setAttribute(tN, VN) : null != VN && (NN[tN] = VN)
          } nN++
      }
      for (; nN < arguments.length; nN++) ON(NN, arguments[nN]);
      return NN
    }

    function ON(NN, nN) {
      if ("string" == typeof nN) NN.appendChild(document.createTextNode(nN));
      else if (null == nN);
      else if (null != nN.nodeType) NN.appendChild(nN);
      else {
        if (!Array.isArray(nN)) throw new RangeError("Unsupported child node: " + nN);
        for (var eN = 0; eN < nN.length; eN++) ON(NN, nN[eN])
      }
    }
    eN.d(nN, {
      b: () => tN
    })
  },
  57422: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN
    });
    const tN = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      ON = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      VN = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class uN {
      constructor(NN, nN) {
        this.rules = [];
        let {
          finish: eN
        } = nN || {};

        function tN(NN) {
          return /^@/.test(NN) ? [NN] : NN.split(/,\s*/)
        }

        function ON(NN, nN, VN, uN) {
          let KN = [],
            HN = /^@(\w+)\b/.exec(NN[0]),
            FN = HN && "keyframes" == HN[1];
          if (HN && null == nN) return VN.push(NN[0] + ";");
          for (let eN in nN) {
            let uN = nN[eN];
            if (/&/.test(eN)) ON(eN.split(/,\s*/).map((nN => NN.map((NN => nN.replace(/&/, NN))))).reduce(((NN, nN) => NN.concat(nN))), uN, VN);
            else if (uN && "object" == typeof uN) {
              if (!HN) throw new RangeError("The value of a property (" + eN + ") should be a primitive value.");
              ON(tN(eN), uN, KN, FN)
            } else null != uN && KN.push(eN.replace(/_.*/, "").replace(/[A-Z]/g, (NN => "-" + NN.toLowerCase())) + ": " + uN + ";")
          }(KN.length || FN) && VN.push((!eN || HN || uN ? NN : NN.map(eN)).join(", ") + " {" + KN.join(" ") + "}")
        }
        for (let VN in NN) ON(tN(VN), NN[VN], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let NN = VN[tN] || 1;
        return VN[tN] = NN + 1, "\u037c" + NN.toString(36)
      }
      static mount(NN, nN, eN) {
        let tN = NN[ON],
          VN = eN && eN.nonce;
        tN ? VN && tN.setNonce(VN) : tN = new HN(NN, VN), tN.mount(Array.isArray(nN) ? nN : [nN], NN)
      }
    }
    let KN = new Map;
    class HN {
      constructor(NN, nN) {
        let eN = NN.ownerDocument || NN,
          tN = eN.defaultView;
        if (!NN.head && NN.adoptedStyleSheets && tN.CSSStyleSheet) {
          let nN = KN.get(eN);
          if (nN) return NN[ON] = nN;
          this.sheet = new tN.CSSStyleSheet, KN.set(eN, this)
        } else this.styleTag = eN.createElement("style"), nN && this.styleTag.setAttribute("nonce", nN);
        this.modules = [], NN[ON] = this
      }
      mount(NN, nN) {
        let eN = this.sheet,
          tN = 0,
          ON = 0;
        for (let VN = 0; VN < NN.length; VN++) {
          let nN = NN[VN],
            uN = this.modules.indexOf(nN);
          if (uN < ON && uN > -1 && (this.modules.splice(uN, 1), ON--, uN = -1), -1 == uN) {
            if (this.modules.splice(ON++, 0, nN), eN)
              for (let NN = 0; NN < nN.rules.length; NN++) eN.insertRule(nN.rules[NN], tN++)
          } else {
            for (; ON < uN;) tN += this.modules[ON++].rules.length;
            tN += nN.rules.length, ON++
          }
        }
        if (eN) nN.adoptedStyleSheets.indexOf(this.sheet) < 0 && (nN.adoptedStyleSheets = [this.sheet, ...nN.adoptedStyleSheets]);
        else {
          let NN = "";
          for (let nN = 0; nN < this.modules.length; nN++) NN += this.modules[nN].getRules() + "\n";
          this.styleTag.textContent = NN;
          let eN = nN.head || nN;
          this.styleTag.parentNode != eN && eN.insertBefore(this.styleTag, eN.firstChild)
        }
      }
      setNonce(NN) {
        this.styleTag && this.styleTag.getAttribute("nonce") != NN && this.styleTag.setAttribute("nonce", NN)
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);