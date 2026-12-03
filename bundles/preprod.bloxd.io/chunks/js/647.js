export const id = 647;
export const ids = [647];
export const modules = {
  56059: (II, RI, sI) => {
    sI.d(RI, {
      b: () => LR,
      f: () => pR,
      g: () => ER,
      k: () => MI,
      n: () => CR,
      p: () => OI,
      t: () => cR
    });
    var WI = sI(56066),
      QI = sI(56068),
      TI = sI(56076);
    class eI {
      constructor(II, RI, sI, WI) {
        this.state = II, this.pos = RI, this.explicit = sI, this.view = WI, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(II) {
        let RI = (0, TI.ib)(this.state).resolveInner(this.pos, -1);
        for (; RI && II.indexOf(RI.name) < 0;) RI = RI.parent;
        return RI ? {
          from: RI.from,
          to: this.pos,
          text: this.state.sliceDoc(RI.from, this.pos),
          type: RI.type
        } : null
      }
      matchBefore(II) {
        let RI = this.state.doc.lineAt(this.pos),
          sI = Math.max(RI.from, this.pos - 250),
          WI = RI.text.slice(sI - RI.from, this.pos - RI.from),
          QI = WI.search(cI(II, !1));
        return QI < 0 ? null : {
          from: sI + QI,
          to: this.pos,
          text: WI.slice(QI)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(II, RI, sI) {
        "abort" == II && this.abortListeners && (this.abortListeners.push(RI), sI && sI.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function gI(II) {
      let RI = Object.keys(II).join(""),
        sI = /\w/.test(RI);
      return sI && (RI = RI.replace(/\w/g, "")), `[${sI?"\\w":""}${RI.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function MI(II) {
      let RI = II.map((II => "string" == typeof II ? {
          label: II
        } : II)),
        [sI, WI] = RI.every((II => /^\w+$/.test(II.label))) ? [/\w*$/, /\w+$/] : function(II) {
          let RI = Object.create(null),
            sI = Object.create(null);
          for (let {
              label: QI
            }
            of II) {
            RI[QI[0]] = !0;
            for (let II = 1; II < QI.length; II++) sI[QI[II]] = !0
          }
          let WI = gI(RI) + gI(sI) + "*$";
          return [new RegExp("^" + WI), new RegExp(WI)]
        }(RI);
      return II => {
        let QI = II.matchBefore(WI);
        return QI || II.explicit ? {
          from: QI ? QI.from : II.pos,
          options: RI,
          validFor: sI
        } : null
      }
    }

    function OI(II, RI) {
      return sI => {
        for (let RI = (0, TI.ib)(sI.state).resolveInner(sI.pos, -1); RI; RI = RI.parent) {
          if (II.indexOf(RI.name) > -1) return null;
          if (RI.type.isTop) break
        }
        return RI(sI)
      }
    }
    class lI {
      constructor(II, RI, sI, WI) {
        this.completion = II, this.source = RI, this.match = sI, this.score = WI
      }
    }

    function AI(II) {
      return II.selection.main.from
    }

    function cI(II, RI) {
      var sI;
      let {
        source: WI
      } = II, QI = RI && "^" != WI[0], TI = "$" != WI[WI.length - 1];
      return QI || TI ? new RegExp(`${QI?"^":""}(?:${WI})${TI?"$":""}`, null !== (sI = II.flags) && void 0 !== sI ? sI : II.ignoreCase ? "i" : "") : II
    }
    const zI = WI.b.define();

    function JI(II, RI, sI, QI) {
      let {
        main: TI
      } = II.selection, eI = sI - TI.from, gI = QI - TI.from;
      return {
        ...II.changeByRange((MI => {
          if (MI != TI && sI != QI && II.sliceDoc(MI.from + eI, MI.from + gI) != II.sliceDoc(sI, QI)) return {
            range: MI
          };
          let OI = II.toText(RI);
          return {
            changes: {
              from: MI.from + eI,
              to: QI == TI.from ? MI.to : MI.from + gI,
              insert: OI
            },
            range: WI.h.cursor(MI.from + eI + OI.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const qI = new WeakMap;

    function XI(II) {
      if (!Array.isArray(II)) return II;
      let RI = qI.get(II);
      return RI || qI.set(II, RI = MI(II)), RI
    }
    const wI = WI.y.define(),
      EI = WI.y.define();
    class kI {
      constructor(II) {
        this.pattern = II, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let RI = 0; RI < II.length;) {
          let sI = (0, WI.K)(II, RI),
            QI = (0, WI.O)(sI);
          this.chars.push(sI);
          let TI = II.slice(RI, RI + QI),
            eI = TI.toUpperCase();
          this.folded.push((0, WI.K)(eI == TI ? TI.toLowerCase() : eI, 0)), RI += QI
        }
        this.astral = II.length != this.chars.length
      }
      ret(II, RI) {
        return this.score = II, this.matched = RI, this
      }
      match(II) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (II.length < this.pattern.length) return null;
        let {
          chars: RI,
          folded: sI,
          any: QI,
          precise: TI,
          byWord: eI
        } = this;
        if (1 == RI.length) {
          let QI = (0, WI.K)(II, 0),
            TI = (0, WI.O)(QI),
            eI = TI == II.length ? 0 : -100;
          if (QI == RI[0]);
          else {
            if (QI != sI[0]) return null;
            eI += -200
          }
          return this.ret(eI, [0, TI])
        }
        let gI = II.indexOf(this.pattern);
        if (0 == gI) return this.ret(II.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let MI = RI.length,
          OI = 0;
        if (gI < 0) {
          for (let TI = 0, eI = Math.min(II.length, 200); TI < eI && OI < MI;) {
            let eI = (0, WI.K)(II, TI);
            eI != RI[OI] && eI != sI[OI] || (QI[OI++] = TI), TI += (0, WI.O)(eI)
          }
          if (OI < MI) return null
        }
        let lI = 0,
          AI = 0,
          cI = !1,
          zI = 0,
          JI = -1,
          qI = -1,
          XI = /[a-z]/.test(II),
          wI = !0;
        for (let EI = 0, kI = Math.min(II.length, 200), bI = 0; EI < kI && AI < MI;) {
          let QI = (0, WI.K)(II, EI);
          gI < 0 && (lI < MI && QI == RI[lI] && (TI[lI++] = EI), zI < MI && (QI == RI[zI] || QI == sI[zI] ? (0 == zI && (JI = EI), qI = EI + 1, zI++) : zI = 0));
          let OI, kI = QI < 255 ? QI >= 48 && QI <= 57 || QI >= 97 && QI <= 122 ? 2 : QI >= 65 && QI <= 90 ? 1 : 0 : (OI = (0, WI.ab)(QI)) != OI.toLowerCase() ? 1 : OI != OI.toUpperCase() ? 2 : 0;
          (!EI || 1 == kI && XI || 0 == bI && 0 != kI) && (RI[AI] == QI || sI[AI] == QI && (cI = !0) ? eI[AI++] = EI : eI.length && (wI = !1)), bI = kI, EI += (0, WI.O)(QI)
        }
        return AI == MI && 0 == eI[0] && wI ? this.result((cI ? -200 : 0) - 100, eI, II) : zI == MI && 0 == JI ? this.ret(-200 - II.length + (qI == II.length ? 0 : -100), [0, qI]) : gI > -1 ? this.ret(-700 - II.length, [gI, gI + this.pattern.length]) : zI == MI ? this.ret(-900 - II.length, [JI, qI]) : AI == MI ? this.result((cI ? -200 : 0) - 100 - 700 + (wI ? 0 : -1100), eI, II) : 2 == RI.length ? null : this.result((QI[0] ? -700 : 0) - 200 - 1100, QI, II)
      }
      result(II, RI, sI) {
        let QI = [],
          TI = 0;
        for (let eI of RI) {
          let II = eI + (this.astral ? (0, WI.O)((0, WI.K)(sI, eI)) : 1);
          TI && QI[TI - 1] == eI ? QI[TI - 1] = II : (QI[TI++] = eI, QI[TI++] = II)
        }
        return this.ret(II - sI.length, QI)
      }
    }
    class bI {
      constructor(II) {
        this.pattern = II, this.matched = [], this.score = 0, this.folded = II.toLowerCase()
      }
      match(II) {
        if (II.length < this.pattern.length) return null;
        let RI = II.slice(0, this.pattern.length),
          sI = RI == this.pattern ? 0 : RI.toLowerCase() == this.folded ? -200 : null;
        return null == sI ? null : (this.matched = [0, RI.length], this.score = sI + (II.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const xI = WI.m.define({
      combine: II => (0, WI.S)(II, {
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
        positionInfo: HI,
        filterStrict: !1,
        compareCompletions: (II, RI) => (II.sortText || II.label).localeCompare(RI.sortText || RI.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (II, RI) => II && RI,
        closeOnBlur: (II, RI) => II && RI,
        icons: (II, RI) => II && RI,
        tooltipClass: (II, RI) => sI => SI(II(sI), RI(sI)),
        optionClass: (II, RI) => sI => SI(II(sI), RI(sI)),
        addToOptions: (II, RI) => II.concat(RI),
        filterStrict: (II, RI) => II || RI
      })
    });

    function SI(II, RI) {
      return II ? RI ? II + " " + RI : II : RI
    }

    function HI(II, RI, sI, WI, TI, eI) {
      let gI, MI, OI = II.textDirection == QI.f.RTL,
        lI = OI,
        AI = !1,
        cI = "top",
        zI = RI.left - TI.left,
        JI = TI.right - RI.right,
        qI = WI.right - WI.left,
        XI = WI.bottom - WI.top;
      if (lI && zI < Math.min(qI, JI) ? lI = !1 : !lI && JI < Math.min(qI, zI) && (lI = !0), qI <= (lI ? zI : JI)) gI = Math.max(TI.top, Math.min(sI.top, TI.bottom - XI)) - RI.top, MI = Math.min(400, lI ? zI : JI);
      else {
        AI = !0, MI = Math.min(400, (OI ? RI.right : TI.right - RI.left) - 30);
        let II = TI.bottom - RI.bottom;
        II >= XI || II > RI.top ? gI = sI.bottom - RI.top : (cI = "bottom", gI = RI.bottom - sI.top)
      }
      return {
        style: `${cI}: ${gI/((RI.bottom-RI.top)/eI.offsetHeight)}px; max-width: ${MI/((RI.right-RI.left)/eI.offsetWidth)}px`,
        class: "cm-completionInfo-" + (AI ? OI ? "left-narrow" : "right-narrow" : lI ? "left" : "right")
      }
    }
    const pI = WI.y.define();

    function vI(II, RI, sI) {
      if (II <= sI) return {
        from: 0,
        to: II
      };
      if (RI < 0 && (RI = 0), RI <= II >> 1) {
        let II = Math.floor(RI / sI);
        return {
          from: II * sI,
          to: (II + 1) * sI
        }
      }
      let WI = Math.floor((II - RI) / sI);
      return {
        from: II - (WI + 1) * sI,
        to: II - WI * sI
      }
    }
    class KI {
      constructor(II, RI, sI) {
        this.view = II, this.stateField = RI, this.applyCompletion = sI, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: II => this.placeInfo(II),
          key: this
        }, this.space = null, this.currentClass = "";
        let WI = II.state.field(RI),
          {
            options: QI,
            selected: TI
          } = WI.open,
          eI = II.state.facet(xI);
        this.optionContent = function(II) {
          let RI = II.addToOptions.slice();
          return II.icons && RI.push({
            render(II) {
              let RI = document.createElement("div");
              return RI.classList.add("cm-completionIcon"), II.type && RI.classList.add(...II.type.split(/\s+/g).map((II => "cm-completionIcon-" + II))), RI.setAttribute("aria-hidden", "true"), RI
            },
            position: 20
          }), RI.push({
            render(II, RI, sI, WI) {
              let QI = document.createElement("span");
              QI.className = "cm-completionLabel";
              let TI = II.displayLabel || II.label,
                eI = 0;
              for (let gI = 0; gI < WI.length;) {
                let II = WI[gI++],
                  RI = WI[gI++];
                II > eI && QI.appendChild(document.createTextNode(TI.slice(eI, II)));
                let sI = QI.appendChild(document.createElement("span"));
                sI.appendChild(document.createTextNode(TI.slice(II, RI))), sI.className = "cm-completionMatchedText", eI = RI
              }
              return eI < TI.length && QI.appendChild(document.createTextNode(TI.slice(eI))), QI
            },
            position: 50
          }, {
            render(II) {
              if (!II.detail) return null;
              let RI = document.createElement("span");
              return RI.className = "cm-completionDetail", RI.textContent = II.detail, RI
            },
            position: 80
          }), RI.sort(((II, RI) => II.position - RI.position)).map((II => II.render))
        }(eI), this.optionClass = eI.optionClass, this.tooltipClass = eI.tooltipClass, this.range = vI(QI.length, TI, eI.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(II.state), this.dom.addEventListener("mousedown", (sI => {
          let {
            options: WI
          } = II.state.field(RI).open;
          for (let RI, QI = sI.target; QI && QI != this.dom; QI = QI.parentNode)
            if ("LI" == QI.nodeName && (RI = /-(\d+)$/.exec(QI.id)) && +RI[1] < WI.length) return this.applyCompletion(II, WI[+RI[1]]), void sI.preventDefault();
          if (sI.target == this.list) {
            let RI = this.list.classList.contains("cm-completionListIncompleteTop") && sI.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && sI.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != RI && (II.dispatch({
              effects: pI.of(RI)
            }), sI.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (RI => {
          let sI = II.state.field(this.stateField, !1);
          sI && sI.tooltip && II.state.facet(xI).closeOnBlur && RI.relatedTarget != II.contentDOM && II.dispatch({
            effects: EI.of(null)
          })
        })), this.showOptions(QI, WI.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(II, RI) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(II, RI, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(II) {
        var RI;
        let sI = II.state.field(this.stateField),
          WI = II.startState.field(this.stateField);
        if (this.updateTooltipClass(II.state), sI != WI) {
          let {
            options: QI,
            selected: TI,
            disabled: eI
          } = sI.open;
          WI.open && WI.open.options == QI || (this.range = vI(QI.length, TI, II.state.facet(xI).maxRenderedOptions), this.showOptions(QI, sI.id)), this.updateSel(), eI != (null === (RI = WI.open) || void 0 === RI ? void 0 : RI.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!eI)
        }
      }
      updateTooltipClass(II) {
        let RI = this.tooltipClass(II);
        if (RI != this.currentClass) {
          for (let II of this.currentClass.split(" ")) II && this.dom.classList.remove(II);
          for (let II of RI.split(" ")) II && this.dom.classList.add(II);
          this.currentClass = RI
        }
      }
      positioned(II) {
        this.space = II, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let II = this.view.state.field(this.stateField),
          RI = II.open;
        (RI.selected > -1 && RI.selected < this.range.from || RI.selected >= this.range.to) && (this.range = vI(RI.options.length, RI.selected, this.view.state.facet(xI).maxRenderedOptions), this.showOptions(RI.options, II.id));
        let sI = this.updateSelectedOption(RI.selected);
        if (sI) {
          this.destroyInfo();
          let {
            completion: WI
          } = RI.options[RI.selected], {
            info: TI
          } = WI;
          if (!TI) return;
          let eI = "string" === typeof TI ? document.createTextNode(TI) : TI(WI);
          if (!eI) return;
          "then" in eI ? eI.then((RI => {
            RI && this.view.state.field(this.stateField, !1) == II && this.addInfoPane(RI, WI)
          })).catch((II => (0, QI.L)(this.view.state, II, "completion info"))) : (this.addInfoPane(eI, WI), sI.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(II, RI) {
        this.destroyInfo();
        let sI = this.info = document.createElement("div");
        if (sI.className = "cm-tooltip cm-completionInfo", sI.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != II.nodeType) sI.appendChild(II), this.infoDestroy = null;
        else {
          let {
            dom: RI,
            destroy: WI
          } = II;
          sI.appendChild(RI), this.infoDestroy = WI || null
        }
        this.dom.appendChild(sI), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(II) {
        let RI = null;
        for (let sI = this.list.firstChild, WI = this.range.from; sI; sI = sI.nextSibling, WI++) "LI" == sI.nodeName && sI.id ? WI == II ? sI.hasAttribute("aria-selected") || (sI.setAttribute("aria-selected", "true"), RI = sI) : sI.hasAttribute("aria-selected") && (sI.removeAttribute("aria-selected"), sI.removeAttribute("aria-describedby")) : WI--;
        return RI && function(II, RI) {
          let sI = II.getBoundingClientRect(),
            WI = RI.getBoundingClientRect(),
            QI = sI.height / II.offsetHeight;
          WI.top < sI.top ? II.scrollTop -= (sI.top - WI.top) / QI : WI.bottom > sI.bottom && (II.scrollTop += (WI.bottom - sI.bottom) / QI)
        }(this.list, RI), RI
      }
      measureInfo() {
        let II = this.dom.querySelector("[aria-selected]");
        if (!II || !this.info) return null;
        let RI = this.dom.getBoundingClientRect(),
          sI = this.info.getBoundingClientRect(),
          WI = II.getBoundingClientRect(),
          QI = this.space;
        if (!QI) {
          let II = this.dom.ownerDocument.documentElement;
          QI = {
            left: 0,
            top: 0,
            right: II.clientWidth,
            bottom: II.clientHeight
          }
        }
        return WI.top > Math.min(QI.bottom, RI.bottom) - 10 || WI.bottom < Math.max(QI.top, RI.top) + 10 ? null : this.view.state.facet(xI).positionInfo(this.view, RI, WI, sI, QI, this.dom)
      }
      placeInfo(II) {
        this.info && (II ? (II.style && (this.info.style.cssText = II.style), this.info.className = "cm-tooltip cm-completionInfo " + (II.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(II, RI, sI) {
        const WI = document.createElement("ul");
        WI.id = RI, WI.setAttribute("role", "listbox"), WI.setAttribute("aria-expanded", "true"), WI.setAttribute("aria-label", this.view.state.phrase("Completions")), WI.addEventListener("mousedown", (II => {
          II.target == WI && II.preventDefault()
        }));
        let QI = null;
        for (let TI = sI.from; TI < sI.to; TI++) {
          let {
            completion: eI,
            match: gI
          } = II[TI], {
            section: MI
          } = eI;
          if (MI) {
            let II = "string" == typeof MI ? MI : MI.name;
            if (II != QI && (TI > sI.from || 0 == sI.from))
              if (QI = II, "string" != typeof MI && MI.header) WI.appendChild(MI.header(MI));
              else {
                WI.appendChild(document.createElement("completion-section")).textContent = II
              }
          }
          const OI = WI.appendChild(document.createElement("li"));
          OI.id = RI + "-" + TI, OI.setAttribute("role", "option");
          let lI = this.optionClass(eI);
          lI && (OI.className = lI);
          for (let II of this.optionContent) {
            let RI = II(eI, this.view.state, this.view, gI);
            RI && OI.appendChild(RI)
          }
        }
        return sI.from && WI.classList.add("cm-completionListIncompleteTop"), sI.to < II.length && WI.classList.add("cm-completionListIncompleteBottom"), WI
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function rI(II, RI) {
      return sI => new KI(sI, II, RI)
    }

    function dI(II) {
      return 100 * (II.boost || 0) + (II.apply ? 10 : 0) + (II.info ? 5 : 0) + (II.type ? 1 : 0)
    }
    class jI {
      constructor(II, RI, sI, WI, QI, TI) {
        this.options = II, this.attrs = RI, this.tooltip = sI, this.timestamp = WI, this.selected = QI, this.disabled = TI
      }
      setSelected(II, RI) {
        return II == this.selected || II >= this.options.length ? this : new jI(this.options, CI(RI, II), this.tooltip, this.timestamp, II, this.disabled)
      }
      static build(II, RI, sI, WI, QI, TI) {
        if (WI && !TI && II.some((II => II.isPending))) return WI.setDisabled();
        let eI = function(II, RI) {
          let sI = [],
            WI = null,
            QI = null,
            TI = II => {
              sI.push(II);
              let {
                section: RI
              } = II.completion;
              if (RI) {
                WI || (WI = []);
                let II = "string" == typeof RI ? RI : RI.name;
                WI.some((RI => RI.name == II)) || WI.push("string" == typeof RI ? {
                  name: II
                } : RI)
              }
            },
            eI = RI.facet(xI);
          for (let AI of II)
            if (AI.hasResult()) {
              let II = AI.result.getMatch;
              if (!1 === AI.result.filter)
                for (let RI of AI.result.options) TI(new lI(RI, AI.source, II ? II(RI) : [], 1e9 - sI.length));
              else {
                let sI, WI = RI.sliceDoc(AI.from, AI.to),
                  gI = eI.filterStrict ? new bI(WI) : new kI(WI);
                for (let RI of AI.result.options)
                  if (sI = gI.match(RI.label)) {
                    let WI = RI.displayLabel ? II ? II(RI, sI.matched) : [] : sI.matched,
                      eI = sI.score + (RI.boost || 0);
                    if (TI(new lI(RI, AI.source, WI, eI)), "object" == typeof RI.section && "dynamic" === RI.section.rank) {
                      let {
                        name: II
                      } = RI.section;
                      QI || (QI = Object.create(null)), QI[II] = Math.max(eI, QI[II] || -1e9)
                    }
                  }
              }
            } if (WI) {
            let II = Object.create(null),
              RI = 0,
              TI = (II, RI) => ("dynamic" === II.rank && "dynamic" === RI.rank ? QI[RI.name] - QI[II.name] : 0) || ("number" == typeof II.rank ? II.rank : 1e9) - ("number" == typeof RI.rank ? RI.rank : 1e9) || (II.name < RI.name ? -1 : 1);
            for (let sI of WI.sort(TI)) RI -= 1e5, II[sI.name] = RI;
            for (let WI of sI) {
              let {
                section: RI
              } = WI.completion;
              RI && (WI.score += II["string" == typeof RI ? RI : RI.name])
            }
          }
          let gI = [],
            MI = null,
            OI = eI.compareCompletions;
          for (let lI of sI.sort(((II, RI) => RI.score - II.score || OI(II.completion, RI.completion)))) {
            let II = lI.completion;
            !MI || MI.label != II.label || MI.detail != II.detail || null != MI.type && null != II.type && MI.type != II.type || MI.apply != II.apply || MI.boost != II.boost ? gI.push(lI) : dI(lI.completion) > dI(MI) && (gI[gI.length - 1] = lI), MI = lI.completion
          }
          return gI
        }(II, RI);
        if (!eI.length) return WI && II.some((II => II.isPending)) ? WI.setDisabled() : null;
        let gI = RI.facet(xI).selectOnOpen ? 0 : -1;
        if (WI && WI.selected != gI && -1 != WI.selected) {
          let II = WI.options[WI.selected].completion;
          for (let RI = 0; RI < eI.length; RI++)
            if (eI[RI].completion == II) {
              gI = RI;
              break
            }
        }
        return new jI(eI, CI(sI, gI), {
          pos: II.reduce(((II, RI) => RI.hasResult() ? Math.min(II, RI.from) : II), 1e8),
          create: fI,
          above: QI.aboveCursor
        }, WI ? WI.timestamp : Date.now(), gI, !1)
      }
      map(II) {
        return new jI(this.options, this.attrs, {
          ...this.tooltip,
          pos: II.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new jI(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class nI {
      constructor(II, RI, sI) {
        this.active = II, this.id = RI, this.open = sI
      }
      static start() {
        return new nI(FI, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(II) {
        let {
          state: RI
        } = II, sI = RI.facet(xI), WI = (sI.override || RI.languageDataAt("autocomplete", AI(RI)).map(XI)).map((RI => (this.active.find((II => II.source == RI)) || new mI(RI, this.active.some((II => 0 != II.state)) ? 1 : 0)).update(II, sI)));
        WI.length == this.active.length && WI.every(((II, RI) => II == this.active[RI])) && (WI = this.active);
        let QI = this.open,
          TI = II.effects.some((II => II.is(DI)));
        QI && II.docChanged && (QI = QI.map(II.changes)), II.selection || WI.some((RI => RI.hasResult() && II.changes.touchesRange(RI.from, RI.to))) || ! function(II, RI) {
          if (II == RI) return !0;
          for (let sI = 0, WI = 0;;) {
            for (; sI < II.length && !II[sI].hasResult();) sI++;
            for (; WI < RI.length && !RI[WI].hasResult();) WI++;
            let QI = sI == II.length,
              TI = WI == RI.length;
            if (QI || TI) return QI == TI;
            if (II[sI++].result != RI[WI++].result) return !1
          }
        }(WI, this.active) || TI ? QI = jI.build(WI, RI, this.id, QI, sI, TI) : QI && QI.disabled && !WI.some((II => II.isPending)) && (QI = null), !QI && WI.every((II => !II.isPending)) && WI.some((II => II.hasResult())) && (WI = WI.map((II => II.hasResult() ? new mI(II.source, 0) : II)));
        for (let eI of II.effects) eI.is(pI) && (QI = QI && QI.setSelected(eI.value, this.id));
        return WI == this.active && QI == this.open ? this : new nI(WI, this.id, QI)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? ZI : LI
      }
    }
    const ZI = {
        "aria-autocomplete": "list"
      },
      LI = {};

    function CI(II, RI) {
      let sI = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": II
      };
      return RI > -1 && (sI["aria-activedescendant"] = II + "-" + RI), sI
    }
    const FI = [];

    function iI(II, RI) {
      if (II.isUserEvent("input.complete")) {
        let sI = II.annotation(zI);
        if (sI && RI.activateOnCompletion(sI)) return 12
      }
      let sI = II.isUserEvent("input.type");
      return sI && RI.activateOnTyping ? 5 : sI ? 1 : II.isUserEvent("delete.backward") ? 2 : II.selection ? 8 : II.docChanged ? 16 : 0
    }
    class mI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = II, this.state = RI, this.explicit = sI
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(II, RI) {
        let sI = iI(II, RI),
          WI = this;
        (8 & sI || 16 & sI && this.touches(II)) && (WI = new mI(WI.source, 0)), 4 & sI && 0 == WI.state && (WI = new mI(this.source, 1)), WI = WI.updateFor(II, sI);
        for (let QI of II.effects)
          if (QI.is(wI)) WI = new mI(WI.source, 1, QI.value);
          else if (QI.is(EI)) WI = new mI(WI.source, 0);
        else if (QI.is(DI))
          for (let II of QI.value) II.source == WI.source && (WI = II);
        return WI
      }
      updateFor(II, RI) {
        return this.map(II.changes)
      }
      map(II) {
        return this
      }
      touches(II) {
        return II.changes.touchesRange(AI(II.state))
      }
    }
    class VI extends mI {
      constructor(II, RI, sI, WI, QI, TI) {
        super(II, 3, RI), this.limit = sI, this.result = WI, this.from = QI, this.to = TI
      }
      hasResult() {
        return !0
      }
      updateFor(II, RI) {
        var sI;
        if (!(3 & RI)) return this.map(II.changes);
        let WI = this.result;
        WI.map && !II.changes.empty && (WI = WI.map(WI, II.changes));
        let QI = II.changes.mapPos(this.from),
          TI = II.changes.mapPos(this.to, 1),
          gI = AI(II.state);
        if (gI > TI || !WI || 2 & RI && (AI(II.startState) == this.from || gI < this.limit)) return new mI(this.source, 4 & RI ? 1 : 0);
        let MI = II.changes.mapPos(this.limit);
        return function(II, RI, sI, WI) {
          if (!II) return !1;
          let QI = RI.sliceDoc(sI, WI);
          return "function" == typeof II ? II(QI, sI, WI, RI) : cI(II, !0).test(QI)
        }(WI.validFor, II.state, QI, TI) ? new VI(this.source, this.explicit, MI, WI, QI, TI) : WI.update && (WI = WI.update(WI, QI, TI, new eI(II.state, gI, !1))) ? new VI(this.source, this.explicit, MI, WI, WI.from, null !== (sI = WI.to) && void 0 !== sI ? sI : AI(II.state)) : new mI(this.source, 1, this.explicit)
      }
      map(II) {
        if (II.empty) return this;
        return (this.result.map ? this.result.map(this.result, II) : this.result) ? new VI(this.source, this.explicit, II.mapPos(this.limit), this.result, II.mapPos(this.from), II.mapPos(this.to, 1)) : new mI(this.source, 0)
      }
      touches(II) {
        return II.changes.touchesRange(this.from, this.to)
      }
    }
    const DI = WI.y.define({
        map: (II, RI) => II.map((II => II.map(RI)))
      }),
      BI = WI.A.define({
        create: () => nI.start(),
        update: (II, RI) => II.update(RI),
        provide: II => [QI.eb.from(II, (II => II.tooltip)), QI.j.contentAttributes.from(II, (II => II.attrs))]
      });

    function tI(II, RI) {
      const sI = RI.completion.apply || RI.completion.label;
      let WI = II.state.field(BI).active.find((II => II.source == RI.source));
      return WI instanceof VI && ("string" == typeof sI ? II.dispatch({
        ...JI(II.state, sI, WI.from, WI.to),
        annotations: zI.of(RI.completion)
      }) : sI(II, RI.completion, WI.from, WI.to), !0)
    }
    const fI = rI(BI, tI);

    function YI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return sI => {
        let WI = sI.state.field(BI, !1);
        if (!WI || !WI.open || WI.open.disabled || Date.now() - WI.open.timestamp < sI.state.facet(xI).interactionDelay) return !1;
        let TI, eI = 1;
        "page" == RI && (TI = (0, QI.w)(sI, WI.open.tooltip)) && (eI = Math.max(2, Math.floor(TI.dom.offsetHeight / TI.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: gI
        } = WI.open.options, MI = WI.open.selected > -1 ? WI.open.selected + eI * (II ? 1 : -1) : II ? 0 : gI - 1;
        return MI < 0 ? MI = "page" == RI ? 0 : gI - 1 : MI >= gI && (MI = "page" == RI ? gI - 1 : 0), sI.dispatch({
          effects: pI.of(MI)
        }), !0
      }
    }
    const UI = II => !!II.state.field(BI, !1) && (II.dispatch({
      effects: wI.of(!0)
    }), !0);
    class GI {
      constructor(II, RI) {
        this.active = II, this.context = RI, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const uI = QI.p.fromClass(class {
        constructor(II) {
          this.view = II, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let RI of II.state.field(BI).active) RI.isPending && this.startQuery(RI)
        }
        update(II) {
          let RI = II.state.field(BI),
            sI = II.state.facet(xI);
          if (!II.selectionSet && !II.docChanged && II.startState.field(BI) == RI) return;
          let WI = II.transactions.some((II => {
            let RI = iI(II, sI);
            return 8 & RI || (II.selection || II.docChanged) && !(3 & RI)
          }));
          for (let gI = 0; gI < this.running.length; gI++) {
            let RI = this.running[gI];
            if (WI || RI.context.abortOnDocChange && II.docChanged || RI.updates.length + II.transactions.length > 50 && Date.now() - RI.time > 1e3) {
              for (let II of RI.context.abortListeners) try {
                II()
              } catch (eI) {
                (0, QI.L)(this.view.state, eI)
              }
              RI.context.abortListeners = null, this.running.splice(gI--, 1)
            } else RI.updates.push(...II.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), II.transactions.some((II => II.effects.some((II => II.is(wI))))) && (this.pendingStart = !0);
          let TI = this.pendingStart ? 50 : sI.activateOnTypingDelay;
          if (this.debounceUpdate = RI.active.some((II => II.isPending && !this.running.some((RI => RI.active.source == II.source)))) ? setTimeout((() => this.startUpdate()), TI) : -1, 0 != this.composing)
            for (let QI of II.transactions) QI.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && QI.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: II
          } = this.view, RI = II.field(BI);
          for (let sI of RI.active) sI.isPending && !this.running.some((II => II.active.source == sI.source)) && this.startQuery(sI);
          this.running.length && RI.open && RI.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(xI).updateSyncTime))
        }
        startQuery(II) {
          let {
            state: RI
          } = this.view, sI = AI(RI), WI = new eI(RI, sI, II.explicit, this.view), TI = new GI(II, WI);
          this.running.push(TI), Promise.resolve(II.source(WI)).then((II => {
            TI.context.aborted || (TI.done = II || null, this.scheduleAccept())
          }), (II => {
            this.view.dispatch({
              effects: EI.of(null)
            }), (0, QI.L)(this.view.state, II)
          }))
        }
        scheduleAccept() {
          this.running.every((II => void 0 !== II.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(xI).updateSyncTime))
        }
        accept() {
          var II;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let RI = [],
            sI = this.view.state.facet(xI),
            WI = this.view.state.field(BI);
          for (let QI = 0; QI < this.running.length; QI++) {
            let TI = this.running[QI];
            if (void 0 === TI.done) continue;
            if (this.running.splice(QI--, 1), TI.done) {
              let WI = AI(TI.updates.length ? TI.updates[0].startState : this.view.state),
                QI = Math.min(WI, TI.done.from + (TI.active.explicit ? 0 : 1)),
                eI = new VI(TI.active.source, TI.active.explicit, QI, TI.done, TI.done.from, null !== (II = TI.done.to) && void 0 !== II ? II : WI);
              for (let II of TI.updates) eI = eI.update(II, sI);
              if (eI.hasResult()) {
                RI.push(eI);
                continue
              }
            }
            let eI = WI.active.find((II => II.source == TI.active.source));
            if (eI && eI.isPending)
              if (null == TI.done) {
                let II = new mI(TI.active.source, 0);
                for (let RI of TI.updates) II = II.update(RI, sI);
                II.isPending || RI.push(II)
              } else this.startQuery(eI)
          }(RI.length || WI.open && WI.open.disabled) && this.view.dispatch({
            effects: DI.of(RI)
          })
        }
      }, {
        eventHandlers: {
          blur(II) {
            let RI = this.view.state.field(BI, !1);
            if (RI && RI.tooltip && this.view.state.facet(xI).closeOnBlur) {
              let sI = RI.open && (0, QI.w)(this.view, RI.open.tooltip);
              sI && sI.dom.contains(II.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: EI.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: wI.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      NI = "object" == typeof navigator && /Win/.test(navigator.platform),
      aI = WI.r.highest(QI.j.domEventHandlers({
        keydown(II, RI) {
          let sI = RI.state.field(BI, !1);
          if (!sI || !sI.open || sI.open.disabled || sI.open.selected < 0 || II.key.length > 1 || II.ctrlKey && (!NI || !II.altKey) || II.metaKey) return !1;
          let WI = sI.open.options[sI.open.selected],
            QI = sI.active.find((II => II.source == WI.source)),
            TI = WI.completion.commitCharacters || QI.result.commitCharacters;
          return TI && TI.indexOf(II.key) > -1 && tI(RI, WI), !1
        }
      })),
      oI = QI.j.baseTheme({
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
    class PI {
      constructor(II, RI, sI, WI) {
        this.field = II, this.line = RI, this.from = sI, this.to = WI
      }
    }
    class yI {
      constructor(II, RI, sI) {
        this.field = II, this.from = RI, this.to = sI
      }
      map(II) {
        let RI = II.mapPos(this.from, -1, WI.p.TrackDel),
          sI = II.mapPos(this.to, 1, WI.p.TrackDel);
        return null == RI || null == sI ? null : new yI(this.field, RI, sI)
      }
    }
    class hI {
      constructor(II, RI) {
        this.lines = II, this.fieldPositions = RI
      }
      instantiate(II, RI) {
        let sI = [],
          WI = [RI],
          QI = II.doc.lineAt(RI),
          eI = /^\s*/.exec(QI.text)[0];
        for (let MI of this.lines) {
          if (sI.length) {
            let sI = eI,
              QI = /^\t*/.exec(MI)[0].length;
            for (let RI = 0; RI < QI; RI++) sI += II.facet(TI.Y);
            WI.push(RI + sI.length - QI), MI = sI + MI.slice(QI)
          }
          sI.push(MI), RI += MI.length + 1
        }
        let gI = this.fieldPositions.map((II => new yI(II.field, WI[II.line] + II.from, WI[II.line] + II.to)));
        return {
          text: sI,
          AX: gI
        }
      }
      static parse(II) {
        let RI, sI = [],
          WI = [],
          QI = [];
        for (let TI of II.split(/\r\n?|\n/)) {
          for (; RI = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(TI);) {
            let II = RI[1] ? +RI[1] : null,
              eI = RI[2] || RI[3] || "",
              gI = -1,
              MI = eI.replace(/\\[{}]/g, (II => II[1]));
            for (let RI = 0; RI < sI.length; RI++)(null != II ? sI[RI].seq == II : MI && sI[RI].name == MI) && (gI = RI);
            if (gI < 0) {
              let RI = 0;
              for (; RI < sI.length && (null == II || null != sI[RI].seq && sI[RI].seq < II);) RI++;
              sI.splice(RI, 0, {
                seq: II,
                name: MI
              }), gI = RI;
              for (let II of QI) II.field >= gI && II.field++
            }
            for (let sI of QI)
              if (sI.line == WI.length && sI.from > RI.index) {
                let II = RI[2] ? 3 + (RI[1] || "").length : 2;
                sI.from -= II, sI.to -= II
              } QI.push(new PI(gI, WI.length, RI.index, RI.index + MI.length)), TI = TI.slice(0, RI.index) + eI + TI.slice(RI.index + RI[0].length)
          }
          TI = TI.replace(/\\([{}])/g, ((II, RI, sI) => {
            for (let TI of QI) TI.line == WI.length && TI.from > sI && (TI.from--, TI.to--);
            return RI
          })), WI.push(TI)
        }
        return new hI(WI, QI)
      }
    }
    let IR = QI.d.widget({
        widget: new class extends QI.q {
          toDOM() {
            let II = document.createElement("span");
            return II.className = "cm-snippetFieldPosition", II
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      RR = QI.d.mark({
        class: "cm-snippetField"
      });
    class sR {
      constructor(II, RI) {
        this.AX = II, this.active = RI, this.deco = QI.d.set(II.map((II => (II.from == II.to ? IR : RR).range(II.from, II.to))), !0)
      }
      map(II) {
        let RI = [];
        for (let sI of this.AX) {
          let WI = sI.map(II);
          if (!WI) return null;
          RI.push(WI)
        }
        return new sR(RI, this.active)
      }
      selectionInsideField(II) {
        return II.AX.every((II => this.AX.some((RI => RI.field == this.active && RI.from <= II.from && RI.to >= II.to))))
      }
    }
    const WR = WI.y.define({
        map: (II, RI) => II && II.map(RI)
      }),
      QR = WI.y.define(),
      TR = WI.A.define({
        create: () => null,
        update(II, RI) {
          for (let sI of RI.effects) {
            if (sI.is(WR)) return sI.value;
            if (sI.is(QR) && II) return new sR(II.AX, sI.value)
          }
          return II && RI.docChanged && (II = II.map(RI.changes)), II && RI.selection && !II.selectionInsideField(RI.selection) && (II = null), II
        },
        provide: II => QI.j.ws.from(II, (II => II ? II.deco : QI.d.none))
      });

    function eR(II, RI) {
      return WI.h.create(II.filter((II => II.field == RI)).map((II => WI.h.range(II.from, II.to))))
    }

    function gR(II) {
      let RI = hI.parse(II);
      return (II, sI, QI, TI) => {
        let {
          text: eI,
          AX: gI
        } = RI.instantiate(II.state, QI), {
          main: MI
        } = II.state.selection, OI = {
          changes: {
            from: QI,
            to: TI == MI.from ? MI.to : TI,
            insert: WI.E.of(eI)
          },
          scrollIntoView: !0,
          annotations: sI ? [zI.of(sI), WI.I.userEvent.of("input.complete")] : void 0
        };
        if (gI.length && (OI.selection = eR(gI, 0)), gI.some((II => II.field > 0))) {
          let RI = new sR(gI, 0),
            sI = OI.effects = [WR.of(RI)];
          void 0 === II.state.field(TR, !1) && sI.push(WI.y.appendConfig.of([TR, AR, zR, oI]))
        }
        II.dispatch(II.state.update(OI))
      }
    }

    function MR(II) {
      return RI => {
        let {
          state: sI,
          dispatch: WI
        } = RI, QI = sI.field(TR, !1);
        if (!QI || II < 0 && 0 == QI.active) return !1;
        let TI = QI.active + II,
          eI = II > 0 && !QI.AX.some((RI => RI.field == TI + II));
        return WI(sI.update({
          selection: eR(QI.AX, TI),
          effects: WR.of(eI ? null : new sR(QI.AX, TI)),
          scrollIntoView: !0
        })), !0
      }
    }
    const OR = [{
        key: "Tab",
        run: MR(1),
        shift: MR(-1)
      }, {
        key: "Escape",
        run: II => {
          let {
            state: RI,
            dispatch: sI
          } = II;
          return !!RI.field(TR, !1) && (sI(RI.update({
            effects: WR.of(null)
          })), !0)
        }
      }],
      lR = WI.m.define({
        combine: II => II.length ? II[0] : OR
      }),
      AR = WI.r.highest(QI.H.compute([lR], (II => II.facet(lR))));

    function cR(II, RI) {
      return {
        ...RI,
        apply: gR(II)
      }
    }
    const zR = QI.j.domEventHandlers({
      mousedown(II, RI) {
        let sI, WI = RI.state.field(TR, !1);
        if (!WI || null == (sI = RI.posAtCoords({
            x: II.clientX,
            y: II.clientY
          }))) return !1;
        let QI = WI.AX.find((II => II.from <= sI && II.to >= sI));
        return !(!QI || QI.field == WI.active) && (RI.dispatch({
          selection: eR(WI.AX, QI.field),
          effects: WR.of(WI.AX.some((II => II.field > QI.field)) ? new sR(WI.AX, QI.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const JR = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      qR = WI.y.define({
        map(II, RI) {
          let sI = RI.mapPos(II, -1, WI.p.TrackAfter);
          return null == sI ? void 0 : sI
        }
      }),
      XR = new class extends WI.x {};
    XR.startSide = 1, XR.endSide = -1;
    const wR = WI.A.define({
      create: () => WI.v.empty,
      update(II, RI) {
        if (II = II.map(RI.changes), RI.selection) {
          let sI = RI.state.doc.lineAt(RI.selection.main.head);
          II = II.update({
            filter: II => II >= sI.from && II <= sI.to
          })
        }
        for (let sI of RI.effects) sI.is(qR) && (II = II.update({
          add: [XR.range(sI.value, sI.value + 1)]
        }));
        return II
      }
    });

    function ER() {
      return [HR, wR]
    }
    const kR = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function bR(II) {
      for (let RI = 0; RI < 16; RI += 2)
        if (kR.charCodeAt(RI) == II) return kR.charAt(RI + 1);
      return (0, WI.ab)(II < 128 ? II : II + 1)
    }

    function xR(II, RI) {
      return II.languageDataAt("closeBrackets", RI)[0] || JR
    }
    const SR = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      HR = QI.j.inputHandler.of(((II, RI, sI, QI) => {
        if ((SR ? II.composing : II.compositionStarted) || II.state.readOnly) return !1;
        let TI = II.state.selection.main;
        if (QI.length > 2 || 2 == QI.length && 1 == (0, WI.O)((0, WI.K)(QI, 0)) || RI != TI.from || sI != TI.to) return !1;
        let eI = function(II, RI) {
          let sI = xR(II, II.selection.main.head),
            QI = sI.brackets || JR.brackets;
          for (let TI of QI) {
            let eI = bR((0, WI.K)(TI, 0));
            if (RI == TI) return eI == TI ? jR(II, TI, QI.indexOf(TI + TI + TI) > -1, sI) : rR(II, TI, eI, sI.before || JR.before);
            if (RI == eI && vR(II, II.selection.main.from)) return dR(II, TI, eI)
          }
          return null
        }(II.state, QI);
        return !!eI && (II.dispatch(eI), !0)
      })),
      pR = [{
        key: "Backspace",
        run: II => {
          let {
            state: RI,
            dispatch: sI
          } = II;
          if (RI.readOnly) return !1;
          let QI = xR(RI, RI.selection.main.head).brackets || JR.brackets,
            TI = null,
            eI = RI.changeByRange((II => {
              if (II.empty) {
                let sI = function(II, RI) {
                  let sI = II.sliceString(RI - 2, RI);
                  return (0, WI.O)((0, WI.K)(sI, 0)) == sI.length ? sI : sI.slice(1)
                }(RI.doc, II.head);
                for (let TI of QI)
                  if (TI == sI && KR(RI.doc, II.head) == bR((0, WI.K)(TI, 0))) return {
                    changes: {
                      from: II.head - TI.length,
                      to: II.head + TI.length
                    },
                    range: WI.h.cursor(II.head - TI.length)
                  }
              }
              return {
                range: TI = II
              }
            }));
          return TI || sI(RI.update(eI, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !TI
        }
      }];

    function vR(II, RI) {
      let sI = !1;
      return II.field(wR).between(0, II.doc.length, (II => {
        II == RI && (sI = !0)
      })), sI
    }

    function KR(II, RI) {
      let sI = II.sliceString(RI, RI + 2);
      return sI.slice(0, (0, WI.O)((0, WI.K)(sI, 0)))
    }

    function rR(II, RI, sI, QI) {
      let TI = null,
        eI = II.changeByRange((eI => {
          if (!eI.empty) return {
            changes: [{
              insert: RI,
              from: eI.from
            }, {
              insert: sI,
              from: eI.to
            }],
            effects: qR.of(eI.to + RI.length),
            range: WI.h.range(eI.anchor + RI.length, eI.head + RI.length)
          };
          let gI = KR(II.doc, eI.head);
          return !gI || /\s/.test(gI) || QI.indexOf(gI) > -1 ? {
            changes: {
              insert: RI + sI,
              from: eI.head
            },
            effects: qR.of(eI.head + RI.length),
            range: WI.h.cursor(eI.head + RI.length)
          } : {
            range: TI = eI
          }
        }));
      return TI ? null : II.update(eI, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function dR(II, RI, sI) {
      let QI = null,
        TI = II.changeByRange((RI => RI.empty && KR(II.doc, RI.head) == sI ? {
          changes: {
            from: RI.head,
            to: RI.head + sI.length,
            insert: sI
          },
          range: WI.h.cursor(RI.head + sI.length)
        } : QI = {
          range: RI
        }));
      return QI ? null : II.update(TI, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function jR(II, RI, sI, QI) {
      let eI = QI.stringPrefixes || JR.stringPrefixes,
        gI = null,
        MI = II.changeByRange((QI => {
          if (!QI.empty) return {
            changes: [{
              insert: RI,
              from: QI.from
            }, {
              insert: RI,
              from: QI.to
            }],
            effects: qR.of(QI.to + RI.length),
            range: WI.h.range(QI.anchor + RI.length, QI.head + RI.length)
          };
          let MI, OI = QI.head,
            lI = KR(II.doc, OI);
          if (lI == RI) {
            if (nR(II, OI)) return {
              changes: {
                insert: RI + RI,
                from: OI
              },
              effects: qR.of(OI + RI.length),
              range: WI.h.cursor(OI + RI.length)
            };
            if (vR(II, OI)) {
              let QI = sI && II.sliceDoc(OI, OI + 3 * RI.length) == RI + RI + RI ? RI + RI + RI : RI;
              return {
                changes: {
                  from: OI,
                  to: OI + QI.length,
                  insert: QI
                },
                range: WI.h.cursor(OI + QI.length)
              }
            }
          } else {
            if (sI && II.sliceDoc(OI - 2 * RI.length, OI) == RI + RI && (MI = ZR(II, OI - 2 * RI.length, eI)) > -1 && nR(II, MI)) return {
              changes: {
                insert: RI + RI + RI + RI,
                from: OI
              },
              effects: qR.of(OI + RI.length),
              range: WI.h.cursor(OI + RI.length)
            };
            if (II.charCategorizer(OI)(lI) != WI.d.Word && ZR(II, OI, eI) > -1 && ! function(II, RI, sI, WI) {
                let QI = (0, TI.ib)(II).resolveInner(RI, -1),
                  eI = WI.reduce(((II, RI) => Math.max(II, RI.length)), 0);
                for (let TI = 0; TI < 5; TI++) {
                  let TI = II.sliceDoc(QI.from, Math.min(QI.to, QI.from + sI.length + eI)),
                    gI = TI.indexOf(sI);
                  if (!gI || gI > -1 && WI.indexOf(TI.slice(0, gI)) > -1) {
                    let RI = QI.firstChild;
                    for (; RI && RI.from == QI.from && RI.to - RI.from > sI.length + gI;) {
                      if (II.sliceDoc(RI.to - sI.length, RI.to) == sI) return !1;
                      RI = RI.firstChild
                    }
                    return !0
                  }
                  let MI = QI.to == RI && QI.parent;
                  if (!MI) break;
                  QI = MI
                }
                return !1
              }(II, OI, RI, eI)) return {
              changes: {
                insert: RI + RI,
                from: OI
              },
              effects: qR.of(OI + RI.length),
              range: WI.h.cursor(OI + RI.length)
            }
          }
          return {
            range: gI = QI
          }
        }));
      return gI ? null : II.update(MI, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function nR(II, RI) {
      let sI = (0, TI.ib)(II).resolveInner(RI + 1);
      return sI.parent && sI.from == RI
    }

    function ZR(II, RI, sI) {
      let QI = II.charCategorizer(RI);
      if (QI(II.sliceDoc(RI - 1, RI)) != WI.d.Word) return RI;
      for (let TI of sI) {
        let sI = RI - TI.length;
        if (II.sliceDoc(sI, RI) == TI && QI(II.sliceDoc(sI - 1, sI)) != WI.d.Word) return sI
      }
      return -1
    }

    function LR() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [aI, BI, xI.of(II), uI, FR, oI]
    }
    const CR = [{
        key: "Ctrl-Space",
        run: UI
      }, {
        mac: "Alt-`",
        run: UI
      }, {
        mac: "Alt-i",
        run: UI
      }, {
        key: "Escape",
        run: II => {
          let RI = II.state.field(BI, !1);
          return !(!RI || !RI.active.some((II => 0 != II.state))) && (II.dispatch({
            effects: EI.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: YI(!0)
      }, {
        key: "ArrowUp",
        run: YI(!1)
      }, {
        key: "PageDown",
        run: YI(!0, "page")
      }, {
        key: "PageUp",
        run: YI(!1, "page")
      }, {
        key: "Enter",
        run: II => {
          let RI = II.state.field(BI, !1);
          return !(II.state.readOnly || !RI || !RI.open || RI.open.selected < 0 || RI.open.disabled || Date.now() - RI.open.timestamp < II.state.facet(xI).interactionDelay) && tI(II, RI.open.options[RI.open.selected])
        }
      }],
      FR = WI.r.highest(QI.H.computeN([xI], (II => II.facet(xI).defaultKeymap ? [CR] : [])))
  },
  56189: (II, RI, sI) => {
    sI.d(RI, {
      d: () => OI,
      f: () => cI,
      h: () => lI,
      i: () => AI
    });
    var WI = sI(56066);
    class QI {
      constructor(II, RI, sI, WI) {
        this.origin = II, this.changes = RI, this.effects = sI, this.clientID = WI
      }
    }
    class TI {
      constructor(II, RI) {
        this.version = II, this.unconfirmed = RI
      }
    }
    const eI = WI.m.define({
        combine(II) {
          let RI = (0, WI.S)(II, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: II => II
          });
          return null == RI.clientID && (RI.clientID = II.length && II[0].generatedID || ""), RI
        }
      }),
      gI = WI.b.define(),
      MI = WI.A.define({
        create: II => new TI(II.facet(eI).startVersion, []),
        update(II, RI) {
          let sI = RI.annotation(gI);
          if (sI) return sI;
          let {
            sharedEffects: WI,
            clientID: MI
          } = RI.startState.facet(eI), OI = WI(RI);
          return OI.length || !RI.changes.empty ? new TI(II.version, II.unconfirmed.concat(new QI(RI, RI.changes, OI, MI))) : II
        }
      });

    function OI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [MI, eI.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, II))]
    }

    function lI(II, RI) {
      let {
        version: sI,
        unconfirmed: OI
      } = II.field(MI), {
        clientID: lI
      } = II.facet(eI);
      sI += RI.length;
      let AI = [],
        cI = null,
        zI = 0;
      for (let QI of RI) {
        let II = zI < OI.length ? OI[zI] : null;
        II && II.clientID == QI.clientID ? (cI && (cI = cI.map(II.changes, !0)), AI = WI.y.mapEffects(AI, QI.changes), zI++) : (AI = WI.y.mapEffects(AI, QI.changes), QI.effects && (AI = AI.concat(QI.effects)), cI = cI ? cI.compose(QI.changes) : QI.changes)
      }
      if (zI && (OI = OI.slice(zI)), OI.length && (cI && (OI = OI.map((II => {
          let RI = II.changes.map(cI);
          return cI = cI.map(II.changes, !0), new QI(II.origin, RI, WI.y.mapEffects(II.effects, cI), lI)
        }))), AI.length)) {
        let II = OI.reduce(((II, RI) => II.compose(RI.changes)), WI.ChangeSet.empty(OI[0].changes.length));
        AI = WI.y.mapEffects(AI, II)
      }
      return cI ? II.update({
        changes: cI,
        effects: AI,
        annotations: [WI.I.addToHistory.of(!1), WI.I.remote.of(!0), gI.of(new TI(sI, OI))],
        filter: !1
      }) : II.update({
        annotations: [gI.of(new TI(sI, OI))]
      })
    }

    function AI(II) {
      return II.field(MI).unconfirmed
    }

    function cI(II) {
      return II.field(MI).version
    }
  },
  56095: (II, RI, sI) => {
    sI.d(RI, {
      d: () => qR
    });
    var WI = sI(56082);
    class QI {
      constructor(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        let OI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          lI = arguments.length > 10 ? arguments[10] : void 0;
        this.p = II, this.stack = RI, this.state = sI, this.reducePos = WI, this.pos = QI, this.score = TI, this.buffer = eI, this.bufferBase = gI, this.curContext = MI, this.lookAhead = OI, this.parent = lI
      }
      toString() {
        return `[${this.stack.filter(((II,RI)=>RI%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          WI = II.parser.context;
        return new QI(II, [], RI, sI, sI, 0, [], 0, WI ? new TI(WI, WI.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(II, RI) {
        this.stack.push(this.state, RI, this.bufferBase + this.buffer.length), this.state = II
      }
      reduce(II) {
        var RI;
        let sI = II >> 19,
          WI = 65535 & II,
          {
            parser: QI
          } = this.p,
          TI = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          eI = QI.dynamicPrecedence(WI);
        if (eI && (this.score += eI), 0 == sI) return this.pushState(QI.getGoto(this.state, WI, !0), this.reducePos), WI < QI.minRepeatTerm && this.storeNode(WI, this.reducePos, this.reducePos, TI ? 8 : 4, !0), void this.reduceContext(WI, this.reducePos);
        let gI = this.stack.length - 3 * (sI - 1) - (262144 & II ? 6 : 0),
          MI = gI ? this.stack[gI - 2] : this.p.AX[0].from,
          OI = this.reducePos - MI;
        OI >= 2e3 && !(null === (RI = this.p.parser.nodeSet.types[WI]) || void 0 === RI ? void 0 : RI.isAnonymous) && (MI == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = OI) : this.p.lastBigReductionSize < OI && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = MI, this.p.lastBigReductionSize = OI));
        let lI = gI ? this.stack[gI - 1] : 0,
          AI = this.bufferBase + this.buffer.length - lI;
        if (WI < QI.minRepeatTerm || 131072 & II) {
          let II = QI.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(WI, MI, II, AI + 4, !0)
        }
        if (262144 & II) this.state = this.stack[gI];
        else {
          let II = this.stack[gI - 3];
          this.state = QI.getGoto(II, WI, !0)
        }
        for (; this.stack.length > gI;) this.stack.pop();
        this.reduceContext(WI, MI)
      }
      storeNode(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == II && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let II = this,
            WI = this.buffer.length;
          if (0 == WI && II.parent && (WI = II.bufferBase - II.parent.bufferBase, II = II.parent), WI > 0 && 0 == II.buffer[WI - 4] && II.buffer[WI - 1] > -1) {
            if (RI == sI) return;
            if (II.buffer[WI - 2] >= RI) return void(II.buffer[WI - 2] = sI)
          }
        }
        if (QI && this.pos != sI) {
          let QI = this.buffer.length;
          if (QI > 0 && (0 != this.buffer[QI - 4] || this.buffer[QI - 1] < 0)) {
            let II = !1;
            for (let RI = QI; RI > 0 && this.buffer[RI - 2] > sI; RI -= 4)
              if (this.buffer[RI - 1] >= 0) {
                II = !0;
                break
              } if (II)
              for (; QI > 0 && this.buffer[QI - 2] > sI;) this.buffer[QI] = this.buffer[QI - 4], this.buffer[QI + 1] = this.buffer[QI - 3], this.buffer[QI + 2] = this.buffer[QI - 2], this.buffer[QI + 3] = this.buffer[QI - 1], QI -= 4, WI > 4 && (WI -= 4)
          }
          this.buffer[QI] = II, this.buffer[QI + 1] = RI, this.buffer[QI + 2] = sI, this.buffer[QI + 3] = WI
        } else this.buffer.push(II, RI, sI, WI)
      }
      shift(II, RI, sI, WI) {
        if (131072 & II) this.pushState(65535 & II, this.pos);
        else if (0 == (262144 & II)) {
          let QI = II,
            {
              parser: TI
            } = this.p;
          this.pos = WI;
          let eI = TI.stateFlag(QI, 1);
          !eI && (WI > sI || RI <= TI.maxNode) && (this.reducePos = WI), this.pushState(QI, eI ? sI : Math.min(sI, this.reducePos)), this.shiftContext(RI, sI), RI <= TI.maxNode && this.buffer.push(RI, sI, WI, 4)
        } else this.pos = WI, this.shiftContext(RI, sI), RI <= this.p.parser.maxNode && this.buffer.push(RI, sI, WI, 4)
      }
      apply(II, RI, sI, WI) {
        65536 & II ? this.reduce(II) : this.shift(II, RI, sI, WI)
      }
      useNode(II, RI) {
        let sI = this.p.reused.length - 1;
        (sI < 0 || this.p.reused[sI] != II) && (this.p.reused.push(II), sI++);
        let WI = this.pos;
        this.reducePos = this.pos = WI + II.length, this.pushState(RI, WI), this.buffer.push(sI, WI, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, II, this, this.p.stream.reset(this.pos - II.length)))
      }
      split() {
        let II = this,
          RI = II.buffer.length;
        for (; RI > 0 && II.buffer[RI - 2] > II.reducePos;) RI -= 4;
        let sI = II.buffer.slice(RI),
          WI = II.bufferBase + RI;
        for (; II && WI == II.bufferBase;) II = II.parent;
        return new QI(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, sI, WI, this.curContext, this.lookAhead, II)
      }
      recoverByDelete(II, RI) {
        let sI = II <= this.p.parser.maxNode;
        sI && this.storeNode(II, this.pos, RI, 4), this.storeNode(0, this.pos, RI, sI ? 8 : 4), this.pos = this.reducePos = RI, this.score -= 190
      }
      canShift(II) {
        for (let RI = new eI(this);;) {
          let sI = this.p.parser.stateSlot(RI.state, 4) || this.p.parser.hasAction(RI.state, II);
          if (0 == sI) return !1;
          if (0 == (65536 & sI)) return !0;
          RI.reduce(sI)
        }
      }
      recoverByInsert(II) {
        if (this.stack.length >= 300) return [];
        let RI = this.p.parser.nextStates(this.state);
        if (RI.length > 8 || this.stack.length >= 120) {
          let sI = [];
          for (let WI, QI = 0; QI < RI.length; QI += 2)(WI = RI[QI + 1]) != this.state && this.p.parser.hasAction(WI, II) && sI.push(RI[QI], WI);
          if (this.stack.length < 120)
            for (let II = 0; sI.length < 8 && II < RI.length; II += 2) {
              let WI = RI[II + 1];
              sI.some(((II, RI) => 1 & RI && II == WI)) || sI.push(RI[II], WI)
            }
          RI = sI
        }
        let sI = [];
        for (let WI = 0; WI < RI.length && sI.length < 4; WI += 2) {
          let II = RI[WI + 1];
          if (II == this.state) continue;
          let QI = this.split();
          QI.pushState(II, this.pos), QI.storeNode(0, QI.pos, QI.pos, 4, !0), QI.shiftContext(RI[WI], this.pos), QI.reducePos = this.pos, QI.score -= 200, sI.push(QI)
        }
        return sI
      }
      forceReduce() {
        let {
          parser: II
        } = this.p, RI = II.stateSlot(this.state, 5);
        if (0 == (65536 & RI)) return !1;
        if (!II.validAction(this.state, RI)) {
          let sI = RI >> 19,
            WI = 65535 & RI,
            QI = this.stack.length - 3 * sI;
          if (QI < 0 || II.getGoto(this.stack[QI], WI, !1) < 0) {
            let II = this.findForcedReduction();
            if (null == II) return !1;
            RI = II
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(RI), !0
      }
      findForcedReduction() {
        let {
          parser: II
        } = this.p, RI = [], sI = (WI, QI) => {
          if (!RI.includes(WI)) return RI.push(WI), II.allActions(WI, (RI => {
            if (393216 & RI);
            else if (65536 & RI) {
              let sI = (RI >> 19) - QI;
              if (sI > 1) {
                let WI = 65535 & RI,
                  QI = this.stack.length - 3 * sI;
                if (QI >= 0 && II.getGoto(this.stack[QI], WI, !1) >= 0) return sI << 19 | 65536 | WI
              }
            } else {
              let II = sI(RI, QI + 1);
              if (null != II) return II
            }
          }))
        };
        return sI(this.state, 0)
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
        for (let RI = 0; RI < this.stack.length; RI += 3)
          if (this.stack[RI] != II.stack[RI]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(II) {
        return this.p.parser.dialect.flags[II]
      }
      shiftContext(II, RI) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, II, this, this.p.stream.reset(RI)))
      }
      reduceContext(II, RI) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, II, this, this.p.stream.reset(RI)))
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
          let RI = new TI(this.curContext.tracker, II);
          RI.hash != this.curContext.hash && this.emitContext(), this.curContext = RI
        }
      }
      setLookAhead(II) {
        return !(II <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = II, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class TI {
      constructor(II, RI) {
        this.tracker = II, this.context = RI, this.hash = II.strict ? II.hash(RI) : 0
      }
    }
    class eI {
      constructor(II) {
        this.start = II, this.state = II.state, this.stack = II.stack, this.base = this.stack.length
      }
      reduce(II) {
        let RI = 65535 & II,
          sI = II >> 19;
        0 == sI ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (sI - 1);
        let WI = this.start.p.parser.getGoto(this.stack[this.base - 3], RI, !0);
        this.state = WI
      }
    }
    class gI {
      constructor(II, RI, sI) {
        this.stack = II, this.pos = RI, this.index = sI, this.buffer = II.buffer, 0 == this.index && this.maybeNext()
      }
      static create(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.bufferBase + II.buffer.length;
        return new gI(II, RI, RI - II.bufferBase)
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

    function MI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof II) return II;
      let sI = null;
      for (let WI = 0, QI = 0; WI < II.length;) {
        let TI = 0;
        for (;;) {
          let RI = II.charCodeAt(WI++),
            sI = !1;
          if (126 == RI) {
            TI = 65535;
            break
          }
          RI >= 92 && RI--, RI >= 34 && RI--;
          let QI = RI - 32;
          if (QI >= 46 && (QI -= 46, sI = !0), TI += QI, sI) break;
          TI *= 46
        }
        sI ? sI[QI++] = TI : sI = new RI(TI)
      }
      return sI
    }
    class OI {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const lI = new OI;
    class AI {
      constructor(II, RI) {
        this.input = II, this.AX = RI, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = lI, this.rangeIndex = 0, this.pos = this.chunkPos = RI[0].from, this.range = RI[0], this.end = RI[RI.length - 1].to, this.readNext()
      }
      resolveOffset(II, RI) {
        let sI = this.range,
          WI = this.rangeIndex,
          QI = this.pos + II;
        for (; QI < sI.from;) {
          if (!WI) return null;
          let II = this.AX[--WI];
          QI -= sI.from - II.to, sI = II
        }
        for (; RI < 0 ? QI > sI.to : QI >= sI.to;) {
          if (WI == this.AX.length - 1) return null;
          let II = this.AX[++WI];
          QI += II.from - sI.to, sI = II
        }
        return QI
      }
      clipPos(II) {
        if (II >= this.range.from && II < this.range.to) return II;
        for (let RI of this.AX)
          if (RI.to > II) return Math.max(II, RI.from);
        return this.end
      }
      peek(II) {
        let RI, sI, WI = this.chunkOff + II;
        if (WI >= 0 && WI < this.chunk.length) RI = this.pos + II, sI = this.chunk.charCodeAt(WI);
        else {
          let WI = this.resolveOffset(II, 1);
          if (null == WI) return -1;
          if (RI = WI, RI >= this.chunk2Pos && RI < this.chunk2Pos + this.chunk2.length) sI = this.chunk2.charCodeAt(RI - this.chunk2Pos);
          else {
            let II = this.rangeIndex,
              WI = this.range;
            for (; WI.to <= RI;) WI = this.AX[++II];
            this.chunk2 = this.input.chunk(this.chunk2Pos = RI), RI + this.chunk2.length > WI.to && (this.chunk2 = this.chunk2.slice(0, WI.to - RI)), sI = this.chunk2.charCodeAt(0)
          }
        }
        return RI >= this.token.lookAhead && (this.token.lookAhead = RI + 1), sI
      }
      acceptToken(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = RI ? this.resolveOffset(RI, -1) : this.pos;
        if (null == sI || sI < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = II, this.token.end = sI
      }
      acceptTokenTo(II, RI) {
        this.token.value = II, this.token.end = RI
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: II,
            chunkPos: RI
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = II, this.chunk2Pos = RI, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let II = this.input.chunk(this.pos),
            RI = this.pos + II.length;
          this.chunk = RI > this.range.to ? II.slice(0, this.range.to - this.pos) : II, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += II; this.pos + II >= this.range.to;) {
          if (this.rangeIndex == this.AX.length - 1) return this.setDone();
          II -= this.range.to - this.pos, this.range = this.AX[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += II, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.AX[this.rangeIndex = this.AX.length - 1], this.chunk = "", this.next = -1
      }
      reset(II, RI) {
        if (RI ? (this.token = RI, RI.start = II, RI.lookAhead = II + 1, RI.value = RI.extended = -1) : this.token = lI, this.pos != II) {
          if (this.pos = II, II == this.end) return this.setDone(), this;
          for (; II < this.range.from;) this.range = this.AX[--this.rangeIndex];
          for (; II >= this.range.to;) this.range = this.AX[++this.rangeIndex];
          II >= this.chunkPos && II < this.chunkPos + this.chunk.length ? this.chunkOff = II - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(II, RI) {
        if (II >= this.chunkPos && RI <= this.chunkPos + this.chunk.length) return this.chunk.slice(II - this.chunkPos, RI - this.chunkPos);
        if (II >= this.chunk2Pos && RI <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(II - this.chunk2Pos, RI - this.chunk2Pos);
        if (II >= this.range.from && RI <= this.range.to) return this.input.read(II, RI);
        let sI = "";
        for (let WI of this.AX) {
          if (WI.from >= RI) break;
          WI.to > II && (sI += this.input.read(Math.max(WI.from, II), Math.min(WI.to, RI)))
        }
        return sI
      }
    }
    class cI {
      constructor(II, RI) {
        this.data = II, this.id = RI
      }
      token(II, RI) {
        let {
          parser: sI
        } = RI.p;
        qI(this.data, II, RI, this.id, sI.data, sI.tokenPrecTable)
      }
    }
    cI.prototype.contextual = cI.prototype.fallback = cI.prototype.extend = !1;
    class zI {
      constructor(II, RI, sI) {
        this.precTable = RI, this.elseToken = sI, this.data = "string" == typeof II ? MI(II) : II
      }
      token(II, RI) {
        let sI = II.pos,
          WI = 0;
        for (;;) {
          let sI = II.next < 0,
            QI = II.resolveOffset(1, 1);
          if (qI(this.data, II, RI, 0, this.data, this.precTable), II.token.value > -1) break;
          if (null == this.elseToken) return;
          if (sI || WI++, null == QI) break;
          II.reset(QI, II.token)
        }
        WI && (II.reset(sI, II.token), II.acceptToken(this.elseToken, WI))
      }
    }
    zI.prototype.contextual = cI.prototype.fallback = cI.prototype.extend = !1;
    class JI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = II, this.contextual = !!RI.contextual, this.fallback = !!RI.fallback, this.extend = !!RI.extend
      }
    }

    function qI(II, RI, sI, WI, QI, TI) {
      let eI = 0,
        gI = 1 << WI,
        {
          dialect: MI
        } = sI.p.parser;
      II: for (; 0 != (gI & II[eI]);) {
        let sI = II[eI + 1];
        for (let AI = eI + 3; AI < sI; AI += 2)
          if ((II[AI + 1] & gI) > 0) {
            let sI = II[AI];
            if (MI.allows(sI) && (-1 == RI.token.value || RI.token.value == sI || wI(sI, RI.token.value, QI, TI))) {
              RI.acceptToken(sI);
              break
            }
          } let WI = RI.next,
          OI = 0,
          lI = II[eI + 2];
        if (!(RI.next < 0 && lI > OI && 65535 == II[sI + 3 * lI - 3])) {
          for (; OI < lI;) {
            let QI = OI + lI >> 1,
              TI = sI + QI + (QI << 1),
              gI = II[TI],
              MI = II[TI + 1] || 65536;
            if (WI < gI) lI = QI;
            else {
              if (!(WI >= MI)) {
                eI = II[TI + 2], RI.advance();
                continue II
              }
              OI = QI + 1
            }
          }
          break
        }
        eI = II[sI + 3 * lI - 1]
      }
    }

    function XI(II, RI, sI) {
      for (let WI, QI = RI; 65535 != (WI = II[QI]); QI++)
        if (WI == sI) return QI - RI;
      return -1
    }

    function wI(II, RI, sI, WI) {
      let QI = XI(sI, WI, RI);
      return QI < 0 || XI(sI, WI, II) < QI
    }
    const EI = "undefined" != typeof process && {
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
    let kI = null;

    function bI(II, RI, sI) {
      let QI = II.cursor(WI.d.IncludeAnonymous);
      for (QI.moveTo(RI);;)
        if (!(sI < 0 ? QI.childBefore(RI) : QI.childAfter(RI)))
          for (;;) {
            if ((sI < 0 ? QI.to < RI : QI.from > RI) && !QI.type.isError) return sI < 0 ? Math.max(0, Math.min(QI.to - 1, RI - 25)) : Math.min(II.length, Math.max(QI.from + 1, RI + 25));
            if (sI < 0 ? QI.prevSibling() : QI.nextSibling()) break;
            if (!QI.parent()) return sI < 0 ? 0 : II.length
          }
    }
    class xI {
      constructor(II, RI) {
        this.fragments = II, this.nodeSet = RI, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let II = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (II) {
          for (this.safeFrom = II.openStart ? bI(II.tree, II.from + II.offset, 1) - II.offset : II.from, this.safeTo = II.openEnd ? bI(II.tree, II.to + II.offset, -1) - II.offset : II.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(II.tree), this.start.push(-II.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(II) {
        if (II < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= II;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let RI = this.trees.length - 1;
          if (RI < 0) return this.nextFragment(), null;
          let sI = this.trees[RI],
            QI = this.index[RI];
          if (QI == sI.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let TI = sI.children[QI],
            eI = this.start[RI] + sI.positions[QI];
          if (eI > II) return this.nextStart = eI, null;
          if (TI instanceof WI.y) {
            if (eI == II) {
              if (eI < this.safeFrom) return null;
              let II = eI + TI.length;
              if (II <= this.safeTo) {
                let RI = TI.prop(WI.g.lookAhead);
                if (!RI || II + RI < this.fragment.to) return TI
              }
            }
            this.index[RI]++, eI + TI.length >= Math.max(this.safeFrom, II) && (this.trees.push(TI), this.start.push(eI), this.index.push(0))
          } else this.index[RI]++, this.nextStart = eI + TI.length
        }
      }
    }
    class SI {
      constructor(II, RI) {
        this.stream = RI, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = II.tokenizers.map((II => new OI))
      }
      getActions(II) {
        let RI = 0,
          sI = null,
          {
            parser: WI
          } = II.p,
          {
            tokenizers: QI
          } = WI,
          TI = WI.stateSlot(II.state, 3),
          eI = II.curContext ? II.curContext.hash : 0,
          gI = 0;
        for (let MI = 0; MI < QI.length; MI++) {
          if (0 == (1 << MI & TI)) continue;
          let WI = QI[MI],
            OI = this.tokens[MI];
          if ((!sI || WI.fallback) && ((WI.contextual || OI.start != II.pos || OI.mask != TI || OI.context != eI) && (this.updateCachedToken(OI, WI, II), OI.mask = TI, OI.context = eI), OI.lookAhead > OI.end + 25 && (gI = Math.max(OI.lookAhead, gI)), 0 != OI.value)) {
            let QI = RI;
            if (OI.extended > -1 && (RI = this.addActions(II, OI.extended, OI.end, RI)), RI = this.addActions(II, OI.value, OI.end, RI), !WI.extend && (sI = OI, RI > QI)) break
          }
        }
        for (; this.actions.length > RI;) this.actions.pop();
        return gI && II.setLookAhead(gI), sI || II.pos != this.stream.end || (sI = new OI, sI.value = II.p.parser.eofTerm, sI.start = sI.end = II.pos, RI = this.addActions(II, sI.value, sI.end, RI)), this.mainToken = sI, this.actions
      }
      getMainToken(II) {
        if (this.mainToken) return this.mainToken;
        let RI = new OI,
          {
            pos: sI,
            p: WI
          } = II;
        return RI.start = sI, RI.end = Math.min(sI + 1, WI.stream.end), RI.value = sI == WI.stream.end ? WI.parser.eofTerm : 0, RI
      }
      updateCachedToken(II, RI, sI) {
        let WI = this.stream.clipPos(sI.pos);
        if (RI.token(this.stream.reset(WI, II), sI), II.value > -1) {
          let {
            parser: RI
          } = sI.p;
          for (let WI = 0; WI < RI.specialized.length; WI++)
            if (RI.specialized[WI] == II.value) {
              let QI = RI.specializers[WI](this.stream.read(II.start, II.end), sI);
              if (QI >= 0 && sI.p.parser.dialect.allows(QI >> 1)) {
                0 == (1 & QI) ? II.value = QI >> 1 : II.extended = QI >> 1;
                break
              }
            }
        } else II.value = 0, II.end = this.stream.clipPos(WI + 1)
      }
      putAction(II, RI, sI, WI) {
        for (let QI = 0; QI < WI; QI += 3)
          if (this.actions[QI] == II) return WI;
        return this.actions[WI++] = II, this.actions[WI++] = RI, this.actions[WI++] = sI, WI
      }
      addActions(II, RI, sI, WI) {
        let {
          state: QI
        } = II, {
          parser: TI
        } = II.p, {
          data: eI
        } = TI;
        for (let gI = 0; gI < 2; gI++)
          for (let II = TI.stateSlot(QI, gI ? 2 : 1);; II += 3) {
            if (65535 == eI[II]) {
              if (1 != eI[II + 1]) {
                0 == WI && 2 == eI[II + 1] && (WI = this.putAction(dI(eI, II + 2), RI, sI, WI));
                break
              }
              II = dI(eI, II + 2)
            }
            eI[II] == RI && (WI = this.putAction(dI(eI, II + 1), RI, sI, WI))
          }
        return WI
      }
    }
    class HI {
      constructor(II, RI, sI, WI) {
        this.parser = II, this.input = RI, this.AX = WI, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new AI(RI, WI), this.tokens = new SI(II, this.stream), this.topTerm = II.top[1];
        let {
          from: TI
        } = WI[0];
        this.stacks = [QI.start(this, II.top[0], TI)], this.fragments = sI.length && this.stream.end - TI > 4 * II.bufferLength ? new xI(sI, II.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let II, RI, sI = this.stacks,
          WI = this.minStackPos,
          QI = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == sI.length) {
          let [II] = sI;
          for (; II.forceReduce() && II.stack.length && II.stack[II.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let TI = 0; TI < sI.length; TI++) {
          let eI = sI[TI];
          for (;;) {
            if (this.tokens.mainToken = null, eI.pos > WI) QI.push(eI);
            else {
              if (this.advanceStack(eI, QI, sI)) continue;
              {
                II || (II = [], RI = []), II.push(eI);
                let sI = this.tokens.getMainToken(eI);
                RI.push(sI.value, sI.end)
              }
            }
            break
          }
        }
        if (!QI.length) {
          let RI = II && function(II) {
            let RI = null;
            for (let sI of II) {
              let II = sI.p.stoppedAt;
              (sI.pos == sI.p.stream.end || null != II && sI.pos > II) && sI.p.parser.stateFlag(sI.state, 2) && (!RI || RI.score < sI.score) && (RI = sI)
            }
            return RI
          }(II);
          if (RI) return EI && console.log("Finish with " + this.stackID(RI)), this.stackToTree(RI);
          if (this.parser.strict) throw EI && II && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + WI);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && II) {
          let sI = null != this.stoppedAt && II[0].pos > this.stoppedAt ? II[0] : this.runRecovery(II, RI, QI);
          if (sI) return EI && console.log("Force-finish " + this.stackID(sI)), this.stackToTree(sI.forceAll())
        }
        if (this.recovering) {
          let II = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (QI.length > II)
            for (QI.sort(((II, RI) => RI.score - II.score)); QI.length > II;) QI.pop();
          QI.some((II => II.reducePos > WI)) && this.recovering--
        } else if (QI.length > 1) {
          II: for (let II = 0; II < QI.length - 1; II++) {
            let RI = QI[II];
            for (let sI = II + 1; sI < QI.length; sI++) {
              let WI = QI[sI];
              if (RI.sameState(WI) || RI.buffer.length > 500 && WI.buffer.length > 500) {
                if (!((RI.score - WI.score || RI.buffer.length - WI.buffer.length) > 0)) {
                  QI.splice(II--, 1);
                  continue II
                }
                QI.splice(sI--, 1)
              }
            }
          }
          QI.length > 12 && (QI.sort(((II, RI) => RI.score - II.score)), QI.splice(12, QI.length - 12))
        }
        this.minStackPos = QI[0].pos;
        for (let TI = 1; TI < QI.length; TI++) QI[TI].pos < this.minStackPos && (this.minStackPos = QI[TI].pos);
        return null
      }
      stopAt(II) {
        if (null != this.stoppedAt && this.stoppedAt < II) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = II
      }
      advanceStack(II, RI, sI) {
        let QI = II.pos,
          {
            parser: TI
          } = this,
          eI = EI ? this.stackID(II) + " -> " : "";
        if (null != this.stoppedAt && QI > this.stoppedAt) return II.forceReduce() ? II : null;
        if (this.fragments) {
          let RI = II.curContext && II.curContext.tracker.strict,
            sI = RI ? II.curContext.hash : 0;
          for (let gI = this.fragments.nodeAt(QI); gI;) {
            let QI = this.parser.nodeSet.types[gI.type.id] == gI.type ? TI.getGoto(II.state, gI.type.id) : -1;
            if (QI > -1 && gI.length && (!RI || (gI.prop(WI.g.contextHash) || 0) == sI)) return II.useNode(gI, QI), EI && console.log(eI + this.stackID(II) + ` (via reuse of ${TI.getName(gI.type.id)})`), !0;
            if (!(gI instanceof WI.y) || 0 == gI.children.length || gI.positions[0] > 0) break;
            let MI = gI.children[0];
            if (!(MI instanceof WI.y && 0 == gI.positions[0])) break;
            gI = MI
          }
        }
        let gI = TI.stateSlot(II.state, 4);
        if (gI > 0) return II.reduce(gI), EI && console.log(eI + this.stackID(II) + ` (via always-reduce ${TI.getName(65535&gI)})`), !0;
        if (II.stack.length >= 8400)
          for (; II.stack.length > 6e3 && II.forceReduce(););
        let MI = this.tokens.getActions(II);
        for (let WI = 0; WI < MI.length;) {
          let gI = MI[WI++],
            OI = MI[WI++],
            lI = MI[WI++],
            AI = WI == MI.length || !sI,
            cI = AI ? II : II.split(),
            zI = this.tokens.mainToken;
          if (cI.apply(gI, OI, zI ? zI.start : cI.pos, lI), EI && console.log(eI + this.stackID(cI) + ` (via ${0==(65536&gI)?"shift":`reduce of ${TI.getName(65535&gI)}`} for ${TI.getName(OI)} @ ${QI}${cI==II?"":", split"})`), AI) return !0;
          cI.pos > QI ? RI.push(cI) : sI.push(cI)
        }
        return !1
      }
      advanceFully(II, RI) {
        let sI = II.pos;
        for (;;) {
          if (!this.advanceStack(II, null, null)) return !1;
          if (II.pos > sI) return pI(II, RI), !0
        }
      }
      runRecovery(II, RI, sI) {
        let WI = null,
          QI = !1;
        for (let TI = 0; TI < II.length; TI++) {
          let eI = II[TI],
            gI = RI[TI << 1],
            MI = RI[1 + (TI << 1)],
            OI = EI ? this.stackID(eI) + " -> " : "";
          if (eI.deadEnd) {
            if (QI) continue;
            if (QI = !0, eI.restart(), EI && console.log(OI + this.stackID(eI) + " (restarted)"), this.advanceFully(eI, sI)) continue
          }
          let lI = eI.split(),
            AI = OI;
          for (let II = 0; II < 10 && lI.forceReduce(); II++) {
            if (EI && console.log(AI + this.stackID(lI) + " (via force-reduce)"), this.advanceFully(lI, sI)) break;
            EI && (AI = this.stackID(lI) + " -> ")
          }
          for (let II of eI.recoverByInsert(gI)) EI && console.log(OI + this.stackID(II) + " (via recover-insert)"), this.advanceFully(II, sI);
          this.stream.end > eI.pos ? (MI == eI.pos && (MI++, gI = 0), eI.recoverByDelete(gI, MI), EI && console.log(OI + this.stackID(eI) + ` (via recover-delete ${this.parser.getName(gI)})`), pI(eI, sI)) : (!WI || WI.score < lI.score) && (WI = lI)
        }
        return WI
      }
      stackToTree(II) {
        return II.close(), WI.y.build({
          buffer: gI.create(II),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.AX[0].from,
          length: II.pos - this.AX[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(II) {
        let RI = (kI || (kI = new WeakMap)).get(II);
        return RI || kI.set(II, RI = String.fromCodePoint(this.nextStackID++)), RI + II
      }
    }

    function pI(II, RI) {
      for (let sI = 0; sI < RI.length; sI++) {
        let WI = RI[sI];
        if (WI.pos == II.pos && WI.sameState(II)) return void(RI[sI].score < II.score && (RI[sI] = II))
      }
      RI.push(II)
    }
    class vI {
      constructor(II, RI, sI) {
        this.source = II, this.flags = RI, this.disabled = sI
      }
      allows(II) {
        return !this.disabled || 0 == this.disabled[II]
      }
    }
    const KI = II => II;
    class rI extends WI.t {
      constructor(II) {
        if (super(), this.wrappers = [], 14 != II.version) throw new RangeError(`Parser version (${II.version}) doesn't match runtime version (14)`);
        let RI = II.nodeNames.split(" ");
        this.minRepeatTerm = RI.length;
        for (let WI = 0; WI < II.repeatNodeCount; WI++) RI.push("");
        let sI = Object.keys(II.topRules).map((RI => II.topRules[RI][1])),
          QI = [];
        for (let WI = 0; WI < RI.length; WI++) QI.push([]);

        function TI(II, RI, sI) {
          QI[II].push([RI, RI.deserialize(String(sI))])
        }
        if (II.nodeProps)
          for (let gI of II.nodeProps) {
            let II = gI[0];
            "string" == typeof II && (II = WI.g[II]);
            for (let RI = 1; RI < gI.length;) {
              let sI = gI[RI++];
              if (sI >= 0) TI(sI, II, gI[RI++]);
              else {
                let WI = gI[RI + -sI];
                for (let QI = -sI; QI > 0; QI--) TI(gI[RI++], II, WI);
                RI++
              }
            }
          }
        this.nodeSet = new WI.j(RI.map(((RI, TI) => WI.m.define({
          name: TI >= this.minRepeatTerm ? void 0 : RI,
          id: TI,
          props: QI[TI],
          top: sI.indexOf(TI) > -1,
          error: 0 == TI,
          skipped: II.skippedNodes && II.skippedNodes.indexOf(TI) > -1
        })))), II.propSources && (this.nodeSet = this.nodeSet.extend(...II.propSources)), this.strict = !1, this.bufferLength = WI.c;
        let eI = MI(II.tokenData);
        this.context = II.context, this.specializerSpecs = II.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let WI = 0; WI < this.specializerSpecs.length; WI++) this.specialized[WI] = this.specializerSpecs[WI].term;
        this.specializers = this.specializerSpecs.map(jI), this.states = MI(II.states, Uint32Array), this.data = MI(II.stateData), this.goto = MI(II.goto), this.maxTerm = II.maxTerm, this.tokenizers = II.tokenizers.map((II => "number" == typeof II ? new cI(eI, II) : II)), this.topRules = II.topRules, this.dialects = II.dialects || {}, this.dynamicPrecedences = II.dynamicPrecedences || null, this.tokenPrecTable = II.tokenPrec, this.termNames = II.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(II, RI, sI) {
        let WI = new HI(this, II, RI, sI);
        for (let QI of this.wrappers) WI = QI(WI, II, RI, sI);
        return WI
      }
      getGoto(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = this.goto;
        if (RI >= WI[0]) return -1;
        for (let QI = WI[RI + 1];;) {
          let RI = WI[QI++],
            TI = 1 & RI,
            eI = WI[QI++];
          if (TI && sI) return eI;
          for (let sI = QI + (RI >> 1); QI < sI; QI++)
            if (WI[QI] == II) return eI;
          if (TI) return -1
        }
      }
      hasAction(II, RI) {
        let sI = this.data;
        for (let WI = 0; WI < 2; WI++)
          for (let QI, TI = this.stateSlot(II, WI ? 2 : 1);; TI += 3) {
            if (65535 == (QI = sI[TI])) {
              if (1 != sI[TI + 1]) {
                if (2 == sI[TI + 1]) return dI(sI, TI + 2);
                break
              }
              QI = sI[TI = dI(sI, TI + 2)]
            }
            if (QI == RI || 0 == QI) return dI(sI, TI + 1)
          }
        return 0
      }
      stateSlot(II, RI) {
        return this.states[6 * II + RI]
      }
      stateFlag(II, RI) {
        return (this.stateSlot(II, 0) & RI) > 0
      }
      validAction(II, RI) {
        return !!this.allActions(II, (II => II == RI || null))
      }
      allActions(II, RI) {
        let sI = this.stateSlot(II, 4),
          WI = sI ? RI(sI) : void 0;
        for (let QI = this.stateSlot(II, 1); null == WI; QI += 3) {
          if (65535 == this.data[QI]) {
            if (1 != this.data[QI + 1]) break;
            QI = dI(this.data, QI + 2)
          }
          WI = RI(dI(this.data, QI + 1))
        }
        return WI
      }
      nextStates(II) {
        let RI = [];
        for (let sI = this.stateSlot(II, 1);; sI += 3) {
          if (65535 == this.data[sI]) {
            if (1 != this.data[sI + 1]) break;
            sI = dI(this.data, sI + 2)
          }
          if (0 == (1 & this.data[sI + 2])) {
            let II = this.data[sI + 1];
            RI.some(((RI, sI) => 1 & sI && RI == II)) || RI.push(this.data[sI], II)
          }
        }
        return RI
      }
      configure(II) {
        let RI = Object.assign(Object.create(rI.prototype), this);
        if (II.props && (RI.nodeSet = this.nodeSet.extend(...II.props)), II.top) {
          let sI = this.topRules[II.top];
          if (!sI) throw new RangeError(`Invalid top rule name ${II.top}`);
          RI.top = sI
        }
        return II.tokenizers && (RI.tokenizers = this.tokenizers.map((RI => {
          let sI = II.tokenizers.find((II => II.from == RI));
          return sI ? sI.to : RI
        }))), II.specializers && (RI.specializers = this.specializers.slice(), RI.specializerSpecs = this.specializerSpecs.map(((sI, WI) => {
          let QI = II.specializers.find((II => II.from == sI.external));
          if (!QI) return sI;
          let TI = Object.assign(Object.assign({}, sI), {
            external: QI.to
          });
          return RI.specializers[WI] = jI(TI), TI
        }))), II.contextTracker && (RI.context = II.contextTracker), II.dialect && (RI.dialect = this.parseDialect(II.dialect)), null != II.strict && (RI.strict = II.strict), II.wrap && (RI.wrappers = RI.wrappers.concat(II.wrap)), null != II.bufferLength && (RI.bufferLength = II.bufferLength), RI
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
        let RI = this.dynamicPrecedences;
        return null == RI ? 0 : RI[II] || 0
      }
      parseDialect(II) {
        let RI = Object.keys(this.dialects),
          sI = RI.map((() => !1));
        if (II)
          for (let QI of II.split(" ")) {
            let II = RI.indexOf(QI);
            II >= 0 && (sI[II] = !0)
          }
        let WI = null;
        for (let QI = 0; QI < RI.length; QI++)
          if (!sI[QI])
            for (let II, sI = this.dialects[RI[QI]]; 65535 != (II = this.data[sI++]);)(WI || (WI = new Uint8Array(this.maxTerm + 1)))[II] = 1;
        return new vI(II, sI, WI)
      }
      static deserialize(II) {
        return new rI(II)
      }
    }

    function dI(II, RI) {
      return II[RI] | II[RI + 1] << 16
    }

    function jI(II) {
      if (II.external) {
        let RI = II.extend ? 1 : 0;
        return (sI, WI) => II.external(sI, WI) << 1 | RI
      }
      return II.get
    }
    var nI = sI(56086);
    const ZI = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      LI = new class {
        constructor(II) {
          this.start = II.start, this.shift = II.shift || KI, this.reduce = II.reduce || KI, this.reuse = II.reuse || KI, this.hash = II.hash || (() => 0), this.strict = !1 !== II.strict
        }
      }({
        start: !1,
        shift: (II, RI) => 5 == RI || 6 == RI || 320 == RI ? II : 321 == RI,
        strict: !1
      }),
      CI = new JI(((II, RI) => {
        let {
          next: sI
        } = II;
        (125 == sI || -1 == sI || RI.context) && II.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      FI = new JI(((II, RI) => {
        let sI, {
          next: WI
        } = II;
        ZI.indexOf(WI) > -1 || (47 != WI || 47 != (sI = II.peek(1)) && 42 != sI) && (125 == WI || 59 == WI || -1 == WI || RI.context || II.acceptToken(316))
      }), {
        contextual: !0
      }),
      iI = new JI(((II, RI) => {
        91 != II.next || RI.context || II.acceptToken(317)
      }), {
        contextual: !0
      }),
      mI = new JI(((II, RI) => {
        let {
          next: sI
        } = II;
        if (43 == sI || 45 == sI) {
          if (II.advance(), sI == II.next) {
            II.advance();
            let sI = !RI.context && RI.canShift(1);
            II.acceptToken(sI ? 1 : 2)
          }
        } else 63 == sI && 46 == II.peek(1) && (II.advance(), II.advance(), (II.next < 48 || II.next > 57) && II.acceptToken(3))
      }), {
        contextual: !0
      });

    function VI(II, RI) {
      return II >= 65 && II <= 90 || II >= 97 && II <= 122 || 95 == II || II >= 192 || !RI && II >= 48 && II <= 57
    }
    const DI = new JI(((II, RI) => {
        if (60 != II.next || !RI.dialectEnabled(0)) return;
        if (II.advance(), 47 == II.next) return;
        let sI = 0;
        for (; ZI.indexOf(II.next) > -1;) II.advance(), sI++;
        if (VI(II.next, !0)) {
          for (II.advance(), sI++; VI(II.next, !1);) II.advance(), sI++;
          for (; ZI.indexOf(II.next) > -1;) II.advance(), sI++;
          if (44 == II.next) return;
          for (let RI = 0;; RI++) {
            if (7 == RI) {
              if (!VI(II.next, !0)) return;
              break
            }
            if (II.next != "extends".charCodeAt(RI)) break;
            II.advance(), sI++
          }
        }
        II.acceptToken(4, -sI)
      })),
      BI = (0, nI.h)({
        "get set async static": nI.m.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": nI.m.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": nI.m.operatorKeyword,
        "let var const using function class extends": nI.m.definitionKeyword,
        "import export from": nI.m.moduleKeyword,
        "with debugger new": nI.m.keyword,
        TemplateString: nI.m.special(nI.m.string),
        super: nI.m.atom,
        BooleanLiteral: nI.m.bool,
        this: nI.m.self,
        null: nI.m.null,
        Star: nI.m.modifier,
        VariableName: nI.m.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": nI.m.function(nI.m.variableName),
        VariableDefinition: nI.m.definition(nI.m.variableName),
        Label: nI.m.labelName,
        PropertyName: nI.m.propertyName,
        PrivatePropertyName: nI.m.special(nI.m.propertyName),
        "CallExpression/MemberExpression/PropertyName": nI.m.function(nI.m.propertyName),
        "FunctionDeclaration/VariableDefinition": nI.m.function(nI.m.definition(nI.m.variableName)),
        "ClassDeclaration/VariableDefinition": nI.m.definition(nI.m.className),
        "NewExpression/VariableName": nI.m.className,
        PropertyDefinition: nI.m.definition(nI.m.propertyName),
        PrivatePropertyDefinition: nI.m.definition(nI.m.special(nI.m.propertyName)),
        UpdateOp: nI.m.updateOperator,
        "LineComment Hashbang": nI.m.lineComment,
        BlockComment: nI.m.blockComment,
        Number: nI.m.number,
        String: nI.m.string,
        Escape: nI.m.escape,
        ArithOp: nI.m.arithmeticOperator,
        LogicOp: nI.m.logicOperator,
        BitOp: nI.m.bitwiseOperator,
        CompareOp: nI.m.compareOperator,
        RegExp: nI.m.regexp,
        Equals: nI.m.definitionOperator,
        Arrow: nI.m.function(nI.m.punctuation),
        ": Spread": nI.m.punctuation,
        "( )": nI.m.paren,
        "[ ]": nI.m.squareBracket,
        "{ }": nI.m.brace,
        "InterpolationStart InterpolationEnd": nI.m.special(nI.m.brace),
        ".": nI.m.derefOperator,
        ", ;": nI.m.separator,
        "@": nI.m.meta,
        TypeName: nI.m.typeName,
        TypeDefinition: nI.m.definition(nI.m.typeName),
        "type enum interface implements namespace module declare": nI.m.definitionKeyword,
        "abstract global Privacy readonly override": nI.m.modifier,
        "is keyof unique infer asserts": nI.m.operatorKeyword,
        JSXAttributeValue: nI.m.attributeValue,
        JSXText: nI.m.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": nI.m.angleBracket,
        "JSXIdentifier JSXNameSpacedName": nI.m.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": nI.m.attributeName,
        "JSXBuiltin/JSXIdentifier": nI.m.standard(nI.m.tagName)
      }),
      tI = {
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
      fI = {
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
      YI = {
        __proto__: null,
        "<": 193
      },
      UI = rI.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: LI,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [BI],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [FI, iI, mI, DI, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, CI, new zI("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new zI("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: II => tI[II] || -1
        }, {
          term: 343,
          get: II => fI[II] || -1
        }, {
          term: 95,
          get: II => YI[II] || -1
        }],
        tokenPrec: 15201
      });
    var GI = sI(56076),
      uI = sI(56066),
      NI = sI(56068),
      aI = sI(56059);
    const oI = [(0, aI.t)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, aI.t)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, aI.t)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, aI.t)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, aI.t)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, aI.t)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, aI.t)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, aI.t)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, aI.t)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, aI.t)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, aI.t)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      PI = oI.concat([(0, aI.t)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, aI.t)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, aI.t)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      yI = new WI.p,
      hI = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function IR(II) {
      return (RI, sI) => {
        let WI = RI.node.getChild("VariableDefinition");
        return WI && sI(WI, II), !0
      }
    }
    const RR = ["FunctionDeclaration"],
      sR = {
        FunctionDeclaration: IR("function"),
        ClassDeclaration: IR("class"),
        ClassExpression: () => !0,
        EnumDeclaration: IR("constant"),
        TypeAliasDeclaration: IR("type"),
        NamespaceDeclaration: IR("namespace"),
        VariableDefinition(II, RI) {
          II.matchContext(RR) || RI(II, "variable")
        },
        TypeDefinition(II, RI) {
          RI(II, "type")
        },
        __proto__: null
      };

    function WR(II, RI) {
      let sI = yI.get(RI);
      if (sI) return sI;
      let QI = [],
        TI = !0;

      function eI(RI, sI) {
        let WI = II.sliceString(RI.from, RI.to);
        QI.push({
          label: WI,
          type: sI
        })
      }
      return RI.cursor(WI.d.IncludeAnonymous).iterate((RI => {
        if (TI) TI = !1;
        else if (RI.name) {
          let II = sR[RI.name];
          if (II && II(RI, eI) || hI.has(RI.name)) return !1
        } else if (RI.to - RI.from > 8192) {
          for (let sI of WR(II, RI.node)) QI.push(sI);
          return !1
        }
      })), yI.set(RI, QI), QI
    }
    const QR = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      TR = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function eR(II) {
      let RI = (0, GI.ib)(II.state).resolveInner(II.pos, -1);
      if (TR.indexOf(RI.name) > -1) return null;
      let sI = "VariableName" == RI.name || RI.to - RI.from < 20 && QR.test(II.state.sliceDoc(RI.from, RI.to));
      if (!sI && !II.explicit) return null;
      let WI = [];
      for (let QI = RI; QI; QI = QI.parent) hI.has(QI.name) && (WI = WI.concat(WR(II.state.doc, QI)));
      return {
        options: WI,
        from: sI ? RI.from : II.pos,
        validFor: QR
      }
    }
    const gR = GI.g.define({
        name: "javascript",
        parser: UI.configure({
          props: [GI.U.add({
            IfStatement: (0, GI.p)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, GI.p)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: GI.D,
            SwitchBody: II => {
              let RI = II.textAfter,
                sI = /^\s*\}/.test(RI),
                WI = /^\s*(case|default)\b/.test(RI);
              return II.baseIndent + (sI ? 0 : WI ? 1 : 2) * II.unit
            },
            Block: (0, GI.A)({
              closing: "}"
            }),
            ArrowFunction: II => II.baseIndent + II.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, GI.p)({
              except: /^\s*{/
            }),
            JSXElement(II) {
              let RI = /^\s*<\//.test(II.textAfter);
              return II.lineIndent(II.node.from) + (RI ? 0 : II.unit)
            },
            JSXEscape(II) {
              let RI = /\s*\}/.test(II.textAfter);
              return II.lineIndent(II.node.from) + (RI ? 0 : II.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": II => II.column(II.node.from) + II.unit
          }), GI.K.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": GI.H,
            BlockComment: II => ({
              from: II.from + 2,
              to: II.to - 2
            }),
            JSXElement(II) {
              let RI = II.firstChild;
              if (!RI || "JSXSelfClosingTag" == RI.name) return null;
              let sI = II.lastChild;
              return {
                from: RI.to,
                to: sI.type.isError ? II.to : sI.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(II) {
              var RI;
              let sI = null === (RI = II.firstChild) || void 0 === RI ? void 0 : RI.nextSibling,
                WI = II.lastChild;
              return !sI || sI.type.isError ? null : {
                from: sI.to,
                to: WI.type.isError ? II.to : WI.from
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
      MR = {
        test: II => /^JSX/.test(II.name),
        facet: (0, GI.w)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      OR = gR.configure({
        dialect: "ts"
      }, "typescript"),
      lR = gR.configure({
        dialect: "jsx",
        props: [GI.bb.add((II => II.isTop ? [MR] : void 0))]
      }),
      AR = gR.configure({
        dialect: "jsx ts",
        props: [GI.bb.add((II => II.isTop ? [MR] : void 0))]
      }, "typescript");
    let cR = II => ({
      label: II,
      type: "keyword"
    });
    const zR = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(cR),
      JR = zR.concat(["declare", "implements", "private", "protected", "public"].map(cR));

    function qR() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        RI = II.jsx ? II.typescript ? AR : lR : II.typescript ? OR : gR,
        sI = II.typescript ? PI.concat(JR) : oI.concat(zR);
      return new GI.k(RI, [gR.data.of({
        autocomplete: (0, aI.p)(TR, (0, aI.k)(sI))
      }), gR.data.of({
        autocomplete: eR
      }), II.jsx ? ER : []])
    }

    function XR(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : II.length;
      for (let WI = null === RI || void 0 === RI ? void 0 : RI.firstChild; WI; WI = WI.nextSibling)
        if ("JSXIdentifier" == WI.name || "JSXBuiltin" == WI.name || "JSXNamespacedName" == WI.name || "JSXMemberExpression" == WI.name) return II.sliceString(WI.from, Math.min(WI.to, sI));
      return ""
    }
    const wR = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      ER = NI.j.inputHandler.of(((II, RI, sI, WI, QI) => {
        if ((wR ? II.composing : II.compositionStarted) || II.state.readOnly || RI != sI || ">" != WI && "/" != WI || !gR.isActiveAt(II.state, RI, -1)) return !1;
        let TI = QI(),
          {
            state: eI
          } = TI,
          gI = eI.changeByRange((II => {
            var RI;
            let sI, {
                head: QI
              } = II,
              TI = (0, GI.ib)(eI).resolveInner(QI - 1, -1);
            if ("JSXStartTag" == TI.name && (TI = TI.parent), eI.doc.sliceString(QI - 1, QI) != WI || "JSXAttributeValue" == TI.name && TI.to > QI);
            else {
              if (">" == WI && "JSXFragmentTag" == TI.name) return {
                range: II,
                changes: {
                  from: QI,
                  insert: "</>"
                }
              };
              if ("/" == WI && "JSXStartCloseTag" == TI.name) {
                let II = TI.parent,
                  WI = II.parent;
                if (WI && II.from == QI - 2 && ((sI = XR(eI.doc, WI.firstChild, QI)) || "JSXFragmentTag" == (null === (RI = WI.firstChild) || void 0 === RI ? void 0 : RI.name))) {
                  let II = `${sI}>`;
                  return {
                    range: uI.h.cursor(QI + II.length, -1),
                    changes: {
                      from: QI,
                      insert: II
                    }
                  }
                }
              } else if (">" == WI) {
                let RI = function(II) {
                  for (;;) {
                    if ("JSXOpenTag" == II.name || "JSXSelfClosingTag" == II.name || "JSXFragmentTag" == II.name) return II;
                    if ("JSXEscape" == II.name || !II.parent) return null;
                    II = II.parent
                  }
                }(TI);
                if (RI && "JSXOpenTag" == RI.name && !/^\/?>|^<\//.test(eI.doc.sliceString(QI, QI + 2)) && (sI = XR(eI.doc, RI, QI))) return {
                  range: II,
                  changes: {
                    from: QI,
                    insert: `</${sI}>`
                  }
                }
              }
            }
            return {
              range: II
            }
          }));
        return !gI.changes.empty && (II.dispatch([TI, eI.update(gI, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  56076: (II, RI, sI) => {
    sI.d(RI, {
      A: () => tI,
      D: () => YI,
      F: () => ER,
      H: () => oI,
      J: () => OR,
      K: () => aI,
      N: () => wI,
      P: () => nI,
      R: () => LI,
      U: () => FI,
      V: () => uI,
      X: () => ZI,
      Y: () => jI,
      ab: () => fR,
      bb: () => AI,
      db: () => pR,
      e: () => bR,
      f: () => CI,
      g: () => JI,
      hb: () => XI,
      ib: () => qI,
      k: () => rI,
      m: () => VR,
      p: () => UI,
      t: () => rR,
      w: () => lI
    });
    var WI, QI = sI(56082),
      TI = sI(56066),
      eI = sI(56068),
      gI = sI(56086),
      MI = sI(56071);
    const OI = new QI.g;

    function lI(II) {
      return TI.m.define({
        combine: II ? RI => RI.concat(II) : void 0
      })
    }
    const AI = new QI.g;
    class cI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = II, this.name = WI, TI.j.prototype.hasOwnProperty("tree") || Object.defineProperty(TI.j.prototype, "tree", {
          get() {
            return qI(this)
          }
        }), this.parser = RI, this.extension = [KI.of(this), TI.j.languageData.of(((II, RI, sI) => {
          let WI = zI(II, RI, sI),
            QI = WI.type.prop(OI);
          if (!QI) return [];
          let TI = II.facet(QI),
            eI = WI.type.prop(AI);
          if (eI) {
            let QI = WI.resolve(RI - WI.from, sI);
            for (let RI of eI)
              if (RI.test(QI, II)) {
                let sI = II.facet(RI.facet);
                return "replace" == RI.type ? sI : sI.concat(TI)
              }
          }
          return TI
        }))].concat(sI)
      }
      isActiveAt(II, RI) {
        return zI(II, RI, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(OI) == this.data
      }
      findRegions(II) {
        let RI = II.facet(KI);
        if ((null === RI || void 0 === RI ? void 0 : RI.data) == this.data) return [{
          from: 0,
          to: II.doc.length
        }];
        if (!RI || !RI.allowsNesting) return [];
        let sI = [],
          WI = (II, RI) => {
            if (II.prop(OI) == this.data) return void sI.push({
              from: RI,
              to: RI + II.length
            });
            let TI = II.prop(QI.g.mounted);
            if (TI) {
              if (TI.tree.prop(OI) == this.data) {
                if (TI.overlay)
                  for (let II of TI.overlay) sI.push({
                    from: II.from + RI,
                    to: II.to + RI
                  });
                else sI.push({
                  from: RI,
                  to: RI + II.length
                });
                return
              }
              if (TI.overlay) {
                let II = sI.length;
                if (WI(TI.tree, TI.overlay[0].from + RI), sI.length > II) return
              }
            }
            for (let sI = 0; sI < II.children.length; sI++) {
              let TI = II.children[sI];
              TI instanceof QI.y && WI(TI, II.positions[sI] + RI)
            }
          };
        return WI(qI(II), 0), sI
      }
      get allowsNesting() {
        return !0
      }
    }

    function zI(II, RI, sI) {
      let WI = II.facet(KI),
        TI = qI(II).topNode;
      if (!WI || WI.allowsNesting)
        for (let eI = TI; eI; eI = eI.enter(RI, sI, QI.d.ExcludeBuffers | QI.d.EnterBracketed)) eI.type.isTop && (TI = eI);
      return TI
    }
    cI.setState = TI.y.define();
    class JI extends cI {
      constructor(II, RI, sI) {
        super(II, RI, [], sI), this.parser = RI
      }
      static define(II) {
        let RI = lI(II.languageData);
        return new JI(RI, II.parser.configure({
          props: [OI.add((II => II.isTop ? RI : void 0))]
        }), II.name)
      }
      configure(II, RI) {
        return new JI(this.data, this.parser.configure(II), RI || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function qI(II) {
      let RI = II.field(cI.state, !1);
      return RI ? RI.tree : QI.y.empty
    }

    function XI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.doc.length;
      var sI;
      return (null === (sI = II.field(cI.state, !1)) || void 0 === sI ? void 0 : sI.context.isDone(RI)) || !1
    }

    function wI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.viewport.to,
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        WI = function(II, RI) {
          let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var WI;
          let QI = null === (WI = II.field(cI.state, !1)) || void 0 === WI ? void 0 : WI.context;
          if (!QI) return null;
          let TI = QI.viewport;
          QI.updateViewport({
            from: 0,
            to: RI
          });
          let eI = QI.isDone(RI) || QI.work(sI, RI) ? QI.tree : null;
          return QI.updateViewport(TI), eI
        }(II.state, RI, sI);
      return WI != qI(II.state) && II.dispatch({}), !!WI
    }
    class EI {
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
      read(II, RI) {
        let sI = this.cursorPos - this.string.length;
        return II < sI || RI >= this.cursorPos ? this.doc.sliceString(II, RI) : this.string.slice(II - sI, RI - sI)
      }
    }
    let kI = null;
    class bI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          WI = arguments.length > 3 ? arguments[3] : void 0,
          QI = arguments.length > 4 ? arguments[4] : void 0,
          TI = arguments.length > 5 ? arguments[5] : void 0,
          eI = arguments.length > 6 ? arguments[6] : void 0,
          gI = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = II, this.state = RI, this.fragments = sI, this.tree = WI, this.treeLen = QI, this.viewport = TI, this.skipped = eI, this.scheduleOn = gI, this.parse = null, this.tempSkipped = []
      }
      static create(II, RI, sI) {
        return new bI(II, RI, [], QI.y.empty, 0, sI, [], null)
      }
      startParse() {
        return this.parser.startParse(new EI(this.state.doc), this.fragments)
      }
      work(II, RI) {
        return null != RI && RI >= this.state.doc.length && (RI = void 0), this.tree != QI.y.empty && this.isDone(null !== RI && void 0 !== RI ? RI : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var sI;
          if ("number" == typeof II) {
            let RI = Date.now() + II;
            II = () => Date.now() > RI
          }
          for (this.parse || (this.parse = this.startParse()), null != RI && (null == this.parse.stoppedAt || this.parse.stoppedAt > RI) && RI < this.state.doc.length && this.parse.stopAt(RI);;) {
            let WI = this.parse.advance();
            if (WI) {
              if (this.fragments = this.withoutTempSkipped(QI.v.addTree(WI, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (sI = this.parse.stoppedAt) && void 0 !== sI ? sI : this.state.doc.length, this.tree = WI, this.parse = null, !(this.treeLen < (null !== RI && void 0 !== RI ? RI : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (II()) return !1
          }
        }))
      }
      takeTree() {
        let II, RI;
        this.parse && (II = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > II) && this.parse.stopAt(II), this.withContext((() => {
          for (; !(RI = this.parse.advance()););
        })), this.treeLen = II, this.tree = RI, this.fragments = this.withoutTempSkipped(QI.v.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(II) {
        let RI = kI;
        kI = this;
        try {
          return II()
        } finally {
          kI = RI
        }
      }
      withoutTempSkipped(II) {
        for (let RI; RI = this.tempSkipped.pop();) II = xI(II, RI.from, RI.to);
        return II
      }
      changes(II, RI) {
        let {
          fragments: sI,
          tree: WI,
          treeLen: TI,
          viewport: eI,
          skipped: gI
        } = this;
        if (this.takeTree(), !II.empty) {
          let RI = [];
          if (II.iterChangedRanges(((II, sI, WI, QI) => RI.push({
              fromA: II,
              toA: sI,
              fromB: WI,
              toB: QI
            }))), sI = QI.v.applyChanges(sI, RI), WI = QI.y.empty, TI = 0, eI = {
              from: II.mapPos(eI.from, -1),
              to: II.mapPos(eI.to, 1)
            }, this.skipped.length) {
            gI = [];
            for (let RI of this.skipped) {
              let sI = II.mapPos(RI.from, 1),
                WI = II.mapPos(RI.to, -1);
              sI < WI && gI.push({
                from: sI,
                to: WI
              })
            }
          }
        }
        return new bI(this.parser, RI, sI, WI, TI, eI, gI, this.scheduleOn)
      }
      updateViewport(II) {
        if (this.viewport.from == II.from && this.viewport.to == II.to) return !1;
        this.viewport = II;
        let RI = this.skipped.length;
        for (let sI = 0; sI < this.skipped.length; sI++) {
          let {
            from: RI,
            to: WI
          } = this.skipped[sI];
          RI < II.to && WI > II.from && (this.fragments = xI(this.fragments, RI, WI), this.skipped.splice(sI--, 1))
        }
        return !(this.skipped.length >= RI) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(II, RI) {
        this.skipped.push({
          from: II,
          to: RI
        })
      }
      static getSkippingParser(II) {
        return new class extends QI.t {
          createParse(RI, sI, WI) {
            let TI = WI[0].from,
              eI = WI[WI.length - 1].to;
            return {
              parsedPos: TI,
              advance() {
                let RI = kI;
                if (RI) {
                  for (let II of WI) RI.tempSkipped.push(II);
                  II && (RI.scheduleOn = RI.scheduleOn ? Promise.all([RI.scheduleOn, II]) : II)
                }
                return this.parsedPos = eI, new QI.y(QI.m.none, [], [], eI - TI)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(II) {
        II = Math.min(II, this.state.doc.length);
        let RI = this.fragments;
        return this.treeLen >= II && RI.length && 0 == RI[0].from && RI[0].to >= II
      }
      static get() {
        return kI
      }
    }

    function xI(II, RI, sI) {
      return QI.v.applyChanges(II, [{
        fromA: RI,
        toA: sI,
        fromB: RI,
        toB: sI
      }])
    }
    class SI {
      constructor(II) {
        this.context = II, this.tree = II.tree
      }
      apply(II) {
        if (!II.docChanged && this.tree == this.context.tree) return this;
        let RI = this.context.changes(II.changes, II.state),
          sI = this.context.treeLen == II.startState.doc.length ? void 0 : Math.max(II.changes.mapPos(this.context.treeLen), RI.viewport.to);
        return RI.work(20, sI) || RI.takeTree(), new SI(RI)
      }
      static init(II) {
        let RI = Math.min(3e3, II.doc.length),
          sI = bI.create(II.facet(KI).parser, II, {
            from: 0,
            to: RI
          });
        return sI.work(20, RI) || sI.takeTree(), new SI(sI)
      }
    }
    cI.state = TI.A.define({
      create: SI.init,
      update(II, RI) {
        for (let sI of RI.effects)
          if (sI.is(cI.setState)) return sI.value;
        return RI.startState.facet(KI) != RI.state.facet(KI) ? SI.init(RI.state) : II.apply(RI)
      }
    });
    let HI = II => {
      let RI = setTimeout((() => II()), 500);
      return () => clearTimeout(RI)
    };
    "undefined" != typeof requestIdleCallback && (HI = II => {
      let RI = -1,
        sI = setTimeout((() => {
          RI = requestIdleCallback(II, {
            timeout: 400
          })
        }), 100);
      return () => RI < 0 ? clearTimeout(sI) : cancelIdleCallback(RI)
    });
    const pI = "undefined" != typeof navigator && (null === (WI = navigator.scheduling) || void 0 === WI ? void 0 : WI.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      vI = eI.p.fromClass(class {
        constructor(II) {
          this.view = II, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(II) {
          let RI = this.view.state.field(cI.state).context;
          (RI.updateViewport(II.view.viewport) || this.view.viewport.to > RI.treeLen) && this.scheduleWork(), (II.docChanged || II.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(RI)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: II
          } = this.view, RI = II.field(cI.state);
          RI.tree == RI.context.tree && RI.context.isDone(II.doc.length) || (this.working = HI(this.work))
        }
        work(II) {
          this.working = null;
          let RI = Date.now();
          if (this.chunkEnd < RI && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = RI + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: sI,
            viewport: {
              to: WI
            }
          } = this.view, QI = sI.field(cI.state);
          if (QI.tree == QI.context.tree && QI.context.isDone(WI + 1e5)) return;
          let TI = Date.now() + Math.min(this.chunkBudget, 100, II && !pI ? Math.max(25, II.timeRemaining() - 5) : 1e9),
            eI = QI.context.treeLen < WI && sI.doc.length > WI + 1e3,
            gI = QI.context.work((() => pI && pI() || Date.now() > TI), WI + (eI ? 0 : 1e5));
          this.chunkBudget -= Date.now() - RI, (gI || this.chunkBudget <= 0) && (QI.context.takeTree(), this.view.dispatch({
            effects: cI.setState.of(new SI(QI.context))
          })), this.chunkBudget > 0 && (!gI || eI) && this.scheduleWork(), this.checkAsyncSchedule(QI.context)
        }
        checkAsyncSchedule(II) {
          II.scheduleOn && (this.workScheduled++, II.scheduleOn.then((() => this.scheduleWork())).catch((II => (0, eI.L)(this.view.state, II))).then((() => this.workScheduled--)), II.scheduleOn = null)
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
      KI = TI.m.define({
        combine: II => II.length ? II[0] : null,
        enables: II => [cI.state, vI, eI.j.contentAttributes.compute([II], (RI => {
          let sI = RI.facet(II);
          return sI && sI.name ? {
            "data-language": sI.name
          } : {}
        }))]
      });
    class rI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = II, this.support = RI, this.extension = [II, RI]
      }
    }
    const dI = TI.m.define(),
      jI = TI.m.define({
        combine: II => {
          if (!II.length) return "  ";
          let RI = II[0];
          if (!RI || /\S/.test(RI) || Array.from(RI).some((II => II != RI[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(II[0]));
          return RI
        }
      });

    function nI(II) {
      let RI = II.facet(jI);
      return 9 == RI.charCodeAt(0) ? II.tabSize * RI.length : RI.length
    }

    function ZI(II, RI) {
      let sI = "",
        WI = II.tabSize,
        QI = II.facet(jI)[0];
      if ("\t" == QI) {
        for (; RI >= WI;) sI += "\t", RI -= WI;
        QI = " "
      }
      for (let TI = 0; TI < RI; TI++) sI += QI;
      return sI
    }

    function LI(II, RI) {
      II instanceof TI.j && (II = new CI(II));
      for (let WI of II.state.facet(dI)) {
        let sI = WI(II, RI);
        if (void 0 !== sI) return sI
      }
      let sI = qI(II.state);
      return sI.length >= RI ? function(II, RI, sI) {
        let WI = RI.resolveStack(sI),
          QI = RI.resolveInner(sI, -1).resolve(sI, 0).enterUnfinishedNodesBefore(sI);
        if (QI != WI.node) {
          let II = [];
          for (let RI = QI; RI && !(RI.from < WI.node.from || RI.to > WI.node.to || RI.from == WI.node.from && RI.type == WI.node.type); RI = RI.parent) II.push(RI);
          for (let RI = II.length - 1; RI >= 0; RI--) WI = {
            node: II[RI],
            next: WI
          }
        }
        return iI(WI, II, sI)
      }(II, sI, RI) : null
    }
    class CI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = II, this.options = RI, this.unit = nI(II)
      }
      lineAt(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          sI = this.state.doc.lineAt(II),
          {
            simulateBreak: WI,
            simulateDoubleBreak: QI
          } = this.options;
        return null != WI && WI >= sI.from && WI <= sI.to ? QI && WI == II ? {
          text: "",
          from: II
        } : (RI < 0 ? WI < II : WI <= II) ? {
          text: sI.text.slice(WI - sI.from),
          from: WI
        } : {
          text: sI.text.slice(0, WI - sI.from),
          from: sI.from
        } : sI
      }
      textAfterPos(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && II == this.options.simulateBreak) return "";
        let {
          text: sI,
          from: WI
        } = this.lineAt(II, RI);
        return sI.slice(II - WI, Math.min(sI.length, II + 100 - WI))
      }
      column(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: sI,
            from: WI
          } = this.lineAt(II, RI),
          QI = this.countColumn(sI, II - WI),
          TI = this.options.overrideIndentation ? this.options.overrideIndentation(WI) : -1;
        return TI > -1 && (QI += TI - this.countColumn(sI, sI.search(/\S|$/))), QI
      }
      countColumn(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.length;
        return (0, TI.W)(II, this.state.tabSize, RI)
      }
      lineIndent(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: sI,
            from: WI
          } = this.lineAt(II, RI),
          QI = this.options.overrideIndentation;
        if (QI) {
          let II = QI(WI);
          if (II > -1) return II
        }
        return this.countColumn(sI, sI.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const FI = new QI.g;

    function iI(II, RI, sI) {
      for (let WI = II; WI; WI = WI.next) {
        let II = mI(WI.node);
        if (II) return II(DI.create(RI, sI, WI))
      }
      return 0
    }

    function mI(II) {
      let RI = II.type.prop(FI);
      if (RI) return RI;
      let sI, WI = II.firstChild;
      if (WI && (sI = WI.type.prop(QI.g.closedBy))) {
        let RI = II.lastChild,
          WI = RI && sI.indexOf(RI.name) > -1;
        return II => fI(II, !0, 1, void 0, WI && ! function(II) {
          return II.pos == II.options.simulateBreak && II.options.simulateDoubleBreak
        }(II) ? RI.from : void 0)
      }
      return null == II.parent ? VI : null
    }

    function VI() {
      return 0
    }
    class DI extends CI {
      constructor(II, RI, sI) {
        super(II.state, II.options), this.base = II, this.pos = RI, this.context = sI
      }
      get node() {
        return this.context.node
      }
      static create(II, RI, sI) {
        return new DI(II, RI, sI)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(II) {
        let RI = this.state.doc.lineAt(II.from);
        for (;;) {
          let sI = II.resolve(RI.from);
          for (; sI.parent && sI.parent.from == sI.from;) sI = sI.parent;
          if (BI(sI, II)) break;
          RI = this.state.doc.lineAt(sI.from)
        }
        return this.lineIndent(RI.from)
      }
      continue () {
        return iI(this.context.next, this.base, this.pos)
      }
    }

    function BI(II, RI) {
      for (let sI = RI; sI; sI = sI.parent)
        if (II == sI) return !0;
      return !1
    }

    function tI(II) {
      let {
        closing: RI,
        align: sI = !0,
        units: WI = 1
      } = II;
      return II => fI(II, sI, WI, RI)
    }

    function fI(II, RI, sI, WI, QI) {
      let TI = II.textAfter,
        eI = TI.match(/^\s*/)[0].length,
        gI = WI && TI.slice(eI, eI + WI.length) == WI || QI == II.pos + eI,
        MI = RI ? function(II) {
          let RI = II.node,
            sI = RI.childAfter(RI.from),
            WI = RI.lastChild;
          if (!sI) return null;
          let QI = II.options.simulateBreak,
            TI = II.state.doc.lineAt(sI.from),
            eI = null == QI || QI <= TI.from ? TI.to : Math.min(TI.to, QI);
          for (let gI = sI.to;;) {
            let II = RI.childAfter(gI);
            if (!II || II == WI) return null;
            if (!II.type.isSkipped) {
              if (II.from >= eI) return null;
              let RI = /^ */.exec(TI.text.slice(sI.to - TI.from))[0].length;
              return {
                from: sI.from,
                to: sI.to + RI
              }
            }
            gI = II.to
          }
        }(II) : null;
      return MI ? gI ? II.column(MI.from) : II.column(MI.to) : II.baseIndent + (gI ? 0 : II.unit * sI)
    }
    const YI = II => II.baseIndent;

    function UI() {
      let {
        except: II,
        units: RI = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return sI => {
        let WI = II && II.test(sI.textAfter);
        return sI.baseIndent + (WI ? 0 : RI * sI.unit)
      }
    }
    const GI = 200;

    function uI() {
      return TI.j.transactionFilter.of((II => {
        if (!II.docChanged || !II.isUserEvent("input.type") && !II.isUserEvent("input.complete")) return II;
        let RI = II.startState.languageDataAt("indentOnInput", II.startState.selection.main.head);
        if (!RI.length) return II;
        let sI = II.newDoc,
          {
            head: WI
          } = II.newSelection.main,
          QI = sI.lineAt(WI);
        if (WI > QI.from + GI) return II;
        let TI = sI.sliceString(QI.from, WI);
        if (!RI.some((II => II.test(TI)))) return II;
        let {
          state: eI
        } = II, gI = -1, MI = [];
        for (let {
            head: OI
          }
          of eI.selection.AX) {
          let II = eI.doc.lineAt(OI);
          if (II.from == gI) continue;
          gI = II.from;
          let RI = LI(eI, II.from);
          if (null == RI) continue;
          let sI = /^\s*/.exec(II.text)[0],
            WI = ZI(eI, RI);
          sI != WI && MI.push({
            from: II.from,
            to: II.from + sI.length,
            insert: WI
          })
        }
        return MI.length ? [II, {
          changes: MI,
          sequential: !0
        }] : II
      }))
    }
    const NI = TI.m.define(),
      aI = new QI.g;

    function oI(II) {
      let RI = II.firstChild,
        sI = II.lastChild;
      return RI && RI.to < sI.from ? {
        from: RI.to,
        to: sI.type.isError ? II.to : sI.from
      } : null
    }

    function PI(II) {
      let RI = II.lastChild;
      return RI && RI.to == II.to && RI.type.isError
    }

    function yI(II, RI, sI) {
      for (let WI of II.facet(NI)) {
        let QI = WI(II, RI, sI);
        if (QI) return QI
      }
      return function(II, RI, sI) {
        let WI = qI(II);
        if (WI.length < sI) return null;
        let QI = null;
        for (let TI = WI.resolveStack(sI, 1); TI; TI = TI.next) {
          let eI = TI.node;
          if (eI.to <= sI || eI.from > sI) continue;
          if (QI && eI.from < RI) break;
          let gI = eI.type.prop(aI);
          if (gI && (eI.to < WI.length - 50 || WI.length == II.doc.length || !PI(eI))) {
            let WI = gI(eI, II);
            WI && WI.from <= sI && WI.from >= RI && WI.to > sI && (QI = WI)
          }
        }
        return QI
      }(II, RI, sI)
    }

    function hI(II, RI) {
      let sI = RI.mapPos(II.from, 1),
        WI = RI.mapPos(II.to, -1);
      return sI >= WI ? void 0 : {
        from: sI,
        to: WI
      }
    }
    const IR = TI.y.define({
        map: hI
      }),
      RR = TI.y.define({
        map: hI
      });

    function sR(II) {
      let RI = [];
      for (let {
          head: sI
        }
        of II.state.selection.AX) RI.some((II => II.from <= sI && II.to >= sI)) || RI.push(II.lineBlockAt(sI));
      return RI
    }
    const WR = TI.A.define({
      create: () => eI.d.none,
      update(II, RI) {
        RI.isUserEvent("delete") && RI.changes.iterChangedRanges(((RI, sI) => II = QR(II, RI, sI))), II = II.map(RI.changes);
        for (let sI of RI.effects)
          if (sI.is(IR) && !eR(II, sI.value.from, sI.value.to)) {
            let {
              preparePlaceholder: WI
            } = RI.state.facet(AR), QI = WI ? eI.d.replace({
              widget: new qR(WI(RI.state, sI.value))
            }) : JR;
            II = II.update({
              add: [QI.range(sI.value.from, sI.value.to)]
            })
          } else sI.is(RR) && (II = II.update({
            filter: (II, RI) => sI.value.from != II || sI.value.to != RI,
            filterFrom: sI.value.from,
            filterTo: sI.value.to
          }));
        return RI.selection && (II = QR(II, RI.selection.main.head)), II
      },
      provide: II => eI.j.ws.from(II),
      toJSON(II, RI) {
        let sI = [];
        return II.between(0, RI.doc.length, ((II, RI) => {
          sI.push(II, RI)
        })), sI
      },
      fromJSON(II) {
        if (!Array.isArray(II) || II.length % 2) throw new RangeError("Invalid JSON for fold state");
        let RI = [];
        for (let sI = 0; sI < II.length;) {
          let WI = II[sI++],
            QI = II[sI++];
          if ("number" != typeof WI || "number" != typeof QI) throw new RangeError("Invalid JSON for fold state");
          RI.push(JR.range(WI, QI))
        }
        return eI.d.set(RI, !0)
      }
    });

    function QR(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RI,
        WI = !1;
      return II.between(RI, sI, ((II, QI) => {
        II < sI && QI > RI && (WI = !0)
      })), WI ? II.update({
        filterFrom: RI,
        filterTo: sI,
        filter: (II, WI) => II >= sI || WI <= RI
      }) : II
    }

    function TR(II, RI, sI) {
      var WI;
      let QI = null;
      return null === (WI = II.field(WR, !1)) || void 0 === WI || WI.between(RI, sI, ((II, RI) => {
        (!QI || QI.from > II) && (QI = {
          from: II,
          to: RI
        })
      })), QI
    }

    function eR(II, RI, sI) {
      let WI = !1;
      return II.between(RI, RI, ((II, QI) => {
        II == RI && QI == sI && (WI = !0)
      })), WI
    }

    function gR(II, RI) {
      return II.field(WR, !1) ? RI : RI.concat(TI.y.appendConfig.of(cR()))
    }

    function MR(II, RI) {
      let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        WI = II.state.doc.lineAt(RI.from).number,
        QI = II.state.doc.lineAt(RI.to).number;
      return eI.j.announce.of(`${II.state.phrase(sI?"Folded lines":"Unfolded lines")} ${WI} ${II.state.phrase("to")} ${QI}.`)
    }
    const OR = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: II => {
          for (let RI of sR(II)) {
            let sI = yI(II.state, RI.from, RI.to);
            if (sI) return II.dispatch({
              effects: gR(II.state, [IR.of(sI), MR(II, sI)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: II => {
          if (!II.state.field(WR, !1)) return !1;
          let RI = [];
          for (let sI of sR(II)) {
            let WI = TR(II.state, sI.from, sI.to);
            WI && RI.push(RR.of(WI), MR(II, WI, !1))
          }
          return RI.length && II.dispatch({
            effects: RI
          }), RI.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: II => {
          let {
            state: RI
          } = II, sI = [];
          for (let WI = 0; WI < RI.doc.length;) {
            let QI = II.lineBlockAt(WI),
              TI = yI(RI, QI.from, QI.to);
            TI && sI.push(IR.of(TI)), WI = (TI ? II.lineBlockAt(TI.to) : QI).to + 1
          }
          return sI.length && II.dispatch({
            effects: gR(II.state, sI)
          }), !!sI.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: II => {
          let RI = II.state.field(WR, !1);
          if (!RI || !RI.size) return !1;
          let sI = [];
          return RI.between(0, II.state.doc.length, ((II, RI) => {
            sI.push(RR.of({
              from: II,
              to: RI
            }))
          })), II.dispatch({
            effects: sI
          }), !0
        }
      }],
      lR = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      AR = TI.m.define({
        combine: II => (0, TI.S)(II, lR)
      });

    function cR(II) {
      let RI = [WR, kR];
      return II && RI.push(AR.of(II)), RI
    }

    function zR(II, RI) {
      let {
        state: sI
      } = II, WI = sI.facet(AR), QI = RI => {
        let sI = II.lineBlockAt(II.posAtDOM(RI.target)),
          WI = TR(II.state, sI.from, sI.to);
        WI && II.dispatch({
          effects: RR.of(WI)
        }), RI.preventDefault()
      };
      if (WI.placeholderDOM) return WI.placeholderDOM(II, QI, RI);
      let TI = document.createElement("span");
      return TI.textContent = WI.placeholderText, TI.setAttribute("aria-label", sI.phrase("folded code")), TI.title = sI.phrase("unfold"), TI.className = "cm-foldPlaceholder", TI.onclick = QI, TI
    }
    const JR = eI.d.replace({
      widget: new class extends eI.q {
        toDOM(II) {
          return zR(II, null)
        }
      }
    });
    class qR extends eI.q {
      constructor(II) {
        super(), this.value = II
      }
      eq(II) {
        return this.value == II.value
      }
      toDOM(II) {
        return zR(II, this.value)
      }
    }
    const XR = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class wR extends eI.n {
      constructor(II, RI) {
        super(), this.config = II, this.open = RI
      }
      eq(II) {
        return this.config == II.config && this.open == II.open
      }
      toDOM(II) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let RI = document.createElement("span");
        return RI.textContent = this.open ? this.config.openText : this.config.closedText, RI.title = II.state.phrase(this.open ? "Fold line" : "Unfold line"), RI
      }
    }

    function ER() {
      let II = {
          ...XR,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        RI = new wR(II, !0),
        sI = new wR(II, !1),
        WI = eI.p.fromClass(class {
          constructor(II) {
            this.from = II.viewport.from, this.markers = this.buildMarkers(II)
          }
          update(RI) {
            (RI.docChanged || RI.viewportChanged || RI.startState.facet(KI) != RI.state.facet(KI) || RI.startState.field(WR, !1) != RI.state.field(WR, !1) || qI(RI.startState) != qI(RI.state) || II.foldingChanged(RI)) && (this.markers = this.buildMarkers(RI.view))
          }
          buildMarkers(II) {
            let WI = new TI.s;
            for (let QI of II.viewportLineBlocks) {
              let TI = TR(II.state, QI.from, QI.to) ? sI : yI(II.state, QI.from, QI.to) ? RI : null;
              TI && WI.add(QI.from, QI.from, TI)
            }
            return WI.finish()
          }
        }),
        {
          domEventHandlers: QI
        } = II;
      return [WI, (0, eI.x)({
        class: "cm-foldGutter",
        markers(II) {
          var RI;
          return (null === (RI = II.plugin(WI)) || void 0 === RI ? void 0 : RI.markers) || TI.v.empty
        },
        initialSpacer: () => new wR(II, !1),
        domEventHandlers: {
          ...QI,
          click: (II, RI, sI) => {
            if (QI.click && QI.click(II, RI, sI)) return !0;
            let WI = TR(II.state, RI.from, RI.to);
            if (WI) return II.dispatch({
              effects: RR.of(WI)
            }), !0;
            let TI = yI(II.state, RI.from, RI.to);
            return !!TI && (II.dispatch({
              effects: IR.of(TI)
            }), !0)
          }
        }
      }), cR()]
    }
    const kR = eI.j.baseTheme({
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
    class bR {
      constructor(II, RI) {
        let sI;

        function WI(II) {
          let RI = MI.e.newName();
          return (sI || (sI = Object.create(null)))["." + RI] = II, RI
        }
        this.specs = II;
        const QI = "string" == typeof RI.all ? RI.all : RI.all ? WI(RI.all) : void 0,
          TI = RI.scope;
        this.scope = TI instanceof cI ? II => II.prop(OI) == TI.data : TI ? II => II == TI : void 0, this.style = (0, gI.i)(II.map((II => ({
          tag: II.tag,
          class: II.class || WI(Object.assign({}, II, {
            tag: null
          }))
        }))), {
          all: QI
        }).style, this.module = sI ? new MI.e(sI) : null, this.themeType = RI.themeType
      }
      static define(II, RI) {
        return new bR(II, RI || {})
      }
    }
    const xR = TI.m.define(),
      SR = TI.m.define({
        combine: II => II.length ? [II[0]] : null
      });

    function HR(II) {
      let RI = II.facet(xR);
      return RI.length ? RI : II.facet(SR)
    }

    function pR(II, RI) {
      let sI, WI = [KR];
      return II instanceof bR && (II.module && WI.push(eI.j.styleModule.of(II.module)), sI = II.themeType), (null === RI || void 0 === RI ? void 0 : RI.fallback) ? WI.push(SR.of(II)) : sI ? WI.push(xR.computeN([eI.j.darkTheme], (RI => RI.facet(eI.j.darkTheme) == ("dark" == sI) ? [II] : []))) : WI.push(xR.of(II)), WI
    }
    class vR {
      constructor(II) {
        this.markCache = Object.create(null), this.tree = qI(II.state), this.ws = this.buildDeco(II, HR(II.state)), this.decoratedTo = II.viewport.to
      }
      update(II) {
        let RI = qI(II.state),
          sI = HR(II.state),
          WI = sI != HR(II.startState),
          {
            viewport: QI
          } = II.view,
          TI = II.changes.mapPos(this.decoratedTo, 1);
        RI.length < QI.to && !WI && RI.type == this.tree.type && TI >= QI.to ? (this.ws = this.ws.map(II.changes), this.decoratedTo = TI) : (RI != this.tree || II.viewportChanged || WI) && (this.tree = RI, this.ws = this.buildDeco(II.view, sI), this.decoratedTo = QI.to)
      }
      buildDeco(II, RI) {
        if (!RI || !this.tree.length) return eI.d.none;
        let sI = new TI.s;
        for (let {
            from: WI,
            to: QI
          }
          of II.msI)(0, gI.d)(this.tree, RI, ((II, RI, WI) => {
          sI.add(II, RI, this.markCache[WI] || (this.markCache[WI] = eI.d.mark({
            class: WI
          })))
        }), WI, QI);
        return sI.finish()
      }
    }
    const KR = TI.r.high(eI.p.fromClass(vR, {
        ws: II => II.ws
      })),
      rR = bR.define([{
        tag: gI.m.meta,
        color: "#404740"
      }, {
        tag: gI.m.link,
        textDecoration: "underline"
      }, {
        tag: gI.m.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: gI.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: gI.m.strong,
        fontWeight: "bold"
      }, {
        tag: gI.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: gI.m.keyword,
        color: "#708"
      }, {
        tag: [gI.m.atom, gI.m.bool, gI.m.url, gI.m.contentSeparator, gI.m.labelName],
        color: "#219"
      }, {
        tag: [gI.m.literal, gI.m.inserted],
        color: "#164"
      }, {
        tag: [gI.m.string, gI.m.deleted],
        color: "#a11"
      }, {
        tag: [gI.m.regexp, gI.m.escape, gI.m.special(gI.m.string)],
        color: "#e40"
      }, {
        tag: gI.m.definition(gI.m.variableName),
        color: "#00f"
      }, {
        tag: gI.m.local(gI.m.variableName),
        color: "#30a"
      }, {
        tag: [gI.m.typeName, gI.m.namespace],
        color: "#085"
      }, {
        tag: gI.m.className,
        color: "#167"
      }, {
        tag: [gI.m.special(gI.m.variableName), gI.m.macroName],
        color: "#256"
      }, {
        tag: gI.m.definition(gI.m.propertyName),
        color: "#00c"
      }, {
        tag: gI.m.comment,
        color: "#940"
      }, {
        tag: gI.m.invalid,
        color: "#f00"
      }]),
      dR = eI.j.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      jR = 1e4,
      nR = "()[]{}",
      ZR = TI.m.define({
        combine: II => (0, TI.S)(II, {
          afterCursor: !0,
          brackets: nR,
          maxScanDistance: jR,
          renderMatch: FR
        })
      }),
      LR = eI.d.mark({
        class: "cm-matchingBracket"
      }),
      CR = eI.d.mark({
        class: "cm-nonmatchingBracket"
      });

    function FR(II) {
      let RI = [],
        sI = II.matched ? LR : CR;
      return RI.push(sI.range(II.start.from, II.start.to)), II.end && RI.push(sI.range(II.end.from, II.end.to)), RI
    }

    function iR(II) {
      let RI = [],
        sI = II.facet(ZR);
      for (let WI of II.selection.AX) {
        if (!WI.empty) continue;
        let QI = fR(II, WI.head, -1, sI) || WI.head > 0 && fR(II, WI.head - 1, 1, sI) || sI.afterCursor && (fR(II, WI.head, 1, sI) || WI.head < II.doc.length && fR(II, WI.head + 1, -1, sI));
        QI && (RI = RI.concat(sI.renderMatch(QI, II)))
      }
      return eI.d.set(RI, !0)
    }
    const mR = [eI.p.fromClass(class {
      constructor(II) {
        this.paused = !1, this.ws = iR(II.state)
      }
      update(II) {
        (II.docChanged || II.selectionSet || this.paused) && (II.view.composing ? (this.ws = this.ws.map(II.changes), this.paused = !0) : (this.ws = iR(II.state), this.paused = !1))
      }
    }, {
      ws: II => II.ws
    }), dR];

    function VR() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ZR.of(II), mR]
    }
    const DR = new QI.g;

    function BR(II, RI, sI) {
      let WI = II.prop(RI < 0 ? QI.g.openedBy : QI.g.closedBy);
      if (WI) return WI;
      if (1 == II.name.length) {
        let WI = sI.indexOf(II.name);
        if (WI > -1 && WI % 2 == (RI < 0 ? 1 : 0)) return [sI[WI + RI]]
      }
      return null
    }

    function tR(II) {
      let RI = II.type.prop(DR);
      return RI ? RI(II.node) : II
    }

    function fR(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        QI = WI.maxScanDistance || jR,
        TI = WI.brackets || nR,
        eI = qI(II),
        gI = eI.resolveInner(RI, sI);
      for (let MI = gI; MI; MI = MI.parent) {
        let WI = BR(MI.type, sI, TI);
        if (WI && MI.from < MI.to) {
          let QI = tR(MI);
          if (QI && (sI > 0 ? RI >= QI.from && RI < QI.to : RI > QI.from && RI <= QI.to)) return YR(II, RI, sI, MI, QI, WI, TI)
        }
      }
      return function(II, RI, sI, WI, QI, TI, eI) {
        if (sI < 0 ? !RI : RI == II.doc.length) return null;
        let gI = sI < 0 ? II.sliceDoc(RI - 1, RI) : II.sliceDoc(RI, RI + 1),
          MI = eI.indexOf(gI);
        if (MI < 0 || MI % 2 == 0 != sI > 0) return null;
        let OI = {
            from: sI < 0 ? RI - 1 : RI,
            to: sI > 0 ? RI + 1 : RI
          },
          lI = II.doc.iterRange(RI, sI > 0 ? II.doc.length : 0),
          AI = 0;
        for (let cI = 0; !lI.next().done && cI <= TI;) {
          let II = lI.value;
          sI < 0 && (cI += II.length);
          let TI = RI + cI * sI;
          for (let RI = sI > 0 ? 0 : II.length - 1, gI = sI > 0 ? II.length : -1; RI != gI; RI += sI) {
            let gI = eI.indexOf(II[RI]);
            if (!(gI < 0 || WI.resolveInner(TI + RI, 1).type != QI))
              if (gI % 2 == 0 == sI > 0) AI++;
              else {
                if (1 == AI) return {
                  start: OI,
                  end: {
                    from: TI + RI,
                    to: TI + RI + 1
                  },
                  matched: gI >> 1 == MI >> 1
                };
                AI--
              }
          }
          sI > 0 && (cI += II.length)
        }
        return lI.done ? {
          start: OI,
          matched: !1
        } : null
      }(II, RI, sI, eI, gI.type, QI, TI)
    }

    function YR(II, RI, sI, WI, QI, TI, eI) {
      let gI = WI.parent,
        MI = {
          from: QI.from,
          to: QI.to
        },
        OI = 0,
        lI = null === gI || void 0 === gI ? void 0 : gI.cursor();
      if (lI && (sI < 0 ? lI.childBefore(WI.from) : lI.childAfter(WI.to)))
        do {
          if (sI < 0 ? lI.to <= WI.from : lI.from >= WI.to) {
            if (0 == OI && TI.indexOf(lI.type.name) > -1 && lI.from < lI.to) {
              let II = tR(lI);
              return {
                start: MI,
                end: II ? {
                  from: II.from,
                  to: II.to
                } : void 0,
                matched: !0
              }
            }
            if (BR(lI.type, sI, eI)) OI++;
            else if (BR(lI.type, -sI, eI)) {
              if (0 == OI) {
                let II = tR(lI);
                return {
                  start: MI,
                  end: II && II.from < II.to ? {
                    from: II.from,
                    to: II.to
                  } : void 0,
                  matched: !1
                }
              }
              OI--
            }
          }
        } while (sI < 0 ? lI.prevSibling() : lI.nextSibling());
      return {
        start: MI,
        matched: !1
      }
    }
    const UR = Object.create(null),
      GR = [QI.m.none],
      uR = [],
      NR = Object.create(null),
      aR = Object.create(null);
    for (let [yR, hR] of [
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
      ]) aR[yR] = PR(UR, hR);

    function oR(II, RI) {
      uR.indexOf(II) > -1 || (uR.push(II), console.warn(RI))
    }

    function PR(II, RI) {
      let sI = [];
      for (let QI of RI.split(" ")) {
        let RI = [];
        for (let sI of QI.split(".")) {
          let WI = II[sI] || gI.m[sI];
          WI ? "function" == typeof WI ? RI.length ? RI = RI.map(WI) : oR(sI, `Modifier ${sI} used at start of tag`) : RI.length ? oR(sI, `Tag ${sI} used as modifier`) : RI = Array.isArray(WI) ? WI : [WI] : oR(sI, `Unknown highlighting tag ${sI}`)
        }
        for (let II of RI) sI.push(II)
      }
      if (!sI.length) return 0;
      let WI = RI.replace(/ /g, "_"),
        TI = WI + " " + sI.map((II => II.id)),
        eI = NR[TI];
      if (eI) return eI.id;
      let MI = NR[TI] = QI.m.define({
        id: GR.length,
        name: WI,
        props: [(0, gI.h)({
          [WI]: sI
        })]
      });
      return GR.push(MI), MI.id
    }
    eI.f.RTL, eI.f.LTR
  },
  56115: (II, RI, sI) => {
    sI.d(RI, {
      e: () => kI,
      g: () => HI
    });
    var WI = sI(56068),
      QI = sI(56066),
      TI = sI(56073);
    class eI {
      constructor(II, RI, sI) {
        this.from = II, this.to = RI, this.diagnostic = sI
      }
    }
    class gI {
      constructor(II, RI, sI) {
        this.diagnostics = II, this.panel = RI, this.selected = sI
      }
      static init(II, RI, sI) {
        let TI = sI.facet(xI).markerFilter;
        TI && (II = TI(II, sI));
        let eI = II.slice().sort(((II, RI) => II.from - RI.from || II.to - RI.to)),
          OI = new QI.s,
          lI = [],
          AI = 0,
          cI = sI.doc.iter(),
          zI = 0,
          JI = sI.doc.length;
        for (let QI = 0;;) {
          let II, RI, sI = QI == eI.length ? null : eI[QI];
          if (!sI && !lI.length) break;
          if (lI.length) II = AI, RI = lI.reduce(((II, RI) => Math.min(II, RI.to)), sI && sI.from > II ? sI.from : 1e8);
          else {
            if (II = sI.from, II > JI) break;
            RI = sI.to, lI.push(sI), QI++
          }
          for (; QI < eI.length;) {
            let sI = eI[QI];
            if (sI.from != II || !(sI.to > sI.from || sI.to == II)) {
              RI = Math.min(sI.from, RI);
              break
            }
            lI.push(sI), QI++, RI = Math.min(sI.to, RI)
          }
          RI = Math.min(RI, JI);
          let TI = !1;
          if (lI.some((sI => sI.from == II && (sI.to == RI || RI == JI))) && (TI = II == RI, !TI && RI - II < 10)) {
            let sI = II - (zI + cI.value.length);
            sI > 0 && (cI.next(sI), zI = II);
            for (let WI = II;;) {
              if (WI >= RI) {
                TI = !0;
                break
              }
              if (!cI.lineBreak && zI + cI.value.length > WI) break;
              WI = zI + cI.value.length, zI += cI.value.length, cI.next()
            }
          }
          let gI = CI(lI);
          if (TI) OI.add(II, II, WI.d.widget({
            widget: new KI(gI),
            diagnostics: lI.slice()
          }));
          else {
            let sI = lI.reduce(((II, RI) => RI.markClass ? II + " " + RI.markClass : II), "");
            OI.add(II, RI, WI.d.mark({
              class: "cm-lintRange cm-lintRange-" + gI + sI,
              diagnostics: lI.slice(),
              inclusiveEnd: lI.some((II => II.to > RI))
            }))
          }
          if (AI = RI, AI == JI) break;
          for (let WI = 0; WI < lI.length; WI++) lI[WI].to <= AI && lI.splice(WI--, 1)
        }
        let qI = OI.finish();
        return new gI(qI, RI, MI(qI))
      }
    }

    function MI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        WI = null;
      return II.between(sI, 1e9, ((II, sI, QI) => {
        let {
          spec: TI
        } = QI;
        if (!(RI && TI.diagnostics.indexOf(RI) < 0))
          if (WI) {
            if (TI.diagnostics.indexOf(WI.diagnostic) < 0) return !1;
            WI = new eI(WI.from, sI, WI.diagnostic)
          } else WI = new eI(II, sI, RI || TI.diagnostics[0])
      })), WI
    }

    function OI(II, RI) {
      let sI = RI.pos,
        WI = RI.end || sI,
        QI = II.state.facet(xI).hideOn(II, sI, WI);
      if (null != QI) return QI;
      let TI = II.startState.doc.lineAt(RI.pos);
      return !(!II.effects.some((II => II.is(AI))) && !II.changes.touchesRange(TI.from, Math.max(TI.to, WI)))
    }

    function lI(II, RI) {
      return II.field(JI, !1) ? RI : RI.concat(QI.y.appendConfig.of(FI))
    }
    const AI = QI.y.define(),
      cI = QI.y.define(),
      zI = QI.y.define(),
      JI = QI.A.define({
        create: () => new gI(WI.d.none, null, null),
        update(II, RI) {
          if (RI.docChanged && II.diagnostics.size) {
            let sI = II.diagnostics.map(RI.changes),
              WI = null,
              QI = II.panel;
            if (II.selected) {
              let QI = RI.changes.mapPos(II.selected.from, 1);
              WI = MI(sI, II.selected.diagnostic, QI) || MI(sI, null, QI)
            }!sI.size && QI && RI.state.facet(xI).autoPanel && (QI = null), II = new gI(sI, QI, WI)
          }
          for (let sI of RI.effects)
            if (sI.is(AI)) {
              let WI = RI.state.facet(xI).autoPanel ? sI.value.length ? dI.open : null : II.panel;
              II = gI.init(sI.value, WI, RI.state)
            } else sI.is(cI) ? II = new gI(II.diagnostics, sI.value ? dI.open : null, II.selected) : sI.is(zI) && (II = new gI(II.diagnostics, II.panel, sI.value));
          return II
        },
        provide: II => [WI.bb.from(II, (II => II.panel)), WI.j.ws.from(II, (II => II.diagnostics))]
      });
    const qI = WI.d.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function XI(II, RI, sI) {
      let WI, {
          diagnostics: QI
        } = II.state.field(JI),
        TI = -1,
        eI = -1;
      QI.between(RI - (sI < 0 ? 1 : 0), RI + (sI > 0 ? 1 : 0), ((II, QI, gI) => {
        let {
          spec: MI
        } = gI;
        if (RI >= II && RI <= QI && (II == QI || (RI > II || sI > 0) && (RI < QI || sI < 0))) return WI = MI.diagnostics, TI = II, eI = QI, !1
      }));
      let gI = II.state.facet(xI).tooltipFilter;
      return WI && gI && (WI = gI(WI, II.state)), WI ? {
        pos: TI,
        end: eI,
        above: II.state.doc.lineAt(TI).to < eI,
        create: () => ({
          dom: wI(II, WI)
        })
      } : null
    }

    function wI(II, RI) {
      return (0, TI.e)("ul", {
        class: "cm-tooltip-lint"
      }, RI.map((RI => vI(II, RI, !1))))
    }
    const EI = II => {
        let RI = II.state.field(JI, !1);
        return !(!RI || !RI.panel) && (II.dispatch({
          effects: cI.of(!1)
        }), !0)
      },
      kI = [{
        key: "Mod-Shift-m",
        run: II => {
          let RI = II.state.field(JI, !1);
          RI && RI.panel || II.dispatch({
            effects: lI(II.state, [cI.of(!0)])
          });
          let sI = (0, WI.v)(II, dI.open);
          return sI && sI.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: II => {
          let RI = II.state.field(JI, !1);
          if (!RI) return !1;
          let sI = II.state.selection.main,
            WI = MI(RI.diagnostics, null, sI.to + 1);
          return !(!WI && (WI = MI(RI.diagnostics, null, 0), !WI || WI.from == sI.from && WI.to == sI.to)) && (II.dispatch({
            selection: {
              anchor: WI.from,
              head: WI.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      bI = WI.p.fromClass(class {
        constructor(II) {
          this.view = II, this.timeout = -1, this.set = !0;
          let {
            delay: RI
          } = II.state.facet(xI);
          this.lintTime = Date.now() + RI, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, RI)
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
              sources: RI
            } = II.facet(xI);
            RI.length && function(II, RI, sI) {
              let WI = [],
                QI = -1;
              for (let TI of II) TI.then((sI => {
                WI.push(sI), clearTimeout(QI), WI.length == II.length ? RI(WI) : QI = setTimeout((() => RI(WI)), 200)
              }), sI)
            }(RI.map((II => Promise.resolve(II(this.view)))), (RI => {
              this.view.state.doc == II.doc && this.view.dispatch(function(II, RI) {
                return {
                  effects: lI(II, [AI.of(RI)])
                }
              }(this.view.state, RI.reduce(((II, RI) => II.concat(RI)))))
            }), (II => {
              (0, WI.L)(this.view.state, II)
            }))
          }
        }
        update(II) {
          let RI = II.state.facet(xI);
          (II.docChanged || RI != II.startState.facet(xI) || RI.needsRefresh && RI.needsRefresh(II)) && (this.lintTime = Date.now() + RI.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, RI.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const xI = QI.m.define({
      combine: II => ({
        sources: II.map((II => II.source)).filter((II => null != II)),
        ...(0, QI.S)(II.map((II => II.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: SI,
          tooltipFilter: SI,
          needsRefresh: (II, RI) => II ? RI ? sI => II(sI) || RI(sI) : II : RI,
          hideOn: (II, RI) => II ? RI ? (sI, WI, QI) => II(sI, WI, QI) || RI(sI, WI, QI) : II : RI,
          autoPanel: (II, RI) => II || RI
        })
      })
    });

    function SI(II, RI) {
      return II ? RI ? (sI, WI) => RI(II(sI, WI), WI) : II : RI
    }

    function HI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [xI.of({
        source: II,
        config: RI
      }), bI, FI]
    }

    function pI(II) {
      let RI = [];
      if (II) II: for (let {
          name: sI
        }
        of II) {
        for (let II = 0; II < sI.length; II++) {
          let WI = sI[II];
          if (/[a-zA-Z]/.test(WI) && !RI.some((II => II.toLowerCase() == WI.toLowerCase()))) {
            RI.push(WI);
            continue II
          }
        }
        RI.push("")
      }
      return RI
    }

    function vI(II, RI, sI) {
      var WI;
      let QI = sI ? pI(RI.actions) : [];
      return (0, TI.e)("li", {
        class: "cm-diagnostic cm-diagnostic-" + RI.severity
      }, (0, TI.e)("span", {
        class: "cm-diagnosticText"
      }, RI.renderMessage ? RI.renderMessage(II) : RI.message), null === (WI = RI.actions) || void 0 === WI ? void 0 : WI.map(((sI, WI) => {
        let eI = !1,
          gI = WI => {
            if (WI.preventDefault(), eI) return;
            eI = !0;
            let QI = MI(II.state.field(JI).diagnostics, RI);
            QI && sI.apply(II, QI.from, QI.to)
          },
          {
            name: OI
          } = sI,
          lI = QI[WI] ? OI.indexOf(QI[WI]) : -1,
          AI = lI < 0 ? OI : [OI.slice(0, lI), (0, TI.e)("u", OI.slice(lI, lI + 1)), OI.slice(lI + 1)],
          cI = sI.markClass ? " " + sI.markClass : "";
        return (0, TI.e)("button", {
          type: "button",
          class: "cm-diagnosticAction" + cI,
          onclick: gI,
          onmousedown: gI,
          "aria-label": ` Action: ${OI}${lI<0?"":` (access key "${QI[WI]})"`}.`
        }, AI)
      })), RI.source && (0, TI.e)("div", {
        class: "cm-diagnosticSource"
      }, RI.source))
    }
    class KI extends WI.q {
      constructor(II) {
        super(), this.sev = II
      }
      eq(II) {
        return II.sev == this.sev
      }
      toDOM() {
        return (0, TI.e)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class rI {
      constructor(II, RI) {
        this.diagnostic = RI, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = vI(II, RI, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class dI {
      constructor(II) {
        this.view = II, this.items = [];
        this.list = (0, TI.e)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: RI => {
            if (!(RI.ctrlKey || RI.altKey || RI.metaKey)) {
              if (27 == RI.keyCode) EI(this.view), this.view.focus();
              else if (38 == RI.keyCode || 33 == RI.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == RI.keyCode || 34 == RI.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == RI.keyCode) this.moveSelection(0);
              else if (35 == RI.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == RI.keyCode) this.view.focus();
              else {
                if (!(RI.keyCode >= 65 && RI.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: sI
                  } = this.items[this.selectedIndex], WI = pI(sI.actions);
                  for (let QI = 0; QI < WI.length; QI++)
                    if (WI[QI].toUpperCase().charCodeAt(0) == RI.keyCode) {
                      let RI = MI(this.view.state.field(JI).diagnostics, sI);
                      RI && sI.actions[QI].apply(II, RI.from, RI.to)
                    }
                }
              }
              RI.preventDefault()
            }
          },
          onclick: II => {
            for (let RI = 0; RI < this.items.length; RI++) this.items[RI].dom.contains(II.target) && this.moveSelection(RI)
          }
        }), this.dom = (0, TI.e)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, TI.e)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => EI(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let II = this.view.state.field(JI).selected;
        if (!II) return -1;
        for (let RI = 0; RI < this.items.length; RI++)
          if (this.items[RI].diagnostic == II.diagnostic) return RI;
        return -1
      }
      update() {
        let {
          diagnostics: II,
          selected: RI
        } = this.view.state.field(JI), sI = 0, WI = !1, QI = null, TI = new Set;
        for (II.between(0, this.view.state.doc.length, ((II, eI, gI) => {
            let {
              spec: MI
            } = gI;
            for (let OI of MI.diagnostics) {
              if (TI.has(OI)) continue;
              TI.add(OI);
              let II, eI = -1;
              for (let RI = sI; RI < this.items.length; RI++)
                if (this.items[RI].diagnostic == OI) {
                  eI = RI;
                  break
                } eI < 0 ? (II = new rI(this.view, OI), this.items.splice(sI, 0, II), WI = !0) : (II = this.items[eI], eI > sI && (this.items.splice(sI, eI - sI), WI = !0)), RI && II.diagnostic == RI.diagnostic ? II.dom.hasAttribute("aria-selected") || (II.dom.setAttribute("aria-selected", "true"), QI = II) : II.dom.hasAttribute("aria-selected") && II.dom.removeAttribute("aria-selected"), sI++
            }
          })); sI < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) WI = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new rI(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), WI = !0), QI ? (this.list.setAttribute("aria-activedescendant", QI.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: QI.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: II => {
            let {
              sel: RI,
              panel: sI
            } = II, WI = sI.height / this.list.offsetHeight;
            RI.top < sI.top ? this.list.scrollTop -= (sI.top - RI.top) / WI : RI.bottom > sI.bottom && (this.list.scrollTop += (RI.bottom - sI.bottom) / WI)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), WI && this.sync()
      }
      sync() {
        let II = this.list.firstChild;

        function RI() {
          let RI = II;
          II = RI.nextSibling, RI.remove()
        }
        for (let sI of this.items)
          if (sI.dom.parentNode == this.list) {
            for (; II != sI.dom;) RI();
            II = sI.dom.nextSibling
          } else this.list.insertBefore(sI.dom, II);
        for (; II;) RI()
      }
      moveSelection(II) {
        if (this.selectedIndex < 0) return;
        let RI = MI(this.view.state.field(JI).diagnostics, this.items[II].diagnostic);
        RI && this.view.dispatch({
          selection: {
            anchor: RI.from,
            head: RI.to
          },
          scrollIntoView: !0,
          effects: zI.of(RI)
        })
      }
      static open(II) {
        return new dI(II)
      }
    }

    function jI(II) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(II)}</svg>')`
    }

    function nI(II) {
      return jI(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${II}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const ZI = WI.j.baseTheme({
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
        backgroundImage: nI("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: nI("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: nI("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: nI("#66d")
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

    function LI(II) {
      return "error" == II ? 4 : "warning" == II ? 3 : "info" == II ? 2 : 1
    }

    function CI(II) {
      let RI = "hint",
        sI = 1;
      for (let WI of II) {
        let II = LI(WI.severity);
        II > sI && (sI = II, RI = WI.severity)
      }
      return RI
    }
    WI.n;
    const FI = [JI, WI.j.ws.compute([JI], (II => {
      let {
        selected: RI,
        panel: sI
      } = II.field(JI);
      return RI && sI && RI.from != RI.to ? WI.d.set([qI.range(RI.from, RI.to)]) : WI.d.none
    })), (0, WI.G)(XI, {
      hideOn: OI
    }), ZI]
  },
  56108: (II, RI, sI) => {
    sI.d(RI, {
      d: () => yI,
      e: () => wI,
      h: () => hI
    });
    var WI = sI(56068),
      QI = sI(56066),
      TI = sI(56073);
    const eI = "function" == typeof String.prototype.normalize ? II => II.normalize("NFKD") : II => II;
    class gI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.length,
          QI = arguments.length > 4 ? arguments[4] : void 0,
          TI = arguments.length > 5 ? arguments[5] : void 0;
        this.test = TI, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = II.iterRange(sI, WI), this.bufferStart = sI, this.normalize = QI ? II => QI(eI(II)) : eI, this.query = this.normalize(RI)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, QI.K)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let II = this.peek();
          if (II < 0) return this.done = !0, this;
          let RI = (0, QI.ab)(II),
            sI = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, QI.O)(II);
          let WI = this.normalize(RI);
          if (WI.length)
            for (let QI = 0, TI = sI;; QI++) {
              let II = WI.charCodeAt(QI),
                eI = this.match(II, TI, this.bufferPos + this.bufferStart);
              if (QI == WI.length - 1) {
                if (eI) return this.value = eI, this;
                break
              }
              TI == sI && QI < RI.length && RI.charCodeAt(QI) == II && TI++
            }
        }
      }
      match(II, RI, sI) {
        let WI = null;
        for (let QI = 0; QI < this.matches.length; QI += 2) {
          let RI = this.matches[QI],
            TI = !1;
          this.query.charCodeAt(RI) == II && (RI == this.query.length - 1 ? WI = {
            from: this.matches[QI + 1],
            to: sI
          } : (this.matches[QI]++, TI = !0)), TI || (this.matches.splice(QI, 2), QI -= 2)
        }
        return this.query.charCodeAt(0) == II && (1 == this.query.length ? WI = {
          from: RI,
          to: sI
        } : this.matches.push(1, RI)), WI && this.test && !this.test(WI.from, WI.to, this.buffer, this.bufferStart) && (WI = null), WI
      }
    }
    "undefined" != typeof Symbol && (gI.prototype[Symbol.iterator] = function() {
      return this
    });
    const MI = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      OI = "gm" + (null == /x/.unicode ? "" : "u");
    class lI {
      constructor(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : II.length;
        if (this.text = II, this.to = QI, this.curLine = "", this.done = !1, this.value = MI, /\\[sWDnr]|\n|\r|\[\^/.test(RI)) return new zI(II, RI, sI, WI, QI);
        this.re = new RegExp(RI, OI + ((null === sI || void 0 === sI ? void 0 : sI.ignoreCase) ? "i" : "")), this.test = null === sI || void 0 === sI ? void 0 : sI.test, this.iter = II.iter();
        let TI = II.lineAt(WI);
        this.curLineStart = TI.from, this.matchPos = JI(II, WI), this.getLine(this.curLineStart)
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
          let RI = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (RI) {
            let sI = this.curLineStart + RI.index,
              WI = sI + RI[0].length;
            if (this.matchPos = JI(this.text, WI + (sI == WI ? 1 : 0)), sI == this.curLineStart + this.curLine.length && this.nextLine(), (sI < WI || sI > this.value.to) && (!this.test || this.test(sI, WI, RI))) return this.value = {
              from: sI,
              to: WI,
              match: RI
            }, this;
            II = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), II = 0
          }
        }
      }
    }
    const AI = new WeakMap;
    class cI {
      constructor(II, RI) {
        this.from = II, this.text = RI
      }
      get to() {
        return this.from + this.text.length
      }
      static get(II, RI, sI) {
        let WI = AI.get(II);
        if (!WI || WI.from >= sI || WI.to <= RI) {
          let WI = new cI(RI, II.sliceString(RI, sI));
          return AI.set(II, WI), WI
        }
        if (WI.from == RI && WI.to == sI) return WI;
        let {
          text: QI,
          from: TI
        } = WI;
        return TI > RI && (QI = II.sliceString(RI, TI) + QI, TI = RI), WI.to < sI && (QI += II.sliceString(WI.to, sI)), AI.set(II, new cI(TI, QI)), new cI(RI, QI.slice(RI - TI, sI - TI))
      }
    }
    class zI {
      constructor(II, RI, sI, WI, QI) {
        this.text = II, this.to = QI, this.done = !1, this.value = MI, this.matchPos = JI(II, WI), this.re = new RegExp(RI, OI + ((null === sI || void 0 === sI ? void 0 : sI.ignoreCase) ? "i" : "")), this.test = null === sI || void 0 === sI ? void 0 : sI.test, this.flat = cI.get(II, WI, this.chunkEnd(WI + 5e3))
      }
      chunkEnd(II) {
        return II >= this.to ? this.to : this.text.lineAt(II).to
      }
      next() {
        for (;;) {
          let II = this.re.lastIndex = this.matchPos - this.flat.from,
            RI = this.re.exec(this.flat.text);
          if (RI && !RI[0] && RI.index == II && (this.re.lastIndex = II + 1, RI = this.re.exec(this.flat.text)), RI) {
            let II = this.flat.from + RI.index,
              sI = II + RI[0].length;
            if ((this.flat.to >= this.to || RI.index + RI[0].length <= this.flat.text.length - 10) && (!this.test || this.test(II, sI, RI))) return this.value = {
              from: II,
              to: sI,
              match: RI
            }, this.matchPos = JI(this.text, sI + (II == sI ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = cI.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function JI(II, RI) {
      if (RI >= II.length) return RI;
      let sI, WI = II.lineAt(RI);
      for (; RI < WI.to && (sI = WI.text.charCodeAt(RI - WI.from)) >= 56320 && sI < 57344;) RI++;
      return RI
    }
    "undefined" != typeof Symbol && (lI.prototype[Symbol.iterator] = zI.prototype[Symbol.iterator] = function() {
      return this
    });
    const qI = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      XI = QI.m.define({
        combine: II => (0, QI.S)(II, qI, {
          highlightWordAroundCursor: (II, RI) => II || RI,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function wI(II) {
      let RI = [SI, xI];
      return II && RI.push(XI.of(II)), RI
    }
    const EI = WI.d.mark({
        class: "cm-selectionMatch"
      }),
      kI = WI.d.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function bI(II, RI, sI, WI) {
      return (0 == sI || II(RI.sliceDoc(sI - 1, sI)) != QI.d.Word) && (WI == RI.doc.length || II(RI.sliceDoc(WI, WI + 1)) != QI.d.Word)
    }
    const xI = WI.p.fromClass(class {
        constructor(II) {
          this.ws = this.getDeco(II)
        }
        update(II) {
          (II.selectionSet || II.docChanged || II.viewportChanged) && (this.ws = this.getDeco(II.view))
        }
        getDeco(II) {
          let RI = II.state.facet(XI),
            {
              state: sI
            } = II,
            TI = sI.selection;
          if (TI.AX.length > 1) return WI.d.none;
          let eI, MI = TI.main,
            OI = null;
          if (MI.empty) {
            if (!RI.highlightWordAroundCursor) return WI.d.none;
            let II = sI.wordAt(MI.head);
            if (!II) return WI.d.none;
            OI = sI.charCategorizer(MI.head), eI = sI.sliceDoc(II.from, II.to)
          } else {
            let II = MI.to - MI.from;
            if (II < RI.minSelectionLength || II > 200) return WI.d.none;
            if (RI.wholeWords) {
              if (eI = sI.sliceDoc(MI.from, MI.to), OI = sI.charCategorizer(MI.head), !bI(OI, sI, MI.from, MI.to) || ! function(II, RI, sI, WI) {
                  return II(RI.sliceDoc(sI, sI + 1)) == QI.d.Word && II(RI.sliceDoc(WI - 1, WI)) == QI.d.Word
                }(OI, sI, MI.from, MI.to)) return WI.d.none
            } else if (eI = sI.sliceDoc(MI.from, MI.to), !eI) return WI.d.none
          }
          let lI = [];
          for (let QI of II.msI) {
            let II = new gI(sI.doc, eI, QI.from, QI.to);
            for (; !II.next().done;) {
              let {
                from: QI,
                to: TI
              } = II.value;
              if ((!OI || bI(OI, sI, QI, TI)) && (MI.empty && QI <= MI.from && TI >= MI.to ? lI.push(kI.range(QI, TI)) : (QI >= MI.to || TI <= MI.from) && lI.push(EI.range(QI, TI)), lI.length > RI.maxMatches)) return WI.d.none
            }
          }
          return WI.d.set(lI)
        }
      }, {
        ws: II => II.ws
      }),
      SI = WI.j.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const HI = QI.m.define({
      combine: II => (0, QI.S)(II, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: II => new IR(II),
        scrollToMatch: II => WI.j.scrollIntoView(II)
      })
    });
    class pI {
      constructor(II) {
        this.search = II.search, this.caseSensitive = !!II.caseSensitive, this.literal = !!II.literal, this.regexp = !!II.regexp, this.replace = II.replace || "", this.valid = !!this.search && (!this.regexp || function(II) {
          try {
            return new RegExp(II, OI), !0
          } catch (RI) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!II.wholeWord, this.test = II.test
      }
      unquote(II) {
        return this.literal ? II : II.replace(/\\([nrt\\])/g, ((II, RI) => "n" == RI ? "\n" : "r" == RI ? "\r" : "t" == RI ? "\t" : "\\"))
      }
      eq(II) {
        return this.search == II.search && this.replace == II.replace && this.caseSensitive == II.caseSensitive && this.regexp == II.regexp && this.wholeWord == II.wholeWord && this.test == II.test
      }
      create() {
        return this.regexp ? new ZI(this) : new rI(this)
      }
      getCursor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = II.doc ? II : QI.j.create({
            doc: II
          });
        return null == sI && (sI = WI.doc.length), this.regexp ? dI(this, WI, RI, sI) : KI(this, WI, RI, sI)
      }
    }
    class vI {
      constructor(II) {
        this.spec = II
      }
    }

    function KI(II, RI, sI, WI) {
      let TI;
      var eI, MI;
      return II.wholeWord && (eI = RI.doc, MI = RI.charCategorizer(RI.selection.main.head), TI = (II, RI, sI, WI) => ((WI > II || WI + sI.length < RI) && (WI = Math.max(0, II - 2), sI = eI.sliceString(WI, Math.min(eI.length, RI + 2))), (MI(jI(sI, II - WI)) != QI.d.Word || MI(nI(sI, II - WI)) != QI.d.Word) && (MI(nI(sI, RI - WI)) != QI.d.Word || MI(jI(sI, RI - WI)) != QI.d.Word))), II.test && (TI = function(II, RI, sI) {
        return (WI, QI, TI, eI) => {
          if (sI && !sI(WI, QI, TI, eI)) return !1;
          let gI = WI >= eI && QI <= eI + TI.length ? TI.slice(WI - eI, QI - eI) : RI.doc.sliceString(WI, QI);
          return II(gI, RI, WI, QI)
        }
      }(II.test, RI, TI)), new gI(RI.doc, II.unquoted, sI, WI, II.caseSensitive ? void 0 : II => II.toLowerCase(), TI)
    }
    class rI extends vI {
      constructor(II) {
        super(II)
      }
      nextMatch(II, RI, sI) {
        let WI = KI(this.spec, II, sI, II.doc.length).nextOverlapping();
        if (WI.done) {
          let sI = Math.min(II.doc.length, RI + this.spec.unquoted.length);
          WI = KI(this.spec, II, 0, sI).nextOverlapping()
        }
        return WI.done || WI.value.from == RI && WI.value.to == sI ? null : WI.value
      }
      prevMatchInRange(II, RI, sI) {
        for (let WI = sI;;) {
          let sI = Math.max(RI, WI - 1e4 - this.spec.unquoted.length),
            QI = KI(this.spec, II, sI, WI),
            TI = null;
          for (; !QI.nextOverlapping().done;) TI = QI.value;
          if (TI) return TI;
          if (sI == RI) return null;
          WI -= 1e4
        }
      }
      prevMatch(II, RI, sI) {
        let WI = this.prevMatchInRange(II, 0, RI);
        return WI || (WI = this.prevMatchInRange(II, Math.max(0, sI - this.spec.unquoted.length), II.doc.length)), !WI || WI.from == RI && WI.to == sI ? null : WI
      }
      getReplacement(II) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(II, RI) {
        let sI = KI(this.spec, II, 0, II.doc.length),
          WI = [];
        for (; !sI.next().done;) {
          if (WI.length >= RI) return null;
          WI.push(sI.value)
        }
        return WI
      }
      highlight(II, RI, sI, WI) {
        let QI = KI(this.spec, II, Math.max(0, RI - this.spec.unquoted.length), Math.min(sI + this.spec.unquoted.length, II.doc.length));
        for (; !QI.next().done;) WI(QI.value.from, QI.value.to)
      }
    }

    function dI(II, RI, sI, WI) {
      let TI;
      var eI;
      return II.wholeWord && (eI = RI.charCategorizer(RI.selection.main.head), TI = (II, RI, sI) => !sI[0].length || (eI(jI(sI.input, sI.index)) != QI.d.Word || eI(nI(sI.input, sI.index)) != QI.d.Word) && (eI(nI(sI.input, sI.index + sI[0].length)) != QI.d.Word || eI(jI(sI.input, sI.index + sI[0].length)) != QI.d.Word)), II.test && (TI = function(II, RI, sI) {
        return (WI, QI, TI) => (!sI || sI(WI, QI, TI)) && II(TI[0], RI, WI, QI)
      }(II.test, RI, TI)), new lI(RI.doc, II.search, {
        ignoreCase: !II.caseSensitive,
        test: TI
      }, sI, WI)
    }

    function jI(II, RI) {
      return II.slice((0, QI.Z)(II, RI, !1), RI)
    }

    function nI(II, RI) {
      return II.slice(RI, (0, QI.Z)(II, RI))
    }
    class ZI extends vI {
      nextMatch(II, RI, sI) {
        let WI = dI(this.spec, II, sI, II.doc.length).next();
        return WI.done && (WI = dI(this.spec, II, 0, RI).next()), WI.done ? null : WI.value
      }
      prevMatchInRange(II, RI, sI) {
        for (let WI = 1;; WI++) {
          let QI = Math.max(RI, sI - 1e4 * WI),
            TI = dI(this.spec, II, QI, sI),
            eI = null;
          for (; !TI.next().done;) eI = TI.value;
          if (eI && (QI == RI || eI.from > QI + 10)) return eI;
          if (QI == RI) return null
        }
      }
      prevMatch(II, RI, sI) {
        return this.prevMatchInRange(II, 0, RI) || this.prevMatchInRange(II, sI, II.doc.length)
      }
      getReplacement(II) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((RI, sI) => {
          if ("&" == sI) return II.match[0];
          if ("$" == sI) return "$";
          for (let WI = sI.length; WI > 0; WI--) {
            let RI = +sI.slice(0, WI);
            if (RI > 0 && RI < II.match.length) return II.match[RI] + sI.slice(WI)
          }
          return RI
        }))
      }
      matchAll(II, RI) {
        let sI = dI(this.spec, II, 0, II.doc.length),
          WI = [];
        for (; !sI.next().done;) {
          if (WI.length >= RI) return null;
          WI.push(sI.value)
        }
        return WI
      }
      highlight(II, RI, sI, WI) {
        let QI = dI(this.spec, II, Math.max(0, RI - 250), Math.min(sI + 250, II.doc.length));
        for (; !QI.next().done;) WI(QI.value.from, QI.value.to)
      }
    }
    const LI = QI.y.define(),
      CI = QI.y.define(),
      FI = QI.A.define({
        create: II => new iI(NI(II).create(), null),
        update(II, RI) {
          for (let sI of RI.effects) sI.is(LI) ? II = new iI(sI.value.create(), II.panel) : sI.is(CI) && (II = new iI(II.query, sI.value ? uI : null));
          return II
        },
        provide: II => WI.bb.from(II, (II => II.panel))
      });
    class iI {
      constructor(II, RI) {
        this.query = II, this.panel = RI
      }
    }
    const mI = WI.d.mark({
        class: "cm-searchMatch"
      }),
      VI = WI.d.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      DI = WI.p.fromClass(class {
        constructor(II) {
          this.view = II, this.ws = this.highlight(II.state.field(FI))
        }
        update(II) {
          let RI = II.state.field(FI);
          (RI != II.startState.field(FI) || II.docChanged || II.selectionSet || II.viewportChanged) && (this.ws = this.highlight(RI))
        }
        highlight(II) {
          let {
            query: RI,
            panel: sI
          } = II;
          if (!sI || !RI.spec.valid) return WI.d.none;
          let {
            view: TI
          } = this, eI = new QI.s;
          for (let WI = 0, QI = TI.msI, gI = QI.length; WI < gI; WI++) {
            let {
              from: II,
              to: sI
            } = QI[WI];
            for (; WI < gI - 1 && sI > QI[WI + 1].from - 500;) sI = QI[++WI].to;
            RI.highlight(TI.state, II, sI, ((II, RI) => {
              let sI = TI.state.selection.AX.some((sI => sI.from == II && sI.to == RI));
              eI.add(II, RI, sI ? VI : mI)
            }))
          }
          return eI.finish()
        }
      }, {
        ws: II => II.ws
      });

    function BI(II) {
      return RI => {
        let sI = RI.state.field(FI, !1);
        return sI && sI.query.spec.valid ? II(RI, sI) : PI(RI)
      }
    }
    const tI = BI(((II, RI) => {
        let {
          query: sI
        } = RI, {
          to: WI
        } = II.state.selection.main, TI = sI.nextMatch(II.state, WI, WI);
        if (!TI) return !1;
        let eI = QI.h.single(TI.from, TI.to),
          gI = II.state.facet(HI);
        return II.dispatch({
          selection: eI,
          effects: [QR(II, TI), gI.scrollToMatch(eI.main, II)],
          userEvent: "select.search"
        }), oI(II), !0
      })),
      fI = BI(((II, RI) => {
        let {
          query: sI
        } = RI, {
          state: WI
        } = II, {
          from: TI
        } = WI.selection.main, eI = sI.prevMatch(WI, TI, TI);
        if (!eI) return !1;
        let gI = QI.h.single(eI.from, eI.to),
          MI = II.state.facet(HI);
        return II.dispatch({
          selection: gI,
          effects: [QR(II, eI), MI.scrollToMatch(gI.main, II)],
          userEvent: "select.search"
        }), oI(II), !0
      })),
      YI = BI(((II, RI) => {
        let {
          query: sI
        } = RI, WI = sI.matchAll(II.state, 1e3);
        return !(!WI || !WI.length) && (II.dispatch({
          selection: QI.h.create(WI.map((II => QI.h.range(II.from, II.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      UI = BI(((II, RI) => {
        let {
          query: sI
        } = RI, {
          state: TI
        } = II, {
          from: eI,
          to: gI
        } = TI.selection.main;
        if (TI.readOnly) return !1;
        let MI = sI.nextMatch(TI, eI, eI);
        if (!MI) return !1;
        let OI, lI, AI = MI,
          cI = [],
          zI = [];
        AI.from == eI && AI.to == gI && (lI = TI.toText(sI.getReplacement(AI)), cI.push({
          from: AI.from,
          to: AI.to,
          insert: lI
        }), AI = sI.nextMatch(TI, AI.from, AI.to), zI.push(WI.j.announce.of(TI.phrase("replaced match on line $", TI.doc.lineAt(eI).number) + ".")));
        let JI = II.state.changes(cI);
        return AI && (OI = QI.h.single(AI.from, AI.to).map(JI), zI.push(QR(II, AI)), zI.push(TI.facet(HI).scrollToMatch(OI.main, II))), II.dispatch({
          changes: JI,
          selection: OI,
          effects: zI,
          userEvent: "input.replace"
        }), !0
      })),
      GI = BI(((II, RI) => {
        let {
          query: sI
        } = RI;
        if (II.state.readOnly) return !1;
        let QI = sI.matchAll(II.state, 1e9).map((II => {
          let {
            from: RI,
            to: WI
          } = II;
          return {
            from: RI,
            to: WI,
            insert: sI.getReplacement(II)
          }
        }));
        if (!QI.length) return !1;
        let TI = II.state.phrase("replaced $ matches", QI.length) + ".";
        return II.dispatch({
          changes: QI,
          effects: WI.j.announce.of(TI),
          userEvent: "input.replace.all"
        }), !0
      }));

    function uI(II) {
      return II.state.facet(HI).createPanel(II)
    }

    function NI(II, RI) {
      var sI, WI, QI, TI, eI;
      let gI = II.selection.main,
        MI = gI.empty || gI.to > gI.from + 100 ? "" : II.sliceDoc(gI.from, gI.to);
      if (RI && !MI) return RI;
      let OI = II.facet(HI);
      return new pI({
        search: (null !== (sI = null === RI || void 0 === RI ? void 0 : RI.literal) && void 0 !== sI ? sI : OI.literal) ? MI : MI.replace(/\n/g, "\\n"),
        caseSensitive: null !== (WI = null === RI || void 0 === RI ? void 0 : RI.caseSensitive) && void 0 !== WI ? WI : OI.caseSensitive,
        literal: null !== (QI = null === RI || void 0 === RI ? void 0 : RI.literal) && void 0 !== QI ? QI : OI.literal,
        regexp: null !== (TI = null === RI || void 0 === RI ? void 0 : RI.regexp) && void 0 !== TI ? TI : OI.regexp,
        wholeWord: null !== (eI = null === RI || void 0 === RI ? void 0 : RI.wholeWord) && void 0 !== eI ? eI : OI.wholeWord
      })
    }

    function aI(II) {
      let RI = (0, WI.v)(II, uI);
      return RI && RI.dom.querySelector("[main-field]")
    }

    function oI(II) {
      let RI = aI(II);
      RI && RI == II.root.activeElement && RI.select()
    }
    const PI = II => {
        let RI = II.state.field(FI, !1);
        if (RI && RI.panel) {
          let sI = aI(II);
          if (sI && sI != II.root.activeElement) {
            let WI = NI(II.state, RI.query.spec);
            WI.valid && II.dispatch({
              effects: LI.of(WI)
            }), sI.focus(), sI.select()
          }
        } else II.dispatch({
          effects: [CI.of(!0), RI ? LI.of(NI(II.state, RI.query.spec)) : QI.y.appendConfig.of(eR)]
        });
        return !0
      },
      yI = II => {
        let RI = II.state.field(FI, !1);
        if (!RI || !RI.panel) return !1;
        let sI = (0, WI.v)(II, uI);
        return sI && sI.dom.contains(II.root.activeElement) && II.focus(), II.dispatch({
          effects: CI.of(!1)
        }), !0
      },
      hI = [{
        key: "Mod-f",
        run: PI,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: tI,
        shift: fI,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: tI,
        shift: fI,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: yI,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: II => {
          let {
            state: RI,
            dispatch: sI
          } = II, WI = RI.selection;
          if (WI.AX.length > 1 || WI.main.empty) return !1;
          let {
            from: TI,
            to: eI
          } = WI.main, MI = [], OI = 0;
          for (let lI = new gI(RI.doc, RI.sliceDoc(TI, eI)); !lI.next().done;) {
            if (MI.length > 1e3) return !1;
            lI.value.from == TI && (OI = MI.length), MI.push(QI.h.range(lI.value.from, lI.value.to))
          }
          return sI(RI.update({
            selection: QI.h.create(MI, OI),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: II => {
          let {
            state: RI
          } = II, sI = String(RI.doc.lineAt(II.state.selection.main.head).number), {
            close: TI,
            result: eI
          } = (0, WI.Z)(II, {
            label: RI.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: sI
            },
            focus: !0,
            submitLabel: RI.phrase("go")
          });
          return eI.then((sI => {
            let eI = sI && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(sI.elements.line.value);
            if (!eI) return void II.dispatch({
              effects: TI
            });
            let gI = RI.doc.lineAt(RI.selection.main.head),
              [, MI, OI, lI, AI] = eI,
              cI = lI ? +lI.slice(1) : 0,
              zI = OI ? +OI : gI.number;
            if (OI && AI) {
              let II = zI / 100;
              MI && (II = II * ("-" == MI ? -1 : 1) + gI.number / RI.doc.lines), zI = Math.round(RI.doc.lines * II)
            } else OI && MI && (zI = zI * ("-" == MI ? -1 : 1) + gI.number);
            let JI = RI.doc.line(Math.max(1, Math.min(RI.doc.lines, zI))),
              qI = QI.h.cursor(JI.from + Math.max(0, Math.min(cI, JI.length)));
            II.dispatch({
              effects: [TI, WI.j.scrollIntoView(qI.from, {
                y: "center"
              })],
              selection: qI
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: II => {
          let {
            state: RI,
            dispatch: sI
          } = II, {
            AX: TI
          } = RI.selection;
          if (TI.some((II => II.from === II.to))) return (II => {
            let {
              state: RI,
              dispatch: sI
            } = II, {
              selection: WI
            } = RI, TI = QI.h.create(WI.AX.map((II => RI.wordAt(II.head) || QI.h.cursor(II.head))), WI.mainIndex);
            return !TI.eq(WI) && (sI(RI.update({
              selection: TI
            })), !0)
          })({
            state: RI,
            dispatch: sI
          });
          let eI = RI.sliceDoc(TI[0].from, TI[0].to);
          if (RI.selection.AX.some((II => RI.sliceDoc(II.from, II.to) != eI))) return !1;
          let MI = function(II, RI) {
            let {
              main: sI,
              AX: WI
            } = II.selection, QI = II.wordAt(sI.head), TI = QI && QI.from == sI.from && QI.to == sI.to;
            for (let eI = !1, MI = new gI(II.doc, RI, WI[WI.length - 1].to);;) {
              if (MI.next(), !MI.done) {
                if (eI && WI.some((II => II.from == MI.value.from))) continue;
                if (TI) {
                  let RI = II.wordAt(MI.value.from);
                  if (!RI || RI.from != MI.value.from || RI.to != MI.value.to) continue
                }
                return MI.value
              }
              if (eI) return null;
              MI = new gI(II.doc, RI, 0, Math.max(0, WI[WI.length - 1].from - 1)), eI = !0
            }
          }(RI, eI);
          return !!MI && (sI(RI.update({
            selection: RI.selection.addRange(QI.h.range(MI.from, MI.to), !1),
            effects: WI.j.scrollIntoView(MI.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class IR {
      constructor(II) {
        this.view = II;
        let RI = this.query = II.state.field(FI).query.spec;

        function sI(II, RI, sI) {
          return (0, TI.e)("button", {
            class: "cm-button",
            name: II,
            onclick: RI,
            type: "button"
          }, sI)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, TI.e)("input", {
          value: RI.search,
          placeholder: RR(II, "Find"),
          "aria-label": RR(II, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, TI.e)("input", {
          value: RI.replace,
          placeholder: RR(II, "Replace"),
          "aria-label": RR(II, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, TI.e)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: RI.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, TI.e)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: RI.regexp,
          onchange: this.commit
        }), this.wordField = (0, TI.e)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: RI.wholeWord,
          onchange: this.commit
        }), this.dom = (0, TI.e)("div", {
          onkeydown: II => this.keydown(II),
          class: "cm-search"
        }, [this.searchField, sI("next", (() => tI(II)), [RR(II, "next")]), sI("prev", (() => fI(II)), [RR(II, "previous")]), sI("select", (() => YI(II)), [RR(II, "all")]), (0, TI.e)("label", null, [this.caseField, RR(II, "match case")]), (0, TI.e)("label", null, [this.reField, RR(II, "regexp")]), (0, TI.e)("label", null, [this.wordField, RR(II, "by word")]), ...II.state.readOnly ? [] : [(0, TI.e)("br"), this.replaceField, sI("replace", (() => UI(II)), [RR(II, "replace")]), sI("replaceAll", (() => GI(II)), [RR(II, "replace all")])], (0, TI.e)("button", {
          name: "close",
          onclick: () => yI(II),
          "aria-label": RR(II, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let II = new pI({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        II.eq(this.query) || (this.query = II, this.view.dispatch({
          effects: LI.of(II)
        }))
      }
      keydown(II) {
        (0, WI.V)(this.view, II, "search-panel") ? II.preventDefault(): 13 == II.keyCode && II.target == this.searchField ? (II.preventDefault(), (II.shiftKey ? fI : tI)(this.view)) : 13 == II.keyCode && II.target == this.replaceField && (II.preventDefault(), UI(this.view))
      }
      update(II) {
        for (let RI of II.transactions)
          for (let II of RI.effects) II.is(LI) && !II.value.eq(this.query) && this.setQuery(II.value)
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
        return this.view.state.facet(HI).top
      }
    }

    function RR(II, RI) {
      return II.state.phrase(RI)
    }
    const sR = 30,
      WR = /[\s\.,:;?!]/;

    function QR(II, RI) {
      let {
        from: sI,
        to: QI
      } = RI, TI = II.state.doc.lineAt(sI), eI = II.state.doc.lineAt(QI).to, gI = Math.max(TI.from, sI - sR), MI = Math.min(eI, QI + sR), OI = II.state.sliceDoc(gI, MI);
      if (gI != TI.from)
        for (let WI = 0; WI < sR; WI++)
          if (!WR.test(OI[WI + 1]) && WR.test(OI[WI])) {
            OI = OI.slice(WI);
            break
          } if (MI != eI)
        for (let WI = OI.length - 1; WI > OI.length - sR; WI--)
          if (!WR.test(OI[WI - 1]) && WR.test(OI[WI])) {
            OI = OI.slice(0, WI);
            break
          } return WI.j.announce.of(`${II.state.phrase("current match")}. ${OI} ${II.state.phrase("on line")} ${TI.number}.`)
    }
    const TR = WI.j.baseTheme({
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
      eR = [FI, QI.r.low(DI), TR]
  },
  56068: (II, RI, sI) => {
    sI.d(RI, {
      d: () => ZI,
      f: () => OR,
      j: () => rQ,
      n: () => ge,
      p: () => oR,
      q: () => jI,
      r: () => nT,
      t: () => yQ,
      u: () => gT,
      v: () => yT,
      w: () => aT,
      x: () => ce,
      D: () => kT,
      A: () => Ze,
      E: () => qT,
      G: () => NT,
      H: () => iQ,
      J: () => re,
      L: () => GR,
      O: () => HT,
      R: () => rT,
      V: () => DQ,
      Z: () => We,
      bb: () => se,
      eb: () => tT
    });
    for (var WI = sI(56066), QI = sI(56071), TI = {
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
      }, eI = {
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
      }, gI = "undefined" != typeof navigator && /Mac/.test(navigator.platform), MI = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), OI = 0; OI < 10; OI++) TI[48 + OI] = TI[96 + OI] = String(OI);
    for (OI = 1; OI <= 24; OI++) TI[OI + 111] = "F" + OI;
    for (OI = 65; OI <= 90; OI++) TI[OI] = String.fromCharCode(OI + 32), eI[OI] = String.fromCharCode(OI);
    for (var lI in TI) eI.hasOwnProperty(lI) || (eI[lI] = TI[lI]);
    var AI = sI(56073);
    let cI = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      zI = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const JI = /Edge\/(\d+)/.exec(cI.userAgent),
      qI = /MSIE \d/.test(cI.userAgent),
      XI = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(cI.userAgent),
      wI = !!(qI || XI || JI),
      EI = !wI && /gecko\/(\d+)/i.test(cI.userAgent),
      kI = !wI && /Chrome\/(\d+)/.exec(cI.userAgent),
      bI = "webkitFontSmoothing" in zI.documentElement.style,
      xI = !wI && /Apple Computer/.test(cI.vendor),
      SI = xI && (/Mobile\/\w+/.test(cI.userAgent) || cI.maxTouchPoints > 2);
    var HI = {
      mac: SI || /Mac/.test(cI.platform),
      windows: /Win/.test(cI.platform),
      linux: /Linux|X11/.test(cI.platform),
      ie: wI,
      ie_version: qI ? zI.documentMode || 6 : XI ? +XI[1] : JI ? +JI[1] : 0,
      gecko: EI,
      gecko_version: EI ? +(/Firefox\/(\d+)/.exec(cI.userAgent) || [0, 0])[1] : 0,
      chrome: !!kI,
      chrome_version: kI ? +kI[1] : 0,
      ios: SI,
      android: /Android\b/.test(cI.userAgent),
      webkit: bI,
      webkit_version: bI ? +(/\bAppleWebKit\/(\d+)/.exec(cI.userAgent) || [0, 0])[1] : 0,
      safari: xI,
      safari_version: xI ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(cI.userAgent) || [0, 0])[1] : 0,
      tabSize: null != zI.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function pI(II, RI) {
      for (let sI in II) "class" == sI && RI.class ? RI.class += " " + II.class : "style" == sI && RI.style ? RI.style += ";" + II.style : RI[sI] = II[sI];
      return RI
    }
    const vI = Object.create(null);

    function KI(II, RI, sI) {
      if (II == RI) return !0;
      II || (II = vI), RI || (RI = vI);
      let WI = Object.keys(II),
        QI = Object.keys(RI);
      if (WI.length - (sI && WI.indexOf(sI) > -1 ? 1 : 0) != QI.length - (sI && QI.indexOf(sI) > -1 ? 1 : 0)) return !1;
      for (let TI of WI)
        if (TI != sI && (-1 == QI.indexOf(TI) || II[TI] !== RI[TI])) return !1;
      return !0
    }

    function rI(II, RI, sI) {
      let WI = !1;
      if (RI)
        for (let QI in RI) sI && QI in sI || (WI = !0, "style" == QI ? II.style.cssText = "" : II.removeAttribute(QI));
      if (sI)
        for (let QI in sI) RI && RI[QI] == sI[QI] || (WI = !0, "style" == QI ? II.style.cssText = sI[QI] : II.setAttribute(QI, sI[QI]));
      return WI
    }

    function dI(II) {
      let RI = Object.create(null);
      for (let sI = 0; sI < II.attributes.length; sI++) {
        let WI = II.attributes[sI];
        RI[WI.name] = WI.value
      }
      return RI
    }
    class jI {
      eq(II) {
        return !1
      }
      updateDOM(II, RI, sI) {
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
      coordsAt(II, RI, sI) {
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
    var nI = function(II) {
      return II[II.Text = 0] = "Text", II[II.WidgetBefore = 1] = "WidgetBefore", II[II.WidgetAfter = 2] = "WidgetAfter", II[II.WidgetRange = 3] = "WidgetRange", II
    }(nI || (nI = {}));
    class ZI extends WI.x {
      constructor(II, RI, sI, WI) {
        super(), this.startSide = II, this.endSide = RI, this.widget = sI, this.spec = WI
      }
      get heightRelevant() {
        return !1
      }
      static mark(II) {
        return new LI(II)
      }
      static widget(II) {
        let RI = Math.max(-1e4, Math.min(1e4, II.side || 0)),
          sI = !!II.block;
        return RI += sI && !II.inlineOrder ? RI > 0 ? 3e8 : -4e8 : RI > 0 ? 1e8 : -1e8, new FI(II, RI, RI, sI, II.widget || null, !1)
      }
      static replace(II) {
        let RI, sI, WI = !!II.block;
        if (II.isBlockGap) RI = -5e8, sI = 4e8;
        else {
          let {
            start: QI,
            end: TI
          } = iI(II, WI);
          RI = (QI ? WI ? -3e8 : -1 : 5e8) - 1, sI = 1 + (TI ? WI ? 2e8 : 1 : -6e8)
        }
        return new FI(II, RI, sI, WI, II.widget || null, !0)
      }
      static line(II) {
        return new CI(II)
      }
      static set(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return WI.v.of(II, RI)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    ZI.none = WI.v.empty;
    class LI extends ZI {
      constructor(II) {
        let {
          start: RI,
          end: sI
        } = iI(II);
        super(RI ? -1 : 5e8, sI ? 1 : -6e8, null, II), this.tagName = II.tagName || "span", this.attrs = II.class && II.attributes ? pI(II.attributes, {
          class: II.class
        }) : II.class ? {
          class: II.class
        } : II.attributes || vI
      }
      eq(II) {
        return this == II || II instanceof LI && this.tagName == II.tagName && KI(this.attrs, II.attrs)
      }
      range(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        if (II >= RI) throw new RangeError("Mark decorations may not be empty");
        return super.range(II, RI)
      }
    }
    LI.prototype.point = !1;
    class CI extends ZI {
      constructor(II) {
        super(-2e8, -2e8, null, II)
      }
      eq(II) {
        return II instanceof CI && this.spec.class == II.spec.class && KI(this.spec.attributes, II.spec.attributes)
      }
      range(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        if (RI != II) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(II, RI)
      }
    }
    CI.prototype.mapMode = WI.p.TrackBefore, CI.prototype.point = !0;
    class FI extends ZI {
      constructor(II, RI, sI, QI, TI, eI) {
        super(RI, sI, TI, II), this.block = QI, this.isReplace = eI, this.mapMode = QI ? RI <= 0 ? WI.p.TrackBefore : WI.p.TrackAfter : WI.p.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? nI.WidgetRange : this.startSide <= 0 ? nI.WidgetBefore : nI.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(II) {
        return II instanceof FI && (RI = this.widget, sI = II.widget, RI == sI || !!(RI && sI && RI.compare(sI))) && this.block == II.block && this.startSide == II.startSide && this.endSide == II.endSide;
        var RI, sI
      }
      range(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        if (this.isReplace && (II > RI || II == RI && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && RI != II) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(II, RI)
      }
    }

    function iI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: sI,
          inclusiveEnd: WI
        } = II;
      return null == sI && (sI = II.inclusive), null == WI && (WI = II.inclusive), {
        start: null !== sI && void 0 !== sI ? sI : RI,
        end: null !== WI && void 0 !== WI ? WI : RI
      }
    }

    function mI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        QI = sI.length - 1;
      QI >= 0 && sI[QI] + WI >= II ? sI[QI] = Math.max(sI[QI], RI) : sI.push(II, RI)
    }
    FI.prototype.point = !0;
    class VI extends WI.x {
      constructor(II, RI) {
        super(), this.tagName = II, this.attributes = RI
      }
      eq(II) {
        return II == this || II instanceof VI && this.tagName == II.tagName && KI(this.attributes, II.attributes)
      }
      static create(II) {
        return new VI(II.tagName, II.attributes || vI)
      }
      static set(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return WI.v.of(II, RI)
      }
    }

    function DI(II) {
      let RI;
      return RI = 11 == II.nodeType ? II.getSelection ? II : II.ownerDocument : II, RI.getSelection()
    }

    function BI(II, RI) {
      return !!RI && (II == RI || II.contains(1 != RI.nodeType ? RI.parentNode : RI))
    }

    function tI(II, RI) {
      if (!RI.anchorNode) return !1;
      try {
        return BI(II, RI.anchorNode)
      } catch (sI) {
        return !1
      }
    }

    function fI(II) {
      return 3 == II.nodeType ? WR(II, 0, II.nodeValue.length).getClientRects() : 1 == II.nodeType ? II.getClientRects() : []
    }

    function YI(II, RI, sI, WI) {
      return !!sI && (uI(II, RI, sI, WI, -1) || uI(II, RI, sI, WI, 1))
    }

    function UI(II) {
      for (var RI = 0;; RI++)
        if (!(II = II.previousSibling)) return RI
    }

    function GI(II) {
      return 1 == II.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(II.nodeName)
    }

    function uI(II, RI, sI, WI, QI) {
      for (;;) {
        if (II == sI && RI == WI) return !0;
        if (RI == (QI < 0 ? 0 : NI(II))) {
          if ("DIV" == II.nodeName) return !1;
          let sI = II.parentNode;
          if (!sI || 1 != sI.nodeType) return !1;
          RI = UI(II) + (QI < 0 ? 0 : 1), II = sI
        } else {
          if (1 != II.nodeType) return !1;
          if (1 == (II = II.childNodes[RI + (QI < 0 ? -1 : 0)]).nodeType && "false" == II.contentEditable) return !1;
          RI = QI < 0 ? NI(II) : 0
        }
      }
    }

    function NI(II) {
      return 3 == II.nodeType ? II.nodeValue.length : II.childNodes.length
    }

    function aI(II, RI) {
      let sI = RI ? II.left : II.right;
      return {
        left: sI,
        right: sI,
        top: II.top,
        bottom: II.bottom
      }
    }

    function oI(II) {
      let RI = II.visualViewport;
      return RI ? {
        left: 0,
        right: RI.width,
        top: 0,
        bottom: RI.height
      } : {
        left: 0,
        right: II.innerWidth,
        top: 0,
        bottom: II.innerHeight
      }
    }

    function PI(II, RI) {
      let sI = RI.width / II.offsetWidth,
        WI = RI.height / II.offsetHeight;
      return (sI > .995 && sI < 1.005 || !isFinite(sI) || Math.abs(RI.width - II.offsetWidth) < 1) && (sI = 1), (WI > .995 && WI < 1.005 || !isFinite(WI) || Math.abs(RI.height - II.offsetHeight) < 1) && (WI = 1), {
        scaleX: sI,
        scaleY: WI
      }
    }

    function yI(II) {
      let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        sI = II.ownerDocument,
        WI = null,
        QI = null;
      for (let TI = II.parentNode; TI && (TI != sI.body && (RI && !WI || !QI));)
        if (1 == TI.nodeType) !QI && TI.scrollHeight > TI.clientHeight && (QI = TI), RI && !WI && TI.scrollWidth > TI.clientWidth && (WI = TI), TI = TI.assignedSlot || TI.parentNode;
        else {
          if (11 != TI.nodeType) break;
          TI = TI.host
        } return {
        x: WI,
        y: QI
      }
    }
    VI.prototype.startSide = VI.prototype.endSide = -1;
    class hI {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(II) {
        return this.anchorNode == II.anchorNode && this.anchorOffset == II.anchorOffset && this.focusNode == II.focusNode && this.focusOffset == II.focusOffset
      }
      setRange(II) {
        let {
          anchorNode: RI,
          focusNode: sI
        } = II;
        this.set(RI, Math.min(II.anchorOffset, RI ? NI(RI) : 0), sI, Math.min(II.focusOffset, sI ? NI(sI) : 0))
      }
      set(II, RI, sI, WI) {
        this.anchorNode = II, this.anchorOffset = RI, this.focusNode = sI, this.focusOffset = WI
      }
    }
    let IR, RR = null;

    function sR(II) {
      if (II.setActive) return II.setActive();
      if (RR) return II.focus(RR);
      let RI = [];
      for (let sI = II; sI && (RI.push(sI, sI.scrollTop, sI.scrollLeft), sI != sI.ownerDocument); sI = sI.parentNode);
      if (II.focus(null == RR ? {
          get preventScroll() {
            return RR = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !RR) {
        RR = !1;
        for (let II = 0; II < RI.length;) {
          let sI = RI[II++],
            WI = RI[II++],
            QI = RI[II++];
          sI.scrollTop != WI && (sI.scrollTop = WI), sI.scrollLeft != QI && (sI.scrollLeft = QI)
        }
      }
    }

    function WR(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RI,
        WI = IR || (IR = document.createRange());
      return WI.setEnd(II, sI), WI.setStart(II, RI), WI
    }

    function QR(II, RI, sI, WI) {
      let QI = {
        key: RI,
        code: RI,
        keyCode: sI,
        which: sI,
        cancelable: !0
      };
      WI && ({
        altKey: QI.altKey,
        ctrlKey: QI.ctrlKey,
        shiftKey: QI.shiftKey,
        metaKey: QI.metaKey
      } = WI);
      let TI = new KeyboardEvent("keydown", QI);
      TI.synthetic = !0, II.dispatchEvent(TI);
      let eI = new KeyboardEvent("keyup", QI);
      return eI.synthetic = !0, II.dispatchEvent(eI), TI.defaultPrevented || eI.defaultPrevented
    }

    function TR(II) {
      return II instanceof Window ? II.pageYOffset > Math.max(0, II.document.documentElement.scrollHeight - II.innerHeight - 4) : II.scrollTop > Math.max(1, II.scrollHeight - II.clientHeight - 4)
    }

    function eR(II, RI) {
      for (let sI = II, WI = RI;;) {
        if (3 == sI.nodeType && WI > 0) return {
          node: sI,
          offset: WI
        };
        if (1 == sI.nodeType && WI > 0) {
          if ("false" == sI.contentEditable) return null;
          sI = sI.childNodes[WI - 1], WI = NI(sI)
        } else {
          if (!sI.parentNode || GI(sI)) return null;
          WI = UI(sI), sI = sI.parentNode
        }
      }
    }

    function gR(II, RI) {
      for (let sI = II, WI = RI;;) {
        if (3 == sI.nodeType && WI < sI.nodeValue.length) return {
          node: sI,
          offset: WI
        };
        if (1 == sI.nodeType && WI < sI.childNodes.length) {
          if ("false" == sI.contentEditable) return null;
          sI = sI.childNodes[WI], WI = 0
        } else {
          if (!sI.parentNode || GI(sI)) return null;
          WI = UI(sI) + 1, sI = sI.parentNode
        }
      }
    }
    HI.safari && HI.safari_version >= 26 && (RR = !1);
    class MR {
      constructor(II, RI) {
        let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = II, this.offset = RI, this.precise = sI
      }
      static before(II, RI) {
        return new MR(II.parentNode, UI(II), RI)
      }
      static after(II, RI) {
        return new MR(II.parentNode, UI(II) + 1, RI)
      }
    }
    var OR = function(II) {
      return II[II.LTR = 0] = "LTR", II[II.RTL = 1] = "RTL", II
    }(OR || (OR = {}));
    const lR = OR.LTR,
      AR = OR.RTL;

    function cR(II) {
      let RI = [];
      for (let sI = 0; sI < II.length; sI++) RI.push(1 << +II[sI]);
      return RI
    }
    const zR = cR("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      JR = cR("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      qR = Object.create(null),
      XR = [];
    for (let Le of ["()", "[]", "{}"]) {
      let II = Le.charCodeAt(0),
        RI = Le.charCodeAt(1);
      qR[II] = RI, qR[RI] = -II
    }

    function wR(II) {
      return II <= 247 ? zR[II] : 1424 <= II && II <= 1524 ? 2 : 1536 <= II && II <= 1785 ? JR[II - 1536] : 1774 <= II && II <= 2220 ? 4 : 8192 <= II && II <= 8204 ? 256 : 64336 <= II && II <= 65023 ? 4 : 1
    }
    const ER = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class kR {
      get dir() {
        return this.level % 2 ? AR : lR
      }
      constructor(II, RI, sI) {
        this.from = II, this.to = RI, this.level = sI
      }
      side(II, RI) {
        return this.dir == RI == II ? this.to : this.from
      }
      forward(II, RI) {
        return II == (this.dir == RI)
      }
      static find(II, RI, sI, WI) {
        let QI = -1;
        for (let TI = 0; TI < II.length; TI++) {
          let eI = II[TI];
          if (eI.from <= RI && eI.to >= RI) {
            if (eI.level == sI) return TI;
            (QI < 0 || (0 != WI ? WI < 0 ? eI.from < RI : eI.to > RI : II[QI].level > eI.level)) && (QI = TI)
          }
        }
        if (QI < 0) throw new RangeError("Index out of range");
        return QI
      }
    }

    function bR(II, RI) {
      if (II.length != RI.length) return !1;
      for (let sI = 0; sI < II.length; sI++) {
        let WI = II[sI],
          QI = RI[sI];
        if (WI.from != QI.from || WI.to != QI.to || WI.direction != QI.direction || !bR(WI.inner, QI.inner)) return !1
      }
      return !0
    }
    const xR = [];

    function SR(II, RI, sI, WI, QI, TI, eI) {
      let gI = WI % 2 ? 2 : 1;
      if (WI % 2 == QI % 2)
        for (let MI = RI, OI = 0; MI < sI;) {
          let RI = !0,
            lI = !1;
          if (OI == TI.length || MI < TI[OI].from) {
            let II = xR[MI];
            II != gI && (RI = !1, lI = 16 == II)
          }
          let AI = RI || 1 != gI ? null : [],
            cI = RI ? WI : WI + 1,
            zI = MI;
          II: for (;;)
            if (OI < TI.length && zI == TI[OI].from) {
              if (lI) break II;
              let JI = TI[OI];
              if (!RI)
                for (let II = JI.to, RI = OI + 1;;) {
                  if (II == sI) break II;
                  if (!(RI < TI.length && TI[RI].from == II)) {
                    if (xR[II] == gI) break II;
                    break
                  }
                  II = TI[RI++].to
                }
              if (OI++, AI) AI.push(JI);
              else {
                JI.from > MI && eI.push(new kR(MI, JI.from, cI)), HR(II, JI.direction == lR != !(cI % 2) ? WI + 1 : WI, QI, JI.inner, JI.from, JI.to, eI), MI = JI.to
              }
              zI = JI.to
            } else {
              if (zI == sI || (RI ? xR[zI] != gI : xR[zI] == gI)) break;
              zI++
            } AI ? SR(II, MI, zI, WI + 1, QI, AI, eI) : MI < zI && eI.push(new kR(MI, zI, cI)), MI = zI
        } else
          for (let MI = sI, OI = TI.length; MI > RI;) {
            let sI = !0,
              lI = !1;
            if (!OI || MI > TI[OI - 1].to) {
              let II = xR[MI - 1];
              II != gI && (sI = !1, lI = 16 == II)
            }
            let AI = sI || 1 != gI ? null : [],
              cI = sI ? WI : WI + 1,
              zI = MI;
            II: for (;;)
              if (OI && zI == TI[OI - 1].to) {
                if (lI) break II;
                let JI = TI[--OI];
                if (!sI)
                  for (let II = JI.from, sI = OI;;) {
                    if (II == RI) break II;
                    if (!sI || TI[sI - 1].to != II) {
                      if (xR[II - 1] == gI) break II;
                      break
                    }
                    II = TI[--sI].from
                  }
                if (AI) AI.push(JI);
                else {
                  JI.to < MI && eI.push(new kR(JI.to, MI, cI)), HR(II, JI.direction == lR != !(cI % 2) ? WI + 1 : WI, QI, JI.inner, JI.from, JI.to, eI), MI = JI.from
                }
                zI = JI.from
              } else {
                if (zI == RI || (sI ? xR[zI - 1] != gI : xR[zI - 1] == gI)) break;
                zI--
              } AI ? SR(II, zI, MI, WI + 1, QI, AI, eI) : zI < MI && eI.push(new kR(zI, MI, cI)), MI = zI
          }
    }

    function HR(II, RI, sI, WI, QI, TI, eI) {
      let gI = RI % 2 ? 2 : 1;
      ! function(II, RI, sI, WI, QI) {
        for (let TI = 0; TI <= WI.length; TI++) {
          let eI = TI ? WI[TI - 1].to : RI,
            gI = TI < WI.length ? WI[TI].from : sI,
            MI = TI ? 256 : QI;
          for (let RI = eI, sI = MI, WI = MI; RI < gI; RI++) {
            let QI = wR(II.charCodeAt(RI));
            512 == QI ? QI = sI : 8 == QI && 4 == WI && (QI = 16), xR[RI] = 4 == QI ? 2 : QI, 7 & QI && (WI = QI), sI = QI
          }
          for (let II = eI, RI = MI, WI = MI; II < gI; II++) {
            let QI = xR[II];
            if (128 == QI) II < gI - 1 && RI == xR[II + 1] && 24 & RI ? QI = xR[II] = RI : xR[II] = 256;
            else if (64 == QI) {
              let QI = II + 1;
              for (; QI < gI && 64 == xR[QI];) QI++;
              let TI = II && 8 == RI || QI < sI && 8 == xR[QI] ? 1 == WI ? 1 : 8 : 256;
              for (let RI = II; RI < QI; RI++) xR[RI] = TI;
              II = QI - 1
            } else 8 == QI && 1 == WI && (xR[II] = 1);
            RI = QI, 7 & QI && (WI = QI)
          }
        }
      }(II, QI, TI, WI, gI),
      function(II, RI, sI, WI, QI) {
        let TI = 1 == QI ? 2 : 1;
        for (let eI = 0, gI = 0, MI = 0; eI <= WI.length; eI++) {
          let OI = eI ? WI[eI - 1].to : RI,
            lI = eI < WI.length ? WI[eI].from : sI;
          for (let RI, sI, WI, eI = OI; eI < lI; eI++)
            if (sI = qR[RI = II.charCodeAt(eI)])
              if (sI < 0) {
                for (let II = gI - 3; II >= 0; II -= 3)
                  if (XR[II + 1] == -sI) {
                    let RI = XR[II + 2],
                      sI = 2 & RI ? QI : 4 & RI ? 1 & RI ? TI : QI : 0;
                    sI && (xR[eI] = xR[XR[II]] = sI), gI = II;
                    break
                  }
              } else {
                if (189 == XR.length) break;
                XR[gI++] = eI, XR[gI++] = RI, XR[gI++] = MI
              }
          else if (2 == (WI = xR[eI]) || 1 == WI) {
            let II = WI == QI;
            MI = II ? 0 : 1;
            for (let RI = gI - 3; RI >= 0; RI -= 3) {
              let sI = XR[RI + 2];
              if (2 & sI) break;
              if (II) XR[RI + 2] |= 2;
              else {
                if (4 & sI) break;
                XR[RI + 2] |= 4
              }
            }
          }
        }
      }(II, QI, TI, WI, gI),
      function(II, RI, sI, WI) {
        for (let QI = 0, TI = WI; QI <= sI.length; QI++) {
          let eI = QI ? sI[QI - 1].to : II,
            gI = QI < sI.length ? sI[QI].from : RI;
          for (let MI = eI; MI < gI;) {
            let eI = xR[MI];
            if (256 == eI) {
              let eI = MI + 1;
              for (;;)
                if (eI == gI) {
                  if (QI == sI.length) break;
                  eI = sI[QI++].to, gI = QI < sI.length ? sI[QI].from : RI
                } else {
                  if (256 != xR[eI]) break;
                  eI++
                } let OI = 1 == TI,
                lI = OI == (1 == (eI < RI ? xR[eI] : WI)) ? OI ? 1 : 2 : WI;
              for (let RI = eI, WI = QI, TI = WI ? sI[WI - 1].to : II; RI > MI;) RI == TI && (RI = sI[--WI].from, TI = WI ? sI[WI - 1].to : II), xR[--RI] = lI;
              MI = eI
            } else TI = eI, MI++
          }
        }
      }(QI, TI, WI, gI), SR(II, QI, TI, RI, sI, WI, eI)
    }

    function pR(II, RI, sI) {
      if (!II) return [new kR(0, 0, RI == AR ? 1 : 0)];
      if (RI == lR && !sI.length && !ER.test(II)) return vR(II.length);
      if (sI.length)
        for (; II.length > xR.length;) xR[xR.length] = 256;
      let WI = [],
        QI = RI == lR ? 0 : 1;
      return HR(II, QI, QI, sI, 0, II.length, WI), WI
    }

    function vR(II) {
      return [new kR(0, II, 0)]
    }
    let KR = "";

    function rR(II, RI, sI, QI, TI) {
      var eI;
      let gI = QI.head - II.from,
        MI = kR.find(RI, gI, null !== (eI = QI.bidiLevel) && void 0 !== eI ? eI : -1, QI.assoc),
        OI = RI[MI],
        lI = OI.side(TI, sI);
      if (gI == lI) {
        let II = MI += TI ? 1 : -1;
        if (II < 0 || II >= RI.length) return null;
        OI = RI[MI = II], gI = OI.side(!TI, sI), lI = OI.side(TI, sI)
      }
      let AI = (0, WI.Z)(II.text, gI, OI.forward(TI, sI));
      (AI < OI.from || AI > OI.to) && (AI = lI), KR = II.text.slice(Math.min(gI, AI), Math.max(gI, AI));
      let cI = MI == (TI ? RI.length - 1 : 0) ? null : RI[MI + (TI ? 1 : -1)];
      return cI && AI == lI && cI.level + (TI ? 0 : 1) < OI.level ? WI.h.cursor(cI.side(!TI, sI) + II.from, cI.forward(TI, sI) ? 1 : -1, cI.level) : WI.h.cursor(AI + II.from, OI.forward(TI, sI) ? -1 : 1, OI.level)
    }

    function dR(II, RI, sI) {
      for (let WI = RI; WI < sI; WI++) {
        let RI = wR(II.charCodeAt(WI));
        if (1 == RI) return lR;
        if (2 == RI || 4 == RI) return AR
      }
      return lR
    }
    const jR = WI.m.define(),
      nR = WI.m.define(),
      ZR = WI.m.define(),
      LR = WI.m.define(),
      CR = WI.m.define(),
      FR = WI.m.define(),
      iR = WI.m.define(),
      mR = WI.m.define(),
      VR = WI.m.define(),
      DR = WI.m.define({
        combine: II => II.some((II => II))
      }),
      BR = WI.m.define({
        combine: II => II.some((II => II))
      }),
      tR = WI.m.define();
    class fR {
      constructor(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = II, this.y = RI, this.x = sI, this.yMargin = WI, this.xMargin = QI, this.isSnapshot = TI
      }
      map(II) {
        return II.empty ? this : new fR(this.range.map(II), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(II) {
        return this.range.to <= II.doc.length ? this : new fR(WI.h.cursor(II.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const YR = WI.y.define({
        map: (II, RI) => II.map(RI)
      }),
      UR = WI.y.define();

    function GR(II, RI, sI) {
      let WI = II.facet(LR);
      WI.length ? WI[0](RI) : window.onerror && window.onerror(String(RI), sI, void 0, void 0, RI) || (sI ? console.error(sI + ":", RI) : console.error(RI))
    }
    const uR = WI.m.define({
      combine: II => !II.length || II[0]
    });
    let NR = 0;
    const aR = WI.m.define({
      combine: II => II.filter(((RI, sI) => {
        for (let WI = 0; WI < sI; WI++)
          if (II[WI].plugin == RI.plugin) return !1;
        return !0
      }))
    });
    class oR {
      constructor(II, RI, sI, WI, QI) {
        this.id = II, this.create = RI, this.domEventHandlers = sI, this.domEventObservers = WI, this.baseExtensions = QI(this), this.extension = this.baseExtensions.concat(aR.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(II) {
        return this.baseExtensions.concat(aR.of({
          plugin: this,
          arg: II
        }))
      }
      static define(II, RI) {
        const {
          eventHandlers: sI,
          eventObservers: WI,
          provide: QI,
          ws: TI
        } = RI || {};
        return new oR(NR++, II, sI, WI, (II => {
          let RI = [];
          return TI && RI.push(Is.of((RI => {
            let sI = RI.plugin(II);
            return sI ? TI(sI) : ZI.none
          }))), QI && RI.push(QI(II)), RI
        }))
      }
      static fromClass(II, RI) {
        return oR.define(((RI, sI) => new II(RI, sI)), RI)
      }
    }
    class PR {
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
            } catch (RI) {
              if (GR(II.state, RI, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (sI) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(II, this.spec.arg)
        } catch (RI) {
          GR(II.state, RI, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(II) {
        var RI;
        if (null === (RI = this.value) || void 0 === RI ? void 0 : RI.destroy) try {
          this.value.destroy()
        } catch (sI) {
          GR(II.state, sI, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const yR = WI.m.define(),
      hR = WI.m.define(),
      Is = WI.m.define(),
      Rs = WI.m.define(),
      ss = WI.m.define(),
      Ws = WI.m.define(),
      Qs = WI.m.define();

    function Ts(II, RI) {
      let sI = II.state.facet(Qs);
      if (!sI.length) return sI;
      let QI = sI.map((RI => RI instanceof Function ? RI(II) : RI)),
        TI = [];
      return WI.v.spans(QI, RI.from, RI.to, {
        point() {},
        span(II, sI, WI, QI) {
          let eI = II - RI.from,
            gI = sI - RI.from,
            MI = TI;
          for (let TI = WI.length - 1; TI >= 0; TI--, QI--) {
            let II, sI = WI[TI].spec.bidiIsolate;
            if (null == sI && (sI = dR(RI.text, eI, gI)), QI > 0 && MI.length && (II = MI[MI.length - 1]).to == eI && II.direction == sI) II.to = gI, MI = II.inner;
            else {
              let II = {
                from: eI,
                to: gI,
                direction: sI,
                inner: []
              };
              MI.push(II), MI = II.inner
            }
          }
        }
      }), TI
    }
    const es = WI.m.define();

    function gs(II) {
      let RI = 0,
        sI = 0,
        WI = 0,
        QI = 0;
      for (let TI of II.state.facet(es)) {
        let eI = TI(II);
        eI && (null != eI.left && (RI = Math.max(RI, eI.left)), null != eI.right && (sI = Math.max(sI, eI.right)), null != eI.top && (WI = Math.max(WI, eI.top)), null != eI.bottom && (QI = Math.max(QI, eI.bottom)))
      }
      return {
        left: RI,
        right: sI,
        top: WI,
        bottom: QI
      }
    }
    const Ms = WI.m.define();
    class Os {
      constructor(II, RI, sI, WI) {
        this.fromA = II, this.toA = RI, this.fromB = sI, this.toB = WI
      }
      join(II) {
        return new Os(Math.min(this.fromA, II.fromA), Math.max(this.toA, II.toA), Math.min(this.fromB, II.fromB), Math.max(this.toB, II.toB))
      }
      addToSet(II) {
        let RI = II.length,
          sI = this;
        for (; RI > 0; RI--) {
          let WI = II[RI - 1];
          if (!(WI.fromA > sI.toA)) {
            if (WI.toA < sI.fromA) break;
            sI = sI.join(WI), II.splice(RI - 1, 1)
          }
        }
        return II.splice(RI, 0, sI), II
      }
      static extendWithRanges(II, RI) {
        if (0 == RI.length) return II;
        let sI = [];
        for (let WI = 0, QI = 0, TI = 0;;) {
          let eI = WI < II.length ? II[WI].fromB : 1e9,
            gI = QI < RI.length ? RI[QI] : 1e9,
            MI = Math.min(eI, gI);
          if (1e9 == MI) break;
          let OI = MI + TI,
            lI = MI,
            AI = OI;
          for (;;)
            if (QI < RI.length && RI[QI] <= lI) {
              let sI = RI[QI + 1];
              QI += 2, lI = Math.max(lI, sI);
              for (let RI = WI; RI < II.length && II[RI].fromB <= lI; RI++) TI = II[RI].toA - II[RI].toB;
              AI = Math.max(AI, sI + TI)
            } else {
              if (!(WI < II.length && II[WI].fromB <= lI)) break;
              {
                let RI = II[WI++];
                lI = Math.max(lI, RI.toB), AI = Math.max(AI, RI.toA), TI = RI.toA - RI.toB
              }
            } sI.push(new Os(OI, AI, MI, lI))
        }
        return sI
      }
    }
    class ls {
      constructor(II, RI, sI) {
        this.view = II, this.state = RI, this.transactions = sI, this.flags = 0, this.startState = II.state, this.changes = WI.ChangeSet.empty(this.startState.doc.length);
        for (let WI of sI) this.changes = this.changes.compose(WI.changes);
        let QI = [];
        this.changes.iterChangedRanges(((II, RI, sI, WI) => QI.push(new Os(II, RI, sI, WI)))), this.changedRanges = QI
      }
      static create(II, RI, sI) {
        return new ls(II, RI, sI)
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
    const As = [];
    class cs {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = II, this.length = RI, this.flags = sI, this.parent = null, II.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return As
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
          II && function(II, RI) {
            for (let sI = II.attributes.length - 1; sI >= 0; sI--) {
              let WI = II.attributes[sI].name;
              null == RI[WI] && II.removeAttribute(WI)
            }
            for (let sI in RI) {
              let WI = RI[sI];
              "style" == sI ? II.style.cssText = WI : II.getAttribute(sI) != WI && II.setAttribute(sI, WI)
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
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let sI of this.children) {
          if (sI == II) return RI;
          RI += sI.length + sI.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(II) {
        return this.posBefore(II) + II.length
      }
      covers(II) {
        return !0
      }
      coordsIn(II, RI) {
        return null
      }
      domPosFor(II, RI) {
        let sI = UI(this.dom),
          WI = this.length ? II > 0 : RI > 0;
        return new MR(this.parent.dom, sI + (WI ? 1 : 0), 0 == II || II == this.length)
      }
      markDirty(II) {
        this.flags &= -3, II && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let II = this; II; II = II.parent)
          if (II instanceof Xs) return II;
        return null
      }
      static get(II) {
        return II.cmTile
      }
    }
    class zs extends cs {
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
        let RI, sI = this.dom,
          WI = null,
          QI = (null === II || void 0 === II ? void 0 : II.node) == sI ? II : null,
          TI = 0;
        for (let eI of this.children) {
          if (eI.sync(II), TI += eI.length + eI.breakAfter, RI = WI ? WI.nextSibling : sI.firstChild, QI && RI != eI.dom && (QI.written = !0), eI.dom.parentNode == sI)
            for (; RI && RI != eI.dom;) RI = qs(RI);
          else sI.insertBefore(eI.dom, RI);
          WI = eI.dom
        }
        for (RI = WI ? WI.nextSibling : sI.firstChild, QI && RI && (QI.written = !0); RI;) RI = qs(RI);
        this.length = TI
      }
    }

    function qs(II) {
      let RI = II.nextSibling;
      return II.parentNode.removeChild(II), RI
    }
    class Xs extends zs {
      constructor(II, RI) {
        super(RI), this.view = II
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
          let RI = cs.get(II);
          if (RI && this.owns(RI)) return RI;
          II = II.parentNode
        }
      }
      blockTiles(II) {
        for (let RI = [], sI = this, WI = 0, QI = 0;;)
          if (WI == sI.children.length) {
            if (!RI.length) return;
            sI = sI.parent, sI.breakAfter && QI++, WI = RI.pop()
          } else {
            let TI = sI.children[WI++];
            if (TI instanceof ws) RI.push(WI), sI = TI, WI = 0;
            else {
              let RI = QI + TI.length,
                sI = II(TI, QI);
              if (void 0 !== sI) return sI;
              QI = RI + TI.breakAfter
            }
          }
      }
      resolveBlock(II, RI) {
        let sI, WI, QI = -1,
          TI = -1;
        if (this.blockTiles(((eI, gI) => {
            let MI = gI + eI.length;
            if (II >= gI && II <= MI) {
              if (eI.isWidget() && RI >= -1 && RI <= 1) {
                if (32 & eI.flags) return !0;
                16 & eI.flags && (sI = void 0)
              }(gI < II || II == MI && (RI < -1 ? eI.length : eI.covers(1))) && (!sI || !eI.isWidget() && sI.isWidget()) && (sI = eI, QI = II - gI), (MI > II || II == gI && (RI > 1 ? eI.length : eI.covers(-1))) && (!WI || !eI.isWidget() && WI.isWidget()) && (WI = eI, TI = II - gI)
            }
          })), !sI && !WI) throw new Error("No tile at position " + II);
        return sI && RI < 0 || !WI ? {
          tile: sI,
          offset: QI
        } : {
          tile: WI,
          offset: TI
        }
      }
    }
    class ws extends zs {
      constructor(II, RI) {
        super(II), this.wrapper = RI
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
      static of (II, RI) {
        let sI = new ws(RI || document.createElement(II.tagName), II);
        return RI || (sI.flags |= 4), sI
      }
    }
    class Es extends zs {
      constructor(II, RI) {
        super(II), this.attrs = RI
      }
      isLine() {
        return !0
      }
      static start(II, RI, sI) {
        let WI = new Es(RI || document.createElement("div"), II);
        return RI && sI || (WI.flags |= 4), WI
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(II, RI, sI) {
        let WI = null,
          QI = -1,
          TI = null,
          eI = -1;
        ! function II(gI, MI) {
          for (let OI = 0, lI = 0; OI < gI.children.length && lI <= MI; OI++) {
            let AI = gI.children[OI],
              cI = lI + AI.length;
            cI >= MI && (AI.isComposite() ? II(AI, MI - lI) : (!TI || TI.isHidden && (RI > 0 || sI && ks(TI, AI))) && (cI > MI || 32 & AI.flags) ? (TI = AI, eI = MI - lI) : (lI < MI || 16 & AI.flags && !AI.isHidden) && (WI = AI, QI = MI - lI)), lI = cI
          }
        }(this, II);
        let gI = (RI < 0 ? WI : TI) || WI || TI;
        return gI ? {
          tile: gI,
          offset: gI == WI ? QI : eI
        } : null
      }
      coordsIn(II, RI) {
        let sI = this.resolveInline(II, RI, !0);
        return sI ? sI.tile.coordsIn(Math.max(0, sI.offset), RI) : function(II) {
          let RI = II.dom.lastChild;
          if (!RI) return II.dom.getBoundingClientRect();
          let sI = fI(RI);
          return sI[sI.length - 1] || null
        }(this)
      }
      domIn(II, RI) {
        let sI = this.resolveInline(II, RI);
        if (sI) {
          let {
            tile: II,
            offset: WI
          } = sI;
          if (this.dom.contains(II.dom)) return II.isText() ? new MR(II.dom, Math.min(II.dom.nodeValue.length, WI)) : II.domPosFor(WI, 16 & II.flags ? 1 : 32 & II.flags ? -1 : RI);
          let QI = sI.tile.parent,
            TI = !1;
          for (let RI of QI.children) {
            if (TI) return new MR(RI.dom, 0);
            RI == sI.tile && (TI = !0)
          }
        }
        return new MR(this.dom, 0)
      }
    }

    function ks(II, RI) {
      let sI = II.coordsIn(0, 1),
        WI = RI.coordsIn(0, 1);
      return sI && WI && WI.top < sI.bottom
    }
    class bs extends zs {
      constructor(II, RI) {
        super(II), this.mark = RI
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (II, RI) {
        let sI = new bs(RI || document.createElement(II.tagName), II);
        return RI || (sI.flags |= 4), sI
      }
    }
    class xs extends cs {
      constructor(II, RI) {
        super(II, RI.length), this.text = RI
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
      coordsIn(II, RI) {
        let sI = this.dom.nodeValue.length;
        II > sI && (II = sI);
        let WI = II,
          QI = II,
          TI = 0;
        0 == II && RI < 0 || II == sI && RI >= 0 ? HI.chrome || HI.gecko || (II ? (WI--, TI = 1) : QI < sI && (QI++, TI = -1)) : RI < 0 ? WI-- : QI < sI && QI++;
        let eI = WR(this.dom, WI, QI).getClientRects();
        if (!eI.length) return null;
        let gI = eI[(TI ? TI < 0 : RI >= 0) ? 0 : eI.length - 1];
        return HI.safari && !TI && 0 == gI.width && (gI = Array.prototype.find.call(eI, (II => II.width)) || gI), TI ? aI(gI, TI < 0) : gI || null
      }
      static of (II, RI) {
        let sI = new xs(RI || document.createTextNode(II), II);
        return RI || (sI.flags |= 2), sI
      }
    }
    class Ss extends cs {
      constructor(II, RI, sI, WI) {
        super(II, RI, WI), this.widget = sI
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
      coordsIn(II, RI) {
        return this.coordsInWidget(II, RI, !1)
      }
      coordsInWidget(II, RI, sI) {
        let WI = this.widget.coordsAt(this.dom, II, RI);
        if (WI) return WI;
        if (sI) return aI(this.dom.getBoundingClientRect(), this.length ? 0 == II : RI <= 0);
        {
          let RI = this.dom.getClientRects(),
            sI = null;
          if (!RI.length) return null;
          let WI = !!(16 & this.flags) || !(32 & this.flags) && II > 0;
          for (let QI = WI ? RI.length - 1 : 0; sI = RI[QI], !(II > 0 ? 0 == QI : QI == RI.length - 1 || sI.top < sI.bottom); QI += WI ? -1 : 1);
          return aI(sI, !WI)
        }
      }
      get overrideDOMText() {
        if (!this.length) return WI.E.empty;
        let {
          root: II
        } = this;
        if (!II) return WI.E.empty;
        let RI = this.posAtStart;
        return II.view.state.doc.slice(RI, RI + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (II, RI, sI, WI, QI) {
        return QI || (QI = II.toDOM(RI), II.editable || (QI.contentEditable = "false")), new Ss(QI, sI, II, WI)
      }
    }
    class Hs extends cs {
      constructor(II) {
        let RI = document.createElement("img");
        RI.className = "cm-widgetBuffer", RI.setAttribute("aria-hidden", "true"), super(RI, 0, II)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return WI.E.empty
      }
      coordsIn(II) {
        return this.dom.getBoundingClientRect()
      }
    }
    class ps {
      constructor(II) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = II
      }
      advance(II, RI, sI) {
        let {
          tile: WI,
          index: QI,
          beforeBreak: TI,
          parents: eI
        } = this;
        for (; II || RI > 0;)
          if (WI.isComposite())
            if (TI) {
              if (!II) break;
              sI && sI.break(), II--, TI = !1
            } else if (QI == WI.children.length) {
          if (!II && !eI.length) break;
          sI && sI.leave(WI), TI = !!WI.breakAfter, ({
            tile: WI,
            index: QI
          } = eI.pop()), QI++
        } else {
          let gI = WI.children[QI],
            MI = gI.breakAfter;
          !(RI > 0 ? gI.length <= II : gI.length < II) || sI && !1 === sI.skip(gI, 0, gI.length) && gI.isComposite ? (eI.push({
            tile: WI,
            index: QI
          }), WI = gI, QI = 0, sI && gI.isComposite() && sI.enter(gI)) : (TI = !!MI, QI++, II -= gI.length)
        } else if (QI == WI.length) TI = !!WI.breakAfter, ({
          tile: WI,
          index: QI
        } = eI.pop()), QI++;
        else {
          if (!II) break;
          {
            let RI = Math.min(II, WI.length - QI);
            sI && sI.skip(WI, QI, QI + RI), II -= RI, QI += RI
          }
        }
        return this.tile = WI, this.index = QI, this.beforeBreak = TI, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class vs {
      constructor(II, RI, sI, WI) {
        this.from = II, this.to = RI, this.wrapper = sI, this.rank = WI
      }
    }
    class Ks {
      constructor(II, RI, sI) {
        this.cache = II, this.root = RI, this.blockWrappers = sI, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(II, RI, sI, WI) {
        var QI;
        this.flushBuffer();
        let TI = this.ensureMarks(RI, sI),
          eI = TI.lastChild;
        if (eI && eI.isText() && !(8 & eI.flags) && eI.length + II.length < 512) {
          this.cache.reused.set(eI, 2), (TI.children[TI.children.length - 1] = new xs(eI.dom, eI.text + II)).parent = TI
        } else TI.append(WI || xs.of(II, null === (QI = this.cache.find(xs)) || void 0 === QI ? void 0 : QI.dom));
        this.pos += II.length, this.afterWidget = null
      }
      addComposition(II, RI) {
        let sI = this.curLine;
        sI.dom != RI.line.dom && (sI.setDOM(this.cache.reused.has(RI.line) ? Fs(RI.line.dom) : RI.line.dom), this.cache.reused.set(RI.line, 2));
        let WI = sI;
        for (let eI = RI.marks.length - 1; eI >= 0; eI--) {
          let II = RI.marks[eI],
            sI = WI.lastChild;
          if (sI instanceof bs && sI.mark.eq(II.mark)) sI.dom != II.dom && sI.setDOM(Fs(II.dom)), WI = sI;
          else {
            if (this.cache.reused.get(II)) {
              let RI = cs.get(II.dom);
              RI && RI.setDOM(Fs(II.dom))
            }
            let RI = bs.of(II.mark, II.dom);
            WI.append(RI), WI = RI
          }
          this.cache.reused.set(II, 2)
        }
        let QI = cs.get(II.text);
        QI && this.cache.reused.set(QI, 2);
        let TI = new xs(II.text, II.text.nodeValue);
        TI.flags |= 8, WI.append(TI)
      }
      addInlineWidget(II, RI, sI) {
        let WI = this.afterWidget && 48 & II.flags && (48 & this.afterWidget.flags) == (48 & II.flags);
        WI || this.flushBuffer();
        let QI = this.ensureMarks(RI, sI);
        WI || 16 & II.flags || QI.append(this.getBuffer(1)), QI.append(II), this.pos += II.length, this.afterWidget = II
      }
      addMark(II, RI, sI) {
        this.flushBuffer(), this.ensureMarks(RI, sI).append(II), this.pos += II.length, this.afterWidget = null
      }
      addBlockWidget(II) {
        this.getBlockPos().append(II), this.pos += II.length, this.lastBlock = II, this.endLine()
      }
      continueWidget(II) {
        (this.afterWidget || this.lastBlock).length += II, this.pos += II
      }
      addLineStart(II, RI) {
        var sI;
        II || (II = Cs);
        let WI = Es.start(II, RI || (null === (sI = this.cache.find(Es)) || void 0 === sI ? void 0 : sI.dom), !!RI);
        this.getBlockPos().append(this.lastBlock = this.curLine = WI)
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
      ensureMarks(II, RI) {
        var sI;
        let WI = this.curLine;
        for (let QI = II.length - 1; QI >= 0; QI--) {
          let TI, eI = II[QI];
          if (RI > 0 && (TI = WI.lastChild) && TI instanceof bs && TI.mark.eq(eI)) WI = TI, RI--;
          else {
            let II = bs.of(eI, null === (sI = this.cache.find(bs, (II => II.mark.eq(eI)))) || void 0 === sI ? void 0 : sI.dom);
            WI.append(II), WI = II, RI = 0
          }
        }
        return WI
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let II = this.curLine.lastChild;
          II && Ls(this.curLine, !1) && ("BR" == II.dom.nodeName || !II.isWidget() || HI.ios && Ls(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(ms, 0, 32) || new Ss(ms.toDOM(), 0, ms, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let II = this.wrappers.length - 1; II >= 0; II--) this.wrappers[II].to < this.pos && this.wrappers.splice(II, 1);
        for (let II = this.blockWrappers; II.value && II.from <= this.pos; II.next())
          if (II.to >= this.pos) {
            let RI = new vs(II.from, II.to, II.value, II.rank),
              sI = this.wrappers.length;
            for (; sI > 0 && (this.wrappers[sI - 1].rank - RI.rank || this.wrappers[sI - 1].to - RI.to) < 0;) sI--;
            this.wrappers.splice(sI, 0, RI)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var II;
        this.updateBlockWrappers();
        let RI = this.root;
        for (let sI of this.wrappers) {
          let WI = RI.lastChild;
          if (sI.from < this.pos && WI instanceof ws && WI.wrapper.eq(sI.wrapper)) RI = WI;
          else {
            let WI = ws.of(sI.wrapper, null === (II = this.cache.find(ws, (II => II.wrapper.eq(sI.wrapper)))) || void 0 === II ? void 0 : II.dom);
            RI.append(WI), RI = WI
          }
        }
        return RI
      }
      blockPosCovered() {
        let II = this.lastBlock;
        return null != II && !II.breakAfter && (!II.isWidget() || (160 & II.flags) > 0)
      }
      getBuffer(II) {
        let RI = 2 | (II < 0 ? 16 : 32),
          sI = this.cache.find(Hs, void 0, 1);
        return sI && (sI.flags = RI), sI || new Hs(RI)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class rs {
      constructor(II) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = II.iter()
      }
      skip(II) {
        this.textOff + II <= this.text.length ? this.textOff += II : (this.skipCount += II - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(II) {
        if (this.textOff == this.text.length) {
          let {
            value: RI,
            lineBreak: sI,
            done: WI
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, WI) throw new Error("Ran out of text content when drawing inline views");
          this.text = RI;
          let QI = this.textOff = Math.min(II, RI.length);
          return sI ? null : RI.slice(0, QI)
        }
        let RI = Math.min(this.text.length, this.textOff + II),
          sI = this.text.slice(this.textOff, RI);
        return this.textOff = RI, sI
      }
    }
    const ds = [Ss, Es, xs, bs, Hs, ws, Xs];
    for (let Le = 0; Le < ds.length; Le++) ds[Le].bucket = Le;
    class ns {
      constructor(II) {
        this.view = II, this.buckets = ds.map((() => [])), this.index = ds.map((() => 0)), this.reused = new Map
      }
      add(II) {
        let RI = II.constructor.bucket,
          sI = this.buckets[RI];
        sI.length < 6 ? sI.push(II) : sI[this.index[RI] = (this.index[RI] + 1) % 6] = II
      }
      find(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          WI = II.bucket,
          QI = this.buckets[WI],
          TI = this.index[WI];
        for (let eI = QI.length - 1; eI >= 0; eI--) {
          let II = (eI + TI) % QI.length,
            gI = QI[II];
          if ((!RI || RI(gI)) && !this.reused.has(gI)) return QI.splice(II, 1), II < TI && this.index[WI]--, this.reused.set(gI, sI), gI
        }
        return null
      }
      findWidget(II, RI, sI) {
        let WI = this.buckets[0];
        if (WI.length)
          for (let QI = 0, TI = 0;; QI++) {
            if (QI == WI.length) {
              if (TI) return null;
              TI = 1, QI = 0
            }
            let eI = WI[QI];
            if (!this.reused.has(eI) && (0 == TI ? eI.widget.compare(II) : eI.widget.constructor == II.constructor && II.updateDOM(eI.dom, this.view, eI.widget))) return WI.splice(QI, 1), QI < this.index[0] && this.index[0]--, eI.widget == II && eI.length == RI && (497 & eI.flags) == sI ? (this.reused.set(eI, 1), eI) : (this.reused.set(eI, 2), new Ss(eI.dom, RI, II, -498 & eI.flags | sI))
          }
      }
      reuse(II) {
        return this.reused.set(II, 1), II
      }
      maybeReuse(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(II)) return this.reused.set(II, RI), II.dom
      }
      clear() {
        for (let II = 0; II < this.buckets.length; II++) this.buckets[II].length = this.index[II] = 0
      }
    }
    class Zs {
      constructor(II, RI, sI, QI, TI) {
        this.view = II, this.ws = QI, this.disallowBlockEffectsFor = TI, this.openWidget = !1, this.openMarks = 0, this.cache = new ns(II), this.text = new rs(II.state.doc), this.builder = new Ks(this.cache, new Xs(II, II.contentDOM), WI.v.iter(sI)), this.cache.reused.set(RI, 2), this.old = new ps(RI), this.reuseWalker = {
          skip: (II, RI, sI) => {
            if (this.cache.add(II), II.isComposite()) return !1
          },
          enter: II => this.cache.add(II),
          leave: () => {},
          break: () => {}
        }
      }
      run(II, RI) {
        let sI = RI && this.getCompositionContext(RI.text);
        for (let WI = 0, QI = 0, TI = 0;;) {
          let eI = TI < II.length ? II[TI++] : null,
            gI = eI ? eI.fromA : this.old.root.length;
          if (gI > WI) {
            let II = gI - WI;
            this.preserve(II, !TI, !eI), WI = gI, QI += II
          }
          if (!eI) break;
          RI && eI.fromA <= RI.range.fromA && eI.toA >= RI.range.toA ? (this.forward(eI.fromA, RI.range.fromA, RI.range.fromA < RI.range.toA ? 1 : -1), this.emit(QI, RI.range.fromB), this.cache.clear(), this.builder.addComposition(RI, sI), this.text.skip(RI.range.toB - RI.range.fromB), this.forward(RI.range.fromA, eI.toA), this.emit(RI.range.toB, eI.toB)) : (this.forward(eI.fromA, eI.toA), this.emit(QI, eI.toB)), QI = eI.toB, WI = eI.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(II, RI, sI) {
        let WI = function(II) {
            let RI = [];
            for (let sI = II.parents.length; sI > 1; sI--) {
              let WI = sI == II.parents.length ? II.tile : II.parents[sI].tile;
              WI instanceof bs && RI.push(WI.mark)
            }
            return RI
          }(this.old),
          QI = this.openMarks;
        this.old.advance(II, sI ? 1 : -1, {
          skip: (II, RI, sI) => {
            if (II.isWidget())
              if (this.openWidget) this.builder.continueWidget(sI - RI);
              else {
                let TI = sI > 0 || RI < II.length ? Ss.of(II.widget, this.view, sI - RI, 496 & II.flags, this.cache.maybeReuse(II)) : this.cache.reuse(II);
                256 & TI.flags ? (TI.flags &= -2, this.builder.addBlockWidget(TI)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(TI, WI, QI), QI = WI.length)
              }
            else if (II.isText()) this.builder.ensureLine(null), RI || sI != II.length || this.cache.reused.has(II) ? (this.cache.add(II), this.builder.addText(II.text.slice(RI, sI), WI, QI)) : this.builder.addText(II.text, WI, QI, this.cache.reuse(II)), QI = WI.length;
            else if (II.isLine()) II.flags &= -2, this.cache.reused.set(II, 1), this.builder.addLine(II);
            else if (II instanceof Hs) this.cache.add(II);
            else {
              if (!(II instanceof bs)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(II, WI, QI), this.cache.reused.set(II, 1), QI = WI.length
            }
            this.openWidget = !1
          },
          enter: II => {
            II.isLine() ? this.builder.addLineStart(II.attrs, this.cache.maybeReuse(II)) : (this.cache.add(II), II instanceof bs && WI.unshift(II.mark)), this.openWidget = !1
          },
          leave: II => {
            II.isLine() ? WI.length && (WI.length = QI = 0) : II instanceof bs && (WI.shift(), QI = Math.min(QI, WI.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(II)
      }
      emit(II, RI) {
        let sI = null,
          QI = this.builder,
          TI = 0,
          eI = WI.v.spans(this.ws, II, RI, {
            point: (II, RI, WI, eI, gI, MI) => {
              if (WI instanceof FI) {
                if (this.disallowBlockEffectsFor[MI]) {
                  if (WI.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (RI > this.view.state.doc.lineAt(II).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (TI = eI.length, gI > eI.length) QI.continueWidget(RI - II);
                else {
                  let TI = WI.widget || (WI.block ? is.block : is.inline),
                    MI = function(II) {
                      let RI = II.isReplace ? (II.startSide < 0 ? 64 : 0) | (II.endSide > 0 ? 128 : 0) : II.startSide > 0 ? 32 : 16;
                      II.block && (RI |= 256);
                      return RI
                    }(WI),
                    OI = this.cache.findWidget(TI, RI - II, MI) || Ss.of(TI, this.view, RI - II, MI);
                  WI.block ? (WI.startSide > 0 && QI.addLineStartIfNotCovered(sI), QI.addBlockWidget(OI)) : (QI.ensureLine(sI), QI.addInlineWidget(OI, eI, gI))
                }
                sI = null
              } else sI = function(II, RI) {
                let sI = RI.spec.attributes,
                  WI = RI.spec.class;
                if (!sI && !WI) return II;
                II || (II = {
                  class: "cm-line"
                });
                sI && pI(sI, II);
                WI && (II.class += " " + WI);
                return II
              }(sI, WI);
              RI > II && this.text.skip(RI - II)
            },
            span: (II, RI, WI, TI) => {
              for (let eI = II; eI < RI;) {
                let gI = this.text.next(Math.min(512, RI - eI));
                null == gI ? (QI.addLineStartIfNotCovered(sI), QI.addBreak(), eI++) : (QI.ensureLine(sI), QI.addText(gI, WI, eI == II ? TI : WI.length), eI += gI.length), sI = null
              }
            }
          });
        QI.addLineStartIfNotCovered(sI), this.openWidget = eI > TI, this.openMarks = eI
      }
      forward(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        RI - II <= 10 ? this.old.advance(RI - II, sI, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(RI - II - 10, -1), this.old.advance(5, sI, this.reuseWalker))
      }
      getCompositionContext(II) {
        let RI = [],
          sI = null;
        for (let WI = II.parentNode;; WI = WI.parentNode) {
          let II = cs.get(WI);
          if (WI == this.view.contentDOM) break;
          II instanceof bs ? RI.push(II) : (null === II || void 0 === II ? void 0 : II.isLine()) ? sI = II : II instanceof ws || ("DIV" != WI.nodeName || sI || WI == this.view.contentDOM ? sI || RI.push(bs.of(new LI({
            tagName: WI.nodeName.toLowerCase(),
            attributes: dI(WI)
          }), WI)) : sI = new Es(WI, Cs))
        }
        return {
          line: sI,
          marks: RI
        }
      }
    }

    function Ls(II, RI) {
      let sI = II => {
        for (let WI of II.children)
          if ((RI ? WI.isText() : WI.length) || sI(WI)) return !0;
        return !1
      };
      return sI(II)
    }
    const Cs = {
      class: "cm-line"
    };

    function Fs(II) {
      let RI = cs.get(II);
      return RI && RI.setDOM(II.cloneNode()), II
    }
    class is extends jI {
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
    is.inline = new is("span"), is.block = new is("div");
    const ms = new class extends jI {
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
    class Vs {
      constructor(II) {
        this.view = II, this.ws = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = ZI.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new Xs(II, II.contentDOM), this.updateInner([new Os(0, 0, 0, II.state.doc.length)], null)
      }
      update(II) {
        var RI;
        let sI = II.changedRanges;
        this.minWidth > 0 && sI.length && (sI.every((II => {
          let {
            fromA: RI,
            toA: sI
          } = II;
          return sI < this.minWidthFrom || RI > this.minWidthTo
        })) ? (this.minWidthFrom = II.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = II.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(II);
        let QI = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (RI = this.domChanged) || void 0 === RI ? void 0 : RI.newSel) ? QI = this.domChanged.newSel.head : function(II, RI) {
          let sI = !1;
          RI && II.iterChangedRanges(((II, WI) => {
            II < RI.to && WI > RI.from && (sI = !0)
          }));
          return sI
        }(II.changes, this.hasComposition) || II.selectionSet || (QI = II.state.selection.main.head));
        let TI = QI > -1 ? function(II, RI, sI) {
          let WI = Bs(II, sI);
          if (!WI) return null;
          let {
            node: QI,
            from: TI,
            to: eI
          } = WI, gI = QI.nodeValue;
          if (/[\n\r]/.test(gI)) return null;
          if (II.state.doc.sliceString(WI.from, WI.to) != gI) return null;
          let MI = RI.invertedDesc;
          return {
            range: new Os(MI.mapPos(TI), MI.mapPos(eI), TI, eI),
            text: QI
          }
        }(this.view, II.changes, QI) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: RI,
            to: WI
          } = this.hasComposition;
          sI = new Os(RI, WI, II.changes.mapPos(RI, -1), II.changes.mapPos(WI, 1)).addToSet(sI.slice())
        }
        this.hasComposition = TI ? {
          from: TI.range.fromB,
          to: TI.range.toB
        } : null, (HI.ie || HI.chrome) && !TI && II && II.state.doc.lines != II.startState.doc.lines && (this.forceSelection = !0);
        let eI = this.ws,
          gI = this.blockWrappers;
        this.updateDeco();
        let MI = function(II, RI, sI) {
          let QI = new ts;
          return WI.v.compare(II, RI, sI, QI), QI.changes
        }(eI, this.ws, II.changes);
        MI.length && (sI = Os.extendWithRanges(sI, MI));
        let OI = function(II, RI, sI) {
          let QI = new fs;
          return WI.v.compare(II, RI, sI, QI), QI.changes
        }(gI, this.blockWrappers, II.changes);
        return OI.length && (sI = Os.extendWithRanges(sI, OI)), TI && !sI.some((II => II.fromA <= TI.range.fromA && II.toA >= TI.range.toA)) && (sI = TI.range.addToSet(sI.slice())), !(2 & this.tile.flags && 0 == sI.length) && (this.updateInner(sI, TI), II.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(II, RI) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: sI
        } = this.view;
        sI.ignore((() => {
          if (RI || II.length) {
            let sI = this.tile,
              WI = new Zs(this.view, sI, this.blockWrappers, this.ws, this.dynamicDecorationMap);
            RI && cs.get(RI.text) && WI.cache.reused.set(cs.get(RI.text), 2), this.tile = WI.run(II, RI), Ds(sI, WI.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let WI = HI.chrome || HI.ios ? {
            node: sI.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(WI), !WI || !WI.written && sI.selectionRange.focusNode == WI.node && this.tile.dom.contains(WI.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let WI = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let QI of this.tile.children) QI.isWidget() && QI.widget instanceof Ys && WI.push(QI.dom);
        sI.updateGaps(WI)
      }
      updateEditContextFormatting(II) {
        this.editContextFormatting = this.editContextFormatting.map(II.changes);
        for (let RI of II.transactions)
          for (let II of RI.effects) II.is(UR) && (this.editContextFormatting = II.value)
      }
      updateSelection() {
        let II = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: RI
        } = this.tile, sI = this.view.root.activeElement, WI = sI == RI, QI = !WI && !(this.view.state.facet(uR) || RI.tabIndex > -1) && tI(RI, this.view.observer.selectionRange) && !(sI && RI.contains(sI));
        if (!(WI || II || QI)) return;
        let TI = this.forceSelection;
        this.forceSelection = !1;
        let eI, gI, MI = this.view.state.selection.main;
        if (MI.empty ? gI = eI = this.inlineDOMNearPos(MI.anchor, MI.assoc || 1) : (gI = this.inlineDOMNearPos(MI.head, MI.head == MI.from ? 1 : -1), eI = this.inlineDOMNearPos(MI.anchor, MI.anchor == MI.from ? 1 : -1)), HI.gecko && MI.empty && !this.hasComposition && (1 == (OI = eI).node.nodeType && OI.node.firstChild && (0 == OI.offset || "false" == OI.node.childNodes[OI.offset - 1].contentEditable) && (OI.offset == OI.node.childNodes.length || "false" == OI.node.childNodes[OI.offset].contentEditable))) {
          let II = document.createTextNode("");
          this.view.observer.ignore((() => eI.node.insertBefore(II, eI.node.childNodes[eI.offset] || null))), eI = gI = new MR(II, 0), TI = !0
        }
        var OI;
        let lI = this.view.observer.selectionRange;
        !TI && lI.focusNode && (YI(eI.node, eI.offset, lI.anchorNode, lI.anchorOffset) && YI(gI.node, gI.offset, lI.focusNode, lI.focusOffset) || this.suppressWidgetCursorChange(lI, MI)) || (this.view.observer.ignore((() => {
          HI.android && HI.chrome && RI.contains(lI.focusNode) && function(II, RI) {
            for (let sI = II; sI && sI != RI; sI = sI.assignedSlot || sI.parentNode)
              if (1 == sI.nodeType && "false" == sI.contentEditable) return !0;
            return !1
          }(lI.focusNode, RI) && (RI.blur(), RI.focus({
            preventScroll: !0
          }));
          let II = DI(this.view.root);
          if (II)
            if (MI.empty) {
              if (HI.gecko) {
                let II = (WI = eI.node, TI = eI.offset, 1 != WI.nodeType ? 0 : (TI && "false" == WI.childNodes[TI - 1].contentEditable ? 1 : 0) | (TI < WI.childNodes.length && "false" == WI.childNodes[TI].contentEditable ? 2 : 0));
                if (II && 3 != II) {
                  let RI = (1 == II ? eR : gR)(eI.node, eI.offset);
                  RI && (eI = new MR(RI.node, RI.offset))
                }
              }
              II.collapse(eI.node, eI.offset), null != MI.bidiLevel && void 0 !== II.caretBidiLevel && (II.caretBidiLevel = MI.bidiLevel)
            } else if (II.extend) {
            II.collapse(eI.node, eI.offset);
            try {
              II.extend(gI.node, gI.offset)
            } catch (OI) {}
          } else {
            let RI = document.createRange();
            MI.anchor > MI.head && ([eI, gI] = [gI, eI]), RI.setEnd(gI.node, gI.offset), RI.setStart(eI.node, eI.offset), II.removeAllRanges(), II.addRange(RI)
          } else;
          var WI, TI;
          QI && this.view.root.activeElement == RI && (RI.blur(), sI && sI.focus())
        })), this.view.observer.setSelectionRange(eI, gI)), this.impreciseAnchor = eI.precise ? null : new MR(lI.anchorNode, lI.anchorOffset), this.impreciseHead = gI.precise ? null : new MR(lI.focusNode, lI.focusOffset)
      }
      suppressWidgetCursorChange(II, RI) {
        return this.hasComposition && RI.empty && YI(II.focusNode, II.focusOffset, II.anchorNode, II.anchorOffset) && this.posFromDOM(II.focusNode, II.focusOffset) == RI.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: II
        } = this, RI = II.state.selection.main, sI = DI(II.root), {
          anchorNode: WI,
          anchorOffset: QI
        } = II.observer.selectionRange;
        if (!sI || !RI.empty || !RI.assoc || !sI.modify) return;
        let TI = this.lineAt(RI.head, RI.assoc);
        if (!TI) return;
        let eI = TI.posAtStart;
        if (RI.head == eI || RI.head == eI + TI.length) return;
        let gI = this.coordsAt(RI.head, -1),
          MI = this.coordsAt(RI.head, 1);
        if (!gI || !MI || gI.bottom > MI.top) return;
        let OI = this.domAtPos(RI.head + RI.assoc, RI.assoc);
        sI.collapse(OI.node, OI.offset), sI.modify("move", RI.assoc < 0 ? "forward" : "backward", "lineboundary"), II.observer.readSelectionRange();
        let lI = II.observer.selectionRange;
        II.docView.posFromDOM(lI.anchorNode, lI.anchorOffset) != RI.from && sI.collapse(WI, QI)
      }
      posFromDOM(II, RI) {
        let sI = this.tile.nearest(II);
        if (!sI) return 2 & this.tile.dom.compareDocumentPosition(II) ? 0 : this.view.state.doc.length;
        let WI = sI.posAtStart;
        if (!sI.isComposite()) return sI.isText() ? II == sI.dom ? WI + RI : WI + (RI ? sI.length : 0) : WI;
        {
          let QI;
          if (II == sI.dom) QI = sI.dom.childNodes[RI];
          else {
            let WI = 0 == NI(II) ? 0 : 0 == RI ? -1 : 1;
            for (;;) {
              let RI = II.parentNode;
              if (RI == sI.dom) break;
              0 == WI && RI.firstChild != RI.lastChild && (WI = II == RI.firstChild ? -1 : 1), II = RI
            }
            QI = WI < 0 ? II : II.nextSibling
          }
          if (QI == sI.dom.firstChild) return WI;
          for (; QI && !cs.get(QI);) QI = QI.nextSibling;
          if (!QI) return WI + sI.length;
          for (let II = 0, RI = WI;; II++) {
            let WI = sI.children[II];
            if (WI.dom == QI) return RI;
            RI += WI.length + WI.breakAfter
          }
        }
      }
      domAtPos(II, RI) {
        let {
          tile: sI,
          offset: WI
        } = this.tile.resolveBlock(II, RI);
        return sI.isWidget() ? sI.domPosFor(II, RI) : sI.domIn(WI, RI)
      }
      inlineDOMNearPos(II, RI) {
        let sI, WI, QI = -1,
          TI = !1,
          eI = -1,
          gI = !1;
        return this.tile.blockTiles(((RI, MI) => {
          if (RI.isWidget()) {
            if (32 & RI.flags && MI >= II) return !0;
            16 & RI.flags && (TI = !0)
          } else {
            let OI = MI + RI.length;
            if (MI <= II && (sI = RI, QI = II - MI, TI = OI < II), OI >= II && !WI && (WI = RI, eI = II - MI, gI = MI > II), MI > II && WI) return !0
          }
        })), sI || WI ? (TI && WI ? sI = null : gI && sI && (WI = null), sI && RI < 0 || !WI ? sI.domIn(QI, RI) : WI.domIn(eI, RI)) : this.domAtPos(II, RI)
      }
      coordsAt(II, RI) {
        let {
          tile: sI,
          offset: WI
        } = this.tile.resolveBlock(II, RI);
        return sI.isWidget() ? sI.widget instanceof Ys ? null : sI.coordsInWidget(WI, RI, !0) : sI.coordsIn(WI, RI)
      }
      lineAt(II, RI) {
        let {
          tile: sI
        } = this.tile.resolveBlock(II, RI);
        return sI.isLine() ? sI : null
      }
      coordsForChar(II) {
        let {
          tile: RI,
          offset: sI
        } = this.tile.resolveBlock(II, 1);
        if (!RI.isLine()) return null;
        return function II(RI, sI) {
          if (RI.isComposite())
            for (let WI of RI.children) {
              if (WI.length >= sI) {
                let RI = II(WI, sI);
                if (RI) return RI
              }
              if ((sI -= WI.length) < 0) break
            } else if (RI.isText() && sI < RI.length) {
              let II = (0, WI.Z)(RI.text, sI);
              if (II == sI) return null;
              let QI = WR(RI.dom, sI, II).getClientRects();
              for (let RI = 0; RI < QI.length; RI++) {
                let II = QI[RI];
                if (RI == QI.length - 1 || II.top < II.bottom && II.left < II.right) return II
              }
            } return null
        }(RI, sI)
      }
      measureVisibleLineHeights(II) {
        let RI = [],
          {
            from: sI,
            to: WI
          } = II,
          QI = this.view.contentDOM.clientWidth,
          TI = QI > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          eI = -1,
          gI = this.view.textDirection == OR.LTR,
          MI = 0,
          OI = (II, lI, AI) => {
            for (let cI = 0; cI < II.children.length && !(lI > WI); cI++) {
              let WI = II.children[cI],
                zI = lI + WI.length,
                JI = WI.dom.getBoundingClientRect(),
                {
                  height: qI
                } = JI;
              if (AI && !cI && (MI += JI.top - AI.top), WI instanceof ws) zI > sI && OI(WI, lI, JI);
              else if (lI >= sI && (MI > 0 && RI.push(-MI), RI.push(qI + MI), MI = 0, TI)) {
                let II = WI.dom.lastChild,
                  RI = II ? fI(II) : [];
                if (RI.length) {
                  let II = RI[RI.length - 1],
                    sI = gI ? II.right - JI.left : JI.right - II.left;
                  sI > eI && (eI = sI, this.minWidth = QI, this.minWidthFrom = lI, this.minWidthTo = zI)
                }
              }
              AI && cI == II.children.length - 1 && (MI += AI.bottom - JI.bottom), lI = zI + WI.breakAfter
            }
          };
        return OI(this.tile, 0, null), RI
      }
      textDirectionAt(II) {
        let {
          tile: RI
        } = this.tile.resolveBlock(II, 1);
        return "rtl" == getComputedStyle(RI.dom).direction ? OR.RTL : OR.LTR
      }
      measureTextSize() {
        let II = this.tile.blockTiles((II => {
          if (II.isLine() && II.children.length && II.length <= 20) {
            let RI, sI = 0;
            for (let WI of II.children) {
              if (!WI.isText() || /[^ -~]/.test(WI.text)) return;
              let II = fI(WI.dom);
              if (1 != II.length) return;
              sI += II[0].width, RI = II[0].height
            }
            if (sI) return {
              lineHeight: II.dom.getBoundingClientRect().height,
              charWidth: sI / II.length,
              textHeight: RI
            }
          }
        }));
        if (II) return II;
        let RI, sI, WI, QI = document.createElement("div");
        return QI.className = "cm-line", QI.style.width = "99999px", QI.style.position = "absolute", QI.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(QI);
          let II = fI(QI.firstChild)[0];
          RI = QI.getBoundingClientRect().height, sI = II && II.width ? II.width / 27 : 7, WI = II && II.height ? II.height : RI, QI.remove()
        })), {
          lineHeight: RI,
          charWidth: sI,
          textHeight: WI
        }
      }
      computeBlockGapDeco() {
        let II = [],
          RI = this.view.viewState;
        for (let sI = 0, WI = 0;; WI++) {
          let QI = WI == RI.viewports.length ? null : RI.viewports[WI],
            TI = QI ? QI.from - 1 : this.view.state.doc.length;
          if (TI > sI) {
            let WI = (RI.lineBlockAt(TI).bottom - RI.lineBlockAt(sI).top) / this.view.scaleY;
            II.push(ZI.replace({
              widget: new Ys(WI),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(sI, TI))
          }
          if (!QI) break;
          sI = QI.to + 1
        }
        return ZI.set(II)
      }
      updateDeco() {
        let II = 1,
          RI = this.view.state.facet(Is).map((RI => (this.dynamicDecorationMap[II++] = "function" == typeof RI) ? RI(this.view) : RI)),
          sI = !1,
          QI = this.view.state.facet(ss).map(((II, RI) => {
            let WI = "function" == typeof II;
            return WI && (sI = !0), WI ? II(this.view) : II
          }));
        for (QI.length && (this.dynamicDecorationMap[II++] = sI, RI.push(WI.v.join(QI))), this.ws = [this.editContextFormatting, ...RI, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; II < this.ws.length;) this.dynamicDecorationMap[II++] = !1;
        this.blockWrappers = this.view.state.facet(Rs).map((II => "function" == typeof II ? II(this.view) : II))
      }
      scrollIntoView(II) {
        var RI;
        if (II.isSnapshot) {
          let RI = this.view.viewState.lineBlockAt(II.range.head);
          return this.view.scrollDOM.scrollTop = RI.top - II.yMargin, void(this.view.scrollDOM.scrollLeft = II.xMargin)
        }
        for (let lI of this.view.state.facet(tR)) try {
          if (lI(this.view, II.range, II)) return !0
        } catch (OI) {
          GR(this.view.state, OI, "scroll handler")
        }
        let sI, {
            range: WI
          } = II,
          QI = this.coordsAt(WI.head, null !== (RI = WI.assoc) && void 0 !== RI ? RI : WI.empty ? 0 : WI.head > WI.anchor ? -1 : 1);
        if (!QI) return;
        !WI.empty && (sI = this.coordsAt(WI.anchor, WI.anchor > WI.head ? -1 : 1)) && (QI = {
          left: Math.min(QI.left, sI.left),
          top: Math.min(QI.top, sI.top),
          right: Math.max(QI.right, sI.right),
          bottom: Math.max(QI.bottom, sI.bottom)
        });
        let TI = gs(this.view),
          eI = {
            left: QI.left - TI.left,
            top: QI.top - TI.top,
            right: QI.right + TI.right,
            bottom: QI.bottom + TI.bottom
          },
          {
            offsetWidth: gI,
            offsetHeight: MI
          } = this.view.scrollDOM;
        if (function(II, RI, sI, WI, QI, TI, eI, gI) {
            let MI = II.ownerDocument,
              OI = MI.defaultView || window;
            for (let lI = II, AI = !1; lI && !AI;)
              if (1 == lI.nodeType) {
                let II, cI = lI == MI.body,
                  zI = 1,
                  JI = 1;
                if (cI) II = oI(OI);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(lI).position) && (AI = !0), lI.scrollHeight <= lI.clientHeight && lI.scrollWidth <= lI.clientWidth) {
                    lI = lI.assignedSlot || lI.parentNode;
                    continue
                  }
                  let RI = lI.getBoundingClientRect();
                  ({
                    scaleX: zI,
                    scaleY: JI
                  } = PI(lI, RI)), II = {
                    left: RI.left,
                    right: RI.left + lI.clientWidth * zI,
                    top: RI.top,
                    bottom: RI.top + lI.clientHeight * JI
                  }
                }
                let qI = 0,
                  XI = 0;
                if ("nearest" == QI) RI.top < II.top + eI ? (XI = RI.top - (II.top + eI), sI > 0 && RI.bottom > II.bottom + XI && (XI = RI.bottom - II.bottom + eI)) : RI.bottom > II.bottom - eI && (XI = RI.bottom - II.bottom + eI, sI < 0 && RI.top - XI < II.top && (XI = RI.top - (II.top + eI)));
                else {
                  let WI = RI.bottom - RI.top,
                    TI = II.bottom - II.top;
                  XI = ("center" == QI && WI <= TI ? RI.top + WI / 2 - TI / 2 : "start" == QI || "center" == QI && sI < 0 ? RI.top - eI : RI.bottom - TI + eI) - II.top
                }
                if ("nearest" == WI ? RI.left < II.left + TI ? (qI = RI.left - (II.left + TI), sI > 0 && RI.right > II.right + qI && (qI = RI.right - II.right + TI)) : RI.right > II.right - TI && (qI = RI.right - II.right + TI, sI < 0 && RI.left < II.left + qI && (qI = RI.left - (II.left + TI))) : qI = ("center" == WI ? RI.left + (RI.right - RI.left) / 2 - (II.right - II.left) / 2 : "start" == WI == gI ? RI.left - TI : RI.right - (II.right - II.left) + TI) - II.left, qI || XI)
                  if (cI) OI.scrollBy(qI, XI);
                  else {
                    let II = 0,
                      sI = 0;
                    if (XI) {
                      let II = lI.scrollTop;
                      lI.scrollTop += XI / JI, sI = (lI.scrollTop - II) * JI
                    }
                    if (qI) {
                      let RI = lI.scrollLeft;
                      lI.scrollLeft += qI / zI, II = (lI.scrollLeft - RI) * zI
                    }
                    RI = {
                      left: RI.left - II,
                      top: RI.top - sI,
                      right: RI.right - II,
                      bottom: RI.bottom - sI
                    }, II && Math.abs(II - qI) < 1 && (WI = "nearest"), sI && Math.abs(sI - XI) < 1 && (QI = "nearest")
                  } if (cI) break;
                (RI.top < II.top || RI.bottom > II.bottom || RI.left < II.left || RI.right > II.right) && (RI = {
                  left: Math.max(RI.left, II.left),
                  right: Math.min(RI.right, II.right),
                  top: Math.max(RI.top, II.top),
                  bottom: Math.min(RI.bottom, II.bottom)
                }), lI = lI.assignedSlot || lI.parentNode
              } else {
                if (11 != lI.nodeType) break;
                lI = lI.host
              }
          }(this.view.scrollDOM, eI, WI.head < WI.anchor ? -1 : 1, II.x, II.y, Math.max(Math.min(II.xMargin, gI), -gI), Math.max(Math.min(II.yMargin, MI), -MI), this.view.textDirection == OR.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (QI.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || QI.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let II = this.view.docView.lineAt(WI.head, 1);
          II && II.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(II) {
        let RI = II => II.isWidget() || II.children.some(RI);
        return RI(this.tile.resolveBlock(II, 1).tile)
      }
      destroy() {
        Ds(this.tile)
      }
    }

    function Ds(II, RI) {
      let sI = null === RI || void 0 === RI ? void 0 : RI.get(II);
      if (1 != sI) {
        null == sI && II.destroy();
        for (let sI of II.children) Ds(sI, RI)
      }
    }

    function Bs(II, RI) {
      let sI = II.observer.selectionRange;
      if (!sI.focusNode) return null;
      let WI = eR(sI.focusNode, sI.focusOffset),
        QI = gR(sI.focusNode, sI.focusOffset),
        TI = WI || QI;
      if (QI && WI && QI.node != WI.node) {
        let RI = cs.get(QI.node);
        if (!RI || RI.isText() && RI.text != QI.node.nodeValue) TI = QI;
        else if (II.docView.lastCompositionAfterCursor) {
          let II = cs.get(WI.node);
          !II || II.isText() && II.text != WI.node.nodeValue || (TI = QI)
        }
      }
      if (II.docView.lastCompositionAfterCursor = TI != WI, !TI) return null;
      let eI = RI - TI.offset;
      return {
        from: eI,
        to: eI + TI.node.nodeValue.length,
        node: TI.node
      }
    }
    let ts = class {
      constructor() {
        this.changes = []
      }
      compareRange(II, RI) {
        mI(II, RI, this.changes)
      }
      comparePoint(II, RI) {
        mI(II, RI, this.changes)
      }
      boundChange(II) {
        mI(II, II, this.changes)
      }
    };
    class fs {
      constructor() {
        this.changes = []
      }
      compareRange(II, RI) {
        mI(II, RI, this.changes)
      }
      comparePoint() {}
      boundChange(II) {
        mI(II, II, this.changes)
      }
    }
    class Ys extends jI {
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

    function Us(II, RI, sI) {
      let WI = II.lineBlockAt(RI);
      if (Array.isArray(WI.type)) {
        let II;
        for (let QI of WI.type) {
          if (QI.from > RI) break;
          if (!(QI.to < RI)) {
            if (QI.from < RI && QI.to > RI) return QI;
            II && (QI.type != nI.Text || II.type == QI.type && !(sI < 0 ? QI.from < RI : QI.to > RI)) || (II = QI)
          }
        }
        return II || WI
      }
      return WI
    }

    function Gs(II, RI, sI, WI) {
      let QI = II.state.doc.lineAt(RI.head),
        TI = II.bidiSpans(QI),
        eI = II.textDirectionAt(QI.from);
      for (let gI = RI, MI = null;;) {
        let RI = rR(QI, TI, eI, gI, sI),
          OI = KR;
        if (!RI) {
          if (QI.number == (sI ? II.state.doc.lines : 1)) return gI;
          OI = "\n", QI = II.state.doc.line(QI.number + (sI ? 1 : -1)), TI = II.bidiSpans(QI), RI = II.visualLineSide(QI, !sI)
        }
        if (MI) {
          if (!MI(OI)) return gI
        } else {
          if (!WI) return RI;
          MI = WI(OI)
        }
        gI = RI
      }
    }

    function us(II, RI, sI) {
      for (;;) {
        let WI = 0;
        for (let QI of II) QI.between(RI - 1, RI + 1, ((II, QI, TI) => {
          if (RI > II && RI < QI) {
            let TI = WI || sI || (RI - II < QI - RI ? -1 : 1);
            RI = TI < 0 ? II : QI, WI = TI
          }
        }));
        if (!WI) return RI
      }
    }

    function Ns(II, RI) {
      let sI = null;
      for (let QI = 0; QI < RI.AX.length; QI++) {
        let TI = RI.AX[QI],
          eI = null;
        if (TI.empty) {
          let RI = us(II, TI.from, 0);
          RI != TI.from && (eI = WI.h.cursor(RI, -1))
        } else {
          let RI = us(II, TI.from, -1),
            sI = us(II, TI.to, 1);
          RI == TI.from && sI == TI.to || (eI = WI.h.range(TI.from == TI.anchor ? RI : sI, TI.from == TI.head ? RI : sI))
        }
        eI && (sI || (sI = RI.AX.slice()), sI[QI] = eI)
      }
      return sI ? WI.h.create(sI, RI.mainIndex) : RI
    }

    function as(II, RI, sI) {
      let QI = us(II.state.facet(Ws).map((RI => RI(II))), sI.from, RI.head > sI.from ? -1 : 1);
      return QI == sI.from ? sI : WI.h.cursor(QI, QI < sI.from ? 1 : -1)
    }
    class os {
      constructor(II, RI) {
        this.pos = II, this.assoc = RI
      }
    }

    function Ps(II, RI, sI, QI) {
      let TI, eI = II.contentDOM.getBoundingClientRect(),
        gI = eI.top + II.viewState.paddingTop,
        {
          x: MI,
          y: OI
        } = RI,
        lI = OI - gI;
      for (;;) {
        if (lI < 0) return new os(0, 1);
        if (lI > II.viewState.docHeight) return new os(II.state.doc.length, -1);
        if (TI = II.elementAtHeight(lI), null == QI) break;
        if (TI.type == nI.Text) {
          if (QI < 0 ? TI.to < II.viewport.from : TI.from > II.viewport.to) break;
          let RI = II.docView.coordsAt(QI < 0 ? TI.from : TI.to, QI > 0 ? -1 : 1);
          if (RI && (QI < 0 ? RI.top <= lI + gI : RI.bottom >= lI + gI)) break
        }
        let RI = II.viewState.heightOracle.textHeight / 2;
        lI = QI > 0 ? TI.bottom + RI : TI.top - RI
      }
      if (II.viewport.from >= TI.to || II.viewport.to <= TI.from) {
        if (sI) return null;
        if (TI.type == nI.Text) {
          let RI = function(II, RI, sI, QI, TI) {
            let eI = Math.round((QI - RI.left) * II.defaultCharacterWidth);
            if (II.lineWrapping && sI.height > 1.5 * II.defaultLineHeight) {
              let RI = II.viewState.heightOracle.textHeight;
              eI += Math.floor((TI - sI.top - .5 * (II.defaultLineHeight - RI)) / RI) * II.viewState.heightOracle.lineLength
            }
            let gI = II.state.sliceDoc(sI.from, sI.to);
            return sI.from + (0, WI.$)(gI, eI, II.state.tabSize)
          }(II, eI, TI, MI, OI);
          return new os(RI, RI == TI.from ? 1 : -1)
        }
      }
      if (TI.type != nI.Text) return lI < (TI.top + TI.bottom) / 2 ? new os(TI.from, 1) : new os(TI.to, -1);
      let AI = II.docView.lineAt(TI.from, 2);
      return AI && AI.length == TI.length || (AI = II.docView.lineAt(TI.from, -2)), new ys(II, MI, OI, II.textDirectionAt(TI.from)).scanTile(AI, TI.from)
    }
    class ys {
      constructor(II, RI, sI, WI) {
        this.view = II, this.x = RI, this.y = sI, this.baseDir = WI, this.line = null, this.spans = null
      }
      bidiSpansAt(II) {
        return (!this.line || this.line.from > II || this.line.to < II) && (this.line = this.view.state.doc.lineAt(II), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(II, RI) {
        let {
          line: sI,
          spans: WI
        } = this.bidiSpansAt(II);
        return WI[kR.find(WI, II - sI.from, -1, RI)].level == this.baseDir
      }
      dirAt(II, RI) {
        let {
          line: sI,
          spans: WI
        } = this.bidiSpansAt(II);
        return WI[kR.find(WI, II - sI.from, -1, RI)].dir
      }
      bidiIn(II, RI) {
        let {
          spans: sI,
          line: WI
        } = this.bidiSpansAt(II);
        return sI.length > 1 || sI.length && (sI[0].level != this.baseDir || sI[0].to + WI.from < RI)
      }
      scan(II, RI) {
        let sI, WI, QI, TI = 0,
          eI = II.length - 1,
          gI = new Set,
          MI = this.bidiIn(II[0], II[eI]),
          OI = -1,
          lI = 1e9;
        II: for (; TI < eI;) {
          let AI = eI - TI,
            cI = TI + eI >> 1;
          RI: if (gI.has(cI)) {
            let II = TI + Math.floor(Math.random() * AI);
            for (let RI = 0; RI < AI; RI++) {
              if (!gI.has(II)) {
                cI = II;
                break RI
              }
              II++, II == eI && (II = TI)
            }
            break II
          } gI.add(cI);
          let zI = RI(cI);
          if (zI)
            for (let RI = 0; RI < zI.length; RI++) {
              let gI = zI[RI],
                AI = 0;
              if (!(0 == gI.width && zI.length > 1)) {
                if (gI.bottom < this.y)(!sI || sI.bottom < gI.bottom) && (sI = gI), AI = 1;
                else if (gI.top > this.y)(!WI || WI.top > gI.top) && (WI = gI), AI = -1;
                else {
                  let II = gI.left > this.x ? this.x - gI.left : gI.right < this.x ? this.x - gI.right : 0,
                    RI = Math.abs(II);
                  RI < lI && (OI = cI, lI = RI, QI = gI), II && (AI = II < 0 == (this.baseDir == OR.LTR) ? -1 : 1)
                } - 1 != AI || MI && !this.baseDirAt(II[cI], 1) ? 1 != AI || MI && !this.baseDirAt(II[cI + 1], -1) || (TI = cI + 1) : eI = cI
              }
            }
        }
        if (!QI) {
          let QI = sI && (!WI || this.y - sI.bottom < WI.top - this.y) ? sI : WI;
          return this.y = (QI.top + QI.bottom) / 2, this.scan(II, RI)
        }
        if (lI) {
          if (sI && sI.bottom > QI.top) return this.y = sI.bottom - 1, this.scan(II, RI);
          if (WI && WI.top < QI.bottom) return this.y = WI.top + 1, this.scan(II, RI)
        }
        let AI = (MI ? this.dirAt(II[OI], 1) : this.baseDir) == OR.LTR;
        return {
          i: OI,
          after: this.x > (QI.left + QI.right) / 2 == AI
        }
      }
      scanText(II, RI) {
        let sI = [];
        for (let TI = 0; TI < II.length; TI = (0, WI.Z)(II.text, TI)) sI.push(RI + TI);
        sI.push(RI + II.length);
        let QI = this.scan(sI, (WI => {
          let QI = sI[WI] - RI,
            TI = sI[WI + 1] - RI;
          return WR(II.dom, QI, TI).getClientRects()
        }));
        return QI.after ? new os(sI[QI.i + 1], -1) : new os(sI[QI.i], 1)
      }
      scanTile(II, RI) {
        if (!II.length) return new os(RI, 1);
        if (1 == II.children.length) {
          let sI = II.children[0];
          if (sI.isText()) return this.scanText(sI, RI);
          if (sI.isComposite()) return this.scanTile(sI, RI)
        }
        let sI = [RI];
        for (let eI = 0, gI = RI; eI < II.children.length; eI++) sI.push(gI += II.children[eI].length);
        let WI = this.scan(sI, (RI => {
            let sI = II.children[RI];
            return 48 & sI.flags ? null : (1 == sI.dom.nodeType ? sI.dom : WR(sI.dom, 0, sI.length)).getClientRects()
          })),
          QI = II.children[WI.i],
          TI = sI[WI.i];
        return QI.isText() ? this.scanText(QI, TI) : QI.isComposite() ? this.scanTile(QI, TI) : WI.after ? new os(sI[WI.i + 1], -1) : new os(TI, 1)
      }
    }
    const hs = "\uffff";
    class IW {
      constructor(II, RI) {
        this.points = II, this.view = RI, this.text = "", this.lineSeparator = RI.state.facet(WI.j.lineSeparator)
      }
      append(II) {
        this.text += II
      }
      lineBreak() {
        this.text += hs
      }
      readRange(II, RI) {
        if (!II) return this;
        let sI = II.parentNode;
        for (let WI = II;;) {
          this.findPointBefore(sI, WI);
          let II = this.text.length;
          this.readNode(WI);
          let QI = cs.get(WI),
            TI = WI.nextSibling;
          if (TI == RI) {
            (null === QI || void 0 === QI ? void 0 : QI.breakAfter) && !TI && sI != this.view.contentDOM && this.lineBreak();
            break
          }
          let eI = cs.get(TI);
          (QI && eI ? QI.breakAfter : (QI ? QI.breakAfter : GI(WI)) || GI(TI) && ("BR" != WI.nodeName || (null === QI || void 0 === QI ? void 0 : QI.isWidget())) && this.text.length > II) && !sW(TI, RI) && this.lineBreak(), WI = TI
        }
        return this.findPointBefore(sI, RI), this
      }
      readTextNode(II) {
        let RI = II.nodeValue;
        for (let sI of this.points) sI.node == II && (sI.pos = this.text.length + Math.min(sI.offset, RI.length));
        for (let sI = 0, WI = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let QI, TI = -1,
            eI = 1;
          if (this.lineSeparator ? (TI = RI.indexOf(this.lineSeparator, sI), eI = this.lineSeparator.length) : (QI = WI.exec(RI)) && (TI = QI.index, eI = QI[0].length), this.append(RI.slice(sI, TI < 0 ? RI.length : TI)), TI < 0) break;
          if (this.lineBreak(), eI > 1)
            for (let RI of this.points) RI.node == II && RI.pos > this.text.length && (RI.pos -= eI - 1);
          sI = TI + eI
        }
      }
      readNode(II) {
        let RI = cs.get(II),
          sI = RI && RI.overrideDOMText;
        if (null != sI) {
          this.findPointInside(II, sI.length);
          for (let II = sI.iter(); !II.next().done;) II.lineBreak ? this.lineBreak() : this.append(II.value)
        } else 3 == II.nodeType ? this.readTextNode(II) : "BR" == II.nodeName ? II.nextSibling && this.lineBreak() : 1 == II.nodeType && this.readRange(II.firstChild, null)
      }
      findPointBefore(II, RI) {
        for (let sI of this.points) sI.node == II && II.childNodes[sI.offset] == RI && (sI.pos = this.text.length)
      }
      findPointInside(II, RI) {
        for (let sI of this.points)(3 == II.nodeType ? sI.node == II : II.contains(sI.node)) && (sI.pos = this.text.length + (RW(II, sI.node, sI.offset) ? RI : 0))
      }
    }

    function RW(II, RI, sI) {
      for (;;) {
        if (!RI || sI < NI(RI)) return !1;
        if (RI == II) return !0;
        sI = UI(RI) + 1, RI = RI.parentNode
      }
    }

    function sW(II, RI) {
      let sI;
      for (; II != RI && II; II = II.nextSibling) {
        let RI = cs.get(II);
        if (!(null === RI || void 0 === RI ? void 0 : RI.isWidget())) return !1;
        RI && (sI || (sI = [])).push(RI)
      }
      if (sI)
        for (let WI of sI) {
          let II = WI.overrideDOMText;
          if (null === II || void 0 === II ? void 0 : II.length) return !1
        }
      return !0
    }
    class WW {
      constructor(II, RI) {
        this.node = II, this.offset = RI, this.pos = -1
      }
    }
    class QW {
      constructor(II, RI, sI, QI) {
        this.typeOver = QI, this.bounds = null, this.text = "", this.domChanged = RI > -1;
        let {
          impreciseHead: TI,
          impreciseAnchor: eI
        } = II.docView, gI = II.state.selection;
        if (II.state.readOnly && RI > -1) this.newSel = null;
        else if (RI > -1 && (this.bounds = TW(II.docView.tile, RI, sI, 0))) {
          let RI = TI || eI ? [] : function(II) {
              let RI = [];
              if (II.root.activeElement != II.contentDOM) return RI;
              let {
                anchorNode: sI,
                anchorOffset: WI,
                focusNode: QI,
                focusOffset: TI
              } = II.observer.selectionRange;
              sI && (RI.push(new WW(sI, WI)), QI == sI && TI == WI || RI.push(new WW(QI, TI)));
              return RI
            }(II),
            sI = new IW(RI, II);
          sI.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = sI.text, this.newSel = function(II, RI) {
            if (0 == II.length) return null;
            let sI = II[0].pos,
              QI = 2 == II.length ? II[1].pos : sI;
            return sI > -1 && QI > -1 ? WI.h.single(sI + RI, QI + RI) : null
          }(RI, this.bounds.from)
        } else {
          let RI = II.observer.selectionRange,
            sI = TI && TI.node == RI.focusNode && TI.offset == RI.focusOffset || !BI(II.contentDOM, RI.focusNode) ? gI.main.head : II.docView.posFromDOM(RI.focusNode, RI.focusOffset),
            QI = eI && eI.node == RI.anchorNode && eI.offset == RI.anchorOffset || !BI(II.contentDOM, RI.anchorNode) ? gI.main.anchor : II.docView.posFromDOM(RI.anchorNode, RI.anchorOffset),
            MI = II.viewport;
          if ((HI.ios || HI.chrome) && gI.main.empty && sI != QI && (MI.from > 0 || MI.to < II.state.doc.length)) {
            let RI = Math.min(sI, QI),
              WI = Math.max(sI, QI),
              TI = MI.from - RI,
              eI = MI.to - WI;
            0 != TI && 1 != TI && 0 != RI || 0 != eI && -1 != eI && WI != II.state.doc.length || (sI = 0, QI = II.state.doc.length)
          }
          if (II.inputState.composing > -1 && gI.AX.length > 1) this.newSel = gI.replaceRange(WI.h.range(QI, sI));
          else if (II.lineWrapping && QI == sI && (!gI.main.empty || gI.main.head != sI) && II.inputState.lastTouchTime > Date.now() - 100) {
            let RI = II.coordsAtPos(sI, -1),
              QI = 0;
            RI && (QI = II.inputState.lastTouchY <= RI.bottom ? -1 : 1), this.newSel = WI.h.create([WI.h.cursor(sI, QI)])
          } else this.newSel = WI.h.single(QI, sI)
        }
      }
    }

    function TW(II, RI, sI, WI) {
      if (II.isComposite()) {
        let QI = -1,
          TI = -1,
          eI = -1,
          gI = -1;
        for (let MI = 0, OI = WI, lI = WI; MI < II.children.length; MI++) {
          let WI = II.children[MI],
            AI = OI + WI.length;
          if (OI < RI && AI > sI) return TW(WI, RI, sI, OI);
          if (AI >= RI && -1 == QI && (QI = MI, TI = OI), OI > sI && WI.dom.parentNode == II.dom) {
            eI = MI, gI = lI;
            break
          }
          lI = AI, OI = AI + WI.breakAfter
        }
        return {
          from: TI,
          to: gI < 0 ? WI + II.length : gI,
          startDOM: (QI ? II.children[QI - 1].dom.nextSibling : null) || II.dom.firstChild,
          endDOM: eI < II.children.length && eI >= 0 ? II.children[eI].dom : null
        }
      }
      return II.isText() ? {
        from: WI,
        to: WI + II.length,
        startDOM: II.dom,
        endDOM: II.dom.nextSibling
      } : null
    }

    function eW(II, RI) {
      let sI, {
          newSel: QI
        } = RI,
        {
          state: TI
        } = II,
        eI = TI.selection.main,
        gI = II.inputState.lastKeyTime > Date.now() - 100 ? II.inputState.lastKeyCode : -1;
      if (RI.bounds) {
        let {
          from: II,
          to: QI
        } = RI.bounds, MI = eI.from, OI = null;
        (8 === gI || HI.android && RI.text.length < QI - II) && (MI = eI.to, OI = "end");
        let lI, AI, cI = TI.doc.sliceString(II, QI, hs);
        !eI.empty && eI.from >= II && eI.to <= QI && (RI.typeOver || cI != RI.text) && cI.slice(0, eI.from - II) == RI.text.slice(0, eI.from - II) && cI.slice(eI.to - II) == RI.text.slice(lI = RI.text.length - (cI.length - (eI.to - II))) ? sI = {
          from: eI.from,
          to: eI.to,
          insert: WI.E.of(RI.text.slice(eI.from - II, lI).split(hs))
        } : (AI = MW(cI, RI.text, MI - II, OI)) && (HI.chrome && 13 == gI && AI.toB == AI.from + 2 && RI.text.slice(AI.from, AI.toB) == hs + hs && AI.toB--, sI = {
          from: II + AI.from,
          to: II + AI.toA,
          insert: WI.E.of(RI.text.slice(AI.from, AI.toB).split(hs))
        })
      } else QI && (!II.hasFocus && TI.facet(uR) || OW(QI, eI)) && (QI = null);
      if (!sI && !QI) return !1;
      if ((HI.mac || HI.android) && sI && sI.from == sI.to && sI.from == eI.head - 1 && /^\. ?$/.test(sI.insert.toString()) && "off" == II.contentDOM.getAttribute("autocorrect") ? (QI && 2 == sI.insert.length && (QI = WI.h.single(QI.main.anchor - 1, QI.main.head - 1)), sI = {
          from: sI.from,
          to: sI.to,
          insert: WI.E.of([sI.insert.toString().replace(".", " ")])
        }) : TI.doc.lineAt(eI.from).to < eI.to && II.docView.lineHasWidget(eI.to) && II.inputState.insertingTextAt > Date.now() - 50 ? sI = {
          from: eI.from,
          to: eI.to,
          insert: TI.toText(II.inputState.insertingText)
        } : HI.chrome && sI && sI.from == sI.to && sI.from == eI.head && "\n " == sI.insert.toString() && II.lineWrapping && (QI && (QI = WI.h.single(QI.main.anchor - 1, QI.main.head - 1)), sI = {
          from: eI.from,
          to: eI.to,
          insert: WI.E.of([" "])
        }), sI) return gW(II, sI, QI, gI);
      if (QI && !OW(QI, eI)) {
        let RI = !1,
          sI = "select";
        return II.inputState.lastSelectionTime > Date.now() - 50 && ("select" == II.inputState.lastSelectionOrigin && (RI = !0), sI = II.inputState.lastSelectionOrigin, "select.pointer" == sI && (QI = Ns(TI.facet(Ws).map((RI => RI(II))), QI))), II.dispatch({
          selection: QI,
          scrollIntoView: RI,
          userEvent: sI
        }), !0
      }
      return !1
    }

    function gW(II, RI, sI) {
      let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (HI.ios && II.inputState.flushIOSKey(RI)) return !0;
      let TI = II.state.selection.main;
      if (HI.android && (RI.to == TI.to && (RI.from == TI.from || RI.from == TI.from - 1 && " " == II.state.sliceDoc(RI.from, TI.from)) && 1 == RI.insert.length && 2 == RI.insert.lines && QR(II.contentDOM, "Enter", 13) || (RI.from == TI.from - 1 && RI.to == TI.to && 0 == RI.insert.length || 8 == QI && RI.insert.length < RI.to - RI.from && RI.to > TI.head) && QR(II.contentDOM, "Backspace", 8) || RI.from == TI.from && RI.to == TI.to + 1 && 0 == RI.insert.length && QR(II.contentDOM, "Delete", 46))) return !0;
      let eI, gI = RI.insert.toString();
      II.inputState.composing >= 0 && II.inputState.composing++;
      let MI = () => eI || (eI = function(II, RI, sI) {
        let QI, TI = II.state,
          eI = TI.selection.main,
          gI = -1;
        if (RI.from == RI.to && RI.from < eI.from || RI.from > eI.to) {
          let sI = RI.from < eI.from ? -1 : 1,
            WI = sI < 0 ? eI.from : eI.to,
            QI = us(TI.facet(Ws).map((RI => RI(II))), WI, sI);
          RI.from == QI && (gI = QI)
        }
        if (gI > -1) QI = {
          changes: RI,
          selection: WI.h.cursor(RI.from + RI.insert.length, -1)
        };
        else if (RI.from >= eI.from && RI.to <= eI.to && RI.to - RI.from >= (eI.to - eI.from) / 3 && (!sI || sI.main.empty && sI.main.from == RI.from + RI.insert.length) && II.inputState.composing < 0) {
          let sI = eI.from < RI.from ? TI.sliceDoc(eI.from, RI.from) : "",
            WI = eI.to > RI.to ? TI.sliceDoc(RI.to, eI.to) : "";
          QI = TI.replaceSelection(II.state.toText(sI + RI.insert.sliceString(0, void 0, II.state.lineBreak) + WI))
        } else {
          let gI = TI.changes(RI),
            MI = sI && sI.main.to <= gI.newLength ? sI.main : void 0;
          if (TI.selection.AX.length > 1 && (II.inputState.composing >= 0 || II.inputState.compositionPendingChange) && RI.to <= eI.to + 10 && RI.to >= eI.to - 10) {
            let OI, lI = II.state.sliceDoc(RI.from, RI.to),
              AI = sI && Bs(II, sI.main.head);
            if (AI) {
              let II = RI.insert.length - (RI.to - RI.from);
              OI = {
                from: AI.from,
                to: AI.to - II
              }
            } else OI = II.state.doc.lineAt(eI.head);
            let cI = eI.to - RI.to;
            QI = TI.changeByRange((sI => {
              if (sI.from == eI.from && sI.to == eI.to) return {
                changes: gI,
                range: MI || sI.map(gI)
              };
              let QI = sI.to - cI,
                AI = QI - lI.length;
              if (II.state.sliceDoc(AI, QI) != lI || QI >= OI.from && AI <= OI.to) return {
                range: sI
              };
              let zI = TI.changes({
                  from: AI,
                  to: QI,
                  insert: RI.insert
                }),
                JI = sI.to - eI.to;
              return {
                changes: zI,
                range: MI ? WI.h.range(Math.max(0, MI.anchor + JI), Math.max(0, MI.head + JI)) : sI.map(zI)
              }
            }))
          } else QI = {
            changes: gI,
            selection: MI && TI.selection.replaceRange(MI)
          }
        }
        let MI = "input.type";
        (II.composing || II.inputState.compositionPendingChange && II.inputState.compositionEndedAt > Date.now() - 50) && (II.inputState.compositionPendingChange = !1, MI += ".compose", II.inputState.compositionFirstChange && (MI += ".start", II.inputState.compositionFirstChange = !1));
        return TI.update(QI, {
          userEvent: MI,
          scrollIntoView: !0
        })
      }(II, RI, sI));
      return II.state.facet(FR).some((sI => sI(II, RI.from, RI.to, gI, MI))) || II.dispatch(MI()), !0
    }

    function MW(II, RI, sI, WI) {
      let QI = Math.min(II.length, RI.length),
        TI = 0;
      for (; TI < QI && II.charCodeAt(TI) == RI.charCodeAt(TI);) TI++;
      if (TI == QI && II.length == RI.length) return null;
      let eI = II.length,
        gI = RI.length;
      for (; eI > 0 && gI > 0 && II.charCodeAt(eI - 1) == RI.charCodeAt(gI - 1);) eI--, gI--;
      if ("end" == WI) {
        sI -= eI + Math.max(0, TI - Math.min(eI, gI)) - TI
      }
      if (eI < TI && II.length < RI.length) {
        TI -= sI <= TI && sI >= eI ? TI - sI : 0, gI = TI + (gI - eI), eI = TI
      } else if (gI < TI) {
        TI -= sI <= TI && sI >= gI ? TI - sI : 0, eI = TI + (eI - gI), gI = TI
      }
      return {
        from: TI,
        toA: eI,
        toB: gI
      }
    }

    function OW(II, RI) {
      return RI.head == II.main.head && RI.anchor == II.main.anchor
    }
    class lW {
      setSelectionOrigin(II) {
        this.lastSelectionOrigin = II, this.lastSelectionTime = Date.now()
      }
      constructor(II) {
        this.view = II, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = II.hasFocus, HI.safari && II.contentDOM.addEventListener("input", (() => null)), HI.gecko && function(II) {
          FW.has(II) || (FW.add(II), II.addEventListener("copy", (() => {})), II.addEventListener("cut", (() => {})))
        }(II.contentDOM.ownerDocument)
      }
      handleEvent(II) {
        (function(II, RI) {
          if (!RI.bubbles) return !0;
          if (RI.defaultPrevented) return !1;
          for (let sI, WI = RI.target; WI != II.contentDOM; WI = WI.parentNode)
            if (!WI || 11 == WI.nodeType || (sI = cs.get(WI)) && sI.isWidget() && !sI.isHidden && sI.widget.ignoreEvent(RI)) return !1;
          return !0
        })(this.view, II) && !this.ignoreDuringComposition(II) && ("keydown" == II.type && this.keydown(II) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(II.type, II))) : this.runHandlers(II.type, II)))
      }
      runHandlers(II, RI) {
        let sI = this.handlers[II];
        if (sI) {
          for (let II of sI.observers) II(this.view, RI);
          for (let II of sI.handlers) {
            if (RI.defaultPrevented) break;
            if (II(this.view, RI)) {
              RI.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(II) {
        let RI = cW(II),
          sI = this.handlers,
          WI = this.view.contentDOM;
        for (let QI in RI)
          if ("scroll" != QI) {
            let II = !RI[QI].handlers.length,
              TI = sI[QI];
            TI && II != !TI.handlers.length && (WI.removeEventListener(QI, this.handleEvent), TI = null), TI || WI.addEventListener(QI, this.handleEvent, {
              passive: II
            })
          } for (let QI in sI) "scroll" == QI || RI[QI] || WI.removeEventListener(QI, this.handleEvent);
        this.handlers = RI
      }
      keydown(II) {
        if (this.lastKeyCode = II.keyCode, this.lastKeyTime = Date.now(), 9 == II.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != II.keyCode && qW.indexOf(II.keyCode) < 0 && (this.tabFocusMode = -1), HI.android && HI.chrome && !II.synthetic && (13 == II.keyCode || 8 == II.keyCode)) return this.view.observer.delayAndroidKey(II.key, II.keyCode), !0;
        let RI;
        return !HI.ios || II.synthetic || II.altKey || II.metaKey || II.shiftKey || !((RI = zW.find((RI => RI.keyCode == II.keyCode))) && !II.ctrlKey || JW.indexOf(II.key) > -1 && II.ctrlKey) ? (229 != II.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = RI || II, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(II) {
        let RI = this.pendingIOSKey;
        return !!RI && (!("Enter" == RI.key && II && II.from < II.to && /^\S+$/.test(II.insert.toString())) && (this.pendingIOSKey = void 0, QR(this.view.contentDOM, RI.key, RI.keyCode, RI instanceof KeyboardEvent ? RI : void 0)))
      }
      ignoreDuringComposition(II) {
        return !(!/^key/.test(II.type) || II.synthetic) && (this.composing > 0 || !!(HI.safari && !HI.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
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

    function AW(II, RI) {
      return (sI, WI) => {
        try {
          return RI.call(II, WI, sI)
        } catch (QI) {
          GR(sI.state, QI)
        }
      }
    }

    function cW(II) {
      let RI = Object.create(null);

      function sI(II) {
        return RI[II] || (RI[II] = {
          observers: [],
          handlers: []
        })
      }
      for (let WI of II) {
        let II = WI.spec,
          RI = II && II.plugin.domEventHandlers,
          QI = II && II.plugin.domEventObservers;
        if (RI)
          for (let TI in RI) {
            let II = RI[TI];
            II && sI(TI).handlers.push(AW(WI.value, II))
          }
        if (QI)
          for (let TI in QI) {
            let II = QI[TI];
            II && sI(TI).observers.push(AW(WI.value, II))
          }
      }
      for (let WI in EW) sI(WI).handlers.push(EW[WI]);
      for (let WI in kW) sI(WI).observers.push(kW[WI]);
      return RI
    }
    const zW = [{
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
      JW = "dthko",
      qW = [16, 17, 18, 20, 91, 92, 224, 225];

    function XW(II) {
      return .7 * Math.max(0, II) + 8
    }
    class wW {
      constructor(II, RI, sI, QI) {
        this.view = II, this.startEvent = RI, this.style = sI, this.mustSelect = QI, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = RI, this.scrollParents = yI(II.contentDOM), this.atoms = II.state.facet(Ws).map((RI => RI(II)));
        let TI = II.contentDOM.ownerDocument;
        TI.addEventListener("mousemove", this.move = this.move.bind(this)), TI.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = RI.shiftKey, this.multiple = II.state.facet(WI.j.allowMultipleSelections) && function(II, RI) {
          let sI = II.state.facet(jR);
          return sI.length ? sI[0](RI) : HI.mac ? RI.metaKey : RI.ctrlKey
        }(II, RI), this.dragging = !(! function(II, RI) {
          let {
            main: sI
          } = II.state.selection;
          if (sI.empty) return !1;
          let WI = DI(II.root);
          if (!WI || 0 == WI.rangeCount) return !0;
          let QI = WI.getRangeAt(0).getClientRects();
          for (let TI = 0; TI < QI.length; TI++) {
            let II = QI[TI];
            if (II.left <= RI.clientX && II.right >= RI.clientX && II.top <= RI.clientY && II.bottom >= RI.clientY) return !0
          }
          return !1
        }(II, RI) || 1 != dW(RI)) && null
      }
      start(II) {
        !1 === this.dragging && this.select(II)
      }
      move(II) {
        if (0 == II.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (RI = this.startEvent, sI = II, Math.max(Math.abs(RI.clientX - sI.clientX), Math.abs(RI.clientY - sI.clientY)) < 10)) return;
        var RI, sI;
        this.select(this.lastEvent = II);
        let WI = 0,
          QI = 0,
          TI = 0,
          eI = 0,
          gI = this.view.win.innerWidth,
          MI = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: TI,
          right: gI
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: eI,
          bottom: MI
        } = this.scrollParents.y.getBoundingClientRect());
        let OI = gs(this.view);
        II.clientX - OI.left <= TI + 6 ? WI = -XW(TI - II.clientX) : II.clientX + OI.right >= gI - 6 && (WI = XW(II.clientX - gI)), II.clientY - OI.top <= eI + 6 ? QI = -XW(eI - II.clientY) : II.clientY + OI.bottom >= MI - 6 && (QI = XW(II.clientY - MI)), this.setScrollSpeed(WI, QI)
      }
      up(II) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || II.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let II = this.view.contentDOM.ownerDocument;
        II.removeEventListener("mousemove", this.move), II.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(II, RI) {
        this.scrollSpeed = {
          x: II,
          y: RI
        }, II || RI ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: II,
          y: RI
        } = this.scrollSpeed;
        II && this.scrollParents.x && (this.scrollParents.x.scrollLeft += II, II = 0), RI && this.scrollParents.y && (this.scrollParents.y.scrollTop += RI, RI = 0), (II || RI) && this.view.win.scrollBy(II, RI), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(II) {
        let {
          view: RI
        } = this, sI = Ns(this.atoms, this.style.get(II, this.extend, this.multiple));
        !this.mustSelect && sI.eq(RI.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: sI,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(II) {
        II.transactions.some((II => II.isUserEvent("input.type"))) ? this.destroy() : this.style.update(II) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const EW = Object.create(null),
      kW = Object.create(null),
      bW = HI.ie && HI.ie_version < 15 || HI.ios && HI.webkit_version < 604;

    function xW(II, RI, sI) {
      for (let WI of II.facet(RI)) sI = WI(sI, II);
      return sI
    }

    function SW(II, RI) {
      RI = xW(II.state, mR, RI);
      let sI, {
          state: QI
        } = II,
        TI = 1,
        eI = QI.toText(RI),
        gI = eI.lines == QI.selection.AX.length;
      if (null != nW && QI.selection.AX.every((II => II.empty)) && nW == eI.toString()) {
        let II = -1;
        sI = QI.changeByRange((sI => {
          let MI = QI.doc.lineAt(sI.from);
          if (MI.from == II) return {
            range: sI
          };
          II = MI.from;
          let OI = QI.toText((gI ? eI.line(TI++).text : RI) + QI.lineBreak);
          return {
            changes: {
              from: MI.from,
              insert: OI
            },
            range: WI.h.cursor(sI.from + OI.length)
          }
        }))
      } else sI = gI ? QI.changeByRange((II => {
        let RI = eI.line(TI++);
        return {
          changes: {
            from: II.from,
            to: II.to,
            insert: RI.text
          },
          range: WI.h.cursor(II.from + RI.length)
        }
      })) : QI.replaceSelection(eI);
      II.dispatch(sI, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function HW(II, RI, sI, QI) {
      if (1 == QI) return WI.h.cursor(RI, sI);
      if (2 == QI) return function(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          QI = II.charCategorizer(RI),
          TI = II.doc.lineAt(RI),
          eI = RI - TI.from;
        if (0 == TI.length) return WI.h.cursor(RI);
        0 == eI ? sI = 1 : eI == TI.length && (sI = -1);
        let gI = eI,
          MI = eI;
        sI < 0 ? gI = (0, WI.Z)(TI.text, eI, !1) : MI = (0, WI.Z)(TI.text, eI);
        let OI = QI(TI.text.slice(gI, MI));
        for (; gI > 0;) {
          let II = (0, WI.Z)(TI.text, gI, !1);
          if (QI(TI.text.slice(II, gI)) != OI) break;
          gI = II
        }
        for (; MI < TI.length;) {
          let II = (0, WI.Z)(TI.text, MI);
          if (QI(TI.text.slice(MI, II)) != OI) break;
          MI = II
        }
        return WI.h.range(gI + TI.from, MI + TI.from)
      }(II.state, RI, sI);
      {
        let QI = II.docView.lineAt(RI, sI),
          TI = II.state.doc.lineAt(QI ? QI.posAtEnd : RI),
          eI = QI ? QI.posAtStart : TI.from,
          gI = QI ? QI.posAtEnd : TI.to;
        return gI < II.state.doc.length && gI == TI.to && gI++, WI.h.range(eI, gI)
      }
    }
    kW.scroll = II => {
      II.inputState.lastScrollTop = II.scrollDOM.scrollTop, II.inputState.lastScrollLeft = II.scrollDOM.scrollLeft
    }, kW.wheel = kW.mousewheel = II => {
      II.inputState.lastWheelEvent = Date.now()
    }, EW.keydown = (II, RI) => (II.inputState.setSelectionOrigin("select"), 27 == RI.keyCode && 0 != II.inputState.tabFocusMode && (II.inputState.tabFocusMode = Date.now() + 2e3), !1), kW.touchstart = (II, RI) => {
      let sI = II.inputState,
        WI = RI.targetTouches[0];
      sI.lastTouchTime = Date.now(), WI && (sI.lastTouchX = WI.clientX, sI.lastTouchY = WI.clientY), sI.setSelectionOrigin("select.pointer")
    }, kW.touchmove = II => {
      II.inputState.setSelectionOrigin("select.pointer")
    }, EW.mousedown = (II, RI) => {
      if (II.observer.flush(), II.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let sI = null;
      for (let WI of II.state.facet(ZR))
        if (sI = WI(II, RI), sI) break;
      if (sI || 0 != RI.button || (sI = function(II, RI) {
          let sI = II.posAndSideAtCoords({
              x: RI.clientX,
              y: RI.clientY
            }, !1),
            QI = dW(RI),
            TI = II.state.selection;
          return {
            update(II) {
              II.docChanged && (sI.pos = II.changes.mapPos(sI.pos), TI = TI.map(II.changes))
            },
            get(RI, eI, gI) {
              let MI, OI = II.posAndSideAtCoords({
                  x: RI.clientX,
                  y: RI.clientY
                }, !1),
                lI = HW(II, OI.pos, OI.assoc, QI);
              if (sI.pos != OI.pos && !eI) {
                let RI = HW(II, sI.pos, sI.assoc, QI),
                  TI = Math.min(RI.from, lI.from),
                  eI = Math.max(RI.to, lI.to);
                lI = TI < lI.from ? WI.h.range(TI, eI, lI.assoc) : WI.h.range(eI, TI, lI.assoc)
              }
              return eI ? TI.replaceRange(TI.main.extend(lI.from, lI.to, lI.assoc)) : gI && 1 == QI && TI.AX.length > 1 && (MI = function(II, RI) {
                for (let sI = 0; sI < II.AX.length; sI++) {
                  let {
                    from: QI,
                    to: TI
                  } = II.AX[sI];
                  if (QI <= RI && TI >= RI) return WI.h.create(II.AX.slice(0, sI).concat(II.AX.slice(sI + 1)), II.mainIndex == sI ? 0 : II.mainIndex - (II.mainIndex > sI ? 1 : 0))
                }
                return null
              }(TI, OI.pos)) ? MI : gI ? TI.addRange(lI) : WI.h.create([lI])
            }
          }
        }(II, RI)), sI) {
        let WI = !II.hasFocus;
        II.inputState.startMouseSelection(new wW(II, RI, sI, WI)), WI && II.observer.ignore((() => {
          sR(II.contentDOM);
          let RI = II.root.activeElement;
          RI && !RI.contains(II.contentDOM) && RI.blur()
        }));
        let QI = II.inputState.mouseSelection;
        if (QI) return QI.start(RI), !1 === QI.dragging
      } else II.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const pW = HI.ie && HI.ie_version <= 11;
    let vW = null,
      KW = 0,
      rW = 0;

    function dW(II) {
      if (!pW) return II.detail;
      let RI = vW,
        sI = rW;
      return vW = II, rW = Date.now(), KW = !RI || sI > Date.now() - 400 && Math.abs(RI.clientX - II.clientX) < 2 && Math.abs(RI.clientY - II.clientY) < 2 ? (KW + 1) % 3 : 1
    }

    function jW(II, RI, sI, WI) {
      if (!(sI = xW(II.state, mR, sI))) return;
      let QI = II.posAtCoords({
          x: RI.clientX,
          y: RI.clientY
        }, !1),
        {
          draggedContent: TI
        } = II.inputState,
        eI = WI && TI && function(II, RI) {
          let sI = II.state.facet(nR);
          return sI.length ? sI[0](RI) : HI.mac ? !RI.altKey : !RI.ctrlKey
        }(II, RI) ? {
          from: TI.from,
          to: TI.to
        } : null,
        gI = {
          from: QI,
          insert: sI
        },
        MI = II.state.changes(eI ? [eI, gI] : gI);
      II.focus(), II.dispatch({
        changes: MI,
        selection: {
          anchor: MI.mapPos(QI, -1),
          head: MI.mapPos(QI, 1)
        },
        userEvent: eI ? "move.drop" : "input.drop"
      }), II.inputState.draggedContent = null
    }
    EW.dragstart = (II, RI) => {
      let {
        selection: {
          main: sI
        }
      } = II.state;
      if (RI.target.draggable) {
        let QI = II.docView.tile.nearest(RI.target);
        if (QI && QI.isWidget()) {
          let II = QI.posAtStart,
            RI = II + QI.length;
          (II >= sI.to || RI <= sI.from) && (sI = WI.h.range(II, RI))
        }
      }
      let {
        inputState: QI
      } = II;
      return QI.mouseSelection && (QI.mouseSelection.dragging = !0), QI.draggedContent = sI, RI.dataTransfer && (RI.dataTransfer.setData("Text", xW(II.state, VR, II.state.sliceDoc(sI.from, sI.to))), RI.dataTransfer.effectAllowed = "copyMove"), !1
    }, EW.dragend = II => (II.inputState.draggedContent = null, !1), EW.drop = (II, RI) => {
      if (!RI.dataTransfer) return !1;
      if (II.state.readOnly) return !0;
      let sI = RI.dataTransfer.files;
      if (sI && sI.length) {
        let WI = Array(sI.length),
          QI = 0,
          TI = () => {
            ++QI == sI.length && jW(II, RI, WI.filter((II => null != II)).join(II.state.lineBreak), !1)
          };
        for (let II = 0; II < sI.length; II++) {
          let RI = new FileReader;
          RI.onerror = TI, RI.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(RI.result) || (WI[II] = RI.result), TI()
          }, RI.readAsText(sI[II])
        }
        return !0
      } {
        let sI = RI.dataTransfer.getData("Text");
        if (sI) return jW(II, RI, sI, !0), !0
      }
      return !1
    }, EW.paste = (II, RI) => {
      if (II.state.readOnly) return !0;
      II.observer.flush();
      let sI = bW ? null : RI.clipboardData;
      return sI ? (SW(II, sI.getData("text/plain") || sI.getData("text/uri-list")), !0) : (function(II) {
        let RI = II.dom.parentNode;
        if (!RI) return;
        let sI = RI.appendChild(document.createElement("textarea"));
        sI.style.cssText = "position: fixed; left: -10000px; top: 10px", sI.focus(), setTimeout((() => {
          II.focus(), sI.remove(), SW(II, sI.value)
        }), 50)
      }(II), !1)
    };
    let nW = null;
    EW.copy = EW.cut = (II, RI) => {
      if (!tI(II.contentDOM, II.observer.selectionRange)) return !1;
      let {
        text: sI,
        AX: WI,
        linewise: QI
      } = function(II) {
        let RI = [],
          sI = [],
          WI = !1;
        for (let QI of II.selection.AX) QI.empty || (RI.push(II.sliceDoc(QI.from, QI.to)), sI.push(QI));
        if (!RI.length) {
          let QI = -1;
          for (let {
              from: WI
            }
            of II.selection.AX) {
            let TI = II.doc.lineAt(WI);
            TI.number > QI && (RI.push(TI.text), sI.push({
              from: TI.from,
              to: Math.min(II.doc.length, TI.to + 1)
            })), QI = TI.number
          }
          WI = !0
        }
        return {
          text: xW(II, VR, RI.join(II.lineBreak)),
          AX: sI,
          linewise: WI
        }
      }(II.state);
      if (!sI && !QI) return !1;
      nW = QI ? sI : null, "cut" != RI.type || II.state.readOnly || II.dispatch({
        changes: WI,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let TI = bW ? null : RI.clipboardData;
      return TI ? (TI.clearData(), TI.setData("text/plain", sI), !0) : (function(II, RI) {
        let sI = II.dom.parentNode;
        if (!sI) return;
        let WI = sI.appendChild(document.createElement("textarea"));
        WI.style.cssText = "position: fixed; left: -10000px; top: 10px", WI.value = RI, WI.focus(), WI.selectionEnd = RI.length, WI.selectionStart = 0, setTimeout((() => {
          WI.remove(), II.focus()
        }), 50)
      }(II, sI), !1)
    };
    const ZW = WI.b.define();

    function LW(II, RI) {
      let sI = [];
      for (let WI of II.facet(iR)) {
        let QI = WI(II, RI);
        QI && sI.push(QI)
      }
      return sI.length ? II.update({
        effects: sI,
        annotations: ZW.of(!0)
      }) : null
    }

    function CW(II) {
      setTimeout((() => {
        let RI = II.hasFocus;
        if (RI != II.inputState.notifiedFocused) {
          let sI = LW(II.state, RI);
          sI ? II.dispatch(sI) : II.update([])
        }
      }), 10)
    }
    kW.focus = II => {
      II.inputState.lastFocusTime = Date.now(), II.scrollDOM.scrollTop || !II.inputState.lastScrollTop && !II.inputState.lastScrollLeft || (II.scrollDOM.scrollTop = II.inputState.lastScrollTop, II.scrollDOM.scrollLeft = II.inputState.lastScrollLeft), CW(II)
    }, kW.blur = II => {
      II.observer.clearSelectionRange(), CW(II)
    }, kW.compositionstart = kW.compositionupdate = II => {
      II.observer.editContext || (null == II.inputState.compositionFirstChange && (II.inputState.compositionFirstChange = !0), II.inputState.composing < 0 && (II.inputState.composing = 0))
    }, kW.compositionend = II => {
      II.observer.editContext || (II.inputState.composing = -1, II.inputState.compositionEndedAt = Date.now(), II.inputState.compositionPendingKey = !0, II.inputState.compositionPendingChange = II.observer.pendingRecords().length > 0, II.inputState.compositionFirstChange = null, HI.chrome && HI.android ? II.observer.flushSoon() : II.inputState.compositionPendingChange ? Promise.resolve().then((() => II.observer.flush())) : setTimeout((() => {
        II.inputState.composing < 0 && II.docView.hasComposition && II.update([])
      }), 50))
    }, kW.contextmenu = II => {
      II.inputState.lastContextMenu = Date.now()
    }, EW.beforeinput = (II, RI) => {
      var sI, WI;
      if ("insertText" != RI.inputType && "insertCompositionText" != RI.inputType || (II.inputState.insertingText = RI.data, II.inputState.insertingTextAt = Date.now()), "insertReplacementText" == RI.inputType && II.observer.editContext) {
        let WI = null === (sI = RI.dataTransfer) || void 0 === sI ? void 0 : sI.getData("text/plain"),
          QI = RI.getTargetRanges();
        if (WI && QI.length) {
          let RI = QI[0],
            sI = II.posAtDOM(RI.startContainer, RI.startOffset),
            TI = II.posAtDOM(RI.endContainer, RI.endOffset);
          return gW(II, {
            from: sI,
            to: TI,
            insert: II.state.toText(WI)
          }, null), !0
        }
      }
      let QI;
      if (HI.chrome && HI.android && (QI = zW.find((II => II.inputType == RI.inputType))) && (II.observer.delayAndroidKey(QI.key, QI.keyCode), "Backspace" == QI.key || "Delete" == QI.key)) {
        let RI = (null === (WI = window.visualViewport) || void 0 === WI ? void 0 : WI.height) || 0;
        setTimeout((() => {
          var sI;
          ((null === (sI = window.visualViewport) || void 0 === sI ? void 0 : sI.height) || 0) > RI + 10 && II.hasFocus && (II.contentDOM.blur(), II.focus())
        }), 100)
      }
      return HI.ios && "deleteContentForward" == RI.inputType && II.observer.flushSoon(), HI.safari && "insertText" == RI.inputType && II.inputState.composing >= 0 && setTimeout((() => kW.compositionend(II, RI)), 20), !1
    };
    const FW = new Set;
    const iW = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let mW = !1;

    function VW() {
      mW = !1
    }
    class DW {
      constructor(II) {
        this.lineWrapping = II, this.doc = WI.E.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(II, RI) {
        let sI = this.doc.lineAt(RI).number - this.doc.lineAt(II).number + 1;
        return this.lineWrapping && (sI += Math.max(0, Math.ceil((RI - II - sI * this.lineLength * .5) / this.lineLength))), this.lineHeight * sI
      }
      heightForLine(II) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((II - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(II) {
        return this.doc = II, this
      }
      mustRefreshForWrapping(II) {
        return iW.indexOf(II) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(II) {
        let RI = !1;
        for (let sI = 0; sI < II.length; sI++) {
          let WI = II[sI];
          WI < 0 ? sI++ : this.heightSamples[Math.floor(10 * WI)] || (RI = !0, this.heightSamples[Math.floor(10 * WI)] = !0)
        }
        return RI
      }
      refresh(II, RI, sI, WI, QI, TI) {
        let eI = iW.indexOf(II) > -1,
          gI = Math.abs(RI - this.lineHeight) > .3 || this.lineWrapping != eI || Math.abs(sI - this.charWidth) > .1;
        if (this.lineWrapping = eI, this.lineHeight = RI, this.charWidth = sI, this.textHeight = WI, this.lineLength = QI, gI) {
          this.heightSamples = {};
          for (let II = 0; II < TI.length; II++) {
            let RI = TI[II];
            RI < 0 ? II++ : this.heightSamples[Math.floor(10 * RI)] = !0
          }
        }
        return gI
      }
    }
    class BW {
      constructor(II, RI) {
        this.from = II, this.heights = RI, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class tW {
      constructor(II, RI, sI, WI, QI) {
        this.from = II, this.length = RI, this.top = sI, this.height = WI, this._content = QI
      }
      get type() {
        return "number" == typeof this._content ? nI.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof FI ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(II) {
        let RI = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(II._content) ? II._content : [II]);
        return new tW(this.from, this.length + II.length, this.top, this.height + II.height, RI)
      }
    }
    var fW = function(II) {
      return II[II.ByPos = 0] = "ByPos", II[II.ByHeight = 1] = "ByHeight", II[II.ByPosNoHeight = 2] = "ByPosNoHeight", II
    }(fW || (fW = {}));
    const YW = .001;
    class UW {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = II, this.height = RI, this.flags = sI
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(II) {
        this.flags = (II ? 2 : 0) | -3 & this.flags
      }
      setHeight(II) {
        this.height != II && (Math.abs(this.height - II) > YW && (mW = !0), this.height = II)
      }
      replace(II, RI, sI) {
        return UW.of(sI)
      }
      decomposeLeft(II, RI) {
        RI.push(this)
      }
      decomposeRight(II, RI) {
        RI.push(this)
      }
      applyChanges(II, RI, sI, WI) {
        let QI = this,
          TI = sI.doc;
        for (let eI = WI.length - 1; eI >= 0; eI--) {
          let {
            fromA: gI,
            toA: MI,
            fromB: OI,
            toB: lI
          } = WI[eI], AI = QI.lineAt(gI, fW.ByPosNoHeight, sI.setDoc(RI), 0, 0), cI = AI.to >= MI ? AI : QI.lineAt(MI, fW.ByPosNoHeight, sI, 0, 0);
          for (lI += cI.to - MI, MI = cI.to; eI > 0 && AI.from <= WI[eI - 1].toA;) gI = WI[eI - 1].fromA, OI = WI[eI - 1].fromB, eI--, gI < AI.from && (AI = QI.lineAt(gI, fW.ByPosNoHeight, sI, 0, 0));
          OI += AI.from - gI, gI = AI.from;
          let zI = hW.build(sI.setDoc(TI), II, OI, lI);
          QI = GW(QI, QI.replace(gI, MI, zI))
        }
        return QI.updateHeight(sI, 0)
      }
      static empty() {
        return new aW(0, 0, 0)
      }
      static of (II) {
        if (1 == II.length) return II[0];
        let RI = 0,
          sI = II.length,
          WI = 0,
          QI = 0;
        for (;;)
          if (RI == sI)
            if (WI > 2 * QI) {
              let QI = II[RI - 1];
              QI.break ? II.splice(--RI, 1, QI.left, null, QI.right) : II.splice(--RI, 1, QI.left, QI.right), sI += 1 + QI.break, WI -= QI.size
            } else {
              if (!(QI > 2 * WI)) break;
              {
                let RI = II[sI];
                RI.break ? II.splice(sI, 1, RI.left, null, RI.right) : II.splice(sI, 1, RI.left, RI.right), sI += 2 + RI.break, QI -= RI.size
              }
            }
        else if (WI < QI) {
          let sI = II[RI++];
          sI && (WI += sI.size)
        } else {
          let RI = II[--sI];
          RI && (QI += RI.size)
        }
        let TI = 0;
        return null == II[RI - 1] ? (TI = 1, RI--) : null == II[RI] && (TI = 1, sI++), new PW(UW.of(II.slice(0, RI)), TI, UW.of(II.slice(sI)))
      }
    }

    function GW(II, RI) {
      return II == RI ? II : (II.constructor != RI.constructor && (mW = !0), RI)
    }
    UW.prototype.size = 1;
    const uW = ZI.replace({});
    class NW extends UW {
      constructor(II, RI, sI) {
        super(II, RI), this.deco = sI, this.spaceAbove = 0
      }
      mainBlock(II, RI) {
        return new tW(RI, this.length, II + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(II, RI, sI, WI) {
        return this.spaceAbove && II < sI + this.spaceAbove ? new tW(WI, 0, sI, this.spaceAbove, uW) : this.mainBlock(sI, WI)
      }
      lineAt(II, RI, sI, WI, QI) {
        let TI = this.mainBlock(WI, QI);
        return this.spaceAbove ? this.blockAt(0, sI, WI, QI).join(TI) : TI
      }
      forEachLine(II, RI, sI, WI, QI, TI) {
        II <= QI + this.length && RI >= QI && TI(this.lineAt(0, fW.ByPos, sI, WI, QI))
      }
      setMeasuredHeight(II) {
        let RI = II.heights[II.index++];
        RI < 0 ? (this.spaceAbove = -RI, RI = II.heights[II.index++]) : this.spaceAbove = 0, this.setHeight(RI)
      }
      updateHeight(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 3 ? arguments[3] : void 0;
        return sI && sI.from <= RI && sI.more && this.setMeasuredHeight(sI), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class aW extends NW {
      constructor(II, RI, sI) {
        super(II, RI, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = sI
      }
      mainBlock(II, RI) {
        return new tW(RI, this.length, II + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(II, RI, sI) {
        let WI = sI[0];
        return 1 == sI.length && (WI instanceof aW || WI instanceof oW && 4 & WI.flags) && Math.abs(this.length - WI.length) < 10 ? (WI instanceof oW ? WI = new aW(WI.length, this.height, this.spaceAbove) : WI.height = this.height, this.outdated || (WI.outdated = !1), WI) : UW.of(sI)
      }
      updateHeight(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = arguments.length > 3 ? arguments[3] : void 0;
        return WI && WI.from <= RI && WI.more ? this.setMeasuredHeight(WI) : (sI || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, II.heightForLine(this.length - this.collapsed)) + this.breaks * II.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class oW extends UW {
      constructor(II) {
        super(II, 0)
      }
      heightMetrics(II, RI) {
        let sI, WI = II.doc.lineAt(RI).number,
          QI = II.doc.lineAt(RI + this.length).number,
          TI = QI - WI + 1,
          eI = 0;
        if (II.lineWrapping) {
          let RI = Math.min(this.height, II.lineHeight * TI);
          sI = RI / TI, this.length > TI + 1 && (eI = (this.height - RI) / (this.length - TI - 1))
        } else sI = this.height / TI;
        return {
          firstLine: WI,
          lastLine: QI,
          perLine: sI,
          perChar: eI
        }
      }
      blockAt(II, RI, sI, WI) {
        let {
          firstLine: QI,
          lastLine: TI,
          perLine: eI,
          perChar: gI
        } = this.heightMetrics(RI, WI);
        if (RI.lineWrapping) {
          let QI = WI + (II < RI.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (II - sI) / this.height)) * this.length)),
            TI = RI.doc.lineAt(QI),
            MI = eI + TI.length * gI,
            OI = Math.max(sI, II - MI / 2);
          return new tW(TI.from, TI.length, OI, MI, 0)
        } {
          let WI = Math.max(0, Math.min(TI - QI, Math.floor((II - sI) / eI))),
            {
              from: gI,
              length: MI
            } = RI.doc.line(QI + WI);
          return new tW(gI, MI, sI + eI * WI, eI, 0)
        }
      }
      lineAt(II, RI, sI, WI, QI) {
        if (RI == fW.ByHeight) return this.blockAt(II, sI, WI, QI);
        if (RI == fW.ByPosNoHeight) {
          let {
            from: RI,
            to: WI
          } = sI.doc.lineAt(II);
          return new tW(RI, WI - RI, 0, 0, 0)
        }
        let {
          firstLine: TI,
          perLine: eI,
          perChar: gI
        } = this.heightMetrics(sI, QI), MI = sI.doc.lineAt(II), OI = eI + MI.length * gI, lI = MI.number - TI, AI = WI + eI * lI + gI * (MI.from - QI - lI);
        return new tW(MI.from, MI.length, Math.max(WI, Math.min(AI, WI + this.height - OI)), OI, 0)
      }
      forEachLine(II, RI, sI, WI, QI, TI) {
        II = Math.max(II, QI), RI = Math.min(RI, QI + this.length);
        let {
          firstLine: eI,
          perLine: gI,
          perChar: MI
        } = this.heightMetrics(sI, QI);
        for (let OI = II, lI = WI; OI <= RI;) {
          let RI = sI.doc.lineAt(OI);
          if (OI == II) {
            let sI = RI.number - eI;
            lI += gI * sI + MI * (II - QI - sI)
          }
          let WI = gI + MI * RI.length;
          TI(new tW(RI.from, RI.length, lI, WI, 0)), lI += WI, OI = RI.to + 1
        }
      }
      replace(II, RI, sI) {
        let WI = this.length - RI;
        if (WI > 0) {
          let II = sI[sI.length - 1];
          II instanceof oW ? sI[sI.length - 1] = new oW(II.length + WI) : sI.push(null, new oW(WI - 1))
        }
        if (II > 0) {
          let RI = sI[0];
          RI instanceof oW ? sI[0] = new oW(II + RI.length) : sI.unshift(new oW(II - 1), null)
        }
        return UW.of(sI)
      }
      decomposeLeft(II, RI) {
        RI.push(new oW(II - 1), null)
      }
      decomposeRight(II, RI) {
        RI.push(null, new oW(this.length - II - 1))
      }
      updateHeight(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = arguments.length > 3 ? arguments[3] : void 0,
          QI = RI + this.length;
        if (WI && WI.from <= RI + this.length && WI.more) {
          let sI = [],
            TI = Math.max(RI, WI.from),
            eI = -1;
          for (WI.from > RI && sI.push(new oW(WI.from - RI - 1).updateHeight(II, RI)); TI <= QI && WI.more;) {
            let RI = II.doc.lineAt(TI).length;
            sI.length && sI.push(null);
            let QI = WI.heights[WI.index++],
              gI = 0;
            QI < 0 && (gI = -QI, QI = WI.heights[WI.index++]), -1 == eI ? eI = QI : Math.abs(QI - eI) >= YW && (eI = -2);
            let MI = new aW(RI, QI, gI);
            MI.outdated = !1, sI.push(MI), TI += RI + 1
          }
          TI <= QI && sI.push(null, new oW(QI - TI).updateHeight(II, TI));
          let gI = UW.of(sI);
          return (eI < 0 || Math.abs(gI.height - this.height) >= YW || Math.abs(eI - this.heightMetrics(II, RI).perLine) >= YW) && (mW = !0), GW(this, gI)
        }
        return (sI || this.outdated) && (this.setHeight(II.heightForGap(RI, RI + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class PW extends UW {
      constructor(II, RI, sI) {
        super(II.length + RI + sI.length, II.height + sI.height, RI | (II.outdated || sI.outdated ? 2 : 0)), this.left = II, this.right = sI, this.size = II.size + sI.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(II, RI, sI, WI) {
        let QI = sI + this.left.height;
        return II < QI ? this.left.blockAt(II, RI, sI, WI) : this.right.blockAt(II, RI, QI, WI + this.left.length + this.break)
      }
      lineAt(II, RI, sI, WI, QI) {
        let TI = WI + this.left.height,
          eI = QI + this.left.length + this.break,
          gI = RI == fW.ByHeight ? II < TI : II < eI,
          MI = gI ? this.left.lineAt(II, RI, sI, WI, QI) : this.right.lineAt(II, RI, sI, TI, eI);
        if (this.break || (gI ? MI.to < eI : MI.from > eI)) return MI;
        let OI = RI == fW.ByPosNoHeight ? fW.ByPosNoHeight : fW.ByPos;
        return gI ? MI.join(this.right.lineAt(eI, OI, sI, TI, eI)) : this.left.lineAt(eI, OI, sI, WI, QI).join(MI)
      }
      forEachLine(II, RI, sI, WI, QI, TI) {
        let eI = WI + this.left.height,
          gI = QI + this.left.length + this.break;
        if (this.break) II < gI && this.left.forEachLine(II, RI, sI, WI, QI, TI), RI >= gI && this.right.forEachLine(II, RI, sI, eI, gI, TI);
        else {
          let MI = this.lineAt(gI, fW.ByPos, sI, WI, QI);
          II < MI.from && this.left.forEachLine(II, MI.from - 1, sI, WI, QI, TI), MI.to >= II && MI.from <= RI && TI(MI), RI > MI.to && this.right.forEachLine(MI.to + 1, RI, sI, eI, gI, TI)
        }
      }
      replace(II, RI, sI) {
        let WI = this.left.length + this.break;
        if (RI < WI) return this.balanced(this.left.replace(II, RI, sI), this.right);
        if (II > this.left.length) return this.balanced(this.left, this.right.replace(II - WI, RI - WI, sI));
        let QI = [];
        II > 0 && this.decomposeLeft(II, QI);
        let TI = QI.length;
        for (let eI of sI) QI.push(eI);
        if (II > 0 && yW(QI, TI - 1), RI < this.length) {
          let II = QI.length;
          this.decomposeRight(RI, QI), yW(QI, II)
        }
        return UW.of(QI)
      }
      decomposeLeft(II, RI) {
        let sI = this.left.length;
        if (II <= sI) return this.left.decomposeLeft(II, RI);
        RI.push(this.left), this.break && (sI++, II >= sI && RI.push(null)), II > sI && this.right.decomposeLeft(II - sI, RI)
      }
      decomposeRight(II, RI) {
        let sI = this.left.length,
          WI = sI + this.break;
        if (II >= WI) return this.right.decomposeRight(II - WI, RI);
        II < sI && this.left.decomposeRight(II, RI), this.break && II < WI && RI.push(null), RI.push(this.right)
      }
      balanced(II, RI) {
        return II.size > 2 * RI.size || RI.size > 2 * II.size ? UW.of(this.break ? [II, null, RI] : [II, RI]) : (this.left = GW(this.left, II), this.right = GW(this.right, RI), this.setHeight(II.height + RI.height), this.outdated = II.outdated || RI.outdated, this.size = II.size + RI.size, this.length = II.length + this.break+RI.length, this)
      }
      updateHeight(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: QI,
            right: TI
          } = this,
          eI = RI + QI.length + this.break,
          gI = null;
        return WI && WI.from <= RI + QI.length && WI.more ? gI = QI = QI.updateHeight(II, RI, sI, WI) : QI.updateHeight(II, RI, sI), WI && WI.from <= eI + TI.length && WI.more ? gI = TI = TI.updateHeight(II, eI, sI, WI) : TI.updateHeight(II, eI, sI), gI ? this.balanced(QI, TI) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function yW(II, RI) {
      let sI, WI;
      null == II[RI] && (sI = II[RI - 1]) instanceof oW && (WI = II[RI + 1]) instanceof oW && II.splice(RI - 1, 3, new oW(sI.length + 1 + WI.length))
    }
    class hW {
      constructor(II, RI) {
        this.pos = II, this.oracle = RI, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = II
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(II, RI) {
        if (this.lineStart > -1) {
          let II = Math.min(RI, this.lineEnd),
            sI = this.nodes[this.nodes.length - 1];
          sI instanceof aW ? sI.length += II - this.pos : (II > this.pos || !this.isCovered) && this.nodes.push(new aW(II - this.pos, -1, 0)), this.writtenTo = II, RI > II && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = RI
      }
      point(II, RI, sI) {
        if (II < RI || sI.heightRelevant) {
          let WI = sI.widget ? sI.widget.estimatedHeight : 0,
            QI = sI.widget ? sI.widget.lineBreaks : 0;
          WI < 0 && (WI = this.oracle.lineHeight);
          let TI = RI - II;
          sI.block ? this.QQI(new NW(TI, WI, sI)) : (TI || QI || WI >= 5) && this.addLineDeco(WI, QI, TI)
        } else RI > II && this.span(II, RI);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: II,
          to: RI
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = II, this.lineEnd = RI, this.writtenTo < II && ((this.writtenTo < II - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, II - 1)), this.nodes.push(null)), this.pos > II && this.nodes.push(new aW(this.pos - II, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(II, RI) {
        let sI = new oW(RI - II);
        return this.oracle.doc.lineAt(II).to == RI && (sI.flags |= 4), sI
      }
      ensureLine() {
        this.enterLine();
        let II = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (II instanceof aW) return II;
        let RI = new aW(0, -1, 0);
        return this.nodes.push(RI), RI
      }
      QQI(II) {
        this.enterLine();
        let RI = II.deco;
        RI && RI.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(II), this.writtenTo = this.pos = this.pos + II.length, RI && RI.endSide > 0 && (this.covering = II)
      }
      addLineDeco(II, RI, sI) {
        let WI = this.ensureLine();
        WI.length += sI, WI.collapsed += sI, WI.widgetHeight = Math.max(WI.widgetHeight, II), WI.breaks += RI, this.writtenTo = this.pos = this.pos + sI
      }
      finish(II) {
        let RI = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || RI instanceof aW || this.isCovered ? (this.writtenTo < this.pos || null == RI) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new aW(0, -1, 0));
        let sI = II;
        for (let WI of this.nodes) WI instanceof aW && WI.updateHeight(this.oracle, sI), sI += WI ? WI.length : 1;
        return this.nodes
      }
      static build(II, RI, sI, QI) {
        let TI = new hW(sI, II);
        return WI.v.spans(RI, sI, QI, TI, 0), TI.finish(sI)
      }
    }
    class IQ {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(II, RI, sI, WI) {
        (II < RI || sI && sI.heightRelevant || WI && WI.heightRelevant) && mI(II, RI, this.changes, 5)
      }
    }

    function RQ(II, RI) {
      let sI = II.getBoundingClientRect(),
        WI = II.ownerDocument,
        QI = WI.defaultView || window,
        TI = Math.max(0, sI.left),
        eI = Math.min(QI.innerWidth, sI.right),
        gI = Math.max(0, sI.top),
        MI = Math.min(QI.innerHeight, sI.bottom);
      for (let OI = II.parentNode; OI && OI != WI.body;)
        if (1 == OI.nodeType) {
          let RI = OI,
            sI = window.getComputedStyle(RI);
          if ((RI.scrollHeight > RI.clientHeight || RI.scrollWidth > RI.clientWidth) && "visible" != sI.overflow) {
            let sI = RI.getBoundingClientRect();
            TI = Math.max(TI, sI.left), eI = Math.min(eI, sI.right), gI = Math.max(gI, sI.top), MI = Math.min(OI == II.parentNode ? QI.innerHeight : MI, sI.bottom)
          }
          OI = "absolute" == sI.position || "fixed" == sI.position ? RI.offsetParent : RI.parentNode
        } else {
          if (11 != OI.nodeType) break;
          OI = OI.host
        } return {
        left: TI - sI.left,
        right: Math.max(TI, eI) - sI.left,
        top: gI - (sI.top + RI),
        bottom: Math.max(gI, MI) - (sI.top + RI)
      }
    }

    function sQ(II, RI) {
      let sI = II.getBoundingClientRect();
      return {
        left: 0,
        right: sI.right - sI.left,
        top: RI,
        bottom: sI.bottom - (sI.top + RI)
      }
    }
    class WQ {
      constructor(II, RI, sI, WI) {
        this.from = II, this.to = RI, this.size = sI, this.displaySize = WI
      }
      static same(II, RI) {
        if (II.length != RI.length) return !1;
        for (let sI = 0; sI < II.length; sI++) {
          let WI = II[sI],
            QI = RI[sI];
          if (WI.from != QI.from || WI.to != QI.to || WI.size != QI.size) return !1
        }
        return !0
      }
      draw(II, RI) {
        return ZI.replace({
          widget: new QQ(this.displaySize * (RI ? II.scaleY : II.scaleX), RI)
        }).range(this.from, this.to)
      }
    }
    class QQ extends jI {
      constructor(II, RI) {
        super(), this.size = II, this.vertical = RI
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
    class TQ {
      constructor(II, RI) {
        this.view = II, this.state = RI, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = OQ, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = OR.LTR, this.msI = [], this.mustEnforceCursorAssoc = !1;
        let sI = RI.facet(hR).some((II => "function" != typeof II && "cm-lineWrapping" == II.class));
        this.heightOracle = new DW(sI), this.stateDeco = lQ(RI), this.heightMap = UW.empty().applyChanges(this.stateDeco, WI.E.empty, this.heightOracle.setDoc(RI.doc), [new Os(0, 0, 0, RI.doc.length)]);
        for (let WI = 0; WI < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); WI++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = ZI.set(this.lineGaps.map((II => II.draw(this, !1)))), this.scrollParent = II.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let II = [this.viewport],
          {
            main: RI
          } = this.state.selection;
        for (let sI = 0; sI <= 1; sI++) {
          let WI = sI ? RI.head : RI.anchor;
          if (!II.some((II => {
              let {
                from: RI,
                to: sI
              } = II;
              return WI >= RI && WI <= sI
            }))) {
            let {
              from: RI,
              to: sI
            } = this.lineBlockAt(WI);
            II.push(new eQ(RI, sI))
          }
        }
        return this.viewports = II.sort(((II, RI) => II.from - RI.from)), this.updateScaler()
      }
      updateScaler() {
        let II = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? OQ : new AQ(this.heightOracle, this.heightMap, this.viewports), II.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (II => {
          this.viewportLines.push(cQ(II, this.scaler))
        }))
      }
      update(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = II.state;
        let sI = this.stateDeco;
        this.stateDeco = lQ(this.state);
        let QI = II.changedRanges,
          TI = Os.extendWithRanges(QI, function(II, RI, sI) {
            let QI = new IQ;
            return WI.v.compare(II, RI, sI, QI, 0), QI.changes
          }(sI, this.stateDeco, II ? II.changes : WI.ChangeSet.empty(this.state.doc.length))),
          eI = this.heightMap.height,
          gI = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        VW(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, II.startState.doc, this.heightOracle.setDoc(this.state.doc), TI), (this.heightMap.height != eI || mW) && (II.flags |= 2), gI ? (this.scrollAnchorPos = II.changes.mapPos(gI.from, -1), this.scrollAnchorHeight = gI.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = eI);
        let MI = TI.length ? this.mapViewport(this.viewport, II.changes) : this.viewport;
        (RI && (RI.range.head < MI.from || RI.range.head > MI.to) || !this.viewportIsAppropriate(MI)) && (MI = this.getViewport(0, RI));
        let OI = MI.from != this.viewport.from || MI.to != this.viewport.to;
        this.viewport = MI, II.flags |= this.updateForViewport(), (OI || !II.changes.empty || 2 & II.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, II.changes))), II.flags |= this.computeVisibleRanges(II.changes), RI && (this.scrollTarget = RI), !this.mustEnforceCursorAssoc && (II.selectionSet || II.focusChanged) && II.view.lineWrapping && II.state.selection.main.empty && II.state.selection.main.assoc && !II.state.facet(BR) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: II
        } = this, RI = II.contentDOM, sI = window.getComputedStyle(RI), QI = this.heightOracle, TI = sI.whiteSpace;
        this.defaultTextDirection = "rtl" == sI.direction ? OR.RTL : OR.LTR;
        let eI = this.heightOracle.mustRefreshForWrapping(TI) || "refresh" === this.mustMeasureContent,
          gI = RI.getBoundingClientRect(),
          MI = eI || this.mustMeasureContent || this.contentDOMHeight != gI.height;
        this.contentDOMHeight = gI.height, this.mustMeasureContent = !1;
        let OI = 0,
          lI = 0;
        if (gI.width && gI.height) {
          let {
            scaleX: II,
            scaleY: sI
          } = PI(RI, gI);
          (II > .005 && Math.abs(this.scaleX - II) > .005 || sI > .005 && Math.abs(this.scaleY - sI) > .005) && (this.scaleX = II, this.scaleY = sI, OI |= 16, eI = MI = !0)
        }
        let AI = (parseInt(sI.paddingTop) || 0) * this.scaleY,
          cI = (parseInt(sI.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == AI && this.paddingBottom == cI || (this.paddingTop = AI, this.paddingBottom = cI, OI |= 18), this.editorWidth != II.scrollDOM.clientWidth && (QI.lineWrapping && (MI = !0), this.editorWidth = II.scrollDOM.clientWidth, OI |= 16);
        let zI = yI(this.view.contentDOM, !1).y;
        zI != this.scrollParent && (this.scrollParent = zI, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let JI = this.getScrollOffset();
        this.scrollOffset != JI && (this.scrollAnchorHeight = -1, this.scrollOffset = JI), this.scrolledToBottom = TR(this.scrollParent || II.win);
        let qI = (this.printing ? sQ : RQ)(RI, this.paddingTop),
          XI = qI.top - this.pixelViewport.top,
          wI = qI.bottom - this.pixelViewport.bottom;
        this.pixelViewport = qI;
        let EI = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (EI != this.inView && (this.inView = EI, EI && (MI = !0)), !this.inView && !this.scrollTarget && ! function(II) {
            let RI = II.getBoundingClientRect(),
              sI = II.ownerDocument.defaultView || window;
            return RI.left < sI.innerWidth && RI.right > 0 && RI.top < sI.innerHeight && RI.bottom > 0
          }(II.dom)) return 0;
        let kI = gI.width;
        if (this.contentDOMWidth == kI && this.editorHeight == II.scrollDOM.clientHeight || (this.contentDOMWidth = gI.width, this.editorHeight = II.scrollDOM.clientHeight, OI |= 16), MI) {
          let RI = II.docView.measureVisibleLineHeights(this.viewport);
          if (QI.mustRefreshForHeights(RI) && (eI = !0), eI || QI.lineWrapping && Math.abs(kI - this.contentDOMWidth) > QI.charWidth) {
            let {
              lineHeight: sI,
              charWidth: WI,
              textHeight: gI
            } = II.docView.measureTextSize();
            eI = sI > 0 && QI.refresh(TI, sI, WI, gI, Math.max(5, kI / WI), RI), eI && (II.docView.minWidth = 0, OI |= 16)
          }
          XI > 0 && wI > 0 ? lI = Math.max(XI, wI) : XI < 0 && wI < 0 && (lI = Math.min(XI, wI)), VW();
          for (let sI of this.viewports) {
            let TI = sI.from == this.viewport.from ? RI : II.docView.measureVisibleLineHeights(sI);
            this.heightMap = (eI ? UW.empty().applyChanges(this.stateDeco, WI.E.empty, this.heightOracle, [new Os(0, 0, 0, II.state.doc.length)]) : this.heightMap).updateHeight(QI, 0, eI, new BW(sI.from, TI))
          }
          mW && (OI |= 2)
        }
        let bI = !this.viewportIsAppropriate(this.viewport, lI) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return bI && (2 & OI && (OI |= this.updateScaler()), this.viewport = this.getViewport(lI, this.scrollTarget), OI |= this.updateForViewport()), (2 & OI || bI) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(eI ? [] : this.lineGaps, II)), OI |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, II.docView.enforceCursorAssoc()), OI
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(II, RI) {
        let sI = .5 - Math.max(-.5, Math.min(.5, II / 1e3 / 2)),
          WI = this.heightMap,
          QI = this.heightOracle,
          {
            visibleTop: TI,
            visibleBottom: eI
          } = this,
          gI = new eQ(WI.lineAt(TI - 1e3 * sI, fW.ByHeight, QI, 0, 0).from, WI.lineAt(eI + 1e3 * (1 - sI), fW.ByHeight, QI, 0, 0).to);
        if (RI) {
          let {
            head: II
          } = RI.range;
          if (II < gI.from || II > gI.to) {
            let sI, TI = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              eI = WI.lineAt(II, fW.ByPos, QI, 0, 0);
            sI = "center" == RI.y ? (eI.top + eI.bottom) / 2 - TI / 2 : "start" == RI.y || "nearest" == RI.y && II < gI.from ? eI.top : eI.bottom - TI, gI = new eQ(WI.lineAt(sI - 500, fW.ByHeight, QI, 0, 0).from, WI.lineAt(sI + TI + 500, fW.ByHeight, QI, 0, 0).to)
          }
        }
        return gI
      }
      mapViewport(II, RI) {
        let sI = RI.mapPos(II.from, -1),
          WI = RI.mapPos(II.to, 1);
        return new eQ(this.heightMap.lineAt(sI, fW.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(WI, fW.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(II) {
        let {
          from: RI,
          to: sI
        } = II, WI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: QI
        } = this.heightMap.lineAt(RI, fW.ByPos, this.heightOracle, 0, 0), {
          bottom: TI
        } = this.heightMap.lineAt(sI, fW.ByPos, this.heightOracle, 0, 0), {
          visibleTop: eI,
          visibleBottom: gI
        } = this;
        return (0 == RI || QI <= eI - Math.max(10, Math.min(-WI, 250))) && (sI == this.state.doc.length || TI >= gI + Math.max(10, Math.min(WI, 250))) && QI > eI - 2e3 && TI < gI + 2e3
      }
      mapLineGaps(II, RI) {
        if (!II.length || RI.empty) return II;
        let sI = [];
        for (let WI of II) RI.touchesRange(WI.from, WI.to) || sI.push(new WQ(RI.mapPos(WI.from), RI.mapPos(WI.to), WI.size, WI.displaySize));
        return sI
      }
      ensureLineGaps(II, RI) {
        let sI = this.heightOracle.lineWrapping,
          QI = sI ? 1e4 : 2e3,
          TI = QI >> 1,
          eI = QI << 1;
        if (this.defaultTextDirection != OR.LTR && !sI) return [];
        let gI = [],
          MI = (QI, eI, OI, lI) => {
            if (eI - QI < TI) return;
            let AI = this.state.selection.main,
              cI = [AI.from];
            AI.empty || cI.push(AI.to);
            for (let II of cI)
              if (II > QI && II < eI) return MI(QI, II - 10, OI, lI), void MI(II + 10, eI, OI, lI);
            let zI = function(II, RI) {
              for (let sI of II)
                if (RI(sI)) return sI;
              return
            }(II, (II => II.from >= OI.from && II.to <= OI.to && Math.abs(II.from - QI) < TI && Math.abs(II.to - eI) < TI && !cI.some((RI => II.from < RI && II.to > RI))));
            if (!zI) {
              if (eI < OI.to && RI && sI && RI.msI.some((II => II.from <= eI && II.to >= eI))) {
                let II = RI.moveToLineBoundary(WI.h.cursor(eI), !1, !0).head;
                II > QI && (eI = II)
              }
              let II = this.gapSize(OI, QI, eI, lI);
              zI = new WQ(QI, eI, II, sI || II < 2e6 ? II : 2e6)
            }
            gI.push(zI)
          },
          OI = RI => {
            if (RI.length < eI || RI.type != nI.Text) return;
            let TI = function(II, RI, sI) {
              let QI = [],
                TI = II,
                eI = 0;
              WI.v.spans(sI, II, RI, {
                span() {},
                point(II, RI) {
                  II > TI && (QI.push({
                    from: TI,
                    to: II
                  }), eI += II - TI), TI = RI
                }
              }, 20), TI < RI && (QI.push({
                from: TI,
                to: RI
              }), eI += RI - TI);
              return {
                total: eI,
                AX: QI
              }
            }(RI.from, RI.to, this.stateDeco);
            if (TI.total < eI) return;
            let gI, OI, lI = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (sI) {
              let II, sI, WI = QI / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != lI) {
                let QI = MQ(TI, lI),
                  eI = ((this.visibleBottom - this.visibleTop) / 2 + WI) / RI.height;
                II = QI - eI, sI = QI + eI
              } else II = (this.visibleTop - RI.top - WI) / RI.height, sI = (this.visibleBottom - RI.top + WI) / RI.height;
              gI = gQ(TI, II), OI = gQ(TI, sI)
            } else {
              let sI = TI.total * this.heightOracle.charWidth,
                WI = QI * this.heightOracle.charWidth,
                eI = 0;
              if (sI > 2e6)
                for (let QI of II) QI.from >= RI.from && QI.from < RI.to && QI.size != QI.displaySize && QI.from * this.heightOracle.charWidth + eI < this.pixelViewport.left && (eI = QI.size - QI.displaySize);
              let MI, AI, cI = this.pixelViewport.left + eI,
                zI = this.pixelViewport.right + eI;
              if (null != lI) {
                let II = MQ(TI, lI),
                  RI = ((zI - cI) / 2 + WI) / sI;
                MI = II - RI, AI = II + RI
              } else MI = (cI - WI) / sI, AI = (zI + WI) / sI;
              gI = gQ(TI, MI), OI = gQ(TI, AI)
            }
            gI > RI.from && MI(RI.from, gI, RI, TI), OI < RI.to && MI(OI, RI.to, RI, TI)
          };
        for (let WI of this.viewportLines) Array.isArray(WI.type) ? WI.type.forEach(OI) : OI(WI);
        return gI
      }
      gapSize(II, RI, sI, WI) {
        let QI = MQ(WI, sI) - MQ(WI, RI);
        return this.heightOracle.lineWrapping ? II.height * QI : WI.total * this.heightOracle.charWidth * QI
      }
      updateLineGaps(II) {
        WQ.same(II, this.lineGaps) || (this.lineGaps = II, this.lineGapDeco = ZI.set(II.map((II => II.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(II) {
        let RI = this.stateDeco;
        this.lineGaps.length && (RI = RI.concat(this.lineGapDeco));
        let sI = [];
        WI.v.spans(RI, this.viewport.from, this.viewport.to, {
          span(II, RI) {
            sI.push({
              from: II,
              to: RI
            })
          },
          point() {}
        }, 20);
        let QI = 0;
        if (sI.length != this.msI.length) QI = 12;
        else
          for (let WI = 0; WI < sI.length && !(8 & QI); WI++) {
            let RI = this.msI[WI],
              TI = sI[WI];
            RI.from == TI.from && RI.to == TI.to || (QI |= 4, II && II.mapPos(RI.from, -1) == TI.from && II.mapPos(RI.to, 1) == TI.to || (QI |= 8))
          }
        return this.msI = sI, QI
      }
      lineBlockAt(II) {
        return II >= this.viewport.from && II <= this.viewport.to && this.viewportLines.find((RI => RI.from <= II && RI.to >= II)) || cQ(this.heightMap.lineAt(II, fW.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(II) {
        return II >= this.viewportLines[0].top && II <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((RI => RI.top <= II && RI.bottom >= II)) || cQ(this.heightMap.lineAt(this.scaler.fromDOM(II), fW.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(II) {
        let RI = this.lineBlockAtHeight(II + 8);
        return RI.from >= this.viewport.from || this.viewportLines[0].top - II > 200 ? RI : this.viewportLines[0]
      }
      elementAtHeight(II) {
        return cQ(this.heightMap.blockAt(this.scaler.fromDOM(II), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class eQ {
      constructor(II, RI) {
        this.from = II, this.to = RI
      }
    }

    function gQ(II, RI) {
      let {
        total: sI,
        AX: WI
      } = II;
      if (RI <= 0) return WI[0].from;
      if (RI >= 1) return WI[WI.length - 1].to;
      let QI = Math.floor(sI * RI);
      for (let TI = 0;; TI++) {
        let {
          from: II,
          to: RI
        } = WI[TI], sI = RI - II;
        if (QI <= sI) return II + QI;
        QI -= sI
      }
    }

    function MQ(II, RI) {
      let sI = 0;
      for (let {
          from: WI,
          to: QI
        }
        of II.AX) {
        if (RI <= QI) {
          sI += RI - WI;
          break
        }
        sI += QI - WI
      }
      return sI / II.total
    }
    const OQ = {
      toDOM: II => II,
      fromDOM: II => II,
      scale: 1,
      eq(II) {
        return II == this
      }
    };

    function lQ(II) {
      let RI = II.facet(Is).filter((II => "function" != typeof II)),
        sI = II.facet(ss).filter((II => "function" != typeof II));
      return sI.length && RI.push(WI.v.join(sI)), RI
    }
    class AQ {
      constructor(II, RI, sI) {
        let WI = 0,
          QI = 0,
          TI = 0;
        this.viewports = sI.map((sI => {
          let {
            from: QI,
            to: TI
          } = sI, eI = RI.lineAt(QI, fW.ByPos, II, 0, 0).top, gI = RI.lineAt(TI, fW.ByPos, II, 0, 0).bottom;
          return WI += gI - eI, {
            from: QI,
            to: TI,
            top: eI,
            bottom: gI,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - WI) / (RI.height - WI);
        for (let eI of this.viewports) eI.domTop = TI + (eI.top - QI) * this.scale, TI = eI.domBottom = eI.domTop + (eI.bottom - eI.top), QI = eI.bottom
      }
      toDOM(II) {
        for (let RI = 0, sI = 0, WI = 0;; RI++) {
          let QI = RI < this.viewports.length ? this.viewports[RI] : null;
          if (!QI || II < QI.top) return WI + (II - sI) * this.scale;
          if (II <= QI.bottom) return QI.domTop + (II - QI.top);
          sI = QI.bottom, WI = QI.domBottom
        }
      }
      fromDOM(II) {
        for (let RI = 0, sI = 0, WI = 0;; RI++) {
          let QI = RI < this.viewports.length ? this.viewports[RI] : null;
          if (!QI || II < QI.domTop) return sI + (II - WI) / this.scale;
          if (II <= QI.domBottom) return QI.top + (II - QI.domTop);
          sI = QI.bottom, WI = QI.domBottom
        }
      }
      eq(II) {
        return II instanceof AQ && (this.scale == II.scale && this.viewports.length == II.viewports.length && this.viewports.every(((RI, sI) => RI.from == II.viewports[sI].from && RI.to == II.viewports[sI].to)))
      }
    }

    function cQ(II, RI) {
      if (1 == RI.scale) return II;
      let sI = RI.toDOM(II.top),
        WI = RI.toDOM(II.bottom);
      return new tW(II.from, II.length, sI, WI - sI, Array.isArray(II._content) ? II._content.map((II => cQ(II, RI))) : II._content)
    }
    const zQ = WI.m.define({
        combine: II => II.join(" ")
      }),
      JQ = WI.m.define({
        combine: II => II.indexOf(!0) > -1
      }),
      qQ = QI.e.newName(),
      XQ = QI.e.newName(),
      wQ = QI.e.newName(),
      EQ = {
        "&light": "." + XQ,
        "&dark": "." + wQ
      };

    function kQ(II, RI, sI) {
      return new QI.e(RI, {
        finish: RI => /&/.test(RI) ? RI.replace(/&\w*/, (RI => {
          if ("&" == RI) return II;
          if (!sI || !sI[RI]) throw new RangeError(`Unsupported selector: ${RI}`);
          return sI[RI]
        })) : II + " " + RI
      })
    }
    const bQ = kQ("." + qQ, {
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
      }, EQ),
      xQ = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      SQ = HI.ie && HI.ie_version <= 11;
    class HQ {
      constructor(II) {
        this.view = II, this.active = !1, this.editContext = null, this.selectionRange = new hI, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = II.contentDOM, this.observer = new MutationObserver((RI => {
          for (let II of RI) this.queue.push(II);
          (HI.ie && HI.ie_version <= 11 || HI.ios && II.composing) && RI.some((II => "childList" == II.type && II.removedNodes.length || "characterData" == II.type && II.oldValue.length > II.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !HI.android || !1 === II.constructor.EDIT_CONTEXT || HI.chrome && HI.chrome_version < 126 || (this.editContext = new KQ(II), II.state.facet(uR) && (II.contentDOM.editContext = this.editContext.editContext)), SQ && (this.onCharData = II => {
          this.queue.push({
            target: II.target,
            type: "characterData",
            oldValue: II.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.yE = this.yE.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var II;
          (null === (II = this.view.docView) || void 0 === II ? void 0 : II.lastUpdate) < Date.now() - 75 && this.yE()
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
      yE() {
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
        if (this.gapIntersection && (II.length != this.gaps.length || this.gaps.some(((RI, sI) => RI != II[sI])))) {
          this.gapIntersection.disconnect();
          for (let RI of II) this.gapIntersection.observe(RI);
          this.gaps = II
        }
      }
      onSelectionChange(II) {
        let RI = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: sI
        } = this, WI = this.selectionRange;
        if (sI.state.facet(uR) ? sI.root.activeElement != this.dom : !tI(this.dom, WI)) return;
        let QI = WI.anchorNode && sI.docView.tile.nearest(WI.anchorNode);
        QI && QI.isWidget() && QI.widget.ignoreEvent(II) ? RI || (this.selectionChanged = !1) : (HI.ie && HI.ie_version <= 11 || HI.android && HI.chrome) && !sI.state.selection.main.empty && WI.focusNode && YI(WI.focusNode, WI.focusOffset, WI.anchorNode, WI.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: II
        } = this, RI = DI(II.root);
        if (!RI) return !1;
        let sI = HI.safari && 11 == II.root.nodeType && II.root.activeElement == this.dom && function(II, RI) {
          if (RI.getComposedRanges) {
            let sI = RI.getComposedRanges(II.root)[0];
            if (sI) return vQ(II, sI)
          }
          let sI = null;

          function WI(II) {
            II.preventDefault(), II.stopImmediatePropagation(), sI = II.getTargetRanges()[0]
          }
          return II.contentDOM.addEventListener("beforeinput", WI, !0), II.dom.ownerDocument.execCommand("indent"), II.contentDOM.removeEventListener("beforeinput", WI, !0), sI ? vQ(II, sI) : null
        }(this.view, RI) || RI;
        if (!sI || this.selectionRange.eq(sI)) return !1;
        let WI = tI(this.dom, sI);
        return WI && !this.selectionChanged && II.inputState.lastFocusTime > Date.now() - 200 && II.inputState.lastTouchTime < Date.now() - 300 && function(II, RI) {
          let sI = RI.focusNode,
            WI = RI.focusOffset;
          if (!sI || RI.anchorNode != sI || RI.anchorOffset != WI) return !1;
          for (WI = Math.min(WI, NI(sI));;)
            if (WI) {
              if (1 != sI.nodeType) return !1;
              let II = sI.childNodes[WI - 1];
              "false" == II.contentEditable ? WI-- : (sI = II, WI = NI(sI))
            } else {
              if (sI == II) return !0;
              WI = UI(sI), sI = sI.parentNode
            }
        }(this.dom, sI) ? (this.view.inputState.lastFocusTime = 0, II.docView.updateSelection(), !1) : (this.selectionRange.setRange(sI), WI && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(II, RI) {
        this.selectionRange.set(II.node, II.offset, RI.node, RI.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let II = 0,
          RI = null;
        for (let sI = this.dom; sI;)
          if (1 == sI.nodeType) !RI && II < this.scrollTargets.length && this.scrollTargets[II] == sI ? II++ : RI || (RI = this.scrollTargets.slice(0, II)), RI && RI.push(sI), sI = sI.assignedSlot || sI.parentNode;
          else {
            if (11 != sI.nodeType) break;
            sI = sI.host
          } if (II < this.scrollTargets.length && !RI && (RI = this.scrollTargets.slice(0, II)), RI) {
          for (let II of this.scrollTargets) II.removeEventListener("scroll", this.onScroll);
          for (let II of this.scrollTargets = RI) II.addEventListener("scroll", this.onScroll)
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
        this.active || (this.observer.observe(this.dom, xQ), SQ && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), SQ && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(II, RI) {
        var sI;
        if (!this.delayedAndroidKey) {
          let II = () => {
            let II = this.delayedAndroidKey;
            if (II) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = II.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && II.force && QR(this.dom, II.key, II.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(II)
        }
        this.delayedAndroidKey && "Enter" != II || (this.delayedAndroidKey = {
          key: II,
          keyCode: RI,
          force: this.lastChange < Date.now() - 50 || !!(null === (sI = this.delayedAndroidKey) || void 0 === sI ? void 0 : sI.force)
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
        let RI = -1,
          sI = -1,
          WI = !1;
        for (let QI of II) {
          let II = this.readMutation(QI);
          II && (II.typeOver && (WI = !0), -1 == RI ? ({
            from: RI,
            to: sI
          } = II) : (RI = Math.min(II.from, RI), sI = Math.max(II.to, sI)))
        }
        return {
          from: RI,
          to: sI,
          typeOver: WI
        }
      }
      readChange() {
        let {
          from: II,
          to: RI,
          typeOver: sI
        } = this.processRecords(), WI = this.selectionChanged && tI(this.dom, this.selectionRange);
        if (II < 0 && !WI) return null;
        II > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let QI = new QW(this.view, II, RI, sI);
        return this.view.docView.domChanged = {
          newSel: QI.newSel ? QI.newSel.main : null
        }, QI
      }
      flush() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        II && this.readSelectionRange();
        let RI = this.readChange();
        if (!RI) return this.view.requestMeasure(), !1;
        let sI = this.view.state,
          WI = eW(this.view, RI);
        return this.view.state == sI && (RI.domChanged || RI.newSel && !OW(this.view.state.selection, RI.newSel.main)) && this.view.update([]), WI
      }
      readMutation(II) {
        let RI = this.view.docView.tile.nearest(II.target);
        if (!RI || RI.isWidget()) return null;
        if (RI.markDirty("attributes" == II.type), "childList" == II.type) {
          let sI = pQ(RI, II.previousSibling || II.target.previousSibling, -1),
            WI = pQ(RI, II.nextSibling || II.target.nextSibling, 1);
          return {
            from: sI ? RI.posAfter(sI) : RI.posAtStart,
            to: WI ? RI.posBefore(WI) : RI.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == II.type ? {
          from: RI.posAtStart,
          to: RI.posAtEnd,
          typeOver: II.target.nodeValue == II.oldValue
        } : null
      }
      setWindow(II) {
        II != this.win && (this.removeWindowListeners(this.win), this.win = II, this.addWindowListeners(this.win))
      }
      addWindowListeners(II) {
        II.addEventListener("resize", this.yE), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : II.addEventListener("beforeprint", this.onPrint), II.addEventListener("scroll", this.onScroll), II.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(II) {
        II.removeEventListener("scroll", this.onScroll), II.removeEventListener("resize", this.yE), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : II.removeEventListener("beforeprint", this.onPrint), II.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(II) {
        this.editContext && (this.editContext.update(II), II.startState.facet(uR) != II.state.facet(uR) && (II.view.contentDOM.editContext = II.state.facet(uR) ? this.editContext.editContext : null))
      }
      destroy() {
        var II, RI, sI;
        this.stop(), null === (II = this.intersection) || void 0 === II || II.disconnect(), null === (RI = this.gapIntersection) || void 0 === RI || RI.disconnect(), null === (sI = this.resizeScroll) || void 0 === sI || sI.disconnect();
        for (let WI of this.scrollTargets) WI.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function pQ(II, RI, sI) {
      for (; RI;) {
        let WI = cs.get(RI);
        if (WI && WI.parent == II) return WI;
        let QI = RI.parentNode;
        RI = QI != II.dom ? QI : sI > 0 ? RI.nextSibling : RI.previousSibling
      }
      return null
    }

    function vQ(II, RI) {
      let sI = RI.startContainer,
        WI = RI.startOffset,
        QI = RI.endContainer,
        TI = RI.endOffset,
        eI = II.docView.domAtPos(II.state.selection.main.anchor, 1);
      return YI(eI.node, eI.offset, QI, TI) && ([sI, WI, QI, TI] = [QI, TI, sI, WI]), {
        anchorNode: sI,
        anchorOffset: WI,
        focusNode: QI,
        focusOffset: TI
      }
    }
    class KQ {
      constructor(II) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(II.state);
        let RI = this.editContext = new window.EditContext({
          text: II.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, II.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(II.state.selection.main.head)
        });
        this.handlers.textupdate = sI => {
          let QI = II.state.selection.main,
            {
              anchor: TI,
              head: eI
            } = QI,
            gI = this.toEditorPos(sI.updateRangeStart),
            MI = this.toEditorPos(sI.updateRangeEnd);
          II.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: sI.updateRangeStart,
            editorBase: gI,
            drifted: !1
          });
          let OI = MI - gI > sI.text.length;
          gI == this.from && TI < this.from ? gI = TI : MI == this.to && TI > this.to && (MI = TI);
          let lI = MW(II.state.sliceDoc(gI, MI), sI.text, (OI ? QI.from : QI.to) - gI, OI ? "end" : null);
          if (!lI) {
            let RI = WI.h.single(this.toEditorPos(sI.selectionStart), this.toEditorPos(sI.selectionEnd));
            return void(OW(RI, QI) || II.dispatch({
              selection: RI,
              userEvent: "select"
            }))
          }
          let AI = {
            from: lI.from + gI,
            to: lI.toA + gI,
            insert: WI.E.of(sI.text.slice(lI.from, lI.toB).split("\n"))
          };
          if ((HI.mac || HI.android) && AI.from == eI - 1 && /^\. ?$/.test(sI.text) && "off" == II.contentDOM.getAttribute("autocorrect") && (AI = {
              from: gI,
              to: MI,
              insert: WI.E.of([sI.text.replace(".", " ")])
            }), this.pendingContextChange = AI, !II.state.readOnly) {
            let RI = this.to - this.from + (AI.to - AI.from + AI.insert.length);
            gW(II, AI, WI.h.single(this.toEditorPos(sI.selectionStart, RI), this.toEditorPos(sI.selectionEnd, RI)))
          }
          this.pendingContextChange && (this.revertPending(II.state), this.setSelection(II.state)), AI.from < AI.to && !AI.insert.length && II.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(RI.text.slice(Math.max(0, sI.updateRangeStart - 1), Math.min(RI.text.length, sI.updateRangeStart + 1))) && this.handlers.compositionend(sI)
        }, this.handlers.characterboundsupdate = sI => {
          let WI = [],
            QI = null;
          for (let RI = this.toEditorPos(sI.rangeStart), TI = this.toEditorPos(sI.rangeEnd); RI < TI; RI++) {
            let sI = II.coordsForChar(RI);
            QI = sI && new DOMRect(sI.left, sI.top, sI.right - sI.left, sI.bottom - sI.top) || QI || new DOMRect, WI.push(QI)
          }
          RI.updateCharacterBounds(sI.rangeStart, WI)
        }, this.handlers.textformatupdate = RI => {
          let sI = [];
          for (let II of RI.getTextFormats()) {
            let RI = II.underlineStyle,
              WI = II.underlineThickness;
            if (!/none/i.test(RI) && !/none/i.test(WI)) {
              let QI = this.toEditorPos(II.rangeStart),
                TI = this.toEditorPos(II.rangeEnd);
              if (QI < TI) {
                let II = `text-decoration: underline ${/^[a-z]/.test(RI)?RI+" ":"Dashed"==RI?"dashed ":"Squiggle"==RI?"wavy ":""}${/thin/i.test(WI)?1:2}px`;
                sI.push(ZI.mark({
                  attributes: {
                    style: II
                  }
                }).range(QI, TI))
              }
            }
          }
          II.dispatch({
            effects: UR.of(ZI.set(sI))
          })
        }, this.handlers.compositionstart = () => {
          II.inputState.composing < 0 && (II.inputState.composing = 0, II.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (II.inputState.composing = -1, II.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: RI
            } = this.composing;
            this.composing = null, RI && this.reset(II.state)
          }
        };
        for (let sI in this.handlers) RI.addEventListener(sI, this.handlers[sI]);
        this.measureReq = {
          read: II => {
            this.editContext.updateControlBounds(II.contentDOM.getBoundingClientRect());
            let RI = DI(II.root);
            RI && RI.rangeCount && this.editContext.updateSelectionBounds(RI.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(II) {
        let RI = 0,
          sI = !1,
          WI = this.pendingContextChange;
        return II.changes.iterChanges(((QI, TI, eI, gI, MI) => {
          if (sI) return;
          let OI = MI.length - (TI - QI);
          if (WI && TI >= WI.to) {
            if (WI.from == QI && WI.to == TI && WI.insert.eq(MI)) return WI = this.pendingContextChange = null, RI += OI, void(this.to += OI);
            WI = null, this.revertPending(II.state)
          }
          if (QI += RI, (TI += RI) <= this.from) this.from += OI, this.to += OI;
          else if (QI < this.to) {
            if (QI < this.from || TI > this.to || this.to - this.from + MI.length > 3e4) return void(sI = !0);
            this.editContext.updateText(this.toContextPos(QI), this.toContextPos(TI), MI.toString()), this.to += OI
          }
          RI += OI
        })), WI && !sI && this.revertPending(II.state), !sI
      }
      update(II) {
        let RI = this.pendingContextChange,
          sI = II.startState.selection.main;
        this.composing && (this.composing.drifted || !II.changes.touchesRange(sI.from, sI.to) && II.transactions.some((II => !II.isUserEvent("input.type") && II.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = II.changes.mapPos(this.composing.editorBase)) : this.applyEdits(II) && this.rangeIsValid(II.state) ? (II.docChanged || II.selectionSet || RI) && this.setSelection(II.state) : (this.pendingContextChange = null, this.reset(II.state)), (II.geometryChanged || II.docChanged || II.selectionSet) && II.view.requestMeasure(this.measureReq)
      }
      resetRange(II) {
        let {
          head: RI
        } = II.selection.main;
        this.from = Math.max(0, RI - 1e4), this.to = Math.min(II.doc.length, RI + 1e4)
      }
      reset(II) {
        this.resetRange(II), this.editContext.updateText(0, this.editContext.text.length, II.doc.sliceString(this.from, this.to)), this.setSelection(II)
      }
      revertPending(II) {
        let RI = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(RI.from), this.toContextPos(RI.from + RI.insert.length), II.doc.sliceString(RI.from, RI.to))
      }
      setSelection(II) {
        let {
          main: RI
        } = II.selection, sI = this.toContextPos(Math.max(this.from, Math.min(this.to, RI.anchor))), WI = this.toContextPos(RI.head);
        this.editContext.selectionStart == sI && this.editContext.selectionEnd == WI || this.editContext.updateSelection(sI, WI)
      }
      rangeIsValid(II) {
        let {
          head: RI
        } = II.selection.main;
        return !(this.from > 0 && RI - this.from < 500 || this.to < II.doc.length && this.to - RI < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        II = Math.min(II, RI);
        let sI = this.composing;
        return sI && sI.drifted ? sI.editorBase + (II - sI.contextBase) : II + this.from
      }
      toContextPos(II) {
        let RI = this.composing;
        return RI && RI.drifted ? RI.contextBase + (II - RI.editorBase) : II - this.from
      }
      destroy() {
        for (let II in this.handlers) this.editContext.removeEventListener(II, this.handlers[II])
      }
    }
    class rQ {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get msI() {
        return this.viewState.msI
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
        var RI;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), II.parent && II.parent.appendChild(this.dom);
        let {
          dispatch: sI
        } = II;
        this.dispatchTransactions = II.dispatchTransactions || sI && (II => II.forEach((II => sI(II, this)))) || (II => this.update(II)), this.dispatch = this.dispatch.bind(this), this._root = II.root || function(II) {
          for (; II;) {
            if (II && (9 == II.nodeType || 11 == II.nodeType && II.host)) return II;
            II = II.assignedSlot || II.parentNode
          }
          return null
        }(II.parent) || document, this.viewState = new TQ(this, II.state || WI.j.create(II)), II.scrollTo && II.scrollTo.is(YR) && (this.viewState.scrollTarget = II.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(aR).map((II => new PR(II)));
        for (let WI of this.plugins) WI.update(this);
        this.observer = new HQ(this), this.inputState = new lW(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Vs(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (RI = document.fonts) || void 0 === RI ? void 0 : RI.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        let QI = 1 == RI.length && RI[0] instanceof WI.I ? RI : 1 == RI.length && Array.isArray(RI[0]) ? RI[0] : [this.state.update(...RI)];
        this.dispatchTransactions(QI, this)
      }
      update(II) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let RI, sI = !1,
          QI = !1,
          TI = this.state;
        for (let WI of II) {
          if (WI.startState != TI) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          TI = WI.state
        }
        if (this.destroyed) return void(this.viewState.state = TI);
        let eI = this.hasFocus,
          gI = 0,
          MI = null;
        II.some((II => II.annotation(ZW))) ? (this.inputState.notifiedFocused = eI, gI = 1) : eI != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = eI, MI = LW(TI, eI), MI || (gI = 1));
        let OI = this.observer.delayedAndroidKey,
          lI = null;
        if (OI ? (this.observer.clearDelayedAndroidKey(), lI = this.observer.readChange(), (lI && !this.state.doc.eq(TI.doc) || !this.state.selection.eq(TI.selection)) && (lI = null)) : this.observer.clear(), TI.facet(WI.j.phrases) != this.state.facet(WI.j.phrases)) return this.setState(TI);
        RI = ls.create(this, TI, II), RI.flags |= gI;
        let AI = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let RI of II) {
            if (AI && (AI = AI.map(RI.changes)), RI.scrollIntoView) {
              let {
                main: II
              } = RI.state.selection, {
                x: sI,
                y: QI
              } = this.state.facet(rQ.cursorScrollMargin);
              AI = new fR(II.empty ? II : WI.h.cursor(II.head, II.head > II.anchor ? -1 : 1), "nearest", "nearest", QI, sI)
            }
            for (let II of RI.effects) II.is(YR) && (AI = II.value.clip(this.state))
          }
          this.viewState.update(RI, AI), this.bidiCache = nQ.update(this.bidiCache, RI.changes), RI.empty || (this.updatePlugins(RI), this.inputState.update(RI)), sI = this.docView.update(RI), this.state.facet(Ms) != this.styleModules && this.mountStyles(), QI = this.updateAttrs(), this.showAnnouncements(II), this.docView.updateSelection(sI, II.some((II => II.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (RI.startState.facet(zQ) != RI.state.facet(zQ) && (this.viewState.mustMeasureContent = !0), (sI || QI || AI || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), sI && this.docViewUpdate(), !RI.empty)
          for (let WI of this.state.facet(CR)) try {
            WI(RI)
          } catch (cI) {
            GR(this.state, cI, "update listener")
          }(MI || lI) && Promise.resolve().then((() => {
            MI && this.state == MI.startState && this.dispatch(MI), lI && !eW(this, lI) && OI.force && QR(this.contentDOM, OI.key, OI.keyCode)
          }))
      }
      setState(II) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = II);
        this.updateState = 2;
        let RI = this.hasFocus;
        try {
          for (let II of this.plugins) II.destroy(this);
          this.viewState = new TQ(this, II), this.plugins = II.facet(aR).map((II => new PR(II))), this.pluginMap.clear();
          for (let II of this.plugins) II.update(this);
          this.docView.destroy(), this.docView = new Vs(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        RI && this.focus(), this.requestMeasure()
      }
      updatePlugins(II) {
        let RI = II.startState.facet(aR),
          sI = II.state.facet(aR);
        if (RI != sI) {
          let WI = [];
          for (let QI of sI) {
            let sI = RI.indexOf(QI);
            if (sI < 0) WI.push(new PR(QI));
            else {
              let RI = this.plugins[sI];
              RI.mustUpdate = II, WI.push(RI)
            }
          }
          for (let RI of this.plugins) RI.mustUpdate != II && RI.destroy(this);
          this.plugins = WI, this.pluginMap.clear()
        } else
          for (let WI of this.plugins) WI.mustUpdate = II;
        for (let WI = 0; WI < this.plugins.length; WI++) this.plugins[WI].update(this);
        RI != sI && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let RI of this.plugins) {
          let sI = RI.value;
          if (sI && sI.docViewUpdate) try {
            sI.docViewUpdate(this)
          } catch (II) {
            GR(this.state, II, "doc view update listener")
          }
        }
      }
      measure() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, II && this.observer.forceFlush();
        let RI = null,
          sI = this.viewState.scrollParent,
          WI = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: QI,
            scrollAnchorHeight: TI
          } = this.viewState;
        Math.abs(WI - this.viewState.scrollOffset) > 1 && (TI = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let II = 0;; II++) {
            if (TI < 0)
              if (TR(sI || this.win)) QI = -1, TI = this.viewState.heightMap.height;
              else {
                let II = this.viewState.scrollAnchorAt(WI);
                QI = II.from, TI = II.top
              } this.updateState = 1;
            let gI = this.viewState.measure();
            if (!gI && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (II > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let MI = [];
            4 & gI || ([this.measureRequests, MI] = [MI, this.measureRequests]);
            let OI = MI.map((II => {
                try {
                  return II.read(this)
                } catch (RI) {
                  return GR(this.state, RI), jQ
                }
              })),
              lI = ls.create(this, this.state, []),
              AI = !1;
            lI.flags |= gI, RI ? RI.flags |= gI : RI = lI, this.updateState = 2, lI.empty || (this.updatePlugins(lI), this.inputState.update(lI), this.updateAttrs(), AI = this.docView.update(lI), AI && this.docViewUpdate());
            for (let II = 0; II < MI.length; II++)
              if (OI[II] != jQ) try {
                let RI = MI[II];
                RI.write && RI.write(OI[II], this)
              } catch (eI) {
                GR(this.state, eI)
              }
            if (AI && this.docView.updateSelection(!0), !lI.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, TI = -1;
                  continue
                } {
                  let II = ((QI < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(QI).top) - TI) / this.scaleY;
                  if ((II > 1 || II < -1) && (sI == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    WI += II, sI ? sI.scrollTop += II : this.win.scrollBy(0, II), TI = -1;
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
        if (RI && !RI.empty)
          for (let gI of this.state.facet(CR)) gI(RI)
      }
      get themeClasses() {
        return qQ + " " + (this.state.facet(JQ) ? wQ : XQ) + " " + this.state.facet(zQ)
      }
      updateAttrs() {
        let II = ZQ(this, yR, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          RI = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(uR) ? "true" : "false",
            class: "cm-content",
            style: `${HI.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (RI["aria-readonly"] = "true"), ZQ(this, hR, RI);
        let sI = this.observer.ignore((() => {
          let sI = rI(this.contentDOM, this.contentAttrs, RI),
            WI = rI(this.dom, this.editorAttrs, II);
          return sI || WI
        }));
        return this.editorAttrs = II, this.contentAttrs = RI, sI
      }
      showAnnouncements(II) {
        let RI = !0;
        for (let sI of II)
          for (let II of sI.effects)
            if (II.is(rQ.announce)) {
              RI && (this.announceDOM.textContent = ""), RI = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = II.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(Ms);
        let II = this.state.facet(rQ.cspNonce);
        QI.e.mount(this.root, this.styleModules.concat(bQ).reverse(), II ? {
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
            for (let RI = 0; RI < this.measureRequests.length; RI++)
              if (this.measureRequests[RI].key === II.key) return void(this.measureRequests[RI] = II);
          this.measureRequests.push(II)
        }
      }
      plugin(II) {
        let RI = this.pluginMap.get(II);
        return (void 0 === RI || RI && RI.plugin != II) && this.pluginMap.set(II, RI = this.plugins.find((RI => RI.plugin == II)) || null), RI && RI.update(this).value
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
      moveByChar(II, RI, sI) {
        return as(this, II, Gs(this, II, RI, sI))
      }
      moveByGroup(II, RI) {
        return as(this, II, Gs(this, II, RI, (RI => function(II, RI, sI) {
          let QI = II.state.charCategorizer(RI),
            TI = QI(sI);
          return II => {
            let RI = QI(II);
            return TI == WI.d.Space && (TI = RI), TI == RI
          }
        }(this, II.head, RI))))
      }
      visualLineSide(II, RI) {
        let sI = this.bidiSpans(II),
          QI = this.textDirectionAt(II.from),
          TI = sI[RI ? sI.length - 1 : 0];
        return WI.h.cursor(TI.side(RI, QI) + II.from, TI.forward(!RI, QI) ? 1 : -1)
      }
      moveToLineBoundary(II, RI) {
        return function(II, RI, sI, QI) {
          let TI = Us(II, RI.head, RI.assoc || -1),
            eI = QI && TI.type == nI.Text && (II.lineWrapping || TI.widgetLineBreaks) ? II.coordsAtPos(RI.assoc < 0 && RI.head > TI.from ? RI.head - 1 : RI.head) : null;
          if (eI) {
            let RI = II.dom.getBoundingClientRect(),
              QI = II.textDirectionAt(TI.from),
              gI = II.posAtCoords({
                x: sI == (QI == OR.LTR) ? RI.right - 1 : RI.left + 1,
                y: (eI.top + eI.bottom) / 2
              });
            if (null != gI) return WI.h.cursor(gI, sI ? -1 : 1)
          }
          return WI.h.cursor(sI ? TI.to : TI.from, sI ? -1 : 1)
        }(this, II, RI, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(II, RI, sI) {
        return as(this, II, function(II, RI, sI, QI) {
          let TI = RI.head,
            eI = sI ? 1 : -1;
          if (TI == (sI ? II.state.doc.length : 0)) return WI.h.cursor(TI, RI.assoc);
          let gI, MI = RI.goalColumn,
            OI = II.contentDOM.getBoundingClientRect(),
            lI = II.coordsAtPos(TI, RI.assoc || ((RI.empty ? sI : RI.head == RI.from) ? 1 : -1)),
            AI = II.documentTop;
          if (lI) null == MI && (MI = lI.left - OI.left), gI = eI < 0 ? lI.top : lI.bottom;
          else {
            let RI = II.viewState.lineBlockAt(TI);
            null == MI && (MI = Math.min(OI.right - OI.left, II.defaultCharacterWidth * (TI - RI.from))), gI = (eI < 0 ? RI.top : RI.bottom) + AI
          }
          let cI = OI.left + MI,
            zI = II.viewState.heightOracle.textHeight >> 1,
            JI = null !== QI && void 0 !== QI ? QI : zI;
          for (let qI = 0;; qI += zI) {
            let RI = gI + (JI + qI) * eI,
              QI = Ps(II, {
                x: cI,
                y: RI
              }, !1, eI);
            if (sI ? RI > OI.bottom : RI < OI.top) return WI.h.cursor(QI.pos, QI.assoc);
            let TI = II.coordsAtPos(QI.pos, QI.assoc),
              lI = TI ? (TI.top + TI.bottom) / 2 : 0;
            if (!TI || (sI ? lI > gI : lI < gI)) return WI.h.cursor(QI.pos, QI.assoc, void 0, MI)
          }
        }(this, II, RI, sI))
      }
      domAtPos(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(II, RI)
      }
      posAtDOM(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(II, RI)
      }
      posAtCoords(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let sI = Ps(this, II, RI);
        return sI && sI.pos
      }
      posAndSideAtCoords(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), Ps(this, II, RI)
      }
      coordsAtPos(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let sI = this.docView.coordsAt(II, RI);
        if (!sI || sI.left == sI.right) return sI;
        let WI = this.state.doc.lineAt(II),
          QI = this.bidiSpans(WI);
        return aI(sI, QI[kR.find(QI, II - WI.from, -1, RI)].dir == OR.LTR == RI > 0)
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
        return !this.state.facet(DR) || II < this.viewport.from || II > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(II))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(II) {
        if (II.length > dQ) return vR(II.length);
        let RI, sI = this.textDirectionAt(II.from);
        for (let QI of this.bidiCache)
          if (QI.from == II.from && QI.dir == sI && (QI.fresh || bR(QI.isolates, RI = Ts(this, II)))) return QI.order;
        RI || (RI = Ts(this, II));
        let WI = pR(II.text, sI, RI);
        return this.bidiCache.push(new nQ(II.from, II.to, sI, RI, !0, WI)), WI
      }
      get hasFocus() {
        var II;
        return (this.dom.ownerDocument.hasFocus() || HI.safari && (null === (II = this.inputState) || void 0 === II ? void 0 : II.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          sR(this.contentDOM), this.docView.updateSelection()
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
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var sI, QI, TI, eI;
        return YR.of(new fR("number" == typeof II ? WI.h.cursor(II) : II, null !== (sI = RI.y) && void 0 !== sI ? sI : "nearest", null !== (QI = RI.x) && void 0 !== QI ? QI : "nearest", null !== (TI = RI.yMargin) && void 0 !== TI ? TI : 5, null !== (eI = RI.xMargin) && void 0 !== eI ? eI : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: II,
          scrollLeft: RI
        } = this.scrollDOM, sI = this.viewState.scrollAnchorAt(II);
        return YR.of(new fR(WI.h.cursor(sI.from), "start", "start", sI.top - II, RI, !0))
      }
      setTabFocusMode(II) {
        null == II ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof II ? this.inputState.tabFocusMode = II ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + II)
      }
      static domEventHandlers(II) {
        return oR.define((() => ({})), {
          eventHandlers: II
        })
      }
      static domEventObservers(II) {
        return oR.define((() => ({})), {
          eventObservers: II
        })
      }
      static theme(II, RI) {
        let sI = QI.e.newName(),
          WI = [zQ.of(sI), Ms.of(kQ(`.${sI}`, II))];
        return RI && RI.dark && WI.push(JQ.of(!0)), WI
      }
      static baseTheme(II) {
        return WI.r.lowest(Ms.of(kQ("." + qQ, II, EQ)))
      }
      static findFromDOM(II) {
        var RI;
        let sI = II.querySelector(".cm-content"),
          WI = sI && cs.get(sI) || cs.get(II);
        return (null === (RI = null === WI || void 0 === WI ? void 0 : WI.root) || void 0 === RI ? void 0 : RI.view) || null
      }
    }
    rQ.styleModule = Ms, rQ.inputHandler = FR, rQ.clipboardInputFilter = mR, rQ.clipboardOutputFilter = VR, rQ.scrollHandler = tR, rQ.focusChangeEffect = iR, rQ.perLineTextDirection = DR, rQ.exceptionSink = LR, rQ.updateListener = CR, rQ.editable = uR, rQ.mouseSelectionStyle = ZR, rQ.dragMovesSelection = nR, rQ.clickAddsSelectionRange = jR, rQ.ws = Is, rQ.blockWrappers = Rs, rQ.outerDecorations = ss, rQ.atomicRanges = Ws, rQ.bidiIsolatedRanges = Qs, rQ.cursorScrollMargin = WI.m.define({
      combine: II => {
        let RI = 5,
          sI = 5;
        for (let WI of II) "number" == typeof WI ? RI = sI = WI : ({
          x: RI,
          y: sI
        } = WI);
        return {
          x: RI,
          y: sI
        }
      }
    }), rQ.scrollMargins = es, rQ.darkTheme = JQ, rQ.cspNonce = WI.m.define({
      combine: II => II.length ? II[0] : ""
    }), rQ.contentAttributes = hR, rQ.editorAttributes = yR, rQ.lineWrapping = rQ.contentAttributes.of({
      class: "cm-lineWrapping"
    }), rQ.announce = WI.y.define();
    const dQ = 4096,
      jQ = {};
    class nQ {
      constructor(II, RI, sI, WI, QI, TI) {
        this.from = II, this.to = RI, this.dir = sI, this.isolates = WI, this.fresh = QI, this.order = TI
      }
      static update(II, RI) {
        if (RI.empty && !II.some((II => II.fresh))) return II;
        let sI = [],
          WI = II.length ? II[II.length - 1].dir : OR.LTR;
        for (let QI = Math.max(0, II.length - 10); QI < II.length; QI++) {
          let TI = II[QI];
          TI.dir != WI || RI.touchesRange(TI.from, TI.to) || sI.push(new nQ(RI.mapPos(TI.from, 1), RI.mapPos(TI.to, -1), TI.dir, TI.isolates, !1, TI.order))
        }
        return sI
      }
    }

    function ZQ(II, RI, sI) {
      for (let WI = II.state.facet(RI), QI = WI.length - 1; QI >= 0; QI--) {
        let RI = WI[QI],
          TI = "function" == typeof RI ? RI(II) : RI;
        TI && pI(TI, sI)
      }
      return sI
    }
    const LQ = HI.mac ? "mac" : HI.windows ? "win" : HI.linux ? "linux" : "key";

    function CQ(II, RI, sI) {
      return RI.altKey && (II = "Alt-" + II), RI.ctrlKey && (II = "Ctrl-" + II), RI.metaKey && (II = "Meta-" + II), !1 !== sI && RI.shiftKey && (II = "Shift-" + II), II
    }
    const FQ = WI.r.default(rQ.domEventHandlers({
        keydown: (II, RI) => YQ(VQ(RI.state), II, RI, "editor")
      })),
      iQ = WI.m.define({
        enables: FQ
      }),
      mQ = new WeakMap;

    function VQ(II) {
      let RI = II.facet(iQ),
        sI = mQ.get(RI);
      return sI || mQ.set(RI, sI = function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LQ,
          sI = Object.create(null),
          WI = Object.create(null),
          QI = (II, RI) => {
            let sI = WI[II];
            if (null == sI) WI[II] = RI;
            else if (sI != RI) throw new Error("Key binding " + II + " is used both as a regular binding and as a multi-stroke prefix")
          },
          TI = (II, WI, TI, eI, gI) => {
            var MI, OI;
            let lI = sI[II] || (sI[II] = Object.create(null)),
              AI = WI.split(/ (?!$)/).map((II => function(II, RI) {
                const sI = II.split(/-(?!$)/);
                let WI, QI, TI, eI, gI = sI[sI.length - 1];
                "Space" == gI && (gI = " ");
                for (let MI = 0; MI < sI.length - 1; ++MI) {
                  const II = sI[MI];
                  if (/^(cmd|meta|m)$/i.test(II)) eI = !0;
                  else if (/^a(lt)?$/i.test(II)) WI = !0;
                  else if (/^(c|ctrl|control)$/i.test(II)) QI = !0;
                  else if (/^s(hift)?$/i.test(II)) TI = !0;
                  else {
                    if (!/^mod$/i.test(II)) throw new Error("Unrecognized modifier name: " + II);
                    "mac" == RI ? eI = !0 : QI = !0
                  }
                }
                return WI && (gI = "Alt-" + gI), QI && (gI = "Ctrl-" + gI), eI && (gI = "Meta-" + gI), TI && (gI = "Shift-" + gI), gI
              }(II, RI)));
            for (let RI = 1; RI < AI.length; RI++) {
              let sI = AI.slice(0, RI).join(" ");
              QI(sI, !0), lI[sI] || (lI[sI] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [RI => {
                  let WI = BQ = {
                    view: RI,
                    prefix: sI,
                    scope: II
                  };
                  return setTimeout((() => {
                    BQ == WI && (BQ = null)
                  }), tQ), !0
                }]
              })
            }
            let cI = AI.join(" ");
            QI(cI, !1);
            let zI = lI[cI] || (lI[cI] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (OI = null === (MI = lI._any) || void 0 === MI ? void 0 : MI.run) || void 0 === OI ? void 0 : OI.slice()) || []
            });
            TI && zI.run.push(TI), eI && (zI.preventDefault = !0), gI && (zI.stopPropagation = !0)
          };
        for (let eI of II) {
          let II = eI.scope ? eI.scope.split(" ") : ["editor"];
          if (eI.any)
            for (let RI of II) {
              let II = sI[RI] || (sI[RI] = Object.create(null));
              II._any || (II._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: WI
              } = eI;
              for (let RI in II) II[RI].run.push((II => WI(II, fQ)))
            }
          let WI = eI[RI] || eI.key;
          if (WI)
            for (let RI of II) TI(RI, WI, eI.run, eI.preventDefault, eI.stopPropagation), eI.shift && TI(RI, "Shift-" + WI, eI.shift, eI.preventDefault, eI.stopPropagation)
        }
        return sI
      }(RI.reduce(((II, RI) => II.concat(RI)), []))), sI
    }

    function DQ(II, RI, sI) {
      return YQ(VQ(II.state), RI, II, sI)
    }
    let BQ = null;
    const tQ = 4e3;
    let fQ = null;

    function YQ(II, RI, sI, QI) {
      fQ = RI;
      let OI = function(II) {
          var RI = !(gI && II.metaKey && II.shiftKey && !II.ctrlKey && !II.altKey || MI && II.shiftKey && II.key && 1 == II.key.length || "Unidentified" == II.key) && II.key || (II.shiftKey ? eI : TI)[II.keyCode] || II.key || "Unidentified";
          return "Esc" == RI && (RI = "Escape"), "Del" == RI && (RI = "Delete"), "Left" == RI && (RI = "ArrowLeft"), "Up" == RI && (RI = "ArrowUp"), "Right" == RI && (RI = "ArrowRight"), "Down" == RI && (RI = "ArrowDown"), RI
        }(RI),
        lI = (0, WI.K)(OI, 0),
        AI = (0, WI.O)(lI) == OI.length && " " != OI,
        cI = "",
        zI = !1,
        JI = !1,
        qI = !1;
      BQ && BQ.view == sI && BQ.scope == QI && (cI = BQ.prefix + " ", qW.indexOf(RI.keyCode) < 0 && (JI = !0, BQ = null));
      let XI, wI, EI = new Set,
        kI = II => {
          if (II) {
            for (let RI of II.run)
              if (!EI.has(RI) && (EI.add(RI), RI(sI))) return II.stopPropagation && (qI = !0), !0;
            II.preventDefault && (II.stopPropagation && (qI = !0), JI = !0)
          }
          return !1
        },
        bI = II[QI];
      return bI && (kI(bI[cI + CQ(OI, RI, !AI)]) ? zI = !0 : !AI || !(RI.altKey || RI.metaKey || RI.ctrlKey) || HI.windows && RI.ctrlKey && RI.altKey || HI.mac && RI.altKey && !RI.ctrlKey && !RI.metaKey || !(XI = TI[RI.keyCode]) || XI == OI ? AI && RI.shiftKey && kI(bI[cI + CQ(OI, RI, !0)]) && (zI = !0) : (kI(bI[cI + CQ(XI, RI, !0)]) || RI.shiftKey && (wI = eI[RI.keyCode]) != OI && wI != XI && kI(bI[cI + CQ(wI, RI, !1)])) && (zI = !0), !zI && kI(bI._any) && (zI = !0)), JI && (zI = !0), zI && qI && RI.stopPropagation(), fQ = null, zI
    }
    class UQ {
      constructor(II, RI, sI, WI, QI) {
        this.className = II, this.left = RI, this.top = sI, this.width = WI, this.height = QI
      }
      draw() {
        let II = document.createElement("div");
        return II.className = this.className, this.adjust(II), II
      }
      update(II, RI) {
        return RI.className == this.className && (this.adjust(II), !0)
      }
      adjust(II) {
        II.style.left = this.left + "px", II.style.top = this.top + "px", null != this.width && (II.style.width = this.width + "px"), II.style.height = this.height + "px"
      }
      eq(II) {
        return this.left == II.left && this.top == II.top && this.width == II.width && this.height == II.height && this.className == II.className
      }
      static forRange(II, RI, sI) {
        if (sI.empty) {
          let WI = II.coordsAtPos(sI.head, sI.assoc || 1);
          if (!WI) return [];
          let QI = GQ(II);
          return [new UQ(RI, WI.left - QI.left, WI.top - QI.top, null, WI.bottom - WI.top)]
        }
        return function(II, RI, sI) {
          if (sI.to <= II.viewport.from || sI.from >= II.viewport.to) return [];
          let WI = Math.max(sI.from, II.viewport.from),
            QI = Math.min(sI.to, II.viewport.to),
            TI = II.textDirection == OR.LTR,
            eI = II.contentDOM,
            gI = eI.getBoundingClientRect(),
            MI = GQ(II),
            OI = eI.querySelector(".cm-line"),
            lI = OI && window.getComputedStyle(OI),
            AI = gI.left + (lI ? parseInt(lI.paddingLeft) + Math.min(0, parseInt(lI.textIndent)) : 0),
            cI = gI.right - (lI ? parseInt(lI.paddingRight) : 0),
            zI = Us(II, WI, 1),
            JI = Us(II, QI, -1),
            qI = zI.type == nI.Text ? zI : null,
            XI = JI.type == nI.Text ? JI : null;
          qI && (II.lineWrapping || zI.widgetLineBreaks) && (qI = uQ(II, WI, 1, qI));
          XI && (II.lineWrapping || JI.widgetLineBreaks) && (XI = uQ(II, QI, -1, XI));
          if (qI && XI && qI.from == XI.from && qI.to == XI.to) return EI(kI(sI.from, sI.to, qI));
          {
            let RI = qI ? kI(sI.from, null, qI) : bI(zI, !1),
              WI = XI ? kI(null, sI.to, XI) : bI(JI, !0),
              QI = [];
            return (qI || zI).to < (XI || JI).from - (qI && XI ? 1 : 0) || zI.widgetLineBreaks > 1 && RI.bottom + II.defaultLineHeight / 2 < WI.top ? QI.push(wI(AI, RI.bottom, cI, WI.top)) : RI.bottom < WI.top && II.elementAtHeight((RI.bottom + WI.top) / 2).type == nI.Text && (RI.bottom = WI.top = (RI.bottom + WI.top) / 2), EI(RI).concat(QI).concat(EI(WI))
          }

          function wI(II, sI, WI, QI) {
            return new UQ(RI, II - MI.left, sI - MI.top, Math.max(0, WI - II), QI - sI)
          }

          function EI(II) {
            let {
              top: RI,
              bottom: sI,
              horizontal: WI
            } = II, QI = [];
            for (let TI = 0; TI < WI.length; TI += 2) QI.push(wI(WI[TI], RI, WI[TI + 1], sI));
            return QI
          }

          function kI(RI, sI, WI) {
            let QI = 1e9,
              eI = -1e9,
              gI = [];

            function MI(RI, sI, MI, OI, lI) {
              let zI = II.coordsAtPos(RI, RI == WI.to ? -2 : 2),
                JI = II.coordsAtPos(MI, MI == WI.from ? 2 : -2);
              zI && JI && (QI = Math.min(zI.top, JI.top, QI), eI = Math.max(zI.bottom, JI.bottom, eI), lI == OR.LTR ? gI.push(TI && sI ? AI : zI.left, TI && OI ? cI : JI.right) : gI.push(!TI && OI ? AI : JI.left, !TI && sI ? cI : zI.right))
            }
            let OI = null !== RI && void 0 !== RI ? RI : WI.from,
              lI = null !== sI && void 0 !== sI ? sI : WI.to;
            for (let TI of II.msI)
              if (TI.to > OI && TI.from < lI)
                for (let WI = Math.max(TI.from, OI), QI = Math.min(TI.to, lI);;) {
                  let TI = II.state.doc.lineAt(WI);
                  for (let eI of II.bidiSpans(TI)) {
                    let II = eI.from + TI.from,
                      gI = eI.to + TI.from;
                    if (II >= QI) break;
                    gI > WI && MI(Math.max(II, WI), null == RI && II <= OI, Math.min(gI, QI), null == sI && gI >= lI, eI.dir)
                  }
                  if (WI = TI.to + 1, WI >= QI) break
                }
            return 0 == gI.length && MI(OI, null == RI, lI, null == sI, II.textDirection), {
              top: QI,
              bottom: eI,
              horizontal: gI
            }
          }

          function bI(II, RI) {
            let sI = gI.top + (RI ? II.top : II.bottom);
            return {
              top: sI,
              bottom: sI,
              horizontal: []
            }
          }
        }(II, RI, sI)
      }
    }

    function GQ(II) {
      let RI = II.scrollDOM.getBoundingClientRect();
      return {
        left: (II.textDirection == OR.LTR ? RI.left : RI.right - II.scrollDOM.clientWidth * II.scaleX) - II.scrollDOM.scrollLeft * II.scaleX,
        top: RI.top - II.scrollDOM.scrollTop * II.scaleY
      }
    }

    function uQ(II, RI, sI, WI) {
      let QI = II.coordsAtPos(RI, 2 * sI);
      if (!QI) return WI;
      let TI = II.dom.getBoundingClientRect(),
        eI = (QI.top + QI.bottom) / 2,
        gI = II.posAtCoords({
          x: TI.left + 1,
          y: eI
        }),
        MI = II.posAtCoords({
          x: TI.right - 1,
          y: eI
        });
      return null == gI || null == MI ? WI : {
        from: Math.max(WI.from, Math.min(gI, MI)),
        to: Math.min(WI.to, Math.max(gI, MI))
      }
    }
    class NQ {
      constructor(II, RI) {
        this.view = II, this.layer = RI, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = II.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), RI.above && this.dom.classList.add("cm-layer-above"), RI.class && this.dom.classList.add(RI.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(II.state), II.requestMeasure(this.measureReq), RI.mount && RI.mount(this.dom, II)
      }
      update(II) {
        II.startState.facet(aQ) != II.state.facet(aQ) && this.setOrder(II.state), (this.layer.update(II, this.dom) || II.geometryChanged) && (this.scale(), II.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(II) {
        !1 !== this.layer.updateOnDocViewUpdate && II.requestMeasure(this.measureReq)
      }
      setOrder(II) {
        let RI = 0,
          sI = II.facet(aQ);
        for (; RI < sI.length && sI[RI] != this.layer;) RI++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - RI)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: II,
          scaleY: RI
        } = this.view;
        II == this.scaleX && RI == this.scaleY || (this.scaleX = II, this.scaleY = RI, this.dom.style.transform = `scale(${1/II}, ${1/RI})`)
      }
      draw(II) {
        if (II.length != this.drawn.length || II.some(((II, RI) => {
            return sI = II, WI = this.drawn[RI], !(sI.constructor == WI.constructor && sI.eq(WI));
            var sI, WI
          }))) {
          let RI = this.dom.firstChild,
            sI = 0;
          for (let WI of II) WI.update && RI && WI.constructor && this.drawn[sI].constructor && WI.update(RI, this.drawn[sI]) ? (RI = RI.nextSibling, sI++) : this.dom.insertBefore(WI.draw(), RI);
          for (; RI;) {
            let II = RI.nextSibling;
            RI.remove(), RI = II
          }
          this.drawn = II, HI.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const aQ = WI.m.define();

    function oQ(II) {
      return [oR.define((RI => new NQ(RI, II))), aQ.of(II)]
    }
    const PQ = WI.m.define({
      combine: II => (0, WI.S)(II, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (II, RI) => Math.min(II, RI),
        drawRangeCursor: (II, RI) => II || RI
      })
    });

    function yQ() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [PQ.of(II), IT, sT, WT, BR.of(!0)]
    }

    function hQ(II) {
      return II.startState.facet(PQ) != II.state.facet(PQ)
    }
    const IT = oQ({
      above: !0,
      markers(II) {
        let {
          state: RI
        } = II, sI = RI.facet(PQ), QI = [];
        for (let TI of RI.selection.AX) {
          let eI = TI == RI.selection.main;
          if (TI.empty || sI.drawRangeCursor && !(eI && HI.ios && sI.iosSelectionHandles)) {
            let RI = eI ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              sI = TI.empty ? TI : WI.h.cursor(TI.head, TI.assoc);
            for (let WI of UQ.forRange(II, RI, sI)) QI.push(WI)
          }
        }
        return QI
      },
      update(II, RI) {
        II.transactions.some((II => II.selection)) && (RI.style.animationName = "cm-blink" == RI.style.animationName ? "cm-blink2" : "cm-blink");
        let sI = hQ(II);
        return sI && RT(II.state, RI), II.docChanged || II.selectionSet || sI
      },
      mount(II, RI) {
        RT(RI.state, II)
      },
      class: "cm-cursorLayer"
    });

    function RT(II, RI) {
      RI.style.animationDuration = II.facet(PQ).cursorBlinkRate + "ms"
    }
    const sT = oQ({
        above: !1,
        markers(II) {
          let RI = [],
            {
              main: sI,
              AX: QI
            } = II.state.selection;
          for (let WI of QI)
            if (!WI.empty)
              for (let sI of UQ.forRange(II, "cm-selectionBackground", WI)) RI.push(sI);
          if (HI.ios && !sI.empty && II.state.facet(PQ).iosSelectionHandles) {
            for (let QI of UQ.forRange(II, "cm-selectionHandle cm-selectionHandle-start", WI.h.cursor(sI.from, 1))) RI.push(QI);
            for (let QI of UQ.forRange(II, "cm-selectionHandle cm-selectionHandle-end", WI.h.cursor(sI.to, 1))) RI.push(QI)
          }
          return RI
        },
        update: (II, RI) => II.docChanged || II.selectionSet || II.viewportChanged || hQ(II),
        class: "cm-selectionLayer"
      }),
      WT = WI.r.highest(rQ.theme({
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
      QT = WI.y.define({
        map: (II, RI) => null == II ? null : RI.mapPos(II)
      }),
      TT = WI.A.define({
        create: () => null,
        update: (II, RI) => (null != II && (II = RI.changes.mapPos(II)), RI.effects.reduce(((II, RI) => RI.is(QT) ? RI.value : II), II))
      }),
      eT = oR.fromClass(class {
        constructor(II) {
          this.view = II, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(II) {
          var RI;
          let sI = II.state.field(TT);
          null == sI ? null != this.cursor && (null === (RI = this.cursor) || void 0 === RI || RI.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (II.startState.field(TT) != sI || II.docChanged || II.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: II
          } = this, RI = II.state.field(TT), sI = null != RI && II.coordsAtPos(RI);
          if (!sI) return null;
          let WI = II.scrollDOM.getBoundingClientRect();
          return {
            left: sI.left - WI.left + II.scrollDOM.scrollLeft * II.scaleX,
            top: sI.top - WI.top + II.scrollDOM.scrollTop * II.scaleY,
            height: sI.bottom - sI.top
          }
        }
        drawCursor(II) {
          if (this.cursor) {
            let {
              scaleX: RI,
              scaleY: sI
            } = this.view;
            II ? (this.cursor.style.left = II.left / RI + "px", this.cursor.style.top = II.top / sI + "px", this.cursor.style.height = II.height / sI + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(II) {
          this.view.state.field(TT) != II && this.view.dispatch({
            effects: QT.of(II)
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

    function gT() {
      return [TT, eT]
    }

    function MT(II, RI, sI, WI, QI) {
      RI.lastIndex = 0;
      for (let TI, eI = II.iterRange(sI, WI), gI = sI; !eI.next().done; gI += eI.value.length)
        if (!eI.lineBreak)
          for (; TI = RI.exec(eI.value);) QI(gI + TI.index, TI)
    }
    class OT {
      constructor(II) {
        const {
          regexp: RI,
          decoration: sI,
          decorate: WI,
          boundary: QI,
          maxLength: TI = 1e3
        } = II;
        if (!RI.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = RI, WI) this.addMatch = (II, RI, sI, QI) => WI(QI, sI, sI + II[0].length, II, RI);
        else if ("function" == typeof sI) this.addMatch = (II, RI, WI, QI) => {
          let TI = sI(II, RI, WI);
          TI && QI(WI, WI + II[0].length, TI)
        };
        else {
          if (!sI) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (II, RI, WI, QI) => QI(WI, WI + II[0].length, sI)
        }
        this.boundary = QI, this.maxLength = TI
      }
      createDeco(II) {
        let RI = new WI.s,
          sI = RI.add.bind(RI);
        for (let {
            from: WI,
            to: QI
          }
          of
          function(II, RI) {
            let sI = II.msI;
            if (1 == sI.length && sI[0].from == II.viewport.from && sI[0].to == II.viewport.to) return sI;
            let WI = [];
            for (let {
                from: QI,
                to: TI
              }
              of sI) QI = Math.max(II.state.doc.lineAt(QI).from, QI - RI), TI = Math.min(II.state.doc.lineAt(TI).to, TI + RI), WI.length && WI[WI.length - 1].to >= QI ? WI[WI.length - 1].to = TI : WI.push({
              from: QI,
              to: TI
            });
            return WI
          }(II, this.maxLength)) MT(II.state.doc, this.regexp, WI, QI, ((RI, WI) => this.addMatch(WI, II, RI, sI)));
        return RI.finish()
      }
      updateDeco(II, RI) {
        let sI = 1e9,
          WI = -1;
        return II.docChanged && II.changes.iterChanges(((RI, QI, TI, eI) => {
          eI >= II.view.viewport.from && TI <= II.view.viewport.to && (sI = Math.min(TI, sI), WI = Math.max(eI, WI))
        })), II.viewportMoved || WI - sI > 1e3 ? this.createDeco(II.view) : WI > -1 ? this.updateRange(II.view, RI.map(II.changes), sI, WI) : RI
      }
      updateRange(II, RI, sI, WI) {
        for (let QI of II.msI) {
          let TI = Math.max(QI.from, sI),
            eI = Math.min(QI.to, WI);
          if (eI >= TI) {
            let sI = II.state.doc.lineAt(TI),
              WI = sI.to < eI ? II.state.doc.lineAt(eI) : sI,
              gI = Math.max(QI.from, sI.from),
              MI = Math.min(QI.to, WI.to);
            if (this.boundary) {
              for (; TI > sI.from; TI--)
                if (this.boundary.test(sI.text[TI - 1 - sI.from])) {
                  gI = TI;
                  break
                } for (; eI < WI.to; eI++)
                if (this.boundary.test(WI.text[eI - WI.from])) {
                  MI = eI;
                  break
                }
            }
            let OI, lI = [],
              AI = (II, RI, sI) => lI.push(sI.range(II, RI));
            if (sI == WI)
              for (this.regexp.lastIndex = gI - sI.from;
                (OI = this.regexp.exec(sI.text)) && OI.index < MI - sI.from;) this.addMatch(OI, II, OI.index + sI.from, AI);
            else MT(II.state.doc, this.regexp, gI, MI, ((RI, sI) => this.addMatch(sI, II, RI, AI)));
            RI = RI.update({
              filterFrom: gI,
              filterTo: MI,
              filter: (II, RI) => II < gI || RI > MI,
              add: lI
            })
          }
        }
        return RI
      }
    }
    const lT = null != /x/.unicode ? "gu" : "g",
      AT = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", lT),
      cT = {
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
    let zT = null;
    const JT = WI.m.define({
      combine(II) {
        let RI = (0, WI.S)(II, {
          render: null,
          specialChars: AT,
          addSpecialChars: null
        });
        return (RI.replaceTabs = ! function() {
          var II;
          if (null == zT && "undefined" != typeof document && document.body) {
            let RI = document.body.style;
            zT = null != (null !== (II = RI.tabSize) && void 0 !== II ? II : RI.MozTabSize)
          }
          return zT || !1
        }()) && (RI.specialChars = new RegExp("\t|" + RI.specialChars.source, lT)), RI.addSpecialChars && (RI.specialChars = new RegExp(RI.specialChars.source + "|" + RI.addSpecialChars.source, lT)), RI
      }
    });

    function qT() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [JT.of(II), XT || (XT = oR.fromClass(class {
        constructor(II) {
          this.view = II, this.ws = ZI.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(II.state.facet(JT)), this.ws = this.decorator.createDeco(II)
        }
        makeDecorator(II) {
          return new OT({
            regexp: II.specialChars,
            decoration: (RI, sI, QI) => {
              let {
                doc: TI
              } = sI.state, eI = (0, WI.K)(RI[0], 0);
              if (9 == eI) {
                let II = TI.lineAt(QI),
                  RI = sI.state.tabSize,
                  eI = (0, WI.W)(II.text, RI, QI - II.from);
                return ZI.replace({
                  widget: new ET((RI - eI % RI) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[eI] || (this.decorationCache[eI] = ZI.replace({
                widget: new wT(II, eI)
              }))
            },
            boundary: II.replaceTabs ? void 0 : /[^]/
          })
        }
        update(II) {
          let RI = II.state.facet(JT);
          II.startState.facet(JT) != RI ? (this.decorator = this.makeDecorator(RI), this.ws = this.decorator.createDeco(II.view)) : this.ws = this.decorator.updateDeco(II, this.ws)
        }
      }, {
        ws: II => II.ws
      }))]
    }
    let XT = null;
    class wT extends jI {
      constructor(II, RI) {
        super(), this.options = II, this.code = RI
      }
      eq(II) {
        return II.code == this.code
      }
      toDOM(II) {
        let RI = function(II) {
            return II >= 32 ? "\u2022" : 10 == II ? "\u2424" : String.fromCharCode(9216 + II)
          }(this.code),
          sI = II.state.phrase("Control character") + " " + (cT[this.code] || "0x" + this.code.toString(16)),
          WI = this.options.render && this.options.render(this.code, sI, RI);
        if (WI) return WI;
        let QI = document.createElement("span");
        return QI.textContent = RI, QI.title = sI, QI.setAttribute("aria-label", sI), QI.className = "cm-specialChar", QI
      }
      ignoreEvent() {
        return !1
      }
    }
    class ET extends jI {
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

    function kT() {
      return xT
    }
    const bT = ZI.line({
        class: "cm-activeLine"
      }),
      xT = oR.fromClass(class {
        constructor(II) {
          this.ws = this.getDeco(II)
        }
        update(II) {
          (II.docChanged || II.selectionSet) && (this.ws = this.getDeco(II.view))
        }
        getDeco(II) {
          let RI = -1,
            sI = [];
          for (let WI of II.state.selection.AX) {
            let QI = II.lineBlockAt(WI.head);
            QI.from > RI && (sI.push(bT.range(QI.from)), RI = QI.from)
          }
          return ZI.set(sI)
        }
      }, {
        ws: II => II.ws
      });
    class ST extends jI {
      constructor(II) {
        super(), this.content = II
      }
      toDOM(II) {
        let RI = document.createElement("span");
        return RI.className = "cm-placeholder", RI.style.pointerEvents = "none", RI.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(II) : this.content.cloneNode(!0)), RI.setAttribute("aria-hidden", "true"), RI
      }
      coordsAt(II) {
        let RI = II.firstChild ? fI(II.firstChild) : [];
        if (!RI.length) return null;
        let sI = window.getComputedStyle(II.parentNode),
          WI = aI(RI[0], "rtl" != sI.direction),
          QI = parseInt(sI.lineHeight);
        return WI.bottom - WI.top > 1.5 * QI ? {
          left: WI.left,
          right: WI.right,
          top: WI.top,
          bottom: WI.top + QI
        } : WI
      }
      ignoreEvent() {
        return !1
      }
    }

    function HT(II) {
      let RI = oR.fromClass(class {
        constructor(RI) {
          this.view = RI, this.placeholder = II ? ZI.set([ZI.widget({
            widget: new ST(II),
            side: 1
          }).range(0)]) : ZI.none
        }
        get ws() {
          return this.view.state.doc.length ? ZI.none : this.placeholder
        }
      }, {
        ws: II => II.ws
      });
      return "string" == typeof II ? [RI, rQ.contentAttributes.of({
        "aria-placeholder": II
      })] : RI
    }
    const pT = 2e3;

    function vT(II, RI) {
      let sI = II.posAtCoords({
          x: RI.clientX,
          y: RI.clientY
        }, !1),
        QI = II.state.doc.lineAt(sI),
        TI = sI - QI.from,
        eI = TI > pT ? -1 : TI == QI.length ? function(II, RI) {
          let sI = II.coordsAtPos(II.viewport.from);
          return sI ? Math.round(Math.abs((sI.left - RI) / II.defaultCharacterWidth)) : -1
        }(II, RI.clientX) : (0, WI.W)(QI.text, II.state.tabSize, sI - QI.from);
      return {
        line: QI.number,
        col: eI,
        off: TI
      }
    }

    function KT(II, RI) {
      let sI = vT(II, RI),
        QI = II.state.selection;
      return sI ? {
        update(II) {
          if (II.docChanged) {
            let RI = II.changes.mapPos(II.startState.doc.line(sI.line).from),
              WI = II.state.doc.lineAt(RI);
            sI = {
              line: WI.number,
              col: sI.col,
              off: Math.min(sI.off, WI.length)
            }, QI = QI.map(II.changes)
          }
        },
        get(RI, TI, eI) {
          let gI = vT(II, RI);
          if (!gI) return QI;
          let MI = function(II, RI, sI) {
            let QI = Math.min(RI.line, sI.line),
              TI = Math.max(RI.line, sI.line),
              eI = [];
            if (RI.off > pT || sI.off > pT || RI.col < 0 || sI.col < 0) {
              let gI = Math.min(RI.off, sI.off),
                MI = Math.max(RI.off, sI.off);
              for (let RI = QI; RI <= TI; RI++) {
                let sI = II.doc.line(RI);
                sI.length <= MI && eI.push(WI.h.range(sI.from + gI, sI.to + MI))
              }
            } else {
              let gI = Math.min(RI.col, sI.col),
                MI = Math.max(RI.col, sI.col);
              for (let RI = QI; RI <= TI; RI++) {
                let sI = II.doc.line(RI),
                  QI = (0, WI.$)(sI.text, gI, II.tabSize, !0);
                if (QI < 0) eI.push(WI.h.cursor(sI.to));
                else {
                  let RI = (0, WI.$)(sI.text, MI, II.tabSize);
                  eI.push(WI.h.range(sI.from + QI, sI.from + RI))
                }
              }
            }
            return eI
          }(II.state, sI, gI);
          return MI.length ? eI ? WI.h.create(MI.concat(QI.AX)) : WI.h.create(MI) : QI
        }
      } : null
    }

    function rT(II) {
      let RI = (null === II || void 0 === II ? void 0 : II.eventFilter) || (II => II.altKey && 0 == II.button);
      return rQ.mouseSelectionStyle.of(((II, sI) => RI(sI) ? KT(II, sI) : null))
    }
    const dT = {
        Alt: [18, II => !!II.altKey],
        Control: [17, II => !!II.ctrlKey],
        Shift: [16, II => !!II.shiftKey],
        Meta: [91, II => !!II.metaKey]
      },
      jT = {
        style: "cursor: crosshair"
      };

    function nT() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [RI, sI] = dT[II.key || "Alt"],
        WI = oR.fromClass(class {
          constructor(II) {
            this.view = II, this.isDown = !1
          }
          set(II) {
            this.isDown != II && (this.isDown = II, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(II) {
              this.set(II.keyCode == RI || sI(II))
            },
            keyup(II) {
              II.keyCode != RI && sI(II) || this.set(!1)
            },
            mousemove(II) {
              this.set(sI(II))
            }
          }
        });
      return [WI, rQ.contentAttributes.of((II => {
        var RI;
        return (null === (RI = II.plugin(WI)) || void 0 === RI ? void 0 : RI.isDown) ? jT : null
      }))]
    }
    const ZT = "-10000px";
    class LT {
      constructor(II, RI, sI, WI) {
        this.facet = RI, this.createTooltipView = sI, this.removeTooltipView = WI, this.input = II.state.facet(RI), this.tooltips = this.input.filter((II => II));
        let QI = null;
        this.tooltipViews = this.tooltips.map((II => QI = sI(II, QI)))
      }
      update(II, RI) {
        var sI;
        let WI = II.state.facet(this.facet),
          QI = WI.filter((II => II));
        if (WI === this.input) {
          for (let RI of this.tooltipViews) RI.update && RI.update(II);
          return !1
        }
        let TI = [],
          eI = RI ? [] : null;
        for (let gI = 0; gI < QI.length; gI++) {
          let sI = QI[gI],
            WI = -1;
          if (sI) {
            for (let II = 0; II < this.tooltips.length; II++) {
              let RI = this.tooltips[II];
              RI && RI.create == sI.create && (WI = II)
            }
            if (WI < 0) TI[gI] = this.createTooltipView(sI, gI ? TI[gI - 1] : null), eI && (eI[gI] = !!sI.above);
            else {
              let sI = TI[gI] = this.tooltipViews[WI];
              eI && (eI[gI] = RI[WI]), sI.update && sI.update(II)
            }
          }
        }
        for (let gI of this.tooltipViews) TI.indexOf(gI) < 0 && (this.removeTooltipView(gI), null === (sI = gI.destroy) || void 0 === sI || sI.call(gI));
        return RI && (eI.forEach(((II, sI) => RI[sI] = II)), RI.length = eI.length), this.input = WI, this.tooltips = QI, this.tooltipViews = TI, !0
      }
    }

    function CT(II) {
      let RI = II.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: RI.clientHeight,
        right: RI.clientWidth
      }
    }
    const FT = WI.m.define({
        combine: II => {
          var RI, sI, WI;
          return {
            position: HI.ios ? "absolute" : (null === (RI = II.find((II => II.position))) || void 0 === RI ? void 0 : RI.position) || "fixed",
            parent: (null === (sI = II.find((II => II.parent))) || void 0 === sI ? void 0 : sI.parent) || null,
            tooltipSpace: (null === (WI = II.find((II => II.tooltipSpace))) || void 0 === WI ? void 0 : WI.tooltipSpace) || CT
          }
        }
      }),
      iT = new WeakMap,
      mT = oR.fromClass(class {
        constructor(II) {
          this.view = II, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let RI = II.state.facet(FT);
          this.position = RI.position, this.parent = RI.parent, this.classes = II.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new LT(II, tT, ((II, RI) => this.createTooltip(II, RI)), (II => {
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
          let RI = this.manager.update(II, this.above);
          RI && this.observeIntersection();
          let sI = RI || II.geometryChanged,
            WI = II.state.facet(FT);
          if (WI.position != this.position && !this.madeAbsolute) {
            this.position = WI.position;
            for (let II of this.manager.tooltipViews) II.dom.style.position = this.position;
            sI = !0
          }
          if (WI.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = WI.parent, this.createContainer();
            for (let II of this.manager.tooltipViews) this.container.appendChild(II.dom);
            sI = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          sI && this.maybeMeasure()
        }
        createTooltip(II, RI) {
          let sI = II.create(this.view),
            WI = RI ? RI.dom : null;
          if (sI.dom.classList.add("cm-tooltip"), II.arrow && !sI.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let II = document.createElement("div");
            II.className = "cm-tooltip-arrow", sI.dom.appendChild(II)
          }
          return sI.dom.style.position = this.position, sI.dom.style.top = ZT, sI.dom.style.left = "0px", this.container.insertBefore(sI.dom, WI), sI.mount && sI.mount(this.view), this.resizeObserver && this.resizeObserver.observe(sI.dom), sI
        }
        destroy() {
          var II, RI, sI;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let WI of this.manager.tooltipViews) WI.dom.remove(), null === (II = WI.destroy) || void 0 === II || II.call(WI);
          this.parent && this.container.remove(), null === (RI = this.resizeObserver) || void 0 === RI || RI.disconnect(), null === (sI = this.intersectionObserver) || void 0 === sI || sI.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let II = 1,
            RI = 1,
            sI = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: II
            } = this.manager.tooltipViews[0];
            if (HI.safari) {
              let RI = II.getBoundingClientRect();
              sI = Math.abs(RI.top + 1e4) > 1 || Math.abs(RI.left) > 1
            } else sI = !!II.offsetParent && II.offsetParent != this.container.ownerDocument.body
          }
          if (sI || "absolute" == this.position)
            if (this.parent) {
              let sI = this.parent.getBoundingClientRect();
              sI.width && sI.height && (II = sI.width / this.parent.offsetWidth, RI = sI.height / this.parent.offsetHeight)
            } else({
              scaleX: II,
              scaleY: RI
            } = this.view.viewState);
          let WI = this.view.scrollDOM.getBoundingClientRect(),
            QI = gs(this.view);
          return {
            visible: {
              left: WI.left + QI.left,
              top: WI.top + QI.top,
              right: WI.right - QI.right,
              bottom: WI.bottom - QI.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((II, RI) => {
              let sI = this.manager.tooltipViews[RI];
              return sI.getCoords ? sI.getCoords(II.pos) : this.view.coordsAtPos(II.pos)
            })),
            size: this.manager.tooltipViews.map((II => {
              let {
                dom: RI
              } = II;
              return RI.getBoundingClientRect()
            })),
            space: this.view.state.facet(FT).tooltipSpace(this.view),
            scaleX: II,
            scaleY: RI,
            makeAbsolute: sI
          }
        }
        writeMeasure(II) {
          var RI;
          if (II.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let II of this.manager.tooltipViews) II.dom.style.position = "absolute"
          }
          let {
            visible: sI,
            space: WI,
            scaleX: QI,
            scaleY: TI
          } = II, eI = [];
          for (let gI = 0; gI < this.manager.tooltips.length; gI++) {
            let MI = this.manager.tooltips[gI],
              OI = this.manager.tooltipViews[gI],
              {
                dom: lI
              } = OI,
              AI = II.pos[gI],
              cI = II.size[gI];
            if (!AI || !1 !== MI.clip && (AI.bottom <= Math.max(sI.top, WI.top) || AI.top >= Math.min(sI.bottom, WI.bottom) || AI.right < Math.max(sI.left, WI.left) - .1 || AI.left > Math.min(sI.right, WI.right) + .1)) {
              lI.style.top = ZT;
              continue
            }
            let zI = MI.arrow ? OI.dom.querySelector(".cm-tooltip-arrow") : null,
              JI = zI ? 7 : 0,
              qI = cI.right - cI.left,
              XI = null !== (RI = iT.get(OI)) && void 0 !== RI ? RI : cI.bottom - cI.top,
              wI = OI.offset || BT,
              EI = this.view.textDirection == OR.LTR,
              kI = cI.width > WI.right - WI.left ? EI ? WI.left : WI.right - cI.width : EI ? Math.max(WI.left, Math.min(AI.left - (zI ? 14 : 0) + wI.x, WI.right - qI)) : Math.min(Math.max(WI.left, AI.left - qI + (zI ? 14 : 0) - wI.x), WI.right - qI),
              bI = this.above[gI];
            !MI.strictSide && (bI ? AI.top - XI - JI - wI.y < WI.top : AI.bottom + XI + JI + wI.y > WI.bottom) && bI == WI.bottom - AI.bottom > AI.top - WI.top && (bI = this.above[gI] = !bI);
            let xI = (bI ? AI.top - WI.top : WI.bottom - AI.bottom) - JI;
            if (xI < XI && !1 !== OI.resize) {
              if (xI < this.view.defaultLineHeight) {
                lI.style.top = ZT;
                continue
              }
              iT.set(OI, XI), lI.style.height = (XI = xI) / TI + "px"
            } else lI.style.height && (lI.style.height = "");
            let SI = bI ? AI.top - XI - JI - wI.y : AI.bottom + JI + wI.y,
              HI = kI + qI;
            if (!0 !== OI.overlap)
              for (let II of eI) II.left < HI && II.right > kI && II.top < SI + XI && II.bottom > SI && (SI = bI ? II.top - XI - 2 - JI : II.bottom + JI + 2);
            if ("absolute" == this.position ? (lI.style.top = (SI - II.parent.top) / TI + "px", VT(lI, (kI - II.parent.left) / QI)) : (lI.style.top = SI / TI + "px", VT(lI, kI / QI)), zI) {
              let II = AI.left + (EI ? wI.x : -wI.x) - (kI + 14 - 7);
              zI.style.left = II / QI + "px"
            }!0 !== OI.overlap && eI.push({
              left: kI,
              top: SI,
              right: HI,
              bottom: SI + XI
            }), lI.classList.toggle("cm-tooltip-above", bI), lI.classList.toggle("cm-tooltip-below", !bI), OI.positioned && OI.positioned(II.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let II of this.manager.tooltipViews) II.dom.style.top = ZT
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function VT(II, RI) {
      let sI = parseInt(II.style.left, 10);
      (isNaN(sI) || Math.abs(RI - sI) > 1) && (II.style.left = RI + "px")
    }
    const DT = rQ.baseTheme({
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
      BT = {
        x: 0,
        y: 0
      },
      tT = WI.m.define({
        enables: [mT, DT]
      }),
      fT = WI.m.define({
        combine: II => II.reduce(((II, RI) => II.concat(RI)), [])
      });
    class YT {
      static create(II) {
        return new YT(II)
      }
      constructor(II) {
        this.view = II, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new LT(II, fT, ((II, RI) => this.createHostedView(II, RI)), (II => II.dom.remove()))
      }
      createHostedView(II, RI) {
        let sI = II.create(this.view);
        return sI.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(sI.dom, RI ? RI.dom.nextSibling : this.dom.firstChild), this.mounted && sI.mount && sI.mount(this.view), sI
      }
      mount(II) {
        for (let RI of this.manager.tooltipViews) RI.mount && RI.mount(II);
        this.mounted = !0
      }
      positioned(II) {
        for (let RI of this.manager.tooltipViews) RI.positioned && RI.positioned(II)
      }
      update(II) {
        this.manager.update(II)
      }
      destroy() {
        var II;
        for (let RI of this.manager.tooltipViews) null === (II = RI.destroy) || void 0 === II || II.call(RI)
      }
      passProp(II) {
        let RI;
        for (let sI of this.manager.tooltipViews) {
          let WI = sI[II];
          if (void 0 !== WI)
            if (void 0 === RI) RI = WI;
            else if (RI !== WI) return
        }
        return RI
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
    const UT = tT.compute([fT], (II => {
      let RI = II.facet(fT);
      return 0 === RI.length ? null : {
        pos: Math.min(...RI.map((II => II.pos))),
        end: Math.max(...RI.map((II => {
          var RI;
          return null !== (RI = II.end) && void 0 !== RI ? RI : II.pos
        }))),
        create: YT.create,
        above: RI[0].above,
        arrow: RI.some((II => II.arrow))
      }
    }));
    class GT {
      constructor(II, RI, sI, WI, QI) {
        this.view = II, this.source = RI, this.field = sI, this.setHover = WI, this.hoverTime = QI, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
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
          lastMove: RI
        } = this, sI = II.docView.tile.nearest(RI.target);
        if (!sI) return;
        let WI, QI = 1;
        if (sI.isWidget()) WI = sI.posAtStart;
        else {
          if (WI = II.posAtCoords(RI), null == WI) return;
          let sI = II.coordsAtPos(WI);
          if (!sI || RI.y < sI.top || RI.y > sI.bottom || RI.x < sI.left - II.defaultCharacterWidth || RI.x > sI.right + II.defaultCharacterWidth) return;
          let TI = II.bidiSpans(II.state.doc.lineAt(WI)).find((II => II.from <= WI && II.to >= WI)),
            eI = TI && TI.dir == OR.RTL ? -1 : 1;
          QI = RI.x < sI.left ? -eI : eI
        }
        let TI = this.source(II, WI, QI);
        if (null === TI || void 0 === TI ? void 0 : TI.then) {
          let RI = this.pending = {
            pos: WI
          };
          TI.then((sI => {
            this.pending == RI && (this.pending = null, !sI || Array.isArray(sI) && !sI.length || II.dispatch({
              effects: this.setHover.of(Array.isArray(sI) ? sI : [sI])
            }))
          }), (RI => GR(II.state, RI, "hover tooltip")))
        } else !TI || Array.isArray(TI) && !TI.length || II.dispatch({
          effects: this.setHover.of(Array.isArray(TI) ? TI : [TI])
        })
      }
      get tooltip() {
        let II = this.view.plugin(mT),
          RI = II ? II.manager.tooltips.findIndex((II => II.create == YT.create)) : -1;
        return RI > -1 ? II.manager.tooltipViews[RI] : null
      }
      mousemove(II) {
        var RI, sI;
        this.lastMove = {
          x: II.clientX,
          y: II.clientY,
          target: II.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: WI,
          tooltip: QI
        } = this;
        if (WI.length && QI && ! function(II, RI) {
            let sI, {
              left: WI,
              right: QI,
              top: TI,
              bottom: eI
            } = II.getBoundingClientRect();
            if (sI = II.querySelector(".cm-tooltip-arrow")) {
              let II = sI.getBoundingClientRect();
              TI = Math.min(II.top, TI), eI = Math.max(II.bottom, eI)
            }
            return RI.clientX >= WI - uT && RI.clientX <= QI + uT && RI.clientY >= TI - uT && RI.clientY <= eI + uT
          }(QI.dom, II) || this.pending) {
          let {
            pos: QI
          } = WI[0] || this.pending, TI = null !== (sI = null === (RI = WI[0]) || void 0 === RI ? void 0 : RI.end) && void 0 !== sI ? sI : QI;
          (QI == TI ? this.view.posAtCoords(this.lastMove) == QI : function(II, RI, sI, WI, QI) {
            let TI = II.scrollDOM.getBoundingClientRect(),
              eI = II.documentTop + II.documentPadding.top + II.contentHeight;
            if (TI.left > WI || TI.right < WI || TI.top > QI || Math.min(TI.bottom, eI) < QI) return !1;
            let gI = II.posAtCoords({
              x: WI,
              y: QI
            }, !1);
            return gI >= RI && gI <= sI
          }(this.view, QI, TI, II.clientX, II.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(II) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: RI
        } = this;
        if (RI.length) {
          let {
            tooltip: RI
          } = this;
          RI && RI.dom.contains(II.relatedTarget) ? this.watchTooltipLeave(RI.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(II) {
        let RI = sI => {
          II.removeEventListener("mouseleave", RI), this.active.length && !this.view.dom.contains(sI.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        II.addEventListener("mouseleave", RI)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const uT = 4;

    function NT(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        sI = WI.y.define(),
        QI = WI.A.define({
          create: () => [],
          update(II, QI) {
            if (II.length && (RI.hideOnChange && (QI.docChanged || QI.selection) ? II = [] : RI.hideOn && (II = II.filter((II => !RI.hideOn(QI, II)))), QI.docChanged)) {
              let RI = [];
              for (let sI of II) {
                let II = QI.changes.mapPos(sI.pos, -1, WI.p.TrackDel);
                if (null != II) {
                  let WI = Object.assign(Object.create(null), sI);
                  WI.pos = II, null != WI.end && (WI.end = QI.changes.mapPos(WI.end)), RI.push(WI)
                }
              }
              II = RI
            }
            for (let RI of QI.effects) RI.is(sI) && (II = RI.value), RI.is(oT) && (II = []);
            return II
          },
          provide: II => fT.from(II)
        });
      return {
        active: QI,
        extension: [QI, oR.define((WI => new GT(WI, II, QI, sI, RI.hoverTime || 300))), UT]
      }
    }

    function aT(II, RI) {
      let sI = II.plugin(mT);
      if (!sI) return null;
      let WI = sI.manager.tooltips.indexOf(RI);
      return WI < 0 ? null : sI.manager.tooltipViews[WI]
    }
    const oT = WI.y.define();
    const PT = WI.m.define({
      combine(II) {
        let RI, sI;
        for (let WI of II) RI = RI || WI.topContainer, sI = sI || WI.bottomContainer;
        return {
          topContainer: RI,
          bottomContainer: sI
        }
      }
    });

    function yT(II, RI) {
      let sI = II.plugin(hT),
        WI = sI ? sI.specs.indexOf(RI) : -1;
      return WI > -1 ? sI.panels[WI] : null
    }
    const hT = oR.fromClass(class {
      constructor(II) {
        this.input = II.state.facet(se), this.specs = this.input.filter((II => II)), this.panels = this.specs.map((RI => RI(II)));
        let RI = II.state.facet(PT);
        this.top = new Ie(II, !0, RI.topContainer), this.bottom = new Ie(II, !1, RI.bottomContainer), this.top.sync(this.panels.filter((II => II.top))), this.bottom.sync(this.panels.filter((II => !II.top)));
        for (let sI of this.panels) sI.dom.classList.add("cm-panel"), sI.mount && sI.mount()
      }
      update(II) {
        let RI = II.state.facet(PT);
        this.top.container != RI.topContainer && (this.top.sync([]), this.top = new Ie(II.view, !0, RI.topContainer)), this.bottom.container != RI.bottomContainer && (this.bottom.sync([]), this.bottom = new Ie(II.view, !1, RI.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let sI = II.state.facet(se);
        if (sI != this.input) {
          let RI = sI.filter((II => II)),
            WI = [],
            QI = [],
            TI = [],
            eI = [];
          for (let sI of RI) {
            let RI, gI = this.specs.indexOf(sI);
            gI < 0 ? (RI = sI(II.view), eI.push(RI)) : (RI = this.panels[gI], RI.update && RI.update(II)), WI.push(RI), (RI.top ? QI : TI).push(RI)
          }
          this.specs = RI, this.panels = WI, this.top.sync(QI), this.bottom.sync(TI);
          for (let II of eI) II.dom.classList.add("cm-panel"), II.mount && II.mount()
        } else
          for (let WI of this.panels) WI.update && WI.update(II)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: II => rQ.scrollMargins.of((RI => {
        let sI = RI.plugin(II);
        return sI && {
          top: sI.top.scrollMargin(),
          bottom: sI.bottom.scrollMargin()
        }
      }))
    });
    class Ie {
      constructor(II, RI, sI) {
        this.view = II, this.top = RI, this.container = sI, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(II) {
        for (let RI of this.panels) RI.destroy && II.indexOf(RI) < 0 && RI.destroy();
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
        for (let RI of this.panels)
          if (RI.dom.parentNode == this.dom) {
            for (; II != RI.dom;) II = Re(II);
            II = II.nextSibling
          } else this.dom.insertBefore(RI.dom, II);
        for (; II;) II = Re(II)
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

    function Re(II) {
      let RI = II.nextSibling;
      return II.remove(), RI
    }
    const se = WI.m.define({
      enables: hT
    });

    function We(II, RI) {
      let sI, QI = new Promise((II => sI = II)),
        TI = II => function(II, RI, sI) {
          let WI = RI.content ? RI.content(II, (() => eI(null))) : null;
          if (!WI) {
            if (WI = (0, AI.e)("form"), RI.input) {
              let II = (0, AI.e)("input", RI.input);
              /^(text|password|number|email|tel|url)$/.test(II.type) && II.classList.add("cm-textfield"), II.name || (II.name = "input"), WI.appendChild((0, AI.e)("label", (RI.label || "") + ": ", II))
            } else WI.appendChild(document.createTextNode(RI.label || ""));
            WI.appendChild(document.createTextNode(" ")), WI.appendChild((0, AI.e)("button", {
              class: "cm-button",
              type: "submit"
            }, RI.submitLabel || "OK"))
          }
          let QI = "FORM" == WI.nodeName ? [WI] : WI.querySelectorAll("form");
          for (let gI = 0; gI < QI.length; gI++) {
            let II = QI[gI];
            II.addEventListener("keydown", (RI => {
              27 == RI.keyCode ? (RI.preventDefault(), eI(null)) : 13 == RI.keyCode && (RI.preventDefault(), eI(II))
            })), II.addEventListener("submit", (RI => {
              RI.preventDefault(), eI(II)
            }))
          }
          let TI = (0, AI.e)("div", WI, (0, AI.e)("button", {
            onclick: () => eI(null),
            "aria-label": II.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          RI.class && (TI.className = RI.class);

          function eI(RI) {
            TI.contains(TI.ownerDocument.activeElement) && II.focus(), sI(RI)
          }
          return TI.classList.add("cm-dialog"), {
            dom: TI,
            top: RI.top,
            mount: () => {
              if (RI.focus) {
                let II;
                II = "string" == typeof RI.focus ? WI.querySelector(RI.focus) : WI.querySelector("input") || WI.querySelector("button"), II && "select" in II ? II.select() : II && "focus" in II && II.focus()
              }
            }
          }
        }(II, RI, sI);
      II.state.field(Qe, !1) ? II.dispatch({
        effects: Te.of(TI)
      }) : II.dispatch({
        effects: WI.y.appendConfig.of(Qe.init((() => [TI])))
      });
      let eI = ee.of(TI);
      return {
        close: eI,
        result: QI.then((RI => ((II.win.queueMicrotask || (RI => II.win.setTimeout(RI, 10)))((() => {
          II.state.field(Qe).indexOf(TI) > -1 && II.dispatch({
            effects: eI
          })
        })), RI)))
      }
    }
    const Qe = WI.A.define({
        create: () => [],
        update(II, RI) {
          for (let sI of RI.effects) sI.is(Te) ? II = [sI.value].concat(II) : sI.is(ee) && (II = II.filter((II => II != sI.value)));
          return II
        },
        provide: II => se.computeN([II], (RI => RI.field(II)))
      }),
      Te = WI.y.define(),
      ee = WI.y.define();
    class ge extends WI.x {
      compare(II) {
        return this == II || this.constructor == II.constructor && this.eq(II)
      }
      eq(II) {
        return !1
      }
      destroy(II) {}
    }
    ge.prototype.elementClass = "", ge.prototype.toDOM = void 0, ge.prototype.mapMode = WI.p.TrackBefore, ge.prototype.startSide = ge.prototype.endSide = -1, ge.prototype.point = !0;
    const Me = WI.m.define(),
      Oe = WI.m.define(),
      le = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => WI.v.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      Ae = WI.m.define();

    function ce(II) {
      return [Je(), Ae.of({
        ...le,
        ...II
      })]
    }
    const ze = WI.m.define({
      combine: II => II.some((II => II))
    });

    function Je(II) {
      let RI = [qe];
      return II && !1 === II.fixed && RI.push(ze.of(!0)), RI
    }
    const qe = oR.fromClass(class {
      constructor(II) {
        this.view = II, this.domAfter = null, this.prevViewport = II.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = II.state.facet(Ae).map((RI => new ke(II, RI))), this.fixed = !II.state.facet(ze);
        for (let RI of this.gutters) "after" == RI.config.side ? this.getDOMAfter().appendChild(RI.dom) : this.dom.appendChild(RI.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), II.scrollDOM.insertBefore(this.dom, II.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(II) {
        if (this.updateGutters(II)) {
          let RI = this.prevViewport,
            sI = II.view.viewport,
            WI = Math.min(RI.to, sI.to) - Math.max(RI.from, sI.from);
          this.syncGutters(WI < .8 * (sI.to - sI.from))
        }
        if (II.geometryChanged) {
          let II = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = II, this.domAfter && (this.domAfter.style.minHeight = II)
        }
        this.view.state.facet(ze) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = II.view.viewport
      }
      syncGutters(II) {
        let RI = this.dom.nextSibling;
        II && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let sI = WI.v.iter(this.view.state.facet(Me), this.view.viewport.from),
          QI = [],
          TI = this.gutters.map((II => new Ee(II, this.view.viewport, -this.view.documentPadding.top)));
        for (let WI of this.view.viewportLineBlocks)
          if (QI.length && (QI = []), Array.isArray(WI.type)) {
            let II = !0;
            for (let RI of WI.type)
              if (RI.type == nI.Text && II) {
                we(sI, QI, RI.from);
                for (let II of TI) II.line(this.view, RI, QI);
                II = !1
              } else if (RI.widget)
              for (let II of TI) II.widget(this.view, RI)
          } else if (WI.type == nI.Text) {
          we(sI, QI, WI.from);
          for (let II of TI) II.line(this.view, WI, QI)
        } else if (WI.widget)
          for (let II of TI) II.widget(this.view, WI);
        for (let WI of TI) WI.finish();
        II && (this.view.scrollDOM.insertBefore(this.dom, RI), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(II) {
        let RI = II.startState.facet(Ae),
          sI = II.state.facet(Ae),
          QI = II.docChanged || II.heightChanged || II.viewportChanged || !WI.v.eq(II.startState.facet(Me), II.state.facet(Me), II.view.viewport.from, II.view.viewport.to);
        if (RI == sI)
          for (let WI of this.gutters) WI.update(II) && (QI = !0);
        else {
          QI = !0;
          let WI = [];
          for (let QI of sI) {
            let sI = RI.indexOf(QI);
            sI < 0 ? WI.push(new ke(this.view, QI)) : (this.gutters[sI].update(II), WI.push(this.gutters[sI]))
          }
          for (let II of this.gutters) II.dom.remove(), WI.indexOf(II) < 0 && II.destroy();
          for (let II of WI) "after" == II.config.side ? this.getDOMAfter().appendChild(II.dom) : this.dom.appendChild(II.dom);
          this.gutters = WI
        }
        return QI
      }
      destroy() {
        for (let II of this.gutters) II.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: II => rQ.scrollMargins.of((RI => {
        let sI = RI.plugin(II);
        if (!sI || 0 == sI.gutters.length || !sI.fixed) return null;
        let WI = sI.dom.offsetWidth * RI.scaleX,
          QI = sI.domAfter ? sI.domAfter.offsetWidth * RI.scaleX : 0;
        return RI.textDirection == OR.LTR ? {
          left: WI,
          right: QI
        } : {
          right: WI,
          left: QI
        }
      }))
    });

    function Xe(II) {
      return Array.isArray(II) ? II : [II]
    }

    function we(II, RI, sI) {
      for (; II.value && II.from <= sI;) II.from == sI && RI.push(II.value), II.next()
    }
    class Ee {
      constructor(II, RI, sI) {
        this.gutter = II, this.height = sI, this.i = 0, this.cursor = WI.v.iter(II.markers, RI.from)
      }
      addElement(II, RI, sI) {
        let {
          gutter: WI
        } = this, QI = (RI.top - this.height) / II.scaleY, TI = RI.height / II.scaleY;
        if (this.i == WI.elements.length) {
          let RI = new be(II, TI, QI, sI);
          WI.elements.push(RI), WI.dom.appendChild(RI.dom)
        } else WI.elements[this.i].update(II, TI, QI, sI);
        this.height = RI.bottom, this.i++
      }
      line(II, RI, sI) {
        let WI = [];
        we(this.cursor, WI, RI.from), sI.length && (WI = WI.concat(sI));
        let QI = this.gutter.config.lineMarker(II, RI, WI);
        QI && WI.unshift(QI);
        let TI = this.gutter;
        (0 != WI.length || TI.config.renderEmptyElements) && this.addElement(II, RI, WI)
      }
      widget(II, RI) {
        let sI = this.gutter.config.widgetMarker(II, RI.widget, RI),
          WI = sI ? [sI] : null;
        for (let QI of II.state.facet(Oe)) {
          let sI = QI(II, RI.widget, RI);
          sI && (WI || (WI = [])).push(sI)
        }
        WI && this.addElement(II, RI, WI)
      }
      finish() {
        let II = this.gutter;
        for (; II.elements.length > this.i;) {
          let RI = II.elements.pop();
          II.dom.removeChild(RI.dom), RI.destroy()
        }
      }
    }
    class ke {
      constructor(II, RI) {
        this.view = II, this.config = RI, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let sI in RI.domEventHandlers) this.dom.addEventListener(sI, (WI => {
          let QI, TI = WI.target;
          if (TI != this.dom && this.dom.contains(TI)) {
            for (; TI.parentNode != this.dom;) TI = TI.parentNode;
            let II = TI.getBoundingClientRect();
            QI = (II.top + II.bottom) / 2
          } else QI = WI.clientY;
          let eI = II.lineBlockAtHeight(QI - II.documentTop);
          RI.domEventHandlers[sI](II, eI, WI) && WI.preventDefault()
        }));
        this.markers = Xe(RI.markers(II)), RI.initialSpacer && (this.spacer = new be(II, 0, 0, [RI.initialSpacer(II)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(II) {
        let RI = this.markers;
        if (this.markers = Xe(this.config.markers(II.view)), this.spacer && this.config.updateSpacer) {
          let RI = this.config.updateSpacer(this.spacer.markers[0], II);
          RI != this.spacer.markers[0] && this.spacer.update(II.view, 0, 0, [RI])
        }
        let sI = II.view.viewport;
        return !WI.v.eq(this.markers, RI, sI.from, sI.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(II)
      }
      destroy() {
        for (let II of this.elements) II.destroy()
      }
    }
    class be {
      constructor(II, RI, sI, WI) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(II, RI, sI, WI)
      }
      update(II, RI, sI, WI) {
        this.height != RI && (this.height = RI, this.dom.style.height = RI + "px"), this.above != sI && (this.dom.style.marginTop = (this.above = sI) ? sI + "px" : ""),
          function(II, RI) {
            if (II.length != RI.length) return !1;
            for (let sI = 0; sI < II.length; sI++)
              if (!II[sI].compare(RI[sI])) return !1;
            return !0
          }(this.markers, WI) || this.setMarkers(II, WI)
      }
      setMarkers(II, RI) {
        let sI = "cm-gutterElement",
          WI = this.dom.firstChild;
        for (let QI = 0, TI = 0;;) {
          let eI = TI,
            gI = QI < RI.length ? RI[QI++] : null,
            MI = !1;
          if (gI) {
            let II = gI.elementClass;
            II && (sI += " " + II);
            for (let RI = TI; RI < this.markers.length; RI++)
              if (this.markers[RI].compare(gI)) {
                eI = RI, MI = !0;
                break
              }
          } else eI = this.markers.length;
          for (; TI < eI;) {
            let II = this.markers[TI++];
            if (II.toDOM) {
              II.destroy(WI);
              let RI = WI.nextSibling;
              WI.remove(), WI = RI
            }
          }
          if (!gI) break;
          gI.toDOM && (MI ? WI = WI.nextSibling : this.dom.insertBefore(gI.toDOM(II), WI)), MI && TI++
        }
        this.dom.className = sI, this.markers = RI
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const xe = WI.m.define(),
      Se = WI.m.define(),
      He = WI.m.define({
        combine: II => (0, WI.S)(II, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(II, RI) {
            let sI = Object.assign({}, II);
            for (let WI in RI) {
              let II = sI[WI],
                QI = RI[WI];
              sI[WI] = II ? (RI, sI, WI) => II(RI, sI, WI) || QI(RI, sI, WI) : QI
            }
            return sI
          }
        })
      });
    class pe extends ge {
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

    function ve(II, RI) {
      return II.state.facet(He).formatNumber(RI, II.state)
    }
    const Ke = Ae.compute([He], (II => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: II => II.state.facet(xe),
      lineMarker: (II, RI, sI) => sI.some((II => II.toDOM)) ? null : new pe(ve(II, II.state.doc.lineAt(RI.from).number)),
      widgetMarker: (II, RI, sI) => {
        for (let WI of II.state.facet(Se)) {
          let QI = WI(II, RI, sI);
          if (QI) return QI
        }
        return null
      },
      lineMarkerChange: II => II.startState.facet(He) != II.state.facet(He),
      initialSpacer: II => new pe(ve(II, de(II.state.doc.lines))),
      updateSpacer(II, RI) {
        let sI = ve(RI.view, de(RI.view.state.doc.lines));
        return sI == II.number ? II : new pe(sI)
      },
      domEventHandlers: II.facet(He).domEventHandlers,
      side: "before"
    })));

    function re() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [He.of(II), Je(), Ke]
    }

    function de(II) {
      let RI = 9;
      for (; RI < II;) RI = 10 * RI + 9;
      return RI
    }
    const je = new class extends ge {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      ne = Me.compute(["selection"], (II => {
        let RI = [],
          sI = -1;
        for (let WI of II.selection.AX) {
          let QI = II.doc.lineAt(WI.head).from;
          QI > sI && (sI = QI, RI.push(je.range(QI)))
        }
        return WI.v.of(RI)
      }));

    function Ze() {
      return ne
    }
  },
  56082: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      d: () => zI,
      g: () => eI,
      j: () => lI,
      m: () => OI,
      p: () => LI,
      t: () => FI,
      v: () => CI,
      y: () => JI
    });
    const WI = 1024;
    let QI = 0;
    class TI {
      constructor(II, RI) {
        this.from = II, this.to = RI
      }
    }
    class eI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = QI++, this.perNode = !!II.perNode, this.deserialize = II.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = II.combine || null
      }
      add(II) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof II && (II = OI.match(II)), RI => {
          let sI = II(RI);
          return void 0 === sI ? null : [this, sI]
        }
      }
    }
    eI.closedBy = new eI({
      deserialize: II => II.split(" ")
    }), eI.openedBy = new eI({
      deserialize: II => II.split(" ")
    }), eI.group = new eI({
      deserialize: II => II.split(" ")
    }), eI.isolate = new eI({
      deserialize: II => {
        if (II && "rtl" != II && "ltr" != II && "auto" != II) throw new RangeError("Invalid value for isolate: " + II);
        return II || "auto"
      }
    }), eI.contextHash = new eI({
      perNode: !0
    }), eI.lookAhead = new eI({
      perNode: !0
    }), eI.mounted = new eI({
      perNode: !0
    });
    class gI {
      constructor(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = II, this.overlay = RI, this.parser = sI, this.bracketed = WI
      }
      static get(II) {
        return II && II.props && II.props[eI.mounted.id]
      }
    }
    const MI = Object.create(null);
    class OI {
      constructor(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = II, this.props = RI, this.id = sI, this.flags = WI
      }
      static define(II) {
        let RI = II.props && II.props.length ? Object.create(null) : MI,
          sI = (II.top ? 1 : 0) | (II.skipped ? 2 : 0) | (II.error ? 4 : 0) | (null == II.name ? 8 : 0),
          WI = new OI(II.name || "", RI, II.id, sI);
        if (II.props)
          for (let QI of II.props)
            if (Array.isArray(QI) || (QI = QI(WI)), QI) {
              if (QI[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              RI[QI[0].id] = QI[1]
            } return WI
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
          let RI = this.prop(eI.group);
          return !!RI && RI.indexOf(II) > -1
        }
        return this.id == II
      }
      static match(II) {
        let RI = Object.create(null);
        for (let sI in II)
          for (let WI of sI.split(" ")) RI[WI] = II[sI];
        return II => {
          for (let sI = II.prop(eI.group), WI = -1; WI < (sI ? sI.length : 0); WI++) {
            let QI = RI[WI < 0 ? II.name : sI[WI]];
            if (QI) return QI
          }
        }
      }
    }
    OI.none = new OI("", Object.create(null), 0, 8);
    class lI {
      constructor(II) {
        this.types = II;
        for (let RI = 0; RI < II.length; RI++)
          if (II[RI].id != RI) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let II = [];
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        for (let QI of this.types) {
          let RI = null;
          for (let II of sI) {
            let sI = II(QI);
            if (sI) {
              RI || (RI = Object.assign({}, QI.props));
              let II = sI[1],
                WI = sI[0];
              WI.combine && WI.id in RI && (II = WI.combine(RI[WI.id], II)), RI[WI.id] = II
            }
          }
          II.push(RI ? new OI(QI.name, RI, QI.id, QI.flags) : QI)
        }
        return new lI(II)
      }
    }
    const AI = new WeakMap,
      cI = new WeakMap;
    var zI;
    ! function(II) {
      II[II.ExcludeBuffers = 1] = "ExcludeBuffers", II[II.IncludeAnonymous = 2] = "IncludeAnonymous", II[II.IgnoreMounts = 4] = "IgnoreMounts", II[II.IgnoreOverlays = 8] = "IgnoreOverlays", II[II.EnterBracketed = 16] = "EnterBracketed"
    }(zI || (zI = {}));
    class JI {
      constructor(II, RI, sI, WI, QI) {
        if (this.type = II, this.children = RI, this.positions = sI, this.length = WI, this.props = null, QI && QI.length) {
          this.props = Object.create(null);
          for (let [II, RI] of QI) this.props["number" == typeof II ? II : II.id] = RI
        }
      }
      toString() {
        let II = gI.get(this);
        if (II && !II.overlay) return II.tree.toString();
        let RI = "";
        for (let sI of this.children) {
          let II = sI.toString();
          II && (RI && (RI += ","), RI += II)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (RI.length ? "(" + RI + ")" : "") : RI
      }
      cursor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new rI(this.topNode, II)
      }
      cursorAt(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = AI.get(this) || this.topNode,
          WI = new rI(sI);
        return WI.moveTo(II, RI), AI.set(this, WI._tree), WI
      }
      get topNode() {
        return new bI(this, 0, 0, null)
      }
      resolve(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = EI(AI.get(this) || this.topNode, II, RI, !1);
        return AI.set(this, sI), sI
      }
      resolveInner(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = EI(cI.get(this) || this.topNode, II, RI, !0);
        return cI.set(this, sI), sI
      }
      resolveStack(II) {
        return function(II, RI, sI) {
          let WI = II.resolveInner(RI, sI),
            QI = null;
          for (let TI = WI instanceof bI ? WI : WI.context.parent; TI; TI = TI.parent)
            if (TI.index < 0) {
              let II = TI.parent;
              (QI || (QI = [WI])).push(II.resolve(RI, sI)), TI = II
            } else {
              let II = gI.get(TI.tree);
              if (II && II.overlay && II.overlay[0].from <= RI && II.overlay[II.overlay.length - 1].to >= RI) {
                let eI = new bI(II.tree, II.overlay[0].from + TI.from, -1, TI);
                (QI || (QI = [WI])).push(EI(eI, RI, sI, !1))
              }
            } return QI ? vI(QI) : WI
        }(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(II) {
        let {
          enter: RI,
          leave: sI,
          from: WI = 0,
          to: QI = this.length
        } = II, TI = II.mode || 0, eI = (TI & zI.IncludeAnonymous) > 0;
        for (let gI = this.cursor(TI | zI.IncludeAnonymous);;) {
          let II = !1;
          if (gI.from <= QI && gI.to >= WI && (!eI && gI.type.isAnonymous || !1 !== RI(gI))) {
            if (gI.firstChild()) continue;
            II = !0
          }
          for (; II && sI && (eI || !gI.type.isAnonymous) && sI(gI), !gI.nextSibling();) {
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
          for (let RI in this.props) II.push([+RI, this.props[RI]]);
        return II
      }
      balance() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : ZI(OI.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((II, RI, sI) => new JI(this.type, II, RI, sI, this.propValues)), II.makeTree || ((II, RI, sI) => new JI(OI.none, II, RI, sI)))
      }
      static build(II) {
        return function(II) {
          var RI;
          let {
            buffer: sI,
            nodeSet: QI,
            maxBufferLength: TI = WI,
            reused: gI = [],
            minRepeatType: MI = QI.types.length
          } = II, OI = Array.isArray(sI) ? new qI(sI, sI.length) : sI, lI = QI.types, AI = 0, cI = 0;

          function zI(II, RI, sI, WI, eI, JI) {
            let {
              id: qI,
              start: HI,
              end: pI,
              size: vI
            } = OI, KI = cI, rI = AI;
            if (vI < 0) {
              if (OI.next(), -1 == vI) {
                let RI = gI[qI];
                return sI.push(RI), void WI.push(HI - II)
              }
              if (-3 == vI) return void(AI = qI);
              if (-4 == vI) return void(cI = qI);
              throw new RangeError(`Unrecognized record size: ${vI}`)
            }
            let dI, jI, nI = lI[qI],
              LI = HI - II;
            if (pI - HI <= TI && (jI = xI(OI.pos - RI, eI))) {
              let RI = new Uint16Array(jI.size - jI.skip),
                sI = OI.pos - jI.size,
                WI = RI.length;
              for (; OI.pos > sI;) WI = SI(jI.start, RI, WI);
              dI = new XI(RI, pI - jI.start, QI), LI = jI.start - II
            } else {
              let II = OI.pos - vI;
              OI.next();
              let RI = [],
                sI = [],
                WI = qI >= MI ? qI : -1,
                QI = 0,
                eI = pI;
              for (; OI.pos > II;) WI >= 0 && OI.id == WI && OI.size >= 0 ? (OI.end <= eI - TI && (kI(RI, sI, HI, QI, OI.end, eI, WI, KI, rI), QI = RI.length, eI = OI.end), OI.next()) : JI > 2500 ? wI(HI, II, RI, sI) : zI(HI, II, RI, sI, WI, JI + 1);
              if (WI >= 0 && QI > 0 && QI < RI.length && kI(RI, sI, HI, QI, HI, eI, WI, KI, rI), RI.reverse(), sI.reverse(), WI > -1 && QI > 0) {
                let II = EI(nI, rI);
                dI = ZI(nI, RI, sI, 0, RI.length, 0, pI - HI, II, II)
              } else dI = bI(nI, RI, sI, pI - HI, KI - pI, rI)
            }
            sI.push(dI), WI.push(LI)
          }

          function wI(II, RI, sI, WI) {
            let eI = [],
              gI = 0,
              MI = -1;
            for (; OI.pos > RI;) {
              let {
                id: II,
                start: RI,
                end: sI,
                size: WI
              } = OI;
              if (WI > 4) OI.next();
              else {
                if (MI > -1 && RI < MI) break;
                MI < 0 && (MI = sI - TI), eI.push(II, RI, sI), gI++, OI.next()
              }
            }
            if (gI) {
              let RI = new Uint16Array(4 * gI),
                TI = eI[eI.length - 2];
              for (let II = eI.length - 3, sI = 0; II >= 0; II -= 3) RI[sI++] = eI[II], RI[sI++] = eI[II + 1] - TI, RI[sI++] = eI[II + 2] - TI, RI[sI++] = sI;
              sI.push(new XI(RI, eI[2] - TI, QI)), WI.push(TI - II)
            }
          }

          function EI(II, RI) {
            return (sI, WI, QI) => {
              let TI, gI, MI = 0,
                OI = sI.length - 1;
              if (OI >= 0 && (TI = sI[OI]) instanceof JI) {
                if (!OI && TI.type == II && TI.length == QI) return TI;
                (gI = TI.prop(eI.lookAhead)) && (MI = WI[OI] + TI.length + gI)
              }
              return bI(II, sI, WI, QI, MI, RI)
            }
          }

          function kI(II, RI, sI, WI, TI, eI, gI, MI, OI) {
            let lI = [],
              AI = [];
            for (; II.length > WI;) lI.push(II.pop()), AI.push(RI.pop() + sI - TI);
            II.push(bI(QI.types[gI], lI, AI, eI - TI, MI - eI, OI)), RI.push(TI - sI)
          }

          function bI(II, RI, sI, WI, QI, TI, gI) {
            if (TI) {
              let II = [eI.contextHash, TI];
              gI = gI ? [II].concat(gI) : [II]
            }
            if (QI > 25) {
              let II = [eI.lookAhead, QI];
              gI = gI ? [II].concat(gI) : [II]
            }
            return new JI(II, RI, sI, WI, gI)
          }

          function xI(II, RI) {
            let sI = OI.fork(),
              WI = 0,
              QI = 0,
              eI = 0,
              gI = sI.end - TI,
              lI = {
                size: 0,
                start: 0,
                skip: 0
              };
            II: for (let TI = sI.pos - II; sI.pos > TI;) {
              let II = sI.size;
              if (sI.id == RI && II >= 0) {
                lI.size = WI, lI.start = QI, lI.skip = eI, eI += 4, WI += 4, sI.next();
                continue
              }
              let OI = sI.pos - II;
              if (II < 0 || OI < TI || sI.start < gI) break;
              let AI = sI.id >= MI ? 4 : 0,
                cI = sI.start;
              for (sI.next(); sI.pos > OI;) {
                if (sI.size < 0) {
                  if (-3 != sI.size && -4 != sI.size) break II;
                  AI += 4
                } else sI.id >= MI && (AI += 4);
                sI.next()
              }
              QI = cI, WI += II, eI += AI
            }
            return (RI < 0 || WI == II) && (lI.size = WI, lI.start = QI, lI.skip = eI), lI.size > 4 ? lI : void 0
          }

          function SI(II, RI, sI) {
            let {
              id: WI,
              start: QI,
              end: TI,
              size: eI
            } = OI;
            if (OI.next(), eI >= 0 && WI < MI) {
              let gI = sI;
              if (eI > 4) {
                let WI = OI.pos - (eI - 4);
                for (; OI.pos > WI;) sI = SI(II, RI, sI)
              }
              RI[--sI] = gI, RI[--sI] = TI - II, RI[--sI] = QI - II, RI[--sI] = WI
            } else - 3 == eI ? AI = WI : -4 == eI && (cI = WI);
            return sI
          }
          let HI = [],
            pI = [];
          for (; OI.pos > 0;) zI(II.start || 0, II.bufferStart || 0, HI, pI, -1, 0);
          let vI = null !== (RI = II.length) && void 0 !== RI ? RI : HI.length ? pI[0] + HI[0].length : 0;
          return new JI(lI[II.topID], HI.reverse(), pI.reverse(), vI)
        }(II)
      }
    }
    JI.empty = new JI(OI.none, [], [], 0);
    class qI {
      constructor(II, RI) {
        this.buffer = II, this.index = RI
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
        return new qI(this.buffer, this.index)
      }
    }
    class XI {
      constructor(II, RI, sI) {
        this.buffer = II, this.length = RI, this.set = sI
      }
      get type() {
        return OI.none
      }
      toString() {
        let II = [];
        for (let RI = 0; RI < this.buffer.length;) II.push(this.childString(RI)), RI = this.buffer[RI + 3];
        return II.join(",")
      }
      childString(II) {
        let RI = this.buffer[II],
          sI = this.buffer[II + 3],
          WI = this.set.types[RI],
          QI = WI.name;
        if (/\W/.test(QI) && !WI.isError && (QI = JSON.stringify(QI)), sI == (II += 4)) return QI;
        let TI = [];
        for (; II < sI;) TI.push(this.childString(II)), II = this.buffer[II + 3];
        return QI + "(" + TI.join(",") + ")"
      }
      findChild(II, RI, sI, WI, QI) {
        let {
          buffer: TI
        } = this, eI = -1;
        for (let gI = II; gI != RI && !(wI(QI, WI, TI[gI + 1], TI[gI + 2]) && (eI = gI, sI > 0)); gI = TI[gI + 3]);
        return eI
      }
      slice(II, RI, sI) {
        let WI = this.buffer,
          QI = new Uint16Array(RI - II),
          TI = 0;
        for (let eI = II, gI = 0; eI < RI;) {
          QI[gI++] = WI[eI++], QI[gI++] = WI[eI++] - sI;
          let RI = QI[gI++] = WI[eI++] - sI;
          QI[gI++] = WI[eI++] - II, TI = Math.max(TI, RI)
        }
        return new XI(QI, TI, this.set)
      }
    }

    function wI(II, RI, sI, WI) {
      switch (II) {
        case -2:
          return sI < RI;
        case -1:
          return WI >= RI && sI < RI;
        case 0:
          return sI < RI && WI > RI;
        case 1:
          return sI <= RI && WI > RI;
        case 2:
          return WI > RI;
        case 4:
          return !0
      }
    }

    function EI(II, RI, sI, WI) {
      for (var QI; II.from == II.to || (sI < 1 ? II.from >= RI : II.from > RI) || (sI > -1 ? II.to <= RI : II.to < RI);) {
        let RI = !WI && II instanceof bI && II.index < 0 ? null : II.parent;
        if (!RI) return II;
        II = RI
      }
      let TI = WI ? 0 : zI.IgnoreOverlays;
      if (WI)
        for (let eI = II, gI = eI.parent; gI; eI = gI, gI = eI.parent) eI instanceof bI && eI.index < 0 && (null === (QI = gI.enter(RI, sI, TI)) || void 0 === QI ? void 0 : QI.from) != eI.from && (II = gI);
      for (;;) {
        let WI = II.enter(RI, sI, TI);
        if (!WI) return II;
        II = WI
      }
    }
    class kI {
      cursor() {
        return new rI(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(II) {
        let RI = xI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return RI.length ? RI[0] : null
      }
      getChildren(II) {
        return xI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(II) {
        return EI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(II) {
        return EI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(II) {
        return SI(this.parent, II)
      }
      enterUnfinishedNodesBefore(II) {
        let RI = this.childBefore(II),
          sI = this;
        for (; RI;) {
          let II = RI.lastChild;
          if (!II || II.to != RI.to) break;
          II.type.isError && II.from == II.to ? (sI = RI, RI = II.prevSibling) : RI = II
        }
        return sI
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class bI extends kI {
      constructor(II, RI, sI, WI) {
        super(), this._tree = II, this.from = RI, this.index = sI, this._parent = WI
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
      nextChild(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let TI = this;;) {
          for (let {
              children: eI,
              positions: MI
            } = TI._tree, OI = RI > 0 ? eI.length : -1; II != OI; II += RI) {
            let OI, lI = eI[II],
              AI = MI[II] + TI.from;
            if (QI & zI.EnterBracketed && lI instanceof JI && (OI = gI.get(lI)) && !OI.overlay && OI.bracketed && sI >= AI && sI <= AI + lI.length || wI(WI, sI, AI, AI + lI.length))
              if (lI instanceof XI) {
                if (QI & zI.ExcludeBuffers) continue;
                let eI = lI.findChild(0, lI.buffer.length, RI, sI - AI, WI);
                if (eI > -1) return new pI(new HI(TI, lI, II, AI), null, eI)
              } else if (QI & zI.IncludeAnonymous || !lI.type.isAnonymous || dI(lI)) {
              let eI;
              if (!(QI & zI.IgnoreMounts) && (eI = gI.get(lI)) && !eI.overlay) return new bI(eI.tree, AI, II, TI);
              let MI = new bI(lI, AI, II, TI);
              return QI & zI.IncludeAnonymous || !MI.type.isAnonymous ? MI : MI.nextChild(RI < 0 ? lI.children.length - 1 : 0, RI, sI, WI, QI)
            }
          }
          if (QI & zI.IncludeAnonymous || !TI.type.isAnonymous) return null;
          if (II = TI.index >= 0 ? TI.index + RI : RI < 0 ? -1 : TI._parent._tree.children.length, TI = TI._parent, !TI) return null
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
      enter(II, RI) {
        let sI, WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(WI & zI.IgnoreOverlays) && (sI = gI.get(this._tree)) && sI.overlay) {
          let QI = II - this.from,
            TI = WI & zI.EnterBracketed && sI.bracketed;
          for (let {
              from: II,
              to: WI
            }
            of sI.overlay)
            if ((RI > 0 || TI ? II <= QI : II < QI) && (RI < 0 || TI ? WI >= QI : WI > QI)) return new bI(sI.tree, sI.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, II, RI, WI)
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

    function xI(II, RI, sI, WI) {
      let QI = II.cursor(),
        TI = [];
      if (!QI.firstChild()) return TI;
      if (null != sI)
        for (let eI = !1; !eI;)
          if (eI = QI.type.is(sI), !QI.nextSibling()) return TI;
      for (;;) {
        if (null != WI && QI.type.is(WI)) return TI;
        if (QI.type.is(RI) && TI.push(QI.node), !QI.nextSibling()) return null == WI ? TI : []
      }
    }

    function SI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RI.length - 1;
      for (let WI = II; sI >= 0; WI = WI.parent) {
        if (!WI) return !1;
        if (!WI.type.isAnonymous) {
          if (RI[sI] && RI[sI] != WI.name) return !1;
          sI--
        }
      }
      return !0
    }
    class HI {
      constructor(II, RI, sI, WI) {
        this.parent = II, this.buffer = RI, this.index = sI, this.start = WI
      }
    }
    class pI extends kI {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(II, RI, sI) {
        super(), this.context = II, this._parent = RI, this.index = sI, this.type = II.buffer.set.types[II.buffer.buffer[sI]]
      }
      child(II, RI, sI) {
        let {
          buffer: WI
        } = this.context, QI = WI.findChild(this.index + 4, WI.buffer[this.index + 3], II, RI - this.context.start, sI);
        return QI < 0 ? null : new pI(this.context, this, QI)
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
      enter(II, RI) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & zI.ExcludeBuffers) return null;
        let {
          buffer: sI
        } = this.context, WI = sI.findChild(this.index + 4, sI.buffer[this.index + 3], RI > 0 ? 1 : -1, II - this.context.start, RI);
        return WI < 0 ? null : new pI(this.context, this, WI)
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
        } = this.context, RI = II.buffer[this.index + 3];
        return RI < (this._parent ? II.buffer[this._parent.index + 3] : II.buffer.length) ? new pI(this.context, this._parent, RI) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: II
        } = this.context, RI = this._parent ? this._parent.index + 4 : 0;
        return this.index == RI ? this.externalSibling(-1) : new pI(this.context, this._parent, II.findChild(RI, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let II = [],
          RI = [],
          {
            buffer: sI
          } = this.context,
          WI = this.index + 4,
          QI = sI.buffer[this.index + 3];
        if (QI > WI) {
          let TI = sI.buffer[this.index + 1];
          II.push(sI.slice(WI, QI, TI)), RI.push(0)
        }
        return new JI(this.type, II, RI, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function vI(II) {
      if (!II.length) return null;
      let RI = 0,
        sI = II[0];
      for (let TI = 1; TI < II.length; TI++) {
        let WI = II[TI];
        (WI.from > sI.from || WI.to < sI.to) && (sI = WI, RI = TI)
      }
      let WI = sI instanceof bI && sI.index < 0 ? null : sI.parent,
        QI = II.slice();
      return WI ? QI[RI] = WI : QI.splice(RI, 1), new KI(QI, sI)
    }
    class KI {
      constructor(II, RI) {
        this.heads = II, this.node = RI
      }
      get next() {
        return vI(this.heads)
      }
    }
    class rI {
      get name() {
        return this.type.name
      }
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = RI & ~zI.EnterBracketed, II instanceof bI) this.yieldNode(II);
        else {
          this._tree = II.context.parent, this.buffer = II.context;
          for (let RI = II._parent; RI; RI = RI._parent) this.stack.unshift(RI.index);
          this.bufferNode = II, this.yieldBuf(II.index)
        }
      }
      yieldNode(II) {
        return !!II && (this._tree = II, this.type = II.type, this.from = II.from, this.to = II.to, !0)
      }
      yieldBuf(II, RI) {
        this.index = II;
        let {
          start: sI,
          buffer: WI
        } = this.buffer;
        return this.type = RI || WI.set.types[WI.buffer[II]], this.from = sI + WI.buffer[II + 1], this.to = sI + WI.buffer[II + 2], !0
      }
      yield(II) {
        return !!II && (II instanceof bI ? (this.buffer = null, this.yieldNode(II)) : (this.buffer = II.context, this.yieldBuf(II.index, II.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(II, RI, sI) {
        if (!this.buffer) return this.yield(this._tree.nextChild(II < 0 ? this._tree._tree.children.length - 1 : 0, II, RI, sI, this.mode));
        let {
          buffer: WI
        } = this.buffer, QI = WI.findChild(this.index + 4, WI.buffer[this.index + 3], II, RI - this.buffer.start, sI);
        return !(QI < 0) && (this.stack.push(this.index), this.yieldBuf(QI))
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
      enter(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(sI & zI.ExcludeBuffers) && this.enterChild(1, II, RI) : this.yield(this._tree.enter(II, RI, sI))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & zI.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let II = this.mode & zI.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(II)
      }
      sibling(II) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + II, II, 0, 4, this.mode));
        let {
          buffer: RI
        } = this.buffer, sI = this.stack.length - 1;
        if (II < 0) {
          let II = sI < 0 ? 0 : this.stack[sI] + 4;
          if (this.index != II) return this.yieldBuf(RI.findChild(II, this.index, -1, 0, 4))
        } else {
          let II = RI.buffer[this.index + 3];
          if (II < (sI < 0 ? RI.buffer.length : RI.buffer[this.stack[sI] + 3])) return this.yieldBuf(II)
        }
        return sI < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + II, II, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(II) {
        let RI, sI, {
          buffer: WI
        } = this;
        if (WI) {
          if (II > 0) {
            if (this.index < WI.buffer.buffer.length) return !1
          } else
            for (let II = 0; II < this.index; II++)
              if (WI.buffer.buffer[II + 3] < this.index) return !1;
          ({
            index: RI,
            parent: sI
          } = WI)
        } else({
          index: RI,
          _parent: sI
        } = this._tree);
        for (; sI;
          ({
            index: RI,
            _parent: sI
          } = sI))
          if (RI > -1)
            for (let WI = RI + II, QI = II < 0 ? -1 : sI._tree.children.length; WI != QI; WI += II) {
              let II = sI._tree.children[WI];
              if (this.mode & zI.IncludeAnonymous || II instanceof XI || !II.type.isAnonymous || dI(II)) return !1
            }
        return !0
      }
      move(II, RI) {
        if (RI && this.enterChild(II, 0, 4)) return !0;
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
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (RI < 1 ? this.from >= II : this.from > II) || (RI > -1 ? this.to <= II : this.to < II)) && this.parent(););
        for (; this.enterChild(1, II, RI););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let II = this.bufferNode,
          RI = null,
          sI = 0;
        if (II && II.context == this.buffer) II: for (let WI = this.index, QI = this.stack.length; QI >= 0;) {
          for (let TI = II; TI; TI = TI._parent)
            if (TI.index == WI) {
              if (WI == this.index) return TI;
              RI = TI, sI = QI + 1;
              break II
            } WI = this.stack[--QI]
        }
        for (let WI = sI; WI < this.stack.length; WI++) RI = new pI(this.buffer, RI, this.stack[WI]);
        return this.bufferNode = new pI(this.buffer, RI, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(II, RI) {
        for (let sI = 0;;) {
          let WI = !1;
          if (this.type.isAnonymous || !1 !== II(this)) {
            if (this.firstChild()) {
              sI++;
              continue
            }
            this.type.isAnonymous || (WI = !0)
          }
          for (;;) {
            if (WI && RI && RI(this), WI = this.type.isAnonymous, !sI) return;
            if (this.nextSibling()) break;
            this.parent(), sI--, WI = !0
          }
        }
      }
      matchContext(II) {
        if (!this.buffer) return SI(this.node.parent, II);
        let {
          buffer: RI
        } = this.buffer, {
          types: sI
        } = RI.set;
        for (let WI = II.length - 1, QI = this.stack.length - 1; WI >= 0; QI--) {
          if (QI < 0) return SI(this._tree, II, WI);
          let TI = sI[RI.buffer[this.stack[QI]]];
          if (!TI.isAnonymous) {
            if (II[WI] && II[WI] != TI.name) return !1;
            WI--
          }
        }
        return !0
      }
    }

    function dI(II) {
      return II.children.some((II => II instanceof XI || !II.type.isAnonymous || dI(II)))
    }
    const jI = new WeakMap;

    function nI(II, RI) {
      if (!II.isAnonymous || RI instanceof XI || RI.type != II) return 1;
      let sI = jI.get(RI);
      if (null == sI) {
        sI = 1;
        for (let WI of RI.children) {
          if (WI.type != II || !(WI instanceof JI)) {
            sI = 1;
            break
          }
          sI += nI(II, WI)
        }
        jI.set(RI, sI)
      }
      return sI
    }

    function ZI(II, RI, sI, WI, QI, TI, eI, gI, MI) {
      let OI = 0;
      for (let zI = WI; zI < QI; zI++) OI += nI(II, RI[zI]);
      let lI = Math.ceil(1.5 * OI / 8),
        AI = [],
        cI = [];
      return function RI(sI, WI, QI, eI, gI) {
        for (let OI = QI; OI < eI;) {
          let QI = OI,
            zI = WI[OI],
            JI = nI(II, sI[OI]);
          for (OI++; OI < eI; OI++) {
            let RI = nI(II, sI[OI]);
            if (JI + RI >= lI) break;
            JI += RI
          }
          if (OI == QI + 1) {
            if (JI > lI) {
              let II = sI[QI];
              RI(II.children, II.positions, 0, II.children.length, WI[QI] + gI);
              continue
            }
            AI.push(sI[QI])
          } else {
            let RI = WI[OI - 1] + sI[OI - 1].length - zI;
            AI.push(ZI(II, sI, WI, QI, OI, zI, RI, null, MI))
          }
          cI.push(zI + gI - TI)
        }
      }(RI, sI, WI, QI, 0), (gI || MI)(AI, cI, eI)
    }
    class LI {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(II, RI, sI) {
        let WI = this.map.get(II);
        WI || this.map.set(II, WI = new Map), WI.set(RI, sI)
      }
      getBuffer(II, RI) {
        let sI = this.map.get(II);
        return sI && sI.get(RI)
      }
      set(II, RI) {
        II instanceof pI ? this.setBuffer(II.context.buffer, II.index, RI) : II instanceof bI && this.map.set(II.tree, RI)
      }
      get(II) {
        return II instanceof pI ? this.getBuffer(II.context.buffer, II.index) : II instanceof bI ? this.map.get(II.tree) : void 0
      }
      cursorSet(II, RI) {
        II.buffer ? this.setBuffer(II.buffer.buffer, II.index, RI) : this.map.set(II.tree, RI)
      }
      cursorGet(II) {
        return II.buffer ? this.getBuffer(II.buffer.buffer, II.index) : this.map.get(II.tree)
      }
    }
    class CI {
      constructor(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = II, this.to = RI, this.tree = sI, this.offset = WI, this.open = (QI ? 1 : 0) | (TI ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = [new CI(0, II.length, II, 0, !1, sI)];
        for (let QI of RI) QI.to > II.length && WI.push(QI);
        return WI
      }
      static applyChanges(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!RI.length) return II;
        let WI = [],
          QI = 1,
          TI = II.length ? II[0] : null;
        for (let eI = 0, gI = 0, MI = 0;; eI++) {
          let OI = eI < RI.length ? RI[eI] : null,
            lI = OI ? OI.fromA : 1e9;
          if (lI - gI >= sI)
            for (; TI && TI.from < lI;) {
              let RI = TI;
              if (gI >= RI.from || lI <= RI.to || MI) {
                let II = Math.max(RI.from, gI) - MI,
                  sI = Math.min(RI.to, lI) - MI;
                RI = II >= sI ? null : new CI(II, sI, RI.tree, RI.offset + MI, eI > 0, !!OI)
              }
              if (RI && WI.push(RI), TI.to > lI) break;
              TI = QI < II.length ? II[QI++] : null
            }
          if (!OI) break;
          gI = OI.toA, MI = OI.toA - OI.toB
        }
        return WI
      }
    }
    class FI {
      startParse(II, RI, sI) {
        return "string" == typeof II && (II = new iI(II)), sI = sI ? sI.length ? sI.map((II => new TI(II.from, II.to))) : [new TI(0, 0)] : [new TI(0, II.length)], this.createParse(II, RI || [], sI)
      }
      parse(II, RI, sI) {
        let WI = this.startParse(II, RI, sI);
        for (;;) {
          let II = WI.advance();
          if (II) return II
        }
      }
    }
    class iI {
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
      read(II, RI) {
        return this.string.slice(II, RI)
      }
    }
    new eI({
      perNode: !0
    })
  },
  56086: (II, RI, sI) => {
    sI.d(RI, {
      d: () => cI,
      h: () => MI,
      i: () => AI,
      m: () => jI
    });
    var WI = sI(56082);
    let QI = 0;
    class TI {
      constructor(II, RI, sI, WI) {
        this.name = II, this.set = RI, this.base = sI, this.modified = WI, this.id = QI++
      }
      toString() {
        let {
          name: II
        } = this;
        for (let RI of this.modified) RI.name && (II = `${RI.name}(${II})`);
        return II
      }
      static define(II, RI) {
        let sI = "string" == typeof II ? II : "?";
        if (II instanceof TI && (RI = II), null === RI || void 0 === RI ? void 0 : RI.base) throw new Error("Can not derive from a modified tag");
        let WI = new TI(sI, [], null, []);
        if (WI.set.push(WI), RI)
          for (let QI of RI.set) WI.set.push(QI);
        return WI
      }
      static defineModifier(II) {
        let RI = new gI(II);
        return II => II.modified.indexOf(RI) > -1 ? II : gI.get(II.base || II, II.modified.concat(RI).sort(((II, RI) => II.id - RI.id)))
      }
    }
    let eI = 0;
    class gI {
      constructor(II) {
        this.name = II, this.instances = [], this.id = eI++
      }
      static get(II, RI) {
        if (!RI.length) return II;
        let sI = RI[0].instances.find((sI => {
          return sI.base == II && (WI = RI, QI = sI.modified, WI.length == QI.length && WI.every(((II, RI) => II == QI[RI])));
          var WI, QI
        }));
        if (sI) return sI;
        let WI = [],
          QI = new TI(II.name, WI, II, RI);
        for (let TI of RI) TI.instances.push(QI);
        let eI = function(II) {
          let RI = [
            []
          ];
          for (let sI = 0; sI < II.length; sI++)
            for (let WI = 0, QI = RI.length; WI < QI; WI++) RI.push(RI[WI].concat(II[sI]));
          return RI.sort(((II, RI) => RI.length - II.length))
        }(RI);
        for (let TI of II.set)
          if (!TI.modified.length)
            for (let II of eI) WI.push(gI.get(TI, II));
        return QI
      }
    }

    function MI(II) {
      let RI = Object.create(null);
      for (let sI in II) {
        let WI = II[sI];
        Array.isArray(WI) || (WI = [WI]);
        for (let II of sI.split(" "))
          if (II) {
            let sI = [],
              QI = 2,
              TI = II;
            for (let RI = 0;;) {
              if ("..." == TI && RI > 0 && RI + 3 == II.length) {
                QI = 1;
                break
              }
              let WI = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(TI);
              if (!WI) throw new RangeError("Invalid path: " + II);
              if (sI.push("*" == WI[0] ? "" : '"' == WI[0][0] ? JSON.parse(WI[0]) : WI[0]), RI += WI[0].length, RI == II.length) break;
              let eI = II[RI++];
              if (RI == II.length && "!" == eI) {
                QI = 0;
                break
              }
              if ("/" != eI) throw new RangeError("Invalid path: " + II);
              TI = II.slice(RI)
            }
            let eI = sI.length - 1,
              gI = sI[eI];
            if (!gI) throw new RangeError("Invalid path: " + II);
            let MI = new lI(WI, QI, eI > 0 ? sI.slice(0, eI) : null);
            RI[gI] = MI.sort(RI[gI])
          }
      }
      return OI.add(RI)
    }
    const OI = new WI.g({
      combine(II, RI) {
        let sI, WI, QI;
        for (; II || RI;) {
          if (!II || RI && II.depth >= RI.depth ? (QI = RI, RI = RI.next) : (QI = II, II = II.next), sI && sI.mode == QI.mode && !QI.context && !sI.context) continue;
          let TI = new lI(QI.tags, QI.mode, QI.context);
          sI ? sI.next = TI : WI = TI, sI = TI
        }
        return WI
      }
    });
    class lI {
      constructor(II, RI, sI, WI) {
        this.tags = II, this.mode = RI, this.context = sI, this.next = WI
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

    function AI(II, RI) {
      let sI = Object.create(null);
      for (let TI of II)
        if (Array.isArray(TI.tag))
          for (let II of TI.tag) sI[II.id] = TI.class;
        else sI[TI.tag.id] = TI.class;
      let {
        scope: WI,
        all: QI = null
      } = RI || {};
      return {
        style: II => {
          let RI = QI;
          for (let WI of II)
            for (let II of WI.set) {
              let WI = sI[II.id];
              if (WI) {
                RI = RI ? RI + " " + WI : WI;
                break
              }
            }
          return RI
        },
        scope: WI
      }
    }

    function cI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : II.length,
        TI = new zI(WI, Array.isArray(RI) ? RI : [RI], sI);
      TI.highlightRange(II.cursor(), WI, QI, "", TI.highlighters), TI.flush(QI)
    }
    lI.empty = new lI([], 2, null);
    class zI {
      constructor(II, RI, sI) {
        this.at = II, this.highlighters = RI, this.span = sI, this.class = ""
      }
      startSpan(II, RI) {
        RI != this.class && (this.flush(II), II > this.at && (this.at = II), this.class = RI)
      }
      flush(II) {
        II > this.at && this.class && this.span(this.at, II, this.class)
      }
      highlightRange(II, RI, sI, QI, TI) {
        let {
          type: eI,
          from: gI,
          to: MI
        } = II;
        if (gI >= sI || MI <= RI) return;
        eI.isTop && (TI = this.highlighters.filter((II => !II.scope || II.scope(eI))));
        let AI = QI,
          cI = function(II) {
            let RI = II.type.prop(OI);
            for (; RI && RI.context && !II.matchContext(RI.context);) RI = RI.next;
            return RI || null
          }(II) || lI.empty,
          zI = function(II, RI) {
            let sI = null;
            for (let WI of II) {
              let II = WI.style(RI);
              II && (sI = sI ? sI + " " + II : II)
            }
            return sI
          }(TI, cI.tags);
        if (zI && (AI && (AI += " "), AI += zI, 1 == cI.mode && (QI += (QI ? " " : "") + zI)), this.startSpan(Math.max(RI, gI), AI), cI.opaque) return;
        let JI = II.tree && II.tree.prop(WI.g.mounted);
        if (JI && JI.overlay) {
          let WI = II.node.enter(JI.overlay[0].from + gI, 1),
            eI = this.highlighters.filter((II => !II.scope || II.scope(JI.tree.type))),
            OI = II.firstChild();
          for (let lI = 0, cI = gI;; lI++) {
            let zI = lI < JI.overlay.length ? JI.overlay[lI] : null,
              qI = zI ? zI.from + gI : MI,
              XI = Math.max(RI, cI),
              wI = Math.min(sI, qI);
            if (XI < wI && OI)
              for (; II.from < wI && (this.highlightRange(II, XI, wI, QI, TI), this.startSpan(Math.min(wI, II.to), AI), !(II.to >= qI) && II.nextSibling()););
            if (!zI || qI > sI) break;
            cI = zI.to + gI, cI > RI && (this.highlightRange(WI.cursor(), Math.max(RI, zI.from + gI), Math.min(sI, cI), "", eI), this.startSpan(Math.min(sI, cI), AI))
          }
          OI && II.parent()
        } else if (II.firstChild()) {
          JI && (QI = "");
          do {
            if (!(II.to <= RI)) {
              if (II.from >= sI) break;
              this.highlightRange(II, RI, sI, QI, TI), this.startSpan(Math.min(sI, II.to), AI)
            }
          } while (II.nextSibling());
          II.parent()
        }
      }
    }
    const JI = TI.define,
      qI = JI(),
      XI = JI(),
      wI = JI(XI),
      EI = JI(XI),
      kI = JI(),
      bI = JI(kI),
      xI = JI(kI),
      SI = JI(),
      HI = JI(SI),
      pI = JI(),
      vI = JI(),
      KI = JI(),
      rI = JI(KI),
      dI = JI(),
      jI = {
        comment: qI,
        lineComment: JI(qI),
        blockComment: JI(qI),
        docComment: JI(qI),
        name: XI,
        variableName: JI(XI),
        typeName: wI,
        tagName: JI(wI),
        propertyName: EI,
        attributeName: JI(EI),
        className: JI(XI),
        labelName: JI(XI),
        namespace: JI(XI),
        macroName: JI(XI),
        literal: kI,
        string: bI,
        docString: JI(bI),
        character: JI(bI),
        attributeValue: JI(bI),
        number: xI,
        integer: JI(xI),
        float: JI(xI),
        bool: JI(kI),
        regexp: JI(kI),
        escape: JI(kI),
        color: JI(kI),
        url: JI(kI),
        keyword: pI,
        self: JI(pI),
        null: JI(pI),
        atom: JI(pI),
        unit: JI(pI),
        modifier: JI(pI),
        operatorKeyword: JI(pI),
        controlKeyword: JI(pI),
        definitionKeyword: JI(pI),
        moduleKeyword: JI(pI),
        operator: vI,
        derefOperator: JI(vI),
        arithmeticOperator: JI(vI),
        logicOperator: JI(vI),
        bitwiseOperator: JI(vI),
        compareOperator: JI(vI),
        updateOperator: JI(vI),
        definitionOperator: JI(vI),
        typeOperator: JI(vI),
        controlOperator: JI(vI),
        punctuation: KI,
        separator: JI(KI),
        bracket: rI,
        angleBracket: JI(rI),
        squareBracket: JI(rI),
        paren: JI(rI),
        brace: JI(rI),
        content: SI,
        heading: HI,
        heading1: JI(HI),
        heading2: JI(HI),
        heading3: JI(HI),
        heading4: JI(HI),
        heading5: JI(HI),
        heading6: JI(HI),
        contentSeparator: JI(SI),
        list: JI(SI),
        quote: JI(SI),
        emphasis: JI(SI),
        strong: JI(SI),
        link: JI(SI),
        monospace: JI(SI),
        strikethrough: JI(SI),
        inserted: JI(),
        deleted: JI(),
        changed: JI(),
        invalid: JI(),
        meta: dI,
        documentMeta: JI(dI),
        annotation: JI(dI),
        processingInstruction: JI(dI),
        definition: TI.defineModifier("definition"),
        constant: TI.defineModifier("constant"),
        function: TI.defineModifier("function"),
        standard: TI.defineModifier("standard"),
        local: TI.defineModifier("local"),
        special: TI.defineModifier("special")
      };
    for (let nI in jI) {
      let II = jI[nI];
      II instanceof TI && (II.name = nI)
    }
    AI([{
      tag: jI.link,
      class: "tok-link"
    }, {
      tag: jI.heading,
      class: "tok-heading"
    }, {
      tag: jI.emphasis,
      class: "tok-emphasis"
    }, {
      tag: jI.strong,
      class: "tok-strong"
    }, {
      tag: jI.keyword,
      class: "tok-keyword"
    }, {
      tag: jI.atom,
      class: "tok-atom"
    }, {
      tag: jI.bool,
      class: "tok-bool"
    }, {
      tag: jI.url,
      class: "tok-url"
    }, {
      tag: jI.labelName,
      class: "tok-labelName"
    }, {
      tag: jI.inserted,
      class: "tok-inserted"
    }, {
      tag: jI.deleted,
      class: "tok-deleted"
    }, {
      tag: jI.literal,
      class: "tok-literal"
    }, {
      tag: jI.string,
      class: "tok-string"
    }, {
      tag: jI.number,
      class: "tok-number"
    }, {
      tag: [jI.regexp, jI.escape, jI.special(jI.string)],
      class: "tok-string2"
    }, {
      tag: jI.variableName,
      class: "tok-variableName"
    }, {
      tag: jI.local(jI.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: jI.definition(jI.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: jI.special(jI.variableName),
      class: "tok-variableName2"
    }, {
      tag: jI.definition(jI.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: jI.typeName,
      class: "tok-typeName"
    }, {
      tag: jI.namespace,
      class: "tok-namespace"
    }, {
      tag: jI.className,
      class: "tok-className"
    }, {
      tag: jI.macroName,
      class: "tok-macroName"
    }, {
      tag: jI.propertyName,
      class: "tok-propertyName"
    }, {
      tag: jI.operator,
      class: "tok-operator"
    }, {
      tag: jI.comment,
      class: "tok-comment"
    }, {
      tag: jI.meta,
      class: "tok-meta"
    }, {
      tag: jI.invalid,
      class: "tok-invalid"
    }, {
      tag: jI.punctuation,
      class: "tok-punctuation"
    }])
  },
  56104: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI.j,
      i: () => eI.r,
      j: () => eI.y,
      k: () => eI.A,
      o: () => gI.p,
      q: () => ps,
      r: () => gI.G,
      u: () => gI.eb
    });
    var WI = sI(1734),
      QI = sI(1726),
      TI = sI(73),
      eI = sI(56066),
      gI = sI(56068),
      MI = sI(56076),
      OI = sI(56082);

    function lI(II, RI) {
      return sI => {
        let {
          state: WI,
          dispatch: QI
        } = sI;
        if (WI.readOnly) return !1;
        let TI = II(RI, WI);
        return !!TI && (QI(WI.update(TI)), !0)
      }
    }
    const AI = lI(wI, 0),
      cI = lI(XI, 0),
      zI = lI(((II, RI) => XI(II, RI, function(II) {
        let RI = [];
        for (let sI of II.selection.AX) {
          let WI = II.doc.lineAt(sI.from),
            QI = sI.to <= WI.to ? WI : II.doc.lineAt(sI.to);
          QI.from > WI.from && QI.from == sI.to && (QI = sI.to == WI.to + 1 ? WI : II.doc.lineAt(sI.to - 1));
          let TI = RI.length - 1;
          TI >= 0 && RI[TI].to > WI.from ? RI[TI].to = QI.to : RI.push({
            from: WI.from + /^\s*/.exec(WI.text)[0].length,
            to: QI.to
          })
        }
        return RI
      }(RI))), 0);

    function JI(II, RI) {
      let sI = II.languageDataAt("commentTokens", RI, 1);
      return sI.length ? sI[0] : {}
    }
    const qI = 50;

    function XI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RI.selection.AX,
        WI = sI.map((II => JI(RI, II.from).block));
      if (!WI.every((II => II))) return null;
      let QI = sI.map(((II, sI) => function(II, RI, sI, WI) {
        let QI, TI, {
            open: eI,
            close: gI
          } = RI,
          MI = II.sliceDoc(sI - qI, sI),
          OI = II.sliceDoc(WI, WI + qI),
          lI = /\s*$/.exec(MI)[0].length,
          AI = /^\s*/.exec(OI)[0].length,
          cI = MI.length - lI;
        if (MI.slice(cI - eI.length, cI) == eI && OI.slice(AI, AI + gI.length) == gI) return {
          open: {
            pos: sI - lI,
            margin: lI && 1
          },
          close: {
            pos: WI + AI,
            margin: AI && 1
          }
        };
        WI - sI <= 2 * qI ? QI = TI = II.sliceDoc(sI, WI) : (QI = II.sliceDoc(sI, sI + qI), TI = II.sliceDoc(WI - qI, WI));
        let zI = /^\s*/.exec(QI)[0].length,
          JI = /\s*$/.exec(TI)[0].length,
          XI = TI.length - JI - gI.length;
        return QI.slice(zI, zI + eI.length) == eI && TI.slice(XI, XI + gI.length) == gI ? {
          open: {
            pos: sI + zI + eI.length,
            margin: /\s/.test(QI.charAt(zI + eI.length)) ? 1 : 0
          },
          close: {
            pos: WI - JI - gI.length,
            margin: /\s/.test(TI.charAt(XI - 1)) ? 1 : 0
          }
        } : null
      }(RI, WI[sI], II.from, II.to)));
      if (2 != II && !QI.every((II => II))) return {
        changes: RI.changes(sI.map(((II, RI) => QI[RI] ? [] : [{
          from: II.from,
          insert: WI[RI].open + " "
        }, {
          from: II.to,
          insert: " " + WI[RI].close
        }])))
      };
      if (1 != II && QI.some((II => II))) {
        let II = [];
        for (let RI, sI = 0; sI < QI.length; sI++)
          if (RI = QI[sI]) {
            let QI = WI[sI],
              {
                open: TI,
                close: eI
              } = RI;
            II.push({
              from: TI.pos - QI.open.length,
              to: TI.pos + TI.margin
            }, {
              from: eI.pos - eI.margin,
              to: eI.pos + QI.close.length
            })
          } return {
          changes: II
        }
      }
      return null
    }

    function wI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RI.selection.AX,
        WI = [],
        QI = -1;
      II: for (let {
          from: TI,
          to: eI
        }
        of sI) {
        let II, sI = WI.length,
          gI = 1e9;
        for (let MI = TI; MI <= eI;) {
          let sI = RI.doc.lineAt(MI);
          if (void 0 == II && (II = JI(RI, sI.from).line, !II)) continue II;
          if (sI.from > QI && (TI == eI || eI > sI.from)) {
            QI = sI.from;
            let RI = /^\s*/.exec(sI.text)[0].length,
              TI = RI == sI.length,
              eI = sI.text.slice(RI, RI + II.length) == II ? RI : -1;
            RI < sI.text.length && RI < gI && (gI = RI), WI.push({
              line: sI,
              comment: eI,
              token: II,
              indent: RI,
              empty: TI,
              single: !1
            })
          }
          MI = sI.to + 1
        }
        if (gI < 1e9)
          for (let RI = sI; RI < WI.length; RI++) WI[RI].indent < WI[RI].line.text.length && (WI[RI].indent = gI);
        WI.length == sI + 1 && (WI[sI].single = !0)
      }
      if (2 != II && WI.some((II => II.comment < 0 && (!II.empty || II.single)))) {
        let II = [];
        for (let {
            line: RI,
            token: QI,
            indent: TI,
            empty: eI,
            single: gI
          }
          of WI) !gI && eI || II.push({
          from: RI.from + TI,
          insert: QI + " "
        });
        let sI = RI.changes(II);
        return {
          changes: sI,
          selection: RI.selection.map(sI, 1)
        }
      }
      if (1 != II && WI.some((II => II.comment >= 0))) {
        let II = [];
        for (let {
            line: RI,
            comment: sI,
            token: QI
          }
          of WI)
          if (sI >= 0) {
            let WI = RI.from + sI,
              TI = WI + QI.length;
            " " == RI.text[TI - RI.from] && TI++, II.push({
              from: WI,
              to: TI
            })
          } return {
          changes: II
        }
      }
      return null
    }
    const EI = eI.b.define(),
      kI = eI.b.define(),
      bI = eI.m.define(),
      xI = eI.m.define({
        combine: II => (0, eI.S)(II, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (II, RI) => RI
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (II, RI) => (sI, WI) => II(sI, WI) || RI(sI, WI)
        })
      }),
      SI = eI.A.define({
        create: () => DI.empty,
        update(II, RI) {
          let sI = RI.state.facet(xI),
            WI = RI.annotation(EI);
          if (WI) {
            let QI = dI.fromTransaction(RI, WI.selection),
              TI = WI.side,
              eI = 0 == TI ? II.undone : II.done;
            return eI = QI ? jI(eI, eI.length, sI.minDepth, QI) : CI(eI, RI.startState.selection), new DI(0 == TI ? WI.rest : eI, 0 == TI ? eI : WI.rest)
          }
          let QI = RI.annotation(kI);
          if ("full" != QI && "before" != QI || (II = II.isolate()), !1 === RI.annotation(eI.I.addToHistory)) return RI.changes.empty ? II : II.addMapping(RI.changes.desc);
          let TI = dI.fromTransaction(RI),
            gI = RI.annotation(eI.I.time),
            MI = RI.annotation(eI.I.userEvent);
          return TI ? II = II.addChanges(TI, gI, MI, sI, RI) : RI.selection && (II = II.addSelection(RI.startState.selection, gI, MI, sI.newGroupDelay)), "full" != QI && "after" != QI || (II = II.isolate()), II
        },
        toJSON: II => ({
          done: II.done.map((II => II.toJSON())),
          undone: II.undone.map((II => II.toJSON()))
        }),
        fromJSON: II => new DI(II.done.map(dI.fromJSON), II.undone.map(dI.fromJSON))
      });

    function HI(II, RI) {
      return function(sI) {
        let {
          state: WI,
          dispatch: QI
        } = sI;
        if (!RI && WI.readOnly) return !1;
        let TI = WI.field(SI, !1);
        if (!TI) return !1;
        let eI = TI.pop(II, WI, RI);
        return !!eI && (QI(eI), !0)
      }
    }
    const pI = HI(0, !1),
      vI = HI(1, !1),
      KI = HI(0, !0),
      rI = HI(1, !0);
    class dI {
      constructor(II, RI, sI, WI, QI) {
        this.changes = II, this.effects = RI, this.mapped = sI, this.startSelection = WI, this.selectionsAfter = QI
      }
      setSelAfter(II) {
        return new dI(this.changes, this.effects, this.mapped, this.startSelection, II)
      }
      toJSON() {
        var II, RI, sI;
        return {
          changes: null === (II = this.changes) || void 0 === II ? void 0 : II.toJSON(),
          mapped: null === (RI = this.mapped) || void 0 === RI ? void 0 : RI.toJSON(),
          startSelection: null === (sI = this.startSelection) || void 0 === sI ? void 0 : sI.toJSON(),
          selectionsAfter: this.selectionsAfter.map((II => II.toJSON()))
        }
      }
      static fromJSON(II) {
        return new dI(II.changes && eI.ChangeSet.fromJSON(II.changes), [], II.mapped && eI.c.fromJSON(II.mapped), II.startSelection && eI.h.fromJSON(II.startSelection), II.selectionsAfter.map(eI.h.fromJSON))
      }
      static fromTransaction(II, RI) {
        let sI = ZI;
        for (let WI of II.startState.facet(bI)) {
          let RI = WI(II);
          RI.length && (sI = sI.concat(RI))
        }
        return !sI.length && II.changes.empty ? null : new dI(II.changes.invert(II.startState.doc), sI, void 0, RI || II.startState.selection, ZI)
      }
      static selection(II) {
        return new dI(void 0, ZI, void 0, void 0, II)
      }
    }

    function jI(II, RI, sI, WI) {
      let QI = RI + 1 > sI + 20 ? RI - sI - 1 : 0,
        TI = II.slice(QI, RI);
      return TI.push(WI), TI
    }

    function nI(II, RI) {
      return II.length ? RI.length ? II.concat(RI) : II : RI
    }
    const ZI = [],
      LI = 200;

    function CI(II, RI) {
      if (II.length) {
        let sI = II[II.length - 1],
          WI = sI.selectionsAfter.slice(Math.max(0, sI.selectionsAfter.length - LI));
        return WI.length && WI[WI.length - 1].eq(RI) ? II : (WI.push(RI), jI(II, II.length - 1, 1e9, sI.setSelAfter(WI)))
      }
      return [dI.selection([RI])]
    }

    function FI(II) {
      let RI = II[II.length - 1],
        sI = II.slice();
      return sI[II.length - 1] = RI.setSelAfter(RI.selectionsAfter.slice(0, RI.selectionsAfter.length - 1)), sI
    }

    function iI(II, RI) {
      if (!II.length) return II;
      let sI = II.length,
        WI = ZI;
      for (; sI;) {
        let QI = mI(II[sI - 1], RI, WI);
        if (QI.changes && !QI.changes.empty || QI.effects.length) {
          let RI = II.slice(0, sI);
          return RI[sI - 1] = QI, RI
        }
        RI = QI.mapped, sI--, WI = QI.selectionsAfter
      }
      return WI.length ? [dI.selection(WI)] : ZI
    }

    function mI(II, RI, sI) {
      let WI = nI(II.selectionsAfter.length ? II.selectionsAfter.map((II => II.map(RI))) : ZI, sI);
      if (!II.changes) return dI.selection(WI);
      let QI = II.changes.map(RI),
        TI = RI.mapDesc(II.changes, !0),
        gI = II.mapped ? II.mapped.composeDesc(TI) : TI;
      return new dI(QI, eI.y.mapEffects(II.effects, RI), gI, II.startSelection.map(TI), WI)
    }
    const VI = /^(input\.type|delete)($|\.)/;
    class DI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = II, this.undone = RI, this.prevTime = sI, this.prevUserEvent = WI
      }
      isolate() {
        return this.prevTime ? new DI(this.done, this.undone) : this
      }
      addChanges(II, RI, sI, WI, QI) {
        let TI = this.done,
          gI = TI[TI.length - 1];
        return TI = gI && gI.changes && !gI.changes.empty && II.changes && (!sI || VI.test(sI)) && (!gI.selectionsAfter.length && RI - this.prevTime < WI.newGroupDelay && WI.joinToEvent(QI, function(II, RI) {
          let sI = [],
            WI = !1;
          return II.iterChangedRanges(((II, RI) => sI.push(II, RI))), RI.iterChangedRanges(((II, RI, QI, TI) => {
            for (let eI = 0; eI < sI.length;) {
              let II = sI[eI++],
                RI = sI[eI++];
              TI >= II && QI <= RI && (WI = !0)
            }
          })), WI
        }(gI.changes, II.changes)) || "input.type.compose" == sI) ? jI(TI, TI.length - 1, WI.minDepth, new dI(II.changes.compose(gI.changes), nI(eI.y.mapEffects(II.effects, gI.changes), gI.effects), gI.mapped, gI.startSelection, ZI)) : jI(TI, TI.length, WI.minDepth, II), new DI(TI, ZI, RI, sI)
      }
      addSelection(II, RI, sI, WI) {
        let QI = this.done.length ? this.done[this.done.length - 1].selectionsAfter : ZI;
        return QI.length > 0 && RI - this.prevTime < WI && sI == this.prevUserEvent && sI && /^select($|\.)/.test(sI) && (TI = QI[QI.length - 1], eI = II, TI.AX.length == eI.AX.length && 0 === TI.AX.filter(((II, RI) => II.empty != eI.AX[RI].empty)).length) ? this : new DI(CI(this.done, II), this.undone, RI, sI);
        var TI, eI
      }
      addMapping(II) {
        return new DI(iI(this.done, II), iI(this.undone, II), this.prevTime, this.prevUserEvent)
      }
      pop(II, RI, sI) {
        let WI = 0 == II ? this.done : this.undone;
        if (0 == WI.length) return null;
        let QI = WI[WI.length - 1],
          TI = QI.selectionsAfter[0] || (QI.startSelection ? QI.startSelection.map(QI.changes.invertedDesc, 1) : RI.selection);
        if (sI && QI.selectionsAfter.length) return RI.update({
          selection: QI.selectionsAfter[QI.selectionsAfter.length - 1],
          annotations: EI.of({
            side: II,
            rest: FI(WI),
            selection: TI
          }),
          userEvent: 0 == II ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (QI.changes) {
          let sI = 1 == WI.length ? ZI : WI.slice(0, WI.length - 1);
          return QI.mapped && (sI = iI(sI, QI.mapped)), RI.update({
            changes: QI.changes,
            selection: QI.startSelection,
            effects: QI.effects,
            annotations: EI.of({
              side: II,
              rest: sI,
              selection: TI
            }),
            filter: !1,
            userEvent: 0 == II ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    DI.empty = new DI(ZI, ZI);
    const BI = [{
      key: "Mod-z",
      run: pI,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: vI,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: vI,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: KI,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: rI,
      preventDefault: !0
    }];

    function tI(II, RI) {
      return eI.h.create(II.AX.map(RI), II.mainIndex)
    }

    function fI(II, RI) {
      return II.update({
        selection: RI,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function YI(II, RI) {
      let {
        state: sI,
        dispatch: WI
      } = II, QI = tI(sI.selection, RI);
      return !QI.eq(sI.selection, !0) && (WI(fI(sI, QI)), !0)
    }

    function UI(II, RI) {
      return eI.h.cursor(RI ? II.to : II.from)
    }

    function GI(II, RI) {
      return YI(II, (sI => sI.empty ? II.moveByChar(sI, RI) : UI(sI, RI)))
    }

    function uI(II) {
      return II.textDirectionAt(II.state.selection.main.head) == gI.f.LTR
    }
    const NI = II => GI(II, !uI(II)),
      aI = II => GI(II, uI(II));

    function oI(II, RI) {
      return YI(II, (sI => sI.empty ? II.moveByGroup(sI, RI) : UI(sI, RI)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function PI(II, RI, sI) {
      if (RI.type.prop(sI)) return !0;
      let WI = RI.to - RI.from;
      return WI && (WI > 2 || /[^\s,.;:]/.test(II.sliceDoc(RI.from, RI.to))) || RI.firstChild
    }

    function yI(II, RI, sI) {
      let WI, QI, TI = (0, MI.ib)(II).resolveInner(RI.head),
        gI = sI ? OI.g.closedBy : OI.g.openedBy;
      for (let eI = RI.head;;) {
        let RI = sI ? TI.childAfter(eI) : TI.childBefore(eI);
        if (!RI) break;
        PI(II, RI, gI) ? TI = RI : eI = sI ? RI.to : RI.from
      }
      return QI = TI.type.prop(gI) && (WI = sI ? (0, MI.ab)(II, TI.from, 1) : (0, MI.ab)(II, TI.to, -1)) && WI.matched ? sI ? WI.end.to : WI.end.from : sI ? TI.to : TI.from, eI.h.cursor(QI, sI ? -1 : 1)
    }

    function hI(II, RI) {
      return YI(II, (sI => {
        if (!sI.empty) return UI(sI, RI);
        let WI = II.moveVertically(sI, RI);
        return WI.head != sI.head ? WI : II.moveToLineBoundary(sI, RI)
      }))
    }
    const IR = II => hI(II, !1),
      RR = II => hI(II, !0);

    function sR(II) {
      let RI, sI = II.scrollDOM.clientHeight < II.scrollDOM.scrollHeight - 2,
        WI = 0,
        QI = 0;
      if (sI) {
        for (let RI of II.state.facet(gI.j.scrollMargins)) {
          let sI = RI(II);
          (null === sI || void 0 === sI ? void 0 : sI.top) && (WI = Math.max(null === sI || void 0 === sI ? void 0 : sI.top, WI)), (null === sI || void 0 === sI ? void 0 : sI.bottom) && (QI = Math.max(null === sI || void 0 === sI ? void 0 : sI.bottom, QI))
        }
        RI = II.scrollDOM.clientHeight - WI - QI
      } else RI = (II.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: WI,
        marginBottom: QI,
        selfScroll: sI,
        height: Math.max(II.defaultLineHeight, RI - 5)
      }
    }

    function WR(II, RI) {
      let sI, WI = sR(II),
        {
          state: QI
        } = II,
        TI = tI(QI.selection, (sI => sI.empty ? II.moveVertically(sI, RI, WI.height) : UI(sI, RI)));
      if (TI.eq(QI.selection)) return !1;
      if (WI.selfScroll) {
        let RI = II.coordsAtPos(QI.selection.main.head),
          eI = II.scrollDOM.getBoundingClientRect(),
          MI = eI.top + WI.marginTop,
          OI = eI.bottom - WI.marginBottom;
        RI && RI.top > MI && RI.bottom < OI && (sI = gI.j.scrollIntoView(TI.main.head, {
          y: "start",
          yMargin: RI.top - MI
        }))
      }
      return II.dispatch(fI(QI, TI), {
        effects: sI
      }), !0
    }
    const QR = II => WR(II, !1),
      TR = II => WR(II, !0);

    function eR(II, RI, sI) {
      let WI = II.lineBlockAt(RI.head),
        QI = II.moveToLineBoundary(RI, sI);
      if (QI.head == RI.head && QI.head != (sI ? WI.to : WI.from) && (QI = II.moveToLineBoundary(RI, sI, !1)), !sI && QI.head == WI.from && WI.length) {
        let sI = /^\s*/.exec(II.state.sliceDoc(WI.from, Math.min(WI.from + 100, WI.to)))[0].length;
        sI && RI.head != WI.from + sI && (QI = eI.h.cursor(WI.from + sI))
      }
      return QI
    }

    function gR(II, RI, sI) {
      let WI = !1,
        QI = tI(II.selection, (RI => {
          let QI = (0, MI.ab)(II, RI.head, -1) || (0, MI.ab)(II, RI.head, 1) || RI.head > 0 && (0, MI.ab)(II, RI.head - 1, 1) || RI.head < II.doc.length && (0, MI.ab)(II, RI.head + 1, -1);
          if (!QI || !QI.end) return RI;
          WI = !0;
          let TI = QI.start.from == RI.head ? QI.end.to : QI.end.from;
          return sI ? eI.h.range(RI.anchor, TI) : eI.h.cursor(TI)
        }));
      return !!WI && (RI(fI(II, QI)), !0)
    }

    function MR(II, RI) {
      let sI = tI(II.state.selection, (II => {
        let sI = RI(II);
        return eI.h.range(II.anchor, sI.head, sI.goalColumn, sI.bidiLevel || void 0, sI.assoc)
      }));
      return !sI.eq(II.state.selection) && (II.dispatch(fI(II.state, sI)), !0)
    }

    function OR(II, RI) {
      return MR(II, (sI => II.moveByChar(sI, RI)))
    }
    const lR = II => OR(II, !uI(II)),
      AR = II => OR(II, uI(II));

    function cR(II, RI) {
      return MR(II, (sI => II.moveByGroup(sI, RI)))
    }

    function zR(II, RI) {
      return MR(II, (sI => II.moveVertically(sI, RI)))
    }
    const JR = II => zR(II, !1),
      qR = II => zR(II, !0);

    function XR(II, RI) {
      return MR(II, (sI => II.moveVertically(sI, RI, sR(II).height)))
    }
    const wR = II => XR(II, !1),
      ER = II => XR(II, !0),
      kR = II => {
        let {
          state: RI,
          dispatch: sI
        } = II;
        return sI(fI(RI, {
          anchor: 0
        })), !0
      },
      bR = II => {
        let {
          state: RI,
          dispatch: sI
        } = II;
        return sI(fI(RI, {
          anchor: RI.doc.length
        })), !0
      },
      xR = II => {
        let {
          state: RI,
          dispatch: sI
        } = II;
        return sI(fI(RI, {
          anchor: RI.selection.main.anchor,
          head: 0
        })), !0
      },
      SR = II => {
        let {
          state: RI,
          dispatch: sI
        } = II;
        return sI(fI(RI, {
          anchor: RI.selection.main.anchor,
          head: RI.doc.length
        })), !0
      };

    function HR(II, RI) {
      let {
        state: sI
      } = II, WI = sI.selection, QI = sI.selection.AX.slice();
      for (let TI of sI.selection.AX) {
        let WI = sI.doc.lineAt(TI.head);
        if (RI ? WI.to < II.state.doc.length : WI.from > 0)
          for (let sI = TI;;) {
            let TI = II.moveVertically(sI, RI);
            if (TI.head < WI.from || TI.head > WI.to) {
              QI.some((II => II.head == TI.head)) || QI.push(TI);
              break
            }
            if (TI.head == sI.head) break;
            sI = TI
          }
      }
      return QI.length != WI.AX.length && (II.dispatch(fI(sI, eI.h.create(QI, QI.length - 1))), !0)
    }

    function pR(II, RI) {
      if (II.state.readOnly) return !1;
      let sI = "delete.selection",
        {
          state: WI
        } = II,
        QI = WI.changeByRange((WI => {
          let {
            from: QI,
            to: TI
          } = WI;
          if (QI == TI) {
            let eI = RI(WI);
            eI < QI ? (sI = "delete.backward", eI = vR(II, eI, !1)) : eI > QI && (sI = "delete.forward", eI = vR(II, eI, !0)), QI = Math.min(QI, eI), TI = Math.max(TI, eI)
          } else QI = vR(II, QI, !1), TI = vR(II, TI, !0);
          return QI == TI ? {
            range: WI
          } : {
            changes: {
              from: QI,
              to: TI
            },
            range: eI.h.cursor(QI, QI < WI.head ? -1 : 1)
          }
        }));
      return !QI.changes.empty && (II.dispatch(WI.update(QI, {
        scrollIntoView: !0,
        userEvent: sI,
        effects: "delete.selection" == sI ? gI.j.announce.of(WI.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function vR(II, RI, sI) {
      if (II instanceof gI.j)
        for (let WI of II.state.facet(gI.j.atomicRanges).map((RI => RI(II)))) WI.between(RI, RI, ((II, WI) => {
          II < RI && WI > RI && (RI = sI ? WI : II)
        }));
      return RI
    }
    const KR = (II, RI, sI) => pR(II, (WI => {
        let QI, TI, gI = WI.from,
          {
            state: OI
          } = II,
          lI = OI.doc.lineAt(gI);
        if (sI && !RI && gI > lI.from && gI < lI.from + 200 && !/[^ \t]/.test(QI = lI.text.slice(0, gI - lI.from))) {
          if ("\t" == QI[QI.length - 1]) return gI - 1;
          let II = (0, eI.W)(QI, OI.tabSize) % (0, MI.P)(OI) || (0, MI.P)(OI);
          for (let RI = 0; RI < II && " " == QI[QI.length - 1 - RI]; RI++) gI--;
          TI = gI
        } else TI = (0, eI.Z)(lI.text, gI - lI.from, RI, RI) + lI.from, TI == gI && lI.number != (RI ? OI.doc.lines : 1) ? TI += RI ? 1 : -1 : !RI && /[\ufe00-\ufe0f]/.test(lI.text.slice(TI - lI.from, gI - lI.from)) && (TI = (0, eI.Z)(lI.text, TI - lI.from, !1, !1) + lI.from);
        return TI
      })),
      rR = II => KR(II, !1, !0),
      dR = II => KR(II, !0, !1),
      jR = (II, RI) => pR(II, (sI => {
        let WI = sI.head,
          {
            state: QI
          } = II,
          TI = QI.doc.lineAt(WI),
          gI = QI.charCategorizer(WI);
        for (let II = null;;) {
          if (WI == (RI ? TI.to : TI.from)) {
            WI == sI.head && TI.number != (RI ? QI.doc.lines : 1) && (WI += RI ? 1 : -1);
            break
          }
          let MI = (0, eI.Z)(TI.text, WI - TI.from, RI) + TI.from,
            OI = TI.text.slice(Math.min(WI, MI) - TI.from, Math.max(WI, MI) - TI.from),
            lI = gI(OI);
          if (null != II && lI != II) break;
          " " == OI && WI == sI.head || (II = lI), WI = MI
        }
        return WI
      })),
      nR = II => jR(II, !1);

    function ZR(II) {
      let RI = [],
        sI = -1;
      for (let WI of II.selection.AX) {
        let QI = II.doc.lineAt(WI.from),
          TI = II.doc.lineAt(WI.to);
        if (WI.empty || WI.to != TI.from || (TI = II.doc.lineAt(WI.to - 1)), sI >= QI.number) {
          let II = RI[RI.length - 1];
          II.to = TI.to, II.AX.push(WI)
        } else RI.push({
          from: QI.from,
          to: TI.to,
          AX: [WI]
        });
        sI = TI.number + 1
      }
      return RI
    }

    function LR(II, RI, sI) {
      if (II.readOnly) return !1;
      let WI = [],
        QI = [];
      for (let TI of ZR(II)) {
        if (sI ? TI.to == II.doc.length : 0 == TI.from) continue;
        let RI = II.doc.lineAt(sI ? TI.to + 1 : TI.from - 1),
          gI = RI.length + 1;
        if (sI) {
          WI.push({
            from: TI.to,
            to: RI.to
          }, {
            from: TI.from,
            insert: RI.text + II.lineBreak
          });
          for (let RI of TI.AX) QI.push(eI.h.range(Math.min(II.doc.length, RI.anchor + gI), Math.min(II.doc.length, RI.head + gI)))
        } else {
          WI.push({
            from: RI.from,
            to: TI.from
          }, {
            from: TI.to,
            insert: II.lineBreak + RI.text
          });
          for (let II of TI.AX) QI.push(eI.h.range(II.anchor - gI, II.head - gI))
        }
      }
      return !!WI.length && (RI(II.update({
        changes: WI,
        scrollIntoView: !0,
        selection: eI.h.create(QI, II.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function CR(II, RI, sI) {
      if (II.readOnly) return !1;
      let WI = [];
      for (let TI of ZR(II)) sI ? WI.push({
        from: TI.from,
        insert: II.doc.slice(TI.from, TI.to) + II.lineBreak
      }) : WI.push({
        from: TI.to,
        insert: II.lineBreak + II.doc.slice(TI.from, TI.to)
      });
      let QI = II.changes(WI);
      return RI(II.update({
        changes: QI,
        selection: II.selection.map(QI, sI ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const FR = iR(!1);

    function iR(II) {
      return RI => {
        let {
          state: sI,
          dispatch: WI
        } = RI;
        if (sI.readOnly) return !1;
        let QI = sI.changeByRange((RI => {
          let {
            from: WI,
            to: QI
          } = RI, TI = sI.doc.lineAt(WI), gI = !II && WI == QI && function(II, RI) {
            if (/\(\)|\[\]|\{\}/.test(II.sliceDoc(RI - 1, RI + 1))) return {
              from: RI,
              to: RI
            };
            let sI, WI = (0, MI.ib)(II).resolveInner(RI),
              QI = WI.childBefore(RI),
              TI = WI.childAfter(RI);
            return QI && TI && QI.to <= RI && TI.from >= RI && (sI = QI.type.prop(OI.g.closedBy)) && sI.indexOf(TI.name) > -1 && II.doc.lineAt(QI.to).from == II.doc.lineAt(TI.from).from && !/\S/.test(II.sliceDoc(QI.to, TI.from)) ? {
              from: QI.to,
              to: TI.from
            } : null
          }(sI, WI);
          II && (WI = QI = (QI <= TI.to ? TI : sI.doc.lineAt(QI)).to);
          let lI = new MI.f(sI, {
              simulateBreak: WI,
              simulateDoubleBreak: !!gI
            }),
            AI = (0, MI.R)(lI, WI);
          for (null == AI && (AI = (0, eI.W)(/^\s*/.exec(sI.doc.lineAt(WI).text)[0], sI.tabSize)); QI < TI.to && /\s/.test(TI.text[QI - TI.from]);) QI++;
          gI ? ({
            from: WI,
            to: QI
          } = gI) : WI > TI.from && WI < TI.from + 100 && !/\S/.test(TI.text.slice(0, WI)) && (WI = TI.from);
          let cI = ["", (0, MI.X)(sI, AI)];
          return gI && cI.push((0, MI.X)(sI, lI.lineIndent(TI.from, -1))), {
            changes: {
              from: WI,
              to: QI,
              insert: eI.E.of(cI)
            },
            range: eI.h.cursor(WI + 1 + cI[1].length)
          }
        }));
        return WI(sI.update(QI, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function mR(II, RI) {
      let sI = -1;
      return II.changeByRange((WI => {
        let QI = [];
        for (let eI = WI.from; eI <= WI.to;) {
          let TI = II.doc.lineAt(eI);
          TI.number > sI && (WI.empty || WI.to > TI.from) && (RI(TI, QI, WI), sI = TI.number), eI = TI.to + 1
        }
        let TI = II.changes(QI);
        return {
          changes: QI,
          range: eI.h.range(TI.mapPos(WI.anchor, 1), TI.mapPos(WI.head, 1))
        }
      }))
    }
    const VR = II => {
        let {
          state: RI,
          dispatch: sI
        } = II;
        return !RI.readOnly && (sI(RI.update(mR(RI, ((II, sI) => {
          sI.push({
            from: II.from,
            insert: RI.facet(MI.Y)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      DR = II => {
        let {
          state: RI,
          dispatch: sI
        } = II;
        return !RI.readOnly && (sI(RI.update(mR(RI, ((II, sI) => {
          let WI = /^\s*/.exec(II.text)[0];
          if (!WI) return;
          let QI = (0, eI.W)(WI, RI.tabSize),
            TI = 0,
            gI = (0, MI.X)(RI, Math.max(0, QI - (0, MI.P)(RI)));
          for (; TI < WI.length && TI < gI.length && WI.charCodeAt(TI) == gI.charCodeAt(TI);) TI++;
          sI.push({
            from: II.from + TI,
            to: II.from + WI.length,
            insert: gI.slice(TI)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      BR = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: II => YI(II, (RI => yI(II.state, RI, !uI(II)))),
        shift: II => MR(II, (RI => yI(II.state, RI, !uI(II))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: II => YI(II, (RI => yI(II.state, RI, uI(II)))),
        shift: II => MR(II, (RI => yI(II.state, RI, uI(II))))
      }, {
        key: "Alt-ArrowUp",
        run: II => {
          let {
            state: RI,
            dispatch: sI
          } = II;
          return LR(RI, sI, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: II => {
          let {
            state: RI,
            dispatch: sI
          } = II;
          return CR(RI, sI, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: II => {
          let {
            state: RI,
            dispatch: sI
          } = II;
          return LR(RI, sI, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: II => {
          let {
            state: RI,
            dispatch: sI
          } = II;
          return CR(RI, sI, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: II => HR(II, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: II => HR(II, !0)
      }, {
        key: "Escape",
        run: II => {
          let {
            state: RI,
            dispatch: sI
          } = II, WI = RI.selection, QI = null;
          return WI.AX.length > 1 ? QI = eI.h.create([WI.main]) : WI.main.empty || (QI = eI.h.create([eI.h.cursor(WI.main.head)])), !!QI && (sI(fI(RI, QI)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: iR(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: II => {
          let {
            state: RI,
            dispatch: sI
          } = II, WI = ZR(RI).map((II => {
            let {
              from: sI,
              to: WI
            } = II;
            return eI.h.range(sI, Math.min(WI + 1, RI.doc.length))
          }));
          return sI(RI.update({
            selection: eI.h.create(WI),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: II => {
          let {
            state: RI,
            dispatch: sI
          } = II, WI = tI(RI.selection, (II => {
            let sI = (0, MI.ib)(RI),
              WI = sI.resolveStack(II.from, 1);
            if (II.empty) {
              let RI = sI.resolveStack(II.from, -1);
              RI.node.from >= WI.node.from && RI.node.to <= WI.node.to && (WI = RI)
            }
            for (let RI = WI; RI; RI = RI.next) {
              let {
                node: sI
              } = RI;
              if ((sI.from < II.from && sI.to >= II.to || sI.to > II.to && sI.from <= II.from) && RI.next) return eI.h.range(sI.to, sI.from)
            }
            return II
          }));
          return !WI.eq(RI.selection) && (sI(fI(RI, WI)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: DR
      }, {
        key: "Mod-]",
        run: VR
      }, {
        key: "Mod-Alt-\\",
        run: II => {
          let {
            state: RI,
            dispatch: sI
          } = II;
          if (RI.readOnly) return !1;
          let WI = Object.create(null),
            QI = new MI.f(RI, {
              overrideIndentation: II => {
                let RI = WI[II];
                return null == RI ? -1 : RI
              }
            }),
            TI = mR(RI, ((II, sI, TI) => {
              let eI = (0, MI.R)(QI, II.from);
              if (null == eI) return;
              /\S/.test(II.text) || (eI = 0);
              let gI = /^\s*/.exec(II.text)[0],
                OI = (0, MI.X)(RI, eI);
              (gI != OI || TI.from < II.from + gI.length) && (WI[II.from] = eI, sI.push({
                from: II.from,
                to: II.from + gI.length,
                insert: OI
              }))
            }));
          return TI.changes.empty || sI(RI.update(TI, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: II => {
          if (II.state.readOnly) return !1;
          let {
            state: RI
          } = II, sI = RI.changes(ZR(RI).map((II => {
            let {
              from: sI,
              to: WI
            } = II;
            return sI > 0 ? sI-- : WI < RI.doc.length && WI++, {
              from: sI,
              to: WI
            }
          }))), WI = tI(RI.selection, (RI => {
            let sI;
            if (II.lineWrapping) {
              let WI = II.lineBlockAt(RI.head),
                QI = II.coordsAtPos(RI.head, RI.assoc || 1);
              QI && (sI = WI.bottom + II.documentTop - QI.bottom + II.defaultLineHeight / 2)
            }
            return II.moveVertically(RI, !0, sI)
          })).map(sI);
          return II.dispatch({
            changes: sI,
            selection: WI,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: II => {
          let {
            state: RI,
            dispatch: sI
          } = II;
          return gR(RI, sI, !1)
        }
      }, {
        key: "Mod-/",
        run: II => {
          let {
            state: RI
          } = II, sI = RI.doc.lineAt(RI.selection.main.from), WI = JI(II.state, sI.from);
          return WI.line ? AI(II) : !!WI.block && zI(II)
        }
      }, {
        key: "Alt-A",
        run: cI
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: II => (II.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: NI,
        shift: lR,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: II => oI(II, !uI(II)),
        shift: II => cR(II, !uI(II)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: II => YI(II, (RI => eR(II, RI, !uI(II)))),
        shift: II => MR(II, (RI => eR(II, RI, !uI(II)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: aI,
        shift: AR,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: II => oI(II, uI(II)),
        shift: II => cR(II, uI(II)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: II => YI(II, (RI => eR(II, RI, uI(II)))),
        shift: II => MR(II, (RI => eR(II, RI, uI(II)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: IR,
        shift: JR,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: kR,
        shift: xR
      }, {
        mac: "Ctrl-ArrowUp",
        run: QR,
        shift: wR
      }, {
        key: "ArrowDown",
        run: RR,
        shift: qR,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: bR,
        shift: SR
      }, {
        mac: "Ctrl-ArrowDown",
        run: TR,
        shift: ER
      }, {
        key: "PageUp",
        run: QR,
        shift: wR
      }, {
        key: "PageDown",
        run: TR,
        shift: ER
      }, {
        key: "Home",
        run: II => YI(II, (RI => eR(II, RI, !1))),
        shift: II => MR(II, (RI => eR(II, RI, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: kR,
        shift: xR
      }, {
        key: "End",
        run: II => YI(II, (RI => eR(II, RI, !0))),
        shift: II => MR(II, (RI => eR(II, RI, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: bR,
        shift: SR
      }, {
        key: "Enter",
        run: FR,
        shift: FR
      }, {
        key: "Mod-a",
        run: II => {
          let {
            state: RI,
            dispatch: sI
          } = II;
          return sI(RI.update({
            selection: {
              anchor: 0,
              head: RI.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: rR,
        shift: rR,
        preventDefault: !0
      }, {
        key: "Delete",
        run: dR,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: nR,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: II => jR(II, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: II => pR(II, (RI => {
          let sI = II.moveToLineBoundary(RI, !1).head;
          return RI.head > sI ? sI : Math.max(0, RI.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: II => pR(II, (RI => {
          let sI = II.moveToLineBoundary(RI, !0).head;
          return RI.head < sI ? sI : Math.min(II.state.doc.length, RI.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: NI,
        shift: lR,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: aI,
        shift: AR
      }, {
        key: "Ctrl-p",
        run: IR,
        shift: JR
      }, {
        key: "Ctrl-n",
        run: RR,
        shift: qR
      }, {
        key: "Ctrl-a",
        run: II => YI(II, (RI => eI.h.cursor(II.lineBlockAt(RI.head).from, 1))),
        shift: II => MR(II, (RI => eI.h.cursor(II.lineBlockAt(RI.head).from)))
      }, {
        key: "Ctrl-e",
        run: II => YI(II, (RI => eI.h.cursor(II.lineBlockAt(RI.head).to, -1))),
        shift: II => MR(II, (RI => eI.h.cursor(II.lineBlockAt(RI.head).to)))
      }, {
        key: "Ctrl-d",
        run: dR
      }, {
        key: "Ctrl-h",
        run: rR
      }, {
        key: "Ctrl-k",
        run: II => pR(II, (RI => {
          let sI = II.lineBlockAt(RI.head).to;
          return RI.head < sI ? sI : Math.min(II.state.doc.length, RI.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: nR
      }, {
        key: "Ctrl-o",
        run: II => {
          let {
            state: RI,
            dispatch: sI
          } = II;
          if (RI.readOnly) return !1;
          let WI = RI.changeByRange((II => ({
            changes: {
              from: II.from,
              to: II.to,
              insert: eI.E.of(["", ""])
            },
            range: eI.h.cursor(II.from)
          })));
          return sI(RI.update(WI, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: II => {
          let {
            state: RI,
            dispatch: sI
          } = II;
          if (RI.readOnly) return !1;
          let WI = RI.changeByRange((II => {
            if (!II.empty || 0 == II.from || II.from == RI.doc.length) return {
              range: II
            };
            let sI = II.from,
              WI = RI.doc.lineAt(sI),
              QI = sI == WI.from ? sI - 1 : (0, eI.Z)(WI.text, sI - WI.from, !1) + WI.from,
              TI = sI == WI.to ? sI + 1 : (0, eI.Z)(WI.text, sI - WI.from, !0) + WI.from;
            return {
              changes: {
                from: QI,
                to: TI,
                insert: RI.doc.slice(sI, TI).append(RI.doc.slice(QI, sI))
              },
              range: eI.h.cursor(TI)
            }
          }));
          return !WI.changes.empty && (sI(RI.update(WI, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: TR
      }].map((II => ({
        mac: II.key,
        run: II.run,
        shift: II.shift
      }))))),
      tR = {
        key: "Tab",
        run: VR,
        shift: DR
      };
    var fR = sI(56108),
      YR = sI(56059),
      UR = sI(56115),
      GR = function(II) {
        void 0 === II && (II = {});
        var {
          crosshairCursor: RI = !1
        } = II, sI = [];
        !1 !== II.closeBracketsKeymap && (sI = sI.concat(YR.f)), !1 !== II.defaultKeymap && (sI = sI.concat(BR)), !1 !== II.searchKeymap && (sI = sI.concat(fR.h)), !1 !== II.historyKeymap && (sI = sI.concat(BI)), !1 !== II.foldKeymap && (sI = sI.concat(MI.J)), !1 !== II.completionKeymap && (sI = sI.concat(YR.n)), !1 !== II.lintKeymap && (sI = sI.concat(UR.e));
        var WI = [];
        return !1 !== II.lineNumbers && WI.push((0, gI.J)()), !1 !== II.highlightActiveLineGutter && WI.push((0, gI.A)()), !1 !== II.highlightSpecialChars && WI.push((0, gI.E)()), !1 !== II.history && WI.push(function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [SI, xI.of(II), gI.j.domEventHandlers({
            beforeinput(II, RI) {
              let sI = "historyUndo" == II.inputType ? pI : "historyRedo" == II.inputType ? vI : null;
              return !!sI && (II.preventDefault(), sI(RI))
            }
          })]
        }()), !1 !== II.foldGutter && WI.push((0, MI.F)()), !1 !== II.drawSelection && WI.push((0, gI.t)()), !1 !== II.dropCursor && WI.push((0, gI.u)()), !1 !== II.allowMultipleSelections && WI.push(eI.j.allowMultipleSelections.of(!0)), !1 !== II.indentOnInput && WI.push((0, MI.V)()), !1 !== II.syntaxHighlighting && WI.push((0, MI.db)(MI.t, {
          fallback: !0
        })), !1 !== II.bracketMatching && WI.push((0, MI.m)()), !1 !== II.closeBrackets && WI.push((0, YR.g)()), !1 !== II.autocompletion && WI.push((0, YR.b)()), !1 !== II.rectangularSelection && WI.push((0, gI.R)()), !1 !== RI && WI.push((0, gI.r)()), !1 !== II.highlightActiveLine && WI.push((0, gI.D)()), !1 !== II.highlightSelectionMatches && WI.push((0, fR.e)()), II.tabSize && "number" === typeof II.tabSize && WI.push(MI.Y.of(" ".repeat(II.tabSize))), WI.concat([gI.H.of(sI.flat())]).filter(Boolean)
      },
      uR = sI(56086);
    const NR = "#e5c07b",
      aR = "#e06c75",
      oR = "#56b6c2",
      PR = "#ffffff",
      yR = "#abb2bf",
      hR = "#7d8799",
      Is = "#61afef",
      Rs = "#98c379",
      ss = "#d19a66",
      Ws = "#c678dd",
      Qs = "#21252b",
      Ts = "#2c313a",
      es = "#282c34",
      gs = "#353a42",
      Ms = "#3E4451",
      Os = "#528bff",
      ls = gI.j.theme({
        "&": {
          color: yR,
          backgroundColor: es
        },
        ".cm-content": {
          caretColor: Os
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Os
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: Ms
        },
        ".cm-panels": {
          backgroundColor: Qs,
          color: yR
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
          backgroundColor: es,
          color: hR,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Ts
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: gs
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: gs,
          borderBottomColor: gs
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Ts,
            color: yR
          }
        }
      }, {
        dark: !0
      }),
      As = MI.e.define([{
        tag: uR.m.keyword,
        color: Ws
      }, {
        tag: [uR.m.name, uR.m.deleted, uR.m.character, uR.m.propertyName, uR.m.macroName],
        color: aR
      }, {
        tag: [uR.m.function(uR.m.variableName), uR.m.labelName],
        color: Is
      }, {
        tag: [uR.m.color, uR.m.constant(uR.m.name), uR.m.standard(uR.m.name)],
        color: ss
      }, {
        tag: [uR.m.definition(uR.m.name), uR.m.separator],
        color: yR
      }, {
        tag: [uR.m.typeName, uR.m.className, uR.m.number, uR.m.changed, uR.m.annotation, uR.m.modifier, uR.m.self, uR.m.namespace],
        color: NR
      }, {
        tag: [uR.m.operator, uR.m.operatorKeyword, uR.m.url, uR.m.escape, uR.m.regexp, uR.m.link, uR.m.special(uR.m.string)],
        color: oR
      }, {
        tag: [uR.m.meta, uR.m.comment],
        color: hR
      }, {
        tag: uR.m.strong,
        fontWeight: "bold"
      }, {
        tag: uR.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: uR.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: uR.m.link,
        color: hR,
        textDecoration: "underline"
      }, {
        tag: uR.m.heading,
        fontWeight: "bold",
        color: aR
      }, {
        tag: [uR.m.atom, uR.m.bool, uR.m.special(uR.m.variableName)],
        color: ss
      }, {
        tag: [uR.m.processingInstruction, uR.m.string, uR.m.inserted],
        color: Rs
      }, {
        tag: uR.m.invalid,
        color: PR
      }]),
      cs = [ls, (0, MI.db)(As)];
    var zs = gI.j.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class qs {
      constructor(II, RI) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = RI, this.timeoutMS = RI, this.callbacks.push(II)
      }
      nA() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var II = this.callbacks.slice();
          this.callbacks.length = 0, II.forEach((II => {
            try {
              II()
            } catch (RI) {
              console.error("TimeoutLatch callback error:", RI)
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
    class Xs {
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
            II.nA(), II.isDone && this.remove(II)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var ws = null,
      Es = eI.b.define(),
      ks = [];

    function bs(II) {
      var {
        value: RI,
        selection: sI,
        onChange: WI,
        onStatistics: QI,
        onCreateEditor: MI,
        onUpdate: OI,
        extensions: lI = ks,
        autoFocus: AI,
        theme: cI = "light",
        height: zI = null,
        minHeight: JI = null,
        maxHeight: qI = null,
        width: XI = null,
        minWidth: wI = null,
        maxWidth: EI = null,
        placeholder: kI = "",
        editable: bI = !0,
        readOnly: xI = !1,
        indentWithTab: SI = !0,
        basicSetup: HI = !0,
        root: pI,
        initialState: vI
      } = II, [KI, rI] = (0, TI.useState)(), [dI, jI] = (0, TI.useState)(), [nI, ZI] = (0, TI.useState)(), LI = (0, TI.useState)((() => ({
        current: null
      })))[0], CI = (0, TI.useState)((() => ({
        current: null
      })))[0], FI = gI.j.theme({
        "&": {
          height: zI,
          minHeight: JI,
          maxHeight: qI,
          width: XI,
          minWidth: wI,
          maxWidth: EI
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), iI = gI.j.updateListener.of((II => {
        if (II.docChanged && "function" === typeof WI && !II.transactions.some((II => II.annotation(Es)))) {
          LI.current ? LI.current.reset() : (LI.current = new qs((() => {
            if (CI.current) {
              var II = CI.current;
              CI.current = null, II()
            }
            LI.current = null
          }), 200), ("undefined" === typeof window ? new Xs : (ws || (ws = new Xs), ws)).add(LI.current));
          var RI = II.state.doc.toString();
          WI(RI, II)
        }
        QI && QI((II => ({
          line: II.state.doc.lineAt(II.state.selection.main.from),
          lineCount: II.state.doc.lines,
          lineBreak: II.state.lineBreak,
          length: II.state.doc.length,
          readOnly: II.state.readOnly,
          tabSize: II.state.tabSize,
          selection: II.state.selection,
          selectionAsSingle: II.state.selection.asSingle().main,
          AX: II.state.selection.AX,
          selectionCode: II.state.sliceDoc(II.state.selection.main.from, II.state.selection.main.to),
          selections: II.state.selection.AX.map((RI => II.state.sliceDoc(RI.from, RI.to))),
          selectedText: II.state.selection.AX.some((II => !II.empty))
        }))(II))
      })), mI = function(II) {
        void 0 === II && (II = {});
        var {
          indentWithTab: RI = !0,
          editable: sI = !0,
          readOnly: WI = !1,
          theme: QI = "light",
          placeholder: TI = "",
          basicSetup: MI = !0
        } = II, OI = [];
        switch (RI && OI.unshift(gI.H.of([tR])), MI && ("boolean" === typeof MI ? OI.unshift(GR()) : OI.unshift(GR(MI))), TI && OI.unshift((0, gI.O)(TI)), QI) {
          case "light":
            OI.push(zs);
            break;
          case "dark":
            OI.push(cs);
            break;
          case "none":
            break;
          default:
            OI.push(QI)
        }
        return !1 === sI && OI.push(gI.j.editable.of(!1)), WI && OI.push(eI.j.readOnly.of(!0)), [...OI]
      }({
        theme: cI,
        editable: bI,
        readOnly: xI,
        placeholder: kI,
        indentWithTab: SI,
        basicSetup: HI
      }), VI = [iI, FI, ...mI];
      return OI && "function" === typeof OI && VI.push(gI.j.updateListener.of(OI)), VI = VI.concat(lI), (0, TI.useLayoutEffect)((() => {
        if (KI && !nI) {
          var II = {
              doc: RI,
              selection: sI,
              extensions: VI
            },
            WI = vI ? eI.j.fromJSON(vI.json, II, vI.fields) : eI.j.create(II);
          if (ZI(WI), !dI) {
            var QI = new gI.j({
              state: WI,
              parent: KI,
              root: pI
            });
            jI(QI), MI && MI(QI, WI)
          }
        }
        return () => {
          dI && (ZI(void 0), jI(void 0))
        }
      }), [KI, nI]), (0, TI.useEffect)((() => {
        II.container && rI(II.container)
      }), [II.container]), (0, TI.useEffect)((() => () => {
        dI && (dI.destroy(), jI(void 0)), LI.current && (LI.current.cancel(), LI.current = null)
      }), [dI]), (0, TI.useEffect)((() => {
        AI && dI && dI.focus()
      }), [AI, dI]), (0, TI.useEffect)((() => {
        dI && dI.dispatch({
          effects: eI.y.reconfigure.of(VI)
        })
      }), [cI, lI, zI, JI, qI, XI, wI, EI, kI, bI, xI, SI, HI, WI, OI]), (0, TI.useEffect)((() => {
        if (void 0 !== RI) {
          var II = dI ? dI.state.doc.toString() : "";
          if (dI && RI !== II) {
            var sI = () => {
              dI && RI !== dI.state.doc.toString() && dI.dispatch({
                changes: {
                  from: 0,
                  to: dI.state.doc.toString().length,
                  insert: RI || ""
                },
                annotations: [Es.of(!0)]
              })
            };
            LI.current && !LI.current.isDone ? CI.current = sI : sI()
          }
        }
      }), [RI, dI]), {
        state: nI,
        setState: ZI,
        view: dI,
        setView: jI,
        container: KI,
        setContainer: rI
      }
    }
    var xs = sI(1575),
      Ss = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      Hs = (0, TI.forwardRef)(((II, RI) => {
        var {
          className: sI,
          value: eI = "",
          selection: gI,
          extensions: MI = [],
          onChange: OI,
          onStatistics: lI,
          onCreateEditor: AI,
          onUpdate: cI,
          autoFocus: zI,
          theme: JI = "light",
          height: qI,
          minHeight: XI,
          maxHeight: wI,
          width: EI,
          minWidth: kI,
          maxWidth: bI,
          basicSetup: xI,
          placeholder: SI,
          indentWithTab: HI,
          editable: pI,
          readOnly: vI,
          root: KI,
          initialState: rI
        } = II, dI = (0, QI.c)(II, Ss), jI = (0, TI.useRef)(null), {
          state: nI,
          view: ZI,
          container: LI,
          setContainer: CI
        } = bs({
          root: KI,
          value: eI,
          autoFocus: zI,
          theme: JI,
          height: qI,
          minHeight: XI,
          maxHeight: wI,
          width: EI,
          minWidth: kI,
          maxWidth: bI,
          basicSetup: xI,
          placeholder: SI,
          indentWithTab: HI,
          editable: pI,
          readOnly: vI,
          selection: gI,
          onChange: OI,
          onStatistics: lI,
          onCreateEditor: AI,
          onUpdate: cI,
          extensions: MI,
          initialState: rI
        });
        (0, TI.useImperativeHandle)(RI, (() => ({
          editor: jI.current,
          state: nI,
          view: ZI
        })), [jI, LI, nI, ZI]);
        var FI = (0, TI.useCallback)((II => {
          jI.current = II, CI(II)
        }), [CI]);
        if ("string" !== typeof eI) throw new Error("value must be typeof string but got " + typeof eI);
        var iI = "string" === typeof JI ? "cm-theme-" + JI : "cm-theme";
        return (0, xs.jsx)("div", (0, WI.b)({
          ref: FI,
          className: iI + (sI ? " " + sI : "")
        }, dI))
      }));
    Hs.displayName = "CodeMirror";
    const ps = Hs
  },
  56073: (II, RI, sI) => {
    function WI() {
      var II = arguments[0];
      "string" == typeof II && (II = document.createElement(II));
      var RI = 1,
        sI = arguments[1];
      if (sI && "object" == typeof sI && null == sI.nodeType && !Array.isArray(sI)) {
        for (var WI in sI)
          if (Object.prototype.hasOwnProperty.call(sI, WI)) {
            var TI = sI[WI];
            "string" == typeof TI ? II.setAttribute(WI, TI) : null != TI && (II[WI] = TI)
          } RI++
      }
      for (; RI < arguments.length; RI++) QI(II, arguments[RI]);
      return II
    }

    function QI(II, RI) {
      if ("string" == typeof RI) II.appendChild(document.createTextNode(RI));
      else if (null == RI);
      else if (null != RI.nodeType) II.appendChild(RI);
      else {
        if (!Array.isArray(RI)) throw new RangeError("Unsupported child node: " + RI);
        for (var sI = 0; sI < RI.length; sI++) QI(II, RI[sI])
      }
    }
    sI.d(RI, {
      e: () => WI
    })
  },
  56071: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI
    });
    const WI = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      QI = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      TI = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class eI {
      constructor(II, RI) {
        this.rules = [];
        let {
          finish: sI
        } = RI || {};

        function WI(II) {
          return /^@/.test(II) ? [II] : II.split(/,\s*/)
        }

        function QI(II, RI, TI, eI) {
          let gI = [],
            MI = /^@(\w+)\b/.exec(II[0]),
            OI = MI && "keyframes" == MI[1];
          if (MI && null == RI) return TI.push(II[0] + ";");
          for (let sI in RI) {
            let eI = RI[sI];
            if (/&/.test(sI)) QI(sI.split(/,\s*/).map((RI => II.map((II => RI.replace(/&/, II))))).reduce(((II, RI) => II.concat(RI))), eI, TI);
            else if (eI && "object" == typeof eI) {
              if (!MI) throw new RangeError("The value of a property (" + sI + ") should be a primitive value.");
              QI(WI(sI), eI, gI, OI)
            } else null != eI && gI.push(sI.replace(/_.*/, "").replace(/[A-Z]/g, (II => "-" + II.toLowerCase())) + ": " + eI + ";")
          }(gI.length || OI) && TI.push((!sI || MI || eI ? II : II.map(sI)).join(", ") + " {" + gI.join(" ") + "}")
        }
        for (let TI in II) QI(WI(TI), II[TI], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let II = TI[WI] || 1;
        return TI[WI] = II + 1, "\u037c" + II.toString(36)
      }
      static mount(II, RI, sI) {
        let WI = II[QI],
          TI = sI && sI.nonce;
        WI ? TI && WI.setNonce(TI) : WI = new MI(II, TI), WI.mount(Array.isArray(RI) ? RI : [RI], II)
      }
    }
    let gI = new Map;
    class MI {
      constructor(II, RI) {
        let sI = II.ownerDocument || II,
          WI = sI.defaultView;
        if (!II.head && II.adoptedStyleSheets && WI.CSSStyleSheet) {
          let RI = gI.get(sI);
          if (RI) return II[QI] = RI;
          this.sheet = new WI.CSSStyleSheet, gI.set(sI, this)
        } else this.styleTag = sI.createElement("style"), RI && this.styleTag.setAttribute("nonce", RI);
        this.modules = [], II[QI] = this
      }
      mount(II, RI) {
        let sI = this.sheet,
          WI = 0,
          QI = 0;
        for (let TI = 0; TI < II.length; TI++) {
          let RI = II[TI],
            eI = this.modules.indexOf(RI);
          if (eI < QI && eI > -1 && (this.modules.splice(eI, 1), QI--, eI = -1), -1 == eI) {
            if (this.modules.splice(QI++, 0, RI), sI)
              for (let II = 0; II < RI.rules.length; II++) sI.insertRule(RI.rules[II], WI++)
          } else {
            for (; QI < eI;) WI += this.modules[QI++].rules.length;
            WI += RI.rules.length, QI++
          }
        }
        if (sI) RI.adoptedStyleSheets.indexOf(this.sheet) < 0 && (RI.adoptedStyleSheets = [this.sheet, ...RI.adoptedStyleSheets]);
        else {
          let II = "";
          for (let RI = 0; RI < this.modules.length; RI++) II += this.modules[RI].getRules() + "\n";
          this.styleTag.textContent = II;
          let sI = RI.head || RI;
          this.styleTag.parentNode != sI && sI.insertBefore(this.styleTag, sI.firstChild)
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