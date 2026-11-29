export const id = 613;
export const ids = [613];
export const modules = {
  53726: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => FR,
      g: () => WR,
      i: () => QR,
      m: () => iX,
      o: () => xR,
      s: () => LX,
      t: () => hR
    });
    var fX = CX(53734),
      aX = CX(53743),
      nX = CX(53750);
    class AX {
      constructor(XX, RX, CX, fX) {
        this.state = XX, this.pos = RX, this.explicit = CX, this.view = fX, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(XX) {
        let RX = (0, nX.mb)(this.state).resolveInner(this.pos, -1);
        for (; RX && XX.indexOf(RX.name) < 0;) RX = RX.parent;
        return RX ? {
          from: RX.from,
          to: this.pos,
          text: this.state.sliceDoc(RX.from, this.pos),
          type: RX.type
        } : null
      }
      matchBefore(XX) {
        let RX = this.state.doc.lineAt(this.pos),
          CX = Math.max(RX.from, this.pos - 250),
          fX = RX.text.slice(CX - RX.from, this.pos - RX.from),
          aX = fX.search(hX(XX, !1));
        return aX < 0 ? null : {
          from: CX + aX,
          to: this.pos,
          text: fX.slice(aX)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(XX, RX, CX) {
        "abort" == XX && this.abortListeners && (this.abortListeners.push(RX), CX && CX.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function oX(XX) {
      let RX = Object.keys(XX).join(""),
        CX = /\w/.test(RX);
      return CX && (RX = RX.replace(/\w/g, "")), `[${CX?"\\w":""}${RX.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function iX(XX) {
      let RX = XX.map((XX => "string" == typeof XX ? {
          label: XX
        } : XX)),
        [CX, fX] = RX.every((XX => /^\w+$/.test(XX.label))) ? [/\w*$/, /\w+$/] : function(XX) {
          let RX = Object.create(null),
            CX = Object.create(null);
          for (let {
              label: aX
            }
            of XX) {
            RX[aX[0]] = !0;
            for (let XX = 1; XX < aX.length; XX++) CX[aX[XX]] = !0
          }
          let fX = oX(RX) + oX(CX) + "*$";
          return [new RegExp("^" + fX), new RegExp(fX)]
        }(RX);
      return XX => {
        let aX = XX.matchBefore(fX);
        return aX || XX.explicit ? {
          from: aX ? aX.from : XX.pos,
          options: RX,
          validFor: CX
        } : null
      }
    }

    function LX(XX, RX) {
      return CX => {
        for (let RX = (0, nX.mb)(CX.state).resolveInner(CX.pos, -1); RX; RX = RX.parent) {
          if (XX.indexOf(RX.name) > -1) return null;
          if (RX.type.isTop) break
        }
        return RX(CX)
      }
    }
    class cX {
      constructor(XX, RX, CX, fX) {
        this.completion = XX, this.source = RX, this.match = CX, this.score = fX
      }
    }

    function dX(XX) {
      return XX.selection.main.from
    }

    function hX(XX, RX) {
      var CX;
      let {
        source: fX
      } = XX, aX = RX && "^" != fX[0], nX = "$" != fX[fX.length - 1];
      return aX || nX ? new RegExp(`${aX?"^":""}(?:${fX})${nX?"$":""}`, null !== (CX = XX.flags) && void 0 !== CX ? CX : XX.ignoreCase ? "i" : "") : XX
    }
    const PX = fX.d.define();

    function GX(XX, RX, CX, aX) {
      let {
        main: nX
      } = XX.selection, AX = CX - nX.from, oX = aX - nX.from;
      return {
        ...XX.changeByRange((iX => {
          if (iX != nX && CX != aX && XX.sliceDoc(iX.from + AX, iX.from + oX) != XX.sliceDoc(CX, aX)) return {
            range: iX
          };
          let LX = XX.toText(RX);
          return {
            changes: {
              from: iX.from + AX,
              to: aX == nX.from ? iX.to : iX.from + oX,
              insert: LX
            },
            range: fX.o.cursor(iX.from + AX + LX.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const NX = new WeakMap;

    function eX(XX) {
      if (!Array.isArray(XX)) return XX;
      let RX = NX.get(XX);
      return RX || NX.set(XX, RX = iX(XX)), RX
    }
    const bX = fX.I.define(),
      QX = fX.I.define();
    class TX {
      constructor(XX) {
        this.pattern = XX, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let RX = 0; RX < XX.length;) {
          let CX = (0, fX.R)(XX, RX),
            aX = (0, fX.S)(CX);
          this.chars.push(CX);
          let nX = XX.slice(RX, RX + aX),
            AX = nX.toUpperCase();
          this.folded.push((0, fX.R)(AX == nX ? nX.toLowerCase() : AX, 0)), RX += aX
        }
        this.astral = XX.length != this.chars.length
      }
      ret(XX, RX) {
        return this.score = XX, this.matched = RX, this
      }
      match(XX) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (XX.length < this.pattern.length) return null;
        let {
          chars: RX,
          folded: CX,
          any: aX,
          precise: nX,
          byWord: AX
        } = this;
        if (1 == RX.length) {
          let aX = (0, fX.R)(XX, 0),
            nX = (0, fX.S)(aX),
            AX = nX == XX.length ? 0 : -100;
          if (aX == RX[0]);
          else {
            if (aX != CX[0]) return null;
            AX += -200
          }
          return this.ret(AX, [0, nX])
        }
        let oX = XX.indexOf(this.pattern);
        if (0 == oX) return this.ret(XX.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let iX = RX.length,
          LX = 0;
        if (oX < 0) {
          for (let nX = 0, AX = Math.min(XX.length, 200); nX < AX && LX < iX;) {
            let AX = (0, fX.R)(XX, nX);
            AX != RX[LX] && AX != CX[LX] || (aX[LX++] = nX), nX += (0, fX.S)(AX)
          }
          if (LX < iX) return null
        }
        let cX = 0,
          dX = 0,
          hX = !1,
          PX = 0,
          GX = -1,
          NX = -1,
          eX = /[a-z]/.test(XX),
          bX = !0;
        for (let QX = 0, TX = Math.min(XX.length, 200), uX = 0; QX < TX && dX < iX;) {
          let aX = (0, fX.R)(XX, QX);
          oX < 0 && (cX < iX && aX == RX[cX] && (nX[cX++] = QX), PX < iX && (aX == RX[PX] || aX == CX[PX] ? (0 == PX && (GX = QX), NX = QX + 1, PX++) : PX = 0));
          let LX, TX = aX < 255 ? aX >= 48 && aX <= 57 || aX >= 97 && aX <= 122 ? 2 : aX >= 65 && aX <= 90 ? 1 : 0 : (LX = (0, fX.db)(aX)) != LX.toLowerCase() ? 1 : LX != LX.toUpperCase() ? 2 : 0;
          (!QX || 1 == TX && eX || 0 == uX && 0 != TX) && (RX[dX] == aX || CX[dX] == aX && (hX = !0) ? AX[dX++] = QX : AX.length && (bX = !1)), uX = TX, QX += (0, fX.S)(aX)
        }
        return dX == iX && 0 == AX[0] && bX ? this.result((hX ? -200 : 0) - 100, AX, XX) : PX == iX && 0 == GX ? this.ret(-200 - XX.length + (NX == XX.length ? 0 : -100), [0, NX]) : oX > -1 ? this.ret(-700 - XX.length, [oX, oX + this.pattern.length]) : PX == iX ? this.ret(-900 - XX.length, [GX, NX]) : dX == iX ? this.result((hX ? -200 : 0) - 100 - 700 + (bX ? 0 : -1100), AX, XX) : 2 == RX.length ? null : this.result((aX[0] ? -700 : 0) - 200 - 1100, aX, XX)
      }
      result(XX, RX, CX) {
        let aX = [],
          nX = 0;
        for (let AX of RX) {
          let XX = AX + (this.astral ? (0, fX.S)((0, fX.R)(CX, AX)) : 1);
          nX && aX[nX - 1] == AX ? aX[nX - 1] = XX : (aX[nX++] = AX, aX[nX++] = XX)
        }
        return this.ret(XX - CX.length, aX)
      }
    }
    class uX {
      constructor(XX) {
        this.pattern = XX, this.matched = [], this.score = 0, this.folded = XX.toLowerCase()
      }
      match(XX) {
        if (XX.length < this.pattern.length) return null;
        let RX = XX.slice(0, this.pattern.length),
          CX = RX == this.pattern ? 0 : RX.toLowerCase() == this.folded ? -200 : null;
        return null == CX ? null : (this.matched = [0, RX.length], this.score = CX + (XX.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const jX = fX.u.define({
      combine: XX => (0, fX.W)(XX, {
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
        positionInfo: zX,
        filterStrict: !1,
        compareCompletions: (XX, RX) => (XX.sortText || XX.label).localeCompare(RX.sortText || RX.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (XX, RX) => XX && RX,
        closeOnBlur: (XX, RX) => XX && RX,
        icons: (XX, RX) => XX && RX,
        tooltipClass: (XX, RX) => CX => SX(XX(CX), RX(CX)),
        optionClass: (XX, RX) => CX => SX(XX(CX), RX(CX)),
        addToOptions: (XX, RX) => XX.concat(RX),
        filterStrict: (XX, RX) => XX || RX
      })
    });

    function SX(XX, RX) {
      return XX ? RX ? XX + " " + RX : XX : RX
    }

    function zX(XX, RX, CX, fX, nX, AX) {
      let oX, iX, LX = XX.textDirection == aX.e.RTL,
        cX = LX,
        dX = !1,
        hX = "top",
        PX = RX.left - nX.left,
        GX = nX.right - RX.right,
        NX = fX.right - fX.left,
        eX = fX.bottom - fX.top;
      if (cX && PX < Math.min(NX, GX) ? cX = !1 : !cX && GX < Math.min(NX, PX) && (cX = !0), NX <= (cX ? PX : GX)) oX = Math.max(nX.top, Math.min(CX.top, nX.bottom - eX)) - RX.top, iX = Math.min(400, cX ? PX : GX);
      else {
        dX = !0, iX = Math.min(400, (LX ? RX.right : nX.right - RX.left) - 30);
        let XX = nX.bottom - RX.bottom;
        XX >= eX || XX > RX.top ? oX = CX.bottom - RX.top : (hX = "bottom", oX = RX.bottom - CX.top)
      }
      return {
        style: `${hX}: ${oX/((RX.bottom-RX.top)/AX.offsetHeight)}px; max-width: ${iX/((RX.right-RX.left)/AX.offsetWidth)}px`,
        class: "cm-completionInfo-" + (dX ? LX ? "left-narrow" : "right-narrow" : cX ? "left" : "right")
      }
    }
    const WX = fX.I.define();

    function ZX(XX, RX, CX) {
      if (XX <= CX) return {
        from: 0,
        to: XX
      };
      if (RX < 0 && (RX = 0), RX <= XX >> 1) {
        let XX = Math.floor(RX / CX);
        return {
          from: XX * CX,
          to: (XX + 1) * CX
        }
      }
      let fX = Math.floor((XX - RX) / CX);
      return {
        from: XX - (fX + 1) * CX,
        to: XX - fX * CX
      }
    }
    class JX {
      constructor(XX, RX, CX) {
        this.view = XX, this.stateField = RX, this.applyCompletion = CX, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: XX => this.placeInfo(XX),
          key: this
        }, this.space = null, this.currentClass = "";
        let fX = XX.state.field(RX),
          {
            options: aX,
            selected: nX
          } = fX.open,
          AX = XX.state.facet(jX);
        this.optionContent = function(XX) {
          let RX = XX.addToOptions.slice();
          return XX.icons && RX.push({
            render(XX) {
              let RX = document.createElement("div");
              return RX.classList.add("cm-completionIcon"), XX.type && RX.classList.add(...XX.type.split(/\s+/g).map((XX => "cm-completionIcon-" + XX))), RX.setAttribute("aria-hidden", "true"), RX
            },
            position: 20
          }), RX.push({
            render(XX, RX, CX, fX) {
              let aX = document.createElement("span");
              aX.className = "cm-completionLabel";
              let nX = XX.displayLabel || XX.label,
                AX = 0;
              for (let oX = 0; oX < fX.length;) {
                let XX = fX[oX++],
                  RX = fX[oX++];
                XX > AX && aX.appendChild(document.createTextNode(nX.slice(AX, XX)));
                let CX = aX.appendChild(document.createElement("span"));
                CX.appendChild(document.createTextNode(nX.slice(XX, RX))), CX.className = "cm-completionMatchedText", AX = RX
              }
              return AX < nX.length && aX.appendChild(document.createTextNode(nX.slice(AX))), aX
            },
            position: 50
          }, {
            render(XX) {
              if (!XX.detail) return null;
              let RX = document.createElement("span");
              return RX.className = "cm-completionDetail", RX.textContent = XX.detail, RX
            },
            position: 80
          }), RX.sort(((XX, RX) => XX.position - RX.position)).map((XX => XX.render))
        }(AX), this.optionClass = AX.optionClass, this.tooltipClass = AX.tooltipClass, this.range = ZX(aX.length, nX, AX.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(XX.state), this.dom.addEventListener("mousedown", (CX => {
          let {
            options: fX
          } = XX.state.field(RX).open;
          for (let RX, aX = CX.target; aX && aX != this.dom; aX = aX.parentNode)
            if ("LI" == aX.nodeName && (RX = /-(\d+)$/.exec(aX.id)) && +RX[1] < fX.length) return this.applyCompletion(XX, fX[+RX[1]]), void CX.preventDefault();
          if (CX.target == this.list) {
            let RX = this.list.classList.contains("cm-completionListIncompleteTop") && CX.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && CX.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != RX && (XX.dispatch({
              effects: WX.of(RX)
            }), CX.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (RX => {
          let CX = XX.state.field(this.stateField, !1);
          CX && CX.tooltip && XX.state.facet(jX).closeOnBlur && RX.relatedTarget != XX.contentDOM && XX.dispatch({
            effects: QX.of(null)
          })
        })), this.showOptions(aX, fX.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(XX, RX) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(XX, RX, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(XX) {
        var RX;
        let CX = XX.state.field(this.stateField),
          fX = XX.startState.field(this.stateField);
        if (this.updateTooltipClass(XX.state), CX != fX) {
          let {
            options: aX,
            selected: nX,
            disabled: AX
          } = CX.open;
          fX.open && fX.open.options == aX || (this.range = ZX(aX.length, nX, XX.state.facet(jX).maxRenderedOptions), this.showOptions(aX, CX.id)), this.updateSel(), AX != (null === (RX = fX.open) || void 0 === RX ? void 0 : RX.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!AX)
        }
      }
      updateTooltipClass(XX) {
        let RX = this.tooltipClass(XX);
        if (RX != this.currentClass) {
          for (let XX of this.currentClass.split(" ")) XX && this.dom.classList.remove(XX);
          for (let XX of RX.split(" ")) XX && this.dom.classList.add(XX);
          this.currentClass = RX
        }
      }
      positioned(XX) {
        this.space = XX, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let XX = this.view.state.field(this.stateField),
          RX = XX.open;
        (RX.selected > -1 && RX.selected < this.range.from || RX.selected >= this.range.to) && (this.range = ZX(RX.options.length, RX.selected, this.view.state.facet(jX).maxRenderedOptions), this.showOptions(RX.options, XX.id));
        let CX = this.updateSelectedOption(RX.selected);
        if (CX) {
          this.destroyInfo();
          let {
            completion: fX
          } = RX.options[RX.selected], {
            info: nX
          } = fX;
          if (!nX) return;
          let AX = "string" === typeof nX ? document.createTextNode(nX) : nX(fX);
          if (!AX) return;
          "then" in AX ? AX.then((RX => {
            RX && this.view.state.field(this.stateField, !1) == XX && this.addInfoPane(RX, fX)
          })).catch((XX => (0, aX.$)(this.view.state, XX, "completion info"))) : (this.addInfoPane(AX, fX), CX.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(XX, RX) {
        this.destroyInfo();
        let CX = this.info = document.createElement("div");
        if (CX.className = "cm-tooltip cm-completionInfo", CX.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != XX.nodeType) CX.appendChild(XX), this.infoDestroy = null;
        else {
          let {
            dom: RX,
            destroy: fX
          } = XX;
          CX.appendChild(RX), this.infoDestroy = fX || null
        }
        this.dom.appendChild(CX), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(XX) {
        let RX = null;
        for (let CX = this.list.firstChild, fX = this.range.from; CX; CX = CX.nextSibling, fX++) "LI" == CX.nodeName && CX.id ? fX == XX ? CX.hasAttribute("aria-selected") || (CX.setAttribute("aria-selected", "true"), RX = CX) : CX.hasAttribute("aria-selected") && (CX.removeAttribute("aria-selected"), CX.removeAttribute("aria-describedby")) : fX--;
        return RX && function(XX, RX) {
          let CX = XX.getBoundingClientRect(),
            fX = RX.getBoundingClientRect(),
            aX = CX.height / XX.offsetHeight;
          fX.top < CX.top ? XX.scrollTop -= (CX.top - fX.top) / aX : fX.bottom > CX.bottom && (XX.scrollTop += (fX.bottom - CX.bottom) / aX)
        }(this.list, RX), RX
      }
      measureInfo() {
        let XX = this.dom.querySelector("[aria-selected]");
        if (!XX || !this.info) return null;
        let RX = this.dom.getBoundingClientRect(),
          CX = this.info.getBoundingClientRect(),
          fX = XX.getBoundingClientRect(),
          aX = this.space;
        if (!aX) {
          let XX = this.dom.ownerDocument.documentElement;
          aX = {
            left: 0,
            top: 0,
            right: XX.clientWidth,
            bottom: XX.clientHeight
          }
        }
        return fX.top > Math.min(aX.bottom, RX.bottom) - 10 || fX.bottom < Math.max(aX.top, RX.top) + 10 ? null : this.view.state.facet(jX).positionInfo(this.view, RX, fX, CX, aX, this.dom)
      }
      placeInfo(XX) {
        this.info && (XX ? (XX.style && (this.info.style.cssText = XX.style), this.info.className = "cm-tooltip cm-completionInfo " + (XX.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(XX, RX, CX) {
        const fX = document.createElement("ul");
        fX.id = RX, fX.setAttribute("role", "listbox"), fX.setAttribute("aria-expanded", "true"), fX.setAttribute("aria-label", this.view.state.phrase("Completions")), fX.addEventListener("mousedown", (XX => {
          XX.target == fX && XX.preventDefault()
        }));
        let aX = null;
        for (let nX = CX.from; nX < CX.to; nX++) {
          let {
            completion: AX,
            match: oX
          } = XX[nX], {
            section: iX
          } = AX;
          if (iX) {
            let XX = "string" == typeof iX ? iX : iX.name;
            if (XX != aX && (nX > CX.from || 0 == CX.from))
              if (aX = XX, "string" != typeof iX && iX.header) fX.appendChild(iX.header(iX));
              else {
                fX.appendChild(document.createElement("completion-section")).textContent = XX
              }
          }
          const LX = fX.appendChild(document.createElement("li"));
          LX.id = RX + "-" + nX, LX.setAttribute("role", "option");
          let cX = this.optionClass(AX);
          cX && (LX.className = cX);
          for (let XX of this.optionContent) {
            let RX = XX(AX, this.view.state, this.view, oX);
            RX && LX.appendChild(RX)
          }
        }
        return CX.from && fX.classList.add("cm-completionListIncompleteTop"), CX.to < XX.length && fX.classList.add("cm-completionListIncompleteBottom"), fX
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function pX(XX, RX) {
      return CX => new JX(CX, XX, RX)
    }

    function BX(XX) {
      return 100 * (XX.boost || 0) + (XX.apply ? 10 : 0) + (XX.info ? 5 : 0) + (XX.type ? 1 : 0)
    }
    class VX {
      constructor(XX, RX, CX, fX, aX, nX) {
        this.options = XX, this.attrs = RX, this.tooltip = CX, this.timestamp = fX, this.selected = aX, this.disabled = nX
      }
      setSelected(XX, RX) {
        return XX == this.selected || XX >= this.options.length ? this : new VX(this.options, xX(RX, XX), this.tooltip, this.timestamp, XX, this.disabled)
      }
      static build(XX, RX, CX, fX, aX, nX) {
        if (fX && !nX && XX.some((XX => XX.isPending))) return fX.setDisabled();
        let AX = function(XX, RX) {
          let CX = [],
            fX = null,
            aX = null,
            nX = XX => {
              CX.push(XX);
              let {
                section: RX
              } = XX.completion;
              if (RX) {
                fX || (fX = []);
                let XX = "string" == typeof RX ? RX : RX.name;
                fX.some((RX => RX.name == XX)) || fX.push("string" == typeof RX ? {
                  name: XX
                } : RX)
              }
            },
            AX = RX.facet(jX);
          for (let dX of XX)
            if (dX.hasResult()) {
              let XX = dX.result.getMatch;
              if (!1 === dX.result.filter)
                for (let RX of dX.result.options) nX(new cX(RX, dX.source, XX ? XX(RX) : [], 1e9 - CX.length));
              else {
                let CX, fX = RX.sliceDoc(dX.from, dX.to),
                  oX = AX.filterStrict ? new uX(fX) : new TX(fX);
                for (let RX of dX.result.options)
                  if (CX = oX.match(RX.label)) {
                    let fX = RX.displayLabel ? XX ? XX(RX, CX.matched) : [] : CX.matched,
                      AX = CX.score + (RX.boost || 0);
                    if (nX(new cX(RX, dX.source, fX, AX)), "object" == typeof RX.section && "dynamic" === RX.section.rank) {
                      let {
                        name: XX
                      } = RX.section;
                      aX || (aX = Object.create(null)), aX[XX] = Math.max(AX, aX[XX] || -1e9)
                    }
                  }
              }
            } if (fX) {
            let XX = Object.create(null),
              RX = 0,
              nX = (XX, RX) => ("dynamic" === XX.rank && "dynamic" === RX.rank ? aX[RX.name] - aX[XX.name] : 0) || ("number" == typeof XX.rank ? XX.rank : 1e9) - ("number" == typeof RX.rank ? RX.rank : 1e9) || (XX.name < RX.name ? -1 : 1);
            for (let CX of fX.sort(nX)) RX -= 1e5, XX[CX.name] = RX;
            for (let fX of CX) {
              let {
                section: RX
              } = fX.completion;
              RX && (fX.score += XX["string" == typeof RX ? RX : RX.name])
            }
          }
          let oX = [],
            iX = null,
            LX = AX.compareCompletions;
          for (let cX of CX.sort(((XX, RX) => RX.score - XX.score || LX(XX.completion, RX.completion)))) {
            let XX = cX.completion;
            !iX || iX.label != XX.label || iX.detail != XX.detail || null != iX.type && null != XX.type && iX.type != XX.type || iX.apply != XX.apply || iX.boost != XX.boost ? oX.push(cX) : BX(cX.completion) > BX(iX) && (oX[oX.length - 1] = cX), iX = cX.completion
          }
          return oX
        }(XX, RX);
        if (!AX.length) return fX && XX.some((XX => XX.isPending)) ? fX.setDisabled() : null;
        let oX = RX.facet(jX).selectOnOpen ? 0 : -1;
        if (fX && fX.selected != oX && -1 != fX.selected) {
          let XX = fX.options[fX.selected].completion;
          for (let RX = 0; RX < AX.length; RX++)
            if (AX[RX].completion == XX) {
              oX = RX;
              break
            }
        }
        return new VX(AX, xX(CX, oX), {
          pos: XX.reduce(((XX, RX) => RX.hasResult() ? Math.min(XX, RX.from) : XX), 1e8),
          create: YX,
          above: aX.aboveCursor
        }, fX ? fX.timestamp : Date.now(), oX, !1)
      }
      map(XX) {
        return new VX(this.options, this.attrs, {
          ...this.tooltip,
          pos: XX.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new VX(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class MX {
      constructor(XX, RX, CX) {
        this.active = XX, this.id = RX, this.open = CX
      }
      static start() {
        return new MX(yX, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(XX) {
        let {
          state: RX
        } = XX, CX = RX.facet(jX), fX = (CX.override || RX.languageDataAt("autocomplete", dX(RX)).map(eX)).map((RX => (this.active.find((XX => XX.source == RX)) || new mX(RX, this.active.some((XX => 0 != XX.state)) ? 1 : 0)).update(XX, CX)));
        fX.length == this.active.length && fX.every(((XX, RX) => XX == this.active[RX])) && (fX = this.active);
        let aX = this.open,
          nX = XX.effects.some((XX => XX.is(KX)));
        aX && XX.docChanged && (aX = aX.map(XX.changes)), XX.selection || fX.some((RX => RX.hasResult() && XX.changes.touchesRange(RX.from, RX.to))) || ! function(XX, RX) {
          if (XX == RX) return !0;
          for (let CX = 0, fX = 0;;) {
            for (; CX < XX.length && !XX[CX].hasResult();) CX++;
            for (; fX < RX.length && !RX[fX].hasResult();) fX++;
            let aX = CX == XX.length,
              nX = fX == RX.length;
            if (aX || nX) return aX == nX;
            if (XX[CX++].result != RX[fX++].result) return !1
          }
        }(fX, this.active) || nX ? aX = VX.build(fX, RX, this.id, aX, CX, nX) : aX && aX.disabled && !fX.some((XX => XX.isPending)) && (aX = null), !aX && fX.every((XX => !XX.isPending)) && fX.some((XX => XX.hasResult())) && (fX = fX.map((XX => XX.hasResult() ? new mX(XX.source, 0) : XX)));
        for (let AX of XX.effects) AX.is(WX) && (aX = aX && aX.setSelected(AX.value, this.id));
        return fX == this.active && aX == this.open ? this : new MX(fX, this.id, aX)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? UX : FX
      }
    }
    const UX = {
        "aria-autocomplete": "list"
      },
      FX = {};

    function xX(XX, RX) {
      let CX = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": XX
      };
      return RX > -1 && (CX["aria-activedescendant"] = XX + "-" + RX), CX
    }
    const yX = [];

    function kX(XX, RX) {
      if (XX.isUserEvent("input.complete")) {
        let CX = XX.annotation(PX);
        if (CX && RX.activateOnCompletion(CX)) return 12
      }
      let CX = XX.isUserEvent("input.type");
      return CX && RX.activateOnTyping ? 5 : CX ? 1 : XX.isUserEvent("delete.backward") ? 2 : XX.selection ? 8 : XX.docChanged ? 16 : 0
    }
    class mX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = XX, this.state = RX, this.explicit = CX
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(XX, RX) {
        let CX = kX(XX, RX),
          fX = this;
        (8 & CX || 16 & CX && this.touches(XX)) && (fX = new mX(fX.source, 0)), 4 & CX && 0 == fX.state && (fX = new mX(this.source, 1)), fX = fX.updateFor(XX, CX);
        for (let aX of XX.effects)
          if (aX.is(bX)) fX = new mX(fX.source, 1, aX.value);
          else if (aX.is(QX)) fX = new mX(fX.source, 0);
        else if (aX.is(KX))
          for (let XX of aX.value) XX.source == fX.source && (fX = XX);
        return fX
      }
      updateFor(XX, RX) {
        return this.map(XX.changes)
      }
      map(XX) {
        return this
      }
      touches(XX) {
        return XX.changes.touchesRange(dX(XX.state))
      }
    }
    class vX extends mX {
      constructor(XX, RX, CX, fX, aX, nX) {
        super(XX, 3, RX), this.limit = CX, this.result = fX, this.from = aX, this.to = nX
      }
      hasResult() {
        return !0
      }
      updateFor(XX, RX) {
        var CX;
        if (!(3 & RX)) return this.map(XX.changes);
        let fX = this.result;
        fX.map && !XX.changes.empty && (fX = fX.map(fX, XX.changes));
        let aX = XX.changes.mapPos(this.from),
          nX = XX.changes.mapPos(this.to, 1),
          oX = dX(XX.state);
        if (oX > nX || !fX || 2 & RX && (dX(XX.startState) == this.from || oX < this.limit)) return new mX(this.source, 4 & RX ? 1 : 0);
        let iX = XX.changes.mapPos(this.limit);
        return function(XX, RX, CX, fX) {
          if (!XX) return !1;
          let aX = RX.sliceDoc(CX, fX);
          return "function" == typeof XX ? XX(aX, CX, fX, RX) : hX(XX, !0).test(aX)
        }(fX.validFor, XX.state, aX, nX) ? new vX(this.source, this.explicit, iX, fX, aX, nX) : fX.update && (fX = fX.update(fX, aX, nX, new AX(XX.state, oX, !1))) ? new vX(this.source, this.explicit, iX, fX, fX.from, null !== (CX = fX.to) && void 0 !== CX ? CX : dX(XX.state)) : new mX(this.source, 1, this.explicit)
      }
      map(XX) {
        if (XX.empty) return this;
        return (this.result.map ? this.result.map(this.result, XX) : this.result) ? new vX(this.source, this.explicit, XX.mapPos(this.limit), this.result, XX.mapPos(this.from), XX.mapPos(this.to, 1)) : new mX(this.source, 0)
      }
      touches(XX) {
        return XX.changes.touchesRange(this.from, this.to)
      }
    }
    const KX = fX.I.define({
        map: (XX, RX) => XX.map((XX => XX.map(RX)))
      }),
      qX = fX.L.define({
        create: () => MX.start(),
        update: (XX, RX) => XX.update(RX),
        provide: XX => [aX.nb.from(XX, (XX => XX.tooltip)), aX.h.contentAttributes.from(XX, (XX => XX.attrs))]
      });

    function lX(XX, RX) {
      const CX = RX.completion.apply || RX.completion.label;
      let fX = XX.state.field(qX).active.find((XX => XX.source == RX.source));
      return fX instanceof vX && ("string" == typeof CX ? XX.dispatch({
        ...GX(XX.state, CX, fX.from, fX.to),
        annotations: PX.of(RX.completion)
      }) : CX(XX, RX.completion, fX.from, fX.to), !0)
    }
    const YX = pX(qX, lX);

    function DX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return CX => {
        let fX = CX.state.field(qX, !1);
        if (!fX || !fX.open || fX.open.disabled || Date.now() - fX.open.timestamp < CX.state.facet(jX).interactionDelay) return !1;
        let nX, AX = 1;
        "page" == RX && (nX = (0, aX.E)(CX, fX.open.tooltip)) && (AX = Math.max(2, Math.floor(nX.dom.offsetHeight / nX.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: oX
        } = fX.open.options, iX = fX.open.selected > -1 ? fX.open.selected + AX * (XX ? 1 : -1) : XX ? 0 : oX - 1;
        return iX < 0 ? iX = "page" == RX ? 0 : oX - 1 : iX >= oX && (iX = "page" == RX ? oX - 1 : 0), CX.dispatch({
          effects: WX.of(iX)
        }), !0
      }
    }
    const IX = XX => !!XX.state.field(qX, !1) && (XX.dispatch({
      effects: bX.of(!0)
    }), !0);
    class wX {
      constructor(XX, RX) {
        this.active = XX, this.context = RX, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const HX = aX.o.fromClass(class {
        constructor(XX) {
          this.view = XX, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let RX of XX.state.field(qX).active) RX.isPending && this.startQuery(RX)
        }
        update(XX) {
          let RX = XX.state.field(qX),
            CX = XX.state.facet(jX);
          if (!XX.selectionSet && !XX.docChanged && XX.startState.field(qX) == RX) return;
          let fX = XX.transactions.some((XX => {
            let RX = kX(XX, CX);
            return 8 & RX || (XX.selection || XX.docChanged) && !(3 & RX)
          }));
          for (let oX = 0; oX < this.running.length; oX++) {
            let RX = this.running[oX];
            if (fX || RX.context.abortOnDocChange && XX.docChanged || RX.updates.length + XX.transactions.length > 50 && Date.now() - RX.time > 1e3) {
              for (let XX of RX.context.abortListeners) try {
                XX()
              } catch (AX) {
                (0, aX.$)(this.view.state, AX)
              }
              RX.context.abortListeners = null, this.running.splice(oX--, 1)
            } else RX.updates.push(...XX.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), XX.transactions.some((XX => XX.effects.some((XX => XX.is(bX))))) && (this.pendingStart = !0);
          let nX = this.pendingStart ? 50 : CX.activateOnTypingDelay;
          if (this.debounceUpdate = RX.active.some((XX => XX.isPending && !this.running.some((RX => RX.active.source == XX.source)))) ? setTimeout((() => this.startUpdate()), nX) : -1, 0 != this.composing)
            for (let aX of XX.transactions) aX.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && aX.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: XX
          } = this.view, RX = XX.field(qX);
          for (let CX of RX.active) CX.isPending && !this.running.some((XX => XX.active.source == CX.source)) && this.startQuery(CX);
          this.running.length && RX.open && RX.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(jX).updateSyncTime))
        }
        startQuery(XX) {
          let {
            state: RX
          } = this.view, CX = dX(RX), fX = new AX(RX, CX, XX.explicit, this.view), nX = new wX(XX, fX);
          this.running.push(nX), Promise.resolve(XX.source(fX)).then((XX => {
            nX.context.aborted || (nX.done = XX || null, this.scheduleAccept())
          }), (XX => {
            this.view.dispatch({
              effects: QX.of(null)
            }), (0, aX.$)(this.view.state, XX)
          }))
        }
        scheduleAccept() {
          this.running.every((XX => void 0 !== XX.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(jX).updateSyncTime))
        }
        accept() {
          var XX;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let RX = [],
            CX = this.view.state.facet(jX),
            fX = this.view.state.field(qX);
          for (let aX = 0; aX < this.running.length; aX++) {
            let nX = this.running[aX];
            if (void 0 === nX.done) continue;
            if (this.running.splice(aX--, 1), nX.done) {
              let fX = dX(nX.updates.length ? nX.updates[0].startState : this.view.state),
                aX = Math.min(fX, nX.done.from + (nX.active.explicit ? 0 : 1)),
                AX = new vX(nX.active.source, nX.active.explicit, aX, nX.done, nX.done.from, null !== (XX = nX.done.to) && void 0 !== XX ? XX : fX);
              for (let XX of nX.updates) AX = AX.update(XX, CX);
              if (AX.hasResult()) {
                RX.push(AX);
                continue
              }
            }
            let AX = fX.active.find((XX => XX.source == nX.active.source));
            if (AX && AX.isPending)
              if (null == nX.done) {
                let XX = new mX(nX.active.source, 0);
                for (let RX of nX.updates) XX = XX.update(RX, CX);
                XX.isPending || RX.push(XX)
              } else this.startQuery(AX)
          }(RX.length || fX.open && fX.open.disabled) && this.view.dispatch({
            effects: KX.of(RX)
          })
        }
      }, {
        eventHandlers: {
          blur(XX) {
            let RX = this.view.state.field(qX, !1);
            if (RX && RX.tooltip && this.view.state.facet(jX).closeOnBlur) {
              let CX = RX.open && (0, aX.E)(this.view, RX.open.tooltip);
              CX && CX.dom.contains(XX.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: QX.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: bX.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      sX = "object" == typeof navigator && /Win/.test(navigator.platform),
      OX = fX.x.highest(aX.h.domEventHandlers({
        keydown(XX, RX) {
          let CX = RX.state.field(qX, !1);
          if (!CX || !CX.open || CX.open.disabled || CX.open.selected < 0 || XX.key.length > 1 || XX.ctrlKey && (!sX || !XX.altKey) || XX.metaKey) return !1;
          let fX = CX.open.options[CX.open.selected],
            aX = CX.active.find((XX => XX.source == fX.source)),
            nX = fX.completion.commitCharacters || aX.result.commitCharacters;
          return nX && nX.indexOf(XX.key) > -1 && lX(RX, fX), !1
        }
      })),
      gX = aX.h.baseTheme({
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
    class EX {
      constructor(XX, RX, CX, fX) {
        this.field = XX, this.line = RX, this.from = CX, this.to = fX
      }
    }
    class tX {
      constructor(XX, RX, CX) {
        this.field = XX, this.from = RX, this.to = CX
      }
      map(XX) {
        let RX = XX.mapPos(this.from, -1, fX.w.TrackDel),
          CX = XX.mapPos(this.to, 1, fX.w.TrackDel);
        return null == RX || null == CX ? null : new tX(this.field, RX, CX)
      }
    }
    class rX {
      constructor(XX, RX) {
        this.lines = XX, this.fieldPositions = RX
      }
      instantiate(XX, RX) {
        let CX = [],
          fX = [RX],
          aX = XX.doc.lineAt(RX),
          AX = /^\s*/.exec(aX.text)[0];
        for (let iX of this.lines) {
          if (CX.length) {
            let CX = AX,
              aX = /^\t*/.exec(iX)[0].length;
            for (let RX = 0; RX < aX; RX++) CX += XX.facet(nX.bb);
            fX.push(RX + CX.length - aX), iX = CX + iX.slice(aX)
          }
          CX.push(iX), RX += iX.length + 1
        }
        let oX = this.fieldPositions.map((XX => new tX(XX.field, fX[XX.line] + XX.from, fX[XX.line] + XX.to)));
        return {
          text: CX,
          Je: oX
        }
      }
      static parse(XX) {
        let RX, CX = [],
          fX = [],
          aX = [];
        for (let nX of XX.split(/\r\n?|\n/)) {
          for (; RX = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(nX);) {
            let XX = RX[1] ? +RX[1] : null,
              AX = RX[2] || RX[3] || "",
              oX = -1,
              iX = AX.replace(/\\[{}]/g, (XX => XX[1]));
            for (let RX = 0; RX < CX.length; RX++)(null != XX ? CX[RX].seq == XX : iX && CX[RX].name == iX) && (oX = RX);
            if (oX < 0) {
              let RX = 0;
              for (; RX < CX.length && (null == XX || null != CX[RX].seq && CX[RX].seq < XX);) RX++;
              CX.splice(RX, 0, {
                seq: XX,
                name: iX
              }), oX = RX;
              for (let XX of aX) XX.field >= oX && XX.field++
            }
            for (let CX of aX)
              if (CX.line == fX.length && CX.from > RX.index) {
                let XX = RX[2] ? 3 + (RX[1] || "").length : 2;
                CX.from -= XX, CX.to -= XX
              } aX.push(new EX(oX, fX.length, RX.index, RX.index + iX.length)), nX = nX.slice(0, RX.index) + AX + nX.slice(RX.index + RX[0].length)
          }
          nX = nX.replace(/\\([{}])/g, ((XX, RX, CX) => {
            for (let nX of aX) nX.line == fX.length && nX.from > CX && (nX.from--, nX.to--);
            return RX
          })), fX.push(nX)
        }
        return new rX(fX, aX)
      }
    }
    let XR = aX.c.widget({
        widget: new class extends aX.p {
          toDOM() {
            let XX = document.createElement("span");
            return XX.className = "cm-snippetFieldPosition", XX
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      RR = aX.c.mark({
        class: "cm-snippetField"
      });
    class CR {
      constructor(XX, RX) {
        this.Je = XX, this.active = RX, this.deco = aX.c.set(XX.map((XX => (XX.from == XX.to ? XR : RR).range(XX.from, XX.to))), !0)
      }
      map(XX) {
        let RX = [];
        for (let CX of this.Je) {
          let fX = CX.map(XX);
          if (!fX) return null;
          RX.push(fX)
        }
        return new CR(RX, this.active)
      }
      selectionInsideField(XX) {
        return XX.Je.every((XX => this.Je.some((RX => RX.field == this.active && RX.from <= XX.from && RX.to >= XX.to))))
      }
    }
    const fR = fX.I.define({
        map: (XX, RX) => XX && XX.map(RX)
      }),
      aR = fX.I.define(),
      nR = fX.L.define({
        create: () => null,
        update(XX, RX) {
          for (let CX of RX.effects) {
            if (CX.is(fR)) return CX.value;
            if (CX.is(aR) && XX) return new CR(XX.Je, CX.value)
          }
          return XX && RX.docChanged && (XX = XX.map(RX.changes)), XX && RX.selection && !XX.selectionInsideField(RX.selection) && (XX = null), XX
        },
        provide: XX => aX.h.Sf.from(XX, (XX => XX ? XX.deco : aX.c.none))
      });

    function AR(XX, RX) {
      return fX.o.create(XX.filter((XX => XX.field == RX)).map((XX => fX.o.range(XX.from, XX.to))))
    }

    function oR(XX) {
      let RX = rX.parse(XX);
      return (XX, CX, aX, nX) => {
        let {
          text: AX,
          Je: oX
        } = RX.instantiate(XX.state, aX), {
          main: iX
        } = XX.state.selection, LX = {
          changes: {
            from: aX,
            to: nX == iX.from ? iX.to : nX,
            insert: fX.N.of(AX)
          },
          scrollIntoView: !0,
          annotations: CX ? [PX.of(CX), fX.P.userEvent.of("input.complete")] : void 0
        };
        if (oX.length && (LX.selection = AR(oX, 0)), oX.some((XX => XX.field > 0))) {
          let RX = new CR(oX, 0),
            CX = LX.effects = [fR.of(RX)];
          void 0 === XX.state.field(nR, !1) && CX.push(fX.I.appendConfig.of([nR, dR, PR, gX]))
        }
        XX.dispatch(XX.state.update(LX))
      }
    }

    function iR(XX) {
      return RX => {
        let {
          state: CX,
          dispatch: fX
        } = RX, aX = CX.field(nR, !1);
        if (!aX || XX < 0 && 0 == aX.active) return !1;
        let nX = aX.active + XX,
          AX = XX > 0 && !aX.Je.some((RX => RX.field == nX + XX));
        return fX(CX.update({
          selection: AR(aX.Je, nX),
          effects: fR.of(AX ? null : new CR(aX.Je, nX)),
          scrollIntoView: !0
        })), !0
      }
    }
    const LR = [{
        key: "Tab",
        run: iR(1),
        shift: iR(-1)
      }, {
        key: "Escape",
        run: XX => {
          let {
            state: RX,
            dispatch: CX
          } = XX;
          return !!RX.field(nR, !1) && (CX(RX.update({
            effects: fR.of(null)
          })), !0)
        }
      }],
      cR = fX.u.define({
        combine: XX => XX.length ? XX[0] : LR
      }),
      dR = fX.x.highest(aX.T.compute([cR], (XX => XX.facet(cR))));

    function hR(XX, RX) {
      return {
        ...RX,
        apply: oR(XX)
      }
    }
    const PR = aX.h.domEventHandlers({
      mousedown(XX, RX) {
        let CX, fX = RX.state.field(nR, !1);
        if (!fX || null == (CX = RX.posAtCoords({
            x: XX.clientX,
            y: XX.clientY
          }))) return !1;
        let aX = fX.Je.find((XX => XX.from <= CX && XX.to >= CX));
        return !(!aX || aX.field == fX.active) && (RX.dispatch({
          selection: AR(fX.Je, aX.field),
          effects: fR.of(fX.Je.some((XX => XX.field > aX.field)) ? new CR(fX.Je, aX.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const GR = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      NR = fX.I.define({
        map(XX, RX) {
          let CX = RX.mapPos(XX, -1, fX.w.TrackAfter);
          return null == CX ? void 0 : CX
        }
      }),
      eR = new class extends fX.H {};
    eR.startSide = 1, eR.endSide = -1;
    const bR = fX.L.define({
      create: () => fX.D.empty,
      update(XX, RX) {
        if (XX = XX.map(RX.changes), RX.selection) {
          let CX = RX.state.doc.lineAt(RX.selection.main.head);
          XX = XX.update({
            filter: XX => XX >= CX.from && XX <= CX.to
          })
        }
        for (let CX of RX.effects) CX.is(NR) && (XX = XX.update({
          add: [eR.range(CX.value, CX.value + 1)]
        }));
        return XX
      }
    });

    function QR() {
      return [zR, bR]
    }
    const TR = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function uR(XX) {
      for (let RX = 0; RX < 16; RX += 2)
        if (TR.charCodeAt(RX) == XX) return TR.charAt(RX + 1);
      return (0, fX.db)(XX < 128 ? XX : XX + 1)
    }

    function jR(XX, RX) {
      return XX.languageDataAt("closeBrackets", RX)[0] || GR
    }
    const SR = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      zR = aX.h.inputHandler.of(((XX, RX, CX, aX) => {
        if ((SR ? XX.composing : XX.compositionStarted) || XX.state.readOnly) return !1;
        let nX = XX.state.selection.main;
        if (aX.length > 2 || 2 == aX.length && 1 == (0, fX.S)((0, fX.R)(aX, 0)) || RX != nX.from || CX != nX.to) return !1;
        let AX = function(XX, RX) {
          let CX = jR(XX, XX.selection.main.head),
            aX = CX.brackets || GR.brackets;
          for (let nX of aX) {
            let AX = uR((0, fX.R)(nX, 0));
            if (RX == nX) return AX == nX ? VR(XX, nX, aX.indexOf(nX + nX + nX) > -1, CX) : pR(XX, nX, AX, CX.before || GR.before);
            if (RX == AX && ZR(XX, XX.selection.main.from)) return BR(XX, nX, AX)
          }
          return null
        }(XX.state, aX);
        return !!AX && (XX.dispatch(AX), !0)
      })),
      WR = [{
        key: "Backspace",
        run: XX => {
          let {
            state: RX,
            dispatch: CX
          } = XX;
          if (RX.readOnly) return !1;
          let aX = jR(RX, RX.selection.main.head).brackets || GR.brackets,
            nX = null,
            AX = RX.changeByRange((XX => {
              if (XX.empty) {
                let CX = function(XX, RX) {
                  let CX = XX.sliceString(RX - 2, RX);
                  return (0, fX.S)((0, fX.R)(CX, 0)) == CX.length ? CX : CX.slice(1)
                }(RX.doc, XX.head);
                for (let nX of aX)
                  if (nX == CX && JR(RX.doc, XX.head) == uR((0, fX.R)(nX, 0))) return {
                    changes: {
                      from: XX.head - nX.length,
                      to: XX.head + nX.length
                    },
                    range: fX.o.cursor(XX.head - nX.length)
                  }
              }
              return {
                range: nX = XX
              }
            }));
          return nX || CX(RX.update(AX, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !nX
        }
      }];

    function ZR(XX, RX) {
      let CX = !1;
      return XX.field(bR).between(0, XX.doc.length, (XX => {
        XX == RX && (CX = !0)
      })), CX
    }

    function JR(XX, RX) {
      let CX = XX.sliceString(RX, RX + 2);
      return CX.slice(0, (0, fX.S)((0, fX.R)(CX, 0)))
    }

    function pR(XX, RX, CX, aX) {
      let nX = null,
        AX = XX.changeByRange((AX => {
          if (!AX.empty) return {
            changes: [{
              insert: RX,
              from: AX.from
            }, {
              insert: CX,
              from: AX.to
            }],
            effects: NR.of(AX.to + RX.length),
            range: fX.o.range(AX.anchor + RX.length, AX.head + RX.length)
          };
          let oX = JR(XX.doc, AX.head);
          return !oX || /\s/.test(oX) || aX.indexOf(oX) > -1 ? {
            changes: {
              insert: RX + CX,
              from: AX.head
            },
            effects: NR.of(AX.head + RX.length),
            range: fX.o.cursor(AX.head + RX.length)
          } : {
            range: nX = AX
          }
        }));
      return nX ? null : XX.update(AX, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function BR(XX, RX, CX) {
      let aX = null,
        nX = XX.changeByRange((RX => RX.empty && JR(XX.doc, RX.head) == CX ? {
          changes: {
            from: RX.head,
            to: RX.head + CX.length,
            insert: CX
          },
          range: fX.o.cursor(RX.head + CX.length)
        } : aX = {
          range: RX
        }));
      return aX ? null : XX.update(nX, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function VR(XX, RX, CX, aX) {
      let AX = aX.stringPrefixes || GR.stringPrefixes,
        oX = null,
        iX = XX.changeByRange((aX => {
          if (!aX.empty) return {
            changes: [{
              insert: RX,
              from: aX.from
            }, {
              insert: RX,
              from: aX.to
            }],
            effects: NR.of(aX.to + RX.length),
            range: fX.o.range(aX.anchor + RX.length, aX.head + RX.length)
          };
          let iX, LX = aX.head,
            cX = JR(XX.doc, LX);
          if (cX == RX) {
            if (MR(XX, LX)) return {
              changes: {
                insert: RX + RX,
                from: LX
              },
              effects: NR.of(LX + RX.length),
              range: fX.o.cursor(LX + RX.length)
            };
            if (ZR(XX, LX)) {
              let aX = CX && XX.sliceDoc(LX, LX + 3 * RX.length) == RX + RX + RX ? RX + RX + RX : RX;
              return {
                changes: {
                  from: LX,
                  to: LX + aX.length,
                  insert: aX
                },
                range: fX.o.cursor(LX + aX.length)
              }
            }
          } else {
            if (CX && XX.sliceDoc(LX - 2 * RX.length, LX) == RX + RX && (iX = UR(XX, LX - 2 * RX.length, AX)) > -1 && MR(XX, iX)) return {
              changes: {
                insert: RX + RX + RX + RX,
                from: LX
              },
              effects: NR.of(LX + RX.length),
              range: fX.o.cursor(LX + RX.length)
            };
            if (XX.charCategorizer(LX)(cX) != fX.k.Word && UR(XX, LX, AX) > -1 && ! function(XX, RX, CX, fX) {
                let aX = (0, nX.mb)(XX).resolveInner(RX, -1),
                  AX = fX.reduce(((XX, RX) => Math.max(XX, RX.length)), 0);
                for (let nX = 0; nX < 5; nX++) {
                  let nX = XX.sliceDoc(aX.from, Math.min(aX.to, aX.from + CX.length + AX)),
                    oX = nX.indexOf(CX);
                  if (!oX || oX > -1 && fX.indexOf(nX.slice(0, oX)) > -1) {
                    let RX = aX.firstChild;
                    for (; RX && RX.from == aX.from && RX.to - RX.from > CX.length + oX;) {
                      if (XX.sliceDoc(RX.to - CX.length, RX.to) == CX) return !1;
                      RX = RX.firstChild
                    }
                    return !0
                  }
                  let iX = aX.to == RX && aX.parent;
                  if (!iX) break;
                  aX = iX
                }
                return !1
              }(XX, LX, RX, AX)) return {
              changes: {
                insert: RX + RX,
                from: LX
              },
              effects: NR.of(LX + RX.length),
              range: fX.o.cursor(LX + RX.length)
            }
          }
          return {
            range: oX = aX
          }
        }));
      return oX ? null : XX.update(iX, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function MR(XX, RX) {
      let CX = (0, nX.mb)(XX).resolveInner(RX + 1);
      return CX.parent && CX.from == RX
    }

    function UR(XX, RX, CX) {
      let aX = XX.charCategorizer(RX);
      if (aX(XX.sliceDoc(RX - 1, RX)) != fX.k.Word) return RX;
      for (let nX of CX) {
        let CX = RX - nX.length;
        if (XX.sliceDoc(CX, RX) == nX && aX(XX.sliceDoc(CX - 1, CX)) != fX.k.Word) return CX
      }
      return -1
    }

    function FR() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [OX, qX, jX.of(XX), HX, yR, gX]
    }
    const xR = [{
        key: "Ctrl-Space",
        run: IX
      }, {
        mac: "Alt-`",
        run: IX
      }, {
        mac: "Alt-i",
        run: IX
      }, {
        key: "Escape",
        run: XX => {
          let RX = XX.state.field(qX, !1);
          return !(!RX || !RX.active.some((XX => 0 != XX.state))) && (XX.dispatch({
            effects: QX.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: DX(!0)
      }, {
        key: "ArrowUp",
        run: DX(!1)
      }, {
        key: "PageDown",
        run: DX(!0, "page")
      }, {
        key: "PageUp",
        run: DX(!1, "page")
      }, {
        key: "Enter",
        run: XX => {
          let RX = XX.state.field(qX, !1);
          return !(XX.state.readOnly || !RX || !RX.open || RX.open.selected < 0 || RX.open.disabled || Date.now() - RX.open.timestamp < XX.state.facet(jX).interactionDelay) && lX(XX, RX.open.options[RX.open.selected])
        }
      }],
      yR = fX.x.highest(aX.T.computeN([jX], (XX => XX.facet(jX).defaultKeymap ? [xR] : [])))
  },
  53866: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => LX,
      d: () => hX,
      h: () => cX,
      l: () => dX
    });
    var fX = CX(53734);
    class aX {
      constructor(XX, RX, CX, fX) {
        this.origin = XX, this.changes = RX, this.effects = CX, this.clientID = fX
      }
    }
    class nX {
      constructor(XX, RX) {
        this.version = XX, this.unconfirmed = RX
      }
    }
    const AX = fX.u.define({
        combine(XX) {
          let RX = (0, fX.W)(XX, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: XX => XX
          });
          return null == RX.clientID && (RX.clientID = XX.length && XX[0].generatedID || ""), RX
        }
      }),
      oX = fX.d.define(),
      iX = fX.L.define({
        create: XX => new nX(XX.facet(AX).startVersion, []),
        update(XX, RX) {
          let CX = RX.annotation(oX);
          if (CX) return CX;
          let {
            sharedEffects: fX,
            clientID: iX
          } = RX.startState.facet(AX), LX = fX(RX);
          return LX.length || !RX.changes.empty ? new nX(XX.version, XX.unconfirmed.concat(new aX(RX, RX.changes, LX, iX))) : XX
        }
      });

    function LX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [iX, AX.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, XX))]
    }

    function cX(XX, RX) {
      let {
        version: CX,
        unconfirmed: LX
      } = XX.field(iX), {
        clientID: cX
      } = XX.facet(AX);
      CX += RX.length;
      let dX = [],
        hX = null,
        PX = 0;
      for (let aX of RX) {
        let XX = PX < LX.length ? LX[PX] : null;
        XX && XX.clientID == aX.clientID ? (hX && (hX = hX.map(XX.changes, !0)), dX = fX.I.mapEffects(dX, aX.changes), PX++) : (dX = fX.I.mapEffects(dX, aX.changes), aX.effects && (dX = dX.concat(aX.effects)), hX = hX ? hX.compose(aX.changes) : aX.changes)
      }
      if (PX && (LX = LX.slice(PX)), LX.length && (hX && (LX = LX.map((XX => {
          let RX = XX.changes.map(hX);
          return hX = hX.map(XX.changes, !0), new aX(XX.origin, RX, fX.I.mapEffects(XX.effects, hX), cX)
        }))), dX.length)) {
        let XX = LX.reduce(((XX, RX) => XX.compose(RX.changes)), fX.ChangeSet.empty(LX[0].changes.length));
        dX = fX.I.mapEffects(dX, XX)
      }
      return hX ? XX.update({
        changes: hX,
        effects: dX,
        annotations: [fX.P.addToHistory.of(!1), fX.P.remote.of(!0), oX.of(new nX(CX, LX))],
        filter: !1
      }) : XX.update({
        annotations: [oX.of(new nX(CX, LX))]
      })
    }

    function dX(XX) {
      return XX.field(iX).unconfirmed
    }

    function hX(XX) {
      return XX.field(iX).version
    }
  },
  53770: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => NR
    });
    var fX = CX(53759);
    class aX {
      constructor(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        let LX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          cX = arguments.length > 10 ? arguments[10] : void 0;
        this.p = XX, this.stack = RX, this.state = CX, this.reducePos = fX, this.pos = aX, this.score = nX, this.buffer = AX, this.bufferBase = oX, this.curContext = iX, this.lookAhead = LX, this.parent = cX
      }
      toString() {
        return `[${this.stack.filter(((XX,RX)=>RX%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fX = XX.parser.context;
        return new aX(XX, [], RX, CX, CX, 0, [], 0, fX ? new nX(fX, fX.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(XX, RX) {
        this.stack.push(this.state, RX, this.bufferBase + this.buffer.length), this.state = XX
      }
      reduce(XX) {
        var RX;
        let CX = XX >> 19,
          fX = 65535 & XX,
          {
            parser: aX
          } = this.p,
          nX = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          AX = aX.dynamicPrecedence(fX);
        if (AX && (this.score += AX), 0 == CX) return this.pushState(aX.getGoto(this.state, fX, !0), this.reducePos), fX < aX.minRepeatTerm && this.storeNode(fX, this.reducePos, this.reducePos, nX ? 8 : 4, !0), void this.reduceContext(fX, this.reducePos);
        let oX = this.stack.length - 3 * (CX - 1) - (262144 & XX ? 6 : 0),
          iX = oX ? this.stack[oX - 2] : this.p.Je[0].from,
          LX = this.reducePos - iX;
        LX >= 2e3 && !(null === (RX = this.p.parser.nodeSet.types[fX]) || void 0 === RX ? void 0 : RX.isAnonymous) && (iX == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = LX) : this.p.lastBigReductionSize < LX && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = iX, this.p.lastBigReductionSize = LX));
        let cX = oX ? this.stack[oX - 1] : 0,
          dX = this.bufferBase + this.buffer.length - cX;
        if (fX < aX.minRepeatTerm || 131072 & XX) {
          let XX = aX.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(fX, iX, XX, dX + 4, !0)
        }
        if (262144 & XX) this.state = this.stack[oX];
        else {
          let XX = this.stack[oX - 3];
          this.state = aX.getGoto(XX, fX, !0)
        }
        for (; this.stack.length > oX;) this.stack.pop();
        this.reduceContext(fX, iX)
      }
      storeNode(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == XX && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let XX = this,
            fX = this.buffer.length;
          if (0 == fX && XX.parent && (fX = XX.bufferBase - XX.parent.bufferBase, XX = XX.parent), fX > 0 && 0 == XX.buffer[fX - 4] && XX.buffer[fX - 1] > -1) {
            if (RX == CX) return;
            if (XX.buffer[fX - 2] >= RX) return void(XX.buffer[fX - 2] = CX)
          }
        }
        if (aX && this.pos != CX) {
          let aX = this.buffer.length;
          if (aX > 0 && (0 != this.buffer[aX - 4] || this.buffer[aX - 1] < 0)) {
            let XX = !1;
            for (let RX = aX; RX > 0 && this.buffer[RX - 2] > CX; RX -= 4)
              if (this.buffer[RX - 1] >= 0) {
                XX = !0;
                break
              } if (XX)
              for (; aX > 0 && this.buffer[aX - 2] > CX;) this.buffer[aX] = this.buffer[aX - 4], this.buffer[aX + 1] = this.buffer[aX - 3], this.buffer[aX + 2] = this.buffer[aX - 2], this.buffer[aX + 3] = this.buffer[aX - 1], aX -= 4, fX > 4 && (fX -= 4)
          }
          this.buffer[aX] = XX, this.buffer[aX + 1] = RX, this.buffer[aX + 2] = CX, this.buffer[aX + 3] = fX
        } else this.buffer.push(XX, RX, CX, fX)
      }
      shift(XX, RX, CX, fX) {
        if (131072 & XX) this.pushState(65535 & XX, this.pos);
        else if (0 == (262144 & XX)) {
          let aX = XX,
            {
              parser: nX
            } = this.p;
          this.pos = fX;
          let AX = nX.stateFlag(aX, 1);
          !AX && (fX > CX || RX <= nX.maxNode) && (this.reducePos = fX), this.pushState(aX, AX ? CX : Math.min(CX, this.reducePos)), this.shiftContext(RX, CX), RX <= nX.maxNode && this.buffer.push(RX, CX, fX, 4)
        } else this.pos = fX, this.shiftContext(RX, CX), RX <= this.p.parser.maxNode && this.buffer.push(RX, CX, fX, 4)
      }
      apply(XX, RX, CX, fX) {
        65536 & XX ? this.reduce(XX) : this.shift(XX, RX, CX, fX)
      }
      useNode(XX, RX) {
        let CX = this.p.reused.length - 1;
        (CX < 0 || this.p.reused[CX] != XX) && (this.p.reused.push(XX), CX++);
        let fX = this.pos;
        this.reducePos = this.pos = fX + XX.length, this.pushState(RX, fX), this.buffer.push(CX, fX, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, XX, this, this.p.stream.reset(this.pos - XX.length)))
      }
      split() {
        let XX = this,
          RX = XX.buffer.length;
        for (; RX > 0 && XX.buffer[RX - 2] > XX.reducePos;) RX -= 4;
        let CX = XX.buffer.slice(RX),
          fX = XX.bufferBase + RX;
        for (; XX && fX == XX.bufferBase;) XX = XX.parent;
        return new aX(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, CX, fX, this.curContext, this.lookAhead, XX)
      }
      recoverByDelete(XX, RX) {
        let CX = XX <= this.p.parser.maxNode;
        CX && this.storeNode(XX, this.pos, RX, 4), this.storeNode(0, this.pos, RX, CX ? 8 : 4), this.pos = this.reducePos = RX, this.score -= 190
      }
      canShift(XX) {
        for (let RX = new AX(this);;) {
          let CX = this.p.parser.stateSlot(RX.state, 4) || this.p.parser.hasAction(RX.state, XX);
          if (0 == CX) return !1;
          if (0 == (65536 & CX)) return !0;
          RX.reduce(CX)
        }
      }
      recoverByInsert(XX) {
        if (this.stack.length >= 300) return [];
        let RX = this.p.parser.nextStates(this.state);
        if (RX.length > 8 || this.stack.length >= 120) {
          let CX = [];
          for (let fX, aX = 0; aX < RX.length; aX += 2)(fX = RX[aX + 1]) != this.state && this.p.parser.hasAction(fX, XX) && CX.push(RX[aX], fX);
          if (this.stack.length < 120)
            for (let XX = 0; CX.length < 8 && XX < RX.length; XX += 2) {
              let fX = RX[XX + 1];
              CX.some(((XX, RX) => 1 & RX && XX == fX)) || CX.push(RX[XX], fX)
            }
          RX = CX
        }
        let CX = [];
        for (let fX = 0; fX < RX.length && CX.length < 4; fX += 2) {
          let XX = RX[fX + 1];
          if (XX == this.state) continue;
          let aX = this.split();
          aX.pushState(XX, this.pos), aX.storeNode(0, aX.pos, aX.pos, 4, !0), aX.shiftContext(RX[fX], this.pos), aX.reducePos = this.pos, aX.score -= 200, CX.push(aX)
        }
        return CX
      }
      forceReduce() {
        let {
          parser: XX
        } = this.p, RX = XX.stateSlot(this.state, 5);
        if (0 == (65536 & RX)) return !1;
        if (!XX.validAction(this.state, RX)) {
          let CX = RX >> 19,
            fX = 65535 & RX,
            aX = this.stack.length - 3 * CX;
          if (aX < 0 || XX.getGoto(this.stack[aX], fX, !1) < 0) {
            let XX = this.findForcedReduction();
            if (null == XX) return !1;
            RX = XX
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(RX), !0
      }
      findForcedReduction() {
        let {
          parser: XX
        } = this.p, RX = [], CX = (fX, aX) => {
          if (!RX.includes(fX)) return RX.push(fX), XX.allActions(fX, (RX => {
            if (393216 & RX);
            else if (65536 & RX) {
              let CX = (RX >> 19) - aX;
              if (CX > 1) {
                let fX = 65535 & RX,
                  aX = this.stack.length - 3 * CX;
                if (aX >= 0 && XX.getGoto(this.stack[aX], fX, !1) >= 0) return CX << 19 | 65536 | fX
              }
            } else {
              let XX = CX(RX, aX + 1);
              if (null != XX) return XX
            }
          }))
        };
        return CX(this.state, 0)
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
          parser: XX
        } = this.p;
        return 65535 == XX.data[XX.stateSlot(this.state, 1)] && !XX.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(XX) {
        if (this.state != XX.state || this.stack.length != XX.stack.length) return !1;
        for (let RX = 0; RX < this.stack.length; RX += 3)
          if (this.stack[RX] != XX.stack[RX]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(XX) {
        return this.p.parser.dialect.flags[XX]
      }
      shiftContext(XX, RX) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, XX, this, this.p.stream.reset(RX)))
      }
      reduceContext(XX, RX) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, XX, this, this.p.stream.reset(RX)))
      }
      emitContext() {
        let XX = this.buffer.length - 1;
        (XX < 0 || -3 != this.buffer[XX]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let XX = this.buffer.length - 1;
        (XX < 0 || -4 != this.buffer[XX]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(XX) {
        if (XX != this.curContext.context) {
          let RX = new nX(this.curContext.tracker, XX);
          RX.hash != this.curContext.hash && this.emitContext(), this.curContext = RX
        }
      }
      setLookAhead(XX) {
        return !(XX <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = XX, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class nX {
      constructor(XX, RX) {
        this.tracker = XX, this.context = RX, this.hash = XX.strict ? XX.hash(RX) : 0
      }
    }
    class AX {
      constructor(XX) {
        this.start = XX, this.state = XX.state, this.stack = XX.stack, this.base = this.stack.length
      }
      reduce(XX) {
        let RX = 65535 & XX,
          CX = XX >> 19;
        0 == CX ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (CX - 1);
        let fX = this.start.p.parser.getGoto(this.stack[this.base - 3], RX, !0);
        this.state = fX
      }
    }
    class oX {
      constructor(XX, RX, CX) {
        this.stack = XX, this.pos = RX, this.index = CX, this.buffer = XX.buffer, 0 == this.index && this.maybeNext()
      }
      static create(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX.bufferBase + XX.buffer.length;
        return new oX(XX, RX, RX - XX.bufferBase)
      }
      maybeNext() {
        let XX = this.stack.parent;
        null != XX && (this.index = this.stack.bufferBase - XX.bufferBase, this.stack = XX, this.buffer = XX.buffer)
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
        return new oX(this.stack, this.pos, this.index)
      }
    }

    function iX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof XX) return XX;
      let CX = null;
      for (let fX = 0, aX = 0; fX < XX.length;) {
        let nX = 0;
        for (;;) {
          let RX = XX.charCodeAt(fX++),
            CX = !1;
          if (126 == RX) {
            nX = 65535;
            break
          }
          RX >= 92 && RX--, RX >= 34 && RX--;
          let aX = RX - 32;
          if (aX >= 46 && (aX -= 46, CX = !0), nX += aX, CX) break;
          nX *= 46
        }
        CX ? CX[aX++] = nX : CX = new RX(nX)
      }
      return CX
    }
    class LX {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const cX = new LX;
    class dX {
      constructor(XX, RX) {
        this.input = XX, this.Je = RX, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = cX, this.rangeIndex = 0, this.pos = this.chunkPos = RX[0].from, this.range = RX[0], this.end = RX[RX.length - 1].to, this.readNext()
      }
      resolveOffset(XX, RX) {
        let CX = this.range,
          fX = this.rangeIndex,
          aX = this.pos + XX;
        for (; aX < CX.from;) {
          if (!fX) return null;
          let XX = this.Je[--fX];
          aX -= CX.from - XX.to, CX = XX
        }
        for (; RX < 0 ? aX > CX.to : aX >= CX.to;) {
          if (fX == this.Je.length - 1) return null;
          let XX = this.Je[++fX];
          aX += XX.from - CX.to, CX = XX
        }
        return aX
      }
      clipPos(XX) {
        if (XX >= this.range.from && XX < this.range.to) return XX;
        for (let RX of this.Je)
          if (RX.to > XX) return Math.max(XX, RX.from);
        return this.end
      }
      peek(XX) {
        let RX, CX, fX = this.chunkOff + XX;
        if (fX >= 0 && fX < this.chunk.length) RX = this.pos + XX, CX = this.chunk.charCodeAt(fX);
        else {
          let fX = this.resolveOffset(XX, 1);
          if (null == fX) return -1;
          if (RX = fX, RX >= this.chunk2Pos && RX < this.chunk2Pos + this.chunk2.length) CX = this.chunk2.charCodeAt(RX - this.chunk2Pos);
          else {
            let XX = this.rangeIndex,
              fX = this.range;
            for (; fX.to <= RX;) fX = this.Je[++XX];
            this.chunk2 = this.input.chunk(this.chunk2Pos = RX), RX + this.chunk2.length > fX.to && (this.chunk2 = this.chunk2.slice(0, fX.to - RX)), CX = this.chunk2.charCodeAt(0)
          }
        }
        return RX >= this.token.lookAhead && (this.token.lookAhead = RX + 1), CX
      }
      acceptToken(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = RX ? this.resolveOffset(RX, -1) : this.pos;
        if (null == CX || CX < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = XX, this.token.end = CX
      }
      acceptTokenTo(XX, RX) {
        this.token.value = XX, this.token.end = RX
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: XX,
            chunkPos: RX
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = XX, this.chunk2Pos = RX, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let XX = this.input.chunk(this.pos),
            RX = this.pos + XX.length;
          this.chunk = RX > this.range.to ? XX.slice(0, this.range.to - this.pos) : XX, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += XX; this.pos + XX >= this.range.to;) {
          if (this.rangeIndex == this.Je.length - 1) return this.setDone();
          XX -= this.range.to - this.pos, this.range = this.Je[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += XX, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Je[this.rangeIndex = this.Je.length - 1], this.chunk = "", this.next = -1
      }
      reset(XX, RX) {
        if (RX ? (this.token = RX, RX.start = XX, RX.lookAhead = XX + 1, RX.value = RX.extended = -1) : this.token = cX, this.pos != XX) {
          if (this.pos = XX, XX == this.end) return this.setDone(), this;
          for (; XX < this.range.from;) this.range = this.Je[--this.rangeIndex];
          for (; XX >= this.range.to;) this.range = this.Je[++this.rangeIndex];
          XX >= this.chunkPos && XX < this.chunkPos + this.chunk.length ? this.chunkOff = XX - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(XX, RX) {
        if (XX >= this.chunkPos && RX <= this.chunkPos + this.chunk.length) return this.chunk.slice(XX - this.chunkPos, RX - this.chunkPos);
        if (XX >= this.chunk2Pos && RX <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(XX - this.chunk2Pos, RX - this.chunk2Pos);
        if (XX >= this.range.from && RX <= this.range.to) return this.input.read(XX, RX);
        let CX = "";
        for (let fX of this.Je) {
          if (fX.from >= RX) break;
          fX.to > XX && (CX += this.input.read(Math.max(fX.from, XX), Math.min(fX.to, RX)))
        }
        return CX
      }
    }
    class hX {
      constructor(XX, RX) {
        this.data = XX, this.id = RX
      }
      token(XX, RX) {
        let {
          parser: CX
        } = RX.p;
        NX(this.data, XX, RX, this.id, CX.data, CX.tokenPrecTable)
      }
    }
    hX.prototype.contextual = hX.prototype.fallback = hX.prototype.extend = !1;
    class PX {
      constructor(XX, RX, CX) {
        this.precTable = RX, this.elseToken = CX, this.data = "string" == typeof XX ? iX(XX) : XX
      }
      token(XX, RX) {
        let CX = XX.pos,
          fX = 0;
        for (;;) {
          let CX = XX.next < 0,
            aX = XX.resolveOffset(1, 1);
          if (NX(this.data, XX, RX, 0, this.data, this.precTable), XX.token.value > -1) break;
          if (null == this.elseToken) return;
          if (CX || fX++, null == aX) break;
          XX.reset(aX, XX.token)
        }
        fX && (XX.reset(CX, XX.token), XX.acceptToken(this.elseToken, fX))
      }
    }
    PX.prototype.contextual = hX.prototype.fallback = hX.prototype.extend = !1;
    class GX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = XX, this.contextual = !!RX.contextual, this.fallback = !!RX.fallback, this.extend = !!RX.extend
      }
    }

    function NX(XX, RX, CX, fX, aX, nX) {
      let AX = 0,
        oX = 1 << fX,
        {
          dialect: iX
        } = CX.p.parser;
      XX: for (; 0 != (oX & XX[AX]);) {
        let CX = XX[AX + 1];
        for (let dX = AX + 3; dX < CX; dX += 2)
          if ((XX[dX + 1] & oX) > 0) {
            let CX = XX[dX];
            if (iX.allows(CX) && (-1 == RX.token.value || RX.token.value == CX || bX(CX, RX.token.value, aX, nX))) {
              RX.acceptToken(CX);
              break
            }
          } let fX = RX.next,
          LX = 0,
          cX = XX[AX + 2];
        if (!(RX.next < 0 && cX > LX && 65535 == XX[CX + 3 * cX - 3])) {
          for (; LX < cX;) {
            let aX = LX + cX >> 1,
              nX = CX + aX + (aX << 1),
              oX = XX[nX],
              iX = XX[nX + 1] || 65536;
            if (fX < oX) cX = aX;
            else {
              if (!(fX >= iX)) {
                AX = XX[nX + 2], RX.advance();
                continue XX
              }
              LX = aX + 1
            }
          }
          break
        }
        AX = XX[CX + 3 * cX - 1]
      }
    }

    function eX(XX, RX, CX) {
      for (let fX, aX = RX; 65535 != (fX = XX[aX]); aX++)
        if (fX == CX) return aX - RX;
      return -1
    }

    function bX(XX, RX, CX, fX) {
      let aX = eX(CX, fX, RX);
      return aX < 0 || eX(CX, fX, XX) < aX
    }
    const QX = "undefined" != typeof process && {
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
    let TX = null;

    function uX(XX, RX, CX) {
      let aX = XX.cursor(fX.f.IncludeAnonymous);
      for (aX.moveTo(RX);;)
        if (!(CX < 0 ? aX.childBefore(RX) : aX.childAfter(RX)))
          for (;;) {
            if ((CX < 0 ? aX.to < RX : aX.from > RX) && !aX.type.isError) return CX < 0 ? Math.max(0, Math.min(aX.to - 1, RX - 25)) : Math.min(XX.length, Math.max(aX.from + 1, RX + 25));
            if (CX < 0 ? aX.prevSibling() : aX.nextSibling()) break;
            if (!aX.parent()) return CX < 0 ? 0 : XX.length
          }
    }
    class jX {
      constructor(XX, RX) {
        this.fragments = XX, this.nodeSet = RX, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let XX = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (XX) {
          for (this.safeFrom = XX.openStart ? uX(XX.tree, XX.from + XX.offset, 1) - XX.offset : XX.from, this.safeTo = XX.openEnd ? uX(XX.tree, XX.to + XX.offset, -1) - XX.offset : XX.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(XX.tree), this.start.push(-XX.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(XX) {
        if (XX < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= XX;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let RX = this.trees.length - 1;
          if (RX < 0) return this.nextFragment(), null;
          let CX = this.trees[RX],
            aX = this.index[RX];
          if (aX == CX.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let nX = CX.children[aX],
            AX = this.start[RX] + CX.positions[aX];
          if (AX > XX) return this.nextStart = AX, null;
          if (nX instanceof fX.v) {
            if (AX == XX) {
              if (AX < this.safeFrom) return null;
              let XX = AX + nX.length;
              if (XX <= this.safeTo) {
                let RX = nX.prop(fX.h.lookAhead);
                if (!RX || XX + RX < this.fragment.to) return nX
              }
            }
            this.index[RX]++, AX + nX.length >= Math.max(this.safeFrom, XX) && (this.trees.push(nX), this.start.push(AX), this.index.push(0))
          } else this.index[RX]++, this.nextStart = AX + nX.length
        }
      }
    }
    class SX {
      constructor(XX, RX) {
        this.stream = RX, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = XX.tokenizers.map((XX => new LX))
      }
      getActions(XX) {
        let RX = 0,
          CX = null,
          {
            parser: fX
          } = XX.p,
          {
            tokenizers: aX
          } = fX,
          nX = fX.stateSlot(XX.state, 3),
          AX = XX.curContext ? XX.curContext.hash : 0,
          oX = 0;
        for (let iX = 0; iX < aX.length; iX++) {
          if (0 == (1 << iX & nX)) continue;
          let fX = aX[iX],
            LX = this.tokens[iX];
          if ((!CX || fX.fallback) && ((fX.contextual || LX.start != XX.pos || LX.mask != nX || LX.context != AX) && (this.updateCachedToken(LX, fX, XX), LX.mask = nX, LX.context = AX), LX.lookAhead > LX.end + 25 && (oX = Math.max(LX.lookAhead, oX)), 0 != LX.value)) {
            let aX = RX;
            if (LX.extended > -1 && (RX = this.addActions(XX, LX.extended, LX.end, RX)), RX = this.addActions(XX, LX.value, LX.end, RX), !fX.extend && (CX = LX, RX > aX)) break
          }
        }
        for (; this.actions.length > RX;) this.actions.pop();
        return oX && XX.setLookAhead(oX), CX || XX.pos != this.stream.end || (CX = new LX, CX.value = XX.p.parser.eofTerm, CX.start = CX.end = XX.pos, RX = this.addActions(XX, CX.value, CX.end, RX)), this.mainToken = CX, this.actions
      }
      getMainToken(XX) {
        if (this.mainToken) return this.mainToken;
        let RX = new LX,
          {
            pos: CX,
            p: fX
          } = XX;
        return RX.start = CX, RX.end = Math.min(CX + 1, fX.stream.end), RX.value = CX == fX.stream.end ? fX.parser.eofTerm : 0, RX
      }
      updateCachedToken(XX, RX, CX) {
        let fX = this.stream.clipPos(CX.pos);
        if (RX.token(this.stream.reset(fX, XX), CX), XX.value > -1) {
          let {
            parser: RX
          } = CX.p;
          for (let fX = 0; fX < RX.specialized.length; fX++)
            if (RX.specialized[fX] == XX.value) {
              let aX = RX.specializers[fX](this.stream.read(XX.start, XX.end), CX);
              if (aX >= 0 && CX.p.parser.dialect.allows(aX >> 1)) {
                0 == (1 & aX) ? XX.value = aX >> 1 : XX.extended = aX >> 1;
                break
              }
            }
        } else XX.value = 0, XX.end = this.stream.clipPos(fX + 1)
      }
      putAction(XX, RX, CX, fX) {
        for (let aX = 0; aX < fX; aX += 3)
          if (this.actions[aX] == XX) return fX;
        return this.actions[fX++] = XX, this.actions[fX++] = RX, this.actions[fX++] = CX, fX
      }
      addActions(XX, RX, CX, fX) {
        let {
          state: aX
        } = XX, {
          parser: nX
        } = XX.p, {
          data: AX
        } = nX;
        for (let oX = 0; oX < 2; oX++)
          for (let XX = nX.stateSlot(aX, oX ? 2 : 1);; XX += 3) {
            if (65535 == AX[XX]) {
              if (1 != AX[XX + 1]) {
                0 == fX && 2 == AX[XX + 1] && (fX = this.putAction(BX(AX, XX + 2), RX, CX, fX));
                break
              }
              XX = BX(AX, XX + 2)
            }
            AX[XX] == RX && (fX = this.putAction(BX(AX, XX + 1), RX, CX, fX))
          }
        return fX
      }
    }
    class zX {
      constructor(XX, RX, CX, fX) {
        this.parser = XX, this.input = RX, this.Je = fX, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new dX(RX, fX), this.tokens = new SX(XX, this.stream), this.topTerm = XX.top[1];
        let {
          from: nX
        } = fX[0];
        this.stacks = [aX.start(this, XX.top[0], nX)], this.fragments = CX.length && this.stream.end - nX > 4 * XX.bufferLength ? new jX(CX, XX.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let XX, RX, CX = this.stacks,
          fX = this.minStackPos,
          aX = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == CX.length) {
          let [XX] = CX;
          for (; XX.forceReduce() && XX.stack.length && XX.stack[XX.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let nX = 0; nX < CX.length; nX++) {
          let AX = CX[nX];
          for (;;) {
            if (this.tokens.mainToken = null, AX.pos > fX) aX.push(AX);
            else {
              if (this.advanceStack(AX, aX, CX)) continue;
              {
                XX || (XX = [], RX = []), XX.push(AX);
                let CX = this.tokens.getMainToken(AX);
                RX.push(CX.value, CX.end)
              }
            }
            break
          }
        }
        if (!aX.length) {
          let RX = XX && function(XX) {
            let RX = null;
            for (let CX of XX) {
              let XX = CX.p.stoppedAt;
              (CX.pos == CX.p.stream.end || null != XX && CX.pos > XX) && CX.p.parser.stateFlag(CX.state, 2) && (!RX || RX.score < CX.score) && (RX = CX)
            }
            return RX
          }(XX);
          if (RX) return QX && console.log("Finish with " + this.stackID(RX)), this.stackToTree(RX);
          if (this.parser.strict) throw QX && XX && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + fX);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && XX) {
          let CX = null != this.stoppedAt && XX[0].pos > this.stoppedAt ? XX[0] : this.runRecovery(XX, RX, aX);
          if (CX) return QX && console.log("Force-finish " + this.stackID(CX)), this.stackToTree(CX.forceAll())
        }
        if (this.recovering) {
          let XX = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (aX.length > XX)
            for (aX.sort(((XX, RX) => RX.score - XX.score)); aX.length > XX;) aX.pop();
          aX.some((XX => XX.reducePos > fX)) && this.recovering--
        } else if (aX.length > 1) {
          XX: for (let XX = 0; XX < aX.length - 1; XX++) {
            let RX = aX[XX];
            for (let CX = XX + 1; CX < aX.length; CX++) {
              let fX = aX[CX];
              if (RX.sameState(fX) || RX.buffer.length > 500 && fX.buffer.length > 500) {
                if (!((RX.score - fX.score || RX.buffer.length - fX.buffer.length) > 0)) {
                  aX.splice(XX--, 1);
                  continue XX
                }
                aX.splice(CX--, 1)
              }
            }
          }
          aX.length > 12 && (aX.sort(((XX, RX) => RX.score - XX.score)), aX.splice(12, aX.length - 12))
        }
        this.minStackPos = aX[0].pos;
        for (let nX = 1; nX < aX.length; nX++) aX[nX].pos < this.minStackPos && (this.minStackPos = aX[nX].pos);
        return null
      }
      stopAt(XX) {
        if (null != this.stoppedAt && this.stoppedAt < XX) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = XX
      }
      advanceStack(XX, RX, CX) {
        let aX = XX.pos,
          {
            parser: nX
          } = this,
          AX = QX ? this.stackID(XX) + " -> " : "";
        if (null != this.stoppedAt && aX > this.stoppedAt) return XX.forceReduce() ? XX : null;
        if (this.fragments) {
          let RX = XX.curContext && XX.curContext.tracker.strict,
            CX = RX ? XX.curContext.hash : 0;
          for (let oX = this.fragments.nodeAt(aX); oX;) {
            let aX = this.parser.nodeSet.types[oX.type.id] == oX.type ? nX.getGoto(XX.state, oX.type.id) : -1;
            if (aX > -1 && oX.length && (!RX || (oX.prop(fX.h.contextHash) || 0) == CX)) return XX.useNode(oX, aX), QX && console.log(AX + this.stackID(XX) + ` (via reuse of ${nX.getName(oX.type.id)})`), !0;
            if (!(oX instanceof fX.v) || 0 == oX.children.length || oX.positions[0] > 0) break;
            let iX = oX.children[0];
            if (!(iX instanceof fX.v && 0 == oX.positions[0])) break;
            oX = iX
          }
        }
        let oX = nX.stateSlot(XX.state, 4);
        if (oX > 0) return XX.reduce(oX), QX && console.log(AX + this.stackID(XX) + ` (via always-reduce ${nX.getName(65535&oX)})`), !0;
        if (XX.stack.length >= 8400)
          for (; XX.stack.length > 6e3 && XX.forceReduce(););
        let iX = this.tokens.getActions(XX);
        for (let fX = 0; fX < iX.length;) {
          let oX = iX[fX++],
            LX = iX[fX++],
            cX = iX[fX++],
            dX = fX == iX.length || !CX,
            hX = dX ? XX : XX.split(),
            PX = this.tokens.mainToken;
          if (hX.apply(oX, LX, PX ? PX.start : hX.pos, cX), QX && console.log(AX + this.stackID(hX) + ` (via ${0==(65536&oX)?"shift":`reduce of ${nX.getName(65535&oX)}`} for ${nX.getName(LX)} @ ${aX}${hX==XX?"":", split"})`), dX) return !0;
          hX.pos > aX ? RX.push(hX) : CX.push(hX)
        }
        return !1
      }
      advanceFully(XX, RX) {
        let CX = XX.pos;
        for (;;) {
          if (!this.advanceStack(XX, null, null)) return !1;
          if (XX.pos > CX) return WX(XX, RX), !0
        }
      }
      runRecovery(XX, RX, CX) {
        let fX = null,
          aX = !1;
        for (let nX = 0; nX < XX.length; nX++) {
          let AX = XX[nX],
            oX = RX[nX << 1],
            iX = RX[1 + (nX << 1)],
            LX = QX ? this.stackID(AX) + " -> " : "";
          if (AX.deadEnd) {
            if (aX) continue;
            if (aX = !0, AX.restart(), QX && console.log(LX + this.stackID(AX) + " (restarted)"), this.advanceFully(AX, CX)) continue
          }
          let cX = AX.split(),
            dX = LX;
          for (let XX = 0; XX < 10 && cX.forceReduce(); XX++) {
            if (QX && console.log(dX + this.stackID(cX) + " (via force-reduce)"), this.advanceFully(cX, CX)) break;
            QX && (dX = this.stackID(cX) + " -> ")
          }
          for (let XX of AX.recoverByInsert(oX)) QX && console.log(LX + this.stackID(XX) + " (via recover-insert)"), this.advanceFully(XX, CX);
          this.stream.end > AX.pos ? (iX == AX.pos && (iX++, oX = 0), AX.recoverByDelete(oX, iX), QX && console.log(LX + this.stackID(AX) + ` (via recover-delete ${this.parser.getName(oX)})`), WX(AX, CX)) : (!fX || fX.score < cX.score) && (fX = cX)
        }
        return fX
      }
      stackToTree(XX) {
        return XX.close(), fX.v.build({
          buffer: oX.create(XX),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Je[0].from,
          length: XX.pos - this.Je[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(XX) {
        let RX = (TX || (TX = new WeakMap)).get(XX);
        return RX || TX.set(XX, RX = String.fromCodePoint(this.nextStackID++)), RX + XX
      }
    }

    function WX(XX, RX) {
      for (let CX = 0; CX < RX.length; CX++) {
        let fX = RX[CX];
        if (fX.pos == XX.pos && fX.sameState(XX)) return void(RX[CX].score < XX.score && (RX[CX] = XX))
      }
      RX.push(XX)
    }
    class ZX {
      constructor(XX, RX, CX) {
        this.source = XX, this.flags = RX, this.disabled = CX
      }
      allows(XX) {
        return !this.disabled || 0 == this.disabled[XX]
      }
    }
    const JX = XX => XX;
    class pX extends fX.r {
      constructor(XX) {
        if (super(), this.wrappers = [], 14 != XX.version) throw new RangeError(`Parser version (${XX.version}) doesn't match runtime version (14)`);
        let RX = XX.nodeNames.split(" ");
        this.minRepeatTerm = RX.length;
        for (let fX = 0; fX < XX.repeatNodeCount; fX++) RX.push("");
        let CX = Object.keys(XX.topRules).map((RX => XX.topRules[RX][1])),
          aX = [];
        for (let fX = 0; fX < RX.length; fX++) aX.push([]);

        function nX(XX, RX, CX) {
          aX[XX].push([RX, RX.deserialize(String(CX))])
        }
        if (XX.nodeProps)
          for (let oX of XX.nodeProps) {
            let XX = oX[0];
            "string" == typeof XX && (XX = fX.h[XX]);
            for (let RX = 1; RX < oX.length;) {
              let CX = oX[RX++];
              if (CX >= 0) nX(CX, XX, oX[RX++]);
              else {
                let fX = oX[RX + -CX];
                for (let aX = -CX; aX > 0; aX--) nX(oX[RX++], XX, fX);
                RX++
              }
            }
          }
        this.nodeSet = new fX.i(RX.map(((RX, nX) => fX.m.define({
          name: nX >= this.minRepeatTerm ? void 0 : RX,
          id: nX,
          props: aX[nX],
          top: CX.indexOf(nX) > -1,
          error: 0 == nX,
          skipped: XX.skippedNodes && XX.skippedNodes.indexOf(nX) > -1
        })))), XX.propSources && (this.nodeSet = this.nodeSet.extend(...XX.propSources)), this.strict = !1, this.bufferLength = fX.b;
        let AX = iX(XX.tokenData);
        this.context = XX.context, this.specializerSpecs = XX.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let fX = 0; fX < this.specializerSpecs.length; fX++) this.specialized[fX] = this.specializerSpecs[fX].term;
        this.specializers = this.specializerSpecs.map(VX), this.states = iX(XX.states, Uint32Array), this.data = iX(XX.stateData), this.goto = iX(XX.goto), this.maxTerm = XX.maxTerm, this.tokenizers = XX.tokenizers.map((XX => "number" == typeof XX ? new hX(AX, XX) : XX)), this.topRules = XX.topRules, this.dialects = XX.dialects || {}, this.dynamicPrecedences = XX.dynamicPrecedences || null, this.tokenPrecTable = XX.tokenPrec, this.termNames = XX.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(XX, RX, CX) {
        let fX = new zX(this, XX, RX, CX);
        for (let aX of this.wrappers) fX = aX(fX, XX, RX, CX);
        return fX
      }
      getGoto(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = this.goto;
        if (RX >= fX[0]) return -1;
        for (let aX = fX[RX + 1];;) {
          let RX = fX[aX++],
            nX = 1 & RX,
            AX = fX[aX++];
          if (nX && CX) return AX;
          for (let CX = aX + (RX >> 1); aX < CX; aX++)
            if (fX[aX] == XX) return AX;
          if (nX) return -1
        }
      }
      hasAction(XX, RX) {
        let CX = this.data;
        for (let fX = 0; fX < 2; fX++)
          for (let aX, nX = this.stateSlot(XX, fX ? 2 : 1);; nX += 3) {
            if (65535 == (aX = CX[nX])) {
              if (1 != CX[nX + 1]) {
                if (2 == CX[nX + 1]) return BX(CX, nX + 2);
                break
              }
              aX = CX[nX = BX(CX, nX + 2)]
            }
            if (aX == RX || 0 == aX) return BX(CX, nX + 1)
          }
        return 0
      }
      stateSlot(XX, RX) {
        return this.states[6 * XX + RX]
      }
      stateFlag(XX, RX) {
        return (this.stateSlot(XX, 0) & RX) > 0
      }
      validAction(XX, RX) {
        return !!this.allActions(XX, (XX => XX == RX || null))
      }
      allActions(XX, RX) {
        let CX = this.stateSlot(XX, 4),
          fX = CX ? RX(CX) : void 0;
        for (let aX = this.stateSlot(XX, 1); null == fX; aX += 3) {
          if (65535 == this.data[aX]) {
            if (1 != this.data[aX + 1]) break;
            aX = BX(this.data, aX + 2)
          }
          fX = RX(BX(this.data, aX + 1))
        }
        return fX
      }
      nextStates(XX) {
        let RX = [];
        for (let CX = this.stateSlot(XX, 1);; CX += 3) {
          if (65535 == this.data[CX]) {
            if (1 != this.data[CX + 1]) break;
            CX = BX(this.data, CX + 2)
          }
          if (0 == (1 & this.data[CX + 2])) {
            let XX = this.data[CX + 1];
            RX.some(((RX, CX) => 1 & CX && RX == XX)) || RX.push(this.data[CX], XX)
          }
        }
        return RX
      }
      configure(XX) {
        let RX = Object.assign(Object.create(pX.prototype), this);
        if (XX.props && (RX.nodeSet = this.nodeSet.extend(...XX.props)), XX.top) {
          let CX = this.topRules[XX.top];
          if (!CX) throw new RangeError(`Invalid top rule name ${XX.top}`);
          RX.top = CX
        }
        return XX.tokenizers && (RX.tokenizers = this.tokenizers.map((RX => {
          let CX = XX.tokenizers.find((XX => XX.from == RX));
          return CX ? CX.to : RX
        }))), XX.specializers && (RX.specializers = this.specializers.slice(), RX.specializerSpecs = this.specializerSpecs.map(((CX, fX) => {
          let aX = XX.specializers.find((XX => XX.from == CX.external));
          if (!aX) return CX;
          let nX = Object.assign(Object.assign({}, CX), {
            external: aX.to
          });
          return RX.specializers[fX] = VX(nX), nX
        }))), XX.contextTracker && (RX.context = XX.contextTracker), XX.dialect && (RX.dialect = this.parseDialect(XX.dialect)), null != XX.strict && (RX.strict = XX.strict), XX.wrap && (RX.wrappers = RX.wrappers.concat(XX.wrap)), null != XX.bufferLength && (RX.bufferLength = XX.bufferLength), RX
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(XX) {
        return this.termNames ? this.termNames[XX] : String(XX <= this.maxNode && this.nodeSet.types[XX].name || XX)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(XX) {
        let RX = this.dynamicPrecedences;
        return null == RX ? 0 : RX[XX] || 0
      }
      parseDialect(XX) {
        let RX = Object.keys(this.dialects),
          CX = RX.map((() => !1));
        if (XX)
          for (let aX of XX.split(" ")) {
            let XX = RX.indexOf(aX);
            XX >= 0 && (CX[XX] = !0)
          }
        let fX = null;
        for (let aX = 0; aX < RX.length; aX++)
          if (!CX[aX])
            for (let XX, CX = this.dialects[RX[aX]]; 65535 != (XX = this.data[CX++]);)(fX || (fX = new Uint8Array(this.maxTerm + 1)))[XX] = 1;
        return new ZX(XX, CX, fX)
      }
      static deserialize(XX) {
        return new pX(XX)
      }
    }

    function BX(XX, RX) {
      return XX[RX] | XX[RX + 1] << 16
    }

    function VX(XX) {
      if (XX.external) {
        let RX = XX.extend ? 1 : 0;
        return (CX, fX) => XX.external(CX, fX) << 1 | RX
      }
      return XX.get
    }
    var MX = CX(53765);
    const UX = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      FX = new class {
        constructor(XX) {
          this.start = XX.start, this.shift = XX.shift || JX, this.reduce = XX.reduce || JX, this.reuse = XX.reuse || JX, this.hash = XX.hash || (() => 0), this.strict = !1 !== XX.strict
        }
      }({
        start: !1,
        shift: (XX, RX) => 5 == RX || 6 == RX || 320 == RX ? XX : 321 == RX,
        strict: !1
      }),
      xX = new GX(((XX, RX) => {
        let {
          next: CX
        } = XX;
        (125 == CX || -1 == CX || RX.context) && XX.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      yX = new GX(((XX, RX) => {
        let CX, {
          next: fX
        } = XX;
        UX.indexOf(fX) > -1 || (47 != fX || 47 != (CX = XX.peek(1)) && 42 != CX) && (125 == fX || 59 == fX || -1 == fX || RX.context || XX.acceptToken(316))
      }), {
        contextual: !0
      }),
      kX = new GX(((XX, RX) => {
        91 != XX.next || RX.context || XX.acceptToken(317)
      }), {
        contextual: !0
      }),
      mX = new GX(((XX, RX) => {
        let {
          next: CX
        } = XX;
        if (43 == CX || 45 == CX) {
          if (XX.advance(), CX == XX.next) {
            XX.advance();
            let CX = !RX.context && RX.canShift(1);
            XX.acceptToken(CX ? 1 : 2)
          }
        } else 63 == CX && 46 == XX.peek(1) && (XX.advance(), XX.advance(), (XX.next < 48 || XX.next > 57) && XX.acceptToken(3))
      }), {
        contextual: !0
      });

    function vX(XX, RX) {
      return XX >= 65 && XX <= 90 || XX >= 97 && XX <= 122 || 95 == XX || XX >= 192 || !RX && XX >= 48 && XX <= 57
    }
    const KX = new GX(((XX, RX) => {
        if (60 != XX.next || !RX.dialectEnabled(0)) return;
        if (XX.advance(), 47 == XX.next) return;
        let CX = 0;
        for (; UX.indexOf(XX.next) > -1;) XX.advance(), CX++;
        if (vX(XX.next, !0)) {
          for (XX.advance(), CX++; vX(XX.next, !1);) XX.advance(), CX++;
          for (; UX.indexOf(XX.next) > -1;) XX.advance(), CX++;
          if (44 == XX.next) return;
          for (let RX = 0;; RX++) {
            if (7 == RX) {
              if (!vX(XX.next, !0)) return;
              break
            }
            if (XX.next != "extends".charCodeAt(RX)) break;
            XX.advance(), CX++
          }
        }
        XX.acceptToken(4, -CX)
      })),
      qX = (0, MX.f)({
        "get set async static": MX.m.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": MX.m.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": MX.m.operatorKeyword,
        "let var const using function class extends": MX.m.definitionKeyword,
        "import export from": MX.m.moduleKeyword,
        "with debugger new": MX.m.keyword,
        TemplateString: MX.m.special(MX.m.string),
        super: MX.m.atom,
        BooleanLiteral: MX.m.bool,
        this: MX.m.self,
        null: MX.m.null,
        Star: MX.m.modifier,
        VariableName: MX.m.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": MX.m.function(MX.m.variableName),
        VariableDefinition: MX.m.definition(MX.m.variableName),
        Label: MX.m.labelName,
        PropertyName: MX.m.propertyName,
        PrivatePropertyName: MX.m.special(MX.m.propertyName),
        "CallExpression/MemberExpression/PropertyName": MX.m.function(MX.m.propertyName),
        "FunctionDeclaration/VariableDefinition": MX.m.function(MX.m.definition(MX.m.variableName)),
        "ClassDeclaration/VariableDefinition": MX.m.definition(MX.m.className),
        "NewExpression/VariableName": MX.m.className,
        PropertyDefinition: MX.m.definition(MX.m.propertyName),
        PrivatePropertyDefinition: MX.m.definition(MX.m.special(MX.m.propertyName)),
        UpdateOp: MX.m.updateOperator,
        "LineComment Hashbang": MX.m.lineComment,
        BlockComment: MX.m.blockComment,
        Number: MX.m.number,
        String: MX.m.string,
        Escape: MX.m.escape,
        ArithOp: MX.m.arithmeticOperator,
        LogicOp: MX.m.logicOperator,
        BitOp: MX.m.bitwiseOperator,
        CompareOp: MX.m.compareOperator,
        RegExp: MX.m.regexp,
        Equals: MX.m.definitionOperator,
        Arrow: MX.m.function(MX.m.punctuation),
        ": Spread": MX.m.punctuation,
        "( )": MX.m.paren,
        "[ ]": MX.m.squareBracket,
        "{ }": MX.m.brace,
        "InterpolationStart InterpolationEnd": MX.m.special(MX.m.brace),
        ".": MX.m.derefOperator,
        ", ;": MX.m.separator,
        "@": MX.m.meta,
        TypeName: MX.m.typeName,
        TypeDefinition: MX.m.definition(MX.m.typeName),
        "type enum interface implements namespace module declare": MX.m.definitionKeyword,
        "abstract global Privacy readonly override": MX.m.modifier,
        "is keyof unique infer asserts": MX.m.operatorKeyword,
        JSXAttributeValue: MX.m.attributeValue,
        JSXText: MX.m.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": MX.m.angleBracket,
        "JSXIdentifier JSXNameSpacedName": MX.m.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": MX.m.attributeName,
        "JSXBuiltin/JSXIdentifier": MX.m.standard(MX.m.tagName)
      }),
      lX = {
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
      YX = {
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
      DX = {
        __proto__: null,
        "<": 193
      },
      IX = pX.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: FX,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [qX],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [yX, kX, mX, KX, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, xX, new PX("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new PX("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: XX => lX[XX] || -1
        }, {
          term: 343,
          get: XX => YX[XX] || -1
        }, {
          term: 95,
          get: XX => DX[XX] || -1
        }],
        tokenPrec: 15201
      });
    var wX = CX(53750),
      HX = CX(53734),
      sX = CX(53743),
      OX = CX(53726);
    const gX = [(0, OX.t)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, OX.t)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, OX.t)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, OX.t)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, OX.t)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, OX.t)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, OX.t)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, OX.t)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, OX.t)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, OX.t)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, OX.t)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      EX = gX.concat([(0, OX.t)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, OX.t)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, OX.t)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      tX = new fX.n,
      rX = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function XR(XX) {
      return (RX, CX) => {
        let fX = RX.node.getChild("VariableDefinition");
        return fX && CX(fX, XX), !0
      }
    }
    const RR = ["FunctionDeclaration"],
      CR = {
        FunctionDeclaration: XR("function"),
        ClassDeclaration: XR("class"),
        ClassExpression: () => !0,
        EnumDeclaration: XR("constant"),
        TypeAliasDeclaration: XR("type"),
        NamespaceDeclaration: XR("namespace"),
        VariableDefinition(XX, RX) {
          XX.matchContext(RR) || RX(XX, "variable")
        },
        TypeDefinition(XX, RX) {
          RX(XX, "type")
        },
        __proto__: null
      };

    function fR(XX, RX) {
      let CX = tX.get(RX);
      if (CX) return CX;
      let aX = [],
        nX = !0;

      function AX(RX, CX) {
        let fX = XX.sliceString(RX.from, RX.to);
        aX.push({
          label: fX,
          type: CX
        })
      }
      return RX.cursor(fX.f.IncludeAnonymous).iterate((RX => {
        if (nX) nX = !1;
        else if (RX.name) {
          let XX = CR[RX.name];
          if (XX && XX(RX, AX) || rX.has(RX.name)) return !1
        } else if (RX.to - RX.from > 8192) {
          for (let CX of fR(XX, RX.node)) aX.push(CX);
          return !1
        }
      })), tX.set(RX, aX), aX
    }
    const aR = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      nR = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function AR(XX) {
      let RX = (0, wX.mb)(XX.state).resolveInner(XX.pos, -1);
      if (nR.indexOf(RX.name) > -1) return null;
      let CX = "VariableName" == RX.name || RX.to - RX.from < 20 && aR.test(XX.state.sliceDoc(RX.from, RX.to));
      if (!CX && !XX.explicit) return null;
      let fX = [];
      for (let aX = RX; aX; aX = aX.parent) rX.has(aX.name) && (fX = fX.concat(fR(XX.state.doc, aX)));
      return {
        options: fX,
        from: CX ? RX.from : XX.pos,
        validFor: aR
      }
    }
    const oR = wX.i.define({
        name: "javascript",
        parser: IX.configure({
          props: [wX.V.add({
            IfStatement: (0, wX.s)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, wX.s)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: wX.z,
            SwitchBody: XX => {
              let RX = XX.textAfter,
                CX = /^\s*\}/.test(RX),
                fX = /^\s*(case|default)\b/.test(RX);
              return XX.baseIndent + (CX ? 0 : fX ? 1 : 2) * XX.unit
            },
            Block: (0, wX.y)({
              closing: "}"
            }),
            ArrowFunction: XX => XX.baseIndent + XX.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, wX.s)({
              except: /^\s*{/
            }),
            JSXElement(XX) {
              let RX = /^\s*<\//.test(XX.textAfter);
              return XX.lineIndent(XX.node.from) + (RX ? 0 : XX.unit)
            },
            JSXEscape(XX) {
              let RX = /\s*\}/.test(XX.textAfter);
              return XX.lineIndent(XX.node.from) + (RX ? 0 : XX.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": XX => XX.column(XX.node.from) + XX.unit
          }), wX.M.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": wX.G,
            BlockComment: XX => ({
              from: XX.from + 2,
              to: XX.to - 2
            }),
            JSXElement(XX) {
              let RX = XX.firstChild;
              if (!RX || "JSXSelfClosingTag" == RX.name) return null;
              let CX = XX.lastChild;
              return {
                from: RX.to,
                to: CX.type.isError ? XX.to : CX.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(XX) {
              var RX;
              let CX = null === (RX = XX.firstChild) || void 0 === RX ? void 0 : RX.nextSibling,
                fX = XX.lastChild;
              return !CX || CX.type.isError ? null : {
                from: CX.to,
                to: fX.type.isError ? XX.to : fX.from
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
      iR = {
        test: XX => /^JSX/.test(XX.name),
        facet: (0, wX.u)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      LR = oR.configure({
        dialect: "ts"
      }, "typescript"),
      cR = oR.configure({
        dialect: "jsx",
        props: [wX.gb.add((XX => XX.isTop ? [iR] : void 0))]
      }),
      dR = oR.configure({
        dialect: "jsx ts",
        props: [wX.gb.add((XX => XX.isTop ? [iR] : void 0))]
      }, "typescript");
    let hR = XX => ({
      label: XX,
      type: "keyword"
    });
    const PR = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(hR),
      GR = PR.concat(["declare", "implements", "private", "protected", "public"].map(hR));

    function NR() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        RX = XX.jsx ? XX.typescript ? dR : cR : XX.typescript ? LR : oR,
        CX = XX.typescript ? EX.concat(GR) : gX.concat(PR);
      return new wX.l(RX, [oR.data.of({
        autocomplete: (0, OX.s)(nR, (0, OX.m)(CX))
      }), oR.data.of({
        autocomplete: AR
      }), XX.jsx ? QR : []])
    }

    function eR(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XX.length;
      for (let fX = null === RX || void 0 === RX ? void 0 : RX.firstChild; fX; fX = fX.nextSibling)
        if ("JSXIdentifier" == fX.name || "JSXBuiltin" == fX.name || "JSXNamespacedName" == fX.name || "JSXMemberExpression" == fX.name) return XX.sliceString(fX.from, Math.min(fX.to, CX));
      return ""
    }
    const bR = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      QR = sX.h.inputHandler.of(((XX, RX, CX, fX, aX) => {
        if ((bR ? XX.composing : XX.compositionStarted) || XX.state.readOnly || RX != CX || ">" != fX && "/" != fX || !oR.isActiveAt(XX.state, RX, -1)) return !1;
        let nX = aX(),
          {
            state: AX
          } = nX,
          oX = AX.changeByRange((XX => {
            var RX;
            let CX, {
                head: aX
              } = XX,
              nX = (0, wX.mb)(AX).resolveInner(aX - 1, -1);
            if ("JSXStartTag" == nX.name && (nX = nX.parent), AX.doc.sliceString(aX - 1, aX) != fX || "JSXAttributeValue" == nX.name && nX.to > aX);
            else {
              if (">" == fX && "JSXFragmentTag" == nX.name) return {
                range: XX,
                changes: {
                  from: aX,
                  insert: "</>"
                }
              };
              if ("/" == fX && "JSXStartCloseTag" == nX.name) {
                let XX = nX.parent,
                  fX = XX.parent;
                if (fX && XX.from == aX - 2 && ((CX = eR(AX.doc, fX.firstChild, aX)) || "JSXFragmentTag" == (null === (RX = fX.firstChild) || void 0 === RX ? void 0 : RX.name))) {
                  let XX = `${CX}>`;
                  return {
                    range: HX.o.cursor(aX + XX.length, -1),
                    changes: {
                      from: aX,
                      insert: XX
                    }
                  }
                }
              } else if (">" == fX) {
                let RX = function(XX) {
                  for (;;) {
                    if ("JSXOpenTag" == XX.name || "JSXSelfClosingTag" == XX.name || "JSXFragmentTag" == XX.name) return XX;
                    if ("JSXEscape" == XX.name || !XX.parent) return null;
                    XX = XX.parent
                  }
                }(nX);
                if (RX && "JSXOpenTag" == RX.name && !/^\/?>|^<\//.test(AX.doc.sliceString(aX, aX + 2)) && (CX = eR(AX.doc, RX, aX))) return {
                  range: XX,
                  changes: {
                    from: aX,
                    insert: `</${CX}>`
                  }
                }
              }
            }
            return {
              range: XX
            }
          }));
        return !oX.changes.empty && (XX.dispatch([nX, AX.update(oX, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  53750: (XX, RX, CX) => {
    CX.d(RX, {
      $: () => UX,
      D: () => QR,
      G: () => gX,
      I: () => LR,
      M: () => OX,
      N: () => bX,
      O: () => MX,
      S: () => FX,
      V: () => yX,
      Y: () => HX,
      b: () => uR,
      bb: () => VX,
      db: () => YR,
      f: () => xX,
      gb: () => dX,
      i: () => GX,
      kb: () => WR,
      l: () => pX,
      lb: () => eX,
      mb: () => NX,
      o: () => vR,
      s: () => IX,
      t: () => pR,
      u: () => cX,
      y: () => lX,
      z: () => DX
    });
    var fX, aX = CX(53759),
      nX = CX(53734),
      AX = CX(53743),
      oX = CX(53765),
      iX = CX(53745);
    const LX = new aX.h;

    function cX(XX) {
      return nX.u.define({
        combine: XX ? RX => RX.concat(XX) : void 0
      })
    }
    const dX = new aX.h;
    class hX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = XX, this.name = fX, nX.q.prototype.hasOwnProperty("tree") || Object.defineProperty(nX.q.prototype, "tree", {
          get() {
            return NX(this)
          }
        }), this.parser = RX, this.extension = [JX.of(this), nX.q.languageData.of(((XX, RX, CX) => {
          let fX = PX(XX, RX, CX),
            aX = fX.type.prop(LX);
          if (!aX) return [];
          let nX = XX.facet(aX),
            AX = fX.type.prop(dX);
          if (AX) {
            let aX = fX.resolve(RX - fX.from, CX);
            for (let RX of AX)
              if (RX.test(aX, XX)) {
                let CX = XX.facet(RX.facet);
                return "replace" == RX.type ? CX : CX.concat(nX)
              }
          }
          return nX
        }))].concat(CX)
      }
      isActiveAt(XX, RX) {
        return PX(XX, RX, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(LX) == this.data
      }
      findRegions(XX) {
        let RX = XX.facet(JX);
        if ((null === RX || void 0 === RX ? void 0 : RX.data) == this.data) return [{
          from: 0,
          to: XX.doc.length
        }];
        if (!RX || !RX.allowsNesting) return [];
        let CX = [],
          fX = (XX, RX) => {
            if (XX.prop(LX) == this.data) return void CX.push({
              from: RX,
              to: RX + XX.length
            });
            let nX = XX.prop(aX.h.mounted);
            if (nX) {
              if (nX.tree.prop(LX) == this.data) {
                if (nX.overlay)
                  for (let XX of nX.overlay) CX.push({
                    from: XX.from + RX,
                    to: XX.to + RX
                  });
                else CX.push({
                  from: RX,
                  to: RX + XX.length
                });
                return
              }
              if (nX.overlay) {
                let XX = CX.length;
                if (fX(nX.tree, nX.overlay[0].from + RX), CX.length > XX) return
              }
            }
            for (let CX = 0; CX < XX.children.length; CX++) {
              let nX = XX.children[CX];
              nX instanceof aX.v && fX(nX, XX.positions[CX] + RX)
            }
          };
        return fX(NX(XX), 0), CX
      }
      get allowsNesting() {
        return !0
      }
    }

    function PX(XX, RX, CX) {
      let fX = XX.facet(JX),
        nX = NX(XX).topNode;
      if (!fX || fX.allowsNesting)
        for (let AX = nX; AX; AX = AX.enter(RX, CX, aX.f.ExcludeBuffers | aX.f.EnterBracketed)) AX.type.isTop && (nX = AX);
      return nX
    }
    hX.setState = nX.I.define();
    class GX extends hX {
      constructor(XX, RX, CX) {
        super(XX, RX, [], CX), this.parser = RX
      }
      static define(XX) {
        let RX = cX(XX.languageData);
        return new GX(RX, XX.parser.configure({
          props: [LX.add((XX => XX.isTop ? RX : void 0))]
        }), XX.name)
      }
      configure(XX, RX) {
        return new GX(this.data, this.parser.configure(XX), RX || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function NX(XX) {
      let RX = XX.field(hX.state, !1);
      return RX ? RX.tree : aX.v.empty
    }

    function eX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX.doc.length;
      var CX;
      return (null === (CX = XX.field(hX.state, !1)) || void 0 === CX ? void 0 : CX.context.isDone(RX)) || !1
    }

    function bX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX.viewport.to,
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        fX = function(XX, RX) {
          let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var fX;
          let aX = null === (fX = XX.field(hX.state, !1)) || void 0 === fX ? void 0 : fX.context;
          if (!aX) return null;
          let nX = aX.viewport;
          aX.updateViewport({
            from: 0,
            to: RX
          });
          let AX = aX.isDone(RX) || aX.work(CX, RX) ? aX.tree : null;
          return aX.updateViewport(nX), AX
        }(XX.state, RX, CX);
      return fX != NX(XX.state) && XX.dispatch({}), !!fX
    }
    class QX {
      constructor(XX) {
        this.doc = XX, this.cursorPos = 0, this.string = "", this.cursor = XX.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(XX) {
        return this.string = this.cursor.next(XX - this.cursorPos).value, this.cursorPos = XX + this.string.length, this.cursorPos - this.string.length
      }
      chunk(XX) {
        return this.syncTo(XX), this.string
      }
      get lineChunks() {
        return !0
      }
      read(XX, RX) {
        let CX = this.cursorPos - this.string.length;
        return XX < CX || RX >= this.cursorPos ? this.doc.sliceString(XX, RX) : this.string.slice(XX - CX, RX - CX)
      }
    }
    let TX = null;
    class uX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          fX = arguments.length > 3 ? arguments[3] : void 0,
          aX = arguments.length > 4 ? arguments[4] : void 0,
          nX = arguments.length > 5 ? arguments[5] : void 0,
          AX = arguments.length > 6 ? arguments[6] : void 0,
          oX = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = XX, this.state = RX, this.fragments = CX, this.tree = fX, this.treeLen = aX, this.viewport = nX, this.skipped = AX, this.scheduleOn = oX, this.parse = null, this.tempSkipped = []
      }
      static create(XX, RX, CX) {
        return new uX(XX, RX, [], aX.v.empty, 0, CX, [], null)
      }
      startParse() {
        return this.parser.startParse(new QX(this.state.doc), this.fragments)
      }
      work(XX, RX) {
        return null != RX && RX >= this.state.doc.length && (RX = void 0), this.tree != aX.v.empty && this.isDone(null !== RX && void 0 !== RX ? RX : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var CX;
          if ("number" == typeof XX) {
            let RX = Date.now() + XX;
            XX = () => Date.now() > RX
          }
          for (this.parse || (this.parse = this.startParse()), null != RX && (null == this.parse.stoppedAt || this.parse.stoppedAt > RX) && RX < this.state.doc.length && this.parse.stopAt(RX);;) {
            let fX = this.parse.advance();
            if (fX) {
              if (this.fragments = this.withoutTempSkipped(aX.s.addTree(fX, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (CX = this.parse.stoppedAt) && void 0 !== CX ? CX : this.state.doc.length, this.tree = fX, this.parse = null, !(this.treeLen < (null !== RX && void 0 !== RX ? RX : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (XX()) return !1
          }
        }))
      }
      takeTree() {
        let XX, RX;
        this.parse && (XX = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > XX) && this.parse.stopAt(XX), this.withContext((() => {
          for (; !(RX = this.parse.advance()););
        })), this.treeLen = XX, this.tree = RX, this.fragments = this.withoutTempSkipped(aX.s.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(XX) {
        let RX = TX;
        TX = this;
        try {
          return XX()
        } finally {
          TX = RX
        }
      }
      withoutTempSkipped(XX) {
        for (let RX; RX = this.tempSkipped.pop();) XX = jX(XX, RX.from, RX.to);
        return XX
      }
      changes(XX, RX) {
        let {
          fragments: CX,
          tree: fX,
          treeLen: nX,
          viewport: AX,
          skipped: oX
        } = this;
        if (this.takeTree(), !XX.empty) {
          let RX = [];
          if (XX.iterChangedRanges(((XX, CX, fX, aX) => RX.push({
              fromA: XX,
              toA: CX,
              fromB: fX,
              toB: aX
            }))), CX = aX.s.applyChanges(CX, RX), fX = aX.v.empty, nX = 0, AX = {
              from: XX.mapPos(AX.from, -1),
              to: XX.mapPos(AX.to, 1)
            }, this.skipped.length) {
            oX = [];
            for (let RX of this.skipped) {
              let CX = XX.mapPos(RX.from, 1),
                fX = XX.mapPos(RX.to, -1);
              CX < fX && oX.push({
                from: CX,
                to: fX
              })
            }
          }
        }
        return new uX(this.parser, RX, CX, fX, nX, AX, oX, this.scheduleOn)
      }
      updateViewport(XX) {
        if (this.viewport.from == XX.from && this.viewport.to == XX.to) return !1;
        this.viewport = XX;
        let RX = this.skipped.length;
        for (let CX = 0; CX < this.skipped.length; CX++) {
          let {
            from: RX,
            to: fX
          } = this.skipped[CX];
          RX < XX.to && fX > XX.from && (this.fragments = jX(this.fragments, RX, fX), this.skipped.splice(CX--, 1))
        }
        return !(this.skipped.length >= RX) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(XX, RX) {
        this.skipped.push({
          from: XX,
          to: RX
        })
      }
      static getSkippingParser(XX) {
        return new class extends aX.r {
          createParse(RX, CX, fX) {
            let nX = fX[0].from,
              AX = fX[fX.length - 1].to;
            return {
              parsedPos: nX,
              advance() {
                let RX = TX;
                if (RX) {
                  for (let XX of fX) RX.tempSkipped.push(XX);
                  XX && (RX.scheduleOn = RX.scheduleOn ? Promise.all([RX.scheduleOn, XX]) : XX)
                }
                return this.parsedPos = AX, new aX.v(aX.m.none, [], [], AX - nX)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(XX) {
        XX = Math.min(XX, this.state.doc.length);
        let RX = this.fragments;
        return this.treeLen >= XX && RX.length && 0 == RX[0].from && RX[0].to >= XX
      }
      static get() {
        return TX
      }
    }

    function jX(XX, RX, CX) {
      return aX.s.applyChanges(XX, [{
        fromA: RX,
        toA: CX,
        fromB: RX,
        toB: CX
      }])
    }
    class SX {
      constructor(XX) {
        this.context = XX, this.tree = XX.tree
      }
      apply(XX) {
        if (!XX.docChanged && this.tree == this.context.tree) return this;
        let RX = this.context.changes(XX.changes, XX.state),
          CX = this.context.treeLen == XX.startState.doc.length ? void 0 : Math.max(XX.changes.mapPos(this.context.treeLen), RX.viewport.to);
        return RX.work(20, CX) || RX.takeTree(), new SX(RX)
      }
      static init(XX) {
        let RX = Math.min(3e3, XX.doc.length),
          CX = uX.create(XX.facet(JX).parser, XX, {
            from: 0,
            to: RX
          });
        return CX.work(20, RX) || CX.takeTree(), new SX(CX)
      }
    }
    hX.state = nX.L.define({
      create: SX.init,
      update(XX, RX) {
        for (let CX of RX.effects)
          if (CX.is(hX.setState)) return CX.value;
        return RX.startState.facet(JX) != RX.state.facet(JX) ? SX.init(RX.state) : XX.apply(RX)
      }
    });
    let zX = XX => {
      let RX = setTimeout((() => XX()), 500);
      return () => clearTimeout(RX)
    };
    "undefined" != typeof requestIdleCallback && (zX = XX => {
      let RX = -1,
        CX = setTimeout((() => {
          RX = requestIdleCallback(XX, {
            timeout: 400
          })
        }), 100);
      return () => RX < 0 ? clearTimeout(CX) : cancelIdleCallback(RX)
    });
    const WX = "undefined" != typeof navigator && (null === (fX = navigator.scheduling) || void 0 === fX ? void 0 : fX.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      ZX = AX.o.fromClass(class {
        constructor(XX) {
          this.view = XX, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(XX) {
          let RX = this.view.state.field(hX.state).context;
          (RX.updateViewport(XX.view.viewport) || this.view.viewport.to > RX.treeLen) && this.scheduleWork(), (XX.docChanged || XX.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(RX)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: XX
          } = this.view, RX = XX.field(hX.state);
          RX.tree == RX.context.tree && RX.context.isDone(XX.doc.length) || (this.working = zX(this.work))
        }
        work(XX) {
          this.working = null;
          let RX = Date.now();
          if (this.chunkEnd < RX && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = RX + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: CX,
            viewport: {
              to: fX
            }
          } = this.view, aX = CX.field(hX.state);
          if (aX.tree == aX.context.tree && aX.context.isDone(fX + 1e5)) return;
          let nX = Date.now() + Math.min(this.chunkBudget, 100, XX && !WX ? Math.max(25, XX.timeRemaining() - 5) : 1e9),
            AX = aX.context.treeLen < fX && CX.doc.length > fX + 1e3,
            oX = aX.context.work((() => WX && WX() || Date.now() > nX), fX + (AX ? 0 : 1e5));
          this.chunkBudget -= Date.now() - RX, (oX || this.chunkBudget <= 0) && (aX.context.takeTree(), this.view.dispatch({
            effects: hX.setState.of(new SX(aX.context))
          })), this.chunkBudget > 0 && (!oX || AX) && this.scheduleWork(), this.checkAsyncSchedule(aX.context)
        }
        checkAsyncSchedule(XX) {
          XX.scheduleOn && (this.workScheduled++, XX.scheduleOn.then((() => this.scheduleWork())).catch((XX => (0, AX.$)(this.view.state, XX))).then((() => this.workScheduled--)), XX.scheduleOn = null)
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
      JX = nX.u.define({
        combine: XX => XX.length ? XX[0] : null,
        enables: XX => [hX.state, ZX, AX.h.contentAttributes.compute([XX], (RX => {
          let CX = RX.facet(XX);
          return CX && CX.name ? {
            "data-language": CX.name
          } : {}
        }))]
      });
    class pX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = XX, this.support = RX, this.extension = [XX, RX]
      }
    }
    const BX = nX.u.define(),
      VX = nX.u.define({
        combine: XX => {
          if (!XX.length) return "  ";
          let RX = XX[0];
          if (!RX || /\S/.test(RX) || Array.from(RX).some((XX => XX != RX[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(XX[0]));
          return RX
        }
      });

    function MX(XX) {
      let RX = XX.facet(VX);
      return 9 == RX.charCodeAt(0) ? XX.tabSize * RX.length : RX.length
    }

    function UX(XX, RX) {
      let CX = "",
        fX = XX.tabSize,
        aX = XX.facet(VX)[0];
      if ("\t" == aX) {
        for (; RX >= fX;) CX += "\t", RX -= fX;
        aX = " "
      }
      for (let nX = 0; nX < RX; nX++) CX += aX;
      return CX
    }

    function FX(XX, RX) {
      XX instanceof nX.q && (XX = new xX(XX));
      for (let fX of XX.state.facet(BX)) {
        let CX = fX(XX, RX);
        if (void 0 !== CX) return CX
      }
      let CX = NX(XX.state);
      return CX.length >= RX ? function(XX, RX, CX) {
        let fX = RX.resolveStack(CX),
          aX = RX.resolveInner(CX, -1).resolve(CX, 0).enterUnfinishedNodesBefore(CX);
        if (aX != fX.node) {
          let XX = [];
          for (let RX = aX; RX && !(RX.from < fX.node.from || RX.to > fX.node.to || RX.from == fX.node.from && RX.type == fX.node.type); RX = RX.parent) XX.push(RX);
          for (let RX = XX.length - 1; RX >= 0; RX--) fX = {
            node: XX[RX],
            next: fX
          }
        }
        return kX(fX, XX, CX)
      }(XX, CX, RX) : null
    }
    class xX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = XX, this.options = RX, this.unit = MX(XX)
      }
      lineAt(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          CX = this.state.doc.lineAt(XX),
          {
            simulateBreak: fX,
            simulateDoubleBreak: aX
          } = this.options;
        return null != fX && fX >= CX.from && fX <= CX.to ? aX && fX == XX ? {
          text: "",
          from: XX
        } : (RX < 0 ? fX < XX : fX <= XX) ? {
          text: CX.text.slice(fX - CX.from),
          from: fX
        } : {
          text: CX.text.slice(0, fX - CX.from),
          from: CX.from
        } : CX
      }
      textAfterPos(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && XX == this.options.simulateBreak) return "";
        let {
          text: CX,
          from: fX
        } = this.lineAt(XX, RX);
        return CX.slice(XX - fX, Math.min(CX.length, XX + 100 - fX))
      }
      column(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: CX,
            from: fX
          } = this.lineAt(XX, RX),
          aX = this.countColumn(CX, XX - fX),
          nX = this.options.overrideIndentation ? this.options.overrideIndentation(fX) : -1;
        return nX > -1 && (aX += nX - this.countColumn(CX, CX.search(/\S|$/))), aX
      }
      countColumn(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX.length;
        return (0, nX.Y)(XX, this.state.tabSize, RX)
      }
      lineIndent(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: CX,
            from: fX
          } = this.lineAt(XX, RX),
          aX = this.options.overrideIndentation;
        if (aX) {
          let XX = aX(fX);
          if (XX > -1) return XX
        }
        return this.countColumn(CX, CX.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const yX = new aX.h;

    function kX(XX, RX, CX) {
      for (let fX = XX; fX; fX = fX.next) {
        let XX = mX(fX.node);
        if (XX) return XX(KX.create(RX, CX, fX))
      }
      return 0
    }

    function mX(XX) {
      let RX = XX.type.prop(yX);
      if (RX) return RX;
      let CX, fX = XX.firstChild;
      if (fX && (CX = fX.type.prop(aX.h.closedBy))) {
        let RX = XX.lastChild,
          fX = RX && CX.indexOf(RX.name) > -1;
        return XX => YX(XX, !0, 1, void 0, fX && ! function(XX) {
          return XX.pos == XX.options.simulateBreak && XX.options.simulateDoubleBreak
        }(XX) ? RX.from : void 0)
      }
      return null == XX.parent ? vX : null
    }

    function vX() {
      return 0
    }
    class KX extends xX {
      constructor(XX, RX, CX) {
        super(XX.state, XX.options), this.base = XX, this.pos = RX, this.context = CX
      }
      get node() {
        return this.context.node
      }
      static create(XX, RX, CX) {
        return new KX(XX, RX, CX)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(XX) {
        let RX = this.state.doc.lineAt(XX.from);
        for (;;) {
          let CX = XX.resolve(RX.from);
          for (; CX.parent && CX.parent.from == CX.from;) CX = CX.parent;
          if (qX(CX, XX)) break;
          RX = this.state.doc.lineAt(CX.from)
        }
        return this.lineIndent(RX.from)
      }
      continue () {
        return kX(this.context.next, this.base, this.pos)
      }
    }

    function qX(XX, RX) {
      for (let CX = RX; CX; CX = CX.parent)
        if (XX == CX) return !0;
      return !1
    }

    function lX(XX) {
      let {
        closing: RX,
        align: CX = !0,
        units: fX = 1
      } = XX;
      return XX => YX(XX, CX, fX, RX)
    }

    function YX(XX, RX, CX, fX, aX) {
      let nX = XX.textAfter,
        AX = nX.match(/^\s*/)[0].length,
        oX = fX && nX.slice(AX, AX + fX.length) == fX || aX == XX.pos + AX,
        iX = RX ? function(XX) {
          let RX = XX.node,
            CX = RX.childAfter(RX.from),
            fX = RX.lastChild;
          if (!CX) return null;
          let aX = XX.options.simulateBreak,
            nX = XX.state.doc.lineAt(CX.from),
            AX = null == aX || aX <= nX.from ? nX.to : Math.min(nX.to, aX);
          for (let oX = CX.to;;) {
            let XX = RX.childAfter(oX);
            if (!XX || XX == fX) return null;
            if (!XX.type.isSkipped) {
              if (XX.from >= AX) return null;
              let RX = /^ */.exec(nX.text.slice(CX.to - nX.from))[0].length;
              return {
                from: CX.from,
                to: CX.to + RX
              }
            }
            oX = XX.to
          }
        }(XX) : null;
      return iX ? oX ? XX.column(iX.from) : XX.column(iX.to) : XX.baseIndent + (oX ? 0 : XX.unit * CX)
    }
    const DX = XX => XX.baseIndent;

    function IX() {
      let {
        except: XX,
        units: RX = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return CX => {
        let fX = XX && XX.test(CX.textAfter);
        return CX.baseIndent + (fX ? 0 : RX * CX.unit)
      }
    }
    const wX = 200;

    function HX() {
      return nX.q.transactionFilter.of((XX => {
        if (!XX.docChanged || !XX.isUserEvent("input.type") && !XX.isUserEvent("input.complete")) return XX;
        let RX = XX.startState.languageDataAt("indentOnInput", XX.startState.selection.main.head);
        if (!RX.length) return XX;
        let CX = XX.newDoc,
          {
            head: fX
          } = XX.newSelection.main,
          aX = CX.lineAt(fX);
        if (fX > aX.from + wX) return XX;
        let nX = CX.sliceString(aX.from, fX);
        if (!RX.some((XX => XX.test(nX)))) return XX;
        let {
          state: AX
        } = XX, oX = -1, iX = [];
        for (let {
            head: LX
          }
          of AX.selection.Je) {
          let XX = AX.doc.lineAt(LX);
          if (XX.from == oX) continue;
          oX = XX.from;
          let RX = FX(AX, XX.from);
          if (null == RX) continue;
          let CX = /^\s*/.exec(XX.text)[0],
            fX = UX(AX, RX);
          CX != fX && iX.push({
            from: XX.from,
            to: XX.from + CX.length,
            insert: fX
          })
        }
        return iX.length ? [XX, {
          changes: iX,
          sequential: !0
        }] : XX
      }))
    }
    const sX = nX.u.define(),
      OX = new aX.h;

    function gX(XX) {
      let RX = XX.firstChild,
        CX = XX.lastChild;
      return RX && RX.to < CX.from ? {
        from: RX.to,
        to: CX.type.isError ? XX.to : CX.from
      } : null
    }

    function EX(XX) {
      let RX = XX.lastChild;
      return RX && RX.to == XX.to && RX.type.isError
    }

    function tX(XX, RX, CX) {
      for (let fX of XX.facet(sX)) {
        let aX = fX(XX, RX, CX);
        if (aX) return aX
      }
      return function(XX, RX, CX) {
        let fX = NX(XX);
        if (fX.length < CX) return null;
        let aX = null;
        for (let nX = fX.resolveStack(CX, 1); nX; nX = nX.next) {
          let AX = nX.node;
          if (AX.to <= CX || AX.from > CX) continue;
          if (aX && AX.from < RX) break;
          let oX = AX.type.prop(OX);
          if (oX && (AX.to < fX.length - 50 || fX.length == XX.doc.length || !EX(AX))) {
            let fX = oX(AX, XX);
            fX && fX.from <= CX && fX.from >= RX && fX.to > CX && (aX = fX)
          }
        }
        return aX
      }(XX, RX, CX)
    }

    function rX(XX, RX) {
      let CX = RX.mapPos(XX.from, 1),
        fX = RX.mapPos(XX.to, -1);
      return CX >= fX ? void 0 : {
        from: CX,
        to: fX
      }
    }
    const XR = nX.I.define({
        map: rX
      }),
      RR = nX.I.define({
        map: rX
      });

    function CR(XX) {
      let RX = [];
      for (let {
          head: CX
        }
        of XX.state.selection.Je) RX.some((XX => XX.from <= CX && XX.to >= CX)) || RX.push(XX.lineBlockAt(CX));
      return RX
    }
    const fR = nX.L.define({
      create: () => AX.c.none,
      update(XX, RX) {
        RX.isUserEvent("delete") && RX.changes.iterChangedRanges(((RX, CX) => XX = aR(XX, RX, CX))), XX = XX.map(RX.changes);
        for (let CX of RX.effects)
          if (CX.is(XR) && !AR(XX, CX.value.from, CX.value.to)) {
            let {
              preparePlaceholder: fX
            } = RX.state.facet(dR), aX = fX ? AX.c.replace({
              widget: new NR(fX(RX.state, CX.value))
            }) : GR;
            XX = XX.update({
              add: [aX.range(CX.value.from, CX.value.to)]
            })
          } else CX.is(RR) && (XX = XX.update({
            filter: (XX, RX) => CX.value.from != XX || CX.value.to != RX,
            filterFrom: CX.value.from,
            filterTo: CX.value.to
          }));
        return RX.selection && (XX = aR(XX, RX.selection.main.head)), XX
      },
      provide: XX => AX.h.Sf.from(XX),
      toJSON(XX, RX) {
        let CX = [];
        return XX.between(0, RX.doc.length, ((XX, RX) => {
          CX.push(XX, RX)
        })), CX
      },
      fromJSON(XX) {
        if (!Array.isArray(XX) || XX.length % 2) throw new RangeError("Invalid JSON for fold state");
        let RX = [];
        for (let CX = 0; CX < XX.length;) {
          let fX = XX[CX++],
            aX = XX[CX++];
          if ("number" != typeof fX || "number" != typeof aX) throw new RangeError("Invalid JSON for fold state");
          RX.push(GR.range(fX, aX))
        }
        return AX.c.set(RX, !0)
      }
    });

    function aR(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RX,
        fX = !1;
      return XX.between(RX, CX, ((XX, aX) => {
        XX < CX && aX > RX && (fX = !0)
      })), fX ? XX.update({
        filterFrom: RX,
        filterTo: CX,
        filter: (XX, fX) => XX >= CX || fX <= RX
      }) : XX
    }

    function nR(XX, RX, CX) {
      var fX;
      let aX = null;
      return null === (fX = XX.field(fR, !1)) || void 0 === fX || fX.between(RX, CX, ((XX, RX) => {
        (!aX || aX.from > XX) && (aX = {
          from: XX,
          to: RX
        })
      })), aX
    }

    function AR(XX, RX, CX) {
      let fX = !1;
      return XX.between(RX, RX, ((XX, aX) => {
        XX == RX && aX == CX && (fX = !0)
      })), fX
    }

    function oR(XX, RX) {
      return XX.field(fR, !1) ? RX : RX.concat(nX.I.appendConfig.of(hR()))
    }

    function iR(XX, RX) {
      let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        fX = XX.state.doc.lineAt(RX.from).number,
        aX = XX.state.doc.lineAt(RX.to).number;
      return AX.h.announce.of(`${XX.state.phrase(CX?"Folded lines":"Unfolded lines")} ${fX} ${XX.state.phrase("to")} ${aX}.`)
    }
    const LR = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: XX => {
          for (let RX of CR(XX)) {
            let CX = tX(XX.state, RX.from, RX.to);
            if (CX) return XX.dispatch({
              effects: oR(XX.state, [XR.of(CX), iR(XX, CX)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: XX => {
          if (!XX.state.field(fR, !1)) return !1;
          let RX = [];
          for (let CX of CR(XX)) {
            let fX = nR(XX.state, CX.from, CX.to);
            fX && RX.push(RR.of(fX), iR(XX, fX, !1))
          }
          return RX.length && XX.dispatch({
            effects: RX
          }), RX.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: XX => {
          let {
            state: RX
          } = XX, CX = [];
          for (let fX = 0; fX < RX.doc.length;) {
            let aX = XX.lineBlockAt(fX),
              nX = tX(RX, aX.from, aX.to);
            nX && CX.push(XR.of(nX)), fX = (nX ? XX.lineBlockAt(nX.to) : aX).to + 1
          }
          return CX.length && XX.dispatch({
            effects: oR(XX.state, CX)
          }), !!CX.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: XX => {
          let RX = XX.state.field(fR, !1);
          if (!RX || !RX.size) return !1;
          let CX = [];
          return RX.between(0, XX.state.doc.length, ((XX, RX) => {
            CX.push(RR.of({
              from: XX,
              to: RX
            }))
          })), XX.dispatch({
            effects: CX
          }), !0
        }
      }],
      cR = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      dR = nX.u.define({
        combine: XX => (0, nX.W)(XX, cR)
      });

    function hR(XX) {
      let RX = [fR, TR];
      return XX && RX.push(dR.of(XX)), RX
    }

    function PR(XX, RX) {
      let {
        state: CX
      } = XX, fX = CX.facet(dR), aX = RX => {
        let CX = XX.lineBlockAt(XX.posAtDOM(RX.target)),
          fX = nR(XX.state, CX.from, CX.to);
        fX && XX.dispatch({
          effects: RR.of(fX)
        }), RX.preventDefault()
      };
      if (fX.placeholderDOM) return fX.placeholderDOM(XX, aX, RX);
      let nX = document.createElement("span");
      return nX.textContent = fX.placeholderText, nX.setAttribute("aria-label", CX.phrase("folded code")), nX.title = CX.phrase("unfold"), nX.className = "cm-foldPlaceholder", nX.onclick = aX, nX
    }
    const GR = AX.c.replace({
      widget: new class extends AX.p {
        toDOM(XX) {
          return PR(XX, null)
        }
      }
    });
    class NR extends AX.p {
      constructor(XX) {
        super(), this.value = XX
      }
      eq(XX) {
        return this.value == XX.value
      }
      toDOM(XX) {
        return PR(XX, this.value)
      }
    }
    const eR = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class bR extends AX.l {
      constructor(XX, RX) {
        super(), this.config = XX, this.open = RX
      }
      eq(XX) {
        return this.config == XX.config && this.open == XX.open
      }
      toDOM(XX) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let RX = document.createElement("span");
        return RX.textContent = this.open ? this.config.openText : this.config.closedText, RX.title = XX.state.phrase(this.open ? "Fold line" : "Unfold line"), RX
      }
    }

    function QR() {
      let XX = {
          ...eR,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        RX = new bR(XX, !0),
        CX = new bR(XX, !1),
        fX = AX.o.fromClass(class {
          constructor(XX) {
            this.from = XX.viewport.from, this.markers = this.buildMarkers(XX)
          }
          update(RX) {
            (RX.docChanged || RX.viewportChanged || RX.startState.facet(JX) != RX.state.facet(JX) || RX.startState.field(fR, !1) != RX.state.field(fR, !1) || NX(RX.startState) != NX(RX.state) || XX.foldingChanged(RX)) && (this.markers = this.buildMarkers(RX.view))
          }
          buildMarkers(XX) {
            let fX = new nX.A;
            for (let aX of XX.viewportLineBlocks) {
              let nX = nR(XX.state, aX.from, aX.to) ? CX : tX(XX.state, aX.from, aX.to) ? RX : null;
              nX && fX.add(aX.from, aX.from, nX)
            }
            return fX.finish()
          }
        }),
        {
          domEventHandlers: aX
        } = XX;
      return [fX, (0, AX.H)({
        class: "cm-foldGutter",
        markers(XX) {
          var RX;
          return (null === (RX = XX.plugin(fX)) || void 0 === RX ? void 0 : RX.markers) || nX.D.empty
        },
        initialSpacer: () => new bR(XX, !1),
        domEventHandlers: {
          ...aX,
          click: (XX, RX, CX) => {
            if (aX.click && aX.click(XX, RX, CX)) return !0;
            let fX = nR(XX.state, RX.from, RX.to);
            if (fX) return XX.dispatch({
              effects: RR.of(fX)
            }), !0;
            let nX = tX(XX.state, RX.from, RX.to);
            return !!nX && (XX.dispatch({
              effects: XR.of(nX)
            }), !0)
          }
        }
      }), hR()]
    }
    const TR = AX.h.baseTheme({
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
    class uR {
      constructor(XX, RX) {
        let CX;

        function fX(XX) {
          let RX = iX.c.newName();
          return (CX || (CX = Object.create(null)))["." + RX] = XX, RX
        }
        this.specs = XX;
        const aX = "string" == typeof RX.all ? RX.all : RX.all ? fX(RX.all) : void 0,
          nX = RX.scope;
        this.scope = nX instanceof hX ? XX => XX.prop(LX) == nX.data : nX ? XX => XX == nX : void 0, this.style = (0, oX.j)(XX.map((XX => ({
          tag: XX.tag,
          class: XX.class || fX(Object.assign({}, XX, {
            tag: null
          }))
        }))), {
          all: aX
        }).style, this.module = CX ? new iX.c(CX) : null, this.themeType = RX.themeType
      }
      static define(XX, RX) {
        return new uR(XX, RX || {})
      }
    }
    const jR = nX.u.define(),
      SR = nX.u.define({
        combine: XX => XX.length ? [XX[0]] : null
      });

    function zR(XX) {
      let RX = XX.facet(jR);
      return RX.length ? RX : XX.facet(SR)
    }

    function WR(XX, RX) {
      let CX, fX = [JR];
      return XX instanceof uR && (XX.module && fX.push(AX.h.styleModule.of(XX.module)), CX = XX.themeType), (null === RX || void 0 === RX ? void 0 : RX.fallback) ? fX.push(SR.of(XX)) : CX ? fX.push(jR.computeN([AX.h.darkTheme], (RX => RX.facet(AX.h.darkTheme) == ("dark" == CX) ? [XX] : []))) : fX.push(jR.of(XX)), fX
    }
    class ZR {
      constructor(XX) {
        this.markCache = Object.create(null), this.tree = NX(XX.state), this.Sf = this.buildDeco(XX, zR(XX.state)), this.decoratedTo = XX.viewport.to
      }
      update(XX) {
        let RX = NX(XX.state),
          CX = zR(XX.state),
          fX = CX != zR(XX.startState),
          {
            viewport: aX
          } = XX.view,
          nX = XX.changes.mapPos(this.decoratedTo, 1);
        RX.length < aX.to && !fX && RX.type == this.tree.type && nX >= aX.to ? (this.Sf = this.Sf.map(XX.changes), this.decoratedTo = nX) : (RX != this.tree || XX.viewportChanged || fX) && (this.tree = RX, this.Sf = this.buildDeco(XX.view, CX), this.decoratedTo = aX.to)
      }
      buildDeco(XX, RX) {
        if (!RX || !this.tree.length) return AX.c.none;
        let CX = new nX.A;
        for (let {
            from: fX,
            to: aX
          }
          of XX.RXX)(0, oX.d)(this.tree, RX, ((XX, RX, fX) => {
          CX.add(XX, RX, this.markCache[fX] || (this.markCache[fX] = AX.c.mark({
            class: fX
          })))
        }), fX, aX);
        return CX.finish()
      }
    }
    const JR = nX.x.high(AX.o.fromClass(ZR, {
        Sf: XX => XX.Sf
      })),
      pR = uR.define([{
        tag: oX.m.meta,
        color: "#404740"
      }, {
        tag: oX.m.link,
        textDecoration: "underline"
      }, {
        tag: oX.m.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: oX.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: oX.m.strong,
        fontWeight: "bold"
      }, {
        tag: oX.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: oX.m.keyword,
        color: "#708"
      }, {
        tag: [oX.m.atom, oX.m.bool, oX.m.url, oX.m.contentSeparator, oX.m.labelName],
        color: "#219"
      }, {
        tag: [oX.m.literal, oX.m.inserted],
        color: "#164"
      }, {
        tag: [oX.m.string, oX.m.deleted],
        color: "#a11"
      }, {
        tag: [oX.m.regexp, oX.m.escape, oX.m.special(oX.m.string)],
        color: "#e40"
      }, {
        tag: oX.m.definition(oX.m.variableName),
        color: "#00f"
      }, {
        tag: oX.m.local(oX.m.variableName),
        color: "#30a"
      }, {
        tag: [oX.m.typeName, oX.m.namespace],
        color: "#085"
      }, {
        tag: oX.m.className,
        color: "#167"
      }, {
        tag: [oX.m.special(oX.m.variableName), oX.m.macroName],
        color: "#256"
      }, {
        tag: oX.m.definition(oX.m.propertyName),
        color: "#00c"
      }, {
        tag: oX.m.comment,
        color: "#940"
      }, {
        tag: oX.m.invalid,
        color: "#f00"
      }]),
      BR = AX.h.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      VR = 1e4,
      MR = "()[]{}",
      UR = nX.u.define({
        combine: XX => (0, nX.W)(XX, {
          afterCursor: !0,
          brackets: MR,
          maxScanDistance: VR,
          renderMatch: yR
        })
      }),
      FR = AX.c.mark({
        class: "cm-matchingBracket"
      }),
      xR = AX.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function yR(XX) {
      let RX = [],
        CX = XX.matched ? FR : xR;
      return RX.push(CX.range(XX.start.from, XX.start.to)), XX.end && RX.push(CX.range(XX.end.from, XX.end.to)), RX
    }

    function kR(XX) {
      let RX = [],
        CX = XX.facet(UR);
      for (let fX of XX.selection.Je) {
        if (!fX.empty) continue;
        let aX = YR(XX, fX.head, -1, CX) || fX.head > 0 && YR(XX, fX.head - 1, 1, CX) || CX.afterCursor && (YR(XX, fX.head, 1, CX) || fX.head < XX.doc.length && YR(XX, fX.head + 1, -1, CX));
        aX && (RX = RX.concat(CX.renderMatch(aX, XX)))
      }
      return AX.c.set(RX, !0)
    }
    const mR = [AX.o.fromClass(class {
      constructor(XX) {
        this.paused = !1, this.Sf = kR(XX.state)
      }
      update(XX) {
        (XX.docChanged || XX.selectionSet || this.paused) && (XX.view.composing ? (this.Sf = this.Sf.map(XX.changes), this.paused = !0) : (this.Sf = kR(XX.state), this.paused = !1))
      }
    }, {
      Sf: XX => XX.Sf
    }), BR];

    function vR() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [UR.of(XX), mR]
    }
    const KR = new aX.h;

    function qR(XX, RX, CX) {
      let fX = XX.prop(RX < 0 ? aX.h.openedBy : aX.h.closedBy);
      if (fX) return fX;
      if (1 == XX.name.length) {
        let fX = CX.indexOf(XX.name);
        if (fX > -1 && fX % 2 == (RX < 0 ? 1 : 0)) return [CX[fX + RX]]
      }
      return null
    }

    function lR(XX) {
      let RX = XX.type.prop(KR);
      return RX ? RX(XX.node) : XX
    }

    function YR(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        aX = fX.maxScanDistance || VR,
        nX = fX.brackets || MR,
        AX = NX(XX),
        oX = AX.resolveInner(RX, CX);
      for (let iX = oX; iX; iX = iX.parent) {
        let fX = qR(iX.type, CX, nX);
        if (fX && iX.from < iX.to) {
          let aX = lR(iX);
          if (aX && (CX > 0 ? RX >= aX.from && RX < aX.to : RX > aX.from && RX <= aX.to)) return DR(XX, RX, CX, iX, aX, fX, nX)
        }
      }
      return function(XX, RX, CX, fX, aX, nX, AX) {
        if (CX < 0 ? !RX : RX == XX.doc.length) return null;
        let oX = CX < 0 ? XX.sliceDoc(RX - 1, RX) : XX.sliceDoc(RX, RX + 1),
          iX = AX.indexOf(oX);
        if (iX < 0 || iX % 2 == 0 != CX > 0) return null;
        let LX = {
            from: CX < 0 ? RX - 1 : RX,
            to: CX > 0 ? RX + 1 : RX
          },
          cX = XX.doc.iterRange(RX, CX > 0 ? XX.doc.length : 0),
          dX = 0;
        for (let hX = 0; !cX.next().done && hX <= nX;) {
          let XX = cX.value;
          CX < 0 && (hX += XX.length);
          let nX = RX + hX * CX;
          for (let RX = CX > 0 ? 0 : XX.length - 1, oX = CX > 0 ? XX.length : -1; RX != oX; RX += CX) {
            let oX = AX.indexOf(XX[RX]);
            if (!(oX < 0 || fX.resolveInner(nX + RX, 1).type != aX))
              if (oX % 2 == 0 == CX > 0) dX++;
              else {
                if (1 == dX) return {
                  start: LX,
                  end: {
                    from: nX + RX,
                    to: nX + RX + 1
                  },
                  matched: oX >> 1 == iX >> 1
                };
                dX--
              }
          }
          CX > 0 && (hX += XX.length)
        }
        return cX.done ? {
          start: LX,
          matched: !1
        } : null
      }(XX, RX, CX, AX, oX.type, aX, nX)
    }

    function DR(XX, RX, CX, fX, aX, nX, AX) {
      let oX = fX.parent,
        iX = {
          from: aX.from,
          to: aX.to
        },
        LX = 0,
        cX = null === oX || void 0 === oX ? void 0 : oX.cursor();
      if (cX && (CX < 0 ? cX.childBefore(fX.from) : cX.childAfter(fX.to)))
        do {
          if (CX < 0 ? cX.to <= fX.from : cX.from >= fX.to) {
            if (0 == LX && nX.indexOf(cX.type.name) > -1 && cX.from < cX.to) {
              let XX = lR(cX);
              return {
                start: iX,
                end: XX ? {
                  from: XX.from,
                  to: XX.to
                } : void 0,
                matched: !0
              }
            }
            if (qR(cX.type, CX, AX)) LX++;
            else if (qR(cX.type, -CX, AX)) {
              if (0 == LX) {
                let XX = lR(cX);
                return {
                  start: iX,
                  end: XX && XX.from < XX.to ? {
                    from: XX.from,
                    to: XX.to
                  } : void 0,
                  matched: !1
                }
              }
              LX--
            }
          }
        } while (CX < 0 ? cX.prevSibling() : cX.nextSibling());
      return {
        start: iX,
        matched: !1
      }
    }
    const IR = Object.create(null),
      wR = [aX.m.none],
      HR = [],
      sR = Object.create(null),
      OR = Object.create(null);
    for (let [tR, rR] of [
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
      ]) OR[tR] = ER(IR, rR);

    function gR(XX, RX) {
      HR.indexOf(XX) > -1 || (HR.push(XX), console.warn(RX))
    }

    function ER(XX, RX) {
      let CX = [];
      for (let aX of RX.split(" ")) {
        let RX = [];
        for (let CX of aX.split(".")) {
          let fX = XX[CX] || oX.m[CX];
          fX ? "function" == typeof fX ? RX.length ? RX = RX.map(fX) : gR(CX, `Modifier ${CX} used at start of tag`) : RX.length ? gR(CX, `Tag ${CX} used as modifier`) : RX = Array.isArray(fX) ? fX : [fX] : gR(CX, `Unknown highlighting tag ${CX}`)
        }
        for (let XX of RX) CX.push(XX)
      }
      if (!CX.length) return 0;
      let fX = RX.replace(/ /g, "_"),
        nX = fX + " " + CX.map((XX => XX.id)),
        AX = sR[nX];
      if (AX) return AX.id;
      let iX = sR[nX] = aX.m.define({
        id: wR.length,
        name: fX,
        props: [(0, oX.f)({
          [fX]: CX
        })]
      });
      return wR.push(iX), iX.id
    }
    AX.e.RTL, AX.e.LTR
  },
  53785: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => TX,
      c: () => zX
    });
    var fX = CX(53743),
      aX = CX(53734),
      nX = CX(53747);
    class AX {
      constructor(XX, RX, CX) {
        this.from = XX, this.to = RX, this.diagnostic = CX
      }
    }
    class oX {
      constructor(XX, RX, CX) {
        this.diagnostics = XX, this.panel = RX, this.selected = CX
      }
      static init(XX, RX, CX) {
        let nX = CX.facet(jX).markerFilter;
        nX && (XX = nX(XX, CX));
        let AX = XX.slice().sort(((XX, RX) => XX.from - RX.from || XX.to - RX.to)),
          LX = new aX.A,
          cX = [],
          dX = 0,
          hX = CX.doc.iter(),
          PX = 0,
          GX = CX.doc.length;
        for (let aX = 0;;) {
          let XX, RX, CX = aX == AX.length ? null : AX[aX];
          if (!CX && !cX.length) break;
          if (cX.length) XX = dX, RX = cX.reduce(((XX, RX) => Math.min(XX, RX.to)), CX && CX.from > XX ? CX.from : 1e8);
          else {
            if (XX = CX.from, XX > GX) break;
            RX = CX.to, cX.push(CX), aX++
          }
          for (; aX < AX.length;) {
            let CX = AX[aX];
            if (CX.from != XX || !(CX.to > CX.from || CX.to == XX)) {
              RX = Math.min(CX.from, RX);
              break
            }
            cX.push(CX), aX++, RX = Math.min(CX.to, RX)
          }
          RX = Math.min(RX, GX);
          let nX = !1;
          if (cX.some((CX => CX.from == XX && (CX.to == RX || RX == GX))) && (nX = XX == RX, !nX && RX - XX < 10)) {
            let CX = XX - (PX + hX.value.length);
            CX > 0 && (hX.next(CX), PX = XX);
            for (let fX = XX;;) {
              if (fX >= RX) {
                nX = !0;
                break
              }
              if (!hX.lineBreak && PX + hX.value.length > fX) break;
              fX = PX + hX.value.length, PX += hX.value.length, hX.next()
            }
          }
          let oX = xX(cX);
          if (nX) LX.add(XX, XX, fX.c.widget({
            widget: new JX(oX),
            diagnostics: cX.slice()
          }));
          else {
            let CX = cX.reduce(((XX, RX) => RX.markClass ? XX + " " + RX.markClass : XX), "");
            LX.add(XX, RX, fX.c.mark({
              class: "cm-lintRange cm-lintRange-" + oX + CX,
              diagnostics: cX.slice(),
              inclusiveEnd: cX.some((XX => XX.to > RX))
            }))
          }
          if (dX = RX, dX == GX) break;
          for (let fX = 0; fX < cX.length; fX++) cX[fX].to <= dX && cX.splice(fX--, 1)
        }
        let NX = LX.finish();
        return new oX(NX, RX, iX(NX))
      }
    }

    function iX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        fX = null;
      return XX.between(CX, 1e9, ((XX, CX, aX) => {
        let {
          spec: nX
        } = aX;
        if (!(RX && nX.diagnostics.indexOf(RX) < 0))
          if (fX) {
            if (nX.diagnostics.indexOf(fX.diagnostic) < 0) return !1;
            fX = new AX(fX.from, CX, fX.diagnostic)
          } else fX = new AX(XX, CX, RX || nX.diagnostics[0])
      })), fX
    }

    function LX(XX, RX) {
      let CX = RX.pos,
        fX = RX.end || CX,
        aX = XX.state.facet(jX).hideOn(XX, CX, fX);
      if (null != aX) return aX;
      let nX = XX.startState.doc.lineAt(RX.pos);
      return !(!XX.effects.some((XX => XX.is(dX))) && !XX.changes.touchesRange(nX.from, Math.max(nX.to, fX)))
    }

    function cX(XX, RX) {
      return XX.field(GX, !1) ? RX : RX.concat(aX.I.appendConfig.of(yX))
    }
    const dX = aX.I.define(),
      hX = aX.I.define(),
      PX = aX.I.define(),
      GX = aX.L.define({
        create: () => new oX(fX.c.none, null, null),
        update(XX, RX) {
          if (RX.docChanged && XX.diagnostics.size) {
            let CX = XX.diagnostics.map(RX.changes),
              fX = null,
              aX = XX.panel;
            if (XX.selected) {
              let aX = RX.changes.mapPos(XX.selected.from, 1);
              fX = iX(CX, XX.selected.diagnostic, aX) || iX(CX, null, aX)
            }!CX.size && aX && RX.state.facet(jX).autoPanel && (aX = null), XX = new oX(CX, aX, fX)
          }
          for (let CX of RX.effects)
            if (CX.is(dX)) {
              let fX = RX.state.facet(jX).autoPanel ? CX.value.length ? BX.open : null : XX.panel;
              XX = oX.init(CX.value, fX, RX.state)
            } else CX.is(hX) ? XX = new oX(XX.diagnostics, CX.value ? BX.open : null, XX.selected) : CX.is(PX) && (XX = new oX(XX.diagnostics, XX.panel, CX.value));
          return XX
        },
        provide: XX => [fX.kb.from(XX, (XX => XX.panel)), fX.h.Sf.from(XX, (XX => XX.diagnostics))]
      });
    const NX = fX.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function eX(XX, RX, CX) {
      let fX, {
          diagnostics: aX
        } = XX.state.field(GX),
        nX = -1,
        AX = -1;
      aX.between(RX - (CX < 0 ? 1 : 0), RX + (CX > 0 ? 1 : 0), ((XX, aX, oX) => {
        let {
          spec: iX
        } = oX;
        if (RX >= XX && RX <= aX && (XX == aX || (RX > XX || CX > 0) && (RX < aX || CX < 0))) return fX = iX.diagnostics, nX = XX, AX = aX, !1
      }));
      let oX = XX.state.facet(jX).tooltipFilter;
      return fX && oX && (fX = oX(fX, XX.state)), fX ? {
        pos: nX,
        end: AX,
        above: XX.state.doc.lineAt(nX).to < AX,
        create: () => ({
          dom: bX(XX, fX)
        })
      } : null
    }

    function bX(XX, RX) {
      return (0, nX.b)("ul", {
        class: "cm-tooltip-lint"
      }, RX.map((RX => ZX(XX, RX, !1))))
    }
    const QX = XX => {
        let RX = XX.state.field(GX, !1);
        return !(!RX || !RX.panel) && (XX.dispatch({
          effects: hX.of(!1)
        }), !0)
      },
      TX = [{
        key: "Mod-Shift-m",
        run: XX => {
          let RX = XX.state.field(GX, !1);
          RX && RX.panel || XX.dispatch({
            effects: cX(XX.state, [hX.of(!0)])
          });
          let CX = (0, fX.B)(XX, BX.open);
          return CX && CX.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: XX => {
          let RX = XX.state.field(GX, !1);
          if (!RX) return !1;
          let CX = XX.state.selection.main,
            fX = iX(RX.diagnostics, null, CX.to + 1);
          return !(!fX && (fX = iX(RX.diagnostics, null, 0), !fX || fX.from == CX.from && fX.to == CX.to)) && (XX.dispatch({
            selection: {
              anchor: fX.from,
              head: fX.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      uX = fX.o.fromClass(class {
        constructor(XX) {
          this.view = XX, this.timeout = -1, this.set = !0;
          let {
            delay: RX
          } = XX.state.facet(jX);
          this.lintTime = Date.now() + RX, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, RX)
        }
        run() {
          clearTimeout(this.timeout);
          let XX = Date.now();
          if (XX < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - XX);
          else {
            this.set = !1;
            let {
              state: XX
            } = this.view, {
              sources: RX
            } = XX.facet(jX);
            RX.length && function(XX, RX, CX) {
              let fX = [],
                aX = -1;
              for (let nX of XX) nX.then((CX => {
                fX.push(CX), clearTimeout(aX), fX.length == XX.length ? RX(fX) : aX = setTimeout((() => RX(fX)), 200)
              }), CX)
            }(RX.map((XX => Promise.resolve(XX(this.view)))), (RX => {
              this.view.state.doc == XX.doc && this.view.dispatch(function(XX, RX) {
                return {
                  effects: cX(XX, [dX.of(RX)])
                }
              }(this.view.state, RX.reduce(((XX, RX) => XX.concat(RX)))))
            }), (XX => {
              (0, fX.$)(this.view.state, XX)
            }))
          }
        }
        update(XX) {
          let RX = XX.state.facet(jX);
          (XX.docChanged || RX != XX.startState.facet(jX) || RX.needsRefresh && RX.needsRefresh(XX)) && (this.lintTime = Date.now() + RX.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, RX.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const jX = aX.u.define({
      combine: XX => ({
        sources: XX.map((XX => XX.source)).filter((XX => null != XX)),
        ...(0, aX.W)(XX.map((XX => XX.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: SX,
          tooltipFilter: SX,
          needsRefresh: (XX, RX) => XX ? RX ? CX => XX(CX) || RX(CX) : XX : RX,
          hideOn: (XX, RX) => XX ? RX ? (CX, fX, aX) => XX(CX, fX, aX) || RX(CX, fX, aX) : XX : RX,
          autoPanel: (XX, RX) => XX || RX
        })
      })
    });

    function SX(XX, RX) {
      return XX ? RX ? (CX, fX) => RX(XX(CX, fX), fX) : XX : RX
    }

    function zX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [jX.of({
        source: XX,
        config: RX
      }), uX, yX]
    }

    function WX(XX) {
      let RX = [];
      if (XX) XX: for (let {
          name: CX
        }
        of XX) {
        for (let XX = 0; XX < CX.length; XX++) {
          let fX = CX[XX];
          if (/[a-zA-Z]/.test(fX) && !RX.some((XX => XX.toLowerCase() == fX.toLowerCase()))) {
            RX.push(fX);
            continue XX
          }
        }
        RX.push("")
      }
      return RX
    }

    function ZX(XX, RX, CX) {
      var fX;
      let aX = CX ? WX(RX.actions) : [];
      return (0, nX.b)("li", {
        class: "cm-diagnostic cm-diagnostic-" + RX.severity
      }, (0, nX.b)("span", {
        class: "cm-diagnosticText"
      }, RX.renderMessage ? RX.renderMessage(XX) : RX.message), null === (fX = RX.actions) || void 0 === fX ? void 0 : fX.map(((CX, fX) => {
        let AX = !1,
          oX = fX => {
            if (fX.preventDefault(), AX) return;
            AX = !0;
            let aX = iX(XX.state.field(GX).diagnostics, RX);
            aX && CX.apply(XX, aX.from, aX.to)
          },
          {
            name: LX
          } = CX,
          cX = aX[fX] ? LX.indexOf(aX[fX]) : -1,
          dX = cX < 0 ? LX : [LX.slice(0, cX), (0, nX.b)("u", LX.slice(cX, cX + 1)), LX.slice(cX + 1)],
          hX = CX.markClass ? " " + CX.markClass : "";
        return (0, nX.b)("button", {
          type: "button",
          class: "cm-diagnosticAction" + hX,
          onclick: oX,
          onmousedown: oX,
          "aria-label": ` Action: ${LX}${cX<0?"":` (access key "${aX[fX]})"`}.`
        }, dX)
      })), RX.source && (0, nX.b)("div", {
        class: "cm-diagnosticSource"
      }, RX.source))
    }
    class JX extends fX.p {
      constructor(XX) {
        super(), this.sev = XX
      }
      eq(XX) {
        return XX.sev == this.sev
      }
      toDOM() {
        return (0, nX.b)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class pX {
      constructor(XX, RX) {
        this.diagnostic = RX, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = ZX(XX, RX, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class BX {
      constructor(XX) {
        this.view = XX, this.items = [];
        this.list = (0, nX.b)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: RX => {
            if (!(RX.ctrlKey || RX.altKey || RX.metaKey)) {
              if (27 == RX.keyCode) QX(this.view), this.view.focus();
              else if (38 == RX.keyCode || 33 == RX.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == RX.keyCode || 34 == RX.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == RX.keyCode) this.moveSelection(0);
              else if (35 == RX.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == RX.keyCode) this.view.focus();
              else {
                if (!(RX.keyCode >= 65 && RX.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: CX
                  } = this.items[this.selectedIndex], fX = WX(CX.actions);
                  for (let aX = 0; aX < fX.length; aX++)
                    if (fX[aX].toUpperCase().charCodeAt(0) == RX.keyCode) {
                      let RX = iX(this.view.state.field(GX).diagnostics, CX);
                      RX && CX.actions[aX].apply(XX, RX.from, RX.to)
                    }
                }
              }
              RX.preventDefault()
            }
          },
          onclick: XX => {
            for (let RX = 0; RX < this.items.length; RX++) this.items[RX].dom.contains(XX.target) && this.moveSelection(RX)
          }
        }), this.dom = (0, nX.b)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, nX.b)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => QX(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let XX = this.view.state.field(GX).selected;
        if (!XX) return -1;
        for (let RX = 0; RX < this.items.length; RX++)
          if (this.items[RX].diagnostic == XX.diagnostic) return RX;
        return -1
      }
      update() {
        let {
          diagnostics: XX,
          selected: RX
        } = this.view.state.field(GX), CX = 0, fX = !1, aX = null, nX = new Set;
        for (XX.between(0, this.view.state.doc.length, ((XX, AX, oX) => {
            let {
              spec: iX
            } = oX;
            for (let LX of iX.diagnostics) {
              if (nX.has(LX)) continue;
              nX.add(LX);
              let XX, AX = -1;
              for (let RX = CX; RX < this.items.length; RX++)
                if (this.items[RX].diagnostic == LX) {
                  AX = RX;
                  break
                } AX < 0 ? (XX = new pX(this.view, LX), this.items.splice(CX, 0, XX), fX = !0) : (XX = this.items[AX], AX > CX && (this.items.splice(CX, AX - CX), fX = !0)), RX && XX.diagnostic == RX.diagnostic ? XX.dom.hasAttribute("aria-selected") || (XX.dom.setAttribute("aria-selected", "true"), aX = XX) : XX.dom.hasAttribute("aria-selected") && XX.dom.removeAttribute("aria-selected"), CX++
            }
          })); CX < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) fX = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new pX(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), fX = !0), aX ? (this.list.setAttribute("aria-activedescendant", aX.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: aX.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: XX => {
            let {
              sel: RX,
              panel: CX
            } = XX, fX = CX.height / this.list.offsetHeight;
            RX.top < CX.top ? this.list.scrollTop -= (CX.top - RX.top) / fX : RX.bottom > CX.bottom && (this.list.scrollTop += (RX.bottom - CX.bottom) / fX)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), fX && this.sync()
      }
      sync() {
        let XX = this.list.firstChild;

        function RX() {
          let RX = XX;
          XX = RX.nextSibling, RX.remove()
        }
        for (let CX of this.items)
          if (CX.dom.parentNode == this.list) {
            for (; XX != CX.dom;) RX();
            XX = CX.dom.nextSibling
          } else this.list.insertBefore(CX.dom, XX);
        for (; XX;) RX()
      }
      moveSelection(XX) {
        if (this.selectedIndex < 0) return;
        let RX = iX(this.view.state.field(GX).diagnostics, this.items[XX].diagnostic);
        RX && this.view.dispatch({
          selection: {
            anchor: RX.from,
            head: RX.to
          },
          scrollIntoView: !0,
          effects: PX.of(RX)
        })
      }
      static open(XX) {
        return new BX(XX)
      }
    }

    function VX(XX) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(XX)}</svg>')`
    }

    function MX(XX) {
      return VX(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${XX}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const UX = fX.h.baseTheme({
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
        backgroundImage: MX("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: MX("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: MX("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: MX("#66d")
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

    function FX(XX) {
      return "error" == XX ? 4 : "warning" == XX ? 3 : "info" == XX ? 2 : 1
    }

    function xX(XX) {
      let RX = "hint",
        CX = 1;
      for (let fX of XX) {
        let XX = FX(fX.severity);
        XX > CX && (CX = XX, RX = fX.severity)
      }
      return RX
    }
    fX.l;
    const yX = [GX, fX.h.Sf.compute([GX], (XX => {
      let {
        selected: RX,
        panel: CX
      } = XX.field(GX);
      return RX && CX && RX.from != RX.to ? fX.c.set([NX.range(RX.from, RX.to)]) : fX.c.none
    })), (0, fX.R)(eX, {
      hideOn: LX
    }), UX]
  },
  53782: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => tX,
      f: () => bX,
      i: () => rX
    });
    var fX = CX(53743),
      aX = CX(53734),
      nX = CX(53747);
    const AX = "function" == typeof String.prototype.normalize ? XX => XX.normalize("NFKD") : XX => XX;
    class oX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XX.length,
          aX = arguments.length > 4 ? arguments[4] : void 0,
          nX = arguments.length > 5 ? arguments[5] : void 0;
        this.test = nX, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = XX.iterRange(CX, fX), this.bufferStart = CX, this.normalize = aX ? XX => aX(AX(XX)) : AX, this.query = this.normalize(RX)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, aX.R)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let XX = this.peek();
          if (XX < 0) return this.done = !0, this;
          let RX = (0, aX.db)(XX),
            CX = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, aX.S)(XX);
          let fX = this.normalize(RX);
          if (fX.length)
            for (let aX = 0, nX = CX;; aX++) {
              let XX = fX.charCodeAt(aX),
                AX = this.match(XX, nX, this.bufferPos + this.bufferStart);
              if (aX == fX.length - 1) {
                if (AX) return this.value = AX, this;
                break
              }
              nX == CX && aX < RX.length && RX.charCodeAt(aX) == XX && nX++
            }
        }
      }
      match(XX, RX, CX) {
        let fX = null;
        for (let aX = 0; aX < this.matches.length; aX += 2) {
          let RX = this.matches[aX],
            nX = !1;
          this.query.charCodeAt(RX) == XX && (RX == this.query.length - 1 ? fX = {
            from: this.matches[aX + 1],
            to: CX
          } : (this.matches[aX]++, nX = !0)), nX || (this.matches.splice(aX, 2), aX -= 2)
        }
        return this.query.charCodeAt(0) == XX && (1 == this.query.length ? fX = {
          from: RX,
          to: CX
        } : this.matches.push(1, RX)), fX && this.test && !this.test(fX.from, fX.to, this.buffer, this.bufferStart) && (fX = null), fX
      }
    }
    "undefined" != typeof Symbol && (oX.prototype[Symbol.iterator] = function() {
      return this
    });
    const iX = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      LX = "gm" + (null == /x/.unicode ? "" : "u");
    class cX {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : XX.length;
        if (this.text = XX, this.to = aX, this.curLine = "", this.done = !1, this.value = iX, /\\[sWDnr]|\n|\r|\[\^/.test(RX)) return new PX(XX, RX, CX, fX, aX);
        this.re = new RegExp(RX, LX + ((null === CX || void 0 === CX ? void 0 : CX.ignoreCase) ? "i" : "")), this.test = null === CX || void 0 === CX ? void 0 : CX.test, this.iter = XX.iter();
        let nX = XX.lineAt(fX);
        this.curLineStart = nX.from, this.matchPos = GX(XX, fX), this.getLine(this.curLineStart)
      }
      getLine(XX) {
        this.iter.next(XX), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let XX = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = XX;
          let RX = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (RX) {
            let CX = this.curLineStart + RX.index,
              fX = CX + RX[0].length;
            if (this.matchPos = GX(this.text, fX + (CX == fX ? 1 : 0)), CX == this.curLineStart + this.curLine.length && this.nextLine(), (CX < fX || CX > this.value.to) && (!this.test || this.test(CX, fX, RX))) return this.value = {
              from: CX,
              to: fX,
              match: RX
            }, this;
            XX = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), XX = 0
          }
        }
      }
    }
    const dX = new WeakMap;
    class hX {
      constructor(XX, RX) {
        this.from = XX, this.text = RX
      }
      get to() {
        return this.from + this.text.length
      }
      static get(XX, RX, CX) {
        let fX = dX.get(XX);
        if (!fX || fX.from >= CX || fX.to <= RX) {
          let fX = new hX(RX, XX.sliceString(RX, CX));
          return dX.set(XX, fX), fX
        }
        if (fX.from == RX && fX.to == CX) return fX;
        let {
          text: aX,
          from: nX
        } = fX;
        return nX > RX && (aX = XX.sliceString(RX, nX) + aX, nX = RX), fX.to < CX && (aX += XX.sliceString(fX.to, CX)), dX.set(XX, new hX(nX, aX)), new hX(RX, aX.slice(RX - nX, CX - nX))
      }
    }
    class PX {
      constructor(XX, RX, CX, fX, aX) {
        this.text = XX, this.to = aX, this.done = !1, this.value = iX, this.matchPos = GX(XX, fX), this.re = new RegExp(RX, LX + ((null === CX || void 0 === CX ? void 0 : CX.ignoreCase) ? "i" : "")), this.test = null === CX || void 0 === CX ? void 0 : CX.test, this.flat = hX.get(XX, fX, this.chunkEnd(fX + 5e3))
      }
      chunkEnd(XX) {
        return XX >= this.to ? this.to : this.text.lineAt(XX).to
      }
      next() {
        for (;;) {
          let XX = this.re.lastIndex = this.matchPos - this.flat.from,
            RX = this.re.exec(this.flat.text);
          if (RX && !RX[0] && RX.index == XX && (this.re.lastIndex = XX + 1, RX = this.re.exec(this.flat.text)), RX) {
            let XX = this.flat.from + RX.index,
              CX = XX + RX[0].length;
            if ((this.flat.to >= this.to || RX.index + RX[0].length <= this.flat.text.length - 10) && (!this.test || this.test(XX, CX, RX))) return this.value = {
              from: XX,
              to: CX,
              match: RX
            }, this.matchPos = GX(this.text, CX + (XX == CX ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = hX.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function GX(XX, RX) {
      if (RX >= XX.length) return RX;
      let CX, fX = XX.lineAt(RX);
      for (; RX < fX.to && (CX = fX.text.charCodeAt(RX - fX.from)) >= 56320 && CX < 57344;) RX++;
      return RX
    }
    "undefined" != typeof Symbol && (cX.prototype[Symbol.iterator] = PX.prototype[Symbol.iterator] = function() {
      return this
    });
    const NX = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      eX = aX.u.define({
        combine: XX => (0, aX.W)(XX, NX, {
          highlightWordAroundCursor: (XX, RX) => XX || RX,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function bX(XX) {
      let RX = [SX, jX];
      return XX && RX.push(eX.of(XX)), RX
    }
    const QX = fX.c.mark({
        class: "cm-selectionMatch"
      }),
      TX = fX.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function uX(XX, RX, CX, fX) {
      return (0 == CX || XX(RX.sliceDoc(CX - 1, CX)) != aX.k.Word) && (fX == RX.doc.length || XX(RX.sliceDoc(fX, fX + 1)) != aX.k.Word)
    }
    const jX = fX.o.fromClass(class {
        constructor(XX) {
          this.Sf = this.getDeco(XX)
        }
        update(XX) {
          (XX.selectionSet || XX.docChanged || XX.viewportChanged) && (this.Sf = this.getDeco(XX.view))
        }
        getDeco(XX) {
          let RX = XX.state.facet(eX),
            {
              state: CX
            } = XX,
            nX = CX.selection;
          if (nX.Je.length > 1) return fX.c.none;
          let AX, iX = nX.main,
            LX = null;
          if (iX.empty) {
            if (!RX.highlightWordAroundCursor) return fX.c.none;
            let XX = CX.wordAt(iX.head);
            if (!XX) return fX.c.none;
            LX = CX.charCategorizer(iX.head), AX = CX.sliceDoc(XX.from, XX.to)
          } else {
            let XX = iX.to - iX.from;
            if (XX < RX.minSelectionLength || XX > 200) return fX.c.none;
            if (RX.wholeWords) {
              if (AX = CX.sliceDoc(iX.from, iX.to), LX = CX.charCategorizer(iX.head), !uX(LX, CX, iX.from, iX.to) || ! function(XX, RX, CX, fX) {
                  return XX(RX.sliceDoc(CX, CX + 1)) == aX.k.Word && XX(RX.sliceDoc(fX - 1, fX)) == aX.k.Word
                }(LX, CX, iX.from, iX.to)) return fX.c.none
            } else if (AX = CX.sliceDoc(iX.from, iX.to), !AX) return fX.c.none
          }
          let cX = [];
          for (let aX of XX.RXX) {
            let XX = new oX(CX.doc, AX, aX.from, aX.to);
            for (; !XX.next().done;) {
              let {
                from: aX,
                to: nX
              } = XX.value;
              if ((!LX || uX(LX, CX, aX, nX)) && (iX.empty && aX <= iX.from && nX >= iX.to ? cX.push(TX.range(aX, nX)) : (aX >= iX.to || nX <= iX.from) && cX.push(QX.range(aX, nX)), cX.length > RX.maxMatches)) return fX.c.none
            }
          }
          return fX.c.set(cX)
        }
      }, {
        Sf: XX => XX.Sf
      }),
      SX = fX.h.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const zX = aX.u.define({
      combine: XX => (0, aX.W)(XX, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: XX => new XR(XX),
        scrollToMatch: XX => fX.h.scrollIntoView(XX)
      })
    });
    class WX {
      constructor(XX) {
        this.search = XX.search, this.caseSensitive = !!XX.caseSensitive, this.literal = !!XX.literal, this.regexp = !!XX.regexp, this.replace = XX.replace || "", this.valid = !!this.search && (!this.regexp || function(XX) {
          try {
            return new RegExp(XX, LX), !0
          } catch (RX) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!XX.wholeWord, this.test = XX.test
      }
      unquote(XX) {
        return this.literal ? XX : XX.replace(/\\([nrt\\])/g, ((XX, RX) => "n" == RX ? "\n" : "r" == RX ? "\r" : "t" == RX ? "\t" : "\\"))
      }
      eq(XX) {
        return this.search == XX.search && this.replace == XX.replace && this.caseSensitive == XX.caseSensitive && this.regexp == XX.regexp && this.wholeWord == XX.wholeWord && this.test == XX.test
      }
      create() {
        return this.regexp ? new UX(this) : new pX(this)
      }
      getCursor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = XX.doc ? XX : aX.q.create({
            doc: XX
          });
        return null == CX && (CX = fX.doc.length), this.regexp ? BX(this, fX, RX, CX) : JX(this, fX, RX, CX)
      }
    }
    class ZX {
      constructor(XX) {
        this.spec = XX
      }
    }

    function JX(XX, RX, CX, fX) {
      let nX;
      var AX, iX;
      return XX.wholeWord && (AX = RX.doc, iX = RX.charCategorizer(RX.selection.main.head), nX = (XX, RX, CX, fX) => ((fX > XX || fX + CX.length < RX) && (fX = Math.max(0, XX - 2), CX = AX.sliceString(fX, Math.min(AX.length, RX + 2))), (iX(VX(CX, XX - fX)) != aX.k.Word || iX(MX(CX, XX - fX)) != aX.k.Word) && (iX(MX(CX, RX - fX)) != aX.k.Word || iX(VX(CX, RX - fX)) != aX.k.Word))), XX.test && (nX = function(XX, RX, CX) {
        return (fX, aX, nX, AX) => {
          if (CX && !CX(fX, aX, nX, AX)) return !1;
          let oX = fX >= AX && aX <= AX + nX.length ? nX.slice(fX - AX, aX - AX) : RX.doc.sliceString(fX, aX);
          return XX(oX, RX, fX, aX)
        }
      }(XX.test, RX, nX)), new oX(RX.doc, XX.unquoted, CX, fX, XX.caseSensitive ? void 0 : XX => XX.toLowerCase(), nX)
    }
    class pX extends ZX {
      constructor(XX) {
        super(XX)
      }
      nextMatch(XX, RX, CX) {
        let fX = JX(this.spec, XX, CX, XX.doc.length).nextOverlapping();
        if (fX.done) {
          let CX = Math.min(XX.doc.length, RX + this.spec.unquoted.length);
          fX = JX(this.spec, XX, 0, CX).nextOverlapping()
        }
        return fX.done || fX.value.from == RX && fX.value.to == CX ? null : fX.value
      }
      prevMatchInRange(XX, RX, CX) {
        for (let fX = CX;;) {
          let CX = Math.max(RX, fX - 1e4 - this.spec.unquoted.length),
            aX = JX(this.spec, XX, CX, fX),
            nX = null;
          for (; !aX.nextOverlapping().done;) nX = aX.value;
          if (nX) return nX;
          if (CX == RX) return null;
          fX -= 1e4
        }
      }
      prevMatch(XX, RX, CX) {
        let fX = this.prevMatchInRange(XX, 0, RX);
        return fX || (fX = this.prevMatchInRange(XX, Math.max(0, CX - this.spec.unquoted.length), XX.doc.length)), !fX || fX.from == RX && fX.to == CX ? null : fX
      }
      getReplacement(XX) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(XX, RX) {
        let CX = JX(this.spec, XX, 0, XX.doc.length),
          fX = [];
        for (; !CX.next().done;) {
          if (fX.length >= RX) return null;
          fX.push(CX.value)
        }
        return fX
      }
      highlight(XX, RX, CX, fX) {
        let aX = JX(this.spec, XX, Math.max(0, RX - this.spec.unquoted.length), Math.min(CX + this.spec.unquoted.length, XX.doc.length));
        for (; !aX.next().done;) fX(aX.value.from, aX.value.to)
      }
    }

    function BX(XX, RX, CX, fX) {
      let nX;
      var AX;
      return XX.wholeWord && (AX = RX.charCategorizer(RX.selection.main.head), nX = (XX, RX, CX) => !CX[0].length || (AX(VX(CX.input, CX.index)) != aX.k.Word || AX(MX(CX.input, CX.index)) != aX.k.Word) && (AX(MX(CX.input, CX.index + CX[0].length)) != aX.k.Word || AX(VX(CX.input, CX.index + CX[0].length)) != aX.k.Word)), XX.test && (nX = function(XX, RX, CX) {
        return (fX, aX, nX) => (!CX || CX(fX, aX, nX)) && XX(nX[0], RX, fX, aX)
      }(XX.test, RX, nX)), new cX(RX.doc, XX.search, {
        ignoreCase: !XX.caseSensitive,
        test: nX
      }, CX, fX)
    }

    function VX(XX, RX) {
      return XX.slice((0, aX.ab)(XX, RX, !1), RX)
    }

    function MX(XX, RX) {
      return XX.slice(RX, (0, aX.ab)(XX, RX))
    }
    class UX extends ZX {
      nextMatch(XX, RX, CX) {
        let fX = BX(this.spec, XX, CX, XX.doc.length).next();
        return fX.done && (fX = BX(this.spec, XX, 0, RX).next()), fX.done ? null : fX.value
      }
      prevMatchInRange(XX, RX, CX) {
        for (let fX = 1;; fX++) {
          let aX = Math.max(RX, CX - 1e4 * fX),
            nX = BX(this.spec, XX, aX, CX),
            AX = null;
          for (; !nX.next().done;) AX = nX.value;
          if (AX && (aX == RX || AX.from > aX + 10)) return AX;
          if (aX == RX) return null
        }
      }
      prevMatch(XX, RX, CX) {
        return this.prevMatchInRange(XX, 0, RX) || this.prevMatchInRange(XX, CX, XX.doc.length)
      }
      getReplacement(XX) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((RX, CX) => {
          if ("&" == CX) return XX.match[0];
          if ("$" == CX) return "$";
          for (let fX = CX.length; fX > 0; fX--) {
            let RX = +CX.slice(0, fX);
            if (RX > 0 && RX < XX.match.length) return XX.match[RX] + CX.slice(fX)
          }
          return RX
        }))
      }
      matchAll(XX, RX) {
        let CX = BX(this.spec, XX, 0, XX.doc.length),
          fX = [];
        for (; !CX.next().done;) {
          if (fX.length >= RX) return null;
          fX.push(CX.value)
        }
        return fX
      }
      highlight(XX, RX, CX, fX) {
        let aX = BX(this.spec, XX, Math.max(0, RX - 250), Math.min(CX + 250, XX.doc.length));
        for (; !aX.next().done;) fX(aX.value.from, aX.value.to)
      }
    }
    const FX = aX.I.define(),
      xX = aX.I.define(),
      yX = aX.L.define({
        create: XX => new kX(sX(XX).create(), null),
        update(XX, RX) {
          for (let CX of RX.effects) CX.is(FX) ? XX = new kX(CX.value.create(), XX.panel) : CX.is(xX) && (XX = new kX(XX.query, CX.value ? HX : null));
          return XX
        },
        provide: XX => fX.kb.from(XX, (XX => XX.panel))
      });
    class kX {
      constructor(XX, RX) {
        this.query = XX, this.panel = RX
      }
    }
    const mX = fX.c.mark({
        class: "cm-searchMatch"
      }),
      vX = fX.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      KX = fX.o.fromClass(class {
        constructor(XX) {
          this.view = XX, this.Sf = this.highlight(XX.state.field(yX))
        }
        update(XX) {
          let RX = XX.state.field(yX);
          (RX != XX.startState.field(yX) || XX.docChanged || XX.selectionSet || XX.viewportChanged) && (this.Sf = this.highlight(RX))
        }
        highlight(XX) {
          let {
            query: RX,
            panel: CX
          } = XX;
          if (!CX || !RX.spec.valid) return fX.c.none;
          let {
            view: nX
          } = this, AX = new aX.A;
          for (let fX = 0, aX = nX.RXX, oX = aX.length; fX < oX; fX++) {
            let {
              from: XX,
              to: CX
            } = aX[fX];
            for (; fX < oX - 1 && CX > aX[fX + 1].from - 500;) CX = aX[++fX].to;
            RX.highlight(nX.state, XX, CX, ((XX, RX) => {
              let CX = nX.state.selection.Je.some((CX => CX.from == XX && CX.to == RX));
              AX.add(XX, RX, CX ? vX : mX)
            }))
          }
          return AX.finish()
        }
      }, {
        Sf: XX => XX.Sf
      });

    function qX(XX) {
      return RX => {
        let CX = RX.state.field(yX, !1);
        return CX && CX.query.spec.valid ? XX(RX, CX) : EX(RX)
      }
    }
    const lX = qX(((XX, RX) => {
        let {
          query: CX
        } = RX, {
          to: fX
        } = XX.state.selection.main, nX = CX.nextMatch(XX.state, fX, fX);
        if (!nX) return !1;
        let AX = aX.o.single(nX.from, nX.to),
          oX = XX.state.facet(zX);
        return XX.dispatch({
          selection: AX,
          effects: [aR(XX, nX), oX.scrollToMatch(AX.main, XX)],
          userEvent: "select.search"
        }), gX(XX), !0
      })),
      YX = qX(((XX, RX) => {
        let {
          query: CX
        } = RX, {
          state: fX
        } = XX, {
          from: nX
        } = fX.selection.main, AX = CX.prevMatch(fX, nX, nX);
        if (!AX) return !1;
        let oX = aX.o.single(AX.from, AX.to),
          iX = XX.state.facet(zX);
        return XX.dispatch({
          selection: oX,
          effects: [aR(XX, AX), iX.scrollToMatch(oX.main, XX)],
          userEvent: "select.search"
        }), gX(XX), !0
      })),
      DX = qX(((XX, RX) => {
        let {
          query: CX
        } = RX, fX = CX.matchAll(XX.state, 1e3);
        return !(!fX || !fX.length) && (XX.dispatch({
          selection: aX.o.create(fX.map((XX => aX.o.range(XX.from, XX.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      IX = qX(((XX, RX) => {
        let {
          query: CX
        } = RX, {
          state: nX
        } = XX, {
          from: AX,
          to: oX
        } = nX.selection.main;
        if (nX.readOnly) return !1;
        let iX = CX.nextMatch(nX, AX, AX);
        if (!iX) return !1;
        let LX, cX, dX = iX,
          hX = [],
          PX = [];
        dX.from == AX && dX.to == oX && (cX = nX.toText(CX.getReplacement(dX)), hX.push({
          from: dX.from,
          to: dX.to,
          insert: cX
        }), dX = CX.nextMatch(nX, dX.from, dX.to), PX.push(fX.h.announce.of(nX.phrase("replaced match on line $", nX.doc.lineAt(AX).number) + ".")));
        let GX = XX.state.changes(hX);
        return dX && (LX = aX.o.single(dX.from, dX.to).map(GX), PX.push(aR(XX, dX)), PX.push(nX.facet(zX).scrollToMatch(LX.main, XX))), XX.dispatch({
          changes: GX,
          selection: LX,
          effects: PX,
          userEvent: "input.replace"
        }), !0
      })),
      wX = qX(((XX, RX) => {
        let {
          query: CX
        } = RX;
        if (XX.state.readOnly) return !1;
        let aX = CX.matchAll(XX.state, 1e9).map((XX => {
          let {
            from: RX,
            to: fX
          } = XX;
          return {
            from: RX,
            to: fX,
            insert: CX.getReplacement(XX)
          }
        }));
        if (!aX.length) return !1;
        let nX = XX.state.phrase("replaced $ matches", aX.length) + ".";
        return XX.dispatch({
          changes: aX,
          effects: fX.h.announce.of(nX),
          userEvent: "input.replace.all"
        }), !0
      }));

    function HX(XX) {
      return XX.state.facet(zX).createPanel(XX)
    }

    function sX(XX, RX) {
      var CX, fX, aX, nX, AX;
      let oX = XX.selection.main,
        iX = oX.empty || oX.to > oX.from + 100 ? "" : XX.sliceDoc(oX.from, oX.to);
      if (RX && !iX) return RX;
      let LX = XX.facet(zX);
      return new WX({
        search: (null !== (CX = null === RX || void 0 === RX ? void 0 : RX.literal) && void 0 !== CX ? CX : LX.literal) ? iX : iX.replace(/\n/g, "\\n"),
        caseSensitive: null !== (fX = null === RX || void 0 === RX ? void 0 : RX.caseSensitive) && void 0 !== fX ? fX : LX.caseSensitive,
        literal: null !== (aX = null === RX || void 0 === RX ? void 0 : RX.literal) && void 0 !== aX ? aX : LX.literal,
        regexp: null !== (nX = null === RX || void 0 === RX ? void 0 : RX.regexp) && void 0 !== nX ? nX : LX.regexp,
        wholeWord: null !== (AX = null === RX || void 0 === RX ? void 0 : RX.wholeWord) && void 0 !== AX ? AX : LX.wholeWord
      })
    }

    function OX(XX) {
      let RX = (0, fX.B)(XX, HX);
      return RX && RX.dom.querySelector("[main-field]")
    }

    function gX(XX) {
      let RX = OX(XX);
      RX && RX == XX.root.activeElement && RX.select()
    }
    const EX = XX => {
        let RX = XX.state.field(yX, !1);
        if (RX && RX.panel) {
          let CX = OX(XX);
          if (CX && CX != XX.root.activeElement) {
            let fX = sX(XX.state, RX.query.spec);
            fX.valid && XX.dispatch({
              effects: FX.of(fX)
            }), CX.focus(), CX.select()
          }
        } else XX.dispatch({
          effects: [xX.of(!0), RX ? FX.of(sX(XX.state, RX.query.spec)) : aX.I.appendConfig.of(AR)]
        });
        return !0
      },
      tX = XX => {
        let RX = XX.state.field(yX, !1);
        if (!RX || !RX.panel) return !1;
        let CX = (0, fX.B)(XX, HX);
        return CX && CX.dom.contains(XX.root.activeElement) && XX.focus(), XX.dispatch({
          effects: xX.of(!1)
        }), !0
      },
      rX = [{
        key: "Mod-f",
        run: EX,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: lX,
        shift: YX,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: lX,
        shift: YX,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: tX,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: XX => {
          let {
            state: RX,
            dispatch: CX
          } = XX, fX = RX.selection;
          if (fX.Je.length > 1 || fX.main.empty) return !1;
          let {
            from: nX,
            to: AX
          } = fX.main, iX = [], LX = 0;
          for (let cX = new oX(RX.doc, RX.sliceDoc(nX, AX)); !cX.next().done;) {
            if (iX.length > 1e3) return !1;
            cX.value.from == nX && (LX = iX.length), iX.push(aX.o.range(cX.value.from, cX.value.to))
          }
          return CX(RX.update({
            selection: aX.o.create(iX, LX),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: XX => {
          let {
            state: RX
          } = XX, CX = String(RX.doc.lineAt(XX.state.selection.main.head).number), {
            close: nX,
            result: AX
          } = (0, fX.hb)(XX, {
            label: RX.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: CX
            },
            focus: !0,
            submitLabel: RX.phrase("go")
          });
          return AX.then((CX => {
            let AX = CX && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(CX.elements.line.value);
            if (!AX) return void XX.dispatch({
              effects: nX
            });
            let oX = RX.doc.lineAt(RX.selection.main.head),
              [, iX, LX, cX, dX] = AX,
              hX = cX ? +cX.slice(1) : 0,
              PX = LX ? +LX : oX.number;
            if (LX && dX) {
              let XX = PX / 100;
              iX && (XX = XX * ("-" == iX ? -1 : 1) + oX.number / RX.doc.lines), PX = Math.round(RX.doc.lines * XX)
            } else LX && iX && (PX = PX * ("-" == iX ? -1 : 1) + oX.number);
            let GX = RX.doc.line(Math.max(1, Math.min(RX.doc.lines, PX))),
              NX = aX.o.cursor(GX.from + Math.max(0, Math.min(hX, GX.length)));
            XX.dispatch({
              effects: [nX, fX.h.scrollIntoView(NX.from, {
                y: "center"
              })],
              selection: NX
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: XX => {
          let {
            state: RX,
            dispatch: CX
          } = XX, {
            Je: nX
          } = RX.selection;
          if (nX.some((XX => XX.from === XX.to))) return (XX => {
            let {
              state: RX,
              dispatch: CX
            } = XX, {
              selection: fX
            } = RX, nX = aX.o.create(fX.Je.map((XX => RX.wordAt(XX.head) || aX.o.cursor(XX.head))), fX.mainIndex);
            return !nX.eq(fX) && (CX(RX.update({
              selection: nX
            })), !0)
          })({
            state: RX,
            dispatch: CX
          });
          let AX = RX.sliceDoc(nX[0].from, nX[0].to);
          if (RX.selection.Je.some((XX => RX.sliceDoc(XX.from, XX.to) != AX))) return !1;
          let iX = function(XX, RX) {
            let {
              main: CX,
              Je: fX
            } = XX.selection, aX = XX.wordAt(CX.head), nX = aX && aX.from == CX.from && aX.to == CX.to;
            for (let AX = !1, iX = new oX(XX.doc, RX, fX[fX.length - 1].to);;) {
              if (iX.next(), !iX.done) {
                if (AX && fX.some((XX => XX.from == iX.value.from))) continue;
                if (nX) {
                  let RX = XX.wordAt(iX.value.from);
                  if (!RX || RX.from != iX.value.from || RX.to != iX.value.to) continue
                }
                return iX.value
              }
              if (AX) return null;
              iX = new oX(XX.doc, RX, 0, Math.max(0, fX[fX.length - 1].from - 1)), AX = !0
            }
          }(RX, AX);
          return !!iX && (CX(RX.update({
            selection: RX.selection.addRange(aX.o.range(iX.from, iX.to), !1),
            effects: fX.h.scrollIntoView(iX.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class XR {
      constructor(XX) {
        this.view = XX;
        let RX = this.query = XX.state.field(yX).query.spec;

        function CX(XX, RX, CX) {
          return (0, nX.b)("button", {
            class: "cm-button",
            name: XX,
            onclick: RX,
            type: "button"
          }, CX)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, nX.b)("input", {
          value: RX.search,
          placeholder: RR(XX, "Find"),
          "aria-label": RR(XX, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, nX.b)("input", {
          value: RX.replace,
          placeholder: RR(XX, "Replace"),
          "aria-label": RR(XX, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, nX.b)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: RX.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, nX.b)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: RX.regexp,
          onchange: this.commit
        }), this.wordField = (0, nX.b)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: RX.wholeWord,
          onchange: this.commit
        }), this.dom = (0, nX.b)("div", {
          onkeydown: XX => this.keydown(XX),
          class: "cm-search"
        }, [this.searchField, CX("next", (() => lX(XX)), [RR(XX, "next")]), CX("prev", (() => YX(XX)), [RR(XX, "previous")]), CX("select", (() => DX(XX)), [RR(XX, "all")]), (0, nX.b)("label", null, [this.caseField, RR(XX, "match case")]), (0, nX.b)("label", null, [this.reField, RR(XX, "regexp")]), (0, nX.b)("label", null, [this.wordField, RR(XX, "by word")]), ...XX.state.readOnly ? [] : [(0, nX.b)("br"), this.replaceField, CX("replace", (() => IX(XX)), [RR(XX, "replace")]), CX("replaceAll", (() => wX(XX)), [RR(XX, "replace all")])], (0, nX.b)("button", {
          name: "close",
          onclick: () => tX(XX),
          "aria-label": RR(XX, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let XX = new WX({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        XX.eq(this.query) || (this.query = XX, this.view.dispatch({
          effects: FX.of(XX)
        }))
      }
      keydown(XX) {
        (0, fX.eb)(this.view, XX, "search-panel") ? XX.preventDefault(): 13 == XX.keyCode && XX.target == this.searchField ? (XX.preventDefault(), (XX.shiftKey ? YX : lX)(this.view)) : 13 == XX.keyCode && XX.target == this.replaceField && (XX.preventDefault(), IX(this.view))
      }
      update(XX) {
        for (let RX of XX.transactions)
          for (let XX of RX.effects) XX.is(FX) && !XX.value.eq(this.query) && this.setQuery(XX.value)
      }
      setQuery(XX) {
        this.query = XX, this.searchField.value = XX.search, this.replaceField.value = XX.replace, this.caseField.checked = XX.caseSensitive, this.reField.checked = XX.regexp, this.wordField.checked = XX.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(zX).top
      }
    }

    function RR(XX, RX) {
      return XX.state.phrase(RX)
    }
    const CR = 30,
      fR = /[\s\.,:;?!]/;

    function aR(XX, RX) {
      let {
        from: CX,
        to: aX
      } = RX, nX = XX.state.doc.lineAt(CX), AX = XX.state.doc.lineAt(aX).to, oX = Math.max(nX.from, CX - CR), iX = Math.min(AX, aX + CR), LX = XX.state.sliceDoc(oX, iX);
      if (oX != nX.from)
        for (let fX = 0; fX < CR; fX++)
          if (!fR.test(LX[fX + 1]) && fR.test(LX[fX])) {
            LX = LX.slice(fX);
            break
          } if (iX != AX)
        for (let fX = LX.length - 1; fX > LX.length - CR; fX--)
          if (!fR.test(LX[fX - 1]) && fR.test(LX[fX])) {
            LX = LX.slice(0, fX);
            break
          } return fX.h.announce.of(`${XX.state.phrase("current match")}. ${LX} ${XX.state.phrase("on line")} ${nX.number}.`)
    }
    const nR = fX.h.baseTheme({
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
      AR = [yX, aX.x.low(KX), nR]
  },
  53743: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => UX,
      e: () => LR,
      h: () => pa,
      l: () => cA,
      o: () => gR,
      p: () => VX,
      s: () => Fn,
      v: () => ta,
      z: () => Ln,
      B: () => RA,
      E: () => tn,
      H: () => NA,
      L: () => jn,
      K: () => yA,
      N: () => bn,
      R: () => En,
      T: () => ka,
      X: () => MA,
      $: () => wR,
      ab: () => Zn,
      cb: () => Vn,
      eb: () => Ka,
      hb: () => AA,
      kb: () => nA,
      nb: () => In
    });
    for (var fX = CX(53734), aX = CX(53745), nX = {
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
      }, AX = {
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
      }, oX = "undefined" != typeof navigator && /Mac/.test(navigator.platform), iX = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), LX = 0; LX < 10; LX++) nX[48 + LX] = nX[96 + LX] = String(LX);
    for (LX = 1; LX <= 24; LX++) nX[LX + 111] = "F" + LX;
    for (LX = 65; LX <= 90; LX++) nX[LX] = String.fromCharCode(LX + 32), AX[LX] = String.fromCharCode(LX);
    for (var cX in nX) AX.hasOwnProperty(cX) || (AX[cX] = nX[cX]);
    var dX = CX(53747);
    let hX = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      PX = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const GX = /Edge\/(\d+)/.exec(hX.userAgent),
      NX = /MSIE \d/.test(hX.userAgent),
      eX = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(hX.userAgent),
      bX = !!(NX || eX || GX),
      QX = !bX && /gecko\/(\d+)/i.test(hX.userAgent),
      TX = !bX && /Chrome\/(\d+)/.exec(hX.userAgent),
      uX = "webkitFontSmoothing" in PX.documentElement.style,
      jX = !bX && /Apple Computer/.test(hX.vendor),
      SX = jX && (/Mobile\/\w+/.test(hX.userAgent) || hX.maxTouchPoints > 2);
    var zX = {
      mac: SX || /Mac/.test(hX.platform),
      windows: /Win/.test(hX.platform),
      linux: /Linux|X11/.test(hX.platform),
      ie: bX,
      ie_version: NX ? PX.documentMode || 6 : eX ? +eX[1] : GX ? +GX[1] : 0,
      gecko: QX,
      gecko_version: QX ? +(/Firefox\/(\d+)/.exec(hX.userAgent) || [0, 0])[1] : 0,
      chrome: !!TX,
      chrome_version: TX ? +TX[1] : 0,
      ios: SX,
      android: /Android\b/.test(hX.userAgent),
      webkit: uX,
      webkit_version: uX ? +(/\bAppleWebKit\/(\d+)/.exec(hX.userAgent) || [0, 0])[1] : 0,
      safari: jX,
      safari_version: jX ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(hX.userAgent) || [0, 0])[1] : 0,
      tabSize: null != PX.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function WX(XX, RX) {
      for (let CX in XX) "class" == CX && RX.class ? RX.class += " " + XX.class : "style" == CX && RX.style ? RX.style += ";" + XX.style : RX[CX] = XX[CX];
      return RX
    }
    const ZX = Object.create(null);

    function JX(XX, RX, CX) {
      if (XX == RX) return !0;
      XX || (XX = ZX), RX || (RX = ZX);
      let fX = Object.keys(XX),
        aX = Object.keys(RX);
      if (fX.length - (CX && fX.indexOf(CX) > -1 ? 1 : 0) != aX.length - (CX && aX.indexOf(CX) > -1 ? 1 : 0)) return !1;
      for (let nX of fX)
        if (nX != CX && (-1 == aX.indexOf(nX) || XX[nX] !== RX[nX])) return !1;
      return !0
    }

    function pX(XX, RX, CX) {
      let fX = !1;
      if (RX)
        for (let aX in RX) CX && aX in CX || (fX = !0, "style" == aX ? XX.style.cssText = "" : XX.removeAttribute(aX));
      if (CX)
        for (let aX in CX) RX && RX[aX] == CX[aX] || (fX = !0, "style" == aX ? XX.style.cssText = CX[aX] : XX.setAttribute(aX, CX[aX]));
      return fX
    }

    function BX(XX) {
      let RX = Object.create(null);
      for (let CX = 0; CX < XX.attributes.length; CX++) {
        let fX = XX.attributes[CX];
        RX[fX.name] = fX.value
      }
      return RX
    }
    class VX {
      eq(XX) {
        return !1
      }
      updateDOM(XX, RX, CX) {
        return !1
      }
      compare(XX) {
        return this == XX || this.constructor == XX.constructor && this.eq(XX)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(XX) {
        return !0
      }
      coordsAt(XX, RX, CX) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(XX) {}
    }
    var MX = function(XX) {
      return XX[XX.Text = 0] = "Text", XX[XX.WidgetBefore = 1] = "WidgetBefore", XX[XX.WidgetAfter = 2] = "WidgetAfter", XX[XX.WidgetRange = 3] = "WidgetRange", XX
    }(MX || (MX = {}));
    class UX extends fX.H {
      constructor(XX, RX, CX, fX) {
        super(), this.startSide = XX, this.endSide = RX, this.widget = CX, this.spec = fX
      }
      get heightRelevant() {
        return !1
      }
      static mark(XX) {
        return new FX(XX)
      }
      static widget(XX) {
        let RX = Math.max(-1e4, Math.min(1e4, XX.side || 0)),
          CX = !!XX.block;
        return RX += CX && !XX.inlineOrder ? RX > 0 ? 3e8 : -4e8 : RX > 0 ? 1e8 : -1e8, new yX(XX, RX, RX, CX, XX.widget || null, !1)
      }
      static replace(XX) {
        let RX, CX, fX = !!XX.block;
        if (XX.isBlockGap) RX = -5e8, CX = 4e8;
        else {
          let {
            start: aX,
            end: nX
          } = kX(XX, fX);
          RX = (aX ? fX ? -3e8 : -1 : 5e8) - 1, CX = 1 + (nX ? fX ? 2e8 : 1 : -6e8)
        }
        return new yX(XX, RX, CX, fX, XX.widget || null, !0)
      }
      static line(XX) {
        return new xX(XX)
      }
      static set(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return fX.D.of(XX, RX)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    UX.none = fX.D.empty;
    class FX extends UX {
      constructor(XX) {
        let {
          start: RX,
          end: CX
        } = kX(XX);
        super(RX ? -1 : 5e8, CX ? 1 : -6e8, null, XX), this.tagName = XX.tagName || "span", this.attrs = XX.class && XX.attributes ? WX(XX.attributes, {
          class: XX.class
        }) : XX.class ? {
          class: XX.class
        } : XX.attributes || ZX
      }
      eq(XX) {
        return this == XX || XX instanceof FX && this.tagName == XX.tagName && JX(this.attrs, XX.attrs)
      }
      range(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX;
        if (XX >= RX) throw new RangeError("Mark decorations may not be empty");
        return super.range(XX, RX)
      }
    }
    FX.prototype.point = !1;
    class xX extends UX {
      constructor(XX) {
        super(-2e8, -2e8, null, XX)
      }
      eq(XX) {
        return XX instanceof xX && this.spec.class == XX.spec.class && JX(this.spec.attributes, XX.spec.attributes)
      }
      range(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX;
        if (RX != XX) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(XX, RX)
      }
    }
    xX.prototype.mapMode = fX.w.TrackBefore, xX.prototype.point = !0;
    class yX extends UX {
      constructor(XX, RX, CX, aX, nX, AX) {
        super(RX, CX, nX, XX), this.block = aX, this.isReplace = AX, this.mapMode = aX ? RX <= 0 ? fX.w.TrackBefore : fX.w.TrackAfter : fX.w.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? MX.WidgetRange : this.startSide <= 0 ? MX.WidgetBefore : MX.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(XX) {
        return XX instanceof yX && (RX = this.widget, CX = XX.widget, RX == CX || !!(RX && CX && RX.compare(CX))) && this.block == XX.block && this.startSide == XX.startSide && this.endSide == XX.endSide;
        var RX, CX
      }
      range(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX;
        if (this.isReplace && (XX > RX || XX == RX && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && RX != XX) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(XX, RX)
      }
    }

    function kX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: CX,
          inclusiveEnd: fX
        } = XX;
      return null == CX && (CX = XX.inclusive), null == fX && (fX = XX.inclusive), {
        start: null !== CX && void 0 !== CX ? CX : RX,
        end: null !== fX && void 0 !== fX ? fX : RX
      }
    }

    function mX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aX = CX.length - 1;
      aX >= 0 && CX[aX] + fX >= XX ? CX[aX] = Math.max(CX[aX], RX) : CX.push(XX, RX)
    }
    yX.prototype.point = !0;
    class vX extends fX.H {
      constructor(XX, RX) {
        super(), this.tagName = XX, this.attributes = RX
      }
      eq(XX) {
        return XX == this || XX instanceof vX && this.tagName == XX.tagName && JX(this.attributes, XX.attributes)
      }
      static create(XX) {
        return new vX(XX.tagName, XX.attributes || ZX)
      }
      static set(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return fX.D.of(XX, RX)
      }
    }

    function KX(XX) {
      let RX;
      return RX = 11 == XX.nodeType ? XX.getSelection ? XX : XX.ownerDocument : XX, RX.getSelection()
    }

    function qX(XX, RX) {
      return !!RX && (XX == RX || XX.contains(1 != RX.nodeType ? RX.parentNode : RX))
    }

    function lX(XX, RX) {
      if (!RX.anchorNode) return !1;
      try {
        return qX(XX, RX.anchorNode)
      } catch (CX) {
        return !1
      }
    }

    function YX(XX) {
      return 3 == XX.nodeType ? fR(XX, 0, XX.nodeValue.length).getClientRects() : 1 == XX.nodeType ? XX.getClientRects() : []
    }

    function DX(XX, RX, CX, fX) {
      return !!CX && (HX(XX, RX, CX, fX, -1) || HX(XX, RX, CX, fX, 1))
    }

    function IX(XX) {
      for (var RX = 0;; RX++)
        if (!(XX = XX.previousSibling)) return RX
    }

    function wX(XX) {
      return 1 == XX.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(XX.nodeName)
    }

    function HX(XX, RX, CX, fX, aX) {
      for (;;) {
        if (XX == CX && RX == fX) return !0;
        if (RX == (aX < 0 ? 0 : sX(XX))) {
          if ("DIV" == XX.nodeName) return !1;
          let CX = XX.parentNode;
          if (!CX || 1 != CX.nodeType) return !1;
          RX = IX(XX) + (aX < 0 ? 0 : 1), XX = CX
        } else {
          if (1 != XX.nodeType) return !1;
          if (1 == (XX = XX.childNodes[RX + (aX < 0 ? -1 : 0)]).nodeType && "false" == XX.contentEditable) return !1;
          RX = aX < 0 ? sX(XX) : 0
        }
      }
    }

    function sX(XX) {
      return 3 == XX.nodeType ? XX.nodeValue.length : XX.childNodes.length
    }

    function OX(XX, RX) {
      let CX = RX ? XX.left : XX.right;
      return {
        left: CX,
        right: CX,
        top: XX.top,
        bottom: XX.bottom
      }
    }

    function gX(XX) {
      let RX = XX.visualViewport;
      return RX ? {
        left: 0,
        right: RX.width,
        top: 0,
        bottom: RX.height
      } : {
        left: 0,
        right: XX.innerWidth,
        top: 0,
        bottom: XX.innerHeight
      }
    }

    function EX(XX, RX) {
      let CX = RX.width / XX.offsetWidth,
        fX = RX.height / XX.offsetHeight;
      return (CX > .995 && CX < 1.005 || !isFinite(CX) || Math.abs(RX.width - XX.offsetWidth) < 1) && (CX = 1), (fX > .995 && fX < 1.005 || !isFinite(fX) || Math.abs(RX.height - XX.offsetHeight) < 1) && (fX = 1), {
        scaleX: CX,
        scaleY: fX
      }
    }

    function tX(XX) {
      let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        CX = XX.ownerDocument,
        fX = null,
        aX = null;
      for (let nX = XX.parentNode; nX && (nX != CX.body && (RX && !fX || !aX));)
        if (1 == nX.nodeType) !aX && nX.scrollHeight > nX.clientHeight && (aX = nX), RX && !fX && nX.scrollWidth > nX.clientWidth && (fX = nX), nX = nX.assignedSlot || nX.parentNode;
        else {
          if (11 != nX.nodeType) break;
          nX = nX.host
        } return {
        x: fX,
        y: aX
      }
    }
    vX.prototype.startSide = vX.prototype.endSide = -1;
    class rX {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(XX) {
        return this.anchorNode == XX.anchorNode && this.anchorOffset == XX.anchorOffset && this.focusNode == XX.focusNode && this.focusOffset == XX.focusOffset
      }
      setRange(XX) {
        let {
          anchorNode: RX,
          focusNode: CX
        } = XX;
        this.set(RX, Math.min(XX.anchorOffset, RX ? sX(RX) : 0), CX, Math.min(XX.focusOffset, CX ? sX(CX) : 0))
      }
      set(XX, RX, CX, fX) {
        this.anchorNode = XX, this.anchorOffset = RX, this.focusNode = CX, this.focusOffset = fX
      }
    }
    let XR, RR = null;

    function CR(XX) {
      if (XX.setActive) return XX.setActive();
      if (RR) return XX.focus(RR);
      let RX = [];
      for (let CX = XX; CX && (RX.push(CX, CX.scrollTop, CX.scrollLeft), CX != CX.ownerDocument); CX = CX.parentNode);
      if (XX.focus(null == RR ? {
          get preventScroll() {
            return RR = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !RR) {
        RR = !1;
        for (let XX = 0; XX < RX.length;) {
          let CX = RX[XX++],
            fX = RX[XX++],
            aX = RX[XX++];
          CX.scrollTop != fX && (CX.scrollTop = fX), CX.scrollLeft != aX && (CX.scrollLeft = aX)
        }
      }
    }

    function fR(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RX,
        fX = XR || (XR = document.createRange());
      return fX.setEnd(XX, CX), fX.setStart(XX, RX), fX
    }

    function aR(XX, RX, CX, fX) {
      let aX = {
        key: RX,
        code: RX,
        keyCode: CX,
        which: CX,
        cancelable: !0
      };
      fX && ({
        altKey: aX.altKey,
        ctrlKey: aX.ctrlKey,
        shiftKey: aX.shiftKey,
        metaKey: aX.metaKey
      } = fX);
      let nX = new KeyboardEvent("keydown", aX);
      nX.synthetic = !0, XX.dispatchEvent(nX);
      let AX = new KeyboardEvent("keyup", aX);
      return AX.synthetic = !0, XX.dispatchEvent(AX), nX.defaultPrevented || AX.defaultPrevented
    }

    function nR(XX) {
      return XX instanceof Window ? XX.pageYOffset > Math.max(0, XX.document.documentElement.scrollHeight - XX.innerHeight - 4) : XX.scrollTop > Math.max(1, XX.scrollHeight - XX.clientHeight - 4)
    }

    function AR(XX, RX) {
      for (let CX = XX, fX = RX;;) {
        if (3 == CX.nodeType && fX > 0) return {
          node: CX,
          offset: fX
        };
        if (1 == CX.nodeType && fX > 0) {
          if ("false" == CX.contentEditable) return null;
          CX = CX.childNodes[fX - 1], fX = sX(CX)
        } else {
          if (!CX.parentNode || wX(CX)) return null;
          fX = IX(CX), CX = CX.parentNode
        }
      }
    }

    function oR(XX, RX) {
      for (let CX = XX, fX = RX;;) {
        if (3 == CX.nodeType && fX < CX.nodeValue.length) return {
          node: CX,
          offset: fX
        };
        if (1 == CX.nodeType && fX < CX.childNodes.length) {
          if ("false" == CX.contentEditable) return null;
          CX = CX.childNodes[fX], fX = 0
        } else {
          if (!CX.parentNode || wX(CX)) return null;
          fX = IX(CX) + 1, CX = CX.parentNode
        }
      }
    }
    zX.safari && zX.safari_version >= 26 && (RR = !1);
    class iR {
      constructor(XX, RX) {
        let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = XX, this.offset = RX, this.precise = CX
      }
      static before(XX, RX) {
        return new iR(XX.parentNode, IX(XX), RX)
      }
      static after(XX, RX) {
        return new iR(XX.parentNode, IX(XX) + 1, RX)
      }
    }
    var LR = function(XX) {
      return XX[XX.LTR = 0] = "LTR", XX[XX.RTL = 1] = "RTL", XX
    }(LR || (LR = {}));
    const cR = LR.LTR,
      dR = LR.RTL;

    function hR(XX) {
      let RX = [];
      for (let CX = 0; CX < XX.length; CX++) RX.push(1 << +XX[CX]);
      return RX
    }
    const PR = hR("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      GR = hR("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      NR = Object.create(null),
      eR = [];
    for (let kA of ["()", "[]", "{}"]) {
      let XX = kA.charCodeAt(0),
        RX = kA.charCodeAt(1);
      NR[XX] = RX, NR[RX] = -XX
    }

    function bR(XX) {
      return XX <= 247 ? PR[XX] : 1424 <= XX && XX <= 1524 ? 2 : 1536 <= XX && XX <= 1785 ? GR[XX - 1536] : 1774 <= XX && XX <= 2220 ? 4 : 8192 <= XX && XX <= 8204 ? 256 : 64336 <= XX && XX <= 65023 ? 4 : 1
    }
    const QR = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class TR {
      get dir() {
        return this.level % 2 ? dR : cR
      }
      constructor(XX, RX, CX) {
        this.from = XX, this.to = RX, this.level = CX
      }
      side(XX, RX) {
        return this.dir == RX == XX ? this.to : this.from
      }
      forward(XX, RX) {
        return XX == (this.dir == RX)
      }
      static find(XX, RX, CX, fX) {
        let aX = -1;
        for (let nX = 0; nX < XX.length; nX++) {
          let AX = XX[nX];
          if (AX.from <= RX && AX.to >= RX) {
            if (AX.level == CX) return nX;
            (aX < 0 || (0 != fX ? fX < 0 ? AX.from < RX : AX.to > RX : XX[aX].level > AX.level)) && (aX = nX)
          }
        }
        if (aX < 0) throw new RangeError("Index out of range");
        return aX
      }
    }

    function uR(XX, RX) {
      if (XX.length != RX.length) return !1;
      for (let CX = 0; CX < XX.length; CX++) {
        let fX = XX[CX],
          aX = RX[CX];
        if (fX.from != aX.from || fX.to != aX.to || fX.direction != aX.direction || !uR(fX.inner, aX.inner)) return !1
      }
      return !0
    }
    const jR = [];

    function SR(XX, RX, CX, fX, aX, nX, AX) {
      let oX = fX % 2 ? 2 : 1;
      if (fX % 2 == aX % 2)
        for (let iX = RX, LX = 0; iX < CX;) {
          let RX = !0,
            cX = !1;
          if (LX == nX.length || iX < nX[LX].from) {
            let XX = jR[iX];
            XX != oX && (RX = !1, cX = 16 == XX)
          }
          let dX = RX || 1 != oX ? null : [],
            hX = RX ? fX : fX + 1,
            PX = iX;
          XX: for (;;)
            if (LX < nX.length && PX == nX[LX].from) {
              if (cX) break XX;
              let GX = nX[LX];
              if (!RX)
                for (let XX = GX.to, RX = LX + 1;;) {
                  if (XX == CX) break XX;
                  if (!(RX < nX.length && nX[RX].from == XX)) {
                    if (jR[XX] == oX) break XX;
                    break
                  }
                  XX = nX[RX++].to
                }
              if (LX++, dX) dX.push(GX);
              else {
                GX.from > iX && AX.push(new TR(iX, GX.from, hX)), zR(XX, GX.direction == cR != !(hX % 2) ? fX + 1 : fX, aX, GX.inner, GX.from, GX.to, AX), iX = GX.to
              }
              PX = GX.to
            } else {
              if (PX == CX || (RX ? jR[PX] != oX : jR[PX] == oX)) break;
              PX++
            } dX ? SR(XX, iX, PX, fX + 1, aX, dX, AX) : iX < PX && AX.push(new TR(iX, PX, hX)), iX = PX
        } else
          for (let iX = CX, LX = nX.length; iX > RX;) {
            let CX = !0,
              cX = !1;
            if (!LX || iX > nX[LX - 1].to) {
              let XX = jR[iX - 1];
              XX != oX && (CX = !1, cX = 16 == XX)
            }
            let dX = CX || 1 != oX ? null : [],
              hX = CX ? fX : fX + 1,
              PX = iX;
            XX: for (;;)
              if (LX && PX == nX[LX - 1].to) {
                if (cX) break XX;
                let GX = nX[--LX];
                if (!CX)
                  for (let XX = GX.from, CX = LX;;) {
                    if (XX == RX) break XX;
                    if (!CX || nX[CX - 1].to != XX) {
                      if (jR[XX - 1] == oX) break XX;
                      break
                    }
                    XX = nX[--CX].from
                  }
                if (dX) dX.push(GX);
                else {
                  GX.to < iX && AX.push(new TR(GX.to, iX, hX)), zR(XX, GX.direction == cR != !(hX % 2) ? fX + 1 : fX, aX, GX.inner, GX.from, GX.to, AX), iX = GX.from
                }
                PX = GX.from
              } else {
                if (PX == RX || (CX ? jR[PX - 1] != oX : jR[PX - 1] == oX)) break;
                PX--
              } dX ? SR(XX, PX, iX, fX + 1, aX, dX, AX) : PX < iX && AX.push(new TR(PX, iX, hX)), iX = PX
          }
    }

    function zR(XX, RX, CX, fX, aX, nX, AX) {
      let oX = RX % 2 ? 2 : 1;
      ! function(XX, RX, CX, fX, aX) {
        for (let nX = 0; nX <= fX.length; nX++) {
          let AX = nX ? fX[nX - 1].to : RX,
            oX = nX < fX.length ? fX[nX].from : CX,
            iX = nX ? 256 : aX;
          for (let RX = AX, CX = iX, fX = iX; RX < oX; RX++) {
            let aX = bR(XX.charCodeAt(RX));
            512 == aX ? aX = CX : 8 == aX && 4 == fX && (aX = 16), jR[RX] = 4 == aX ? 2 : aX, 7 & aX && (fX = aX), CX = aX
          }
          for (let XX = AX, RX = iX, fX = iX; XX < oX; XX++) {
            let aX = jR[XX];
            if (128 == aX) XX < oX - 1 && RX == jR[XX + 1] && 24 & RX ? aX = jR[XX] = RX : jR[XX] = 256;
            else if (64 == aX) {
              let aX = XX + 1;
              for (; aX < oX && 64 == jR[aX];) aX++;
              let nX = XX && 8 == RX || aX < CX && 8 == jR[aX] ? 1 == fX ? 1 : 8 : 256;
              for (let RX = XX; RX < aX; RX++) jR[RX] = nX;
              XX = aX - 1
            } else 8 == aX && 1 == fX && (jR[XX] = 1);
            RX = aX, 7 & aX && (fX = aX)
          }
        }
      }(XX, aX, nX, fX, oX),
      function(XX, RX, CX, fX, aX) {
        let nX = 1 == aX ? 2 : 1;
        for (let AX = 0, oX = 0, iX = 0; AX <= fX.length; AX++) {
          let LX = AX ? fX[AX - 1].to : RX,
            cX = AX < fX.length ? fX[AX].from : CX;
          for (let RX, CX, fX, AX = LX; AX < cX; AX++)
            if (CX = NR[RX = XX.charCodeAt(AX)])
              if (CX < 0) {
                for (let XX = oX - 3; XX >= 0; XX -= 3)
                  if (eR[XX + 1] == -CX) {
                    let RX = eR[XX + 2],
                      CX = 2 & RX ? aX : 4 & RX ? 1 & RX ? nX : aX : 0;
                    CX && (jR[AX] = jR[eR[XX]] = CX), oX = XX;
                    break
                  }
              } else {
                if (189 == eR.length) break;
                eR[oX++] = AX, eR[oX++] = RX, eR[oX++] = iX
              }
          else if (2 == (fX = jR[AX]) || 1 == fX) {
            let XX = fX == aX;
            iX = XX ? 0 : 1;
            for (let RX = oX - 3; RX >= 0; RX -= 3) {
              let CX = eR[RX + 2];
              if (2 & CX) break;
              if (XX) eR[RX + 2] |= 2;
              else {
                if (4 & CX) break;
                eR[RX + 2] |= 4
              }
            }
          }
        }
      }(XX, aX, nX, fX, oX),
      function(XX, RX, CX, fX) {
        for (let aX = 0, nX = fX; aX <= CX.length; aX++) {
          let AX = aX ? CX[aX - 1].to : XX,
            oX = aX < CX.length ? CX[aX].from : RX;
          for (let iX = AX; iX < oX;) {
            let AX = jR[iX];
            if (256 == AX) {
              let AX = iX + 1;
              for (;;)
                if (AX == oX) {
                  if (aX == CX.length) break;
                  AX = CX[aX++].to, oX = aX < CX.length ? CX[aX].from : RX
                } else {
                  if (256 != jR[AX]) break;
                  AX++
                } let LX = 1 == nX,
                cX = LX == (1 == (AX < RX ? jR[AX] : fX)) ? LX ? 1 : 2 : fX;
              for (let RX = AX, fX = aX, nX = fX ? CX[fX - 1].to : XX; RX > iX;) RX == nX && (RX = CX[--fX].from, nX = fX ? CX[fX - 1].to : XX), jR[--RX] = cX;
              iX = AX
            } else nX = AX, iX++
          }
        }
      }(aX, nX, fX, oX), SR(XX, aX, nX, RX, CX, fX, AX)
    }

    function WR(XX, RX, CX) {
      if (!XX) return [new TR(0, 0, RX == dR ? 1 : 0)];
      if (RX == cR && !CX.length && !QR.test(XX)) return ZR(XX.length);
      if (CX.length)
        for (; XX.length > jR.length;) jR[jR.length] = 256;
      let fX = [],
        aX = RX == cR ? 0 : 1;
      return zR(XX, aX, aX, CX, 0, XX.length, fX), fX
    }

    function ZR(XX) {
      return [new TR(0, XX, 0)]
    }
    let JR = "";

    function pR(XX, RX, CX, aX, nX) {
      var AX;
      let oX = aX.head - XX.from,
        iX = TR.find(RX, oX, null !== (AX = aX.bidiLevel) && void 0 !== AX ? AX : -1, aX.assoc),
        LX = RX[iX],
        cX = LX.side(nX, CX);
      if (oX == cX) {
        let XX = iX += nX ? 1 : -1;
        if (XX < 0 || XX >= RX.length) return null;
        LX = RX[iX = XX], oX = LX.side(!nX, CX), cX = LX.side(nX, CX)
      }
      let dX = (0, fX.ab)(XX.text, oX, LX.forward(nX, CX));
      (dX < LX.from || dX > LX.to) && (dX = cX), JR = XX.text.slice(Math.min(oX, dX), Math.max(oX, dX));
      let hX = iX == (nX ? RX.length - 1 : 0) ? null : RX[iX + (nX ? 1 : -1)];
      return hX && dX == cX && hX.level + (nX ? 0 : 1) < LX.level ? fX.o.cursor(hX.side(!nX, CX) + XX.from, hX.forward(nX, CX) ? 1 : -1, hX.level) : fX.o.cursor(dX + XX.from, LX.forward(nX, CX) ? -1 : 1, LX.level)
    }

    function BR(XX, RX, CX) {
      for (let fX = RX; fX < CX; fX++) {
        let RX = bR(XX.charCodeAt(fX));
        if (1 == RX) return cR;
        if (2 == RX || 4 == RX) return dR
      }
      return cR
    }
    const VR = fX.u.define(),
      MR = fX.u.define(),
      UR = fX.u.define(),
      FR = fX.u.define(),
      xR = fX.u.define(),
      yR = fX.u.define(),
      kR = fX.u.define(),
      mR = fX.u.define(),
      vR = fX.u.define(),
      KR = fX.u.define({
        combine: XX => XX.some((XX => XX))
      }),
      qR = fX.u.define({
        combine: XX => XX.some((XX => XX))
      }),
      lR = fX.u.define();
    class YR {
      constructor(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = XX, this.y = RX, this.x = CX, this.yMargin = fX, this.xMargin = aX, this.isSnapshot = nX
      }
      map(XX) {
        return XX.empty ? this : new YR(this.range.map(XX), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(XX) {
        return this.range.to <= XX.doc.length ? this : new YR(fX.o.cursor(XX.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const DR = fX.I.define({
        map: (XX, RX) => XX.map(RX)
      }),
      IR = fX.I.define();

    function wR(XX, RX, CX) {
      let fX = XX.facet(FR);
      fX.length ? fX[0](RX) : window.onerror && window.onerror(String(RX), CX, void 0, void 0, RX) || (CX ? console.error(CX + ":", RX) : console.error(RX))
    }
    const HR = fX.u.define({
      combine: XX => !XX.length || XX[0]
    });
    let sR = 0;
    const OR = fX.u.define({
      combine: XX => XX.filter(((RX, CX) => {
        for (let fX = 0; fX < CX; fX++)
          if (XX[fX].plugin == RX.plugin) return !1;
        return !0
      }))
    });
    class gR {
      constructor(XX, RX, CX, fX, aX) {
        this.id = XX, this.create = RX, this.domEventHandlers = CX, this.domEventObservers = fX, this.baseExtensions = aX(this), this.extension = this.baseExtensions.concat(OR.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(XX) {
        return this.baseExtensions.concat(OR.of({
          plugin: this,
          arg: XX
        }))
      }
      static define(XX, RX) {
        const {
          eventHandlers: CX,
          eventObservers: fX,
          provide: aX,
          Sf: nX
        } = RX || {};
        return new gR(sR++, XX, CX, fX, (XX => {
          let RX = [];
          return nX && RX.push(XC.of((RX => {
            let CX = RX.plugin(XX);
            return CX ? nX(CX) : UX.none
          }))), aX && RX.push(aX(XX)), RX
        }))
      }
      static fromClass(XX, RX) {
        return gR.define(((RX, CX) => new XX(RX, CX)), RX)
      }
    }
    class ER {
      constructor(XX) {
        this.spec = XX, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(XX) {
        if (this.value) {
          if (this.mustUpdate) {
            let XX = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(XX)
            } catch (RX) {
              if (wR(XX.state, RX, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (CX) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(XX, this.spec.arg)
        } catch (RX) {
          wR(XX.state, RX, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(XX) {
        var RX;
        if (null === (RX = this.value) || void 0 === RX ? void 0 : RX.destroy) try {
          this.value.destroy()
        } catch (CX) {
          wR(XX.state, CX, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const tR = fX.u.define(),
      rR = fX.u.define(),
      XC = fX.u.define(),
      RC = fX.u.define(),
      CC = fX.u.define(),
      fC = fX.u.define(),
      aC = fX.u.define();

    function nC(XX, RX) {
      let CX = XX.state.facet(aC);
      if (!CX.length) return CX;
      let aX = CX.map((RX => RX instanceof Function ? RX(XX) : RX)),
        nX = [];
      return fX.D.spans(aX, RX.from, RX.to, {
        point() {},
        span(XX, CX, fX, aX) {
          let AX = XX - RX.from,
            oX = CX - RX.from,
            iX = nX;
          for (let nX = fX.length - 1; nX >= 0; nX--, aX--) {
            let XX, CX = fX[nX].spec.bidiIsolate;
            if (null == CX && (CX = BR(RX.text, AX, oX)), aX > 0 && iX.length && (XX = iX[iX.length - 1]).to == AX && XX.direction == CX) XX.to = oX, iX = XX.inner;
            else {
              let XX = {
                from: AX,
                to: oX,
                direction: CX,
                inner: []
              };
              iX.push(XX), iX = XX.inner
            }
          }
        }
      }), nX
    }
    const AC = fX.u.define();

    function oC(XX) {
      let RX = 0,
        CX = 0,
        fX = 0,
        aX = 0;
      for (let nX of XX.state.facet(AC)) {
        let AX = nX(XX);
        AX && (null != AX.left && (RX = Math.max(RX, AX.left)), null != AX.right && (CX = Math.max(CX, AX.right)), null != AX.top && (fX = Math.max(fX, AX.top)), null != AX.bottom && (aX = Math.max(aX, AX.bottom)))
      }
      return {
        left: RX,
        right: CX,
        top: fX,
        bottom: aX
      }
    }
    const iC = fX.u.define();
    class LC {
      constructor(XX, RX, CX, fX) {
        this.fromA = XX, this.toA = RX, this.fromB = CX, this.toB = fX
      }
      join(XX) {
        return new LC(Math.min(this.fromA, XX.fromA), Math.max(this.toA, XX.toA), Math.min(this.fromB, XX.fromB), Math.max(this.toB, XX.toB))
      }
      addToSet(XX) {
        let RX = XX.length,
          CX = this;
        for (; RX > 0; RX--) {
          let fX = XX[RX - 1];
          if (!(fX.fromA > CX.toA)) {
            if (fX.toA < CX.fromA) break;
            CX = CX.join(fX), XX.splice(RX - 1, 1)
          }
        }
        return XX.splice(RX, 0, CX), XX
      }
      static extendWithRanges(XX, RX) {
        if (0 == RX.length) return XX;
        let CX = [];
        for (let fX = 0, aX = 0, nX = 0;;) {
          let AX = fX < XX.length ? XX[fX].fromB : 1e9,
            oX = aX < RX.length ? RX[aX] : 1e9,
            iX = Math.min(AX, oX);
          if (1e9 == iX) break;
          let LX = iX + nX,
            cX = iX,
            dX = LX;
          for (;;)
            if (aX < RX.length && RX[aX] <= cX) {
              let CX = RX[aX + 1];
              aX += 2, cX = Math.max(cX, CX);
              for (let RX = fX; RX < XX.length && XX[RX].fromB <= cX; RX++) nX = XX[RX].toA - XX[RX].toB;
              dX = Math.max(dX, CX + nX)
            } else {
              if (!(fX < XX.length && XX[fX].fromB <= cX)) break;
              {
                let RX = XX[fX++];
                cX = Math.max(cX, RX.toB), dX = Math.max(dX, RX.toA), nX = RX.toA - RX.toB
              }
            } CX.push(new LC(LX, dX, iX, cX))
        }
        return CX
      }
    }
    class cC {
      constructor(XX, RX, CX) {
        this.view = XX, this.state = RX, this.transactions = CX, this.flags = 0, this.startState = XX.state, this.changes = fX.ChangeSet.empty(this.startState.doc.length);
        for (let fX of CX) this.changes = this.changes.compose(fX.changes);
        let aX = [];
        this.changes.iterChangedRanges(((XX, RX, CX, fX) => aX.push(new LC(XX, RX, CX, fX)))), this.changedRanges = aX
      }
      static create(XX, RX, CX) {
        return new cC(XX, RX, CX)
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
        return this.transactions.some((XX => XX.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const dC = [];
    class hC {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = XX, this.length = RX, this.flags = CX, this.parent = null, XX.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return dC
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
      sync(XX) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let XX = this.domAttrs;
          XX && function(XX, RX) {
            for (let CX = XX.attributes.length - 1; CX >= 0; CX--) {
              let fX = XX.attributes[CX].name;
              null == RX[fX] && XX.removeAttribute(fX)
            }
            for (let CX in RX) {
              let fX = RX[CX];
              "style" == CX ? XX.style.cssText = fX : XX.getAttribute(CX) != fX && XX.setAttribute(CX, fX)
            }
          }(this.dom, XX)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(XX) {
        this.dom = XX, XX.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let CX of this.children) {
          if (CX == XX) return RX;
          RX += CX.length + CX.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(XX) {
        return this.posBefore(XX) + XX.length
      }
      covers(XX) {
        return !0
      }
      coordsIn(XX, RX) {
        return null
      }
      domPosFor(XX, RX) {
        let CX = IX(this.dom),
          fX = this.length ? XX > 0 : RX > 0;
        return new iR(this.parent.dom, CX + (fX ? 1 : 0), 0 == XX || XX == this.length)
      }
      markDirty(XX) {
        this.flags &= -3, XX && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let XX = this; XX; XX = XX.parent)
          if (XX instanceof NC) return XX;
        return null
      }
      static get(XX) {
        return XX.cmTile
      }
    }
    class PC extends hC {
      constructor(XX) {
        super(XX, 0), this._children = []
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
      append(XX) {
        this.children.push(XX), XX.parent = this
      }
      sync(XX) {
        if (2 & this.flags) return;
        super.sync(XX);
        let RX, CX = this.dom,
          fX = null,
          aX = (null === XX || void 0 === XX ? void 0 : XX.node) == CX ? XX : null,
          nX = 0;
        for (let AX of this.children) {
          if (AX.sync(XX), nX += AX.length + AX.breakAfter, RX = fX ? fX.nextSibling : CX.firstChild, aX && RX != AX.dom && (aX.written = !0), AX.dom.parentNode == CX)
            for (; RX && RX != AX.dom;) RX = GC(RX);
          else CX.insertBefore(AX.dom, RX);
          fX = AX.dom
        }
        for (RX = fX ? fX.nextSibling : CX.firstChild, aX && RX && (aX.written = !0); RX;) RX = GC(RX);
        this.length = nX
      }
    }

    function GC(XX) {
      let RX = XX.nextSibling;
      return XX.parentNode.removeChild(XX), RX
    }
    class NC extends PC {
      constructor(XX, RX) {
        super(RX), this.view = XX
      }
      owns(XX) {
        for (; XX; XX = XX.parent)
          if (XX == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(XX) {
        for (;;) {
          if (!XX) return null;
          let RX = hC.get(XX);
          if (RX && this.owns(RX)) return RX;
          XX = XX.parentNode
        }
      }
      blockTiles(XX) {
        for (let RX = [], CX = this, fX = 0, aX = 0;;)
          if (fX == CX.children.length) {
            if (!RX.length) return;
            CX = CX.parent, CX.breakAfter && aX++, fX = RX.pop()
          } else {
            let nX = CX.children[fX++];
            if (nX instanceof eC) RX.push(fX), CX = nX, fX = 0;
            else {
              let RX = aX + nX.length,
                CX = XX(nX, aX);
              if (void 0 !== CX) return CX;
              aX = RX + nX.breakAfter
            }
          }
      }
      resolveBlock(XX, RX) {
        let CX, fX, aX = -1,
          nX = -1;
        if (this.blockTiles(((AX, oX) => {
            let iX = oX + AX.length;
            if (XX >= oX && XX <= iX) {
              if (AX.isWidget() && RX >= -1 && RX <= 1) {
                if (32 & AX.flags) return !0;
                16 & AX.flags && (CX = void 0)
              }(oX < XX || XX == iX && (RX < -1 ? AX.length : AX.covers(1))) && (!CX || !AX.isWidget() && CX.isWidget()) && (CX = AX, aX = XX - oX), (iX > XX || XX == oX && (RX > 1 ? AX.length : AX.covers(-1))) && (!fX || !AX.isWidget() && fX.isWidget()) && (fX = AX, nX = XX - oX)
            }
          })), !CX && !fX) throw new Error("No tile at position " + XX);
        return CX && RX < 0 || !fX ? {
          tile: CX,
          offset: aX
        } : {
          tile: fX,
          offset: nX
        }
      }
    }
    class eC extends PC {
      constructor(XX, RX) {
        super(XX), this.wrapper = RX
      }
      isBlock() {
        return !0
      }
      covers(XX) {
        return !!this.children.length && (XX < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (XX, RX) {
        let CX = new eC(RX || document.createElement(XX.tagName), XX);
        return RX || (CX.flags |= 4), CX
      }
    }
    class bC extends PC {
      constructor(XX, RX) {
        super(XX), this.attrs = RX
      }
      isLine() {
        return !0
      }
      static start(XX, RX, CX) {
        let fX = new bC(RX || document.createElement("div"), XX);
        return RX && CX || (fX.flags |= 4), fX
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(XX, RX, CX) {
        let fX = null,
          aX = -1,
          nX = null,
          AX = -1;
        ! function XX(oX, iX) {
          for (let LX = 0, cX = 0; LX < oX.children.length && cX <= iX; LX++) {
            let dX = oX.children[LX],
              hX = cX + dX.length;
            hX >= iX && (dX.isComposite() ? XX(dX, iX - cX) : (!nX || nX.isHidden && (RX > 0 || CX && QC(nX, dX))) && (hX > iX || 32 & dX.flags) ? (nX = dX, AX = iX - cX) : (cX < iX || 16 & dX.flags && !dX.isHidden) && (fX = dX, aX = iX - cX)), cX = hX
          }
        }(this, XX);
        let oX = (RX < 0 ? fX : nX) || fX || nX;
        return oX ? {
          tile: oX,
          offset: oX == fX ? aX : AX
        } : null
      }
      coordsIn(XX, RX) {
        let CX = this.resolveInline(XX, RX, !0);
        return CX ? CX.tile.coordsIn(Math.max(0, CX.offset), RX) : function(XX) {
          let RX = XX.dom.lastChild;
          if (!RX) return XX.dom.getBoundingClientRect();
          let CX = YX(RX);
          return CX[CX.length - 1] || null
        }(this)
      }
      domIn(XX, RX) {
        let CX = this.resolveInline(XX, RX);
        if (CX) {
          let {
            tile: XX,
            offset: fX
          } = CX;
          if (this.dom.contains(XX.dom)) return XX.isText() ? new iR(XX.dom, Math.min(XX.dom.nodeValue.length, fX)) : XX.domPosFor(fX, 16 & XX.flags ? 1 : 32 & XX.flags ? -1 : RX);
          let aX = CX.tile.parent,
            nX = !1;
          for (let RX of aX.children) {
            if (nX) return new iR(RX.dom, 0);
            RX == CX.tile && (nX = !0)
          }
        }
        return new iR(this.dom, 0)
      }
    }

    function QC(XX, RX) {
      let CX = XX.coordsIn(0, 1),
        fX = RX.coordsIn(0, 1);
      return CX && fX && fX.top < CX.bottom
    }
    class TC extends PC {
      constructor(XX, RX) {
        super(XX), this.mark = RX
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (XX, RX) {
        let CX = new TC(RX || document.createElement(XX.tagName), XX);
        return RX || (CX.flags |= 4), CX
      }
    }
    class uC extends hC {
      constructor(XX, RX) {
        super(XX, RX.length), this.text = RX
      }
      sync(XX) {
        2 & this.flags || (super.sync(XX), this.dom.nodeValue != this.text && (XX && XX.node == this.dom && (XX.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(XX, RX) {
        let CX = this.dom.nodeValue.length;
        XX > CX && (XX = CX);
        let fX = XX,
          aX = XX,
          nX = 0;
        0 == XX && RX < 0 || XX == CX && RX >= 0 ? zX.chrome || zX.gecko || (XX ? (fX--, nX = 1) : aX < CX && (aX++, nX = -1)) : RX < 0 ? fX-- : aX < CX && aX++;
        let AX = fR(this.dom, fX, aX).getClientRects();
        if (!AX.length) return null;
        let oX = AX[(nX ? nX < 0 : RX >= 0) ? 0 : AX.length - 1];
        return zX.safari && !nX && 0 == oX.width && (oX = Array.prototype.find.call(AX, (XX => XX.width)) || oX), nX ? OX(oX, nX < 0) : oX || null
      }
      static of (XX, RX) {
        let CX = new uC(RX || document.createTextNode(XX), XX);
        return RX || (CX.flags |= 2), CX
      }
    }
    class jC extends hC {
      constructor(XX, RX, CX, fX) {
        super(XX, RX, fX), this.widget = CX
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(XX) {
        return !(48 & this.flags) && (this.flags & (XX < 0 ? 64 : 128)) > 0
      }
      coordsIn(XX, RX) {
        return this.coordsInWidget(XX, RX, !1)
      }
      coordsInWidget(XX, RX, CX) {
        let fX = this.widget.coordsAt(this.dom, XX, RX);
        if (fX) return fX;
        if (CX) return OX(this.dom.getBoundingClientRect(), this.length ? 0 == XX : RX <= 0);
        {
          let RX = this.dom.getClientRects(),
            CX = null;
          if (!RX.length) return null;
          let fX = !!(16 & this.flags) || !(32 & this.flags) && XX > 0;
          for (let aX = fX ? RX.length - 1 : 0; CX = RX[aX], !(XX > 0 ? 0 == aX : aX == RX.length - 1 || CX.top < CX.bottom); aX += fX ? -1 : 1);
          return OX(CX, !fX)
        }
      }
      get overrideDOMText() {
        if (!this.length) return fX.N.empty;
        let {
          root: XX
        } = this;
        if (!XX) return fX.N.empty;
        let RX = this.posAtStart;
        return XX.view.state.doc.slice(RX, RX + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (XX, RX, CX, fX, aX) {
        return aX || (aX = XX.toDOM(RX), XX.editable || (aX.contentEditable = "false")), new jC(aX, CX, XX, fX)
      }
    }
    class SC extends hC {
      constructor(XX) {
        let RX = document.createElement("img");
        RX.className = "cm-widgetBuffer", RX.setAttribute("aria-hidden", "true"), super(RX, 0, XX)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return fX.N.empty
      }
      coordsIn(XX) {
        return this.dom.getBoundingClientRect()
      }
    }
    class zC {
      constructor(XX) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = XX
      }
      advance(XX, RX, CX) {
        let {
          tile: fX,
          index: aX,
          beforeBreak: nX,
          parents: AX
        } = this;
        for (; XX || RX > 0;)
          if (fX.isComposite())
            if (nX) {
              if (!XX) break;
              CX && CX.break(), XX--, nX = !1
            } else if (aX == fX.children.length) {
          if (!XX && !AX.length) break;
          CX && CX.leave(fX), nX = !!fX.breakAfter, ({
            tile: fX,
            index: aX
          } = AX.pop()), aX++
        } else {
          let oX = fX.children[aX],
            iX = oX.breakAfter;
          !(RX > 0 ? oX.length <= XX : oX.length < XX) || CX && !1 === CX.skip(oX, 0, oX.length) && oX.isComposite ? (AX.push({
            tile: fX,
            index: aX
          }), fX = oX, aX = 0, CX && oX.isComposite() && CX.enter(oX)) : (nX = !!iX, aX++, XX -= oX.length)
        } else if (aX == fX.length) nX = !!fX.breakAfter, ({
          tile: fX,
          index: aX
        } = AX.pop()), aX++;
        else {
          if (!XX) break;
          {
            let RX = Math.min(XX, fX.length - aX);
            CX && CX.skip(fX, aX, aX + RX), XX -= RX, aX += RX
          }
        }
        return this.tile = fX, this.index = aX, this.beforeBreak = nX, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class WC {
      constructor(XX, RX, CX, fX) {
        this.from = XX, this.to = RX, this.wrapper = CX, this.rank = fX
      }
    }
    class ZC {
      constructor(XX, RX, CX) {
        this.cache = XX, this.root = RX, this.blockWrappers = CX, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(XX, RX, CX, fX) {
        var aX;
        this.flushBuffer();
        let nX = this.ensureMarks(RX, CX),
          AX = nX.lastChild;
        if (AX && AX.isText() && !(8 & AX.flags) && AX.length + XX.length < 512) {
          this.cache.reused.set(AX, 2), (nX.children[nX.children.length - 1] = new uC(AX.dom, AX.text + XX)).parent = nX
        } else nX.append(fX || uC.of(XX, null === (aX = this.cache.find(uC)) || void 0 === aX ? void 0 : aX.dom));
        this.pos += XX.length, this.afterWidget = null
      }
      addComposition(XX, RX) {
        let CX = this.curLine;
        CX.dom != RX.line.dom && (CX.setDOM(this.cache.reused.has(RX.line) ? FC(RX.line.dom) : RX.line.dom), this.cache.reused.set(RX.line, 2));
        let fX = CX;
        for (let AX = RX.marks.length - 1; AX >= 0; AX--) {
          let XX = RX.marks[AX],
            CX = fX.lastChild;
          if (CX instanceof TC && CX.mark.eq(XX.mark)) CX.dom != XX.dom && CX.setDOM(FC(XX.dom)), fX = CX;
          else {
            if (this.cache.reused.get(XX)) {
              let RX = hC.get(XX.dom);
              RX && RX.setDOM(FC(XX.dom))
            }
            let RX = TC.of(XX.mark, XX.dom);
            fX.append(RX), fX = RX
          }
          this.cache.reused.set(XX, 2)
        }
        let aX = hC.get(XX.text);
        aX && this.cache.reused.set(aX, 2);
        let nX = new uC(XX.text, XX.text.nodeValue);
        nX.flags |= 8, fX.append(nX)
      }
      addInlineWidget(XX, RX, CX) {
        let fX = this.afterWidget && 48 & XX.flags && (48 & this.afterWidget.flags) == (48 & XX.flags);
        fX || this.flushBuffer();
        let aX = this.ensureMarks(RX, CX);
        fX || 16 & XX.flags || aX.append(this.getBuffer(1)), aX.append(XX), this.pos += XX.length, this.afterWidget = XX
      }
      addMark(XX, RX, CX) {
        this.flushBuffer(), this.ensureMarks(RX, CX).append(XX), this.pos += XX.length, this.afterWidget = null
      }
      addBlockWidget(XX) {
        this.getBlockPos().append(XX), this.pos += XX.length, this.lastBlock = XX, this.endLine()
      }
      continueWidget(XX) {
        (this.afterWidget || this.lastBlock).length += XX, this.pos += XX
      }
      addLineStart(XX, RX) {
        var CX;
        XX || (XX = UC);
        let fX = bC.start(XX, RX || (null === (CX = this.cache.find(bC)) || void 0 === CX ? void 0 : CX.dom), !!RX);
        this.getBlockPos().append(this.lastBlock = this.curLine = fX)
      }
      addLine(XX) {
        this.getBlockPos().append(XX), this.pos += XX.length, this.lastBlock = XX, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(XX) {
        this.blockPosCovered() || this.addLineStart(XX)
      }
      ensureLine(XX) {
        this.curLine || this.addLineStart(XX)
      }
      ensureMarks(XX, RX) {
        var CX;
        let fX = this.curLine;
        for (let aX = XX.length - 1; aX >= 0; aX--) {
          let nX, AX = XX[aX];
          if (RX > 0 && (nX = fX.lastChild) && nX instanceof TC && nX.mark.eq(AX)) fX = nX, RX--;
          else {
            let XX = TC.of(AX, null === (CX = this.cache.find(TC, (XX => XX.mark.eq(AX)))) || void 0 === CX ? void 0 : CX.dom);
            fX.append(XX), fX = XX, RX = 0
          }
        }
        return fX
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let XX = this.curLine.lastChild;
          XX && MC(this.curLine, !1) && ("BR" == XX.dom.nodeName || !XX.isWidget() || zX.ios && MC(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(yC, 0, 32) || new jC(yC.toDOM(), 0, yC, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let XX = this.wrappers.length - 1; XX >= 0; XX--) this.wrappers[XX].to < this.pos && this.wrappers.splice(XX, 1);
        for (let XX = this.blockWrappers; XX.value && XX.from <= this.pos; XX.next())
          if (XX.to >= this.pos) {
            let RX = new WC(XX.from, XX.to, XX.value, XX.rank),
              CX = this.wrappers.length;
            for (; CX > 0 && (this.wrappers[CX - 1].rank - RX.rank || this.wrappers[CX - 1].to - RX.to) < 0;) CX--;
            this.wrappers.splice(CX, 0, RX)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var XX;
        this.updateBlockWrappers();
        let RX = this.root;
        for (let CX of this.wrappers) {
          let fX = RX.lastChild;
          if (CX.from < this.pos && fX instanceof eC && fX.wrapper.eq(CX.wrapper)) RX = fX;
          else {
            let fX = eC.of(CX.wrapper, null === (XX = this.cache.find(eC, (XX => XX.wrapper.eq(CX.wrapper)))) || void 0 === XX ? void 0 : XX.dom);
            RX.append(fX), RX = fX
          }
        }
        return RX
      }
      blockPosCovered() {
        let XX = this.lastBlock;
        return null != XX && !XX.breakAfter && (!XX.isWidget() || (160 & XX.flags) > 0)
      }
      getBuffer(XX) {
        let RX = 2 | (XX < 0 ? 16 : 32),
          CX = this.cache.find(SC, void 0, 1);
        return CX && (CX.flags = RX), CX || new SC(RX)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class JC {
      constructor(XX) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = XX.iter()
      }
      skip(XX) {
        this.textOff + XX <= this.text.length ? this.textOff += XX : (this.skipCount += XX - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(XX) {
        if (this.textOff == this.text.length) {
          let {
            value: RX,
            lineBreak: CX,
            done: fX
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, fX) throw new Error("Ran out of text content when drawing inline views");
          this.text = RX;
          let aX = this.textOff = Math.min(XX, RX.length);
          return CX ? null : RX.slice(0, aX)
        }
        let RX = Math.min(this.text.length, this.textOff + XX),
          CX = this.text.slice(this.textOff, RX);
        return this.textOff = RX, CX
      }
    }
    const pC = [jC, bC, uC, TC, SC, eC, NC];
    for (let kA = 0; kA < pC.length; kA++) pC[kA].bucket = kA;
    class BC {
      constructor(XX) {
        this.view = XX, this.buckets = pC.map((() => [])), this.index = pC.map((() => 0)), this.reused = new Map
      }
      add(XX) {
        let RX = XX.constructor.bucket,
          CX = this.buckets[RX];
        CX.length < 6 ? CX.push(XX) : CX[this.index[RX] = (this.index[RX] + 1) % 6] = XX
      }
      find(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          fX = XX.bucket,
          aX = this.buckets[fX],
          nX = this.index[fX];
        for (let AX = aX.length - 1; AX >= 0; AX--) {
          let XX = (AX + nX) % aX.length,
            oX = aX[XX];
          if ((!RX || RX(oX)) && !this.reused.has(oX)) return aX.splice(XX, 1), XX < nX && this.index[fX]--, this.reused.set(oX, CX), oX
        }
        return null
      }
      findWidget(XX, RX, CX) {
        let fX = this.buckets[0];
        if (fX.length)
          for (let aX = 0, nX = 0;; aX++) {
            if (aX == fX.length) {
              if (nX) return null;
              nX = 1, aX = 0
            }
            let AX = fX[aX];
            if (!this.reused.has(AX) && (0 == nX ? AX.widget.compare(XX) : AX.widget.constructor == XX.constructor && XX.updateDOM(AX.dom, this.view, AX.widget))) return fX.splice(aX, 1), aX < this.index[0] && this.index[0]--, AX.widget == XX && AX.length == RX && (497 & AX.flags) == CX ? (this.reused.set(AX, 1), AX) : (this.reused.set(AX, 2), new jC(AX.dom, RX, XX, -498 & AX.flags | CX))
          }
      }
      reuse(XX) {
        return this.reused.set(XX, 1), XX
      }
      maybeReuse(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(XX)) return this.reused.set(XX, RX), XX.dom
      }
      clear() {
        for (let XX = 0; XX < this.buckets.length; XX++) this.buckets[XX].length = this.index[XX] = 0
      }
    }
    class VC {
      constructor(XX, RX, CX, aX, nX) {
        this.view = XX, this.Sf = aX, this.disallowBlockEffectsFor = nX, this.openWidget = !1, this.openMarks = 0, this.cache = new BC(XX), this.text = new JC(XX.state.doc), this.builder = new ZC(this.cache, new NC(XX, XX.contentDOM), fX.D.iter(CX)), this.cache.reused.set(RX, 2), this.old = new zC(RX), this.reuseWalker = {
          skip: (XX, RX, CX) => {
            if (this.cache.add(XX), XX.isComposite()) return !1
          },
          enter: XX => this.cache.add(XX),
          leave: () => {},
          break: () => {}
        }
      }
      run(XX, RX) {
        let CX = RX && this.getCompositionContext(RX.text);
        for (let fX = 0, aX = 0, nX = 0;;) {
          let AX = nX < XX.length ? XX[nX++] : null,
            oX = AX ? AX.fromA : this.old.root.length;
          if (oX > fX) {
            let XX = oX - fX;
            this.preserve(XX, !nX, !AX), fX = oX, aX += XX
          }
          if (!AX) break;
          RX && AX.fromA <= RX.range.fromA && AX.toA >= RX.range.toA ? (this.forward(AX.fromA, RX.range.fromA, RX.range.fromA < RX.range.toA ? 1 : -1), this.emit(aX, RX.range.fromB), this.cache.clear(), this.builder.addComposition(RX, CX), this.text.skip(RX.range.toB - RX.range.fromB), this.forward(RX.range.fromA, AX.toA), this.emit(RX.range.toB, AX.toB)) : (this.forward(AX.fromA, AX.toA), this.emit(aX, AX.toB)), aX = AX.toB, fX = AX.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(XX, RX, CX) {
        let fX = function(XX) {
            let RX = [];
            for (let CX = XX.parents.length; CX > 1; CX--) {
              let fX = CX == XX.parents.length ? XX.tile : XX.parents[CX].tile;
              fX instanceof TC && RX.push(fX.mark)
            }
            return RX
          }(this.old),
          aX = this.openMarks;
        this.old.advance(XX, CX ? 1 : -1, {
          skip: (XX, RX, CX) => {
            if (XX.isWidget())
              if (this.openWidget) this.builder.continueWidget(CX - RX);
              else {
                let nX = CX > 0 || RX < XX.length ? jC.of(XX.widget, this.view, CX - RX, 496 & XX.flags, this.cache.maybeReuse(XX)) : this.cache.reuse(XX);
                256 & nX.flags ? (nX.flags &= -2, this.builder.addBlockWidget(nX)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(nX, fX, aX), aX = fX.length)
              }
            else if (XX.isText()) this.builder.ensureLine(null), RX || CX != XX.length || this.cache.reused.has(XX) ? (this.cache.add(XX), this.builder.addText(XX.text.slice(RX, CX), fX, aX)) : this.builder.addText(XX.text, fX, aX, this.cache.reuse(XX)), aX = fX.length;
            else if (XX.isLine()) XX.flags &= -2, this.cache.reused.set(XX, 1), this.builder.addLine(XX);
            else if (XX instanceof SC) this.cache.add(XX);
            else {
              if (!(XX instanceof TC)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(XX, fX, aX), this.cache.reused.set(XX, 1), aX = fX.length
            }
            this.openWidget = !1
          },
          enter: XX => {
            XX.isLine() ? this.builder.addLineStart(XX.attrs, this.cache.maybeReuse(XX)) : (this.cache.add(XX), XX instanceof TC && fX.unshift(XX.mark)), this.openWidget = !1
          },
          leave: XX => {
            XX.isLine() ? fX.length && (fX.length = aX = 0) : XX instanceof TC && (fX.shift(), aX = Math.min(aX, fX.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(XX)
      }
      emit(XX, RX) {
        let CX = null,
          aX = this.builder,
          nX = 0,
          AX = fX.D.spans(this.Sf, XX, RX, {
            point: (XX, RX, fX, AX, oX, iX) => {
              if (fX instanceof yX) {
                if (this.disallowBlockEffectsFor[iX]) {
                  if (fX.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (RX > this.view.state.doc.lineAt(XX).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (nX = AX.length, oX > AX.length) aX.continueWidget(RX - XX);
                else {
                  let nX = fX.widget || (fX.block ? xC.block : xC.inline),
                    iX = function(XX) {
                      let RX = XX.isReplace ? (XX.startSide < 0 ? 64 : 0) | (XX.endSide > 0 ? 128 : 0) : XX.startSide > 0 ? 32 : 16;
                      XX.block && (RX |= 256);
                      return RX
                    }(fX),
                    LX = this.cache.findWidget(nX, RX - XX, iX) || jC.of(nX, this.view, RX - XX, iX);
                  fX.block ? (fX.startSide > 0 && aX.addLineStartIfNotCovered(CX), aX.addBlockWidget(LX)) : (aX.ensureLine(CX), aX.addInlineWidget(LX, AX, oX))
                }
                CX = null
              } else CX = function(XX, RX) {
                let CX = RX.spec.attributes,
                  fX = RX.spec.class;
                if (!CX && !fX) return XX;
                XX || (XX = {
                  class: "cm-line"
                });
                CX && WX(CX, XX);
                fX && (XX.class += " " + fX);
                return XX
              }(CX, fX);
              RX > XX && this.text.skip(RX - XX)
            },
            span: (XX, RX, fX, nX) => {
              for (let AX = XX; AX < RX;) {
                let oX = this.text.next(Math.min(512, RX - AX));
                null == oX ? (aX.addLineStartIfNotCovered(CX), aX.addBreak(), AX++) : (aX.ensureLine(CX), aX.addText(oX, fX, AX == XX ? nX : fX.length), AX += oX.length), CX = null
              }
            }
          });
        aX.addLineStartIfNotCovered(CX), this.openWidget = AX > nX, this.openMarks = AX
      }
      forward(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        RX - XX <= 10 ? this.old.advance(RX - XX, CX, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(RX - XX - 10, -1), this.old.advance(5, CX, this.reuseWalker))
      }
      getCompositionContext(XX) {
        let RX = [],
          CX = null;
        for (let fX = XX.parentNode;; fX = fX.parentNode) {
          let XX = hC.get(fX);
          if (fX == this.view.contentDOM) break;
          XX instanceof TC ? RX.push(XX) : (null === XX || void 0 === XX ? void 0 : XX.isLine()) ? CX = XX : XX instanceof eC || ("DIV" != fX.nodeName || CX || fX == this.view.contentDOM ? CX || RX.push(TC.of(new FX({
            tagName: fX.nodeName.toLowerCase(),
            attributes: BX(fX)
          }), fX)) : CX = new bC(fX, UC))
        }
        return {
          line: CX,
          marks: RX
        }
      }
    }

    function MC(XX, RX) {
      let CX = XX => {
        for (let fX of XX.children)
          if ((RX ? fX.isText() : fX.length) || CX(fX)) return !0;
        return !1
      };
      return CX(XX)
    }
    const UC = {
      class: "cm-line"
    };

    function FC(XX) {
      let RX = hC.get(XX);
      return RX && RX.setDOM(XX.cloneNode()), XX
    }
    class xC extends VX {
      constructor(XX) {
        super(), this.tag = XX
      }
      eq(XX) {
        return XX.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(XX) {
        return XX.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    xC.inline = new xC("span"), xC.block = new xC("div");
    const yC = new class extends VX {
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
    class kC {
      constructor(XX) {
        this.view = XX, this.Sf = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = UX.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new NC(XX, XX.contentDOM), this.updateInner([new LC(0, 0, 0, XX.state.doc.length)], null)
      }
      update(XX) {
        var RX;
        let CX = XX.changedRanges;
        this.minWidth > 0 && CX.length && (CX.every((XX => {
          let {
            fromA: RX,
            toA: CX
          } = XX;
          return CX < this.minWidthFrom || RX > this.minWidthTo
        })) ? (this.minWidthFrom = XX.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = XX.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(XX);
        let aX = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (RX = this.domChanged) || void 0 === RX ? void 0 : RX.newSel) ? aX = this.domChanged.newSel.head : function(XX, RX) {
          let CX = !1;
          RX && XX.iterChangedRanges(((XX, fX) => {
            XX < RX.to && fX > RX.from && (CX = !0)
          }));
          return CX
        }(XX.changes, this.hasComposition) || XX.selectionSet || (aX = XX.state.selection.main.head));
        let nX = aX > -1 ? function(XX, RX, CX) {
          let fX = vC(XX, CX);
          if (!fX) return null;
          let {
            node: aX,
            from: nX,
            to: AX
          } = fX, oX = aX.nodeValue;
          if (/[\n\r]/.test(oX)) return null;
          if (XX.state.doc.sliceString(fX.from, fX.to) != oX) return null;
          let iX = RX.invertedDesc;
          return {
            range: new LC(iX.mapPos(nX), iX.mapPos(AX), nX, AX),
            text: aX
          }
        }(this.view, XX.changes, aX) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: RX,
            to: fX
          } = this.hasComposition;
          CX = new LC(RX, fX, XX.changes.mapPos(RX, -1), XX.changes.mapPos(fX, 1)).addToSet(CX.slice())
        }
        this.hasComposition = nX ? {
          from: nX.range.fromB,
          to: nX.range.toB
        } : null, (zX.ie || zX.chrome) && !nX && XX && XX.state.doc.lines != XX.startState.doc.lines && (this.forceSelection = !0);
        let AX = this.Sf,
          oX = this.blockWrappers;
        this.updateDeco();
        let iX = function(XX, RX, CX) {
          let aX = new KC;
          return fX.D.compare(XX, RX, CX, aX), aX.changes
        }(AX, this.Sf, XX.changes);
        iX.length && (CX = LC.extendWithRanges(CX, iX));
        let LX = function(XX, RX, CX) {
          let aX = new qC;
          return fX.D.compare(XX, RX, CX, aX), aX.changes
        }(oX, this.blockWrappers, XX.changes);
        return LX.length && (CX = LC.extendWithRanges(CX, LX)), nX && !CX.some((XX => XX.fromA <= nX.range.fromA && XX.toA >= nX.range.toA)) && (CX = nX.range.addToSet(CX.slice())), !(2 & this.tile.flags && 0 == CX.length) && (this.updateInner(CX, nX), XX.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(XX, RX) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: CX
        } = this.view;
        CX.ignore((() => {
          if (RX || XX.length) {
            let CX = this.tile,
              fX = new VC(this.view, CX, this.blockWrappers, this.Sf, this.dynamicDecorationMap);
            RX && hC.get(RX.text) && fX.cache.reused.set(hC.get(RX.text), 2), this.tile = fX.run(XX, RX), mC(CX, fX.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let fX = zX.chrome || zX.ios ? {
            node: CX.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(fX), !fX || !fX.written && CX.selectionRange.focusNode == fX.node && this.tile.dom.contains(fX.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let fX = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let aX of this.tile.children) aX.isWidget() && aX.widget instanceof lC && fX.push(aX.dom);
        CX.updateGaps(fX)
      }
      updateEditContextFormatting(XX) {
        this.editContextFormatting = this.editContextFormatting.map(XX.changes);
        for (let RX of XX.transactions)
          for (let XX of RX.effects) XX.is(IR) && (this.editContextFormatting = XX.value)
      }
      updateSelection() {
        let XX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: RX
        } = this.tile, CX = this.view.root.activeElement, fX = CX == RX, aX = !fX && !(this.view.state.facet(HR) || RX.tabIndex > -1) && lX(RX, this.view.observer.selectionRange) && !(CX && RX.contains(CX));
        if (!(fX || XX || aX)) return;
        let nX = this.forceSelection;
        this.forceSelection = !1;
        let AX, oX, iX = this.view.state.selection.main;
        if (iX.empty ? oX = AX = this.inlineDOMNearPos(iX.anchor, iX.assoc || 1) : (oX = this.inlineDOMNearPos(iX.head, iX.head == iX.from ? 1 : -1), AX = this.inlineDOMNearPos(iX.anchor, iX.anchor == iX.from ? 1 : -1)), zX.gecko && iX.empty && !this.hasComposition && (1 == (LX = AX).node.nodeType && LX.node.firstChild && (0 == LX.offset || "false" == LX.node.childNodes[LX.offset - 1].contentEditable) && (LX.offset == LX.node.childNodes.length || "false" == LX.node.childNodes[LX.offset].contentEditable))) {
          let XX = document.createTextNode("");
          this.view.observer.ignore((() => AX.node.insertBefore(XX, AX.node.childNodes[AX.offset] || null))), AX = oX = new iR(XX, 0), nX = !0
        }
        var LX;
        let cX = this.view.observer.selectionRange;
        !nX && cX.focusNode && (DX(AX.node, AX.offset, cX.anchorNode, cX.anchorOffset) && DX(oX.node, oX.offset, cX.focusNode, cX.focusOffset) || this.suppressWidgetCursorChange(cX, iX)) || (this.view.observer.ignore((() => {
          zX.android && zX.chrome && RX.contains(cX.focusNode) && function(XX, RX) {
            for (let CX = XX; CX && CX != RX; CX = CX.assignedSlot || CX.parentNode)
              if (1 == CX.nodeType && "false" == CX.contentEditable) return !0;
            return !1
          }(cX.focusNode, RX) && (RX.blur(), RX.focus({
            preventScroll: !0
          }));
          let XX = KX(this.view.root);
          if (XX)
            if (iX.empty) {
              if (zX.gecko) {
                let XX = (fX = AX.node, nX = AX.offset, 1 != fX.nodeType ? 0 : (nX && "false" == fX.childNodes[nX - 1].contentEditable ? 1 : 0) | (nX < fX.childNodes.length && "false" == fX.childNodes[nX].contentEditable ? 2 : 0));
                if (XX && 3 != XX) {
                  let RX = (1 == XX ? AR : oR)(AX.node, AX.offset);
                  RX && (AX = new iR(RX.node, RX.offset))
                }
              }
              XX.collapse(AX.node, AX.offset), null != iX.bidiLevel && void 0 !== XX.caretBidiLevel && (XX.caretBidiLevel = iX.bidiLevel)
            } else if (XX.extend) {
            XX.collapse(AX.node, AX.offset);
            try {
              XX.extend(oX.node, oX.offset)
            } catch (LX) {}
          } else {
            let RX = document.createRange();
            iX.anchor > iX.head && ([AX, oX] = [oX, AX]), RX.setEnd(oX.node, oX.offset), RX.setStart(AX.node, AX.offset), XX.removeAllRanges(), XX.addRange(RX)
          } else;
          var fX, nX;
          aX && this.view.root.activeElement == RX && (RX.blur(), CX && CX.focus())
        })), this.view.observer.setSelectionRange(AX, oX)), this.impreciseAnchor = AX.precise ? null : new iR(cX.anchorNode, cX.anchorOffset), this.impreciseHead = oX.precise ? null : new iR(cX.focusNode, cX.focusOffset)
      }
      suppressWidgetCursorChange(XX, RX) {
        return this.hasComposition && RX.empty && DX(XX.focusNode, XX.focusOffset, XX.anchorNode, XX.anchorOffset) && this.posFromDOM(XX.focusNode, XX.focusOffset) == RX.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: XX
        } = this, RX = XX.state.selection.main, CX = KX(XX.root), {
          anchorNode: fX,
          anchorOffset: aX
        } = XX.observer.selectionRange;
        if (!CX || !RX.empty || !RX.assoc || !CX.modify) return;
        let nX = this.lineAt(RX.head, RX.assoc);
        if (!nX) return;
        let AX = nX.posAtStart;
        if (RX.head == AX || RX.head == AX + nX.length) return;
        let oX = this.coordsAt(RX.head, -1),
          iX = this.coordsAt(RX.head, 1);
        if (!oX || !iX || oX.bottom > iX.top) return;
        let LX = this.domAtPos(RX.head + RX.assoc, RX.assoc);
        CX.collapse(LX.node, LX.offset), CX.modify("move", RX.assoc < 0 ? "forward" : "backward", "lineboundary"), XX.observer.readSelectionRange();
        let cX = XX.observer.selectionRange;
        XX.docView.posFromDOM(cX.anchorNode, cX.anchorOffset) != RX.from && CX.collapse(fX, aX)
      }
      posFromDOM(XX, RX) {
        let CX = this.tile.nearest(XX);
        if (!CX) return 2 & this.tile.dom.compareDocumentPosition(XX) ? 0 : this.view.state.doc.length;
        let fX = CX.posAtStart;
        if (!CX.isComposite()) return CX.isText() ? XX == CX.dom ? fX + RX : fX + (RX ? CX.length : 0) : fX;
        {
          let aX;
          if (XX == CX.dom) aX = CX.dom.childNodes[RX];
          else {
            let fX = 0 == sX(XX) ? 0 : 0 == RX ? -1 : 1;
            for (;;) {
              let RX = XX.parentNode;
              if (RX == CX.dom) break;
              0 == fX && RX.firstChild != RX.lastChild && (fX = XX == RX.firstChild ? -1 : 1), XX = RX
            }
            aX = fX < 0 ? XX : XX.nextSibling
          }
          if (aX == CX.dom.firstChild) return fX;
          for (; aX && !hC.get(aX);) aX = aX.nextSibling;
          if (!aX) return fX + CX.length;
          for (let XX = 0, RX = fX;; XX++) {
            let fX = CX.children[XX];
            if (fX.dom == aX) return RX;
            RX += fX.length + fX.breakAfter
          }
        }
      }
      domAtPos(XX, RX) {
        let {
          tile: CX,
          offset: fX
        } = this.tile.resolveBlock(XX, RX);
        return CX.isWidget() ? CX.domPosFor(XX, RX) : CX.domIn(fX, RX)
      }
      inlineDOMNearPos(XX, RX) {
        let CX, fX, aX = -1,
          nX = !1,
          AX = -1,
          oX = !1;
        return this.tile.blockTiles(((RX, iX) => {
          if (RX.isWidget()) {
            if (32 & RX.flags && iX >= XX) return !0;
            16 & RX.flags && (nX = !0)
          } else {
            let LX = iX + RX.length;
            if (iX <= XX && (CX = RX, aX = XX - iX, nX = LX < XX), LX >= XX && !fX && (fX = RX, AX = XX - iX, oX = iX > XX), iX > XX && fX) return !0
          }
        })), CX || fX ? (nX && fX ? CX = null : oX && CX && (fX = null), CX && RX < 0 || !fX ? CX.domIn(aX, RX) : fX.domIn(AX, RX)) : this.domAtPos(XX, RX)
      }
      coordsAt(XX, RX) {
        let {
          tile: CX,
          offset: fX
        } = this.tile.resolveBlock(XX, RX);
        return CX.isWidget() ? CX.widget instanceof lC ? null : CX.coordsInWidget(fX, RX, !0) : CX.coordsIn(fX, RX)
      }
      lineAt(XX, RX) {
        let {
          tile: CX
        } = this.tile.resolveBlock(XX, RX);
        return CX.isLine() ? CX : null
      }
      coordsForChar(XX) {
        let {
          tile: RX,
          offset: CX
        } = this.tile.resolveBlock(XX, 1);
        if (!RX.isLine()) return null;
        return function XX(RX, CX) {
          if (RX.isComposite())
            for (let fX of RX.children) {
              if (fX.length >= CX) {
                let RX = XX(fX, CX);
                if (RX) return RX
              }
              if ((CX -= fX.length) < 0) break
            } else if (RX.isText() && CX < RX.length) {
              let XX = (0, fX.ab)(RX.text, CX);
              if (XX == CX) return null;
              let aX = fR(RX.dom, CX, XX).getClientRects();
              for (let RX = 0; RX < aX.length; RX++) {
                let XX = aX[RX];
                if (RX == aX.length - 1 || XX.top < XX.bottom && XX.left < XX.right) return XX
              }
            } return null
        }(RX, CX)
      }
      measureVisibleLineHeights(XX) {
        let RX = [],
          {
            from: CX,
            to: fX
          } = XX,
          aX = this.view.contentDOM.clientWidth,
          nX = aX > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          AX = -1,
          oX = this.view.textDirection == LR.LTR,
          iX = 0,
          LX = (XX, cX, dX) => {
            for (let hX = 0; hX < XX.children.length && !(cX > fX); hX++) {
              let fX = XX.children[hX],
                PX = cX + fX.length,
                GX = fX.dom.getBoundingClientRect(),
                {
                  height: NX
                } = GX;
              if (dX && !hX && (iX += GX.top - dX.top), fX instanceof eC) PX > CX && LX(fX, cX, GX);
              else if (cX >= CX && (iX > 0 && RX.push(-iX), RX.push(NX + iX), iX = 0, nX)) {
                let XX = fX.dom.lastChild,
                  RX = XX ? YX(XX) : [];
                if (RX.length) {
                  let XX = RX[RX.length - 1],
                    CX = oX ? XX.right - GX.left : GX.right - XX.left;
                  CX > AX && (AX = CX, this.minWidth = aX, this.minWidthFrom = cX, this.minWidthTo = PX)
                }
              }
              dX && hX == XX.children.length - 1 && (iX += dX.bottom - GX.bottom), cX = PX + fX.breakAfter
            }
          };
        return LX(this.tile, 0, null), RX
      }
      textDirectionAt(XX) {
        let {
          tile: RX
        } = this.tile.resolveBlock(XX, 1);
        return "rtl" == getComputedStyle(RX.dom).direction ? LR.RTL : LR.LTR
      }
      measureTextSize() {
        let XX = this.tile.blockTiles((XX => {
          if (XX.isLine() && XX.children.length && XX.length <= 20) {
            let RX, CX = 0;
            for (let fX of XX.children) {
              if (!fX.isText() || /[^ -~]/.test(fX.text)) return;
              let XX = YX(fX.dom);
              if (1 != XX.length) return;
              CX += XX[0].width, RX = XX[0].height
            }
            if (CX) return {
              lineHeight: XX.dom.getBoundingClientRect().height,
              charWidth: CX / XX.length,
              textHeight: RX
            }
          }
        }));
        if (XX) return XX;
        let RX, CX, fX, aX = document.createElement("div");
        return aX.className = "cm-line", aX.style.width = "99999px", aX.style.position = "absolute", aX.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(aX);
          let XX = YX(aX.firstChild)[0];
          RX = aX.getBoundingClientRect().height, CX = XX && XX.width ? XX.width / 27 : 7, fX = XX && XX.height ? XX.height : RX, aX.remove()
        })), {
          lineHeight: RX,
          charWidth: CX,
          textHeight: fX
        }
      }
      computeBlockGapDeco() {
        let XX = [],
          RX = this.view.viewState;
        for (let CX = 0, fX = 0;; fX++) {
          let aX = fX == RX.viewports.length ? null : RX.viewports[fX],
            nX = aX ? aX.from - 1 : this.view.state.doc.length;
          if (nX > CX) {
            let fX = (RX.lineBlockAt(nX).bottom - RX.lineBlockAt(CX).top) / this.view.scaleY;
            XX.push(UX.replace({
              widget: new lC(fX),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(CX, nX))
          }
          if (!aX) break;
          CX = aX.to + 1
        }
        return UX.set(XX)
      }
      updateDeco() {
        let XX = 1,
          RX = this.view.state.facet(XC).map((RX => (this.dynamicDecorationMap[XX++] = "function" == typeof RX) ? RX(this.view) : RX)),
          CX = !1,
          aX = this.view.state.facet(CC).map(((XX, RX) => {
            let fX = "function" == typeof XX;
            return fX && (CX = !0), fX ? XX(this.view) : XX
          }));
        for (aX.length && (this.dynamicDecorationMap[XX++] = CX, RX.push(fX.D.join(aX))), this.Sf = [this.editContextFormatting, ...RX, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; XX < this.Sf.length;) this.dynamicDecorationMap[XX++] = !1;
        this.blockWrappers = this.view.state.facet(RC).map((XX => "function" == typeof XX ? XX(this.view) : XX))
      }
      scrollIntoView(XX) {
        var RX;
        if (XX.isSnapshot) {
          let RX = this.view.viewState.lineBlockAt(XX.range.head);
          return this.view.scrollDOM.scrollTop = RX.top - XX.yMargin, void(this.view.scrollDOM.scrollLeft = XX.xMargin)
        }
        for (let cX of this.view.state.facet(lR)) try {
          if (cX(this.view, XX.range, XX)) return !0
        } catch (LX) {
          wR(this.view.state, LX, "scroll handler")
        }
        let CX, {
            range: fX
          } = XX,
          aX = this.coordsAt(fX.head, null !== (RX = fX.assoc) && void 0 !== RX ? RX : fX.empty ? 0 : fX.head > fX.anchor ? -1 : 1);
        if (!aX) return;
        !fX.empty && (CX = this.coordsAt(fX.anchor, fX.anchor > fX.head ? -1 : 1)) && (aX = {
          left: Math.min(aX.left, CX.left),
          top: Math.min(aX.top, CX.top),
          right: Math.max(aX.right, CX.right),
          bottom: Math.max(aX.bottom, CX.bottom)
        });
        let nX = oC(this.view),
          AX = {
            left: aX.left - nX.left,
            top: aX.top - nX.top,
            right: aX.right + nX.right,
            bottom: aX.bottom + nX.bottom
          },
          {
            offsetWidth: oX,
            offsetHeight: iX
          } = this.view.scrollDOM;
        if (function(XX, RX, CX, fX, aX, nX, AX, oX) {
            let iX = XX.ownerDocument,
              LX = iX.defaultView || window;
            for (let cX = XX, dX = !1; cX && !dX;)
              if (1 == cX.nodeType) {
                let XX, hX = cX == iX.body,
                  PX = 1,
                  GX = 1;
                if (hX) XX = gX(LX);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(cX).position) && (dX = !0), cX.scrollHeight <= cX.clientHeight && cX.scrollWidth <= cX.clientWidth) {
                    cX = cX.assignedSlot || cX.parentNode;
                    continue
                  }
                  let RX = cX.getBoundingClientRect();
                  ({
                    scaleX: PX,
                    scaleY: GX
                  } = EX(cX, RX)), XX = {
                    left: RX.left,
                    right: RX.left + cX.clientWidth * PX,
                    top: RX.top,
                    bottom: RX.top + cX.clientHeight * GX
                  }
                }
                let NX = 0,
                  eX = 0;
                if ("nearest" == aX) RX.top < XX.top + AX ? (eX = RX.top - (XX.top + AX), CX > 0 && RX.bottom > XX.bottom + eX && (eX = RX.bottom - XX.bottom + AX)) : RX.bottom > XX.bottom - AX && (eX = RX.bottom - XX.bottom + AX, CX < 0 && RX.top - eX < XX.top && (eX = RX.top - (XX.top + AX)));
                else {
                  let fX = RX.bottom - RX.top,
                    nX = XX.bottom - XX.top;
                  eX = ("center" == aX && fX <= nX ? RX.top + fX / 2 - nX / 2 : "start" == aX || "center" == aX && CX < 0 ? RX.top - AX : RX.bottom - nX + AX) - XX.top
                }
                if ("nearest" == fX ? RX.left < XX.left + nX ? (NX = RX.left - (XX.left + nX), CX > 0 && RX.right > XX.right + NX && (NX = RX.right - XX.right + nX)) : RX.right > XX.right - nX && (NX = RX.right - XX.right + nX, CX < 0 && RX.left < XX.left + NX && (NX = RX.left - (XX.left + nX))) : NX = ("center" == fX ? RX.left + (RX.right - RX.left) / 2 - (XX.right - XX.left) / 2 : "start" == fX == oX ? RX.left - nX : RX.right - (XX.right - XX.left) + nX) - XX.left, NX || eX)
                  if (hX) LX.scrollBy(NX, eX);
                  else {
                    let XX = 0,
                      CX = 0;
                    if (eX) {
                      let XX = cX.scrollTop;
                      cX.scrollTop += eX / GX, CX = (cX.scrollTop - XX) * GX
                    }
                    if (NX) {
                      let RX = cX.scrollLeft;
                      cX.scrollLeft += NX / PX, XX = (cX.scrollLeft - RX) * PX
                    }
                    RX = {
                      left: RX.left - XX,
                      top: RX.top - CX,
                      right: RX.right - XX,
                      bottom: RX.bottom - CX
                    }, XX && Math.abs(XX - NX) < 1 && (fX = "nearest"), CX && Math.abs(CX - eX) < 1 && (aX = "nearest")
                  } if (hX) break;
                (RX.top < XX.top || RX.bottom > XX.bottom || RX.left < XX.left || RX.right > XX.right) && (RX = {
                  left: Math.max(RX.left, XX.left),
                  right: Math.min(RX.right, XX.right),
                  top: Math.max(RX.top, XX.top),
                  bottom: Math.min(RX.bottom, XX.bottom)
                }), cX = cX.assignedSlot || cX.parentNode
              } else {
                if (11 != cX.nodeType) break;
                cX = cX.host
              }
          }(this.view.scrollDOM, AX, fX.head < fX.anchor ? -1 : 1, XX.x, XX.y, Math.max(Math.min(XX.xMargin, oX), -oX), Math.max(Math.min(XX.yMargin, iX), -iX), this.view.textDirection == LR.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (aX.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || aX.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let XX = this.view.docView.lineAt(fX.head, 1);
          XX && XX.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(XX) {
        let RX = XX => XX.isWidget() || XX.children.some(RX);
        return RX(this.tile.resolveBlock(XX, 1).tile)
      }
      destroy() {
        mC(this.tile)
      }
    }

    function mC(XX, RX) {
      let CX = null === RX || void 0 === RX ? void 0 : RX.get(XX);
      if (1 != CX) {
        null == CX && XX.destroy();
        for (let CX of XX.children) mC(CX, RX)
      }
    }

    function vC(XX, RX) {
      let CX = XX.observer.selectionRange;
      if (!CX.focusNode) return null;
      let fX = AR(CX.focusNode, CX.focusOffset),
        aX = oR(CX.focusNode, CX.focusOffset),
        nX = fX || aX;
      if (aX && fX && aX.node != fX.node) {
        let RX = hC.get(aX.node);
        if (!RX || RX.isText() && RX.text != aX.node.nodeValue) nX = aX;
        else if (XX.docView.lastCompositionAfterCursor) {
          let XX = hC.get(fX.node);
          !XX || XX.isText() && XX.text != fX.node.nodeValue || (nX = aX)
        }
      }
      if (XX.docView.lastCompositionAfterCursor = nX != fX, !nX) return null;
      let AX = RX - nX.offset;
      return {
        from: AX,
        to: AX + nX.node.nodeValue.length,
        node: nX.node
      }
    }
    let KC = class {
      constructor() {
        this.changes = []
      }
      compareRange(XX, RX) {
        mX(XX, RX, this.changes)
      }
      comparePoint(XX, RX) {
        mX(XX, RX, this.changes)
      }
      boundChange(XX) {
        mX(XX, XX, this.changes)
      }
    };
    class qC {
      constructor() {
        this.changes = []
      }
      compareRange(XX, RX) {
        mX(XX, RX, this.changes)
      }
      comparePoint() {}
      boundChange(XX) {
        mX(XX, XX, this.changes)
      }
    }
    class lC extends VX {
      constructor(XX) {
        super(), this.height = XX
      }
      toDOM() {
        let XX = document.createElement("div");
        return XX.className = "cm-gap", this.updateDOM(XX), XX
      }
      eq(XX) {
        return XX.height == this.height
      }
      updateDOM(XX) {
        return XX.style.height = this.height + "px", !0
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

    function YC(XX, RX, CX) {
      let fX = XX.lineBlockAt(RX);
      if (Array.isArray(fX.type)) {
        let XX;
        for (let aX of fX.type) {
          if (aX.from > RX) break;
          if (!(aX.to < RX)) {
            if (aX.from < RX && aX.to > RX) return aX;
            XX && (aX.type != MX.Text || XX.type == aX.type && !(CX < 0 ? aX.from < RX : aX.to > RX)) || (XX = aX)
          }
        }
        return XX || fX
      }
      return fX
    }

    function DC(XX, RX, CX, fX) {
      let aX = XX.state.doc.lineAt(RX.head),
        nX = XX.bidiSpans(aX),
        AX = XX.textDirectionAt(aX.from);
      for (let oX = RX, iX = null;;) {
        let RX = pR(aX, nX, AX, oX, CX),
          LX = JR;
        if (!RX) {
          if (aX.number == (CX ? XX.state.doc.lines : 1)) return oX;
          LX = "\n", aX = XX.state.doc.line(aX.number + (CX ? 1 : -1)), nX = XX.bidiSpans(aX), RX = XX.visualLineSide(aX, !CX)
        }
        if (iX) {
          if (!iX(LX)) return oX
        } else {
          if (!fX) return RX;
          iX = fX(LX)
        }
        oX = RX
      }
    }

    function IC(XX, RX, CX) {
      for (;;) {
        let fX = 0;
        for (let aX of XX) aX.between(RX - 1, RX + 1, ((XX, aX, nX) => {
          if (RX > XX && RX < aX) {
            let nX = fX || CX || (RX - XX < aX - RX ? -1 : 1);
            RX = nX < 0 ? XX : aX, fX = nX
          }
        }));
        if (!fX) return RX
      }
    }

    function wC(XX, RX) {
      let CX = null;
      for (let aX = 0; aX < RX.Je.length; aX++) {
        let nX = RX.Je[aX],
          AX = null;
        if (nX.empty) {
          let RX = IC(XX, nX.from, 0);
          RX != nX.from && (AX = fX.o.cursor(RX, -1))
        } else {
          let RX = IC(XX, nX.from, -1),
            CX = IC(XX, nX.to, 1);
          RX == nX.from && CX == nX.to || (AX = fX.o.range(nX.from == nX.anchor ? RX : CX, nX.from == nX.head ? RX : CX))
        }
        AX && (CX || (CX = RX.Je.slice()), CX[aX] = AX)
      }
      return CX ? fX.o.create(CX, RX.mainIndex) : RX
    }

    function HC(XX, RX, CX) {
      let aX = IC(XX.state.facet(fC).map((RX => RX(XX))), CX.from, RX.head > CX.from ? -1 : 1);
      return aX == CX.from ? CX : fX.o.cursor(aX, aX < CX.from ? 1 : -1)
    }
    class sC {
      constructor(XX, RX) {
        this.pos = XX, this.assoc = RX
      }
    }

    function OC(XX, RX, CX, aX) {
      let nX, AX = XX.contentDOM.getBoundingClientRect(),
        oX = AX.top + XX.viewState.paddingTop,
        {
          x: iX,
          y: LX
        } = RX,
        cX = LX - oX;
      for (;;) {
        if (cX < 0) return new sC(0, 1);
        if (cX > XX.viewState.docHeight) return new sC(XX.state.doc.length, -1);
        if (nX = XX.elementAtHeight(cX), null == aX) break;
        if (nX.type == MX.Text) {
          if (aX < 0 ? nX.to < XX.viewport.from : nX.from > XX.viewport.to) break;
          let RX = XX.docView.coordsAt(aX < 0 ? nX.from : nX.to, aX > 0 ? -1 : 1);
          if (RX && (aX < 0 ? RX.top <= cX + oX : RX.bottom >= cX + oX)) break
        }
        let RX = XX.viewState.heightOracle.textHeight / 2;
        cX = aX > 0 ? nX.bottom + RX : nX.top - RX
      }
      if (XX.viewport.from >= nX.to || XX.viewport.to <= nX.from) {
        if (CX) return null;
        if (nX.type == MX.Text) {
          let RX = function(XX, RX, CX, aX, nX) {
            let AX = Math.round((aX - RX.left) * XX.defaultCharacterWidth);
            if (XX.lineWrapping && CX.height > 1.5 * XX.defaultLineHeight) {
              let RX = XX.viewState.heightOracle.textHeight;
              AX += Math.floor((nX - CX.top - .5 * (XX.defaultLineHeight - RX)) / RX) * XX.viewState.heightOracle.lineLength
            }
            let oX = XX.state.sliceDoc(CX.from, CX.to);
            return CX.from + (0, fX.cb)(oX, AX, XX.state.tabSize)
          }(XX, AX, nX, iX, LX);
          return new sC(RX, RX == nX.from ? 1 : -1)
        }
      }
      if (nX.type != MX.Text) return cX < (nX.top + nX.bottom) / 2 ? new sC(nX.from, 1) : new sC(nX.to, -1);
      let dX = XX.docView.lineAt(nX.from, 2);
      return dX && dX.length == nX.length || (dX = XX.docView.lineAt(nX.from, -2)), new gC(XX, iX, LX, XX.textDirectionAt(nX.from)).scanTile(dX, nX.from)
    }
    class gC {
      constructor(XX, RX, CX, fX) {
        this.view = XX, this.x = RX, this.y = CX, this.baseDir = fX, this.line = null, this.spans = null
      }
      bidiSpansAt(XX) {
        return (!this.line || this.line.from > XX || this.line.to < XX) && (this.line = this.view.state.doc.lineAt(XX), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(XX, RX) {
        let {
          line: CX,
          spans: fX
        } = this.bidiSpansAt(XX);
        return fX[TR.find(fX, XX - CX.from, -1, RX)].level == this.baseDir
      }
      dirAt(XX, RX) {
        let {
          line: CX,
          spans: fX
        } = this.bidiSpansAt(XX);
        return fX[TR.find(fX, XX - CX.from, -1, RX)].dir
      }
      bidiIn(XX, RX) {
        let {
          spans: CX,
          line: fX
        } = this.bidiSpansAt(XX);
        return CX.length > 1 || CX.length && (CX[0].level != this.baseDir || CX[0].to + fX.from < RX)
      }
      scan(XX, RX) {
        let CX, fX, aX, nX = 0,
          AX = XX.length - 1,
          oX = new Set,
          iX = this.bidiIn(XX[0], XX[AX]),
          LX = -1,
          cX = 1e9;
        XX: for (; nX < AX;) {
          let dX = AX - nX,
            hX = nX + AX >> 1;
          RX: if (oX.has(hX)) {
            let XX = nX + Math.floor(Math.random() * dX);
            for (let RX = 0; RX < dX; RX++) {
              if (!oX.has(XX)) {
                hX = XX;
                break RX
              }
              XX++, XX == AX && (XX = nX)
            }
            break XX
          } oX.add(hX);
          let PX = RX(hX);
          if (PX)
            for (let RX = 0; RX < PX.length; RX++) {
              let oX = PX[RX],
                dX = 0;
              if (!(0 == oX.width && PX.length > 1)) {
                if (oX.bottom < this.y)(!CX || CX.bottom < oX.bottom) && (CX = oX), dX = 1;
                else if (oX.top > this.y)(!fX || fX.top > oX.top) && (fX = oX), dX = -1;
                else {
                  let XX = oX.left > this.x ? this.x - oX.left : oX.right < this.x ? this.x - oX.right : 0,
                    RX = Math.abs(XX);
                  RX < cX && (LX = hX, cX = RX, aX = oX), XX && (dX = XX < 0 == (this.baseDir == LR.LTR) ? -1 : 1)
                } - 1 != dX || iX && !this.baseDirAt(XX[hX], 1) ? 1 != dX || iX && !this.baseDirAt(XX[hX + 1], -1) || (nX = hX + 1) : AX = hX
              }
            }
        }
        if (!aX) {
          let aX = CX && (!fX || this.y - CX.bottom < fX.top - this.y) ? CX : fX;
          return this.y = (aX.top + aX.bottom) / 2, this.scan(XX, RX)
        }
        if (cX) {
          if (CX && CX.bottom > aX.top) return this.y = CX.bottom - 1, this.scan(XX, RX);
          if (fX && fX.top < aX.bottom) return this.y = fX.top + 1, this.scan(XX, RX)
        }
        let dX = (iX ? this.dirAt(XX[LX], 1) : this.baseDir) == LR.LTR;
        return {
          i: LX,
          after: this.x > (aX.left + aX.right) / 2 == dX
        }
      }
      scanText(XX, RX) {
        let CX = [];
        for (let nX = 0; nX < XX.length; nX = (0, fX.ab)(XX.text, nX)) CX.push(RX + nX);
        CX.push(RX + XX.length);
        let aX = this.scan(CX, (fX => {
          let aX = CX[fX] - RX,
            nX = CX[fX + 1] - RX;
          return fR(XX.dom, aX, nX).getClientRects()
        }));
        return aX.after ? new sC(CX[aX.i + 1], -1) : new sC(CX[aX.i], 1)
      }
      scanTile(XX, RX) {
        if (!XX.length) return new sC(RX, 1);
        if (1 == XX.children.length) {
          let CX = XX.children[0];
          if (CX.isText()) return this.scanText(CX, RX);
          if (CX.isComposite()) return this.scanTile(CX, RX)
        }
        let CX = [RX];
        for (let AX = 0, oX = RX; AX < XX.children.length; AX++) CX.push(oX += XX.children[AX].length);
        let fX = this.scan(CX, (RX => {
            let CX = XX.children[RX];
            return 48 & CX.flags ? null : (1 == CX.dom.nodeType ? CX.dom : fR(CX.dom, 0, CX.length)).getClientRects()
          })),
          aX = XX.children[fX.i],
          nX = CX[fX.i];
        return aX.isText() ? this.scanText(aX, nX) : aX.isComposite() ? this.scanTile(aX, nX) : fX.after ? new sC(CX[fX.i + 1], -1) : new sC(nX, 1)
      }
    }
    const EC = "\uffff";
    class tC {
      constructor(XX, RX) {
        this.points = XX, this.view = RX, this.text = "", this.lineSeparator = RX.state.facet(fX.q.lineSeparator)
      }
      append(XX) {
        this.text += XX
      }
      lineBreak() {
        this.text += EC
      }
      readRange(XX, RX) {
        if (!XX) return this;
        let CX = XX.parentNode;
        for (let fX = XX;;) {
          this.findPointBefore(CX, fX);
          let XX = this.text.length;
          this.readNode(fX);
          let aX = hC.get(fX),
            nX = fX.nextSibling;
          if (nX == RX) {
            (null === aX || void 0 === aX ? void 0 : aX.breakAfter) && !nX && CX != this.view.contentDOM && this.lineBreak();
            break
          }
          let AX = hC.get(nX);
          (aX && AX ? aX.breakAfter : (aX ? aX.breakAfter : wX(fX)) || wX(nX) && ("BR" != fX.nodeName || (null === aX || void 0 === aX ? void 0 : aX.isWidget())) && this.text.length > XX) && !Xf(nX, RX) && this.lineBreak(), fX = nX
        }
        return this.findPointBefore(CX, RX), this
      }
      readTextNode(XX) {
        let RX = XX.nodeValue;
        for (let CX of this.points) CX.node == XX && (CX.pos = this.text.length + Math.min(CX.offset, RX.length));
        for (let CX = 0, fX = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let aX, nX = -1,
            AX = 1;
          if (this.lineSeparator ? (nX = RX.indexOf(this.lineSeparator, CX), AX = this.lineSeparator.length) : (aX = fX.exec(RX)) && (nX = aX.index, AX = aX[0].length), this.append(RX.slice(CX, nX < 0 ? RX.length : nX)), nX < 0) break;
          if (this.lineBreak(), AX > 1)
            for (let RX of this.points) RX.node == XX && RX.pos > this.text.length && (RX.pos -= AX - 1);
          CX = nX + AX
        }
      }
      readNode(XX) {
        let RX = hC.get(XX),
          CX = RX && RX.overrideDOMText;
        if (null != CX) {
          this.findPointInside(XX, CX.length);
          for (let XX = CX.iter(); !XX.next().done;) XX.lineBreak ? this.lineBreak() : this.append(XX.value)
        } else 3 == XX.nodeType ? this.readTextNode(XX) : "BR" == XX.nodeName ? XX.nextSibling && this.lineBreak() : 1 == XX.nodeType && this.readRange(XX.firstChild, null)
      }
      findPointBefore(XX, RX) {
        for (let CX of this.points) CX.node == XX && XX.childNodes[CX.offset] == RX && (CX.pos = this.text.length)
      }
      findPointInside(XX, RX) {
        for (let CX of this.points)(3 == XX.nodeType ? CX.node == XX : XX.contains(CX.node)) && (CX.pos = this.text.length + (rC(XX, CX.node, CX.offset) ? RX : 0))
      }
    }

    function rC(XX, RX, CX) {
      for (;;) {
        if (!RX || CX < sX(RX)) return !1;
        if (RX == XX) return !0;
        CX = IX(RX) + 1, RX = RX.parentNode
      }
    }

    function Xf(XX, RX) {
      let CX;
      for (; XX != RX && XX; XX = XX.nextSibling) {
        let RX = hC.get(XX);
        if (!(null === RX || void 0 === RX ? void 0 : RX.isWidget())) return !1;
        RX && (CX || (CX = [])).push(RX)
      }
      if (CX)
        for (let fX of CX) {
          let XX = fX.overrideDOMText;
          if (null === XX || void 0 === XX ? void 0 : XX.length) return !1
        }
      return !0
    }
    class Rf {
      constructor(XX, RX) {
        this.node = XX, this.offset = RX, this.pos = -1
      }
    }
    class Cf {
      constructor(XX, RX, CX, aX) {
        this.typeOver = aX, this.bounds = null, this.text = "", this.domChanged = RX > -1;
        let {
          impreciseHead: nX,
          impreciseAnchor: AX
        } = XX.docView, oX = XX.state.selection;
        if (XX.state.readOnly && RX > -1) this.newSel = null;
        else if (RX > -1 && (this.bounds = ff(XX.docView.tile, RX, CX, 0))) {
          let RX = nX || AX ? [] : function(XX) {
              let RX = [];
              if (XX.root.activeElement != XX.contentDOM) return RX;
              let {
                anchorNode: CX,
                anchorOffset: fX,
                focusNode: aX,
                focusOffset: nX
              } = XX.observer.selectionRange;
              CX && (RX.push(new Rf(CX, fX)), aX == CX && nX == fX || RX.push(new Rf(aX, nX)));
              return RX
            }(XX),
            CX = new tC(RX, XX);
          CX.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = CX.text, this.newSel = function(XX, RX) {
            if (0 == XX.length) return null;
            let CX = XX[0].pos,
              aX = 2 == XX.length ? XX[1].pos : CX;
            return CX > -1 && aX > -1 ? fX.o.single(CX + RX, aX + RX) : null
          }(RX, this.bounds.from)
        } else {
          let RX = XX.observer.selectionRange,
            CX = nX && nX.node == RX.focusNode && nX.offset == RX.focusOffset || !qX(XX.contentDOM, RX.focusNode) ? oX.main.head : XX.docView.posFromDOM(RX.focusNode, RX.focusOffset),
            aX = AX && AX.node == RX.anchorNode && AX.offset == RX.anchorOffset || !qX(XX.contentDOM, RX.anchorNode) ? oX.main.anchor : XX.docView.posFromDOM(RX.anchorNode, RX.anchorOffset),
            iX = XX.viewport;
          if ((zX.ios || zX.chrome) && oX.main.empty && CX != aX && (iX.from > 0 || iX.to < XX.state.doc.length)) {
            let RX = Math.min(CX, aX),
              fX = Math.max(CX, aX),
              nX = iX.from - RX,
              AX = iX.to - fX;
            0 != nX && 1 != nX && 0 != RX || 0 != AX && -1 != AX && fX != XX.state.doc.length || (CX = 0, aX = XX.state.doc.length)
          }
          if (XX.inputState.composing > -1 && oX.Je.length > 1) this.newSel = oX.replaceRange(fX.o.range(aX, CX));
          else if (XX.lineWrapping && aX == CX && (!oX.main.empty || oX.main.head != CX) && XX.inputState.lastTouchTime > Date.now() - 100) {
            let RX = XX.coordsAtPos(CX, -1),
              aX = 0;
            RX && (aX = XX.inputState.lastTouchY <= RX.bottom ? -1 : 1), this.newSel = fX.o.create([fX.o.cursor(CX, aX)])
          } else this.newSel = fX.o.single(aX, CX)
        }
      }
    }

    function ff(XX, RX, CX, fX) {
      if (XX.isComposite()) {
        let aX = -1,
          nX = -1,
          AX = -1,
          oX = -1;
        for (let iX = 0, LX = fX, cX = fX; iX < XX.children.length; iX++) {
          let fX = XX.children[iX],
            dX = LX + fX.length;
          if (LX < RX && dX > CX) return ff(fX, RX, CX, LX);
          if (dX >= RX && -1 == aX && (aX = iX, nX = LX), LX > CX && fX.dom.parentNode == XX.dom) {
            AX = iX, oX = cX;
            break
          }
          cX = dX, LX = dX + fX.breakAfter
        }
        return {
          from: nX,
          to: oX < 0 ? fX + XX.length : oX,
          startDOM: (aX ? XX.children[aX - 1].dom.nextSibling : null) || XX.dom.firstChild,
          endDOM: AX < XX.children.length && AX >= 0 ? XX.children[AX].dom : null
        }
      }
      return XX.isText() ? {
        from: fX,
        to: fX + XX.length,
        startDOM: XX.dom,
        endDOM: XX.dom.nextSibling
      } : null
    }

    function af(XX, RX) {
      let CX, {
          newSel: aX
        } = RX,
        {
          state: nX
        } = XX,
        AX = nX.selection.main,
        oX = XX.inputState.lastKeyTime > Date.now() - 100 ? XX.inputState.lastKeyCode : -1;
      if (RX.bounds) {
        let {
          from: XX,
          to: aX
        } = RX.bounds, iX = AX.from, LX = null;
        (8 === oX || zX.android && RX.text.length < aX - XX) && (iX = AX.to, LX = "end");
        let cX, dX, hX = nX.doc.sliceString(XX, aX, EC);
        !AX.empty && AX.from >= XX && AX.to <= aX && (RX.typeOver || hX != RX.text) && hX.slice(0, AX.from - XX) == RX.text.slice(0, AX.from - XX) && hX.slice(AX.to - XX) == RX.text.slice(cX = RX.text.length - (hX.length - (AX.to - XX))) ? CX = {
          from: AX.from,
          to: AX.to,
          insert: fX.N.of(RX.text.slice(AX.from - XX, cX).split(EC))
        } : (dX = Af(hX, RX.text, iX - XX, LX)) && (zX.chrome && 13 == oX && dX.toB == dX.from + 2 && RX.text.slice(dX.from, dX.toB) == EC + EC && dX.toB--, CX = {
          from: XX + dX.from,
          to: XX + dX.toA,
          insert: fX.N.of(RX.text.slice(dX.from, dX.toB).split(EC))
        })
      } else aX && (!XX.hasFocus && nX.facet(HR) || of(aX, AX)) && (aX = null);
      if (!CX && !aX) return !1;
      if ((zX.mac || zX.android) && CX && CX.from == CX.to && CX.from == AX.head - 1 && /^\. ?$/.test(CX.insert.toString()) && "off" == XX.contentDOM.getAttribute("autocorrect") ? (aX && 2 == CX.insert.length && (aX = fX.o.single(aX.main.anchor - 1, aX.main.head - 1)), CX = {
          from: CX.from,
          to: CX.to,
          insert: fX.N.of([CX.insert.toString().replace(".", " ")])
        }) : nX.doc.lineAt(AX.from).to < AX.to && XX.docView.lineHasWidget(AX.to) && XX.inputState.insertingTextAt > Date.now() - 50 ? CX = {
          from: AX.from,
          to: AX.to,
          insert: nX.toText(XX.inputState.insertingText)
        } : zX.chrome && CX && CX.from == CX.to && CX.from == AX.head && "\n " == CX.insert.toString() && XX.lineWrapping && (aX && (aX = fX.o.single(aX.main.anchor - 1, aX.main.head - 1)), CX = {
          from: AX.from,
          to: AX.to,
          insert: fX.N.of([" "])
        }), CX) return nf(XX, CX, aX, oX);
      if (aX && !of(aX, AX)) {
        let RX = !1,
          CX = "select";
        return XX.inputState.lastSelectionTime > Date.now() - 50 && ("select" == XX.inputState.lastSelectionOrigin && (RX = !0), CX = XX.inputState.lastSelectionOrigin, "select.pointer" == CX && (aX = wC(nX.facet(fC).map((RX => RX(XX))), aX))), XX.dispatch({
          selection: aX,
          scrollIntoView: RX,
          userEvent: CX
        }), !0
      }
      return !1
    }

    function nf(XX, RX, CX) {
      let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (zX.ios && XX.inputState.flushIOSKey(RX)) return !0;
      let nX = XX.state.selection.main;
      if (zX.android && (RX.to == nX.to && (RX.from == nX.from || RX.from == nX.from - 1 && " " == XX.state.sliceDoc(RX.from, nX.from)) && 1 == RX.insert.length && 2 == RX.insert.lines && aR(XX.contentDOM, "Enter", 13) || (RX.from == nX.from - 1 && RX.to == nX.to && 0 == RX.insert.length || 8 == aX && RX.insert.length < RX.to - RX.from && RX.to > nX.head) && aR(XX.contentDOM, "Backspace", 8) || RX.from == nX.from && RX.to == nX.to + 1 && 0 == RX.insert.length && aR(XX.contentDOM, "Delete", 46))) return !0;
      let AX, oX = RX.insert.toString();
      XX.inputState.composing >= 0 && XX.inputState.composing++;
      let iX = () => AX || (AX = function(XX, RX, CX) {
        let aX, nX = XX.state,
          AX = nX.selection.main,
          oX = -1;
        if (RX.from == RX.to && RX.from < AX.from || RX.from > AX.to) {
          let CX = RX.from < AX.from ? -1 : 1,
            fX = CX < 0 ? AX.from : AX.to,
            aX = IC(nX.facet(fC).map((RX => RX(XX))), fX, CX);
          RX.from == aX && (oX = aX)
        }
        if (oX > -1) aX = {
          changes: RX,
          selection: fX.o.cursor(RX.from + RX.insert.length, -1)
        };
        else if (RX.from >= AX.from && RX.to <= AX.to && RX.to - RX.from >= (AX.to - AX.from) / 3 && (!CX || CX.main.empty && CX.main.from == RX.from + RX.insert.length) && XX.inputState.composing < 0) {
          let CX = AX.from < RX.from ? nX.sliceDoc(AX.from, RX.from) : "",
            fX = AX.to > RX.to ? nX.sliceDoc(RX.to, AX.to) : "";
          aX = nX.replaceSelection(XX.state.toText(CX + RX.insert.sliceString(0, void 0, XX.state.lineBreak) + fX))
        } else {
          let oX = nX.changes(RX),
            iX = CX && CX.main.to <= oX.newLength ? CX.main : void 0;
          if (nX.selection.Je.length > 1 && (XX.inputState.composing >= 0 || XX.inputState.compositionPendingChange) && RX.to <= AX.to + 10 && RX.to >= AX.to - 10) {
            let LX, cX = XX.state.sliceDoc(RX.from, RX.to),
              dX = CX && vC(XX, CX.main.head);
            if (dX) {
              let XX = RX.insert.length - (RX.to - RX.from);
              LX = {
                from: dX.from,
                to: dX.to - XX
              }
            } else LX = XX.state.doc.lineAt(AX.head);
            let hX = AX.to - RX.to;
            aX = nX.changeByRange((CX => {
              if (CX.from == AX.from && CX.to == AX.to) return {
                changes: oX,
                range: iX || CX.map(oX)
              };
              let aX = CX.to - hX,
                dX = aX - cX.length;
              if (XX.state.sliceDoc(dX, aX) != cX || aX >= LX.from && dX <= LX.to) return {
                range: CX
              };
              let PX = nX.changes({
                  from: dX,
                  to: aX,
                  insert: RX.insert
                }),
                GX = CX.to - AX.to;
              return {
                changes: PX,
                range: iX ? fX.o.range(Math.max(0, iX.anchor + GX), Math.max(0, iX.head + GX)) : CX.map(PX)
              }
            }))
          } else aX = {
            changes: oX,
            selection: iX && nX.selection.replaceRange(iX)
          }
        }
        let iX = "input.type";
        (XX.composing || XX.inputState.compositionPendingChange && XX.inputState.compositionEndedAt > Date.now() - 50) && (XX.inputState.compositionPendingChange = !1, iX += ".compose", XX.inputState.compositionFirstChange && (iX += ".start", XX.inputState.compositionFirstChange = !1));
        return nX.update(aX, {
          userEvent: iX,
          scrollIntoView: !0
        })
      }(XX, RX, CX));
      return XX.state.facet(yR).some((CX => CX(XX, RX.from, RX.to, oX, iX))) || XX.dispatch(iX()), !0
    }

    function Af(XX, RX, CX, fX) {
      let aX = Math.min(XX.length, RX.length),
        nX = 0;
      for (; nX < aX && XX.charCodeAt(nX) == RX.charCodeAt(nX);) nX++;
      if (nX == aX && XX.length == RX.length) return null;
      let AX = XX.length,
        oX = RX.length;
      for (; AX > 0 && oX > 0 && XX.charCodeAt(AX - 1) == RX.charCodeAt(oX - 1);) AX--, oX--;
      if ("end" == fX) {
        CX -= AX + Math.max(0, nX - Math.min(AX, oX)) - nX
      }
      if (AX < nX && XX.length < RX.length) {
        nX -= CX <= nX && CX >= AX ? nX - CX : 0, oX = nX + (oX - AX), AX = nX
      } else if (oX < nX) {
        nX -= CX <= nX && CX >= oX ? nX - CX : 0, AX = nX + (AX - oX), oX = nX
      }
      return {
        from: nX,
        toA: AX,
        toB: oX
      }
    }

    function of(XX, RX) {
      return RX.head == XX.main.head && RX.anchor == XX.main.anchor
    }
    class Lf {
      setSelectionOrigin(XX) {
        this.lastSelectionOrigin = XX, this.lastSelectionTime = Date.now()
      }
      constructor(XX) {
        this.view = XX, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = XX.hasFocus, zX.safari && XX.contentDOM.addEventListener("input", (() => null)), zX.gecko && function(XX) {
          yf.has(XX) || (yf.add(XX), XX.addEventListener("copy", (() => {})), XX.addEventListener("cut", (() => {})))
        }(XX.contentDOM.ownerDocument)
      }
      handleEvent(XX) {
        (function(XX, RX) {
          if (!RX.bubbles) return !0;
          if (RX.defaultPrevented) return !1;
          for (let CX, fX = RX.target; fX != XX.contentDOM; fX = fX.parentNode)
            if (!fX || 11 == fX.nodeType || (CX = hC.get(fX)) && CX.isWidget() && !CX.isHidden && CX.widget.ignoreEvent(RX)) return !1;
          return !0
        })(this.view, XX) && !this.ignoreDuringComposition(XX) && ("keydown" == XX.type && this.keydown(XX) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(XX.type, XX))) : this.runHandlers(XX.type, XX)))
      }
      runHandlers(XX, RX) {
        let CX = this.handlers[XX];
        if (CX) {
          for (let XX of CX.observers) XX(this.view, RX);
          for (let XX of CX.handlers) {
            if (RX.defaultPrevented) break;
            if (XX(this.view, RX)) {
              RX.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(XX) {
        let RX = hf(XX),
          CX = this.handlers,
          fX = this.view.contentDOM;
        for (let aX in RX)
          if ("scroll" != aX) {
            let XX = !RX[aX].handlers.length,
              nX = CX[aX];
            nX && XX != !nX.handlers.length && (fX.removeEventListener(aX, this.handleEvent), nX = null), nX || fX.addEventListener(aX, this.handleEvent, {
              passive: XX
            })
          } for (let aX in CX) "scroll" == aX || RX[aX] || fX.removeEventListener(aX, this.handleEvent);
        this.handlers = RX
      }
      keydown(XX) {
        if (this.lastKeyCode = XX.keyCode, this.lastKeyTime = Date.now(), 9 == XX.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != XX.keyCode && Nf.indexOf(XX.keyCode) < 0 && (this.tabFocusMode = -1), zX.android && zX.chrome && !XX.synthetic && (13 == XX.keyCode || 8 == XX.keyCode)) return this.view.observer.delayAndroidKey(XX.key, XX.keyCode), !0;
        let RX;
        return !zX.ios || XX.synthetic || XX.altKey || XX.metaKey || XX.shiftKey || !((RX = Pf.find((RX => RX.keyCode == XX.keyCode))) && !XX.ctrlKey || Gf.indexOf(XX.key) > -1 && XX.ctrlKey) ? (229 != XX.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = RX || XX, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(XX) {
        let RX = this.pendingIOSKey;
        return !!RX && (!("Enter" == RX.key && XX && XX.from < XX.to && /^\S+$/.test(XX.insert.toString())) && (this.pendingIOSKey = void 0, aR(this.view.contentDOM, RX.key, RX.keyCode, RX instanceof KeyboardEvent ? RX : void 0)))
      }
      ignoreDuringComposition(XX) {
        return !(!/^key/.test(XX.type) || XX.synthetic) && (this.composing > 0 || !!(zX.safari && !zX.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(XX) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = XX
      }
      update(XX) {
        this.view.observer.update(XX), this.mouseSelection && this.mouseSelection.update(XX), this.draggedContent && XX.docChanged && (this.draggedContent = this.draggedContent.map(XX.changes)), XX.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function df(XX, RX) {
      return (CX, fX) => {
        try {
          return RX.call(XX, fX, CX)
        } catch (aX) {
          wR(CX.state, aX)
        }
      }
    }

    function hf(XX) {
      let RX = Object.create(null);

      function CX(XX) {
        return RX[XX] || (RX[XX] = {
          observers: [],
          handlers: []
        })
      }
      for (let fX of XX) {
        let XX = fX.spec,
          RX = XX && XX.plugin.domEventHandlers,
          aX = XX && XX.plugin.domEventObservers;
        if (RX)
          for (let nX in RX) {
            let XX = RX[nX];
            XX && CX(nX).handlers.push(df(fX.value, XX))
          }
        if (aX)
          for (let nX in aX) {
            let XX = aX[nX];
            XX && CX(nX).observers.push(df(fX.value, XX))
          }
      }
      for (let fX in Qf) CX(fX).handlers.push(Qf[fX]);
      for (let fX in Tf) CX(fX).observers.push(Tf[fX]);
      return RX
    }
    const Pf = [{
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
      Gf = "dthko",
      Nf = [16, 17, 18, 20, 91, 92, 224, 225];

    function ef(XX) {
      return .7 * Math.max(0, XX) + 8
    }
    class bf {
      constructor(XX, RX, CX, aX) {
        this.view = XX, this.startEvent = RX, this.style = CX, this.mustSelect = aX, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = RX, this.scrollParents = tX(XX.contentDOM), this.atoms = XX.state.facet(fC).map((RX => RX(XX)));
        let nX = XX.contentDOM.ownerDocument;
        nX.addEventListener("mousemove", this.move = this.move.bind(this)), nX.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = RX.shiftKey, this.multiple = XX.state.facet(fX.q.allowMultipleSelections) && function(XX, RX) {
          let CX = XX.state.facet(VR);
          return CX.length ? CX[0](RX) : zX.mac ? RX.metaKey : RX.ctrlKey
        }(XX, RX), this.dragging = !(! function(XX, RX) {
          let {
            main: CX
          } = XX.state.selection;
          if (CX.empty) return !1;
          let fX = KX(XX.root);
          if (!fX || 0 == fX.rangeCount) return !0;
          let aX = fX.getRangeAt(0).getClientRects();
          for (let nX = 0; nX < aX.length; nX++) {
            let XX = aX[nX];
            if (XX.left <= RX.clientX && XX.right >= RX.clientX && XX.top <= RX.clientY && XX.bottom >= RX.clientY) return !0
          }
          return !1
        }(XX, RX) || 1 != Bf(RX)) && null
      }
      start(XX) {
        !1 === this.dragging && this.select(XX)
      }
      move(XX) {
        if (0 == XX.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (RX = this.startEvent, CX = XX, Math.max(Math.abs(RX.clientX - CX.clientX), Math.abs(RX.clientY - CX.clientY)) < 10)) return;
        var RX, CX;
        this.select(this.lastEvent = XX);
        let fX = 0,
          aX = 0,
          nX = 0,
          AX = 0,
          oX = this.view.win.innerWidth,
          iX = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: nX,
          right: oX
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: AX,
          bottom: iX
        } = this.scrollParents.y.getBoundingClientRect());
        let LX = oC(this.view);
        XX.clientX - LX.left <= nX + 6 ? fX = -ef(nX - XX.clientX) : XX.clientX + LX.right >= oX - 6 && (fX = ef(XX.clientX - oX)), XX.clientY - LX.top <= AX + 6 ? aX = -ef(AX - XX.clientY) : XX.clientY + LX.bottom >= iX - 6 && (aX = ef(XX.clientY - iX)), this.setScrollSpeed(fX, aX)
      }
      up(XX) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || XX.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let XX = this.view.contentDOM.ownerDocument;
        XX.removeEventListener("mousemove", this.move), XX.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(XX, RX) {
        this.scrollSpeed = {
          x: XX,
          y: RX
        }, XX || RX ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: XX,
          y: RX
        } = this.scrollSpeed;
        XX && this.scrollParents.x && (this.scrollParents.x.scrollLeft += XX, XX = 0), RX && this.scrollParents.y && (this.scrollParents.y.scrollTop += RX, RX = 0), (XX || RX) && this.view.win.scrollBy(XX, RX), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(XX) {
        let {
          view: RX
        } = this, CX = wC(this.atoms, this.style.get(XX, this.extend, this.multiple));
        !this.mustSelect && CX.eq(RX.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: CX,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(XX) {
        XX.transactions.some((XX => XX.isUserEvent("input.type"))) ? this.destroy() : this.style.update(XX) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const Qf = Object.create(null),
      Tf = Object.create(null),
      uf = zX.ie && zX.ie_version < 15 || zX.ios && zX.webkit_version < 604;

    function jf(XX, RX, CX) {
      for (let fX of XX.facet(RX)) CX = fX(CX, XX);
      return CX
    }

    function Sf(XX, RX) {
      RX = jf(XX.state, mR, RX);
      let CX, {
          state: aX
        } = XX,
        nX = 1,
        AX = aX.toText(RX),
        oX = AX.lines == aX.selection.Je.length;
      if (null != Mf && aX.selection.Je.every((XX => XX.empty)) && Mf == AX.toString()) {
        let XX = -1;
        CX = aX.changeByRange((CX => {
          let iX = aX.doc.lineAt(CX.from);
          if (iX.from == XX) return {
            range: CX
          };
          XX = iX.from;
          let LX = aX.toText((oX ? AX.line(nX++).text : RX) + aX.lineBreak);
          return {
            changes: {
              from: iX.from,
              insert: LX
            },
            range: fX.o.cursor(CX.from + LX.length)
          }
        }))
      } else CX = oX ? aX.changeByRange((XX => {
        let RX = AX.line(nX++);
        return {
          changes: {
            from: XX.from,
            to: XX.to,
            insert: RX.text
          },
          range: fX.o.cursor(XX.from + RX.length)
        }
      })) : aX.replaceSelection(AX);
      XX.dispatch(CX, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function zf(XX, RX, CX, aX) {
      if (1 == aX) return fX.o.cursor(RX, CX);
      if (2 == aX) return function(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          aX = XX.charCategorizer(RX),
          nX = XX.doc.lineAt(RX),
          AX = RX - nX.from;
        if (0 == nX.length) return fX.o.cursor(RX);
        0 == AX ? CX = 1 : AX == nX.length && (CX = -1);
        let oX = AX,
          iX = AX;
        CX < 0 ? oX = (0, fX.ab)(nX.text, AX, !1) : iX = (0, fX.ab)(nX.text, AX);
        let LX = aX(nX.text.slice(oX, iX));
        for (; oX > 0;) {
          let XX = (0, fX.ab)(nX.text, oX, !1);
          if (aX(nX.text.slice(XX, oX)) != LX) break;
          oX = XX
        }
        for (; iX < nX.length;) {
          let XX = (0, fX.ab)(nX.text, iX);
          if (aX(nX.text.slice(iX, XX)) != LX) break;
          iX = XX
        }
        return fX.o.range(oX + nX.from, iX + nX.from)
      }(XX.state, RX, CX);
      {
        let aX = XX.docView.lineAt(RX, CX),
          nX = XX.state.doc.lineAt(aX ? aX.posAtEnd : RX),
          AX = aX ? aX.posAtStart : nX.from,
          oX = aX ? aX.posAtEnd : nX.to;
        return oX < XX.state.doc.length && oX == nX.to && oX++, fX.o.range(AX, oX)
      }
    }
    Tf.scroll = XX => {
      XX.inputState.lastScrollTop = XX.scrollDOM.scrollTop, XX.inputState.lastScrollLeft = XX.scrollDOM.scrollLeft
    }, Tf.wheel = Tf.mousewheel = XX => {
      XX.inputState.lastWheelEvent = Date.now()
    }, Qf.keydown = (XX, RX) => (XX.inputState.setSelectionOrigin("select"), 27 == RX.keyCode && 0 != XX.inputState.tabFocusMode && (XX.inputState.tabFocusMode = Date.now() + 2e3), !1), Tf.touchstart = (XX, RX) => {
      let CX = XX.inputState,
        fX = RX.targetTouches[0];
      CX.lastTouchTime = Date.now(), fX && (CX.lastTouchX = fX.clientX, CX.lastTouchY = fX.clientY), CX.setSelectionOrigin("select.pointer")
    }, Tf.touchmove = XX => {
      XX.inputState.setSelectionOrigin("select.pointer")
    }, Qf.mousedown = (XX, RX) => {
      if (XX.observer.flush(), XX.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let CX = null;
      for (let fX of XX.state.facet(UR))
        if (CX = fX(XX, RX), CX) break;
      if (CX || 0 != RX.button || (CX = function(XX, RX) {
          let CX = XX.posAndSideAtCoords({
              x: RX.clientX,
              y: RX.clientY
            }, !1),
            aX = Bf(RX),
            nX = XX.state.selection;
          return {
            update(XX) {
              XX.docChanged && (CX.pos = XX.changes.mapPos(CX.pos), nX = nX.map(XX.changes))
            },
            get(RX, AX, oX) {
              let iX, LX = XX.posAndSideAtCoords({
                  x: RX.clientX,
                  y: RX.clientY
                }, !1),
                cX = zf(XX, LX.pos, LX.assoc, aX);
              if (CX.pos != LX.pos && !AX) {
                let RX = zf(XX, CX.pos, CX.assoc, aX),
                  nX = Math.min(RX.from, cX.from),
                  AX = Math.max(RX.to, cX.to);
                cX = nX < cX.from ? fX.o.range(nX, AX, cX.assoc) : fX.o.range(AX, nX, cX.assoc)
              }
              return AX ? nX.replaceRange(nX.main.extend(cX.from, cX.to, cX.assoc)) : oX && 1 == aX && nX.Je.length > 1 && (iX = function(XX, RX) {
                for (let CX = 0; CX < XX.Je.length; CX++) {
                  let {
                    from: aX,
                    to: nX
                  } = XX.Je[CX];
                  if (aX <= RX && nX >= RX) return fX.o.create(XX.Je.slice(0, CX).concat(XX.Je.slice(CX + 1)), XX.mainIndex == CX ? 0 : XX.mainIndex - (XX.mainIndex > CX ? 1 : 0))
                }
                return null
              }(nX, LX.pos)) ? iX : oX ? nX.addRange(cX) : fX.o.create([cX])
            }
          }
        }(XX, RX)), CX) {
        let fX = !XX.hasFocus;
        XX.inputState.startMouseSelection(new bf(XX, RX, CX, fX)), fX && XX.observer.ignore((() => {
          CR(XX.contentDOM);
          let RX = XX.root.activeElement;
          RX && !RX.contains(XX.contentDOM) && RX.blur()
        }));
        let aX = XX.inputState.mouseSelection;
        if (aX) return aX.start(RX), !1 === aX.dragging
      } else XX.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Wf = zX.ie && zX.ie_version <= 11;
    let Zf = null,
      Jf = 0,
      pf = 0;

    function Bf(XX) {
      if (!Wf) return XX.detail;
      let RX = Zf,
        CX = pf;
      return Zf = XX, pf = Date.now(), Jf = !RX || CX > Date.now() - 400 && Math.abs(RX.clientX - XX.clientX) < 2 && Math.abs(RX.clientY - XX.clientY) < 2 ? (Jf + 1) % 3 : 1
    }

    function Vf(XX, RX, CX, fX) {
      if (!(CX = jf(XX.state, mR, CX))) return;
      let aX = XX.posAtCoords({
          x: RX.clientX,
          y: RX.clientY
        }, !1),
        {
          draggedContent: nX
        } = XX.inputState,
        AX = fX && nX && function(XX, RX) {
          let CX = XX.state.facet(MR);
          return CX.length ? CX[0](RX) : zX.mac ? !RX.altKey : !RX.ctrlKey
        }(XX, RX) ? {
          from: nX.from,
          to: nX.to
        } : null,
        oX = {
          from: aX,
          insert: CX
        },
        iX = XX.state.changes(AX ? [AX, oX] : oX);
      XX.focus(), XX.dispatch({
        changes: iX,
        selection: {
          anchor: iX.mapPos(aX, -1),
          head: iX.mapPos(aX, 1)
        },
        userEvent: AX ? "move.drop" : "input.drop"
      }), XX.inputState.draggedContent = null
    }
    Qf.dragstart = (XX, RX) => {
      let {
        selection: {
          main: CX
        }
      } = XX.state;
      if (RX.target.draggable) {
        let aX = XX.docView.tile.nearest(RX.target);
        if (aX && aX.isWidget()) {
          let XX = aX.posAtStart,
            RX = XX + aX.length;
          (XX >= CX.to || RX <= CX.from) && (CX = fX.o.range(XX, RX))
        }
      }
      let {
        inputState: aX
      } = XX;
      return aX.mouseSelection && (aX.mouseSelection.dragging = !0), aX.draggedContent = CX, RX.dataTransfer && (RX.dataTransfer.setData("Text", jf(XX.state, vR, XX.state.sliceDoc(CX.from, CX.to))), RX.dataTransfer.effectAllowed = "copyMove"), !1
    }, Qf.dragend = XX => (XX.inputState.draggedContent = null, !1), Qf.drop = (XX, RX) => {
      if (!RX.dataTransfer) return !1;
      if (XX.state.readOnly) return !0;
      let CX = RX.dataTransfer.files;
      if (CX && CX.length) {
        let fX = Array(CX.length),
          aX = 0,
          nX = () => {
            ++aX == CX.length && Vf(XX, RX, fX.filter((XX => null != XX)).join(XX.state.lineBreak), !1)
          };
        for (let XX = 0; XX < CX.length; XX++) {
          let RX = new FileReader;
          RX.onerror = nX, RX.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(RX.result) || (fX[XX] = RX.result), nX()
          }, RX.readAsText(CX[XX])
        }
        return !0
      } {
        let CX = RX.dataTransfer.getData("Text");
        if (CX) return Vf(XX, RX, CX, !0), !0
      }
      return !1
    }, Qf.paste = (XX, RX) => {
      if (XX.state.readOnly) return !0;
      XX.observer.flush();
      let CX = uf ? null : RX.clipboardData;
      return CX ? (Sf(XX, CX.getData("text/plain") || CX.getData("text/uri-list")), !0) : (function(XX) {
        let RX = XX.dom.parentNode;
        if (!RX) return;
        let CX = RX.appendChild(document.createElement("textarea"));
        CX.style.cssText = "position: fixed; left: -10000px; top: 10px", CX.focus(), setTimeout((() => {
          XX.focus(), CX.remove(), Sf(XX, CX.value)
        }), 50)
      }(XX), !1)
    };
    let Mf = null;
    Qf.copy = Qf.cut = (XX, RX) => {
      if (!lX(XX.contentDOM, XX.observer.selectionRange)) return !1;
      let {
        text: CX,
        Je: fX,
        linewise: aX
      } = function(XX) {
        let RX = [],
          CX = [],
          fX = !1;
        for (let aX of XX.selection.Je) aX.empty || (RX.push(XX.sliceDoc(aX.from, aX.to)), CX.push(aX));
        if (!RX.length) {
          let aX = -1;
          for (let {
              from: fX
            }
            of XX.selection.Je) {
            let nX = XX.doc.lineAt(fX);
            nX.number > aX && (RX.push(nX.text), CX.push({
              from: nX.from,
              to: Math.min(XX.doc.length, nX.to + 1)
            })), aX = nX.number
          }
          fX = !0
        }
        return {
          text: jf(XX, vR, RX.join(XX.lineBreak)),
          Je: CX,
          linewise: fX
        }
      }(XX.state);
      if (!CX && !aX) return !1;
      Mf = aX ? CX : null, "cut" != RX.type || XX.state.readOnly || XX.dispatch({
        changes: fX,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let nX = uf ? null : RX.clipboardData;
      return nX ? (nX.clearData(), nX.setData("text/plain", CX), !0) : (function(XX, RX) {
        let CX = XX.dom.parentNode;
        if (!CX) return;
        let fX = CX.appendChild(document.createElement("textarea"));
        fX.style.cssText = "position: fixed; left: -10000px; top: 10px", fX.value = RX, fX.focus(), fX.selectionEnd = RX.length, fX.selectionStart = 0, setTimeout((() => {
          fX.remove(), XX.focus()
        }), 50)
      }(XX, CX), !1)
    };
    const Uf = fX.d.define();

    function Ff(XX, RX) {
      let CX = [];
      for (let fX of XX.facet(kR)) {
        let aX = fX(XX, RX);
        aX && CX.push(aX)
      }
      return CX.length ? XX.update({
        effects: CX,
        annotations: Uf.of(!0)
      }) : null
    }

    function xf(XX) {
      setTimeout((() => {
        let RX = XX.hasFocus;
        if (RX != XX.inputState.notifiedFocused) {
          let CX = Ff(XX.state, RX);
          CX ? XX.dispatch(CX) : XX.update([])
        }
      }), 10)
    }
    Tf.focus = XX => {
      XX.inputState.lastFocusTime = Date.now(), XX.scrollDOM.scrollTop || !XX.inputState.lastScrollTop && !XX.inputState.lastScrollLeft || (XX.scrollDOM.scrollTop = XX.inputState.lastScrollTop, XX.scrollDOM.scrollLeft = XX.inputState.lastScrollLeft), xf(XX)
    }, Tf.blur = XX => {
      XX.observer.clearSelectionRange(), xf(XX)
    }, Tf.compositionstart = Tf.compositionupdate = XX => {
      XX.observer.editContext || (null == XX.inputState.compositionFirstChange && (XX.inputState.compositionFirstChange = !0), XX.inputState.composing < 0 && (XX.inputState.composing = 0))
    }, Tf.compositionend = XX => {
      XX.observer.editContext || (XX.inputState.composing = -1, XX.inputState.compositionEndedAt = Date.now(), XX.inputState.compositionPendingKey = !0, XX.inputState.compositionPendingChange = XX.observer.pendingRecords().length > 0, XX.inputState.compositionFirstChange = null, zX.chrome && zX.android ? XX.observer.flushSoon() : XX.inputState.compositionPendingChange ? Promise.resolve().then((() => XX.observer.flush())) : setTimeout((() => {
        XX.inputState.composing < 0 && XX.docView.hasComposition && XX.update([])
      }), 50))
    }, Tf.contextmenu = XX => {
      XX.inputState.lastContextMenu = Date.now()
    }, Qf.beforeinput = (XX, RX) => {
      var CX, fX;
      if ("insertText" != RX.inputType && "insertCompositionText" != RX.inputType || (XX.inputState.insertingText = RX.data, XX.inputState.insertingTextAt = Date.now()), "insertReplacementText" == RX.inputType && XX.observer.editContext) {
        let fX = null === (CX = RX.dataTransfer) || void 0 === CX ? void 0 : CX.getData("text/plain"),
          aX = RX.getTargetRanges();
        if (fX && aX.length) {
          let RX = aX[0],
            CX = XX.posAtDOM(RX.startContainer, RX.startOffset),
            nX = XX.posAtDOM(RX.endContainer, RX.endOffset);
          return nf(XX, {
            from: CX,
            to: nX,
            insert: XX.state.toText(fX)
          }, null), !0
        }
      }
      let aX;
      if (zX.chrome && zX.android && (aX = Pf.find((XX => XX.inputType == RX.inputType))) && (XX.observer.delayAndroidKey(aX.key, aX.keyCode), "Backspace" == aX.key || "Delete" == aX.key)) {
        let RX = (null === (fX = window.visualViewport) || void 0 === fX ? void 0 : fX.height) || 0;
        setTimeout((() => {
          var CX;
          ((null === (CX = window.visualViewport) || void 0 === CX ? void 0 : CX.height) || 0) > RX + 10 && XX.hasFocus && (XX.contentDOM.blur(), XX.focus())
        }), 100)
      }
      return zX.ios && "deleteContentForward" == RX.inputType && XX.observer.flushSoon(), zX.safari && "insertText" == RX.inputType && XX.inputState.composing >= 0 && setTimeout((() => Tf.compositionend(XX, RX)), 20), !1
    };
    const yf = new Set;
    const kf = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let mf = !1;

    function vf() {
      mf = !1
    }
    class Kf {
      constructor(XX) {
        this.lineWrapping = XX, this.doc = fX.N.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(XX, RX) {
        let CX = this.doc.lineAt(RX).number - this.doc.lineAt(XX).number + 1;
        return this.lineWrapping && (CX += Math.max(0, Math.ceil((RX - XX - CX * this.lineLength * .5) / this.lineLength))), this.lineHeight * CX
      }
      heightForLine(XX) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((XX - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(XX) {
        return this.doc = XX, this
      }
      mustRefreshForWrapping(XX) {
        return kf.indexOf(XX) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(XX) {
        let RX = !1;
        for (let CX = 0; CX < XX.length; CX++) {
          let fX = XX[CX];
          fX < 0 ? CX++ : this.heightSamples[Math.floor(10 * fX)] || (RX = !0, this.heightSamples[Math.floor(10 * fX)] = !0)
        }
        return RX
      }
      refresh(XX, RX, CX, fX, aX, nX) {
        let AX = kf.indexOf(XX) > -1,
          oX = Math.abs(RX - this.lineHeight) > .3 || this.lineWrapping != AX || Math.abs(CX - this.charWidth) > .1;
        if (this.lineWrapping = AX, this.lineHeight = RX, this.charWidth = CX, this.textHeight = fX, this.lineLength = aX, oX) {
          this.heightSamples = {};
          for (let XX = 0; XX < nX.length; XX++) {
            let RX = nX[XX];
            RX < 0 ? XX++ : this.heightSamples[Math.floor(10 * RX)] = !0
          }
        }
        return oX
      }
    }
    class qf {
      constructor(XX, RX) {
        this.from = XX, this.heights = RX, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class lf {
      constructor(XX, RX, CX, fX, aX) {
        this.from = XX, this.length = RX, this.top = CX, this.height = fX, this._content = aX
      }
      get type() {
        return "number" == typeof this._content ? MX.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof yX ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(XX) {
        let RX = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(XX._content) ? XX._content : [XX]);
        return new lf(this.from, this.length + XX.length, this.top, this.height + XX.height, RX)
      }
    }
    var Yf = function(XX) {
      return XX[XX.ByPos = 0] = "ByPos", XX[XX.ByHeight = 1] = "ByHeight", XX[XX.ByPosNoHeight = 2] = "ByPosNoHeight", XX
    }(Yf || (Yf = {}));
    const Df = .001;
    class If {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = XX, this.height = RX, this.flags = CX
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(XX) {
        this.flags = (XX ? 2 : 0) | -3 & this.flags
      }
      setHeight(XX) {
        this.height != XX && (Math.abs(this.height - XX) > Df && (mf = !0), this.height = XX)
      }
      replace(XX, RX, CX) {
        return If.of(CX)
      }
      decomposeLeft(XX, RX) {
        RX.push(this)
      }
      decomposeRight(XX, RX) {
        RX.push(this)
      }
      applyChanges(XX, RX, CX, fX) {
        let aX = this,
          nX = CX.doc;
        for (let AX = fX.length - 1; AX >= 0; AX--) {
          let {
            fromA: oX,
            toA: iX,
            fromB: LX,
            toB: cX
          } = fX[AX], dX = aX.lineAt(oX, Yf.ByPosNoHeight, CX.setDoc(RX), 0, 0), hX = dX.to >= iX ? dX : aX.lineAt(iX, Yf.ByPosNoHeight, CX, 0, 0);
          for (cX += hX.to - iX, iX = hX.to; AX > 0 && dX.from <= fX[AX - 1].toA;) oX = fX[AX - 1].fromA, LX = fX[AX - 1].fromB, AX--, oX < dX.from && (dX = aX.lineAt(oX, Yf.ByPosNoHeight, CX, 0, 0));
          LX += dX.from - oX, oX = dX.from;
          let PX = rf.build(CX.setDoc(nX), XX, LX, cX);
          aX = wf(aX, aX.replace(oX, iX, PX))
        }
        return aX.updateHeight(CX, 0)
      }
      static empty() {
        return new Of(0, 0, 0)
      }
      static of (XX) {
        if (1 == XX.length) return XX[0];
        let RX = 0,
          CX = XX.length,
          fX = 0,
          aX = 0;
        for (;;)
          if (RX == CX)
            if (fX > 2 * aX) {
              let aX = XX[RX - 1];
              aX.break ? XX.splice(--RX, 1, aX.left, null, aX.right) : XX.splice(--RX, 1, aX.left, aX.right), CX += 1 + aX.break, fX -= aX.size
            } else {
              if (!(aX > 2 * fX)) break;
              {
                let RX = XX[CX];
                RX.break ? XX.splice(CX, 1, RX.left, null, RX.right) : XX.splice(CX, 1, RX.left, RX.right), CX += 2 + RX.break, aX -= RX.size
              }
            }
        else if (fX < aX) {
          let CX = XX[RX++];
          CX && (fX += CX.size)
        } else {
          let RX = XX[--CX];
          RX && (aX += RX.size)
        }
        let nX = 0;
        return null == XX[RX - 1] ? (nX = 1, RX--) : null == XX[RX] && (nX = 1, CX++), new Ef(If.of(XX.slice(0, RX)), nX, If.of(XX.slice(CX)))
      }
    }

    function wf(XX, RX) {
      return XX == RX ? XX : (XX.constructor != RX.constructor && (mf = !0), RX)
    }
    If.prototype.size = 1;
    const Hf = UX.replace({});
    class sf extends If {
      constructor(XX, RX, CX) {
        super(XX, RX), this.deco = CX, this.spaceAbove = 0
      }
      mainBlock(XX, RX) {
        return new lf(RX, this.length, XX + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(XX, RX, CX, fX) {
        return this.spaceAbove && XX < CX + this.spaceAbove ? new lf(fX, 0, CX, this.spaceAbove, Hf) : this.mainBlock(CX, fX)
      }
      lineAt(XX, RX, CX, fX, aX) {
        let nX = this.mainBlock(fX, aX);
        return this.spaceAbove ? this.blockAt(0, CX, fX, aX).join(nX) : nX
      }
      forEachLine(XX, RX, CX, fX, aX, nX) {
        XX <= aX + this.length && RX >= aX && nX(this.lineAt(0, Yf.ByPos, CX, fX, aX))
      }
      setMeasuredHeight(XX) {
        let RX = XX.heights[XX.index++];
        RX < 0 ? (this.spaceAbove = -RX, RX = XX.heights[XX.index++]) : this.spaceAbove = 0, this.setHeight(RX)
      }
      updateHeight(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 3 ? arguments[3] : void 0;
        return CX && CX.from <= RX && CX.more && this.setMeasuredHeight(CX), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class Of extends sf {
      constructor(XX, RX, CX) {
        super(XX, RX, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = CX
      }
      mainBlock(XX, RX) {
        return new lf(RX, this.length, XX + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(XX, RX, CX) {
        let fX = CX[0];
        return 1 == CX.length && (fX instanceof Of || fX instanceof gf && 4 & fX.flags) && Math.abs(this.length - fX.length) < 10 ? (fX instanceof gf ? fX = new Of(fX.length, this.height, this.spaceAbove) : fX.height = this.height, this.outdated || (fX.outdated = !1), fX) : If.of(CX)
      }
      updateHeight(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = arguments.length > 3 ? arguments[3] : void 0;
        return fX && fX.from <= RX && fX.more ? this.setMeasuredHeight(fX) : (CX || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, XX.heightForLine(this.length - this.collapsed)) + this.breaks * XX.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class gf extends If {
      constructor(XX) {
        super(XX, 0)
      }
      heightMetrics(XX, RX) {
        let CX, fX = XX.doc.lineAt(RX).number,
          aX = XX.doc.lineAt(RX + this.length).number,
          nX = aX - fX + 1,
          AX = 0;
        if (XX.lineWrapping) {
          let RX = Math.min(this.height, XX.lineHeight * nX);
          CX = RX / nX, this.length > nX + 1 && (AX = (this.height - RX) / (this.length - nX - 1))
        } else CX = this.height / nX;
        return {
          firstLine: fX,
          lastLine: aX,
          perLine: CX,
          perChar: AX
        }
      }
      blockAt(XX, RX, CX, fX) {
        let {
          firstLine: aX,
          lastLine: nX,
          perLine: AX,
          perChar: oX
        } = this.heightMetrics(RX, fX);
        if (RX.lineWrapping) {
          let aX = fX + (XX < RX.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (XX - CX) / this.height)) * this.length)),
            nX = RX.doc.lineAt(aX),
            iX = AX + nX.length * oX,
            LX = Math.max(CX, XX - iX / 2);
          return new lf(nX.from, nX.length, LX, iX, 0)
        } {
          let fX = Math.max(0, Math.min(nX - aX, Math.floor((XX - CX) / AX))),
            {
              from: oX,
              length: iX
            } = RX.doc.line(aX + fX);
          return new lf(oX, iX, CX + AX * fX, AX, 0)
        }
      }
      lineAt(XX, RX, CX, fX, aX) {
        if (RX == Yf.ByHeight) return this.blockAt(XX, CX, fX, aX);
        if (RX == Yf.ByPosNoHeight) {
          let {
            from: RX,
            to: fX
          } = CX.doc.lineAt(XX);
          return new lf(RX, fX - RX, 0, 0, 0)
        }
        let {
          firstLine: nX,
          perLine: AX,
          perChar: oX
        } = this.heightMetrics(CX, aX), iX = CX.doc.lineAt(XX), LX = AX + iX.length * oX, cX = iX.number - nX, dX = fX + AX * cX + oX * (iX.from - aX - cX);
        return new lf(iX.from, iX.length, Math.max(fX, Math.min(dX, fX + this.height - LX)), LX, 0)
      }
      forEachLine(XX, RX, CX, fX, aX, nX) {
        XX = Math.max(XX, aX), RX = Math.min(RX, aX + this.length);
        let {
          firstLine: AX,
          perLine: oX,
          perChar: iX
        } = this.heightMetrics(CX, aX);
        for (let LX = XX, cX = fX; LX <= RX;) {
          let RX = CX.doc.lineAt(LX);
          if (LX == XX) {
            let CX = RX.number - AX;
            cX += oX * CX + iX * (XX - aX - CX)
          }
          let fX = oX + iX * RX.length;
          nX(new lf(RX.from, RX.length, cX, fX, 0)), cX += fX, LX = RX.to + 1
        }
      }
      replace(XX, RX, CX) {
        let fX = this.length - RX;
        if (fX > 0) {
          let XX = CX[CX.length - 1];
          XX instanceof gf ? CX[CX.length - 1] = new gf(XX.length + fX) : CX.push(null, new gf(fX - 1))
        }
        if (XX > 0) {
          let RX = CX[0];
          RX instanceof gf ? CX[0] = new gf(XX + RX.length) : CX.unshift(new gf(XX - 1), null)
        }
        return If.of(CX)
      }
      decomposeLeft(XX, RX) {
        RX.push(new gf(XX - 1), null)
      }
      decomposeRight(XX, RX) {
        RX.push(null, new gf(this.length - XX - 1))
      }
      updateHeight(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = arguments.length > 3 ? arguments[3] : void 0,
          aX = RX + this.length;
        if (fX && fX.from <= RX + this.length && fX.more) {
          let CX = [],
            nX = Math.max(RX, fX.from),
            AX = -1;
          for (fX.from > RX && CX.push(new gf(fX.from - RX - 1).updateHeight(XX, RX)); nX <= aX && fX.more;) {
            let RX = XX.doc.lineAt(nX).length;
            CX.length && CX.push(null);
            let aX = fX.heights[fX.index++],
              oX = 0;
            aX < 0 && (oX = -aX, aX = fX.heights[fX.index++]), -1 == AX ? AX = aX : Math.abs(aX - AX) >= Df && (AX = -2);
            let iX = new Of(RX, aX, oX);
            iX.outdated = !1, CX.push(iX), nX += RX + 1
          }
          nX <= aX && CX.push(null, new gf(aX - nX).updateHeight(XX, nX));
          let oX = If.of(CX);
          return (AX < 0 || Math.abs(oX.height - this.height) >= Df || Math.abs(AX - this.heightMetrics(XX, RX).perLine) >= Df) && (mf = !0), wf(this, oX)
        }
        return (CX || this.outdated) && (this.setHeight(XX.heightForGap(RX, RX + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class Ef extends If {
      constructor(XX, RX, CX) {
        super(XX.length + RX + CX.length, XX.height + CX.height, RX | (XX.outdated || CX.outdated ? 2 : 0)), this.left = XX, this.right = CX, this.size = XX.size + CX.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(XX, RX, CX, fX) {
        let aX = CX + this.left.height;
        return XX < aX ? this.left.blockAt(XX, RX, CX, fX) : this.right.blockAt(XX, RX, aX, fX + this.left.length + this.break)
      }
      lineAt(XX, RX, CX, fX, aX) {
        let nX = fX + this.left.height,
          AX = aX + this.left.length + this.break,
          oX = RX == Yf.ByHeight ? XX < nX : XX < AX,
          iX = oX ? this.left.lineAt(XX, RX, CX, fX, aX) : this.right.lineAt(XX, RX, CX, nX, AX);
        if (this.break || (oX ? iX.to < AX : iX.from > AX)) return iX;
        let LX = RX == Yf.ByPosNoHeight ? Yf.ByPosNoHeight : Yf.ByPos;
        return oX ? iX.join(this.right.lineAt(AX, LX, CX, nX, AX)) : this.left.lineAt(AX, LX, CX, fX, aX).join(iX)
      }
      forEachLine(XX, RX, CX, fX, aX, nX) {
        let AX = fX + this.left.height,
          oX = aX + this.left.length + this.break;
        if (this.break) XX < oX && this.left.forEachLine(XX, RX, CX, fX, aX, nX), RX >= oX && this.right.forEachLine(XX, RX, CX, AX, oX, nX);
        else {
          let iX = this.lineAt(oX, Yf.ByPos, CX, fX, aX);
          XX < iX.from && this.left.forEachLine(XX, iX.from - 1, CX, fX, aX, nX), iX.to >= XX && iX.from <= RX && nX(iX), RX > iX.to && this.right.forEachLine(iX.to + 1, RX, CX, AX, oX, nX)
        }
      }
      replace(XX, RX, CX) {
        let fX = this.left.length + this.break;
        if (RX < fX) return this.balanced(this.left.replace(XX, RX, CX), this.right);
        if (XX > this.left.length) return this.balanced(this.left, this.right.replace(XX - fX, RX - fX, CX));
        let aX = [];
        XX > 0 && this.decomposeLeft(XX, aX);
        let nX = aX.length;
        for (let AX of CX) aX.push(AX);
        if (XX > 0 && tf(aX, nX - 1), RX < this.length) {
          let XX = aX.length;
          this.decomposeRight(RX, aX), tf(aX, XX)
        }
        return If.of(aX)
      }
      decomposeLeft(XX, RX) {
        let CX = this.left.length;
        if (XX <= CX) return this.left.decomposeLeft(XX, RX);
        RX.push(this.left), this.break && (CX++, XX >= CX && RX.push(null)), XX > CX && this.right.decomposeLeft(XX - CX, RX)
      }
      decomposeRight(XX, RX) {
        let CX = this.left.length,
          fX = CX + this.break;
        if (XX >= fX) return this.right.decomposeRight(XX - fX, RX);
        XX < CX && this.left.decomposeRight(XX, RX), this.break && XX < fX && RX.push(null), RX.push(this.right)
      }
      balanced(XX, RX) {
        return XX.size > 2 * RX.size || RX.size > 2 * XX.size ? If.of(this.break ? [XX, null, RX] : [XX, RX]) : (this.left = wf(this.left, XX), this.right = wf(this.right, RX), this.setHeight(XX.height + RX.height), this.outdated = XX.outdated || RX.outdated, this.size = XX.size + RX.size, this.length = XX.length + this.break+RX.length, this)
      }
      updateHeight(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: aX,
            right: nX
          } = this,
          AX = RX + aX.length + this.break,
          oX = null;
        return fX && fX.from <= RX + aX.length && fX.more ? oX = aX = aX.updateHeight(XX, RX, CX, fX) : aX.updateHeight(XX, RX, CX), fX && fX.from <= AX + nX.length && fX.more ? oX = nX = nX.updateHeight(XX, AX, CX, fX) : nX.updateHeight(XX, AX, CX), oX ? this.balanced(aX, nX) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function tf(XX, RX) {
      let CX, fX;
      null == XX[RX] && (CX = XX[RX - 1]) instanceof gf && (fX = XX[RX + 1]) instanceof gf && XX.splice(RX - 1, 3, new gf(CX.length + 1 + fX.length))
    }
    class rf {
      constructor(XX, RX) {
        this.pos = XX, this.oracle = RX, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = XX
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(XX, RX) {
        if (this.lineStart > -1) {
          let XX = Math.min(RX, this.lineEnd),
            CX = this.nodes[this.nodes.length - 1];
          CX instanceof Of ? CX.length += XX - this.pos : (XX > this.pos || !this.isCovered) && this.nodes.push(new Of(XX - this.pos, -1, 0)), this.writtenTo = XX, RX > XX && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = RX
      }
      point(XX, RX, CX) {
        if (XX < RX || CX.heightRelevant) {
          let fX = CX.widget ? CX.widget.estimatedHeight : 0,
            aX = CX.widget ? CX.widget.lineBreaks : 0;
          fX < 0 && (fX = this.oracle.lineHeight);
          let nX = RX - XX;
          CX.block ? this.JRX(new sf(nX, fX, CX)) : (nX || aX || fX >= 5) && this.addLineDeco(fX, aX, nX)
        } else RX > XX && this.span(XX, RX);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: XX,
          to: RX
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = XX, this.lineEnd = RX, this.writtenTo < XX && ((this.writtenTo < XX - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, XX - 1)), this.nodes.push(null)), this.pos > XX && this.nodes.push(new Of(this.pos - XX, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(XX, RX) {
        let CX = new gf(RX - XX);
        return this.oracle.doc.lineAt(XX).to == RX && (CX.flags |= 4), CX
      }
      ensureLine() {
        this.enterLine();
        let XX = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (XX instanceof Of) return XX;
        let RX = new Of(0, -1, 0);
        return this.nodes.push(RX), RX
      }
      JRX(XX) {
        this.enterLine();
        let RX = XX.deco;
        RX && RX.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(XX), this.writtenTo = this.pos = this.pos + XX.length, RX && RX.endSide > 0 && (this.covering = XX)
      }
      addLineDeco(XX, RX, CX) {
        let fX = this.ensureLine();
        fX.length += CX, fX.collapsed += CX, fX.widgetHeight = Math.max(fX.widgetHeight, XX), fX.breaks += RX, this.writtenTo = this.pos = this.pos + CX
      }
      finish(XX) {
        let RX = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || RX instanceof Of || this.isCovered ? (this.writtenTo < this.pos || null == RX) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new Of(0, -1, 0));
        let CX = XX;
        for (let fX of this.nodes) fX instanceof Of && fX.updateHeight(this.oracle, CX), CX += fX ? fX.length : 1;
        return this.nodes
      }
      static build(XX, RX, CX, aX) {
        let nX = new rf(CX, XX);
        return fX.D.spans(RX, CX, aX, nX, 0), nX.finish(CX)
      }
    }
    class Xa {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(XX, RX, CX, fX) {
        (XX < RX || CX && CX.heightRelevant || fX && fX.heightRelevant) && mX(XX, RX, this.changes, 5)
      }
    }

    function Ra(XX, RX) {
      let CX = XX.getBoundingClientRect(),
        fX = XX.ownerDocument,
        aX = fX.defaultView || window,
        nX = Math.max(0, CX.left),
        AX = Math.min(aX.innerWidth, CX.right),
        oX = Math.max(0, CX.top),
        iX = Math.min(aX.innerHeight, CX.bottom);
      for (let LX = XX.parentNode; LX && LX != fX.body;)
        if (1 == LX.nodeType) {
          let RX = LX,
            CX = window.getComputedStyle(RX);
          if ((RX.scrollHeight > RX.clientHeight || RX.scrollWidth > RX.clientWidth) && "visible" != CX.overflow) {
            let CX = RX.getBoundingClientRect();
            nX = Math.max(nX, CX.left), AX = Math.min(AX, CX.right), oX = Math.max(oX, CX.top), iX = Math.min(LX == XX.parentNode ? aX.innerHeight : iX, CX.bottom)
          }
          LX = "absolute" == CX.position || "fixed" == CX.position ? RX.offsetParent : RX.parentNode
        } else {
          if (11 != LX.nodeType) break;
          LX = LX.host
        } return {
        left: nX - CX.left,
        right: Math.max(nX, AX) - CX.left,
        top: oX - (CX.top + RX),
        bottom: Math.max(oX, iX) - (CX.top + RX)
      }
    }

    function Ca(XX, RX) {
      let CX = XX.getBoundingClientRect();
      return {
        left: 0,
        right: CX.right - CX.left,
        top: RX,
        bottom: CX.bottom - (CX.top + RX)
      }
    }
    class fa {
      constructor(XX, RX, CX, fX) {
        this.from = XX, this.to = RX, this.size = CX, this.displaySize = fX
      }
      static same(XX, RX) {
        if (XX.length != RX.length) return !1;
        for (let CX = 0; CX < XX.length; CX++) {
          let fX = XX[CX],
            aX = RX[CX];
          if (fX.from != aX.from || fX.to != aX.to || fX.size != aX.size) return !1
        }
        return !0
      }
      draw(XX, RX) {
        return UX.replace({
          widget: new aa(this.displaySize * (RX ? XX.scaleY : XX.scaleX), RX)
        }).range(this.from, this.to)
      }
    }
    class aa extends VX {
      constructor(XX, RX) {
        super(), this.size = XX, this.vertical = RX
      }
      eq(XX) {
        return XX.size == this.size && XX.vertical == this.vertical
      }
      toDOM() {
        let XX = document.createElement("div");
        return this.vertical ? XX.style.height = this.size + "px" : (XX.style.width = this.size + "px", XX.style.height = "2px", XX.style.display = "inline-block"), XX
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class na {
      constructor(XX, RX) {
        this.view = XX, this.state = RX, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = La, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = LR.LTR, this.RXX = [], this.mustEnforceCursorAssoc = !1;
        let CX = RX.facet(rR).some((XX => "function" != typeof XX && "cm-lineWrapping" == XX.class));
        this.heightOracle = new Kf(CX), this.stateDeco = ca(RX), this.heightMap = If.empty().applyChanges(this.stateDeco, fX.N.empty, this.heightOracle.setDoc(RX.doc), [new LC(0, 0, 0, RX.doc.length)]);
        for (let fX = 0; fX < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); fX++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = UX.set(this.lineGaps.map((XX => XX.draw(this, !1)))), this.scrollParent = XX.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let XX = [this.viewport],
          {
            main: RX
          } = this.state.selection;
        for (let CX = 0; CX <= 1; CX++) {
          let fX = CX ? RX.head : RX.anchor;
          if (!XX.some((XX => {
              let {
                from: RX,
                to: CX
              } = XX;
              return fX >= RX && fX <= CX
            }))) {
            let {
              from: RX,
              to: CX
            } = this.lineBlockAt(fX);
            XX.push(new Aa(RX, CX))
          }
        }
        return this.viewports = XX.sort(((XX, RX) => XX.from - RX.from)), this.updateScaler()
      }
      updateScaler() {
        let XX = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? La : new da(this.heightOracle, this.heightMap, this.viewports), XX.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (XX => {
          this.viewportLines.push(ha(XX, this.scaler))
        }))
      }
      update(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = XX.state;
        let CX = this.stateDeco;
        this.stateDeco = ca(this.state);
        let aX = XX.changedRanges,
          nX = LC.extendWithRanges(aX, function(XX, RX, CX) {
            let aX = new Xa;
            return fX.D.compare(XX, RX, CX, aX, 0), aX.changes
          }(CX, this.stateDeco, XX ? XX.changes : fX.ChangeSet.empty(this.state.doc.length))),
          AX = this.heightMap.height,
          oX = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        vf(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, XX.startState.doc, this.heightOracle.setDoc(this.state.doc), nX), (this.heightMap.height != AX || mf) && (XX.flags |= 2), oX ? (this.scrollAnchorPos = XX.changes.mapPos(oX.from, -1), this.scrollAnchorHeight = oX.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = AX);
        let iX = nX.length ? this.mapViewport(this.viewport, XX.changes) : this.viewport;
        (RX && (RX.range.head < iX.from || RX.range.head > iX.to) || !this.viewportIsAppropriate(iX)) && (iX = this.getViewport(0, RX));
        let LX = iX.from != this.viewport.from || iX.to != this.viewport.to;
        this.viewport = iX, XX.flags |= this.updateForViewport(), (LX || !XX.changes.empty || 2 & XX.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, XX.changes))), XX.flags |= this.computeVisibleRanges(XX.changes), RX && (this.scrollTarget = RX), !this.mustEnforceCursorAssoc && (XX.selectionSet || XX.focusChanged) && XX.view.lineWrapping && XX.state.selection.main.empty && XX.state.selection.main.assoc && !XX.state.facet(qR) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: XX
        } = this, RX = XX.contentDOM, CX = window.getComputedStyle(RX), aX = this.heightOracle, nX = CX.whiteSpace;
        this.defaultTextDirection = "rtl" == CX.direction ? LR.RTL : LR.LTR;
        let AX = this.heightOracle.mustRefreshForWrapping(nX) || "refresh" === this.mustMeasureContent,
          oX = RX.getBoundingClientRect(),
          iX = AX || this.mustMeasureContent || this.contentDOMHeight != oX.height;
        this.contentDOMHeight = oX.height, this.mustMeasureContent = !1;
        let LX = 0,
          cX = 0;
        if (oX.width && oX.height) {
          let {
            scaleX: XX,
            scaleY: CX
          } = EX(RX, oX);
          (XX > .005 && Math.abs(this.scaleX - XX) > .005 || CX > .005 && Math.abs(this.scaleY - CX) > .005) && (this.scaleX = XX, this.scaleY = CX, LX |= 16, AX = iX = !0)
        }
        let dX = (parseInt(CX.paddingTop) || 0) * this.scaleY,
          hX = (parseInt(CX.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == dX && this.paddingBottom == hX || (this.paddingTop = dX, this.paddingBottom = hX, LX |= 18), this.editorWidth != XX.scrollDOM.clientWidth && (aX.lineWrapping && (iX = !0), this.editorWidth = XX.scrollDOM.clientWidth, LX |= 16);
        let PX = tX(this.view.contentDOM, !1).y;
        PX != this.scrollParent && (this.scrollParent = PX, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let GX = this.getScrollOffset();
        this.scrollOffset != GX && (this.scrollAnchorHeight = -1, this.scrollOffset = GX), this.scrolledToBottom = nR(this.scrollParent || XX.win);
        let NX = (this.printing ? Ca : Ra)(RX, this.paddingTop),
          eX = NX.top - this.pixelViewport.top,
          bX = NX.bottom - this.pixelViewport.bottom;
        this.pixelViewport = NX;
        let QX = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (QX != this.inView && (this.inView = QX, QX && (iX = !0)), !this.inView && !this.scrollTarget && ! function(XX) {
            let RX = XX.getBoundingClientRect(),
              CX = XX.ownerDocument.defaultView || window;
            return RX.left < CX.innerWidth && RX.right > 0 && RX.top < CX.innerHeight && RX.bottom > 0
          }(XX.dom)) return 0;
        let TX = oX.width;
        if (this.contentDOMWidth == TX && this.editorHeight == XX.scrollDOM.clientHeight || (this.contentDOMWidth = oX.width, this.editorHeight = XX.scrollDOM.clientHeight, LX |= 16), iX) {
          let RX = XX.docView.measureVisibleLineHeights(this.viewport);
          if (aX.mustRefreshForHeights(RX) && (AX = !0), AX || aX.lineWrapping && Math.abs(TX - this.contentDOMWidth) > aX.charWidth) {
            let {
              lineHeight: CX,
              charWidth: fX,
              textHeight: oX
            } = XX.docView.measureTextSize();
            AX = CX > 0 && aX.refresh(nX, CX, fX, oX, Math.max(5, TX / fX), RX), AX && (XX.docView.minWidth = 0, LX |= 16)
          }
          eX > 0 && bX > 0 ? cX = Math.max(eX, bX) : eX < 0 && bX < 0 && (cX = Math.min(eX, bX)), vf();
          for (let CX of this.viewports) {
            let nX = CX.from == this.viewport.from ? RX : XX.docView.measureVisibleLineHeights(CX);
            this.heightMap = (AX ? If.empty().applyChanges(this.stateDeco, fX.N.empty, this.heightOracle, [new LC(0, 0, 0, XX.state.doc.length)]) : this.heightMap).updateHeight(aX, 0, AX, new qf(CX.from, nX))
          }
          mf && (LX |= 2)
        }
        let uX = !this.viewportIsAppropriate(this.viewport, cX) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return uX && (2 & LX && (LX |= this.updateScaler()), this.viewport = this.getViewport(cX, this.scrollTarget), LX |= this.updateForViewport()), (2 & LX || uX) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(AX ? [] : this.lineGaps, XX)), LX |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, XX.docView.enforceCursorAssoc()), LX
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(XX, RX) {
        let CX = .5 - Math.max(-.5, Math.min(.5, XX / 1e3 / 2)),
          fX = this.heightMap,
          aX = this.heightOracle,
          {
            visibleTop: nX,
            visibleBottom: AX
          } = this,
          oX = new Aa(fX.lineAt(nX - 1e3 * CX, Yf.ByHeight, aX, 0, 0).from, fX.lineAt(AX + 1e3 * (1 - CX), Yf.ByHeight, aX, 0, 0).to);
        if (RX) {
          let {
            head: XX
          } = RX.range;
          if (XX < oX.from || XX > oX.to) {
            let CX, nX = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              AX = fX.lineAt(XX, Yf.ByPos, aX, 0, 0);
            CX = "center" == RX.y ? (AX.top + AX.bottom) / 2 - nX / 2 : "start" == RX.y || "nearest" == RX.y && XX < oX.from ? AX.top : AX.bottom - nX, oX = new Aa(fX.lineAt(CX - 500, Yf.ByHeight, aX, 0, 0).from, fX.lineAt(CX + nX + 500, Yf.ByHeight, aX, 0, 0).to)
          }
        }
        return oX
      }
      mapViewport(XX, RX) {
        let CX = RX.mapPos(XX.from, -1),
          fX = RX.mapPos(XX.to, 1);
        return new Aa(this.heightMap.lineAt(CX, Yf.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(fX, Yf.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(XX) {
        let {
          from: RX,
          to: CX
        } = XX, fX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: aX
        } = this.heightMap.lineAt(RX, Yf.ByPos, this.heightOracle, 0, 0), {
          bottom: nX
        } = this.heightMap.lineAt(CX, Yf.ByPos, this.heightOracle, 0, 0), {
          visibleTop: AX,
          visibleBottom: oX
        } = this;
        return (0 == RX || aX <= AX - Math.max(10, Math.min(-fX, 250))) && (CX == this.state.doc.length || nX >= oX + Math.max(10, Math.min(fX, 250))) && aX > AX - 2e3 && nX < oX + 2e3
      }
      mapLineGaps(XX, RX) {
        if (!XX.length || RX.empty) return XX;
        let CX = [];
        for (let fX of XX) RX.touchesRange(fX.from, fX.to) || CX.push(new fa(RX.mapPos(fX.from), RX.mapPos(fX.to), fX.size, fX.displaySize));
        return CX
      }
      ensureLineGaps(XX, RX) {
        let CX = this.heightOracle.lineWrapping,
          aX = CX ? 1e4 : 2e3,
          nX = aX >> 1,
          AX = aX << 1;
        if (this.defaultTextDirection != LR.LTR && !CX) return [];
        let oX = [],
          iX = (aX, AX, LX, cX) => {
            if (AX - aX < nX) return;
            let dX = this.state.selection.main,
              hX = [dX.from];
            dX.empty || hX.push(dX.to);
            for (let XX of hX)
              if (XX > aX && XX < AX) return iX(aX, XX - 10, LX, cX), void iX(XX + 10, AX, LX, cX);
            let PX = function(XX, RX) {
              for (let CX of XX)
                if (RX(CX)) return CX;
              return
            }(XX, (XX => XX.from >= LX.from && XX.to <= LX.to && Math.abs(XX.from - aX) < nX && Math.abs(XX.to - AX) < nX && !hX.some((RX => XX.from < RX && XX.to > RX))));
            if (!PX) {
              if (AX < LX.to && RX && CX && RX.RXX.some((XX => XX.from <= AX && XX.to >= AX))) {
                let XX = RX.moveToLineBoundary(fX.o.cursor(AX), !1, !0).head;
                XX > aX && (AX = XX)
              }
              let XX = this.gapSize(LX, aX, AX, cX);
              PX = new fa(aX, AX, XX, CX || XX < 2e6 ? XX : 2e6)
            }
            oX.push(PX)
          },
          LX = RX => {
            if (RX.length < AX || RX.type != MX.Text) return;
            let nX = function(XX, RX, CX) {
              let aX = [],
                nX = XX,
                AX = 0;
              fX.D.spans(CX, XX, RX, {
                span() {},
                point(XX, RX) {
                  XX > nX && (aX.push({
                    from: nX,
                    to: XX
                  }), AX += XX - nX), nX = RX
                }
              }, 20), nX < RX && (aX.push({
                from: nX,
                to: RX
              }), AX += RX - nX);
              return {
                total: AX,
                Je: aX
              }
            }(RX.from, RX.to, this.stateDeco);
            if (nX.total < AX) return;
            let oX, LX, cX = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (CX) {
              let XX, CX, fX = aX / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != cX) {
                let aX = ia(nX, cX),
                  AX = ((this.visibleBottom - this.visibleTop) / 2 + fX) / RX.height;
                XX = aX - AX, CX = aX + AX
              } else XX = (this.visibleTop - RX.top - fX) / RX.height, CX = (this.visibleBottom - RX.top + fX) / RX.height;
              oX = oa(nX, XX), LX = oa(nX, CX)
            } else {
              let CX = nX.total * this.heightOracle.charWidth,
                fX = aX * this.heightOracle.charWidth,
                AX = 0;
              if (CX > 2e6)
                for (let aX of XX) aX.from >= RX.from && aX.from < RX.to && aX.size != aX.displaySize && aX.from * this.heightOracle.charWidth + AX < this.pixelViewport.left && (AX = aX.size - aX.displaySize);
              let iX, dX, hX = this.pixelViewport.left + AX,
                PX = this.pixelViewport.right + AX;
              if (null != cX) {
                let XX = ia(nX, cX),
                  RX = ((PX - hX) / 2 + fX) / CX;
                iX = XX - RX, dX = XX + RX
              } else iX = (hX - fX) / CX, dX = (PX + fX) / CX;
              oX = oa(nX, iX), LX = oa(nX, dX)
            }
            oX > RX.from && iX(RX.from, oX, RX, nX), LX < RX.to && iX(LX, RX.to, RX, nX)
          };
        for (let fX of this.viewportLines) Array.isArray(fX.type) ? fX.type.forEach(LX) : LX(fX);
        return oX
      }
      gapSize(XX, RX, CX, fX) {
        let aX = ia(fX, CX) - ia(fX, RX);
        return this.heightOracle.lineWrapping ? XX.height * aX : fX.total * this.heightOracle.charWidth * aX
      }
      updateLineGaps(XX) {
        fa.same(XX, this.lineGaps) || (this.lineGaps = XX, this.lineGapDeco = UX.set(XX.map((XX => XX.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(XX) {
        let RX = this.stateDeco;
        this.lineGaps.length && (RX = RX.concat(this.lineGapDeco));
        let CX = [];
        fX.D.spans(RX, this.viewport.from, this.viewport.to, {
          span(XX, RX) {
            CX.push({
              from: XX,
              to: RX
            })
          },
          point() {}
        }, 20);
        let aX = 0;
        if (CX.length != this.RXX.length) aX = 12;
        else
          for (let fX = 0; fX < CX.length && !(8 & aX); fX++) {
            let RX = this.RXX[fX],
              nX = CX[fX];
            RX.from == nX.from && RX.to == nX.to || (aX |= 4, XX && XX.mapPos(RX.from, -1) == nX.from && XX.mapPos(RX.to, 1) == nX.to || (aX |= 8))
          }
        return this.RXX = CX, aX
      }
      lineBlockAt(XX) {
        return XX >= this.viewport.from && XX <= this.viewport.to && this.viewportLines.find((RX => RX.from <= XX && RX.to >= XX)) || ha(this.heightMap.lineAt(XX, Yf.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(XX) {
        return XX >= this.viewportLines[0].top && XX <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((RX => RX.top <= XX && RX.bottom >= XX)) || ha(this.heightMap.lineAt(this.scaler.fromDOM(XX), Yf.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(XX) {
        let RX = this.lineBlockAtHeight(XX + 8);
        return RX.from >= this.viewport.from || this.viewportLines[0].top - XX > 200 ? RX : this.viewportLines[0]
      }
      elementAtHeight(XX) {
        return ha(this.heightMap.blockAt(this.scaler.fromDOM(XX), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class Aa {
      constructor(XX, RX) {
        this.from = XX, this.to = RX
      }
    }

    function oa(XX, RX) {
      let {
        total: CX,
        Je: fX
      } = XX;
      if (RX <= 0) return fX[0].from;
      if (RX >= 1) return fX[fX.length - 1].to;
      let aX = Math.floor(CX * RX);
      for (let nX = 0;; nX++) {
        let {
          from: XX,
          to: RX
        } = fX[nX], CX = RX - XX;
        if (aX <= CX) return XX + aX;
        aX -= CX
      }
    }

    function ia(XX, RX) {
      let CX = 0;
      for (let {
          from: fX,
          to: aX
        }
        of XX.Je) {
        if (RX <= aX) {
          CX += RX - fX;
          break
        }
        CX += aX - fX
      }
      return CX / XX.total
    }
    const La = {
      toDOM: XX => XX,
      fromDOM: XX => XX,
      scale: 1,
      eq(XX) {
        return XX == this
      }
    };

    function ca(XX) {
      let RX = XX.facet(XC).filter((XX => "function" != typeof XX)),
        CX = XX.facet(CC).filter((XX => "function" != typeof XX));
      return CX.length && RX.push(fX.D.join(CX)), RX
    }
    class da {
      constructor(XX, RX, CX) {
        let fX = 0,
          aX = 0,
          nX = 0;
        this.viewports = CX.map((CX => {
          let {
            from: aX,
            to: nX
          } = CX, AX = RX.lineAt(aX, Yf.ByPos, XX, 0, 0).top, oX = RX.lineAt(nX, Yf.ByPos, XX, 0, 0).bottom;
          return fX += oX - AX, {
            from: aX,
            to: nX,
            top: AX,
            bottom: oX,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - fX) / (RX.height - fX);
        for (let AX of this.viewports) AX.domTop = nX + (AX.top - aX) * this.scale, nX = AX.domBottom = AX.domTop + (AX.bottom - AX.top), aX = AX.bottom
      }
      toDOM(XX) {
        for (let RX = 0, CX = 0, fX = 0;; RX++) {
          let aX = RX < this.viewports.length ? this.viewports[RX] : null;
          if (!aX || XX < aX.top) return fX + (XX - CX) * this.scale;
          if (XX <= aX.bottom) return aX.domTop + (XX - aX.top);
          CX = aX.bottom, fX = aX.domBottom
        }
      }
      fromDOM(XX) {
        for (let RX = 0, CX = 0, fX = 0;; RX++) {
          let aX = RX < this.viewports.length ? this.viewports[RX] : null;
          if (!aX || XX < aX.domTop) return CX + (XX - fX) / this.scale;
          if (XX <= aX.domBottom) return aX.top + (XX - aX.domTop);
          CX = aX.bottom, fX = aX.domBottom
        }
      }
      eq(XX) {
        return XX instanceof da && (this.scale == XX.scale && this.viewports.length == XX.viewports.length && this.viewports.every(((RX, CX) => RX.from == XX.viewports[CX].from && RX.to == XX.viewports[CX].to)))
      }
    }

    function ha(XX, RX) {
      if (1 == RX.scale) return XX;
      let CX = RX.toDOM(XX.top),
        fX = RX.toDOM(XX.bottom);
      return new lf(XX.from, XX.length, CX, fX - CX, Array.isArray(XX._content) ? XX._content.map((XX => ha(XX, RX))) : XX._content)
    }
    const Pa = fX.u.define({
        combine: XX => XX.join(" ")
      }),
      Ga = fX.u.define({
        combine: XX => XX.indexOf(!0) > -1
      }),
      Na = aX.c.newName(),
      ea = aX.c.newName(),
      ba = aX.c.newName(),
      Qa = {
        "&light": "." + ea,
        "&dark": "." + ba
      };

    function Ta(XX, RX, CX) {
      return new aX.c(RX, {
        finish: RX => /&/.test(RX) ? RX.replace(/&\w*/, (RX => {
          if ("&" == RX) return XX;
          if (!CX || !CX[RX]) throw new RangeError(`Unsupported selector: ${RX}`);
          return CX[RX]
        })) : XX + " " + RX
      })
    }
    const ua = Ta("." + Na, {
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
      }, Qa),
      ja = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      Sa = zX.ie && zX.ie_version <= 11;
    class za {
      constructor(XX) {
        this.view = XX, this.active = !1, this.editContext = null, this.selectionRange = new rX, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = XX.contentDOM, this.observer = new MutationObserver((RX => {
          for (let XX of RX) this.queue.push(XX);
          (zX.ie && zX.ie_version <= 11 || zX.ios && XX.composing) && RX.some((XX => "childList" == XX.type && XX.removedNodes.length || "characterData" == XX.type && XX.oldValue.length > XX.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !zX.android || !1 === XX.constructor.EDIT_CONTEXT || zX.chrome && zX.chrome_version < 126 || (this.editContext = new Ja(XX), XX.state.facet(HR) && (XX.contentDOM.editContext = this.editContext.editContext)), Sa && (this.onCharData = XX => {
          this.queue.push({
            target: XX.target,
            type: "characterData",
            oldValue: XX.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.kS = this.kS.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var XX;
          (null === (XX = this.view.docView) || void 0 === XX ? void 0 : XX.lastUpdate) < Date.now() - 75 && this.kS()
        })), this.resizeScroll.observe(XX.scrollDOM)), this.addWindowListeners(this.win = XX.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((XX => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), XX.length > 0 && XX[XX.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((XX => {
          XX.length > 0 && XX[XX.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(XX) {
        this.view.inputState.runHandlers("scroll", XX), this.intersecting && this.view.measure()
      }
      onScroll(XX) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(XX)
      }
      kS() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(XX) {
        ("change" != XX.type && XX.type || XX.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(XX) {
        if (this.gapIntersection && (XX.length != this.gaps.length || this.gaps.some(((RX, CX) => RX != XX[CX])))) {
          this.gapIntersection.disconnect();
          for (let RX of XX) this.gapIntersection.observe(RX);
          this.gaps = XX
        }
      }
      onSelectionChange(XX) {
        let RX = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: CX
        } = this, fX = this.selectionRange;
        if (CX.state.facet(HR) ? CX.root.activeElement != this.dom : !lX(this.dom, fX)) return;
        let aX = fX.anchorNode && CX.docView.tile.nearest(fX.anchorNode);
        aX && aX.isWidget() && aX.widget.ignoreEvent(XX) ? RX || (this.selectionChanged = !1) : (zX.ie && zX.ie_version <= 11 || zX.android && zX.chrome) && !CX.state.selection.main.empty && fX.focusNode && DX(fX.focusNode, fX.focusOffset, fX.anchorNode, fX.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: XX
        } = this, RX = KX(XX.root);
        if (!RX) return !1;
        let CX = zX.safari && 11 == XX.root.nodeType && XX.root.activeElement == this.dom && function(XX, RX) {
          if (RX.getComposedRanges) {
            let CX = RX.getComposedRanges(XX.root)[0];
            if (CX) return Za(XX, CX)
          }
          let CX = null;

          function fX(XX) {
            XX.preventDefault(), XX.stopImmediatePropagation(), CX = XX.getTargetRanges()[0]
          }
          return XX.contentDOM.addEventListener("beforeinput", fX, !0), XX.dom.ownerDocument.execCommand("indent"), XX.contentDOM.removeEventListener("beforeinput", fX, !0), CX ? Za(XX, CX) : null
        }(this.view, RX) || RX;
        if (!CX || this.selectionRange.eq(CX)) return !1;
        let fX = lX(this.dom, CX);
        return fX && !this.selectionChanged && XX.inputState.lastFocusTime > Date.now() - 200 && XX.inputState.lastTouchTime < Date.now() - 300 && function(XX, RX) {
          let CX = RX.focusNode,
            fX = RX.focusOffset;
          if (!CX || RX.anchorNode != CX || RX.anchorOffset != fX) return !1;
          for (fX = Math.min(fX, sX(CX));;)
            if (fX) {
              if (1 != CX.nodeType) return !1;
              let XX = CX.childNodes[fX - 1];
              "false" == XX.contentEditable ? fX-- : (CX = XX, fX = sX(CX))
            } else {
              if (CX == XX) return !0;
              fX = IX(CX), CX = CX.parentNode
            }
        }(this.dom, CX) ? (this.view.inputState.lastFocusTime = 0, XX.docView.updateSelection(), !1) : (this.selectionRange.setRange(CX), fX && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(XX, RX) {
        this.selectionRange.set(XX.node, XX.offset, RX.node, RX.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let XX = 0,
          RX = null;
        for (let CX = this.dom; CX;)
          if (1 == CX.nodeType) !RX && XX < this.scrollTargets.length && this.scrollTargets[XX] == CX ? XX++ : RX || (RX = this.scrollTargets.slice(0, XX)), RX && RX.push(CX), CX = CX.assignedSlot || CX.parentNode;
          else {
            if (11 != CX.nodeType) break;
            CX = CX.host
          } if (XX < this.scrollTargets.length && !RX && (RX = this.scrollTargets.slice(0, XX)), RX) {
          for (let XX of this.scrollTargets) XX.removeEventListener("scroll", this.onScroll);
          for (let XX of this.scrollTargets = RX) XX.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(XX) {
        if (!this.active) return XX();
        try {
          return this.stop(), XX()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, ja), Sa && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), Sa && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(XX, RX) {
        var CX;
        if (!this.delayedAndroidKey) {
          let XX = () => {
            let XX = this.delayedAndroidKey;
            if (XX) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = XX.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && XX.force && aR(this.dom, XX.key, XX.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(XX)
        }
        this.delayedAndroidKey && "Enter" != XX || (this.delayedAndroidKey = {
          key: XX,
          keyCode: RX,
          force: this.lastChange < Date.now() - 50 || !!(null === (CX = this.delayedAndroidKey) || void 0 === CX ? void 0 : CX.force)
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
        for (let XX of this.observer.takeRecords()) this.queue.push(XX);
        return this.queue
      }
      processRecords() {
        let XX = this.pendingRecords();
        XX.length && (this.queue = []);
        let RX = -1,
          CX = -1,
          fX = !1;
        for (let aX of XX) {
          let XX = this.readMutation(aX);
          XX && (XX.typeOver && (fX = !0), -1 == RX ? ({
            from: RX,
            to: CX
          } = XX) : (RX = Math.min(XX.from, RX), CX = Math.max(XX.to, CX)))
        }
        return {
          from: RX,
          to: CX,
          typeOver: fX
        }
      }
      readChange() {
        let {
          from: XX,
          to: RX,
          typeOver: CX
        } = this.processRecords(), fX = this.selectionChanged && lX(this.dom, this.selectionRange);
        if (XX < 0 && !fX) return null;
        XX > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let aX = new Cf(this.view, XX, RX, CX);
        return this.view.docView.domChanged = {
          newSel: aX.newSel ? aX.newSel.main : null
        }, aX
      }
      flush() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        XX && this.readSelectionRange();
        let RX = this.readChange();
        if (!RX) return this.view.requestMeasure(), !1;
        let CX = this.view.state,
          fX = af(this.view, RX);
        return this.view.state == CX && (RX.domChanged || RX.newSel && !of(this.view.state.selection, RX.newSel.main)) && this.view.update([]), fX
      }
      readMutation(XX) {
        let RX = this.view.docView.tile.nearest(XX.target);
        if (!RX || RX.isWidget()) return null;
        if (RX.markDirty("attributes" == XX.type), "childList" == XX.type) {
          let CX = Wa(RX, XX.previousSibling || XX.target.previousSibling, -1),
            fX = Wa(RX, XX.nextSibling || XX.target.nextSibling, 1);
          return {
            from: CX ? RX.posAfter(CX) : RX.posAtStart,
            to: fX ? RX.posBefore(fX) : RX.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == XX.type ? {
          from: RX.posAtStart,
          to: RX.posAtEnd,
          typeOver: XX.target.nodeValue == XX.oldValue
        } : null
      }
      setWindow(XX) {
        XX != this.win && (this.removeWindowListeners(this.win), this.win = XX, this.addWindowListeners(this.win))
      }
      addWindowListeners(XX) {
        XX.addEventListener("resize", this.kS), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : XX.addEventListener("beforeprint", this.onPrint), XX.addEventListener("scroll", this.onScroll), XX.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(XX) {
        XX.removeEventListener("scroll", this.onScroll), XX.removeEventListener("resize", this.kS), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : XX.removeEventListener("beforeprint", this.onPrint), XX.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(XX) {
        this.editContext && (this.editContext.update(XX), XX.startState.facet(HR) != XX.state.facet(HR) && (XX.view.contentDOM.editContext = XX.state.facet(HR) ? this.editContext.editContext : null))
      }
      destroy() {
        var XX, RX, CX;
        this.stop(), null === (XX = this.intersection) || void 0 === XX || XX.disconnect(), null === (RX = this.gapIntersection) || void 0 === RX || RX.disconnect(), null === (CX = this.resizeScroll) || void 0 === CX || CX.disconnect();
        for (let fX of this.scrollTargets) fX.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function Wa(XX, RX, CX) {
      for (; RX;) {
        let fX = hC.get(RX);
        if (fX && fX.parent == XX) return fX;
        let aX = RX.parentNode;
        RX = aX != XX.dom ? aX : CX > 0 ? RX.nextSibling : RX.previousSibling
      }
      return null
    }

    function Za(XX, RX) {
      let CX = RX.startContainer,
        fX = RX.startOffset,
        aX = RX.endContainer,
        nX = RX.endOffset,
        AX = XX.docView.domAtPos(XX.state.selection.main.anchor, 1);
      return DX(AX.node, AX.offset, aX, nX) && ([CX, fX, aX, nX] = [aX, nX, CX, fX]), {
        anchorNode: CX,
        anchorOffset: fX,
        focusNode: aX,
        focusOffset: nX
      }
    }
    class Ja {
      constructor(XX) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(XX.state);
        let RX = this.editContext = new window.EditContext({
          text: XX.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, XX.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(XX.state.selection.main.head)
        });
        this.handlers.textupdate = CX => {
          let aX = XX.state.selection.main,
            {
              anchor: nX,
              head: AX
            } = aX,
            oX = this.toEditorPos(CX.updateRangeStart),
            iX = this.toEditorPos(CX.updateRangeEnd);
          XX.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: CX.updateRangeStart,
            editorBase: oX,
            drifted: !1
          });
          let LX = iX - oX > CX.text.length;
          oX == this.from && nX < this.from ? oX = nX : iX == this.to && nX > this.to && (iX = nX);
          let cX = Af(XX.state.sliceDoc(oX, iX), CX.text, (LX ? aX.from : aX.to) - oX, LX ? "end" : null);
          if (!cX) {
            let RX = fX.o.single(this.toEditorPos(CX.selectionStart), this.toEditorPos(CX.selectionEnd));
            return void(of(RX, aX) || XX.dispatch({
              selection: RX,
              userEvent: "select"
            }))
          }
          let dX = {
            from: cX.from + oX,
            to: cX.toA + oX,
            insert: fX.N.of(CX.text.slice(cX.from, cX.toB).split("\n"))
          };
          if ((zX.mac || zX.android) && dX.from == AX - 1 && /^\. ?$/.test(CX.text) && "off" == XX.contentDOM.getAttribute("autocorrect") && (dX = {
              from: oX,
              to: iX,
              insert: fX.N.of([CX.text.replace(".", " ")])
            }), this.pendingContextChange = dX, !XX.state.readOnly) {
            let RX = this.to - this.from + (dX.to - dX.from + dX.insert.length);
            nf(XX, dX, fX.o.single(this.toEditorPos(CX.selectionStart, RX), this.toEditorPos(CX.selectionEnd, RX)))
          }
          this.pendingContextChange && (this.revertPending(XX.state), this.setSelection(XX.state)), dX.from < dX.to && !dX.insert.length && XX.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(RX.text.slice(Math.max(0, CX.updateRangeStart - 1), Math.min(RX.text.length, CX.updateRangeStart + 1))) && this.handlers.compositionend(CX)
        }, this.handlers.characterboundsupdate = CX => {
          let fX = [],
            aX = null;
          for (let RX = this.toEditorPos(CX.rangeStart), nX = this.toEditorPos(CX.rangeEnd); RX < nX; RX++) {
            let CX = XX.coordsForChar(RX);
            aX = CX && new DOMRect(CX.left, CX.top, CX.right - CX.left, CX.bottom - CX.top) || aX || new DOMRect, fX.push(aX)
          }
          RX.updateCharacterBounds(CX.rangeStart, fX)
        }, this.handlers.textformatupdate = RX => {
          let CX = [];
          for (let XX of RX.getTextFormats()) {
            let RX = XX.underlineStyle,
              fX = XX.underlineThickness;
            if (!/none/i.test(RX) && !/none/i.test(fX)) {
              let aX = this.toEditorPos(XX.rangeStart),
                nX = this.toEditorPos(XX.rangeEnd);
              if (aX < nX) {
                let XX = `text-decoration: underline ${/^[a-z]/.test(RX)?RX+" ":"Dashed"==RX?"dashed ":"Squiggle"==RX?"wavy ":""}${/thin/i.test(fX)?1:2}px`;
                CX.push(UX.mark({
                  attributes: {
                    style: XX
                  }
                }).range(aX, nX))
              }
            }
          }
          XX.dispatch({
            effects: IR.of(UX.set(CX))
          })
        }, this.handlers.compositionstart = () => {
          XX.inputState.composing < 0 && (XX.inputState.composing = 0, XX.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (XX.inputState.composing = -1, XX.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: RX
            } = this.composing;
            this.composing = null, RX && this.reset(XX.state)
          }
        };
        for (let CX in this.handlers) RX.addEventListener(CX, this.handlers[CX]);
        this.measureReq = {
          read: XX => {
            this.editContext.updateControlBounds(XX.contentDOM.getBoundingClientRect());
            let RX = KX(XX.root);
            RX && RX.rangeCount && this.editContext.updateSelectionBounds(RX.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(XX) {
        let RX = 0,
          CX = !1,
          fX = this.pendingContextChange;
        return XX.changes.iterChanges(((aX, nX, AX, oX, iX) => {
          if (CX) return;
          let LX = iX.length - (nX - aX);
          if (fX && nX >= fX.to) {
            if (fX.from == aX && fX.to == nX && fX.insert.eq(iX)) return fX = this.pendingContextChange = null, RX += LX, void(this.to += LX);
            fX = null, this.revertPending(XX.state)
          }
          if (aX += RX, (nX += RX) <= this.from) this.from += LX, this.to += LX;
          else if (aX < this.to) {
            if (aX < this.from || nX > this.to || this.to - this.from + iX.length > 3e4) return void(CX = !0);
            this.editContext.updateText(this.toContextPos(aX), this.toContextPos(nX), iX.toString()), this.to += LX
          }
          RX += LX
        })), fX && !CX && this.revertPending(XX.state), !CX
      }
      update(XX) {
        let RX = this.pendingContextChange,
          CX = XX.startState.selection.main;
        this.composing && (this.composing.drifted || !XX.changes.touchesRange(CX.from, CX.to) && XX.transactions.some((XX => !XX.isUserEvent("input.type") && XX.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = XX.changes.mapPos(this.composing.editorBase)) : this.applyEdits(XX) && this.rangeIsValid(XX.state) ? (XX.docChanged || XX.selectionSet || RX) && this.setSelection(XX.state) : (this.pendingContextChange = null, this.reset(XX.state)), (XX.geometryChanged || XX.docChanged || XX.selectionSet) && XX.view.requestMeasure(this.measureReq)
      }
      resetRange(XX) {
        let {
          head: RX
        } = XX.selection.main;
        this.from = Math.max(0, RX - 1e4), this.to = Math.min(XX.doc.length, RX + 1e4)
      }
      reset(XX) {
        this.resetRange(XX), this.editContext.updateText(0, this.editContext.text.length, XX.doc.sliceString(this.from, this.to)), this.setSelection(XX)
      }
      revertPending(XX) {
        let RX = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(RX.from), this.toContextPos(RX.from + RX.insert.length), XX.doc.sliceString(RX.from, RX.to))
      }
      setSelection(XX) {
        let {
          main: RX
        } = XX.selection, CX = this.toContextPos(Math.max(this.from, Math.min(this.to, RX.anchor))), fX = this.toContextPos(RX.head);
        this.editContext.selectionStart == CX && this.editContext.selectionEnd == fX || this.editContext.updateSelection(CX, fX)
      }
      rangeIsValid(XX) {
        let {
          head: RX
        } = XX.selection.main;
        return !(this.from > 0 && RX - this.from < 500 || this.to < XX.doc.length && this.to - RX < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        XX = Math.min(XX, RX);
        let CX = this.composing;
        return CX && CX.drifted ? CX.editorBase + (XX - CX.contextBase) : XX + this.from
      }
      toContextPos(XX) {
        let RX = this.composing;
        return RX && RX.drifted ? RX.contextBase + (XX - RX.editorBase) : XX - this.from
      }
      destroy() {
        for (let XX in this.handlers) this.editContext.removeEventListener(XX, this.handlers[XX])
      }
    }
    class pa {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get RXX() {
        return this.viewState.RXX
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
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var RX;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), XX.parent && XX.parent.appendChild(this.dom);
        let {
          dispatch: CX
        } = XX;
        this.dispatchTransactions = XX.dispatchTransactions || CX && (XX => XX.forEach((XX => CX(XX, this)))) || (XX => this.update(XX)), this.dispatch = this.dispatch.bind(this), this._root = XX.root || function(XX) {
          for (; XX;) {
            if (XX && (9 == XX.nodeType || 11 == XX.nodeType && XX.host)) return XX;
            XX = XX.assignedSlot || XX.parentNode
          }
          return null
        }(XX.parent) || document, this.viewState = new na(this, XX.state || fX.q.create(XX)), XX.scrollTo && XX.scrollTo.is(DR) && (this.viewState.scrollTarget = XX.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(OR).map((XX => new ER(XX)));
        for (let fX of this.plugins) fX.update(this);
        this.observer = new za(this), this.inputState = new Lf(this), this.inputState.ensureHandlers(this.plugins), this.docView = new kC(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (RX = document.fonts) || void 0 === RX ? void 0 : RX.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        let aX = 1 == RX.length && RX[0] instanceof fX.P ? RX : 1 == RX.length && Array.isArray(RX[0]) ? RX[0] : [this.state.update(...RX)];
        this.dispatchTransactions(aX, this)
      }
      update(XX) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let RX, CX = !1,
          aX = !1,
          nX = this.state;
        for (let fX of XX) {
          if (fX.startState != nX) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          nX = fX.state
        }
        if (this.destroyed) return void(this.viewState.state = nX);
        let AX = this.hasFocus,
          oX = 0,
          iX = null;
        XX.some((XX => XX.annotation(Uf))) ? (this.inputState.notifiedFocused = AX, oX = 1) : AX != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = AX, iX = Ff(nX, AX), iX || (oX = 1));
        let LX = this.observer.delayedAndroidKey,
          cX = null;
        if (LX ? (this.observer.clearDelayedAndroidKey(), cX = this.observer.readChange(), (cX && !this.state.doc.eq(nX.doc) || !this.state.selection.eq(nX.selection)) && (cX = null)) : this.observer.clear(), nX.facet(fX.q.phrases) != this.state.facet(fX.q.phrases)) return this.setState(nX);
        RX = cC.create(this, nX, XX), RX.flags |= oX;
        let dX = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let RX of XX) {
            if (dX && (dX = dX.map(RX.changes)), RX.scrollIntoView) {
              let {
                main: XX
              } = RX.state.selection, {
                x: CX,
                y: aX
              } = this.state.facet(pa.cursorScrollMargin);
              dX = new YR(XX.empty ? XX : fX.o.cursor(XX.head, XX.head > XX.anchor ? -1 : 1), "nearest", "nearest", aX, CX)
            }
            for (let XX of RX.effects) XX.is(DR) && (dX = XX.value.clip(this.state))
          }
          this.viewState.update(RX, dX), this.bidiCache = Ma.update(this.bidiCache, RX.changes), RX.empty || (this.updatePlugins(RX), this.inputState.update(RX)), CX = this.docView.update(RX), this.state.facet(iC) != this.styleModules && this.mountStyles(), aX = this.updateAttrs(), this.showAnnouncements(XX), this.docView.updateSelection(CX, XX.some((XX => XX.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (RX.startState.facet(Pa) != RX.state.facet(Pa) && (this.viewState.mustMeasureContent = !0), (CX || aX || dX || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), CX && this.docViewUpdate(), !RX.empty)
          for (let fX of this.state.facet(xR)) try {
            fX(RX)
          } catch (hX) {
            wR(this.state, hX, "update listener")
          }(iX || cX) && Promise.resolve().then((() => {
            iX && this.state == iX.startState && this.dispatch(iX), cX && !af(this, cX) && LX.force && aR(this.contentDOM, LX.key, LX.keyCode)
          }))
      }
      setState(XX) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = XX);
        this.updateState = 2;
        let RX = this.hasFocus;
        try {
          for (let XX of this.plugins) XX.destroy(this);
          this.viewState = new na(this, XX), this.plugins = XX.facet(OR).map((XX => new ER(XX))), this.pluginMap.clear();
          for (let XX of this.plugins) XX.update(this);
          this.docView.destroy(), this.docView = new kC(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        RX && this.focus(), this.requestMeasure()
      }
      updatePlugins(XX) {
        let RX = XX.startState.facet(OR),
          CX = XX.state.facet(OR);
        if (RX != CX) {
          let fX = [];
          for (let aX of CX) {
            let CX = RX.indexOf(aX);
            if (CX < 0) fX.push(new ER(aX));
            else {
              let RX = this.plugins[CX];
              RX.mustUpdate = XX, fX.push(RX)
            }
          }
          for (let RX of this.plugins) RX.mustUpdate != XX && RX.destroy(this);
          this.plugins = fX, this.pluginMap.clear()
        } else
          for (let fX of this.plugins) fX.mustUpdate = XX;
        for (let fX = 0; fX < this.plugins.length; fX++) this.plugins[fX].update(this);
        RX != CX && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let RX of this.plugins) {
          let CX = RX.value;
          if (CX && CX.docViewUpdate) try {
            CX.docViewUpdate(this)
          } catch (XX) {
            wR(this.state, XX, "doc view update listener")
          }
        }
      }
      measure() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, XX && this.observer.forceFlush();
        let RX = null,
          CX = this.viewState.scrollParent,
          fX = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: aX,
            scrollAnchorHeight: nX
          } = this.viewState;
        Math.abs(fX - this.viewState.scrollOffset) > 1 && (nX = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let XX = 0;; XX++) {
            if (nX < 0)
              if (nR(CX || this.win)) aX = -1, nX = this.viewState.heightMap.height;
              else {
                let XX = this.viewState.scrollAnchorAt(fX);
                aX = XX.from, nX = XX.top
              } this.updateState = 1;
            let oX = this.viewState.measure();
            if (!oX && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (XX > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let iX = [];
            4 & oX || ([this.measureRequests, iX] = [iX, this.measureRequests]);
            let LX = iX.map((XX => {
                try {
                  return XX.read(this)
                } catch (RX) {
                  return wR(this.state, RX), Va
                }
              })),
              cX = cC.create(this, this.state, []),
              dX = !1;
            cX.flags |= oX, RX ? RX.flags |= oX : RX = cX, this.updateState = 2, cX.empty || (this.updatePlugins(cX), this.inputState.update(cX), this.updateAttrs(), dX = this.docView.update(cX), dX && this.docViewUpdate());
            for (let XX = 0; XX < iX.length; XX++)
              if (LX[XX] != Va) try {
                let RX = iX[XX];
                RX.write && RX.write(LX[XX], this)
              } catch (AX) {
                wR(this.state, AX)
              }
            if (dX && this.docView.updateSelection(!0), !cX.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, nX = -1;
                  continue
                } {
                  let XX = ((aX < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(aX).top) - nX) / this.scaleY;
                  if ((XX > 1 || XX < -1) && (CX == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    fX += XX, CX ? CX.scrollTop += XX : this.win.scrollBy(0, XX), nX = -1;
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
        if (RX && !RX.empty)
          for (let oX of this.state.facet(xR)) oX(RX)
      }
      get themeClasses() {
        return Na + " " + (this.state.facet(Ga) ? ba : ea) + " " + this.state.facet(Pa)
      }
      updateAttrs() {
        let XX = Ua(this, tR, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          RX = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(HR) ? "true" : "false",
            class: "cm-content",
            style: `${zX.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (RX["aria-readonly"] = "true"), Ua(this, rR, RX);
        let CX = this.observer.ignore((() => {
          let CX = pX(this.contentDOM, this.contentAttrs, RX),
            fX = pX(this.dom, this.editorAttrs, XX);
          return CX || fX
        }));
        return this.editorAttrs = XX, this.contentAttrs = RX, CX
      }
      showAnnouncements(XX) {
        let RX = !0;
        for (let CX of XX)
          for (let XX of CX.effects)
            if (XX.is(pa.announce)) {
              RX && (this.announceDOM.textContent = ""), RX = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = XX.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(iC);
        let XX = this.state.facet(pa.cspNonce);
        aX.c.mount(this.root, this.styleModules.concat(ua).reverse(), XX ? {
          nonce: XX
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(XX) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), XX) {
          if (this.measureRequests.indexOf(XX) > -1) return;
          if (null != XX.key)
            for (let RX = 0; RX < this.measureRequests.length; RX++)
              if (this.measureRequests[RX].key === XX.key) return void(this.measureRequests[RX] = XX);
          this.measureRequests.push(XX)
        }
      }
      plugin(XX) {
        let RX = this.pluginMap.get(XX);
        return (void 0 === RX || RX && RX.plugin != XX) && this.pluginMap.set(XX, RX = this.plugins.find((RX => RX.plugin == XX)) || null), RX && RX.update(this).value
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
      elementAtHeight(XX) {
        return this.readMeasured(), this.viewState.elementAtHeight(XX)
      }
      lineBlockAtHeight(XX) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(XX)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(XX) {
        return this.viewState.lineBlockAt(XX)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(XX, RX, CX) {
        return HC(this, XX, DC(this, XX, RX, CX))
      }
      moveByGroup(XX, RX) {
        return HC(this, XX, DC(this, XX, RX, (RX => function(XX, RX, CX) {
          let aX = XX.state.charCategorizer(RX),
            nX = aX(CX);
          return XX => {
            let RX = aX(XX);
            return nX == fX.k.Space && (nX = RX), nX == RX
          }
        }(this, XX.head, RX))))
      }
      visualLineSide(XX, RX) {
        let CX = this.bidiSpans(XX),
          aX = this.textDirectionAt(XX.from),
          nX = CX[RX ? CX.length - 1 : 0];
        return fX.o.cursor(nX.side(RX, aX) + XX.from, nX.forward(!RX, aX) ? 1 : -1)
      }
      moveToLineBoundary(XX, RX) {
        return function(XX, RX, CX, aX) {
          let nX = YC(XX, RX.head, RX.assoc || -1),
            AX = aX && nX.type == MX.Text && (XX.lineWrapping || nX.widgetLineBreaks) ? XX.coordsAtPos(RX.assoc < 0 && RX.head > nX.from ? RX.head - 1 : RX.head) : null;
          if (AX) {
            let RX = XX.dom.getBoundingClientRect(),
              aX = XX.textDirectionAt(nX.from),
              oX = XX.posAtCoords({
                x: CX == (aX == LR.LTR) ? RX.right - 1 : RX.left + 1,
                y: (AX.top + AX.bottom) / 2
              });
            if (null != oX) return fX.o.cursor(oX, CX ? -1 : 1)
          }
          return fX.o.cursor(CX ? nX.to : nX.from, CX ? -1 : 1)
        }(this, XX, RX, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(XX, RX, CX) {
        return HC(this, XX, function(XX, RX, CX, aX) {
          let nX = RX.head,
            AX = CX ? 1 : -1;
          if (nX == (CX ? XX.state.doc.length : 0)) return fX.o.cursor(nX, RX.assoc);
          let oX, iX = RX.goalColumn,
            LX = XX.contentDOM.getBoundingClientRect(),
            cX = XX.coordsAtPos(nX, RX.assoc || ((RX.empty ? CX : RX.head == RX.from) ? 1 : -1)),
            dX = XX.documentTop;
          if (cX) null == iX && (iX = cX.left - LX.left), oX = AX < 0 ? cX.top : cX.bottom;
          else {
            let RX = XX.viewState.lineBlockAt(nX);
            null == iX && (iX = Math.min(LX.right - LX.left, XX.defaultCharacterWidth * (nX - RX.from))), oX = (AX < 0 ? RX.top : RX.bottom) + dX
          }
          let hX = LX.left + iX,
            PX = XX.viewState.heightOracle.textHeight >> 1,
            GX = null !== aX && void 0 !== aX ? aX : PX;
          for (let NX = 0;; NX += PX) {
            let RX = oX + (GX + NX) * AX,
              aX = OC(XX, {
                x: hX,
                y: RX
              }, !1, AX);
            if (CX ? RX > LX.bottom : RX < LX.top) return fX.o.cursor(aX.pos, aX.assoc);
            let nX = XX.coordsAtPos(aX.pos, aX.assoc),
              cX = nX ? (nX.top + nX.bottom) / 2 : 0;
            if (!nX || (CX ? cX > oX : cX < oX)) return fX.o.cursor(aX.pos, aX.assoc, void 0, iX)
          }
        }(this, XX, RX, CX))
      }
      domAtPos(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(XX, RX)
      }
      posAtDOM(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(XX, RX)
      }
      posAtCoords(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let CX = OC(this, XX, RX);
        return CX && CX.pos
      }
      posAndSideAtCoords(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), OC(this, XX, RX)
      }
      coordsAtPos(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let CX = this.docView.coordsAt(XX, RX);
        if (!CX || CX.left == CX.right) return CX;
        let fX = this.state.doc.lineAt(XX),
          aX = this.bidiSpans(fX);
        return OX(CX, aX[TR.find(aX, XX - fX.from, -1, RX)].dir == LR.LTR == RX > 0)
      }
      coordsForChar(XX) {
        return this.readMeasured(), this.docView.coordsForChar(XX)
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
      textDirectionAt(XX) {
        return !this.state.facet(KR) || XX < this.viewport.from || XX > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(XX))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(XX) {
        if (XX.length > Ba) return ZR(XX.length);
        let RX, CX = this.textDirectionAt(XX.from);
        for (let aX of this.bidiCache)
          if (aX.from == XX.from && aX.dir == CX && (aX.fresh || uR(aX.isolates, RX = nC(this, XX)))) return aX.order;
        RX || (RX = nC(this, XX));
        let fX = WR(XX.text, CX, RX);
        return this.bidiCache.push(new Ma(XX.from, XX.to, CX, RX, !0, fX)), fX
      }
      get hasFocus() {
        var XX;
        return (this.dom.ownerDocument.hasFocus() || zX.safari && (null === (XX = this.inputState) || void 0 === XX ? void 0 : XX.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          CR(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(XX) {
        this._root != XX && (this._root = XX, this.observer.setWindow((9 == XX.nodeType ? XX : XX.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let XX of this.plugins) XX.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var CX, aX, nX, AX;
        return DR.of(new YR("number" == typeof XX ? fX.o.cursor(XX) : XX, null !== (CX = RX.y) && void 0 !== CX ? CX : "nearest", null !== (aX = RX.x) && void 0 !== aX ? aX : "nearest", null !== (nX = RX.yMargin) && void 0 !== nX ? nX : 5, null !== (AX = RX.xMargin) && void 0 !== AX ? AX : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: XX,
          scrollLeft: RX
        } = this.scrollDOM, CX = this.viewState.scrollAnchorAt(XX);
        return DR.of(new YR(fX.o.cursor(CX.from), "start", "start", CX.top - XX, RX, !0))
      }
      setTabFocusMode(XX) {
        null == XX ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof XX ? this.inputState.tabFocusMode = XX ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + XX)
      }
      static domEventHandlers(XX) {
        return gR.define((() => ({})), {
          eventHandlers: XX
        })
      }
      static domEventObservers(XX) {
        return gR.define((() => ({})), {
          eventObservers: XX
        })
      }
      static theme(XX, RX) {
        let CX = aX.c.newName(),
          fX = [Pa.of(CX), iC.of(Ta(`.${CX}`, XX))];
        return RX && RX.dark && fX.push(Ga.of(!0)), fX
      }
      static baseTheme(XX) {
        return fX.x.lowest(iC.of(Ta("." + Na, XX, Qa)))
      }
      static findFromDOM(XX) {
        var RX;
        let CX = XX.querySelector(".cm-content"),
          fX = CX && hC.get(CX) || hC.get(XX);
        return (null === (RX = null === fX || void 0 === fX ? void 0 : fX.root) || void 0 === RX ? void 0 : RX.view) || null
      }
    }
    pa.styleModule = iC, pa.inputHandler = yR, pa.clipboardInputFilter = mR, pa.clipboardOutputFilter = vR, pa.scrollHandler = lR, pa.focusChangeEffect = kR, pa.perLineTextDirection = KR, pa.exceptionSink = FR, pa.updateListener = xR, pa.editable = HR, pa.mouseSelectionStyle = UR, pa.dragMovesSelection = MR, pa.clickAddsSelectionRange = VR, pa.Sf = XC, pa.blockWrappers = RC, pa.outerDecorations = CC, pa.atomicRanges = fC, pa.bidiIsolatedRanges = aC, pa.cursorScrollMargin = fX.u.define({
      combine: XX => {
        let RX = 5,
          CX = 5;
        for (let fX of XX) "number" == typeof fX ? RX = CX = fX : ({
          x: RX,
          y: CX
        } = fX);
        return {
          x: RX,
          y: CX
        }
      }
    }), pa.scrollMargins = AC, pa.darkTheme = Ga, pa.cspNonce = fX.u.define({
      combine: XX => XX.length ? XX[0] : ""
    }), pa.contentAttributes = rR, pa.editorAttributes = tR, pa.lineWrapping = pa.contentAttributes.of({
      class: "cm-lineWrapping"
    }), pa.announce = fX.I.define();
    const Ba = 4096,
      Va = {};
    class Ma {
      constructor(XX, RX, CX, fX, aX, nX) {
        this.from = XX, this.to = RX, this.dir = CX, this.isolates = fX, this.fresh = aX, this.order = nX
      }
      static update(XX, RX) {
        if (RX.empty && !XX.some((XX => XX.fresh))) return XX;
        let CX = [],
          fX = XX.length ? XX[XX.length - 1].dir : LR.LTR;
        for (let aX = Math.max(0, XX.length - 10); aX < XX.length; aX++) {
          let nX = XX[aX];
          nX.dir != fX || RX.touchesRange(nX.from, nX.to) || CX.push(new Ma(RX.mapPos(nX.from, 1), RX.mapPos(nX.to, -1), nX.dir, nX.isolates, !1, nX.order))
        }
        return CX
      }
    }

    function Ua(XX, RX, CX) {
      for (let fX = XX.state.facet(RX), aX = fX.length - 1; aX >= 0; aX--) {
        let RX = fX[aX],
          nX = "function" == typeof RX ? RX(XX) : RX;
        nX && WX(nX, CX)
      }
      return CX
    }
    const Fa = zX.mac ? "mac" : zX.windows ? "win" : zX.linux ? "linux" : "key";

    function xa(XX, RX, CX) {
      return RX.altKey && (XX = "Alt-" + XX), RX.ctrlKey && (XX = "Ctrl-" + XX), RX.metaKey && (XX = "Meta-" + XX), !1 !== CX && RX.shiftKey && (XX = "Shift-" + XX), XX
    }
    const ya = fX.x.default(pa.domEventHandlers({
        keydown: (XX, RX) => Da(va(RX.state), XX, RX, "editor")
      })),
      ka = fX.u.define({
        enables: ya
      }),
      ma = new WeakMap;

    function va(XX) {
      let RX = XX.facet(ka),
        CX = ma.get(RX);
      return CX || ma.set(RX, CX = function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fa,
          CX = Object.create(null),
          fX = Object.create(null),
          aX = (XX, RX) => {
            let CX = fX[XX];
            if (null == CX) fX[XX] = RX;
            else if (CX != RX) throw new Error("Key binding " + XX + " is used both as a regular binding and as a multi-stroke prefix")
          },
          nX = (XX, fX, nX, AX, oX) => {
            var iX, LX;
            let cX = CX[XX] || (CX[XX] = Object.create(null)),
              dX = fX.split(/ (?!$)/).map((XX => function(XX, RX) {
                const CX = XX.split(/-(?!$)/);
                let fX, aX, nX, AX, oX = CX[CX.length - 1];
                "Space" == oX && (oX = " ");
                for (let iX = 0; iX < CX.length - 1; ++iX) {
                  const XX = CX[iX];
                  if (/^(cmd|meta|m)$/i.test(XX)) AX = !0;
                  else if (/^a(lt)?$/i.test(XX)) fX = !0;
                  else if (/^(c|ctrl|control)$/i.test(XX)) aX = !0;
                  else if (/^s(hift)?$/i.test(XX)) nX = !0;
                  else {
                    if (!/^mod$/i.test(XX)) throw new Error("Unrecognized modifier name: " + XX);
                    "mac" == RX ? AX = !0 : aX = !0
                  }
                }
                return fX && (oX = "Alt-" + oX), aX && (oX = "Ctrl-" + oX), AX && (oX = "Meta-" + oX), nX && (oX = "Shift-" + oX), oX
              }(XX, RX)));
            for (let RX = 1; RX < dX.length; RX++) {
              let CX = dX.slice(0, RX).join(" ");
              aX(CX, !0), cX[CX] || (cX[CX] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [RX => {
                  let fX = qa = {
                    view: RX,
                    prefix: CX,
                    scope: XX
                  };
                  return setTimeout((() => {
                    qa == fX && (qa = null)
                  }), la), !0
                }]
              })
            }
            let hX = dX.join(" ");
            aX(hX, !1);
            let PX = cX[hX] || (cX[hX] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (LX = null === (iX = cX._any) || void 0 === iX ? void 0 : iX.run) || void 0 === LX ? void 0 : LX.slice()) || []
            });
            nX && PX.run.push(nX), AX && (PX.preventDefault = !0), oX && (PX.stopPropagation = !0)
          };
        for (let AX of XX) {
          let XX = AX.scope ? AX.scope.split(" ") : ["editor"];
          if (AX.any)
            for (let RX of XX) {
              let XX = CX[RX] || (CX[RX] = Object.create(null));
              XX._any || (XX._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: fX
              } = AX;
              for (let RX in XX) XX[RX].run.push((XX => fX(XX, Ya)))
            }
          let fX = AX[RX] || AX.key;
          if (fX)
            for (let RX of XX) nX(RX, fX, AX.run, AX.preventDefault, AX.stopPropagation), AX.shift && nX(RX, "Shift-" + fX, AX.shift, AX.preventDefault, AX.stopPropagation)
        }
        return CX
      }(RX.reduce(((XX, RX) => XX.concat(RX)), []))), CX
    }

    function Ka(XX, RX, CX) {
      return Da(va(XX.state), RX, XX, CX)
    }
    let qa = null;
    const la = 4e3;
    let Ya = null;

    function Da(XX, RX, CX, aX) {
      Ya = RX;
      let LX = function(XX) {
          var RX = !(oX && XX.metaKey && XX.shiftKey && !XX.ctrlKey && !XX.altKey || iX && XX.shiftKey && XX.key && 1 == XX.key.length || "Unidentified" == XX.key) && XX.key || (XX.shiftKey ? AX : nX)[XX.keyCode] || XX.key || "Unidentified";
          return "Esc" == RX && (RX = "Escape"), "Del" == RX && (RX = "Delete"), "Left" == RX && (RX = "ArrowLeft"), "Up" == RX && (RX = "ArrowUp"), "Right" == RX && (RX = "ArrowRight"), "Down" == RX && (RX = "ArrowDown"), RX
        }(RX),
        cX = (0, fX.R)(LX, 0),
        dX = (0, fX.S)(cX) == LX.length && " " != LX,
        hX = "",
        PX = !1,
        GX = !1,
        NX = !1;
      qa && qa.view == CX && qa.scope == aX && (hX = qa.prefix + " ", Nf.indexOf(RX.keyCode) < 0 && (GX = !0, qa = null));
      let eX, bX, QX = new Set,
        TX = XX => {
          if (XX) {
            for (let RX of XX.run)
              if (!QX.has(RX) && (QX.add(RX), RX(CX))) return XX.stopPropagation && (NX = !0), !0;
            XX.preventDefault && (XX.stopPropagation && (NX = !0), GX = !0)
          }
          return !1
        },
        uX = XX[aX];
      return uX && (TX(uX[hX + xa(LX, RX, !dX)]) ? PX = !0 : !dX || !(RX.altKey || RX.metaKey || RX.ctrlKey) || zX.windows && RX.ctrlKey && RX.altKey || zX.mac && RX.altKey && !RX.ctrlKey && !RX.metaKey || !(eX = nX[RX.keyCode]) || eX == LX ? dX && RX.shiftKey && TX(uX[hX + xa(LX, RX, !0)]) && (PX = !0) : (TX(uX[hX + xa(eX, RX, !0)]) || RX.shiftKey && (bX = AX[RX.keyCode]) != LX && bX != eX && TX(uX[hX + xa(bX, RX, !1)])) && (PX = !0), !PX && TX(uX._any) && (PX = !0)), GX && (PX = !0), PX && NX && RX.stopPropagation(), Ya = null, PX
    }
    class Ia {
      constructor(XX, RX, CX, fX, aX) {
        this.className = XX, this.left = RX, this.top = CX, this.width = fX, this.height = aX
      }
      draw() {
        let XX = document.createElement("div");
        return XX.className = this.className, this.adjust(XX), XX
      }
      update(XX, RX) {
        return RX.className == this.className && (this.adjust(XX), !0)
      }
      adjust(XX) {
        XX.style.left = this.left + "px", XX.style.top = this.top + "px", null != this.width && (XX.style.width = this.width + "px"), XX.style.height = this.height + "px"
      }
      eq(XX) {
        return this.left == XX.left && this.top == XX.top && this.width == XX.width && this.height == XX.height && this.className == XX.className
      }
      static forRange(XX, RX, CX) {
        if (CX.empty) {
          let fX = XX.coordsAtPos(CX.head, CX.assoc || 1);
          if (!fX) return [];
          let aX = wa(XX);
          return [new Ia(RX, fX.left - aX.left, fX.top - aX.top, null, fX.bottom - fX.top)]
        }
        return function(XX, RX, CX) {
          if (CX.to <= XX.viewport.from || CX.from >= XX.viewport.to) return [];
          let fX = Math.max(CX.from, XX.viewport.from),
            aX = Math.min(CX.to, XX.viewport.to),
            nX = XX.textDirection == LR.LTR,
            AX = XX.contentDOM,
            oX = AX.getBoundingClientRect(),
            iX = wa(XX),
            LX = AX.querySelector(".cm-line"),
            cX = LX && window.getComputedStyle(LX),
            dX = oX.left + (cX ? parseInt(cX.paddingLeft) + Math.min(0, parseInt(cX.textIndent)) : 0),
            hX = oX.right - (cX ? parseInt(cX.paddingRight) : 0),
            PX = YC(XX, fX, 1),
            GX = YC(XX, aX, -1),
            NX = PX.type == MX.Text ? PX : null,
            eX = GX.type == MX.Text ? GX : null;
          NX && (XX.lineWrapping || PX.widgetLineBreaks) && (NX = Ha(XX, fX, 1, NX));
          eX && (XX.lineWrapping || GX.widgetLineBreaks) && (eX = Ha(XX, aX, -1, eX));
          if (NX && eX && NX.from == eX.from && NX.to == eX.to) return QX(TX(CX.from, CX.to, NX));
          {
            let RX = NX ? TX(CX.from, null, NX) : uX(PX, !1),
              fX = eX ? TX(null, CX.to, eX) : uX(GX, !0),
              aX = [];
            return (NX || PX).to < (eX || GX).from - (NX && eX ? 1 : 0) || PX.widgetLineBreaks > 1 && RX.bottom + XX.defaultLineHeight / 2 < fX.top ? aX.push(bX(dX, RX.bottom, hX, fX.top)) : RX.bottom < fX.top && XX.elementAtHeight((RX.bottom + fX.top) / 2).type == MX.Text && (RX.bottom = fX.top = (RX.bottom + fX.top) / 2), QX(RX).concat(aX).concat(QX(fX))
          }

          function bX(XX, CX, fX, aX) {
            return new Ia(RX, XX - iX.left, CX - iX.top, Math.max(0, fX - XX), aX - CX)
          }

          function QX(XX) {
            let {
              top: RX,
              bottom: CX,
              horizontal: fX
            } = XX, aX = [];
            for (let nX = 0; nX < fX.length; nX += 2) aX.push(bX(fX[nX], RX, fX[nX + 1], CX));
            return aX
          }

          function TX(RX, CX, fX) {
            let aX = 1e9,
              AX = -1e9,
              oX = [];

            function iX(RX, CX, iX, LX, cX) {
              let PX = XX.coordsAtPos(RX, RX == fX.to ? -2 : 2),
                GX = XX.coordsAtPos(iX, iX == fX.from ? 2 : -2);
              PX && GX && (aX = Math.min(PX.top, GX.top, aX), AX = Math.max(PX.bottom, GX.bottom, AX), cX == LR.LTR ? oX.push(nX && CX ? dX : PX.left, nX && LX ? hX : GX.right) : oX.push(!nX && LX ? dX : GX.left, !nX && CX ? hX : PX.right))
            }
            let LX = null !== RX && void 0 !== RX ? RX : fX.from,
              cX = null !== CX && void 0 !== CX ? CX : fX.to;
            for (let nX of XX.RXX)
              if (nX.to > LX && nX.from < cX)
                for (let fX = Math.max(nX.from, LX), aX = Math.min(nX.to, cX);;) {
                  let nX = XX.state.doc.lineAt(fX);
                  for (let AX of XX.bidiSpans(nX)) {
                    let XX = AX.from + nX.from,
                      oX = AX.to + nX.from;
                    if (XX >= aX) break;
                    oX > fX && iX(Math.max(XX, fX), null == RX && XX <= LX, Math.min(oX, aX), null == CX && oX >= cX, AX.dir)
                  }
                  if (fX = nX.to + 1, fX >= aX) break
                }
            return 0 == oX.length && iX(LX, null == RX, cX, null == CX, XX.textDirection), {
              top: aX,
              bottom: AX,
              horizontal: oX
            }
          }

          function uX(XX, RX) {
            let CX = oX.top + (RX ? XX.top : XX.bottom);
            return {
              top: CX,
              bottom: CX,
              horizontal: []
            }
          }
        }(XX, RX, CX)
      }
    }

    function wa(XX) {
      let RX = XX.scrollDOM.getBoundingClientRect();
      return {
        left: (XX.textDirection == LR.LTR ? RX.left : RX.right - XX.scrollDOM.clientWidth * XX.scaleX) - XX.scrollDOM.scrollLeft * XX.scaleX,
        top: RX.top - XX.scrollDOM.scrollTop * XX.scaleY
      }
    }

    function Ha(XX, RX, CX, fX) {
      let aX = XX.coordsAtPos(RX, 2 * CX);
      if (!aX) return fX;
      let nX = XX.dom.getBoundingClientRect(),
        AX = (aX.top + aX.bottom) / 2,
        oX = XX.posAtCoords({
          x: nX.left + 1,
          y: AX
        }),
        iX = XX.posAtCoords({
          x: nX.right - 1,
          y: AX
        });
      return null == oX || null == iX ? fX : {
        from: Math.max(fX.from, Math.min(oX, iX)),
        to: Math.min(fX.to, Math.max(oX, iX))
      }
    }
    class sa {
      constructor(XX, RX) {
        this.view = XX, this.layer = RX, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = XX.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), RX.above && this.dom.classList.add("cm-layer-above"), RX.class && this.dom.classList.add(RX.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(XX.state), XX.requestMeasure(this.measureReq), RX.mount && RX.mount(this.dom, XX)
      }
      update(XX) {
        XX.startState.facet(Oa) != XX.state.facet(Oa) && this.setOrder(XX.state), (this.layer.update(XX, this.dom) || XX.geometryChanged) && (this.scale(), XX.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(XX) {
        !1 !== this.layer.updateOnDocViewUpdate && XX.requestMeasure(this.measureReq)
      }
      setOrder(XX) {
        let RX = 0,
          CX = XX.facet(Oa);
        for (; RX < CX.length && CX[RX] != this.layer;) RX++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - RX)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: XX,
          scaleY: RX
        } = this.view;
        XX == this.scaleX && RX == this.scaleY || (this.scaleX = XX, this.scaleY = RX, this.dom.style.transform = `scale(${1/XX}, ${1/RX})`)
      }
      draw(XX) {
        if (XX.length != this.drawn.length || XX.some(((XX, RX) => {
            return CX = XX, fX = this.drawn[RX], !(CX.constructor == fX.constructor && CX.eq(fX));
            var CX, fX
          }))) {
          let RX = this.dom.firstChild,
            CX = 0;
          for (let fX of XX) fX.update && RX && fX.constructor && this.drawn[CX].constructor && fX.update(RX, this.drawn[CX]) ? (RX = RX.nextSibling, CX++) : this.dom.insertBefore(fX.draw(), RX);
          for (; RX;) {
            let XX = RX.nextSibling;
            RX.remove(), RX = XX
          }
          this.drawn = XX, zX.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const Oa = fX.u.define();

    function ga(XX) {
      return [gR.define((RX => new sa(RX, XX))), Oa.of(XX)]
    }
    const Ea = fX.u.define({
      combine: XX => (0, fX.W)(XX, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (XX, RX) => Math.min(XX, RX),
        drawRangeCursor: (XX, RX) => XX || RX
      })
    });

    function ta() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Ea.of(XX), Xn, Cn, fn, qR.of(!0)]
    }

    function ra(XX) {
      return XX.startState.facet(Ea) != XX.state.facet(Ea)
    }
    const Xn = ga({
      above: !0,
      markers(XX) {
        let {
          state: RX
        } = XX, CX = RX.facet(Ea), aX = [];
        for (let nX of RX.selection.Je) {
          let AX = nX == RX.selection.main;
          if (nX.empty || CX.drawRangeCursor && !(AX && zX.ios && CX.iosSelectionHandles)) {
            let RX = AX ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              CX = nX.empty ? nX : fX.o.cursor(nX.head, nX.assoc);
            for (let fX of Ia.forRange(XX, RX, CX)) aX.push(fX)
          }
        }
        return aX
      },
      update(XX, RX) {
        XX.transactions.some((XX => XX.selection)) && (RX.style.animationName = "cm-blink" == RX.style.animationName ? "cm-blink2" : "cm-blink");
        let CX = ra(XX);
        return CX && Rn(XX.state, RX), XX.docChanged || XX.selectionSet || CX
      },
      mount(XX, RX) {
        Rn(RX.state, XX)
      },
      class: "cm-cursorLayer"
    });

    function Rn(XX, RX) {
      RX.style.animationDuration = XX.facet(Ea).cursorBlinkRate + "ms"
    }
    const Cn = ga({
        above: !1,
        markers(XX) {
          let RX = [],
            {
              main: CX,
              Je: aX
            } = XX.state.selection;
          for (let fX of aX)
            if (!fX.empty)
              for (let CX of Ia.forRange(XX, "cm-selectionBackground", fX)) RX.push(CX);
          if (zX.ios && !CX.empty && XX.state.facet(Ea).iosSelectionHandles) {
            for (let aX of Ia.forRange(XX, "cm-selectionHandle cm-selectionHandle-start", fX.o.cursor(CX.from, 1))) RX.push(aX);
            for (let aX of Ia.forRange(XX, "cm-selectionHandle cm-selectionHandle-end", fX.o.cursor(CX.to, 1))) RX.push(aX)
          }
          return RX
        },
        update: (XX, RX) => XX.docChanged || XX.selectionSet || XX.viewportChanged || ra(XX),
        class: "cm-selectionLayer"
      }),
      fn = fX.x.highest(pa.theme({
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
      an = fX.I.define({
        map: (XX, RX) => null == XX ? null : RX.mapPos(XX)
      }),
      nn = fX.L.define({
        create: () => null,
        update: (XX, RX) => (null != XX && (XX = RX.changes.mapPos(XX)), RX.effects.reduce(((XX, RX) => RX.is(an) ? RX.value : XX), XX))
      }),
      An = gR.fromClass(class {
        constructor(XX) {
          this.view = XX, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(XX) {
          var RX;
          let CX = XX.state.field(nn);
          null == CX ? null != this.cursor && (null === (RX = this.cursor) || void 0 === RX || RX.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (XX.startState.field(nn) != CX || XX.docChanged || XX.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: XX
          } = this, RX = XX.state.field(nn), CX = null != RX && XX.coordsAtPos(RX);
          if (!CX) return null;
          let fX = XX.scrollDOM.getBoundingClientRect();
          return {
            left: CX.left - fX.left + XX.scrollDOM.scrollLeft * XX.scaleX,
            top: CX.top - fX.top + XX.scrollDOM.scrollTop * XX.scaleY,
            height: CX.bottom - CX.top
          }
        }
        drawCursor(XX) {
          if (this.cursor) {
            let {
              scaleX: RX,
              scaleY: CX
            } = this.view;
            XX ? (this.cursor.style.left = XX.left / RX + "px", this.cursor.style.top = XX.top / CX + "px", this.cursor.style.height = XX.height / CX + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(XX) {
          this.view.state.field(nn) != XX && this.view.dispatch({
            effects: an.of(XX)
          })
        }
      }, {
        eventObservers: {
          dragover(XX) {
            this.setDropPos(this.view.posAtCoords({
              x: XX.clientX,
              y: XX.clientY
            }))
          },
          dragleave(XX) {
            XX.target != this.view.contentDOM && this.view.contentDOM.contains(XX.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function Ln() {
      return [nn, An]
    }

    function cn(XX, RX, CX, fX, aX) {
      RX.lastIndex = 0;
      for (let nX, AX = XX.iterRange(CX, fX), oX = CX; !AX.next().done; oX += AX.value.length)
        if (!AX.lineBreak)
          for (; nX = RX.exec(AX.value);) aX(oX + nX.index, nX)
    }
    class dn {
      constructor(XX) {
        const {
          regexp: RX,
          decoration: CX,
          decorate: fX,
          boundary: aX,
          maxLength: nX = 1e3
        } = XX;
        if (!RX.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = RX, fX) this.addMatch = (XX, RX, CX, aX) => fX(aX, CX, CX + XX[0].length, XX, RX);
        else if ("function" == typeof CX) this.addMatch = (XX, RX, fX, aX) => {
          let nX = CX(XX, RX, fX);
          nX && aX(fX, fX + XX[0].length, nX)
        };
        else {
          if (!CX) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (XX, RX, fX, aX) => aX(fX, fX + XX[0].length, CX)
        }
        this.boundary = aX, this.maxLength = nX
      }
      createDeco(XX) {
        let RX = new fX.A,
          CX = RX.add.bind(RX);
        for (let {
            from: fX,
            to: aX
          }
          of
          function(XX, RX) {
            let CX = XX.RXX;
            if (1 == CX.length && CX[0].from == XX.viewport.from && CX[0].to == XX.viewport.to) return CX;
            let fX = [];
            for (let {
                from: aX,
                to: nX
              }
              of CX) aX = Math.max(XX.state.doc.lineAt(aX).from, aX - RX), nX = Math.min(XX.state.doc.lineAt(nX).to, nX + RX), fX.length && fX[fX.length - 1].to >= aX ? fX[fX.length - 1].to = nX : fX.push({
              from: aX,
              to: nX
            });
            return fX
          }(XX, this.maxLength)) cn(XX.state.doc, this.regexp, fX, aX, ((RX, fX) => this.addMatch(fX, XX, RX, CX)));
        return RX.finish()
      }
      updateDeco(XX, RX) {
        let CX = 1e9,
          fX = -1;
        return XX.docChanged && XX.changes.iterChanges(((RX, aX, nX, AX) => {
          AX >= XX.view.viewport.from && nX <= XX.view.viewport.to && (CX = Math.min(nX, CX), fX = Math.max(AX, fX))
        })), XX.viewportMoved || fX - CX > 1e3 ? this.createDeco(XX.view) : fX > -1 ? this.updateRange(XX.view, RX.map(XX.changes), CX, fX) : RX
      }
      updateRange(XX, RX, CX, fX) {
        for (let aX of XX.RXX) {
          let nX = Math.max(aX.from, CX),
            AX = Math.min(aX.to, fX);
          if (AX >= nX) {
            let CX = XX.state.doc.lineAt(nX),
              fX = CX.to < AX ? XX.state.doc.lineAt(AX) : CX,
              oX = Math.max(aX.from, CX.from),
              iX = Math.min(aX.to, fX.to);
            if (this.boundary) {
              for (; nX > CX.from; nX--)
                if (this.boundary.test(CX.text[nX - 1 - CX.from])) {
                  oX = nX;
                  break
                } for (; AX < fX.to; AX++)
                if (this.boundary.test(fX.text[AX - fX.from])) {
                  iX = AX;
                  break
                }
            }
            let LX, cX = [],
              dX = (XX, RX, CX) => cX.push(CX.range(XX, RX));
            if (CX == fX)
              for (this.regexp.lastIndex = oX - CX.from;
                (LX = this.regexp.exec(CX.text)) && LX.index < iX - CX.from;) this.addMatch(LX, XX, LX.index + CX.from, dX);
            else cn(XX.state.doc, this.regexp, oX, iX, ((RX, CX) => this.addMatch(CX, XX, RX, dX)));
            RX = RX.update({
              filterFrom: oX,
              filterTo: iX,
              filter: (XX, RX) => XX < oX || RX > iX,
              add: cX
            })
          }
        }
        return RX
      }
    }
    const hn = null != /x/.unicode ? "gu" : "g",
      Pn = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", hn),
      Gn = {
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
    let Nn = null;
    const en = fX.u.define({
      combine(XX) {
        let RX = (0, fX.W)(XX, {
          render: null,
          specialChars: Pn,
          addSpecialChars: null
        });
        return (RX.replaceTabs = ! function() {
          var XX;
          if (null == Nn && "undefined" != typeof document && document.body) {
            let RX = document.body.style;
            Nn = null != (null !== (XX = RX.tabSize) && void 0 !== XX ? XX : RX.MozTabSize)
          }
          return Nn || !1
        }()) && (RX.specialChars = new RegExp("\t|" + RX.specialChars.source, hn)), RX.addSpecialChars && (RX.specialChars = new RegExp(RX.specialChars.source + "|" + RX.addSpecialChars.source, hn)), RX
      }
    });

    function bn() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [en.of(XX), Qn || (Qn = gR.fromClass(class {
        constructor(XX) {
          this.view = XX, this.Sf = UX.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(XX.state.facet(en)), this.Sf = this.decorator.createDeco(XX)
        }
        makeDecorator(XX) {
          return new dn({
            regexp: XX.specialChars,
            decoration: (RX, CX, aX) => {
              let {
                doc: nX
              } = CX.state, AX = (0, fX.R)(RX[0], 0);
              if (9 == AX) {
                let XX = nX.lineAt(aX),
                  RX = CX.state.tabSize,
                  AX = (0, fX.Y)(XX.text, RX, aX - XX.from);
                return UX.replace({
                  widget: new un((RX - AX % RX) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[AX] || (this.decorationCache[AX] = UX.replace({
                widget: new Tn(XX, AX)
              }))
            },
            boundary: XX.replaceTabs ? void 0 : /[^]/
          })
        }
        update(XX) {
          let RX = XX.state.facet(en);
          XX.startState.facet(en) != RX ? (this.decorator = this.makeDecorator(RX), this.Sf = this.decorator.createDeco(XX.view)) : this.Sf = this.decorator.updateDeco(XX, this.Sf)
        }
      }, {
        Sf: XX => XX.Sf
      }))]
    }
    let Qn = null;
    class Tn extends VX {
      constructor(XX, RX) {
        super(), this.options = XX, this.code = RX
      }
      eq(XX) {
        return XX.code == this.code
      }
      toDOM(XX) {
        let RX = function(XX) {
            return XX >= 32 ? "\u2022" : 10 == XX ? "\u2424" : String.fromCharCode(9216 + XX)
          }(this.code),
          CX = XX.state.phrase("Control character") + " " + (Gn[this.code] || "0x" + this.code.toString(16)),
          fX = this.options.render && this.options.render(this.code, CX, RX);
        if (fX) return fX;
        let aX = document.createElement("span");
        return aX.textContent = RX, aX.title = CX, aX.setAttribute("aria-label", CX), aX.className = "cm-specialChar", aX
      }
      ignoreEvent() {
        return !1
      }
    }
    class un extends VX {
      constructor(XX) {
        super(), this.width = XX
      }
      eq(XX) {
        return XX.width == this.width
      }
      toDOM() {
        let XX = document.createElement("span");
        return XX.textContent = "\t", XX.className = "cm-tab", XX.style.width = this.width + "px", XX
      }
      ignoreEvent() {
        return !1
      }
    }

    function jn() {
      return zn
    }
    const Sn = UX.line({
        class: "cm-activeLine"
      }),
      zn = gR.fromClass(class {
        constructor(XX) {
          this.Sf = this.getDeco(XX)
        }
        update(XX) {
          (XX.docChanged || XX.selectionSet) && (this.Sf = this.getDeco(XX.view))
        }
        getDeco(XX) {
          let RX = -1,
            CX = [];
          for (let fX of XX.state.selection.Je) {
            let aX = XX.lineBlockAt(fX.head);
            aX.from > RX && (CX.push(Sn.range(aX.from)), RX = aX.from)
          }
          return UX.set(CX)
        }
      }, {
        Sf: XX => XX.Sf
      });
    class Wn extends VX {
      constructor(XX) {
        super(), this.content = XX
      }
      toDOM(XX) {
        let RX = document.createElement("span");
        return RX.className = "cm-placeholder", RX.style.pointerEvents = "none", RX.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(XX) : this.content.cloneNode(!0)), RX.setAttribute("aria-hidden", "true"), RX
      }
      coordsAt(XX) {
        let RX = XX.firstChild ? YX(XX.firstChild) : [];
        if (!RX.length) return null;
        let CX = window.getComputedStyle(XX.parentNode),
          fX = OX(RX[0], "rtl" != CX.direction),
          aX = parseInt(CX.lineHeight);
        return fX.bottom - fX.top > 1.5 * aX ? {
          left: fX.left,
          right: fX.right,
          top: fX.top,
          bottom: fX.top + aX
        } : fX
      }
      ignoreEvent() {
        return !1
      }
    }

    function Zn(XX) {
      let RX = gR.fromClass(class {
        constructor(RX) {
          this.view = RX, this.placeholder = XX ? UX.set([UX.widget({
            widget: new Wn(XX),
            side: 1
          }).range(0)]) : UX.none
        }
        get Sf() {
          return this.view.state.doc.length ? UX.none : this.placeholder
        }
      }, {
        Sf: XX => XX.Sf
      });
      return "string" == typeof XX ? [RX, pa.contentAttributes.of({
        "aria-placeholder": XX
      })] : RX
    }
    const Jn = 2e3;

    function pn(XX, RX) {
      let CX = XX.posAtCoords({
          x: RX.clientX,
          y: RX.clientY
        }, !1),
        aX = XX.state.doc.lineAt(CX),
        nX = CX - aX.from,
        AX = nX > Jn ? -1 : nX == aX.length ? function(XX, RX) {
          let CX = XX.coordsAtPos(XX.viewport.from);
          return CX ? Math.round(Math.abs((CX.left - RX) / XX.defaultCharacterWidth)) : -1
        }(XX, RX.clientX) : (0, fX.Y)(aX.text, XX.state.tabSize, CX - aX.from);
      return {
        line: aX.number,
        col: AX,
        off: nX
      }
    }

    function Bn(XX, RX) {
      let CX = pn(XX, RX),
        aX = XX.state.selection;
      return CX ? {
        update(XX) {
          if (XX.docChanged) {
            let RX = XX.changes.mapPos(XX.startState.doc.line(CX.line).from),
              fX = XX.state.doc.lineAt(RX);
            CX = {
              line: fX.number,
              col: CX.col,
              off: Math.min(CX.off, fX.length)
            }, aX = aX.map(XX.changes)
          }
        },
        get(RX, nX, AX) {
          let oX = pn(XX, RX);
          if (!oX) return aX;
          let iX = function(XX, RX, CX) {
            let aX = Math.min(RX.line, CX.line),
              nX = Math.max(RX.line, CX.line),
              AX = [];
            if (RX.off > Jn || CX.off > Jn || RX.col < 0 || CX.col < 0) {
              let oX = Math.min(RX.off, CX.off),
                iX = Math.max(RX.off, CX.off);
              for (let RX = aX; RX <= nX; RX++) {
                let CX = XX.doc.line(RX);
                CX.length <= iX && AX.push(fX.o.range(CX.from + oX, CX.to + iX))
              }
            } else {
              let oX = Math.min(RX.col, CX.col),
                iX = Math.max(RX.col, CX.col);
              for (let RX = aX; RX <= nX; RX++) {
                let CX = XX.doc.line(RX),
                  aX = (0, fX.cb)(CX.text, oX, XX.tabSize, !0);
                if (aX < 0) AX.push(fX.o.cursor(CX.to));
                else {
                  let RX = (0, fX.cb)(CX.text, iX, XX.tabSize);
                  AX.push(fX.o.range(CX.from + aX, CX.from + RX))
                }
              }
            }
            return AX
          }(XX.state, CX, oX);
          return iX.length ? AX ? fX.o.create(iX.concat(aX.Je)) : fX.o.create(iX) : aX
        }
      } : null
    }

    function Vn(XX) {
      let RX = (null === XX || void 0 === XX ? void 0 : XX.eventFilter) || (XX => XX.altKey && 0 == XX.button);
      return pa.mouseSelectionStyle.of(((XX, CX) => RX(CX) ? Bn(XX, CX) : null))
    }
    const Mn = {
        Alt: [18, XX => !!XX.altKey],
        Control: [17, XX => !!XX.ctrlKey],
        Shift: [16, XX => !!XX.shiftKey],
        Meta: [91, XX => !!XX.metaKey]
      },
      Un = {
        style: "cursor: crosshair"
      };

    function Fn() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [RX, CX] = Mn[XX.key || "Alt"],
        fX = gR.fromClass(class {
          constructor(XX) {
            this.view = XX, this.isDown = !1
          }
          set(XX) {
            this.isDown != XX && (this.isDown = XX, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(XX) {
              this.set(XX.keyCode == RX || CX(XX))
            },
            keyup(XX) {
              XX.keyCode != RX && CX(XX) || this.set(!1)
            },
            mousemove(XX) {
              this.set(CX(XX))
            }
          }
        });
      return [fX, pa.contentAttributes.of((XX => {
        var RX;
        return (null === (RX = XX.plugin(fX)) || void 0 === RX ? void 0 : RX.isDown) ? Un : null
      }))]
    }
    const xn = "-10000px";
    class yn {
      constructor(XX, RX, CX, fX) {
        this.facet = RX, this.createTooltipView = CX, this.removeTooltipView = fX, this.input = XX.state.facet(RX), this.tooltips = this.input.filter((XX => XX));
        let aX = null;
        this.tooltipViews = this.tooltips.map((XX => aX = CX(XX, aX)))
      }
      update(XX, RX) {
        var CX;
        let fX = XX.state.facet(this.facet),
          aX = fX.filter((XX => XX));
        if (fX === this.input) {
          for (let RX of this.tooltipViews) RX.update && RX.update(XX);
          return !1
        }
        let nX = [],
          AX = RX ? [] : null;
        for (let oX = 0; oX < aX.length; oX++) {
          let CX = aX[oX],
            fX = -1;
          if (CX) {
            for (let XX = 0; XX < this.tooltips.length; XX++) {
              let RX = this.tooltips[XX];
              RX && RX.create == CX.create && (fX = XX)
            }
            if (fX < 0) nX[oX] = this.createTooltipView(CX, oX ? nX[oX - 1] : null), AX && (AX[oX] = !!CX.above);
            else {
              let CX = nX[oX] = this.tooltipViews[fX];
              AX && (AX[oX] = RX[fX]), CX.update && CX.update(XX)
            }
          }
        }
        for (let oX of this.tooltipViews) nX.indexOf(oX) < 0 && (this.removeTooltipView(oX), null === (CX = oX.destroy) || void 0 === CX || CX.call(oX));
        return RX && (AX.forEach(((XX, CX) => RX[CX] = XX)), RX.length = AX.length), this.input = fX, this.tooltips = aX, this.tooltipViews = nX, !0
      }
    }

    function kn(XX) {
      let RX = XX.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: RX.clientHeight,
        right: RX.clientWidth
      }
    }
    const mn = fX.u.define({
        combine: XX => {
          var RX, CX, fX;
          return {
            position: zX.ios ? "absolute" : (null === (RX = XX.find((XX => XX.position))) || void 0 === RX ? void 0 : RX.position) || "fixed",
            parent: (null === (CX = XX.find((XX => XX.parent))) || void 0 === CX ? void 0 : CX.parent) || null,
            tooltipSpace: (null === (fX = XX.find((XX => XX.tooltipSpace))) || void 0 === fX ? void 0 : fX.tooltipSpace) || kn
          }
        }
      }),
      vn = new WeakMap,
      Kn = gR.fromClass(class {
        constructor(XX) {
          this.view = XX, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let RX = XX.state.facet(mn);
          this.position = RX.position, this.parent = RX.parent, this.classes = XX.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new yn(XX, In, ((XX, RX) => this.createTooltip(XX, RX)), (XX => {
            this.resizeObserver && this.resizeObserver.unobserve(XX.dom), XX.dom.remove()
          })), this.above = this.manager.tooltips.map((XX => !!XX.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((XX => {
            Date.now() > this.lastTransaction - 50 && XX.length > 0 && XX[XX.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), XX.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let XX of this.manager.tooltipViews) this.intersectionObserver.observe(XX.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(XX) {
          XX.transactions.length && (this.lastTransaction = Date.now());
          let RX = this.manager.update(XX, this.above);
          RX && this.observeIntersection();
          let CX = RX || XX.geometryChanged,
            fX = XX.state.facet(mn);
          if (fX.position != this.position && !this.madeAbsolute) {
            this.position = fX.position;
            for (let XX of this.manager.tooltipViews) XX.dom.style.position = this.position;
            CX = !0
          }
          if (fX.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = fX.parent, this.createContainer();
            for (let XX of this.manager.tooltipViews) this.container.appendChild(XX.dom);
            CX = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          CX && this.maybeMeasure()
        }
        createTooltip(XX, RX) {
          let CX = XX.create(this.view),
            fX = RX ? RX.dom : null;
          if (CX.dom.classList.add("cm-tooltip"), XX.arrow && !CX.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let XX = document.createElement("div");
            XX.className = "cm-tooltip-arrow", CX.dom.appendChild(XX)
          }
          return CX.dom.style.position = this.position, CX.dom.style.top = xn, CX.dom.style.left = "0px", this.container.insertBefore(CX.dom, fX), CX.mount && CX.mount(this.view), this.resizeObserver && this.resizeObserver.observe(CX.dom), CX
        }
        destroy() {
          var XX, RX, CX;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let fX of this.manager.tooltipViews) fX.dom.remove(), null === (XX = fX.destroy) || void 0 === XX || XX.call(fX);
          this.parent && this.container.remove(), null === (RX = this.resizeObserver) || void 0 === RX || RX.disconnect(), null === (CX = this.intersectionObserver) || void 0 === CX || CX.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let XX = 1,
            RX = 1,
            CX = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: XX
            } = this.manager.tooltipViews[0];
            if (zX.safari) {
              let RX = XX.getBoundingClientRect();
              CX = Math.abs(RX.top + 1e4) > 1 || Math.abs(RX.left) > 1
            } else CX = !!XX.offsetParent && XX.offsetParent != this.container.ownerDocument.body
          }
          if (CX || "absolute" == this.position)
            if (this.parent) {
              let CX = this.parent.getBoundingClientRect();
              CX.width && CX.height && (XX = CX.width / this.parent.offsetWidth, RX = CX.height / this.parent.offsetHeight)
            } else({
              scaleX: XX,
              scaleY: RX
            } = this.view.viewState);
          let fX = this.view.scrollDOM.getBoundingClientRect(),
            aX = oC(this.view);
          return {
            visible: {
              left: fX.left + aX.left,
              top: fX.top + aX.top,
              right: fX.right - aX.right,
              bottom: fX.bottom - aX.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((XX, RX) => {
              let CX = this.manager.tooltipViews[RX];
              return CX.getCoords ? CX.getCoords(XX.pos) : this.view.coordsAtPos(XX.pos)
            })),
            size: this.manager.tooltipViews.map((XX => {
              let {
                dom: RX
              } = XX;
              return RX.getBoundingClientRect()
            })),
            space: this.view.state.facet(mn).tooltipSpace(this.view),
            scaleX: XX,
            scaleY: RX,
            makeAbsolute: CX
          }
        }
        writeMeasure(XX) {
          var RX;
          if (XX.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let XX of this.manager.tooltipViews) XX.dom.style.position = "absolute"
          }
          let {
            visible: CX,
            space: fX,
            scaleX: aX,
            scaleY: nX
          } = XX, AX = [];
          for (let oX = 0; oX < this.manager.tooltips.length; oX++) {
            let iX = this.manager.tooltips[oX],
              LX = this.manager.tooltipViews[oX],
              {
                dom: cX
              } = LX,
              dX = XX.pos[oX],
              hX = XX.size[oX];
            if (!dX || !1 !== iX.clip && (dX.bottom <= Math.max(CX.top, fX.top) || dX.top >= Math.min(CX.bottom, fX.bottom) || dX.right < Math.max(CX.left, fX.left) - .1 || dX.left > Math.min(CX.right, fX.right) + .1)) {
              cX.style.top = xn;
              continue
            }
            let PX = iX.arrow ? LX.dom.querySelector(".cm-tooltip-arrow") : null,
              GX = PX ? 7 : 0,
              NX = hX.right - hX.left,
              eX = null !== (RX = vn.get(LX)) && void 0 !== RX ? RX : hX.bottom - hX.top,
              bX = LX.offset || Dn,
              QX = this.view.textDirection == LR.LTR,
              TX = hX.width > fX.right - fX.left ? QX ? fX.left : fX.right - hX.width : QX ? Math.max(fX.left, Math.min(dX.left - (PX ? 14 : 0) + bX.x, fX.right - NX)) : Math.min(Math.max(fX.left, dX.left - NX + (PX ? 14 : 0) - bX.x), fX.right - NX),
              uX = this.above[oX];
            !iX.strictSide && (uX ? dX.top - eX - GX - bX.y < fX.top : dX.bottom + eX + GX + bX.y > fX.bottom) && uX == fX.bottom - dX.bottom > dX.top - fX.top && (uX = this.above[oX] = !uX);
            let jX = (uX ? dX.top - fX.top : fX.bottom - dX.bottom) - GX;
            if (jX < eX && !1 !== LX.resize) {
              if (jX < this.view.defaultLineHeight) {
                cX.style.top = xn;
                continue
              }
              vn.set(LX, eX), cX.style.height = (eX = jX) / nX + "px"
            } else cX.style.height && (cX.style.height = "");
            let SX = uX ? dX.top - eX - GX - bX.y : dX.bottom + GX + bX.y,
              zX = TX + NX;
            if (!0 !== LX.overlap)
              for (let XX of AX) XX.left < zX && XX.right > TX && XX.top < SX + eX && XX.bottom > SX && (SX = uX ? XX.top - eX - 2 - GX : XX.bottom + GX + 2);
            if ("absolute" == this.position ? (cX.style.top = (SX - XX.parent.top) / nX + "px", qn(cX, (TX - XX.parent.left) / aX)) : (cX.style.top = SX / nX + "px", qn(cX, TX / aX)), PX) {
              let XX = dX.left + (QX ? bX.x : -bX.x) - (TX + 14 - 7);
              PX.style.left = XX / aX + "px"
            }!0 !== LX.overlap && AX.push({
              left: TX,
              top: SX,
              right: zX,
              bottom: SX + eX
            }), cX.classList.toggle("cm-tooltip-above", uX), cX.classList.toggle("cm-tooltip-below", !uX), LX.positioned && LX.positioned(XX.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let XX of this.manager.tooltipViews) XX.dom.style.top = xn
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function qn(XX, RX) {
      let CX = parseInt(XX.style.left, 10);
      (isNaN(CX) || Math.abs(RX - CX) > 1) && (XX.style.left = RX + "px")
    }
    const Yn = pa.baseTheme({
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
      Dn = {
        x: 0,
        y: 0
      },
      In = fX.u.define({
        enables: [Kn, Yn]
      }),
      wn = fX.u.define({
        combine: XX => XX.reduce(((XX, RX) => XX.concat(RX)), [])
      });
    class Hn {
      static create(XX) {
        return new Hn(XX)
      }
      constructor(XX) {
        this.view = XX, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new yn(XX, wn, ((XX, RX) => this.createHostedView(XX, RX)), (XX => XX.dom.remove()))
      }
      createHostedView(XX, RX) {
        let CX = XX.create(this.view);
        return CX.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(CX.dom, RX ? RX.dom.nextSibling : this.dom.firstChild), this.mounted && CX.mount && CX.mount(this.view), CX
      }
      mount(XX) {
        for (let RX of this.manager.tooltipViews) RX.mount && RX.mount(XX);
        this.mounted = !0
      }
      positioned(XX) {
        for (let RX of this.manager.tooltipViews) RX.positioned && RX.positioned(XX)
      }
      update(XX) {
        this.manager.update(XX)
      }
      destroy() {
        var XX;
        for (let RX of this.manager.tooltipViews) null === (XX = RX.destroy) || void 0 === XX || XX.call(RX)
      }
      passProp(XX) {
        let RX;
        for (let CX of this.manager.tooltipViews) {
          let fX = CX[XX];
          if (void 0 !== fX)
            if (void 0 === RX) RX = fX;
            else if (RX !== fX) return
        }
        return RX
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
    const sn = In.compute([wn], (XX => {
      let RX = XX.facet(wn);
      return 0 === RX.length ? null : {
        pos: Math.min(...RX.map((XX => XX.pos))),
        end: Math.max(...RX.map((XX => {
          var RX;
          return null !== (RX = XX.end) && void 0 !== RX ? RX : XX.pos
        }))),
        create: Hn.create,
        above: RX[0].above,
        arrow: RX.some((XX => XX.arrow))
      }
    }));
    class On {
      constructor(XX, RX, CX, fX, aX) {
        this.view = XX, this.source = RX, this.field = CX, this.setHover = fX, this.hoverTime = aX, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: XX.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), XX.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), XX.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let XX = Date.now() - this.lastMove.time;
        XX < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - XX) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: XX,
          lastMove: RX
        } = this, CX = XX.docView.tile.nearest(RX.target);
        if (!CX) return;
        let fX, aX = 1;
        if (CX.isWidget()) fX = CX.posAtStart;
        else {
          if (fX = XX.posAtCoords(RX), null == fX) return;
          let CX = XX.coordsAtPos(fX);
          if (!CX || RX.y < CX.top || RX.y > CX.bottom || RX.x < CX.left - XX.defaultCharacterWidth || RX.x > CX.right + XX.defaultCharacterWidth) return;
          let nX = XX.bidiSpans(XX.state.doc.lineAt(fX)).find((XX => XX.from <= fX && XX.to >= fX)),
            AX = nX && nX.dir == LR.RTL ? -1 : 1;
          aX = RX.x < CX.left ? -AX : AX
        }
        let nX = this.source(XX, fX, aX);
        if (null === nX || void 0 === nX ? void 0 : nX.then) {
          let RX = this.pending = {
            pos: fX
          };
          nX.then((CX => {
            this.pending == RX && (this.pending = null, !CX || Array.isArray(CX) && !CX.length || XX.dispatch({
              effects: this.setHover.of(Array.isArray(CX) ? CX : [CX])
            }))
          }), (RX => wR(XX.state, RX, "hover tooltip")))
        } else !nX || Array.isArray(nX) && !nX.length || XX.dispatch({
          effects: this.setHover.of(Array.isArray(nX) ? nX : [nX])
        })
      }
      get tooltip() {
        let XX = this.view.plugin(Kn),
          RX = XX ? XX.manager.tooltips.findIndex((XX => XX.create == Hn.create)) : -1;
        return RX > -1 ? XX.manager.tooltipViews[RX] : null
      }
      mousemove(XX) {
        var RX, CX;
        this.lastMove = {
          x: XX.clientX,
          y: XX.clientY,
          target: XX.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: fX,
          tooltip: aX
        } = this;
        if (fX.length && aX && ! function(XX, RX) {
            let CX, {
              left: fX,
              right: aX,
              top: nX,
              bottom: AX
            } = XX.getBoundingClientRect();
            if (CX = XX.querySelector(".cm-tooltip-arrow")) {
              let XX = CX.getBoundingClientRect();
              nX = Math.min(XX.top, nX), AX = Math.max(XX.bottom, AX)
            }
            return RX.clientX >= fX - gn && RX.clientX <= aX + gn && RX.clientY >= nX - gn && RX.clientY <= AX + gn
          }(aX.dom, XX) || this.pending) {
          let {
            pos: aX
          } = fX[0] || this.pending, nX = null !== (CX = null === (RX = fX[0]) || void 0 === RX ? void 0 : RX.end) && void 0 !== CX ? CX : aX;
          (aX == nX ? this.view.posAtCoords(this.lastMove) == aX : function(XX, RX, CX, fX, aX) {
            let nX = XX.scrollDOM.getBoundingClientRect(),
              AX = XX.documentTop + XX.documentPadding.top + XX.contentHeight;
            if (nX.left > fX || nX.right < fX || nX.top > aX || Math.min(nX.bottom, AX) < aX) return !1;
            let oX = XX.posAtCoords({
              x: fX,
              y: aX
            }, !1);
            return oX >= RX && oX <= CX
          }(this.view, aX, nX, XX.clientX, XX.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(XX) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: RX
        } = this;
        if (RX.length) {
          let {
            tooltip: RX
          } = this;
          RX && RX.dom.contains(XX.relatedTarget) ? this.watchTooltipLeave(RX.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(XX) {
        let RX = CX => {
          XX.removeEventListener("mouseleave", RX), this.active.length && !this.view.dom.contains(CX.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        XX.addEventListener("mouseleave", RX)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const gn = 4;

    function En(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        CX = fX.I.define(),
        aX = fX.L.define({
          create: () => [],
          update(XX, aX) {
            if (XX.length && (RX.hideOnChange && (aX.docChanged || aX.selection) ? XX = [] : RX.hideOn && (XX = XX.filter((XX => !RX.hideOn(aX, XX)))), aX.docChanged)) {
              let RX = [];
              for (let CX of XX) {
                let XX = aX.changes.mapPos(CX.pos, -1, fX.w.TrackDel);
                if (null != XX) {
                  let fX = Object.assign(Object.create(null), CX);
                  fX.pos = XX, null != fX.end && (fX.end = aX.changes.mapPos(fX.end)), RX.push(fX)
                }
              }
              XX = RX
            }
            for (let RX of aX.effects) RX.is(CX) && (XX = RX.value), RX.is(rn) && (XX = []);
            return XX
          },
          provide: XX => wn.from(XX)
        });
      return {
        active: aX,
        extension: [aX, gR.define((fX => new On(fX, XX, aX, CX, RX.hoverTime || 300))), sn]
      }
    }

    function tn(XX, RX) {
      let CX = XX.plugin(Kn);
      if (!CX) return null;
      let fX = CX.manager.tooltips.indexOf(RX);
      return fX < 0 ? null : CX.manager.tooltipViews[fX]
    }
    const rn = fX.I.define();
    const XA = fX.u.define({
      combine(XX) {
        let RX, CX;
        for (let fX of XX) RX = RX || fX.topContainer, CX = CX || fX.bottomContainer;
        return {
          topContainer: RX,
          bottomContainer: CX
        }
      }
    });

    function RA(XX, RX) {
      let CX = XX.plugin(CA),
        fX = CX ? CX.specs.indexOf(RX) : -1;
      return fX > -1 ? CX.panels[fX] : null
    }
    const CA = gR.fromClass(class {
      constructor(XX) {
        this.input = XX.state.facet(nA), this.specs = this.input.filter((XX => XX)), this.panels = this.specs.map((RX => RX(XX)));
        let RX = XX.state.facet(XA);
        this.top = new fA(XX, !0, RX.topContainer), this.bottom = new fA(XX, !1, RX.bottomContainer), this.top.sync(this.panels.filter((XX => XX.top))), this.bottom.sync(this.panels.filter((XX => !XX.top)));
        for (let CX of this.panels) CX.dom.classList.add("cm-panel"), CX.mount && CX.mount()
      }
      update(XX) {
        let RX = XX.state.facet(XA);
        this.top.container != RX.topContainer && (this.top.sync([]), this.top = new fA(XX.view, !0, RX.topContainer)), this.bottom.container != RX.bottomContainer && (this.bottom.sync([]), this.bottom = new fA(XX.view, !1, RX.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let CX = XX.state.facet(nA);
        if (CX != this.input) {
          let RX = CX.filter((XX => XX)),
            fX = [],
            aX = [],
            nX = [],
            AX = [];
          for (let CX of RX) {
            let RX, oX = this.specs.indexOf(CX);
            oX < 0 ? (RX = CX(XX.view), AX.push(RX)) : (RX = this.panels[oX], RX.update && RX.update(XX)), fX.push(RX), (RX.top ? aX : nX).push(RX)
          }
          this.specs = RX, this.panels = fX, this.top.sync(aX), this.bottom.sync(nX);
          for (let XX of AX) XX.dom.classList.add("cm-panel"), XX.mount && XX.mount()
        } else
          for (let fX of this.panels) fX.update && fX.update(XX)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: XX => pa.scrollMargins.of((RX => {
        let CX = RX.plugin(XX);
        return CX && {
          top: CX.top.scrollMargin(),
          bottom: CX.bottom.scrollMargin()
        }
      }))
    });
    class fA {
      constructor(XX, RX, CX) {
        this.view = XX, this.top = RX, this.container = CX, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(XX) {
        for (let RX of this.panels) RX.destroy && XX.indexOf(RX) < 0 && RX.destroy();
        this.panels = XX, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let XX = this.container || this.view.dom;
          XX.insertBefore(this.dom, this.top ? XX.firstChild : null)
        }
        let XX = this.dom.firstChild;
        for (let RX of this.panels)
          if (RX.dom.parentNode == this.dom) {
            for (; XX != RX.dom;) XX = aA(XX);
            XX = XX.nextSibling
          } else this.dom.insertBefore(RX.dom, XX);
        for (; XX;) XX = aA(XX)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let XX of this.classes.split(" ")) XX && this.container.classList.remove(XX);
          for (let XX of (this.classes = this.view.themeClasses).split(" ")) XX && this.container.classList.add(XX)
        }
      }
    }

    function aA(XX) {
      let RX = XX.nextSibling;
      return XX.remove(), RX
    }
    const nA = fX.u.define({
      enables: CA
    });

    function AA(XX, RX) {
      let CX, aX = new Promise((XX => CX = XX)),
        nX = XX => function(XX, RX, CX) {
          let fX = RX.content ? RX.content(XX, (() => AX(null))) : null;
          if (!fX) {
            if (fX = (0, dX.b)("form"), RX.input) {
              let XX = (0, dX.b)("input", RX.input);
              /^(text|password|number|email|tel|url)$/.test(XX.type) && XX.classList.add("cm-textfield"), XX.name || (XX.name = "input"), fX.appendChild((0, dX.b)("label", (RX.label || "") + ": ", XX))
            } else fX.appendChild(document.createTextNode(RX.label || ""));
            fX.appendChild(document.createTextNode(" ")), fX.appendChild((0, dX.b)("button", {
              class: "cm-button",
              type: "submit"
            }, RX.submitLabel || "OK"))
          }
          let aX = "FORM" == fX.nodeName ? [fX] : fX.querySelectorAll("form");
          for (let oX = 0; oX < aX.length; oX++) {
            let XX = aX[oX];
            XX.addEventListener("keydown", (RX => {
              27 == RX.keyCode ? (RX.preventDefault(), AX(null)) : 13 == RX.keyCode && (RX.preventDefault(), AX(XX))
            })), XX.addEventListener("submit", (RX => {
              RX.preventDefault(), AX(XX)
            }))
          }
          let nX = (0, dX.b)("div", fX, (0, dX.b)("button", {
            onclick: () => AX(null),
            "aria-label": XX.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          RX.class && (nX.className = RX.class);

          function AX(RX) {
            nX.contains(nX.ownerDocument.activeElement) && XX.focus(), CX(RX)
          }
          return nX.classList.add("cm-dialog"), {
            dom: nX,
            top: RX.top,
            mount: () => {
              if (RX.focus) {
                let XX;
                XX = "string" == typeof RX.focus ? fX.querySelector(RX.focus) : fX.querySelector("input") || fX.querySelector("button"), XX && "select" in XX ? XX.select() : XX && "focus" in XX && XX.focus()
              }
            }
          }
        }(XX, RX, CX);
      XX.state.field(oA, !1) ? XX.dispatch({
        effects: iA.of(nX)
      }) : XX.dispatch({
        effects: fX.I.appendConfig.of(oA.init((() => [nX])))
      });
      let AX = LA.of(nX);
      return {
        close: AX,
        result: aX.then((RX => ((XX.win.queueMicrotask || (RX => XX.win.setTimeout(RX, 10)))((() => {
          XX.state.field(oA).indexOf(nX) > -1 && XX.dispatch({
            effects: AX
          })
        })), RX)))
      }
    }
    const oA = fX.L.define({
        create: () => [],
        update(XX, RX) {
          for (let CX of RX.effects) CX.is(iA) ? XX = [CX.value].concat(XX) : CX.is(LA) && (XX = XX.filter((XX => XX != CX.value)));
          return XX
        },
        provide: XX => nA.computeN([XX], (RX => RX.field(XX)))
      }),
      iA = fX.I.define(),
      LA = fX.I.define();
    class cA extends fX.H {
      compare(XX) {
        return this == XX || this.constructor == XX.constructor && this.eq(XX)
      }
      eq(XX) {
        return !1
      }
      destroy(XX) {}
    }
    cA.prototype.elementClass = "", cA.prototype.toDOM = void 0, cA.prototype.mapMode = fX.w.TrackBefore, cA.prototype.startSide = cA.prototype.endSide = -1, cA.prototype.point = !0;
    const dA = fX.u.define(),
      hA = fX.u.define(),
      PA = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => fX.D.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      GA = fX.u.define();

    function NA(XX) {
      return [bA(), GA.of({
        ...PA,
        ...XX
      })]
    }
    const eA = fX.u.define({
      combine: XX => XX.some((XX => XX))
    });

    function bA(XX) {
      let RX = [QA];
      return XX && !1 === XX.fixed && RX.push(eA.of(!0)), RX
    }
    const QA = gR.fromClass(class {
      constructor(XX) {
        this.view = XX, this.domAfter = null, this.prevViewport = XX.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = XX.state.facet(GA).map((RX => new SA(XX, RX))), this.fixed = !XX.state.facet(eA);
        for (let RX of this.gutters) "after" == RX.config.side ? this.getDOMAfter().appendChild(RX.dom) : this.dom.appendChild(RX.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), XX.scrollDOM.insertBefore(this.dom, XX.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(XX) {
        if (this.updateGutters(XX)) {
          let RX = this.prevViewport,
            CX = XX.view.viewport,
            fX = Math.min(RX.to, CX.to) - Math.max(RX.from, CX.from);
          this.syncGutters(fX < .8 * (CX.to - CX.from))
        }
        if (XX.geometryChanged) {
          let XX = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = XX, this.domAfter && (this.domAfter.style.minHeight = XX)
        }
        this.view.state.facet(eA) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = XX.view.viewport
      }
      syncGutters(XX) {
        let RX = this.dom.nextSibling;
        XX && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let CX = fX.D.iter(this.view.state.facet(dA), this.view.viewport.from),
          aX = [],
          nX = this.gutters.map((XX => new jA(XX, this.view.viewport, -this.view.documentPadding.top)));
        for (let fX of this.view.viewportLineBlocks)
          if (aX.length && (aX = []), Array.isArray(fX.type)) {
            let XX = !0;
            for (let RX of fX.type)
              if (RX.type == MX.Text && XX) {
                uA(CX, aX, RX.from);
                for (let XX of nX) XX.line(this.view, RX, aX);
                XX = !1
              } else if (RX.widget)
              for (let XX of nX) XX.widget(this.view, RX)
          } else if (fX.type == MX.Text) {
          uA(CX, aX, fX.from);
          for (let XX of nX) XX.line(this.view, fX, aX)
        } else if (fX.widget)
          for (let XX of nX) XX.widget(this.view, fX);
        for (let fX of nX) fX.finish();
        XX && (this.view.scrollDOM.insertBefore(this.dom, RX), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(XX) {
        let RX = XX.startState.facet(GA),
          CX = XX.state.facet(GA),
          aX = XX.docChanged || XX.heightChanged || XX.viewportChanged || !fX.D.eq(XX.startState.facet(dA), XX.state.facet(dA), XX.view.viewport.from, XX.view.viewport.to);
        if (RX == CX)
          for (let fX of this.gutters) fX.update(XX) && (aX = !0);
        else {
          aX = !0;
          let fX = [];
          for (let aX of CX) {
            let CX = RX.indexOf(aX);
            CX < 0 ? fX.push(new SA(this.view, aX)) : (this.gutters[CX].update(XX), fX.push(this.gutters[CX]))
          }
          for (let XX of this.gutters) XX.dom.remove(), fX.indexOf(XX) < 0 && XX.destroy();
          for (let XX of fX) "after" == XX.config.side ? this.getDOMAfter().appendChild(XX.dom) : this.dom.appendChild(XX.dom);
          this.gutters = fX
        }
        return aX
      }
      destroy() {
        for (let XX of this.gutters) XX.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: XX => pa.scrollMargins.of((RX => {
        let CX = RX.plugin(XX);
        if (!CX || 0 == CX.gutters.length || !CX.fixed) return null;
        let fX = CX.dom.offsetWidth * RX.scaleX,
          aX = CX.domAfter ? CX.domAfter.offsetWidth * RX.scaleX : 0;
        return RX.textDirection == LR.LTR ? {
          left: fX,
          right: aX
        } : {
          right: fX,
          left: aX
        }
      }))
    });

    function TA(XX) {
      return Array.isArray(XX) ? XX : [XX]
    }

    function uA(XX, RX, CX) {
      for (; XX.value && XX.from <= CX;) XX.from == CX && RX.push(XX.value), XX.next()
    }
    class jA {
      constructor(XX, RX, CX) {
        this.gutter = XX, this.height = CX, this.i = 0, this.cursor = fX.D.iter(XX.markers, RX.from)
      }
      addElement(XX, RX, CX) {
        let {
          gutter: fX
        } = this, aX = (RX.top - this.height) / XX.scaleY, nX = RX.height / XX.scaleY;
        if (this.i == fX.elements.length) {
          let RX = new zA(XX, nX, aX, CX);
          fX.elements.push(RX), fX.dom.appendChild(RX.dom)
        } else fX.elements[this.i].update(XX, nX, aX, CX);
        this.height = RX.bottom, this.i++
      }
      line(XX, RX, CX) {
        let fX = [];
        uA(this.cursor, fX, RX.from), CX.length && (fX = fX.concat(CX));
        let aX = this.gutter.config.lineMarker(XX, RX, fX);
        aX && fX.unshift(aX);
        let nX = this.gutter;
        (0 != fX.length || nX.config.renderEmptyElements) && this.addElement(XX, RX, fX)
      }
      widget(XX, RX) {
        let CX = this.gutter.config.widgetMarker(XX, RX.widget, RX),
          fX = CX ? [CX] : null;
        for (let aX of XX.state.facet(hA)) {
          let CX = aX(XX, RX.widget, RX);
          CX && (fX || (fX = [])).push(CX)
        }
        fX && this.addElement(XX, RX, fX)
      }
      finish() {
        let XX = this.gutter;
        for (; XX.elements.length > this.i;) {
          let RX = XX.elements.pop();
          XX.dom.removeChild(RX.dom), RX.destroy()
        }
      }
    }
    class SA {
      constructor(XX, RX) {
        this.view = XX, this.config = RX, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let CX in RX.domEventHandlers) this.dom.addEventListener(CX, (fX => {
          let aX, nX = fX.target;
          if (nX != this.dom && this.dom.contains(nX)) {
            for (; nX.parentNode != this.dom;) nX = nX.parentNode;
            let XX = nX.getBoundingClientRect();
            aX = (XX.top + XX.bottom) / 2
          } else aX = fX.clientY;
          let AX = XX.lineBlockAtHeight(aX - XX.documentTop);
          RX.domEventHandlers[CX](XX, AX, fX) && fX.preventDefault()
        }));
        this.markers = TA(RX.markers(XX)), RX.initialSpacer && (this.spacer = new zA(XX, 0, 0, [RX.initialSpacer(XX)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(XX) {
        let RX = this.markers;
        if (this.markers = TA(this.config.markers(XX.view)), this.spacer && this.config.updateSpacer) {
          let RX = this.config.updateSpacer(this.spacer.markers[0], XX);
          RX != this.spacer.markers[0] && this.spacer.update(XX.view, 0, 0, [RX])
        }
        let CX = XX.view.viewport;
        return !fX.D.eq(this.markers, RX, CX.from, CX.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(XX)
      }
      destroy() {
        for (let XX of this.elements) XX.destroy()
      }
    }
    class zA {
      constructor(XX, RX, CX, fX) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(XX, RX, CX, fX)
      }
      update(XX, RX, CX, fX) {
        this.height != RX && (this.height = RX, this.dom.style.height = RX + "px"), this.above != CX && (this.dom.style.marginTop = (this.above = CX) ? CX + "px" : ""),
          function(XX, RX) {
            if (XX.length != RX.length) return !1;
            for (let CX = 0; CX < XX.length; CX++)
              if (!XX[CX].compare(RX[CX])) return !1;
            return !0
          }(this.markers, fX) || this.setMarkers(XX, fX)
      }
      setMarkers(XX, RX) {
        let CX = "cm-gutterElement",
          fX = this.dom.firstChild;
        for (let aX = 0, nX = 0;;) {
          let AX = nX,
            oX = aX < RX.length ? RX[aX++] : null,
            iX = !1;
          if (oX) {
            let XX = oX.elementClass;
            XX && (CX += " " + XX);
            for (let RX = nX; RX < this.markers.length; RX++)
              if (this.markers[RX].compare(oX)) {
                AX = RX, iX = !0;
                break
              }
          } else AX = this.markers.length;
          for (; nX < AX;) {
            let XX = this.markers[nX++];
            if (XX.toDOM) {
              XX.destroy(fX);
              let RX = fX.nextSibling;
              fX.remove(), fX = RX
            }
          }
          if (!oX) break;
          oX.toDOM && (iX ? fX = fX.nextSibling : this.dom.insertBefore(oX.toDOM(XX), fX)), iX && nX++
        }
        this.dom.className = CX, this.markers = RX
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const WA = fX.u.define(),
      ZA = fX.u.define(),
      JA = fX.u.define({
        combine: XX => (0, fX.W)(XX, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(XX, RX) {
            let CX = Object.assign({}, XX);
            for (let fX in RX) {
              let XX = CX[fX],
                aX = RX[fX];
              CX[fX] = XX ? (RX, CX, fX) => XX(RX, CX, fX) || aX(RX, CX, fX) : aX
            }
            return CX
          }
        })
      });
    class pA extends cA {
      constructor(XX) {
        super(), this.number = XX
      }
      eq(XX) {
        return this.number == XX.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function BA(XX, RX) {
      return XX.state.facet(JA).formatNumber(RX, XX.state)
    }
    const VA = GA.compute([JA], (XX => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: XX => XX.state.facet(WA),
      lineMarker: (XX, RX, CX) => CX.some((XX => XX.toDOM)) ? null : new pA(BA(XX, XX.state.doc.lineAt(RX.from).number)),
      widgetMarker: (XX, RX, CX) => {
        for (let fX of XX.state.facet(ZA)) {
          let aX = fX(XX, RX, CX);
          if (aX) return aX
        }
        return null
      },
      lineMarkerChange: XX => XX.startState.facet(JA) != XX.state.facet(JA),
      initialSpacer: XX => new pA(BA(XX, UA(XX.state.doc.lines))),
      updateSpacer(XX, RX) {
        let CX = BA(RX.view, UA(RX.view.state.doc.lines));
        return CX == XX.number ? XX : new pA(CX)
      },
      domEventHandlers: XX.facet(JA).domEventHandlers,
      side: "before"
    })));

    function MA() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [JA.of(XX), bA(), VA]
    }

    function UA(XX) {
      let RX = 9;
      for (; RX < XX;) RX = 10 * RX + 9;
      return RX
    }
    const FA = new class extends cA {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      xA = dA.compute(["selection"], (XX => {
        let RX = [],
          CX = -1;
        for (let fX of XX.selection.Je) {
          let aX = XX.doc.lineAt(fX.head).from;
          aX > CX && (CX = aX, RX.push(FA.range(aX)))
        }
        return fX.D.of(RX)
      }));

    function yA() {
      return xA
    }
  },
  53759: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX,
      f: () => PX,
      h: () => AX,
      i: () => cX,
      m: () => LX,
      n: () => FX,
      r: () => yX,
      s: () => xX,
      v: () => GX
    });
    const fX = 1024;
    let aX = 0;
    class nX {
      constructor(XX, RX) {
        this.from = XX, this.to = RX
      }
    }
    class AX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = aX++, this.perNode = !!XX.perNode, this.deserialize = XX.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = XX.combine || null
      }
      add(XX) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof XX && (XX = LX.match(XX)), RX => {
          let CX = XX(RX);
          return void 0 === CX ? null : [this, CX]
        }
      }
    }
    AX.closedBy = new AX({
      deserialize: XX => XX.split(" ")
    }), AX.openedBy = new AX({
      deserialize: XX => XX.split(" ")
    }), AX.group = new AX({
      deserialize: XX => XX.split(" ")
    }), AX.isolate = new AX({
      deserialize: XX => {
        if (XX && "rtl" != XX && "ltr" != XX && "auto" != XX) throw new RangeError("Invalid value for isolate: " + XX);
        return XX || "auto"
      }
    }), AX.contextHash = new AX({
      perNode: !0
    }), AX.lookAhead = new AX({
      perNode: !0
    }), AX.mounted = new AX({
      perNode: !0
    });
    class oX {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = XX, this.overlay = RX, this.parser = CX, this.bracketed = fX
      }
      static get(XX) {
        return XX && XX.props && XX.props[AX.mounted.id]
      }
    }
    const iX = Object.create(null);
    class LX {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = XX, this.props = RX, this.id = CX, this.flags = fX
      }
      static define(XX) {
        let RX = XX.props && XX.props.length ? Object.create(null) : iX,
          CX = (XX.top ? 1 : 0) | (XX.skipped ? 2 : 0) | (XX.error ? 4 : 0) | (null == XX.name ? 8 : 0),
          fX = new LX(XX.name || "", RX, XX.id, CX);
        if (XX.props)
          for (let aX of XX.props)
            if (Array.isArray(aX) || (aX = aX(fX)), aX) {
              if (aX[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              RX[aX[0].id] = aX[1]
            } return fX
      }
      prop(XX) {
        return this.props[XX.id]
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
      is(XX) {
        if ("string" == typeof XX) {
          if (this.name == XX) return !0;
          let RX = this.prop(AX.group);
          return !!RX && RX.indexOf(XX) > -1
        }
        return this.id == XX
      }
      static match(XX) {
        let RX = Object.create(null);
        for (let CX in XX)
          for (let fX of CX.split(" ")) RX[fX] = XX[CX];
        return XX => {
          for (let CX = XX.prop(AX.group), fX = -1; fX < (CX ? CX.length : 0); fX++) {
            let aX = RX[fX < 0 ? XX.name : CX[fX]];
            if (aX) return aX
          }
        }
      }
    }
    LX.none = new LX("", Object.create(null), 0, 8);
    class cX {
      constructor(XX) {
        this.types = XX;
        for (let RX = 0; RX < XX.length; RX++)
          if (XX[RX].id != RX) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let XX = [];
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        for (let aX of this.types) {
          let RX = null;
          for (let XX of CX) {
            let CX = XX(aX);
            if (CX) {
              RX || (RX = Object.assign({}, aX.props));
              let XX = CX[1],
                fX = CX[0];
              fX.combine && fX.id in RX && (XX = fX.combine(RX[fX.id], XX)), RX[fX.id] = XX
            }
          }
          XX.push(RX ? new LX(aX.name, RX, aX.id, aX.flags) : aX)
        }
        return new cX(XX)
      }
    }
    const dX = new WeakMap,
      hX = new WeakMap;
    var PX;
    ! function(XX) {
      XX[XX.ExcludeBuffers = 1] = "ExcludeBuffers", XX[XX.IncludeAnonymous = 2] = "IncludeAnonymous", XX[XX.IgnoreMounts = 4] = "IgnoreMounts", XX[XX.IgnoreOverlays = 8] = "IgnoreOverlays", XX[XX.EnterBracketed = 16] = "EnterBracketed"
    }(PX || (PX = {}));
    class GX {
      constructor(XX, RX, CX, fX, aX) {
        if (this.type = XX, this.children = RX, this.positions = CX, this.length = fX, this.props = null, aX && aX.length) {
          this.props = Object.create(null);
          for (let [XX, RX] of aX) this.props["number" == typeof XX ? XX : XX.id] = RX
        }
      }
      toString() {
        let XX = oX.get(this);
        if (XX && !XX.overlay) return XX.tree.toString();
        let RX = "";
        for (let CX of this.children) {
          let XX = CX.toString();
          XX && (RX && (RX += ","), RX += XX)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (RX.length ? "(" + RX + ")" : "") : RX
      }
      cursor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new pX(this.topNode, XX)
      }
      cursorAt(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = dX.get(this) || this.topNode,
          fX = new pX(CX);
        return fX.moveTo(XX, RX), dX.set(this, fX._tree), fX
      }
      get topNode() {
        return new uX(this, 0, 0, null)
      }
      resolve(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = QX(dX.get(this) || this.topNode, XX, RX, !1);
        return dX.set(this, CX), CX
      }
      resolveInner(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = QX(hX.get(this) || this.topNode, XX, RX, !0);
        return hX.set(this, CX), CX
      }
      resolveStack(XX) {
        return function(XX, RX, CX) {
          let fX = XX.resolveInner(RX, CX),
            aX = null;
          for (let nX = fX instanceof uX ? fX : fX.context.parent; nX; nX = nX.parent)
            if (nX.index < 0) {
              let XX = nX.parent;
              (aX || (aX = [fX])).push(XX.resolve(RX, CX)), nX = XX
            } else {
              let XX = oX.get(nX.tree);
              if (XX && XX.overlay && XX.overlay[0].from <= RX && XX.overlay[XX.overlay.length - 1].to >= RX) {
                let AX = new uX(XX.tree, XX.overlay[0].from + nX.from, -1, nX);
                (aX || (aX = [fX])).push(QX(AX, RX, CX, !1))
              }
            } return aX ? ZX(aX) : fX
        }(this, XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(XX) {
        let {
          enter: RX,
          leave: CX,
          from: fX = 0,
          to: aX = this.length
        } = XX, nX = XX.mode || 0, AX = (nX & PX.IncludeAnonymous) > 0;
        for (let oX = this.cursor(nX | PX.IncludeAnonymous);;) {
          let XX = !1;
          if (oX.from <= aX && oX.to >= fX && (!AX && oX.type.isAnonymous || !1 !== RX(oX))) {
            if (oX.firstChild()) continue;
            XX = !0
          }
          for (; XX && CX && (AX || !oX.type.isAnonymous) && CX(oX), !oX.nextSibling();) {
            if (!oX.parent()) return;
            XX = !0
          }
        }
      }
      prop(XX) {
        return XX.perNode ? this.props ? this.props[XX.id] : void 0 : this.type.prop(XX)
      }
      get propValues() {
        let XX = [];
        if (this.props)
          for (let RX in this.props) XX.push([+RX, this.props[RX]]);
        return XX
      }
      balance() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : UX(LX.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((XX, RX, CX) => new GX(this.type, XX, RX, CX, this.propValues)), XX.makeTree || ((XX, RX, CX) => new GX(LX.none, XX, RX, CX)))
      }
      static build(XX) {
        return function(XX) {
          var RX;
          let {
            buffer: CX,
            nodeSet: aX,
            maxBufferLength: nX = fX,
            reused: oX = [],
            minRepeatType: iX = aX.types.length
          } = XX, LX = Array.isArray(CX) ? new NX(CX, CX.length) : CX, cX = aX.types, dX = 0, hX = 0;

          function PX(XX, RX, CX, fX, AX, GX) {
            let {
              id: NX,
              start: zX,
              end: WX,
              size: ZX
            } = LX, JX = hX, pX = dX;
            if (ZX < 0) {
              if (LX.next(), -1 == ZX) {
                let RX = oX[NX];
                return CX.push(RX), void fX.push(zX - XX)
              }
              if (-3 == ZX) return void(dX = NX);
              if (-4 == ZX) return void(hX = NX);
              throw new RangeError(`Unrecognized record size: ${ZX}`)
            }
            let BX, VX, MX = cX[NX],
              FX = zX - XX;
            if (WX - zX <= nX && (VX = jX(LX.pos - RX, AX))) {
              let RX = new Uint16Array(VX.size - VX.skip),
                CX = LX.pos - VX.size,
                fX = RX.length;
              for (; LX.pos > CX;) fX = SX(VX.start, RX, fX);
              BX = new eX(RX, WX - VX.start, aX), FX = VX.start - XX
            } else {
              let XX = LX.pos - ZX;
              LX.next();
              let RX = [],
                CX = [],
                fX = NX >= iX ? NX : -1,
                aX = 0,
                AX = WX;
              for (; LX.pos > XX;) fX >= 0 && LX.id == fX && LX.size >= 0 ? (LX.end <= AX - nX && (TX(RX, CX, zX, aX, LX.end, AX, fX, JX, pX), aX = RX.length, AX = LX.end), LX.next()) : GX > 2500 ? bX(zX, XX, RX, CX) : PX(zX, XX, RX, CX, fX, GX + 1);
              if (fX >= 0 && aX > 0 && aX < RX.length && TX(RX, CX, zX, aX, zX, AX, fX, JX, pX), RX.reverse(), CX.reverse(), fX > -1 && aX > 0) {
                let XX = QX(MX, pX);
                BX = UX(MX, RX, CX, 0, RX.length, 0, WX - zX, XX, XX)
              } else BX = uX(MX, RX, CX, WX - zX, JX - WX, pX)
            }
            CX.push(BX), fX.push(FX)
          }

          function bX(XX, RX, CX, fX) {
            let AX = [],
              oX = 0,
              iX = -1;
            for (; LX.pos > RX;) {
              let {
                id: XX,
                start: RX,
                end: CX,
                size: fX
              } = LX;
              if (fX > 4) LX.next();
              else {
                if (iX > -1 && RX < iX) break;
                iX < 0 && (iX = CX - nX), AX.push(XX, RX, CX), oX++, LX.next()
              }
            }
            if (oX) {
              let RX = new Uint16Array(4 * oX),
                nX = AX[AX.length - 2];
              for (let XX = AX.length - 3, CX = 0; XX >= 0; XX -= 3) RX[CX++] = AX[XX], RX[CX++] = AX[XX + 1] - nX, RX[CX++] = AX[XX + 2] - nX, RX[CX++] = CX;
              CX.push(new eX(RX, AX[2] - nX, aX)), fX.push(nX - XX)
            }
          }

          function QX(XX, RX) {
            return (CX, fX, aX) => {
              let nX, oX, iX = 0,
                LX = CX.length - 1;
              if (LX >= 0 && (nX = CX[LX]) instanceof GX) {
                if (!LX && nX.type == XX && nX.length == aX) return nX;
                (oX = nX.prop(AX.lookAhead)) && (iX = fX[LX] + nX.length + oX)
              }
              return uX(XX, CX, fX, aX, iX, RX)
            }
          }

          function TX(XX, RX, CX, fX, nX, AX, oX, iX, LX) {
            let cX = [],
              dX = [];
            for (; XX.length > fX;) cX.push(XX.pop()), dX.push(RX.pop() + CX - nX);
            XX.push(uX(aX.types[oX], cX, dX, AX - nX, iX - AX, LX)), RX.push(nX - CX)
          }

          function uX(XX, RX, CX, fX, aX, nX, oX) {
            if (nX) {
              let XX = [AX.contextHash, nX];
              oX = oX ? [XX].concat(oX) : [XX]
            }
            if (aX > 25) {
              let XX = [AX.lookAhead, aX];
              oX = oX ? [XX].concat(oX) : [XX]
            }
            return new GX(XX, RX, CX, fX, oX)
          }

          function jX(XX, RX) {
            let CX = LX.fork(),
              fX = 0,
              aX = 0,
              AX = 0,
              oX = CX.end - nX,
              cX = {
                size: 0,
                start: 0,
                skip: 0
              };
            XX: for (let nX = CX.pos - XX; CX.pos > nX;) {
              let XX = CX.size;
              if (CX.id == RX && XX >= 0) {
                cX.size = fX, cX.start = aX, cX.skip = AX, AX += 4, fX += 4, CX.next();
                continue
              }
              let LX = CX.pos - XX;
              if (XX < 0 || LX < nX || CX.start < oX) break;
              let dX = CX.id >= iX ? 4 : 0,
                hX = CX.start;
              for (CX.next(); CX.pos > LX;) {
                if (CX.size < 0) {
                  if (-3 != CX.size && -4 != CX.size) break XX;
                  dX += 4
                } else CX.id >= iX && (dX += 4);
                CX.next()
              }
              aX = hX, fX += XX, AX += dX
            }
            return (RX < 0 || fX == XX) && (cX.size = fX, cX.start = aX, cX.skip = AX), cX.size > 4 ? cX : void 0
          }

          function SX(XX, RX, CX) {
            let {
              id: fX,
              start: aX,
              end: nX,
              size: AX
            } = LX;
            if (LX.next(), AX >= 0 && fX < iX) {
              let oX = CX;
              if (AX > 4) {
                let fX = LX.pos - (AX - 4);
                for (; LX.pos > fX;) CX = SX(XX, RX, CX)
              }
              RX[--CX] = oX, RX[--CX] = nX - XX, RX[--CX] = aX - XX, RX[--CX] = fX
            } else - 3 == AX ? dX = fX : -4 == AX && (hX = fX);
            return CX
          }
          let zX = [],
            WX = [];
          for (; LX.pos > 0;) PX(XX.start || 0, XX.bufferStart || 0, zX, WX, -1, 0);
          let ZX = null !== (RX = XX.length) && void 0 !== RX ? RX : zX.length ? WX[0] + zX[0].length : 0;
          return new GX(cX[XX.topID], zX.reverse(), WX.reverse(), ZX)
        }(XX)
      }
    }
    GX.empty = new GX(LX.none, [], [], 0);
    class NX {
      constructor(XX, RX) {
        this.buffer = XX, this.index = RX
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
        return new NX(this.buffer, this.index)
      }
    }
    class eX {
      constructor(XX, RX, CX) {
        this.buffer = XX, this.length = RX, this.set = CX
      }
      get type() {
        return LX.none
      }
      toString() {
        let XX = [];
        for (let RX = 0; RX < this.buffer.length;) XX.push(this.childString(RX)), RX = this.buffer[RX + 3];
        return XX.join(",")
      }
      childString(XX) {
        let RX = this.buffer[XX],
          CX = this.buffer[XX + 3],
          fX = this.set.types[RX],
          aX = fX.name;
        if (/\W/.test(aX) && !fX.isError && (aX = JSON.stringify(aX)), CX == (XX += 4)) return aX;
        let nX = [];
        for (; XX < CX;) nX.push(this.childString(XX)), XX = this.buffer[XX + 3];
        return aX + "(" + nX.join(",") + ")"
      }
      findChild(XX, RX, CX, fX, aX) {
        let {
          buffer: nX
        } = this, AX = -1;
        for (let oX = XX; oX != RX && !(bX(aX, fX, nX[oX + 1], nX[oX + 2]) && (AX = oX, CX > 0)); oX = nX[oX + 3]);
        return AX
      }
      slice(XX, RX, CX) {
        let fX = this.buffer,
          aX = new Uint16Array(RX - XX),
          nX = 0;
        for (let AX = XX, oX = 0; AX < RX;) {
          aX[oX++] = fX[AX++], aX[oX++] = fX[AX++] - CX;
          let RX = aX[oX++] = fX[AX++] - CX;
          aX[oX++] = fX[AX++] - XX, nX = Math.max(nX, RX)
        }
        return new eX(aX, nX, this.set)
      }
    }

    function bX(XX, RX, CX, fX) {
      switch (XX) {
        case -2:
          return CX < RX;
        case -1:
          return fX >= RX && CX < RX;
        case 0:
          return CX < RX && fX > RX;
        case 1:
          return CX <= RX && fX > RX;
        case 2:
          return fX > RX;
        case 4:
          return !0
      }
    }

    function QX(XX, RX, CX, fX) {
      for (var aX; XX.from == XX.to || (CX < 1 ? XX.from >= RX : XX.from > RX) || (CX > -1 ? XX.to <= RX : XX.to < RX);) {
        let RX = !fX && XX instanceof uX && XX.index < 0 ? null : XX.parent;
        if (!RX) return XX;
        XX = RX
      }
      let nX = fX ? 0 : PX.IgnoreOverlays;
      if (fX)
        for (let AX = XX, oX = AX.parent; oX; AX = oX, oX = AX.parent) AX instanceof uX && AX.index < 0 && (null === (aX = oX.enter(RX, CX, nX)) || void 0 === aX ? void 0 : aX.from) != AX.from && (XX = oX);
      for (;;) {
        let fX = XX.enter(RX, CX, nX);
        if (!fX) return XX;
        XX = fX
      }
    }
    class TX {
      cursor() {
        return new pX(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(XX) {
        let RX = jX(this, XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return RX.length ? RX[0] : null
      }
      getChildren(XX) {
        return jX(this, XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(XX) {
        return QX(this, XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(XX) {
        return QX(this, XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(XX) {
        return SX(this.parent, XX)
      }
      enterUnfinishedNodesBefore(XX) {
        let RX = this.childBefore(XX),
          CX = this;
        for (; RX;) {
          let XX = RX.lastChild;
          if (!XX || XX.to != RX.to) break;
          XX.type.isError && XX.from == XX.to ? (CX = RX, RX = XX.prevSibling) : RX = XX
        }
        return CX
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class uX extends TX {
      constructor(XX, RX, CX, fX) {
        super(), this._tree = XX, this.from = RX, this.index = CX, this._parent = fX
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
      nextChild(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let nX = this;;) {
          for (let {
              children: AX,
              positions: iX
            } = nX._tree, LX = RX > 0 ? AX.length : -1; XX != LX; XX += RX) {
            let LX, cX = AX[XX],
              dX = iX[XX] + nX.from;
            if (aX & PX.EnterBracketed && cX instanceof GX && (LX = oX.get(cX)) && !LX.overlay && LX.bracketed && CX >= dX && CX <= dX + cX.length || bX(fX, CX, dX, dX + cX.length))
              if (cX instanceof eX) {
                if (aX & PX.ExcludeBuffers) continue;
                let AX = cX.findChild(0, cX.buffer.length, RX, CX - dX, fX);
                if (AX > -1) return new WX(new zX(nX, cX, XX, dX), null, AX)
              } else if (aX & PX.IncludeAnonymous || !cX.type.isAnonymous || BX(cX)) {
              let AX;
              if (!(aX & PX.IgnoreMounts) && (AX = oX.get(cX)) && !AX.overlay) return new uX(AX.tree, dX, XX, nX);
              let iX = new uX(cX, dX, XX, nX);
              return aX & PX.IncludeAnonymous || !iX.type.isAnonymous ? iX : iX.nextChild(RX < 0 ? cX.children.length - 1 : 0, RX, CX, fX, aX)
            }
          }
          if (aX & PX.IncludeAnonymous || !nX.type.isAnonymous) return null;
          if (XX = nX.index >= 0 ? nX.index + RX : RX < 0 ? -1 : nX._parent._tree.children.length, nX = nX._parent, !nX) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(XX) {
        return this.nextChild(0, 1, XX, 2)
      }
      childBefore(XX) {
        return this.nextChild(this._tree.children.length - 1, -1, XX, -2)
      }
      prop(XX) {
        return this._tree.prop(XX)
      }
      enter(XX, RX) {
        let CX, fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(fX & PX.IgnoreOverlays) && (CX = oX.get(this._tree)) && CX.overlay) {
          let aX = XX - this.from,
            nX = fX & PX.EnterBracketed && CX.bracketed;
          for (let {
              from: XX,
              to: fX
            }
            of CX.overlay)
            if ((RX > 0 || nX ? XX <= aX : XX < aX) && (RX < 0 || nX ? fX >= aX : fX > aX)) return new uX(CX.tree, CX.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, XX, RX, fX)
      }
      nextSignificantParent() {
        let XX = this;
        for (; XX.type.isAnonymous && XX._parent;) XX = XX._parent;
        return XX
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

    function jX(XX, RX, CX, fX) {
      let aX = XX.cursor(),
        nX = [];
      if (!aX.firstChild()) return nX;
      if (null != CX)
        for (let AX = !1; !AX;)
          if (AX = aX.type.is(CX), !aX.nextSibling()) return nX;
      for (;;) {
        if (null != fX && aX.type.is(fX)) return nX;
        if (aX.type.is(RX) && nX.push(aX.node), !aX.nextSibling()) return null == fX ? nX : []
      }
    }

    function SX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RX.length - 1;
      for (let fX = XX; CX >= 0; fX = fX.parent) {
        if (!fX) return !1;
        if (!fX.type.isAnonymous) {
          if (RX[CX] && RX[CX] != fX.name) return !1;
          CX--
        }
      }
      return !0
    }
    class zX {
      constructor(XX, RX, CX, fX) {
        this.parent = XX, this.buffer = RX, this.index = CX, this.start = fX
      }
    }
    class WX extends TX {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(XX, RX, CX) {
        super(), this.context = XX, this._parent = RX, this.index = CX, this.type = XX.buffer.set.types[XX.buffer.buffer[CX]]
      }
      child(XX, RX, CX) {
        let {
          buffer: fX
        } = this.context, aX = fX.findChild(this.index + 4, fX.buffer[this.index + 3], XX, RX - this.context.start, CX);
        return aX < 0 ? null : new WX(this.context, this, aX)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(XX) {
        return this.child(1, XX, 2)
      }
      childBefore(XX) {
        return this.child(-1, XX, -2)
      }
      prop(XX) {
        return this.type.prop(XX)
      }
      enter(XX, RX) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & PX.ExcludeBuffers) return null;
        let {
          buffer: CX
        } = this.context, fX = CX.findChild(this.index + 4, CX.buffer[this.index + 3], RX > 0 ? 1 : -1, XX - this.context.start, RX);
        return fX < 0 ? null : new WX(this.context, this, fX)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(XX) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + XX, XX, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: XX
        } = this.context, RX = XX.buffer[this.index + 3];
        return RX < (this._parent ? XX.buffer[this._parent.index + 3] : XX.buffer.length) ? new WX(this.context, this._parent, RX) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: XX
        } = this.context, RX = this._parent ? this._parent.index + 4 : 0;
        return this.index == RX ? this.externalSibling(-1) : new WX(this.context, this._parent, XX.findChild(RX, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let XX = [],
          RX = [],
          {
            buffer: CX
          } = this.context,
          fX = this.index + 4,
          aX = CX.buffer[this.index + 3];
        if (aX > fX) {
          let nX = CX.buffer[this.index + 1];
          XX.push(CX.slice(fX, aX, nX)), RX.push(0)
        }
        return new GX(this.type, XX, RX, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function ZX(XX) {
      if (!XX.length) return null;
      let RX = 0,
        CX = XX[0];
      for (let nX = 1; nX < XX.length; nX++) {
        let fX = XX[nX];
        (fX.from > CX.from || fX.to < CX.to) && (CX = fX, RX = nX)
      }
      let fX = CX instanceof uX && CX.index < 0 ? null : CX.parent,
        aX = XX.slice();
      return fX ? aX[RX] = fX : aX.splice(RX, 1), new JX(aX, CX)
    }
    class JX {
      constructor(XX, RX) {
        this.heads = XX, this.node = RX
      }
      get next() {
        return ZX(this.heads)
      }
    }
    class pX {
      get name() {
        return this.type.name
      }
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = RX & ~PX.EnterBracketed, XX instanceof uX) this.yieldNode(XX);
        else {
          this._tree = XX.context.parent, this.buffer = XX.context;
          for (let RX = XX._parent; RX; RX = RX._parent) this.stack.unshift(RX.index);
          this.bufferNode = XX, this.yieldBuf(XX.index)
        }
      }
      yieldNode(XX) {
        return !!XX && (this._tree = XX, this.type = XX.type, this.from = XX.from, this.to = XX.to, !0)
      }
      yieldBuf(XX, RX) {
        this.index = XX;
        let {
          start: CX,
          buffer: fX
        } = this.buffer;
        return this.type = RX || fX.set.types[fX.buffer[XX]], this.from = CX + fX.buffer[XX + 1], this.to = CX + fX.buffer[XX + 2], !0
      }
      yield(XX) {
        return !!XX && (XX instanceof uX ? (this.buffer = null, this.yieldNode(XX)) : (this.buffer = XX.context, this.yieldBuf(XX.index, XX.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(XX, RX, CX) {
        if (!this.buffer) return this.yield(this._tree.nextChild(XX < 0 ? this._tree._tree.children.length - 1 : 0, XX, RX, CX, this.mode));
        let {
          buffer: fX
        } = this.buffer, aX = fX.findChild(this.index + 4, fX.buffer[this.index + 3], XX, RX - this.buffer.start, CX);
        return !(aX < 0) && (this.stack.push(this.index), this.yieldBuf(aX))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(XX) {
        return this.enterChild(1, XX, 2)
      }
      childBefore(XX) {
        return this.enterChild(-1, XX, -2)
      }
      enter(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(CX & PX.ExcludeBuffers) && this.enterChild(1, XX, RX) : this.yield(this._tree.enter(XX, RX, CX))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & PX.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let XX = this.mode & PX.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(XX)
      }
      sibling(XX) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + XX, XX, 0, 4, this.mode));
        let {
          buffer: RX
        } = this.buffer, CX = this.stack.length - 1;
        if (XX < 0) {
          let XX = CX < 0 ? 0 : this.stack[CX] + 4;
          if (this.index != XX) return this.yieldBuf(RX.findChild(XX, this.index, -1, 0, 4))
        } else {
          let XX = RX.buffer[this.index + 3];
          if (XX < (CX < 0 ? RX.buffer.length : RX.buffer[this.stack[CX] + 3])) return this.yieldBuf(XX)
        }
        return CX < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + XX, XX, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(XX) {
        let RX, CX, {
          buffer: fX
        } = this;
        if (fX) {
          if (XX > 0) {
            if (this.index < fX.buffer.buffer.length) return !1
          } else
            for (let XX = 0; XX < this.index; XX++)
              if (fX.buffer.buffer[XX + 3] < this.index) return !1;
          ({
            index: RX,
            parent: CX
          } = fX)
        } else({
          index: RX,
          _parent: CX
        } = this._tree);
        for (; CX;
          ({
            index: RX,
            _parent: CX
          } = CX))
          if (RX > -1)
            for (let fX = RX + XX, aX = XX < 0 ? -1 : CX._tree.children.length; fX != aX; fX += XX) {
              let XX = CX._tree.children[fX];
              if (this.mode & PX.IncludeAnonymous || XX instanceof eX || !XX.type.isAnonymous || BX(XX)) return !1
            }
        return !0
      }
      move(XX, RX) {
        if (RX && this.enterChild(XX, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(XX)) return !0;
          if (this.atLastNode(XX) || !this.parent()) return !1
        }
      }
      next() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, XX)
      }
      prev() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, XX)
      }
      moveTo(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (RX < 1 ? this.from >= XX : this.from > XX) || (RX > -1 ? this.to <= XX : this.to < XX)) && this.parent(););
        for (; this.enterChild(1, XX, RX););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let XX = this.bufferNode,
          RX = null,
          CX = 0;
        if (XX && XX.context == this.buffer) XX: for (let fX = this.index, aX = this.stack.length; aX >= 0;) {
          for (let nX = XX; nX; nX = nX._parent)
            if (nX.index == fX) {
              if (fX == this.index) return nX;
              RX = nX, CX = aX + 1;
              break XX
            } fX = this.stack[--aX]
        }
        for (let fX = CX; fX < this.stack.length; fX++) RX = new WX(this.buffer, RX, this.stack[fX]);
        return this.bufferNode = new WX(this.buffer, RX, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(XX, RX) {
        for (let CX = 0;;) {
          let fX = !1;
          if (this.type.isAnonymous || !1 !== XX(this)) {
            if (this.firstChild()) {
              CX++;
              continue
            }
            this.type.isAnonymous || (fX = !0)
          }
          for (;;) {
            if (fX && RX && RX(this), fX = this.type.isAnonymous, !CX) return;
            if (this.nextSibling()) break;
            this.parent(), CX--, fX = !0
          }
        }
      }
      matchContext(XX) {
        if (!this.buffer) return SX(this.node.parent, XX);
        let {
          buffer: RX
        } = this.buffer, {
          types: CX
        } = RX.set;
        for (let fX = XX.length - 1, aX = this.stack.length - 1; fX >= 0; aX--) {
          if (aX < 0) return SX(this._tree, XX, fX);
          let nX = CX[RX.buffer[this.stack[aX]]];
          if (!nX.isAnonymous) {
            if (XX[fX] && XX[fX] != nX.name) return !1;
            fX--
          }
        }
        return !0
      }
    }

    function BX(XX) {
      return XX.children.some((XX => XX instanceof eX || !XX.type.isAnonymous || BX(XX)))
    }
    const VX = new WeakMap;

    function MX(XX, RX) {
      if (!XX.isAnonymous || RX instanceof eX || RX.type != XX) return 1;
      let CX = VX.get(RX);
      if (null == CX) {
        CX = 1;
        for (let fX of RX.children) {
          if (fX.type != XX || !(fX instanceof GX)) {
            CX = 1;
            break
          }
          CX += MX(XX, fX)
        }
        VX.set(RX, CX)
      }
      return CX
    }

    function UX(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
      let LX = 0;
      for (let PX = fX; PX < aX; PX++) LX += MX(XX, RX[PX]);
      let cX = Math.ceil(1.5 * LX / 8),
        dX = [],
        hX = [];
      return function RX(CX, fX, aX, AX, oX) {
        for (let LX = aX; LX < AX;) {
          let aX = LX,
            PX = fX[LX],
            GX = MX(XX, CX[LX]);
          for (LX++; LX < AX; LX++) {
            let RX = MX(XX, CX[LX]);
            if (GX + RX >= cX) break;
            GX += RX
          }
          if (LX == aX + 1) {
            if (GX > cX) {
              let XX = CX[aX];
              RX(XX.children, XX.positions, 0, XX.children.length, fX[aX] + oX);
              continue
            }
            dX.push(CX[aX])
          } else {
            let RX = fX[LX - 1] + CX[LX - 1].length - PX;
            dX.push(UX(XX, CX, fX, aX, LX, PX, RX, null, iX))
          }
          hX.push(PX + oX - nX)
        }
      }(RX, CX, fX, aX, 0), (oX || iX)(dX, hX, AX)
    }
    class FX {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(XX, RX, CX) {
        let fX = this.map.get(XX);
        fX || this.map.set(XX, fX = new Map), fX.set(RX, CX)
      }
      getBuffer(XX, RX) {
        let CX = this.map.get(XX);
        return CX && CX.get(RX)
      }
      set(XX, RX) {
        XX instanceof WX ? this.setBuffer(XX.context.buffer, XX.index, RX) : XX instanceof uX && this.map.set(XX.tree, RX)
      }
      get(XX) {
        return XX instanceof WX ? this.getBuffer(XX.context.buffer, XX.index) : XX instanceof uX ? this.map.get(XX.tree) : void 0
      }
      cursorSet(XX, RX) {
        XX.buffer ? this.setBuffer(XX.buffer.buffer, XX.index, RX) : this.map.set(XX.tree, RX)
      }
      cursorGet(XX) {
        return XX.buffer ? this.getBuffer(XX.buffer.buffer, XX.index) : this.map.get(XX.tree)
      }
    }
    class xX {
      constructor(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = XX, this.to = RX, this.tree = CX, this.offset = fX, this.open = (aX ? 1 : 0) | (nX ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = [new xX(0, XX.length, XX, 0, !1, CX)];
        for (let aX of RX) aX.to > XX.length && fX.push(aX);
        return fX
      }
      static applyChanges(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!RX.length) return XX;
        let fX = [],
          aX = 1,
          nX = XX.length ? XX[0] : null;
        for (let AX = 0, oX = 0, iX = 0;; AX++) {
          let LX = AX < RX.length ? RX[AX] : null,
            cX = LX ? LX.fromA : 1e9;
          if (cX - oX >= CX)
            for (; nX && nX.from < cX;) {
              let RX = nX;
              if (oX >= RX.from || cX <= RX.to || iX) {
                let XX = Math.max(RX.from, oX) - iX,
                  CX = Math.min(RX.to, cX) - iX;
                RX = XX >= CX ? null : new xX(XX, CX, RX.tree, RX.offset + iX, AX > 0, !!LX)
              }
              if (RX && fX.push(RX), nX.to > cX) break;
              nX = aX < XX.length ? XX[aX++] : null
            }
          if (!LX) break;
          oX = LX.toA, iX = LX.toA - LX.toB
        }
        return fX
      }
    }
    class yX {
      startParse(XX, RX, CX) {
        return "string" == typeof XX && (XX = new kX(XX)), CX = CX ? CX.length ? CX.map((XX => new nX(XX.from, XX.to))) : [new nX(0, 0)] : [new nX(0, XX.length)], this.createParse(XX, RX || [], CX)
      }
      parse(XX, RX, CX) {
        let fX = this.startParse(XX, RX, CX);
        for (;;) {
          let XX = fX.advance();
          if (XX) return XX
        }
      }
    }
    class kX {
      constructor(XX) {
        this.string = XX
      }
      get length() {
        return this.string.length
      }
      chunk(XX) {
        return this.string.slice(XX)
      }
      get lineChunks() {
        return !1
      }
      read(XX, RX) {
        return this.string.slice(XX, RX)
      }
    }
    new AX({
      perNode: !0
    })
  },
  53765: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => hX,
      f: () => iX,
      j: () => dX,
      m: () => VX
    });
    var fX = CX(53759);
    let aX = 0;
    class nX {
      constructor(XX, RX, CX, fX) {
        this.name = XX, this.set = RX, this.base = CX, this.modified = fX, this.id = aX++
      }
      toString() {
        let {
          name: XX
        } = this;
        for (let RX of this.modified) RX.name && (XX = `${RX.name}(${XX})`);
        return XX
      }
      static define(XX, RX) {
        let CX = "string" == typeof XX ? XX : "?";
        if (XX instanceof nX && (RX = XX), null === RX || void 0 === RX ? void 0 : RX.base) throw new Error("Can not derive from a modified tag");
        let fX = new nX(CX, [], null, []);
        if (fX.set.push(fX), RX)
          for (let aX of RX.set) fX.set.push(aX);
        return fX
      }
      static defineModifier(XX) {
        let RX = new oX(XX);
        return XX => XX.modified.indexOf(RX) > -1 ? XX : oX.get(XX.base || XX, XX.modified.concat(RX).sort(((XX, RX) => XX.id - RX.id)))
      }
    }
    let AX = 0;
    class oX {
      constructor(XX) {
        this.name = XX, this.instances = [], this.id = AX++
      }
      static get(XX, RX) {
        if (!RX.length) return XX;
        let CX = RX[0].instances.find((CX => {
          return CX.base == XX && (fX = RX, aX = CX.modified, fX.length == aX.length && fX.every(((XX, RX) => XX == aX[RX])));
          var fX, aX
        }));
        if (CX) return CX;
        let fX = [],
          aX = new nX(XX.name, fX, XX, RX);
        for (let nX of RX) nX.instances.push(aX);
        let AX = function(XX) {
          let RX = [
            []
          ];
          for (let CX = 0; CX < XX.length; CX++)
            for (let fX = 0, aX = RX.length; fX < aX; fX++) RX.push(RX[fX].concat(XX[CX]));
          return RX.sort(((XX, RX) => RX.length - XX.length))
        }(RX);
        for (let nX of XX.set)
          if (!nX.modified.length)
            for (let XX of AX) fX.push(oX.get(nX, XX));
        return aX
      }
    }

    function iX(XX) {
      let RX = Object.create(null);
      for (let CX in XX) {
        let fX = XX[CX];
        Array.isArray(fX) || (fX = [fX]);
        for (let XX of CX.split(" "))
          if (XX) {
            let CX = [],
              aX = 2,
              nX = XX;
            for (let RX = 0;;) {
              if ("..." == nX && RX > 0 && RX + 3 == XX.length) {
                aX = 1;
                break
              }
              let fX = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(nX);
              if (!fX) throw new RangeError("Invalid path: " + XX);
              if (CX.push("*" == fX[0] ? "" : '"' == fX[0][0] ? JSON.parse(fX[0]) : fX[0]), RX += fX[0].length, RX == XX.length) break;
              let AX = XX[RX++];
              if (RX == XX.length && "!" == AX) {
                aX = 0;
                break
              }
              if ("/" != AX) throw new RangeError("Invalid path: " + XX);
              nX = XX.slice(RX)
            }
            let AX = CX.length - 1,
              oX = CX[AX];
            if (!oX) throw new RangeError("Invalid path: " + XX);
            let iX = new cX(fX, aX, AX > 0 ? CX.slice(0, AX) : null);
            RX[oX] = iX.sort(RX[oX])
          }
      }
      return LX.add(RX)
    }
    const LX = new fX.h({
      combine(XX, RX) {
        let CX, fX, aX;
        for (; XX || RX;) {
          if (!XX || RX && XX.depth >= RX.depth ? (aX = RX, RX = RX.next) : (aX = XX, XX = XX.next), CX && CX.mode == aX.mode && !aX.context && !CX.context) continue;
          let nX = new cX(aX.tags, aX.mode, aX.context);
          CX ? CX.next = nX : fX = nX, CX = nX
        }
        return fX
      }
    });
    class cX {
      constructor(XX, RX, CX, fX) {
        this.tags = XX, this.mode = RX, this.context = CX, this.next = fX
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(XX) {
        return !XX || XX.depth < this.depth ? (this.next = XX, this) : (XX.next = this.sort(XX.next), XX)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function dX(XX, RX) {
      let CX = Object.create(null);
      for (let nX of XX)
        if (Array.isArray(nX.tag))
          for (let XX of nX.tag) CX[XX.id] = nX.class;
        else CX[nX.tag.id] = nX.class;
      let {
        scope: fX,
        all: aX = null
      } = RX || {};
      return {
        style: XX => {
          let RX = aX;
          for (let fX of XX)
            for (let XX of fX.set) {
              let fX = CX[XX.id];
              if (fX) {
                RX = RX ? RX + " " + fX : fX;
                break
              }
            }
          return RX
        },
        scope: fX
      }
    }

    function hX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : XX.length,
        nX = new PX(fX, Array.isArray(RX) ? RX : [RX], CX);
      nX.highlightRange(XX.cursor(), fX, aX, "", nX.highlighters), nX.flush(aX)
    }
    cX.empty = new cX([], 2, null);
    class PX {
      constructor(XX, RX, CX) {
        this.at = XX, this.highlighters = RX, this.span = CX, this.class = ""
      }
      startSpan(XX, RX) {
        RX != this.class && (this.flush(XX), XX > this.at && (this.at = XX), this.class = RX)
      }
      flush(XX) {
        XX > this.at && this.class && this.span(this.at, XX, this.class)
      }
      highlightRange(XX, RX, CX, aX, nX) {
        let {
          type: AX,
          from: oX,
          to: iX
        } = XX;
        if (oX >= CX || iX <= RX) return;
        AX.isTop && (nX = this.highlighters.filter((XX => !XX.scope || XX.scope(AX))));
        let dX = aX,
          hX = function(XX) {
            let RX = XX.type.prop(LX);
            for (; RX && RX.context && !XX.matchContext(RX.context);) RX = RX.next;
            return RX || null
          }(XX) || cX.empty,
          PX = function(XX, RX) {
            let CX = null;
            for (let fX of XX) {
              let XX = fX.style(RX);
              XX && (CX = CX ? CX + " " + XX : XX)
            }
            return CX
          }(nX, hX.tags);
        if (PX && (dX && (dX += " "), dX += PX, 1 == hX.mode && (aX += (aX ? " " : "") + PX)), this.startSpan(Math.max(RX, oX), dX), hX.opaque) return;
        let GX = XX.tree && XX.tree.prop(fX.h.mounted);
        if (GX && GX.overlay) {
          let fX = XX.node.enter(GX.overlay[0].from + oX, 1),
            AX = this.highlighters.filter((XX => !XX.scope || XX.scope(GX.tree.type))),
            LX = XX.firstChild();
          for (let cX = 0, hX = oX;; cX++) {
            let PX = cX < GX.overlay.length ? GX.overlay[cX] : null,
              NX = PX ? PX.from + oX : iX,
              eX = Math.max(RX, hX),
              bX = Math.min(CX, NX);
            if (eX < bX && LX)
              for (; XX.from < bX && (this.highlightRange(XX, eX, bX, aX, nX), this.startSpan(Math.min(bX, XX.to), dX), !(XX.to >= NX) && XX.nextSibling()););
            if (!PX || NX > CX) break;
            hX = PX.to + oX, hX > RX && (this.highlightRange(fX.cursor(), Math.max(RX, PX.from + oX), Math.min(CX, hX), "", AX), this.startSpan(Math.min(CX, hX), dX))
          }
          LX && XX.parent()
        } else if (XX.firstChild()) {
          GX && (aX = "");
          do {
            if (!(XX.to <= RX)) {
              if (XX.from >= CX) break;
              this.highlightRange(XX, RX, CX, aX, nX), this.startSpan(Math.min(CX, XX.to), dX)
            }
          } while (XX.nextSibling());
          XX.parent()
        }
      }
    }
    const GX = nX.define,
      NX = GX(),
      eX = GX(),
      bX = GX(eX),
      QX = GX(eX),
      TX = GX(),
      uX = GX(TX),
      jX = GX(TX),
      SX = GX(),
      zX = GX(SX),
      WX = GX(),
      ZX = GX(),
      JX = GX(),
      pX = GX(JX),
      BX = GX(),
      VX = {
        comment: NX,
        lineComment: GX(NX),
        blockComment: GX(NX),
        docComment: GX(NX),
        name: eX,
        variableName: GX(eX),
        typeName: bX,
        tagName: GX(bX),
        propertyName: QX,
        attributeName: GX(QX),
        className: GX(eX),
        labelName: GX(eX),
        namespace: GX(eX),
        macroName: GX(eX),
        literal: TX,
        string: uX,
        docString: GX(uX),
        character: GX(uX),
        attributeValue: GX(uX),
        number: jX,
        integer: GX(jX),
        float: GX(jX),
        bool: GX(TX),
        regexp: GX(TX),
        escape: GX(TX),
        color: GX(TX),
        url: GX(TX),
        keyword: WX,
        self: GX(WX),
        null: GX(WX),
        atom: GX(WX),
        unit: GX(WX),
        modifier: GX(WX),
        operatorKeyword: GX(WX),
        controlKeyword: GX(WX),
        definitionKeyword: GX(WX),
        moduleKeyword: GX(WX),
        operator: ZX,
        derefOperator: GX(ZX),
        arithmeticOperator: GX(ZX),
        logicOperator: GX(ZX),
        bitwiseOperator: GX(ZX),
        compareOperator: GX(ZX),
        updateOperator: GX(ZX),
        definitionOperator: GX(ZX),
        typeOperator: GX(ZX),
        controlOperator: GX(ZX),
        punctuation: JX,
        separator: GX(JX),
        bracket: pX,
        angleBracket: GX(pX),
        squareBracket: GX(pX),
        paren: GX(pX),
        brace: GX(pX),
        content: SX,
        heading: zX,
        heading1: GX(zX),
        heading2: GX(zX),
        heading3: GX(zX),
        heading4: GX(zX),
        heading5: GX(zX),
        heading6: GX(zX),
        contentSeparator: GX(SX),
        list: GX(SX),
        quote: GX(SX),
        emphasis: GX(SX),
        strong: GX(SX),
        link: GX(SX),
        monospace: GX(SX),
        strikethrough: GX(SX),
        inserted: GX(),
        deleted: GX(),
        changed: GX(),
        invalid: GX(),
        meta: BX,
        documentMeta: GX(BX),
        annotation: GX(BX),
        processingInstruction: GX(BX),
        definition: nX.defineModifier("definition"),
        constant: nX.defineModifier("constant"),
        function: nX.defineModifier("function"),
        standard: nX.defineModifier("standard"),
        local: nX.defineModifier("local"),
        special: nX.defineModifier("special")
      };
    for (let MX in VX) {
      let XX = VX[MX];
      XX instanceof nX && (XX.name = MX)
    }
    dX([{
      tag: VX.link,
      class: "tok-link"
    }, {
      tag: VX.heading,
      class: "tok-heading"
    }, {
      tag: VX.emphasis,
      class: "tok-emphasis"
    }, {
      tag: VX.strong,
      class: "tok-strong"
    }, {
      tag: VX.keyword,
      class: "tok-keyword"
    }, {
      tag: VX.atom,
      class: "tok-atom"
    }, {
      tag: VX.bool,
      class: "tok-bool"
    }, {
      tag: VX.url,
      class: "tok-url"
    }, {
      tag: VX.labelName,
      class: "tok-labelName"
    }, {
      tag: VX.inserted,
      class: "tok-inserted"
    }, {
      tag: VX.deleted,
      class: "tok-deleted"
    }, {
      tag: VX.literal,
      class: "tok-literal"
    }, {
      tag: VX.string,
      class: "tok-string"
    }, {
      tag: VX.number,
      class: "tok-number"
    }, {
      tag: [VX.regexp, VX.escape, VX.special(VX.string)],
      class: "tok-string2"
    }, {
      tag: VX.variableName,
      class: "tok-variableName"
    }, {
      tag: VX.local(VX.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: VX.definition(VX.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: VX.special(VX.variableName),
      class: "tok-variableName2"
    }, {
      tag: VX.definition(VX.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: VX.typeName,
      class: "tok-typeName"
    }, {
      tag: VX.namespace,
      class: "tok-namespace"
    }, {
      tag: VX.className,
      class: "tok-className"
    }, {
      tag: VX.macroName,
      class: "tok-macroName"
    }, {
      tag: VX.propertyName,
      class: "tok-propertyName"
    }, {
      tag: VX.operator,
      class: "tok-operator"
    }, {
      tag: VX.comment,
      class: "tok-comment"
    }, {
      tag: VX.meta,
      class: "tok-meta"
    }, {
      tag: VX.invalid,
      class: "tok-invalid"
    }, {
      tag: VX.punctuation,
      class: "tok-punctuation"
    }])
  },
  53774: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oX.h,
      g: () => AX.x,
      i: () => AX.I,
      k: () => AX.L,
      n: () => oX.o,
      q: () => zC,
      s: () => oX.R,
      u: () => oX.nb
    });
    var fX = CX(1528),
      aX = CX(1526),
      nX = CX(58),
      AX = CX(53734),
      oX = CX(53743),
      iX = CX(53750),
      LX = CX(53759);

    function cX(XX, RX) {
      return CX => {
        let {
          state: fX,
          dispatch: aX
        } = CX;
        if (fX.readOnly) return !1;
        let nX = XX(RX, fX);
        return !!nX && (aX(fX.update(nX)), !0)
      }
    }
    const dX = cX(bX, 0),
      hX = cX(eX, 0),
      PX = cX(((XX, RX) => eX(XX, RX, function(XX) {
        let RX = [];
        for (let CX of XX.selection.Je) {
          let fX = XX.doc.lineAt(CX.from),
            aX = CX.to <= fX.to ? fX : XX.doc.lineAt(CX.to);
          aX.from > fX.from && aX.from == CX.to && (aX = CX.to == fX.to + 1 ? fX : XX.doc.lineAt(CX.to - 1));
          let nX = RX.length - 1;
          nX >= 0 && RX[nX].to > fX.from ? RX[nX].to = aX.to : RX.push({
            from: fX.from + /^\s*/.exec(fX.text)[0].length,
            to: aX.to
          })
        }
        return RX
      }(RX))), 0);

    function GX(XX, RX) {
      let CX = XX.languageDataAt("commentTokens", RX, 1);
      return CX.length ? CX[0] : {}
    }
    const NX = 50;

    function eX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RX.selection.Je,
        fX = CX.map((XX => GX(RX, XX.from).block));
      if (!fX.every((XX => XX))) return null;
      let aX = CX.map(((XX, CX) => function(XX, RX, CX, fX) {
        let aX, nX, {
            open: AX,
            close: oX
          } = RX,
          iX = XX.sliceDoc(CX - NX, CX),
          LX = XX.sliceDoc(fX, fX + NX),
          cX = /\s*$/.exec(iX)[0].length,
          dX = /^\s*/.exec(LX)[0].length,
          hX = iX.length - cX;
        if (iX.slice(hX - AX.length, hX) == AX && LX.slice(dX, dX + oX.length) == oX) return {
          open: {
            pos: CX - cX,
            margin: cX && 1
          },
          close: {
            pos: fX + dX,
            margin: dX && 1
          }
        };
        fX - CX <= 2 * NX ? aX = nX = XX.sliceDoc(CX, fX) : (aX = XX.sliceDoc(CX, CX + NX), nX = XX.sliceDoc(fX - NX, fX));
        let PX = /^\s*/.exec(aX)[0].length,
          GX = /\s*$/.exec(nX)[0].length,
          eX = nX.length - GX - oX.length;
        return aX.slice(PX, PX + AX.length) == AX && nX.slice(eX, eX + oX.length) == oX ? {
          open: {
            pos: CX + PX + AX.length,
            margin: /\s/.test(aX.charAt(PX + AX.length)) ? 1 : 0
          },
          close: {
            pos: fX - GX - oX.length,
            margin: /\s/.test(nX.charAt(eX - 1)) ? 1 : 0
          }
        } : null
      }(RX, fX[CX], XX.from, XX.to)));
      if (2 != XX && !aX.every((XX => XX))) return {
        changes: RX.changes(CX.map(((XX, RX) => aX[RX] ? [] : [{
          from: XX.from,
          insert: fX[RX].open + " "
        }, {
          from: XX.to,
          insert: " " + fX[RX].close
        }])))
      };
      if (1 != XX && aX.some((XX => XX))) {
        let XX = [];
        for (let RX, CX = 0; CX < aX.length; CX++)
          if (RX = aX[CX]) {
            let aX = fX[CX],
              {
                open: nX,
                close: AX
              } = RX;
            XX.push({
              from: nX.pos - aX.open.length,
              to: nX.pos + nX.margin
            }, {
              from: AX.pos - AX.margin,
              to: AX.pos + aX.close.length
            })
          } return {
          changes: XX
        }
      }
      return null
    }

    function bX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RX.selection.Je,
        fX = [],
        aX = -1;
      XX: for (let {
          from: nX,
          to: AX
        }
        of CX) {
        let XX, CX = fX.length,
          oX = 1e9;
        for (let iX = nX; iX <= AX;) {
          let CX = RX.doc.lineAt(iX);
          if (void 0 == XX && (XX = GX(RX, CX.from).line, !XX)) continue XX;
          if (CX.from > aX && (nX == AX || AX > CX.from)) {
            aX = CX.from;
            let RX = /^\s*/.exec(CX.text)[0].length,
              nX = RX == CX.length,
              AX = CX.text.slice(RX, RX + XX.length) == XX ? RX : -1;
            RX < CX.text.length && RX < oX && (oX = RX), fX.push({
              line: CX,
              comment: AX,
              token: XX,
              indent: RX,
              empty: nX,
              single: !1
            })
          }
          iX = CX.to + 1
        }
        if (oX < 1e9)
          for (let RX = CX; RX < fX.length; RX++) fX[RX].indent < fX[RX].line.text.length && (fX[RX].indent = oX);
        fX.length == CX + 1 && (fX[CX].single = !0)
      }
      if (2 != XX && fX.some((XX => XX.comment < 0 && (!XX.empty || XX.single)))) {
        let XX = [];
        for (let {
            line: RX,
            token: aX,
            indent: nX,
            empty: AX,
            single: oX
          }
          of fX) !oX && AX || XX.push({
          from: RX.from + nX,
          insert: aX + " "
        });
        let CX = RX.changes(XX);
        return {
          changes: CX,
          selection: RX.selection.map(CX, 1)
        }
      }
      if (1 != XX && fX.some((XX => XX.comment >= 0))) {
        let XX = [];
        for (let {
            line: RX,
            comment: CX,
            token: aX
          }
          of fX)
          if (CX >= 0) {
            let fX = RX.from + CX,
              nX = fX + aX.length;
            " " == RX.text[nX - RX.from] && nX++, XX.push({
              from: fX,
              to: nX
            })
          } return {
          changes: XX
        }
      }
      return null
    }
    const QX = AX.d.define(),
      TX = AX.d.define(),
      uX = AX.u.define(),
      jX = AX.u.define({
        combine: XX => (0, AX.W)(XX, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (XX, RX) => RX
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (XX, RX) => (CX, fX) => XX(CX, fX) || RX(CX, fX)
        })
      }),
      SX = AX.L.define({
        create: () => KX.empty,
        update(XX, RX) {
          let CX = RX.state.facet(jX),
            fX = RX.annotation(QX);
          if (fX) {
            let aX = BX.fromTransaction(RX, fX.selection),
              nX = fX.side,
              AX = 0 == nX ? XX.undone : XX.done;
            return AX = aX ? VX(AX, AX.length, CX.minDepth, aX) : xX(AX, RX.startState.selection), new KX(0 == nX ? fX.rest : AX, 0 == nX ? AX : fX.rest)
          }
          let aX = RX.annotation(TX);
          if ("full" != aX && "before" != aX || (XX = XX.isolate()), !1 === RX.annotation(AX.P.addToHistory)) return RX.changes.empty ? XX : XX.addMapping(RX.changes.desc);
          let nX = BX.fromTransaction(RX),
            oX = RX.annotation(AX.P.time),
            iX = RX.annotation(AX.P.userEvent);
          return nX ? XX = XX.addChanges(nX, oX, iX, CX, RX) : RX.selection && (XX = XX.addSelection(RX.startState.selection, oX, iX, CX.newGroupDelay)), "full" != aX && "after" != aX || (XX = XX.isolate()), XX
        },
        toJSON: XX => ({
          done: XX.done.map((XX => XX.toJSON())),
          undone: XX.undone.map((XX => XX.toJSON()))
        }),
        fromJSON: XX => new KX(XX.done.map(BX.fromJSON), XX.undone.map(BX.fromJSON))
      });

    function zX(XX, RX) {
      return function(CX) {
        let {
          state: fX,
          dispatch: aX
        } = CX;
        if (!RX && fX.readOnly) return !1;
        let nX = fX.field(SX, !1);
        if (!nX) return !1;
        let AX = nX.pop(XX, fX, RX);
        return !!AX && (aX(AX), !0)
      }
    }
    const WX = zX(0, !1),
      ZX = zX(1, !1),
      JX = zX(0, !0),
      pX = zX(1, !0);
    class BX {
      constructor(XX, RX, CX, fX, aX) {
        this.changes = XX, this.effects = RX, this.mapped = CX, this.startSelection = fX, this.selectionsAfter = aX
      }
      setSelAfter(XX) {
        return new BX(this.changes, this.effects, this.mapped, this.startSelection, XX)
      }
      toJSON() {
        var XX, RX, CX;
        return {
          changes: null === (XX = this.changes) || void 0 === XX ? void 0 : XX.toJSON(),
          mapped: null === (RX = this.mapped) || void 0 === RX ? void 0 : RX.toJSON(),
          startSelection: null === (CX = this.startSelection) || void 0 === CX ? void 0 : CX.toJSON(),
          selectionsAfter: this.selectionsAfter.map((XX => XX.toJSON()))
        }
      }
      static fromJSON(XX) {
        return new BX(XX.changes && AX.ChangeSet.fromJSON(XX.changes), [], XX.mapped && AX.g.fromJSON(XX.mapped), XX.startSelection && AX.o.fromJSON(XX.startSelection), XX.selectionsAfter.map(AX.o.fromJSON))
      }
      static fromTransaction(XX, RX) {
        let CX = UX;
        for (let fX of XX.startState.facet(uX)) {
          let RX = fX(XX);
          RX.length && (CX = CX.concat(RX))
        }
        return !CX.length && XX.changes.empty ? null : new BX(XX.changes.invert(XX.startState.doc), CX, void 0, RX || XX.startState.selection, UX)
      }
      static selection(XX) {
        return new BX(void 0, UX, void 0, void 0, XX)
      }
    }

    function VX(XX, RX, CX, fX) {
      let aX = RX + 1 > CX + 20 ? RX - CX - 1 : 0,
        nX = XX.slice(aX, RX);
      return nX.push(fX), nX
    }

    function MX(XX, RX) {
      return XX.length ? RX.length ? XX.concat(RX) : XX : RX
    }
    const UX = [],
      FX = 200;

    function xX(XX, RX) {
      if (XX.length) {
        let CX = XX[XX.length - 1],
          fX = CX.selectionsAfter.slice(Math.max(0, CX.selectionsAfter.length - FX));
        return fX.length && fX[fX.length - 1].eq(RX) ? XX : (fX.push(RX), VX(XX, XX.length - 1, 1e9, CX.setSelAfter(fX)))
      }
      return [BX.selection([RX])]
    }

    function yX(XX) {
      let RX = XX[XX.length - 1],
        CX = XX.slice();
      return CX[XX.length - 1] = RX.setSelAfter(RX.selectionsAfter.slice(0, RX.selectionsAfter.length - 1)), CX
    }

    function kX(XX, RX) {
      if (!XX.length) return XX;
      let CX = XX.length,
        fX = UX;
      for (; CX;) {
        let aX = mX(XX[CX - 1], RX, fX);
        if (aX.changes && !aX.changes.empty || aX.effects.length) {
          let RX = XX.slice(0, CX);
          return RX[CX - 1] = aX, RX
        }
        RX = aX.mapped, CX--, fX = aX.selectionsAfter
      }
      return fX.length ? [BX.selection(fX)] : UX
    }

    function mX(XX, RX, CX) {
      let fX = MX(XX.selectionsAfter.length ? XX.selectionsAfter.map((XX => XX.map(RX))) : UX, CX);
      if (!XX.changes) return BX.selection(fX);
      let aX = XX.changes.map(RX),
        nX = RX.mapDesc(XX.changes, !0),
        oX = XX.mapped ? XX.mapped.composeDesc(nX) : nX;
      return new BX(aX, AX.I.mapEffects(XX.effects, RX), oX, XX.startSelection.map(nX), fX)
    }
    const vX = /^(input\.type|delete)($|\.)/;
    class KX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = XX, this.undone = RX, this.prevTime = CX, this.prevUserEvent = fX
      }
      isolate() {
        return this.prevTime ? new KX(this.done, this.undone) : this
      }
      addChanges(XX, RX, CX, fX, aX) {
        let nX = this.done,
          oX = nX[nX.length - 1];
        return nX = oX && oX.changes && !oX.changes.empty && XX.changes && (!CX || vX.test(CX)) && (!oX.selectionsAfter.length && RX - this.prevTime < fX.newGroupDelay && fX.joinToEvent(aX, function(XX, RX) {
          let CX = [],
            fX = !1;
          return XX.iterChangedRanges(((XX, RX) => CX.push(XX, RX))), RX.iterChangedRanges(((XX, RX, aX, nX) => {
            for (let AX = 0; AX < CX.length;) {
              let XX = CX[AX++],
                RX = CX[AX++];
              nX >= XX && aX <= RX && (fX = !0)
            }
          })), fX
        }(oX.changes, XX.changes)) || "input.type.compose" == CX) ? VX(nX, nX.length - 1, fX.minDepth, new BX(XX.changes.compose(oX.changes), MX(AX.I.mapEffects(XX.effects, oX.changes), oX.effects), oX.mapped, oX.startSelection, UX)) : VX(nX, nX.length, fX.minDepth, XX), new KX(nX, UX, RX, CX)
      }
      addSelection(XX, RX, CX, fX) {
        let aX = this.done.length ? this.done[this.done.length - 1].selectionsAfter : UX;
        return aX.length > 0 && RX - this.prevTime < fX && CX == this.prevUserEvent && CX && /^select($|\.)/.test(CX) && (nX = aX[aX.length - 1], AX = XX, nX.Je.length == AX.Je.length && 0 === nX.Je.filter(((XX, RX) => XX.empty != AX.Je[RX].empty)).length) ? this : new KX(xX(this.done, XX), this.undone, RX, CX);
        var nX, AX
      }
      addMapping(XX) {
        return new KX(kX(this.done, XX), kX(this.undone, XX), this.prevTime, this.prevUserEvent)
      }
      pop(XX, RX, CX) {
        let fX = 0 == XX ? this.done : this.undone;
        if (0 == fX.length) return null;
        let aX = fX[fX.length - 1],
          nX = aX.selectionsAfter[0] || (aX.startSelection ? aX.startSelection.map(aX.changes.invertedDesc, 1) : RX.selection);
        if (CX && aX.selectionsAfter.length) return RX.update({
          selection: aX.selectionsAfter[aX.selectionsAfter.length - 1],
          annotations: QX.of({
            side: XX,
            rest: yX(fX),
            selection: nX
          }),
          userEvent: 0 == XX ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (aX.changes) {
          let CX = 1 == fX.length ? UX : fX.slice(0, fX.length - 1);
          return aX.mapped && (CX = kX(CX, aX.mapped)), RX.update({
            changes: aX.changes,
            selection: aX.startSelection,
            effects: aX.effects,
            annotations: QX.of({
              side: XX,
              rest: CX,
              selection: nX
            }),
            filter: !1,
            userEvent: 0 == XX ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    KX.empty = new KX(UX, UX);
    const qX = [{
      key: "Mod-z",
      run: WX,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: ZX,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: ZX,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: JX,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: pX,
      preventDefault: !0
    }];

    function lX(XX, RX) {
      return AX.o.create(XX.Je.map(RX), XX.mainIndex)
    }

    function YX(XX, RX) {
      return XX.update({
        selection: RX,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function DX(XX, RX) {
      let {
        state: CX,
        dispatch: fX
      } = XX, aX = lX(CX.selection, RX);
      return !aX.eq(CX.selection, !0) && (fX(YX(CX, aX)), !0)
    }

    function IX(XX, RX) {
      return AX.o.cursor(RX ? XX.to : XX.from)
    }

    function wX(XX, RX) {
      return DX(XX, (CX => CX.empty ? XX.moveByChar(CX, RX) : IX(CX, RX)))
    }

    function HX(XX) {
      return XX.textDirectionAt(XX.state.selection.main.head) == oX.e.LTR
    }
    const sX = XX => wX(XX, !HX(XX)),
      OX = XX => wX(XX, HX(XX));

    function gX(XX, RX) {
      return DX(XX, (CX => CX.empty ? XX.moveByGroup(CX, RX) : IX(CX, RX)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function EX(XX, RX, CX) {
      if (RX.type.prop(CX)) return !0;
      let fX = RX.to - RX.from;
      return fX && (fX > 2 || /[^\s,.;:]/.test(XX.sliceDoc(RX.from, RX.to))) || RX.firstChild
    }

    function tX(XX, RX, CX) {
      let fX, aX, nX = (0, iX.mb)(XX).resolveInner(RX.head),
        oX = CX ? LX.h.closedBy : LX.h.openedBy;
      for (let AX = RX.head;;) {
        let RX = CX ? nX.childAfter(AX) : nX.childBefore(AX);
        if (!RX) break;
        EX(XX, RX, oX) ? nX = RX : AX = CX ? RX.to : RX.from
      }
      return aX = nX.type.prop(oX) && (fX = CX ? (0, iX.db)(XX, nX.from, 1) : (0, iX.db)(XX, nX.to, -1)) && fX.matched ? CX ? fX.end.to : fX.end.from : CX ? nX.to : nX.from, AX.o.cursor(aX, CX ? -1 : 1)
    }

    function rX(XX, RX) {
      return DX(XX, (CX => {
        if (!CX.empty) return IX(CX, RX);
        let fX = XX.moveVertically(CX, RX);
        return fX.head != CX.head ? fX : XX.moveToLineBoundary(CX, RX)
      }))
    }
    const XR = XX => rX(XX, !1),
      RR = XX => rX(XX, !0);

    function CR(XX) {
      let RX, CX = XX.scrollDOM.clientHeight < XX.scrollDOM.scrollHeight - 2,
        fX = 0,
        aX = 0;
      if (CX) {
        for (let RX of XX.state.facet(oX.h.scrollMargins)) {
          let CX = RX(XX);
          (null === CX || void 0 === CX ? void 0 : CX.top) && (fX = Math.max(null === CX || void 0 === CX ? void 0 : CX.top, fX)), (null === CX || void 0 === CX ? void 0 : CX.bottom) && (aX = Math.max(null === CX || void 0 === CX ? void 0 : CX.bottom, aX))
        }
        RX = XX.scrollDOM.clientHeight - fX - aX
      } else RX = (XX.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: fX,
        marginBottom: aX,
        selfScroll: CX,
        height: Math.max(XX.defaultLineHeight, RX - 5)
      }
    }

    function fR(XX, RX) {
      let CX, fX = CR(XX),
        {
          state: aX
        } = XX,
        nX = lX(aX.selection, (CX => CX.empty ? XX.moveVertically(CX, RX, fX.height) : IX(CX, RX)));
      if (nX.eq(aX.selection)) return !1;
      if (fX.selfScroll) {
        let RX = XX.coordsAtPos(aX.selection.main.head),
          AX = XX.scrollDOM.getBoundingClientRect(),
          iX = AX.top + fX.marginTop,
          LX = AX.bottom - fX.marginBottom;
        RX && RX.top > iX && RX.bottom < LX && (CX = oX.h.scrollIntoView(nX.main.head, {
          y: "start",
          yMargin: RX.top - iX
        }))
      }
      return XX.dispatch(YX(aX, nX), {
        effects: CX
      }), !0
    }
    const aR = XX => fR(XX, !1),
      nR = XX => fR(XX, !0);

    function AR(XX, RX, CX) {
      let fX = XX.lineBlockAt(RX.head),
        aX = XX.moveToLineBoundary(RX, CX);
      if (aX.head == RX.head && aX.head != (CX ? fX.to : fX.from) && (aX = XX.moveToLineBoundary(RX, CX, !1)), !CX && aX.head == fX.from && fX.length) {
        let CX = /^\s*/.exec(XX.state.sliceDoc(fX.from, Math.min(fX.from + 100, fX.to)))[0].length;
        CX && RX.head != fX.from + CX && (aX = AX.o.cursor(fX.from + CX))
      }
      return aX
    }

    function oR(XX, RX, CX) {
      let fX = !1,
        aX = lX(XX.selection, (RX => {
          let aX = (0, iX.db)(XX, RX.head, -1) || (0, iX.db)(XX, RX.head, 1) || RX.head > 0 && (0, iX.db)(XX, RX.head - 1, 1) || RX.head < XX.doc.length && (0, iX.db)(XX, RX.head + 1, -1);
          if (!aX || !aX.end) return RX;
          fX = !0;
          let nX = aX.start.from == RX.head ? aX.end.to : aX.end.from;
          return CX ? AX.o.range(RX.anchor, nX) : AX.o.cursor(nX)
        }));
      return !!fX && (RX(YX(XX, aX)), !0)
    }

    function iR(XX, RX) {
      let CX = lX(XX.state.selection, (XX => {
        let CX = RX(XX);
        return AX.o.range(XX.anchor, CX.head, CX.goalColumn, CX.bidiLevel || void 0, CX.assoc)
      }));
      return !CX.eq(XX.state.selection) && (XX.dispatch(YX(XX.state, CX)), !0)
    }

    function LR(XX, RX) {
      return iR(XX, (CX => XX.moveByChar(CX, RX)))
    }
    const cR = XX => LR(XX, !HX(XX)),
      dR = XX => LR(XX, HX(XX));

    function hR(XX, RX) {
      return iR(XX, (CX => XX.moveByGroup(CX, RX)))
    }

    function PR(XX, RX) {
      return iR(XX, (CX => XX.moveVertically(CX, RX)))
    }
    const GR = XX => PR(XX, !1),
      NR = XX => PR(XX, !0);

    function eR(XX, RX) {
      return iR(XX, (CX => XX.moveVertically(CX, RX, CR(XX).height)))
    }
    const bR = XX => eR(XX, !1),
      QR = XX => eR(XX, !0),
      TR = XX => {
        let {
          state: RX,
          dispatch: CX
        } = XX;
        return CX(YX(RX, {
          anchor: 0
        })), !0
      },
      uR = XX => {
        let {
          state: RX,
          dispatch: CX
        } = XX;
        return CX(YX(RX, {
          anchor: RX.doc.length
        })), !0
      },
      jR = XX => {
        let {
          state: RX,
          dispatch: CX
        } = XX;
        return CX(YX(RX, {
          anchor: RX.selection.main.anchor,
          head: 0
        })), !0
      },
      SR = XX => {
        let {
          state: RX,
          dispatch: CX
        } = XX;
        return CX(YX(RX, {
          anchor: RX.selection.main.anchor,
          head: RX.doc.length
        })), !0
      };

    function zR(XX, RX) {
      let {
        state: CX
      } = XX, fX = CX.selection, aX = CX.selection.Je.slice();
      for (let nX of CX.selection.Je) {
        let fX = CX.doc.lineAt(nX.head);
        if (RX ? fX.to < XX.state.doc.length : fX.from > 0)
          for (let CX = nX;;) {
            let nX = XX.moveVertically(CX, RX);
            if (nX.head < fX.from || nX.head > fX.to) {
              aX.some((XX => XX.head == nX.head)) || aX.push(nX);
              break
            }
            if (nX.head == CX.head) break;
            CX = nX
          }
      }
      return aX.length != fX.Je.length && (XX.dispatch(YX(CX, AX.o.create(aX, aX.length - 1))), !0)
    }

    function WR(XX, RX) {
      if (XX.state.readOnly) return !1;
      let CX = "delete.selection",
        {
          state: fX
        } = XX,
        aX = fX.changeByRange((fX => {
          let {
            from: aX,
            to: nX
          } = fX;
          if (aX == nX) {
            let AX = RX(fX);
            AX < aX ? (CX = "delete.backward", AX = ZR(XX, AX, !1)) : AX > aX && (CX = "delete.forward", AX = ZR(XX, AX, !0)), aX = Math.min(aX, AX), nX = Math.max(nX, AX)
          } else aX = ZR(XX, aX, !1), nX = ZR(XX, nX, !0);
          return aX == nX ? {
            range: fX
          } : {
            changes: {
              from: aX,
              to: nX
            },
            range: AX.o.cursor(aX, aX < fX.head ? -1 : 1)
          }
        }));
      return !aX.changes.empty && (XX.dispatch(fX.update(aX, {
        scrollIntoView: !0,
        userEvent: CX,
        effects: "delete.selection" == CX ? oX.h.announce.of(fX.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function ZR(XX, RX, CX) {
      if (XX instanceof oX.h)
        for (let fX of XX.state.facet(oX.h.atomicRanges).map((RX => RX(XX)))) fX.between(RX, RX, ((XX, fX) => {
          XX < RX && fX > RX && (RX = CX ? fX : XX)
        }));
      return RX
    }
    const JR = (XX, RX, CX) => WR(XX, (fX => {
        let aX, nX, oX = fX.from,
          {
            state: LX
          } = XX,
          cX = LX.doc.lineAt(oX);
        if (CX && !RX && oX > cX.from && oX < cX.from + 200 && !/[^ \t]/.test(aX = cX.text.slice(0, oX - cX.from))) {
          if ("\t" == aX[aX.length - 1]) return oX - 1;
          let XX = (0, AX.Y)(aX, LX.tabSize) % (0, iX.O)(LX) || (0, iX.O)(LX);
          for (let RX = 0; RX < XX && " " == aX[aX.length - 1 - RX]; RX++) oX--;
          nX = oX
        } else nX = (0, AX.ab)(cX.text, oX - cX.from, RX, RX) + cX.from, nX == oX && cX.number != (RX ? LX.doc.lines : 1) ? nX += RX ? 1 : -1 : !RX && /[\ufe00-\ufe0f]/.test(cX.text.slice(nX - cX.from, oX - cX.from)) && (nX = (0, AX.ab)(cX.text, nX - cX.from, !1, !1) + cX.from);
        return nX
      })),
      pR = XX => JR(XX, !1, !0),
      BR = XX => JR(XX, !0, !1),
      VR = (XX, RX) => WR(XX, (CX => {
        let fX = CX.head,
          {
            state: aX
          } = XX,
          nX = aX.doc.lineAt(fX),
          oX = aX.charCategorizer(fX);
        for (let XX = null;;) {
          if (fX == (RX ? nX.to : nX.from)) {
            fX == CX.head && nX.number != (RX ? aX.doc.lines : 1) && (fX += RX ? 1 : -1);
            break
          }
          let iX = (0, AX.ab)(nX.text, fX - nX.from, RX) + nX.from,
            LX = nX.text.slice(Math.min(fX, iX) - nX.from, Math.max(fX, iX) - nX.from),
            cX = oX(LX);
          if (null != XX && cX != XX) break;
          " " == LX && fX == CX.head || (XX = cX), fX = iX
        }
        return fX
      })),
      MR = XX => VR(XX, !1);

    function UR(XX) {
      let RX = [],
        CX = -1;
      for (let fX of XX.selection.Je) {
        let aX = XX.doc.lineAt(fX.from),
          nX = XX.doc.lineAt(fX.to);
        if (fX.empty || fX.to != nX.from || (nX = XX.doc.lineAt(fX.to - 1)), CX >= aX.number) {
          let XX = RX[RX.length - 1];
          XX.to = nX.to, XX.Je.push(fX)
        } else RX.push({
          from: aX.from,
          to: nX.to,
          Je: [fX]
        });
        CX = nX.number + 1
      }
      return RX
    }

    function FR(XX, RX, CX) {
      if (XX.readOnly) return !1;
      let fX = [],
        aX = [];
      for (let nX of UR(XX)) {
        if (CX ? nX.to == XX.doc.length : 0 == nX.from) continue;
        let RX = XX.doc.lineAt(CX ? nX.to + 1 : nX.from - 1),
          oX = RX.length + 1;
        if (CX) {
          fX.push({
            from: nX.to,
            to: RX.to
          }, {
            from: nX.from,
            insert: RX.text + XX.lineBreak
          });
          for (let RX of nX.Je) aX.push(AX.o.range(Math.min(XX.doc.length, RX.anchor + oX), Math.min(XX.doc.length, RX.head + oX)))
        } else {
          fX.push({
            from: RX.from,
            to: nX.from
          }, {
            from: nX.to,
            insert: XX.lineBreak + RX.text
          });
          for (let XX of nX.Je) aX.push(AX.o.range(XX.anchor - oX, XX.head - oX))
        }
      }
      return !!fX.length && (RX(XX.update({
        changes: fX,
        scrollIntoView: !0,
        selection: AX.o.create(aX, XX.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function xR(XX, RX, CX) {
      if (XX.readOnly) return !1;
      let fX = [];
      for (let nX of UR(XX)) CX ? fX.push({
        from: nX.from,
        insert: XX.doc.slice(nX.from, nX.to) + XX.lineBreak
      }) : fX.push({
        from: nX.to,
        insert: XX.lineBreak + XX.doc.slice(nX.from, nX.to)
      });
      let aX = XX.changes(fX);
      return RX(XX.update({
        changes: aX,
        selection: XX.selection.map(aX, CX ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const yR = kR(!1);

    function kR(XX) {
      return RX => {
        let {
          state: CX,
          dispatch: fX
        } = RX;
        if (CX.readOnly) return !1;
        let aX = CX.changeByRange((RX => {
          let {
            from: fX,
            to: aX
          } = RX, nX = CX.doc.lineAt(fX), oX = !XX && fX == aX && function(XX, RX) {
            if (/\(\)|\[\]|\{\}/.test(XX.sliceDoc(RX - 1, RX + 1))) return {
              from: RX,
              to: RX
            };
            let CX, fX = (0, iX.mb)(XX).resolveInner(RX),
              aX = fX.childBefore(RX),
              nX = fX.childAfter(RX);
            return aX && nX && aX.to <= RX && nX.from >= RX && (CX = aX.type.prop(LX.h.closedBy)) && CX.indexOf(nX.name) > -1 && XX.doc.lineAt(aX.to).from == XX.doc.lineAt(nX.from).from && !/\S/.test(XX.sliceDoc(aX.to, nX.from)) ? {
              from: aX.to,
              to: nX.from
            } : null
          }(CX, fX);
          XX && (fX = aX = (aX <= nX.to ? nX : CX.doc.lineAt(aX)).to);
          let cX = new iX.f(CX, {
              simulateBreak: fX,
              simulateDoubleBreak: !!oX
            }),
            dX = (0, iX.S)(cX, fX);
          for (null == dX && (dX = (0, AX.Y)(/^\s*/.exec(CX.doc.lineAt(fX).text)[0], CX.tabSize)); aX < nX.to && /\s/.test(nX.text[aX - nX.from]);) aX++;
          oX ? ({
            from: fX,
            to: aX
          } = oX) : fX > nX.from && fX < nX.from + 100 && !/\S/.test(nX.text.slice(0, fX)) && (fX = nX.from);
          let hX = ["", (0, iX.$)(CX, dX)];
          return oX && hX.push((0, iX.$)(CX, cX.lineIndent(nX.from, -1))), {
            changes: {
              from: fX,
              to: aX,
              insert: AX.N.of(hX)
            },
            range: AX.o.cursor(fX + 1 + hX[1].length)
          }
        }));
        return fX(CX.update(aX, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function mR(XX, RX) {
      let CX = -1;
      return XX.changeByRange((fX => {
        let aX = [];
        for (let AX = fX.from; AX <= fX.to;) {
          let nX = XX.doc.lineAt(AX);
          nX.number > CX && (fX.empty || fX.to > nX.from) && (RX(nX, aX, fX), CX = nX.number), AX = nX.to + 1
        }
        let nX = XX.changes(aX);
        return {
          changes: aX,
          range: AX.o.range(nX.mapPos(fX.anchor, 1), nX.mapPos(fX.head, 1))
        }
      }))
    }
    const vR = XX => {
        let {
          state: RX,
          dispatch: CX
        } = XX;
        return !RX.readOnly && (CX(RX.update(mR(RX, ((XX, CX) => {
          CX.push({
            from: XX.from,
            insert: RX.facet(iX.bb)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      KR = XX => {
        let {
          state: RX,
          dispatch: CX
        } = XX;
        return !RX.readOnly && (CX(RX.update(mR(RX, ((XX, CX) => {
          let fX = /^\s*/.exec(XX.text)[0];
          if (!fX) return;
          let aX = (0, AX.Y)(fX, RX.tabSize),
            nX = 0,
            oX = (0, iX.$)(RX, Math.max(0, aX - (0, iX.O)(RX)));
          for (; nX < fX.length && nX < oX.length && fX.charCodeAt(nX) == oX.charCodeAt(nX);) nX++;
          CX.push({
            from: XX.from + nX,
            to: XX.from + fX.length,
            insert: oX.slice(nX)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      qR = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: XX => DX(XX, (RX => tX(XX.state, RX, !HX(XX)))),
        shift: XX => iR(XX, (RX => tX(XX.state, RX, !HX(XX))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: XX => DX(XX, (RX => tX(XX.state, RX, HX(XX)))),
        shift: XX => iR(XX, (RX => tX(XX.state, RX, HX(XX))))
      }, {
        key: "Alt-ArrowUp",
        run: XX => {
          let {
            state: RX,
            dispatch: CX
          } = XX;
          return FR(RX, CX, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: XX => {
          let {
            state: RX,
            dispatch: CX
          } = XX;
          return xR(RX, CX, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: XX => {
          let {
            state: RX,
            dispatch: CX
          } = XX;
          return FR(RX, CX, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: XX => {
          let {
            state: RX,
            dispatch: CX
          } = XX;
          return xR(RX, CX, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: XX => zR(XX, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: XX => zR(XX, !0)
      }, {
        key: "Escape",
        run: XX => {
          let {
            state: RX,
            dispatch: CX
          } = XX, fX = RX.selection, aX = null;
          return fX.Je.length > 1 ? aX = AX.o.create([fX.main]) : fX.main.empty || (aX = AX.o.create([AX.o.cursor(fX.main.head)])), !!aX && (CX(YX(RX, aX)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: kR(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: XX => {
          let {
            state: RX,
            dispatch: CX
          } = XX, fX = UR(RX).map((XX => {
            let {
              from: CX,
              to: fX
            } = XX;
            return AX.o.range(CX, Math.min(fX + 1, RX.doc.length))
          }));
          return CX(RX.update({
            selection: AX.o.create(fX),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: XX => {
          let {
            state: RX,
            dispatch: CX
          } = XX, fX = lX(RX.selection, (XX => {
            let CX = (0, iX.mb)(RX),
              fX = CX.resolveStack(XX.from, 1);
            if (XX.empty) {
              let RX = CX.resolveStack(XX.from, -1);
              RX.node.from >= fX.node.from && RX.node.to <= fX.node.to && (fX = RX)
            }
            for (let RX = fX; RX; RX = RX.next) {
              let {
                node: CX
              } = RX;
              if ((CX.from < XX.from && CX.to >= XX.to || CX.to > XX.to && CX.from <= XX.from) && RX.next) return AX.o.range(CX.to, CX.from)
            }
            return XX
          }));
          return !fX.eq(RX.selection) && (CX(YX(RX, fX)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: KR
      }, {
        key: "Mod-]",
        run: vR
      }, {
        key: "Mod-Alt-\\",
        run: XX => {
          let {
            state: RX,
            dispatch: CX
          } = XX;
          if (RX.readOnly) return !1;
          let fX = Object.create(null),
            aX = new iX.f(RX, {
              overrideIndentation: XX => {
                let RX = fX[XX];
                return null == RX ? -1 : RX
              }
            }),
            nX = mR(RX, ((XX, CX, nX) => {
              let AX = (0, iX.S)(aX, XX.from);
              if (null == AX) return;
              /\S/.test(XX.text) || (AX = 0);
              let oX = /^\s*/.exec(XX.text)[0],
                LX = (0, iX.$)(RX, AX);
              (oX != LX || nX.from < XX.from + oX.length) && (fX[XX.from] = AX, CX.push({
                from: XX.from,
                to: XX.from + oX.length,
                insert: LX
              }))
            }));
          return nX.changes.empty || CX(RX.update(nX, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: XX => {
          if (XX.state.readOnly) return !1;
          let {
            state: RX
          } = XX, CX = RX.changes(UR(RX).map((XX => {
            let {
              from: CX,
              to: fX
            } = XX;
            return CX > 0 ? CX-- : fX < RX.doc.length && fX++, {
              from: CX,
              to: fX
            }
          }))), fX = lX(RX.selection, (RX => {
            let CX;
            if (XX.lineWrapping) {
              let fX = XX.lineBlockAt(RX.head),
                aX = XX.coordsAtPos(RX.head, RX.assoc || 1);
              aX && (CX = fX.bottom + XX.documentTop - aX.bottom + XX.defaultLineHeight / 2)
            }
            return XX.moveVertically(RX, !0, CX)
          })).map(CX);
          return XX.dispatch({
            changes: CX,
            selection: fX,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: XX => {
          let {
            state: RX,
            dispatch: CX
          } = XX;
          return oR(RX, CX, !1)
        }
      }, {
        key: "Mod-/",
        run: XX => {
          let {
            state: RX
          } = XX, CX = RX.doc.lineAt(RX.selection.main.from), fX = GX(XX.state, CX.from);
          return fX.line ? dX(XX) : !!fX.block && PX(XX)
        }
      }, {
        key: "Alt-A",
        run: hX
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: XX => (XX.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: sX,
        shift: cR,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: XX => gX(XX, !HX(XX)),
        shift: XX => hR(XX, !HX(XX)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: XX => DX(XX, (RX => AR(XX, RX, !HX(XX)))),
        shift: XX => iR(XX, (RX => AR(XX, RX, !HX(XX)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: OX,
        shift: dR,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: XX => gX(XX, HX(XX)),
        shift: XX => hR(XX, HX(XX)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: XX => DX(XX, (RX => AR(XX, RX, HX(XX)))),
        shift: XX => iR(XX, (RX => AR(XX, RX, HX(XX)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: XR,
        shift: GR,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: TR,
        shift: jR
      }, {
        mac: "Ctrl-ArrowUp",
        run: aR,
        shift: bR
      }, {
        key: "ArrowDown",
        run: RR,
        shift: NR,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: uR,
        shift: SR
      }, {
        mac: "Ctrl-ArrowDown",
        run: nR,
        shift: QR
      }, {
        key: "PageUp",
        run: aR,
        shift: bR
      }, {
        key: "PageDown",
        run: nR,
        shift: QR
      }, {
        key: "Home",
        run: XX => DX(XX, (RX => AR(XX, RX, !1))),
        shift: XX => iR(XX, (RX => AR(XX, RX, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: TR,
        shift: jR
      }, {
        key: "End",
        run: XX => DX(XX, (RX => AR(XX, RX, !0))),
        shift: XX => iR(XX, (RX => AR(XX, RX, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: uR,
        shift: SR
      }, {
        key: "Enter",
        run: yR,
        shift: yR
      }, {
        key: "Mod-a",
        run: XX => {
          let {
            state: RX,
            dispatch: CX
          } = XX;
          return CX(RX.update({
            selection: {
              anchor: 0,
              head: RX.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: pR,
        shift: pR,
        preventDefault: !0
      }, {
        key: "Delete",
        run: BR,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: MR,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: XX => VR(XX, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: XX => WR(XX, (RX => {
          let CX = XX.moveToLineBoundary(RX, !1).head;
          return RX.head > CX ? CX : Math.max(0, RX.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: XX => WR(XX, (RX => {
          let CX = XX.moveToLineBoundary(RX, !0).head;
          return RX.head < CX ? CX : Math.min(XX.state.doc.length, RX.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: sX,
        shift: cR,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: OX,
        shift: dR
      }, {
        key: "Ctrl-p",
        run: XR,
        shift: GR
      }, {
        key: "Ctrl-n",
        run: RR,
        shift: NR
      }, {
        key: "Ctrl-a",
        run: XX => DX(XX, (RX => AX.o.cursor(XX.lineBlockAt(RX.head).from, 1))),
        shift: XX => iR(XX, (RX => AX.o.cursor(XX.lineBlockAt(RX.head).from)))
      }, {
        key: "Ctrl-e",
        run: XX => DX(XX, (RX => AX.o.cursor(XX.lineBlockAt(RX.head).to, -1))),
        shift: XX => iR(XX, (RX => AX.o.cursor(XX.lineBlockAt(RX.head).to)))
      }, {
        key: "Ctrl-d",
        run: BR
      }, {
        key: "Ctrl-h",
        run: pR
      }, {
        key: "Ctrl-k",
        run: XX => WR(XX, (RX => {
          let CX = XX.lineBlockAt(RX.head).to;
          return RX.head < CX ? CX : Math.min(XX.state.doc.length, RX.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: MR
      }, {
        key: "Ctrl-o",
        run: XX => {
          let {
            state: RX,
            dispatch: CX
          } = XX;
          if (RX.readOnly) return !1;
          let fX = RX.changeByRange((XX => ({
            changes: {
              from: XX.from,
              to: XX.to,
              insert: AX.N.of(["", ""])
            },
            range: AX.o.cursor(XX.from)
          })));
          return CX(RX.update(fX, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: XX => {
          let {
            state: RX,
            dispatch: CX
          } = XX;
          if (RX.readOnly) return !1;
          let fX = RX.changeByRange((XX => {
            if (!XX.empty || 0 == XX.from || XX.from == RX.doc.length) return {
              range: XX
            };
            let CX = XX.from,
              fX = RX.doc.lineAt(CX),
              aX = CX == fX.from ? CX - 1 : (0, AX.ab)(fX.text, CX - fX.from, !1) + fX.from,
              nX = CX == fX.to ? CX + 1 : (0, AX.ab)(fX.text, CX - fX.from, !0) + fX.from;
            return {
              changes: {
                from: aX,
                to: nX,
                insert: RX.doc.slice(CX, nX).append(RX.doc.slice(aX, CX))
              },
              range: AX.o.cursor(nX)
            }
          }));
          return !fX.changes.empty && (CX(RX.update(fX, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: nR
      }].map((XX => ({
        mac: XX.key,
        run: XX.run,
        shift: XX.shift
      }))))),
      lR = {
        key: "Tab",
        run: vR,
        shift: KR
      };
    var YR = CX(53782),
      DR = CX(53726),
      IR = CX(53785),
      wR = function(XX) {
        void 0 === XX && (XX = {});
        var {
          crosshairCursor: RX = !1
        } = XX, CX = [];
        !1 !== XX.closeBracketsKeymap && (CX = CX.concat(DR.g)), !1 !== XX.defaultKeymap && (CX = CX.concat(qR)), !1 !== XX.searchKeymap && (CX = CX.concat(YR.i)), !1 !== XX.historyKeymap && (CX = CX.concat(qX)), !1 !== XX.foldKeymap && (CX = CX.concat(iX.I)), !1 !== XX.completionKeymap && (CX = CX.concat(DR.o)), !1 !== XX.lintKeymap && (CX = CX.concat(IR.b));
        var fX = [];
        return !1 !== XX.lineNumbers && fX.push((0, oX.X)()), !1 !== XX.highlightActiveLineGutter && fX.push((0, oX.K)()), !1 !== XX.highlightSpecialChars && fX.push((0, oX.N)()), !1 !== XX.history && fX.push(function() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [SX, jX.of(XX), oX.h.domEventHandlers({
            beforeinput(XX, RX) {
              let CX = "historyUndo" == XX.inputType ? WX : "historyRedo" == XX.inputType ? ZX : null;
              return !!CX && (XX.preventDefault(), CX(RX))
            }
          })]
        }()), !1 !== XX.foldGutter && fX.push((0, iX.D)()), !1 !== XX.drawSelection && fX.push((0, oX.v)()), !1 !== XX.dropCursor && fX.push((0, oX.z)()), !1 !== XX.allowMultipleSelections && fX.push(AX.q.allowMultipleSelections.of(!0)), !1 !== XX.indentOnInput && fX.push((0, iX.Y)()), !1 !== XX.syntaxHighlighting && fX.push((0, iX.kb)(iX.t, {
          fallback: !0
        })), !1 !== XX.bracketMatching && fX.push((0, iX.o)()), !1 !== XX.closeBrackets && fX.push((0, DR.i)()), !1 !== XX.autocompletion && fX.push((0, DR.d)()), !1 !== XX.rectangularSelection && fX.push((0, oX.cb)()), !1 !== RX && fX.push((0, oX.s)()), !1 !== XX.highlightActiveLine && fX.push((0, oX.L)()), !1 !== XX.highlightSelectionMatches && fX.push((0, YR.f)()), XX.tabSize && "number" === typeof XX.tabSize && fX.push(iX.bb.of(" ".repeat(XX.tabSize))), fX.concat([oX.T.of(CX.flat())]).filter(Boolean)
      },
      HR = CX(53765);
    const sR = "#e5c07b",
      OR = "#e06c75",
      gR = "#56b6c2",
      ER = "#ffffff",
      tR = "#abb2bf",
      rR = "#7d8799",
      XC = "#61afef",
      RC = "#98c379",
      CC = "#d19a66",
      fC = "#c678dd",
      aC = "#21252b",
      nC = "#2c313a",
      AC = "#282c34",
      oC = "#353a42",
      iC = "#3E4451",
      LC = "#528bff",
      cC = oX.h.theme({
        "&": {
          color: tR,
          backgroundColor: AC
        },
        ".cm-content": {
          caretColor: LC
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: LC
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: iC
        },
        ".cm-panels": {
          backgroundColor: aC,
          color: tR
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
          backgroundColor: AC,
          color: rR,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: nC
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: oC
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: oC,
          borderBottomColor: oC
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: nC,
            color: tR
          }
        }
      }, {
        dark: !0
      }),
      dC = iX.b.define([{
        tag: HR.m.keyword,
        color: fC
      }, {
        tag: [HR.m.name, HR.m.deleted, HR.m.character, HR.m.propertyName, HR.m.macroName],
        color: OR
      }, {
        tag: [HR.m.function(HR.m.variableName), HR.m.labelName],
        color: XC
      }, {
        tag: [HR.m.color, HR.m.constant(HR.m.name), HR.m.standard(HR.m.name)],
        color: CC
      }, {
        tag: [HR.m.definition(HR.m.name), HR.m.separator],
        color: tR
      }, {
        tag: [HR.m.typeName, HR.m.className, HR.m.number, HR.m.changed, HR.m.annotation, HR.m.modifier, HR.m.self, HR.m.namespace],
        color: sR
      }, {
        tag: [HR.m.operator, HR.m.operatorKeyword, HR.m.url, HR.m.escape, HR.m.regexp, HR.m.link, HR.m.special(HR.m.string)],
        color: gR
      }, {
        tag: [HR.m.meta, HR.m.comment],
        color: rR
      }, {
        tag: HR.m.strong,
        fontWeight: "bold"
      }, {
        tag: HR.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: HR.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: HR.m.link,
        color: rR,
        textDecoration: "underline"
      }, {
        tag: HR.m.heading,
        fontWeight: "bold",
        color: OR
      }, {
        tag: [HR.m.atom, HR.m.bool, HR.m.special(HR.m.variableName)],
        color: CC
      }, {
        tag: [HR.m.processingInstruction, HR.m.string, HR.m.inserted],
        color: RC
      }, {
        tag: HR.m.invalid,
        color: ER
      }]),
      hC = [cC, (0, iX.kb)(dC)];
    var PC = oX.h.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class GC {
      constructor(XX, RX) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = RX, this.timeoutMS = RX, this.callbacks.push(XX)
      }
      Id() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var XX = this.callbacks.slice();
          this.callbacks.length = 0, XX.forEach((XX => {
            try {
              XX()
            } catch (RX) {
              console.error("TimeoutLatch callback error:", RX)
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
    class NC {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(XX) {
        this.latches.add(XX), this.start()
      }
      remove(XX) {
        this.latches.delete(XX), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((XX => {
            XX.Id(), XX.isDone && this.remove(XX)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var eC = null,
      bC = AX.d.define(),
      QC = [];

    function TC(XX) {
      var {
        value: RX,
        selection: CX,
        onChange: fX,
        onStatistics: aX,
        onCreateEditor: iX,
        onUpdate: LX,
        extensions: cX = QC,
        autoFocus: dX,
        theme: hX = "light",
        height: PX = null,
        minHeight: GX = null,
        maxHeight: NX = null,
        width: eX = null,
        minWidth: bX = null,
        maxWidth: QX = null,
        placeholder: TX = "",
        editable: uX = !0,
        readOnly: jX = !1,
        indentWithTab: SX = !0,
        basicSetup: zX = !0,
        root: WX,
        initialState: ZX
      } = XX, [JX, pX] = (0, nX.useState)(), [BX, VX] = (0, nX.useState)(), [MX, UX] = (0, nX.useState)(), FX = (0, nX.useState)((() => ({
        current: null
      })))[0], xX = (0, nX.useState)((() => ({
        current: null
      })))[0], yX = oX.h.theme({
        "&": {
          height: PX,
          minHeight: GX,
          maxHeight: NX,
          width: eX,
          minWidth: bX,
          maxWidth: QX
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), kX = oX.h.updateListener.of((XX => {
        if (XX.docChanged && "function" === typeof fX && !XX.transactions.some((XX => XX.annotation(bC)))) {
          FX.current ? FX.current.reset() : (FX.current = new GC((() => {
            if (xX.current) {
              var XX = xX.current;
              xX.current = null, XX()
            }
            FX.current = null
          }), 200), ("undefined" === typeof window ? new NC : (eC || (eC = new NC), eC)).add(FX.current));
          var RX = XX.state.doc.toString();
          fX(RX, XX)
        }
        aX && aX((XX => ({
          line: XX.state.doc.lineAt(XX.state.selection.main.from),
          lineCount: XX.state.doc.lines,
          lineBreak: XX.state.lineBreak,
          length: XX.state.doc.length,
          readOnly: XX.state.readOnly,
          tabSize: XX.state.tabSize,
          selection: XX.state.selection,
          selectionAsSingle: XX.state.selection.asSingle().main,
          Je: XX.state.selection.Je,
          selectionCode: XX.state.sliceDoc(XX.state.selection.main.from, XX.state.selection.main.to),
          selections: XX.state.selection.Je.map((RX => XX.state.sliceDoc(RX.from, RX.to))),
          selectedText: XX.state.selection.Je.some((XX => !XX.empty))
        }))(XX))
      })), mX = function(XX) {
        void 0 === XX && (XX = {});
        var {
          indentWithTab: RX = !0,
          editable: CX = !0,
          readOnly: fX = !1,
          theme: aX = "light",
          placeholder: nX = "",
          basicSetup: iX = !0
        } = XX, LX = [];
        switch (RX && LX.unshift(oX.T.of([lR])), iX && ("boolean" === typeof iX ? LX.unshift(wR()) : LX.unshift(wR(iX))), nX && LX.unshift((0, oX.ab)(nX)), aX) {
          case "light":
            LX.push(PC);
            break;
          case "dark":
            LX.push(hC);
            break;
          case "none":
            break;
          default:
            LX.push(aX)
        }
        return !1 === CX && LX.push(oX.h.editable.of(!1)), fX && LX.push(AX.q.readOnly.of(!0)), [...LX]
      }({
        theme: hX,
        editable: uX,
        readOnly: jX,
        placeholder: TX,
        indentWithTab: SX,
        basicSetup: zX
      }), vX = [kX, yX, ...mX];
      return LX && "function" === typeof LX && vX.push(oX.h.updateListener.of(LX)), vX = vX.concat(cX), (0, nX.useLayoutEffect)((() => {
        if (JX && !MX) {
          var XX = {
              doc: RX,
              selection: CX,
              extensions: vX
            },
            fX = ZX ? AX.q.fromJSON(ZX.json, XX, ZX.fields) : AX.q.create(XX);
          if (UX(fX), !BX) {
            var aX = new oX.h({
              state: fX,
              parent: JX,
              root: WX
            });
            VX(aX), iX && iX(aX, fX)
          }
        }
        return () => {
          BX && (UX(void 0), VX(void 0))
        }
      }), [JX, MX]), (0, nX.useEffect)((() => {
        XX.container && pX(XX.container)
      }), [XX.container]), (0, nX.useEffect)((() => () => {
        BX && (BX.destroy(), VX(void 0)), FX.current && (FX.current.cancel(), FX.current = null)
      }), [BX]), (0, nX.useEffect)((() => {
        dX && BX && BX.focus()
      }), [dX, BX]), (0, nX.useEffect)((() => {
        BX && BX.dispatch({
          effects: AX.I.reconfigure.of(vX)
        })
      }), [hX, cX, PX, GX, NX, eX, bX, QX, TX, uX, jX, SX, zX, fX, LX]), (0, nX.useEffect)((() => {
        if (void 0 !== RX) {
          var XX = BX ? BX.state.doc.toString() : "";
          if (BX && RX !== XX) {
            var CX = () => {
              BX && RX !== BX.state.doc.toString() && BX.dispatch({
                changes: {
                  from: 0,
                  to: BX.state.doc.toString().length,
                  insert: RX || ""
                },
                annotations: [bC.of(!0)]
              })
            };
            FX.current && !FX.current.isDone ? xX.current = CX : CX()
          }
        }
      }), [RX, BX]), {
        state: MX,
        setState: UX,
        view: BX,
        setView: VX,
        container: JX,
        setContainer: pX
      }
    }
    var uC = CX(1373),
      jC = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      SC = (0, nX.forwardRef)(((XX, RX) => {
        var {
          className: CX,
          value: AX = "",
          selection: oX,
          extensions: iX = [],
          onChange: LX,
          onStatistics: cX,
          onCreateEditor: dX,
          onUpdate: hX,
          autoFocus: PX,
          theme: GX = "light",
          height: NX,
          minHeight: eX,
          maxHeight: bX,
          width: QX,
          minWidth: TX,
          maxWidth: uX,
          basicSetup: jX,
          placeholder: SX,
          indentWithTab: zX,
          editable: WX,
          readOnly: ZX,
          root: JX,
          initialState: pX
        } = XX, BX = (0, aX.c)(XX, jC), VX = (0, nX.useRef)(null), {
          state: MX,
          view: UX,
          container: FX,
          setContainer: xX
        } = TC({
          root: JX,
          value: AX,
          autoFocus: PX,
          theme: GX,
          height: NX,
          minHeight: eX,
          maxHeight: bX,
          width: QX,
          minWidth: TX,
          maxWidth: uX,
          basicSetup: jX,
          placeholder: SX,
          indentWithTab: zX,
          editable: WX,
          readOnly: ZX,
          selection: oX,
          onChange: LX,
          onStatistics: cX,
          onCreateEditor: dX,
          onUpdate: hX,
          extensions: iX,
          initialState: pX
        });
        (0, nX.useImperativeHandle)(RX, (() => ({
          editor: VX.current,
          state: MX,
          view: UX
        })), [VX, FX, MX, UX]);
        var yX = (0, nX.useCallback)((XX => {
          VX.current = XX, xX(XX)
        }), [xX]);
        if ("string" !== typeof AX) throw new Error("value must be typeof string but got " + typeof AX);
        var kX = "string" === typeof GX ? "cm-theme-" + GX : "cm-theme";
        return (0, uC.jsx)("div", (0, fX.d)({
          ref: yX,
          className: kX + (CX ? " " + CX : "")
        }, BX))
      }));
    SC.displayName = "CodeMirror";
    const zC = SC
  },
  53747: (XX, RX, CX) => {
    function fX() {
      var XX = arguments[0];
      "string" == typeof XX && (XX = document.createElement(XX));
      var RX = 1,
        CX = arguments[1];
      if (CX && "object" == typeof CX && null == CX.nodeType && !Array.isArray(CX)) {
        for (var fX in CX)
          if (Object.prototype.hasOwnProperty.call(CX, fX)) {
            var nX = CX[fX];
            "string" == typeof nX ? XX.setAttribute(fX, nX) : null != nX && (XX[fX] = nX)
          } RX++
      }
      for (; RX < arguments.length; RX++) aX(XX, arguments[RX]);
      return XX
    }

    function aX(XX, RX) {
      if ("string" == typeof RX) XX.appendChild(document.createTextNode(RX));
      else if (null == RX);
      else if (null != RX.nodeType) XX.appendChild(RX);
      else {
        if (!Array.isArray(RX)) throw new RangeError("Unsupported child node: " + RX);
        for (var CX = 0; CX < RX.length; CX++) aX(XX, RX[CX])
      }
    }
    CX.d(RX, {
      b: () => fX
    })
  },
  53745: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX
    });
    const fX = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      aX = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      nX = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class AX {
      constructor(XX, RX) {
        this.rules = [];
        let {
          finish: CX
        } = RX || {};

        function fX(XX) {
          return /^@/.test(XX) ? [XX] : XX.split(/,\s*/)
        }

        function aX(XX, RX, nX, AX) {
          let oX = [],
            iX = /^@(\w+)\b/.exec(XX[0]),
            LX = iX && "keyframes" == iX[1];
          if (iX && null == RX) return nX.push(XX[0] + ";");
          for (let CX in RX) {
            let AX = RX[CX];
            if (/&/.test(CX)) aX(CX.split(/,\s*/).map((RX => XX.map((XX => RX.replace(/&/, XX))))).reduce(((XX, RX) => XX.concat(RX))), AX, nX);
            else if (AX && "object" == typeof AX) {
              if (!iX) throw new RangeError("The value of a property (" + CX + ") should be a primitive value.");
              aX(fX(CX), AX, oX, LX)
            } else null != AX && oX.push(CX.replace(/_.*/, "").replace(/[A-Z]/g, (XX => "-" + XX.toLowerCase())) + ": " + AX + ";")
          }(oX.length || LX) && nX.push((!CX || iX || AX ? XX : XX.map(CX)).join(", ") + " {" + oX.join(" ") + "}")
        }
        for (let nX in XX) aX(fX(nX), XX[nX], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let XX = nX[fX] || 1;
        return nX[fX] = XX + 1, "\u037c" + XX.toString(36)
      }
      static mount(XX, RX, CX) {
        let fX = XX[aX],
          nX = CX && CX.nonce;
        fX ? nX && fX.setNonce(nX) : fX = new iX(XX, nX), fX.mount(Array.isArray(RX) ? RX : [RX], XX)
      }
    }
    let oX = new Map;
    class iX {
      constructor(XX, RX) {
        let CX = XX.ownerDocument || XX,
          fX = CX.defaultView;
        if (!XX.head && XX.adoptedStyleSheets && fX.CSSStyleSheet) {
          let RX = oX.get(CX);
          if (RX) return XX[aX] = RX;
          this.sheet = new fX.CSSStyleSheet, oX.set(CX, this)
        } else this.styleTag = CX.createElement("style"), RX && this.styleTag.setAttribute("nonce", RX);
        this.modules = [], XX[aX] = this
      }
      mount(XX, RX) {
        let CX = this.sheet,
          fX = 0,
          aX = 0;
        for (let nX = 0; nX < XX.length; nX++) {
          let RX = XX[nX],
            AX = this.modules.indexOf(RX);
          if (AX < aX && AX > -1 && (this.modules.splice(AX, 1), aX--, AX = -1), -1 == AX) {
            if (this.modules.splice(aX++, 0, RX), CX)
              for (let XX = 0; XX < RX.rules.length; XX++) CX.insertRule(RX.rules[XX], fX++)
          } else {
            for (; aX < AX;) fX += this.modules[aX++].rules.length;
            fX += RX.rules.length, aX++
          }
        }
        if (CX) RX.adoptedStyleSheets.indexOf(this.sheet) < 0 && (RX.adoptedStyleSheets = [this.sheet, ...RX.adoptedStyleSheets]);
        else {
          let XX = "";
          for (let RX = 0; RX < this.modules.length; RX++) XX += this.modules[RX].getRules() + "\n";
          this.styleTag.textContent = XX;
          let CX = RX.head || RX;
          this.styleTag.parentNode != CX && CX.insertBefore(this.styleTag, CX.firstChild)
        }
      }
      setNonce(XX) {
        this.styleTag && this.styleTag.getAttribute("nonce") != XX && this.styleTag.setAttribute("nonce", XX)
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);