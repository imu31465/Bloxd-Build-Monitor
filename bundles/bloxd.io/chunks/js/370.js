export const id = 370;
export const ids = [370];
export const modules = {
  56138: (II, JI, iI) => {
    iI.d(JI, {
      e: () => WJ,
      i: () => cJ,
      j: () => HJ,
      n: () => wI,
      o: () => GJ,
      p: () => MI,
      t: () => kJ
    });
    var pI = iI(56141),
      rI = iI(56148),
      mI = iI(56160);
    class EI {
      constructor(II, JI, iI, pI) {
        this.state = II, this.pos = JI, this.explicit = iI, this.view = pI, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(II) {
        let JI = (0, mI.pb)(this.state).resolveInner(this.pos, -1);
        for (; JI && II.indexOf(JI.name) < 0;) JI = JI.parent;
        return JI ? {
          from: JI.from,
          to: this.pos,
          text: this.state.sliceDoc(JI.from, this.pos),
          type: JI.type
        } : null
      }
      matchBefore(II) {
        let JI = this.state.doc.lineAt(this.pos),
          iI = Math.max(JI.from, this.pos - 250),
          pI = JI.text.slice(iI - JI.from, this.pos - JI.from),
          rI = pI.search(kI(II, !1));
        return rI < 0 ? null : {
          from: iI + rI,
          to: this.pos,
          text: pI.slice(rI)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(II, JI, iI) {
        "abort" == II && this.abortListeners && (this.abortListeners.push(JI), iI && iI.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function gI(II) {
      let JI = Object.keys(II).join(""),
        iI = /\w/.test(JI);
      return iI && (JI = JI.replace(/\w/g, "")), `[${iI?"\\w":""}${JI.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function wI(II) {
      let JI = II.map((II => "string" == typeof II ? {
          label: II
        } : II)),
        [iI, pI] = JI.every((II => /^\w+$/.test(II.label))) ? [/\w*$/, /\w+$/] : function(II) {
          let JI = Object.create(null),
            iI = Object.create(null);
          for (let {
              label: rI
            }
            of II) {
            JI[rI[0]] = !0;
            for (let II = 1; II < rI.length; II++) iI[rI[II]] = !0
          }
          let pI = gI(JI) + gI(iI) + "*$";
          return [new RegExp("^" + pI), new RegExp(pI)]
        }(JI);
      return II => {
        let rI = II.matchBefore(pI);
        return rI || II.explicit ? {
          from: rI ? rI.from : II.pos,
          options: JI,
          validFor: iI
        } : null
      }
    }

    function MI(II, JI) {
      return iI => {
        for (let JI = (0, mI.pb)(iI.state).resolveInner(iI.pos, -1); JI; JI = JI.parent) {
          if (II.indexOf(JI.name) > -1) return null;
          if (JI.type.isTop) break
        }
        return JI(iI)
      }
    }
    class uI {
      constructor(II, JI, iI, pI) {
        this.completion = II, this.source = JI, this.match = iI, this.score = pI
      }
    }

    function xI(II) {
      return II.selection.main.from
    }

    function kI(II, JI) {
      var iI;
      let {
        source: pI
      } = II, rI = JI && "^" != pI[0], mI = "$" != pI[pI.length - 1];
      return rI || mI ? new RegExp(`${rI?"^":""}(?:${pI})${mI?"$":""}`, null !== (iI = II.flags) && void 0 !== iI ? iI : II.ignoreCase ? "i" : "") : II
    }
    const eI = pI.e.define();

    function PI(II, JI, iI, rI) {
      let {
        main: mI
      } = II.selection, EI = iI - mI.from, gI = rI - mI.from;
      return {
        ...II.changeByRange((wI => {
          if (wI != mI && iI != rI && II.sliceDoc(wI.from + EI, wI.from + gI) != II.sliceDoc(iI, rI)) return {
            range: wI
          };
          let MI = II.toText(JI);
          return {
            changes: {
              from: wI.from + EI,
              to: rI == mI.from ? wI.to : wI.from + gI,
              insert: MI
            },
            range: pI.k.cursor(wI.from + EI + MI.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const DI = new WeakMap;

    function LI(II) {
      if (!Array.isArray(II)) return II;
      let JI = DI.get(II);
      return JI || DI.set(II, JI = wI(II)), JI
    }
    const XI = pI.x.define(),
      HI = pI.x.define();
    class qI {
      constructor(II) {
        this.pattern = II, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let JI = 0; JI < II.length;) {
          let iI = (0, pI.G)(II, JI),
            rI = (0, pI.H)(iI);
          this.chars.push(iI);
          let mI = II.slice(JI, JI + rI),
            EI = mI.toUpperCase();
          this.folded.push((0, pI.G)(EI == mI ? mI.toLowerCase() : EI, 0)), JI += rI
        }
        this.astral = II.length != this.chars.length
      }
      ret(II, JI) {
        return this.score = II, this.matched = JI, this
      }
      match(II) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (II.length < this.pattern.length) return null;
        let {
          chars: JI,
          folded: iI,
          any: rI,
          precise: mI,
          byWord: EI
        } = this;
        if (1 == JI.length) {
          let rI = (0, pI.G)(II, 0),
            mI = (0, pI.H)(rI),
            EI = mI == II.length ? 0 : -100;
          if (rI == JI[0]);
          else {
            if (rI != iI[0]) return null;
            EI += -200
          }
          return this.ret(EI, [0, mI])
        }
        let gI = II.indexOf(this.pattern);
        if (0 == gI) return this.ret(II.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let wI = JI.length,
          MI = 0;
        if (gI < 0) {
          for (let mI = 0, EI = Math.min(II.length, 200); mI < EI && MI < wI;) {
            let EI = (0, pI.G)(II, mI);
            EI != JI[MI] && EI != iI[MI] || (rI[MI++] = mI), mI += (0, pI.H)(EI)
          }
          if (MI < wI) return null
        }
        let uI = 0,
          xI = 0,
          kI = !1,
          eI = 0,
          PI = -1,
          DI = -1,
          LI = /[a-z]/.test(II),
          XI = !0;
        for (let HI = 0, qI = Math.min(II.length, 200), hI = 0; HI < qI && xI < wI;) {
          let rI = (0, pI.G)(II, HI);
          gI < 0 && (uI < wI && rI == JI[uI] && (mI[uI++] = HI), eI < wI && (rI == JI[eI] || rI == iI[eI] ? (0 == eI && (PI = HI), DI = HI + 1, eI++) : eI = 0));
          let MI, qI = rI < 255 ? rI >= 48 && rI <= 57 || rI >= 97 && rI <= 122 ? 2 : rI >= 65 && rI <= 90 ? 1 : 0 : (MI = (0, pI.V)(rI)) != MI.toLowerCase() ? 1 : MI != MI.toUpperCase() ? 2 : 0;
          (!HI || 1 == qI && LI || 0 == hI && 0 != qI) && (JI[xI] == rI || iI[xI] == rI && (kI = !0) ? EI[xI++] = HI : EI.length && (XI = !1)), hI = qI, HI += (0, pI.H)(rI)
        }
        return xI == wI && 0 == EI[0] && XI ? this.result((kI ? -200 : 0) - 100, EI, II) : eI == wI && 0 == PI ? this.ret(-200 - II.length + (DI == II.length ? 0 : -100), [0, DI]) : gI > -1 ? this.ret(-700 - II.length, [gI, gI + this.pattern.length]) : eI == wI ? this.ret(-900 - II.length, [PI, DI]) : xI == wI ? this.result((kI ? -200 : 0) - 100 - 700 + (XI ? 0 : -1100), EI, II) : 2 == JI.length ? null : this.result((rI[0] ? -700 : 0) - 200 - 1100, rI, II)
      }
      result(II, JI, iI) {
        let rI = [],
          mI = 0;
        for (let EI of JI) {
          let II = EI + (this.astral ? (0, pI.H)((0, pI.G)(iI, EI)) : 1);
          mI && rI[mI - 1] == EI ? rI[mI - 1] = II : (rI[mI++] = EI, rI[mI++] = II)
        }
        return this.ret(II - iI.length, rI)
      }
    }
    class hI {
      constructor(II) {
        this.pattern = II, this.matched = [], this.score = 0, this.folded = II.toLowerCase()
      }
      match(II) {
        if (II.length < this.pattern.length) return null;
        let JI = II.slice(0, this.pattern.length),
          iI = JI == this.pattern ? 0 : JI.toLowerCase() == this.folded ? -200 : null;
        return null == iI ? null : (this.matched = [0, JI.length], this.score = iI + (II.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const ZI = pI.n.define({
      combine: II => (0, pI.L)(II, {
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
        positionInfo: yI,
        filterStrict: !1,
        compareCompletions: (II, JI) => (II.sortText || II.label).localeCompare(JI.sortText || JI.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (II, JI) => II && JI,
        closeOnBlur: (II, JI) => II && JI,
        icons: (II, JI) => II && JI,
        tooltipClass: (II, JI) => iI => KI(II(iI), JI(iI)),
        optionClass: (II, JI) => iI => KI(II(iI), JI(iI)),
        addToOptions: (II, JI) => II.concat(JI),
        filterStrict: (II, JI) => II || JI
      })
    });

    function KI(II, JI) {
      return II ? JI ? II + " " + JI : II : JI
    }

    function yI(II, JI, iI, pI, mI, EI) {
      let gI, wI, MI = II.textDirection == rI.g.RTL,
        uI = MI,
        xI = !1,
        kI = "top",
        eI = JI.left - mI.left,
        PI = mI.right - JI.right,
        DI = pI.right - pI.left,
        LI = pI.bottom - pI.top;
      if (uI && eI < Math.min(DI, PI) ? uI = !1 : !uI && PI < Math.min(DI, eI) && (uI = !0), DI <= (uI ? eI : PI)) gI = Math.max(mI.top, Math.min(iI.top, mI.bottom - LI)) - JI.top, wI = Math.min(400, uI ? eI : PI);
      else {
        xI = !0, wI = Math.min(400, (MI ? JI.right : mI.right - JI.left) - 30);
        let II = mI.bottom - JI.bottom;
        II >= LI || II > JI.top ? gI = iI.bottom - JI.top : (kI = "bottom", gI = JI.bottom - iI.top)
      }
      return {
        style: `${kI}: ${gI/((JI.bottom-JI.top)/EI.offsetHeight)}px; max-width: ${wI/((JI.right-JI.left)/EI.offsetWidth)}px`,
        class: "cm-completionInfo-" + (xI ? MI ? "left-narrow" : "right-narrow" : uI ? "left" : "right")
      }
    }
    const cI = pI.x.define();

    function nI(II, JI, iI) {
      if (II <= iI) return {
        from: 0,
        to: II
      };
      if (JI < 0 && (JI = 0), JI <= II >> 1) {
        let II = Math.floor(JI / iI);
        return {
          from: II * iI,
          to: (II + 1) * iI
        }
      }
      let pI = Math.floor((II - JI) / iI);
      return {
        from: II - (pI + 1) * iI,
        to: II - pI * iI
      }
    }
    class CI {
      constructor(II, JI, iI) {
        this.view = II, this.stateField = JI, this.applyCompletion = iI, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: II => this.placeInfo(II),
          key: this
        }, this.space = null, this.currentClass = "";
        let pI = II.state.field(JI),
          {
            options: rI,
            selected: mI
          } = pI.open,
          EI = II.state.facet(ZI);
        this.optionContent = function(II) {
          let JI = II.addToOptions.slice();
          return II.icons && JI.push({
            render(II) {
              let JI = document.createElement("div");
              return JI.classList.add("cm-completionIcon"), II.type && JI.classList.add(...II.type.split(/\s+/g).map((II => "cm-completionIcon-" + II))), JI.setAttribute("aria-hidden", "true"), JI
            },
            position: 20
          }), JI.push({
            render(II, JI, iI, pI) {
              let rI = document.createElement("span");
              rI.className = "cm-completionLabel";
              let mI = II.displayLabel || II.label,
                EI = 0;
              for (let gI = 0; gI < pI.length;) {
                let II = pI[gI++],
                  JI = pI[gI++];
                II > EI && rI.appendChild(document.createTextNode(mI.slice(EI, II)));
                let iI = rI.appendChild(document.createElement("span"));
                iI.appendChild(document.createTextNode(mI.slice(II, JI))), iI.className = "cm-completionMatchedText", EI = JI
              }
              return EI < mI.length && rI.appendChild(document.createTextNode(mI.slice(EI))), rI
            },
            position: 50
          }, {
            render(II) {
              if (!II.detail) return null;
              let JI = document.createElement("span");
              return JI.className = "cm-completionDetail", JI.textContent = II.detail, JI
            },
            position: 80
          }), JI.sort(((II, JI) => II.position - JI.position)).map((II => II.render))
        }(EI), this.optionClass = EI.optionClass, this.tooltipClass = EI.tooltipClass, this.range = nI(rI.length, mI, EI.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(II.state), this.dom.addEventListener("mousedown", (iI => {
          let {
            options: pI
          } = II.state.field(JI).open;
          for (let JI, rI = iI.target; rI && rI != this.dom; rI = rI.parentNode)
            if ("LI" == rI.nodeName && (JI = /-(\d+)$/.exec(rI.id)) && +JI[1] < pI.length) return this.applyCompletion(II, pI[+JI[1]]), void iI.preventDefault();
          if (iI.target == this.list) {
            let JI = this.list.classList.contains("cm-completionListIncompleteTop") && iI.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && iI.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != JI && (II.dispatch({
              effects: cI.of(JI)
            }), iI.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (JI => {
          let iI = II.state.field(this.stateField, !1);
          iI && iI.tooltip && II.state.facet(ZI).closeOnBlur && JI.relatedTarget != II.contentDOM && II.dispatch({
            effects: HI.of(null)
          })
        })), this.showOptions(rI, pI.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(II, JI) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(II, JI, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(II) {
        var JI;
        let iI = II.state.field(this.stateField),
          pI = II.startState.field(this.stateField);
        if (this.updateTooltipClass(II.state), iI != pI) {
          let {
            options: rI,
            selected: mI,
            disabled: EI
          } = iI.open;
          pI.open && pI.open.options == rI || (this.range = nI(rI.length, mI, II.state.facet(ZI).maxRenderedOptions), this.showOptions(rI, iI.id)), this.updateSel(), EI != (null === (JI = pI.open) || void 0 === JI ? void 0 : JI.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!EI)
        }
      }
      updateTooltipClass(II) {
        let JI = this.tooltipClass(II);
        if (JI != this.currentClass) {
          for (let II of this.currentClass.split(" ")) II && this.dom.classList.remove(II);
          for (let II of JI.split(" ")) II && this.dom.classList.add(II);
          this.currentClass = JI
        }
      }
      positioned(II) {
        this.space = II, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let II = this.view.state.field(this.stateField),
          JI = II.open;
        (JI.selected > -1 && JI.selected < this.range.from || JI.selected >= this.range.to) && (this.range = nI(JI.options.length, JI.selected, this.view.state.facet(ZI).maxRenderedOptions), this.showOptions(JI.options, II.id));
        let iI = this.updateSelectedOption(JI.selected);
        if (iI) {
          this.destroyInfo();
          let {
            completion: pI
          } = JI.options[JI.selected], {
            info: mI
          } = pI;
          if (!mI) return;
          let EI = "string" === typeof mI ? document.createTextNode(mI) : mI(pI);
          if (!EI) return;
          "then" in EI ? EI.then((JI => {
            JI && this.view.state.field(this.stateField, !1) == II && this.addInfoPane(JI, pI)
          })).catch((II => (0, rI.Q)(this.view.state, II, "completion info"))) : (this.addInfoPane(EI, pI), iI.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(II, JI) {
        this.destroyInfo();
        let iI = this.info = document.createElement("div");
        if (iI.className = "cm-tooltip cm-completionInfo", iI.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != II.nodeType) iI.appendChild(II), this.infoDestroy = null;
        else {
          let {
            dom: JI,
            destroy: pI
          } = II;
          iI.appendChild(JI), this.infoDestroy = pI || null
        }
        this.dom.appendChild(iI), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(II) {
        let JI = null;
        for (let iI = this.list.firstChild, pI = this.range.from; iI; iI = iI.nextSibling, pI++) "LI" == iI.nodeName && iI.id ? pI == II ? iI.hasAttribute("aria-selected") || (iI.setAttribute("aria-selected", "true"), JI = iI) : iI.hasAttribute("aria-selected") && (iI.removeAttribute("aria-selected"), iI.removeAttribute("aria-describedby")) : pI--;
        return JI && function(II, JI) {
          let iI = II.getBoundingClientRect(),
            pI = JI.getBoundingClientRect(),
            rI = iI.height / II.offsetHeight;
          pI.top < iI.top ? II.scrollTop -= (iI.top - pI.top) / rI : pI.bottom > iI.bottom && (II.scrollTop += (pI.bottom - iI.bottom) / rI)
        }(this.list, JI), JI
      }
      measureInfo() {
        let II = this.dom.querySelector("[aria-selected]");
        if (!II || !this.info) return null;
        let JI = this.dom.getBoundingClientRect(),
          iI = this.info.getBoundingClientRect(),
          pI = II.getBoundingClientRect(),
          rI = this.space;
        if (!rI) {
          let II = this.dom.ownerDocument.documentElement;
          rI = {
            left: 0,
            top: 0,
            right: II.clientWidth,
            bottom: II.clientHeight
          }
        }
        return pI.top > Math.min(rI.bottom, JI.bottom) - 10 || pI.bottom < Math.max(rI.top, JI.top) + 10 ? null : this.view.state.facet(ZI).positionInfo(this.view, JI, pI, iI, rI, this.dom)
      }
      placeInfo(II) {
        this.info && (II ? (II.style && (this.info.style.cssText = II.style), this.info.className = "cm-tooltip cm-completionInfo " + (II.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(II, JI, iI) {
        const pI = document.createElement("ul");
        pI.id = JI, pI.setAttribute("role", "listbox"), pI.setAttribute("aria-expanded", "true"), pI.setAttribute("aria-label", this.view.state.phrase("Completions")), pI.addEventListener("mousedown", (II => {
          II.target == pI && II.preventDefault()
        }));
        let rI = null;
        for (let mI = iI.from; mI < iI.to; mI++) {
          let {
            completion: EI,
            match: gI
          } = II[mI], {
            section: wI
          } = EI;
          if (wI) {
            let II = "string" == typeof wI ? wI : wI.name;
            if (II != rI && (mI > iI.from || 0 == iI.from))
              if (rI = II, "string" != typeof wI && wI.header) pI.appendChild(wI.header(wI));
              else {
                pI.appendChild(document.createElement("completion-section")).textContent = II
              }
          }
          const MI = pI.appendChild(document.createElement("li"));
          MI.id = JI + "-" + mI, MI.setAttribute("role", "option");
          let uI = this.optionClass(EI);
          uI && (MI.className = uI);
          for (let II of this.optionContent) {
            let JI = II(EI, this.view.state, this.view, gI);
            JI && MI.appendChild(JI)
          }
        }
        return iI.from && pI.classList.add("cm-completionListIncompleteTop"), iI.to < II.length && pI.classList.add("cm-completionListIncompleteBottom"), pI
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function FI(II, JI) {
      return iI => new CI(iI, II, JI)
    }

    function NI(II) {
      return 100 * (II.boost || 0) + (II.apply ? 10 : 0) + (II.info ? 5 : 0) + (II.type ? 1 : 0)
    }
    class AI {
      constructor(II, JI, iI, pI, rI, mI) {
        this.options = II, this.attrs = JI, this.tooltip = iI, this.timestamp = pI, this.selected = rI, this.disabled = mI
      }
      setSelected(II, JI) {
        return II == this.selected || II >= this.options.length ? this : new AI(this.options, GI(JI, II), this.tooltip, this.timestamp, II, this.disabled)
      }
      static build(II, JI, iI, pI, rI, mI) {
        if (pI && !mI && II.some((II => II.isPending))) return pI.setDisabled();
        let EI = function(II, JI) {
          let iI = [],
            pI = null,
            rI = null,
            mI = II => {
              iI.push(II);
              let {
                section: JI
              } = II.completion;
              if (JI) {
                pI || (pI = []);
                let II = "string" == typeof JI ? JI : JI.name;
                pI.some((JI => JI.name == II)) || pI.push("string" == typeof JI ? {
                  name: II
                } : JI)
              }
            },
            EI = JI.facet(ZI);
          for (let xI of II)
            if (xI.hasResult()) {
              let II = xI.result.getMatch;
              if (!1 === xI.result.filter)
                for (let JI of xI.result.options) mI(new uI(JI, xI.source, II ? II(JI) : [], 1e9 - iI.length));
              else {
                let iI, pI = JI.sliceDoc(xI.from, xI.to),
                  gI = EI.filterStrict ? new hI(pI) : new qI(pI);
                for (let JI of xI.result.options)
                  if (iI = gI.match(JI.label)) {
                    let pI = JI.displayLabel ? II ? II(JI, iI.matched) : [] : iI.matched,
                      EI = iI.score + (JI.boost || 0);
                    if (mI(new uI(JI, xI.source, pI, EI)), "object" == typeof JI.section && "dynamic" === JI.section.rank) {
                      let {
                        name: II
                      } = JI.section;
                      rI || (rI = Object.create(null)), rI[II] = Math.max(EI, rI[II] || -1e9)
                    }
                  }
              }
            } if (pI) {
            let II = Object.create(null),
              JI = 0,
              mI = (II, JI) => ("dynamic" === II.rank && "dynamic" === JI.rank ? rI[JI.name] - rI[II.name] : 0) || ("number" == typeof II.rank ? II.rank : 1e9) - ("number" == typeof JI.rank ? JI.rank : 1e9) || (II.name < JI.name ? -1 : 1);
            for (let iI of pI.sort(mI)) JI -= 1e5, II[iI.name] = JI;
            for (let pI of iI) {
              let {
                section: JI
              } = pI.completion;
              JI && (pI.score += II["string" == typeof JI ? JI : JI.name])
            }
          }
          let gI = [],
            wI = null,
            MI = EI.compareCompletions;
          for (let uI of iI.sort(((II, JI) => JI.score - II.score || MI(II.completion, JI.completion)))) {
            let II = uI.completion;
            !wI || wI.label != II.label || wI.detail != II.detail || null != wI.type && null != II.type && wI.type != II.type || wI.apply != II.apply || wI.boost != II.boost ? gI.push(uI) : NI(uI.completion) > NI(wI) && (gI[gI.length - 1] = uI), wI = uI.completion
          }
          return gI
        }(II, JI);
        if (!EI.length) return pI && II.some((II => II.isPending)) ? pI.setDisabled() : null;
        let gI = JI.facet(ZI).selectOnOpen ? 0 : -1;
        if (pI && pI.selected != gI && -1 != pI.selected) {
          let II = pI.options[pI.selected].completion;
          for (let JI = 0; JI < EI.length; JI++)
            if (EI[JI].completion == II) {
              gI = JI;
              break
            }
        }
        return new AI(EI, GI(iI, gI), {
          pos: II.reduce(((II, JI) => JI.hasResult() ? Math.min(II, JI.from) : II), 1e8),
          create: dI,
          above: rI.aboveCursor
        }, pI ? pI.timestamp : Date.now(), gI, !1)
      }
      map(II) {
        return new AI(this.options, this.attrs, {
          ...this.tooltip,
          pos: II.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new AI(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class VI {
      constructor(II, JI, iI) {
        this.active = II, this.id = JI, this.open = iI
      }
      static start() {
        return new VI(jI, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(II) {
        let {
          state: JI
        } = II, iI = JI.facet(ZI), pI = (iI.override || JI.languageDataAt("autocomplete", xI(JI)).map(LI)).map((JI => (this.active.find((II => II.source == JI)) || new fI(JI, this.active.some((II => 0 != II.state)) ? 1 : 0)).update(II, iI)));
        pI.length == this.active.length && pI.every(((II, JI) => II == this.active[JI])) && (pI = this.active);
        let rI = this.open,
          mI = II.effects.some((II => II.is(tI)));
        rI && II.docChanged && (rI = rI.map(II.changes)), II.selection || pI.some((JI => JI.hasResult() && II.changes.touchesRange(JI.from, JI.to))) || ! function(II, JI) {
          if (II == JI) return !0;
          for (let iI = 0, pI = 0;;) {
            for (; iI < II.length && !II[iI].hasResult();) iI++;
            for (; pI < JI.length && !JI[pI].hasResult();) pI++;
            let rI = iI == II.length,
              mI = pI == JI.length;
            if (rI || mI) return rI == mI;
            if (II[iI++].result != JI[pI++].result) return !1
          }
        }(pI, this.active) || mI ? rI = AI.build(pI, JI, this.id, rI, iI, mI) : rI && rI.disabled && !pI.some((II => II.isPending)) && (rI = null), !rI && pI.every((II => !II.isPending)) && pI.some((II => II.hasResult())) && (pI = pI.map((II => II.hasResult() ? new fI(II.source, 0) : II)));
        for (let EI of II.effects) EI.is(cI) && (rI = rI && rI.setSelected(EI.value, this.id));
        return pI == this.active && rI == this.open ? this : new VI(pI, this.id, rI)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? bI : WI
      }
    }
    const bI = {
        "aria-autocomplete": "list"
      },
      WI = {};

    function GI(II, JI) {
      let iI = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": II
      };
      return JI > -1 && (iI["aria-activedescendant"] = II + "-" + JI), iI
    }
    const jI = [];

    function oI(II, JI) {
      if (II.isUserEvent("input.complete")) {
        let iI = II.annotation(eI);
        if (iI && JI.activateOnCompletion(iI)) return 12
      }
      let iI = II.isUserEvent("input.type");
      return iI && JI.activateOnTyping ? 5 : iI ? 1 : II.isUserEvent("delete.backward") ? 2 : II.selection ? 8 : II.docChanged ? 16 : 0
    }
    class fI {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = II, this.state = JI, this.explicit = iI
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(II, JI) {
        let iI = oI(II, JI),
          pI = this;
        (8 & iI || 16 & iI && this.touches(II)) && (pI = new fI(pI.source, 0)), 4 & iI && 0 == pI.state && (pI = new fI(this.source, 1)), pI = pI.updateFor(II, iI);
        for (let rI of II.effects)
          if (rI.is(XI)) pI = new fI(pI.source, 1, rI.value);
          else if (rI.is(HI)) pI = new fI(pI.source, 0);
        else if (rI.is(tI))
          for (let II of rI.value) II.source == pI.source && (pI = II);
        return pI
      }
      updateFor(II, JI) {
        return this.map(II.changes)
      }
      map(II) {
        return this
      }
      touches(II) {
        return II.changes.touchesRange(xI(II.state))
      }
    }
    class sI extends fI {
      constructor(II, JI, iI, pI, rI, mI) {
        super(II, 3, JI), this.limit = iI, this.result = pI, this.from = rI, this.to = mI
      }
      hasResult() {
        return !0
      }
      updateFor(II, JI) {
        var iI;
        if (!(3 & JI)) return this.map(II.changes);
        let pI = this.result;
        pI.map && !II.changes.empty && (pI = pI.map(pI, II.changes));
        let rI = II.changes.mapPos(this.from),
          mI = II.changes.mapPos(this.to, 1),
          gI = xI(II.state);
        if (gI > mI || !pI || 2 & JI && (xI(II.startState) == this.from || gI < this.limit)) return new fI(this.source, 4 & JI ? 1 : 0);
        let wI = II.changes.mapPos(this.limit);
        return function(II, JI, iI, pI) {
          if (!II) return !1;
          let rI = JI.sliceDoc(iI, pI);
          return "function" == typeof II ? II(rI, iI, pI, JI) : kI(II, !0).test(rI)
        }(pI.validFor, II.state, rI, mI) ? new sI(this.source, this.explicit, wI, pI, rI, mI) : pI.update && (pI = pI.update(pI, rI, mI, new EI(II.state, gI, !1))) ? new sI(this.source, this.explicit, wI, pI, pI.from, null !== (iI = pI.to) && void 0 !== iI ? iI : xI(II.state)) : new fI(this.source, 1, this.explicit)
      }
      map(II) {
        if (II.empty) return this;
        return (this.result.map ? this.result.map(this.result, II) : this.result) ? new sI(this.source, this.explicit, II.mapPos(this.limit), this.result, II.mapPos(this.from), II.mapPos(this.to, 1)) : new fI(this.source, 0)
      }
      touches(II) {
        return II.changes.touchesRange(this.from, this.to)
      }
    }
    const tI = pI.x.define({
        map: (II, JI) => II.map((II => II.map(JI)))
      }),
      SI = pI.z.define({
        create: () => VI.start(),
        update: (II, JI) => II.update(JI),
        provide: II => [rI.ab.from(II, (II => II.tooltip)), rI.k.contentAttributes.from(II, (II => II.attrs))]
      });

    function TI(II, JI) {
      const iI = JI.completion.apply || JI.completion.label;
      let pI = II.state.field(SI).active.find((II => II.source == JI.source));
      return pI instanceof sI && ("string" == typeof iI ? II.dispatch({
        ...PI(II.state, iI, pI.from, pI.to),
        annotations: eI.of(JI.completion)
      }) : iI(II, JI.completion, pI.from, pI.to), !0)
    }
    const dI = FI(SI, TI);

    function aI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return iI => {
        let pI = iI.state.field(SI, !1);
        if (!pI || !pI.open || pI.open.disabled || Date.now() - pI.open.timestamp < iI.state.facet(ZI).interactionDelay) return !1;
        let mI, EI = 1;
        "page" == JI && (mI = (0, rI.y)(iI, pI.open.tooltip)) && (EI = Math.max(2, Math.floor(mI.dom.offsetHeight / mI.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: gI
        } = pI.open.options, wI = pI.open.selected > -1 ? pI.open.selected + EI * (II ? 1 : -1) : II ? 0 : gI - 1;
        return wI < 0 ? wI = "page" == JI ? 0 : gI - 1 : wI >= gI && (wI = "page" == JI ? gI - 1 : 0), iI.dispatch({
          effects: cI.of(wI)
        }), !0
      }
    }
    const OI = II => !!II.state.field(SI, !1) && (II.dispatch({
      effects: XI.of(!0)
    }), !0);
    class YI {
      constructor(II, JI) {
        this.active = II, this.context = JI, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const RI = rI.o.fromClass(class {
        constructor(II) {
          this.view = II, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let JI of II.state.field(SI).active) JI.isPending && this.startQuery(JI)
        }
        update(II) {
          let JI = II.state.field(SI),
            iI = II.state.facet(ZI);
          if (!II.selectionSet && !II.docChanged && II.startState.field(SI) == JI) return;
          let pI = II.transactions.some((II => {
            let JI = oI(II, iI);
            return 8 & JI || (II.selection || II.docChanged) && !(3 & JI)
          }));
          for (let gI = 0; gI < this.running.length; gI++) {
            let JI = this.running[gI];
            if (pI || JI.context.abortOnDocChange && II.docChanged || JI.updates.length + II.transactions.length > 50 && Date.now() - JI.time > 1e3) {
              for (let II of JI.context.abortListeners) try {
                II()
              } catch (EI) {
                (0, rI.Q)(this.view.state, EI)
              }
              JI.context.abortListeners = null, this.running.splice(gI--, 1)
            } else JI.updates.push(...II.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), II.transactions.some((II => II.effects.some((II => II.is(XI))))) && (this.pendingStart = !0);
          let mI = this.pendingStart ? 50 : iI.activateOnTypingDelay;
          if (this.debounceUpdate = JI.active.some((II => II.isPending && !this.running.some((JI => JI.active.source == II.source)))) ? setTimeout((() => this.startUpdate()), mI) : -1, 0 != this.composing)
            for (let rI of II.transactions) rI.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && rI.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: II
          } = this.view, JI = II.field(SI);
          for (let iI of JI.active) iI.isPending && !this.running.some((II => II.active.source == iI.source)) && this.startQuery(iI);
          this.running.length && JI.open && JI.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(ZI).updateSyncTime))
        }
        startQuery(II) {
          let {
            state: JI
          } = this.view, iI = xI(JI), pI = new EI(JI, iI, II.explicit, this.view), mI = new YI(II, pI);
          this.running.push(mI), Promise.resolve(II.source(pI)).then((II => {
            mI.context.aborted || (mI.done = II || null, this.scheduleAccept())
          }), (II => {
            this.view.dispatch({
              effects: HI.of(null)
            }), (0, rI.Q)(this.view.state, II)
          }))
        }
        scheduleAccept() {
          this.running.every((II => void 0 !== II.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(ZI).updateSyncTime))
        }
        accept() {
          var II;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let JI = [],
            iI = this.view.state.facet(ZI),
            pI = this.view.state.field(SI);
          for (let rI = 0; rI < this.running.length; rI++) {
            let mI = this.running[rI];
            if (void 0 === mI.done) continue;
            if (this.running.splice(rI--, 1), mI.done) {
              let pI = xI(mI.updates.length ? mI.updates[0].startState : this.view.state),
                rI = Math.min(pI, mI.done.from + (mI.active.explicit ? 0 : 1)),
                EI = new sI(mI.active.source, mI.active.explicit, rI, mI.done, mI.done.from, null !== (II = mI.done.to) && void 0 !== II ? II : pI);
              for (let II of mI.updates) EI = EI.update(II, iI);
              if (EI.hasResult()) {
                JI.push(EI);
                continue
              }
            }
            let EI = pI.active.find((II => II.source == mI.active.source));
            if (EI && EI.isPending)
              if (null == mI.done) {
                let II = new fI(mI.active.source, 0);
                for (let JI of mI.updates) II = II.update(JI, iI);
                II.isPending || JI.push(II)
              } else this.startQuery(EI)
          }(JI.length || pI.open && pI.open.disabled) && this.view.dispatch({
            effects: tI.of(JI)
          })
        }
      }, {
        eventHandlers: {
          blur(II) {
            let JI = this.view.state.field(SI, !1);
            if (JI && JI.tooltip && this.view.state.facet(ZI).closeOnBlur) {
              let iI = JI.open && (0, rI.y)(this.view, JI.open.tooltip);
              iI && iI.dom.contains(II.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: HI.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: XI.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      QI = "object" == typeof navigator && /Win/.test(navigator.platform),
      UI = pI.r.highest(rI.k.domEventHandlers({
        keydown(II, JI) {
          let iI = JI.state.field(SI, !1);
          if (!iI || !iI.open || iI.open.disabled || iI.open.selected < 0 || II.key.length > 1 || II.ctrlKey && (!QI || !II.altKey) || II.metaKey) return !1;
          let pI = iI.open.options[iI.open.selected],
            rI = iI.active.find((II => II.source == pI.source)),
            mI = pI.completion.commitCharacters || rI.result.commitCharacters;
          return mI && mI.indexOf(II.key) > -1 && TI(JI, pI), !1
        }
      })),
      lI = rI.k.baseTheme({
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
    class vI {
      constructor(II, JI, iI, pI) {
        this.field = II, this.line = JI, this.from = iI, this.to = pI
      }
    }
    class zI {
      constructor(II, JI, iI) {
        this.field = II, this.from = JI, this.to = iI
      }
      map(II) {
        let JI = II.mapPos(this.from, -1, pI.o.TrackDel),
          iI = II.mapPos(this.to, 1, pI.o.TrackDel);
        return null == JI || null == iI ? null : new zI(this.field, JI, iI)
      }
    }
    class BI {
      constructor(II, JI) {
        this.lines = II, this.fieldPositions = JI
      }
      instantiate(II, JI) {
        let iI = [],
          pI = [JI],
          rI = II.doc.lineAt(JI),
          EI = /^\s*/.exec(rI.text)[0];
        for (let wI of this.lines) {
          if (iI.length) {
            let iI = EI,
              rI = /^\t*/.exec(wI)[0].length;
            for (let JI = 0; JI < rI; JI++) iI += II.facet(mI.bb);
            pI.push(JI + iI.length - rI), wI = iI + wI.slice(rI)
          }
          iI.push(wI), JI += wI.length + 1
        }
        let gI = this.fieldPositions.map((II => new zI(II.field, pI[II.line] + II.from, pI[II.line] + II.to)));
        return {
          text: iI,
          Lk: gI
        }
      }
      static parse(II) {
        let JI, iI = [],
          pI = [],
          rI = [];
        for (let mI of II.split(/\r\n?|\n/)) {
          for (; JI = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(mI);) {
            let II = JI[1] ? +JI[1] : null,
              EI = JI[2] || JI[3] || "",
              gI = -1,
              wI = EI.replace(/\\[{}]/g, (II => II[1]));
            for (let JI = 0; JI < iI.length; JI++)(null != II ? iI[JI].seq == II : wI && iI[JI].name == wI) && (gI = JI);
            if (gI < 0) {
              let JI = 0;
              for (; JI < iI.length && (null == II || null != iI[JI].seq && iI[JI].seq < II);) JI++;
              iI.splice(JI, 0, {
                seq: II,
                name: wI
              }), gI = JI;
              for (let II of rI) II.field >= gI && II.field++
            }
            for (let iI of rI)
              if (iI.line == pI.length && iI.from > JI.index) {
                let II = JI[2] ? 3 + (JI[1] || "").length : 2;
                iI.from -= II, iI.to -= II
              } rI.push(new vI(gI, pI.length, JI.index, JI.index + wI.length)), mI = mI.slice(0, JI.index) + EI + mI.slice(JI.index + JI[0].length)
          }
          mI = mI.replace(/\\([{}])/g, ((II, JI, iI) => {
            for (let mI of rI) mI.line == pI.length && mI.from > iI && (mI.from--, mI.to--);
            return JI
          })), pI.push(mI)
        }
        return new BI(pI, rI)
      }
    }
    let IJ = rI.e.widget({
        widget: new class extends rI.q {
          toDOM() {
            let II = document.createElement("span");
            return II.className = "cm-snippetFieldPosition", II
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      JJ = rI.e.mark({
        class: "cm-snippetField"
      });
    class iJ {
      constructor(II, JI) {
        this.Lk = II, this.active = JI, this.deco = rI.e.set(II.map((II => (II.from == II.to ? IJ : JJ).range(II.from, II.to))), !0)
      }
      map(II) {
        let JI = [];
        for (let iI of this.Lk) {
          let pI = iI.map(II);
          if (!pI) return null;
          JI.push(pI)
        }
        return new iJ(JI, this.active)
      }
      selectionInsideField(II) {
        return II.Lk.every((II => this.Lk.some((JI => JI.field == this.active && JI.from <= II.from && JI.to >= II.to))))
      }
    }
    const pJ = pI.x.define({
        map: (II, JI) => II && II.map(JI)
      }),
      rJ = pI.x.define(),
      mJ = pI.z.define({
        create: () => null,
        update(II, JI) {
          for (let iI of JI.effects) {
            if (iI.is(pJ)) return iI.value;
            if (iI.is(rJ) && II) return new iJ(II.Lk, iI.value)
          }
          return II && JI.docChanged && (II = II.map(JI.changes)), II && JI.selection && !II.selectionInsideField(JI.selection) && (II = null), II
        },
        provide: II => rI.k.lr.from(II, (II => II ? II.deco : rI.e.none))
      });

    function EJ(II, JI) {
      return pI.k.create(II.filter((II => II.field == JI)).map((II => pI.k.range(II.from, II.to))))
    }

    function gJ(II) {
      let JI = BI.parse(II);
      return (II, iI, rI, mI) => {
        let {
          text: EI,
          Lk: gI
        } = JI.instantiate(II.state, rI), {
          main: wI
        } = II.state.selection, MI = {
          changes: {
            from: rI,
            to: mI == wI.from ? wI.to : mI,
            insert: pI.B.of(EI)
          },
          scrollIntoView: !0,
          annotations: iI ? [eI.of(iI), pI.D.userEvent.of("input.complete")] : void 0
        };
        if (gI.length && (MI.selection = EJ(gI, 0)), gI.some((II => II.field > 0))) {
          let JI = new iJ(gI, 0),
            iI = MI.effects = [pJ.of(JI)];
          void 0 === II.state.field(mJ, !1) && iI.push(pI.x.appendConfig.of([mJ, xJ, eJ, lI]))
        }
        II.dispatch(II.state.update(MI))
      }
    }

    function wJ(II) {
      return JI => {
        let {
          state: iI,
          dispatch: pI
        } = JI, rI = iI.field(mJ, !1);
        if (!rI || II < 0 && 0 == rI.active) return !1;
        let mI = rI.active + II,
          EI = II > 0 && !rI.Lk.some((JI => JI.field == mI + II));
        return pI(iI.update({
          selection: EJ(rI.Lk, mI),
          effects: pJ.of(EI ? null : new iJ(rI.Lk, mI)),
          scrollIntoView: !0
        })), !0
      }
    }
    const MJ = [{
        key: "Tab",
        run: wJ(1),
        shift: wJ(-1)
      }, {
        key: "Escape",
        run: II => {
          let {
            state: JI,
            dispatch: iI
          } = II;
          return !!JI.field(mJ, !1) && (iI(JI.update({
            effects: pJ.of(null)
          })), !0)
        }
      }],
      uJ = pI.n.define({
        combine: II => II.length ? II[0] : MJ
      }),
      xJ = pI.r.highest(rI.L.compute([uJ], (II => II.facet(uJ))));

    function kJ(II, JI) {
      return {
        ...JI,
        apply: gJ(II)
      }
    }
    const eJ = rI.k.domEventHandlers({
      mousedown(II, JI) {
        let iI, pI = JI.state.field(mJ, !1);
        if (!pI || null == (iI = JI.posAtCoords({
            x: II.clientX,
            y: II.clientY
          }))) return !1;
        let rI = pI.Lk.find((II => II.from <= iI && II.to >= iI));
        return !(!rI || rI.field == pI.active) && (JI.dispatch({
          selection: EJ(pI.Lk, rI.field),
          effects: pJ.of(pI.Lk.some((II => II.field > rI.field)) ? new iJ(pI.Lk, rI.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const PJ = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      DJ = pI.x.define({
        map(II, JI) {
          let iI = JI.mapPos(II, -1, pI.o.TrackAfter);
          return null == iI ? void 0 : iI
        }
      }),
      LJ = new class extends pI.w {};
    LJ.startSide = 1, LJ.endSide = -1;
    const XJ = pI.z.define({
      create: () => pI.v.empty,
      update(II, JI) {
        if (II = II.map(JI.changes), JI.selection) {
          let iI = JI.state.doc.lineAt(JI.selection.main.head);
          II = II.update({
            filter: II => II >= iI.from && II <= iI.to
          })
        }
        for (let iI of JI.effects) iI.is(DJ) && (II = II.update({
          add: [LJ.range(iI.value, iI.value + 1)]
        }));
        return II
      }
    });

    function HJ() {
      return [yJ, XJ]
    }
    const qJ = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function hJ(II) {
      for (let JI = 0; JI < 16; JI += 2)
        if (qJ.charCodeAt(JI) == II) return qJ.charAt(JI + 1);
      return (0, pI.V)(II < 128 ? II : II + 1)
    }

    function ZJ(II, JI) {
      return II.languageDataAt("closeBrackets", JI)[0] || PJ
    }
    const KJ = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      yJ = rI.k.inputHandler.of(((II, JI, iI, rI) => {
        if ((KJ ? II.composing : II.compositionStarted) || II.state.readOnly) return !1;
        let mI = II.state.selection.main;
        if (rI.length > 2 || 2 == rI.length && 1 == (0, pI.H)((0, pI.G)(rI, 0)) || JI != mI.from || iI != mI.to) return !1;
        let EI = function(II, JI) {
          let iI = ZJ(II, II.selection.main.head),
            rI = iI.brackets || PJ.brackets;
          for (let mI of rI) {
            let EI = hJ((0, pI.G)(mI, 0));
            if (JI == mI) return EI == mI ? AJ(II, mI, rI.indexOf(mI + mI + mI) > -1, iI) : FJ(II, mI, EI, iI.before || PJ.before);
            if (JI == EI && nJ(II, II.selection.main.from)) return NJ(II, mI, EI)
          }
          return null
        }(II.state, rI);
        return !!EI && (II.dispatch(EI), !0)
      })),
      cJ = [{
        key: "Backspace",
        run: II => {
          let {
            state: JI,
            dispatch: iI
          } = II;
          if (JI.readOnly) return !1;
          let rI = ZJ(JI, JI.selection.main.head).brackets || PJ.brackets,
            mI = null,
            EI = JI.changeByRange((II => {
              if (II.empty) {
                let iI = function(II, JI) {
                  let iI = II.sliceString(JI - 2, JI);
                  return (0, pI.H)((0, pI.G)(iI, 0)) == iI.length ? iI : iI.slice(1)
                }(JI.doc, II.head);
                for (let mI of rI)
                  if (mI == iI && CJ(JI.doc, II.head) == hJ((0, pI.G)(mI, 0))) return {
                    changes: {
                      from: II.head - mI.length,
                      to: II.head + mI.length
                    },
                    range: pI.k.cursor(II.head - mI.length)
                  }
              }
              return {
                range: mI = II
              }
            }));
          return mI || iI(JI.update(EI, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !mI
        }
      }];

    function nJ(II, JI) {
      let iI = !1;
      return II.field(XJ).between(0, II.doc.length, (II => {
        II == JI && (iI = !0)
      })), iI
    }

    function CJ(II, JI) {
      let iI = II.sliceString(JI, JI + 2);
      return iI.slice(0, (0, pI.H)((0, pI.G)(iI, 0)))
    }

    function FJ(II, JI, iI, rI) {
      let mI = null,
        EI = II.changeByRange((EI => {
          if (!EI.empty) return {
            changes: [{
              insert: JI,
              from: EI.from
            }, {
              insert: iI,
              from: EI.to
            }],
            effects: DJ.of(EI.to + JI.length),
            range: pI.k.range(EI.anchor + JI.length, EI.head + JI.length)
          };
          let gI = CJ(II.doc, EI.head);
          return !gI || /\s/.test(gI) || rI.indexOf(gI) > -1 ? {
            changes: {
              insert: JI + iI,
              from: EI.head
            },
            effects: DJ.of(EI.head + JI.length),
            range: pI.k.cursor(EI.head + JI.length)
          } : {
            range: mI = EI
          }
        }));
      return mI ? null : II.update(EI, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function NJ(II, JI, iI) {
      let rI = null,
        mI = II.changeByRange((JI => JI.empty && CJ(II.doc, JI.head) == iI ? {
          changes: {
            from: JI.head,
            to: JI.head + iI.length,
            insert: iI
          },
          range: pI.k.cursor(JI.head + iI.length)
        } : rI = {
          range: JI
        }));
      return rI ? null : II.update(mI, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function AJ(II, JI, iI, rI) {
      let EI = rI.stringPrefixes || PJ.stringPrefixes,
        gI = null,
        wI = II.changeByRange((rI => {
          if (!rI.empty) return {
            changes: [{
              insert: JI,
              from: rI.from
            }, {
              insert: JI,
              from: rI.to
            }],
            effects: DJ.of(rI.to + JI.length),
            range: pI.k.range(rI.anchor + JI.length, rI.head + JI.length)
          };
          let wI, MI = rI.head,
            uI = CJ(II.doc, MI);
          if (uI == JI) {
            if (VJ(II, MI)) return {
              changes: {
                insert: JI + JI,
                from: MI
              },
              effects: DJ.of(MI + JI.length),
              range: pI.k.cursor(MI + JI.length)
            };
            if (nJ(II, MI)) {
              let rI = iI && II.sliceDoc(MI, MI + 3 * JI.length) == JI + JI + JI ? JI + JI + JI : JI;
              return {
                changes: {
                  from: MI,
                  to: MI + rI.length,
                  insert: rI
                },
                range: pI.k.cursor(MI + rI.length)
              }
            }
          } else {
            if (iI && II.sliceDoc(MI - 2 * JI.length, MI) == JI + JI && (wI = bJ(II, MI - 2 * JI.length, EI)) > -1 && VJ(II, wI)) return {
              changes: {
                insert: JI + JI + JI + JI,
                from: MI
              },
              effects: DJ.of(MI + JI.length),
              range: pI.k.cursor(MI + JI.length)
            };
            if (II.charCategorizer(MI)(uI) != pI.i.Word && bJ(II, MI, EI) > -1 && ! function(II, JI, iI, pI) {
                let rI = (0, mI.pb)(II).resolveInner(JI, -1),
                  EI = pI.reduce(((II, JI) => Math.max(II, JI.length)), 0);
                for (let mI = 0; mI < 5; mI++) {
                  let mI = II.sliceDoc(rI.from, Math.min(rI.to, rI.from + iI.length + EI)),
                    gI = mI.indexOf(iI);
                  if (!gI || gI > -1 && pI.indexOf(mI.slice(0, gI)) > -1) {
                    let JI = rI.firstChild;
                    for (; JI && JI.from == rI.from && JI.to - JI.from > iI.length + gI;) {
                      if (II.sliceDoc(JI.to - iI.length, JI.to) == iI) return !1;
                      JI = JI.firstChild
                    }
                    return !0
                  }
                  let wI = rI.to == JI && rI.parent;
                  if (!wI) break;
                  rI = wI
                }
                return !1
              }(II, MI, JI, EI)) return {
              changes: {
                insert: JI + JI,
                from: MI
              },
              effects: DJ.of(MI + JI.length),
              range: pI.k.cursor(MI + JI.length)
            }
          }
          return {
            range: gI = rI
          }
        }));
      return gI ? null : II.update(wI, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function VJ(II, JI) {
      let iI = (0, mI.pb)(II).resolveInner(JI + 1);
      return iI.parent && iI.from == JI
    }

    function bJ(II, JI, iI) {
      let rI = II.charCategorizer(JI);
      if (rI(II.sliceDoc(JI - 1, JI)) != pI.i.Word) return JI;
      for (let mI of iI) {
        let iI = JI - mI.length;
        if (II.sliceDoc(iI, JI) == mI && rI(II.sliceDoc(iI - 1, iI)) != pI.i.Word) return iI
      }
      return -1
    }

    function WJ() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [UI, SI, ZI.of(II), RI, jJ, lI]
    }
    const GJ = [{
        key: "Ctrl-Space",
        run: OI
      }, {
        mac: "Alt-`",
        run: OI
      }, {
        mac: "Alt-i",
        run: OI
      }, {
        key: "Escape",
        run: II => {
          let JI = II.state.field(SI, !1);
          return !(!JI || !JI.active.some((II => 0 != II.state))) && (II.dispatch({
            effects: HI.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: aI(!0)
      }, {
        key: "ArrowUp",
        run: aI(!1)
      }, {
        key: "PageDown",
        run: aI(!0, "page")
      }, {
        key: "PageUp",
        run: aI(!1, "page")
      }, {
        key: "Enter",
        run: II => {
          let JI = II.state.field(SI, !1);
          return !(II.state.readOnly || !JI || !JI.open || JI.open.selected < 0 || JI.open.disabled || Date.now() - JI.open.timestamp < II.state.facet(ZI).interactionDelay) && TI(II, JI.open.options[JI.open.selected])
        }
      }],
      jJ = pI.r.highest(rI.L.computeN([ZI], (II => II.facet(ZI).defaultKeymap ? [GJ] : [])))
  },
  56297: (II, JI, iI) => {
    iI.d(JI, {
      d: () => MI,
      g: () => kI,
      k: () => uI,
      l: () => xI
    });
    var pI = iI(56141);
    class rI {
      constructor(II, JI, iI, pI) {
        this.origin = II, this.changes = JI, this.effects = iI, this.clientID = pI
      }
    }
    class mI {
      constructor(II, JI) {
        this.version = II, this.unconfirmed = JI
      }
    }
    const EI = pI.n.define({
        combine(II) {
          let JI = (0, pI.L)(II, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: II => II
          });
          return null == JI.clientID && (JI.clientID = II.length && II[0].generatedID || ""), JI
        }
      }),
      gI = pI.e.define(),
      wI = pI.z.define({
        create: II => new mI(II.facet(EI).startVersion, []),
        update(II, JI) {
          let iI = JI.annotation(gI);
          if (iI) return iI;
          let {
            sharedEffects: pI,
            clientID: wI
          } = JI.startState.facet(EI), MI = pI(JI);
          return MI.length || !JI.changes.empty ? new mI(II.version, II.unconfirmed.concat(new rI(JI, JI.changes, MI, wI))) : II
        }
      });

    function MI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [wI, EI.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, II))]
    }

    function uI(II, JI) {
      let {
        version: iI,
        unconfirmed: MI
      } = II.field(wI), {
        clientID: uI
      } = II.facet(EI);
      iI += JI.length;
      let xI = [],
        kI = null,
        eI = 0;
      for (let rI of JI) {
        let II = eI < MI.length ? MI[eI] : null;
        II && II.clientID == rI.clientID ? (kI && (kI = kI.map(II.changes, !0)), xI = pI.x.mapEffects(xI, rI.changes), eI++) : (xI = pI.x.mapEffects(xI, rI.changes), rI.effects && (xI = xI.concat(rI.effects)), kI = kI ? kI.compose(rI.changes) : rI.changes)
      }
      if (eI && (MI = MI.slice(eI)), MI.length && (kI && (MI = MI.map((II => {
          let JI = II.changes.map(kI);
          return kI = kI.map(II.changes, !0), new rI(II.origin, JI, pI.x.mapEffects(II.effects, kI), uI)
        }))), xI.length)) {
        let II = MI.reduce(((II, JI) => II.compose(JI.changes)), pI.ChangeSet.empty(MI[0].changes.length));
        xI = pI.x.mapEffects(xI, II)
      }
      return kI ? II.update({
        changes: kI,
        effects: xI,
        annotations: [pI.D.addToHistory.of(!1), pI.D.remote.of(!0), gI.of(new mI(iI, MI))],
        filter: !1
      }) : II.update({
        annotations: [gI.of(new mI(iI, MI))]
      })
    }

    function xI(II) {
      return II.field(wI).unconfirmed
    }

    function kI(II) {
      return II.field(wI).version
    }
  },
  56184: (II, JI, iI) => {
    iI.d(JI, {
      d: () => DJ
    });
    var pI = iI(56169);
    class rI {
      constructor(II, JI, iI, pI, rI, mI, EI, gI, wI) {
        let MI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          uI = arguments.length > 10 ? arguments[10] : void 0;
        this.p = II, this.stack = JI, this.state = iI, this.reducePos = pI, this.pos = rI, this.score = mI, this.buffer = EI, this.bufferBase = gI, this.curContext = wI, this.lookAhead = MI, this.parent = uI
      }
      toString() {
        return `[${this.stack.filter(((II,JI)=>JI%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pI = II.parser.context;
        return new rI(II, [], JI, iI, iI, 0, [], 0, pI ? new mI(pI, pI.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(II, JI) {
        this.stack.push(this.state, JI, this.bufferBase + this.buffer.length), this.state = II
      }
      reduce(II) {
        var JI;
        let iI = II >> 19,
          pI = 65535 & II,
          {
            parser: rI
          } = this.p,
          mI = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          EI = rI.dynamicPrecedence(pI);
        if (EI && (this.score += EI), 0 == iI) return this.pushState(rI.getGoto(this.state, pI, !0), this.reducePos), pI < rI.minRepeatTerm && this.storeNode(pI, this.reducePos, this.reducePos, mI ? 8 : 4, !0), void this.reduceContext(pI, this.reducePos);
        let gI = this.stack.length - 3 * (iI - 1) - (262144 & II ? 6 : 0),
          wI = gI ? this.stack[gI - 2] : this.p.Lk[0].from,
          MI = this.reducePos - wI;
        MI >= 2e3 && !(null === (JI = this.p.parser.nodeSet.types[pI]) || void 0 === JI ? void 0 : JI.isAnonymous) && (wI == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = MI) : this.p.lastBigReductionSize < MI && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = wI, this.p.lastBigReductionSize = MI));
        let uI = gI ? this.stack[gI - 1] : 0,
          xI = this.bufferBase + this.buffer.length - uI;
        if (pI < rI.minRepeatTerm || 131072 & II) {
          let II = rI.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(pI, wI, II, xI + 4, !0)
        }
        if (262144 & II) this.state = this.stack[gI];
        else {
          let II = this.stack[gI - 3];
          this.state = rI.getGoto(II, pI, !0)
        }
        for (; this.stack.length > gI;) this.stack.pop();
        this.reduceContext(pI, wI)
      }
      storeNode(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          rI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == II && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let II = this,
            pI = this.buffer.length;
          if (0 == pI && II.parent && (pI = II.bufferBase - II.parent.bufferBase, II = II.parent), pI > 0 && 0 == II.buffer[pI - 4] && II.buffer[pI - 1] > -1) {
            if (JI == iI) return;
            if (II.buffer[pI - 2] >= JI) return void(II.buffer[pI - 2] = iI)
          }
        }
        if (rI && this.pos != iI) {
          let rI = this.buffer.length;
          if (rI > 0 && (0 != this.buffer[rI - 4] || this.buffer[rI - 1] < 0)) {
            let II = !1;
            for (let JI = rI; JI > 0 && this.buffer[JI - 2] > iI; JI -= 4)
              if (this.buffer[JI - 1] >= 0) {
                II = !0;
                break
              } if (II)
              for (; rI > 0 && this.buffer[rI - 2] > iI;) this.buffer[rI] = this.buffer[rI - 4], this.buffer[rI + 1] = this.buffer[rI - 3], this.buffer[rI + 2] = this.buffer[rI - 2], this.buffer[rI + 3] = this.buffer[rI - 1], rI -= 4, pI > 4 && (pI -= 4)
          }
          this.buffer[rI] = II, this.buffer[rI + 1] = JI, this.buffer[rI + 2] = iI, this.buffer[rI + 3] = pI
        } else this.buffer.push(II, JI, iI, pI)
      }
      shift(II, JI, iI, pI) {
        if (131072 & II) this.pushState(65535 & II, this.pos);
        else if (0 == (262144 & II)) {
          let rI = II,
            {
              parser: mI
            } = this.p;
          this.pos = pI;
          let EI = mI.stateFlag(rI, 1);
          !EI && (pI > iI || JI <= mI.maxNode) && (this.reducePos = pI), this.pushState(rI, EI ? iI : Math.min(iI, this.reducePos)), this.shiftContext(JI, iI), JI <= mI.maxNode && this.buffer.push(JI, iI, pI, 4)
        } else this.pos = pI, this.shiftContext(JI, iI), JI <= this.p.parser.maxNode && this.buffer.push(JI, iI, pI, 4)
      }
      apply(II, JI, iI, pI) {
        65536 & II ? this.reduce(II) : this.shift(II, JI, iI, pI)
      }
      useNode(II, JI) {
        let iI = this.p.reused.length - 1;
        (iI < 0 || this.p.reused[iI] != II) && (this.p.reused.push(II), iI++);
        let pI = this.pos;
        this.reducePos = this.pos = pI + II.length, this.pushState(JI, pI), this.buffer.push(iI, pI, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, II, this, this.p.stream.reset(this.pos - II.length)))
      }
      split() {
        let II = this,
          JI = II.buffer.length;
        for (; JI > 0 && II.buffer[JI - 2] > II.reducePos;) JI -= 4;
        let iI = II.buffer.slice(JI),
          pI = II.bufferBase + JI;
        for (; II && pI == II.bufferBase;) II = II.parent;
        return new rI(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, iI, pI, this.curContext, this.lookAhead, II)
      }
      recoverByDelete(II, JI) {
        let iI = II <= this.p.parser.maxNode;
        iI && this.storeNode(II, this.pos, JI, 4), this.storeNode(0, this.pos, JI, iI ? 8 : 4), this.pos = this.reducePos = JI, this.score -= 190
      }
      canShift(II) {
        for (let JI = new EI(this);;) {
          let iI = this.p.parser.stateSlot(JI.state, 4) || this.p.parser.hasAction(JI.state, II);
          if (0 == iI) return !1;
          if (0 == (65536 & iI)) return !0;
          JI.reduce(iI)
        }
      }
      recoverByInsert(II) {
        if (this.stack.length >= 300) return [];
        let JI = this.p.parser.nextStates(this.state);
        if (JI.length > 8 || this.stack.length >= 120) {
          let iI = [];
          for (let pI, rI = 0; rI < JI.length; rI += 2)(pI = JI[rI + 1]) != this.state && this.p.parser.hasAction(pI, II) && iI.push(JI[rI], pI);
          if (this.stack.length < 120)
            for (let II = 0; iI.length < 8 && II < JI.length; II += 2) {
              let pI = JI[II + 1];
              iI.some(((II, JI) => 1 & JI && II == pI)) || iI.push(JI[II], pI)
            }
          JI = iI
        }
        let iI = [];
        for (let pI = 0; pI < JI.length && iI.length < 4; pI += 2) {
          let II = JI[pI + 1];
          if (II == this.state) continue;
          let rI = this.split();
          rI.pushState(II, this.pos), rI.storeNode(0, rI.pos, rI.pos, 4, !0), rI.shiftContext(JI[pI], this.pos), rI.reducePos = this.pos, rI.score -= 200, iI.push(rI)
        }
        return iI
      }
      forceReduce() {
        let {
          parser: II
        } = this.p, JI = II.stateSlot(this.state, 5);
        if (0 == (65536 & JI)) return !1;
        if (!II.validAction(this.state, JI)) {
          let iI = JI >> 19,
            pI = 65535 & JI,
            rI = this.stack.length - 3 * iI;
          if (rI < 0 || II.getGoto(this.stack[rI], pI, !1) < 0) {
            let II = this.findForcedReduction();
            if (null == II) return !1;
            JI = II
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(JI), !0
      }
      findForcedReduction() {
        let {
          parser: II
        } = this.p, JI = [], iI = (pI, rI) => {
          if (!JI.includes(pI)) return JI.push(pI), II.allActions(pI, (JI => {
            if (393216 & JI);
            else if (65536 & JI) {
              let iI = (JI >> 19) - rI;
              if (iI > 1) {
                let pI = 65535 & JI,
                  rI = this.stack.length - 3 * iI;
                if (rI >= 0 && II.getGoto(this.stack[rI], pI, !1) >= 0) return iI << 19 | 65536 | pI
              }
            } else {
              let II = iI(JI, rI + 1);
              if (null != II) return II
            }
          }))
        };
        return iI(this.state, 0)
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
          parser: II
        } = this.p;
        return 65535 == II.data[II.stateSlot(this.state, 1)] && !II.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(II) {
        if (this.state != II.state || this.stack.length != II.stack.length) return !1;
        for (let JI = 0; JI < this.stack.length; JI += 3)
          if (this.stack[JI] != II.stack[JI]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(II) {
        return this.p.parser.dialect.flags[II]
      }
      shiftContext(II, JI) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, II, this, this.p.stream.reset(JI)))
      }
      reduceContext(II, JI) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, II, this, this.p.stream.reset(JI)))
      }
      emitContext() {
        let II = this.buffer.length - 1;
        (II < 0 || -3 != this.buffer[II]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let II = this.buffer.length - 1;
        (II < 0 || -4 != this.buffer[II]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(II) {
        if (II != this.curContext.context) {
          let JI = new mI(this.curContext.tracker, II);
          JI.hash != this.curContext.hash && this.emitContext(), this.curContext = JI
        }
      }
      setLookAhead(II) {
        return !(II <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = II, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class mI {
      constructor(II, JI) {
        this.tracker = II, this.context = JI, this.hash = II.strict ? II.hash(JI) : 0
      }
    }
    class EI {
      constructor(II) {
        this.start = II, this.state = II.state, this.stack = II.stack, this.base = this.stack.length
      }
      reduce(II) {
        let JI = 65535 & II,
          iI = II >> 19;
        0 == iI ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (iI - 1);
        let pI = this.start.p.parser.getGoto(this.stack[this.base - 3], JI, !0);
        this.state = pI
      }
    }
    class gI {
      constructor(II, JI, iI) {
        this.stack = II, this.pos = JI, this.index = iI, this.buffer = II.buffer, 0 == this.index && this.maybeNext()
      }
      static create(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.bufferBase + II.buffer.length;
        return new gI(II, JI, JI - II.bufferBase)
      }
      maybeNext() {
        let II = this.stack.parent;
        null != II && (this.index = this.stack.bufferBase - II.bufferBase, this.stack = II, this.buffer = II.buffer)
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
        return new gI(this.stack, this.pos, this.index)
      }
    }

    function wI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof II) return II;
      let iI = null;
      for (let pI = 0, rI = 0; pI < II.length;) {
        let mI = 0;
        for (;;) {
          let JI = II.charCodeAt(pI++),
            iI = !1;
          if (126 == JI) {
            mI = 65535;
            break
          }
          JI >= 92 && JI--, JI >= 34 && JI--;
          let rI = JI - 32;
          if (rI >= 46 && (rI -= 46, iI = !0), mI += rI, iI) break;
          mI *= 46
        }
        iI ? iI[rI++] = mI : iI = new JI(mI)
      }
      return iI
    }
    class MI {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const uI = new MI;
    class xI {
      constructor(II, JI) {
        this.input = II, this.Lk = JI, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = uI, this.rangeIndex = 0, this.pos = this.chunkPos = JI[0].from, this.range = JI[0], this.end = JI[JI.length - 1].to, this.readNext()
      }
      resolveOffset(II, JI) {
        let iI = this.range,
          pI = this.rangeIndex,
          rI = this.pos + II;
        for (; rI < iI.from;) {
          if (!pI) return null;
          let II = this.Lk[--pI];
          rI -= iI.from - II.to, iI = II
        }
        for (; JI < 0 ? rI > iI.to : rI >= iI.to;) {
          if (pI == this.Lk.length - 1) return null;
          let II = this.Lk[++pI];
          rI += II.from - iI.to, iI = II
        }
        return rI
      }
      clipPos(II) {
        if (II >= this.range.from && II < this.range.to) return II;
        for (let JI of this.Lk)
          if (JI.to > II) return Math.max(II, JI.from);
        return this.end
      }
      peek(II) {
        let JI, iI, pI = this.chunkOff + II;
        if (pI >= 0 && pI < this.chunk.length) JI = this.pos + II, iI = this.chunk.charCodeAt(pI);
        else {
          let pI = this.resolveOffset(II, 1);
          if (null == pI) return -1;
          if (JI = pI, JI >= this.chunk2Pos && JI < this.chunk2Pos + this.chunk2.length) iI = this.chunk2.charCodeAt(JI - this.chunk2Pos);
          else {
            let II = this.rangeIndex,
              pI = this.range;
            for (; pI.to <= JI;) pI = this.Lk[++II];
            this.chunk2 = this.input.chunk(this.chunk2Pos = JI), JI + this.chunk2.length > pI.to && (this.chunk2 = this.chunk2.slice(0, pI.to - JI)), iI = this.chunk2.charCodeAt(0)
          }
        }
        return JI >= this.token.lookAhead && (this.token.lookAhead = JI + 1), iI
      }
      acceptToken(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = JI ? this.resolveOffset(JI, -1) : this.pos;
        if (null == iI || iI < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = II, this.token.end = iI
      }
      acceptTokenTo(II, JI) {
        this.token.value = II, this.token.end = JI
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: II,
            chunkPos: JI
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = II, this.chunk2Pos = JI, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let II = this.input.chunk(this.pos),
            JI = this.pos + II.length;
          this.chunk = JI > this.range.to ? II.slice(0, this.range.to - this.pos) : II, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += II; this.pos + II >= this.range.to;) {
          if (this.rangeIndex == this.Lk.length - 1) return this.setDone();
          II -= this.range.to - this.pos, this.range = this.Lk[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += II, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Lk[this.rangeIndex = this.Lk.length - 1], this.chunk = "", this.next = -1
      }
      reset(II, JI) {
        if (JI ? (this.token = JI, JI.start = II, JI.lookAhead = II + 1, JI.value = JI.extended = -1) : this.token = uI, this.pos != II) {
          if (this.pos = II, II == this.end) return this.setDone(), this;
          for (; II < this.range.from;) this.range = this.Lk[--this.rangeIndex];
          for (; II >= this.range.to;) this.range = this.Lk[++this.rangeIndex];
          II >= this.chunkPos && II < this.chunkPos + this.chunk.length ? this.chunkOff = II - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(II, JI) {
        if (II >= this.chunkPos && JI <= this.chunkPos + this.chunk.length) return this.chunk.slice(II - this.chunkPos, JI - this.chunkPos);
        if (II >= this.chunk2Pos && JI <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(II - this.chunk2Pos, JI - this.chunk2Pos);
        if (II >= this.range.from && JI <= this.range.to) return this.input.read(II, JI);
        let iI = "";
        for (let pI of this.Lk) {
          if (pI.from >= JI) break;
          pI.to > II && (iI += this.input.read(Math.max(pI.from, II), Math.min(pI.to, JI)))
        }
        return iI
      }
    }
    class kI {
      constructor(II, JI) {
        this.data = II, this.id = JI
      }
      token(II, JI) {
        let {
          parser: iI
        } = JI.p;
        DI(this.data, II, JI, this.id, iI.data, iI.tokenPrecTable)
      }
    }
    kI.prototype.contextual = kI.prototype.fallback = kI.prototype.extend = !1;
    class eI {
      constructor(II, JI, iI) {
        this.precTable = JI, this.elseToken = iI, this.data = "string" == typeof II ? wI(II) : II
      }
      token(II, JI) {
        let iI = II.pos,
          pI = 0;
        for (;;) {
          let iI = II.next < 0,
            rI = II.resolveOffset(1, 1);
          if (DI(this.data, II, JI, 0, this.data, this.precTable), II.token.value > -1) break;
          if (null == this.elseToken) return;
          if (iI || pI++, null == rI) break;
          II.reset(rI, II.token)
        }
        pI && (II.reset(iI, II.token), II.acceptToken(this.elseToken, pI))
      }
    }
    eI.prototype.contextual = kI.prototype.fallback = kI.prototype.extend = !1;
    class PI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = II, this.contextual = !!JI.contextual, this.fallback = !!JI.fallback, this.extend = !!JI.extend
      }
    }

    function DI(II, JI, iI, pI, rI, mI) {
      let EI = 0,
        gI = 1 << pI,
        {
          dialect: wI
        } = iI.p.parser;
      II: for (; 0 != (gI & II[EI]);) {
        let iI = II[EI + 1];
        for (let xI = EI + 3; xI < iI; xI += 2)
          if ((II[xI + 1] & gI) > 0) {
            let iI = II[xI];
            if (wI.allows(iI) && (-1 == JI.token.value || JI.token.value == iI || XI(iI, JI.token.value, rI, mI))) {
              JI.acceptToken(iI);
              break
            }
          } let pI = JI.next,
          MI = 0,
          uI = II[EI + 2];
        if (!(JI.next < 0 && uI > MI && 65535 == II[iI + 3 * uI - 3])) {
          for (; MI < uI;) {
            let rI = MI + uI >> 1,
              mI = iI + rI + (rI << 1),
              gI = II[mI],
              wI = II[mI + 1] || 65536;
            if (pI < gI) uI = rI;
            else {
              if (!(pI >= wI)) {
                EI = II[mI + 2], JI.advance();
                continue II
              }
              MI = rI + 1
            }
          }
          break
        }
        EI = II[iI + 3 * uI - 1]
      }
    }

    function LI(II, JI, iI) {
      for (let pI, rI = JI; 65535 != (pI = II[rI]); rI++)
        if (pI == iI) return rI - JI;
      return -1
    }

    function XI(II, JI, iI, pI) {
      let rI = LI(iI, pI, JI);
      return rI < 0 || LI(iI, pI, II) < rI
    }
    const HI = "undefined" != typeof process && {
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
    let qI = null;

    function hI(II, JI, iI) {
      let rI = II.cursor(pI.f.IncludeAnonymous);
      for (rI.moveTo(JI);;)
        if (!(iI < 0 ? rI.childBefore(JI) : rI.childAfter(JI)))
          for (;;) {
            if ((iI < 0 ? rI.to < JI : rI.from > JI) && !rI.type.isError) return iI < 0 ? Math.max(0, Math.min(rI.to - 1, JI - 25)) : Math.min(II.length, Math.max(rI.from + 1, JI + 25));
            if (iI < 0 ? rI.prevSibling() : rI.nextSibling()) break;
            if (!rI.parent()) return iI < 0 ? 0 : II.length
          }
    }
    class ZI {
      constructor(II, JI) {
        this.fragments = II, this.nodeSet = JI, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let II = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (II) {
          for (this.safeFrom = II.openStart ? hI(II.tree, II.from + II.offset, 1) - II.offset : II.from, this.safeTo = II.openEnd ? hI(II.tree, II.to + II.offset, -1) - II.offset : II.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(II.tree), this.start.push(-II.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(II) {
        if (II < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= II;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let JI = this.trees.length - 1;
          if (JI < 0) return this.nextFragment(), null;
          let iI = this.trees[JI],
            rI = this.index[JI];
          if (rI == iI.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let mI = iI.children[rI],
            EI = this.start[JI] + iI.positions[rI];
          if (EI > II) return this.nextStart = EI, null;
          if (mI instanceof pI.B) {
            if (EI == II) {
              if (EI < this.safeFrom) return null;
              let II = EI + mI.length;
              if (II <= this.safeTo) {
                let JI = mI.prop(pI.j.lookAhead);
                if (!JI || II + JI < this.fragment.to) return mI
              }
            }
            this.index[JI]++, EI + mI.length >= Math.max(this.safeFrom, II) && (this.trees.push(mI), this.start.push(EI), this.index.push(0))
          } else this.index[JI]++, this.nextStart = EI + mI.length
        }
      }
    }
    class KI {
      constructor(II, JI) {
        this.stream = JI, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = II.tokenizers.map((II => new MI))
      }
      getActions(II) {
        let JI = 0,
          iI = null,
          {
            parser: pI
          } = II.p,
          {
            tokenizers: rI
          } = pI,
          mI = pI.stateSlot(II.state, 3),
          EI = II.curContext ? II.curContext.hash : 0,
          gI = 0;
        for (let wI = 0; wI < rI.length; wI++) {
          if (0 == (1 << wI & mI)) continue;
          let pI = rI[wI],
            MI = this.tokens[wI];
          if ((!iI || pI.fallback) && ((pI.contextual || MI.start != II.pos || MI.mask != mI || MI.context != EI) && (this.updateCachedToken(MI, pI, II), MI.mask = mI, MI.context = EI), MI.lookAhead > MI.end + 25 && (gI = Math.max(MI.lookAhead, gI)), 0 != MI.value)) {
            let rI = JI;
            if (MI.extended > -1 && (JI = this.addActions(II, MI.extended, MI.end, JI)), JI = this.addActions(II, MI.value, MI.end, JI), !pI.extend && (iI = MI, JI > rI)) break
          }
        }
        for (; this.actions.length > JI;) this.actions.pop();
        return gI && II.setLookAhead(gI), iI || II.pos != this.stream.end || (iI = new MI, iI.value = II.p.parser.eofTerm, iI.start = iI.end = II.pos, JI = this.addActions(II, iI.value, iI.end, JI)), this.mainToken = iI, this.actions
      }
      getMainToken(II) {
        if (this.mainToken) return this.mainToken;
        let JI = new MI,
          {
            pos: iI,
            p: pI
          } = II;
        return JI.start = iI, JI.end = Math.min(iI + 1, pI.stream.end), JI.value = iI == pI.stream.end ? pI.parser.eofTerm : 0, JI
      }
      updateCachedToken(II, JI, iI) {
        let pI = this.stream.clipPos(iI.pos);
        if (JI.token(this.stream.reset(pI, II), iI), II.value > -1) {
          let {
            parser: JI
          } = iI.p;
          for (let pI = 0; pI < JI.specialized.length; pI++)
            if (JI.specialized[pI] == II.value) {
              let rI = JI.specializers[pI](this.stream.read(II.start, II.end), iI);
              if (rI >= 0 && iI.p.parser.dialect.allows(rI >> 1)) {
                0 == (1 & rI) ? II.value = rI >> 1 : II.extended = rI >> 1;
                break
              }
            }
        } else II.value = 0, II.end = this.stream.clipPos(pI + 1)
      }
      putAction(II, JI, iI, pI) {
        for (let rI = 0; rI < pI; rI += 3)
          if (this.actions[rI] == II) return pI;
        return this.actions[pI++] = II, this.actions[pI++] = JI, this.actions[pI++] = iI, pI
      }
      addActions(II, JI, iI, pI) {
        let {
          state: rI
        } = II, {
          parser: mI
        } = II.p, {
          data: EI
        } = mI;
        for (let gI = 0; gI < 2; gI++)
          for (let II = mI.stateSlot(rI, gI ? 2 : 1);; II += 3) {
            if (65535 == EI[II]) {
              if (1 != EI[II + 1]) {
                0 == pI && 2 == EI[II + 1] && (pI = this.putAction(NI(EI, II + 2), JI, iI, pI));
                break
              }
              II = NI(EI, II + 2)
            }
            EI[II] == JI && (pI = this.putAction(NI(EI, II + 1), JI, iI, pI))
          }
        return pI
      }
    }
    class yI {
      constructor(II, JI, iI, pI) {
        this.parser = II, this.input = JI, this.Lk = pI, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new xI(JI, pI), this.tokens = new KI(II, this.stream), this.topTerm = II.top[1];
        let {
          from: mI
        } = pI[0];
        this.stacks = [rI.start(this, II.top[0], mI)], this.fragments = iI.length && this.stream.end - mI > 4 * II.bufferLength ? new ZI(iI, II.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let II, JI, iI = this.stacks,
          pI = this.minStackPos,
          rI = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == iI.length) {
          let [II] = iI;
          for (; II.forceReduce() && II.stack.length && II.stack[II.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let mI = 0; mI < iI.length; mI++) {
          let EI = iI[mI];
          for (;;) {
            if (this.tokens.mainToken = null, EI.pos > pI) rI.push(EI);
            else {
              if (this.advanceStack(EI, rI, iI)) continue;
              {
                II || (II = [], JI = []), II.push(EI);
                let iI = this.tokens.getMainToken(EI);
                JI.push(iI.value, iI.end)
              }
            }
            break
          }
        }
        if (!rI.length) {
          let JI = II && function(II) {
            let JI = null;
            for (let iI of II) {
              let II = iI.p.stoppedAt;
              (iI.pos == iI.p.stream.end || null != II && iI.pos > II) && iI.p.parser.stateFlag(iI.state, 2) && (!JI || JI.score < iI.score) && (JI = iI)
            }
            return JI
          }(II);
          if (JI) return HI && console.log("Finish with " + this.stackID(JI)), this.stackToTree(JI);
          if (this.parser.strict) throw HI && II && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + pI);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && II) {
          let iI = null != this.stoppedAt && II[0].pos > this.stoppedAt ? II[0] : this.runRecovery(II, JI, rI);
          if (iI) return HI && console.log("Force-finish " + this.stackID(iI)), this.stackToTree(iI.forceAll())
        }
        if (this.recovering) {
          let II = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (rI.length > II)
            for (rI.sort(((II, JI) => JI.score - II.score)); rI.length > II;) rI.pop();
          rI.some((II => II.reducePos > pI)) && this.recovering--
        } else if (rI.length > 1) {
          II: for (let II = 0; II < rI.length - 1; II++) {
            let JI = rI[II];
            for (let iI = II + 1; iI < rI.length; iI++) {
              let pI = rI[iI];
              if (JI.sameState(pI) || JI.buffer.length > 500 && pI.buffer.length > 500) {
                if (!((JI.score - pI.score || JI.buffer.length - pI.buffer.length) > 0)) {
                  rI.splice(II--, 1);
                  continue II
                }
                rI.splice(iI--, 1)
              }
            }
          }
          rI.length > 12 && (rI.sort(((II, JI) => JI.score - II.score)), rI.splice(12, rI.length - 12))
        }
        this.minStackPos = rI[0].pos;
        for (let mI = 1; mI < rI.length; mI++) rI[mI].pos < this.minStackPos && (this.minStackPos = rI[mI].pos);
        return null
      }
      stopAt(II) {
        if (null != this.stoppedAt && this.stoppedAt < II) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = II
      }
      advanceStack(II, JI, iI) {
        let rI = II.pos,
          {
            parser: mI
          } = this,
          EI = HI ? this.stackID(II) + " -> " : "";
        if (null != this.stoppedAt && rI > this.stoppedAt) return II.forceReduce() ? II : null;
        if (this.fragments) {
          let JI = II.curContext && II.curContext.tracker.strict,
            iI = JI ? II.curContext.hash : 0;
          for (let gI = this.fragments.nodeAt(rI); gI;) {
            let rI = this.parser.nodeSet.types[gI.type.id] == gI.type ? mI.getGoto(II.state, gI.type.id) : -1;
            if (rI > -1 && gI.length && (!JI || (gI.prop(pI.j.contextHash) || 0) == iI)) return II.useNode(gI, rI), HI && console.log(EI + this.stackID(II) + ` (via reuse of ${mI.getName(gI.type.id)})`), !0;
            if (!(gI instanceof pI.B) || 0 == gI.children.length || gI.positions[0] > 0) break;
            let wI = gI.children[0];
            if (!(wI instanceof pI.B && 0 == gI.positions[0])) break;
            gI = wI
          }
        }
        let gI = mI.stateSlot(II.state, 4);
        if (gI > 0) return II.reduce(gI), HI && console.log(EI + this.stackID(II) + ` (via always-reduce ${mI.getName(65535&gI)})`), !0;
        if (II.stack.length >= 8400)
          for (; II.stack.length > 6e3 && II.forceReduce(););
        let wI = this.tokens.getActions(II);
        for (let pI = 0; pI < wI.length;) {
          let gI = wI[pI++],
            MI = wI[pI++],
            uI = wI[pI++],
            xI = pI == wI.length || !iI,
            kI = xI ? II : II.split(),
            eI = this.tokens.mainToken;
          if (kI.apply(gI, MI, eI ? eI.start : kI.pos, uI), HI && console.log(EI + this.stackID(kI) + ` (via ${0==(65536&gI)?"shift":`reduce of ${mI.getName(65535&gI)}`} for ${mI.getName(MI)} @ ${rI}${kI==II?"":", split"})`), xI) return !0;
          kI.pos > rI ? JI.push(kI) : iI.push(kI)
        }
        return !1
      }
      advanceFully(II, JI) {
        let iI = II.pos;
        for (;;) {
          if (!this.advanceStack(II, null, null)) return !1;
          if (II.pos > iI) return cI(II, JI), !0
        }
      }
      runRecovery(II, JI, iI) {
        let pI = null,
          rI = !1;
        for (let mI = 0; mI < II.length; mI++) {
          let EI = II[mI],
            gI = JI[mI << 1],
            wI = JI[1 + (mI << 1)],
            MI = HI ? this.stackID(EI) + " -> " : "";
          if (EI.deadEnd) {
            if (rI) continue;
            if (rI = !0, EI.restart(), HI && console.log(MI + this.stackID(EI) + " (restarted)"), this.advanceFully(EI, iI)) continue
          }
          let uI = EI.split(),
            xI = MI;
          for (let II = 0; II < 10 && uI.forceReduce(); II++) {
            if (HI && console.log(xI + this.stackID(uI) + " (via force-reduce)"), this.advanceFully(uI, iI)) break;
            HI && (xI = this.stackID(uI) + " -> ")
          }
          for (let II of EI.recoverByInsert(gI)) HI && console.log(MI + this.stackID(II) + " (via recover-insert)"), this.advanceFully(II, iI);
          this.stream.end > EI.pos ? (wI == EI.pos && (wI++, gI = 0), EI.recoverByDelete(gI, wI), HI && console.log(MI + this.stackID(EI) + ` (via recover-delete ${this.parser.getName(gI)})`), cI(EI, iI)) : (!pI || pI.score < uI.score) && (pI = uI)
        }
        return pI
      }
      stackToTree(II) {
        return II.close(), pI.B.build({
          buffer: gI.create(II),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Lk[0].from,
          length: II.pos - this.Lk[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(II) {
        let JI = (qI || (qI = new WeakMap)).get(II);
        return JI || qI.set(II, JI = String.fromCodePoint(this.nextStackID++)), JI + II
      }
    }

    function cI(II, JI) {
      for (let iI = 0; iI < JI.length; iI++) {
        let pI = JI[iI];
        if (pI.pos == II.pos && pI.sameState(II)) return void(JI[iI].score < II.score && (JI[iI] = II))
      }
      JI.push(II)
    }
    class nI {
      constructor(II, JI, iI) {
        this.source = II, this.flags = JI, this.disabled = iI
      }
      allows(II) {
        return !this.disabled || 0 == this.disabled[II]
      }
    }
    const CI = II => II;
    class FI extends pI.w {
      constructor(II) {
        if (super(), this.wrappers = [], 14 != II.version) throw new RangeError(`Parser version (${II.version}) doesn't match runtime version (14)`);
        let JI = II.nodeNames.split(" ");
        this.minRepeatTerm = JI.length;
        for (let pI = 0; pI < II.repeatNodeCount; pI++) JI.push("");
        let iI = Object.keys(II.topRules).map((JI => II.topRules[JI][1])),
          rI = [];
        for (let pI = 0; pI < JI.length; pI++) rI.push([]);

        function mI(II, JI, iI) {
          rI[II].push([JI, JI.deserialize(String(iI))])
        }
        if (II.nodeProps)
          for (let gI of II.nodeProps) {
            let II = gI[0];
            "string" == typeof II && (II = pI.j[II]);
            for (let JI = 1; JI < gI.length;) {
              let iI = gI[JI++];
              if (iI >= 0) mI(iI, II, gI[JI++]);
              else {
                let pI = gI[JI + -iI];
                for (let rI = -iI; rI > 0; rI--) mI(gI[JI++], II, pI);
                JI++
              }
            }
          }
        this.nodeSet = new pI.n(JI.map(((JI, mI) => pI.q.define({
          name: mI >= this.minRepeatTerm ? void 0 : JI,
          id: mI,
          props: rI[mI],
          top: iI.indexOf(mI) > -1,
          error: 0 == mI,
          skipped: II.skippedNodes && II.skippedNodes.indexOf(mI) > -1
        })))), II.propSources && (this.nodeSet = this.nodeSet.extend(...II.propSources)), this.strict = !1, this.bufferLength = pI.e;
        let EI = wI(II.tokenData);
        this.context = II.context, this.specializerSpecs = II.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let pI = 0; pI < this.specializerSpecs.length; pI++) this.specialized[pI] = this.specializerSpecs[pI].term;
        this.specializers = this.specializerSpecs.map(AI), this.states = wI(II.states, Uint32Array), this.data = wI(II.stateData), this.goto = wI(II.goto), this.maxTerm = II.maxTerm, this.tokenizers = II.tokenizers.map((II => "number" == typeof II ? new kI(EI, II) : II)), this.topRules = II.topRules, this.dialects = II.dialects || {}, this.dynamicPrecedences = II.dynamicPrecedences || null, this.tokenPrecTable = II.tokenPrec, this.termNames = II.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(II, JI, iI) {
        let pI = new yI(this, II, JI, iI);
        for (let rI of this.wrappers) pI = rI(pI, II, JI, iI);
        return pI
      }
      getGoto(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pI = this.goto;
        if (JI >= pI[0]) return -1;
        for (let rI = pI[JI + 1];;) {
          let JI = pI[rI++],
            mI = 1 & JI,
            EI = pI[rI++];
          if (mI && iI) return EI;
          for (let iI = rI + (JI >> 1); rI < iI; rI++)
            if (pI[rI] == II) return EI;
          if (mI) return -1
        }
      }
      hasAction(II, JI) {
        let iI = this.data;
        for (let pI = 0; pI < 2; pI++)
          for (let rI, mI = this.stateSlot(II, pI ? 2 : 1);; mI += 3) {
            if (65535 == (rI = iI[mI])) {
              if (1 != iI[mI + 1]) {
                if (2 == iI[mI + 1]) return NI(iI, mI + 2);
                break
              }
              rI = iI[mI = NI(iI, mI + 2)]
            }
            if (rI == JI || 0 == rI) return NI(iI, mI + 1)
          }
        return 0
      }
      stateSlot(II, JI) {
        return this.states[6 * II + JI]
      }
      stateFlag(II, JI) {
        return (this.stateSlot(II, 0) & JI) > 0
      }
      validAction(II, JI) {
        return !!this.allActions(II, (II => II == JI || null))
      }
      allActions(II, JI) {
        let iI = this.stateSlot(II, 4),
          pI = iI ? JI(iI) : void 0;
        for (let rI = this.stateSlot(II, 1); null == pI; rI += 3) {
          if (65535 == this.data[rI]) {
            if (1 != this.data[rI + 1]) break;
            rI = NI(this.data, rI + 2)
          }
          pI = JI(NI(this.data, rI + 1))
        }
        return pI
      }
      nextStates(II) {
        let JI = [];
        for (let iI = this.stateSlot(II, 1);; iI += 3) {
          if (65535 == this.data[iI]) {
            if (1 != this.data[iI + 1]) break;
            iI = NI(this.data, iI + 2)
          }
          if (0 == (1 & this.data[iI + 2])) {
            let II = this.data[iI + 1];
            JI.some(((JI, iI) => 1 & iI && JI == II)) || JI.push(this.data[iI], II)
          }
        }
        return JI
      }
      configure(II) {
        let JI = Object.assign(Object.create(FI.prototype), this);
        if (II.props && (JI.nodeSet = this.nodeSet.extend(...II.props)), II.top) {
          let iI = this.topRules[II.top];
          if (!iI) throw new RangeError(`Invalid top rule name ${II.top}`);
          JI.top = iI
        }
        return II.tokenizers && (JI.tokenizers = this.tokenizers.map((JI => {
          let iI = II.tokenizers.find((II => II.from == JI));
          return iI ? iI.to : JI
        }))), II.specializers && (JI.specializers = this.specializers.slice(), JI.specializerSpecs = this.specializerSpecs.map(((iI, pI) => {
          let rI = II.specializers.find((II => II.from == iI.external));
          if (!rI) return iI;
          let mI = Object.assign(Object.assign({}, iI), {
            external: rI.to
          });
          return JI.specializers[pI] = AI(mI), mI
        }))), II.contextTracker && (JI.context = II.contextTracker), II.dialect && (JI.dialect = this.parseDialect(II.dialect)), null != II.strict && (JI.strict = II.strict), II.wrap && (JI.wrappers = JI.wrappers.concat(II.wrap)), null != II.bufferLength && (JI.bufferLength = II.bufferLength), JI
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(II) {
        return this.termNames ? this.termNames[II] : String(II <= this.maxNode && this.nodeSet.types[II].name || II)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(II) {
        let JI = this.dynamicPrecedences;
        return null == JI ? 0 : JI[II] || 0
      }
      parseDialect(II) {
        let JI = Object.keys(this.dialects),
          iI = JI.map((() => !1));
        if (II)
          for (let rI of II.split(" ")) {
            let II = JI.indexOf(rI);
            II >= 0 && (iI[II] = !0)
          }
        let pI = null;
        for (let rI = 0; rI < JI.length; rI++)
          if (!iI[rI])
            for (let II, iI = this.dialects[JI[rI]]; 65535 != (II = this.data[iI++]);)(pI || (pI = new Uint8Array(this.maxTerm + 1)))[II] = 1;
        return new nI(II, iI, pI)
      }
      static deserialize(II) {
        return new FI(II)
      }
    }

    function NI(II, JI) {
      return II[JI] | II[JI + 1] << 16
    }

    function AI(II) {
      if (II.external) {
        let JI = II.extend ? 1 : 0;
        return (iI, pI) => II.external(iI, pI) << 1 | JI
      }
      return II.get
    }
    var VI = iI(56175);
    const bI = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      WI = new class {
        constructor(II) {
          this.start = II.start, this.shift = II.shift || CI, this.reduce = II.reduce || CI, this.reuse = II.reuse || CI, this.hash = II.hash || (() => 0), this.strict = !1 !== II.strict
        }
      }({
        start: !1,
        shift: (II, JI) => 5 == JI || 6 == JI || 320 == JI ? II : 321 == JI,
        strict: !1
      }),
      GI = new PI(((II, JI) => {
        let {
          next: iI
        } = II;
        (125 == iI || -1 == iI || JI.context) && II.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      jI = new PI(((II, JI) => {
        let iI, {
          next: pI
        } = II;
        bI.indexOf(pI) > -1 || (47 != pI || 47 != (iI = II.peek(1)) && 42 != iI) && (125 == pI || 59 == pI || -1 == pI || JI.context || II.acceptToken(316))
      }), {
        contextual: !0
      }),
      oI = new PI(((II, JI) => {
        91 != II.next || JI.context || II.acceptToken(317)
      }), {
        contextual: !0
      }),
      fI = new PI(((II, JI) => {
        let {
          next: iI
        } = II;
        if (43 == iI || 45 == iI) {
          if (II.advance(), iI == II.next) {
            II.advance();
            let iI = !JI.context && JI.canShift(1);
            II.acceptToken(iI ? 1 : 2)
          }
        } else 63 == iI && 46 == II.peek(1) && (II.advance(), II.advance(), (II.next < 48 || II.next > 57) && II.acceptToken(3))
      }), {
        contextual: !0
      });

    function sI(II, JI) {
      return II >= 65 && II <= 90 || II >= 97 && II <= 122 || 95 == II || II >= 192 || !JI && II >= 48 && II <= 57
    }
    const tI = new PI(((II, JI) => {
        if (60 != II.next || !JI.dialectEnabled(0)) return;
        if (II.advance(), 47 == II.next) return;
        let iI = 0;
        for (; bI.indexOf(II.next) > -1;) II.advance(), iI++;
        if (sI(II.next, !0)) {
          for (II.advance(), iI++; sI(II.next, !1);) II.advance(), iI++;
          for (; bI.indexOf(II.next) > -1;) II.advance(), iI++;
          if (44 == II.next) return;
          for (let JI = 0;; JI++) {
            if (7 == JI) {
              if (!sI(II.next, !0)) return;
              break
            }
            if (II.next != "extends".charCodeAt(JI)) break;
            II.advance(), iI++
          }
        }
        II.acceptToken(4, -iI)
      })),
      SI = (0, VI.i)({
        "get set async static": VI.n.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": VI.n.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": VI.n.operatorKeyword,
        "let var const using function class extends": VI.n.definitionKeyword,
        "import export from": VI.n.moduleKeyword,
        "with debugger new": VI.n.keyword,
        TemplateString: VI.n.special(VI.n.string),
        super: VI.n.atom,
        BooleanLiteral: VI.n.bool,
        this: VI.n.self,
        null: VI.n.null,
        Star: VI.n.modifier,
        VariableName: VI.n.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": VI.n.function(VI.n.variableName),
        VariableDefinition: VI.n.definition(VI.n.variableName),
        Label: VI.n.labelName,
        PropertyName: VI.n.propertyName,
        PrivatePropertyName: VI.n.special(VI.n.propertyName),
        "CallExpression/MemberExpression/PropertyName": VI.n.function(VI.n.propertyName),
        "FunctionDeclaration/VariableDefinition": VI.n.function(VI.n.definition(VI.n.variableName)),
        "ClassDeclaration/VariableDefinition": VI.n.definition(VI.n.className),
        "NewExpression/VariableName": VI.n.className,
        PropertyDefinition: VI.n.definition(VI.n.propertyName),
        PrivatePropertyDefinition: VI.n.definition(VI.n.special(VI.n.propertyName)),
        UpdateOp: VI.n.updateOperator,
        "LineComment Hashbang": VI.n.lineComment,
        BlockComment: VI.n.blockComment,
        Number: VI.n.number,
        String: VI.n.string,
        Escape: VI.n.escape,
        ArithOp: VI.n.arithmeticOperator,
        LogicOp: VI.n.logicOperator,
        BitOp: VI.n.bitwiseOperator,
        CompareOp: VI.n.compareOperator,
        RegExp: VI.n.regexp,
        Equals: VI.n.definitionOperator,
        Arrow: VI.n.function(VI.n.punctuation),
        ": Spread": VI.n.punctuation,
        "( )": VI.n.paren,
        "[ ]": VI.n.squareBracket,
        "{ }": VI.n.brace,
        "InterpolationStart InterpolationEnd": VI.n.special(VI.n.brace),
        ".": VI.n.derefOperator,
        ", ;": VI.n.separator,
        "@": VI.n.meta,
        TypeName: VI.n.typeName,
        TypeDefinition: VI.n.definition(VI.n.typeName),
        "type enum interface implements namespace module declare": VI.n.definitionKeyword,
        "abstract global Privacy readonly override": VI.n.modifier,
        "is keyof unique infer asserts": VI.n.operatorKeyword,
        JSXAttributeValue: VI.n.attributeValue,
        JSXText: VI.n.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": VI.n.angleBracket,
        "JSXIdentifier JSXNameSpacedName": VI.n.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": VI.n.attributeName,
        "JSXBuiltin/JSXIdentifier": VI.n.standard(VI.n.tagName)
      }),
      TI = {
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
      dI = {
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
      aI = {
        __proto__: null,
        "<": 193
      },
      OI = FI.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: WI,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [SI],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [jI, oI, fI, tI, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, GI, new eI("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new eI("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: II => TI[II] || -1
        }, {
          term: 343,
          get: II => dI[II] || -1
        }, {
          term: 95,
          get: II => aI[II] || -1
        }],
        tokenPrec: 15201
      });
    var YI = iI(56160),
      RI = iI(56141),
      QI = iI(56148),
      UI = iI(56138);
    const lI = [(0, UI.t)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, UI.t)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, UI.t)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, UI.t)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, UI.t)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, UI.t)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, UI.t)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, UI.t)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, UI.t)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, UI.t)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, UI.t)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      vI = lI.concat([(0, UI.t)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, UI.t)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, UI.t)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      zI = new pI.s,
      BI = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function IJ(II) {
      return (JI, iI) => {
        let pI = JI.node.getChild("VariableDefinition");
        return pI && iI(pI, II), !0
      }
    }
    const JJ = ["FunctionDeclaration"],
      iJ = {
        FunctionDeclaration: IJ("function"),
        ClassDeclaration: IJ("class"),
        ClassExpression: () => !0,
        EnumDeclaration: IJ("constant"),
        TypeAliasDeclaration: IJ("type"),
        NamespaceDeclaration: IJ("namespace"),
        VariableDefinition(II, JI) {
          II.matchContext(JJ) || JI(II, "variable")
        },
        TypeDefinition(II, JI) {
          JI(II, "type")
        },
        __proto__: null
      };

    function pJ(II, JI) {
      let iI = zI.get(JI);
      if (iI) return iI;
      let rI = [],
        mI = !0;

      function EI(JI, iI) {
        let pI = II.sliceString(JI.from, JI.to);
        rI.push({
          label: pI,
          type: iI
        })
      }
      return JI.cursor(pI.f.IncludeAnonymous).iterate((JI => {
        if (mI) mI = !1;
        else if (JI.name) {
          let II = iJ[JI.name];
          if (II && II(JI, EI) || BI.has(JI.name)) return !1
        } else if (JI.to - JI.from > 8192) {
          for (let iI of pJ(II, JI.node)) rI.push(iI);
          return !1
        }
      })), zI.set(JI, rI), rI
    }
    const rJ = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      mJ = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function EJ(II) {
      let JI = (0, YI.pb)(II.state).resolveInner(II.pos, -1);
      if (mJ.indexOf(JI.name) > -1) return null;
      let iI = "VariableName" == JI.name || JI.to - JI.from < 20 && rJ.test(II.state.sliceDoc(JI.from, JI.to));
      if (!iI && !II.explicit) return null;
      let pI = [];
      for (let rI = JI; rI; rI = rI.parent) BI.has(rI.name) && (pI = pI.concat(pJ(II.state.doc, rI)));
      return {
        options: pI,
        from: iI ? JI.from : II.pos,
        validFor: rJ
      }
    }
    const gJ = YI.i.define({
        name: "javascript",
        parser: OI.configure({
          props: [YI.T.add({
            IfStatement: (0, YI.q)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, YI.q)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: YI.z,
            SwitchBody: II => {
              let JI = II.textAfter,
                iI = /^\s*\}/.test(JI),
                pI = /^\s*(case|default)\b/.test(JI);
              return II.baseIndent + (iI ? 0 : pI ? 1 : 2) * II.unit
            },
            Block: (0, YI.v)({
              closing: "}"
            }),
            ArrowFunction: II => II.baseIndent + II.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, YI.q)({
              except: /^\s*{/
            }),
            JSXElement(II) {
              let JI = /^\s*<\//.test(II.textAfter);
              return II.lineIndent(II.node.from) + (JI ? 0 : II.unit)
            },
            JSXEscape(II) {
              let JI = /\s*\}/.test(II.textAfter);
              return II.lineIndent(II.node.from) + (JI ? 0 : II.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": II => II.column(II.node.from) + II.unit
          }), YI.H.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": YI.E,
            BlockComment: II => ({
              from: II.from + 2,
              to: II.to - 2
            }),
            JSXElement(II) {
              let JI = II.firstChild;
              if (!JI || "JSXSelfClosingTag" == JI.name) return null;
              let iI = II.lastChild;
              return {
                from: JI.to,
                to: iI.type.isError ? II.to : iI.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(II) {
              var JI;
              let iI = null === (JI = II.firstChild) || void 0 === JI ? void 0 : JI.nextSibling,
                pI = II.lastChild;
              return !iI || iI.type.isError ? null : {
                from: iI.to,
                to: pI.type.isError ? II.to : pI.from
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
      wJ = {
        test: II => /^JSX/.test(II.name),
        facet: (0, YI.u)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      MJ = gJ.configure({
        dialect: "ts"
      }, "typescript"),
      uJ = gJ.configure({
        dialect: "jsx",
        props: [YI.gb.add((II => II.isTop ? [wJ] : void 0))]
      }),
      xJ = gJ.configure({
        dialect: "jsx ts",
        props: [YI.gb.add((II => II.isTop ? [wJ] : void 0))]
      }, "typescript");
    let kJ = II => ({
      label: II,
      type: "keyword"
    });
    const eJ = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(kJ),
      PJ = eJ.concat(["declare", "implements", "private", "protected", "public"].map(kJ));

    function DJ() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        JI = II.jsx ? II.typescript ? xJ : uJ : II.typescript ? MJ : gJ,
        iI = II.typescript ? vI.concat(PJ) : lI.concat(eJ);
      return new YI.l(JI, [gJ.data.of({
        autocomplete: (0, UI.p)(mJ, (0, UI.n)(iI))
      }), gJ.data.of({
        autocomplete: EJ
      }), II.jsx ? HJ : []])
    }

    function LJ(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : II.length;
      for (let pI = null === JI || void 0 === JI ? void 0 : JI.firstChild; pI; pI = pI.nextSibling)
        if ("JSXIdentifier" == pI.name || "JSXBuiltin" == pI.name || "JSXNamespacedName" == pI.name || "JSXMemberExpression" == pI.name) return II.sliceString(pI.from, Math.min(pI.to, iI));
      return ""
    }
    const XJ = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      HJ = QI.k.inputHandler.of(((II, JI, iI, pI, rI) => {
        if ((XJ ? II.composing : II.compositionStarted) || II.state.readOnly || JI != iI || ">" != pI && "/" != pI || !gJ.isActiveAt(II.state, JI, -1)) return !1;
        let mI = rI(),
          {
            state: EI
          } = mI,
          gI = EI.changeByRange((II => {
            var JI;
            let iI, {
                head: rI
              } = II,
              mI = (0, YI.pb)(EI).resolveInner(rI - 1, -1);
            if ("JSXStartTag" == mI.name && (mI = mI.parent), EI.doc.sliceString(rI - 1, rI) != pI || "JSXAttributeValue" == mI.name && mI.to > rI);
            else {
              if (">" == pI && "JSXFragmentTag" == mI.name) return {
                range: II,
                changes: {
                  from: rI,
                  insert: "</>"
                }
              };
              if ("/" == pI && "JSXStartCloseTag" == mI.name) {
                let II = mI.parent,
                  pI = II.parent;
                if (pI && II.from == rI - 2 && ((iI = LJ(EI.doc, pI.firstChild, rI)) || "JSXFragmentTag" == (null === (JI = pI.firstChild) || void 0 === JI ? void 0 : JI.name))) {
                  let II = `${iI}>`;
                  return {
                    range: RI.k.cursor(rI + II.length, -1),
                    changes: {
                      from: rI,
                      insert: II
                    }
                  }
                }
              } else if (">" == pI) {
                let JI = function(II) {
                  for (;;) {
                    if ("JSXOpenTag" == II.name || "JSXSelfClosingTag" == II.name || "JSXFragmentTag" == II.name) return II;
                    if ("JSXEscape" == II.name || !II.parent) return null;
                    II = II.parent
                  }
                }(mI);
                if (JI && "JSXOpenTag" == JI.name && !/^\/?>|^<\//.test(EI.doc.sliceString(rI, rI + 2)) && (iI = LJ(EI.doc, JI, rI))) return {
                  range: II,
                  changes: {
                    from: rI,
                    insert: `</${iI}>`
                  }
                }
              }
            }
            return {
              range: II
            }
          }));
        return !gI.changes.empty && (II.dispatch([mI, EI.update(gI, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  56160: (II, JI, iI) => {
    iI.d(JI, {
      D: () => HJ,
      E: () => lI,
      G: () => MJ,
      H: () => UI,
      K: () => XI,
      O: () => VI,
      Q: () => WI,
      T: () => jI,
      W: () => RI,
      _: () => bI,
      bb: () => AI,
      c: () => hJ,
      e: () => GI,
      eb: () => dJ,
      gb: () => xI,
      i: () => PI,
      kb: () => cJ,
      l: () => FI,
      lb: () => LI,
      n: () => sJ,
      pb: () => DI,
      q: () => OI,
      s: () => FJ,
      u: () => uI,
      v: () => TI,
      z: () => aI
    });
    var pI, rI = iI(56169),
      mI = iI(56141),
      EI = iI(56148),
      gI = iI(56175),
      wI = iI(56151);
    const MI = new rI.j;

    function uI(II) {
      return mI.n.define({
        combine: II ? JI => JI.concat(II) : void 0
      })
    }
    const xI = new rI.j;
    class kI {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = II, this.name = pI, mI.l.prototype.hasOwnProperty("tree") || Object.defineProperty(mI.l.prototype, "tree", {
          get() {
            return DI(this)
          }
        }), this.parser = JI, this.extension = [CI.of(this), mI.l.languageData.of(((II, JI, iI) => {
          let pI = eI(II, JI, iI),
            rI = pI.type.prop(MI);
          if (!rI) return [];
          let mI = II.facet(rI),
            EI = pI.type.prop(xI);
          if (EI) {
            let rI = pI.resolve(JI - pI.from, iI);
            for (let JI of EI)
              if (JI.test(rI, II)) {
                let iI = II.facet(JI.facet);
                return "replace" == JI.type ? iI : iI.concat(mI)
              }
          }
          return mI
        }))].concat(iI)
      }
      isActiveAt(II, JI) {
        return eI(II, JI, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(MI) == this.data
      }
      findRegions(II) {
        let JI = II.facet(CI);
        if ((null === JI || void 0 === JI ? void 0 : JI.data) == this.data) return [{
          from: 0,
          to: II.doc.length
        }];
        if (!JI || !JI.allowsNesting) return [];
        let iI = [],
          pI = (II, JI) => {
            if (II.prop(MI) == this.data) return void iI.push({
              from: JI,
              to: JI + II.length
            });
            let mI = II.prop(rI.j.mounted);
            if (mI) {
              if (mI.tree.prop(MI) == this.data) {
                if (mI.overlay)
                  for (let II of mI.overlay) iI.push({
                    from: II.from + JI,
                    to: II.to + JI
                  });
                else iI.push({
                  from: JI,
                  to: JI + II.length
                });
                return
              }
              if (mI.overlay) {
                let II = iI.length;
                if (pI(mI.tree, mI.overlay[0].from + JI), iI.length > II) return
              }
            }
            for (let iI = 0; iI < II.children.length; iI++) {
              let mI = II.children[iI];
              mI instanceof rI.B && pI(mI, II.positions[iI] + JI)
            }
          };
        return pI(DI(II), 0), iI
      }
      get allowsNesting() {
        return !0
      }
    }

    function eI(II, JI, iI) {
      let pI = II.facet(CI),
        mI = DI(II).topNode;
      if (!pI || pI.allowsNesting)
        for (let EI = mI; EI; EI = EI.enter(JI, iI, rI.f.ExcludeBuffers | rI.f.EnterBracketed)) EI.type.isTop && (mI = EI);
      return mI
    }
    kI.setState = mI.x.define();
    class PI extends kI {
      constructor(II, JI, iI) {
        super(II, JI, [], iI), this.parser = JI
      }
      static define(II) {
        let JI = uI(II.languageData);
        return new PI(JI, II.parser.configure({
          props: [MI.add((II => II.isTop ? JI : void 0))]
        }), II.name)
      }
      configure(II, JI) {
        return new PI(this.data, this.parser.configure(II), JI || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function DI(II) {
      let JI = II.field(kI.state, !1);
      return JI ? JI.tree : rI.B.empty
    }

    function LI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.doc.length;
      var iI;
      return (null === (iI = II.field(kI.state, !1)) || void 0 === iI ? void 0 : iI.context.isDone(JI)) || !1
    }

    function XI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.viewport.to,
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        pI = function(II, JI) {
          let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var pI;
          let rI = null === (pI = II.field(kI.state, !1)) || void 0 === pI ? void 0 : pI.context;
          if (!rI) return null;
          let mI = rI.viewport;
          rI.updateViewport({
            from: 0,
            to: JI
          });
          let EI = rI.isDone(JI) || rI.work(iI, JI) ? rI.tree : null;
          return rI.updateViewport(mI), EI
        }(II.state, JI, iI);
      return pI != DI(II.state) && II.dispatch({}), !!pI
    }
    class HI {
      constructor(II) {
        this.doc = II, this.cursorPos = 0, this.string = "", this.cursor = II.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(II) {
        return this.string = this.cursor.next(II - this.cursorPos).value, this.cursorPos = II + this.string.length, this.cursorPos - this.string.length
      }
      chunk(II) {
        return this.syncTo(II), this.string
      }
      get lineChunks() {
        return !0
      }
      read(II, JI) {
        let iI = this.cursorPos - this.string.length;
        return II < iI || JI >= this.cursorPos ? this.doc.sliceString(II, JI) : this.string.slice(II - iI, JI - iI)
      }
    }
    let qI = null;
    class hI {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          pI = arguments.length > 3 ? arguments[3] : void 0,
          rI = arguments.length > 4 ? arguments[4] : void 0,
          mI = arguments.length > 5 ? arguments[5] : void 0,
          EI = arguments.length > 6 ? arguments[6] : void 0,
          gI = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = II, this.state = JI, this.fragments = iI, this.tree = pI, this.treeLen = rI, this.viewport = mI, this.skipped = EI, this.scheduleOn = gI, this.parse = null, this.tempSkipped = []
      }
      static create(II, JI, iI) {
        return new hI(II, JI, [], rI.B.empty, 0, iI, [], null)
      }
      startParse() {
        return this.parser.startParse(new HI(this.state.doc), this.fragments)
      }
      work(II, JI) {
        return null != JI && JI >= this.state.doc.length && (JI = void 0), this.tree != rI.B.empty && this.isDone(null !== JI && void 0 !== JI ? JI : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var iI;
          if ("number" == typeof II) {
            let JI = Date.now() + II;
            II = () => Date.now() > JI
          }
          for (this.parse || (this.parse = this.startParse()), null != JI && (null == this.parse.stoppedAt || this.parse.stoppedAt > JI) && JI < this.state.doc.length && this.parse.stopAt(JI);;) {
            let pI = this.parse.advance();
            if (pI) {
              if (this.fragments = this.withoutTempSkipped(rI.A.addTree(pI, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (iI = this.parse.stoppedAt) && void 0 !== iI ? iI : this.state.doc.length, this.tree = pI, this.parse = null, !(this.treeLen < (null !== JI && void 0 !== JI ? JI : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (II()) return !1
          }
        }))
      }
      takeTree() {
        let II, JI;
        this.parse && (II = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > II) && this.parse.stopAt(II), this.withContext((() => {
          for (; !(JI = this.parse.advance()););
        })), this.treeLen = II, this.tree = JI, this.fragments = this.withoutTempSkipped(rI.A.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(II) {
        let JI = qI;
        qI = this;
        try {
          return II()
        } finally {
          qI = JI
        }
      }
      withoutTempSkipped(II) {
        for (let JI; JI = this.tempSkipped.pop();) II = ZI(II, JI.from, JI.to);
        return II
      }
      changes(II, JI) {
        let {
          fragments: iI,
          tree: pI,
          treeLen: mI,
          viewport: EI,
          skipped: gI
        } = this;
        if (this.takeTree(), !II.empty) {
          let JI = [];
          if (II.iterChangedRanges(((II, iI, pI, rI) => JI.push({
              fromA: II,
              toA: iI,
              fromB: pI,
              toB: rI
            }))), iI = rI.A.applyChanges(iI, JI), pI = rI.B.empty, mI = 0, EI = {
              from: II.mapPos(EI.from, -1),
              to: II.mapPos(EI.to, 1)
            }, this.skipped.length) {
            gI = [];
            for (let JI of this.skipped) {
              let iI = II.mapPos(JI.from, 1),
                pI = II.mapPos(JI.to, -1);
              iI < pI && gI.push({
                from: iI,
                to: pI
              })
            }
          }
        }
        return new hI(this.parser, JI, iI, pI, mI, EI, gI, this.scheduleOn)
      }
      updateViewport(II) {
        if (this.viewport.from == II.from && this.viewport.to == II.to) return !1;
        this.viewport = II;
        let JI = this.skipped.length;
        for (let iI = 0; iI < this.skipped.length; iI++) {
          let {
            from: JI,
            to: pI
          } = this.skipped[iI];
          JI < II.to && pI > II.from && (this.fragments = ZI(this.fragments, JI, pI), this.skipped.splice(iI--, 1))
        }
        return !(this.skipped.length >= JI) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(II, JI) {
        this.skipped.push({
          from: II,
          to: JI
        })
      }
      static getSkippingParser(II) {
        return new class extends rI.w {
          createParse(JI, iI, pI) {
            let mI = pI[0].from,
              EI = pI[pI.length - 1].to;
            return {
              parsedPos: mI,
              advance() {
                let JI = qI;
                if (JI) {
                  for (let II of pI) JI.tempSkipped.push(II);
                  II && (JI.scheduleOn = JI.scheduleOn ? Promise.all([JI.scheduleOn, II]) : II)
                }
                return this.parsedPos = EI, new rI.B(rI.q.none, [], [], EI - mI)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(II) {
        II = Math.min(II, this.state.doc.length);
        let JI = this.fragments;
        return this.treeLen >= II && JI.length && 0 == JI[0].from && JI[0].to >= II
      }
      static get() {
        return qI
      }
    }

    function ZI(II, JI, iI) {
      return rI.A.applyChanges(II, [{
        fromA: JI,
        toA: iI,
        fromB: JI,
        toB: iI
      }])
    }
    class KI {
      constructor(II) {
        this.context = II, this.tree = II.tree
      }
      apply(II) {
        if (!II.docChanged && this.tree == this.context.tree) return this;
        let JI = this.context.changes(II.changes, II.state),
          iI = this.context.treeLen == II.startState.doc.length ? void 0 : Math.max(II.changes.mapPos(this.context.treeLen), JI.viewport.to);
        return JI.work(20, iI) || JI.takeTree(), new KI(JI)
      }
      static init(II) {
        let JI = Math.min(3e3, II.doc.length),
          iI = hI.create(II.facet(CI).parser, II, {
            from: 0,
            to: JI
          });
        return iI.work(20, JI) || iI.takeTree(), new KI(iI)
      }
    }
    kI.state = mI.z.define({
      create: KI.init,
      update(II, JI) {
        for (let iI of JI.effects)
          if (iI.is(kI.setState)) return iI.value;
        return JI.startState.facet(CI) != JI.state.facet(CI) ? KI.init(JI.state) : II.apply(JI)
      }
    });
    let yI = II => {
      let JI = setTimeout((() => II()), 500);
      return () => clearTimeout(JI)
    };
    "undefined" != typeof requestIdleCallback && (yI = II => {
      let JI = -1,
        iI = setTimeout((() => {
          JI = requestIdleCallback(II, {
            timeout: 400
          })
        }), 100);
      return () => JI < 0 ? clearTimeout(iI) : cancelIdleCallback(JI)
    });
    const cI = "undefined" != typeof navigator && (null === (pI = navigator.scheduling) || void 0 === pI ? void 0 : pI.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      nI = EI.o.fromClass(class {
        constructor(II) {
          this.view = II, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(II) {
          let JI = this.view.state.field(kI.state).context;
          (JI.updateViewport(II.view.viewport) || this.view.viewport.to > JI.treeLen) && this.scheduleWork(), (II.docChanged || II.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(JI)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: II
          } = this.view, JI = II.field(kI.state);
          JI.tree == JI.context.tree && JI.context.isDone(II.doc.length) || (this.working = yI(this.work))
        }
        work(II) {
          this.working = null;
          let JI = Date.now();
          if (this.chunkEnd < JI && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = JI + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: iI,
            viewport: {
              to: pI
            }
          } = this.view, rI = iI.field(kI.state);
          if (rI.tree == rI.context.tree && rI.context.isDone(pI + 1e5)) return;
          let mI = Date.now() + Math.min(this.chunkBudget, 100, II && !cI ? Math.max(25, II.timeRemaining() - 5) : 1e9),
            EI = rI.context.treeLen < pI && iI.doc.length > pI + 1e3,
            gI = rI.context.work((() => cI && cI() || Date.now() > mI), pI + (EI ? 0 : 1e5));
          this.chunkBudget -= Date.now() - JI, (gI || this.chunkBudget <= 0) && (rI.context.takeTree(), this.view.dispatch({
            effects: kI.setState.of(new KI(rI.context))
          })), this.chunkBudget > 0 && (!gI || EI) && this.scheduleWork(), this.checkAsyncSchedule(rI.context)
        }
        checkAsyncSchedule(II) {
          II.scheduleOn && (this.workScheduled++, II.scheduleOn.then((() => this.scheduleWork())).catch((II => (0, EI.Q)(this.view.state, II))).then((() => this.workScheduled--)), II.scheduleOn = null)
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
      CI = mI.n.define({
        combine: II => II.length ? II[0] : null,
        enables: II => [kI.state, nI, EI.k.contentAttributes.compute([II], (JI => {
          let iI = JI.facet(II);
          return iI && iI.name ? {
            "data-language": iI.name
          } : {}
        }))]
      });
    class FI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = II, this.support = JI, this.extension = [II, JI]
      }
    }
    const NI = mI.n.define(),
      AI = mI.n.define({
        combine: II => {
          if (!II.length) return "  ";
          let JI = II[0];
          if (!JI || /\S/.test(JI) || Array.from(JI).some((II => II != JI[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(II[0]));
          return JI
        }
      });

    function VI(II) {
      let JI = II.facet(AI);
      return 9 == JI.charCodeAt(0) ? II.tabSize * JI.length : JI.length
    }

    function bI(II, JI) {
      let iI = "",
        pI = II.tabSize,
        rI = II.facet(AI)[0];
      if ("\t" == rI) {
        for (; JI >= pI;) iI += "\t", JI -= pI;
        rI = " "
      }
      for (let mI = 0; mI < JI; mI++) iI += rI;
      return iI
    }

    function WI(II, JI) {
      II instanceof mI.l && (II = new GI(II));
      for (let pI of II.state.facet(NI)) {
        let iI = pI(II, JI);
        if (void 0 !== iI) return iI
      }
      let iI = DI(II.state);
      return iI.length >= JI ? function(II, JI, iI) {
        let pI = JI.resolveStack(iI),
          rI = JI.resolveInner(iI, -1).resolve(iI, 0).enterUnfinishedNodesBefore(iI);
        if (rI != pI.node) {
          let II = [];
          for (let JI = rI; JI && !(JI.from < pI.node.from || JI.to > pI.node.to || JI.from == pI.node.from && JI.type == pI.node.type); JI = JI.parent) II.push(JI);
          for (let JI = II.length - 1; JI >= 0; JI--) pI = {
            node: II[JI],
            next: pI
          }
        }
        return oI(pI, II, iI)
      }(II, iI, JI) : null
    }
    class GI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = II, this.options = JI, this.unit = VI(II)
      }
      lineAt(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          iI = this.state.doc.lineAt(II),
          {
            simulateBreak: pI,
            simulateDoubleBreak: rI
          } = this.options;
        return null != pI && pI >= iI.from && pI <= iI.to ? rI && pI == II ? {
          text: "",
          from: II
        } : (JI < 0 ? pI < II : pI <= II) ? {
          text: iI.text.slice(pI - iI.from),
          from: pI
        } : {
          text: iI.text.slice(0, pI - iI.from),
          from: iI.from
        } : iI
      }
      textAfterPos(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && II == this.options.simulateBreak) return "";
        let {
          text: iI,
          from: pI
        } = this.lineAt(II, JI);
        return iI.slice(II - pI, Math.min(iI.length, II + 100 - pI))
      }
      column(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: iI,
            from: pI
          } = this.lineAt(II, JI),
          rI = this.countColumn(iI, II - pI),
          mI = this.options.overrideIndentation ? this.options.overrideIndentation(pI) : -1;
        return mI > -1 && (rI += mI - this.countColumn(iI, iI.search(/\S|$/))), rI
      }
      countColumn(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.length;
        return (0, mI.M)(II, this.state.tabSize, JI)
      }
      lineIndent(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: iI,
            from: pI
          } = this.lineAt(II, JI),
          rI = this.options.overrideIndentation;
        if (rI) {
          let II = rI(pI);
          if (II > -1) return II
        }
        return this.countColumn(iI, iI.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const jI = new rI.j;

    function oI(II, JI, iI) {
      for (let pI = II; pI; pI = pI.next) {
        let II = fI(pI.node);
        if (II) return II(tI.create(JI, iI, pI))
      }
      return 0
    }

    function fI(II) {
      let JI = II.type.prop(jI);
      if (JI) return JI;
      let iI, pI = II.firstChild;
      if (pI && (iI = pI.type.prop(rI.j.closedBy))) {
        let JI = II.lastChild,
          pI = JI && iI.indexOf(JI.name) > -1;
        return II => dI(II, !0, 1, void 0, pI && ! function(II) {
          return II.pos == II.options.simulateBreak && II.options.simulateDoubleBreak
        }(II) ? JI.from : void 0)
      }
      return null == II.parent ? sI : null
    }

    function sI() {
      return 0
    }
    class tI extends GI {
      constructor(II, JI, iI) {
        super(II.state, II.options), this.base = II, this.pos = JI, this.context = iI
      }
      get node() {
        return this.context.node
      }
      static create(II, JI, iI) {
        return new tI(II, JI, iI)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(II) {
        let JI = this.state.doc.lineAt(II.from);
        for (;;) {
          let iI = II.resolve(JI.from);
          for (; iI.parent && iI.parent.from == iI.from;) iI = iI.parent;
          if (SI(iI, II)) break;
          JI = this.state.doc.lineAt(iI.from)
        }
        return this.lineIndent(JI.from)
      }
      continue () {
        return oI(this.context.next, this.base, this.pos)
      }
    }

    function SI(II, JI) {
      for (let iI = JI; iI; iI = iI.parent)
        if (II == iI) return !0;
      return !1
    }

    function TI(II) {
      let {
        closing: JI,
        align: iI = !0,
        units: pI = 1
      } = II;
      return II => dI(II, iI, pI, JI)
    }

    function dI(II, JI, iI, pI, rI) {
      let mI = II.textAfter,
        EI = mI.match(/^\s*/)[0].length,
        gI = pI && mI.slice(EI, EI + pI.length) == pI || rI == II.pos + EI,
        wI = JI ? function(II) {
          let JI = II.node,
            iI = JI.childAfter(JI.from),
            pI = JI.lastChild;
          if (!iI) return null;
          let rI = II.options.simulateBreak,
            mI = II.state.doc.lineAt(iI.from),
            EI = null == rI || rI <= mI.from ? mI.to : Math.min(mI.to, rI);
          for (let gI = iI.to;;) {
            let II = JI.childAfter(gI);
            if (!II || II == pI) return null;
            if (!II.type.isSkipped) {
              if (II.from >= EI) return null;
              let JI = /^ */.exec(mI.text.slice(iI.to - mI.from))[0].length;
              return {
                from: iI.from,
                to: iI.to + JI
              }
            }
            gI = II.to
          }
        }(II) : null;
      return wI ? gI ? II.column(wI.from) : II.column(wI.to) : II.baseIndent + (gI ? 0 : II.unit * iI)
    }
    const aI = II => II.baseIndent;

    function OI() {
      let {
        except: II,
        units: JI = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return iI => {
        let pI = II && II.test(iI.textAfter);
        return iI.baseIndent + (pI ? 0 : JI * iI.unit)
      }
    }
    const YI = 200;

    function RI() {
      return mI.l.transactionFilter.of((II => {
        if (!II.docChanged || !II.isUserEvent("input.type") && !II.isUserEvent("input.complete")) return II;
        let JI = II.startState.languageDataAt("indentOnInput", II.startState.selection.main.head);
        if (!JI.length) return II;
        let iI = II.newDoc,
          {
            head: pI
          } = II.newSelection.main,
          rI = iI.lineAt(pI);
        if (pI > rI.from + YI) return II;
        let mI = iI.sliceString(rI.from, pI);
        if (!JI.some((II => II.test(mI)))) return II;
        let {
          state: EI
        } = II, gI = -1, wI = [];
        for (let {
            head: MI
          }
          of EI.selection.Lk) {
          let II = EI.doc.lineAt(MI);
          if (II.from == gI) continue;
          gI = II.from;
          let JI = WI(EI, II.from);
          if (null == JI) continue;
          let iI = /^\s*/.exec(II.text)[0],
            pI = bI(EI, JI);
          iI != pI && wI.push({
            from: II.from,
            to: II.from + iI.length,
            insert: pI
          })
        }
        return wI.length ? [II, {
          changes: wI,
          sequential: !0
        }] : II
      }))
    }
    const QI = mI.n.define(),
      UI = new rI.j;

    function lI(II) {
      let JI = II.firstChild,
        iI = II.lastChild;
      return JI && JI.to < iI.from ? {
        from: JI.to,
        to: iI.type.isError ? II.to : iI.from
      } : null
    }

    function vI(II) {
      let JI = II.lastChild;
      return JI && JI.to == II.to && JI.type.isError
    }

    function zI(II, JI, iI) {
      for (let pI of II.facet(QI)) {
        let rI = pI(II, JI, iI);
        if (rI) return rI
      }
      return function(II, JI, iI) {
        let pI = DI(II);
        if (pI.length < iI) return null;
        let rI = null;
        for (let mI = pI.resolveStack(iI, 1); mI; mI = mI.next) {
          let EI = mI.node;
          if (EI.to <= iI || EI.from > iI) continue;
          if (rI && EI.from < JI) break;
          let gI = EI.type.prop(UI);
          if (gI && (EI.to < pI.length - 50 || pI.length == II.doc.length || !vI(EI))) {
            let pI = gI(EI, II);
            pI && pI.from <= iI && pI.from >= JI && pI.to > iI && (rI = pI)
          }
        }
        return rI
      }(II, JI, iI)
    }

    function BI(II, JI) {
      let iI = JI.mapPos(II.from, 1),
        pI = JI.mapPos(II.to, -1);
      return iI >= pI ? void 0 : {
        from: iI,
        to: pI
      }
    }
    const IJ = mI.x.define({
        map: BI
      }),
      JJ = mI.x.define({
        map: BI
      });

    function iJ(II) {
      let JI = [];
      for (let {
          head: iI
        }
        of II.state.selection.Lk) JI.some((II => II.from <= iI && II.to >= iI)) || JI.push(II.lineBlockAt(iI));
      return JI
    }
    const pJ = mI.z.define({
      create: () => EI.e.none,
      update(II, JI) {
        JI.isUserEvent("delete") && JI.changes.iterChangedRanges(((JI, iI) => II = rJ(II, JI, iI))), II = II.map(JI.changes);
        for (let iI of JI.effects)
          if (iI.is(IJ) && !EJ(II, iI.value.from, iI.value.to)) {
            let {
              preparePlaceholder: pI
            } = JI.state.facet(xJ), rI = pI ? EI.e.replace({
              widget: new DJ(pI(JI.state, iI.value))
            }) : PJ;
            II = II.update({
              add: [rI.range(iI.value.from, iI.value.to)]
            })
          } else iI.is(JJ) && (II = II.update({
            filter: (II, JI) => iI.value.from != II || iI.value.to != JI,
            filterFrom: iI.value.from,
            filterTo: iI.value.to
          }));
        return JI.selection && (II = rJ(II, JI.selection.main.head)), II
      },
      provide: II => EI.k.lr.from(II),
      toJSON(II, JI) {
        let iI = [];
        return II.between(0, JI.doc.length, ((II, JI) => {
          iI.push(II, JI)
        })), iI
      },
      fromJSON(II) {
        if (!Array.isArray(II) || II.length % 2) throw new RangeError("Invalid JSON for fold state");
        let JI = [];
        for (let iI = 0; iI < II.length;) {
          let pI = II[iI++],
            rI = II[iI++];
          if ("number" != typeof pI || "number" != typeof rI) throw new RangeError("Invalid JSON for fold state");
          JI.push(PJ.range(pI, rI))
        }
        return EI.e.set(JI, !0)
      }
    });

    function rJ(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JI,
        pI = !1;
      return II.between(JI, iI, ((II, rI) => {
        II < iI && rI > JI && (pI = !0)
      })), pI ? II.update({
        filterFrom: JI,
        filterTo: iI,
        filter: (II, pI) => II >= iI || pI <= JI
      }) : II
    }

    function mJ(II, JI, iI) {
      var pI;
      let rI = null;
      return null === (pI = II.field(pJ, !1)) || void 0 === pI || pI.between(JI, iI, ((II, JI) => {
        (!rI || rI.from > II) && (rI = {
          from: II,
          to: JI
        })
      })), rI
    }

    function EJ(II, JI, iI) {
      let pI = !1;
      return II.between(JI, JI, ((II, rI) => {
        II == JI && rI == iI && (pI = !0)
      })), pI
    }

    function gJ(II, JI) {
      return II.field(pJ, !1) ? JI : JI.concat(mI.x.appendConfig.of(kJ()))
    }

    function wJ(II, JI) {
      let iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        pI = II.state.doc.lineAt(JI.from).number,
        rI = II.state.doc.lineAt(JI.to).number;
      return EI.k.announce.of(`${II.state.phrase(iI?"Folded lines":"Unfolded lines")} ${pI} ${II.state.phrase("to")} ${rI}.`)
    }
    const MJ = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: II => {
          for (let JI of iJ(II)) {
            let iI = zI(II.state, JI.from, JI.to);
            if (iI) return II.dispatch({
              effects: gJ(II.state, [IJ.of(iI), wJ(II, iI)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: II => {
          if (!II.state.field(pJ, !1)) return !1;
          let JI = [];
          for (let iI of iJ(II)) {
            let pI = mJ(II.state, iI.from, iI.to);
            pI && JI.push(JJ.of(pI), wJ(II, pI, !1))
          }
          return JI.length && II.dispatch({
            effects: JI
          }), JI.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: II => {
          let {
            state: JI
          } = II, iI = [];
          for (let pI = 0; pI < JI.doc.length;) {
            let rI = II.lineBlockAt(pI),
              mI = zI(JI, rI.from, rI.to);
            mI && iI.push(IJ.of(mI)), pI = (mI ? II.lineBlockAt(mI.to) : rI).to + 1
          }
          return iI.length && II.dispatch({
            effects: gJ(II.state, iI)
          }), !!iI.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: II => {
          let JI = II.state.field(pJ, !1);
          if (!JI || !JI.size) return !1;
          let iI = [];
          return JI.between(0, II.state.doc.length, ((II, JI) => {
            iI.push(JJ.of({
              from: II,
              to: JI
            }))
          })), II.dispatch({
            effects: iI
          }), !0
        }
      }],
      uJ = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      xJ = mI.n.define({
        combine: II => (0, mI.L)(II, uJ)
      });

    function kJ(II) {
      let JI = [pJ, qJ];
      return II && JI.push(xJ.of(II)), JI
    }

    function eJ(II, JI) {
      let {
        state: iI
      } = II, pI = iI.facet(xJ), rI = JI => {
        let iI = II.lineBlockAt(II.posAtDOM(JI.target)),
          pI = mJ(II.state, iI.from, iI.to);
        pI && II.dispatch({
          effects: JJ.of(pI)
        }), JI.preventDefault()
      };
      if (pI.placeholderDOM) return pI.placeholderDOM(II, rI, JI);
      let mI = document.createElement("span");
      return mI.textContent = pI.placeholderText, mI.setAttribute("aria-label", iI.phrase("folded code")), mI.title = iI.phrase("unfold"), mI.className = "cm-foldPlaceholder", mI.onclick = rI, mI
    }
    const PJ = EI.e.replace({
      widget: new class extends EI.q {
        toDOM(II) {
          return eJ(II, null)
        }
      }
    });
    class DJ extends EI.q {
      constructor(II) {
        super(), this.value = II
      }
      eq(II) {
        return this.value == II.value
      }
      toDOM(II) {
        return eJ(II, this.value)
      }
    }
    const LJ = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class XJ extends EI.n {
      constructor(II, JI) {
        super(), this.config = II, this.open = JI
      }
      eq(II) {
        return this.config == II.config && this.open == II.open
      }
      toDOM(II) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let JI = document.createElement("span");
        return JI.textContent = this.open ? this.config.openText : this.config.closedText, JI.title = II.state.phrase(this.open ? "Fold line" : "Unfold line"), JI
      }
    }

    function HJ() {
      let II = {
          ...LJ,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        JI = new XJ(II, !0),
        iI = new XJ(II, !1),
        pI = EI.o.fromClass(class {
          constructor(II) {
            this.from = II.viewport.from, this.markers = this.buildMarkers(II)
          }
          update(JI) {
            (JI.docChanged || JI.viewportChanged || JI.startState.facet(CI) != JI.state.facet(CI) || JI.startState.field(pJ, !1) != JI.state.field(pJ, !1) || DI(JI.startState) != DI(JI.state) || II.foldingChanged(JI)) && (this.markers = this.buildMarkers(JI.view))
          }
          buildMarkers(II) {
            let pI = new mI.u;
            for (let rI of II.viewportLineBlocks) {
              let mI = mJ(II.state, rI.from, rI.to) ? iI : zI(II.state, rI.from, rI.to) ? JI : null;
              mI && pI.add(rI.from, rI.from, mI)
            }
            return pI.finish()
          }
        }),
        {
          domEventHandlers: rI
        } = II;
      return [pI, (0, EI.B)({
        class: "cm-foldGutter",
        markers(II) {
          var JI;
          return (null === (JI = II.plugin(pI)) || void 0 === JI ? void 0 : JI.markers) || mI.v.empty
        },
        initialSpacer: () => new XJ(II, !1),
        domEventHandlers: {
          ...rI,
          click: (II, JI, iI) => {
            if (rI.click && rI.click(II, JI, iI)) return !0;
            let pI = mJ(II.state, JI.from, JI.to);
            if (pI) return II.dispatch({
              effects: JJ.of(pI)
            }), !0;
            let mI = zI(II.state, JI.from, JI.to);
            return !!mI && (II.dispatch({
              effects: IJ.of(mI)
            }), !0)
          }
        }
      }), kJ()]
    }
    const qJ = EI.k.baseTheme({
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
    class hJ {
      constructor(II, JI) {
        let iI;

        function pI(II) {
          let JI = wI.d.newName();
          return (iI || (iI = Object.create(null)))["." + JI] = II, JI
        }
        this.specs = II;
        const rI = "string" == typeof JI.all ? JI.all : JI.all ? pI(JI.all) : void 0,
          mI = JI.scope;
        this.scope = mI instanceof kI ? II => II.prop(MI) == mI.data : mI ? II => II == mI : void 0, this.style = (0, gI.k)(II.map((II => ({
          tag: II.tag,
          class: II.class || pI(Object.assign({}, II, {
            tag: null
          }))
        }))), {
          all: rI
        }).style, this.module = iI ? new wI.d(iI) : null, this.themeType = JI.themeType
      }
      static define(II, JI) {
        return new hJ(II, JI || {})
      }
    }
    const ZJ = mI.n.define(),
      KJ = mI.n.define({
        combine: II => II.length ? [II[0]] : null
      });

    function yJ(II) {
      let JI = II.facet(ZJ);
      return JI.length ? JI : II.facet(KJ)
    }

    function cJ(II, JI) {
      let iI, pI = [CJ];
      return II instanceof hJ && (II.module && pI.push(EI.k.styleModule.of(II.module)), iI = II.themeType), (null === JI || void 0 === JI ? void 0 : JI.fallback) ? pI.push(KJ.of(II)) : iI ? pI.push(ZJ.computeN([EI.k.darkTheme], (JI => JI.facet(EI.k.darkTheme) == ("dark" == iI) ? [II] : []))) : pI.push(ZJ.of(II)), pI
    }
    class nJ {
      constructor(II) {
        this.markCache = Object.create(null), this.tree = DI(II.state), this.lr = this.buildDeco(II, yJ(II.state)), this.decoratedTo = II.viewport.to
      }
      update(II) {
        let JI = DI(II.state),
          iI = yJ(II.state),
          pI = iI != yJ(II.startState),
          {
            viewport: rI
          } = II.view,
          mI = II.changes.mapPos(this.decoratedTo, 1);
        JI.length < rI.to && !pI && JI.type == this.tree.type && mI >= rI.to ? (this.lr = this.lr.map(II.changes), this.decoratedTo = mI) : (JI != this.tree || II.viewportChanged || pI) && (this.tree = JI, this.lr = this.buildDeco(II.view, iI), this.decoratedTo = rI.to)
      }
      buildDeco(II, JI) {
        if (!JI || !this.tree.length) return EI.e.none;
        let iI = new mI.u;
        for (let {
            from: pI,
            to: rI
          }
          of II.ciI)(0, gI.e)(this.tree, JI, ((II, JI, pI) => {
          iI.add(II, JI, this.markCache[pI] || (this.markCache[pI] = EI.e.mark({
            class: pI
          })))
        }), pI, rI);
        return iI.finish()
      }
    }
    const CJ = mI.r.high(EI.o.fromClass(nJ, {
        lr: II => II.lr
      })),
      FJ = hJ.define([{
        tag: gI.n.meta,
        color: "#404740"
      }, {
        tag: gI.n.link,
        textDecoration: "underline"
      }, {
        tag: gI.n.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: gI.n.emphasis,
        fontStyle: "italic"
      }, {
        tag: gI.n.strong,
        fontWeight: "bold"
      }, {
        tag: gI.n.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: gI.n.keyword,
        color: "#708"
      }, {
        tag: [gI.n.atom, gI.n.bool, gI.n.url, gI.n.contentSeparator, gI.n.labelName],
        color: "#219"
      }, {
        tag: [gI.n.literal, gI.n.inserted],
        color: "#164"
      }, {
        tag: [gI.n.string, gI.n.deleted],
        color: "#a11"
      }, {
        tag: [gI.n.regexp, gI.n.escape, gI.n.special(gI.n.string)],
        color: "#e40"
      }, {
        tag: gI.n.definition(gI.n.variableName),
        color: "#00f"
      }, {
        tag: gI.n.local(gI.n.variableName),
        color: "#30a"
      }, {
        tag: [gI.n.typeName, gI.n.namespace],
        color: "#085"
      }, {
        tag: gI.n.className,
        color: "#167"
      }, {
        tag: [gI.n.special(gI.n.variableName), gI.n.macroName],
        color: "#256"
      }, {
        tag: gI.n.definition(gI.n.propertyName),
        color: "#00c"
      }, {
        tag: gI.n.comment,
        color: "#940"
      }, {
        tag: gI.n.invalid,
        color: "#f00"
      }]),
      NJ = EI.k.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      AJ = 1e4,
      VJ = "()[]{}",
      bJ = mI.n.define({
        combine: II => (0, mI.L)(II, {
          afterCursor: !0,
          brackets: VJ,
          maxScanDistance: AJ,
          renderMatch: jJ
        })
      }),
      WJ = EI.e.mark({
        class: "cm-matchingBracket"
      }),
      GJ = EI.e.mark({
        class: "cm-nonmatchingBracket"
      });

    function jJ(II) {
      let JI = [],
        iI = II.matched ? WJ : GJ;
      return JI.push(iI.range(II.start.from, II.start.to)), II.end && JI.push(iI.range(II.end.from, II.end.to)), JI
    }

    function oJ(II) {
      let JI = [],
        iI = II.facet(bJ);
      for (let pI of II.selection.Lk) {
        if (!pI.empty) continue;
        let rI = dJ(II, pI.head, -1, iI) || pI.head > 0 && dJ(II, pI.head - 1, 1, iI) || iI.afterCursor && (dJ(II, pI.head, 1, iI) || pI.head < II.doc.length && dJ(II, pI.head + 1, -1, iI));
        rI && (JI = JI.concat(iI.renderMatch(rI, II)))
      }
      return EI.e.set(JI, !0)
    }
    const fJ = [EI.o.fromClass(class {
      constructor(II) {
        this.paused = !1, this.lr = oJ(II.state)
      }
      update(II) {
        (II.docChanged || II.selectionSet || this.paused) && (II.view.composing ? (this.lr = this.lr.map(II.changes), this.paused = !0) : (this.lr = oJ(II.state), this.paused = !1))
      }
    }, {
      lr: II => II.lr
    }), NJ];

    function sJ() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [bJ.of(II), fJ]
    }
    const tJ = new rI.j;

    function SJ(II, JI, iI) {
      let pI = II.prop(JI < 0 ? rI.j.openedBy : rI.j.closedBy);
      if (pI) return pI;
      if (1 == II.name.length) {
        let pI = iI.indexOf(II.name);
        if (pI > -1 && pI % 2 == (JI < 0 ? 1 : 0)) return [iI[pI + JI]]
      }
      return null
    }

    function TJ(II) {
      let JI = II.type.prop(tJ);
      return JI ? JI(II.node) : II
    }

    function dJ(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        rI = pI.maxScanDistance || AJ,
        mI = pI.brackets || VJ,
        EI = DI(II),
        gI = EI.resolveInner(JI, iI);
      for (let wI = gI; wI; wI = wI.parent) {
        let pI = SJ(wI.type, iI, mI);
        if (pI && wI.from < wI.to) {
          let rI = TJ(wI);
          if (rI && (iI > 0 ? JI >= rI.from && JI < rI.to : JI > rI.from && JI <= rI.to)) return aJ(II, JI, iI, wI, rI, pI, mI)
        }
      }
      return function(II, JI, iI, pI, rI, mI, EI) {
        if (iI < 0 ? !JI : JI == II.doc.length) return null;
        let gI = iI < 0 ? II.sliceDoc(JI - 1, JI) : II.sliceDoc(JI, JI + 1),
          wI = EI.indexOf(gI);
        if (wI < 0 || wI % 2 == 0 != iI > 0) return null;
        let MI = {
            from: iI < 0 ? JI - 1 : JI,
            to: iI > 0 ? JI + 1 : JI
          },
          uI = II.doc.iterRange(JI, iI > 0 ? II.doc.length : 0),
          xI = 0;
        for (let kI = 0; !uI.next().done && kI <= mI;) {
          let II = uI.value;
          iI < 0 && (kI += II.length);
          let mI = JI + kI * iI;
          for (let JI = iI > 0 ? 0 : II.length - 1, gI = iI > 0 ? II.length : -1; JI != gI; JI += iI) {
            let gI = EI.indexOf(II[JI]);
            if (!(gI < 0 || pI.resolveInner(mI + JI, 1).type != rI))
              if (gI % 2 == 0 == iI > 0) xI++;
              else {
                if (1 == xI) return {
                  start: MI,
                  end: {
                    from: mI + JI,
                    to: mI + JI + 1
                  },
                  matched: gI >> 1 == wI >> 1
                };
                xI--
              }
          }
          iI > 0 && (kI += II.length)
        }
        return uI.done ? {
          start: MI,
          matched: !1
        } : null
      }(II, JI, iI, EI, gI.type, rI, mI)
    }

    function aJ(II, JI, iI, pI, rI, mI, EI) {
      let gI = pI.parent,
        wI = {
          from: rI.from,
          to: rI.to
        },
        MI = 0,
        uI = null === gI || void 0 === gI ? void 0 : gI.cursor();
      if (uI && (iI < 0 ? uI.childBefore(pI.from) : uI.childAfter(pI.to)))
        do {
          if (iI < 0 ? uI.to <= pI.from : uI.from >= pI.to) {
            if (0 == MI && mI.indexOf(uI.type.name) > -1 && uI.from < uI.to) {
              let II = TJ(uI);
              return {
                start: wI,
                end: II ? {
                  from: II.from,
                  to: II.to
                } : void 0,
                matched: !0
              }
            }
            if (SJ(uI.type, iI, EI)) MI++;
            else if (SJ(uI.type, -iI, EI)) {
              if (0 == MI) {
                let II = TJ(uI);
                return {
                  start: wI,
                  end: II && II.from < II.to ? {
                    from: II.from,
                    to: II.to
                  } : void 0,
                  matched: !1
                }
              }
              MI--
            }
          }
        } while (iI < 0 ? uI.prevSibling() : uI.nextSibling());
      return {
        start: wI,
        matched: !1
      }
    }
    const OJ = Object.create(null),
      YJ = [rI.q.none],
      RJ = [],
      QJ = Object.create(null),
      UJ = Object.create(null);
    for (let [zJ, BJ] of [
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
      ]) UJ[zJ] = vJ(OJ, BJ);

    function lJ(II, JI) {
      RJ.indexOf(II) > -1 || (RJ.push(II), console.warn(JI))
    }

    function vJ(II, JI) {
      let iI = [];
      for (let rI of JI.split(" ")) {
        let JI = [];
        for (let iI of rI.split(".")) {
          let pI = II[iI] || gI.n[iI];
          pI ? "function" == typeof pI ? JI.length ? JI = JI.map(pI) : lJ(iI, `Modifier ${iI} used at start of tag`) : JI.length ? lJ(iI, `Tag ${iI} used as modifier`) : JI = Array.isArray(pI) ? pI : [pI] : lJ(iI, `Unknown highlighting tag ${iI}`)
        }
        for (let II of JI) iI.push(II)
      }
      if (!iI.length) return 0;
      let pI = JI.replace(/ /g, "_"),
        mI = pI + " " + iI.map((II => II.id)),
        EI = QJ[mI];
      if (EI) return EI.id;
      let wI = QJ[mI] = rI.q.define({
        id: YJ.length,
        name: pI,
        props: [(0, gI.i)({
          [pI]: iI
        })]
      });
      return YJ.push(wI), wI.id
    }
    EI.g.RTL, EI.g.LTR
  },
  56204: (II, JI, iI) => {
    iI.d(JI, {
      c: () => qI,
      f: () => yI
    });
    var pI = iI(56148),
      rI = iI(56141),
      mI = iI(56157);
    class EI {
      constructor(II, JI, iI) {
        this.from = II, this.to = JI, this.diagnostic = iI
      }
    }
    class gI {
      constructor(II, JI, iI) {
        this.diagnostics = II, this.panel = JI, this.selected = iI
      }
      static init(II, JI, iI) {
        let mI = iI.facet(ZI).markerFilter;
        mI && (II = mI(II, iI));
        let EI = II.slice().sort(((II, JI) => II.from - JI.from || II.to - JI.to)),
          MI = new rI.u,
          uI = [],
          xI = 0,
          kI = iI.doc.iter(),
          eI = 0,
          PI = iI.doc.length;
        for (let rI = 0;;) {
          let II, JI, iI = rI == EI.length ? null : EI[rI];
          if (!iI && !uI.length) break;
          if (uI.length) II = xI, JI = uI.reduce(((II, JI) => Math.min(II, JI.to)), iI && iI.from > II ? iI.from : 1e8);
          else {
            if (II = iI.from, II > PI) break;
            JI = iI.to, uI.push(iI), rI++
          }
          for (; rI < EI.length;) {
            let iI = EI[rI];
            if (iI.from != II || !(iI.to > iI.from || iI.to == II)) {
              JI = Math.min(iI.from, JI);
              break
            }
            uI.push(iI), rI++, JI = Math.min(iI.to, JI)
          }
          JI = Math.min(JI, PI);
          let mI = !1;
          if (uI.some((iI => iI.from == II && (iI.to == JI || JI == PI))) && (mI = II == JI, !mI && JI - II < 10)) {
            let iI = II - (eI + kI.value.length);
            iI > 0 && (kI.next(iI), eI = II);
            for (let pI = II;;) {
              if (pI >= JI) {
                mI = !0;
                break
              }
              if (!kI.lineBreak && eI + kI.value.length > pI) break;
              pI = eI + kI.value.length, eI += kI.value.length, kI.next()
            }
          }
          let gI = GI(uI);
          if (mI) MI.add(II, II, pI.e.widget({
            widget: new CI(gI),
            diagnostics: uI.slice()
          }));
          else {
            let iI = uI.reduce(((II, JI) => JI.markClass ? II + " " + JI.markClass : II), "");
            MI.add(II, JI, pI.e.mark({
              class: "cm-lintRange cm-lintRange-" + gI + iI,
              diagnostics: uI.slice(),
              inclusiveEnd: uI.some((II => II.to > JI))
            }))
          }
          if (xI = JI, xI == PI) break;
          for (let pI = 0; pI < uI.length; pI++) uI[pI].to <= xI && uI.splice(pI--, 1)
        }
        let DI = MI.finish();
        return new gI(DI, JI, wI(DI))
      }
    }

    function wI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        pI = null;
      return II.between(iI, 1e9, ((II, iI, rI) => {
        let {
          spec: mI
        } = rI;
        if (!(JI && mI.diagnostics.indexOf(JI) < 0))
          if (pI) {
            if (mI.diagnostics.indexOf(pI.diagnostic) < 0) return !1;
            pI = new EI(pI.from, iI, pI.diagnostic)
          } else pI = new EI(II, iI, JI || mI.diagnostics[0])
      })), pI
    }

    function MI(II, JI) {
      let iI = JI.pos,
        pI = JI.end || iI,
        rI = II.state.facet(ZI).hideOn(II, iI, pI);
      if (null != rI) return rI;
      let mI = II.startState.doc.lineAt(JI.pos);
      return !(!II.effects.some((II => II.is(xI))) && !II.changes.touchesRange(mI.from, Math.max(mI.to, pI)))
    }

    function uI(II, JI) {
      return II.field(PI, !1) ? JI : JI.concat(rI.x.appendConfig.of(jI))
    }
    const xI = rI.x.define(),
      kI = rI.x.define(),
      eI = rI.x.define(),
      PI = rI.z.define({
        create: () => new gI(pI.e.none, null, null),
        update(II, JI) {
          if (JI.docChanged && II.diagnostics.size) {
            let iI = II.diagnostics.map(JI.changes),
              pI = null,
              rI = II.panel;
            if (II.selected) {
              let rI = JI.changes.mapPos(II.selected.from, 1);
              pI = wI(iI, II.selected.diagnostic, rI) || wI(iI, null, rI)
            }!iI.size && rI && JI.state.facet(ZI).autoPanel && (rI = null), II = new gI(iI, rI, pI)
          }
          for (let iI of JI.effects)
            if (iI.is(xI)) {
              let pI = JI.state.facet(ZI).autoPanel ? iI.value.length ? NI.open : null : II.panel;
              II = gI.init(iI.value, pI, JI.state)
            } else iI.is(kI) ? II = new gI(II.diagnostics, iI.value ? NI.open : null, II.selected) : iI.is(eI) && (II = new gI(II.diagnostics, II.panel, iI.value));
          return II
        },
        provide: II => [pI.$.from(II, (II => II.panel)), pI.k.lr.from(II, (II => II.diagnostics))]
      });
    const DI = pI.e.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function LI(II, JI, iI) {
      let pI, {
          diagnostics: rI
        } = II.state.field(PI),
        mI = -1,
        EI = -1;
      rI.between(JI - (iI < 0 ? 1 : 0), JI + (iI > 0 ? 1 : 0), ((II, rI, gI) => {
        let {
          spec: wI
        } = gI;
        if (JI >= II && JI <= rI && (II == rI || (JI > II || iI > 0) && (JI < rI || iI < 0))) return pI = wI.diagnostics, mI = II, EI = rI, !1
      }));
      let gI = II.state.facet(ZI).tooltipFilter;
      return pI && gI && (pI = gI(pI, II.state)), pI ? {
        pos: mI,
        end: EI,
        above: II.state.doc.lineAt(mI).to < EI,
        create: () => ({
          dom: XI(II, pI)
        })
      } : null
    }

    function XI(II, JI) {
      return (0, mI.c)("ul", {
        class: "cm-tooltip-lint"
      }, JI.map((JI => nI(II, JI, !1))))
    }
    const HI = II => {
        let JI = II.state.field(PI, !1);
        return !(!JI || !JI.panel) && (II.dispatch({
          effects: kI.of(!1)
        }), !0)
      },
      qI = [{
        key: "Mod-Shift-m",
        run: II => {
          let JI = II.state.field(PI, !1);
          JI && JI.panel || II.dispatch({
            effects: uI(II.state, [kI.of(!0)])
          });
          let iI = (0, pI.x)(II, NI.open);
          return iI && iI.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: II => {
          let JI = II.state.field(PI, !1);
          if (!JI) return !1;
          let iI = II.state.selection.main,
            pI = wI(JI.diagnostics, null, iI.to + 1);
          return !(!pI && (pI = wI(JI.diagnostics, null, 0), !pI || pI.from == iI.from && pI.to == iI.to)) && (II.dispatch({
            selection: {
              anchor: pI.from,
              head: pI.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      hI = pI.o.fromClass(class {
        constructor(II) {
          this.view = II, this.timeout = -1, this.set = !0;
          let {
            delay: JI
          } = II.state.facet(ZI);
          this.lintTime = Date.now() + JI, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, JI)
        }
        run() {
          clearTimeout(this.timeout);
          let II = Date.now();
          if (II < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - II);
          else {
            this.set = !1;
            let {
              state: II
            } = this.view, {
              sources: JI
            } = II.facet(ZI);
            JI.length && function(II, JI, iI) {
              let pI = [],
                rI = -1;
              for (let mI of II) mI.then((iI => {
                pI.push(iI), clearTimeout(rI), pI.length == II.length ? JI(pI) : rI = setTimeout((() => JI(pI)), 200)
              }), iI)
            }(JI.map((II => Promise.resolve(II(this.view)))), (JI => {
              this.view.state.doc == II.doc && this.view.dispatch(function(II, JI) {
                return {
                  effects: uI(II, [xI.of(JI)])
                }
              }(this.view.state, JI.reduce(((II, JI) => II.concat(JI)))))
            }), (II => {
              (0, pI.Q)(this.view.state, II)
            }))
          }
        }
        update(II) {
          let JI = II.state.facet(ZI);
          (II.docChanged || JI != II.startState.facet(ZI) || JI.needsRefresh && JI.needsRefresh(II)) && (this.lintTime = Date.now() + JI.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, JI.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const ZI = rI.n.define({
      combine: II => ({
        sources: II.map((II => II.source)).filter((II => null != II)),
        ...(0, rI.L)(II.map((II => II.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: KI,
          tooltipFilter: KI,
          needsRefresh: (II, JI) => II ? JI ? iI => II(iI) || JI(iI) : II : JI,
          hideOn: (II, JI) => II ? JI ? (iI, pI, rI) => II(iI, pI, rI) || JI(iI, pI, rI) : II : JI,
          autoPanel: (II, JI) => II || JI
        })
      })
    });

    function KI(II, JI) {
      return II ? JI ? (iI, pI) => JI(II(iI, pI), pI) : II : JI
    }

    function yI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [ZI.of({
        source: II,
        config: JI
      }), hI, jI]
    }

    function cI(II) {
      let JI = [];
      if (II) II: for (let {
          name: iI
        }
        of II) {
        for (let II = 0; II < iI.length; II++) {
          let pI = iI[II];
          if (/[a-zA-Z]/.test(pI) && !JI.some((II => II.toLowerCase() == pI.toLowerCase()))) {
            JI.push(pI);
            continue II
          }
        }
        JI.push("")
      }
      return JI
    }

    function nI(II, JI, iI) {
      var pI;
      let rI = iI ? cI(JI.actions) : [];
      return (0, mI.c)("li", {
        class: "cm-diagnostic cm-diagnostic-" + JI.severity
      }, (0, mI.c)("span", {
        class: "cm-diagnosticText"
      }, JI.renderMessage ? JI.renderMessage(II) : JI.message), null === (pI = JI.actions) || void 0 === pI ? void 0 : pI.map(((iI, pI) => {
        let EI = !1,
          gI = pI => {
            if (pI.preventDefault(), EI) return;
            EI = !0;
            let rI = wI(II.state.field(PI).diagnostics, JI);
            rI && iI.apply(II, rI.from, rI.to)
          },
          {
            name: MI
          } = iI,
          uI = rI[pI] ? MI.indexOf(rI[pI]) : -1,
          xI = uI < 0 ? MI : [MI.slice(0, uI), (0, mI.c)("u", MI.slice(uI, uI + 1)), MI.slice(uI + 1)],
          kI = iI.markClass ? " " + iI.markClass : "";
        return (0, mI.c)("button", {
          type: "button",
          class: "cm-diagnosticAction" + kI,
          onclick: gI,
          onmousedown: gI,
          "aria-label": ` Action: ${MI}${uI<0?"":` (access key "${rI[pI]})"`}.`
        }, xI)
      })), JI.source && (0, mI.c)("div", {
        class: "cm-diagnosticSource"
      }, JI.source))
    }
    class CI extends pI.q {
      constructor(II) {
        super(), this.sev = II
      }
      eq(II) {
        return II.sev == this.sev
      }
      toDOM() {
        return (0, mI.c)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class FI {
      constructor(II, JI) {
        this.diagnostic = JI, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = nI(II, JI, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class NI {
      constructor(II) {
        this.view = II, this.items = [];
        this.list = (0, mI.c)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: JI => {
            if (!(JI.ctrlKey || JI.altKey || JI.metaKey)) {
              if (27 == JI.keyCode) HI(this.view), this.view.focus();
              else if (38 == JI.keyCode || 33 == JI.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == JI.keyCode || 34 == JI.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == JI.keyCode) this.moveSelection(0);
              else if (35 == JI.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == JI.keyCode) this.view.focus();
              else {
                if (!(JI.keyCode >= 65 && JI.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: iI
                  } = this.items[this.selectedIndex], pI = cI(iI.actions);
                  for (let rI = 0; rI < pI.length; rI++)
                    if (pI[rI].toUpperCase().charCodeAt(0) == JI.keyCode) {
                      let JI = wI(this.view.state.field(PI).diagnostics, iI);
                      JI && iI.actions[rI].apply(II, JI.from, JI.to)
                    }
                }
              }
              JI.preventDefault()
            }
          },
          onclick: II => {
            for (let JI = 0; JI < this.items.length; JI++) this.items[JI].dom.contains(II.target) && this.moveSelection(JI)
          }
        }), this.dom = (0, mI.c)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, mI.c)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => HI(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let II = this.view.state.field(PI).selected;
        if (!II) return -1;
        for (let JI = 0; JI < this.items.length; JI++)
          if (this.items[JI].diagnostic == II.diagnostic) return JI;
        return -1
      }
      update() {
        let {
          diagnostics: II,
          selected: JI
        } = this.view.state.field(PI), iI = 0, pI = !1, rI = null, mI = new Set;
        for (II.between(0, this.view.state.doc.length, ((II, EI, gI) => {
            let {
              spec: wI
            } = gI;
            for (let MI of wI.diagnostics) {
              if (mI.has(MI)) continue;
              mI.add(MI);
              let II, EI = -1;
              for (let JI = iI; JI < this.items.length; JI++)
                if (this.items[JI].diagnostic == MI) {
                  EI = JI;
                  break
                } EI < 0 ? (II = new FI(this.view, MI), this.items.splice(iI, 0, II), pI = !0) : (II = this.items[EI], EI > iI && (this.items.splice(iI, EI - iI), pI = !0)), JI && II.diagnostic == JI.diagnostic ? II.dom.hasAttribute("aria-selected") || (II.dom.setAttribute("aria-selected", "true"), rI = II) : II.dom.hasAttribute("aria-selected") && II.dom.removeAttribute("aria-selected"), iI++
            }
          })); iI < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) pI = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new FI(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), pI = !0), rI ? (this.list.setAttribute("aria-activedescendant", rI.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: rI.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: II => {
            let {
              sel: JI,
              panel: iI
            } = II, pI = iI.height / this.list.offsetHeight;
            JI.top < iI.top ? this.list.scrollTop -= (iI.top - JI.top) / pI : JI.bottom > iI.bottom && (this.list.scrollTop += (JI.bottom - iI.bottom) / pI)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), pI && this.sync()
      }
      sync() {
        let II = this.list.firstChild;

        function JI() {
          let JI = II;
          II = JI.nextSibling, JI.remove()
        }
        for (let iI of this.items)
          if (iI.dom.parentNode == this.list) {
            for (; II != iI.dom;) JI();
            II = iI.dom.nextSibling
          } else this.list.insertBefore(iI.dom, II);
        for (; II;) JI()
      }
      moveSelection(II) {
        if (this.selectedIndex < 0) return;
        let JI = wI(this.view.state.field(PI).diagnostics, this.items[II].diagnostic);
        JI && this.view.dispatch({
          selection: {
            anchor: JI.from,
            head: JI.to
          },
          scrollIntoView: !0,
          effects: eI.of(JI)
        })
      }
      static open(II) {
        return new NI(II)
      }
    }

    function AI(II) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(II)}</svg>')`
    }

    function VI(II) {
      return AI(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${II}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const bI = pI.k.baseTheme({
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
        backgroundImage: VI("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: VI("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: VI("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: VI("#66d")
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

    function WI(II) {
      return "error" == II ? 4 : "warning" == II ? 3 : "info" == II ? 2 : 1
    }

    function GI(II) {
      let JI = "hint",
        iI = 1;
      for (let pI of II) {
        let II = WI(pI.severity);
        II > iI && (iI = II, JI = pI.severity)
      }
      return JI
    }
    pI.n;
    const jI = [PI, pI.k.lr.compute([PI], (II => {
      let {
        selected: JI,
        panel: iI
      } = II.field(PI);
      return JI && iI && JI.from != JI.to ? pI.e.set([DI.range(JI.from, JI.to)]) : pI.e.none
    })), (0, pI.J)(LI, {
      hideOn: MI
    }), bI]
  },
  56197: (II, JI, iI) => {
    iI.d(JI, {
      c: () => zI,
      d: () => XI,
      h: () => BI
    });
    var pI = iI(56148),
      rI = iI(56141),
      mI = iI(56157);
    const EI = "function" == typeof String.prototype.normalize ? II => II.normalize("NFKD") : II => II;
    class gI {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.length,
          rI = arguments.length > 4 ? arguments[4] : void 0,
          mI = arguments.length > 5 ? arguments[5] : void 0;
        this.test = mI, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = II.iterRange(iI, pI), this.bufferStart = iI, this.normalize = rI ? II => rI(EI(II)) : EI, this.query = this.normalize(JI)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, rI.G)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let II = this.peek();
          if (II < 0) return this.done = !0, this;
          let JI = (0, rI.V)(II),
            iI = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, rI.H)(II);
          let pI = this.normalize(JI);
          if (pI.length)
            for (let rI = 0, mI = iI;; rI++) {
              let II = pI.charCodeAt(rI),
                EI = this.match(II, mI, this.bufferPos + this.bufferStart);
              if (rI == pI.length - 1) {
                if (EI) return this.value = EI, this;
                break
              }
              mI == iI && rI < JI.length && JI.charCodeAt(rI) == II && mI++
            }
        }
      }
      match(II, JI, iI) {
        let pI = null;
        for (let rI = 0; rI < this.matches.length; rI += 2) {
          let JI = this.matches[rI],
            mI = !1;
          this.query.charCodeAt(JI) == II && (JI == this.query.length - 1 ? pI = {
            from: this.matches[rI + 1],
            to: iI
          } : (this.matches[rI]++, mI = !0)), mI || (this.matches.splice(rI, 2), rI -= 2)
        }
        return this.query.charCodeAt(0) == II && (1 == this.query.length ? pI = {
          from: JI,
          to: iI
        } : this.matches.push(1, JI)), pI && this.test && !this.test(pI.from, pI.to, this.buffer, this.bufferStart) && (pI = null), pI
      }
    }
    "undefined" != typeof Symbol && (gI.prototype[Symbol.iterator] = function() {
      return this
    });
    const wI = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      MI = "gm" + (null == /x/.unicode ? "" : "u");
    class uI {
      constructor(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : II.length;
        if (this.text = II, this.to = rI, this.curLine = "", this.done = !1, this.value = wI, /\\[sWDnr]|\n|\r|\[\^/.test(JI)) return new eI(II, JI, iI, pI, rI);
        this.re = new RegExp(JI, MI + ((null === iI || void 0 === iI ? void 0 : iI.ignoreCase) ? "i" : "")), this.test = null === iI || void 0 === iI ? void 0 : iI.test, this.iter = II.iter();
        let mI = II.lineAt(pI);
        this.curLineStart = mI.from, this.matchPos = PI(II, pI), this.getLine(this.curLineStart)
      }
      getLine(II) {
        this.iter.next(II), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let II = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = II;
          let JI = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (JI) {
            let iI = this.curLineStart + JI.index,
              pI = iI + JI[0].length;
            if (this.matchPos = PI(this.text, pI + (iI == pI ? 1 : 0)), iI == this.curLineStart + this.curLine.length && this.nextLine(), (iI < pI || iI > this.value.to) && (!this.test || this.test(iI, pI, JI))) return this.value = {
              from: iI,
              to: pI,
              match: JI
            }, this;
            II = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), II = 0
          }
        }
      }
    }
    const xI = new WeakMap;
    class kI {
      constructor(II, JI) {
        this.from = II, this.text = JI
      }
      get to() {
        return this.from + this.text.length
      }
      static get(II, JI, iI) {
        let pI = xI.get(II);
        if (!pI || pI.from >= iI || pI.to <= JI) {
          let pI = new kI(JI, II.sliceString(JI, iI));
          return xI.set(II, pI), pI
        }
        if (pI.from == JI && pI.to == iI) return pI;
        let {
          text: rI,
          from: mI
        } = pI;
        return mI > JI && (rI = II.sliceString(JI, mI) + rI, mI = JI), pI.to < iI && (rI += II.sliceString(pI.to, iI)), xI.set(II, new kI(mI, rI)), new kI(JI, rI.slice(JI - mI, iI - mI))
      }
    }
    class eI {
      constructor(II, JI, iI, pI, rI) {
        this.text = II, this.to = rI, this.done = !1, this.value = wI, this.matchPos = PI(II, pI), this.re = new RegExp(JI, MI + ((null === iI || void 0 === iI ? void 0 : iI.ignoreCase) ? "i" : "")), this.test = null === iI || void 0 === iI ? void 0 : iI.test, this.flat = kI.get(II, pI, this.chunkEnd(pI + 5e3))
      }
      chunkEnd(II) {
        return II >= this.to ? this.to : this.text.lineAt(II).to
      }
      next() {
        for (;;) {
          let II = this.re.lastIndex = this.matchPos - this.flat.from,
            JI = this.re.exec(this.flat.text);
          if (JI && !JI[0] && JI.index == II && (this.re.lastIndex = II + 1, JI = this.re.exec(this.flat.text)), JI) {
            let II = this.flat.from + JI.index,
              iI = II + JI[0].length;
            if ((this.flat.to >= this.to || JI.index + JI[0].length <= this.flat.text.length - 10) && (!this.test || this.test(II, iI, JI))) return this.value = {
              from: II,
              to: iI,
              match: JI
            }, this.matchPos = PI(this.text, iI + (II == iI ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = kI.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function PI(II, JI) {
      if (JI >= II.length) return JI;
      let iI, pI = II.lineAt(JI);
      for (; JI < pI.to && (iI = pI.text.charCodeAt(JI - pI.from)) >= 56320 && iI < 57344;) JI++;
      return JI
    }
    "undefined" != typeof Symbol && (uI.prototype[Symbol.iterator] = eI.prototype[Symbol.iterator] = function() {
      return this
    });
    const DI = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      LI = rI.n.define({
        combine: II => (0, rI.L)(II, DI, {
          highlightWordAroundCursor: (II, JI) => II || JI,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function XI(II) {
      let JI = [KI, ZI];
      return II && JI.push(LI.of(II)), JI
    }
    const HI = pI.e.mark({
        class: "cm-selectionMatch"
      }),
      qI = pI.e.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function hI(II, JI, iI, pI) {
      return (0 == iI || II(JI.sliceDoc(iI - 1, iI)) != rI.i.Word) && (pI == JI.doc.length || II(JI.sliceDoc(pI, pI + 1)) != rI.i.Word)
    }
    const ZI = pI.o.fromClass(class {
        constructor(II) {
          this.lr = this.getDeco(II)
        }
        update(II) {
          (II.selectionSet || II.docChanged || II.viewportChanged) && (this.lr = this.getDeco(II.view))
        }
        getDeco(II) {
          let JI = II.state.facet(LI),
            {
              state: iI
            } = II,
            mI = iI.selection;
          if (mI.Lk.length > 1) return pI.e.none;
          let EI, wI = mI.main,
            MI = null;
          if (wI.empty) {
            if (!JI.highlightWordAroundCursor) return pI.e.none;
            let II = iI.wordAt(wI.head);
            if (!II) return pI.e.none;
            MI = iI.charCategorizer(wI.head), EI = iI.sliceDoc(II.from, II.to)
          } else {
            let II = wI.to - wI.from;
            if (II < JI.minSelectionLength || II > 200) return pI.e.none;
            if (JI.wholeWords) {
              if (EI = iI.sliceDoc(wI.from, wI.to), MI = iI.charCategorizer(wI.head), !hI(MI, iI, wI.from, wI.to) || ! function(II, JI, iI, pI) {
                  return II(JI.sliceDoc(iI, iI + 1)) == rI.i.Word && II(JI.sliceDoc(pI - 1, pI)) == rI.i.Word
                }(MI, iI, wI.from, wI.to)) return pI.e.none
            } else if (EI = iI.sliceDoc(wI.from, wI.to), !EI) return pI.e.none
          }
          let uI = [];
          for (let rI of II.ciI) {
            let II = new gI(iI.doc, EI, rI.from, rI.to);
            for (; !II.next().done;) {
              let {
                from: rI,
                to: mI
              } = II.value;
              if ((!MI || hI(MI, iI, rI, mI)) && (wI.empty && rI <= wI.from && mI >= wI.to ? uI.push(qI.range(rI, mI)) : (rI >= wI.to || mI <= wI.from) && uI.push(HI.range(rI, mI)), uI.length > JI.maxMatches)) return pI.e.none
            }
          }
          return pI.e.set(uI)
        }
      }, {
        lr: II => II.lr
      }),
      KI = pI.k.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const yI = rI.n.define({
      combine: II => (0, rI.L)(II, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: II => new IJ(II),
        scrollToMatch: II => pI.k.scrollIntoView(II)
      })
    });
    class cI {
      constructor(II) {
        this.search = II.search, this.caseSensitive = !!II.caseSensitive, this.literal = !!II.literal, this.regexp = !!II.regexp, this.replace = II.replace || "", this.valid = !!this.search && (!this.regexp || function(II) {
          try {
            return new RegExp(II, MI), !0
          } catch (JI) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!II.wholeWord, this.test = II.test
      }
      unquote(II) {
        return this.literal ? II : II.replace(/\\([nrt\\])/g, ((II, JI) => "n" == JI ? "\n" : "r" == JI ? "\r" : "t" == JI ? "\t" : "\\"))
      }
      eq(II) {
        return this.search == II.search && this.replace == II.replace && this.caseSensitive == II.caseSensitive && this.regexp == II.regexp && this.wholeWord == II.wholeWord && this.test == II.test
      }
      create() {
        return this.regexp ? new bI(this) : new FI(this)
      }
      getCursor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = arguments.length > 2 ? arguments[2] : void 0,
          pI = II.doc ? II : rI.l.create({
            doc: II
          });
        return null == iI && (iI = pI.doc.length), this.regexp ? NI(this, pI, JI, iI) : CI(this, pI, JI, iI)
      }
    }
    class nI {
      constructor(II) {
        this.spec = II
      }
    }

    function CI(II, JI, iI, pI) {
      let mI;
      var EI, wI;
      return II.wholeWord && (EI = JI.doc, wI = JI.charCategorizer(JI.selection.main.head), mI = (II, JI, iI, pI) => ((pI > II || pI + iI.length < JI) && (pI = Math.max(0, II - 2), iI = EI.sliceString(pI, Math.min(EI.length, JI + 2))), (wI(AI(iI, II - pI)) != rI.i.Word || wI(VI(iI, II - pI)) != rI.i.Word) && (wI(VI(iI, JI - pI)) != rI.i.Word || wI(AI(iI, JI - pI)) != rI.i.Word))), II.test && (mI = function(II, JI, iI) {
        return (pI, rI, mI, EI) => {
          if (iI && !iI(pI, rI, mI, EI)) return !1;
          let gI = pI >= EI && rI <= EI + mI.length ? mI.slice(pI - EI, rI - EI) : JI.doc.sliceString(pI, rI);
          return II(gI, JI, pI, rI)
        }
      }(II.test, JI, mI)), new gI(JI.doc, II.unquoted, iI, pI, II.caseSensitive ? void 0 : II => II.toLowerCase(), mI)
    }
    class FI extends nI {
      constructor(II) {
        super(II)
      }
      nextMatch(II, JI, iI) {
        let pI = CI(this.spec, II, iI, II.doc.length).nextOverlapping();
        if (pI.done) {
          let iI = Math.min(II.doc.length, JI + this.spec.unquoted.length);
          pI = CI(this.spec, II, 0, iI).nextOverlapping()
        }
        return pI.done || pI.value.from == JI && pI.value.to == iI ? null : pI.value
      }
      prevMatchInRange(II, JI, iI) {
        for (let pI = iI;;) {
          let iI = Math.max(JI, pI - 1e4 - this.spec.unquoted.length),
            rI = CI(this.spec, II, iI, pI),
            mI = null;
          for (; !rI.nextOverlapping().done;) mI = rI.value;
          if (mI) return mI;
          if (iI == JI) return null;
          pI -= 1e4
        }
      }
      prevMatch(II, JI, iI) {
        let pI = this.prevMatchInRange(II, 0, JI);
        return pI || (pI = this.prevMatchInRange(II, Math.max(0, iI - this.spec.unquoted.length), II.doc.length)), !pI || pI.from == JI && pI.to == iI ? null : pI
      }
      getReplacement(II) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(II, JI) {
        let iI = CI(this.spec, II, 0, II.doc.length),
          pI = [];
        for (; !iI.next().done;) {
          if (pI.length >= JI) return null;
          pI.push(iI.value)
        }
        return pI
      }
      highlight(II, JI, iI, pI) {
        let rI = CI(this.spec, II, Math.max(0, JI - this.spec.unquoted.length), Math.min(iI + this.spec.unquoted.length, II.doc.length));
        for (; !rI.next().done;) pI(rI.value.from, rI.value.to)
      }
    }

    function NI(II, JI, iI, pI) {
      let mI;
      var EI;
      return II.wholeWord && (EI = JI.charCategorizer(JI.selection.main.head), mI = (II, JI, iI) => !iI[0].length || (EI(AI(iI.input, iI.index)) != rI.i.Word || EI(VI(iI.input, iI.index)) != rI.i.Word) && (EI(VI(iI.input, iI.index + iI[0].length)) != rI.i.Word || EI(AI(iI.input, iI.index + iI[0].length)) != rI.i.Word)), II.test && (mI = function(II, JI, iI) {
        return (pI, rI, mI) => (!iI || iI(pI, rI, mI)) && II(mI[0], JI, pI, rI)
      }(II.test, JI, mI)), new uI(JI.doc, II.search, {
        ignoreCase: !II.caseSensitive,
        test: mI
      }, iI, pI)
    }

    function AI(II, JI) {
      return II.slice((0, rI.Q)(II, JI, !1), JI)
    }

    function VI(II, JI) {
      return II.slice(JI, (0, rI.Q)(II, JI))
    }
    class bI extends nI {
      nextMatch(II, JI, iI) {
        let pI = NI(this.spec, II, iI, II.doc.length).next();
        return pI.done && (pI = NI(this.spec, II, 0, JI).next()), pI.done ? null : pI.value
      }
      prevMatchInRange(II, JI, iI) {
        for (let pI = 1;; pI++) {
          let rI = Math.max(JI, iI - 1e4 * pI),
            mI = NI(this.spec, II, rI, iI),
            EI = null;
          for (; !mI.next().done;) EI = mI.value;
          if (EI && (rI == JI || EI.from > rI + 10)) return EI;
          if (rI == JI) return null
        }
      }
      prevMatch(II, JI, iI) {
        return this.prevMatchInRange(II, 0, JI) || this.prevMatchInRange(II, iI, II.doc.length)
      }
      getReplacement(II) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((JI, iI) => {
          if ("&" == iI) return II.match[0];
          if ("$" == iI) return "$";
          for (let pI = iI.length; pI > 0; pI--) {
            let JI = +iI.slice(0, pI);
            if (JI > 0 && JI < II.match.length) return II.match[JI] + iI.slice(pI)
          }
          return JI
        }))
      }
      matchAll(II, JI) {
        let iI = NI(this.spec, II, 0, II.doc.length),
          pI = [];
        for (; !iI.next().done;) {
          if (pI.length >= JI) return null;
          pI.push(iI.value)
        }
        return pI
      }
      highlight(II, JI, iI, pI) {
        let rI = NI(this.spec, II, Math.max(0, JI - 250), Math.min(iI + 250, II.doc.length));
        for (; !rI.next().done;) pI(rI.value.from, rI.value.to)
      }
    }
    const WI = rI.x.define(),
      GI = rI.x.define(),
      jI = rI.z.define({
        create: II => new oI(QI(II).create(), null),
        update(II, JI) {
          for (let iI of JI.effects) iI.is(WI) ? II = new oI(iI.value.create(), II.panel) : iI.is(GI) && (II = new oI(II.query, iI.value ? RI : null));
          return II
        },
        provide: II => pI.$.from(II, (II => II.panel))
      });
    class oI {
      constructor(II, JI) {
        this.query = II, this.panel = JI
      }
    }
    const fI = pI.e.mark({
        class: "cm-searchMatch"
      }),
      sI = pI.e.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      tI = pI.o.fromClass(class {
        constructor(II) {
          this.view = II, this.lr = this.highlight(II.state.field(jI))
        }
        update(II) {
          let JI = II.state.field(jI);
          (JI != II.startState.field(jI) || II.docChanged || II.selectionSet || II.viewportChanged) && (this.lr = this.highlight(JI))
        }
        highlight(II) {
          let {
            query: JI,
            panel: iI
          } = II;
          if (!iI || !JI.spec.valid) return pI.e.none;
          let {
            view: mI
          } = this, EI = new rI.u;
          for (let pI = 0, rI = mI.ciI, gI = rI.length; pI < gI; pI++) {
            let {
              from: II,
              to: iI
            } = rI[pI];
            for (; pI < gI - 1 && iI > rI[pI + 1].from - 500;) iI = rI[++pI].to;
            JI.highlight(mI.state, II, iI, ((II, JI) => {
              let iI = mI.state.selection.Lk.some((iI => iI.from == II && iI.to == JI));
              EI.add(II, JI, iI ? sI : fI)
            }))
          }
          return EI.finish()
        }
      }, {
        lr: II => II.lr
      });

    function SI(II) {
      return JI => {
        let iI = JI.state.field(jI, !1);
        return iI && iI.query.spec.valid ? II(JI, iI) : vI(JI)
      }
    }
    const TI = SI(((II, JI) => {
        let {
          query: iI
        } = JI, {
          to: pI
        } = II.state.selection.main, mI = iI.nextMatch(II.state, pI, pI);
        if (!mI) return !1;
        let EI = rI.k.single(mI.from, mI.to),
          gI = II.state.facet(yI);
        return II.dispatch({
          selection: EI,
          effects: [rJ(II, mI), gI.scrollToMatch(EI.main, II)],
          userEvent: "select.search"
        }), lI(II), !0
      })),
      dI = SI(((II, JI) => {
        let {
          query: iI
        } = JI, {
          state: pI
        } = II, {
          from: mI
        } = pI.selection.main, EI = iI.prevMatch(pI, mI, mI);
        if (!EI) return !1;
        let gI = rI.k.single(EI.from, EI.to),
          wI = II.state.facet(yI);
        return II.dispatch({
          selection: gI,
          effects: [rJ(II, EI), wI.scrollToMatch(gI.main, II)],
          userEvent: "select.search"
        }), lI(II), !0
      })),
      aI = SI(((II, JI) => {
        let {
          query: iI
        } = JI, pI = iI.matchAll(II.state, 1e3);
        return !(!pI || !pI.length) && (II.dispatch({
          selection: rI.k.create(pI.map((II => rI.k.range(II.from, II.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      OI = SI(((II, JI) => {
        let {
          query: iI
        } = JI, {
          state: mI
        } = II, {
          from: EI,
          to: gI
        } = mI.selection.main;
        if (mI.readOnly) return !1;
        let wI = iI.nextMatch(mI, EI, EI);
        if (!wI) return !1;
        let MI, uI, xI = wI,
          kI = [],
          eI = [];
        xI.from == EI && xI.to == gI && (uI = mI.toText(iI.getReplacement(xI)), kI.push({
          from: xI.from,
          to: xI.to,
          insert: uI
        }), xI = iI.nextMatch(mI, xI.from, xI.to), eI.push(pI.k.announce.of(mI.phrase("replaced match on line $", mI.doc.lineAt(EI).number) + ".")));
        let PI = II.state.changes(kI);
        return xI && (MI = rI.k.single(xI.from, xI.to).map(PI), eI.push(rJ(II, xI)), eI.push(mI.facet(yI).scrollToMatch(MI.main, II))), II.dispatch({
          changes: PI,
          selection: MI,
          effects: eI,
          userEvent: "input.replace"
        }), !0
      })),
      YI = SI(((II, JI) => {
        let {
          query: iI
        } = JI;
        if (II.state.readOnly) return !1;
        let rI = iI.matchAll(II.state, 1e9).map((II => {
          let {
            from: JI,
            to: pI
          } = II;
          return {
            from: JI,
            to: pI,
            insert: iI.getReplacement(II)
          }
        }));
        if (!rI.length) return !1;
        let mI = II.state.phrase("replaced $ matches", rI.length) + ".";
        return II.dispatch({
          changes: rI,
          effects: pI.k.announce.of(mI),
          userEvent: "input.replace.all"
        }), !0
      }));

    function RI(II) {
      return II.state.facet(yI).createPanel(II)
    }

    function QI(II, JI) {
      var iI, pI, rI, mI, EI;
      let gI = II.selection.main,
        wI = gI.empty || gI.to > gI.from + 100 ? "" : II.sliceDoc(gI.from, gI.to);
      if (JI && !wI) return JI;
      let MI = II.facet(yI);
      return new cI({
        search: (null !== (iI = null === JI || void 0 === JI ? void 0 : JI.literal) && void 0 !== iI ? iI : MI.literal) ? wI : wI.replace(/\n/g, "\\n"),
        caseSensitive: null !== (pI = null === JI || void 0 === JI ? void 0 : JI.caseSensitive) && void 0 !== pI ? pI : MI.caseSensitive,
        literal: null !== (rI = null === JI || void 0 === JI ? void 0 : JI.literal) && void 0 !== rI ? rI : MI.literal,
        regexp: null !== (mI = null === JI || void 0 === JI ? void 0 : JI.regexp) && void 0 !== mI ? mI : MI.regexp,
        wholeWord: null !== (EI = null === JI || void 0 === JI ? void 0 : JI.wholeWord) && void 0 !== EI ? EI : MI.wholeWord
      })
    }

    function UI(II) {
      let JI = (0, pI.x)(II, RI);
      return JI && JI.dom.querySelector("[main-field]")
    }

    function lI(II) {
      let JI = UI(II);
      JI && JI == II.root.activeElement && JI.select()
    }
    const vI = II => {
        let JI = II.state.field(jI, !1);
        if (JI && JI.panel) {
          let iI = UI(II);
          if (iI && iI != II.root.activeElement) {
            let pI = QI(II.state, JI.query.spec);
            pI.valid && II.dispatch({
              effects: WI.of(pI)
            }), iI.focus(), iI.select()
          }
        } else II.dispatch({
          effects: [GI.of(!0), JI ? WI.of(QI(II.state, JI.query.spec)) : rI.x.appendConfig.of(EJ)]
        });
        return !0
      },
      zI = II => {
        let JI = II.state.field(jI, !1);
        if (!JI || !JI.panel) return !1;
        let iI = (0, pI.x)(II, RI);
        return iI && iI.dom.contains(II.root.activeElement) && II.focus(), II.dispatch({
          effects: GI.of(!1)
        }), !0
      },
      BI = [{
        key: "Mod-f",
        run: vI,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: TI,
        shift: dI,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: TI,
        shift: dI,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: zI,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: II => {
          let {
            state: JI,
            dispatch: iI
          } = II, pI = JI.selection;
          if (pI.Lk.length > 1 || pI.main.empty) return !1;
          let {
            from: mI,
            to: EI
          } = pI.main, wI = [], MI = 0;
          for (let uI = new gI(JI.doc, JI.sliceDoc(mI, EI)); !uI.next().done;) {
            if (wI.length > 1e3) return !1;
            uI.value.from == mI && (MI = wI.length), wI.push(rI.k.range(uI.value.from, uI.value.to))
          }
          return iI(JI.update({
            selection: rI.k.create(wI, MI),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: II => {
          let {
            state: JI
          } = II, iI = String(JI.doc.lineAt(II.state.selection.main.head).number), {
            close: mI,
            result: EI
          } = (0, pI._)(II, {
            label: JI.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: iI
            },
            focus: !0,
            submitLabel: JI.phrase("go")
          });
          return EI.then((iI => {
            let EI = iI && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(iI.elements.line.value);
            if (!EI) return void II.dispatch({
              effects: mI
            });
            let gI = JI.doc.lineAt(JI.selection.main.head),
              [, wI, MI, uI, xI] = EI,
              kI = uI ? +uI.slice(1) : 0,
              eI = MI ? +MI : gI.number;
            if (MI && xI) {
              let II = eI / 100;
              wI && (II = II * ("-" == wI ? -1 : 1) + gI.number / JI.doc.lines), eI = Math.round(JI.doc.lines * II)
            } else MI && wI && (eI = eI * ("-" == wI ? -1 : 1) + gI.number);
            let PI = JI.doc.line(Math.max(1, Math.min(JI.doc.lines, eI))),
              DI = rI.k.cursor(PI.from + Math.max(0, Math.min(kI, PI.length)));
            II.dispatch({
              effects: [mI, pI.k.scrollIntoView(DI.from, {
                y: "center"
              })],
              selection: DI
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: II => {
          let {
            state: JI,
            dispatch: iI
          } = II, {
            Lk: mI
          } = JI.selection;
          if (mI.some((II => II.from === II.to))) return (II => {
            let {
              state: JI,
              dispatch: iI
            } = II, {
              selection: pI
            } = JI, mI = rI.k.create(pI.Lk.map((II => JI.wordAt(II.head) || rI.k.cursor(II.head))), pI.mainIndex);
            return !mI.eq(pI) && (iI(JI.update({
              selection: mI
            })), !0)
          })({
            state: JI,
            dispatch: iI
          });
          let EI = JI.sliceDoc(mI[0].from, mI[0].to);
          if (JI.selection.Lk.some((II => JI.sliceDoc(II.from, II.to) != EI))) return !1;
          let wI = function(II, JI) {
            let {
              main: iI,
              Lk: pI
            } = II.selection, rI = II.wordAt(iI.head), mI = rI && rI.from == iI.from && rI.to == iI.to;
            for (let EI = !1, wI = new gI(II.doc, JI, pI[pI.length - 1].to);;) {
              if (wI.next(), !wI.done) {
                if (EI && pI.some((II => II.from == wI.value.from))) continue;
                if (mI) {
                  let JI = II.wordAt(wI.value.from);
                  if (!JI || JI.from != wI.value.from || JI.to != wI.value.to) continue
                }
                return wI.value
              }
              if (EI) return null;
              wI = new gI(II.doc, JI, 0, Math.max(0, pI[pI.length - 1].from - 1)), EI = !0
            }
          }(JI, EI);
          return !!wI && (iI(JI.update({
            selection: JI.selection.addRange(rI.k.range(wI.from, wI.to), !1),
            effects: pI.k.scrollIntoView(wI.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class IJ {
      constructor(II) {
        this.view = II;
        let JI = this.query = II.state.field(jI).query.spec;

        function iI(II, JI, iI) {
          return (0, mI.c)("button", {
            class: "cm-button",
            name: II,
            onclick: JI,
            type: "button"
          }, iI)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, mI.c)("input", {
          value: JI.search,
          placeholder: JJ(II, "Find"),
          "aria-label": JJ(II, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, mI.c)("input", {
          value: JI.replace,
          placeholder: JJ(II, "Replace"),
          "aria-label": JJ(II, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, mI.c)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: JI.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, mI.c)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: JI.regexp,
          onchange: this.commit
        }), this.wordField = (0, mI.c)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: JI.wholeWord,
          onchange: this.commit
        }), this.dom = (0, mI.c)("div", {
          onkeydown: II => this.keydown(II),
          class: "cm-search"
        }, [this.searchField, iI("next", (() => TI(II)), [JJ(II, "next")]), iI("prev", (() => dI(II)), [JJ(II, "previous")]), iI("select", (() => aI(II)), [JJ(II, "all")]), (0, mI.c)("label", null, [this.caseField, JJ(II, "match case")]), (0, mI.c)("label", null, [this.reField, JJ(II, "regexp")]), (0, mI.c)("label", null, [this.wordField, JJ(II, "by word")]), ...II.state.readOnly ? [] : [(0, mI.c)("br"), this.replaceField, iI("replace", (() => OI(II)), [JJ(II, "replace")]), iI("replaceAll", (() => YI(II)), [JJ(II, "replace all")])], (0, mI.c)("button", {
          name: "close",
          onclick: () => zI(II),
          "aria-label": JJ(II, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let II = new cI({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        II.eq(this.query) || (this.query = II, this.view.dispatch({
          effects: WI.of(II)
        }))
      }
      keydown(II) {
        (0, pI.Y)(this.view, II, "search-panel") ? II.preventDefault(): 13 == II.keyCode && II.target == this.searchField ? (II.preventDefault(), (II.shiftKey ? dI : TI)(this.view)) : 13 == II.keyCode && II.target == this.replaceField && (II.preventDefault(), OI(this.view))
      }
      update(II) {
        for (let JI of II.transactions)
          for (let II of JI.effects) II.is(WI) && !II.value.eq(this.query) && this.setQuery(II.value)
      }
      setQuery(II) {
        this.query = II, this.searchField.value = II.search, this.replaceField.value = II.replace, this.caseField.checked = II.caseSensitive, this.reField.checked = II.regexp, this.wordField.checked = II.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(yI).top
      }
    }

    function JJ(II, JI) {
      return II.state.phrase(JI)
    }
    const iJ = 30,
      pJ = /[\s\.,:;?!]/;

    function rJ(II, JI) {
      let {
        from: iI,
        to: rI
      } = JI, mI = II.state.doc.lineAt(iI), EI = II.state.doc.lineAt(rI).to, gI = Math.max(mI.from, iI - iJ), wI = Math.min(EI, rI + iJ), MI = II.state.sliceDoc(gI, wI);
      if (gI != mI.from)
        for (let pI = 0; pI < iJ; pI++)
          if (!pJ.test(MI[pI + 1]) && pJ.test(MI[pI])) {
            MI = MI.slice(pI);
            break
          } if (wI != EI)
        for (let pI = MI.length - 1; pI > MI.length - iJ; pI--)
          if (!pJ.test(MI[pI - 1]) && pJ.test(MI[pI])) {
            MI = MI.slice(0, pI);
            break
          } return pI.k.announce.of(`${II.state.phrase("current match")}. ${MI} ${II.state.phrase("on line")} ${mI.number}.`)
    }
    const mJ = pI.k.baseTheme({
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
      EJ = [jI, rI.r.low(tI), mJ]
  },
  56148: (II, JI, iI) => {
    iI.d(JI, {
      e: () => bI,
      g: () => MJ,
      k: () => Nr,
      n: () => ME,
      o: () => lJ,
      q: () => AI,
      r: () => bm,
      v: () => Br,
      w: () => wm,
      x: () => IE,
      y: () => lm,
      B: () => PE,
      H: () => hm,
      F: () => GE,
      I: () => Lm,
      J: () => Um,
      L: () => fr,
      N: () => AE,
      Q: () => YJ,
      T: () => cm,
      X: () => Nm,
      Y: () => Sr,
      _: () => mE,
      $: () => rE,
      ab: () => dm
    });
    for (var pI = iI(56141), rI = iI(56151), mI = {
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
      }, EI = {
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
      }, gI = "undefined" != typeof navigator && /Mac/.test(navigator.platform), wI = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), MI = 0; MI < 10; MI++) mI[48 + MI] = mI[96 + MI] = String(MI);
    for (MI = 1; MI <= 24; MI++) mI[MI + 111] = "F" + MI;
    for (MI = 65; MI <= 90; MI++) mI[MI] = String.fromCharCode(MI + 32), EI[MI] = String.fromCharCode(MI);
    for (var uI in mI) EI.hasOwnProperty(uI) || (EI[uI] = mI[uI]);
    var xI = iI(56157);
    let kI = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      eI = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const PI = /Edge\/(\d+)/.exec(kI.userAgent),
      DI = /MSIE \d/.test(kI.userAgent),
      LI = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(kI.userAgent),
      XI = !!(DI || LI || PI),
      HI = !XI && /gecko\/(\d+)/i.test(kI.userAgent),
      qI = !XI && /Chrome\/(\d+)/.exec(kI.userAgent),
      hI = "webkitFontSmoothing" in eI.documentElement.style,
      ZI = !XI && /Apple Computer/.test(kI.vendor),
      KI = ZI && (/Mobile\/\w+/.test(kI.userAgent) || kI.maxTouchPoints > 2);
    var yI = {
      mac: KI || /Mac/.test(kI.platform),
      windows: /Win/.test(kI.platform),
      linux: /Linux|X11/.test(kI.platform),
      ie: XI,
      ie_version: DI ? eI.documentMode || 6 : LI ? +LI[1] : PI ? +PI[1] : 0,
      gecko: HI,
      gecko_version: HI ? +(/Firefox\/(\d+)/.exec(kI.userAgent) || [0, 0])[1] : 0,
      chrome: !!qI,
      chrome_version: qI ? +qI[1] : 0,
      ios: KI,
      android: /Android\b/.test(kI.userAgent),
      webkit: hI,
      webkit_version: hI ? +(/\bAppleWebKit\/(\d+)/.exec(kI.userAgent) || [0, 0])[1] : 0,
      safari: ZI,
      safari_version: ZI ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(kI.userAgent) || [0, 0])[1] : 0,
      tabSize: null != eI.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function cI(II, JI) {
      for (let iI in II) "class" == iI && JI.class ? JI.class += " " + II.class : "style" == iI && JI.style ? JI.style += ";" + II.style : JI[iI] = II[iI];
      return JI
    }
    const nI = Object.create(null);

    function CI(II, JI, iI) {
      if (II == JI) return !0;
      II || (II = nI), JI || (JI = nI);
      let pI = Object.keys(II),
        rI = Object.keys(JI);
      if (pI.length - (iI && pI.indexOf(iI) > -1 ? 1 : 0) != rI.length - (iI && rI.indexOf(iI) > -1 ? 1 : 0)) return !1;
      for (let mI of pI)
        if (mI != iI && (-1 == rI.indexOf(mI) || II[mI] !== JI[mI])) return !1;
      return !0
    }

    function FI(II, JI, iI) {
      let pI = !1;
      if (JI)
        for (let rI in JI) iI && rI in iI || (pI = !0, "style" == rI ? II.style.cssText = "" : II.removeAttribute(rI));
      if (iI)
        for (let rI in iI) JI && JI[rI] == iI[rI] || (pI = !0, "style" == rI ? II.style.cssText = iI[rI] : II.setAttribute(rI, iI[rI]));
      return pI
    }

    function NI(II) {
      let JI = Object.create(null);
      for (let iI = 0; iI < II.attributes.length; iI++) {
        let pI = II.attributes[iI];
        JI[pI.name] = pI.value
      }
      return JI
    }
    class AI {
      eq(II) {
        return !1
      }
      updateDOM(II, JI, iI) {
        return !1
      }
      compare(II) {
        return this == II || this.constructor == II.constructor && this.eq(II)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(II) {
        return !0
      }
      coordsAt(II, JI, iI) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(II) {}
    }
    var VI = function(II) {
      return II[II.Text = 0] = "Text", II[II.WidgetBefore = 1] = "WidgetBefore", II[II.WidgetAfter = 2] = "WidgetAfter", II[II.WidgetRange = 3] = "WidgetRange", II
    }(VI || (VI = {}));
    class bI extends pI.w {
      constructor(II, JI, iI, pI) {
        super(), this.startSide = II, this.endSide = JI, this.widget = iI, this.spec = pI
      }
      get heightRelevant() {
        return !1
      }
      static mark(II) {
        return new WI(II)
      }
      static widget(II) {
        let JI = Math.max(-1e4, Math.min(1e4, II.side || 0)),
          iI = !!II.block;
        return JI += iI && !II.inlineOrder ? JI > 0 ? 3e8 : -4e8 : JI > 0 ? 1e8 : -1e8, new jI(II, JI, JI, iI, II.widget || null, !1)
      }
      static replace(II) {
        let JI, iI, pI = !!II.block;
        if (II.isBlockGap) JI = -5e8, iI = 4e8;
        else {
          let {
            start: rI,
            end: mI
          } = oI(II, pI);
          JI = (rI ? pI ? -3e8 : -1 : 5e8) - 1, iI = 1 + (mI ? pI ? 2e8 : 1 : -6e8)
        }
        return new jI(II, JI, iI, pI, II.widget || null, !0)
      }
      static line(II) {
        return new GI(II)
      }
      static set(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return pI.v.of(II, JI)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    bI.none = pI.v.empty;
    class WI extends bI {
      constructor(II) {
        let {
          start: JI,
          end: iI
        } = oI(II);
        super(JI ? -1 : 5e8, iI ? 1 : -6e8, null, II), this.tagName = II.tagName || "span", this.attrs = II.class && II.attributes ? cI(II.attributes, {
          class: II.class
        }) : II.class ? {
          class: II.class
        } : II.attributes || nI
      }
      eq(II) {
        return this == II || II instanceof WI && this.tagName == II.tagName && CI(this.attrs, II.attrs)
      }
      range(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        if (II >= JI) throw new RangeError("Mark decorations may not be empty");
        return super.range(II, JI)
      }
    }
    WI.prototype.point = !1;
    class GI extends bI {
      constructor(II) {
        super(-2e8, -2e8, null, II)
      }
      eq(II) {
        return II instanceof GI && this.spec.class == II.spec.class && CI(this.spec.attributes, II.spec.attributes)
      }
      range(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        if (JI != II) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(II, JI)
      }
    }
    GI.prototype.mapMode = pI.o.TrackBefore, GI.prototype.point = !0;
    class jI extends bI {
      constructor(II, JI, iI, rI, mI, EI) {
        super(JI, iI, mI, II), this.block = rI, this.isReplace = EI, this.mapMode = rI ? JI <= 0 ? pI.o.TrackBefore : pI.o.TrackAfter : pI.o.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? VI.WidgetRange : this.startSide <= 0 ? VI.WidgetBefore : VI.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(II) {
        return II instanceof jI && (JI = this.widget, iI = II.widget, JI == iI || !!(JI && iI && JI.compare(iI))) && this.block == II.block && this.startSide == II.startSide && this.endSide == II.endSide;
        var JI, iI
      }
      range(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        if (this.isReplace && (II > JI || II == JI && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && JI != II) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(II, JI)
      }
    }

    function oI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: iI,
          inclusiveEnd: pI
        } = II;
      return null == iI && (iI = II.inclusive), null == pI && (pI = II.inclusive), {
        start: null !== iI && void 0 !== iI ? iI : JI,
        end: null !== pI && void 0 !== pI ? pI : JI
      }
    }

    function fI(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        rI = iI.length - 1;
      rI >= 0 && iI[rI] + pI >= II ? iI[rI] = Math.max(iI[rI], JI) : iI.push(II, JI)
    }
    jI.prototype.point = !0;
    class sI extends pI.w {
      constructor(II, JI) {
        super(), this.tagName = II, this.attributes = JI
      }
      eq(II) {
        return II == this || II instanceof sI && this.tagName == II.tagName && CI(this.attributes, II.attributes)
      }
      static create(II) {
        return new sI(II.tagName, II.attributes || nI)
      }
      static set(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return pI.v.of(II, JI)
      }
    }

    function tI(II) {
      let JI;
      return JI = 11 == II.nodeType ? II.getSelection ? II : II.ownerDocument : II, JI.getSelection()
    }

    function SI(II, JI) {
      return !!JI && (II == JI || II.contains(1 != JI.nodeType ? JI.parentNode : JI))
    }

    function TI(II, JI) {
      if (!JI.anchorNode) return !1;
      try {
        return SI(II, JI.anchorNode)
      } catch (iI) {
        return !1
      }
    }

    function dI(II) {
      return 3 == II.nodeType ? pJ(II, 0, II.nodeValue.length).getClientRects() : 1 == II.nodeType ? II.getClientRects() : []
    }

    function aI(II, JI, iI, pI) {
      return !!iI && (RI(II, JI, iI, pI, -1) || RI(II, JI, iI, pI, 1))
    }

    function OI(II) {
      for (var JI = 0;; JI++)
        if (!(II = II.previousSibling)) return JI
    }

    function YI(II) {
      return 1 == II.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(II.nodeName)
    }

    function RI(II, JI, iI, pI, rI) {
      for (;;) {
        if (II == iI && JI == pI) return !0;
        if (JI == (rI < 0 ? 0 : QI(II))) {
          if ("DIV" == II.nodeName) return !1;
          let iI = II.parentNode;
          if (!iI || 1 != iI.nodeType) return !1;
          JI = OI(II) + (rI < 0 ? 0 : 1), II = iI
        } else {
          if (1 != II.nodeType) return !1;
          if (1 == (II = II.childNodes[JI + (rI < 0 ? -1 : 0)]).nodeType && "false" == II.contentEditable) return !1;
          JI = rI < 0 ? QI(II) : 0
        }
      }
    }

    function QI(II) {
      return 3 == II.nodeType ? II.nodeValue.length : II.childNodes.length
    }

    function UI(II, JI) {
      let iI = JI ? II.left : II.right;
      return {
        left: iI,
        right: iI,
        top: II.top,
        bottom: II.bottom
      }
    }

    function lI(II) {
      let JI = II.visualViewport;
      return JI ? {
        left: 0,
        right: JI.width,
        top: 0,
        bottom: JI.height
      } : {
        left: 0,
        right: II.innerWidth,
        top: 0,
        bottom: II.innerHeight
      }
    }

    function vI(II, JI) {
      let iI = JI.width / II.offsetWidth,
        pI = JI.height / II.offsetHeight;
      return (iI > .995 && iI < 1.005 || !isFinite(iI) || Math.abs(JI.width - II.offsetWidth) < 1) && (iI = 1), (pI > .995 && pI < 1.005 || !isFinite(pI) || Math.abs(JI.height - II.offsetHeight) < 1) && (pI = 1), {
        scaleX: iI,
        scaleY: pI
      }
    }

    function zI(II) {
      let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        iI = II.ownerDocument,
        pI = null,
        rI = null;
      for (let mI = II.parentNode; mI && (mI != iI.body && (JI && !pI || !rI));)
        if (1 == mI.nodeType) !rI && mI.scrollHeight > mI.clientHeight && (rI = mI), JI && !pI && mI.scrollWidth > mI.clientWidth && (pI = mI), mI = mI.assignedSlot || mI.parentNode;
        else {
          if (11 != mI.nodeType) break;
          mI = mI.host
        } return {
        x: pI,
        y: rI
      }
    }
    sI.prototype.startSide = sI.prototype.endSide = -1;
    class BI {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(II) {
        return this.anchorNode == II.anchorNode && this.anchorOffset == II.anchorOffset && this.focusNode == II.focusNode && this.focusOffset == II.focusOffset
      }
      setRange(II) {
        let {
          anchorNode: JI,
          focusNode: iI
        } = II;
        this.set(JI, Math.min(II.anchorOffset, JI ? QI(JI) : 0), iI, Math.min(II.focusOffset, iI ? QI(iI) : 0))
      }
      set(II, JI, iI, pI) {
        this.anchorNode = II, this.anchorOffset = JI, this.focusNode = iI, this.focusOffset = pI
      }
    }
    let IJ, JJ = null;

    function iJ(II) {
      if (II.setActive) return II.setActive();
      if (JJ) return II.focus(JJ);
      let JI = [];
      for (let iI = II; iI && (JI.push(iI, iI.scrollTop, iI.scrollLeft), iI != iI.ownerDocument); iI = iI.parentNode);
      if (II.focus(null == JJ ? {
          get preventScroll() {
            return JJ = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !JJ) {
        JJ = !1;
        for (let II = 0; II < JI.length;) {
          let iI = JI[II++],
            pI = JI[II++],
            rI = JI[II++];
          iI.scrollTop != pI && (iI.scrollTop = pI), iI.scrollLeft != rI && (iI.scrollLeft = rI)
        }
      }
    }

    function pJ(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JI,
        pI = IJ || (IJ = document.createRange());
      return pI.setEnd(II, iI), pI.setStart(II, JI), pI
    }

    function rJ(II, JI, iI, pI) {
      let rI = {
        key: JI,
        code: JI,
        keyCode: iI,
        which: iI,
        cancelable: !0
      };
      pI && ({
        altKey: rI.altKey,
        ctrlKey: rI.ctrlKey,
        shiftKey: rI.shiftKey,
        metaKey: rI.metaKey
      } = pI);
      let mI = new KeyboardEvent("keydown", rI);
      mI.synthetic = !0, II.dispatchEvent(mI);
      let EI = new KeyboardEvent("keyup", rI);
      return EI.synthetic = !0, II.dispatchEvent(EI), mI.defaultPrevented || EI.defaultPrevented
    }

    function mJ(II) {
      return II instanceof Window ? II.pageYOffset > Math.max(0, II.document.documentElement.scrollHeight - II.innerHeight - 4) : II.scrollTop > Math.max(1, II.scrollHeight - II.clientHeight - 4)
    }

    function EJ(II, JI) {
      for (let iI = II, pI = JI;;) {
        if (3 == iI.nodeType && pI > 0) return {
          node: iI,
          offset: pI
        };
        if (1 == iI.nodeType && pI > 0) {
          if ("false" == iI.contentEditable) return null;
          iI = iI.childNodes[pI - 1], pI = QI(iI)
        } else {
          if (!iI.parentNode || YI(iI)) return null;
          pI = OI(iI), iI = iI.parentNode
        }
      }
    }

    function gJ(II, JI) {
      for (let iI = II, pI = JI;;) {
        if (3 == iI.nodeType && pI < iI.nodeValue.length) return {
          node: iI,
          offset: pI
        };
        if (1 == iI.nodeType && pI < iI.childNodes.length) {
          if ("false" == iI.contentEditable) return null;
          iI = iI.childNodes[pI], pI = 0
        } else {
          if (!iI.parentNode || YI(iI)) return null;
          pI = OI(iI) + 1, iI = iI.parentNode
        }
      }
    }
    yI.safari && yI.safari_version >= 26 && (JJ = !1);
    class wJ {
      constructor(II, JI) {
        let iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = II, this.offset = JI, this.precise = iI
      }
      static before(II, JI) {
        return new wJ(II.parentNode, OI(II), JI)
      }
      static after(II, JI) {
        return new wJ(II.parentNode, OI(II) + 1, JI)
      }
    }
    var MJ = function(II) {
      return II[II.LTR = 0] = "LTR", II[II.RTL = 1] = "RTL", II
    }(MJ || (MJ = {}));
    const uJ = MJ.LTR,
      xJ = MJ.RTL;

    function kJ(II) {
      let JI = [];
      for (let iI = 0; iI < II.length; iI++) JI.push(1 << +II[iI]);
      return JI
    }
    const eJ = kJ("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      PJ = kJ("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      DJ = Object.create(null),
      LJ = [];
    for (let jE of ["()", "[]", "{}"]) {
      let II = jE.charCodeAt(0),
        JI = jE.charCodeAt(1);
      DJ[II] = JI, DJ[JI] = -II
    }

    function XJ(II) {
      return II <= 247 ? eJ[II] : 1424 <= II && II <= 1524 ? 2 : 1536 <= II && II <= 1785 ? PJ[II - 1536] : 1774 <= II && II <= 2220 ? 4 : 8192 <= II && II <= 8204 ? 256 : 64336 <= II && II <= 65023 ? 4 : 1
    }
    const HJ = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class qJ {
      get dir() {
        return this.level % 2 ? xJ : uJ
      }
      constructor(II, JI, iI) {
        this.from = II, this.to = JI, this.level = iI
      }
      side(II, JI) {
        return this.dir == JI == II ? this.to : this.from
      }
      forward(II, JI) {
        return II == (this.dir == JI)
      }
      static find(II, JI, iI, pI) {
        let rI = -1;
        for (let mI = 0; mI < II.length; mI++) {
          let EI = II[mI];
          if (EI.from <= JI && EI.to >= JI) {
            if (EI.level == iI) return mI;
            (rI < 0 || (0 != pI ? pI < 0 ? EI.from < JI : EI.to > JI : II[rI].level > EI.level)) && (rI = mI)
          }
        }
        if (rI < 0) throw new RangeError("Index out of range");
        return rI
      }
    }

    function hJ(II, JI) {
      if (II.length != JI.length) return !1;
      for (let iI = 0; iI < II.length; iI++) {
        let pI = II[iI],
          rI = JI[iI];
        if (pI.from != rI.from || pI.to != rI.to || pI.direction != rI.direction || !hJ(pI.inner, rI.inner)) return !1
      }
      return !0
    }
    const ZJ = [];

    function KJ(II, JI, iI, pI, rI, mI, EI) {
      let gI = pI % 2 ? 2 : 1;
      if (pI % 2 == rI % 2)
        for (let wI = JI, MI = 0; wI < iI;) {
          let JI = !0,
            uI = !1;
          if (MI == mI.length || wI < mI[MI].from) {
            let II = ZJ[wI];
            II != gI && (JI = !1, uI = 16 == II)
          }
          let xI = JI || 1 != gI ? null : [],
            kI = JI ? pI : pI + 1,
            eI = wI;
          II: for (;;)
            if (MI < mI.length && eI == mI[MI].from) {
              if (uI) break II;
              let PI = mI[MI];
              if (!JI)
                for (let II = PI.to, JI = MI + 1;;) {
                  if (II == iI) break II;
                  if (!(JI < mI.length && mI[JI].from == II)) {
                    if (ZJ[II] == gI) break II;
                    break
                  }
                  II = mI[JI++].to
                }
              if (MI++, xI) xI.push(PI);
              else {
                PI.from > wI && EI.push(new qJ(wI, PI.from, kI)), yJ(II, PI.direction == uJ != !(kI % 2) ? pI + 1 : pI, rI, PI.inner, PI.from, PI.to, EI), wI = PI.to
              }
              eI = PI.to
            } else {
              if (eI == iI || (JI ? ZJ[eI] != gI : ZJ[eI] == gI)) break;
              eI++
            } xI ? KJ(II, wI, eI, pI + 1, rI, xI, EI) : wI < eI && EI.push(new qJ(wI, eI, kI)), wI = eI
        } else
          for (let wI = iI, MI = mI.length; wI > JI;) {
            let iI = !0,
              uI = !1;
            if (!MI || wI > mI[MI - 1].to) {
              let II = ZJ[wI - 1];
              II != gI && (iI = !1, uI = 16 == II)
            }
            let xI = iI || 1 != gI ? null : [],
              kI = iI ? pI : pI + 1,
              eI = wI;
            II: for (;;)
              if (MI && eI == mI[MI - 1].to) {
                if (uI) break II;
                let PI = mI[--MI];
                if (!iI)
                  for (let II = PI.from, iI = MI;;) {
                    if (II == JI) break II;
                    if (!iI || mI[iI - 1].to != II) {
                      if (ZJ[II - 1] == gI) break II;
                      break
                    }
                    II = mI[--iI].from
                  }
                if (xI) xI.push(PI);
                else {
                  PI.to < wI && EI.push(new qJ(PI.to, wI, kI)), yJ(II, PI.direction == uJ != !(kI % 2) ? pI + 1 : pI, rI, PI.inner, PI.from, PI.to, EI), wI = PI.from
                }
                eI = PI.from
              } else {
                if (eI == JI || (iI ? ZJ[eI - 1] != gI : ZJ[eI - 1] == gI)) break;
                eI--
              } xI ? KJ(II, eI, wI, pI + 1, rI, xI, EI) : eI < wI && EI.push(new qJ(eI, wI, kI)), wI = eI
          }
    }

    function yJ(II, JI, iI, pI, rI, mI, EI) {
      let gI = JI % 2 ? 2 : 1;
      ! function(II, JI, iI, pI, rI) {
        for (let mI = 0; mI <= pI.length; mI++) {
          let EI = mI ? pI[mI - 1].to : JI,
            gI = mI < pI.length ? pI[mI].from : iI,
            wI = mI ? 256 : rI;
          for (let JI = EI, iI = wI, pI = wI; JI < gI; JI++) {
            let rI = XJ(II.charCodeAt(JI));
            512 == rI ? rI = iI : 8 == rI && 4 == pI && (rI = 16), ZJ[JI] = 4 == rI ? 2 : rI, 7 & rI && (pI = rI), iI = rI
          }
          for (let II = EI, JI = wI, pI = wI; II < gI; II++) {
            let rI = ZJ[II];
            if (128 == rI) II < gI - 1 && JI == ZJ[II + 1] && 24 & JI ? rI = ZJ[II] = JI : ZJ[II] = 256;
            else if (64 == rI) {
              let rI = II + 1;
              for (; rI < gI && 64 == ZJ[rI];) rI++;
              let mI = II && 8 == JI || rI < iI && 8 == ZJ[rI] ? 1 == pI ? 1 : 8 : 256;
              for (let JI = II; JI < rI; JI++) ZJ[JI] = mI;
              II = rI - 1
            } else 8 == rI && 1 == pI && (ZJ[II] = 1);
            JI = rI, 7 & rI && (pI = rI)
          }
        }
      }(II, rI, mI, pI, gI),
      function(II, JI, iI, pI, rI) {
        let mI = 1 == rI ? 2 : 1;
        for (let EI = 0, gI = 0, wI = 0; EI <= pI.length; EI++) {
          let MI = EI ? pI[EI - 1].to : JI,
            uI = EI < pI.length ? pI[EI].from : iI;
          for (let JI, iI, pI, EI = MI; EI < uI; EI++)
            if (iI = DJ[JI = II.charCodeAt(EI)])
              if (iI < 0) {
                for (let II = gI - 3; II >= 0; II -= 3)
                  if (LJ[II + 1] == -iI) {
                    let JI = LJ[II + 2],
                      iI = 2 & JI ? rI : 4 & JI ? 1 & JI ? mI : rI : 0;
                    iI && (ZJ[EI] = ZJ[LJ[II]] = iI), gI = II;
                    break
                  }
              } else {
                if (189 == LJ.length) break;
                LJ[gI++] = EI, LJ[gI++] = JI, LJ[gI++] = wI
              }
          else if (2 == (pI = ZJ[EI]) || 1 == pI) {
            let II = pI == rI;
            wI = II ? 0 : 1;
            for (let JI = gI - 3; JI >= 0; JI -= 3) {
              let iI = LJ[JI + 2];
              if (2 & iI) break;
              if (II) LJ[JI + 2] |= 2;
              else {
                if (4 & iI) break;
                LJ[JI + 2] |= 4
              }
            }
          }
        }
      }(II, rI, mI, pI, gI),
      function(II, JI, iI, pI) {
        for (let rI = 0, mI = pI; rI <= iI.length; rI++) {
          let EI = rI ? iI[rI - 1].to : II,
            gI = rI < iI.length ? iI[rI].from : JI;
          for (let wI = EI; wI < gI;) {
            let EI = ZJ[wI];
            if (256 == EI) {
              let EI = wI + 1;
              for (;;)
                if (EI == gI) {
                  if (rI == iI.length) break;
                  EI = iI[rI++].to, gI = rI < iI.length ? iI[rI].from : JI
                } else {
                  if (256 != ZJ[EI]) break;
                  EI++
                } let MI = 1 == mI,
                uI = MI == (1 == (EI < JI ? ZJ[EI] : pI)) ? MI ? 1 : 2 : pI;
              for (let JI = EI, pI = rI, mI = pI ? iI[pI - 1].to : II; JI > wI;) JI == mI && (JI = iI[--pI].from, mI = pI ? iI[pI - 1].to : II), ZJ[--JI] = uI;
              wI = EI
            } else mI = EI, wI++
          }
        }
      }(rI, mI, pI, gI), KJ(II, rI, mI, JI, iI, pI, EI)
    }

    function cJ(II, JI, iI) {
      if (!II) return [new qJ(0, 0, JI == xJ ? 1 : 0)];
      if (JI == uJ && !iI.length && !HJ.test(II)) return nJ(II.length);
      if (iI.length)
        for (; II.length > ZJ.length;) ZJ[ZJ.length] = 256;
      let pI = [],
        rI = JI == uJ ? 0 : 1;
      return yJ(II, rI, rI, iI, 0, II.length, pI), pI
    }

    function nJ(II) {
      return [new qJ(0, II, 0)]
    }
    let CJ = "";

    function FJ(II, JI, iI, rI, mI) {
      var EI;
      let gI = rI.head - II.from,
        wI = qJ.find(JI, gI, null !== (EI = rI.bidiLevel) && void 0 !== EI ? EI : -1, rI.assoc),
        MI = JI[wI],
        uI = MI.side(mI, iI);
      if (gI == uI) {
        let II = wI += mI ? 1 : -1;
        if (II < 0 || II >= JI.length) return null;
        MI = JI[wI = II], gI = MI.side(!mI, iI), uI = MI.side(mI, iI)
      }
      let xI = (0, pI.Q)(II.text, gI, MI.forward(mI, iI));
      (xI < MI.from || xI > MI.to) && (xI = uI), CJ = II.text.slice(Math.min(gI, xI), Math.max(gI, xI));
      let kI = wI == (mI ? JI.length - 1 : 0) ? null : JI[wI + (mI ? 1 : -1)];
      return kI && xI == uI && kI.level + (mI ? 0 : 1) < MI.level ? pI.k.cursor(kI.side(!mI, iI) + II.from, kI.forward(mI, iI) ? 1 : -1, kI.level) : pI.k.cursor(xI + II.from, MI.forward(mI, iI) ? -1 : 1, MI.level)
    }

    function NJ(II, JI, iI) {
      for (let pI = JI; pI < iI; pI++) {
        let JI = XJ(II.charCodeAt(pI));
        if (1 == JI) return uJ;
        if (2 == JI || 4 == JI) return xJ
      }
      return uJ
    }
    const AJ = pI.n.define(),
      VJ = pI.n.define(),
      bJ = pI.n.define(),
      WJ = pI.n.define(),
      GJ = pI.n.define(),
      jJ = pI.n.define(),
      oJ = pI.n.define(),
      fJ = pI.n.define(),
      sJ = pI.n.define(),
      tJ = pI.n.define({
        combine: II => II.some((II => II))
      }),
      SJ = pI.n.define({
        combine: II => II.some((II => II))
      }),
      TJ = pI.n.define();
    class dJ {
      constructor(II, JI, iI, pI, rI) {
        let mI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = II, this.y = JI, this.x = iI, this.yMargin = pI, this.xMargin = rI, this.isSnapshot = mI
      }
      map(II) {
        return II.empty ? this : new dJ(this.range.map(II), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(II) {
        return this.range.to <= II.doc.length ? this : new dJ(pI.k.cursor(II.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const aJ = pI.x.define({
        map: (II, JI) => II.map(JI)
      }),
      OJ = pI.x.define();

    function YJ(II, JI, iI) {
      let pI = II.facet(WJ);
      pI.length ? pI[0](JI) : window.onerror && window.onerror(String(JI), iI, void 0, void 0, JI) || (iI ? console.error(iI + ":", JI) : console.error(JI))
    }
    const RJ = pI.n.define({
      combine: II => !II.length || II[0]
    });
    let QJ = 0;
    const UJ = pI.n.define({
      combine: II => II.filter(((JI, iI) => {
        for (let pI = 0; pI < iI; pI++)
          if (II[pI].plugin == JI.plugin) return !1;
        return !0
      }))
    });
    class lJ {
      constructor(II, JI, iI, pI, rI) {
        this.id = II, this.create = JI, this.domEventHandlers = iI, this.domEventObservers = pI, this.baseExtensions = rI(this), this.extension = this.baseExtensions.concat(UJ.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(II) {
        return this.baseExtensions.concat(UJ.of({
          plugin: this,
          arg: II
        }))
      }
      static define(II, JI) {
        const {
          eventHandlers: iI,
          eventObservers: pI,
          provide: rI,
          lr: mI
        } = JI || {};
        return new lJ(QJ++, II, iI, pI, (II => {
          let JI = [];
          return mI && JI.push(Ii.of((JI => {
            let iI = JI.plugin(II);
            return iI ? mI(iI) : bI.none
          }))), rI && JI.push(rI(II)), JI
        }))
      }
      static fromClass(II, JI) {
        return lJ.define(((JI, iI) => new II(JI, iI)), JI)
      }
    }
    class vJ {
      constructor(II) {
        this.spec = II, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(II) {
        if (this.value) {
          if (this.mustUpdate) {
            let II = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(II)
            } catch (JI) {
              if (YJ(II.state, JI, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (iI) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(II, this.spec.arg)
        } catch (JI) {
          YJ(II.state, JI, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(II) {
        var JI;
        if (null === (JI = this.value) || void 0 === JI ? void 0 : JI.destroy) try {
          this.value.destroy()
        } catch (iI) {
          YJ(II.state, iI, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const zJ = pI.n.define(),
      BJ = pI.n.define(),
      Ii = pI.n.define(),
      Ji = pI.n.define(),
      ii = pI.n.define(),
      ri = pI.n.define(),
      mi = pI.n.define();

    function Ei(II, JI) {
      let iI = II.state.facet(mi);
      if (!iI.length) return iI;
      let rI = iI.map((JI => JI instanceof Function ? JI(II) : JI)),
        mI = [];
      return pI.v.spans(rI, JI.from, JI.to, {
        point() {},
        span(II, iI, pI, rI) {
          let EI = II - JI.from,
            gI = iI - JI.from,
            wI = mI;
          for (let mI = pI.length - 1; mI >= 0; mI--, rI--) {
            let II, iI = pI[mI].spec.bidiIsolate;
            if (null == iI && (iI = NJ(JI.text, EI, gI)), rI > 0 && wI.length && (II = wI[wI.length - 1]).to == EI && II.direction == iI) II.to = gI, wI = II.inner;
            else {
              let II = {
                from: EI,
                to: gI,
                direction: iI,
                inner: []
              };
              wI.push(II), wI = II.inner
            }
          }
        }
      }), mI
    }
    const gi = pI.n.define();

    function wi(II) {
      let JI = 0,
        iI = 0,
        pI = 0,
        rI = 0;
      for (let mI of II.state.facet(gi)) {
        let EI = mI(II);
        EI && (null != EI.left && (JI = Math.max(JI, EI.left)), null != EI.right && (iI = Math.max(iI, EI.right)), null != EI.top && (pI = Math.max(pI, EI.top)), null != EI.bottom && (rI = Math.max(rI, EI.bottom)))
      }
      return {
        left: JI,
        right: iI,
        top: pI,
        bottom: rI
      }
    }
    const Mi = pI.n.define();
    class ui {
      constructor(II, JI, iI, pI) {
        this.fromA = II, this.toA = JI, this.fromB = iI, this.toB = pI
      }
      join(II) {
        return new ui(Math.min(this.fromA, II.fromA), Math.max(this.toA, II.toA), Math.min(this.fromB, II.fromB), Math.max(this.toB, II.toB))
      }
      addToSet(II) {
        let JI = II.length,
          iI = this;
        for (; JI > 0; JI--) {
          let pI = II[JI - 1];
          if (!(pI.fromA > iI.toA)) {
            if (pI.toA < iI.fromA) break;
            iI = iI.join(pI), II.splice(JI - 1, 1)
          }
        }
        return II.splice(JI, 0, iI), II
      }
      static extendWithRanges(II, JI) {
        if (0 == JI.length) return II;
        let iI = [];
        for (let pI = 0, rI = 0, mI = 0;;) {
          let EI = pI < II.length ? II[pI].fromB : 1e9,
            gI = rI < JI.length ? JI[rI] : 1e9,
            wI = Math.min(EI, gI);
          if (1e9 == wI) break;
          let MI = wI + mI,
            uI = wI,
            xI = MI;
          for (;;)
            if (rI < JI.length && JI[rI] <= uI) {
              let iI = JI[rI + 1];
              rI += 2, uI = Math.max(uI, iI);
              for (let JI = pI; JI < II.length && II[JI].fromB <= uI; JI++) mI = II[JI].toA - II[JI].toB;
              xI = Math.max(xI, iI + mI)
            } else {
              if (!(pI < II.length && II[pI].fromB <= uI)) break;
              {
                let JI = II[pI++];
                uI = Math.max(uI, JI.toB), xI = Math.max(xI, JI.toA), mI = JI.toA - JI.toB
              }
            } iI.push(new ui(MI, xI, wI, uI))
        }
        return iI
      }
    }
    class xi {
      constructor(II, JI, iI) {
        this.view = II, this.state = JI, this.transactions = iI, this.flags = 0, this.startState = II.state, this.changes = pI.ChangeSet.empty(this.startState.doc.length);
        for (let pI of iI) this.changes = this.changes.compose(pI.changes);
        let rI = [];
        this.changes.iterChangedRanges(((II, JI, iI, pI) => rI.push(new ui(II, JI, iI, pI)))), this.changedRanges = rI
      }
      static create(II, JI, iI) {
        return new xi(II, JI, iI)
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
        return this.transactions.some((II => II.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const ki = [];
    class ei {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = II, this.length = JI, this.flags = iI, this.parent = null, II.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return ki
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
      sync(II) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let II = this.domAttrs;
          II && function(II, JI) {
            for (let iI = II.attributes.length - 1; iI >= 0; iI--) {
              let pI = II.attributes[iI].name;
              null == JI[pI] && II.removeAttribute(pI)
            }
            for (let iI in JI) {
              let pI = JI[iI];
              "style" == iI ? II.style.cssText = pI : II.getAttribute(iI) != pI && II.setAttribute(iI, pI)
            }
          }(this.dom, II)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(II) {
        this.dom = II, II.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let iI of this.children) {
          if (iI == II) return JI;
          JI += iI.length + iI.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(II) {
        return this.posBefore(II) + II.length
      }
      covers(II) {
        return !0
      }
      coordsIn(II, JI) {
        return null
      }
      domPosFor(II, JI) {
        let iI = OI(this.dom),
          pI = this.length ? II > 0 : JI > 0;
        return new wJ(this.parent.dom, iI + (pI ? 1 : 0), 0 == II || II == this.length)
      }
      markDirty(II) {
        this.flags &= -3, II && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let II = this; II; II = II.parent)
          if (II instanceof Li) return II;
        return null
      }
      static get(II) {
        return II.cmTile
      }
    }
    class Pi extends ei {
      constructor(II) {
        super(II, 0), this._children = []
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
      append(II) {
        this.children.push(II), II.parent = this
      }
      sync(II) {
        if (2 & this.flags) return;
        super.sync(II);
        let JI, iI = this.dom,
          pI = null,
          rI = (null === II || void 0 === II ? void 0 : II.node) == iI ? II : null,
          mI = 0;
        for (let EI of this.children) {
          if (EI.sync(II), mI += EI.length + EI.breakAfter, JI = pI ? pI.nextSibling : iI.firstChild, rI && JI != EI.dom && (rI.written = !0), EI.dom.parentNode == iI)
            for (; JI && JI != EI.dom;) JI = Di(JI);
          else iI.insertBefore(EI.dom, JI);
          pI = EI.dom
        }
        for (JI = pI ? pI.nextSibling : iI.firstChild, rI && JI && (rI.written = !0); JI;) JI = Di(JI);
        this.length = mI
      }
    }

    function Di(II) {
      let JI = II.nextSibling;
      return II.parentNode.removeChild(II), JI
    }
    class Li extends Pi {
      constructor(II, JI) {
        super(JI), this.view = II
      }
      owns(II) {
        for (; II; II = II.parent)
          if (II == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(II) {
        for (;;) {
          if (!II) return null;
          let JI = ei.get(II);
          if (JI && this.owns(JI)) return JI;
          II = II.parentNode
        }
      }
      blockTiles(II) {
        for (let JI = [], iI = this, pI = 0, rI = 0;;)
          if (pI == iI.children.length) {
            if (!JI.length) return;
            iI = iI.parent, iI.breakAfter && rI++, pI = JI.pop()
          } else {
            let mI = iI.children[pI++];
            if (mI instanceof Xi) JI.push(pI), iI = mI, pI = 0;
            else {
              let JI = rI + mI.length,
                iI = II(mI, rI);
              if (void 0 !== iI) return iI;
              rI = JI + mI.breakAfter
            }
          }
      }
      resolveBlock(II, JI) {
        let iI, pI, rI = -1,
          mI = -1;
        if (this.blockTiles(((EI, gI) => {
            let wI = gI + EI.length;
            if (II >= gI && II <= wI) {
              if (EI.isWidget() && JI >= -1 && JI <= 1) {
                if (32 & EI.flags) return !0;
                16 & EI.flags && (iI = void 0)
              }(gI < II || II == wI && (JI < -1 ? EI.length : EI.covers(1))) && (!iI || !EI.isWidget() && iI.isWidget()) && (iI = EI, rI = II - gI), (wI > II || II == gI && (JI > 1 ? EI.length : EI.covers(-1))) && (!pI || !EI.isWidget() && pI.isWidget()) && (pI = EI, mI = II - gI)
            }
          })), !iI && !pI) throw new Error("No tile at position " + II);
        return iI && JI < 0 || !pI ? {
          tile: iI,
          offset: rI
        } : {
          tile: pI,
          offset: mI
        }
      }
    }
    class Xi extends Pi {
      constructor(II, JI) {
        super(II), this.wrapper = JI
      }
      isBlock() {
        return !0
      }
      covers(II) {
        return !!this.children.length && (II < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (II, JI) {
        let iI = new Xi(JI || document.createElement(II.tagName), II);
        return JI || (iI.flags |= 4), iI
      }
    }
    class Hi extends Pi {
      constructor(II, JI) {
        super(II), this.attrs = JI
      }
      isLine() {
        return !0
      }
      static start(II, JI, iI) {
        let pI = new Hi(JI || document.createElement("div"), II);
        return JI && iI || (pI.flags |= 4), pI
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(II, JI, iI) {
        let pI = null,
          rI = -1,
          mI = null,
          EI = -1;
        ! function II(gI, wI) {
          for (let MI = 0, uI = 0; MI < gI.children.length && uI <= wI; MI++) {
            let xI = gI.children[MI],
              kI = uI + xI.length;
            kI >= wI && (xI.isComposite() ? II(xI, wI - uI) : (!mI || mI.isHidden && (JI > 0 || iI && qi(mI, xI))) && (kI > wI || 32 & xI.flags) ? (mI = xI, EI = wI - uI) : (uI < wI || 16 & xI.flags && !xI.isHidden) && (pI = xI, rI = wI - uI)), uI = kI
          }
        }(this, II);
        let gI = (JI < 0 ? pI : mI) || pI || mI;
        return gI ? {
          tile: gI,
          offset: gI == pI ? rI : EI
        } : null
      }
      coordsIn(II, JI) {
        let iI = this.resolveInline(II, JI, !0);
        return iI ? iI.tile.coordsIn(Math.max(0, iI.offset), JI) : function(II) {
          let JI = II.dom.lastChild;
          if (!JI) return II.dom.getBoundingClientRect();
          let iI = dI(JI);
          return iI[iI.length - 1] || null
        }(this)
      }
      domIn(II, JI) {
        let iI = this.resolveInline(II, JI);
        if (iI) {
          let {
            tile: II,
            offset: pI
          } = iI;
          if (this.dom.contains(II.dom)) return II.isText() ? new wJ(II.dom, Math.min(II.dom.nodeValue.length, pI)) : II.domPosFor(pI, 16 & II.flags ? 1 : 32 & II.flags ? -1 : JI);
          let rI = iI.tile.parent,
            mI = !1;
          for (let JI of rI.children) {
            if (mI) return new wJ(JI.dom, 0);
            JI == iI.tile && (mI = !0)
          }
        }
        return new wJ(this.dom, 0)
      }
    }

    function qi(II, JI) {
      let iI = II.coordsIn(0, 1),
        pI = JI.coordsIn(0, 1);
      return iI && pI && pI.top < iI.bottom
    }
    class Zi extends Pi {
      constructor(II, JI) {
        super(II), this.mark = JI
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (II, JI) {
        let iI = new Zi(JI || document.createElement(II.tagName), II);
        return JI || (iI.flags |= 4), iI
      }
    }
    class Ki extends ei {
      constructor(II, JI) {
        super(II, JI.length), this.text = JI
      }
      sync(II) {
        2 & this.flags || (super.sync(II), this.dom.nodeValue != this.text && (II && II.node == this.dom && (II.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(II, JI) {
        let iI = this.dom.nodeValue.length;
        II > iI && (II = iI);
        let pI = II,
          rI = II,
          mI = 0;
        0 == II && JI < 0 || II == iI && JI >= 0 ? yI.chrome || yI.gecko || (II ? (pI--, mI = 1) : rI < iI && (rI++, mI = -1)) : JI < 0 ? pI-- : rI < iI && rI++;
        let EI = pJ(this.dom, pI, rI).getClientRects();
        if (!EI.length) return null;
        let gI = EI[(mI ? mI < 0 : JI >= 0) ? 0 : EI.length - 1];
        return yI.safari && !mI && 0 == gI.width && (gI = Array.prototype.find.call(EI, (II => II.width)) || gI), mI ? UI(gI, mI < 0) : gI || null
      }
      static of (II, JI) {
        let iI = new Ki(JI || document.createTextNode(II), II);
        return JI || (iI.flags |= 2), iI
      }
    }
    class yi extends ei {
      constructor(II, JI, iI, pI) {
        super(II, JI, pI), this.widget = iI
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(II) {
        return !(48 & this.flags) && (this.flags & (II < 0 ? 64 : 128)) > 0
      }
      coordsIn(II, JI) {
        return this.coordsInWidget(II, JI, !1)
      }
      coordsInWidget(II, JI, iI) {
        let pI = this.widget.coordsAt(this.dom, II, JI);
        if (pI) return pI;
        if (iI) return UI(this.dom.getBoundingClientRect(), this.length ? 0 == II : JI <= 0);
        {
          let JI = this.dom.getClientRects(),
            iI = null;
          if (!JI.length) return null;
          let pI = !!(16 & this.flags) || !(32 & this.flags) && II > 0;
          for (let rI = pI ? JI.length - 1 : 0; iI = JI[rI], !(II > 0 ? 0 == rI : rI == JI.length - 1 || iI.top < iI.bottom); rI += pI ? -1 : 1);
          return UI(iI, !pI)
        }
      }
      get overrideDOMText() {
        if (!this.length) return pI.B.empty;
        let {
          root: II
        } = this;
        if (!II) return pI.B.empty;
        let JI = this.posAtStart;
        return II.view.state.doc.slice(JI, JI + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (II, JI, iI, pI, rI) {
        return rI || (rI = II.toDOM(JI), II.editable || (rI.contentEditable = "false")), new yi(rI, iI, II, pI)
      }
    }
    class ci extends ei {
      constructor(II) {
        let JI = document.createElement("img");
        JI.className = "cm-widgetBuffer", JI.setAttribute("aria-hidden", "true"), super(JI, 0, II)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return pI.B.empty
      }
      coordsIn(II) {
        return this.dom.getBoundingClientRect()
      }
    }
    class ni {
      constructor(II) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = II
      }
      advance(II, JI, iI) {
        let {
          tile: pI,
          index: rI,
          beforeBreak: mI,
          parents: EI
        } = this;
        for (; II || JI > 0;)
          if (pI.isComposite())
            if (mI) {
              if (!II) break;
              iI && iI.break(), II--, mI = !1
            } else if (rI == pI.children.length) {
          if (!II && !EI.length) break;
          iI && iI.leave(pI), mI = !!pI.breakAfter, ({
            tile: pI,
            index: rI
          } = EI.pop()), rI++
        } else {
          let gI = pI.children[rI],
            wI = gI.breakAfter;
          !(JI > 0 ? gI.length <= II : gI.length < II) || iI && !1 === iI.skip(gI, 0, gI.length) && gI.isComposite ? (EI.push({
            tile: pI,
            index: rI
          }), pI = gI, rI = 0, iI && gI.isComposite() && iI.enter(gI)) : (mI = !!wI, rI++, II -= gI.length)
        } else if (rI == pI.length) mI = !!pI.breakAfter, ({
          tile: pI,
          index: rI
        } = EI.pop()), rI++;
        else {
          if (!II) break;
          {
            let JI = Math.min(II, pI.length - rI);
            iI && iI.skip(pI, rI, rI + JI), II -= JI, rI += JI
          }
        }
        return this.tile = pI, this.index = rI, this.beforeBreak = mI, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Ci {
      constructor(II, JI, iI, pI) {
        this.from = II, this.to = JI, this.wrapper = iI, this.rank = pI
      }
    }
    class Fi {
      constructor(II, JI, iI) {
        this.cache = II, this.root = JI, this.blockWrappers = iI, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(II, JI, iI, pI) {
        var rI;
        this.flushBuffer();
        let mI = this.ensureMarks(JI, iI),
          EI = mI.lastChild;
        if (EI && EI.isText() && !(8 & EI.flags) && EI.length + II.length < 512) {
          this.cache.reused.set(EI, 2), (mI.children[mI.children.length - 1] = new Ki(EI.dom, EI.text + II)).parent = mI
        } else mI.append(pI || Ki.of(II, null === (rI = this.cache.find(Ki)) || void 0 === rI ? void 0 : rI.dom));
        this.pos += II.length, this.afterWidget = null
      }
      addComposition(II, JI) {
        let iI = this.curLine;
        iI.dom != JI.line.dom && (iI.setDOM(this.cache.reused.has(JI.line) ? ji(JI.line.dom) : JI.line.dom), this.cache.reused.set(JI.line, 2));
        let pI = iI;
        for (let EI = JI.marks.length - 1; EI >= 0; EI--) {
          let II = JI.marks[EI],
            iI = pI.lastChild;
          if (iI instanceof Zi && iI.mark.eq(II.mark)) iI.dom != II.dom && iI.setDOM(ji(II.dom)), pI = iI;
          else {
            if (this.cache.reused.get(II)) {
              let JI = ei.get(II.dom);
              JI && JI.setDOM(ji(II.dom))
            }
            let JI = Zi.of(II.mark, II.dom);
            pI.append(JI), pI = JI
          }
          this.cache.reused.set(II, 2)
        }
        let rI = ei.get(II.text);
        rI && this.cache.reused.set(rI, 2);
        let mI = new Ki(II.text, II.text.nodeValue);
        mI.flags |= 8, pI.append(mI)
      }
      addInlineWidget(II, JI, iI) {
        let pI = this.afterWidget && 48 & II.flags && (48 & this.afterWidget.flags) == (48 & II.flags);
        pI || this.flushBuffer();
        let rI = this.ensureMarks(JI, iI);
        pI || 16 & II.flags || rI.append(this.getBuffer(1)), rI.append(II), this.pos += II.length, this.afterWidget = II
      }
      addMark(II, JI, iI) {
        this.flushBuffer(), this.ensureMarks(JI, iI).append(II), this.pos += II.length, this.afterWidget = null
      }
      addBlockWidget(II) {
        this.getBlockPos().append(II), this.pos += II.length, this.lastBlock = II, this.endLine()
      }
      continueWidget(II) {
        (this.afterWidget || this.lastBlock).length += II, this.pos += II
      }
      addLineStart(II, JI) {
        var iI;
        II || (II = Gi);
        let pI = Hi.start(II, JI || (null === (iI = this.cache.find(Hi)) || void 0 === iI ? void 0 : iI.dom), !!JI);
        this.getBlockPos().append(this.lastBlock = this.curLine = pI)
      }
      addLine(II) {
        this.getBlockPos().append(II), this.pos += II.length, this.lastBlock = II, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(II) {
        this.blockPosCovered() || this.addLineStart(II)
      }
      ensureLine(II) {
        this.curLine || this.addLineStart(II)
      }
      ensureMarks(II, JI) {
        var iI;
        let pI = this.curLine;
        for (let rI = II.length - 1; rI >= 0; rI--) {
          let mI, EI = II[rI];
          if (JI > 0 && (mI = pI.lastChild) && mI instanceof Zi && mI.mark.eq(EI)) pI = mI, JI--;
          else {
            let II = Zi.of(EI, null === (iI = this.cache.find(Zi, (II => II.mark.eq(EI)))) || void 0 === iI ? void 0 : iI.dom);
            pI.append(II), pI = II, JI = 0
          }
        }
        return pI
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let II = this.curLine.lastChild;
          II && Wi(this.curLine, !1) && ("BR" == II.dom.nodeName || !II.isWidget() || yI.ios && Wi(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(fi, 0, 32) || new yi(fi.toDOM(), 0, fi, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let II = this.wrappers.length - 1; II >= 0; II--) this.wrappers[II].to < this.pos && this.wrappers.splice(II, 1);
        for (let II = this.blockWrappers; II.value && II.from <= this.pos; II.next())
          if (II.to >= this.pos) {
            let JI = new Ci(II.from, II.to, II.value, II.rank),
              iI = this.wrappers.length;
            for (; iI > 0 && (this.wrappers[iI - 1].rank - JI.rank || this.wrappers[iI - 1].to - JI.to) < 0;) iI--;
            this.wrappers.splice(iI, 0, JI)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var II;
        this.updateBlockWrappers();
        let JI = this.root;
        for (let iI of this.wrappers) {
          let pI = JI.lastChild;
          if (iI.from < this.pos && pI instanceof Xi && pI.wrapper.eq(iI.wrapper)) JI = pI;
          else {
            let pI = Xi.of(iI.wrapper, null === (II = this.cache.find(Xi, (II => II.wrapper.eq(iI.wrapper)))) || void 0 === II ? void 0 : II.dom);
            JI.append(pI), JI = pI
          }
        }
        return JI
      }
      blockPosCovered() {
        let II = this.lastBlock;
        return null != II && !II.breakAfter && (!II.isWidget() || (160 & II.flags) > 0)
      }
      getBuffer(II) {
        let JI = 2 | (II < 0 ? 16 : 32),
          iI = this.cache.find(ci, void 0, 1);
        return iI && (iI.flags = JI), iI || new ci(JI)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class Ni {
      constructor(II) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = II.iter()
      }
      skip(II) {
        this.textOff + II <= this.text.length ? this.textOff += II : (this.skipCount += II - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(II) {
        if (this.textOff == this.text.length) {
          let {
            value: JI,
            lineBreak: iI,
            done: pI
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, pI) throw new Error("Ran out of text content when drawing inline views");
          this.text = JI;
          let rI = this.textOff = Math.min(II, JI.length);
          return iI ? null : JI.slice(0, rI)
        }
        let JI = Math.min(this.text.length, this.textOff + II),
          iI = this.text.slice(this.textOff, JI);
        return this.textOff = JI, iI
      }
    }
    const Ai = [yi, Hi, Ki, Zi, ci, Xi, Li];
    for (let jE = 0; jE < Ai.length; jE++) Ai[jE].bucket = jE;
    class Vi {
      constructor(II) {
        this.view = II, this.buckets = Ai.map((() => [])), this.index = Ai.map((() => 0)), this.reused = new Map
      }
      add(II) {
        let JI = II.constructor.bucket,
          iI = this.buckets[JI];
        iI.length < 6 ? iI.push(II) : iI[this.index[JI] = (this.index[JI] + 1) % 6] = II
      }
      find(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          pI = II.bucket,
          rI = this.buckets[pI],
          mI = this.index[pI];
        for (let EI = rI.length - 1; EI >= 0; EI--) {
          let II = (EI + mI) % rI.length,
            gI = rI[II];
          if ((!JI || JI(gI)) && !this.reused.has(gI)) return rI.splice(II, 1), II < mI && this.index[pI]--, this.reused.set(gI, iI), gI
        }
        return null
      }
      findWidget(II, JI, iI) {
        let pI = this.buckets[0];
        if (pI.length)
          for (let rI = 0, mI = 0;; rI++) {
            if (rI == pI.length) {
              if (mI) return null;
              mI = 1, rI = 0
            }
            let EI = pI[rI];
            if (!this.reused.has(EI) && (0 == mI ? EI.widget.compare(II) : EI.widget.constructor == II.constructor && II.updateDOM(EI.dom, this.view, EI.widget))) return pI.splice(rI, 1), rI < this.index[0] && this.index[0]--, EI.widget == II && EI.length == JI && (497 & EI.flags) == iI ? (this.reused.set(EI, 1), EI) : (this.reused.set(EI, 2), new yi(EI.dom, JI, II, -498 & EI.flags | iI))
          }
      }
      reuse(II) {
        return this.reused.set(II, 1), II
      }
      maybeReuse(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(II)) return this.reused.set(II, JI), II.dom
      }
      clear() {
        for (let II = 0; II < this.buckets.length; II++) this.buckets[II].length = this.index[II] = 0
      }
    }
    class bi {
      constructor(II, JI, iI, rI, mI) {
        this.view = II, this.lr = rI, this.disallowBlockEffectsFor = mI, this.openWidget = !1, this.openMarks = 0, this.cache = new Vi(II), this.text = new Ni(II.state.doc), this.builder = new Fi(this.cache, new Li(II, II.contentDOM), pI.v.iter(iI)), this.cache.reused.set(JI, 2), this.old = new ni(JI), this.reuseWalker = {
          skip: (II, JI, iI) => {
            if (this.cache.add(II), II.isComposite()) return !1
          },
          enter: II => this.cache.add(II),
          leave: () => {},
          break: () => {}
        }
      }
      run(II, JI) {
        let iI = JI && this.getCompositionContext(JI.text);
        for (let pI = 0, rI = 0, mI = 0;;) {
          let EI = mI < II.length ? II[mI++] : null,
            gI = EI ? EI.fromA : this.old.root.length;
          if (gI > pI) {
            let II = gI - pI;
            this.preserve(II, !mI, !EI), pI = gI, rI += II
          }
          if (!EI) break;
          JI && EI.fromA <= JI.range.fromA && EI.toA >= JI.range.toA ? (this.forward(EI.fromA, JI.range.fromA, JI.range.fromA < JI.range.toA ? 1 : -1), this.emit(rI, JI.range.fromB), this.cache.clear(), this.builder.addComposition(JI, iI), this.text.skip(JI.range.toB - JI.range.fromB), this.forward(JI.range.fromA, EI.toA), this.emit(JI.range.toB, EI.toB)) : (this.forward(EI.fromA, EI.toA), this.emit(rI, EI.toB)), rI = EI.toB, pI = EI.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(II, JI, iI) {
        let pI = function(II) {
            let JI = [];
            for (let iI = II.parents.length; iI > 1; iI--) {
              let pI = iI == II.parents.length ? II.tile : II.parents[iI].tile;
              pI instanceof Zi && JI.push(pI.mark)
            }
            return JI
          }(this.old),
          rI = this.openMarks;
        this.old.advance(II, iI ? 1 : -1, {
          skip: (II, JI, iI) => {
            if (II.isWidget())
              if (this.openWidget) this.builder.continueWidget(iI - JI);
              else {
                let mI = iI > 0 || JI < II.length ? yi.of(II.widget, this.view, iI - JI, 496 & II.flags, this.cache.maybeReuse(II)) : this.cache.reuse(II);
                256 & mI.flags ? (mI.flags &= -2, this.builder.addBlockWidget(mI)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(mI, pI, rI), rI = pI.length)
              }
            else if (II.isText()) this.builder.ensureLine(null), JI || iI != II.length || this.cache.reused.has(II) ? (this.cache.add(II), this.builder.addText(II.text.slice(JI, iI), pI, rI)) : this.builder.addText(II.text, pI, rI, this.cache.reuse(II)), rI = pI.length;
            else if (II.isLine()) II.flags &= -2, this.cache.reused.set(II, 1), this.builder.addLine(II);
            else if (II instanceof ci) this.cache.add(II);
            else {
              if (!(II instanceof Zi)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(II, pI, rI), this.cache.reused.set(II, 1), rI = pI.length
            }
            this.openWidget = !1
          },
          enter: II => {
            II.isLine() ? this.builder.addLineStart(II.attrs, this.cache.maybeReuse(II)) : (this.cache.add(II), II instanceof Zi && pI.unshift(II.mark)), this.openWidget = !1
          },
          leave: II => {
            II.isLine() ? pI.length && (pI.length = rI = 0) : II instanceof Zi && (pI.shift(), rI = Math.min(rI, pI.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(II)
      }
      emit(II, JI) {
        let iI = null,
          rI = this.builder,
          mI = 0,
          EI = pI.v.spans(this.lr, II, JI, {
            point: (II, JI, pI, EI, gI, wI) => {
              if (pI instanceof jI) {
                if (this.disallowBlockEffectsFor[wI]) {
                  if (pI.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (JI > this.view.state.doc.lineAt(II).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (mI = EI.length, gI > EI.length) rI.continueWidget(JI - II);
                else {
                  let mI = pI.widget || (pI.block ? oi.block : oi.inline),
                    wI = function(II) {
                      let JI = II.isReplace ? (II.startSide < 0 ? 64 : 0) | (II.endSide > 0 ? 128 : 0) : II.startSide > 0 ? 32 : 16;
                      II.block && (JI |= 256);
                      return JI
                    }(pI),
                    MI = this.cache.findWidget(mI, JI - II, wI) || yi.of(mI, this.view, JI - II, wI);
                  pI.block ? (pI.startSide > 0 && rI.addLineStartIfNotCovered(iI), rI.addBlockWidget(MI)) : (rI.ensureLine(iI), rI.addInlineWidget(MI, EI, gI))
                }
                iI = null
              } else iI = function(II, JI) {
                let iI = JI.spec.attributes,
                  pI = JI.spec.class;
                if (!iI && !pI) return II;
                II || (II = {
                  class: "cm-line"
                });
                iI && cI(iI, II);
                pI && (II.class += " " + pI);
                return II
              }(iI, pI);
              JI > II && this.text.skip(JI - II)
            },
            span: (II, JI, pI, mI) => {
              for (let EI = II; EI < JI;) {
                let gI = this.text.next(Math.min(512, JI - EI));
                null == gI ? (rI.addLineStartIfNotCovered(iI), rI.addBreak(), EI++) : (rI.ensureLine(iI), rI.addText(gI, pI, EI == II ? mI : pI.length), EI += gI.length), iI = null
              }
            }
          });
        rI.addLineStartIfNotCovered(iI), this.openWidget = EI > mI, this.openMarks = EI
      }
      forward(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        JI - II <= 10 ? this.old.advance(JI - II, iI, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(JI - II - 10, -1), this.old.advance(5, iI, this.reuseWalker))
      }
      getCompositionContext(II) {
        let JI = [],
          iI = null;
        for (let pI = II.parentNode;; pI = pI.parentNode) {
          let II = ei.get(pI);
          if (pI == this.view.contentDOM) break;
          II instanceof Zi ? JI.push(II) : (null === II || void 0 === II ? void 0 : II.isLine()) ? iI = II : II instanceof Xi || ("DIV" != pI.nodeName || iI || pI == this.view.contentDOM ? iI || JI.push(Zi.of(new WI({
            tagName: pI.nodeName.toLowerCase(),
            attributes: NI(pI)
          }), pI)) : iI = new Hi(pI, Gi))
        }
        return {
          line: iI,
          marks: JI
        }
      }
    }

    function Wi(II, JI) {
      let iI = II => {
        for (let pI of II.children)
          if ((JI ? pI.isText() : pI.length) || iI(pI)) return !0;
        return !1
      };
      return iI(II)
    }
    const Gi = {
      class: "cm-line"
    };

    function ji(II) {
      let JI = ei.get(II);
      return JI && JI.setDOM(II.cloneNode()), II
    }
    class oi extends AI {
      constructor(II) {
        super(), this.tag = II
      }
      eq(II) {
        return II.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(II) {
        return II.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    oi.inline = new oi("span"), oi.block = new oi("div");
    const fi = new class extends AI {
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
    class si {
      constructor(II) {
        this.view = II, this.lr = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = bI.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new Li(II, II.contentDOM), this.updateInner([new ui(0, 0, 0, II.state.doc.length)], null)
      }
      update(II) {
        var JI;
        let iI = II.changedRanges;
        this.minWidth > 0 && iI.length && (iI.every((II => {
          let {
            fromA: JI,
            toA: iI
          } = II;
          return iI < this.minWidthFrom || JI > this.minWidthTo
        })) ? (this.minWidthFrom = II.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = II.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(II);
        let rI = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (JI = this.domChanged) || void 0 === JI ? void 0 : JI.newSel) ? rI = this.domChanged.newSel.head : function(II, JI) {
          let iI = !1;
          JI && II.iterChangedRanges(((II, pI) => {
            II < JI.to && pI > JI.from && (iI = !0)
          }));
          return iI
        }(II.changes, this.hasComposition) || II.selectionSet || (rI = II.state.selection.main.head));
        let mI = rI > -1 ? function(II, JI, iI) {
          let pI = Si(II, iI);
          if (!pI) return null;
          let {
            node: rI,
            from: mI,
            to: EI
          } = pI, gI = rI.nodeValue;
          if (/[\n\r]/.test(gI)) return null;
          if (II.state.doc.sliceString(pI.from, pI.to) != gI) return null;
          let wI = JI.invertedDesc;
          return {
            range: new ui(wI.mapPos(mI), wI.mapPos(EI), mI, EI),
            text: rI
          }
        }(this.view, II.changes, rI) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: JI,
            to: pI
          } = this.hasComposition;
          iI = new ui(JI, pI, II.changes.mapPos(JI, -1), II.changes.mapPos(pI, 1)).addToSet(iI.slice())
        }
        this.hasComposition = mI ? {
          from: mI.range.fromB,
          to: mI.range.toB
        } : null, (yI.ie || yI.chrome) && !mI && II && II.state.doc.lines != II.startState.doc.lines && (this.forceSelection = !0);
        let EI = this.lr,
          gI = this.blockWrappers;
        this.updateDeco();
        let wI = function(II, JI, iI) {
          let rI = new Ti;
          return pI.v.compare(II, JI, iI, rI), rI.changes
        }(EI, this.lr, II.changes);
        wI.length && (iI = ui.extendWithRanges(iI, wI));
        let MI = function(II, JI, iI) {
          let rI = new di;
          return pI.v.compare(II, JI, iI, rI), rI.changes
        }(gI, this.blockWrappers, II.changes);
        return MI.length && (iI = ui.extendWithRanges(iI, MI)), mI && !iI.some((II => II.fromA <= mI.range.fromA && II.toA >= mI.range.toA)) && (iI = mI.range.addToSet(iI.slice())), !(2 & this.tile.flags && 0 == iI.length) && (this.updateInner(iI, mI), II.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(II, JI) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: iI
        } = this.view;
        iI.ignore((() => {
          if (JI || II.length) {
            let iI = this.tile,
              pI = new bi(this.view, iI, this.blockWrappers, this.lr, this.dynamicDecorationMap);
            JI && ei.get(JI.text) && pI.cache.reused.set(ei.get(JI.text), 2), this.tile = pI.run(II, JI), ti(iI, pI.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let pI = yI.chrome || yI.ios ? {
            node: iI.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(pI), !pI || !pI.written && iI.selectionRange.focusNode == pI.node && this.tile.dom.contains(pI.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let pI = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let rI of this.tile.children) rI.isWidget() && rI.widget instanceof ai && pI.push(rI.dom);
        iI.updateGaps(pI)
      }
      updateEditContextFormatting(II) {
        this.editContextFormatting = this.editContextFormatting.map(II.changes);
        for (let JI of II.transactions)
          for (let II of JI.effects) II.is(OJ) && (this.editContextFormatting = II.value)
      }
      updateSelection() {
        let II = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: JI
        } = this.tile, iI = this.view.root.activeElement, pI = iI == JI, rI = !pI && !(this.view.state.facet(RJ) || JI.tabIndex > -1) && TI(JI, this.view.observer.selectionRange) && !(iI && JI.contains(iI));
        if (!(pI || II || rI)) return;
        let mI = this.forceSelection;
        this.forceSelection = !1;
        let EI, gI, wI = this.view.state.selection.main;
        if (wI.empty ? gI = EI = this.inlineDOMNearPos(wI.anchor, wI.assoc || 1) : (gI = this.inlineDOMNearPos(wI.head, wI.head == wI.from ? 1 : -1), EI = this.inlineDOMNearPos(wI.anchor, wI.anchor == wI.from ? 1 : -1)), yI.gecko && wI.empty && !this.hasComposition && (1 == (MI = EI).node.nodeType && MI.node.firstChild && (0 == MI.offset || "false" == MI.node.childNodes[MI.offset - 1].contentEditable) && (MI.offset == MI.node.childNodes.length || "false" == MI.node.childNodes[MI.offset].contentEditable))) {
          let II = document.createTextNode("");
          this.view.observer.ignore((() => EI.node.insertBefore(II, EI.node.childNodes[EI.offset] || null))), EI = gI = new wJ(II, 0), mI = !0
        }
        var MI;
        let uI = this.view.observer.selectionRange;
        !mI && uI.focusNode && (aI(EI.node, EI.offset, uI.anchorNode, uI.anchorOffset) && aI(gI.node, gI.offset, uI.focusNode, uI.focusOffset) || this.suppressWidgetCursorChange(uI, wI)) || (this.view.observer.ignore((() => {
          yI.android && yI.chrome && JI.contains(uI.focusNode) && function(II, JI) {
            for (let iI = II; iI && iI != JI; iI = iI.assignedSlot || iI.parentNode)
              if (1 == iI.nodeType && "false" == iI.contentEditable) return !0;
            return !1
          }(uI.focusNode, JI) && (JI.blur(), JI.focus({
            preventScroll: !0
          }));
          let II = tI(this.view.root);
          if (II)
            if (wI.empty) {
              if (yI.gecko) {
                let II = (pI = EI.node, mI = EI.offset, 1 != pI.nodeType ? 0 : (mI && "false" == pI.childNodes[mI - 1].contentEditable ? 1 : 0) | (mI < pI.childNodes.length && "false" == pI.childNodes[mI].contentEditable ? 2 : 0));
                if (II && 3 != II) {
                  let JI = (1 == II ? EJ : gJ)(EI.node, EI.offset);
                  JI && (EI = new wJ(JI.node, JI.offset))
                }
              }
              II.collapse(EI.node, EI.offset), null != wI.bidiLevel && void 0 !== II.caretBidiLevel && (II.caretBidiLevel = wI.bidiLevel)
            } else if (II.extend) {
            II.collapse(EI.node, EI.offset);
            try {
              II.extend(gI.node, gI.offset)
            } catch (MI) {}
          } else {
            let JI = document.createRange();
            wI.anchor > wI.head && ([EI, gI] = [gI, EI]), JI.setEnd(gI.node, gI.offset), JI.setStart(EI.node, EI.offset), II.removeAllRanges(), II.addRange(JI)
          } else;
          var pI, mI;
          rI && this.view.root.activeElement == JI && (JI.blur(), iI && iI.focus())
        })), this.view.observer.setSelectionRange(EI, gI)), this.impreciseAnchor = EI.precise ? null : new wJ(uI.anchorNode, uI.anchorOffset), this.impreciseHead = gI.precise ? null : new wJ(uI.focusNode, uI.focusOffset)
      }
      suppressWidgetCursorChange(II, JI) {
        return this.hasComposition && JI.empty && aI(II.focusNode, II.focusOffset, II.anchorNode, II.anchorOffset) && this.posFromDOM(II.focusNode, II.focusOffset) == JI.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: II
        } = this, JI = II.state.selection.main, iI = tI(II.root), {
          anchorNode: pI,
          anchorOffset: rI
        } = II.observer.selectionRange;
        if (!iI || !JI.empty || !JI.assoc || !iI.modify) return;
        let mI = this.lineAt(JI.head, JI.assoc);
        if (!mI) return;
        let EI = mI.posAtStart;
        if (JI.head == EI || JI.head == EI + mI.length) return;
        let gI = this.coordsAt(JI.head, -1),
          wI = this.coordsAt(JI.head, 1);
        if (!gI || !wI || gI.bottom > wI.top) return;
        let MI = this.domAtPos(JI.head + JI.assoc, JI.assoc);
        iI.collapse(MI.node, MI.offset), iI.modify("move", JI.assoc < 0 ? "forward" : "backward", "lineboundary"), II.observer.readSelectionRange();
        let uI = II.observer.selectionRange;
        II.docView.posFromDOM(uI.anchorNode, uI.anchorOffset) != JI.from && iI.collapse(pI, rI)
      }
      posFromDOM(II, JI) {
        let iI = this.tile.nearest(II);
        if (!iI) return 2 & this.tile.dom.compareDocumentPosition(II) ? 0 : this.view.state.doc.length;
        let pI = iI.posAtStart;
        if (!iI.isComposite()) return iI.isText() ? II == iI.dom ? pI + JI : pI + (JI ? iI.length : 0) : pI;
        {
          let rI;
          if (II == iI.dom) rI = iI.dom.childNodes[JI];
          else {
            let pI = 0 == QI(II) ? 0 : 0 == JI ? -1 : 1;
            for (;;) {
              let JI = II.parentNode;
              if (JI == iI.dom) break;
              0 == pI && JI.firstChild != JI.lastChild && (pI = II == JI.firstChild ? -1 : 1), II = JI
            }
            rI = pI < 0 ? II : II.nextSibling
          }
          if (rI == iI.dom.firstChild) return pI;
          for (; rI && !ei.get(rI);) rI = rI.nextSibling;
          if (!rI) return pI + iI.length;
          for (let II = 0, JI = pI;; II++) {
            let pI = iI.children[II];
            if (pI.dom == rI) return JI;
            JI += pI.length + pI.breakAfter
          }
        }
      }
      domAtPos(II, JI) {
        let {
          tile: iI,
          offset: pI
        } = this.tile.resolveBlock(II, JI);
        return iI.isWidget() ? iI.domPosFor(II, JI) : iI.domIn(pI, JI)
      }
      inlineDOMNearPos(II, JI) {
        let iI, pI, rI = -1,
          mI = !1,
          EI = -1,
          gI = !1;
        return this.tile.blockTiles(((JI, wI) => {
          if (JI.isWidget()) {
            if (32 & JI.flags && wI >= II) return !0;
            16 & JI.flags && (mI = !0)
          } else {
            let MI = wI + JI.length;
            if (wI <= II && (iI = JI, rI = II - wI, mI = MI < II), MI >= II && !pI && (pI = JI, EI = II - wI, gI = wI > II), wI > II && pI) return !0
          }
        })), iI || pI ? (mI && pI ? iI = null : gI && iI && (pI = null), iI && JI < 0 || !pI ? iI.domIn(rI, JI) : pI.domIn(EI, JI)) : this.domAtPos(II, JI)
      }
      coordsAt(II, JI) {
        let {
          tile: iI,
          offset: pI
        } = this.tile.resolveBlock(II, JI);
        return iI.isWidget() ? iI.widget instanceof ai ? null : iI.coordsInWidget(pI, JI, !0) : iI.coordsIn(pI, JI)
      }
      lineAt(II, JI) {
        let {
          tile: iI
        } = this.tile.resolveBlock(II, JI);
        return iI.isLine() ? iI : null
      }
      coordsForChar(II) {
        let {
          tile: JI,
          offset: iI
        } = this.tile.resolveBlock(II, 1);
        if (!JI.isLine()) return null;
        return function II(JI, iI) {
          if (JI.isComposite())
            for (let pI of JI.children) {
              if (pI.length >= iI) {
                let JI = II(pI, iI);
                if (JI) return JI
              }
              if ((iI -= pI.length) < 0) break
            } else if (JI.isText() && iI < JI.length) {
              let II = (0, pI.Q)(JI.text, iI);
              if (II == iI) return null;
              let rI = pJ(JI.dom, iI, II).getClientRects();
              for (let JI = 0; JI < rI.length; JI++) {
                let II = rI[JI];
                if (JI == rI.length - 1 || II.top < II.bottom && II.left < II.right) return II
              }
            } return null
        }(JI, iI)
      }
      measureVisibleLineHeights(II) {
        let JI = [],
          {
            from: iI,
            to: pI
          } = II,
          rI = this.view.contentDOM.clientWidth,
          mI = rI > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          EI = -1,
          gI = this.view.textDirection == MJ.LTR,
          wI = 0,
          MI = (II, uI, xI) => {
            for (let kI = 0; kI < II.children.length && !(uI > pI); kI++) {
              let pI = II.children[kI],
                eI = uI + pI.length,
                PI = pI.dom.getBoundingClientRect(),
                {
                  height: DI
                } = PI;
              if (xI && !kI && (wI += PI.top - xI.top), pI instanceof Xi) eI > iI && MI(pI, uI, PI);
              else if (uI >= iI && (wI > 0 && JI.push(-wI), JI.push(DI + wI), wI = 0, mI)) {
                let II = pI.dom.lastChild,
                  JI = II ? dI(II) : [];
                if (JI.length) {
                  let II = JI[JI.length - 1],
                    iI = gI ? II.right - PI.left : PI.right - II.left;
                  iI > EI && (EI = iI, this.minWidth = rI, this.minWidthFrom = uI, this.minWidthTo = eI)
                }
              }
              xI && kI == II.children.length - 1 && (wI += xI.bottom - PI.bottom), uI = eI + pI.breakAfter
            }
          };
        return MI(this.tile, 0, null), JI
      }
      textDirectionAt(II) {
        let {
          tile: JI
        } = this.tile.resolveBlock(II, 1);
        return "rtl" == getComputedStyle(JI.dom).direction ? MJ.RTL : MJ.LTR
      }
      measureTextSize() {
        let II = this.tile.blockTiles((II => {
          if (II.isLine() && II.children.length && II.length <= 20) {
            let JI, iI = 0;
            for (let pI of II.children) {
              if (!pI.isText() || /[^ -~]/.test(pI.text)) return;
              let II = dI(pI.dom);
              if (1 != II.length) return;
              iI += II[0].width, JI = II[0].height
            }
            if (iI) return {
              lineHeight: II.dom.getBoundingClientRect().height,
              charWidth: iI / II.length,
              textHeight: JI
            }
          }
        }));
        if (II) return II;
        let JI, iI, pI, rI = document.createElement("div");
        return rI.className = "cm-line", rI.style.width = "99999px", rI.style.position = "absolute", rI.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(rI);
          let II = dI(rI.firstChild)[0];
          JI = rI.getBoundingClientRect().height, iI = II && II.width ? II.width / 27 : 7, pI = II && II.height ? II.height : JI, rI.remove()
        })), {
          lineHeight: JI,
          charWidth: iI,
          textHeight: pI
        }
      }
      computeBlockGapDeco() {
        let II = [],
          JI = this.view.viewState;
        for (let iI = 0, pI = 0;; pI++) {
          let rI = pI == JI.viewports.length ? null : JI.viewports[pI],
            mI = rI ? rI.from - 1 : this.view.state.doc.length;
          if (mI > iI) {
            let pI = (JI.lineBlockAt(mI).bottom - JI.lineBlockAt(iI).top) / this.view.scaleY;
            II.push(bI.replace({
              widget: new ai(pI),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(iI, mI))
          }
          if (!rI) break;
          iI = rI.to + 1
        }
        return bI.set(II)
      }
      updateDeco() {
        let II = 1,
          JI = this.view.state.facet(Ii).map((JI => (this.dynamicDecorationMap[II++] = "function" == typeof JI) ? JI(this.view) : JI)),
          iI = !1,
          rI = this.view.state.facet(ii).map(((II, JI) => {
            let pI = "function" == typeof II;
            return pI && (iI = !0), pI ? II(this.view) : II
          }));
        for (rI.length && (this.dynamicDecorationMap[II++] = iI, JI.push(pI.v.join(rI))), this.lr = [this.editContextFormatting, ...JI, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; II < this.lr.length;) this.dynamicDecorationMap[II++] = !1;
        this.blockWrappers = this.view.state.facet(Ji).map((II => "function" == typeof II ? II(this.view) : II))
      }
      scrollIntoView(II) {
        var JI;
        if (II.isSnapshot) {
          let JI = this.view.viewState.lineBlockAt(II.range.head);
          return this.view.scrollDOM.scrollTop = JI.top - II.yMargin, void(this.view.scrollDOM.scrollLeft = II.xMargin)
        }
        for (let uI of this.view.state.facet(TJ)) try {
          if (uI(this.view, II.range, II)) return !0
        } catch (MI) {
          YJ(this.view.state, MI, "scroll handler")
        }
        let iI, {
            range: pI
          } = II,
          rI = this.coordsAt(pI.head, null !== (JI = pI.assoc) && void 0 !== JI ? JI : pI.empty ? 0 : pI.head > pI.anchor ? -1 : 1);
        if (!rI) return;
        !pI.empty && (iI = this.coordsAt(pI.anchor, pI.anchor > pI.head ? -1 : 1)) && (rI = {
          left: Math.min(rI.left, iI.left),
          top: Math.min(rI.top, iI.top),
          right: Math.max(rI.right, iI.right),
          bottom: Math.max(rI.bottom, iI.bottom)
        });
        let mI = wi(this.view),
          EI = {
            left: rI.left - mI.left,
            top: rI.top - mI.top,
            right: rI.right + mI.right,
            bottom: rI.bottom + mI.bottom
          },
          {
            offsetWidth: gI,
            offsetHeight: wI
          } = this.view.scrollDOM;
        if (function(II, JI, iI, pI, rI, mI, EI, gI) {
            let wI = II.ownerDocument,
              MI = wI.defaultView || window;
            for (let uI = II, xI = !1; uI && !xI;)
              if (1 == uI.nodeType) {
                let II, kI = uI == wI.body,
                  eI = 1,
                  PI = 1;
                if (kI) II = lI(MI);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(uI).position) && (xI = !0), uI.scrollHeight <= uI.clientHeight && uI.scrollWidth <= uI.clientWidth) {
                    uI = uI.assignedSlot || uI.parentNode;
                    continue
                  }
                  let JI = uI.getBoundingClientRect();
                  ({
                    scaleX: eI,
                    scaleY: PI
                  } = vI(uI, JI)), II = {
                    left: JI.left,
                    right: JI.left + uI.clientWidth * eI,
                    top: JI.top,
                    bottom: JI.top + uI.clientHeight * PI
                  }
                }
                let DI = 0,
                  LI = 0;
                if ("nearest" == rI) JI.top < II.top + EI ? (LI = JI.top - (II.top + EI), iI > 0 && JI.bottom > II.bottom + LI && (LI = JI.bottom - II.bottom + EI)) : JI.bottom > II.bottom - EI && (LI = JI.bottom - II.bottom + EI, iI < 0 && JI.top - LI < II.top && (LI = JI.top - (II.top + EI)));
                else {
                  let pI = JI.bottom - JI.top,
                    mI = II.bottom - II.top;
                  LI = ("center" == rI && pI <= mI ? JI.top + pI / 2 - mI / 2 : "start" == rI || "center" == rI && iI < 0 ? JI.top - EI : JI.bottom - mI + EI) - II.top
                }
                if ("nearest" == pI ? JI.left < II.left + mI ? (DI = JI.left - (II.left + mI), iI > 0 && JI.right > II.right + DI && (DI = JI.right - II.right + mI)) : JI.right > II.right - mI && (DI = JI.right - II.right + mI, iI < 0 && JI.left < II.left + DI && (DI = JI.left - (II.left + mI))) : DI = ("center" == pI ? JI.left + (JI.right - JI.left) / 2 - (II.right - II.left) / 2 : "start" == pI == gI ? JI.left - mI : JI.right - (II.right - II.left) + mI) - II.left, DI || LI)
                  if (kI) MI.scrollBy(DI, LI);
                  else {
                    let II = 0,
                      iI = 0;
                    if (LI) {
                      let II = uI.scrollTop;
                      uI.scrollTop += LI / PI, iI = (uI.scrollTop - II) * PI
                    }
                    if (DI) {
                      let JI = uI.scrollLeft;
                      uI.scrollLeft += DI / eI, II = (uI.scrollLeft - JI) * eI
                    }
                    JI = {
                      left: JI.left - II,
                      top: JI.top - iI,
                      right: JI.right - II,
                      bottom: JI.bottom - iI
                    }, II && Math.abs(II - DI) < 1 && (pI = "nearest"), iI && Math.abs(iI - LI) < 1 && (rI = "nearest")
                  } if (kI) break;
                (JI.top < II.top || JI.bottom > II.bottom || JI.left < II.left || JI.right > II.right) && (JI = {
                  left: Math.max(JI.left, II.left),
                  right: Math.min(JI.right, II.right),
                  top: Math.max(JI.top, II.top),
                  bottom: Math.min(JI.bottom, II.bottom)
                }), uI = uI.assignedSlot || uI.parentNode
              } else {
                if (11 != uI.nodeType) break;
                uI = uI.host
              }
          }(this.view.scrollDOM, EI, pI.head < pI.anchor ? -1 : 1, II.x, II.y, Math.max(Math.min(II.xMargin, gI), -gI), Math.max(Math.min(II.yMargin, wI), -wI), this.view.textDirection == MJ.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (rI.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || rI.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let II = this.view.docView.lineAt(pI.head, 1);
          II && II.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(II) {
        let JI = II => II.isWidget() || II.children.some(JI);
        return JI(this.tile.resolveBlock(II, 1).tile)
      }
      destroy() {
        ti(this.tile)
      }
    }

    function ti(II, JI) {
      let iI = null === JI || void 0 === JI ? void 0 : JI.get(II);
      if (1 != iI) {
        null == iI && II.destroy();
        for (let iI of II.children) ti(iI, JI)
      }
    }

    function Si(II, JI) {
      let iI = II.observer.selectionRange;
      if (!iI.focusNode) return null;
      let pI = EJ(iI.focusNode, iI.focusOffset),
        rI = gJ(iI.focusNode, iI.focusOffset),
        mI = pI || rI;
      if (rI && pI && rI.node != pI.node) {
        let JI = ei.get(rI.node);
        if (!JI || JI.isText() && JI.text != rI.node.nodeValue) mI = rI;
        else if (II.docView.lastCompositionAfterCursor) {
          let II = ei.get(pI.node);
          !II || II.isText() && II.text != pI.node.nodeValue || (mI = rI)
        }
      }
      if (II.docView.lastCompositionAfterCursor = mI != pI, !mI) return null;
      let EI = JI - mI.offset;
      return {
        from: EI,
        to: EI + mI.node.nodeValue.length,
        node: mI.node
      }
    }
    let Ti = class {
      constructor() {
        this.changes = []
      }
      compareRange(II, JI) {
        fI(II, JI, this.changes)
      }
      comparePoint(II, JI) {
        fI(II, JI, this.changes)
      }
      boundChange(II) {
        fI(II, II, this.changes)
      }
    };
    class di {
      constructor() {
        this.changes = []
      }
      compareRange(II, JI) {
        fI(II, JI, this.changes)
      }
      comparePoint() {}
      boundChange(II) {
        fI(II, II, this.changes)
      }
    }
    class ai extends AI {
      constructor(II) {
        super(), this.height = II
      }
      toDOM() {
        let II = document.createElement("div");
        return II.className = "cm-gap", this.updateDOM(II), II
      }
      eq(II) {
        return II.height == this.height
      }
      updateDOM(II) {
        return II.style.height = this.height + "px", !0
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

    function Oi(II, JI, iI) {
      let pI = II.lineBlockAt(JI);
      if (Array.isArray(pI.type)) {
        let II;
        for (let rI of pI.type) {
          if (rI.from > JI) break;
          if (!(rI.to < JI)) {
            if (rI.from < JI && rI.to > JI) return rI;
            II && (rI.type != VI.Text || II.type == rI.type && !(iI < 0 ? rI.from < JI : rI.to > JI)) || (II = rI)
          }
        }
        return II || pI
      }
      return pI
    }

    function Yi(II, JI, iI, pI) {
      let rI = II.state.doc.lineAt(JI.head),
        mI = II.bidiSpans(rI),
        EI = II.textDirectionAt(rI.from);
      for (let gI = JI, wI = null;;) {
        let JI = FJ(rI, mI, EI, gI, iI),
          MI = CJ;
        if (!JI) {
          if (rI.number == (iI ? II.state.doc.lines : 1)) return gI;
          MI = "\n", rI = II.state.doc.line(rI.number + (iI ? 1 : -1)), mI = II.bidiSpans(rI), JI = II.visualLineSide(rI, !iI)
        }
        if (wI) {
          if (!wI(MI)) return gI
        } else {
          if (!pI) return JI;
          wI = pI(MI)
        }
        gI = JI
      }
    }

    function Ri(II, JI, iI) {
      for (;;) {
        let pI = 0;
        for (let rI of II) rI.between(JI - 1, JI + 1, ((II, rI, mI) => {
          if (JI > II && JI < rI) {
            let mI = pI || iI || (JI - II < rI - JI ? -1 : 1);
            JI = mI < 0 ? II : rI, pI = mI
          }
        }));
        if (!pI) return JI
      }
    }

    function Qi(II, JI) {
      let iI = null;
      for (let rI = 0; rI < JI.Lk.length; rI++) {
        let mI = JI.Lk[rI],
          EI = null;
        if (mI.empty) {
          let JI = Ri(II, mI.from, 0);
          JI != mI.from && (EI = pI.k.cursor(JI, -1))
        } else {
          let JI = Ri(II, mI.from, -1),
            iI = Ri(II, mI.to, 1);
          JI == mI.from && iI == mI.to || (EI = pI.k.range(mI.from == mI.anchor ? JI : iI, mI.from == mI.head ? JI : iI))
        }
        EI && (iI || (iI = JI.Lk.slice()), iI[rI] = EI)
      }
      return iI ? pI.k.create(iI, JI.mainIndex) : JI
    }

    function Ui(II, JI, iI) {
      let rI = Ri(II.state.facet(ri).map((JI => JI(II))), iI.from, JI.head > iI.from ? -1 : 1);
      return rI == iI.from ? iI : pI.k.cursor(rI, rI < iI.from ? 1 : -1)
    }
    class li {
      constructor(II, JI) {
        this.pos = II, this.assoc = JI
      }
    }

    function vi(II, JI, iI, rI) {
      let mI, EI = II.contentDOM.getBoundingClientRect(),
        gI = EI.top + II.viewState.paddingTop,
        {
          x: wI,
          y: MI
        } = JI,
        uI = MI - gI;
      for (;;) {
        if (uI < 0) return new li(0, 1);
        if (uI > II.viewState.docHeight) return new li(II.state.doc.length, -1);
        if (mI = II.elementAtHeight(uI), null == rI) break;
        if (mI.type == VI.Text) {
          if (rI < 0 ? mI.to < II.viewport.from : mI.from > II.viewport.to) break;
          let JI = II.docView.coordsAt(rI < 0 ? mI.from : mI.to, rI > 0 ? -1 : 1);
          if (JI && (rI < 0 ? JI.top <= uI + gI : JI.bottom >= uI + gI)) break
        }
        let JI = II.viewState.heightOracle.textHeight / 2;
        uI = rI > 0 ? mI.bottom + JI : mI.top - JI
      }
      if (II.viewport.from >= mI.to || II.viewport.to <= mI.from) {
        if (iI) return null;
        if (mI.type == VI.Text) {
          let JI = function(II, JI, iI, rI, mI) {
            let EI = Math.round((rI - JI.left) * II.defaultCharacterWidth);
            if (II.lineWrapping && iI.height > 1.5 * II.defaultLineHeight) {
              let JI = II.viewState.heightOracle.textHeight;
              EI += Math.floor((mI - iI.top - .5 * (II.defaultLineHeight - JI)) / JI) * II.viewState.heightOracle.lineLength
            }
            let gI = II.state.sliceDoc(iI.from, iI.to);
            return iI.from + (0, pI.S)(gI, EI, II.state.tabSize)
          }(II, EI, mI, wI, MI);
          return new li(JI, JI == mI.from ? 1 : -1)
        }
      }
      if (mI.type != VI.Text) return uI < (mI.top + mI.bottom) / 2 ? new li(mI.from, 1) : new li(mI.to, -1);
      let xI = II.docView.lineAt(mI.from, 2);
      return xI && xI.length == mI.length || (xI = II.docView.lineAt(mI.from, -2)), new zi(II, wI, MI, II.textDirectionAt(mI.from)).scanTile(xI, mI.from)
    }
    class zi {
      constructor(II, JI, iI, pI) {
        this.view = II, this.x = JI, this.y = iI, this.baseDir = pI, this.line = null, this.spans = null
      }
      bidiSpansAt(II) {
        return (!this.line || this.line.from > II || this.line.to < II) && (this.line = this.view.state.doc.lineAt(II), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(II, JI) {
        let {
          line: iI,
          spans: pI
        } = this.bidiSpansAt(II);
        return pI[qJ.find(pI, II - iI.from, -1, JI)].level == this.baseDir
      }
      dirAt(II, JI) {
        let {
          line: iI,
          spans: pI
        } = this.bidiSpansAt(II);
        return pI[qJ.find(pI, II - iI.from, -1, JI)].dir
      }
      bidiIn(II, JI) {
        let {
          spans: iI,
          line: pI
        } = this.bidiSpansAt(II);
        return iI.length > 1 || iI.length && (iI[0].level != this.baseDir || iI[0].to + pI.from < JI)
      }
      scan(II, JI) {
        let iI, pI, rI, mI = 0,
          EI = II.length - 1,
          gI = new Set,
          wI = this.bidiIn(II[0], II[EI]),
          MI = -1,
          uI = 1e9;
        II: for (; mI < EI;) {
          let xI = EI - mI,
            kI = mI + EI >> 1;
          JI: if (gI.has(kI)) {
            let II = mI + Math.floor(Math.random() * xI);
            for (let JI = 0; JI < xI; JI++) {
              if (!gI.has(II)) {
                kI = II;
                break JI
              }
              II++, II == EI && (II = mI)
            }
            break II
          } gI.add(kI);
          let eI = JI(kI);
          if (eI)
            for (let JI = 0; JI < eI.length; JI++) {
              let gI = eI[JI],
                xI = 0;
              if (!(0 == gI.width && eI.length > 1)) {
                if (gI.bottom < this.y)(!iI || iI.bottom < gI.bottom) && (iI = gI), xI = 1;
                else if (gI.top > this.y)(!pI || pI.top > gI.top) && (pI = gI), xI = -1;
                else {
                  let II = gI.left > this.x ? this.x - gI.left : gI.right < this.x ? this.x - gI.right : 0,
                    JI = Math.abs(II);
                  JI < uI && (MI = kI, uI = JI, rI = gI), II && (xI = II < 0 == (this.baseDir == MJ.LTR) ? -1 : 1)
                } - 1 != xI || wI && !this.baseDirAt(II[kI], 1) ? 1 != xI || wI && !this.baseDirAt(II[kI + 1], -1) || (mI = kI + 1) : EI = kI
              }
            }
        }
        if (!rI) {
          let rI = iI && (!pI || this.y - iI.bottom < pI.top - this.y) ? iI : pI;
          return this.y = (rI.top + rI.bottom) / 2, this.scan(II, JI)
        }
        if (uI) {
          if (iI && iI.bottom > rI.top) return this.y = iI.bottom - 1, this.scan(II, JI);
          if (pI && pI.top < rI.bottom) return this.y = pI.top + 1, this.scan(II, JI)
        }
        let xI = (wI ? this.dirAt(II[MI], 1) : this.baseDir) == MJ.LTR;
        return {
          i: MI,
          after: this.x > (rI.left + rI.right) / 2 == xI
        }
      }
      scanText(II, JI) {
        let iI = [];
        for (let mI = 0; mI < II.length; mI = (0, pI.Q)(II.text, mI)) iI.push(JI + mI);
        iI.push(JI + II.length);
        let rI = this.scan(iI, (pI => {
          let rI = iI[pI] - JI,
            mI = iI[pI + 1] - JI;
          return pJ(II.dom, rI, mI).getClientRects()
        }));
        return rI.after ? new li(iI[rI.i + 1], -1) : new li(iI[rI.i], 1)
      }
      scanTile(II, JI) {
        if (!II.length) return new li(JI, 1);
        if (1 == II.children.length) {
          let iI = II.children[0];
          if (iI.isText()) return this.scanText(iI, JI);
          if (iI.isComposite()) return this.scanTile(iI, JI)
        }
        let iI = [JI];
        for (let EI = 0, gI = JI; EI < II.children.length; EI++) iI.push(gI += II.children[EI].length);
        let pI = this.scan(iI, (JI => {
            let iI = II.children[JI];
            return 48 & iI.flags ? null : (1 == iI.dom.nodeType ? iI.dom : pJ(iI.dom, 0, iI.length)).getClientRects()
          })),
          rI = II.children[pI.i],
          mI = iI[pI.i];
        return rI.isText() ? this.scanText(rI, mI) : rI.isComposite() ? this.scanTile(rI, mI) : pI.after ? new li(iI[pI.i + 1], -1) : new li(mI, 1)
      }
    }
    const Bi = "\uffff";
    class Ip {
      constructor(II, JI) {
        this.points = II, this.view = JI, this.text = "", this.lineSeparator = JI.state.facet(pI.l.lineSeparator)
      }
      append(II) {
        this.text += II
      }
      lineBreak() {
        this.text += Bi
      }
      readRange(II, JI) {
        if (!II) return this;
        let iI = II.parentNode;
        for (let pI = II;;) {
          this.findPointBefore(iI, pI);
          let II = this.text.length;
          this.readNode(pI);
          let rI = ei.get(pI),
            mI = pI.nextSibling;
          if (mI == JI) {
            (null === rI || void 0 === rI ? void 0 : rI.breakAfter) && !mI && iI != this.view.contentDOM && this.lineBreak();
            break
          }
          let EI = ei.get(mI);
          (rI && EI ? rI.breakAfter : (rI ? rI.breakAfter : YI(pI)) || YI(mI) && ("BR" != pI.nodeName || (null === rI || void 0 === rI ? void 0 : rI.isWidget())) && this.text.length > II) && !ip(mI, JI) && this.lineBreak(), pI = mI
        }
        return this.findPointBefore(iI, JI), this
      }
      readTextNode(II) {
        let JI = II.nodeValue;
        for (let iI of this.points) iI.node == II && (iI.pos = this.text.length + Math.min(iI.offset, JI.length));
        for (let iI = 0, pI = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let rI, mI = -1,
            EI = 1;
          if (this.lineSeparator ? (mI = JI.indexOf(this.lineSeparator, iI), EI = this.lineSeparator.length) : (rI = pI.exec(JI)) && (mI = rI.index, EI = rI[0].length), this.append(JI.slice(iI, mI < 0 ? JI.length : mI)), mI < 0) break;
          if (this.lineBreak(), EI > 1)
            for (let JI of this.points) JI.node == II && JI.pos > this.text.length && (JI.pos -= EI - 1);
          iI = mI + EI
        }
      }
      readNode(II) {
        let JI = ei.get(II),
          iI = JI && JI.overrideDOMText;
        if (null != iI) {
          this.findPointInside(II, iI.length);
          for (let II = iI.iter(); !II.next().done;) II.lineBreak ? this.lineBreak() : this.append(II.value)
        } else 3 == II.nodeType ? this.readTextNode(II) : "BR" == II.nodeName ? II.nextSibling && this.lineBreak() : 1 == II.nodeType && this.readRange(II.firstChild, null)
      }
      findPointBefore(II, JI) {
        for (let iI of this.points) iI.node == II && II.childNodes[iI.offset] == JI && (iI.pos = this.text.length)
      }
      findPointInside(II, JI) {
        for (let iI of this.points)(3 == II.nodeType ? iI.node == II : II.contains(iI.node)) && (iI.pos = this.text.length + (Jp(II, iI.node, iI.offset) ? JI : 0))
      }
    }

    function Jp(II, JI, iI) {
      for (;;) {
        if (!JI || iI < QI(JI)) return !1;
        if (JI == II) return !0;
        iI = OI(JI) + 1, JI = JI.parentNode
      }
    }

    function ip(II, JI) {
      let iI;
      for (; II != JI && II; II = II.nextSibling) {
        let JI = ei.get(II);
        if (!(null === JI || void 0 === JI ? void 0 : JI.isWidget())) return !1;
        JI && (iI || (iI = [])).push(JI)
      }
      if (iI)
        for (let pI of iI) {
          let II = pI.overrideDOMText;
          if (null === II || void 0 === II ? void 0 : II.length) return !1
        }
      return !0
    }
    class pp {
      constructor(II, JI) {
        this.node = II, this.offset = JI, this.pos = -1
      }
    }
    class rp {
      constructor(II, JI, iI, rI) {
        this.typeOver = rI, this.bounds = null, this.text = "", this.domChanged = JI > -1;
        let {
          impreciseHead: mI,
          impreciseAnchor: EI
        } = II.docView, gI = II.state.selection;
        if (II.state.readOnly && JI > -1) this.newSel = null;
        else if (JI > -1 && (this.bounds = mp(II.docView.tile, JI, iI, 0))) {
          let JI = mI || EI ? [] : function(II) {
              let JI = [];
              if (II.root.activeElement != II.contentDOM) return JI;
              let {
                anchorNode: iI,
                anchorOffset: pI,
                focusNode: rI,
                focusOffset: mI
              } = II.observer.selectionRange;
              iI && (JI.push(new pp(iI, pI)), rI == iI && mI == pI || JI.push(new pp(rI, mI)));
              return JI
            }(II),
            iI = new Ip(JI, II);
          iI.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = iI.text, this.newSel = function(II, JI) {
            if (0 == II.length) return null;
            let iI = II[0].pos,
              rI = 2 == II.length ? II[1].pos : iI;
            return iI > -1 && rI > -1 ? pI.k.single(iI + JI, rI + JI) : null
          }(JI, this.bounds.from)
        } else {
          let JI = II.observer.selectionRange,
            iI = mI && mI.node == JI.focusNode && mI.offset == JI.focusOffset || !SI(II.contentDOM, JI.focusNode) ? gI.main.head : II.docView.posFromDOM(JI.focusNode, JI.focusOffset),
            rI = EI && EI.node == JI.anchorNode && EI.offset == JI.anchorOffset || !SI(II.contentDOM, JI.anchorNode) ? gI.main.anchor : II.docView.posFromDOM(JI.anchorNode, JI.anchorOffset),
            wI = II.viewport;
          if ((yI.ios || yI.chrome) && gI.main.empty && iI != rI && (wI.from > 0 || wI.to < II.state.doc.length)) {
            let JI = Math.min(iI, rI),
              pI = Math.max(iI, rI),
              mI = wI.from - JI,
              EI = wI.to - pI;
            0 != mI && 1 != mI && 0 != JI || 0 != EI && -1 != EI && pI != II.state.doc.length || (iI = 0, rI = II.state.doc.length)
          }
          if (II.inputState.composing > -1 && gI.Lk.length > 1) this.newSel = gI.replaceRange(pI.k.range(rI, iI));
          else if (II.lineWrapping && rI == iI && (!gI.main.empty || gI.main.head != iI) && II.inputState.lastTouchTime > Date.now() - 100) {
            let JI = II.coordsAtPos(iI, -1),
              rI = 0;
            JI && (rI = II.inputState.lastTouchY <= JI.bottom ? -1 : 1), this.newSel = pI.k.create([pI.k.cursor(iI, rI)])
          } else this.newSel = pI.k.single(rI, iI)
        }
      }
    }

    function mp(II, JI, iI, pI) {
      if (II.isComposite()) {
        let rI = -1,
          mI = -1,
          EI = -1,
          gI = -1;
        for (let wI = 0, MI = pI, uI = pI; wI < II.children.length; wI++) {
          let pI = II.children[wI],
            xI = MI + pI.length;
          if (MI < JI && xI > iI) return mp(pI, JI, iI, MI);
          if (xI >= JI && -1 == rI && (rI = wI, mI = MI), MI > iI && pI.dom.parentNode == II.dom) {
            EI = wI, gI = uI;
            break
          }
          uI = xI, MI = xI + pI.breakAfter
        }
        return {
          from: mI,
          to: gI < 0 ? pI + II.length : gI,
          startDOM: (rI ? II.children[rI - 1].dom.nextSibling : null) || II.dom.firstChild,
          endDOM: EI < II.children.length && EI >= 0 ? II.children[EI].dom : null
        }
      }
      return II.isText() ? {
        from: pI,
        to: pI + II.length,
        startDOM: II.dom,
        endDOM: II.dom.nextSibling
      } : null
    }

    function Ep(II, JI) {
      let iI, {
          newSel: rI
        } = JI,
        {
          state: mI
        } = II,
        EI = mI.selection.main,
        gI = II.inputState.lastKeyTime > Date.now() - 100 ? II.inputState.lastKeyCode : -1;
      if (JI.bounds) {
        let {
          from: II,
          to: rI
        } = JI.bounds, wI = EI.from, MI = null;
        (8 === gI || yI.android && JI.text.length < rI - II) && (wI = EI.to, MI = "end");
        let uI, xI, kI = mI.doc.sliceString(II, rI, Bi);
        !EI.empty && EI.from >= II && EI.to <= rI && (JI.typeOver || kI != JI.text) && kI.slice(0, EI.from - II) == JI.text.slice(0, EI.from - II) && kI.slice(EI.to - II) == JI.text.slice(uI = JI.text.length - (kI.length - (EI.to - II))) ? iI = {
          from: EI.from,
          to: EI.to,
          insert: pI.B.of(JI.text.slice(EI.from - II, uI).split(Bi))
        } : (xI = wp(kI, JI.text, wI - II, MI)) && (yI.chrome && 13 == gI && xI.toB == xI.from + 2 && JI.text.slice(xI.from, xI.toB) == Bi + Bi && xI.toB--, iI = {
          from: II + xI.from,
          to: II + xI.toA,
          insert: pI.B.of(JI.text.slice(xI.from, xI.toB).split(Bi))
        })
      } else rI && (!II.hasFocus && mI.facet(RJ) || Mp(rI, EI)) && (rI = null);
      if (!iI && !rI) return !1;
      if ((yI.mac || yI.android) && iI && iI.from == iI.to && iI.from == EI.head - 1 && /^\. ?$/.test(iI.insert.toString()) && "off" == II.contentDOM.getAttribute("autocorrect") ? (rI && 2 == iI.insert.length && (rI = pI.k.single(rI.main.anchor - 1, rI.main.head - 1)), iI = {
          from: iI.from,
          to: iI.to,
          insert: pI.B.of([iI.insert.toString().replace(".", " ")])
        }) : mI.doc.lineAt(EI.from).to < EI.to && II.docView.lineHasWidget(EI.to) && II.inputState.insertingTextAt > Date.now() - 50 ? iI = {
          from: EI.from,
          to: EI.to,
          insert: mI.toText(II.inputState.insertingText)
        } : yI.chrome && iI && iI.from == iI.to && iI.from == EI.head && "\n " == iI.insert.toString() && II.lineWrapping && (rI && (rI = pI.k.single(rI.main.anchor - 1, rI.main.head - 1)), iI = {
          from: EI.from,
          to: EI.to,
          insert: pI.B.of([" "])
        }), iI) return gp(II, iI, rI, gI);
      if (rI && !Mp(rI, EI)) {
        let JI = !1,
          iI = "select";
        return II.inputState.lastSelectionTime > Date.now() - 50 && ("select" == II.inputState.lastSelectionOrigin && (JI = !0), iI = II.inputState.lastSelectionOrigin, "select.pointer" == iI && (rI = Qi(mI.facet(ri).map((JI => JI(II))), rI))), II.dispatch({
          selection: rI,
          scrollIntoView: JI,
          userEvent: iI
        }), !0
      }
      return !1
    }

    function gp(II, JI, iI) {
      let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (yI.ios && II.inputState.flushIOSKey(JI)) return !0;
      let mI = II.state.selection.main;
      if (yI.android && (JI.to == mI.to && (JI.from == mI.from || JI.from == mI.from - 1 && " " == II.state.sliceDoc(JI.from, mI.from)) && 1 == JI.insert.length && 2 == JI.insert.lines && rJ(II.contentDOM, "Enter", 13) || (JI.from == mI.from - 1 && JI.to == mI.to && 0 == JI.insert.length || 8 == rI && JI.insert.length < JI.to - JI.from && JI.to > mI.head) && rJ(II.contentDOM, "Backspace", 8) || JI.from == mI.from && JI.to == mI.to + 1 && 0 == JI.insert.length && rJ(II.contentDOM, "Delete", 46))) return !0;
      let EI, gI = JI.insert.toString();
      II.inputState.composing >= 0 && II.inputState.composing++;
      let wI = () => EI || (EI = function(II, JI, iI) {
        let rI, mI = II.state,
          EI = mI.selection.main,
          gI = -1;
        if (JI.from == JI.to && JI.from < EI.from || JI.from > EI.to) {
          let iI = JI.from < EI.from ? -1 : 1,
            pI = iI < 0 ? EI.from : EI.to,
            rI = Ri(mI.facet(ri).map((JI => JI(II))), pI, iI);
          JI.from == rI && (gI = rI)
        }
        if (gI > -1) rI = {
          changes: JI,
          selection: pI.k.cursor(JI.from + JI.insert.length, -1)
        };
        else if (JI.from >= EI.from && JI.to <= EI.to && JI.to - JI.from >= (EI.to - EI.from) / 3 && (!iI || iI.main.empty && iI.main.from == JI.from + JI.insert.length) && II.inputState.composing < 0) {
          let iI = EI.from < JI.from ? mI.sliceDoc(EI.from, JI.from) : "",
            pI = EI.to > JI.to ? mI.sliceDoc(JI.to, EI.to) : "";
          rI = mI.replaceSelection(II.state.toText(iI + JI.insert.sliceString(0, void 0, II.state.lineBreak) + pI))
        } else {
          let gI = mI.changes(JI),
            wI = iI && iI.main.to <= gI.newLength ? iI.main : void 0;
          if (mI.selection.Lk.length > 1 && (II.inputState.composing >= 0 || II.inputState.compositionPendingChange) && JI.to <= EI.to + 10 && JI.to >= EI.to - 10) {
            let MI, uI = II.state.sliceDoc(JI.from, JI.to),
              xI = iI && Si(II, iI.main.head);
            if (xI) {
              let II = JI.insert.length - (JI.to - JI.from);
              MI = {
                from: xI.from,
                to: xI.to - II
              }
            } else MI = II.state.doc.lineAt(EI.head);
            let kI = EI.to - JI.to;
            rI = mI.changeByRange((iI => {
              if (iI.from == EI.from && iI.to == EI.to) return {
                changes: gI,
                range: wI || iI.map(gI)
              };
              let rI = iI.to - kI,
                xI = rI - uI.length;
              if (II.state.sliceDoc(xI, rI) != uI || rI >= MI.from && xI <= MI.to) return {
                range: iI
              };
              let eI = mI.changes({
                  from: xI,
                  to: rI,
                  insert: JI.insert
                }),
                PI = iI.to - EI.to;
              return {
                changes: eI,
                range: wI ? pI.k.range(Math.max(0, wI.anchor + PI), Math.max(0, wI.head + PI)) : iI.map(eI)
              }
            }))
          } else rI = {
            changes: gI,
            selection: wI && mI.selection.replaceRange(wI)
          }
        }
        let wI = "input.type";
        (II.composing || II.inputState.compositionPendingChange && II.inputState.compositionEndedAt > Date.now() - 50) && (II.inputState.compositionPendingChange = !1, wI += ".compose", II.inputState.compositionFirstChange && (wI += ".start", II.inputState.compositionFirstChange = !1));
        return mI.update(rI, {
          userEvent: wI,
          scrollIntoView: !0
        })
      }(II, JI, iI));
      return II.state.facet(jJ).some((iI => iI(II, JI.from, JI.to, gI, wI))) || II.dispatch(wI()), !0
    }

    function wp(II, JI, iI, pI) {
      let rI = Math.min(II.length, JI.length),
        mI = 0;
      for (; mI < rI && II.charCodeAt(mI) == JI.charCodeAt(mI);) mI++;
      if (mI == rI && II.length == JI.length) return null;
      let EI = II.length,
        gI = JI.length;
      for (; EI > 0 && gI > 0 && II.charCodeAt(EI - 1) == JI.charCodeAt(gI - 1);) EI--, gI--;
      if ("end" == pI) {
        iI -= EI + Math.max(0, mI - Math.min(EI, gI)) - mI
      }
      if (EI < mI && II.length < JI.length) {
        mI -= iI <= mI && iI >= EI ? mI - iI : 0, gI = mI + (gI - EI), EI = mI
      } else if (gI < mI) {
        mI -= iI <= mI && iI >= gI ? mI - iI : 0, EI = mI + (EI - gI), gI = mI
      }
      return {
        from: mI,
        toA: EI,
        toB: gI
      }
    }

    function Mp(II, JI) {
      return JI.head == II.main.head && JI.anchor == II.main.anchor
    }
    class xp {
      setSelectionOrigin(II) {
        this.lastSelectionOrigin = II, this.lastSelectionTime = Date.now()
      }
      constructor(II) {
        this.view = II, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = II.hasFocus, yI.safari && II.contentDOM.addEventListener("input", (() => null)), yI.gecko && function(II) {
          op.has(II) || (op.add(II), II.addEventListener("copy", (() => {})), II.addEventListener("cut", (() => {})))
        }(II.contentDOM.ownerDocument)
      }
      handleEvent(II) {
        (function(II, JI) {
          if (!JI.bubbles) return !0;
          if (JI.defaultPrevented) return !1;
          for (let iI, pI = JI.target; pI != II.contentDOM; pI = pI.parentNode)
            if (!pI || 11 == pI.nodeType || (iI = ei.get(pI)) && iI.isWidget() && !iI.isHidden && iI.widget.ignoreEvent(JI)) return !1;
          return !0
        })(this.view, II) && !this.ignoreDuringComposition(II) && ("keydown" == II.type && this.keydown(II) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(II.type, II))) : this.runHandlers(II.type, II)))
      }
      runHandlers(II, JI) {
        let iI = this.handlers[II];
        if (iI) {
          for (let II of iI.observers) II(this.view, JI);
          for (let II of iI.handlers) {
            if (JI.defaultPrevented) break;
            if (II(this.view, JI)) {
              JI.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(II) {
        let JI = ep(II),
          iI = this.handlers,
          pI = this.view.contentDOM;
        for (let rI in JI)
          if ("scroll" != rI) {
            let II = !JI[rI].handlers.length,
              mI = iI[rI];
            mI && II != !mI.handlers.length && (pI.removeEventListener(rI, this.handleEvent), mI = null), mI || pI.addEventListener(rI, this.handleEvent, {
              passive: II
            })
          } for (let rI in iI) "scroll" == rI || JI[rI] || pI.removeEventListener(rI, this.handleEvent);
        this.handlers = JI
      }
      keydown(II) {
        if (this.lastKeyCode = II.keyCode, this.lastKeyTime = Date.now(), 9 == II.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != II.keyCode && Lp.indexOf(II.keyCode) < 0 && (this.tabFocusMode = -1), yI.android && yI.chrome && !II.synthetic && (13 == II.keyCode || 8 == II.keyCode)) return this.view.observer.delayAndroidKey(II.key, II.keyCode), !0;
        let JI;
        return !yI.ios || II.synthetic || II.altKey || II.metaKey || II.shiftKey || !((JI = Pp.find((JI => JI.keyCode == II.keyCode))) && !II.ctrlKey || Dp.indexOf(II.key) > -1 && II.ctrlKey) ? (229 != II.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = JI || II, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(II) {
        let JI = this.pendingIOSKey;
        return !!JI && (!("Enter" == JI.key && II && II.from < II.to && /^\S+$/.test(II.insert.toString())) && (this.pendingIOSKey = void 0, rJ(this.view.contentDOM, JI.key, JI.keyCode, JI instanceof KeyboardEvent ? JI : void 0)))
      }
      ignoreDuringComposition(II) {
        return !(!/^key/.test(II.type) || II.synthetic) && (this.composing > 0 || !!(yI.safari && !yI.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(II) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = II
      }
      update(II) {
        this.view.observer.update(II), this.mouseSelection && this.mouseSelection.update(II), this.draggedContent && II.docChanged && (this.draggedContent = this.draggedContent.map(II.changes)), II.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function kp(II, JI) {
      return (iI, pI) => {
        try {
          return JI.call(II, pI, iI)
        } catch (rI) {
          YJ(iI.state, rI)
        }
      }
    }

    function ep(II) {
      let JI = Object.create(null);

      function iI(II) {
        return JI[II] || (JI[II] = {
          observers: [],
          handlers: []
        })
      }
      for (let pI of II) {
        let II = pI.spec,
          JI = II && II.plugin.domEventHandlers,
          rI = II && II.plugin.domEventObservers;
        if (JI)
          for (let mI in JI) {
            let II = JI[mI];
            II && iI(mI).handlers.push(kp(pI.value, II))
          }
        if (rI)
          for (let mI in rI) {
            let II = rI[mI];
            II && iI(mI).observers.push(kp(pI.value, II))
          }
      }
      for (let pI in qp) iI(pI).handlers.push(qp[pI]);
      for (let pI in hp) iI(pI).observers.push(hp[pI]);
      return JI
    }
    const Pp = [{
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
      Dp = "dthko",
      Lp = [16, 17, 18, 20, 91, 92, 224, 225];

    function Xp(II) {
      return .7 * Math.max(0, II) + 8
    }
    class Hp {
      constructor(II, JI, iI, rI) {
        this.view = II, this.startEvent = JI, this.style = iI, this.mustSelect = rI, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = JI, this.scrollParents = zI(II.contentDOM), this.atoms = II.state.facet(ri).map((JI => JI(II)));
        let mI = II.contentDOM.ownerDocument;
        mI.addEventListener("mousemove", this.move = this.move.bind(this)), mI.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = JI.shiftKey, this.multiple = II.state.facet(pI.l.allowMultipleSelections) && function(II, JI) {
          let iI = II.state.facet(AJ);
          return iI.length ? iI[0](JI) : yI.mac ? JI.metaKey : JI.ctrlKey
        }(II, JI), this.dragging = !(! function(II, JI) {
          let {
            main: iI
          } = II.state.selection;
          if (iI.empty) return !1;
          let pI = tI(II.root);
          if (!pI || 0 == pI.rangeCount) return !0;
          let rI = pI.getRangeAt(0).getClientRects();
          for (let mI = 0; mI < rI.length; mI++) {
            let II = rI[mI];
            if (II.left <= JI.clientX && II.right >= JI.clientX && II.top <= JI.clientY && II.bottom >= JI.clientY) return !0
          }
          return !1
        }(II, JI) || 1 != Ap(JI)) && null
      }
      start(II) {
        !1 === this.dragging && this.select(II)
      }
      move(II) {
        if (0 == II.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (JI = this.startEvent, iI = II, Math.max(Math.abs(JI.clientX - iI.clientX), Math.abs(JI.clientY - iI.clientY)) < 10)) return;
        var JI, iI;
        this.select(this.lastEvent = II);
        let pI = 0,
          rI = 0,
          mI = 0,
          EI = 0,
          gI = this.view.win.innerWidth,
          wI = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: mI,
          right: gI
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: EI,
          bottom: wI
        } = this.scrollParents.y.getBoundingClientRect());
        let MI = wi(this.view);
        II.clientX - MI.left <= mI + 6 ? pI = -Xp(mI - II.clientX) : II.clientX + MI.right >= gI - 6 && (pI = Xp(II.clientX - gI)), II.clientY - MI.top <= EI + 6 ? rI = -Xp(EI - II.clientY) : II.clientY + MI.bottom >= wI - 6 && (rI = Xp(II.clientY - wI)), this.setScrollSpeed(pI, rI)
      }
      up(II) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || II.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let II = this.view.contentDOM.ownerDocument;
        II.removeEventListener("mousemove", this.move), II.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(II, JI) {
        this.scrollSpeed = {
          x: II,
          y: JI
        }, II || JI ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: II,
          y: JI
        } = this.scrollSpeed;
        II && this.scrollParents.x && (this.scrollParents.x.scrollLeft += II, II = 0), JI && this.scrollParents.y && (this.scrollParents.y.scrollTop += JI, JI = 0), (II || JI) && this.view.win.scrollBy(II, JI), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(II) {
        let {
          view: JI
        } = this, iI = Qi(this.atoms, this.style.get(II, this.extend, this.multiple));
        !this.mustSelect && iI.eq(JI.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: iI,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(II) {
        II.transactions.some((II => II.isUserEvent("input.type"))) ? this.destroy() : this.style.update(II) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const qp = Object.create(null),
      hp = Object.create(null),
      Zp = yI.ie && yI.ie_version < 15 || yI.ios && yI.webkit_version < 604;

    function Kp(II, JI, iI) {
      for (let pI of II.facet(JI)) iI = pI(iI, II);
      return iI
    }

    function yp(II, JI) {
      JI = Kp(II.state, fJ, JI);
      let iI, {
          state: rI
        } = II,
        mI = 1,
        EI = rI.toText(JI),
        gI = EI.lines == rI.selection.Lk.length;
      if (null != bp && rI.selection.Lk.every((II => II.empty)) && bp == EI.toString()) {
        let II = -1;
        iI = rI.changeByRange((iI => {
          let wI = rI.doc.lineAt(iI.from);
          if (wI.from == II) return {
            range: iI
          };
          II = wI.from;
          let MI = rI.toText((gI ? EI.line(mI++).text : JI) + rI.lineBreak);
          return {
            changes: {
              from: wI.from,
              insert: MI
            },
            range: pI.k.cursor(iI.from + MI.length)
          }
        }))
      } else iI = gI ? rI.changeByRange((II => {
        let JI = EI.line(mI++);
        return {
          changes: {
            from: II.from,
            to: II.to,
            insert: JI.text
          },
          range: pI.k.cursor(II.from + JI.length)
        }
      })) : rI.replaceSelection(EI);
      II.dispatch(iI, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function cp(II, JI, iI, rI) {
      if (1 == rI) return pI.k.cursor(JI, iI);
      if (2 == rI) return function(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          rI = II.charCategorizer(JI),
          mI = II.doc.lineAt(JI),
          EI = JI - mI.from;
        if (0 == mI.length) return pI.k.cursor(JI);
        0 == EI ? iI = 1 : EI == mI.length && (iI = -1);
        let gI = EI,
          wI = EI;
        iI < 0 ? gI = (0, pI.Q)(mI.text, EI, !1) : wI = (0, pI.Q)(mI.text, EI);
        let MI = rI(mI.text.slice(gI, wI));
        for (; gI > 0;) {
          let II = (0, pI.Q)(mI.text, gI, !1);
          if (rI(mI.text.slice(II, gI)) != MI) break;
          gI = II
        }
        for (; wI < mI.length;) {
          let II = (0, pI.Q)(mI.text, wI);
          if (rI(mI.text.slice(wI, II)) != MI) break;
          wI = II
        }
        return pI.k.range(gI + mI.from, wI + mI.from)
      }(II.state, JI, iI);
      {
        let rI = II.docView.lineAt(JI, iI),
          mI = II.state.doc.lineAt(rI ? rI.posAtEnd : JI),
          EI = rI ? rI.posAtStart : mI.from,
          gI = rI ? rI.posAtEnd : mI.to;
        return gI < II.state.doc.length && gI == mI.to && gI++, pI.k.range(EI, gI)
      }
    }
    hp.scroll = II => {
      II.inputState.lastScrollTop = II.scrollDOM.scrollTop, II.inputState.lastScrollLeft = II.scrollDOM.scrollLeft
    }, hp.wheel = hp.mousewheel = II => {
      II.inputState.lastWheelEvent = Date.now()
    }, qp.keydown = (II, JI) => (II.inputState.setSelectionOrigin("select"), 27 == JI.keyCode && 0 != II.inputState.tabFocusMode && (II.inputState.tabFocusMode = Date.now() + 2e3), !1), hp.touchstart = (II, JI) => {
      let iI = II.inputState,
        pI = JI.targetTouches[0];
      iI.lastTouchTime = Date.now(), pI && (iI.lastTouchX = pI.clientX, iI.lastTouchY = pI.clientY), iI.setSelectionOrigin("select.pointer")
    }, hp.touchmove = II => {
      II.inputState.setSelectionOrigin("select.pointer")
    }, qp.mousedown = (II, JI) => {
      if (II.observer.flush(), II.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let iI = null;
      for (let pI of II.state.facet(bJ))
        if (iI = pI(II, JI), iI) break;
      if (iI || 0 != JI.button || (iI = function(II, JI) {
          let iI = II.posAndSideAtCoords({
              x: JI.clientX,
              y: JI.clientY
            }, !1),
            rI = Ap(JI),
            mI = II.state.selection;
          return {
            update(II) {
              II.docChanged && (iI.pos = II.changes.mapPos(iI.pos), mI = mI.map(II.changes))
            },
            get(JI, EI, gI) {
              let wI, MI = II.posAndSideAtCoords({
                  x: JI.clientX,
                  y: JI.clientY
                }, !1),
                uI = cp(II, MI.pos, MI.assoc, rI);
              if (iI.pos != MI.pos && !EI) {
                let JI = cp(II, iI.pos, iI.assoc, rI),
                  mI = Math.min(JI.from, uI.from),
                  EI = Math.max(JI.to, uI.to);
                uI = mI < uI.from ? pI.k.range(mI, EI, uI.assoc) : pI.k.range(EI, mI, uI.assoc)
              }
              return EI ? mI.replaceRange(mI.main.extend(uI.from, uI.to, uI.assoc)) : gI && 1 == rI && mI.Lk.length > 1 && (wI = function(II, JI) {
                for (let iI = 0; iI < II.Lk.length; iI++) {
                  let {
                    from: rI,
                    to: mI
                  } = II.Lk[iI];
                  if (rI <= JI && mI >= JI) return pI.k.create(II.Lk.slice(0, iI).concat(II.Lk.slice(iI + 1)), II.mainIndex == iI ? 0 : II.mainIndex - (II.mainIndex > iI ? 1 : 0))
                }
                return null
              }(mI, MI.pos)) ? wI : gI ? mI.addRange(uI) : pI.k.create([uI])
            }
          }
        }(II, JI)), iI) {
        let pI = !II.hasFocus;
        II.inputState.startMouseSelection(new Hp(II, JI, iI, pI)), pI && II.observer.ignore((() => {
          iJ(II.contentDOM);
          let JI = II.root.activeElement;
          JI && !JI.contains(II.contentDOM) && JI.blur()
        }));
        let rI = II.inputState.mouseSelection;
        if (rI) return rI.start(JI), !1 === rI.dragging
      } else II.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const np = yI.ie && yI.ie_version <= 11;
    let Cp = null,
      Fp = 0,
      Np = 0;

    function Ap(II) {
      if (!np) return II.detail;
      let JI = Cp,
        iI = Np;
      return Cp = II, Np = Date.now(), Fp = !JI || iI > Date.now() - 400 && Math.abs(JI.clientX - II.clientX) < 2 && Math.abs(JI.clientY - II.clientY) < 2 ? (Fp + 1) % 3 : 1
    }

    function Vp(II, JI, iI, pI) {
      if (!(iI = Kp(II.state, fJ, iI))) return;
      let rI = II.posAtCoords({
          x: JI.clientX,
          y: JI.clientY
        }, !1),
        {
          draggedContent: mI
        } = II.inputState,
        EI = pI && mI && function(II, JI) {
          let iI = II.state.facet(VJ);
          return iI.length ? iI[0](JI) : yI.mac ? !JI.altKey : !JI.ctrlKey
        }(II, JI) ? {
          from: mI.from,
          to: mI.to
        } : null,
        gI = {
          from: rI,
          insert: iI
        },
        wI = II.state.changes(EI ? [EI, gI] : gI);
      II.focus(), II.dispatch({
        changes: wI,
        selection: {
          anchor: wI.mapPos(rI, -1),
          head: wI.mapPos(rI, 1)
        },
        userEvent: EI ? "move.drop" : "input.drop"
      }), II.inputState.draggedContent = null
    }
    qp.dragstart = (II, JI) => {
      let {
        selection: {
          main: iI
        }
      } = II.state;
      if (JI.target.draggable) {
        let rI = II.docView.tile.nearest(JI.target);
        if (rI && rI.isWidget()) {
          let II = rI.posAtStart,
            JI = II + rI.length;
          (II >= iI.to || JI <= iI.from) && (iI = pI.k.range(II, JI))
        }
      }
      let {
        inputState: rI
      } = II;
      return rI.mouseSelection && (rI.mouseSelection.dragging = !0), rI.draggedContent = iI, JI.dataTransfer && (JI.dataTransfer.setData("Text", Kp(II.state, sJ, II.state.sliceDoc(iI.from, iI.to))), JI.dataTransfer.effectAllowed = "copyMove"), !1
    }, qp.dragend = II => (II.inputState.draggedContent = null, !1), qp.drop = (II, JI) => {
      if (!JI.dataTransfer) return !1;
      if (II.state.readOnly) return !0;
      let iI = JI.dataTransfer.files;
      if (iI && iI.length) {
        let pI = Array(iI.length),
          rI = 0,
          mI = () => {
            ++rI == iI.length && Vp(II, JI, pI.filter((II => null != II)).join(II.state.lineBreak), !1)
          };
        for (let II = 0; II < iI.length; II++) {
          let JI = new FileReader;
          JI.onerror = mI, JI.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(JI.result) || (pI[II] = JI.result), mI()
          }, JI.readAsText(iI[II])
        }
        return !0
      } {
        let iI = JI.dataTransfer.getData("Text");
        if (iI) return Vp(II, JI, iI, !0), !0
      }
      return !1
    }, qp.paste = (II, JI) => {
      if (II.state.readOnly) return !0;
      II.observer.flush();
      let iI = Zp ? null : JI.clipboardData;
      return iI ? (yp(II, iI.getData("text/plain") || iI.getData("text/uri-list")), !0) : (function(II) {
        let JI = II.dom.parentNode;
        if (!JI) return;
        let iI = JI.appendChild(document.createElement("textarea"));
        iI.style.cssText = "position: fixed; left: -10000px; top: 10px", iI.focus(), setTimeout((() => {
          II.focus(), iI.remove(), yp(II, iI.value)
        }), 50)
      }(II), !1)
    };
    let bp = null;
    qp.copy = qp.cut = (II, JI) => {
      if (!TI(II.contentDOM, II.observer.selectionRange)) return !1;
      let {
        text: iI,
        Lk: pI,
        linewise: rI
      } = function(II) {
        let JI = [],
          iI = [],
          pI = !1;
        for (let rI of II.selection.Lk) rI.empty || (JI.push(II.sliceDoc(rI.from, rI.to)), iI.push(rI));
        if (!JI.length) {
          let rI = -1;
          for (let {
              from: pI
            }
            of II.selection.Lk) {
            let mI = II.doc.lineAt(pI);
            mI.number > rI && (JI.push(mI.text), iI.push({
              from: mI.from,
              to: Math.min(II.doc.length, mI.to + 1)
            })), rI = mI.number
          }
          pI = !0
        }
        return {
          text: Kp(II, sJ, JI.join(II.lineBreak)),
          Lk: iI,
          linewise: pI
        }
      }(II.state);
      if (!iI && !rI) return !1;
      bp = rI ? iI : null, "cut" != JI.type || II.state.readOnly || II.dispatch({
        changes: pI,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let mI = Zp ? null : JI.clipboardData;
      return mI ? (mI.clearData(), mI.setData("text/plain", iI), !0) : (function(II, JI) {
        let iI = II.dom.parentNode;
        if (!iI) return;
        let pI = iI.appendChild(document.createElement("textarea"));
        pI.style.cssText = "position: fixed; left: -10000px; top: 10px", pI.value = JI, pI.focus(), pI.selectionEnd = JI.length, pI.selectionStart = 0, setTimeout((() => {
          pI.remove(), II.focus()
        }), 50)
      }(II, iI), !1)
    };
    const Wp = pI.e.define();

    function Gp(II, JI) {
      let iI = [];
      for (let pI of II.facet(oJ)) {
        let rI = pI(II, JI);
        rI && iI.push(rI)
      }
      return iI.length ? II.update({
        effects: iI,
        annotations: Wp.of(!0)
      }) : null
    }

    function jp(II) {
      setTimeout((() => {
        let JI = II.hasFocus;
        if (JI != II.inputState.notifiedFocused) {
          let iI = Gp(II.state, JI);
          iI ? II.dispatch(iI) : II.update([])
        }
      }), 10)
    }
    hp.focus = II => {
      II.inputState.lastFocusTime = Date.now(), II.scrollDOM.scrollTop || !II.inputState.lastScrollTop && !II.inputState.lastScrollLeft || (II.scrollDOM.scrollTop = II.inputState.lastScrollTop, II.scrollDOM.scrollLeft = II.inputState.lastScrollLeft), jp(II)
    }, hp.blur = II => {
      II.observer.clearSelectionRange(), jp(II)
    }, hp.compositionstart = hp.compositionupdate = II => {
      II.observer.editContext || (null == II.inputState.compositionFirstChange && (II.inputState.compositionFirstChange = !0), II.inputState.composing < 0 && (II.inputState.composing = 0))
    }, hp.compositionend = II => {
      II.observer.editContext || (II.inputState.composing = -1, II.inputState.compositionEndedAt = Date.now(), II.inputState.compositionPendingKey = !0, II.inputState.compositionPendingChange = II.observer.pendingRecords().length > 0, II.inputState.compositionFirstChange = null, yI.chrome && yI.android ? II.observer.flushSoon() : II.inputState.compositionPendingChange ? Promise.resolve().then((() => II.observer.flush())) : setTimeout((() => {
        II.inputState.composing < 0 && II.docView.hasComposition && II.update([])
      }), 50))
    }, hp.contextmenu = II => {
      II.inputState.lastContextMenu = Date.now()
    }, qp.beforeinput = (II, JI) => {
      var iI, pI;
      if ("insertText" != JI.inputType && "insertCompositionText" != JI.inputType || (II.inputState.insertingText = JI.data, II.inputState.insertingTextAt = Date.now()), "insertReplacementText" == JI.inputType && II.observer.editContext) {
        let pI = null === (iI = JI.dataTransfer) || void 0 === iI ? void 0 : iI.getData("text/plain"),
          rI = JI.getTargetRanges();
        if (pI && rI.length) {
          let JI = rI[0],
            iI = II.posAtDOM(JI.startContainer, JI.startOffset),
            mI = II.posAtDOM(JI.endContainer, JI.endOffset);
          return gp(II, {
            from: iI,
            to: mI,
            insert: II.state.toText(pI)
          }, null), !0
        }
      }
      let rI;
      if (yI.chrome && yI.android && (rI = Pp.find((II => II.inputType == JI.inputType))) && (II.observer.delayAndroidKey(rI.key, rI.keyCode), "Backspace" == rI.key || "Delete" == rI.key)) {
        let JI = (null === (pI = window.visualViewport) || void 0 === pI ? void 0 : pI.height) || 0;
        setTimeout((() => {
          var iI;
          ((null === (iI = window.visualViewport) || void 0 === iI ? void 0 : iI.height) || 0) > JI + 10 && II.hasFocus && (II.contentDOM.blur(), II.focus())
        }), 100)
      }
      return yI.ios && "deleteContentForward" == JI.inputType && II.observer.flushSoon(), yI.safari && "insertText" == JI.inputType && II.inputState.composing >= 0 && setTimeout((() => hp.compositionend(II, JI)), 20), !1
    };
    const op = new Set;
    const fp = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let sp = !1;

    function tp() {
      sp = !1
    }
    class Sp {
      constructor(II) {
        this.lineWrapping = II, this.doc = pI.B.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(II, JI) {
        let iI = this.doc.lineAt(JI).number - this.doc.lineAt(II).number + 1;
        return this.lineWrapping && (iI += Math.max(0, Math.ceil((JI - II - iI * this.lineLength * .5) / this.lineLength))), this.lineHeight * iI
      }
      heightForLine(II) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((II - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(II) {
        return this.doc = II, this
      }
      mustRefreshForWrapping(II) {
        return fp.indexOf(II) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(II) {
        let JI = !1;
        for (let iI = 0; iI < II.length; iI++) {
          let pI = II[iI];
          pI < 0 ? iI++ : this.heightSamples[Math.floor(10 * pI)] || (JI = !0, this.heightSamples[Math.floor(10 * pI)] = !0)
        }
        return JI
      }
      refresh(II, JI, iI, pI, rI, mI) {
        let EI = fp.indexOf(II) > -1,
          gI = Math.abs(JI - this.lineHeight) > .3 || this.lineWrapping != EI || Math.abs(iI - this.charWidth) > .1;
        if (this.lineWrapping = EI, this.lineHeight = JI, this.charWidth = iI, this.textHeight = pI, this.lineLength = rI, gI) {
          this.heightSamples = {};
          for (let II = 0; II < mI.length; II++) {
            let JI = mI[II];
            JI < 0 ? II++ : this.heightSamples[Math.floor(10 * JI)] = !0
          }
        }
        return gI
      }
    }
    class Tp {
      constructor(II, JI) {
        this.from = II, this.heights = JI, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class dp {
      constructor(II, JI, iI, pI, rI) {
        this.from = II, this.length = JI, this.top = iI, this.height = pI, this._content = rI
      }
      get type() {
        return "number" == typeof this._content ? VI.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof jI ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(II) {
        let JI = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(II._content) ? II._content : [II]);
        return new dp(this.from, this.length + II.length, this.top, this.height + II.height, JI)
      }
    }
    var ap = function(II) {
      return II[II.ByPos = 0] = "ByPos", II[II.ByHeight = 1] = "ByHeight", II[II.ByPosNoHeight = 2] = "ByPosNoHeight", II
    }(ap || (ap = {}));
    const Op = .001;
    class Yp {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = II, this.height = JI, this.flags = iI
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(II) {
        this.flags = (II ? 2 : 0) | -3 & this.flags
      }
      setHeight(II) {
        this.height != II && (Math.abs(this.height - II) > Op && (sp = !0), this.height = II)
      }
      replace(II, JI, iI) {
        return Yp.of(iI)
      }
      decomposeLeft(II, JI) {
        JI.push(this)
      }
      decomposeRight(II, JI) {
        JI.push(this)
      }
      applyChanges(II, JI, iI, pI) {
        let rI = this,
          mI = iI.doc;
        for (let EI = pI.length - 1; EI >= 0; EI--) {
          let {
            fromA: gI,
            toA: wI,
            fromB: MI,
            toB: uI
          } = pI[EI], xI = rI.lineAt(gI, ap.ByPosNoHeight, iI.setDoc(JI), 0, 0), kI = xI.to >= wI ? xI : rI.lineAt(wI, ap.ByPosNoHeight, iI, 0, 0);
          for (uI += kI.to - wI, wI = kI.to; EI > 0 && xI.from <= pI[EI - 1].toA;) gI = pI[EI - 1].fromA, MI = pI[EI - 1].fromB, EI--, gI < xI.from && (xI = rI.lineAt(gI, ap.ByPosNoHeight, iI, 0, 0));
          MI += xI.from - gI, gI = xI.from;
          let eI = Ir.build(iI.setDoc(mI), II, MI, uI);
          rI = Rp(rI, rI.replace(gI, wI, eI))
        }
        return rI.updateHeight(iI, 0)
      }
      static empty() {
        return new lp(0, 0, 0)
      }
      static of (II) {
        if (1 == II.length) return II[0];
        let JI = 0,
          iI = II.length,
          pI = 0,
          rI = 0;
        for (;;)
          if (JI == iI)
            if (pI > 2 * rI) {
              let rI = II[JI - 1];
              rI.break ? II.splice(--JI, 1, rI.left, null, rI.right) : II.splice(--JI, 1, rI.left, rI.right), iI += 1 + rI.break, pI -= rI.size
            } else {
              if (!(rI > 2 * pI)) break;
              {
                let JI = II[iI];
                JI.break ? II.splice(iI, 1, JI.left, null, JI.right) : II.splice(iI, 1, JI.left, JI.right), iI += 2 + JI.break, rI -= JI.size
              }
            }
        else if (pI < rI) {
          let iI = II[JI++];
          iI && (pI += iI.size)
        } else {
          let JI = II[--iI];
          JI && (rI += JI.size)
        }
        let mI = 0;
        return null == II[JI - 1] ? (mI = 1, JI--) : null == II[JI] && (mI = 1, iI++), new zp(Yp.of(II.slice(0, JI)), mI, Yp.of(II.slice(iI)))
      }
    }

    function Rp(II, JI) {
      return II == JI ? II : (II.constructor != JI.constructor && (sp = !0), JI)
    }
    Yp.prototype.size = 1;
    const Qp = bI.replace({});
    class Up extends Yp {
      constructor(II, JI, iI) {
        super(II, JI), this.deco = iI, this.spaceAbove = 0
      }
      mainBlock(II, JI) {
        return new dp(JI, this.length, II + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(II, JI, iI, pI) {
        return this.spaceAbove && II < iI + this.spaceAbove ? new dp(pI, 0, iI, this.spaceAbove, Qp) : this.mainBlock(iI, pI)
      }
      lineAt(II, JI, iI, pI, rI) {
        let mI = this.mainBlock(pI, rI);
        return this.spaceAbove ? this.blockAt(0, iI, pI, rI).join(mI) : mI
      }
      forEachLine(II, JI, iI, pI, rI, mI) {
        II <= rI + this.length && JI >= rI && mI(this.lineAt(0, ap.ByPos, iI, pI, rI))
      }
      setMeasuredHeight(II) {
        let JI = II.heights[II.index++];
        JI < 0 ? (this.spaceAbove = -JI, JI = II.heights[II.index++]) : this.spaceAbove = 0, this.setHeight(JI)
      }
      updateHeight(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = arguments.length > 3 ? arguments[3] : void 0;
        return iI && iI.from <= JI && iI.more && this.setMeasuredHeight(iI), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class lp extends Up {
      constructor(II, JI, iI) {
        super(II, JI, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = iI
      }
      mainBlock(II, JI) {
        return new dp(JI, this.length, II + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(II, JI, iI) {
        let pI = iI[0];
        return 1 == iI.length && (pI instanceof lp || pI instanceof vp && 4 & pI.flags) && Math.abs(this.length - pI.length) < 10 ? (pI instanceof vp ? pI = new lp(pI.length, this.height, this.spaceAbove) : pI.height = this.height, this.outdated || (pI.outdated = !1), pI) : Yp.of(iI)
      }
      updateHeight(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pI = arguments.length > 3 ? arguments[3] : void 0;
        return pI && pI.from <= JI && pI.more ? this.setMeasuredHeight(pI) : (iI || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, II.heightForLine(this.length - this.collapsed)) + this.breaks * II.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class vp extends Yp {
      constructor(II) {
        super(II, 0)
      }
      heightMetrics(II, JI) {
        let iI, pI = II.doc.lineAt(JI).number,
          rI = II.doc.lineAt(JI + this.length).number,
          mI = rI - pI + 1,
          EI = 0;
        if (II.lineWrapping) {
          let JI = Math.min(this.height, II.lineHeight * mI);
          iI = JI / mI, this.length > mI + 1 && (EI = (this.height - JI) / (this.length - mI - 1))
        } else iI = this.height / mI;
        return {
          firstLine: pI,
          lastLine: rI,
          perLine: iI,
          perChar: EI
        }
      }
      blockAt(II, JI, iI, pI) {
        let {
          firstLine: rI,
          lastLine: mI,
          perLine: EI,
          perChar: gI
        } = this.heightMetrics(JI, pI);
        if (JI.lineWrapping) {
          let rI = pI + (II < JI.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (II - iI) / this.height)) * this.length)),
            mI = JI.doc.lineAt(rI),
            wI = EI + mI.length * gI,
            MI = Math.max(iI, II - wI / 2);
          return new dp(mI.from, mI.length, MI, wI, 0)
        } {
          let pI = Math.max(0, Math.min(mI - rI, Math.floor((II - iI) / EI))),
            {
              from: gI,
              length: wI
            } = JI.doc.line(rI + pI);
          return new dp(gI, wI, iI + EI * pI, EI, 0)
        }
      }
      lineAt(II, JI, iI, pI, rI) {
        if (JI == ap.ByHeight) return this.blockAt(II, iI, pI, rI);
        if (JI == ap.ByPosNoHeight) {
          let {
            from: JI,
            to: pI
          } = iI.doc.lineAt(II);
          return new dp(JI, pI - JI, 0, 0, 0)
        }
        let {
          firstLine: mI,
          perLine: EI,
          perChar: gI
        } = this.heightMetrics(iI, rI), wI = iI.doc.lineAt(II), MI = EI + wI.length * gI, uI = wI.number - mI, xI = pI + EI * uI + gI * (wI.from - rI - uI);
        return new dp(wI.from, wI.length, Math.max(pI, Math.min(xI, pI + this.height - MI)), MI, 0)
      }
      forEachLine(II, JI, iI, pI, rI, mI) {
        II = Math.max(II, rI), JI = Math.min(JI, rI + this.length);
        let {
          firstLine: EI,
          perLine: gI,
          perChar: wI
        } = this.heightMetrics(iI, rI);
        for (let MI = II, uI = pI; MI <= JI;) {
          let JI = iI.doc.lineAt(MI);
          if (MI == II) {
            let iI = JI.number - EI;
            uI += gI * iI + wI * (II - rI - iI)
          }
          let pI = gI + wI * JI.length;
          mI(new dp(JI.from, JI.length, uI, pI, 0)), uI += pI, MI = JI.to + 1
        }
      }
      replace(II, JI, iI) {
        let pI = this.length - JI;
        if (pI > 0) {
          let II = iI[iI.length - 1];
          II instanceof vp ? iI[iI.length - 1] = new vp(II.length + pI) : iI.push(null, new vp(pI - 1))
        }
        if (II > 0) {
          let JI = iI[0];
          JI instanceof vp ? iI[0] = new vp(II + JI.length) : iI.unshift(new vp(II - 1), null)
        }
        return Yp.of(iI)
      }
      decomposeLeft(II, JI) {
        JI.push(new vp(II - 1), null)
      }
      decomposeRight(II, JI) {
        JI.push(null, new vp(this.length - II - 1))
      }
      updateHeight(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pI = arguments.length > 3 ? arguments[3] : void 0,
          rI = JI + this.length;
        if (pI && pI.from <= JI + this.length && pI.more) {
          let iI = [],
            mI = Math.max(JI, pI.from),
            EI = -1;
          for (pI.from > JI && iI.push(new vp(pI.from - JI - 1).updateHeight(II, JI)); mI <= rI && pI.more;) {
            let JI = II.doc.lineAt(mI).length;
            iI.length && iI.push(null);
            let rI = pI.heights[pI.index++],
              gI = 0;
            rI < 0 && (gI = -rI, rI = pI.heights[pI.index++]), -1 == EI ? EI = rI : Math.abs(rI - EI) >= Op && (EI = -2);
            let wI = new lp(JI, rI, gI);
            wI.outdated = !1, iI.push(wI), mI += JI + 1
          }
          mI <= rI && iI.push(null, new vp(rI - mI).updateHeight(II, mI));
          let gI = Yp.of(iI);
          return (EI < 0 || Math.abs(gI.height - this.height) >= Op || Math.abs(EI - this.heightMetrics(II, JI).perLine) >= Op) && (sp = !0), Rp(this, gI)
        }
        return (iI || this.outdated) && (this.setHeight(II.heightForGap(JI, JI + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class zp extends Yp {
      constructor(II, JI, iI) {
        super(II.length + JI + iI.length, II.height + iI.height, JI | (II.outdated || iI.outdated ? 2 : 0)), this.left = II, this.right = iI, this.size = II.size + iI.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(II, JI, iI, pI) {
        let rI = iI + this.left.height;
        return II < rI ? this.left.blockAt(II, JI, iI, pI) : this.right.blockAt(II, JI, rI, pI + this.left.length + this.break)
      }
      lineAt(II, JI, iI, pI, rI) {
        let mI = pI + this.left.height,
          EI = rI + this.left.length + this.break,
          gI = JI == ap.ByHeight ? II < mI : II < EI,
          wI = gI ? this.left.lineAt(II, JI, iI, pI, rI) : this.right.lineAt(II, JI, iI, mI, EI);
        if (this.break || (gI ? wI.to < EI : wI.from > EI)) return wI;
        let MI = JI == ap.ByPosNoHeight ? ap.ByPosNoHeight : ap.ByPos;
        return gI ? wI.join(this.right.lineAt(EI, MI, iI, mI, EI)) : this.left.lineAt(EI, MI, iI, pI, rI).join(wI)
      }
      forEachLine(II, JI, iI, pI, rI, mI) {
        let EI = pI + this.left.height,
          gI = rI + this.left.length + this.break;
        if (this.break) II < gI && this.left.forEachLine(II, JI, iI, pI, rI, mI), JI >= gI && this.right.forEachLine(II, JI, iI, EI, gI, mI);
        else {
          let wI = this.lineAt(gI, ap.ByPos, iI, pI, rI);
          II < wI.from && this.left.forEachLine(II, wI.from - 1, iI, pI, rI, mI), wI.to >= II && wI.from <= JI && mI(wI), JI > wI.to && this.right.forEachLine(wI.to + 1, JI, iI, EI, gI, mI)
        }
      }
      replace(II, JI, iI) {
        let pI = this.left.length + this.break;
        if (JI < pI) return this.balanced(this.left.replace(II, JI, iI), this.right);
        if (II > this.left.length) return this.balanced(this.left, this.right.replace(II - pI, JI - pI, iI));
        let rI = [];
        II > 0 && this.decomposeLeft(II, rI);
        let mI = rI.length;
        for (let EI of iI) rI.push(EI);
        if (II > 0 && Bp(rI, mI - 1), JI < this.length) {
          let II = rI.length;
          this.decomposeRight(JI, rI), Bp(rI, II)
        }
        return Yp.of(rI)
      }
      decomposeLeft(II, JI) {
        let iI = this.left.length;
        if (II <= iI) return this.left.decomposeLeft(II, JI);
        JI.push(this.left), this.break && (iI++, II >= iI && JI.push(null)), II > iI && this.right.decomposeLeft(II - iI, JI)
      }
      decomposeRight(II, JI) {
        let iI = this.left.length,
          pI = iI + this.break;
        if (II >= pI) return this.right.decomposeRight(II - pI, JI);
        II < iI && this.left.decomposeRight(II, JI), this.break && II < pI && JI.push(null), JI.push(this.right)
      }
      balanced(II, JI) {
        return II.size > 2 * JI.size || JI.size > 2 * II.size ? Yp.of(this.break ? [II, null, JI] : [II, JI]) : (this.left = Rp(this.left, II), this.right = Rp(this.right, JI), this.setHeight(II.height + JI.height), this.outdated = II.outdated || JI.outdated, this.size = II.size + JI.size, this.length = II.length + this.break+JI.length, this)
      }
      updateHeight(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pI = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: rI,
            right: mI
          } = this,
          EI = JI + rI.length + this.break,
          gI = null;
        return pI && pI.from <= JI + rI.length && pI.more ? gI = rI = rI.updateHeight(II, JI, iI, pI) : rI.updateHeight(II, JI, iI), pI && pI.from <= EI + mI.length && pI.more ? gI = mI = mI.updateHeight(II, EI, iI, pI) : mI.updateHeight(II, EI, iI), gI ? this.balanced(rI, mI) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function Bp(II, JI) {
      let iI, pI;
      null == II[JI] && (iI = II[JI - 1]) instanceof vp && (pI = II[JI + 1]) instanceof vp && II.splice(JI - 1, 3, new vp(iI.length + 1 + pI.length))
    }
    class Ir {
      constructor(II, JI) {
        this.pos = II, this.oracle = JI, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = II
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(II, JI) {
        if (this.lineStart > -1) {
          let II = Math.min(JI, this.lineEnd),
            iI = this.nodes[this.nodes.length - 1];
          iI instanceof lp ? iI.length += II - this.pos : (II > this.pos || !this.isCovered) && this.nodes.push(new lp(II - this.pos, -1, 0)), this.writtenTo = II, JI > II && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = JI
      }
      point(II, JI, iI) {
        if (II < JI || iI.heightRelevant) {
          let pI = iI.widget ? iI.widget.estimatedHeight : 0,
            rI = iI.widget ? iI.widget.lineBreaks : 0;
          pI < 0 && (pI = this.oracle.lineHeight);
          let mI = JI - II;
          iI.block ? this.CrI(new Up(mI, pI, iI)) : (mI || rI || pI >= 5) && this.addLineDeco(pI, rI, mI)
        } else JI > II && this.span(II, JI);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: II,
          to: JI
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = II, this.lineEnd = JI, this.writtenTo < II && ((this.writtenTo < II - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, II - 1)), this.nodes.push(null)), this.pos > II && this.nodes.push(new lp(this.pos - II, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(II, JI) {
        let iI = new vp(JI - II);
        return this.oracle.doc.lineAt(II).to == JI && (iI.flags |= 4), iI
      }
      ensureLine() {
        this.enterLine();
        let II = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (II instanceof lp) return II;
        let JI = new lp(0, -1, 0);
        return this.nodes.push(JI), JI
      }
      CrI(II) {
        this.enterLine();
        let JI = II.deco;
        JI && JI.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(II), this.writtenTo = this.pos = this.pos + II.length, JI && JI.endSide > 0 && (this.covering = II)
      }
      addLineDeco(II, JI, iI) {
        let pI = this.ensureLine();
        pI.length += iI, pI.collapsed += iI, pI.widgetHeight = Math.max(pI.widgetHeight, II), pI.breaks += JI, this.writtenTo = this.pos = this.pos + iI
      }
      finish(II) {
        let JI = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || JI instanceof lp || this.isCovered ? (this.writtenTo < this.pos || null == JI) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new lp(0, -1, 0));
        let iI = II;
        for (let pI of this.nodes) pI instanceof lp && pI.updateHeight(this.oracle, iI), iI += pI ? pI.length : 1;
        return this.nodes
      }
      static build(II, JI, iI, rI) {
        let mI = new Ir(iI, II);
        return pI.v.spans(JI, iI, rI, mI, 0), mI.finish(iI)
      }
    }
    class Jr {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(II, JI, iI, pI) {
        (II < JI || iI && iI.heightRelevant || pI && pI.heightRelevant) && fI(II, JI, this.changes, 5)
      }
    }

    function ir(II, JI) {
      let iI = II.getBoundingClientRect(),
        pI = II.ownerDocument,
        rI = pI.defaultView || window,
        mI = Math.max(0, iI.left),
        EI = Math.min(rI.innerWidth, iI.right),
        gI = Math.max(0, iI.top),
        wI = Math.min(rI.innerHeight, iI.bottom);
      for (let MI = II.parentNode; MI && MI != pI.body;)
        if (1 == MI.nodeType) {
          let JI = MI,
            iI = window.getComputedStyle(JI);
          if ((JI.scrollHeight > JI.clientHeight || JI.scrollWidth > JI.clientWidth) && "visible" != iI.overflow) {
            let iI = JI.getBoundingClientRect();
            mI = Math.max(mI, iI.left), EI = Math.min(EI, iI.right), gI = Math.max(gI, iI.top), wI = Math.min(MI == II.parentNode ? rI.innerHeight : wI, iI.bottom)
          }
          MI = "absolute" == iI.position || "fixed" == iI.position ? JI.offsetParent : JI.parentNode
        } else {
          if (11 != MI.nodeType) break;
          MI = MI.host
        } return {
        left: mI - iI.left,
        right: Math.max(mI, EI) - iI.left,
        top: gI - (iI.top + JI),
        bottom: Math.max(gI, wI) - (iI.top + JI)
      }
    }

    function pr(II, JI) {
      let iI = II.getBoundingClientRect();
      return {
        left: 0,
        right: iI.right - iI.left,
        top: JI,
        bottom: iI.bottom - (iI.top + JI)
      }
    }
    class rr {
      constructor(II, JI, iI, pI) {
        this.from = II, this.to = JI, this.size = iI, this.displaySize = pI
      }
      static same(II, JI) {
        if (II.length != JI.length) return !1;
        for (let iI = 0; iI < II.length; iI++) {
          let pI = II[iI],
            rI = JI[iI];
          if (pI.from != rI.from || pI.to != rI.to || pI.size != rI.size) return !1
        }
        return !0
      }
      draw(II, JI) {
        return bI.replace({
          widget: new mr(this.displaySize * (JI ? II.scaleY : II.scaleX), JI)
        }).range(this.from, this.to)
      }
    }
    class mr extends AI {
      constructor(II, JI) {
        super(), this.size = II, this.vertical = JI
      }
      eq(II) {
        return II.size == this.size && II.vertical == this.vertical
      }
      toDOM() {
        let II = document.createElement("div");
        return this.vertical ? II.style.height = this.size + "px" : (II.style.width = this.size + "px", II.style.height = "2px", II.style.display = "inline-block"), II
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class Er {
      constructor(II, JI) {
        this.view = II, this.state = JI, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = ur, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = MJ.LTR, this.ciI = [], this.mustEnforceCursorAssoc = !1;
        let iI = JI.facet(BJ).some((II => "function" != typeof II && "cm-lineWrapping" == II.class));
        this.heightOracle = new Sp(iI), this.stateDeco = xr(JI), this.heightMap = Yp.empty().applyChanges(this.stateDeco, pI.B.empty, this.heightOracle.setDoc(JI.doc), [new ui(0, 0, 0, JI.doc.length)]);
        for (let pI = 0; pI < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); pI++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = bI.set(this.lineGaps.map((II => II.draw(this, !1)))), this.scrollParent = II.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let II = [this.viewport],
          {
            main: JI
          } = this.state.selection;
        for (let iI = 0; iI <= 1; iI++) {
          let pI = iI ? JI.head : JI.anchor;
          if (!II.some((II => {
              let {
                from: JI,
                to: iI
              } = II;
              return pI >= JI && pI <= iI
            }))) {
            let {
              from: JI,
              to: iI
            } = this.lineBlockAt(pI);
            II.push(new gr(JI, iI))
          }
        }
        return this.viewports = II.sort(((II, JI) => II.from - JI.from)), this.updateScaler()
      }
      updateScaler() {
        let II = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? ur : new kr(this.heightOracle, this.heightMap, this.viewports), II.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (II => {
          this.viewportLines.push(er(II, this.scaler))
        }))
      }
      update(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = II.state;
        let iI = this.stateDeco;
        this.stateDeco = xr(this.state);
        let rI = II.changedRanges,
          mI = ui.extendWithRanges(rI, function(II, JI, iI) {
            let rI = new Jr;
            return pI.v.compare(II, JI, iI, rI, 0), rI.changes
          }(iI, this.stateDeco, II ? II.changes : pI.ChangeSet.empty(this.state.doc.length))),
          EI = this.heightMap.height,
          gI = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        tp(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, II.startState.doc, this.heightOracle.setDoc(this.state.doc), mI), (this.heightMap.height != EI || sp) && (II.flags |= 2), gI ? (this.scrollAnchorPos = II.changes.mapPos(gI.from, -1), this.scrollAnchorHeight = gI.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = EI);
        let wI = mI.length ? this.mapViewport(this.viewport, II.changes) : this.viewport;
        (JI && (JI.range.head < wI.from || JI.range.head > wI.to) || !this.viewportIsAppropriate(wI)) && (wI = this.getViewport(0, JI));
        let MI = wI.from != this.viewport.from || wI.to != this.viewport.to;
        this.viewport = wI, II.flags |= this.updateForViewport(), (MI || !II.changes.empty || 2 & II.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, II.changes))), II.flags |= this.computeVisibleRanges(II.changes), JI && (this.scrollTarget = JI), !this.mustEnforceCursorAssoc && (II.selectionSet || II.focusChanged) && II.view.lineWrapping && II.state.selection.main.empty && II.state.selection.main.assoc && !II.state.facet(SJ) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: II
        } = this, JI = II.contentDOM, iI = window.getComputedStyle(JI), rI = this.heightOracle, mI = iI.whiteSpace;
        this.defaultTextDirection = "rtl" == iI.direction ? MJ.RTL : MJ.LTR;
        let EI = this.heightOracle.mustRefreshForWrapping(mI) || "refresh" === this.mustMeasureContent,
          gI = JI.getBoundingClientRect(),
          wI = EI || this.mustMeasureContent || this.contentDOMHeight != gI.height;
        this.contentDOMHeight = gI.height, this.mustMeasureContent = !1;
        let MI = 0,
          uI = 0;
        if (gI.width && gI.height) {
          let {
            scaleX: II,
            scaleY: iI
          } = vI(JI, gI);
          (II > .005 && Math.abs(this.scaleX - II) > .005 || iI > .005 && Math.abs(this.scaleY - iI) > .005) && (this.scaleX = II, this.scaleY = iI, MI |= 16, EI = wI = !0)
        }
        let xI = (parseInt(iI.paddingTop) || 0) * this.scaleY,
          kI = (parseInt(iI.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == xI && this.paddingBottom == kI || (this.paddingTop = xI, this.paddingBottom = kI, MI |= 18), this.editorWidth != II.scrollDOM.clientWidth && (rI.lineWrapping && (wI = !0), this.editorWidth = II.scrollDOM.clientWidth, MI |= 16);
        let eI = zI(this.view.contentDOM, !1).y;
        eI != this.scrollParent && (this.scrollParent = eI, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let PI = this.getScrollOffset();
        this.scrollOffset != PI && (this.scrollAnchorHeight = -1, this.scrollOffset = PI), this.scrolledToBottom = mJ(this.scrollParent || II.win);
        let DI = (this.printing ? pr : ir)(JI, this.paddingTop),
          LI = DI.top - this.pixelViewport.top,
          XI = DI.bottom - this.pixelViewport.bottom;
        this.pixelViewport = DI;
        let HI = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (HI != this.inView && (this.inView = HI, HI && (wI = !0)), !this.inView && !this.scrollTarget && ! function(II) {
            let JI = II.getBoundingClientRect(),
              iI = II.ownerDocument.defaultView || window;
            return JI.left < iI.innerWidth && JI.right > 0 && JI.top < iI.innerHeight && JI.bottom > 0
          }(II.dom)) return 0;
        let qI = gI.width;
        if (this.contentDOMWidth == qI && this.editorHeight == II.scrollDOM.clientHeight || (this.contentDOMWidth = gI.width, this.editorHeight = II.scrollDOM.clientHeight, MI |= 16), wI) {
          let JI = II.docView.measureVisibleLineHeights(this.viewport);
          if (rI.mustRefreshForHeights(JI) && (EI = !0), EI || rI.lineWrapping && Math.abs(qI - this.contentDOMWidth) > rI.charWidth) {
            let {
              lineHeight: iI,
              charWidth: pI,
              textHeight: gI
            } = II.docView.measureTextSize();
            EI = iI > 0 && rI.refresh(mI, iI, pI, gI, Math.max(5, qI / pI), JI), EI && (II.docView.minWidth = 0, MI |= 16)
          }
          LI > 0 && XI > 0 ? uI = Math.max(LI, XI) : LI < 0 && XI < 0 && (uI = Math.min(LI, XI)), tp();
          for (let iI of this.viewports) {
            let mI = iI.from == this.viewport.from ? JI : II.docView.measureVisibleLineHeights(iI);
            this.heightMap = (EI ? Yp.empty().applyChanges(this.stateDeco, pI.B.empty, this.heightOracle, [new ui(0, 0, 0, II.state.doc.length)]) : this.heightMap).updateHeight(rI, 0, EI, new Tp(iI.from, mI))
          }
          sp && (MI |= 2)
        }
        let hI = !this.viewportIsAppropriate(this.viewport, uI) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return hI && (2 & MI && (MI |= this.updateScaler()), this.viewport = this.getViewport(uI, this.scrollTarget), MI |= this.updateForViewport()), (2 & MI || hI) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(EI ? [] : this.lineGaps, II)), MI |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, II.docView.enforceCursorAssoc()), MI
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(II, JI) {
        let iI = .5 - Math.max(-.5, Math.min(.5, II / 1e3 / 2)),
          pI = this.heightMap,
          rI = this.heightOracle,
          {
            visibleTop: mI,
            visibleBottom: EI
          } = this,
          gI = new gr(pI.lineAt(mI - 1e3 * iI, ap.ByHeight, rI, 0, 0).from, pI.lineAt(EI + 1e3 * (1 - iI), ap.ByHeight, rI, 0, 0).to);
        if (JI) {
          let {
            head: II
          } = JI.range;
          if (II < gI.from || II > gI.to) {
            let iI, mI = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              EI = pI.lineAt(II, ap.ByPos, rI, 0, 0);
            iI = "center" == JI.y ? (EI.top + EI.bottom) / 2 - mI / 2 : "start" == JI.y || "nearest" == JI.y && II < gI.from ? EI.top : EI.bottom - mI, gI = new gr(pI.lineAt(iI - 500, ap.ByHeight, rI, 0, 0).from, pI.lineAt(iI + mI + 500, ap.ByHeight, rI, 0, 0).to)
          }
        }
        return gI
      }
      mapViewport(II, JI) {
        let iI = JI.mapPos(II.from, -1),
          pI = JI.mapPos(II.to, 1);
        return new gr(this.heightMap.lineAt(iI, ap.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(pI, ap.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(II) {
        let {
          from: JI,
          to: iI
        } = II, pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: rI
        } = this.heightMap.lineAt(JI, ap.ByPos, this.heightOracle, 0, 0), {
          bottom: mI
        } = this.heightMap.lineAt(iI, ap.ByPos, this.heightOracle, 0, 0), {
          visibleTop: EI,
          visibleBottom: gI
        } = this;
        return (0 == JI || rI <= EI - Math.max(10, Math.min(-pI, 250))) && (iI == this.state.doc.length || mI >= gI + Math.max(10, Math.min(pI, 250))) && rI > EI - 2e3 && mI < gI + 2e3
      }
      mapLineGaps(II, JI) {
        if (!II.length || JI.empty) return II;
        let iI = [];
        for (let pI of II) JI.touchesRange(pI.from, pI.to) || iI.push(new rr(JI.mapPos(pI.from), JI.mapPos(pI.to), pI.size, pI.displaySize));
        return iI
      }
      ensureLineGaps(II, JI) {
        let iI = this.heightOracle.lineWrapping,
          rI = iI ? 1e4 : 2e3,
          mI = rI >> 1,
          EI = rI << 1;
        if (this.defaultTextDirection != MJ.LTR && !iI) return [];
        let gI = [],
          wI = (rI, EI, MI, uI) => {
            if (EI - rI < mI) return;
            let xI = this.state.selection.main,
              kI = [xI.from];
            xI.empty || kI.push(xI.to);
            for (let II of kI)
              if (II > rI && II < EI) return wI(rI, II - 10, MI, uI), void wI(II + 10, EI, MI, uI);
            let eI = function(II, JI) {
              for (let iI of II)
                if (JI(iI)) return iI;
              return
            }(II, (II => II.from >= MI.from && II.to <= MI.to && Math.abs(II.from - rI) < mI && Math.abs(II.to - EI) < mI && !kI.some((JI => II.from < JI && II.to > JI))));
            if (!eI) {
              if (EI < MI.to && JI && iI && JI.ciI.some((II => II.from <= EI && II.to >= EI))) {
                let II = JI.moveToLineBoundary(pI.k.cursor(EI), !1, !0).head;
                II > rI && (EI = II)
              }
              let II = this.gapSize(MI, rI, EI, uI);
              eI = new rr(rI, EI, II, iI || II < 2e6 ? II : 2e6)
            }
            gI.push(eI)
          },
          MI = JI => {
            if (JI.length < EI || JI.type != VI.Text) return;
            let mI = function(II, JI, iI) {
              let rI = [],
                mI = II,
                EI = 0;
              pI.v.spans(iI, II, JI, {
                span() {},
                point(II, JI) {
                  II > mI && (rI.push({
                    from: mI,
                    to: II
                  }), EI += II - mI), mI = JI
                }
              }, 20), mI < JI && (rI.push({
                from: mI,
                to: JI
              }), EI += JI - mI);
              return {
                total: EI,
                Lk: rI
              }
            }(JI.from, JI.to, this.stateDeco);
            if (mI.total < EI) return;
            let gI, MI, uI = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (iI) {
              let II, iI, pI = rI / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != uI) {
                let rI = Mr(mI, uI),
                  EI = ((this.visibleBottom - this.visibleTop) / 2 + pI) / JI.height;
                II = rI - EI, iI = rI + EI
              } else II = (this.visibleTop - JI.top - pI) / JI.height, iI = (this.visibleBottom - JI.top + pI) / JI.height;
              gI = wr(mI, II), MI = wr(mI, iI)
            } else {
              let iI = mI.total * this.heightOracle.charWidth,
                pI = rI * this.heightOracle.charWidth,
                EI = 0;
              if (iI > 2e6)
                for (let rI of II) rI.from >= JI.from && rI.from < JI.to && rI.size != rI.displaySize && rI.from * this.heightOracle.charWidth + EI < this.pixelViewport.left && (EI = rI.size - rI.displaySize);
              let wI, xI, kI = this.pixelViewport.left + EI,
                eI = this.pixelViewport.right + EI;
              if (null != uI) {
                let II = Mr(mI, uI),
                  JI = ((eI - kI) / 2 + pI) / iI;
                wI = II - JI, xI = II + JI
              } else wI = (kI - pI) / iI, xI = (eI + pI) / iI;
              gI = wr(mI, wI), MI = wr(mI, xI)
            }
            gI > JI.from && wI(JI.from, gI, JI, mI), MI < JI.to && wI(MI, JI.to, JI, mI)
          };
        for (let pI of this.viewportLines) Array.isArray(pI.type) ? pI.type.forEach(MI) : MI(pI);
        return gI
      }
      gapSize(II, JI, iI, pI) {
        let rI = Mr(pI, iI) - Mr(pI, JI);
        return this.heightOracle.lineWrapping ? II.height * rI : pI.total * this.heightOracle.charWidth * rI
      }
      updateLineGaps(II) {
        rr.same(II, this.lineGaps) || (this.lineGaps = II, this.lineGapDeco = bI.set(II.map((II => II.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(II) {
        let JI = this.stateDeco;
        this.lineGaps.length && (JI = JI.concat(this.lineGapDeco));
        let iI = [];
        pI.v.spans(JI, this.viewport.from, this.viewport.to, {
          span(II, JI) {
            iI.push({
              from: II,
              to: JI
            })
          },
          point() {}
        }, 20);
        let rI = 0;
        if (iI.length != this.ciI.length) rI = 12;
        else
          for (let pI = 0; pI < iI.length && !(8 & rI); pI++) {
            let JI = this.ciI[pI],
              mI = iI[pI];
            JI.from == mI.from && JI.to == mI.to || (rI |= 4, II && II.mapPos(JI.from, -1) == mI.from && II.mapPos(JI.to, 1) == mI.to || (rI |= 8))
          }
        return this.ciI = iI, rI
      }
      lineBlockAt(II) {
        return II >= this.viewport.from && II <= this.viewport.to && this.viewportLines.find((JI => JI.from <= II && JI.to >= II)) || er(this.heightMap.lineAt(II, ap.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(II) {
        return II >= this.viewportLines[0].top && II <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((JI => JI.top <= II && JI.bottom >= II)) || er(this.heightMap.lineAt(this.scaler.fromDOM(II), ap.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(II) {
        let JI = this.lineBlockAtHeight(II + 8);
        return JI.from >= this.viewport.from || this.viewportLines[0].top - II > 200 ? JI : this.viewportLines[0]
      }
      elementAtHeight(II) {
        return er(this.heightMap.blockAt(this.scaler.fromDOM(II), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class gr {
      constructor(II, JI) {
        this.from = II, this.to = JI
      }
    }

    function wr(II, JI) {
      let {
        total: iI,
        Lk: pI
      } = II;
      if (JI <= 0) return pI[0].from;
      if (JI >= 1) return pI[pI.length - 1].to;
      let rI = Math.floor(iI * JI);
      for (let mI = 0;; mI++) {
        let {
          from: II,
          to: JI
        } = pI[mI], iI = JI - II;
        if (rI <= iI) return II + rI;
        rI -= iI
      }
    }

    function Mr(II, JI) {
      let iI = 0;
      for (let {
          from: pI,
          to: rI
        }
        of II.Lk) {
        if (JI <= rI) {
          iI += JI - pI;
          break
        }
        iI += rI - pI
      }
      return iI / II.total
    }
    const ur = {
      toDOM: II => II,
      fromDOM: II => II,
      scale: 1,
      eq(II) {
        return II == this
      }
    };

    function xr(II) {
      let JI = II.facet(Ii).filter((II => "function" != typeof II)),
        iI = II.facet(ii).filter((II => "function" != typeof II));
      return iI.length && JI.push(pI.v.join(iI)), JI
    }
    class kr {
      constructor(II, JI, iI) {
        let pI = 0,
          rI = 0,
          mI = 0;
        this.viewports = iI.map((iI => {
          let {
            from: rI,
            to: mI
          } = iI, EI = JI.lineAt(rI, ap.ByPos, II, 0, 0).top, gI = JI.lineAt(mI, ap.ByPos, II, 0, 0).bottom;
          return pI += gI - EI, {
            from: rI,
            to: mI,
            top: EI,
            bottom: gI,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - pI) / (JI.height - pI);
        for (let EI of this.viewports) EI.domTop = mI + (EI.top - rI) * this.scale, mI = EI.domBottom = EI.domTop + (EI.bottom - EI.top), rI = EI.bottom
      }
      toDOM(II) {
        for (let JI = 0, iI = 0, pI = 0;; JI++) {
          let rI = JI < this.viewports.length ? this.viewports[JI] : null;
          if (!rI || II < rI.top) return pI + (II - iI) * this.scale;
          if (II <= rI.bottom) return rI.domTop + (II - rI.top);
          iI = rI.bottom, pI = rI.domBottom
        }
      }
      fromDOM(II) {
        for (let JI = 0, iI = 0, pI = 0;; JI++) {
          let rI = JI < this.viewports.length ? this.viewports[JI] : null;
          if (!rI || II < rI.domTop) return iI + (II - pI) / this.scale;
          if (II <= rI.domBottom) return rI.top + (II - rI.domTop);
          iI = rI.bottom, pI = rI.domBottom
        }
      }
      eq(II) {
        return II instanceof kr && (this.scale == II.scale && this.viewports.length == II.viewports.length && this.viewports.every(((JI, iI) => JI.from == II.viewports[iI].from && JI.to == II.viewports[iI].to)))
      }
    }

    function er(II, JI) {
      if (1 == JI.scale) return II;
      let iI = JI.toDOM(II.top),
        pI = JI.toDOM(II.bottom);
      return new dp(II.from, II.length, iI, pI - iI, Array.isArray(II._content) ? II._content.map((II => er(II, JI))) : II._content)
    }
    const Pr = pI.n.define({
        combine: II => II.join(" ")
      }),
      Dr = pI.n.define({
        combine: II => II.indexOf(!0) > -1
      }),
      Lr = rI.d.newName(),
      Xr = rI.d.newName(),
      Hr = rI.d.newName(),
      qr = {
        "&light": "." + Xr,
        "&dark": "." + Hr
      };

    function hr(II, JI, iI) {
      return new rI.d(JI, {
        finish: JI => /&/.test(JI) ? JI.replace(/&\w*/, (JI => {
          if ("&" == JI) return II;
          if (!iI || !iI[JI]) throw new RangeError(`Unsupported selector: ${JI}`);
          return iI[JI]
        })) : II + " " + JI
      })
    }
    const Zr = hr("." + Lr, {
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
      }, qr),
      Kr = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      yr = yI.ie && yI.ie_version <= 11;
    class cr {
      constructor(II) {
        this.view = II, this.active = !1, this.editContext = null, this.selectionRange = new BI, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = II.contentDOM, this.observer = new MutationObserver((JI => {
          for (let II of JI) this.queue.push(II);
          (yI.ie && yI.ie_version <= 11 || yI.ios && II.composing) && JI.some((II => "childList" == II.type && II.removedNodes.length || "characterData" == II.type && II.oldValue.length > II.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !yI.android || !1 === II.constructor.EDIT_CONTEXT || yI.chrome && yI.chrome_version < 126 || (this.editContext = new Fr(II), II.state.facet(RJ) && (II.contentDOM.editContext = this.editContext.editContext)), yr && (this.onCharData = II => {
          this.queue.push({
            target: II.target,
            type: "characterData",
            oldValue: II.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.mq = this.mq.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var II;
          (null === (II = this.view.docView) || void 0 === II ? void 0 : II.lastUpdate) < Date.now() - 75 && this.mq()
        })), this.resizeScroll.observe(II.scrollDOM)), this.addWindowListeners(this.win = II.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((II => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), II.length > 0 && II[II.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((II => {
          II.length > 0 && II[II.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(II) {
        this.view.inputState.runHandlers("scroll", II), this.intersecting && this.view.measure()
      }
      onScroll(II) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(II)
      }
      mq() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(II) {
        ("change" != II.type && II.type || II.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(II) {
        if (this.gapIntersection && (II.length != this.gaps.length || this.gaps.some(((JI, iI) => JI != II[iI])))) {
          this.gapIntersection.disconnect();
          for (let JI of II) this.gapIntersection.observe(JI);
          this.gaps = II
        }
      }
      onSelectionChange(II) {
        let JI = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: iI
        } = this, pI = this.selectionRange;
        if (iI.state.facet(RJ) ? iI.root.activeElement != this.dom : !TI(this.dom, pI)) return;
        let rI = pI.anchorNode && iI.docView.tile.nearest(pI.anchorNode);
        rI && rI.isWidget() && rI.widget.ignoreEvent(II) ? JI || (this.selectionChanged = !1) : (yI.ie && yI.ie_version <= 11 || yI.android && yI.chrome) && !iI.state.selection.main.empty && pI.focusNode && aI(pI.focusNode, pI.focusOffset, pI.anchorNode, pI.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: II
        } = this, JI = tI(II.root);
        if (!JI) return !1;
        let iI = yI.safari && 11 == II.root.nodeType && II.root.activeElement == this.dom && function(II, JI) {
          if (JI.getComposedRanges) {
            let iI = JI.getComposedRanges(II.root)[0];
            if (iI) return Cr(II, iI)
          }
          let iI = null;

          function pI(II) {
            II.preventDefault(), II.stopImmediatePropagation(), iI = II.getTargetRanges()[0]
          }
          return II.contentDOM.addEventListener("beforeinput", pI, !0), II.dom.ownerDocument.execCommand("indent"), II.contentDOM.removeEventListener("beforeinput", pI, !0), iI ? Cr(II, iI) : null
        }(this.view, JI) || JI;
        if (!iI || this.selectionRange.eq(iI)) return !1;
        let pI = TI(this.dom, iI);
        return pI && !this.selectionChanged && II.inputState.lastFocusTime > Date.now() - 200 && II.inputState.lastTouchTime < Date.now() - 300 && function(II, JI) {
          let iI = JI.focusNode,
            pI = JI.focusOffset;
          if (!iI || JI.anchorNode != iI || JI.anchorOffset != pI) return !1;
          for (pI = Math.min(pI, QI(iI));;)
            if (pI) {
              if (1 != iI.nodeType) return !1;
              let II = iI.childNodes[pI - 1];
              "false" == II.contentEditable ? pI-- : (iI = II, pI = QI(iI))
            } else {
              if (iI == II) return !0;
              pI = OI(iI), iI = iI.parentNode
            }
        }(this.dom, iI) ? (this.view.inputState.lastFocusTime = 0, II.docView.updateSelection(), !1) : (this.selectionRange.setRange(iI), pI && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(II, JI) {
        this.selectionRange.set(II.node, II.offset, JI.node, JI.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let II = 0,
          JI = null;
        for (let iI = this.dom; iI;)
          if (1 == iI.nodeType) !JI && II < this.scrollTargets.length && this.scrollTargets[II] == iI ? II++ : JI || (JI = this.scrollTargets.slice(0, II)), JI && JI.push(iI), iI = iI.assignedSlot || iI.parentNode;
          else {
            if (11 != iI.nodeType) break;
            iI = iI.host
          } if (II < this.scrollTargets.length && !JI && (JI = this.scrollTargets.slice(0, II)), JI) {
          for (let II of this.scrollTargets) II.removeEventListener("scroll", this.onScroll);
          for (let II of this.scrollTargets = JI) II.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(II) {
        if (!this.active) return II();
        try {
          return this.stop(), II()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, Kr), yr && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), yr && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(II, JI) {
        var iI;
        if (!this.delayedAndroidKey) {
          let II = () => {
            let II = this.delayedAndroidKey;
            if (II) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = II.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && II.force && rJ(this.dom, II.key, II.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(II)
        }
        this.delayedAndroidKey && "Enter" != II || (this.delayedAndroidKey = {
          key: II,
          keyCode: JI,
          force: this.lastChange < Date.now() - 50 || !!(null === (iI = this.delayedAndroidKey) || void 0 === iI ? void 0 : iI.force)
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
        for (let II of this.observer.takeRecords()) this.queue.push(II);
        return this.queue
      }
      processRecords() {
        let II = this.pendingRecords();
        II.length && (this.queue = []);
        let JI = -1,
          iI = -1,
          pI = !1;
        for (let rI of II) {
          let II = this.readMutation(rI);
          II && (II.typeOver && (pI = !0), -1 == JI ? ({
            from: JI,
            to: iI
          } = II) : (JI = Math.min(II.from, JI), iI = Math.max(II.to, iI)))
        }
        return {
          from: JI,
          to: iI,
          typeOver: pI
        }
      }
      readChange() {
        let {
          from: II,
          to: JI,
          typeOver: iI
        } = this.processRecords(), pI = this.selectionChanged && TI(this.dom, this.selectionRange);
        if (II < 0 && !pI) return null;
        II > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let rI = new rp(this.view, II, JI, iI);
        return this.view.docView.domChanged = {
          newSel: rI.newSel ? rI.newSel.main : null
        }, rI
      }
      flush() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        II && this.readSelectionRange();
        let JI = this.readChange();
        if (!JI) return this.view.requestMeasure(), !1;
        let iI = this.view.state,
          pI = Ep(this.view, JI);
        return this.view.state == iI && (JI.domChanged || JI.newSel && !Mp(this.view.state.selection, JI.newSel.main)) && this.view.update([]), pI
      }
      readMutation(II) {
        let JI = this.view.docView.tile.nearest(II.target);
        if (!JI || JI.isWidget()) return null;
        if (JI.markDirty("attributes" == II.type), "childList" == II.type) {
          let iI = nr(JI, II.previousSibling || II.target.previousSibling, -1),
            pI = nr(JI, II.nextSibling || II.target.nextSibling, 1);
          return {
            from: iI ? JI.posAfter(iI) : JI.posAtStart,
            to: pI ? JI.posBefore(pI) : JI.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == II.type ? {
          from: JI.posAtStart,
          to: JI.posAtEnd,
          typeOver: II.target.nodeValue == II.oldValue
        } : null
      }
      setWindow(II) {
        II != this.win && (this.removeWindowListeners(this.win), this.win = II, this.addWindowListeners(this.win))
      }
      addWindowListeners(II) {
        II.addEventListener("resize", this.mq), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : II.addEventListener("beforeprint", this.onPrint), II.addEventListener("scroll", this.onScroll), II.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(II) {
        II.removeEventListener("scroll", this.onScroll), II.removeEventListener("resize", this.mq), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : II.removeEventListener("beforeprint", this.onPrint), II.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(II) {
        this.editContext && (this.editContext.update(II), II.startState.facet(RJ) != II.state.facet(RJ) && (II.view.contentDOM.editContext = II.state.facet(RJ) ? this.editContext.editContext : null))
      }
      destroy() {
        var II, JI, iI;
        this.stop(), null === (II = this.intersection) || void 0 === II || II.disconnect(), null === (JI = this.gapIntersection) || void 0 === JI || JI.disconnect(), null === (iI = this.resizeScroll) || void 0 === iI || iI.disconnect();
        for (let pI of this.scrollTargets) pI.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function nr(II, JI, iI) {
      for (; JI;) {
        let pI = ei.get(JI);
        if (pI && pI.parent == II) return pI;
        let rI = JI.parentNode;
        JI = rI != II.dom ? rI : iI > 0 ? JI.nextSibling : JI.previousSibling
      }
      return null
    }

    function Cr(II, JI) {
      let iI = JI.startContainer,
        pI = JI.startOffset,
        rI = JI.endContainer,
        mI = JI.endOffset,
        EI = II.docView.domAtPos(II.state.selection.main.anchor, 1);
      return aI(EI.node, EI.offset, rI, mI) && ([iI, pI, rI, mI] = [rI, mI, iI, pI]), {
        anchorNode: iI,
        anchorOffset: pI,
        focusNode: rI,
        focusOffset: mI
      }
    }
    class Fr {
      constructor(II) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(II.state);
        let JI = this.editContext = new window.EditContext({
          text: II.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, II.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(II.state.selection.main.head)
        });
        this.handlers.textupdate = iI => {
          let rI = II.state.selection.main,
            {
              anchor: mI,
              head: EI
            } = rI,
            gI = this.toEditorPos(iI.updateRangeStart),
            wI = this.toEditorPos(iI.updateRangeEnd);
          II.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: iI.updateRangeStart,
            editorBase: gI,
            drifted: !1
          });
          let MI = wI - gI > iI.text.length;
          gI == this.from && mI < this.from ? gI = mI : wI == this.to && mI > this.to && (wI = mI);
          let uI = wp(II.state.sliceDoc(gI, wI), iI.text, (MI ? rI.from : rI.to) - gI, MI ? "end" : null);
          if (!uI) {
            let JI = pI.k.single(this.toEditorPos(iI.selectionStart), this.toEditorPos(iI.selectionEnd));
            return void(Mp(JI, rI) || II.dispatch({
              selection: JI,
              userEvent: "select"
            }))
          }
          let xI = {
            from: uI.from + gI,
            to: uI.toA + gI,
            insert: pI.B.of(iI.text.slice(uI.from, uI.toB).split("\n"))
          };
          if ((yI.mac || yI.android) && xI.from == EI - 1 && /^\. ?$/.test(iI.text) && "off" == II.contentDOM.getAttribute("autocorrect") && (xI = {
              from: gI,
              to: wI,
              insert: pI.B.of([iI.text.replace(".", " ")])
            }), this.pendingContextChange = xI, !II.state.readOnly) {
            let JI = this.to - this.from + (xI.to - xI.from + xI.insert.length);
            gp(II, xI, pI.k.single(this.toEditorPos(iI.selectionStart, JI), this.toEditorPos(iI.selectionEnd, JI)))
          }
          this.pendingContextChange && (this.revertPending(II.state), this.setSelection(II.state)), xI.from < xI.to && !xI.insert.length && II.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(JI.text.slice(Math.max(0, iI.updateRangeStart - 1), Math.min(JI.text.length, iI.updateRangeStart + 1))) && this.handlers.compositionend(iI)
        }, this.handlers.characterboundsupdate = iI => {
          let pI = [],
            rI = null;
          for (let JI = this.toEditorPos(iI.rangeStart), mI = this.toEditorPos(iI.rangeEnd); JI < mI; JI++) {
            let iI = II.coordsForChar(JI);
            rI = iI && new DOMRect(iI.left, iI.top, iI.right - iI.left, iI.bottom - iI.top) || rI || new DOMRect, pI.push(rI)
          }
          JI.updateCharacterBounds(iI.rangeStart, pI)
        }, this.handlers.textformatupdate = JI => {
          let iI = [];
          for (let II of JI.getTextFormats()) {
            let JI = II.underlineStyle,
              pI = II.underlineThickness;
            if (!/none/i.test(JI) && !/none/i.test(pI)) {
              let rI = this.toEditorPos(II.rangeStart),
                mI = this.toEditorPos(II.rangeEnd);
              if (rI < mI) {
                let II = `text-decoration: underline ${/^[a-z]/.test(JI)?JI+" ":"Dashed"==JI?"dashed ":"Squiggle"==JI?"wavy ":""}${/thin/i.test(pI)?1:2}px`;
                iI.push(bI.mark({
                  attributes: {
                    style: II
                  }
                }).range(rI, mI))
              }
            }
          }
          II.dispatch({
            effects: OJ.of(bI.set(iI))
          })
        }, this.handlers.compositionstart = () => {
          II.inputState.composing < 0 && (II.inputState.composing = 0, II.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (II.inputState.composing = -1, II.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: JI
            } = this.composing;
            this.composing = null, JI && this.reset(II.state)
          }
        };
        for (let iI in this.handlers) JI.addEventListener(iI, this.handlers[iI]);
        this.measureReq = {
          read: II => {
            this.editContext.updateControlBounds(II.contentDOM.getBoundingClientRect());
            let JI = tI(II.root);
            JI && JI.rangeCount && this.editContext.updateSelectionBounds(JI.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(II) {
        let JI = 0,
          iI = !1,
          pI = this.pendingContextChange;
        return II.changes.iterChanges(((rI, mI, EI, gI, wI) => {
          if (iI) return;
          let MI = wI.length - (mI - rI);
          if (pI && mI >= pI.to) {
            if (pI.from == rI && pI.to == mI && pI.insert.eq(wI)) return pI = this.pendingContextChange = null, JI += MI, void(this.to += MI);
            pI = null, this.revertPending(II.state)
          }
          if (rI += JI, (mI += JI) <= this.from) this.from += MI, this.to += MI;
          else if (rI < this.to) {
            if (rI < this.from || mI > this.to || this.to - this.from + wI.length > 3e4) return void(iI = !0);
            this.editContext.updateText(this.toContextPos(rI), this.toContextPos(mI), wI.toString()), this.to += MI
          }
          JI += MI
        })), pI && !iI && this.revertPending(II.state), !iI
      }
      update(II) {
        let JI = this.pendingContextChange,
          iI = II.startState.selection.main;
        this.composing && (this.composing.drifted || !II.changes.touchesRange(iI.from, iI.to) && II.transactions.some((II => !II.isUserEvent("input.type") && II.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = II.changes.mapPos(this.composing.editorBase)) : this.applyEdits(II) && this.rangeIsValid(II.state) ? (II.docChanged || II.selectionSet || JI) && this.setSelection(II.state) : (this.pendingContextChange = null, this.reset(II.state)), (II.geometryChanged || II.docChanged || II.selectionSet) && II.view.requestMeasure(this.measureReq)
      }
      resetRange(II) {
        let {
          head: JI
        } = II.selection.main;
        this.from = Math.max(0, JI - 1e4), this.to = Math.min(II.doc.length, JI + 1e4)
      }
      reset(II) {
        this.resetRange(II), this.editContext.updateText(0, this.editContext.text.length, II.doc.sliceString(this.from, this.to)), this.setSelection(II)
      }
      revertPending(II) {
        let JI = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(JI.from), this.toContextPos(JI.from + JI.insert.length), II.doc.sliceString(JI.from, JI.to))
      }
      setSelection(II) {
        let {
          main: JI
        } = II.selection, iI = this.toContextPos(Math.max(this.from, Math.min(this.to, JI.anchor))), pI = this.toContextPos(JI.head);
        this.editContext.selectionStart == iI && this.editContext.selectionEnd == pI || this.editContext.updateSelection(iI, pI)
      }
      rangeIsValid(II) {
        let {
          head: JI
        } = II.selection.main;
        return !(this.from > 0 && JI - this.from < 500 || this.to < II.doc.length && this.to - JI < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        II = Math.min(II, JI);
        let iI = this.composing;
        return iI && iI.drifted ? iI.editorBase + (II - iI.contextBase) : II + this.from
      }
      toContextPos(II) {
        let JI = this.composing;
        return JI && JI.drifted ? JI.contextBase + (II - JI.editorBase) : II - this.from
      }
      destroy() {
        for (let II in this.handlers) this.editContext.removeEventListener(II, this.handlers[II])
      }
    }
    class Nr {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get ciI() {
        return this.viewState.ciI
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
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var JI;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), II.parent && II.parent.appendChild(this.dom);
        let {
          dispatch: iI
        } = II;
        this.dispatchTransactions = II.dispatchTransactions || iI && (II => II.forEach((II => iI(II, this)))) || (II => this.update(II)), this.dispatch = this.dispatch.bind(this), this._root = II.root || function(II) {
          for (; II;) {
            if (II && (9 == II.nodeType || 11 == II.nodeType && II.host)) return II;
            II = II.assignedSlot || II.parentNode
          }
          return null
        }(II.parent) || document, this.viewState = new Er(this, II.state || pI.l.create(II)), II.scrollTo && II.scrollTo.is(aJ) && (this.viewState.scrollTarget = II.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(UJ).map((II => new vJ(II)));
        for (let pI of this.plugins) pI.update(this);
        this.observer = new cr(this), this.inputState = new xp(this), this.inputState.ensureHandlers(this.plugins), this.docView = new si(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (JI = document.fonts) || void 0 === JI ? void 0 : JI.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
        let rI = 1 == JI.length && JI[0] instanceof pI.D ? JI : 1 == JI.length && Array.isArray(JI[0]) ? JI[0] : [this.state.update(...JI)];
        this.dispatchTransactions(rI, this)
      }
      update(II) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let JI, iI = !1,
          rI = !1,
          mI = this.state;
        for (let pI of II) {
          if (pI.startState != mI) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          mI = pI.state
        }
        if (this.destroyed) return void(this.viewState.state = mI);
        let EI = this.hasFocus,
          gI = 0,
          wI = null;
        II.some((II => II.annotation(Wp))) ? (this.inputState.notifiedFocused = EI, gI = 1) : EI != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = EI, wI = Gp(mI, EI), wI || (gI = 1));
        let MI = this.observer.delayedAndroidKey,
          uI = null;
        if (MI ? (this.observer.clearDelayedAndroidKey(), uI = this.observer.readChange(), (uI && !this.state.doc.eq(mI.doc) || !this.state.selection.eq(mI.selection)) && (uI = null)) : this.observer.clear(), mI.facet(pI.l.phrases) != this.state.facet(pI.l.phrases)) return this.setState(mI);
        JI = xi.create(this, mI, II), JI.flags |= gI;
        let xI = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let JI of II) {
            if (xI && (xI = xI.map(JI.changes)), JI.scrollIntoView) {
              let {
                main: II
              } = JI.state.selection, {
                x: iI,
                y: rI
              } = this.state.facet(Nr.cursorScrollMargin);
              xI = new dJ(II.empty ? II : pI.k.cursor(II.head, II.head > II.anchor ? -1 : 1), "nearest", "nearest", rI, iI)
            }
            for (let II of JI.effects) II.is(aJ) && (xI = II.value.clip(this.state))
          }
          this.viewState.update(JI, xI), this.bidiCache = br.update(this.bidiCache, JI.changes), JI.empty || (this.updatePlugins(JI), this.inputState.update(JI)), iI = this.docView.update(JI), this.state.facet(Mi) != this.styleModules && this.mountStyles(), rI = this.updateAttrs(), this.showAnnouncements(II), this.docView.updateSelection(iI, II.some((II => II.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (JI.startState.facet(Pr) != JI.state.facet(Pr) && (this.viewState.mustMeasureContent = !0), (iI || rI || xI || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), iI && this.docViewUpdate(), !JI.empty)
          for (let pI of this.state.facet(GJ)) try {
            pI(JI)
          } catch (kI) {
            YJ(this.state, kI, "update listener")
          }(wI || uI) && Promise.resolve().then((() => {
            wI && this.state == wI.startState && this.dispatch(wI), uI && !Ep(this, uI) && MI.force && rJ(this.contentDOM, MI.key, MI.keyCode)
          }))
      }
      setState(II) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = II);
        this.updateState = 2;
        let JI = this.hasFocus;
        try {
          for (let II of this.plugins) II.destroy(this);
          this.viewState = new Er(this, II), this.plugins = II.facet(UJ).map((II => new vJ(II))), this.pluginMap.clear();
          for (let II of this.plugins) II.update(this);
          this.docView.destroy(), this.docView = new si(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        JI && this.focus(), this.requestMeasure()
      }
      updatePlugins(II) {
        let JI = II.startState.facet(UJ),
          iI = II.state.facet(UJ);
        if (JI != iI) {
          let pI = [];
          for (let rI of iI) {
            let iI = JI.indexOf(rI);
            if (iI < 0) pI.push(new vJ(rI));
            else {
              let JI = this.plugins[iI];
              JI.mustUpdate = II, pI.push(JI)
            }
          }
          for (let JI of this.plugins) JI.mustUpdate != II && JI.destroy(this);
          this.plugins = pI, this.pluginMap.clear()
        } else
          for (let pI of this.plugins) pI.mustUpdate = II;
        for (let pI = 0; pI < this.plugins.length; pI++) this.plugins[pI].update(this);
        JI != iI && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let JI of this.plugins) {
          let iI = JI.value;
          if (iI && iI.docViewUpdate) try {
            iI.docViewUpdate(this)
          } catch (II) {
            YJ(this.state, II, "doc view update listener")
          }
        }
      }
      measure() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, II && this.observer.forceFlush();
        let JI = null,
          iI = this.viewState.scrollParent,
          pI = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: rI,
            scrollAnchorHeight: mI
          } = this.viewState;
        Math.abs(pI - this.viewState.scrollOffset) > 1 && (mI = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let II = 0;; II++) {
            if (mI < 0)
              if (mJ(iI || this.win)) rI = -1, mI = this.viewState.heightMap.height;
              else {
                let II = this.viewState.scrollAnchorAt(pI);
                rI = II.from, mI = II.top
              } this.updateState = 1;
            let gI = this.viewState.measure();
            if (!gI && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (II > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let wI = [];
            4 & gI || ([this.measureRequests, wI] = [wI, this.measureRequests]);
            let MI = wI.map((II => {
                try {
                  return II.read(this)
                } catch (JI) {
                  return YJ(this.state, JI), Vr
                }
              })),
              uI = xi.create(this, this.state, []),
              xI = !1;
            uI.flags |= gI, JI ? JI.flags |= gI : JI = uI, this.updateState = 2, uI.empty || (this.updatePlugins(uI), this.inputState.update(uI), this.updateAttrs(), xI = this.docView.update(uI), xI && this.docViewUpdate());
            for (let II = 0; II < wI.length; II++)
              if (MI[II] != Vr) try {
                let JI = wI[II];
                JI.write && JI.write(MI[II], this)
              } catch (EI) {
                YJ(this.state, EI)
              }
            if (xI && this.docView.updateSelection(!0), !uI.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, mI = -1;
                  continue
                } {
                  let II = ((rI < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(rI).top) - mI) / this.scaleY;
                  if ((II > 1 || II < -1) && (iI == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    pI += II, iI ? iI.scrollTop += II : this.win.scrollBy(0, II), mI = -1;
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
        if (JI && !JI.empty)
          for (let gI of this.state.facet(GJ)) gI(JI)
      }
      get themeClasses() {
        return Lr + " " + (this.state.facet(Dr) ? Hr : Xr) + " " + this.state.facet(Pr)
      }
      updateAttrs() {
        let II = Wr(this, zJ, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          JI = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(RJ) ? "true" : "false",
            class: "cm-content",
            style: `${yI.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (JI["aria-readonly"] = "true"), Wr(this, BJ, JI);
        let iI = this.observer.ignore((() => {
          let iI = FI(this.contentDOM, this.contentAttrs, JI),
            pI = FI(this.dom, this.editorAttrs, II);
          return iI || pI
        }));
        return this.editorAttrs = II, this.contentAttrs = JI, iI
      }
      showAnnouncements(II) {
        let JI = !0;
        for (let iI of II)
          for (let II of iI.effects)
            if (II.is(Nr.announce)) {
              JI && (this.announceDOM.textContent = ""), JI = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = II.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(Mi);
        let II = this.state.facet(Nr.cspNonce);
        rI.d.mount(this.root, this.styleModules.concat(Zr).reverse(), II ? {
          nonce: II
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(II) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), II) {
          if (this.measureRequests.indexOf(II) > -1) return;
          if (null != II.key)
            for (let JI = 0; JI < this.measureRequests.length; JI++)
              if (this.measureRequests[JI].key === II.key) return void(this.measureRequests[JI] = II);
          this.measureRequests.push(II)
        }
      }
      plugin(II) {
        let JI = this.pluginMap.get(II);
        return (void 0 === JI || JI && JI.plugin != II) && this.pluginMap.set(II, JI = this.plugins.find((JI => JI.plugin == II)) || null), JI && JI.update(this).value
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
      elementAtHeight(II) {
        return this.readMeasured(), this.viewState.elementAtHeight(II)
      }
      lineBlockAtHeight(II) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(II)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(II) {
        return this.viewState.lineBlockAt(II)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(II, JI, iI) {
        return Ui(this, II, Yi(this, II, JI, iI))
      }
      moveByGroup(II, JI) {
        return Ui(this, II, Yi(this, II, JI, (JI => function(II, JI, iI) {
          let rI = II.state.charCategorizer(JI),
            mI = rI(iI);
          return II => {
            let JI = rI(II);
            return mI == pI.i.Space && (mI = JI), mI == JI
          }
        }(this, II.head, JI))))
      }
      visualLineSide(II, JI) {
        let iI = this.bidiSpans(II),
          rI = this.textDirectionAt(II.from),
          mI = iI[JI ? iI.length - 1 : 0];
        return pI.k.cursor(mI.side(JI, rI) + II.from, mI.forward(!JI, rI) ? 1 : -1)
      }
      moveToLineBoundary(II, JI) {
        return function(II, JI, iI, rI) {
          let mI = Oi(II, JI.head, JI.assoc || -1),
            EI = rI && mI.type == VI.Text && (II.lineWrapping || mI.widgetLineBreaks) ? II.coordsAtPos(JI.assoc < 0 && JI.head > mI.from ? JI.head - 1 : JI.head) : null;
          if (EI) {
            let JI = II.dom.getBoundingClientRect(),
              rI = II.textDirectionAt(mI.from),
              gI = II.posAtCoords({
                x: iI == (rI == MJ.LTR) ? JI.right - 1 : JI.left + 1,
                y: (EI.top + EI.bottom) / 2
              });
            if (null != gI) return pI.k.cursor(gI, iI ? -1 : 1)
          }
          return pI.k.cursor(iI ? mI.to : mI.from, iI ? -1 : 1)
        }(this, II, JI, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(II, JI, iI) {
        return Ui(this, II, function(II, JI, iI, rI) {
          let mI = JI.head,
            EI = iI ? 1 : -1;
          if (mI == (iI ? II.state.doc.length : 0)) return pI.k.cursor(mI, JI.assoc);
          let gI, wI = JI.goalColumn,
            MI = II.contentDOM.getBoundingClientRect(),
            uI = II.coordsAtPos(mI, JI.assoc || ((JI.empty ? iI : JI.head == JI.from) ? 1 : -1)),
            xI = II.documentTop;
          if (uI) null == wI && (wI = uI.left - MI.left), gI = EI < 0 ? uI.top : uI.bottom;
          else {
            let JI = II.viewState.lineBlockAt(mI);
            null == wI && (wI = Math.min(MI.right - MI.left, II.defaultCharacterWidth * (mI - JI.from))), gI = (EI < 0 ? JI.top : JI.bottom) + xI
          }
          let kI = MI.left + wI,
            eI = II.viewState.heightOracle.textHeight >> 1,
            PI = null !== rI && void 0 !== rI ? rI : eI;
          for (let DI = 0;; DI += eI) {
            let JI = gI + (PI + DI) * EI,
              rI = vi(II, {
                x: kI,
                y: JI
              }, !1, EI);
            if (iI ? JI > MI.bottom : JI < MI.top) return pI.k.cursor(rI.pos, rI.assoc);
            let mI = II.coordsAtPos(rI.pos, rI.assoc),
              uI = mI ? (mI.top + mI.bottom) / 2 : 0;
            if (!mI || (iI ? uI > gI : uI < gI)) return pI.k.cursor(rI.pos, rI.assoc, void 0, wI)
          }
        }(this, II, JI, iI))
      }
      domAtPos(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(II, JI)
      }
      posAtDOM(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(II, JI)
      }
      posAtCoords(II) {
        let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let iI = vi(this, II, JI);
        return iI && iI.pos
      }
      posAndSideAtCoords(II) {
        let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), vi(this, II, JI)
      }
      coordsAtPos(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let iI = this.docView.coordsAt(II, JI);
        if (!iI || iI.left == iI.right) return iI;
        let pI = this.state.doc.lineAt(II),
          rI = this.bidiSpans(pI);
        return UI(iI, rI[qJ.find(rI, II - pI.from, -1, JI)].dir == MJ.LTR == JI > 0)
      }
      coordsForChar(II) {
        return this.readMeasured(), this.docView.coordsForChar(II)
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
      textDirectionAt(II) {
        return !this.state.facet(tJ) || II < this.viewport.from || II > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(II))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(II) {
        if (II.length > Ar) return nJ(II.length);
        let JI, iI = this.textDirectionAt(II.from);
        for (let rI of this.bidiCache)
          if (rI.from == II.from && rI.dir == iI && (rI.fresh || hJ(rI.isolates, JI = Ei(this, II)))) return rI.order;
        JI || (JI = Ei(this, II));
        let pI = cJ(II.text, iI, JI);
        return this.bidiCache.push(new br(II.from, II.to, iI, JI, !0, pI)), pI
      }
      get hasFocus() {
        var II;
        return (this.dom.ownerDocument.hasFocus() || yI.safari && (null === (II = this.inputState) || void 0 === II ? void 0 : II.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          iJ(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(II) {
        this._root != II && (this._root = II, this.observer.setWindow((9 == II.nodeType ? II : II.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let II of this.plugins) II.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var iI, rI, mI, EI;
        return aJ.of(new dJ("number" == typeof II ? pI.k.cursor(II) : II, null !== (iI = JI.y) && void 0 !== iI ? iI : "nearest", null !== (rI = JI.x) && void 0 !== rI ? rI : "nearest", null !== (mI = JI.yMargin) && void 0 !== mI ? mI : 5, null !== (EI = JI.xMargin) && void 0 !== EI ? EI : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: II,
          scrollLeft: JI
        } = this.scrollDOM, iI = this.viewState.scrollAnchorAt(II);
        return aJ.of(new dJ(pI.k.cursor(iI.from), "start", "start", iI.top - II, JI, !0))
      }
      setTabFocusMode(II) {
        null == II ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof II ? this.inputState.tabFocusMode = II ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + II)
      }
      static domEventHandlers(II) {
        return lJ.define((() => ({})), {
          eventHandlers: II
        })
      }
      static domEventObservers(II) {
        return lJ.define((() => ({})), {
          eventObservers: II
        })
      }
      static theme(II, JI) {
        let iI = rI.d.newName(),
          pI = [Pr.of(iI), Mi.of(hr(`.${iI}`, II))];
        return JI && JI.dark && pI.push(Dr.of(!0)), pI
      }
      static baseTheme(II) {
        return pI.r.lowest(Mi.of(hr("." + Lr, II, qr)))
      }
      static findFromDOM(II) {
        var JI;
        let iI = II.querySelector(".cm-content"),
          pI = iI && ei.get(iI) || ei.get(II);
        return (null === (JI = null === pI || void 0 === pI ? void 0 : pI.root) || void 0 === JI ? void 0 : JI.view) || null
      }
    }
    Nr.styleModule = Mi, Nr.inputHandler = jJ, Nr.clipboardInputFilter = fJ, Nr.clipboardOutputFilter = sJ, Nr.scrollHandler = TJ, Nr.focusChangeEffect = oJ, Nr.perLineTextDirection = tJ, Nr.exceptionSink = WJ, Nr.updateListener = GJ, Nr.editable = RJ, Nr.mouseSelectionStyle = bJ, Nr.dragMovesSelection = VJ, Nr.clickAddsSelectionRange = AJ, Nr.lr = Ii, Nr.blockWrappers = Ji, Nr.outerDecorations = ii, Nr.atomicRanges = ri, Nr.bidiIsolatedRanges = mi, Nr.cursorScrollMargin = pI.n.define({
      combine: II => {
        let JI = 5,
          iI = 5;
        for (let pI of II) "number" == typeof pI ? JI = iI = pI : ({
          x: JI,
          y: iI
        } = pI);
        return {
          x: JI,
          y: iI
        }
      }
    }), Nr.scrollMargins = gi, Nr.darkTheme = Dr, Nr.cspNonce = pI.n.define({
      combine: II => II.length ? II[0] : ""
    }), Nr.contentAttributes = BJ, Nr.editorAttributes = zJ, Nr.lineWrapping = Nr.contentAttributes.of({
      class: "cm-lineWrapping"
    }), Nr.announce = pI.x.define();
    const Ar = 4096,
      Vr = {};
    class br {
      constructor(II, JI, iI, pI, rI, mI) {
        this.from = II, this.to = JI, this.dir = iI, this.isolates = pI, this.fresh = rI, this.order = mI
      }
      static update(II, JI) {
        if (JI.empty && !II.some((II => II.fresh))) return II;
        let iI = [],
          pI = II.length ? II[II.length - 1].dir : MJ.LTR;
        for (let rI = Math.max(0, II.length - 10); rI < II.length; rI++) {
          let mI = II[rI];
          mI.dir != pI || JI.touchesRange(mI.from, mI.to) || iI.push(new br(JI.mapPos(mI.from, 1), JI.mapPos(mI.to, -1), mI.dir, mI.isolates, !1, mI.order))
        }
        return iI
      }
    }

    function Wr(II, JI, iI) {
      for (let pI = II.state.facet(JI), rI = pI.length - 1; rI >= 0; rI--) {
        let JI = pI[rI],
          mI = "function" == typeof JI ? JI(II) : JI;
        mI && cI(mI, iI)
      }
      return iI
    }
    const Gr = yI.mac ? "mac" : yI.windows ? "win" : yI.linux ? "linux" : "key";

    function jr(II, JI, iI) {
      return JI.altKey && (II = "Alt-" + II), JI.ctrlKey && (II = "Ctrl-" + II), JI.metaKey && (II = "Meta-" + II), !1 !== iI && JI.shiftKey && (II = "Shift-" + II), II
    }
    const or = pI.r.default(Nr.domEventHandlers({
        keydown: (II, JI) => Or(tr(JI.state), II, JI, "editor")
      })),
      fr = pI.n.define({
        enables: or
      }),
      sr = new WeakMap;

    function tr(II) {
      let JI = II.facet(fr),
        iI = sr.get(JI);
      return iI || sr.set(JI, iI = function(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gr,
          iI = Object.create(null),
          pI = Object.create(null),
          rI = (II, JI) => {
            let iI = pI[II];
            if (null == iI) pI[II] = JI;
            else if (iI != JI) throw new Error("Key binding " + II + " is used both as a regular binding and as a multi-stroke prefix")
          },
          mI = (II, pI, mI, EI, gI) => {
            var wI, MI;
            let uI = iI[II] || (iI[II] = Object.create(null)),
              xI = pI.split(/ (?!$)/).map((II => function(II, JI) {
                const iI = II.split(/-(?!$)/);
                let pI, rI, mI, EI, gI = iI[iI.length - 1];
                "Space" == gI && (gI = " ");
                for (let wI = 0; wI < iI.length - 1; ++wI) {
                  const II = iI[wI];
                  if (/^(cmd|meta|m)$/i.test(II)) EI = !0;
                  else if (/^a(lt)?$/i.test(II)) pI = !0;
                  else if (/^(c|ctrl|control)$/i.test(II)) rI = !0;
                  else if (/^s(hift)?$/i.test(II)) mI = !0;
                  else {
                    if (!/^mod$/i.test(II)) throw new Error("Unrecognized modifier name: " + II);
                    "mac" == JI ? EI = !0 : rI = !0
                  }
                }
                return pI && (gI = "Alt-" + gI), rI && (gI = "Ctrl-" + gI), EI && (gI = "Meta-" + gI), mI && (gI = "Shift-" + gI), gI
              }(II, JI)));
            for (let JI = 1; JI < xI.length; JI++) {
              let iI = xI.slice(0, JI).join(" ");
              rI(iI, !0), uI[iI] || (uI[iI] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [JI => {
                  let pI = Tr = {
                    view: JI,
                    prefix: iI,
                    scope: II
                  };
                  return setTimeout((() => {
                    Tr == pI && (Tr = null)
                  }), dr), !0
                }]
              })
            }
            let kI = xI.join(" ");
            rI(kI, !1);
            let eI = uI[kI] || (uI[kI] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (MI = null === (wI = uI._any) || void 0 === wI ? void 0 : wI.run) || void 0 === MI ? void 0 : MI.slice()) || []
            });
            mI && eI.run.push(mI), EI && (eI.preventDefault = !0), gI && (eI.stopPropagation = !0)
          };
        for (let EI of II) {
          let II = EI.scope ? EI.scope.split(" ") : ["editor"];
          if (EI.any)
            for (let JI of II) {
              let II = iI[JI] || (iI[JI] = Object.create(null));
              II._any || (II._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: pI
              } = EI;
              for (let JI in II) II[JI].run.push((II => pI(II, ar)))
            }
          let pI = EI[JI] || EI.key;
          if (pI)
            for (let JI of II) mI(JI, pI, EI.run, EI.preventDefault, EI.stopPropagation), EI.shift && mI(JI, "Shift-" + pI, EI.shift, EI.preventDefault, EI.stopPropagation)
        }
        return iI
      }(JI.reduce(((II, JI) => II.concat(JI)), []))), iI
    }

    function Sr(II, JI, iI) {
      return Or(tr(II.state), JI, II, iI)
    }
    let Tr = null;
    const dr = 4e3;
    let ar = null;

    function Or(II, JI, iI, rI) {
      ar = JI;
      let MI = function(II) {
          var JI = !(gI && II.metaKey && II.shiftKey && !II.ctrlKey && !II.altKey || wI && II.shiftKey && II.key && 1 == II.key.length || "Unidentified" == II.key) && II.key || (II.shiftKey ? EI : mI)[II.keyCode] || II.key || "Unidentified";
          return "Esc" == JI && (JI = "Escape"), "Del" == JI && (JI = "Delete"), "Left" == JI && (JI = "ArrowLeft"), "Up" == JI && (JI = "ArrowUp"), "Right" == JI && (JI = "ArrowRight"), "Down" == JI && (JI = "ArrowDown"), JI
        }(JI),
        uI = (0, pI.G)(MI, 0),
        xI = (0, pI.H)(uI) == MI.length && " " != MI,
        kI = "",
        eI = !1,
        PI = !1,
        DI = !1;
      Tr && Tr.view == iI && Tr.scope == rI && (kI = Tr.prefix + " ", Lp.indexOf(JI.keyCode) < 0 && (PI = !0, Tr = null));
      let LI, XI, HI = new Set,
        qI = II => {
          if (II) {
            for (let JI of II.run)
              if (!HI.has(JI) && (HI.add(JI), JI(iI))) return II.stopPropagation && (DI = !0), !0;
            II.preventDefault && (II.stopPropagation && (DI = !0), PI = !0)
          }
          return !1
        },
        hI = II[rI];
      return hI && (qI(hI[kI + jr(MI, JI, !xI)]) ? eI = !0 : !xI || !(JI.altKey || JI.metaKey || JI.ctrlKey) || yI.windows && JI.ctrlKey && JI.altKey || yI.mac && JI.altKey && !JI.ctrlKey && !JI.metaKey || !(LI = mI[JI.keyCode]) || LI == MI ? xI && JI.shiftKey && qI(hI[kI + jr(MI, JI, !0)]) && (eI = !0) : (qI(hI[kI + jr(LI, JI, !0)]) || JI.shiftKey && (XI = EI[JI.keyCode]) != MI && XI != LI && qI(hI[kI + jr(XI, JI, !1)])) && (eI = !0), !eI && qI(hI._any) && (eI = !0)), PI && (eI = !0), eI && DI && JI.stopPropagation(), ar = null, eI
    }
    class Yr {
      constructor(II, JI, iI, pI, rI) {
        this.className = II, this.left = JI, this.top = iI, this.width = pI, this.height = rI
      }
      draw() {
        let II = document.createElement("div");
        return II.className = this.className, this.adjust(II), II
      }
      update(II, JI) {
        return JI.className == this.className && (this.adjust(II), !0)
      }
      adjust(II) {
        II.style.left = this.left + "px", II.style.top = this.top + "px", null != this.width && (II.style.width = this.width + "px"), II.style.height = this.height + "px"
      }
      eq(II) {
        return this.left == II.left && this.top == II.top && this.width == II.width && this.height == II.height && this.className == II.className
      }
      static forRange(II, JI, iI) {
        if (iI.empty) {
          let pI = II.coordsAtPos(iI.head, iI.assoc || 1);
          if (!pI) return [];
          let rI = Rr(II);
          return [new Yr(JI, pI.left - rI.left, pI.top - rI.top, null, pI.bottom - pI.top)]
        }
        return function(II, JI, iI) {
          if (iI.to <= II.viewport.from || iI.from >= II.viewport.to) return [];
          let pI = Math.max(iI.from, II.viewport.from),
            rI = Math.min(iI.to, II.viewport.to),
            mI = II.textDirection == MJ.LTR,
            EI = II.contentDOM,
            gI = EI.getBoundingClientRect(),
            wI = Rr(II),
            MI = EI.querySelector(".cm-line"),
            uI = MI && window.getComputedStyle(MI),
            xI = gI.left + (uI ? parseInt(uI.paddingLeft) + Math.min(0, parseInt(uI.textIndent)) : 0),
            kI = gI.right - (uI ? parseInt(uI.paddingRight) : 0),
            eI = Oi(II, pI, 1),
            PI = Oi(II, rI, -1),
            DI = eI.type == VI.Text ? eI : null,
            LI = PI.type == VI.Text ? PI : null;
          DI && (II.lineWrapping || eI.widgetLineBreaks) && (DI = Qr(II, pI, 1, DI));
          LI && (II.lineWrapping || PI.widgetLineBreaks) && (LI = Qr(II, rI, -1, LI));
          if (DI && LI && DI.from == LI.from && DI.to == LI.to) return HI(qI(iI.from, iI.to, DI));
          {
            let JI = DI ? qI(iI.from, null, DI) : hI(eI, !1),
              pI = LI ? qI(null, iI.to, LI) : hI(PI, !0),
              rI = [];
            return (DI || eI).to < (LI || PI).from - (DI && LI ? 1 : 0) || eI.widgetLineBreaks > 1 && JI.bottom + II.defaultLineHeight / 2 < pI.top ? rI.push(XI(xI, JI.bottom, kI, pI.top)) : JI.bottom < pI.top && II.elementAtHeight((JI.bottom + pI.top) / 2).type == VI.Text && (JI.bottom = pI.top = (JI.bottom + pI.top) / 2), HI(JI).concat(rI).concat(HI(pI))
          }

          function XI(II, iI, pI, rI) {
            return new Yr(JI, II - wI.left, iI - wI.top, Math.max(0, pI - II), rI - iI)
          }

          function HI(II) {
            let {
              top: JI,
              bottom: iI,
              horizontal: pI
            } = II, rI = [];
            for (let mI = 0; mI < pI.length; mI += 2) rI.push(XI(pI[mI], JI, pI[mI + 1], iI));
            return rI
          }

          function qI(JI, iI, pI) {
            let rI = 1e9,
              EI = -1e9,
              gI = [];

            function wI(JI, iI, wI, MI, uI) {
              let eI = II.coordsAtPos(JI, JI == pI.to ? -2 : 2),
                PI = II.coordsAtPos(wI, wI == pI.from ? 2 : -2);
              eI && PI && (rI = Math.min(eI.top, PI.top, rI), EI = Math.max(eI.bottom, PI.bottom, EI), uI == MJ.LTR ? gI.push(mI && iI ? xI : eI.left, mI && MI ? kI : PI.right) : gI.push(!mI && MI ? xI : PI.left, !mI && iI ? kI : eI.right))
            }
            let MI = null !== JI && void 0 !== JI ? JI : pI.from,
              uI = null !== iI && void 0 !== iI ? iI : pI.to;
            for (let mI of II.ciI)
              if (mI.to > MI && mI.from < uI)
                for (let pI = Math.max(mI.from, MI), rI = Math.min(mI.to, uI);;) {
                  let mI = II.state.doc.lineAt(pI);
                  for (let EI of II.bidiSpans(mI)) {
                    let II = EI.from + mI.from,
                      gI = EI.to + mI.from;
                    if (II >= rI) break;
                    gI > pI && wI(Math.max(II, pI), null == JI && II <= MI, Math.min(gI, rI), null == iI && gI >= uI, EI.dir)
                  }
                  if (pI = mI.to + 1, pI >= rI) break
                }
            return 0 == gI.length && wI(MI, null == JI, uI, null == iI, II.textDirection), {
              top: rI,
              bottom: EI,
              horizontal: gI
            }
          }

          function hI(II, JI) {
            let iI = gI.top + (JI ? II.top : II.bottom);
            return {
              top: iI,
              bottom: iI,
              horizontal: []
            }
          }
        }(II, JI, iI)
      }
    }

    function Rr(II) {
      let JI = II.scrollDOM.getBoundingClientRect();
      return {
        left: (II.textDirection == MJ.LTR ? JI.left : JI.right - II.scrollDOM.clientWidth * II.scaleX) - II.scrollDOM.scrollLeft * II.scaleX,
        top: JI.top - II.scrollDOM.scrollTop * II.scaleY
      }
    }

    function Qr(II, JI, iI, pI) {
      let rI = II.coordsAtPos(JI, 2 * iI);
      if (!rI) return pI;
      let mI = II.dom.getBoundingClientRect(),
        EI = (rI.top + rI.bottom) / 2,
        gI = II.posAtCoords({
          x: mI.left + 1,
          y: EI
        }),
        wI = II.posAtCoords({
          x: mI.right - 1,
          y: EI
        });
      return null == gI || null == wI ? pI : {
        from: Math.max(pI.from, Math.min(gI, wI)),
        to: Math.min(pI.to, Math.max(gI, wI))
      }
    }
    class Ur {
      constructor(II, JI) {
        this.view = II, this.layer = JI, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = II.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), JI.above && this.dom.classList.add("cm-layer-above"), JI.class && this.dom.classList.add(JI.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(II.state), II.requestMeasure(this.measureReq), JI.mount && JI.mount(this.dom, II)
      }
      update(II) {
        II.startState.facet(lr) != II.state.facet(lr) && this.setOrder(II.state), (this.layer.update(II, this.dom) || II.geometryChanged) && (this.scale(), II.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(II) {
        !1 !== this.layer.updateOnDocViewUpdate && II.requestMeasure(this.measureReq)
      }
      setOrder(II) {
        let JI = 0,
          iI = II.facet(lr);
        for (; JI < iI.length && iI[JI] != this.layer;) JI++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - JI)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: II,
          scaleY: JI
        } = this.view;
        II == this.scaleX && JI == this.scaleY || (this.scaleX = II, this.scaleY = JI, this.dom.style.transform = `scale(${1/II}, ${1/JI})`)
      }
      draw(II) {
        if (II.length != this.drawn.length || II.some(((II, JI) => {
            return iI = II, pI = this.drawn[JI], !(iI.constructor == pI.constructor && iI.eq(pI));
            var iI, pI
          }))) {
          let JI = this.dom.firstChild,
            iI = 0;
          for (let pI of II) pI.update && JI && pI.constructor && this.drawn[iI].constructor && pI.update(JI, this.drawn[iI]) ? (JI = JI.nextSibling, iI++) : this.dom.insertBefore(pI.draw(), JI);
          for (; JI;) {
            let II = JI.nextSibling;
            JI.remove(), JI = II
          }
          this.drawn = II, yI.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const lr = pI.n.define();

    function vr(II) {
      return [lJ.define((JI => new Ur(JI, II))), lr.of(II)]
    }
    const zr = pI.n.define({
      combine: II => (0, pI.L)(II, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (II, JI) => Math.min(II, JI),
        drawRangeCursor: (II, JI) => II || JI
      })
    });

    function Br() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [zr.of(II), Jm, pm, rm, SJ.of(!0)]
    }

    function Im(II) {
      return II.startState.facet(zr) != II.state.facet(zr)
    }
    const Jm = vr({
      above: !0,
      markers(II) {
        let {
          state: JI
        } = II, iI = JI.facet(zr), rI = [];
        for (let mI of JI.selection.Lk) {
          let EI = mI == JI.selection.main;
          if (mI.empty || iI.drawRangeCursor && !(EI && yI.ios && iI.iosSelectionHandles)) {
            let JI = EI ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              iI = mI.empty ? mI : pI.k.cursor(mI.head, mI.assoc);
            for (let pI of Yr.forRange(II, JI, iI)) rI.push(pI)
          }
        }
        return rI
      },
      update(II, JI) {
        II.transactions.some((II => II.selection)) && (JI.style.animationName = "cm-blink" == JI.style.animationName ? "cm-blink2" : "cm-blink");
        let iI = Im(II);
        return iI && im(II.state, JI), II.docChanged || II.selectionSet || iI
      },
      mount(II, JI) {
        im(JI.state, II)
      },
      class: "cm-cursorLayer"
    });

    function im(II, JI) {
      JI.style.animationDuration = II.facet(zr).cursorBlinkRate + "ms"
    }
    const pm = vr({
        above: !1,
        markers(II) {
          let JI = [],
            {
              main: iI,
              Lk: rI
            } = II.state.selection;
          for (let pI of rI)
            if (!pI.empty)
              for (let iI of Yr.forRange(II, "cm-selectionBackground", pI)) JI.push(iI);
          if (yI.ios && !iI.empty && II.state.facet(zr).iosSelectionHandles) {
            for (let rI of Yr.forRange(II, "cm-selectionHandle cm-selectionHandle-start", pI.k.cursor(iI.from, 1))) JI.push(rI);
            for (let rI of Yr.forRange(II, "cm-selectionHandle cm-selectionHandle-end", pI.k.cursor(iI.to, 1))) JI.push(rI)
          }
          return JI
        },
        update: (II, JI) => II.docChanged || II.selectionSet || II.viewportChanged || Im(II),
        class: "cm-selectionLayer"
      }),
      rm = pI.r.highest(Nr.theme({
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
      mm = pI.x.define({
        map: (II, JI) => null == II ? null : JI.mapPos(II)
      }),
      Em = pI.z.define({
        create: () => null,
        update: (II, JI) => (null != II && (II = JI.changes.mapPos(II)), JI.effects.reduce(((II, JI) => JI.is(mm) ? JI.value : II), II))
      }),
      gm = lJ.fromClass(class {
        constructor(II) {
          this.view = II, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(II) {
          var JI;
          let iI = II.state.field(Em);
          null == iI ? null != this.cursor && (null === (JI = this.cursor) || void 0 === JI || JI.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (II.startState.field(Em) != iI || II.docChanged || II.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: II
          } = this, JI = II.state.field(Em), iI = null != JI && II.coordsAtPos(JI);
          if (!iI) return null;
          let pI = II.scrollDOM.getBoundingClientRect();
          return {
            left: iI.left - pI.left + II.scrollDOM.scrollLeft * II.scaleX,
            top: iI.top - pI.top + II.scrollDOM.scrollTop * II.scaleY,
            height: iI.bottom - iI.top
          }
        }
        drawCursor(II) {
          if (this.cursor) {
            let {
              scaleX: JI,
              scaleY: iI
            } = this.view;
            II ? (this.cursor.style.left = II.left / JI + "px", this.cursor.style.top = II.top / iI + "px", this.cursor.style.height = II.height / iI + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(II) {
          this.view.state.field(Em) != II && this.view.dispatch({
            effects: mm.of(II)
          })
        }
      }, {
        eventObservers: {
          dragover(II) {
            this.setDropPos(this.view.posAtCoords({
              x: II.clientX,
              y: II.clientY
            }))
          },
          dragleave(II) {
            II.target != this.view.contentDOM && this.view.contentDOM.contains(II.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function wm() {
      return [Em, gm]
    }

    function Mm(II, JI, iI, pI, rI) {
      JI.lastIndex = 0;
      for (let mI, EI = II.iterRange(iI, pI), gI = iI; !EI.next().done; gI += EI.value.length)
        if (!EI.lineBreak)
          for (; mI = JI.exec(EI.value);) rI(gI + mI.index, mI)
    }
    class um {
      constructor(II) {
        const {
          regexp: JI,
          decoration: iI,
          decorate: pI,
          boundary: rI,
          maxLength: mI = 1e3
        } = II;
        if (!JI.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = JI, pI) this.addMatch = (II, JI, iI, rI) => pI(rI, iI, iI + II[0].length, II, JI);
        else if ("function" == typeof iI) this.addMatch = (II, JI, pI, rI) => {
          let mI = iI(II, JI, pI);
          mI && rI(pI, pI + II[0].length, mI)
        };
        else {
          if (!iI) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (II, JI, pI, rI) => rI(pI, pI + II[0].length, iI)
        }
        this.boundary = rI, this.maxLength = mI
      }
      createDeco(II) {
        let JI = new pI.u,
          iI = JI.add.bind(JI);
        for (let {
            from: pI,
            to: rI
          }
          of
          function(II, JI) {
            let iI = II.ciI;
            if (1 == iI.length && iI[0].from == II.viewport.from && iI[0].to == II.viewport.to) return iI;
            let pI = [];
            for (let {
                from: rI,
                to: mI
              }
              of iI) rI = Math.max(II.state.doc.lineAt(rI).from, rI - JI), mI = Math.min(II.state.doc.lineAt(mI).to, mI + JI), pI.length && pI[pI.length - 1].to >= rI ? pI[pI.length - 1].to = mI : pI.push({
              from: rI,
              to: mI
            });
            return pI
          }(II, this.maxLength)) Mm(II.state.doc, this.regexp, pI, rI, ((JI, pI) => this.addMatch(pI, II, JI, iI)));
        return JI.finish()
      }
      updateDeco(II, JI) {
        let iI = 1e9,
          pI = -1;
        return II.docChanged && II.changes.iterChanges(((JI, rI, mI, EI) => {
          EI >= II.view.viewport.from && mI <= II.view.viewport.to && (iI = Math.min(mI, iI), pI = Math.max(EI, pI))
        })), II.viewportMoved || pI - iI > 1e3 ? this.createDeco(II.view) : pI > -1 ? this.updateRange(II.view, JI.map(II.changes), iI, pI) : JI
      }
      updateRange(II, JI, iI, pI) {
        for (let rI of II.ciI) {
          let mI = Math.max(rI.from, iI),
            EI = Math.min(rI.to, pI);
          if (EI >= mI) {
            let iI = II.state.doc.lineAt(mI),
              pI = iI.to < EI ? II.state.doc.lineAt(EI) : iI,
              gI = Math.max(rI.from, iI.from),
              wI = Math.min(rI.to, pI.to);
            if (this.boundary) {
              for (; mI > iI.from; mI--)
                if (this.boundary.test(iI.text[mI - 1 - iI.from])) {
                  gI = mI;
                  break
                } for (; EI < pI.to; EI++)
                if (this.boundary.test(pI.text[EI - pI.from])) {
                  wI = EI;
                  break
                }
            }
            let MI, uI = [],
              xI = (II, JI, iI) => uI.push(iI.range(II, JI));
            if (iI == pI)
              for (this.regexp.lastIndex = gI - iI.from;
                (MI = this.regexp.exec(iI.text)) && MI.index < wI - iI.from;) this.addMatch(MI, II, MI.index + iI.from, xI);
            else Mm(II.state.doc, this.regexp, gI, wI, ((JI, iI) => this.addMatch(iI, II, JI, xI)));
            JI = JI.update({
              filterFrom: gI,
              filterTo: wI,
              filter: (II, JI) => II < gI || JI > wI,
              add: uI
            })
          }
        }
        return JI
      }
    }
    const xm = null != /x/.unicode ? "gu" : "g",
      km = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", xm),
      em = {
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
    let Pm = null;
    const Dm = pI.n.define({
      combine(II) {
        let JI = (0, pI.L)(II, {
          render: null,
          specialChars: km,
          addSpecialChars: null
        });
        return (JI.replaceTabs = ! function() {
          var II;
          if (null == Pm && "undefined" != typeof document && document.body) {
            let JI = document.body.style;
            Pm = null != (null !== (II = JI.tabSize) && void 0 !== II ? II : JI.MozTabSize)
          }
          return Pm || !1
        }()) && (JI.specialChars = new RegExp("\t|" + JI.specialChars.source, xm)), JI.addSpecialChars && (JI.specialChars = new RegExp(JI.specialChars.source + "|" + JI.addSpecialChars.source, xm)), JI
      }
    });

    function Lm() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Dm.of(II), Xm || (Xm = lJ.fromClass(class {
        constructor(II) {
          this.view = II, this.lr = bI.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(II.state.facet(Dm)), this.lr = this.decorator.createDeco(II)
        }
        makeDecorator(II) {
          return new um({
            regexp: II.specialChars,
            decoration: (JI, iI, rI) => {
              let {
                doc: mI
              } = iI.state, EI = (0, pI.G)(JI[0], 0);
              if (9 == EI) {
                let II = mI.lineAt(rI),
                  JI = iI.state.tabSize,
                  EI = (0, pI.M)(II.text, JI, rI - II.from);
                return bI.replace({
                  widget: new qm((JI - EI % JI) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[EI] || (this.decorationCache[EI] = bI.replace({
                widget: new Hm(II, EI)
              }))
            },
            boundary: II.replaceTabs ? void 0 : /[^]/
          })
        }
        update(II) {
          let JI = II.state.facet(Dm);
          II.startState.facet(Dm) != JI ? (this.decorator = this.makeDecorator(JI), this.lr = this.decorator.createDeco(II.view)) : this.lr = this.decorator.updateDeco(II, this.lr)
        }
      }, {
        lr: II => II.lr
      }))]
    }
    let Xm = null;
    class Hm extends AI {
      constructor(II, JI) {
        super(), this.options = II, this.code = JI
      }
      eq(II) {
        return II.code == this.code
      }
      toDOM(II) {
        let JI = function(II) {
            return II >= 32 ? "\u2022" : 10 == II ? "\u2424" : String.fromCharCode(9216 + II)
          }(this.code),
          iI = II.state.phrase("Control character") + " " + (em[this.code] || "0x" + this.code.toString(16)),
          pI = this.options.render && this.options.render(this.code, iI, JI);
        if (pI) return pI;
        let rI = document.createElement("span");
        return rI.textContent = JI, rI.title = iI, rI.setAttribute("aria-label", iI), rI.className = "cm-specialChar", rI
      }
      ignoreEvent() {
        return !1
      }
    }
    class qm extends AI {
      constructor(II) {
        super(), this.width = II
      }
      eq(II) {
        return II.width == this.width
      }
      toDOM() {
        let II = document.createElement("span");
        return II.textContent = "\t", II.className = "cm-tab", II.style.width = this.width + "px", II
      }
      ignoreEvent() {
        return !1
      }
    }

    function hm() {
      return Km
    }
    const Zm = bI.line({
        class: "cm-activeLine"
      }),
      Km = lJ.fromClass(class {
        constructor(II) {
          this.lr = this.getDeco(II)
        }
        update(II) {
          (II.docChanged || II.selectionSet) && (this.lr = this.getDeco(II.view))
        }
        getDeco(II) {
          let JI = -1,
            iI = [];
          for (let pI of II.state.selection.Lk) {
            let rI = II.lineBlockAt(pI.head);
            rI.from > JI && (iI.push(Zm.range(rI.from)), JI = rI.from)
          }
          return bI.set(iI)
        }
      }, {
        lr: II => II.lr
      });
    class ym extends AI {
      constructor(II) {
        super(), this.content = II
      }
      toDOM(II) {
        let JI = document.createElement("span");
        return JI.className = "cm-placeholder", JI.style.pointerEvents = "none", JI.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(II) : this.content.cloneNode(!0)), JI.setAttribute("aria-hidden", "true"), JI
      }
      coordsAt(II) {
        let JI = II.firstChild ? dI(II.firstChild) : [];
        if (!JI.length) return null;
        let iI = window.getComputedStyle(II.parentNode),
          pI = UI(JI[0], "rtl" != iI.direction),
          rI = parseInt(iI.lineHeight);
        return pI.bottom - pI.top > 1.5 * rI ? {
          left: pI.left,
          right: pI.right,
          top: pI.top,
          bottom: pI.top + rI
        } : pI
      }
      ignoreEvent() {
        return !1
      }
    }

    function cm(II) {
      let JI = lJ.fromClass(class {
        constructor(JI) {
          this.view = JI, this.placeholder = II ? bI.set([bI.widget({
            widget: new ym(II),
            side: 1
          }).range(0)]) : bI.none
        }
        get lr() {
          return this.view.state.doc.length ? bI.none : this.placeholder
        }
      }, {
        lr: II => II.lr
      });
      return "string" == typeof II ? [JI, Nr.contentAttributes.of({
        "aria-placeholder": II
      })] : JI
    }
    const nm = 2e3;

    function Cm(II, JI) {
      let iI = II.posAtCoords({
          x: JI.clientX,
          y: JI.clientY
        }, !1),
        rI = II.state.doc.lineAt(iI),
        mI = iI - rI.from,
        EI = mI > nm ? -1 : mI == rI.length ? function(II, JI) {
          let iI = II.coordsAtPos(II.viewport.from);
          return iI ? Math.round(Math.abs((iI.left - JI) / II.defaultCharacterWidth)) : -1
        }(II, JI.clientX) : (0, pI.M)(rI.text, II.state.tabSize, iI - rI.from);
      return {
        line: rI.number,
        col: EI,
        off: mI
      }
    }

    function Fm(II, JI) {
      let iI = Cm(II, JI),
        rI = II.state.selection;
      return iI ? {
        update(II) {
          if (II.docChanged) {
            let JI = II.changes.mapPos(II.startState.doc.line(iI.line).from),
              pI = II.state.doc.lineAt(JI);
            iI = {
              line: pI.number,
              col: iI.col,
              off: Math.min(iI.off, pI.length)
            }, rI = rI.map(II.changes)
          }
        },
        get(JI, mI, EI) {
          let gI = Cm(II, JI);
          if (!gI) return rI;
          let wI = function(II, JI, iI) {
            let rI = Math.min(JI.line, iI.line),
              mI = Math.max(JI.line, iI.line),
              EI = [];
            if (JI.off > nm || iI.off > nm || JI.col < 0 || iI.col < 0) {
              let gI = Math.min(JI.off, iI.off),
                wI = Math.max(JI.off, iI.off);
              for (let JI = rI; JI <= mI; JI++) {
                let iI = II.doc.line(JI);
                iI.length <= wI && EI.push(pI.k.range(iI.from + gI, iI.to + wI))
              }
            } else {
              let gI = Math.min(JI.col, iI.col),
                wI = Math.max(JI.col, iI.col);
              for (let JI = rI; JI <= mI; JI++) {
                let iI = II.doc.line(JI),
                  rI = (0, pI.S)(iI.text, gI, II.tabSize, !0);
                if (rI < 0) EI.push(pI.k.cursor(iI.to));
                else {
                  let JI = (0, pI.S)(iI.text, wI, II.tabSize);
                  EI.push(pI.k.range(iI.from + rI, iI.from + JI))
                }
              }
            }
            return EI
          }(II.state, iI, gI);
          return wI.length ? EI ? pI.k.create(wI.concat(rI.Lk)) : pI.k.create(wI) : rI
        }
      } : null
    }

    function Nm(II) {
      let JI = (null === II || void 0 === II ? void 0 : II.eventFilter) || (II => II.altKey && 0 == II.button);
      return Nr.mouseSelectionStyle.of(((II, iI) => JI(iI) ? Fm(II, iI) : null))
    }
    const Am = {
        Alt: [18, II => !!II.altKey],
        Control: [17, II => !!II.ctrlKey],
        Shift: [16, II => !!II.shiftKey],
        Meta: [91, II => !!II.metaKey]
      },
      Vm = {
        style: "cursor: crosshair"
      };

    function bm() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [JI, iI] = Am[II.key || "Alt"],
        pI = lJ.fromClass(class {
          constructor(II) {
            this.view = II, this.isDown = !1
          }
          set(II) {
            this.isDown != II && (this.isDown = II, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(II) {
              this.set(II.keyCode == JI || iI(II))
            },
            keyup(II) {
              II.keyCode != JI && iI(II) || this.set(!1)
            },
            mousemove(II) {
              this.set(iI(II))
            }
          }
        });
      return [pI, Nr.contentAttributes.of((II => {
        var JI;
        return (null === (JI = II.plugin(pI)) || void 0 === JI ? void 0 : JI.isDown) ? Vm : null
      }))]
    }
    const Wm = "-10000px";
    class Gm {
      constructor(II, JI, iI, pI) {
        this.facet = JI, this.createTooltipView = iI, this.removeTooltipView = pI, this.input = II.state.facet(JI), this.tooltips = this.input.filter((II => II));
        let rI = null;
        this.tooltipViews = this.tooltips.map((II => rI = iI(II, rI)))
      }
      update(II, JI) {
        var iI;
        let pI = II.state.facet(this.facet),
          rI = pI.filter((II => II));
        if (pI === this.input) {
          for (let JI of this.tooltipViews) JI.update && JI.update(II);
          return !1
        }
        let mI = [],
          EI = JI ? [] : null;
        for (let gI = 0; gI < rI.length; gI++) {
          let iI = rI[gI],
            pI = -1;
          if (iI) {
            for (let II = 0; II < this.tooltips.length; II++) {
              let JI = this.tooltips[II];
              JI && JI.create == iI.create && (pI = II)
            }
            if (pI < 0) mI[gI] = this.createTooltipView(iI, gI ? mI[gI - 1] : null), EI && (EI[gI] = !!iI.above);
            else {
              let iI = mI[gI] = this.tooltipViews[pI];
              EI && (EI[gI] = JI[pI]), iI.update && iI.update(II)
            }
          }
        }
        for (let gI of this.tooltipViews) mI.indexOf(gI) < 0 && (this.removeTooltipView(gI), null === (iI = gI.destroy) || void 0 === iI || iI.call(gI));
        return JI && (EI.forEach(((II, iI) => JI[iI] = II)), JI.length = EI.length), this.input = pI, this.tooltips = rI, this.tooltipViews = mI, !0
      }
    }

    function jm(II) {
      let JI = II.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: JI.clientHeight,
        right: JI.clientWidth
      }
    }
    const om = pI.n.define({
        combine: II => {
          var JI, iI, pI;
          return {
            position: yI.ios ? "absolute" : (null === (JI = II.find((II => II.position))) || void 0 === JI ? void 0 : JI.position) || "fixed",
            parent: (null === (iI = II.find((II => II.parent))) || void 0 === iI ? void 0 : iI.parent) || null,
            tooltipSpace: (null === (pI = II.find((II => II.tooltipSpace))) || void 0 === pI ? void 0 : pI.tooltipSpace) || jm
          }
        }
      }),
      fm = new WeakMap,
      sm = lJ.fromClass(class {
        constructor(II) {
          this.view = II, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let JI = II.state.facet(om);
          this.position = JI.position, this.parent = JI.parent, this.classes = II.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new Gm(II, dm, ((II, JI) => this.createTooltip(II, JI)), (II => {
            this.resizeObserver && this.resizeObserver.unobserve(II.dom), II.dom.remove()
          })), this.above = this.manager.tooltips.map((II => !!II.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((II => {
            Date.now() > this.lastTransaction - 50 && II.length > 0 && II[II.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), II.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let II of this.manager.tooltipViews) this.intersectionObserver.observe(II.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(II) {
          II.transactions.length && (this.lastTransaction = Date.now());
          let JI = this.manager.update(II, this.above);
          JI && this.observeIntersection();
          let iI = JI || II.geometryChanged,
            pI = II.state.facet(om);
          if (pI.position != this.position && !this.madeAbsolute) {
            this.position = pI.position;
            for (let II of this.manager.tooltipViews) II.dom.style.position = this.position;
            iI = !0
          }
          if (pI.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = pI.parent, this.createContainer();
            for (let II of this.manager.tooltipViews) this.container.appendChild(II.dom);
            iI = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          iI && this.maybeMeasure()
        }
        createTooltip(II, JI) {
          let iI = II.create(this.view),
            pI = JI ? JI.dom : null;
          if (iI.dom.classList.add("cm-tooltip"), II.arrow && !iI.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let II = document.createElement("div");
            II.className = "cm-tooltip-arrow", iI.dom.appendChild(II)
          }
          return iI.dom.style.position = this.position, iI.dom.style.top = Wm, iI.dom.style.left = "0px", this.container.insertBefore(iI.dom, pI), iI.mount && iI.mount(this.view), this.resizeObserver && this.resizeObserver.observe(iI.dom), iI
        }
        destroy() {
          var II, JI, iI;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let pI of this.manager.tooltipViews) pI.dom.remove(), null === (II = pI.destroy) || void 0 === II || II.call(pI);
          this.parent && this.container.remove(), null === (JI = this.resizeObserver) || void 0 === JI || JI.disconnect(), null === (iI = this.intersectionObserver) || void 0 === iI || iI.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let II = 1,
            JI = 1,
            iI = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: II
            } = this.manager.tooltipViews[0];
            if (yI.safari) {
              let JI = II.getBoundingClientRect();
              iI = Math.abs(JI.top + 1e4) > 1 || Math.abs(JI.left) > 1
            } else iI = !!II.offsetParent && II.offsetParent != this.container.ownerDocument.body
          }
          if (iI || "absolute" == this.position)
            if (this.parent) {
              let iI = this.parent.getBoundingClientRect();
              iI.width && iI.height && (II = iI.width / this.parent.offsetWidth, JI = iI.height / this.parent.offsetHeight)
            } else({
              scaleX: II,
              scaleY: JI
            } = this.view.viewState);
          let pI = this.view.scrollDOM.getBoundingClientRect(),
            rI = wi(this.view);
          return {
            visible: {
              left: pI.left + rI.left,
              top: pI.top + rI.top,
              right: pI.right - rI.right,
              bottom: pI.bottom - rI.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((II, JI) => {
              let iI = this.manager.tooltipViews[JI];
              return iI.getCoords ? iI.getCoords(II.pos) : this.view.coordsAtPos(II.pos)
            })),
            size: this.manager.tooltipViews.map((II => {
              let {
                dom: JI
              } = II;
              return JI.getBoundingClientRect()
            })),
            space: this.view.state.facet(om).tooltipSpace(this.view),
            scaleX: II,
            scaleY: JI,
            makeAbsolute: iI
          }
        }
        writeMeasure(II) {
          var JI;
          if (II.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let II of this.manager.tooltipViews) II.dom.style.position = "absolute"
          }
          let {
            visible: iI,
            space: pI,
            scaleX: rI,
            scaleY: mI
          } = II, EI = [];
          for (let gI = 0; gI < this.manager.tooltips.length; gI++) {
            let wI = this.manager.tooltips[gI],
              MI = this.manager.tooltipViews[gI],
              {
                dom: uI
              } = MI,
              xI = II.pos[gI],
              kI = II.size[gI];
            if (!xI || !1 !== wI.clip && (xI.bottom <= Math.max(iI.top, pI.top) || xI.top >= Math.min(iI.bottom, pI.bottom) || xI.right < Math.max(iI.left, pI.left) - .1 || xI.left > Math.min(iI.right, pI.right) + .1)) {
              uI.style.top = Wm;
              continue
            }
            let eI = wI.arrow ? MI.dom.querySelector(".cm-tooltip-arrow") : null,
              PI = eI ? 7 : 0,
              DI = kI.right - kI.left,
              LI = null !== (JI = fm.get(MI)) && void 0 !== JI ? JI : kI.bottom - kI.top,
              XI = MI.offset || Tm,
              HI = this.view.textDirection == MJ.LTR,
              qI = kI.width > pI.right - pI.left ? HI ? pI.left : pI.right - kI.width : HI ? Math.max(pI.left, Math.min(xI.left - (eI ? 14 : 0) + XI.x, pI.right - DI)) : Math.min(Math.max(pI.left, xI.left - DI + (eI ? 14 : 0) - XI.x), pI.right - DI),
              hI = this.above[gI];
            !wI.strictSide && (hI ? xI.top - LI - PI - XI.y < pI.top : xI.bottom + LI + PI + XI.y > pI.bottom) && hI == pI.bottom - xI.bottom > xI.top - pI.top && (hI = this.above[gI] = !hI);
            let ZI = (hI ? xI.top - pI.top : pI.bottom - xI.bottom) - PI;
            if (ZI < LI && !1 !== MI.resize) {
              if (ZI < this.view.defaultLineHeight) {
                uI.style.top = Wm;
                continue
              }
              fm.set(MI, LI), uI.style.height = (LI = ZI) / mI + "px"
            } else uI.style.height && (uI.style.height = "");
            let KI = hI ? xI.top - LI - PI - XI.y : xI.bottom + PI + XI.y,
              yI = qI + DI;
            if (!0 !== MI.overlap)
              for (let II of EI) II.left < yI && II.right > qI && II.top < KI + LI && II.bottom > KI && (KI = hI ? II.top - LI - 2 - PI : II.bottom + PI + 2);
            if ("absolute" == this.position ? (uI.style.top = (KI - II.parent.top) / mI + "px", tm(uI, (qI - II.parent.left) / rI)) : (uI.style.top = KI / mI + "px", tm(uI, qI / rI)), eI) {
              let II = xI.left + (HI ? XI.x : -XI.x) - (qI + 14 - 7);
              eI.style.left = II / rI + "px"
            }!0 !== MI.overlap && EI.push({
              left: qI,
              top: KI,
              right: yI,
              bottom: KI + LI
            }), uI.classList.toggle("cm-tooltip-above", hI), uI.classList.toggle("cm-tooltip-below", !hI), MI.positioned && MI.positioned(II.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let II of this.manager.tooltipViews) II.dom.style.top = Wm
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function tm(II, JI) {
      let iI = parseInt(II.style.left, 10);
      (isNaN(iI) || Math.abs(JI - iI) > 1) && (II.style.left = JI + "px")
    }
    const Sm = Nr.baseTheme({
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
      Tm = {
        x: 0,
        y: 0
      },
      dm = pI.n.define({
        enables: [sm, Sm]
      }),
      am = pI.n.define({
        combine: II => II.reduce(((II, JI) => II.concat(JI)), [])
      });
    class Om {
      static create(II) {
        return new Om(II)
      }
      constructor(II) {
        this.view = II, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Gm(II, am, ((II, JI) => this.createHostedView(II, JI)), (II => II.dom.remove()))
      }
      createHostedView(II, JI) {
        let iI = II.create(this.view);
        return iI.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(iI.dom, JI ? JI.dom.nextSibling : this.dom.firstChild), this.mounted && iI.mount && iI.mount(this.view), iI
      }
      mount(II) {
        for (let JI of this.manager.tooltipViews) JI.mount && JI.mount(II);
        this.mounted = !0
      }
      positioned(II) {
        for (let JI of this.manager.tooltipViews) JI.positioned && JI.positioned(II)
      }
      update(II) {
        this.manager.update(II)
      }
      destroy() {
        var II;
        for (let JI of this.manager.tooltipViews) null === (II = JI.destroy) || void 0 === II || II.call(JI)
      }
      passProp(II) {
        let JI;
        for (let iI of this.manager.tooltipViews) {
          let pI = iI[II];
          if (void 0 !== pI)
            if (void 0 === JI) JI = pI;
            else if (JI !== pI) return
        }
        return JI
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
    const Ym = dm.compute([am], (II => {
      let JI = II.facet(am);
      return 0 === JI.length ? null : {
        pos: Math.min(...JI.map((II => II.pos))),
        end: Math.max(...JI.map((II => {
          var JI;
          return null !== (JI = II.end) && void 0 !== JI ? JI : II.pos
        }))),
        create: Om.create,
        above: JI[0].above,
        arrow: JI.some((II => II.arrow))
      }
    }));
    class Rm {
      constructor(II, JI, iI, pI, rI) {
        this.view = II, this.source = JI, this.field = iI, this.setHover = pI, this.hoverTime = rI, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: II.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), II.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), II.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let II = Date.now() - this.lastMove.time;
        II < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - II) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: II,
          lastMove: JI
        } = this, iI = II.docView.tile.nearest(JI.target);
        if (!iI) return;
        let pI, rI = 1;
        if (iI.isWidget()) pI = iI.posAtStart;
        else {
          if (pI = II.posAtCoords(JI), null == pI) return;
          let iI = II.coordsAtPos(pI);
          if (!iI || JI.y < iI.top || JI.y > iI.bottom || JI.x < iI.left - II.defaultCharacterWidth || JI.x > iI.right + II.defaultCharacterWidth) return;
          let mI = II.bidiSpans(II.state.doc.lineAt(pI)).find((II => II.from <= pI && II.to >= pI)),
            EI = mI && mI.dir == MJ.RTL ? -1 : 1;
          rI = JI.x < iI.left ? -EI : EI
        }
        let mI = this.source(II, pI, rI);
        if (null === mI || void 0 === mI ? void 0 : mI.then) {
          let JI = this.pending = {
            pos: pI
          };
          mI.then((iI => {
            this.pending == JI && (this.pending = null, !iI || Array.isArray(iI) && !iI.length || II.dispatch({
              effects: this.setHover.of(Array.isArray(iI) ? iI : [iI])
            }))
          }), (JI => YJ(II.state, JI, "hover tooltip")))
        } else !mI || Array.isArray(mI) && !mI.length || II.dispatch({
          effects: this.setHover.of(Array.isArray(mI) ? mI : [mI])
        })
      }
      get tooltip() {
        let II = this.view.plugin(sm),
          JI = II ? II.manager.tooltips.findIndex((II => II.create == Om.create)) : -1;
        return JI > -1 ? II.manager.tooltipViews[JI] : null
      }
      mousemove(II) {
        var JI, iI;
        this.lastMove = {
          x: II.clientX,
          y: II.clientY,
          target: II.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: pI,
          tooltip: rI
        } = this;
        if (pI.length && rI && ! function(II, JI) {
            let iI, {
              left: pI,
              right: rI,
              top: mI,
              bottom: EI
            } = II.getBoundingClientRect();
            if (iI = II.querySelector(".cm-tooltip-arrow")) {
              let II = iI.getBoundingClientRect();
              mI = Math.min(II.top, mI), EI = Math.max(II.bottom, EI)
            }
            return JI.clientX >= pI - Qm && JI.clientX <= rI + Qm && JI.clientY >= mI - Qm && JI.clientY <= EI + Qm
          }(rI.dom, II) || this.pending) {
          let {
            pos: rI
          } = pI[0] || this.pending, mI = null !== (iI = null === (JI = pI[0]) || void 0 === JI ? void 0 : JI.end) && void 0 !== iI ? iI : rI;
          (rI == mI ? this.view.posAtCoords(this.lastMove) == rI : function(II, JI, iI, pI, rI) {
            let mI = II.scrollDOM.getBoundingClientRect(),
              EI = II.documentTop + II.documentPadding.top + II.contentHeight;
            if (mI.left > pI || mI.right < pI || mI.top > rI || Math.min(mI.bottom, EI) < rI) return !1;
            let gI = II.posAtCoords({
              x: pI,
              y: rI
            }, !1);
            return gI >= JI && gI <= iI
          }(this.view, rI, mI, II.clientX, II.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(II) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: JI
        } = this;
        if (JI.length) {
          let {
            tooltip: JI
          } = this;
          JI && JI.dom.contains(II.relatedTarget) ? this.watchTooltipLeave(JI.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(II) {
        let JI = iI => {
          II.removeEventListener("mouseleave", JI), this.active.length && !this.view.dom.contains(iI.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        II.addEventListener("mouseleave", JI)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const Qm = 4;

    function Um(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        iI = pI.x.define(),
        rI = pI.z.define({
          create: () => [],
          update(II, rI) {
            if (II.length && (JI.hideOnChange && (rI.docChanged || rI.selection) ? II = [] : JI.hideOn && (II = II.filter((II => !JI.hideOn(rI, II)))), rI.docChanged)) {
              let JI = [];
              for (let iI of II) {
                let II = rI.changes.mapPos(iI.pos, -1, pI.o.TrackDel);
                if (null != II) {
                  let pI = Object.assign(Object.create(null), iI);
                  pI.pos = II, null != pI.end && (pI.end = rI.changes.mapPos(pI.end)), JI.push(pI)
                }
              }
              II = JI
            }
            for (let JI of rI.effects) JI.is(iI) && (II = JI.value), JI.is(zm) && (II = []);
            return II
          },
          provide: II => am.from(II)
        });
      return {
        active: rI,
        extension: [rI, lJ.define((pI => new Rm(pI, II, rI, iI, JI.hoverTime || 300))), Ym]
      }
    }

    function lm(II, JI) {
      let iI = II.plugin(sm);
      if (!iI) return null;
      let pI = iI.manager.tooltips.indexOf(JI);
      return pI < 0 ? null : iI.manager.tooltipViews[pI]
    }
    const zm = pI.x.define();
    const Bm = pI.n.define({
      combine(II) {
        let JI, iI;
        for (let pI of II) JI = JI || pI.topContainer, iI = iI || pI.bottomContainer;
        return {
          topContainer: JI,
          bottomContainer: iI
        }
      }
    });

    function IE(II, JI) {
      let iI = II.plugin(JE),
        pI = iI ? iI.specs.indexOf(JI) : -1;
      return pI > -1 ? iI.panels[pI] : null
    }
    const JE = lJ.fromClass(class {
      constructor(II) {
        this.input = II.state.facet(rE), this.specs = this.input.filter((II => II)), this.panels = this.specs.map((JI => JI(II)));
        let JI = II.state.facet(Bm);
        this.top = new iE(II, !0, JI.topContainer), this.bottom = new iE(II, !1, JI.bottomContainer), this.top.sync(this.panels.filter((II => II.top))), this.bottom.sync(this.panels.filter((II => !II.top)));
        for (let iI of this.panels) iI.dom.classList.add("cm-panel"), iI.mount && iI.mount()
      }
      update(II) {
        let JI = II.state.facet(Bm);
        this.top.container != JI.topContainer && (this.top.sync([]), this.top = new iE(II.view, !0, JI.topContainer)), this.bottom.container != JI.bottomContainer && (this.bottom.sync([]), this.bottom = new iE(II.view, !1, JI.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let iI = II.state.facet(rE);
        if (iI != this.input) {
          let JI = iI.filter((II => II)),
            pI = [],
            rI = [],
            mI = [],
            EI = [];
          for (let iI of JI) {
            let JI, gI = this.specs.indexOf(iI);
            gI < 0 ? (JI = iI(II.view), EI.push(JI)) : (JI = this.panels[gI], JI.update && JI.update(II)), pI.push(JI), (JI.top ? rI : mI).push(JI)
          }
          this.specs = JI, this.panels = pI, this.top.sync(rI), this.bottom.sync(mI);
          for (let II of EI) II.dom.classList.add("cm-panel"), II.mount && II.mount()
        } else
          for (let pI of this.panels) pI.update && pI.update(II)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: II => Nr.scrollMargins.of((JI => {
        let iI = JI.plugin(II);
        return iI && {
          top: iI.top.scrollMargin(),
          bottom: iI.bottom.scrollMargin()
        }
      }))
    });
    class iE {
      constructor(II, JI, iI) {
        this.view = II, this.top = JI, this.container = iI, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(II) {
        for (let JI of this.panels) JI.destroy && II.indexOf(JI) < 0 && JI.destroy();
        this.panels = II, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let II = this.container || this.view.dom;
          II.insertBefore(this.dom, this.top ? II.firstChild : null)
        }
        let II = this.dom.firstChild;
        for (let JI of this.panels)
          if (JI.dom.parentNode == this.dom) {
            for (; II != JI.dom;) II = pE(II);
            II = II.nextSibling
          } else this.dom.insertBefore(JI.dom, II);
        for (; II;) II = pE(II)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let II of this.classes.split(" ")) II && this.container.classList.remove(II);
          for (let II of (this.classes = this.view.themeClasses).split(" ")) II && this.container.classList.add(II)
        }
      }
    }

    function pE(II) {
      let JI = II.nextSibling;
      return II.remove(), JI
    }
    const rE = pI.n.define({
      enables: JE
    });

    function mE(II, JI) {
      let iI, rI = new Promise((II => iI = II)),
        mI = II => function(II, JI, iI) {
          let pI = JI.content ? JI.content(II, (() => EI(null))) : null;
          if (!pI) {
            if (pI = (0, xI.c)("form"), JI.input) {
              let II = (0, xI.c)("input", JI.input);
              /^(text|password|number|email|tel|url)$/.test(II.type) && II.classList.add("cm-textfield"), II.name || (II.name = "input"), pI.appendChild((0, xI.c)("label", (JI.label || "") + ": ", II))
            } else pI.appendChild(document.createTextNode(JI.label || ""));
            pI.appendChild(document.createTextNode(" ")), pI.appendChild((0, xI.c)("button", {
              class: "cm-button",
              type: "submit"
            }, JI.submitLabel || "OK"))
          }
          let rI = "FORM" == pI.nodeName ? [pI] : pI.querySelectorAll("form");
          for (let gI = 0; gI < rI.length; gI++) {
            let II = rI[gI];
            II.addEventListener("keydown", (JI => {
              27 == JI.keyCode ? (JI.preventDefault(), EI(null)) : 13 == JI.keyCode && (JI.preventDefault(), EI(II))
            })), II.addEventListener("submit", (JI => {
              JI.preventDefault(), EI(II)
            }))
          }
          let mI = (0, xI.c)("div", pI, (0, xI.c)("button", {
            onclick: () => EI(null),
            "aria-label": II.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          JI.class && (mI.className = JI.class);

          function EI(JI) {
            mI.contains(mI.ownerDocument.activeElement) && II.focus(), iI(JI)
          }
          return mI.classList.add("cm-dialog"), {
            dom: mI,
            top: JI.top,
            mount: () => {
              if (JI.focus) {
                let II;
                II = "string" == typeof JI.focus ? pI.querySelector(JI.focus) : pI.querySelector("input") || pI.querySelector("button"), II && "select" in II ? II.select() : II && "focus" in II && II.focus()
              }
            }
          }
        }(II, JI, iI);
      II.state.field(EE, !1) ? II.dispatch({
        effects: gE.of(mI)
      }) : II.dispatch({
        effects: pI.x.appendConfig.of(EE.init((() => [mI])))
      });
      let EI = wE.of(mI);
      return {
        close: EI,
        result: rI.then((JI => ((II.win.queueMicrotask || (JI => II.win.setTimeout(JI, 10)))((() => {
          II.state.field(EE).indexOf(mI) > -1 && II.dispatch({
            effects: EI
          })
        })), JI)))
      }
    }
    const EE = pI.z.define({
        create: () => [],
        update(II, JI) {
          for (let iI of JI.effects) iI.is(gE) ? II = [iI.value].concat(II) : iI.is(wE) && (II = II.filter((II => II != iI.value)));
          return II
        },
        provide: II => rE.computeN([II], (JI => JI.field(II)))
      }),
      gE = pI.x.define(),
      wE = pI.x.define();
    class ME extends pI.w {
      compare(II) {
        return this == II || this.constructor == II.constructor && this.eq(II)
      }
      eq(II) {
        return !1
      }
      destroy(II) {}
    }
    ME.prototype.elementClass = "", ME.prototype.toDOM = void 0, ME.prototype.mapMode = pI.o.TrackBefore, ME.prototype.startSide = ME.prototype.endSide = -1, ME.prototype.point = !0;
    const uE = pI.n.define(),
      xE = pI.n.define(),
      kE = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => pI.v.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      eE = pI.n.define();

    function PE(II) {
      return [LE(), eE.of({
        ...kE,
        ...II
      })]
    }
    const DE = pI.n.define({
      combine: II => II.some((II => II))
    });

    function LE(II) {
      let JI = [XE];
      return II && !1 === II.fixed && JI.push(DE.of(!0)), JI
    }
    const XE = lJ.fromClass(class {
      constructor(II) {
        this.view = II, this.domAfter = null, this.prevViewport = II.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = II.state.facet(eE).map((JI => new ZE(II, JI))), this.fixed = !II.state.facet(DE);
        for (let JI of this.gutters) "after" == JI.config.side ? this.getDOMAfter().appendChild(JI.dom) : this.dom.appendChild(JI.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), II.scrollDOM.insertBefore(this.dom, II.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(II) {
        if (this.updateGutters(II)) {
          let JI = this.prevViewport,
            iI = II.view.viewport,
            pI = Math.min(JI.to, iI.to) - Math.max(JI.from, iI.from);
          this.syncGutters(pI < .8 * (iI.to - iI.from))
        }
        if (II.geometryChanged) {
          let II = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = II, this.domAfter && (this.domAfter.style.minHeight = II)
        }
        this.view.state.facet(DE) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = II.view.viewport
      }
      syncGutters(II) {
        let JI = this.dom.nextSibling;
        II && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let iI = pI.v.iter(this.view.state.facet(uE), this.view.viewport.from),
          rI = [],
          mI = this.gutters.map((II => new hE(II, this.view.viewport, -this.view.documentPadding.top)));
        for (let pI of this.view.viewportLineBlocks)
          if (rI.length && (rI = []), Array.isArray(pI.type)) {
            let II = !0;
            for (let JI of pI.type)
              if (JI.type == VI.Text && II) {
                qE(iI, rI, JI.from);
                for (let II of mI) II.line(this.view, JI, rI);
                II = !1
              } else if (JI.widget)
              for (let II of mI) II.widget(this.view, JI)
          } else if (pI.type == VI.Text) {
          qE(iI, rI, pI.from);
          for (let II of mI) II.line(this.view, pI, rI)
        } else if (pI.widget)
          for (let II of mI) II.widget(this.view, pI);
        for (let pI of mI) pI.finish();
        II && (this.view.scrollDOM.insertBefore(this.dom, JI), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(II) {
        let JI = II.startState.facet(eE),
          iI = II.state.facet(eE),
          rI = II.docChanged || II.heightChanged || II.viewportChanged || !pI.v.eq(II.startState.facet(uE), II.state.facet(uE), II.view.viewport.from, II.view.viewport.to);
        if (JI == iI)
          for (let pI of this.gutters) pI.update(II) && (rI = !0);
        else {
          rI = !0;
          let pI = [];
          for (let rI of iI) {
            let iI = JI.indexOf(rI);
            iI < 0 ? pI.push(new ZE(this.view, rI)) : (this.gutters[iI].update(II), pI.push(this.gutters[iI]))
          }
          for (let II of this.gutters) II.dom.remove(), pI.indexOf(II) < 0 && II.destroy();
          for (let II of pI) "after" == II.config.side ? this.getDOMAfter().appendChild(II.dom) : this.dom.appendChild(II.dom);
          this.gutters = pI
        }
        return rI
      }
      destroy() {
        for (let II of this.gutters) II.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: II => Nr.scrollMargins.of((JI => {
        let iI = JI.plugin(II);
        if (!iI || 0 == iI.gutters.length || !iI.fixed) return null;
        let pI = iI.dom.offsetWidth * JI.scaleX,
          rI = iI.domAfter ? iI.domAfter.offsetWidth * JI.scaleX : 0;
        return JI.textDirection == MJ.LTR ? {
          left: pI,
          right: rI
        } : {
          right: pI,
          left: rI
        }
      }))
    });

    function HE(II) {
      return Array.isArray(II) ? II : [II]
    }

    function qE(II, JI, iI) {
      for (; II.value && II.from <= iI;) II.from == iI && JI.push(II.value), II.next()
    }
    class hE {
      constructor(II, JI, iI) {
        this.gutter = II, this.height = iI, this.i = 0, this.cursor = pI.v.iter(II.markers, JI.from)
      }
      addElement(II, JI, iI) {
        let {
          gutter: pI
        } = this, rI = (JI.top - this.height) / II.scaleY, mI = JI.height / II.scaleY;
        if (this.i == pI.elements.length) {
          let JI = new KE(II, mI, rI, iI);
          pI.elements.push(JI), pI.dom.appendChild(JI.dom)
        } else pI.elements[this.i].update(II, mI, rI, iI);
        this.height = JI.bottom, this.i++
      }
      line(II, JI, iI) {
        let pI = [];
        qE(this.cursor, pI, JI.from), iI.length && (pI = pI.concat(iI));
        let rI = this.gutter.config.lineMarker(II, JI, pI);
        rI && pI.unshift(rI);
        let mI = this.gutter;
        (0 != pI.length || mI.config.renderEmptyElements) && this.addElement(II, JI, pI)
      }
      widget(II, JI) {
        let iI = this.gutter.config.widgetMarker(II, JI.widget, JI),
          pI = iI ? [iI] : null;
        for (let rI of II.state.facet(xE)) {
          let iI = rI(II, JI.widget, JI);
          iI && (pI || (pI = [])).push(iI)
        }
        pI && this.addElement(II, JI, pI)
      }
      finish() {
        let II = this.gutter;
        for (; II.elements.length > this.i;) {
          let JI = II.elements.pop();
          II.dom.removeChild(JI.dom), JI.destroy()
        }
      }
    }
    class ZE {
      constructor(II, JI) {
        this.view = II, this.config = JI, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let iI in JI.domEventHandlers) this.dom.addEventListener(iI, (pI => {
          let rI, mI = pI.target;
          if (mI != this.dom && this.dom.contains(mI)) {
            for (; mI.parentNode != this.dom;) mI = mI.parentNode;
            let II = mI.getBoundingClientRect();
            rI = (II.top + II.bottom) / 2
          } else rI = pI.clientY;
          let EI = II.lineBlockAtHeight(rI - II.documentTop);
          JI.domEventHandlers[iI](II, EI, pI) && pI.preventDefault()
        }));
        this.markers = HE(JI.markers(II)), JI.initialSpacer && (this.spacer = new KE(II, 0, 0, [JI.initialSpacer(II)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(II) {
        let JI = this.markers;
        if (this.markers = HE(this.config.markers(II.view)), this.spacer && this.config.updateSpacer) {
          let JI = this.config.updateSpacer(this.spacer.markers[0], II);
          JI != this.spacer.markers[0] && this.spacer.update(II.view, 0, 0, [JI])
        }
        let iI = II.view.viewport;
        return !pI.v.eq(this.markers, JI, iI.from, iI.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(II)
      }
      destroy() {
        for (let II of this.elements) II.destroy()
      }
    }
    class KE {
      constructor(II, JI, iI, pI) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(II, JI, iI, pI)
      }
      update(II, JI, iI, pI) {
        this.height != JI && (this.height = JI, this.dom.style.height = JI + "px"), this.above != iI && (this.dom.style.marginTop = (this.above = iI) ? iI + "px" : ""),
          function(II, JI) {
            if (II.length != JI.length) return !1;
            for (let iI = 0; iI < II.length; iI++)
              if (!II[iI].compare(JI[iI])) return !1;
            return !0
          }(this.markers, pI) || this.setMarkers(II, pI)
      }
      setMarkers(II, JI) {
        let iI = "cm-gutterElement",
          pI = this.dom.firstChild;
        for (let rI = 0, mI = 0;;) {
          let EI = mI,
            gI = rI < JI.length ? JI[rI++] : null,
            wI = !1;
          if (gI) {
            let II = gI.elementClass;
            II && (iI += " " + II);
            for (let JI = mI; JI < this.markers.length; JI++)
              if (this.markers[JI].compare(gI)) {
                EI = JI, wI = !0;
                break
              }
          } else EI = this.markers.length;
          for (; mI < EI;) {
            let II = this.markers[mI++];
            if (II.toDOM) {
              II.destroy(pI);
              let JI = pI.nextSibling;
              pI.remove(), pI = JI
            }
          }
          if (!gI) break;
          gI.toDOM && (wI ? pI = pI.nextSibling : this.dom.insertBefore(gI.toDOM(II), pI)), wI && mI++
        }
        this.dom.className = iI, this.markers = JI
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const yE = pI.n.define(),
      cE = pI.n.define(),
      nE = pI.n.define({
        combine: II => (0, pI.L)(II, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(II, JI) {
            let iI = Object.assign({}, II);
            for (let pI in JI) {
              let II = iI[pI],
                rI = JI[pI];
              iI[pI] = II ? (JI, iI, pI) => II(JI, iI, pI) || rI(JI, iI, pI) : rI
            }
            return iI
          }
        })
      });
    class CE extends ME {
      constructor(II) {
        super(), this.number = II
      }
      eq(II) {
        return this.number == II.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function FE(II, JI) {
      return II.state.facet(nE).formatNumber(JI, II.state)
    }
    const NE = eE.compute([nE], (II => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: II => II.state.facet(yE),
      lineMarker: (II, JI, iI) => iI.some((II => II.toDOM)) ? null : new CE(FE(II, II.state.doc.lineAt(JI.from).number)),
      widgetMarker: (II, JI, iI) => {
        for (let pI of II.state.facet(cE)) {
          let rI = pI(II, JI, iI);
          if (rI) return rI
        }
        return null
      },
      lineMarkerChange: II => II.startState.facet(nE) != II.state.facet(nE),
      initialSpacer: II => new CE(FE(II, VE(II.state.doc.lines))),
      updateSpacer(II, JI) {
        let iI = FE(JI.view, VE(JI.view.state.doc.lines));
        return iI == II.number ? II : new CE(iI)
      },
      domEventHandlers: II.facet(nE).domEventHandlers,
      side: "before"
    })));

    function AE() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [nE.of(II), LE(), NE]
    }

    function VE(II) {
      let JI = 9;
      for (; JI < II;) JI = 10 * JI + 9;
      return JI
    }
    const bE = new class extends ME {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      WE = uE.compute(["selection"], (II => {
        let JI = [],
          iI = -1;
        for (let pI of II.selection.Lk) {
          let rI = II.doc.lineAt(pI.head).from;
          rI > iI && (iI = rI, JI.push(bE.range(rI)))
        }
        return pI.v.of(JI)
      }));

    function GE() {
      return WE
    }
  },
  56169: (II, JI, iI) => {
    iI.d(JI, {
      A: () => GI,
      B: () => PI,
      e: () => pI,
      f: () => eI,
      j: () => EI,
      n: () => uI,
      q: () => MI,
      s: () => WI,
      w: () => jI
    });
    const pI = 1024;
    let rI = 0;
    class mI {
      constructor(II, JI) {
        this.from = II, this.to = JI
      }
    }
    class EI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = rI++, this.perNode = !!II.perNode, this.deserialize = II.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = II.combine || null
      }
      add(II) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof II && (II = MI.match(II)), JI => {
          let iI = II(JI);
          return void 0 === iI ? null : [this, iI]
        }
      }
    }
    EI.closedBy = new EI({
      deserialize: II => II.split(" ")
    }), EI.openedBy = new EI({
      deserialize: II => II.split(" ")
    }), EI.group = new EI({
      deserialize: II => II.split(" ")
    }), EI.isolate = new EI({
      deserialize: II => {
        if (II && "rtl" != II && "ltr" != II && "auto" != II) throw new RangeError("Invalid value for isolate: " + II);
        return II || "auto"
      }
    }), EI.contextHash = new EI({
      perNode: !0
    }), EI.lookAhead = new EI({
      perNode: !0
    }), EI.mounted = new EI({
      perNode: !0
    });
    class gI {
      constructor(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = II, this.overlay = JI, this.parser = iI, this.bracketed = pI
      }
      static get(II) {
        return II && II.props && II.props[EI.mounted.id]
      }
    }
    const wI = Object.create(null);
    class MI {
      constructor(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = II, this.props = JI, this.id = iI, this.flags = pI
      }
      static define(II) {
        let JI = II.props && II.props.length ? Object.create(null) : wI,
          iI = (II.top ? 1 : 0) | (II.skipped ? 2 : 0) | (II.error ? 4 : 0) | (null == II.name ? 8 : 0),
          pI = new MI(II.name || "", JI, II.id, iI);
        if (II.props)
          for (let rI of II.props)
            if (Array.isArray(rI) || (rI = rI(pI)), rI) {
              if (rI[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              JI[rI[0].id] = rI[1]
            } return pI
      }
      prop(II) {
        return this.props[II.id]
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
      is(II) {
        if ("string" == typeof II) {
          if (this.name == II) return !0;
          let JI = this.prop(EI.group);
          return !!JI && JI.indexOf(II) > -1
        }
        return this.id == II
      }
      static match(II) {
        let JI = Object.create(null);
        for (let iI in II)
          for (let pI of iI.split(" ")) JI[pI] = II[iI];
        return II => {
          for (let iI = II.prop(EI.group), pI = -1; pI < (iI ? iI.length : 0); pI++) {
            let rI = JI[pI < 0 ? II.name : iI[pI]];
            if (rI) return rI
          }
        }
      }
    }
    MI.none = new MI("", Object.create(null), 0, 8);
    class uI {
      constructor(II) {
        this.types = II;
        for (let JI = 0; JI < II.length; JI++)
          if (II[JI].id != JI) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let II = [];
        for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        for (let rI of this.types) {
          let JI = null;
          for (let II of iI) {
            let iI = II(rI);
            if (iI) {
              JI || (JI = Object.assign({}, rI.props));
              let II = iI[1],
                pI = iI[0];
              pI.combine && pI.id in JI && (II = pI.combine(JI[pI.id], II)), JI[pI.id] = II
            }
          }
          II.push(JI ? new MI(rI.name, JI, rI.id, rI.flags) : rI)
        }
        return new uI(II)
      }
    }
    const xI = new WeakMap,
      kI = new WeakMap;
    var eI;
    ! function(II) {
      II[II.ExcludeBuffers = 1] = "ExcludeBuffers", II[II.IncludeAnonymous = 2] = "IncludeAnonymous", II[II.IgnoreMounts = 4] = "IgnoreMounts", II[II.IgnoreOverlays = 8] = "IgnoreOverlays", II[II.EnterBracketed = 16] = "EnterBracketed"
    }(eI || (eI = {}));
    class PI {
      constructor(II, JI, iI, pI, rI) {
        if (this.type = II, this.children = JI, this.positions = iI, this.length = pI, this.props = null, rI && rI.length) {
          this.props = Object.create(null);
          for (let [II, JI] of rI) this.props["number" == typeof II ? II : II.id] = JI
        }
      }
      toString() {
        let II = gI.get(this);
        if (II && !II.overlay) return II.tree.toString();
        let JI = "";
        for (let iI of this.children) {
          let II = iI.toString();
          II && (JI && (JI += ","), JI += II)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (JI.length ? "(" + JI + ")" : "") : JI
      }
      cursor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new FI(this.topNode, II)
      }
      cursorAt(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = xI.get(this) || this.topNode,
          pI = new FI(iI);
        return pI.moveTo(II, JI), xI.set(this, pI._tree), pI
      }
      get topNode() {
        return new hI(this, 0, 0, null)
      }
      resolve(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = HI(xI.get(this) || this.topNode, II, JI, !1);
        return xI.set(this, iI), iI
      }
      resolveInner(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = HI(kI.get(this) || this.topNode, II, JI, !0);
        return kI.set(this, iI), iI
      }
      resolveStack(II) {
        return function(II, JI, iI) {
          let pI = II.resolveInner(JI, iI),
            rI = null;
          for (let mI = pI instanceof hI ? pI : pI.context.parent; mI; mI = mI.parent)
            if (mI.index < 0) {
              let II = mI.parent;
              (rI || (rI = [pI])).push(II.resolve(JI, iI)), mI = II
            } else {
              let II = gI.get(mI.tree);
              if (II && II.overlay && II.overlay[0].from <= JI && II.overlay[II.overlay.length - 1].to >= JI) {
                let EI = new hI(II.tree, II.overlay[0].from + mI.from, -1, mI);
                (rI || (rI = [pI])).push(HI(EI, JI, iI, !1))
              }
            } return rI ? nI(rI) : pI
        }(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(II) {
        let {
          enter: JI,
          leave: iI,
          from: pI = 0,
          to: rI = this.length
        } = II, mI = II.mode || 0, EI = (mI & eI.IncludeAnonymous) > 0;
        for (let gI = this.cursor(mI | eI.IncludeAnonymous);;) {
          let II = !1;
          if (gI.from <= rI && gI.to >= pI && (!EI && gI.type.isAnonymous || !1 !== JI(gI))) {
            if (gI.firstChild()) continue;
            II = !0
          }
          for (; II && iI && (EI || !gI.type.isAnonymous) && iI(gI), !gI.nextSibling();) {
            if (!gI.parent()) return;
            II = !0
          }
        }
      }
      prop(II) {
        return II.perNode ? this.props ? this.props[II.id] : void 0 : this.type.prop(II)
      }
      get propValues() {
        let II = [];
        if (this.props)
          for (let JI in this.props) II.push([+JI, this.props[JI]]);
        return II
      }
      balance() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : bI(MI.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((II, JI, iI) => new PI(this.type, II, JI, iI, this.propValues)), II.makeTree || ((II, JI, iI) => new PI(MI.none, II, JI, iI)))
      }
      static build(II) {
        return function(II) {
          var JI;
          let {
            buffer: iI,
            nodeSet: rI,
            maxBufferLength: mI = pI,
            reused: gI = [],
            minRepeatType: wI = rI.types.length
          } = II, MI = Array.isArray(iI) ? new DI(iI, iI.length) : iI, uI = rI.types, xI = 0, kI = 0;

          function eI(II, JI, iI, pI, EI, PI) {
            let {
              id: DI,
              start: yI,
              end: cI,
              size: nI
            } = MI, CI = kI, FI = xI;
            if (nI < 0) {
              if (MI.next(), -1 == nI) {
                let JI = gI[DI];
                return iI.push(JI), void pI.push(yI - II)
              }
              if (-3 == nI) return void(xI = DI);
              if (-4 == nI) return void(kI = DI);
              throw new RangeError(`Unrecognized record size: ${nI}`)
            }
            let NI, AI, VI = uI[DI],
              WI = yI - II;
            if (cI - yI <= mI && (AI = ZI(MI.pos - JI, EI))) {
              let JI = new Uint16Array(AI.size - AI.skip),
                iI = MI.pos - AI.size,
                pI = JI.length;
              for (; MI.pos > iI;) pI = KI(AI.start, JI, pI);
              NI = new LI(JI, cI - AI.start, rI), WI = AI.start - II
            } else {
              let II = MI.pos - nI;
              MI.next();
              let JI = [],
                iI = [],
                pI = DI >= wI ? DI : -1,
                rI = 0,
                EI = cI;
              for (; MI.pos > II;) pI >= 0 && MI.id == pI && MI.size >= 0 ? (MI.end <= EI - mI && (qI(JI, iI, yI, rI, MI.end, EI, pI, CI, FI), rI = JI.length, EI = MI.end), MI.next()) : PI > 2500 ? XI(yI, II, JI, iI) : eI(yI, II, JI, iI, pI, PI + 1);
              if (pI >= 0 && rI > 0 && rI < JI.length && qI(JI, iI, yI, rI, yI, EI, pI, CI, FI), JI.reverse(), iI.reverse(), pI > -1 && rI > 0) {
                let II = HI(VI, FI);
                NI = bI(VI, JI, iI, 0, JI.length, 0, cI - yI, II, II)
              } else NI = hI(VI, JI, iI, cI - yI, CI - cI, FI)
            }
            iI.push(NI), pI.push(WI)
          }

          function XI(II, JI, iI, pI) {
            let EI = [],
              gI = 0,
              wI = -1;
            for (; MI.pos > JI;) {
              let {
                id: II,
                start: JI,
                end: iI,
                size: pI
              } = MI;
              if (pI > 4) MI.next();
              else {
                if (wI > -1 && JI < wI) break;
                wI < 0 && (wI = iI - mI), EI.push(II, JI, iI), gI++, MI.next()
              }
            }
            if (gI) {
              let JI = new Uint16Array(4 * gI),
                mI = EI[EI.length - 2];
              for (let II = EI.length - 3, iI = 0; II >= 0; II -= 3) JI[iI++] = EI[II], JI[iI++] = EI[II + 1] - mI, JI[iI++] = EI[II + 2] - mI, JI[iI++] = iI;
              iI.push(new LI(JI, EI[2] - mI, rI)), pI.push(mI - II)
            }
          }

          function HI(II, JI) {
            return (iI, pI, rI) => {
              let mI, gI, wI = 0,
                MI = iI.length - 1;
              if (MI >= 0 && (mI = iI[MI]) instanceof PI) {
                if (!MI && mI.type == II && mI.length == rI) return mI;
                (gI = mI.prop(EI.lookAhead)) && (wI = pI[MI] + mI.length + gI)
              }
              return hI(II, iI, pI, rI, wI, JI)
            }
          }

          function qI(II, JI, iI, pI, mI, EI, gI, wI, MI) {
            let uI = [],
              xI = [];
            for (; II.length > pI;) uI.push(II.pop()), xI.push(JI.pop() + iI - mI);
            II.push(hI(rI.types[gI], uI, xI, EI - mI, wI - EI, MI)), JI.push(mI - iI)
          }

          function hI(II, JI, iI, pI, rI, mI, gI) {
            if (mI) {
              let II = [EI.contextHash, mI];
              gI = gI ? [II].concat(gI) : [II]
            }
            if (rI > 25) {
              let II = [EI.lookAhead, rI];
              gI = gI ? [II].concat(gI) : [II]
            }
            return new PI(II, JI, iI, pI, gI)
          }

          function ZI(II, JI) {
            let iI = MI.fork(),
              pI = 0,
              rI = 0,
              EI = 0,
              gI = iI.end - mI,
              uI = {
                size: 0,
                start: 0,
                skip: 0
              };
            II: for (let mI = iI.pos - II; iI.pos > mI;) {
              let II = iI.size;
              if (iI.id == JI && II >= 0) {
                uI.size = pI, uI.start = rI, uI.skip = EI, EI += 4, pI += 4, iI.next();
                continue
              }
              let MI = iI.pos - II;
              if (II < 0 || MI < mI || iI.start < gI) break;
              let xI = iI.id >= wI ? 4 : 0,
                kI = iI.start;
              for (iI.next(); iI.pos > MI;) {
                if (iI.size < 0) {
                  if (-3 != iI.size && -4 != iI.size) break II;
                  xI += 4
                } else iI.id >= wI && (xI += 4);
                iI.next()
              }
              rI = kI, pI += II, EI += xI
            }
            return (JI < 0 || pI == II) && (uI.size = pI, uI.start = rI, uI.skip = EI), uI.size > 4 ? uI : void 0
          }

          function KI(II, JI, iI) {
            let {
              id: pI,
              start: rI,
              end: mI,
              size: EI
            } = MI;
            if (MI.next(), EI >= 0 && pI < wI) {
              let gI = iI;
              if (EI > 4) {
                let pI = MI.pos - (EI - 4);
                for (; MI.pos > pI;) iI = KI(II, JI, iI)
              }
              JI[--iI] = gI, JI[--iI] = mI - II, JI[--iI] = rI - II, JI[--iI] = pI
            } else - 3 == EI ? xI = pI : -4 == EI && (kI = pI);
            return iI
          }
          let yI = [],
            cI = [];
          for (; MI.pos > 0;) eI(II.start || 0, II.bufferStart || 0, yI, cI, -1, 0);
          let nI = null !== (JI = II.length) && void 0 !== JI ? JI : yI.length ? cI[0] + yI[0].length : 0;
          return new PI(uI[II.topID], yI.reverse(), cI.reverse(), nI)
        }(II)
      }
    }
    PI.empty = new PI(MI.none, [], [], 0);
    class DI {
      constructor(II, JI) {
        this.buffer = II, this.index = JI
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
        return new DI(this.buffer, this.index)
      }
    }
    class LI {
      constructor(II, JI, iI) {
        this.buffer = II, this.length = JI, this.set = iI
      }
      get type() {
        return MI.none
      }
      toString() {
        let II = [];
        for (let JI = 0; JI < this.buffer.length;) II.push(this.childString(JI)), JI = this.buffer[JI + 3];
        return II.join(",")
      }
      childString(II) {
        let JI = this.buffer[II],
          iI = this.buffer[II + 3],
          pI = this.set.types[JI],
          rI = pI.name;
        if (/\W/.test(rI) && !pI.isError && (rI = JSON.stringify(rI)), iI == (II += 4)) return rI;
        let mI = [];
        for (; II < iI;) mI.push(this.childString(II)), II = this.buffer[II + 3];
        return rI + "(" + mI.join(",") + ")"
      }
      findChild(II, JI, iI, pI, rI) {
        let {
          buffer: mI
        } = this, EI = -1;
        for (let gI = II; gI != JI && !(XI(rI, pI, mI[gI + 1], mI[gI + 2]) && (EI = gI, iI > 0)); gI = mI[gI + 3]);
        return EI
      }
      slice(II, JI, iI) {
        let pI = this.buffer,
          rI = new Uint16Array(JI - II),
          mI = 0;
        for (let EI = II, gI = 0; EI < JI;) {
          rI[gI++] = pI[EI++], rI[gI++] = pI[EI++] - iI;
          let JI = rI[gI++] = pI[EI++] - iI;
          rI[gI++] = pI[EI++] - II, mI = Math.max(mI, JI)
        }
        return new LI(rI, mI, this.set)
      }
    }

    function XI(II, JI, iI, pI) {
      switch (II) {
        case -2:
          return iI < JI;
        case -1:
          return pI >= JI && iI < JI;
        case 0:
          return iI < JI && pI > JI;
        case 1:
          return iI <= JI && pI > JI;
        case 2:
          return pI > JI;
        case 4:
          return !0
      }
    }

    function HI(II, JI, iI, pI) {
      for (var rI; II.from == II.to || (iI < 1 ? II.from >= JI : II.from > JI) || (iI > -1 ? II.to <= JI : II.to < JI);) {
        let JI = !pI && II instanceof hI && II.index < 0 ? null : II.parent;
        if (!JI) return II;
        II = JI
      }
      let mI = pI ? 0 : eI.IgnoreOverlays;
      if (pI)
        for (let EI = II, gI = EI.parent; gI; EI = gI, gI = EI.parent) EI instanceof hI && EI.index < 0 && (null === (rI = gI.enter(JI, iI, mI)) || void 0 === rI ? void 0 : rI.from) != EI.from && (II = gI);
      for (;;) {
        let pI = II.enter(JI, iI, mI);
        if (!pI) return II;
        II = pI
      }
    }
    class qI {
      cursor() {
        return new FI(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(II) {
        let JI = ZI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return JI.length ? JI[0] : null
      }
      getChildren(II) {
        return ZI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(II) {
        return HI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(II) {
        return HI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(II) {
        return KI(this.parent, II)
      }
      enterUnfinishedNodesBefore(II) {
        let JI = this.childBefore(II),
          iI = this;
        for (; JI;) {
          let II = JI.lastChild;
          if (!II || II.to != JI.to) break;
          II.type.isError && II.from == II.to ? (iI = JI, JI = II.prevSibling) : JI = II
        }
        return iI
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class hI extends qI {
      constructor(II, JI, iI, pI) {
        super(), this._tree = II, this.from = JI, this.index = iI, this._parent = pI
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
      nextChild(II, JI, iI, pI) {
        let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let mI = this;;) {
          for (let {
              children: EI,
              positions: wI
            } = mI._tree, MI = JI > 0 ? EI.length : -1; II != MI; II += JI) {
            let MI, uI = EI[II],
              xI = wI[II] + mI.from;
            if (rI & eI.EnterBracketed && uI instanceof PI && (MI = gI.get(uI)) && !MI.overlay && MI.bracketed && iI >= xI && iI <= xI + uI.length || XI(pI, iI, xI, xI + uI.length))
              if (uI instanceof LI) {
                if (rI & eI.ExcludeBuffers) continue;
                let EI = uI.findChild(0, uI.buffer.length, JI, iI - xI, pI);
                if (EI > -1) return new cI(new yI(mI, uI, II, xI), null, EI)
              } else if (rI & eI.IncludeAnonymous || !uI.type.isAnonymous || NI(uI)) {
              let EI;
              if (!(rI & eI.IgnoreMounts) && (EI = gI.get(uI)) && !EI.overlay) return new hI(EI.tree, xI, II, mI);
              let wI = new hI(uI, xI, II, mI);
              return rI & eI.IncludeAnonymous || !wI.type.isAnonymous ? wI : wI.nextChild(JI < 0 ? uI.children.length - 1 : 0, JI, iI, pI, rI)
            }
          }
          if (rI & eI.IncludeAnonymous || !mI.type.isAnonymous) return null;
          if (II = mI.index >= 0 ? mI.index + JI : JI < 0 ? -1 : mI._parent._tree.children.length, mI = mI._parent, !mI) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(II) {
        return this.nextChild(0, 1, II, 2)
      }
      childBefore(II) {
        return this.nextChild(this._tree.children.length - 1, -1, II, -2)
      }
      prop(II) {
        return this._tree.prop(II)
      }
      enter(II, JI) {
        let iI, pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(pI & eI.IgnoreOverlays) && (iI = gI.get(this._tree)) && iI.overlay) {
          let rI = II - this.from,
            mI = pI & eI.EnterBracketed && iI.bracketed;
          for (let {
              from: II,
              to: pI
            }
            of iI.overlay)
            if ((JI > 0 || mI ? II <= rI : II < rI) && (JI < 0 || mI ? pI >= rI : pI > rI)) return new hI(iI.tree, iI.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, II, JI, pI)
      }
      nextSignificantParent() {
        let II = this;
        for (; II.type.isAnonymous && II._parent;) II = II._parent;
        return II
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

    function ZI(II, JI, iI, pI) {
      let rI = II.cursor(),
        mI = [];
      if (!rI.firstChild()) return mI;
      if (null != iI)
        for (let EI = !1; !EI;)
          if (EI = rI.type.is(iI), !rI.nextSibling()) return mI;
      for (;;) {
        if (null != pI && rI.type.is(pI)) return mI;
        if (rI.type.is(JI) && mI.push(rI.node), !rI.nextSibling()) return null == pI ? mI : []
      }
    }

    function KI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JI.length - 1;
      for (let pI = II; iI >= 0; pI = pI.parent) {
        if (!pI) return !1;
        if (!pI.type.isAnonymous) {
          if (JI[iI] && JI[iI] != pI.name) return !1;
          iI--
        }
      }
      return !0
    }
    class yI {
      constructor(II, JI, iI, pI) {
        this.parent = II, this.buffer = JI, this.index = iI, this.start = pI
      }
    }
    class cI extends qI {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(II, JI, iI) {
        super(), this.context = II, this._parent = JI, this.index = iI, this.type = II.buffer.set.types[II.buffer.buffer[iI]]
      }
      child(II, JI, iI) {
        let {
          buffer: pI
        } = this.context, rI = pI.findChild(this.index + 4, pI.buffer[this.index + 3], II, JI - this.context.start, iI);
        return rI < 0 ? null : new cI(this.context, this, rI)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(II) {
        return this.child(1, II, 2)
      }
      childBefore(II) {
        return this.child(-1, II, -2)
      }
      prop(II) {
        return this.type.prop(II)
      }
      enter(II, JI) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & eI.ExcludeBuffers) return null;
        let {
          buffer: iI
        } = this.context, pI = iI.findChild(this.index + 4, iI.buffer[this.index + 3], JI > 0 ? 1 : -1, II - this.context.start, JI);
        return pI < 0 ? null : new cI(this.context, this, pI)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(II) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + II, II, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: II
        } = this.context, JI = II.buffer[this.index + 3];
        return JI < (this._parent ? II.buffer[this._parent.index + 3] : II.buffer.length) ? new cI(this.context, this._parent, JI) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: II
        } = this.context, JI = this._parent ? this._parent.index + 4 : 0;
        return this.index == JI ? this.externalSibling(-1) : new cI(this.context, this._parent, II.findChild(JI, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let II = [],
          JI = [],
          {
            buffer: iI
          } = this.context,
          pI = this.index + 4,
          rI = iI.buffer[this.index + 3];
        if (rI > pI) {
          let mI = iI.buffer[this.index + 1];
          II.push(iI.slice(pI, rI, mI)), JI.push(0)
        }
        return new PI(this.type, II, JI, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function nI(II) {
      if (!II.length) return null;
      let JI = 0,
        iI = II[0];
      for (let mI = 1; mI < II.length; mI++) {
        let pI = II[mI];
        (pI.from > iI.from || pI.to < iI.to) && (iI = pI, JI = mI)
      }
      let pI = iI instanceof hI && iI.index < 0 ? null : iI.parent,
        rI = II.slice();
      return pI ? rI[JI] = pI : rI.splice(JI, 1), new CI(rI, iI)
    }
    class CI {
      constructor(II, JI) {
        this.heads = II, this.node = JI
      }
      get next() {
        return nI(this.heads)
      }
    }
    class FI {
      get name() {
        return this.type.name
      }
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = JI & ~eI.EnterBracketed, II instanceof hI) this.yieldNode(II);
        else {
          this._tree = II.context.parent, this.buffer = II.context;
          for (let JI = II._parent; JI; JI = JI._parent) this.stack.unshift(JI.index);
          this.bufferNode = II, this.yieldBuf(II.index)
        }
      }
      yieldNode(II) {
        return !!II && (this._tree = II, this.type = II.type, this.from = II.from, this.to = II.to, !0)
      }
      yieldBuf(II, JI) {
        this.index = II;
        let {
          start: iI,
          buffer: pI
        } = this.buffer;
        return this.type = JI || pI.set.types[pI.buffer[II]], this.from = iI + pI.buffer[II + 1], this.to = iI + pI.buffer[II + 2], !0
      }
      yield(II) {
        return !!II && (II instanceof hI ? (this.buffer = null, this.yieldNode(II)) : (this.buffer = II.context, this.yieldBuf(II.index, II.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(II, JI, iI) {
        if (!this.buffer) return this.yield(this._tree.nextChild(II < 0 ? this._tree._tree.children.length - 1 : 0, II, JI, iI, this.mode));
        let {
          buffer: pI
        } = this.buffer, rI = pI.findChild(this.index + 4, pI.buffer[this.index + 3], II, JI - this.buffer.start, iI);
        return !(rI < 0) && (this.stack.push(this.index), this.yieldBuf(rI))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(II) {
        return this.enterChild(1, II, 2)
      }
      childBefore(II) {
        return this.enterChild(-1, II, -2)
      }
      enter(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(iI & eI.ExcludeBuffers) && this.enterChild(1, II, JI) : this.yield(this._tree.enter(II, JI, iI))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & eI.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let II = this.mode & eI.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(II)
      }
      sibling(II) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + II, II, 0, 4, this.mode));
        let {
          buffer: JI
        } = this.buffer, iI = this.stack.length - 1;
        if (II < 0) {
          let II = iI < 0 ? 0 : this.stack[iI] + 4;
          if (this.index != II) return this.yieldBuf(JI.findChild(II, this.index, -1, 0, 4))
        } else {
          let II = JI.buffer[this.index + 3];
          if (II < (iI < 0 ? JI.buffer.length : JI.buffer[this.stack[iI] + 3])) return this.yieldBuf(II)
        }
        return iI < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + II, II, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(II) {
        let JI, iI, {
          buffer: pI
        } = this;
        if (pI) {
          if (II > 0) {
            if (this.index < pI.buffer.buffer.length) return !1
          } else
            for (let II = 0; II < this.index; II++)
              if (pI.buffer.buffer[II + 3] < this.index) return !1;
          ({
            index: JI,
            parent: iI
          } = pI)
        } else({
          index: JI,
          _parent: iI
        } = this._tree);
        for (; iI;
          ({
            index: JI,
            _parent: iI
          } = iI))
          if (JI > -1)
            for (let pI = JI + II, rI = II < 0 ? -1 : iI._tree.children.length; pI != rI; pI += II) {
              let II = iI._tree.children[pI];
              if (this.mode & eI.IncludeAnonymous || II instanceof LI || !II.type.isAnonymous || NI(II)) return !1
            }
        return !0
      }
      move(II, JI) {
        if (JI && this.enterChild(II, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(II)) return !0;
          if (this.atLastNode(II) || !this.parent()) return !1
        }
      }
      next() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, II)
      }
      prev() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, II)
      }
      moveTo(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (JI < 1 ? this.from >= II : this.from > II) || (JI > -1 ? this.to <= II : this.to < II)) && this.parent(););
        for (; this.enterChild(1, II, JI););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let II = this.bufferNode,
          JI = null,
          iI = 0;
        if (II && II.context == this.buffer) II: for (let pI = this.index, rI = this.stack.length; rI >= 0;) {
          for (let mI = II; mI; mI = mI._parent)
            if (mI.index == pI) {
              if (pI == this.index) return mI;
              JI = mI, iI = rI + 1;
              break II
            } pI = this.stack[--rI]
        }
        for (let pI = iI; pI < this.stack.length; pI++) JI = new cI(this.buffer, JI, this.stack[pI]);
        return this.bufferNode = new cI(this.buffer, JI, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(II, JI) {
        for (let iI = 0;;) {
          let pI = !1;
          if (this.type.isAnonymous || !1 !== II(this)) {
            if (this.firstChild()) {
              iI++;
              continue
            }
            this.type.isAnonymous || (pI = !0)
          }
          for (;;) {
            if (pI && JI && JI(this), pI = this.type.isAnonymous, !iI) return;
            if (this.nextSibling()) break;
            this.parent(), iI--, pI = !0
          }
        }
      }
      matchContext(II) {
        if (!this.buffer) return KI(this.node.parent, II);
        let {
          buffer: JI
        } = this.buffer, {
          types: iI
        } = JI.set;
        for (let pI = II.length - 1, rI = this.stack.length - 1; pI >= 0; rI--) {
          if (rI < 0) return KI(this._tree, II, pI);
          let mI = iI[JI.buffer[this.stack[rI]]];
          if (!mI.isAnonymous) {
            if (II[pI] && II[pI] != mI.name) return !1;
            pI--
          }
        }
        return !0
      }
    }

    function NI(II) {
      return II.children.some((II => II instanceof LI || !II.type.isAnonymous || NI(II)))
    }
    const AI = new WeakMap;

    function VI(II, JI) {
      if (!II.isAnonymous || JI instanceof LI || JI.type != II) return 1;
      let iI = AI.get(JI);
      if (null == iI) {
        iI = 1;
        for (let pI of JI.children) {
          if (pI.type != II || !(pI instanceof PI)) {
            iI = 1;
            break
          }
          iI += VI(II, pI)
        }
        AI.set(JI, iI)
      }
      return iI
    }

    function bI(II, JI, iI, pI, rI, mI, EI, gI, wI) {
      let MI = 0;
      for (let eI = pI; eI < rI; eI++) MI += VI(II, JI[eI]);
      let uI = Math.ceil(1.5 * MI / 8),
        xI = [],
        kI = [];
      return function JI(iI, pI, rI, EI, gI) {
        for (let MI = rI; MI < EI;) {
          let rI = MI,
            eI = pI[MI],
            PI = VI(II, iI[MI]);
          for (MI++; MI < EI; MI++) {
            let JI = VI(II, iI[MI]);
            if (PI + JI >= uI) break;
            PI += JI
          }
          if (MI == rI + 1) {
            if (PI > uI) {
              let II = iI[rI];
              JI(II.children, II.positions, 0, II.children.length, pI[rI] + gI);
              continue
            }
            xI.push(iI[rI])
          } else {
            let JI = pI[MI - 1] + iI[MI - 1].length - eI;
            xI.push(bI(II, iI, pI, rI, MI, eI, JI, null, wI))
          }
          kI.push(eI + gI - mI)
        }
      }(JI, iI, pI, rI, 0), (gI || wI)(xI, kI, EI)
    }
    class WI {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(II, JI, iI) {
        let pI = this.map.get(II);
        pI || this.map.set(II, pI = new Map), pI.set(JI, iI)
      }
      getBuffer(II, JI) {
        let iI = this.map.get(II);
        return iI && iI.get(JI)
      }
      set(II, JI) {
        II instanceof cI ? this.setBuffer(II.context.buffer, II.index, JI) : II instanceof hI && this.map.set(II.tree, JI)
      }
      get(II) {
        return II instanceof cI ? this.getBuffer(II.context.buffer, II.index) : II instanceof hI ? this.map.get(II.tree) : void 0
      }
      cursorSet(II, JI) {
        II.buffer ? this.setBuffer(II.buffer.buffer, II.index, JI) : this.map.set(II.tree, JI)
      }
      cursorGet(II) {
        return II.buffer ? this.getBuffer(II.buffer.buffer, II.index) : this.map.get(II.tree)
      }
    }
    class GI {
      constructor(II, JI, iI, pI) {
        let rI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          mI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = II, this.to = JI, this.tree = iI, this.offset = pI, this.open = (rI ? 1 : 0) | (mI ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pI = [new GI(0, II.length, II, 0, !1, iI)];
        for (let rI of JI) rI.to > II.length && pI.push(rI);
        return pI
      }
      static applyChanges(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!JI.length) return II;
        let pI = [],
          rI = 1,
          mI = II.length ? II[0] : null;
        for (let EI = 0, gI = 0, wI = 0;; EI++) {
          let MI = EI < JI.length ? JI[EI] : null,
            uI = MI ? MI.fromA : 1e9;
          if (uI - gI >= iI)
            for (; mI && mI.from < uI;) {
              let JI = mI;
              if (gI >= JI.from || uI <= JI.to || wI) {
                let II = Math.max(JI.from, gI) - wI,
                  iI = Math.min(JI.to, uI) - wI;
                JI = II >= iI ? null : new GI(II, iI, JI.tree, JI.offset + wI, EI > 0, !!MI)
              }
              if (JI && pI.push(JI), mI.to > uI) break;
              mI = rI < II.length ? II[rI++] : null
            }
          if (!MI) break;
          gI = MI.toA, wI = MI.toA - MI.toB
        }
        return pI
      }
    }
    class jI {
      startParse(II, JI, iI) {
        return "string" == typeof II && (II = new oI(II)), iI = iI ? iI.length ? iI.map((II => new mI(II.from, II.to))) : [new mI(0, 0)] : [new mI(0, II.length)], this.createParse(II, JI || [], iI)
      }
      parse(II, JI, iI) {
        let pI = this.startParse(II, JI, iI);
        for (;;) {
          let II = pI.advance();
          if (II) return II
        }
      }
    }
    class oI {
      constructor(II) {
        this.string = II
      }
      get length() {
        return this.string.length
      }
      chunk(II) {
        return this.string.slice(II)
      }
      get lineChunks() {
        return !1
      }
      read(II, JI) {
        return this.string.slice(II, JI)
      }
    }
    new EI({
      perNode: !0
    })
  },
  56175: (II, JI, iI) => {
    iI.d(JI, {
      e: () => kI,
      i: () => wI,
      k: () => xI,
      n: () => AI
    });
    var pI = iI(56169);
    let rI = 0;
    class mI {
      constructor(II, JI, iI, pI) {
        this.name = II, this.set = JI, this.base = iI, this.modified = pI, this.id = rI++
      }
      toString() {
        let {
          name: II
        } = this;
        for (let JI of this.modified) JI.name && (II = `${JI.name}(${II})`);
        return II
      }
      static define(II, JI) {
        let iI = "string" == typeof II ? II : "?";
        if (II instanceof mI && (JI = II), null === JI || void 0 === JI ? void 0 : JI.base) throw new Error("Can not derive from a modified tag");
        let pI = new mI(iI, [], null, []);
        if (pI.set.push(pI), JI)
          for (let rI of JI.set) pI.set.push(rI);
        return pI
      }
      static defineModifier(II) {
        let JI = new gI(II);
        return II => II.modified.indexOf(JI) > -1 ? II : gI.get(II.base || II, II.modified.concat(JI).sort(((II, JI) => II.id - JI.id)))
      }
    }
    let EI = 0;
    class gI {
      constructor(II) {
        this.name = II, this.instances = [], this.id = EI++
      }
      static get(II, JI) {
        if (!JI.length) return II;
        let iI = JI[0].instances.find((iI => {
          return iI.base == II && (pI = JI, rI = iI.modified, pI.length == rI.length && pI.every(((II, JI) => II == rI[JI])));
          var pI, rI
        }));
        if (iI) return iI;
        let pI = [],
          rI = new mI(II.name, pI, II, JI);
        for (let mI of JI) mI.instances.push(rI);
        let EI = function(II) {
          let JI = [
            []
          ];
          for (let iI = 0; iI < II.length; iI++)
            for (let pI = 0, rI = JI.length; pI < rI; pI++) JI.push(JI[pI].concat(II[iI]));
          return JI.sort(((II, JI) => JI.length - II.length))
        }(JI);
        for (let mI of II.set)
          if (!mI.modified.length)
            for (let II of EI) pI.push(gI.get(mI, II));
        return rI
      }
    }

    function wI(II) {
      let JI = Object.create(null);
      for (let iI in II) {
        let pI = II[iI];
        Array.isArray(pI) || (pI = [pI]);
        for (let II of iI.split(" "))
          if (II) {
            let iI = [],
              rI = 2,
              mI = II;
            for (let JI = 0;;) {
              if ("..." == mI && JI > 0 && JI + 3 == II.length) {
                rI = 1;
                break
              }
              let pI = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(mI);
              if (!pI) throw new RangeError("Invalid path: " + II);
              if (iI.push("*" == pI[0] ? "" : '"' == pI[0][0] ? JSON.parse(pI[0]) : pI[0]), JI += pI[0].length, JI == II.length) break;
              let EI = II[JI++];
              if (JI == II.length && "!" == EI) {
                rI = 0;
                break
              }
              if ("/" != EI) throw new RangeError("Invalid path: " + II);
              mI = II.slice(JI)
            }
            let EI = iI.length - 1,
              gI = iI[EI];
            if (!gI) throw new RangeError("Invalid path: " + II);
            let wI = new uI(pI, rI, EI > 0 ? iI.slice(0, EI) : null);
            JI[gI] = wI.sort(JI[gI])
          }
      }
      return MI.add(JI)
    }
    const MI = new pI.j({
      combine(II, JI) {
        let iI, pI, rI;
        for (; II || JI;) {
          if (!II || JI && II.depth >= JI.depth ? (rI = JI, JI = JI.next) : (rI = II, II = II.next), iI && iI.mode == rI.mode && !rI.context && !iI.context) continue;
          let mI = new uI(rI.tags, rI.mode, rI.context);
          iI ? iI.next = mI : pI = mI, iI = mI
        }
        return pI
      }
    });
    class uI {
      constructor(II, JI, iI, pI) {
        this.tags = II, this.mode = JI, this.context = iI, this.next = pI
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(II) {
        return !II || II.depth < this.depth ? (this.next = II, this) : (II.next = this.sort(II.next), II)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function xI(II, JI) {
      let iI = Object.create(null);
      for (let mI of II)
        if (Array.isArray(mI.tag))
          for (let II of mI.tag) iI[II.id] = mI.class;
        else iI[mI.tag.id] = mI.class;
      let {
        scope: pI,
        all: rI = null
      } = JI || {};
      return {
        style: II => {
          let JI = rI;
          for (let pI of II)
            for (let II of pI.set) {
              let pI = iI[II.id];
              if (pI) {
                JI = JI ? JI + " " + pI : pI;
                break
              }
            }
          return JI
        },
        scope: pI
      }
    }

    function kI(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : II.length,
        mI = new eI(pI, Array.isArray(JI) ? JI : [JI], iI);
      mI.highlightRange(II.cursor(), pI, rI, "", mI.highlighters), mI.flush(rI)
    }
    uI.empty = new uI([], 2, null);
    class eI {
      constructor(II, JI, iI) {
        this.at = II, this.highlighters = JI, this.span = iI, this.class = ""
      }
      startSpan(II, JI) {
        JI != this.class && (this.flush(II), II > this.at && (this.at = II), this.class = JI)
      }
      flush(II) {
        II > this.at && this.class && this.span(this.at, II, this.class)
      }
      highlightRange(II, JI, iI, rI, mI) {
        let {
          type: EI,
          from: gI,
          to: wI
        } = II;
        if (gI >= iI || wI <= JI) return;
        EI.isTop && (mI = this.highlighters.filter((II => !II.scope || II.scope(EI))));
        let xI = rI,
          kI = function(II) {
            let JI = II.type.prop(MI);
            for (; JI && JI.context && !II.matchContext(JI.context);) JI = JI.next;
            return JI || null
          }(II) || uI.empty,
          eI = function(II, JI) {
            let iI = null;
            for (let pI of II) {
              let II = pI.style(JI);
              II && (iI = iI ? iI + " " + II : II)
            }
            return iI
          }(mI, kI.tags);
        if (eI && (xI && (xI += " "), xI += eI, 1 == kI.mode && (rI += (rI ? " " : "") + eI)), this.startSpan(Math.max(JI, gI), xI), kI.opaque) return;
        let PI = II.tree && II.tree.prop(pI.j.mounted);
        if (PI && PI.overlay) {
          let pI = II.node.enter(PI.overlay[0].from + gI, 1),
            EI = this.highlighters.filter((II => !II.scope || II.scope(PI.tree.type))),
            MI = II.firstChild();
          for (let uI = 0, kI = gI;; uI++) {
            let eI = uI < PI.overlay.length ? PI.overlay[uI] : null,
              DI = eI ? eI.from + gI : wI,
              LI = Math.max(JI, kI),
              XI = Math.min(iI, DI);
            if (LI < XI && MI)
              for (; II.from < XI && (this.highlightRange(II, LI, XI, rI, mI), this.startSpan(Math.min(XI, II.to), xI), !(II.to >= DI) && II.nextSibling()););
            if (!eI || DI > iI) break;
            kI = eI.to + gI, kI > JI && (this.highlightRange(pI.cursor(), Math.max(JI, eI.from + gI), Math.min(iI, kI), "", EI), this.startSpan(Math.min(iI, kI), xI))
          }
          MI && II.parent()
        } else if (II.firstChild()) {
          PI && (rI = "");
          do {
            if (!(II.to <= JI)) {
              if (II.from >= iI) break;
              this.highlightRange(II, JI, iI, rI, mI), this.startSpan(Math.min(iI, II.to), xI)
            }
          } while (II.nextSibling());
          II.parent()
        }
      }
    }
    const PI = mI.define,
      DI = PI(),
      LI = PI(),
      XI = PI(LI),
      HI = PI(LI),
      qI = PI(),
      hI = PI(qI),
      ZI = PI(qI),
      KI = PI(),
      yI = PI(KI),
      cI = PI(),
      nI = PI(),
      CI = PI(),
      FI = PI(CI),
      NI = PI(),
      AI = {
        comment: DI,
        lineComment: PI(DI),
        blockComment: PI(DI),
        docComment: PI(DI),
        name: LI,
        variableName: PI(LI),
        typeName: XI,
        tagName: PI(XI),
        propertyName: HI,
        attributeName: PI(HI),
        className: PI(LI),
        labelName: PI(LI),
        namespace: PI(LI),
        macroName: PI(LI),
        literal: qI,
        string: hI,
        docString: PI(hI),
        character: PI(hI),
        attributeValue: PI(hI),
        number: ZI,
        integer: PI(ZI),
        float: PI(ZI),
        bool: PI(qI),
        regexp: PI(qI),
        escape: PI(qI),
        color: PI(qI),
        url: PI(qI),
        keyword: cI,
        self: PI(cI),
        null: PI(cI),
        atom: PI(cI),
        unit: PI(cI),
        modifier: PI(cI),
        operatorKeyword: PI(cI),
        controlKeyword: PI(cI),
        definitionKeyword: PI(cI),
        moduleKeyword: PI(cI),
        operator: nI,
        derefOperator: PI(nI),
        arithmeticOperator: PI(nI),
        logicOperator: PI(nI),
        bitwiseOperator: PI(nI),
        compareOperator: PI(nI),
        updateOperator: PI(nI),
        definitionOperator: PI(nI),
        typeOperator: PI(nI),
        controlOperator: PI(nI),
        punctuation: CI,
        separator: PI(CI),
        bracket: FI,
        angleBracket: PI(FI),
        squareBracket: PI(FI),
        paren: PI(FI),
        brace: PI(FI),
        content: KI,
        heading: yI,
        heading1: PI(yI),
        heading2: PI(yI),
        heading3: PI(yI),
        heading4: PI(yI),
        heading5: PI(yI),
        heading6: PI(yI),
        contentSeparator: PI(KI),
        list: PI(KI),
        quote: PI(KI),
        emphasis: PI(KI),
        strong: PI(KI),
        link: PI(KI),
        monospace: PI(KI),
        strikethrough: PI(KI),
        inserted: PI(),
        deleted: PI(),
        changed: PI(),
        invalid: PI(),
        meta: NI,
        documentMeta: PI(NI),
        annotation: PI(NI),
        processingInstruction: PI(NI),
        definition: mI.defineModifier("definition"),
        constant: mI.defineModifier("constant"),
        function: mI.defineModifier("function"),
        standard: mI.defineModifier("standard"),
        local: mI.defineModifier("local"),
        special: mI.defineModifier("special")
      };
    for (let VI in AI) {
      let II = AI[VI];
      II instanceof mI && (II.name = VI)
    }
    xI([{
      tag: AI.link,
      class: "tok-link"
    }, {
      tag: AI.heading,
      class: "tok-heading"
    }, {
      tag: AI.emphasis,
      class: "tok-emphasis"
    }, {
      tag: AI.strong,
      class: "tok-strong"
    }, {
      tag: AI.keyword,
      class: "tok-keyword"
    }, {
      tag: AI.atom,
      class: "tok-atom"
    }, {
      tag: AI.bool,
      class: "tok-bool"
    }, {
      tag: AI.url,
      class: "tok-url"
    }, {
      tag: AI.labelName,
      class: "tok-labelName"
    }, {
      tag: AI.inserted,
      class: "tok-inserted"
    }, {
      tag: AI.deleted,
      class: "tok-deleted"
    }, {
      tag: AI.literal,
      class: "tok-literal"
    }, {
      tag: AI.string,
      class: "tok-string"
    }, {
      tag: AI.number,
      class: "tok-number"
    }, {
      tag: [AI.regexp, AI.escape, AI.special(AI.string)],
      class: "tok-string2"
    }, {
      tag: AI.variableName,
      class: "tok-variableName"
    }, {
      tag: AI.local(AI.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: AI.definition(AI.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: AI.special(AI.variableName),
      class: "tok-variableName2"
    }, {
      tag: AI.definition(AI.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: AI.typeName,
      class: "tok-typeName"
    }, {
      tag: AI.namespace,
      class: "tok-namespace"
    }, {
      tag: AI.className,
      class: "tok-className"
    }, {
      tag: AI.macroName,
      class: "tok-macroName"
    }, {
      tag: AI.propertyName,
      class: "tok-propertyName"
    }, {
      tag: AI.operator,
      class: "tok-operator"
    }, {
      tag: AI.comment,
      class: "tok-comment"
    }, {
      tag: AI.meta,
      class: "tok-meta"
    }, {
      tag: AI.invalid,
      class: "tok-invalid"
    }, {
      tag: AI.punctuation,
      class: "tok-punctuation"
    }])
  },
  56192: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI.k,
      e: () => EI.r,
      f: () => EI.x,
      g: () => EI.z,
      h: () => gI.o,
      i: () => ni,
      j: () => gI.J,
      k: () => gI.ab
    });
    var pI = iI(1892),
      rI = iI(1884),
      mI = iI(66),
      EI = iI(56141),
      gI = iI(56148),
      wI = iI(56160),
      MI = iI(56169);

    function uI(II, JI) {
      return iI => {
        let {
          state: pI,
          dispatch: rI
        } = iI;
        if (pI.readOnly) return !1;
        let mI = II(JI, pI);
        return !!mI && (rI(pI.update(mI)), !0)
      }
    }
    const xI = uI(XI, 0),
      kI = uI(LI, 0),
      eI = uI(((II, JI) => LI(II, JI, function(II) {
        let JI = [];
        for (let iI of II.selection.Lk) {
          let pI = II.doc.lineAt(iI.from),
            rI = iI.to <= pI.to ? pI : II.doc.lineAt(iI.to);
          rI.from > pI.from && rI.from == iI.to && (rI = iI.to == pI.to + 1 ? pI : II.doc.lineAt(iI.to - 1));
          let mI = JI.length - 1;
          mI >= 0 && JI[mI].to > pI.from ? JI[mI].to = rI.to : JI.push({
            from: pI.from + /^\s*/.exec(pI.text)[0].length,
            to: rI.to
          })
        }
        return JI
      }(JI))), 0);

    function PI(II, JI) {
      let iI = II.languageDataAt("commentTokens", JI, 1);
      return iI.length ? iI[0] : {}
    }
    const DI = 50;

    function LI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JI.selection.Lk,
        pI = iI.map((II => PI(JI, II.from).block));
      if (!pI.every((II => II))) return null;
      let rI = iI.map(((II, iI) => function(II, JI, iI, pI) {
        let rI, mI, {
            open: EI,
            close: gI
          } = JI,
          wI = II.sliceDoc(iI - DI, iI),
          MI = II.sliceDoc(pI, pI + DI),
          uI = /\s*$/.exec(wI)[0].length,
          xI = /^\s*/.exec(MI)[0].length,
          kI = wI.length - uI;
        if (wI.slice(kI - EI.length, kI) == EI && MI.slice(xI, xI + gI.length) == gI) return {
          open: {
            pos: iI - uI,
            margin: uI && 1
          },
          close: {
            pos: pI + xI,
            margin: xI && 1
          }
        };
        pI - iI <= 2 * DI ? rI = mI = II.sliceDoc(iI, pI) : (rI = II.sliceDoc(iI, iI + DI), mI = II.sliceDoc(pI - DI, pI));
        let eI = /^\s*/.exec(rI)[0].length,
          PI = /\s*$/.exec(mI)[0].length,
          LI = mI.length - PI - gI.length;
        return rI.slice(eI, eI + EI.length) == EI && mI.slice(LI, LI + gI.length) == gI ? {
          open: {
            pos: iI + eI + EI.length,
            margin: /\s/.test(rI.charAt(eI + EI.length)) ? 1 : 0
          },
          close: {
            pos: pI - PI - gI.length,
            margin: /\s/.test(mI.charAt(LI - 1)) ? 1 : 0
          }
        } : null
      }(JI, pI[iI], II.from, II.to)));
      if (2 != II && !rI.every((II => II))) return {
        changes: JI.changes(iI.map(((II, JI) => rI[JI] ? [] : [{
          from: II.from,
          insert: pI[JI].open + " "
        }, {
          from: II.to,
          insert: " " + pI[JI].close
        }])))
      };
      if (1 != II && rI.some((II => II))) {
        let II = [];
        for (let JI, iI = 0; iI < rI.length; iI++)
          if (JI = rI[iI]) {
            let rI = pI[iI],
              {
                open: mI,
                close: EI
              } = JI;
            II.push({
              from: mI.pos - rI.open.length,
              to: mI.pos + mI.margin
            }, {
              from: EI.pos - EI.margin,
              to: EI.pos + rI.close.length
            })
          } return {
          changes: II
        }
      }
      return null
    }

    function XI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JI.selection.Lk,
        pI = [],
        rI = -1;
      II: for (let {
          from: mI,
          to: EI
        }
        of iI) {
        let II, iI = pI.length,
          gI = 1e9;
        for (let wI = mI; wI <= EI;) {
          let iI = JI.doc.lineAt(wI);
          if (void 0 == II && (II = PI(JI, iI.from).line, !II)) continue II;
          if (iI.from > rI && (mI == EI || EI > iI.from)) {
            rI = iI.from;
            let JI = /^\s*/.exec(iI.text)[0].length,
              mI = JI == iI.length,
              EI = iI.text.slice(JI, JI + II.length) == II ? JI : -1;
            JI < iI.text.length && JI < gI && (gI = JI), pI.push({
              line: iI,
              comment: EI,
              token: II,
              indent: JI,
              empty: mI,
              single: !1
            })
          }
          wI = iI.to + 1
        }
        if (gI < 1e9)
          for (let JI = iI; JI < pI.length; JI++) pI[JI].indent < pI[JI].line.text.length && (pI[JI].indent = gI);
        pI.length == iI + 1 && (pI[iI].single = !0)
      }
      if (2 != II && pI.some((II => II.comment < 0 && (!II.empty || II.single)))) {
        let II = [];
        for (let {
            line: JI,
            token: rI,
            indent: mI,
            empty: EI,
            single: gI
          }
          of pI) !gI && EI || II.push({
          from: JI.from + mI,
          insert: rI + " "
        });
        let iI = JI.changes(II);
        return {
          changes: iI,
          selection: JI.selection.map(iI, 1)
        }
      }
      if (1 != II && pI.some((II => II.comment >= 0))) {
        let II = [];
        for (let {
            line: JI,
            comment: iI,
            token: rI
          }
          of pI)
          if (iI >= 0) {
            let pI = JI.from + iI,
              mI = pI + rI.length;
            " " == JI.text[mI - JI.from] && mI++, II.push({
              from: pI,
              to: mI
            })
          } return {
          changes: II
        }
      }
      return null
    }
    const HI = EI.e.define(),
      qI = EI.e.define(),
      hI = EI.n.define(),
      ZI = EI.n.define({
        combine: II => (0, EI.L)(II, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (II, JI) => JI
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (II, JI) => (iI, pI) => II(iI, pI) || JI(iI, pI)
        })
      }),
      KI = EI.z.define({
        create: () => tI.empty,
        update(II, JI) {
          let iI = JI.state.facet(ZI),
            pI = JI.annotation(HI);
          if (pI) {
            let rI = NI.fromTransaction(JI, pI.selection),
              mI = pI.side,
              EI = 0 == mI ? II.undone : II.done;
            return EI = rI ? AI(EI, EI.length, iI.minDepth, rI) : GI(EI, JI.startState.selection), new tI(0 == mI ? pI.rest : EI, 0 == mI ? EI : pI.rest)
          }
          let rI = JI.annotation(qI);
          if ("full" != rI && "before" != rI || (II = II.isolate()), !1 === JI.annotation(EI.D.addToHistory)) return JI.changes.empty ? II : II.addMapping(JI.changes.desc);
          let mI = NI.fromTransaction(JI),
            gI = JI.annotation(EI.D.time),
            wI = JI.annotation(EI.D.userEvent);
          return mI ? II = II.addChanges(mI, gI, wI, iI, JI) : JI.selection && (II = II.addSelection(JI.startState.selection, gI, wI, iI.newGroupDelay)), "full" != rI && "after" != rI || (II = II.isolate()), II
        },
        toJSON: II => ({
          done: II.done.map((II => II.toJSON())),
          undone: II.undone.map((II => II.toJSON()))
        }),
        fromJSON: II => new tI(II.done.map(NI.fromJSON), II.undone.map(NI.fromJSON))
      });

    function yI(II, JI) {
      return function(iI) {
        let {
          state: pI,
          dispatch: rI
        } = iI;
        if (!JI && pI.readOnly) return !1;
        let mI = pI.field(KI, !1);
        if (!mI) return !1;
        let EI = mI.pop(II, pI, JI);
        return !!EI && (rI(EI), !0)
      }
    }
    const cI = yI(0, !1),
      nI = yI(1, !1),
      CI = yI(0, !0),
      FI = yI(1, !0);
    class NI {
      constructor(II, JI, iI, pI, rI) {
        this.changes = II, this.effects = JI, this.mapped = iI, this.startSelection = pI, this.selectionsAfter = rI
      }
      setSelAfter(II) {
        return new NI(this.changes, this.effects, this.mapped, this.startSelection, II)
      }
      toJSON() {
        var II, JI, iI;
        return {
          changes: null === (II = this.changes) || void 0 === II ? void 0 : II.toJSON(),
          mapped: null === (JI = this.mapped) || void 0 === JI ? void 0 : JI.toJSON(),
          startSelection: null === (iI = this.startSelection) || void 0 === iI ? void 0 : iI.toJSON(),
          selectionsAfter: this.selectionsAfter.map((II => II.toJSON()))
        }
      }
      static fromJSON(II) {
        return new NI(II.changes && EI.ChangeSet.fromJSON(II.changes), [], II.mapped && EI.h.fromJSON(II.mapped), II.startSelection && EI.k.fromJSON(II.startSelection), II.selectionsAfter.map(EI.k.fromJSON))
      }
      static fromTransaction(II, JI) {
        let iI = bI;
        for (let pI of II.startState.facet(hI)) {
          let JI = pI(II);
          JI.length && (iI = iI.concat(JI))
        }
        return !iI.length && II.changes.empty ? null : new NI(II.changes.invert(II.startState.doc), iI, void 0, JI || II.startState.selection, bI)
      }
      static selection(II) {
        return new NI(void 0, bI, void 0, void 0, II)
      }
    }

    function AI(II, JI, iI, pI) {
      let rI = JI + 1 > iI + 20 ? JI - iI - 1 : 0,
        mI = II.slice(rI, JI);
      return mI.push(pI), mI
    }

    function VI(II, JI) {
      return II.length ? JI.length ? II.concat(JI) : II : JI
    }
    const bI = [],
      WI = 200;

    function GI(II, JI) {
      if (II.length) {
        let iI = II[II.length - 1],
          pI = iI.selectionsAfter.slice(Math.max(0, iI.selectionsAfter.length - WI));
        return pI.length && pI[pI.length - 1].eq(JI) ? II : (pI.push(JI), AI(II, II.length - 1, 1e9, iI.setSelAfter(pI)))
      }
      return [NI.selection([JI])]
    }

    function jI(II) {
      let JI = II[II.length - 1],
        iI = II.slice();
      return iI[II.length - 1] = JI.setSelAfter(JI.selectionsAfter.slice(0, JI.selectionsAfter.length - 1)), iI
    }

    function oI(II, JI) {
      if (!II.length) return II;
      let iI = II.length,
        pI = bI;
      for (; iI;) {
        let rI = fI(II[iI - 1], JI, pI);
        if (rI.changes && !rI.changes.empty || rI.effects.length) {
          let JI = II.slice(0, iI);
          return JI[iI - 1] = rI, JI
        }
        JI = rI.mapped, iI--, pI = rI.selectionsAfter
      }
      return pI.length ? [NI.selection(pI)] : bI
    }

    function fI(II, JI, iI) {
      let pI = VI(II.selectionsAfter.length ? II.selectionsAfter.map((II => II.map(JI))) : bI, iI);
      if (!II.changes) return NI.selection(pI);
      let rI = II.changes.map(JI),
        mI = JI.mapDesc(II.changes, !0),
        gI = II.mapped ? II.mapped.composeDesc(mI) : mI;
      return new NI(rI, EI.x.mapEffects(II.effects, JI), gI, II.startSelection.map(mI), pI)
    }
    const sI = /^(input\.type|delete)($|\.)/;
    class tI {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = II, this.undone = JI, this.prevTime = iI, this.prevUserEvent = pI
      }
      isolate() {
        return this.prevTime ? new tI(this.done, this.undone) : this
      }
      addChanges(II, JI, iI, pI, rI) {
        let mI = this.done,
          gI = mI[mI.length - 1];
        return mI = gI && gI.changes && !gI.changes.empty && II.changes && (!iI || sI.test(iI)) && (!gI.selectionsAfter.length && JI - this.prevTime < pI.newGroupDelay && pI.joinToEvent(rI, function(II, JI) {
          let iI = [],
            pI = !1;
          return II.iterChangedRanges(((II, JI) => iI.push(II, JI))), JI.iterChangedRanges(((II, JI, rI, mI) => {
            for (let EI = 0; EI < iI.length;) {
              let II = iI[EI++],
                JI = iI[EI++];
              mI >= II && rI <= JI && (pI = !0)
            }
          })), pI
        }(gI.changes, II.changes)) || "input.type.compose" == iI) ? AI(mI, mI.length - 1, pI.minDepth, new NI(II.changes.compose(gI.changes), VI(EI.x.mapEffects(II.effects, gI.changes), gI.effects), gI.mapped, gI.startSelection, bI)) : AI(mI, mI.length, pI.minDepth, II), new tI(mI, bI, JI, iI)
      }
      addSelection(II, JI, iI, pI) {
        let rI = this.done.length ? this.done[this.done.length - 1].selectionsAfter : bI;
        return rI.length > 0 && JI - this.prevTime < pI && iI == this.prevUserEvent && iI && /^select($|\.)/.test(iI) && (mI = rI[rI.length - 1], EI = II, mI.Lk.length == EI.Lk.length && 0 === mI.Lk.filter(((II, JI) => II.empty != EI.Lk[JI].empty)).length) ? this : new tI(GI(this.done, II), this.undone, JI, iI);
        var mI, EI
      }
      addMapping(II) {
        return new tI(oI(this.done, II), oI(this.undone, II), this.prevTime, this.prevUserEvent)
      }
      pop(II, JI, iI) {
        let pI = 0 == II ? this.done : this.undone;
        if (0 == pI.length) return null;
        let rI = pI[pI.length - 1],
          mI = rI.selectionsAfter[0] || (rI.startSelection ? rI.startSelection.map(rI.changes.invertedDesc, 1) : JI.selection);
        if (iI && rI.selectionsAfter.length) return JI.update({
          selection: rI.selectionsAfter[rI.selectionsAfter.length - 1],
          annotations: HI.of({
            side: II,
            rest: jI(pI),
            selection: mI
          }),
          userEvent: 0 == II ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (rI.changes) {
          let iI = 1 == pI.length ? bI : pI.slice(0, pI.length - 1);
          return rI.mapped && (iI = oI(iI, rI.mapped)), JI.update({
            changes: rI.changes,
            selection: rI.startSelection,
            effects: rI.effects,
            annotations: HI.of({
              side: II,
              rest: iI,
              selection: mI
            }),
            filter: !1,
            userEvent: 0 == II ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    tI.empty = new tI(bI, bI);
    const SI = [{
      key: "Mod-z",
      run: cI,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: nI,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: nI,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: CI,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: FI,
      preventDefault: !0
    }];

    function TI(II, JI) {
      return EI.k.create(II.Lk.map(JI), II.mainIndex)
    }

    function dI(II, JI) {
      return II.update({
        selection: JI,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function aI(II, JI) {
      let {
        state: iI,
        dispatch: pI
      } = II, rI = TI(iI.selection, JI);
      return !rI.eq(iI.selection, !0) && (pI(dI(iI, rI)), !0)
    }

    function OI(II, JI) {
      return EI.k.cursor(JI ? II.to : II.from)
    }

    function YI(II, JI) {
      return aI(II, (iI => iI.empty ? II.moveByChar(iI, JI) : OI(iI, JI)))
    }

    function RI(II) {
      return II.textDirectionAt(II.state.selection.main.head) == gI.g.LTR
    }
    const QI = II => YI(II, !RI(II)),
      UI = II => YI(II, RI(II));

    function lI(II, JI) {
      return aI(II, (iI => iI.empty ? II.moveByGroup(iI, JI) : OI(iI, JI)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function vI(II, JI, iI) {
      if (JI.type.prop(iI)) return !0;
      let pI = JI.to - JI.from;
      return pI && (pI > 2 || /[^\s,.;:]/.test(II.sliceDoc(JI.from, JI.to))) || JI.firstChild
    }

    function zI(II, JI, iI) {
      let pI, rI, mI = (0, wI.pb)(II).resolveInner(JI.head),
        gI = iI ? MI.j.closedBy : MI.j.openedBy;
      for (let EI = JI.head;;) {
        let JI = iI ? mI.childAfter(EI) : mI.childBefore(EI);
        if (!JI) break;
        vI(II, JI, gI) ? mI = JI : EI = iI ? JI.to : JI.from
      }
      return rI = mI.type.prop(gI) && (pI = iI ? (0, wI.eb)(II, mI.from, 1) : (0, wI.eb)(II, mI.to, -1)) && pI.matched ? iI ? pI.end.to : pI.end.from : iI ? mI.to : mI.from, EI.k.cursor(rI, iI ? -1 : 1)
    }

    function BI(II, JI) {
      return aI(II, (iI => {
        if (!iI.empty) return OI(iI, JI);
        let pI = II.moveVertically(iI, JI);
        return pI.head != iI.head ? pI : II.moveToLineBoundary(iI, JI)
      }))
    }
    const IJ = II => BI(II, !1),
      JJ = II => BI(II, !0);

    function iJ(II) {
      let JI, iI = II.scrollDOM.clientHeight < II.scrollDOM.scrollHeight - 2,
        pI = 0,
        rI = 0;
      if (iI) {
        for (let JI of II.state.facet(gI.k.scrollMargins)) {
          let iI = JI(II);
          (null === iI || void 0 === iI ? void 0 : iI.top) && (pI = Math.max(null === iI || void 0 === iI ? void 0 : iI.top, pI)), (null === iI || void 0 === iI ? void 0 : iI.bottom) && (rI = Math.max(null === iI || void 0 === iI ? void 0 : iI.bottom, rI))
        }
        JI = II.scrollDOM.clientHeight - pI - rI
      } else JI = (II.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: pI,
        marginBottom: rI,
        selfScroll: iI,
        height: Math.max(II.defaultLineHeight, JI - 5)
      }
    }

    function pJ(II, JI) {
      let iI, pI = iJ(II),
        {
          state: rI
        } = II,
        mI = TI(rI.selection, (iI => iI.empty ? II.moveVertically(iI, JI, pI.height) : OI(iI, JI)));
      if (mI.eq(rI.selection)) return !1;
      if (pI.selfScroll) {
        let JI = II.coordsAtPos(rI.selection.main.head),
          EI = II.scrollDOM.getBoundingClientRect(),
          wI = EI.top + pI.marginTop,
          MI = EI.bottom - pI.marginBottom;
        JI && JI.top > wI && JI.bottom < MI && (iI = gI.k.scrollIntoView(mI.main.head, {
          y: "start",
          yMargin: JI.top - wI
        }))
      }
      return II.dispatch(dI(rI, mI), {
        effects: iI
      }), !0
    }
    const rJ = II => pJ(II, !1),
      mJ = II => pJ(II, !0);

    function EJ(II, JI, iI) {
      let pI = II.lineBlockAt(JI.head),
        rI = II.moveToLineBoundary(JI, iI);
      if (rI.head == JI.head && rI.head != (iI ? pI.to : pI.from) && (rI = II.moveToLineBoundary(JI, iI, !1)), !iI && rI.head == pI.from && pI.length) {
        let iI = /^\s*/.exec(II.state.sliceDoc(pI.from, Math.min(pI.from + 100, pI.to)))[0].length;
        iI && JI.head != pI.from + iI && (rI = EI.k.cursor(pI.from + iI))
      }
      return rI
    }

    function gJ(II, JI, iI) {
      let pI = !1,
        rI = TI(II.selection, (JI => {
          let rI = (0, wI.eb)(II, JI.head, -1) || (0, wI.eb)(II, JI.head, 1) || JI.head > 0 && (0, wI.eb)(II, JI.head - 1, 1) || JI.head < II.doc.length && (0, wI.eb)(II, JI.head + 1, -1);
          if (!rI || !rI.end) return JI;
          pI = !0;
          let mI = rI.start.from == JI.head ? rI.end.to : rI.end.from;
          return iI ? EI.k.range(JI.anchor, mI) : EI.k.cursor(mI)
        }));
      return !!pI && (JI(dI(II, rI)), !0)
    }

    function wJ(II, JI) {
      let iI = TI(II.state.selection, (II => {
        let iI = JI(II);
        return EI.k.range(II.anchor, iI.head, iI.goalColumn, iI.bidiLevel || void 0, iI.assoc)
      }));
      return !iI.eq(II.state.selection) && (II.dispatch(dI(II.state, iI)), !0)
    }

    function MJ(II, JI) {
      return wJ(II, (iI => II.moveByChar(iI, JI)))
    }
    const uJ = II => MJ(II, !RI(II)),
      xJ = II => MJ(II, RI(II));

    function kJ(II, JI) {
      return wJ(II, (iI => II.moveByGroup(iI, JI)))
    }

    function eJ(II, JI) {
      return wJ(II, (iI => II.moveVertically(iI, JI)))
    }
    const PJ = II => eJ(II, !1),
      DJ = II => eJ(II, !0);

    function LJ(II, JI) {
      return wJ(II, (iI => II.moveVertically(iI, JI, iJ(II).height)))
    }
    const XJ = II => LJ(II, !1),
      HJ = II => LJ(II, !0),
      qJ = II => {
        let {
          state: JI,
          dispatch: iI
        } = II;
        return iI(dI(JI, {
          anchor: 0
        })), !0
      },
      hJ = II => {
        let {
          state: JI,
          dispatch: iI
        } = II;
        return iI(dI(JI, {
          anchor: JI.doc.length
        })), !0
      },
      ZJ = II => {
        let {
          state: JI,
          dispatch: iI
        } = II;
        return iI(dI(JI, {
          anchor: JI.selection.main.anchor,
          head: 0
        })), !0
      },
      KJ = II => {
        let {
          state: JI,
          dispatch: iI
        } = II;
        return iI(dI(JI, {
          anchor: JI.selection.main.anchor,
          head: JI.doc.length
        })), !0
      };

    function yJ(II, JI) {
      let {
        state: iI
      } = II, pI = iI.selection, rI = iI.selection.Lk.slice();
      for (let mI of iI.selection.Lk) {
        let pI = iI.doc.lineAt(mI.head);
        if (JI ? pI.to < II.state.doc.length : pI.from > 0)
          for (let iI = mI;;) {
            let mI = II.moveVertically(iI, JI);
            if (mI.head < pI.from || mI.head > pI.to) {
              rI.some((II => II.head == mI.head)) || rI.push(mI);
              break
            }
            if (mI.head == iI.head) break;
            iI = mI
          }
      }
      return rI.length != pI.Lk.length && (II.dispatch(dI(iI, EI.k.create(rI, rI.length - 1))), !0)
    }

    function cJ(II, JI) {
      if (II.state.readOnly) return !1;
      let iI = "delete.selection",
        {
          state: pI
        } = II,
        rI = pI.changeByRange((pI => {
          let {
            from: rI,
            to: mI
          } = pI;
          if (rI == mI) {
            let EI = JI(pI);
            EI < rI ? (iI = "delete.backward", EI = nJ(II, EI, !1)) : EI > rI && (iI = "delete.forward", EI = nJ(II, EI, !0)), rI = Math.min(rI, EI), mI = Math.max(mI, EI)
          } else rI = nJ(II, rI, !1), mI = nJ(II, mI, !0);
          return rI == mI ? {
            range: pI
          } : {
            changes: {
              from: rI,
              to: mI
            },
            range: EI.k.cursor(rI, rI < pI.head ? -1 : 1)
          }
        }));
      return !rI.changes.empty && (II.dispatch(pI.update(rI, {
        scrollIntoView: !0,
        userEvent: iI,
        effects: "delete.selection" == iI ? gI.k.announce.of(pI.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function nJ(II, JI, iI) {
      if (II instanceof gI.k)
        for (let pI of II.state.facet(gI.k.atomicRanges).map((JI => JI(II)))) pI.between(JI, JI, ((II, pI) => {
          II < JI && pI > JI && (JI = iI ? pI : II)
        }));
      return JI
    }
    const CJ = (II, JI, iI) => cJ(II, (pI => {
        let rI, mI, gI = pI.from,
          {
            state: MI
          } = II,
          uI = MI.doc.lineAt(gI);
        if (iI && !JI && gI > uI.from && gI < uI.from + 200 && !/[^ \t]/.test(rI = uI.text.slice(0, gI - uI.from))) {
          if ("\t" == rI[rI.length - 1]) return gI - 1;
          let II = (0, EI.M)(rI, MI.tabSize) % (0, wI.O)(MI) || (0, wI.O)(MI);
          for (let JI = 0; JI < II && " " == rI[rI.length - 1 - JI]; JI++) gI--;
          mI = gI
        } else mI = (0, EI.Q)(uI.text, gI - uI.from, JI, JI) + uI.from, mI == gI && uI.number != (JI ? MI.doc.lines : 1) ? mI += JI ? 1 : -1 : !JI && /[\ufe00-\ufe0f]/.test(uI.text.slice(mI - uI.from, gI - uI.from)) && (mI = (0, EI.Q)(uI.text, mI - uI.from, !1, !1) + uI.from);
        return mI
      })),
      FJ = II => CJ(II, !1, !0),
      NJ = II => CJ(II, !0, !1),
      AJ = (II, JI) => cJ(II, (iI => {
        let pI = iI.head,
          {
            state: rI
          } = II,
          mI = rI.doc.lineAt(pI),
          gI = rI.charCategorizer(pI);
        for (let II = null;;) {
          if (pI == (JI ? mI.to : mI.from)) {
            pI == iI.head && mI.number != (JI ? rI.doc.lines : 1) && (pI += JI ? 1 : -1);
            break
          }
          let wI = (0, EI.Q)(mI.text, pI - mI.from, JI) + mI.from,
            MI = mI.text.slice(Math.min(pI, wI) - mI.from, Math.max(pI, wI) - mI.from),
            uI = gI(MI);
          if (null != II && uI != II) break;
          " " == MI && pI == iI.head || (II = uI), pI = wI
        }
        return pI
      })),
      VJ = II => AJ(II, !1);

    function bJ(II) {
      let JI = [],
        iI = -1;
      for (let pI of II.selection.Lk) {
        let rI = II.doc.lineAt(pI.from),
          mI = II.doc.lineAt(pI.to);
        if (pI.empty || pI.to != mI.from || (mI = II.doc.lineAt(pI.to - 1)), iI >= rI.number) {
          let II = JI[JI.length - 1];
          II.to = mI.to, II.Lk.push(pI)
        } else JI.push({
          from: rI.from,
          to: mI.to,
          Lk: [pI]
        });
        iI = mI.number + 1
      }
      return JI
    }

    function WJ(II, JI, iI) {
      if (II.readOnly) return !1;
      let pI = [],
        rI = [];
      for (let mI of bJ(II)) {
        if (iI ? mI.to == II.doc.length : 0 == mI.from) continue;
        let JI = II.doc.lineAt(iI ? mI.to + 1 : mI.from - 1),
          gI = JI.length + 1;
        if (iI) {
          pI.push({
            from: mI.to,
            to: JI.to
          }, {
            from: mI.from,
            insert: JI.text + II.lineBreak
          });
          for (let JI of mI.Lk) rI.push(EI.k.range(Math.min(II.doc.length, JI.anchor + gI), Math.min(II.doc.length, JI.head + gI)))
        } else {
          pI.push({
            from: JI.from,
            to: mI.from
          }, {
            from: mI.to,
            insert: II.lineBreak + JI.text
          });
          for (let II of mI.Lk) rI.push(EI.k.range(II.anchor - gI, II.head - gI))
        }
      }
      return !!pI.length && (JI(II.update({
        changes: pI,
        scrollIntoView: !0,
        selection: EI.k.create(rI, II.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function GJ(II, JI, iI) {
      if (II.readOnly) return !1;
      let pI = [];
      for (let mI of bJ(II)) iI ? pI.push({
        from: mI.from,
        insert: II.doc.slice(mI.from, mI.to) + II.lineBreak
      }) : pI.push({
        from: mI.to,
        insert: II.lineBreak + II.doc.slice(mI.from, mI.to)
      });
      let rI = II.changes(pI);
      return JI(II.update({
        changes: rI,
        selection: II.selection.map(rI, iI ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const jJ = oJ(!1);

    function oJ(II) {
      return JI => {
        let {
          state: iI,
          dispatch: pI
        } = JI;
        if (iI.readOnly) return !1;
        let rI = iI.changeByRange((JI => {
          let {
            from: pI,
            to: rI
          } = JI, mI = iI.doc.lineAt(pI), gI = !II && pI == rI && function(II, JI) {
            if (/\(\)|\[\]|\{\}/.test(II.sliceDoc(JI - 1, JI + 1))) return {
              from: JI,
              to: JI
            };
            let iI, pI = (0, wI.pb)(II).resolveInner(JI),
              rI = pI.childBefore(JI),
              mI = pI.childAfter(JI);
            return rI && mI && rI.to <= JI && mI.from >= JI && (iI = rI.type.prop(MI.j.closedBy)) && iI.indexOf(mI.name) > -1 && II.doc.lineAt(rI.to).from == II.doc.lineAt(mI.from).from && !/\S/.test(II.sliceDoc(rI.to, mI.from)) ? {
              from: rI.to,
              to: mI.from
            } : null
          }(iI, pI);
          II && (pI = rI = (rI <= mI.to ? mI : iI.doc.lineAt(rI)).to);
          let uI = new wI.e(iI, {
              simulateBreak: pI,
              simulateDoubleBreak: !!gI
            }),
            xI = (0, wI.Q)(uI, pI);
          for (null == xI && (xI = (0, EI.M)(/^\s*/.exec(iI.doc.lineAt(pI).text)[0], iI.tabSize)); rI < mI.to && /\s/.test(mI.text[rI - mI.from]);) rI++;
          gI ? ({
            from: pI,
            to: rI
          } = gI) : pI > mI.from && pI < mI.from + 100 && !/\S/.test(mI.text.slice(0, pI)) && (pI = mI.from);
          let kI = ["", (0, wI._)(iI, xI)];
          return gI && kI.push((0, wI._)(iI, uI.lineIndent(mI.from, -1))), {
            changes: {
              from: pI,
              to: rI,
              insert: EI.B.of(kI)
            },
            range: EI.k.cursor(pI + 1 + kI[1].length)
          }
        }));
        return pI(iI.update(rI, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function fJ(II, JI) {
      let iI = -1;
      return II.changeByRange((pI => {
        let rI = [];
        for (let EI = pI.from; EI <= pI.to;) {
          let mI = II.doc.lineAt(EI);
          mI.number > iI && (pI.empty || pI.to > mI.from) && (JI(mI, rI, pI), iI = mI.number), EI = mI.to + 1
        }
        let mI = II.changes(rI);
        return {
          changes: rI,
          range: EI.k.range(mI.mapPos(pI.anchor, 1), mI.mapPos(pI.head, 1))
        }
      }))
    }
    const sJ = II => {
        let {
          state: JI,
          dispatch: iI
        } = II;
        return !JI.readOnly && (iI(JI.update(fJ(JI, ((II, iI) => {
          iI.push({
            from: II.from,
            insert: JI.facet(wI.bb)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      tJ = II => {
        let {
          state: JI,
          dispatch: iI
        } = II;
        return !JI.readOnly && (iI(JI.update(fJ(JI, ((II, iI) => {
          let pI = /^\s*/.exec(II.text)[0];
          if (!pI) return;
          let rI = (0, EI.M)(pI, JI.tabSize),
            mI = 0,
            gI = (0, wI._)(JI, Math.max(0, rI - (0, wI.O)(JI)));
          for (; mI < pI.length && mI < gI.length && pI.charCodeAt(mI) == gI.charCodeAt(mI);) mI++;
          iI.push({
            from: II.from + mI,
            to: II.from + pI.length,
            insert: gI.slice(mI)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      SJ = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: II => aI(II, (JI => zI(II.state, JI, !RI(II)))),
        shift: II => wJ(II, (JI => zI(II.state, JI, !RI(II))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: II => aI(II, (JI => zI(II.state, JI, RI(II)))),
        shift: II => wJ(II, (JI => zI(II.state, JI, RI(II))))
      }, {
        key: "Alt-ArrowUp",
        run: II => {
          let {
            state: JI,
            dispatch: iI
          } = II;
          return WJ(JI, iI, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: II => {
          let {
            state: JI,
            dispatch: iI
          } = II;
          return GJ(JI, iI, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: II => {
          let {
            state: JI,
            dispatch: iI
          } = II;
          return WJ(JI, iI, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: II => {
          let {
            state: JI,
            dispatch: iI
          } = II;
          return GJ(JI, iI, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: II => yJ(II, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: II => yJ(II, !0)
      }, {
        key: "Escape",
        run: II => {
          let {
            state: JI,
            dispatch: iI
          } = II, pI = JI.selection, rI = null;
          return pI.Lk.length > 1 ? rI = EI.k.create([pI.main]) : pI.main.empty || (rI = EI.k.create([EI.k.cursor(pI.main.head)])), !!rI && (iI(dI(JI, rI)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: oJ(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: II => {
          let {
            state: JI,
            dispatch: iI
          } = II, pI = bJ(JI).map((II => {
            let {
              from: iI,
              to: pI
            } = II;
            return EI.k.range(iI, Math.min(pI + 1, JI.doc.length))
          }));
          return iI(JI.update({
            selection: EI.k.create(pI),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: II => {
          let {
            state: JI,
            dispatch: iI
          } = II, pI = TI(JI.selection, (II => {
            let iI = (0, wI.pb)(JI),
              pI = iI.resolveStack(II.from, 1);
            if (II.empty) {
              let JI = iI.resolveStack(II.from, -1);
              JI.node.from >= pI.node.from && JI.node.to <= pI.node.to && (pI = JI)
            }
            for (let JI = pI; JI; JI = JI.next) {
              let {
                node: iI
              } = JI;
              if ((iI.from < II.from && iI.to >= II.to || iI.to > II.to && iI.from <= II.from) && JI.next) return EI.k.range(iI.to, iI.from)
            }
            return II
          }));
          return !pI.eq(JI.selection) && (iI(dI(JI, pI)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: tJ
      }, {
        key: "Mod-]",
        run: sJ
      }, {
        key: "Mod-Alt-\\",
        run: II => {
          let {
            state: JI,
            dispatch: iI
          } = II;
          if (JI.readOnly) return !1;
          let pI = Object.create(null),
            rI = new wI.e(JI, {
              overrideIndentation: II => {
                let JI = pI[II];
                return null == JI ? -1 : JI
              }
            }),
            mI = fJ(JI, ((II, iI, mI) => {
              let EI = (0, wI.Q)(rI, II.from);
              if (null == EI) return;
              /\S/.test(II.text) || (EI = 0);
              let gI = /^\s*/.exec(II.text)[0],
                MI = (0, wI._)(JI, EI);
              (gI != MI || mI.from < II.from + gI.length) && (pI[II.from] = EI, iI.push({
                from: II.from,
                to: II.from + gI.length,
                insert: MI
              }))
            }));
          return mI.changes.empty || iI(JI.update(mI, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: II => {
          if (II.state.readOnly) return !1;
          let {
            state: JI
          } = II, iI = JI.changes(bJ(JI).map((II => {
            let {
              from: iI,
              to: pI
            } = II;
            return iI > 0 ? iI-- : pI < JI.doc.length && pI++, {
              from: iI,
              to: pI
            }
          }))), pI = TI(JI.selection, (JI => {
            let iI;
            if (II.lineWrapping) {
              let pI = II.lineBlockAt(JI.head),
                rI = II.coordsAtPos(JI.head, JI.assoc || 1);
              rI && (iI = pI.bottom + II.documentTop - rI.bottom + II.defaultLineHeight / 2)
            }
            return II.moveVertically(JI, !0, iI)
          })).map(iI);
          return II.dispatch({
            changes: iI,
            selection: pI,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: II => {
          let {
            state: JI,
            dispatch: iI
          } = II;
          return gJ(JI, iI, !1)
        }
      }, {
        key: "Mod-/",
        run: II => {
          let {
            state: JI
          } = II, iI = JI.doc.lineAt(JI.selection.main.from), pI = PI(II.state, iI.from);
          return pI.line ? xI(II) : !!pI.block && eI(II)
        }
      }, {
        key: "Alt-A",
        run: kI
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: II => (II.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: QI,
        shift: uJ,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: II => lI(II, !RI(II)),
        shift: II => kJ(II, !RI(II)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: II => aI(II, (JI => EJ(II, JI, !RI(II)))),
        shift: II => wJ(II, (JI => EJ(II, JI, !RI(II)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: UI,
        shift: xJ,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: II => lI(II, RI(II)),
        shift: II => kJ(II, RI(II)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: II => aI(II, (JI => EJ(II, JI, RI(II)))),
        shift: II => wJ(II, (JI => EJ(II, JI, RI(II)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: IJ,
        shift: PJ,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: qJ,
        shift: ZJ
      }, {
        mac: "Ctrl-ArrowUp",
        run: rJ,
        shift: XJ
      }, {
        key: "ArrowDown",
        run: JJ,
        shift: DJ,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: hJ,
        shift: KJ
      }, {
        mac: "Ctrl-ArrowDown",
        run: mJ,
        shift: HJ
      }, {
        key: "PageUp",
        run: rJ,
        shift: XJ
      }, {
        key: "PageDown",
        run: mJ,
        shift: HJ
      }, {
        key: "Home",
        run: II => aI(II, (JI => EJ(II, JI, !1))),
        shift: II => wJ(II, (JI => EJ(II, JI, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: qJ,
        shift: ZJ
      }, {
        key: "End",
        run: II => aI(II, (JI => EJ(II, JI, !0))),
        shift: II => wJ(II, (JI => EJ(II, JI, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: hJ,
        shift: KJ
      }, {
        key: "Enter",
        run: jJ,
        shift: jJ
      }, {
        key: "Mod-a",
        run: II => {
          let {
            state: JI,
            dispatch: iI
          } = II;
          return iI(JI.update({
            selection: {
              anchor: 0,
              head: JI.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: FJ,
        shift: FJ,
        preventDefault: !0
      }, {
        key: "Delete",
        run: NJ,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: VJ,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: II => AJ(II, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: II => cJ(II, (JI => {
          let iI = II.moveToLineBoundary(JI, !1).head;
          return JI.head > iI ? iI : Math.max(0, JI.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: II => cJ(II, (JI => {
          let iI = II.moveToLineBoundary(JI, !0).head;
          return JI.head < iI ? iI : Math.min(II.state.doc.length, JI.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: QI,
        shift: uJ,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: UI,
        shift: xJ
      }, {
        key: "Ctrl-p",
        run: IJ,
        shift: PJ
      }, {
        key: "Ctrl-n",
        run: JJ,
        shift: DJ
      }, {
        key: "Ctrl-a",
        run: II => aI(II, (JI => EI.k.cursor(II.lineBlockAt(JI.head).from, 1))),
        shift: II => wJ(II, (JI => EI.k.cursor(II.lineBlockAt(JI.head).from)))
      }, {
        key: "Ctrl-e",
        run: II => aI(II, (JI => EI.k.cursor(II.lineBlockAt(JI.head).to, -1))),
        shift: II => wJ(II, (JI => EI.k.cursor(II.lineBlockAt(JI.head).to)))
      }, {
        key: "Ctrl-d",
        run: NJ
      }, {
        key: "Ctrl-h",
        run: FJ
      }, {
        key: "Ctrl-k",
        run: II => cJ(II, (JI => {
          let iI = II.lineBlockAt(JI.head).to;
          return JI.head < iI ? iI : Math.min(II.state.doc.length, JI.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: VJ
      }, {
        key: "Ctrl-o",
        run: II => {
          let {
            state: JI,
            dispatch: iI
          } = II;
          if (JI.readOnly) return !1;
          let pI = JI.changeByRange((II => ({
            changes: {
              from: II.from,
              to: II.to,
              insert: EI.B.of(["", ""])
            },
            range: EI.k.cursor(II.from)
          })));
          return iI(JI.update(pI, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: II => {
          let {
            state: JI,
            dispatch: iI
          } = II;
          if (JI.readOnly) return !1;
          let pI = JI.changeByRange((II => {
            if (!II.empty || 0 == II.from || II.from == JI.doc.length) return {
              range: II
            };
            let iI = II.from,
              pI = JI.doc.lineAt(iI),
              rI = iI == pI.from ? iI - 1 : (0, EI.Q)(pI.text, iI - pI.from, !1) + pI.from,
              mI = iI == pI.to ? iI + 1 : (0, EI.Q)(pI.text, iI - pI.from, !0) + pI.from;
            return {
              changes: {
                from: rI,
                to: mI,
                insert: JI.doc.slice(iI, mI).append(JI.doc.slice(rI, iI))
              },
              range: EI.k.cursor(mI)
            }
          }));
          return !pI.changes.empty && (iI(JI.update(pI, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: mJ
      }].map((II => ({
        mac: II.key,
        run: II.run,
        shift: II.shift
      }))))),
      TJ = {
        key: "Tab",
        run: sJ,
        shift: tJ
      };
    var dJ = iI(56197),
      aJ = iI(56138),
      OJ = iI(56204),
      YJ = function(II) {
        void 0 === II && (II = {});
        var {
          crosshairCursor: JI = !1
        } = II, iI = [];
        !1 !== II.closeBracketsKeymap && (iI = iI.concat(aJ.i)), !1 !== II.defaultKeymap && (iI = iI.concat(SJ)), !1 !== II.searchKeymap && (iI = iI.concat(dJ.h)), !1 !== II.historyKeymap && (iI = iI.concat(SI)), !1 !== II.foldKeymap && (iI = iI.concat(wI.G)), !1 !== II.completionKeymap && (iI = iI.concat(aJ.o)), !1 !== II.lintKeymap && (iI = iI.concat(OJ.c));
        var pI = [];
        return !1 !== II.lineNumbers && pI.push((0, gI.N)()), !1 !== II.highlightActiveLineGutter && pI.push((0, gI.F)()), !1 !== II.highlightSpecialChars && pI.push((0, gI.I)()), !1 !== II.history && pI.push(function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [KI, ZI.of(II), gI.k.domEventHandlers({
            beforeinput(II, JI) {
              let iI = "historyUndo" == II.inputType ? cI : "historyRedo" == II.inputType ? nI : null;
              return !!iI && (II.preventDefault(), iI(JI))
            }
          })]
        }()), !1 !== II.foldGutter && pI.push((0, wI.D)()), !1 !== II.drawSelection && pI.push((0, gI.v)()), !1 !== II.dropCursor && pI.push((0, gI.w)()), !1 !== II.allowMultipleSelections && pI.push(EI.l.allowMultipleSelections.of(!0)), !1 !== II.indentOnInput && pI.push((0, wI.W)()), !1 !== II.syntaxHighlighting && pI.push((0, wI.kb)(wI.s, {
          fallback: !0
        })), !1 !== II.bracketMatching && pI.push((0, wI.n)()), !1 !== II.closeBrackets && pI.push((0, aJ.j)()), !1 !== II.autocompletion && pI.push((0, aJ.e)()), !1 !== II.rectangularSelection && pI.push((0, gI.X)()), !1 !== JI && pI.push((0, gI.r)()), !1 !== II.highlightActiveLine && pI.push((0, gI.H)()), !1 !== II.highlightSelectionMatches && pI.push((0, dJ.d)()), II.tabSize && "number" === typeof II.tabSize && pI.push(wI.bb.of(" ".repeat(II.tabSize))), pI.concat([gI.L.of(iI.flat())]).filter(Boolean)
      },
      RJ = iI(56175);
    const QJ = "#e5c07b",
      UJ = "#e06c75",
      lJ = "#56b6c2",
      vJ = "#ffffff",
      zJ = "#abb2bf",
      BJ = "#7d8799",
      Ii = "#61afef",
      Ji = "#98c379",
      ii = "#d19a66",
      ri = "#c678dd",
      mi = "#21252b",
      Ei = "#2c313a",
      gi = "#282c34",
      wi = "#353a42",
      Mi = "#3E4451",
      ui = "#528bff",
      xi = gI.k.theme({
        "&": {
          color: zJ,
          backgroundColor: gi
        },
        ".cm-content": {
          caretColor: ui
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: ui
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: Mi
        },
        ".cm-panels": {
          backgroundColor: mi,
          color: zJ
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
          backgroundColor: gi,
          color: BJ,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Ei
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: wi
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: wi,
          borderBottomColor: wi
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Ei,
            color: zJ
          }
        }
      }, {
        dark: !0
      }),
      ki = wI.c.define([{
        tag: RJ.n.keyword,
        color: ri
      }, {
        tag: [RJ.n.name, RJ.n.deleted, RJ.n.character, RJ.n.propertyName, RJ.n.macroName],
        color: UJ
      }, {
        tag: [RJ.n.function(RJ.n.variableName), RJ.n.labelName],
        color: Ii
      }, {
        tag: [RJ.n.color, RJ.n.constant(RJ.n.name), RJ.n.standard(RJ.n.name)],
        color: ii
      }, {
        tag: [RJ.n.definition(RJ.n.name), RJ.n.separator],
        color: zJ
      }, {
        tag: [RJ.n.typeName, RJ.n.className, RJ.n.number, RJ.n.changed, RJ.n.annotation, RJ.n.modifier, RJ.n.self, RJ.n.namespace],
        color: QJ
      }, {
        tag: [RJ.n.operator, RJ.n.operatorKeyword, RJ.n.url, RJ.n.escape, RJ.n.regexp, RJ.n.link, RJ.n.special(RJ.n.string)],
        color: lJ
      }, {
        tag: [RJ.n.meta, RJ.n.comment],
        color: BJ
      }, {
        tag: RJ.n.strong,
        fontWeight: "bold"
      }, {
        tag: RJ.n.emphasis,
        fontStyle: "italic"
      }, {
        tag: RJ.n.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: RJ.n.link,
        color: BJ,
        textDecoration: "underline"
      }, {
        tag: RJ.n.heading,
        fontWeight: "bold",
        color: UJ
      }, {
        tag: [RJ.n.atom, RJ.n.bool, RJ.n.special(RJ.n.variableName)],
        color: ii
      }, {
        tag: [RJ.n.processingInstruction, RJ.n.string, RJ.n.inserted],
        color: Ji
      }, {
        tag: RJ.n.invalid,
        color: vJ
      }]),
      ei = [xi, (0, wI.kb)(ki)];
    var Pi = gI.k.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class Di {
      constructor(II, JI) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = JI, this.timeoutMS = JI, this.callbacks.push(II)
      }
      Tx() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var II = this.callbacks.slice();
          this.callbacks.length = 0, II.forEach((II => {
            try {
              II()
            } catch (JI) {
              console.error("TimeoutLatch callback error:", JI)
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
    class Li {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(II) {
        this.latches.add(II), this.start()
      }
      remove(II) {
        this.latches.delete(II), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((II => {
            II.Tx(), II.isDone && this.remove(II)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var Xi = null,
      Hi = EI.e.define(),
      qi = [];

    function Zi(II) {
      var {
        value: JI,
        selection: iI,
        onChange: pI,
        onStatistics: rI,
        onCreateEditor: wI,
        onUpdate: MI,
        extensions: uI = qi,
        autoFocus: xI,
        theme: kI = "light",
        height: eI = null,
        minHeight: PI = null,
        maxHeight: DI = null,
        width: LI = null,
        minWidth: XI = null,
        maxWidth: HI = null,
        placeholder: qI = "",
        editable: hI = !0,
        readOnly: ZI = !1,
        indentWithTab: KI = !0,
        basicSetup: yI = !0,
        root: cI,
        initialState: nI
      } = II, [CI, FI] = (0, mI.useState)(), [NI, AI] = (0, mI.useState)(), [VI, bI] = (0, mI.useState)(), WI = (0, mI.useState)((() => ({
        current: null
      })))[0], GI = (0, mI.useState)((() => ({
        current: null
      })))[0], jI = gI.k.theme({
        "&": {
          height: eI,
          minHeight: PI,
          maxHeight: DI,
          width: LI,
          minWidth: XI,
          maxWidth: HI
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), oI = gI.k.updateListener.of((II => {
        if (II.docChanged && "function" === typeof pI && !II.transactions.some((II => II.annotation(Hi)))) {
          WI.current ? WI.current.reset() : (WI.current = new Di((() => {
            if (GI.current) {
              var II = GI.current;
              GI.current = null, II()
            }
            WI.current = null
          }), 200), ("undefined" === typeof window ? new Li : (Xi || (Xi = new Li), Xi)).add(WI.current));
          var JI = II.state.doc.toString();
          pI(JI, II)
        }
        rI && rI((II => ({
          line: II.state.doc.lineAt(II.state.selection.main.from),
          lineCount: II.state.doc.lines,
          lineBreak: II.state.lineBreak,
          length: II.state.doc.length,
          readOnly: II.state.readOnly,
          tabSize: II.state.tabSize,
          selection: II.state.selection,
          selectionAsSingle: II.state.selection.asSingle().main,
          Lk: II.state.selection.Lk,
          selectionCode: II.state.sliceDoc(II.state.selection.main.from, II.state.selection.main.to),
          selections: II.state.selection.Lk.map((JI => II.state.sliceDoc(JI.from, JI.to))),
          selectedText: II.state.selection.Lk.some((II => !II.empty))
        }))(II))
      })), fI = function(II) {
        void 0 === II && (II = {});
        var {
          indentWithTab: JI = !0,
          editable: iI = !0,
          readOnly: pI = !1,
          theme: rI = "light",
          placeholder: mI = "",
          basicSetup: wI = !0
        } = II, MI = [];
        switch (JI && MI.unshift(gI.L.of([TJ])), wI && ("boolean" === typeof wI ? MI.unshift(YJ()) : MI.unshift(YJ(wI))), mI && MI.unshift((0, gI.T)(mI)), rI) {
          case "light":
            MI.push(Pi);
            break;
          case "dark":
            MI.push(ei);
            break;
          case "none":
            break;
          default:
            MI.push(rI)
        }
        return !1 === iI && MI.push(gI.k.editable.of(!1)), pI && MI.push(EI.l.readOnly.of(!0)), [...MI]
      }({
        theme: kI,
        editable: hI,
        readOnly: ZI,
        placeholder: qI,
        indentWithTab: KI,
        basicSetup: yI
      }), sI = [oI, jI, ...fI];
      return MI && "function" === typeof MI && sI.push(gI.k.updateListener.of(MI)), sI = sI.concat(uI), (0, mI.useLayoutEffect)((() => {
        if (CI && !VI) {
          var II = {
              doc: JI,
              selection: iI,
              extensions: sI
            },
            pI = nI ? EI.l.fromJSON(nI.json, II, nI.fields) : EI.l.create(II);
          if (bI(pI), !NI) {
            var rI = new gI.k({
              state: pI,
              parent: CI,
              root: cI
            });
            AI(rI), wI && wI(rI, pI)
          }
        }
        return () => {
          NI && (bI(void 0), AI(void 0))
        }
      }), [CI, VI]), (0, mI.useEffect)((() => {
        II.container && FI(II.container)
      }), [II.container]), (0, mI.useEffect)((() => () => {
        NI && (NI.destroy(), AI(void 0)), WI.current && (WI.current.cancel(), WI.current = null)
      }), [NI]), (0, mI.useEffect)((() => {
        xI && NI && NI.focus()
      }), [xI, NI]), (0, mI.useEffect)((() => {
        NI && NI.dispatch({
          effects: EI.x.reconfigure.of(sI)
        })
      }), [kI, uI, eI, PI, DI, LI, XI, HI, qI, hI, ZI, KI, yI, pI, MI]), (0, mI.useEffect)((() => {
        if (void 0 !== JI) {
          var II = NI ? NI.state.doc.toString() : "";
          if (NI && JI !== II) {
            var iI = () => {
              NI && JI !== NI.state.doc.toString() && NI.dispatch({
                changes: {
                  from: 0,
                  to: NI.state.doc.toString().length,
                  insert: JI || ""
                },
                annotations: [Hi.of(!0)]
              })
            };
            WI.current && !WI.current.isDone ? GI.current = iI : iI()
          }
        }
      }), [JI, NI]), {
        state: VI,
        setState: bI,
        view: NI,
        setView: AI,
        container: CI,
        setContainer: FI
      }
    }
    var Ki = iI(1453),
      yi = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      ci = (0, mI.forwardRef)(((II, JI) => {
        var {
          className: iI,
          value: EI = "",
          selection: gI,
          extensions: wI = [],
          onChange: MI,
          onStatistics: uI,
          onCreateEditor: xI,
          onUpdate: kI,
          autoFocus: eI,
          theme: PI = "light",
          height: DI,
          minHeight: LI,
          maxHeight: XI,
          width: HI,
          minWidth: qI,
          maxWidth: hI,
          basicSetup: ZI,
          placeholder: KI,
          indentWithTab: yI,
          editable: cI,
          readOnly: nI,
          root: CI,
          initialState: FI
        } = II, NI = (0, rI.c)(II, yi), AI = (0, mI.useRef)(null), {
          state: VI,
          view: bI,
          container: WI,
          setContainer: GI
        } = Zi({
          root: CI,
          value: EI,
          autoFocus: eI,
          theme: PI,
          height: DI,
          minHeight: LI,
          maxHeight: XI,
          width: HI,
          minWidth: qI,
          maxWidth: hI,
          basicSetup: ZI,
          placeholder: KI,
          indentWithTab: yI,
          editable: cI,
          readOnly: nI,
          selection: gI,
          onChange: MI,
          onStatistics: uI,
          onCreateEditor: xI,
          onUpdate: kI,
          extensions: wI,
          initialState: FI
        });
        (0, mI.useImperativeHandle)(JI, (() => ({
          editor: AI.current,
          state: VI,
          view: bI
        })), [AI, WI, VI, bI]);
        var jI = (0, mI.useCallback)((II => {
          AI.current = II, GI(II)
        }), [GI]);
        if ("string" !== typeof EI) throw new Error("value must be typeof string but got " + typeof EI);
        var oI = "string" === typeof PI ? "cm-theme-" + PI : "cm-theme";
        return (0, Ki.jsx)("div", (0, pI.e)({
          ref: jI,
          className: oI + (iI ? " " + iI : "")
        }, NI))
      }));
    ci.displayName = "CodeMirror";
    const ni = ci
  },
  56157: (II, JI, iI) => {
    function pI() {
      var II = arguments[0];
      "string" == typeof II && (II = document.createElement(II));
      var JI = 1,
        iI = arguments[1];
      if (iI && "object" == typeof iI && null == iI.nodeType && !Array.isArray(iI)) {
        for (var pI in iI)
          if (Object.prototype.hasOwnProperty.call(iI, pI)) {
            var mI = iI[pI];
            "string" == typeof mI ? II.setAttribute(pI, mI) : null != mI && (II[pI] = mI)
          } JI++
      }
      for (; JI < arguments.length; JI++) rI(II, arguments[JI]);
      return II
    }

    function rI(II, JI) {
      if ("string" == typeof JI) II.appendChild(document.createTextNode(JI));
      else if (null == JI);
      else if (null != JI.nodeType) II.appendChild(JI);
      else {
        if (!Array.isArray(JI)) throw new RangeError("Unsupported child node: " + JI);
        for (var iI = 0; iI < JI.length; iI++) rI(II, JI[iI])
      }
    }
    iI.d(JI, {
      c: () => pI
    })
  },
  56151: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI
    });
    const pI = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      rI = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      mI = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class EI {
      constructor(II, JI) {
        this.rules = [];
        let {
          finish: iI
        } = JI || {};

        function pI(II) {
          return /^@/.test(II) ? [II] : II.split(/,\s*/)
        }

        function rI(II, JI, mI, EI) {
          let gI = [],
            wI = /^@(\w+)\b/.exec(II[0]),
            MI = wI && "keyframes" == wI[1];
          if (wI && null == JI) return mI.push(II[0] + ";");
          for (let iI in JI) {
            let EI = JI[iI];
            if (/&/.test(iI)) rI(iI.split(/,\s*/).map((JI => II.map((II => JI.replace(/&/, II))))).reduce(((II, JI) => II.concat(JI))), EI, mI);
            else if (EI && "object" == typeof EI) {
              if (!wI) throw new RangeError("The value of a property (" + iI + ") should be a primitive value.");
              rI(pI(iI), EI, gI, MI)
            } else null != EI && gI.push(iI.replace(/_.*/, "").replace(/[A-Z]/g, (II => "-" + II.toLowerCase())) + ": " + EI + ";")
          }(gI.length || MI) && mI.push((!iI || wI || EI ? II : II.map(iI)).join(", ") + " {" + gI.join(" ") + "}")
        }
        for (let mI in II) rI(pI(mI), II[mI], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let II = mI[pI] || 1;
        return mI[pI] = II + 1, "\u037c" + II.toString(36)
      }
      static mount(II, JI, iI) {
        let pI = II[rI],
          mI = iI && iI.nonce;
        pI ? mI && pI.setNonce(mI) : pI = new wI(II, mI), pI.mount(Array.isArray(JI) ? JI : [JI], II)
      }
    }
    let gI = new Map;
    class wI {
      constructor(II, JI) {
        let iI = II.ownerDocument || II,
          pI = iI.defaultView;
        if (!II.head && II.adoptedStyleSheets && pI.CSSStyleSheet) {
          let JI = gI.get(iI);
          if (JI) return II[rI] = JI;
          this.sheet = new pI.CSSStyleSheet, gI.set(iI, this)
        } else this.styleTag = iI.createElement("style"), JI && this.styleTag.setAttribute("nonce", JI);
        this.modules = [], II[rI] = this
      }
      mount(II, JI) {
        let iI = this.sheet,
          pI = 0,
          rI = 0;
        for (let mI = 0; mI < II.length; mI++) {
          let JI = II[mI],
            EI = this.modules.indexOf(JI);
          if (EI < rI && EI > -1 && (this.modules.splice(EI, 1), rI--, EI = -1), -1 == EI) {
            if (this.modules.splice(rI++, 0, JI), iI)
              for (let II = 0; II < JI.rules.length; II++) iI.insertRule(JI.rules[II], pI++)
          } else {
            for (; rI < EI;) pI += this.modules[rI++].rules.length;
            pI += JI.rules.length, rI++
          }
        }
        if (iI) JI.adoptedStyleSheets.indexOf(this.sheet) < 0 && (JI.adoptedStyleSheets = [this.sheet, ...JI.adoptedStyleSheets]);
        else {
          let II = "";
          for (let JI = 0; JI < this.modules.length; JI++) II += this.modules[JI].getRules() + "\n";
          this.styleTag.textContent = II;
          let iI = JI.head || JI;
          this.styleTag.parentNode != iI && iI.insertBefore(this.styleTag, iI.firstChild)
        }
      }
      setNonce(II) {
        this.styleTag && this.styleTag.getAttribute("nonce") != II && this.styleTag.setAttribute("nonce", II)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);