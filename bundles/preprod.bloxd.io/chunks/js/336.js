export const id = 336;
export const ids = [336];
export const modules = {
  53364: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => iw,
      f: () => Xw,
      h: () => Aw,
      l: () => GT,
      n: () => Kw,
      r: () => oT,
      s: () => mw
    });
    var dT = NT(53370),
      yT = NT(53377),
      rT = NT(53384);
    class xT {
      constructor(TT, wT, NT, dT) {
        this.state = TT, this.pos = wT, this.explicit = NT, this.view = dT, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(TT) {
        let wT = (0, rT.ub)(this.state).resolveInner(this.pos, -1);
        for (; wT && TT.indexOf(wT.name) < 0;) wT = wT.parent;
        return wT ? {
          from: wT.from,
          to: this.pos,
          text: this.state.sliceDoc(wT.from, this.pos),
          type: wT.type
        } : null
      }
      matchBefore(TT) {
        let wT = this.state.doc.lineAt(this.pos),
          NT = Math.max(wT.from, this.pos - 250),
          dT = wT.text.slice(NT - wT.from, this.pos - wT.from),
          yT = dT.search(mT(TT, !1));
        return yT < 0 ? null : {
          from: NT + yT,
          to: this.pos,
          text: dT.slice(yT)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(TT, wT, NT) {
        "abort" == TT && this.abortListeners && (this.abortListeners.push(wT), NT && NT.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function YT(TT) {
      let wT = Object.keys(TT).join(""),
        NT = /\w/.test(wT);
      return NT && (wT = wT.replace(/\w/g, "")), `[${NT?"\\w":""}${wT.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function GT(TT) {
      let wT = TT.map((TT => "string" == typeof TT ? {
          label: TT
        } : TT)),
        [NT, dT] = wT.every((TT => /^\w+$/.test(TT.label))) ? [/\w*$/, /\w+$/] : function(TT) {
          let wT = Object.create(null),
            NT = Object.create(null);
          for (let {
              label: yT
            }
            of TT) {
            wT[yT[0]] = !0;
            for (let TT = 1; TT < yT.length; TT++) NT[yT[TT]] = !0
          }
          let dT = YT(wT) + YT(NT) + "*$";
          return [new RegExp("^" + dT), new RegExp(dT)]
        }(wT);
      return TT => {
        let yT = TT.matchBefore(dT);
        return yT || TT.explicit ? {
          from: yT ? yT.from : TT.pos,
          options: wT,
          validFor: NT
        } : null
      }
    }

    function oT(TT, wT) {
      return NT => {
        for (let wT = (0, rT.ub)(NT.state).resolveInner(NT.pos, -1); wT; wT = wT.parent) {
          if (TT.indexOf(wT.name) > -1) return null;
          if (wT.type.isTop) break
        }
        return wT(NT)
      }
    }
    class VT {
      constructor(TT, wT, NT, dT) {
        this.completion = TT, this.source = wT, this.match = NT, this.score = dT
      }
    }

    function hT(TT) {
      return TT.selection.main.from
    }

    function mT(TT, wT) {
      var NT;
      let {
        source: dT
      } = TT, yT = wT && "^" != dT[0], rT = "$" != dT[dT.length - 1];
      return yT || rT ? new RegExp(`${yT?"^":""}(?:${dT})${rT?"$":""}`, null !== (NT = TT.flags) && void 0 !== NT ? NT : TT.ignoreCase ? "i" : "") : TT
    }
    const WT = dT.c.define();

    function BT(TT, wT, NT, yT) {
      let {
        main: rT
      } = TT.selection, xT = NT - rT.from, YT = yT - rT.from;
      return {
        ...TT.changeByRange((GT => {
          if (GT != rT && NT != yT && TT.sliceDoc(GT.from + xT, GT.from + YT) != TT.sliceDoc(NT, yT)) return {
            range: GT
          };
          let oT = TT.toText(wT);
          return {
            changes: {
              from: GT.from + xT,
              to: yT == rT.from ? GT.to : GT.from + YT,
              insert: oT
            },
            range: dT.g.cursor(GT.from + xT + oT.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const FT = new WeakMap;

    function RT(TT) {
      if (!Array.isArray(TT)) return TT;
      let wT = FT.get(TT);
      return wT || FT.set(TT, wT = GT(TT)), wT
    }
    const ST = dT.B.define(),
      AT = dT.B.define();
    class DT {
      constructor(TT) {
        this.pattern = TT, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let wT = 0; wT < TT.length;) {
          let NT = (0, dT.M)(TT, wT),
            yT = (0, dT.O)(NT);
          this.chars.push(NT);
          let rT = TT.slice(wT, wT + yT),
            xT = rT.toUpperCase();
          this.folded.push((0, dT.M)(xT == rT ? rT.toLowerCase() : xT, 0)), wT += yT
        }
        this.astral = TT.length != this.chars.length
      }
      ret(TT, wT) {
        return this.score = TT, this.matched = wT, this
      }
      match(TT) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (TT.length < this.pattern.length) return null;
        let {
          chars: wT,
          folded: NT,
          any: yT,
          precise: rT,
          byWord: xT
        } = this;
        if (1 == wT.length) {
          let yT = (0, dT.M)(TT, 0),
            rT = (0, dT.O)(yT),
            xT = rT == TT.length ? 0 : -100;
          if (yT == wT[0]);
          else {
            if (yT != NT[0]) return null;
            xT += -200
          }
          return this.ret(xT, [0, rT])
        }
        let YT = TT.indexOf(this.pattern);
        if (0 == YT) return this.ret(TT.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let GT = wT.length,
          oT = 0;
        if (YT < 0) {
          for (let rT = 0, xT = Math.min(TT.length, 200); rT < xT && oT < GT;) {
            let xT = (0, dT.M)(TT, rT);
            xT != wT[oT] && xT != NT[oT] || (yT[oT++] = rT), rT += (0, dT.O)(xT)
          }
          if (oT < GT) return null
        }
        let VT = 0,
          hT = 0,
          mT = !1,
          WT = 0,
          BT = -1,
          FT = -1,
          RT = /[a-z]/.test(TT),
          ST = !0;
        for (let AT = 0, DT = Math.min(TT.length, 200), MT = 0; AT < DT && hT < GT;) {
          let yT = (0, dT.M)(TT, AT);
          YT < 0 && (VT < GT && yT == wT[VT] && (rT[VT++] = AT), WT < GT && (yT == wT[WT] || yT == NT[WT] ? (0 == WT && (BT = AT), FT = AT + 1, WT++) : WT = 0));
          let oT, DT = yT < 255 ? yT >= 48 && yT <= 57 || yT >= 97 && yT <= 122 ? 2 : yT >= 65 && yT <= 90 ? 1 : 0 : (oT = (0, dT.Y)(yT)) != oT.toLowerCase() ? 1 : oT != oT.toUpperCase() ? 2 : 0;
          (!AT || 1 == DT && RT || 0 == MT && 0 != DT) && (wT[hT] == yT || NT[hT] == yT && (mT = !0) ? xT[hT++] = AT : xT.length && (ST = !1)), MT = DT, AT += (0, dT.O)(yT)
        }
        return hT == GT && 0 == xT[0] && ST ? this.result((mT ? -200 : 0) - 100, xT, TT) : WT == GT && 0 == BT ? this.ret(-200 - TT.length + (FT == TT.length ? 0 : -100), [0, FT]) : YT > -1 ? this.ret(-700 - TT.length, [YT, YT + this.pattern.length]) : WT == GT ? this.ret(-900 - TT.length, [BT, FT]) : hT == GT ? this.result((mT ? -200 : 0) - 100 - 700 + (ST ? 0 : -1100), xT, TT) : 2 == wT.length ? null : this.result((yT[0] ? -700 : 0) - 200 - 1100, yT, TT)
      }
      result(TT, wT, NT) {
        let yT = [],
          rT = 0;
        for (let xT of wT) {
          let TT = xT + (this.astral ? (0, dT.O)((0, dT.M)(NT, xT)) : 1);
          rT && yT[rT - 1] == xT ? yT[rT - 1] = TT : (yT[rT++] = xT, yT[rT++] = TT)
        }
        return this.ret(TT - NT.length, yT)
      }
    }
    class MT {
      constructor(TT) {
        this.pattern = TT, this.matched = [], this.score = 0, this.folded = TT.toLowerCase()
      }
      match(TT) {
        if (TT.length < this.pattern.length) return null;
        let wT = TT.slice(0, this.pattern.length),
          NT = wT == this.pattern ? 0 : wT.toLowerCase() == this.folded ? -200 : null;
        return null == NT ? null : (this.matched = [0, wT.length], this.score = NT + (TT.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const uT = dT.l.define({
      combine: TT => (0, dT.R)(TT, {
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
        positionInfo: kT,
        filterStrict: !1,
        compareCompletions: (TT, wT) => (TT.sortText || TT.label).localeCompare(wT.sortText || wT.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (TT, wT) => TT && wT,
        closeOnBlur: (TT, wT) => TT && wT,
        icons: (TT, wT) => TT && wT,
        tooltipClass: (TT, wT) => NT => fT(TT(NT), wT(NT)),
        optionClass: (TT, wT) => NT => fT(TT(NT), wT(NT)),
        addToOptions: (TT, wT) => TT.concat(wT),
        filterStrict: (TT, wT) => TT || wT
      })
    });

    function fT(TT, wT) {
      return TT ? wT ? TT + " " + wT : TT : wT
    }

    function kT(TT, wT, NT, dT, rT, xT) {
      let YT, GT, oT = TT.textDirection == yT.g.RTL,
        VT = oT,
        hT = !1,
        mT = "top",
        WT = wT.left - rT.left,
        BT = rT.right - wT.right,
        FT = dT.right - dT.left,
        RT = dT.bottom - dT.top;
      if (VT && WT < Math.min(FT, BT) ? VT = !1 : !VT && BT < Math.min(FT, WT) && (VT = !0), FT <= (VT ? WT : BT)) YT = Math.max(rT.top, Math.min(NT.top, rT.bottom - RT)) - wT.top, GT = Math.min(400, VT ? WT : BT);
      else {
        hT = !0, GT = Math.min(400, (oT ? wT.right : rT.right - wT.left) - 30);
        let TT = rT.bottom - wT.bottom;
        TT >= RT || TT > wT.top ? YT = NT.bottom - wT.top : (mT = "bottom", YT = wT.bottom - NT.top)
      }
      return {
        style: `${mT}: ${YT/((wT.bottom-wT.top)/xT.offsetHeight)}px; max-width: ${GT/((wT.right-wT.left)/xT.offsetWidth)}px`,
        class: "cm-completionInfo-" + (hT ? oT ? "left-narrow" : "right-narrow" : VT ? "left" : "right")
      }
    }
    const XT = dT.B.define();

    function UT(TT, wT, NT) {
      if (TT <= NT) return {
        from: 0,
        to: TT
      };
      if (wT < 0 && (wT = 0), wT <= TT >> 1) {
        let TT = Math.floor(wT / NT);
        return {
          from: TT * NT,
          to: (TT + 1) * NT
        }
      }
      let dT = Math.floor((TT - wT) / NT);
      return {
        from: TT - (dT + 1) * NT,
        to: TT - dT * NT
      }
    }
    class lT {
      constructor(TT, wT, NT) {
        this.view = TT, this.stateField = wT, this.applyCompletion = NT, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: TT => this.placeInfo(TT),
          key: this
        }, this.space = null, this.currentClass = "";
        let dT = TT.state.field(wT),
          {
            options: yT,
            selected: rT
          } = dT.open,
          xT = TT.state.facet(uT);
        this.optionContent = function(TT) {
          let wT = TT.addToOptions.slice();
          return TT.icons && wT.push({
            render(TT) {
              let wT = document.createElement("div");
              return wT.classList.add("cm-completionIcon"), TT.type && wT.classList.add(...TT.type.split(/\s+/g).map((TT => "cm-completionIcon-" + TT))), wT.setAttribute("aria-hidden", "true"), wT
            },
            position: 20
          }), wT.push({
            render(TT, wT, NT, dT) {
              let yT = document.createElement("span");
              yT.className = "cm-completionLabel";
              let rT = TT.displayLabel || TT.label,
                xT = 0;
              for (let YT = 0; YT < dT.length;) {
                let TT = dT[YT++],
                  wT = dT[YT++];
                TT > xT && yT.appendChild(document.createTextNode(rT.slice(xT, TT)));
                let NT = yT.appendChild(document.createElement("span"));
                NT.appendChild(document.createTextNode(rT.slice(TT, wT))), NT.className = "cm-completionMatchedText", xT = wT
              }
              return xT < rT.length && yT.appendChild(document.createTextNode(rT.slice(xT))), yT
            },
            position: 50
          }, {
            render(TT) {
              if (!TT.detail) return null;
              let wT = document.createElement("span");
              return wT.className = "cm-completionDetail", wT.textContent = TT.detail, wT
            },
            position: 80
          }), wT.sort(((TT, wT) => TT.position - wT.position)).map((TT => TT.render))
        }(xT), this.optionClass = xT.optionClass, this.tooltipClass = xT.tooltipClass, this.range = UT(yT.length, rT, xT.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(TT.state), this.dom.addEventListener("mousedown", (NT => {
          let {
            options: dT
          } = TT.state.field(wT).open;
          for (let wT, yT = NT.target; yT && yT != this.dom; yT = yT.parentNode)
            if ("LI" == yT.nodeName && (wT = /-(\d+)$/.exec(yT.id)) && +wT[1] < dT.length) return this.applyCompletion(TT, dT[+wT[1]]), void NT.preventDefault();
          if (NT.target == this.list) {
            let wT = this.list.classList.contains("cm-completionListIncompleteTop") && NT.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && NT.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != wT && (TT.dispatch({
              effects: XT.of(wT)
            }), NT.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (wT => {
          let NT = TT.state.field(this.stateField, !1);
          NT && NT.tooltip && TT.state.facet(uT).closeOnBlur && wT.relatedTarget != TT.contentDOM && TT.dispatch({
            effects: AT.of(null)
          })
        })), this.showOptions(yT, dT.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(TT, wT) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(TT, wT, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(TT) {
        var wT;
        let NT = TT.state.field(this.stateField),
          dT = TT.startState.field(this.stateField);
        if (this.updateTooltipClass(TT.state), NT != dT) {
          let {
            options: yT,
            selected: rT,
            disabled: xT
          } = NT.open;
          dT.open && dT.open.options == yT || (this.range = UT(yT.length, rT, TT.state.facet(uT).maxRenderedOptions), this.showOptions(yT, NT.id)), this.updateSel(), xT != (null === (wT = dT.open) || void 0 === wT ? void 0 : wT.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!xT)
        }
      }
      updateTooltipClass(TT) {
        let wT = this.tooltipClass(TT);
        if (wT != this.currentClass) {
          for (let TT of this.currentClass.split(" ")) TT && this.dom.classList.remove(TT);
          for (let TT of wT.split(" ")) TT && this.dom.classList.add(TT);
          this.currentClass = wT
        }
      }
      positioned(TT) {
        this.space = TT, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let TT = this.view.state.field(this.stateField),
          wT = TT.open;
        (wT.selected > -1 && wT.selected < this.range.from || wT.selected >= this.range.to) && (this.range = UT(wT.options.length, wT.selected, this.view.state.facet(uT).maxRenderedOptions), this.showOptions(wT.options, TT.id));
        let NT = this.updateSelectedOption(wT.selected);
        if (NT) {
          this.destroyInfo();
          let {
            completion: dT
          } = wT.options[wT.selected], {
            info: rT
          } = dT;
          if (!rT) return;
          let xT = "string" === typeof rT ? document.createTextNode(rT) : rT(dT);
          if (!xT) return;
          "then" in xT ? xT.then((wT => {
            wT && this.view.state.field(this.stateField, !1) == TT && this.addInfoPane(wT, dT)
          })).catch((TT => (0, yT.S)(this.view.state, TT, "completion info"))) : (this.addInfoPane(xT, dT), NT.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(TT, wT) {
        this.destroyInfo();
        let NT = this.info = document.createElement("div");
        if (NT.className = "cm-tooltip cm-completionInfo", NT.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != TT.nodeType) NT.appendChild(TT), this.infoDestroy = null;
        else {
          let {
            dom: wT,
            destroy: dT
          } = TT;
          NT.appendChild(wT), this.infoDestroy = dT || null
        }
        this.dom.appendChild(NT), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(TT) {
        let wT = null;
        for (let NT = this.list.firstChild, dT = this.range.from; NT; NT = NT.nextSibling, dT++) "LI" == NT.nodeName && NT.id ? dT == TT ? NT.hasAttribute("aria-selected") || (NT.setAttribute("aria-selected", "true"), wT = NT) : NT.hasAttribute("aria-selected") && (NT.removeAttribute("aria-selected"), NT.removeAttribute("aria-describedby")) : dT--;
        return wT && function(TT, wT) {
          let NT = TT.getBoundingClientRect(),
            dT = wT.getBoundingClientRect(),
            yT = NT.height / TT.offsetHeight;
          dT.top < NT.top ? TT.scrollTop -= (NT.top - dT.top) / yT : dT.bottom > NT.bottom && (TT.scrollTop += (dT.bottom - NT.bottom) / yT)
        }(this.list, wT), wT
      }
      measureInfo() {
        let TT = this.dom.querySelector("[aria-selected]");
        if (!TT || !this.info) return null;
        let wT = this.dom.getBoundingClientRect(),
          NT = this.info.getBoundingClientRect(),
          dT = TT.getBoundingClientRect(),
          yT = this.space;
        if (!yT) {
          let TT = this.dom.ownerDocument.documentElement;
          yT = {
            left: 0,
            top: 0,
            right: TT.clientWidth,
            bottom: TT.clientHeight
          }
        }
        return dT.top > Math.min(yT.bottom, wT.bottom) - 10 || dT.bottom < Math.max(yT.top, wT.top) + 10 ? null : this.view.state.facet(uT).positionInfo(this.view, wT, dT, NT, yT, this.dom)
      }
      placeInfo(TT) {
        this.info && (TT ? (TT.style && (this.info.style.cssText = TT.style), this.info.className = "cm-tooltip cm-completionInfo " + (TT.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(TT, wT, NT) {
        const dT = document.createElement("ul");
        dT.id = wT, dT.setAttribute("role", "listbox"), dT.setAttribute("aria-expanded", "true"), dT.setAttribute("aria-label", this.view.state.phrase("Completions")), dT.addEventListener("mousedown", (TT => {
          TT.target == dT && TT.preventDefault()
        }));
        let yT = null;
        for (let rT = NT.from; rT < NT.to; rT++) {
          let {
            completion: xT,
            match: YT
          } = TT[rT], {
            section: GT
          } = xT;
          if (GT) {
            let TT = "string" == typeof GT ? GT : GT.name;
            if (TT != yT && (rT > NT.from || 0 == NT.from))
              if (yT = TT, "string" != typeof GT && GT.header) dT.appendChild(GT.header(GT));
              else {
                dT.appendChild(document.createElement("completion-section")).textContent = TT
              }
          }
          const oT = dT.appendChild(document.createElement("li"));
          oT.id = wT + "-" + rT, oT.setAttribute("role", "option");
          let VT = this.optionClass(xT);
          VT && (oT.className = VT);
          for (let TT of this.optionContent) {
            let wT = TT(xT, this.view.state, this.view, YT);
            wT && oT.appendChild(wT)
          }
        }
        return NT.from && dT.classList.add("cm-completionListIncompleteTop"), NT.to < TT.length && dT.classList.add("cm-completionListIncompleteBottom"), dT
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function bT(TT, wT) {
      return NT => new lT(NT, TT, wT)
    }

    function gT(TT) {
      return 100 * (TT.boost || 0) + (TT.apply ? 10 : 0) + (TT.info ? 5 : 0) + (TT.type ? 1 : 0)
    }
    class eT {
      constructor(TT, wT, NT, dT, yT, rT) {
        this.options = TT, this.attrs = wT, this.tooltip = NT, this.timestamp = dT, this.selected = yT, this.disabled = rT
      }
      setSelected(TT, wT) {
        return TT == this.selected || TT >= this.options.length ? this : new eT(this.options, cT(wT, TT), this.tooltip, this.timestamp, TT, this.disabled)
      }
      static build(TT, wT, NT, dT, yT, rT) {
        if (dT && !rT && TT.some((TT => TT.isPending))) return dT.setDisabled();
        let xT = function(TT, wT) {
          let NT = [],
            dT = null,
            yT = null,
            rT = TT => {
              NT.push(TT);
              let {
                section: wT
              } = TT.completion;
              if (wT) {
                dT || (dT = []);
                let TT = "string" == typeof wT ? wT : wT.name;
                dT.some((wT => wT.name == TT)) || dT.push("string" == typeof wT ? {
                  name: TT
                } : wT)
              }
            },
            xT = wT.facet(uT);
          for (let hT of TT)
            if (hT.hasResult()) {
              let TT = hT.result.getMatch;
              if (!1 === hT.result.filter)
                for (let wT of hT.result.options) rT(new VT(wT, hT.source, TT ? TT(wT) : [], 1e9 - NT.length));
              else {
                let NT, dT = wT.sliceDoc(hT.from, hT.to),
                  YT = xT.filterStrict ? new MT(dT) : new DT(dT);
                for (let wT of hT.result.options)
                  if (NT = YT.match(wT.label)) {
                    let dT = wT.displayLabel ? TT ? TT(wT, NT.matched) : [] : NT.matched,
                      xT = NT.score + (wT.boost || 0);
                    if (rT(new VT(wT, hT.source, dT, xT)), "object" == typeof wT.section && "dynamic" === wT.section.rank) {
                      let {
                        name: TT
                      } = wT.section;
                      yT || (yT = Object.create(null)), yT[TT] = Math.max(xT, yT[TT] || -1e9)
                    }
                  }
              }
            } if (dT) {
            let TT = Object.create(null),
              wT = 0,
              rT = (TT, wT) => ("dynamic" === TT.rank && "dynamic" === wT.rank ? yT[wT.name] - yT[TT.name] : 0) || ("number" == typeof TT.rank ? TT.rank : 1e9) - ("number" == typeof wT.rank ? wT.rank : 1e9) || (TT.name < wT.name ? -1 : 1);
            for (let NT of dT.sort(rT)) wT -= 1e5, TT[NT.name] = wT;
            for (let dT of NT) {
              let {
                section: wT
              } = dT.completion;
              wT && (dT.score += TT["string" == typeof wT ? wT : wT.name])
            }
          }
          let YT = [],
            GT = null,
            oT = xT.compareCompletions;
          for (let VT of NT.sort(((TT, wT) => wT.score - TT.score || oT(TT.completion, wT.completion)))) {
            let TT = VT.completion;
            !GT || GT.label != TT.label || GT.detail != TT.detail || null != GT.type && null != TT.type && GT.type != TT.type || GT.apply != TT.apply || GT.boost != TT.boost ? YT.push(VT) : gT(VT.completion) > gT(GT) && (YT[YT.length - 1] = VT), GT = VT.completion
          }
          return YT
        }(TT, wT);
        if (!xT.length) return dT && TT.some((TT => TT.isPending)) ? dT.setDisabled() : null;
        let YT = wT.facet(uT).selectOnOpen ? 0 : -1;
        if (dT && dT.selected != YT && -1 != dT.selected) {
          let TT = dT.options[dT.selected].completion;
          for (let wT = 0; wT < xT.length; wT++)
            if (xT[wT].completion == TT) {
              YT = wT;
              break
            }
        }
        return new eT(xT, cT(NT, YT), {
          pos: TT.reduce(((TT, wT) => wT.hasResult() ? Math.min(TT, wT.from) : TT), 1e8),
          create: pT,
          above: yT.aboveCursor
        }, dT ? dT.timestamp : Date.now(), YT, !1)
      }
      map(TT) {
        return new eT(this.options, this.attrs, {
          ...this.tooltip,
          pos: TT.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new eT(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class LT {
      constructor(TT, wT, NT) {
        this.active = TT, this.id = wT, this.open = NT
      }
      static start() {
        return new LT(KT, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(TT) {
        let {
          state: wT
        } = TT, NT = wT.facet(uT), dT = (NT.override || wT.languageDataAt("autocomplete", hT(wT)).map(RT)).map((wT => (this.active.find((TT => TT.source == wT)) || new PT(wT, this.active.some((TT => 0 != TT.state)) ? 1 : 0)).update(TT, NT)));
        dT.length == this.active.length && dT.every(((TT, wT) => TT == this.active[wT])) && (dT = this.active);
        let yT = this.open,
          rT = TT.effects.some((TT => TT.is(zT)));
        yT && TT.docChanged && (yT = yT.map(TT.changes)), TT.selection || dT.some((wT => wT.hasResult() && TT.changes.touchesRange(wT.from, wT.to))) || ! function(TT, wT) {
          if (TT == wT) return !0;
          for (let NT = 0, dT = 0;;) {
            for (; NT < TT.length && !TT[NT].hasResult();) NT++;
            for (; dT < wT.length && !wT[dT].hasResult();) dT++;
            let yT = NT == TT.length,
              rT = dT == wT.length;
            if (yT || rT) return yT == rT;
            if (TT[NT++].result != wT[dT++].result) return !1
          }
        }(dT, this.active) || rT ? yT = eT.build(dT, wT, this.id, yT, NT, rT) : yT && yT.disabled && !dT.some((TT => TT.isPending)) && (yT = null), !yT && dT.every((TT => !TT.isPending)) && dT.some((TT => TT.hasResult())) && (dT = dT.map((TT => TT.hasResult() ? new PT(TT.source, 0) : TT)));
        for (let xT of TT.effects) xT.is(XT) && (yT = yT && yT.setSelected(xT.value, this.id));
        return dT == this.active && yT == this.open ? this : new LT(dT, this.id, yT)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? ET : iT
      }
    }
    const ET = {
        "aria-autocomplete": "list"
      },
      iT = {};

    function cT(TT, wT) {
      let NT = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": TT
      };
      return wT > -1 && (NT["aria-activedescendant"] = TT + "-" + wT), NT
    }
    const KT = [];

    function jT(TT, wT) {
      if (TT.isUserEvent("input.complete")) {
        let NT = TT.annotation(WT);
        if (NT && wT.activateOnCompletion(NT)) return 12
      }
      let NT = TT.isUserEvent("input.type");
      return NT && wT.activateOnTyping ? 5 : NT ? 1 : TT.isUserEvent("delete.backward") ? 2 : TT.selection ? 8 : TT.docChanged ? 16 : 0
    }
    class PT {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = TT, this.state = wT, this.explicit = NT
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(TT, wT) {
        let NT = jT(TT, wT),
          dT = this;
        (8 & NT || 16 & NT && this.touches(TT)) && (dT = new PT(dT.source, 0)), 4 & NT && 0 == dT.state && (dT = new PT(this.source, 1)), dT = dT.updateFor(TT, NT);
        for (let yT of TT.effects)
          if (yT.is(ST)) dT = new PT(dT.source, 1, yT.value);
          else if (yT.is(AT)) dT = new PT(dT.source, 0);
        else if (yT.is(zT))
          for (let TT of yT.value) TT.source == dT.source && (dT = TT);
        return dT
      }
      updateFor(TT, wT) {
        return this.map(TT.changes)
      }
      map(TT) {
        return this
      }
      touches(TT) {
        return TT.changes.touchesRange(hT(TT.state))
      }
    }
    class qT extends PT {
      constructor(TT, wT, NT, dT, yT, rT) {
        super(TT, 3, wT), this.limit = NT, this.result = dT, this.from = yT, this.to = rT
      }
      hasResult() {
        return !0
      }
      updateFor(TT, wT) {
        var NT;
        if (!(3 & wT)) return this.map(TT.changes);
        let dT = this.result;
        dT.map && !TT.changes.empty && (dT = dT.map(dT, TT.changes));
        let yT = TT.changes.mapPos(this.from),
          rT = TT.changes.mapPos(this.to, 1),
          YT = hT(TT.state);
        if (YT > rT || !dT || 2 & wT && (hT(TT.startState) == this.from || YT < this.limit)) return new PT(this.source, 4 & wT ? 1 : 0);
        let GT = TT.changes.mapPos(this.limit);
        return function(TT, wT, NT, dT) {
          if (!TT) return !1;
          let yT = wT.sliceDoc(NT, dT);
          return "function" == typeof TT ? TT(yT, NT, dT, wT) : mT(TT, !0).test(yT)
        }(dT.validFor, TT.state, yT, rT) ? new qT(this.source, this.explicit, GT, dT, yT, rT) : dT.update && (dT = dT.update(dT, yT, rT, new xT(TT.state, YT, !1))) ? new qT(this.source, this.explicit, GT, dT, dT.from, null !== (NT = dT.to) && void 0 !== NT ? NT : hT(TT.state)) : new PT(this.source, 1, this.explicit)
      }
      map(TT) {
        if (TT.empty) return this;
        return (this.result.map ? this.result.map(this.result, TT) : this.result) ? new qT(this.source, this.explicit, TT.mapPos(this.limit), this.result, TT.mapPos(this.from), TT.mapPos(this.to, 1)) : new PT(this.source, 0)
      }
      touches(TT) {
        return TT.changes.touchesRange(this.from, this.to)
      }
    }
    const zT = dT.B.define({
        map: (TT, wT) => TT.map((TT => TT.map(wT)))
      }),
      sT = dT.E.define({
        create: () => LT.start(),
        update: (TT, wT) => TT.update(wT),
        provide: TT => [yT.gb.from(TT, (TT => TT.tooltip)), yT.i.contentAttributes.from(TT, (TT => TT.attrs))]
      });

    function aT(TT, wT) {
      const NT = wT.completion.apply || wT.completion.label;
      let dT = TT.state.field(sT).active.find((TT => TT.source == wT.source));
      return dT instanceof qT && ("string" == typeof NT ? TT.dispatch({
        ...BT(TT.state, NT, dT.from, dT.to),
        annotations: WT.of(wT.completion)
      }) : NT(TT, wT.completion, dT.from, dT.to), !0)
    }
    const pT = bT(sT, aT);

    function nT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return NT => {
        let dT = NT.state.field(sT, !1);
        if (!dT || !dT.open || dT.open.disabled || Date.now() - dT.open.timestamp < NT.state.facet(uT).interactionDelay) return !1;
        let rT, xT = 1;
        "page" == wT && (rT = (0, yT.z)(NT, dT.open.tooltip)) && (xT = Math.max(2, Math.floor(rT.dom.offsetHeight / rT.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: YT
        } = dT.open.options, GT = dT.open.selected > -1 ? dT.open.selected + xT * (TT ? 1 : -1) : TT ? 0 : YT - 1;
        return GT < 0 ? GT = "page" == wT ? 0 : YT - 1 : GT >= YT && (GT = "page" == wT ? YT - 1 : 0), NT.dispatch({
          effects: XT.of(GT)
        }), !0
      }
    }
    const vT = TT => !!TT.state.field(sT, !1) && (TT.dispatch({
      effects: ST.of(!0)
    }), !0);
    class JT {
      constructor(TT, wT) {
        this.active = TT, this.context = wT, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const OT = yT.m.fromClass(class {
        constructor(TT) {
          this.view = TT, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let wT of TT.state.field(sT).active) wT.isPending && this.startQuery(wT)
        }
        update(TT) {
          let wT = TT.state.field(sT),
            NT = TT.state.facet(uT);
          if (!TT.selectionSet && !TT.docChanged && TT.startState.field(sT) == wT) return;
          let dT = TT.transactions.some((TT => {
            let wT = jT(TT, NT);
            return 8 & wT || (TT.selection || TT.docChanged) && !(3 & wT)
          }));
          for (let YT = 0; YT < this.running.length; YT++) {
            let wT = this.running[YT];
            if (dT || wT.context.abortOnDocChange && TT.docChanged || wT.updates.length + TT.transactions.length > 50 && Date.now() - wT.time > 1e3) {
              for (let TT of wT.context.abortListeners) try {
                TT()
              } catch (xT) {
                (0, yT.S)(this.view.state, xT)
              }
              wT.context.abortListeners = null, this.running.splice(YT--, 1)
            } else wT.updates.push(...TT.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), TT.transactions.some((TT => TT.effects.some((TT => TT.is(ST))))) && (this.pendingStart = !0);
          let rT = this.pendingStart ? 50 : NT.activateOnTypingDelay;
          if (this.debounceUpdate = wT.active.some((TT => TT.isPending && !this.running.some((wT => wT.active.source == TT.source)))) ? setTimeout((() => this.startUpdate()), rT) : -1, 0 != this.composing)
            for (let yT of TT.transactions) yT.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && yT.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: TT
          } = this.view, wT = TT.field(sT);
          for (let NT of wT.active) NT.isPending && !this.running.some((TT => TT.active.source == NT.source)) && this.startQuery(NT);
          this.running.length && wT.open && wT.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(uT).updateSyncTime))
        }
        startQuery(TT) {
          let {
            state: wT
          } = this.view, NT = hT(wT), dT = new xT(wT, NT, TT.explicit, this.view), rT = new JT(TT, dT);
          this.running.push(rT), Promise.resolve(TT.source(dT)).then((TT => {
            rT.context.aborted || (rT.done = TT || null, this.scheduleAccept())
          }), (TT => {
            this.view.dispatch({
              effects: AT.of(null)
            }), (0, yT.S)(this.view.state, TT)
          }))
        }
        scheduleAccept() {
          this.running.every((TT => void 0 !== TT.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(uT).updateSyncTime))
        }
        accept() {
          var TT;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let wT = [],
            NT = this.view.state.facet(uT),
            dT = this.view.state.field(sT);
          for (let yT = 0; yT < this.running.length; yT++) {
            let rT = this.running[yT];
            if (void 0 === rT.done) continue;
            if (this.running.splice(yT--, 1), rT.done) {
              let dT = hT(rT.updates.length ? rT.updates[0].startState : this.view.state),
                yT = Math.min(dT, rT.done.from + (rT.active.explicit ? 0 : 1)),
                xT = new qT(rT.active.source, rT.active.explicit, yT, rT.done, rT.done.from, null !== (TT = rT.done.to) && void 0 !== TT ? TT : dT);
              for (let TT of rT.updates) xT = xT.update(TT, NT);
              if (xT.hasResult()) {
                wT.push(xT);
                continue
              }
            }
            let xT = dT.active.find((TT => TT.source == rT.active.source));
            if (xT && xT.isPending)
              if (null == rT.done) {
                let TT = new PT(rT.active.source, 0);
                for (let wT of rT.updates) TT = TT.update(wT, NT);
                TT.isPending || wT.push(TT)
              } else this.startQuery(xT)
          }(wT.length || dT.open && dT.open.disabled) && this.view.dispatch({
            effects: zT.of(wT)
          })
        }
      }, {
        eventHandlers: {
          blur(TT) {
            let wT = this.view.state.field(sT, !1);
            if (wT && wT.tooltip && this.view.state.facet(uT).closeOnBlur) {
              let NT = wT.open && (0, yT.z)(this.view, wT.open.tooltip);
              NT && NT.dom.contains(TT.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: AT.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: ST.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      CT = "object" == typeof navigator && /Win/.test(navigator.platform),
      ZT = dT.r.highest(yT.i.domEventHandlers({
        keydown(TT, wT) {
          let NT = wT.state.field(sT, !1);
          if (!NT || !NT.open || NT.open.disabled || NT.open.selected < 0 || TT.key.length > 1 || TT.ctrlKey && (!CT || !TT.altKey) || TT.metaKey) return !1;
          let dT = NT.open.options[NT.open.selected],
            yT = NT.active.find((TT => TT.source == dT.source)),
            rT = dT.completion.commitCharacters || yT.result.commitCharacters;
          return rT && rT.indexOf(TT.key) > -1 && aT(wT, dT), !1
        }
      })),
      IT = yT.i.baseTheme({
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
    class tT {
      constructor(TT, wT, NT, dT) {
        this.field = TT, this.line = wT, this.from = NT, this.to = dT
      }
    }
    class QT {
      constructor(TT, wT, NT) {
        this.field = TT, this.from = wT, this.to = NT
      }
      map(TT) {
        let wT = TT.mapPos(this.from, -1, dT.p.TrackDel),
          NT = TT.mapPos(this.to, 1, dT.p.TrackDel);
        return null == wT || null == NT ? null : new QT(this.field, wT, NT)
      }
    }
    class HT {
      constructor(TT, wT) {
        this.lines = TT, this.fieldPositions = wT
      }
      instantiate(TT, wT) {
        let NT = [],
          dT = [wT],
          yT = TT.doc.lineAt(wT),
          xT = /^\s*/.exec(yT.text)[0];
        for (let GT of this.lines) {
          if (NT.length) {
            let NT = xT,
              yT = /^\t*/.exec(GT)[0].length;
            for (let wT = 0; wT < yT; wT++) NT += TT.facet(rT.ib);
            dT.push(wT + NT.length - yT), GT = NT + GT.slice(yT)
          }
          NT.push(GT), wT += GT.length + 1
        }
        let YT = this.fieldPositions.map((TT => new QT(TT.field, dT[TT.line] + TT.from, dT[TT.line] + TT.to)));
        return {
          text: NT,
          Am: YT
        }
      }
      static parse(TT) {
        let wT, NT = [],
          dT = [],
          yT = [];
        for (let rT of TT.split(/\r\n?|\n/)) {
          for (; wT = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(rT);) {
            let TT = wT[1] ? +wT[1] : null,
              xT = wT[2] || wT[3] || "",
              YT = -1,
              GT = xT.replace(/\\[{}]/g, (TT => TT[1]));
            for (let wT = 0; wT < NT.length; wT++)(null != TT ? NT[wT].seq == TT : GT && NT[wT].name == GT) && (YT = wT);
            if (YT < 0) {
              let wT = 0;
              for (; wT < NT.length && (null == TT || null != NT[wT].seq && NT[wT].seq < TT);) wT++;
              NT.splice(wT, 0, {
                seq: TT,
                name: GT
              }), YT = wT;
              for (let TT of yT) TT.field >= YT && TT.field++
            }
            for (let NT of yT)
              if (NT.line == dT.length && NT.from > wT.index) {
                let TT = wT[2] ? 3 + (wT[1] || "").length : 2;
                NT.from -= TT, NT.to -= TT
              } yT.push(new tT(YT, dT.length, wT.index, wT.index + GT.length)), rT = rT.slice(0, wT.index) + xT + rT.slice(wT.index + wT[0].length)
          }
          rT = rT.replace(/\\([{}])/g, ((TT, wT, NT) => {
            for (let rT of yT) rT.line == dT.length && rT.from > NT && (rT.from--, rT.to--);
            return wT
          })), dT.push(rT)
        }
        return new HT(dT, yT)
      }
    }
    let Tw = yT.c.widget({
        widget: new class extends yT.n {
          toDOM() {
            let TT = document.createElement("span");
            return TT.className = "cm-snippetFieldPosition", TT
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      ww = yT.c.mark({
        class: "cm-snippetField"
      });
    class Nw {
      constructor(TT, wT) {
        this.Am = TT, this.active = wT, this.deco = yT.c.set(TT.map((TT => (TT.from == TT.to ? Tw : ww).range(TT.from, TT.to))), !0)
      }
      map(TT) {
        let wT = [];
        for (let NT of this.Am) {
          let dT = NT.map(TT);
          if (!dT) return null;
          wT.push(dT)
        }
        return new Nw(wT, this.active)
      }
      selectionInsideField(TT) {
        return TT.Am.every((TT => this.Am.some((wT => wT.field == this.active && wT.from <= TT.from && wT.to >= TT.to))))
      }
    }
    const dw = dT.B.define({
        map: (TT, wT) => TT && TT.map(wT)
      }),
      yw = dT.B.define(),
      rw = dT.E.define({
        create: () => null,
        update(TT, wT) {
          for (let NT of wT.effects) {
            if (NT.is(dw)) return NT.value;
            if (NT.is(yw) && TT) return new Nw(TT.Am, NT.value)
          }
          return TT && wT.docChanged && (TT = TT.map(wT.changes)), TT && wT.selection && !TT.selectionInsideField(wT.selection) && (TT = null), TT
        },
        provide: TT => yT.i.sd.from(TT, (TT => TT ? TT.deco : yT.c.none))
      });

    function xw(TT, wT) {
      return dT.g.create(TT.filter((TT => TT.field == wT)).map((TT => dT.g.range(TT.from, TT.to))))
    }

    function Yw(TT) {
      let wT = HT.parse(TT);
      return (TT, NT, yT, rT) => {
        let {
          text: xT,
          Am: YT
        } = wT.instantiate(TT.state, yT), {
          main: GT
        } = TT.state.selection, oT = {
          changes: {
            from: yT,
            to: rT == GT.from ? GT.to : rT,
            insert: dT.I.of(xT)
          },
          scrollIntoView: !0,
          annotations: NT ? [WT.of(NT), dT.L.userEvent.of("input.complete")] : void 0
        };
        if (YT.length && (oT.selection = xw(YT, 0)), YT.some((TT => TT.field > 0))) {
          let wT = new Nw(YT, 0),
            NT = oT.effects = [dw.of(wT)];
          void 0 === TT.state.field(rw, !1) && NT.push(dT.B.appendConfig.of([rw, hw, Ww, IT]))
        }
        TT.dispatch(TT.state.update(oT))
      }
    }

    function Gw(TT) {
      return wT => {
        let {
          state: NT,
          dispatch: dT
        } = wT, yT = NT.field(rw, !1);
        if (!yT || TT < 0 && 0 == yT.active) return !1;
        let rT = yT.active + TT,
          xT = TT > 0 && !yT.Am.some((wT => wT.field == rT + TT));
        return dT(NT.update({
          selection: xw(yT.Am, rT),
          effects: dw.of(xT ? null : new Nw(yT.Am, rT)),
          scrollIntoView: !0
        })), !0
      }
    }
    const ow = [{
        key: "Tab",
        run: Gw(1),
        shift: Gw(-1)
      }, {
        key: "Escape",
        run: TT => {
          let {
            state: wT,
            dispatch: NT
          } = TT;
          return !!wT.field(rw, !1) && (NT(wT.update({
            effects: dw.of(null)
          })), !0)
        }
      }],
      Vw = dT.l.define({
        combine: TT => TT.length ? TT[0] : ow
      }),
      hw = dT.r.highest(yT.M.compute([Vw], (TT => TT.facet(Vw))));

    function mw(TT, wT) {
      return {
        ...wT,
        apply: Yw(TT)
      }
    }
    const Ww = yT.i.domEventHandlers({
      mousedown(TT, wT) {
        let NT, dT = wT.state.field(rw, !1);
        if (!dT || null == (NT = wT.posAtCoords({
            x: TT.clientX,
            y: TT.clientY
          }))) return !1;
        let yT = dT.Am.find((TT => TT.from <= NT && TT.to >= NT));
        return !(!yT || yT.field == dT.active) && (wT.dispatch({
          selection: xw(dT.Am, yT.field),
          effects: dw.of(dT.Am.some((TT => TT.field > yT.field)) ? new Nw(dT.Am, yT.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const Bw = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      Fw = dT.B.define({
        map(TT, wT) {
          let NT = wT.mapPos(TT, -1, dT.p.TrackAfter);
          return null == NT ? void 0 : NT
        }
      }),
      Rw = new class extends dT.z {};
    Rw.startSide = 1, Rw.endSide = -1;
    const Sw = dT.E.define({
      create: () => dT.y.empty,
      update(TT, wT) {
        if (TT = TT.map(wT.changes), wT.selection) {
          let NT = wT.state.doc.lineAt(wT.selection.main.head);
          TT = TT.update({
            filter: TT => TT >= NT.from && TT <= NT.to
          })
        }
        for (let NT of wT.effects) NT.is(Fw) && (TT = TT.update({
          add: [Rw.range(NT.value, NT.value + 1)]
        }));
        return TT
      }
    });

    function Aw() {
      return [kw, Sw]
    }
    const Dw = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function Mw(TT) {
      for (let wT = 0; wT < 16; wT += 2)
        if (Dw.charCodeAt(wT) == TT) return Dw.charAt(wT + 1);
      return (0, dT.Y)(TT < 128 ? TT : TT + 1)
    }

    function uw(TT, wT) {
      return TT.languageDataAt("closeBrackets", wT)[0] || Bw
    }
    const fw = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      kw = yT.i.inputHandler.of(((TT, wT, NT, yT) => {
        if ((fw ? TT.composing : TT.compositionStarted) || TT.state.readOnly) return !1;
        let rT = TT.state.selection.main;
        if (yT.length > 2 || 2 == yT.length && 1 == (0, dT.O)((0, dT.M)(yT, 0)) || wT != rT.from || NT != rT.to) return !1;
        let xT = function(TT, wT) {
          let NT = uw(TT, TT.selection.main.head),
            yT = NT.brackets || Bw.brackets;
          for (let rT of yT) {
            let xT = Mw((0, dT.M)(rT, 0));
            if (wT == rT) return xT == rT ? ew(TT, rT, yT.indexOf(rT + rT + rT) > -1, NT) : bw(TT, rT, xT, NT.before || Bw.before);
            if (wT == xT && Uw(TT, TT.selection.main.from)) return gw(TT, rT, xT)
          }
          return null
        }(TT.state, yT);
        return !!xT && (TT.dispatch(xT), !0)
      })),
      Xw = [{
        key: "Backspace",
        run: TT => {
          let {
            state: wT,
            dispatch: NT
          } = TT;
          if (wT.readOnly) return !1;
          let yT = uw(wT, wT.selection.main.head).brackets || Bw.brackets,
            rT = null,
            xT = wT.changeByRange((TT => {
              if (TT.empty) {
                let NT = function(TT, wT) {
                  let NT = TT.sliceString(wT - 2, wT);
                  return (0, dT.O)((0, dT.M)(NT, 0)) == NT.length ? NT : NT.slice(1)
                }(wT.doc, TT.head);
                for (let rT of yT)
                  if (rT == NT && lw(wT.doc, TT.head) == Mw((0, dT.M)(rT, 0))) return {
                    changes: {
                      from: TT.head - rT.length,
                      to: TT.head + rT.length
                    },
                    range: dT.g.cursor(TT.head - rT.length)
                  }
              }
              return {
                range: rT = TT
              }
            }));
          return rT || NT(wT.update(xT, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !rT
        }
      }];

    function Uw(TT, wT) {
      let NT = !1;
      return TT.field(Sw).between(0, TT.doc.length, (TT => {
        TT == wT && (NT = !0)
      })), NT
    }

    function lw(TT, wT) {
      let NT = TT.sliceString(wT, wT + 2);
      return NT.slice(0, (0, dT.O)((0, dT.M)(NT, 0)))
    }

    function bw(TT, wT, NT, yT) {
      let rT = null,
        xT = TT.changeByRange((xT => {
          if (!xT.empty) return {
            changes: [{
              insert: wT,
              from: xT.from
            }, {
              insert: NT,
              from: xT.to
            }],
            effects: Fw.of(xT.to + wT.length),
            range: dT.g.range(xT.anchor + wT.length, xT.head + wT.length)
          };
          let YT = lw(TT.doc, xT.head);
          return !YT || /\s/.test(YT) || yT.indexOf(YT) > -1 ? {
            changes: {
              insert: wT + NT,
              from: xT.head
            },
            effects: Fw.of(xT.head + wT.length),
            range: dT.g.cursor(xT.head + wT.length)
          } : {
            range: rT = xT
          }
        }));
      return rT ? null : TT.update(xT, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function gw(TT, wT, NT) {
      let yT = null,
        rT = TT.changeByRange((wT => wT.empty && lw(TT.doc, wT.head) == NT ? {
          changes: {
            from: wT.head,
            to: wT.head + NT.length,
            insert: NT
          },
          range: dT.g.cursor(wT.head + NT.length)
        } : yT = {
          range: wT
        }));
      return yT ? null : TT.update(rT, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function ew(TT, wT, NT, yT) {
      let xT = yT.stringPrefixes || Bw.stringPrefixes,
        YT = null,
        GT = TT.changeByRange((yT => {
          if (!yT.empty) return {
            changes: [{
              insert: wT,
              from: yT.from
            }, {
              insert: wT,
              from: yT.to
            }],
            effects: Fw.of(yT.to + wT.length),
            range: dT.g.range(yT.anchor + wT.length, yT.head + wT.length)
          };
          let GT, oT = yT.head,
            VT = lw(TT.doc, oT);
          if (VT == wT) {
            if (Lw(TT, oT)) return {
              changes: {
                insert: wT + wT,
                from: oT
              },
              effects: Fw.of(oT + wT.length),
              range: dT.g.cursor(oT + wT.length)
            };
            if (Uw(TT, oT)) {
              let yT = NT && TT.sliceDoc(oT, oT + 3 * wT.length) == wT + wT + wT ? wT + wT + wT : wT;
              return {
                changes: {
                  from: oT,
                  to: oT + yT.length,
                  insert: yT
                },
                range: dT.g.cursor(oT + yT.length)
              }
            }
          } else {
            if (NT && TT.sliceDoc(oT - 2 * wT.length, oT) == wT + wT && (GT = Ew(TT, oT - 2 * wT.length, xT)) > -1 && Lw(TT, GT)) return {
              changes: {
                insert: wT + wT + wT + wT,
                from: oT
              },
              effects: Fw.of(oT + wT.length),
              range: dT.g.cursor(oT + wT.length)
            };
            if (TT.charCategorizer(oT)(VT) != dT.f.Word && Ew(TT, oT, xT) > -1 && ! function(TT, wT, NT, dT) {
                let yT = (0, rT.ub)(TT).resolveInner(wT, -1),
                  xT = dT.reduce(((TT, wT) => Math.max(TT, wT.length)), 0);
                for (let rT = 0; rT < 5; rT++) {
                  let rT = TT.sliceDoc(yT.from, Math.min(yT.to, yT.from + NT.length + xT)),
                    YT = rT.indexOf(NT);
                  if (!YT || YT > -1 && dT.indexOf(rT.slice(0, YT)) > -1) {
                    let wT = yT.firstChild;
                    for (; wT && wT.from == yT.from && wT.to - wT.from > NT.length + YT;) {
                      if (TT.sliceDoc(wT.to - NT.length, wT.to) == NT) return !1;
                      wT = wT.firstChild
                    }
                    return !0
                  }
                  let GT = yT.to == wT && yT.parent;
                  if (!GT) break;
                  yT = GT
                }
                return !1
              }(TT, oT, wT, xT)) return {
              changes: {
                insert: wT + wT,
                from: oT
              },
              effects: Fw.of(oT + wT.length),
              range: dT.g.cursor(oT + wT.length)
            }
          }
          return {
            range: YT = yT
          }
        }));
      return YT ? null : TT.update(GT, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Lw(TT, wT) {
      let NT = (0, rT.ub)(TT).resolveInner(wT + 1);
      return NT.parent && NT.from == wT
    }

    function Ew(TT, wT, NT) {
      let yT = TT.charCategorizer(wT);
      if (yT(TT.sliceDoc(wT - 1, wT)) != dT.f.Word) return wT;
      for (let rT of NT) {
        let NT = wT - rT.length;
        if (TT.sliceDoc(NT, wT) == rT && yT(TT.sliceDoc(NT - 1, NT)) != dT.f.Word) return NT
      }
      return -1
    }

    function iw() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ZT, sT, uT.of(TT), OT, jw, IT]
    }
    const Kw = [{
        key: "Ctrl-Space",
        run: vT
      }, {
        mac: "Alt-`",
        run: vT
      }, {
        mac: "Alt-i",
        run: vT
      }, {
        key: "Escape",
        run: TT => {
          let wT = TT.state.field(sT, !1);
          return !(!wT || !wT.active.some((TT => 0 != TT.state))) && (TT.dispatch({
            effects: AT.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: nT(!0)
      }, {
        key: "ArrowUp",
        run: nT(!1)
      }, {
        key: "PageDown",
        run: nT(!0, "page")
      }, {
        key: "PageUp",
        run: nT(!1, "page")
      }, {
        key: "Enter",
        run: TT => {
          let wT = TT.state.field(sT, !1);
          return !(TT.state.readOnly || !wT || !wT.open || wT.open.selected < 0 || wT.open.disabled || Date.now() - wT.open.timestamp < TT.state.facet(uT).interactionDelay) && aT(TT, wT.open.options[wT.open.selected])
        }
      }],
      jw = dT.r.highest(yT.M.computeN([uT], (TT => TT.facet(uT).defaultKeymap ? [Kw] : [])))
  },
  53510: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => oT,
      f: () => mT,
      j: () => VT,
      l: () => hT
    });
    var dT = NT(53370);
    class yT {
      constructor(TT, wT, NT, dT) {
        this.origin = TT, this.changes = wT, this.effects = NT, this.clientID = dT
      }
    }
    class rT {
      constructor(TT, wT) {
        this.version = TT, this.unconfirmed = wT
      }
    }
    const xT = dT.l.define({
        combine(TT) {
          let wT = (0, dT.R)(TT, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: TT => TT
          });
          return null == wT.clientID && (wT.clientID = TT.length && TT[0].generatedID || ""), wT
        }
      }),
      YT = dT.c.define(),
      GT = dT.E.define({
        create: TT => new rT(TT.facet(xT).startVersion, []),
        update(TT, wT) {
          let NT = wT.annotation(YT);
          if (NT) return NT;
          let {
            sharedEffects: dT,
            clientID: GT
          } = wT.startState.facet(xT), oT = dT(wT);
          return oT.length || !wT.changes.empty ? new rT(TT.version, TT.unconfirmed.concat(new yT(wT, wT.changes, oT, GT))) : TT
        }
      });

    function oT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [GT, xT.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, TT))]
    }

    function VT(TT, wT) {
      let {
        version: NT,
        unconfirmed: oT
      } = TT.field(GT), {
        clientID: VT
      } = TT.facet(xT);
      NT += wT.length;
      let hT = [],
        mT = null,
        WT = 0;
      for (let yT of wT) {
        let TT = WT < oT.length ? oT[WT] : null;
        TT && TT.clientID == yT.clientID ? (mT && (mT = mT.map(TT.changes, !0)), hT = dT.B.mapEffects(hT, yT.changes), WT++) : (hT = dT.B.mapEffects(hT, yT.changes), yT.effects && (hT = hT.concat(yT.effects)), mT = mT ? mT.compose(yT.changes) : yT.changes)
      }
      if (WT && (oT = oT.slice(WT)), oT.length && (mT && (oT = oT.map((TT => {
          let wT = TT.changes.map(mT);
          return mT = mT.map(TT.changes, !0), new yT(TT.origin, wT, dT.B.mapEffects(TT.effects, mT), VT)
        }))), hT.length)) {
        let TT = oT.reduce(((TT, wT) => TT.compose(wT.changes)), dT.ChangeSet.empty(oT[0].changes.length));
        hT = dT.B.mapEffects(hT, TT)
      }
      return mT ? TT.update({
        changes: mT,
        effects: hT,
        annotations: [dT.L.addToHistory.of(!1), dT.L.remote.of(!0), YT.of(new rT(NT, oT))],
        filter: !1
      }) : TT.update({
        annotations: [YT.of(new rT(NT, oT))]
      })
    }

    function hT(TT) {
      return TT.field(GT).unconfirmed
    }

    function mT(TT) {
      return TT.field(GT).version
    }
  },
  53405: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => Fw
    });
    var dT = NT(53390);
    class yT {
      constructor(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
        let oT = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          VT = arguments.length > 10 ? arguments[10] : void 0;
        this.p = TT, this.stack = wT, this.state = NT, this.reducePos = dT, this.pos = yT, this.score = rT, this.buffer = xT, this.bufferBase = YT, this.curContext = GT, this.lookAhead = oT, this.parent = VT
      }
      toString() {
        return `[${this.stack.filter(((TT,wT)=>wT%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dT = TT.parser.context;
        return new yT(TT, [], wT, NT, NT, 0, [], 0, dT ? new rT(dT, dT.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(TT, wT) {
        this.stack.push(this.state, wT, this.bufferBase + this.buffer.length), this.state = TT
      }
      reduce(TT) {
        var wT;
        let NT = TT >> 19,
          dT = 65535 & TT,
          {
            parser: yT
          } = this.p,
          rT = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          xT = yT.dynamicPrecedence(dT);
        if (xT && (this.score += xT), 0 == NT) return this.pushState(yT.getGoto(this.state, dT, !0), this.reducePos), dT < yT.minRepeatTerm && this.storeNode(dT, this.reducePos, this.reducePos, rT ? 8 : 4, !0), void this.reduceContext(dT, this.reducePos);
        let YT = this.stack.length - 3 * (NT - 1) - (262144 & TT ? 6 : 0),
          GT = YT ? this.stack[YT - 2] : this.p.Am[0].from,
          oT = this.reducePos - GT;
        oT >= 2e3 && !(null === (wT = this.p.parser.nodeSet.types[dT]) || void 0 === wT ? void 0 : wT.isAnonymous) && (GT == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = oT) : this.p.lastBigReductionSize < oT && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = GT, this.p.lastBigReductionSize = oT));
        let VT = YT ? this.stack[YT - 1] : 0,
          hT = this.bufferBase + this.buffer.length - VT;
        if (dT < yT.minRepeatTerm || 131072 & TT) {
          let TT = yT.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(dT, GT, TT, hT + 4, !0)
        }
        if (262144 & TT) this.state = this.stack[YT];
        else {
          let TT = this.stack[YT - 3];
          this.state = yT.getGoto(TT, dT, !0)
        }
        for (; this.stack.length > YT;) this.stack.pop();
        this.reduceContext(dT, GT)
      }
      storeNode(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          yT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == TT && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let TT = this,
            dT = this.buffer.length;
          if (0 == dT && TT.parent && (dT = TT.bufferBase - TT.parent.bufferBase, TT = TT.parent), dT > 0 && 0 == TT.buffer[dT - 4] && TT.buffer[dT - 1] > -1) {
            if (wT == NT) return;
            if (TT.buffer[dT - 2] >= wT) return void(TT.buffer[dT - 2] = NT)
          }
        }
        if (yT && this.pos != NT) {
          let yT = this.buffer.length;
          if (yT > 0 && (0 != this.buffer[yT - 4] || this.buffer[yT - 1] < 0)) {
            let TT = !1;
            for (let wT = yT; wT > 0 && this.buffer[wT - 2] > NT; wT -= 4)
              if (this.buffer[wT - 1] >= 0) {
                TT = !0;
                break
              } if (TT)
              for (; yT > 0 && this.buffer[yT - 2] > NT;) this.buffer[yT] = this.buffer[yT - 4], this.buffer[yT + 1] = this.buffer[yT - 3], this.buffer[yT + 2] = this.buffer[yT - 2], this.buffer[yT + 3] = this.buffer[yT - 1], yT -= 4, dT > 4 && (dT -= 4)
          }
          this.buffer[yT] = TT, this.buffer[yT + 1] = wT, this.buffer[yT + 2] = NT, this.buffer[yT + 3] = dT
        } else this.buffer.push(TT, wT, NT, dT)
      }
      shift(TT, wT, NT, dT) {
        if (131072 & TT) this.pushState(65535 & TT, this.pos);
        else if (0 == (262144 & TT)) {
          let yT = TT,
            {
              parser: rT
            } = this.p;
          this.pos = dT;
          let xT = rT.stateFlag(yT, 1);
          !xT && (dT > NT || wT <= rT.maxNode) && (this.reducePos = dT), this.pushState(yT, xT ? NT : Math.min(NT, this.reducePos)), this.shiftContext(wT, NT), wT <= rT.maxNode && this.buffer.push(wT, NT, dT, 4)
        } else this.pos = dT, this.shiftContext(wT, NT), wT <= this.p.parser.maxNode && this.buffer.push(wT, NT, dT, 4)
      }
      apply(TT, wT, NT, dT) {
        65536 & TT ? this.reduce(TT) : this.shift(TT, wT, NT, dT)
      }
      useNode(TT, wT) {
        let NT = this.p.reused.length - 1;
        (NT < 0 || this.p.reused[NT] != TT) && (this.p.reused.push(TT), NT++);
        let dT = this.pos;
        this.reducePos = this.pos = dT + TT.length, this.pushState(wT, dT), this.buffer.push(NT, dT, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, TT, this, this.p.stream.reset(this.pos - TT.length)))
      }
      split() {
        let TT = this,
          wT = TT.buffer.length;
        for (; wT > 0 && TT.buffer[wT - 2] > TT.reducePos;) wT -= 4;
        let NT = TT.buffer.slice(wT),
          dT = TT.bufferBase + wT;
        for (; TT && dT == TT.bufferBase;) TT = TT.parent;
        return new yT(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, NT, dT, this.curContext, this.lookAhead, TT)
      }
      recoverByDelete(TT, wT) {
        let NT = TT <= this.p.parser.maxNode;
        NT && this.storeNode(TT, this.pos, wT, 4), this.storeNode(0, this.pos, wT, NT ? 8 : 4), this.pos = this.reducePos = wT, this.score -= 190
      }
      canShift(TT) {
        for (let wT = new xT(this);;) {
          let NT = this.p.parser.stateSlot(wT.state, 4) || this.p.parser.hasAction(wT.state, TT);
          if (0 == NT) return !1;
          if (0 == (65536 & NT)) return !0;
          wT.reduce(NT)
        }
      }
      recoverByInsert(TT) {
        if (this.stack.length >= 300) return [];
        let wT = this.p.parser.nextStates(this.state);
        if (wT.length > 8 || this.stack.length >= 120) {
          let NT = [];
          for (let dT, yT = 0; yT < wT.length; yT += 2)(dT = wT[yT + 1]) != this.state && this.p.parser.hasAction(dT, TT) && NT.push(wT[yT], dT);
          if (this.stack.length < 120)
            for (let TT = 0; NT.length < 8 && TT < wT.length; TT += 2) {
              let dT = wT[TT + 1];
              NT.some(((TT, wT) => 1 & wT && TT == dT)) || NT.push(wT[TT], dT)
            }
          wT = NT
        }
        let NT = [];
        for (let dT = 0; dT < wT.length && NT.length < 4; dT += 2) {
          let TT = wT[dT + 1];
          if (TT == this.state) continue;
          let yT = this.split();
          yT.pushState(TT, this.pos), yT.storeNode(0, yT.pos, yT.pos, 4, !0), yT.shiftContext(wT[dT], this.pos), yT.reducePos = this.pos, yT.score -= 200, NT.push(yT)
        }
        return NT
      }
      forceReduce() {
        let {
          parser: TT
        } = this.p, wT = TT.stateSlot(this.state, 5);
        if (0 == (65536 & wT)) return !1;
        if (!TT.validAction(this.state, wT)) {
          let NT = wT >> 19,
            dT = 65535 & wT,
            yT = this.stack.length - 3 * NT;
          if (yT < 0 || TT.getGoto(this.stack[yT], dT, !1) < 0) {
            let TT = this.findForcedReduction();
            if (null == TT) return !1;
            wT = TT
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(wT), !0
      }
      findForcedReduction() {
        let {
          parser: TT
        } = this.p, wT = [], NT = (dT, yT) => {
          if (!wT.includes(dT)) return wT.push(dT), TT.allActions(dT, (wT => {
            if (393216 & wT);
            else if (65536 & wT) {
              let NT = (wT >> 19) - yT;
              if (NT > 1) {
                let dT = 65535 & wT,
                  yT = this.stack.length - 3 * NT;
                if (yT >= 0 && TT.getGoto(this.stack[yT], dT, !1) >= 0) return NT << 19 | 65536 | dT
              }
            } else {
              let TT = NT(wT, yT + 1);
              if (null != TT) return TT
            }
          }))
        };
        return NT(this.state, 0)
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
          parser: TT
        } = this.p;
        return 65535 == TT.data[TT.stateSlot(this.state, 1)] && !TT.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(TT) {
        if (this.state != TT.state || this.stack.length != TT.stack.length) return !1;
        for (let wT = 0; wT < this.stack.length; wT += 3)
          if (this.stack[wT] != TT.stack[wT]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(TT) {
        return this.p.parser.dialect.flags[TT]
      }
      shiftContext(TT, wT) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, TT, this, this.p.stream.reset(wT)))
      }
      reduceContext(TT, wT) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, TT, this, this.p.stream.reset(wT)))
      }
      emitContext() {
        let TT = this.buffer.length - 1;
        (TT < 0 || -3 != this.buffer[TT]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let TT = this.buffer.length - 1;
        (TT < 0 || -4 != this.buffer[TT]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(TT) {
        if (TT != this.curContext.context) {
          let wT = new rT(this.curContext.tracker, TT);
          wT.hash != this.curContext.hash && this.emitContext(), this.curContext = wT
        }
      }
      setLookAhead(TT) {
        return !(TT <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = TT, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class rT {
      constructor(TT, wT) {
        this.tracker = TT, this.context = wT, this.hash = TT.strict ? TT.hash(wT) : 0
      }
    }
    class xT {
      constructor(TT) {
        this.start = TT, this.state = TT.state, this.stack = TT.stack, this.base = this.stack.length
      }
      reduce(TT) {
        let wT = 65535 & TT,
          NT = TT >> 19;
        0 == NT ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (NT - 1);
        let dT = this.start.p.parser.getGoto(this.stack[this.base - 3], wT, !0);
        this.state = dT
      }
    }
    class YT {
      constructor(TT, wT, NT) {
        this.stack = TT, this.pos = wT, this.index = NT, this.buffer = TT.buffer, 0 == this.index && this.maybeNext()
      }
      static create(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT.bufferBase + TT.buffer.length;
        return new YT(TT, wT, wT - TT.bufferBase)
      }
      maybeNext() {
        let TT = this.stack.parent;
        null != TT && (this.index = this.stack.bufferBase - TT.bufferBase, this.stack = TT, this.buffer = TT.buffer)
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
        return new YT(this.stack, this.pos, this.index)
      }
    }

    function GT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof TT) return TT;
      let NT = null;
      for (let dT = 0, yT = 0; dT < TT.length;) {
        let rT = 0;
        for (;;) {
          let wT = TT.charCodeAt(dT++),
            NT = !1;
          if (126 == wT) {
            rT = 65535;
            break
          }
          wT >= 92 && wT--, wT >= 34 && wT--;
          let yT = wT - 32;
          if (yT >= 46 && (yT -= 46, NT = !0), rT += yT, NT) break;
          rT *= 46
        }
        NT ? NT[yT++] = rT : NT = new wT(rT)
      }
      return NT
    }
    class oT {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const VT = new oT;
    class hT {
      constructor(TT, wT) {
        this.input = TT, this.Am = wT, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = VT, this.rangeIndex = 0, this.pos = this.chunkPos = wT[0].from, this.range = wT[0], this.end = wT[wT.length - 1].to, this.readNext()
      }
      resolveOffset(TT, wT) {
        let NT = this.range,
          dT = this.rangeIndex,
          yT = this.pos + TT;
        for (; yT < NT.from;) {
          if (!dT) return null;
          let TT = this.Am[--dT];
          yT -= NT.from - TT.to, NT = TT
        }
        for (; wT < 0 ? yT > NT.to : yT >= NT.to;) {
          if (dT == this.Am.length - 1) return null;
          let TT = this.Am[++dT];
          yT += TT.from - NT.to, NT = TT
        }
        return yT
      }
      clipPos(TT) {
        if (TT >= this.range.from && TT < this.range.to) return TT;
        for (let wT of this.Am)
          if (wT.to > TT) return Math.max(TT, wT.from);
        return this.end
      }
      peek(TT) {
        let wT, NT, dT = this.chunkOff + TT;
        if (dT >= 0 && dT < this.chunk.length) wT = this.pos + TT, NT = this.chunk.charCodeAt(dT);
        else {
          let dT = this.resolveOffset(TT, 1);
          if (null == dT) return -1;
          if (wT = dT, wT >= this.chunk2Pos && wT < this.chunk2Pos + this.chunk2.length) NT = this.chunk2.charCodeAt(wT - this.chunk2Pos);
          else {
            let TT = this.rangeIndex,
              dT = this.range;
            for (; dT.to <= wT;) dT = this.Am[++TT];
            this.chunk2 = this.input.chunk(this.chunk2Pos = wT), wT + this.chunk2.length > dT.to && (this.chunk2 = this.chunk2.slice(0, dT.to - wT)), NT = this.chunk2.charCodeAt(0)
          }
        }
        return wT >= this.token.lookAhead && (this.token.lookAhead = wT + 1), NT
      }
      acceptToken(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = wT ? this.resolveOffset(wT, -1) : this.pos;
        if (null == NT || NT < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = TT, this.token.end = NT
      }
      acceptTokenTo(TT, wT) {
        this.token.value = TT, this.token.end = wT
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: TT,
            chunkPos: wT
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = TT, this.chunk2Pos = wT, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let TT = this.input.chunk(this.pos),
            wT = this.pos + TT.length;
          this.chunk = wT > this.range.to ? TT.slice(0, this.range.to - this.pos) : TT, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += TT; this.pos + TT >= this.range.to;) {
          if (this.rangeIndex == this.Am.length - 1) return this.setDone();
          TT -= this.range.to - this.pos, this.range = this.Am[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += TT, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Am[this.rangeIndex = this.Am.length - 1], this.chunk = "", this.next = -1
      }
      reset(TT, wT) {
        if (wT ? (this.token = wT, wT.start = TT, wT.lookAhead = TT + 1, wT.value = wT.extended = -1) : this.token = VT, this.pos != TT) {
          if (this.pos = TT, TT == this.end) return this.setDone(), this;
          for (; TT < this.range.from;) this.range = this.Am[--this.rangeIndex];
          for (; TT >= this.range.to;) this.range = this.Am[++this.rangeIndex];
          TT >= this.chunkPos && TT < this.chunkPos + this.chunk.length ? this.chunkOff = TT - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(TT, wT) {
        if (TT >= this.chunkPos && wT <= this.chunkPos + this.chunk.length) return this.chunk.slice(TT - this.chunkPos, wT - this.chunkPos);
        if (TT >= this.chunk2Pos && wT <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(TT - this.chunk2Pos, wT - this.chunk2Pos);
        if (TT >= this.range.from && wT <= this.range.to) return this.input.read(TT, wT);
        let NT = "";
        for (let dT of this.Am) {
          if (dT.from >= wT) break;
          dT.to > TT && (NT += this.input.read(Math.max(dT.from, TT), Math.min(dT.to, wT)))
        }
        return NT
      }
    }
    class mT {
      constructor(TT, wT) {
        this.data = TT, this.id = wT
      }
      token(TT, wT) {
        let {
          parser: NT
        } = wT.p;
        FT(this.data, TT, wT, this.id, NT.data, NT.tokenPrecTable)
      }
    }
    mT.prototype.contextual = mT.prototype.fallback = mT.prototype.extend = !1;
    class WT {
      constructor(TT, wT, NT) {
        this.precTable = wT, this.elseToken = NT, this.data = "string" == typeof TT ? GT(TT) : TT
      }
      token(TT, wT) {
        let NT = TT.pos,
          dT = 0;
        for (;;) {
          let NT = TT.next < 0,
            yT = TT.resolveOffset(1, 1);
          if (FT(this.data, TT, wT, 0, this.data, this.precTable), TT.token.value > -1) break;
          if (null == this.elseToken) return;
          if (NT || dT++, null == yT) break;
          TT.reset(yT, TT.token)
        }
        dT && (TT.reset(NT, TT.token), TT.acceptToken(this.elseToken, dT))
      }
    }
    WT.prototype.contextual = mT.prototype.fallback = mT.prototype.extend = !1;
    class BT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = TT, this.contextual = !!wT.contextual, this.fallback = !!wT.fallback, this.extend = !!wT.extend
      }
    }

    function FT(TT, wT, NT, dT, yT, rT) {
      let xT = 0,
        YT = 1 << dT,
        {
          dialect: GT
        } = NT.p.parser;
      TT: for (; 0 != (YT & TT[xT]);) {
        let NT = TT[xT + 1];
        for (let hT = xT + 3; hT < NT; hT += 2)
          if ((TT[hT + 1] & YT) > 0) {
            let NT = TT[hT];
            if (GT.allows(NT) && (-1 == wT.token.value || wT.token.value == NT || ST(NT, wT.token.value, yT, rT))) {
              wT.acceptToken(NT);
              break
            }
          } let dT = wT.next,
          oT = 0,
          VT = TT[xT + 2];
        if (!(wT.next < 0 && VT > oT && 65535 == TT[NT + 3 * VT - 3])) {
          for (; oT < VT;) {
            let yT = oT + VT >> 1,
              rT = NT + yT + (yT << 1),
              YT = TT[rT],
              GT = TT[rT + 1] || 65536;
            if (dT < YT) VT = yT;
            else {
              if (!(dT >= GT)) {
                xT = TT[rT + 2], wT.advance();
                continue TT
              }
              oT = yT + 1
            }
          }
          break
        }
        xT = TT[NT + 3 * VT - 1]
      }
    }

    function RT(TT, wT, NT) {
      for (let dT, yT = wT; 65535 != (dT = TT[yT]); yT++)
        if (dT == NT) return yT - wT;
      return -1
    }

    function ST(TT, wT, NT, dT) {
      let yT = RT(NT, dT, wT);
      return yT < 0 || RT(NT, dT, TT) < yT
    }
    const AT = "undefined" != typeof process && {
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
    let DT = null;

    function MT(TT, wT, NT) {
      let yT = TT.cursor(dT.h.IncludeAnonymous);
      for (yT.moveTo(wT);;)
        if (!(NT < 0 ? yT.childBefore(wT) : yT.childAfter(wT)))
          for (;;) {
            if ((NT < 0 ? yT.to < wT : yT.from > wT) && !yT.type.isError) return NT < 0 ? Math.max(0, Math.min(yT.to - 1, wT - 25)) : Math.min(TT.length, Math.max(yT.from + 1, wT + 25));
            if (NT < 0 ? yT.prevSibling() : yT.nextSibling()) break;
            if (!yT.parent()) return NT < 0 ? 0 : TT.length
          }
    }
    class uT {
      constructor(TT, wT) {
        this.fragments = TT, this.nodeSet = wT, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let TT = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (TT) {
          for (this.safeFrom = TT.openStart ? MT(TT.tree, TT.from + TT.offset, 1) - TT.offset : TT.from, this.safeTo = TT.openEnd ? MT(TT.tree, TT.to + TT.offset, -1) - TT.offset : TT.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(TT.tree), this.start.push(-TT.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(TT) {
        if (TT < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= TT;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let wT = this.trees.length - 1;
          if (wT < 0) return this.nextFragment(), null;
          let NT = this.trees[wT],
            yT = this.index[wT];
          if (yT == NT.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let rT = NT.children[yT],
            xT = this.start[wT] + NT.positions[yT];
          if (xT > TT) return this.nextStart = xT, null;
          if (rT instanceof dT.B) {
            if (xT == TT) {
              if (xT < this.safeFrom) return null;
              let TT = xT + rT.length;
              if (TT <= this.safeTo) {
                let wT = rT.prop(dT.j.lookAhead);
                if (!wT || TT + wT < this.fragment.to) return rT
              }
            }
            this.index[wT]++, xT + rT.length >= Math.max(this.safeFrom, TT) && (this.trees.push(rT), this.start.push(xT), this.index.push(0))
          } else this.index[wT]++, this.nextStart = xT + rT.length
        }
      }
    }
    class fT {
      constructor(TT, wT) {
        this.stream = wT, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = TT.tokenizers.map((TT => new oT))
      }
      getActions(TT) {
        let wT = 0,
          NT = null,
          {
            parser: dT
          } = TT.p,
          {
            tokenizers: yT
          } = dT,
          rT = dT.stateSlot(TT.state, 3),
          xT = TT.curContext ? TT.curContext.hash : 0,
          YT = 0;
        for (let GT = 0; GT < yT.length; GT++) {
          if (0 == (1 << GT & rT)) continue;
          let dT = yT[GT],
            oT = this.tokens[GT];
          if ((!NT || dT.fallback) && ((dT.contextual || oT.start != TT.pos || oT.mask != rT || oT.context != xT) && (this.updateCachedToken(oT, dT, TT), oT.mask = rT, oT.context = xT), oT.lookAhead > oT.end + 25 && (YT = Math.max(oT.lookAhead, YT)), 0 != oT.value)) {
            let yT = wT;
            if (oT.extended > -1 && (wT = this.addActions(TT, oT.extended, oT.end, wT)), wT = this.addActions(TT, oT.value, oT.end, wT), !dT.extend && (NT = oT, wT > yT)) break
          }
        }
        for (; this.actions.length > wT;) this.actions.pop();
        return YT && TT.setLookAhead(YT), NT || TT.pos != this.stream.end || (NT = new oT, NT.value = TT.p.parser.eofTerm, NT.start = NT.end = TT.pos, wT = this.addActions(TT, NT.value, NT.end, wT)), this.mainToken = NT, this.actions
      }
      getMainToken(TT) {
        if (this.mainToken) return this.mainToken;
        let wT = new oT,
          {
            pos: NT,
            p: dT
          } = TT;
        return wT.start = NT, wT.end = Math.min(NT + 1, dT.stream.end), wT.value = NT == dT.stream.end ? dT.parser.eofTerm : 0, wT
      }
      updateCachedToken(TT, wT, NT) {
        let dT = this.stream.clipPos(NT.pos);
        if (wT.token(this.stream.reset(dT, TT), NT), TT.value > -1) {
          let {
            parser: wT
          } = NT.p;
          for (let dT = 0; dT < wT.specialized.length; dT++)
            if (wT.specialized[dT] == TT.value) {
              let yT = wT.specializers[dT](this.stream.read(TT.start, TT.end), NT);
              if (yT >= 0 && NT.p.parser.dialect.allows(yT >> 1)) {
                0 == (1 & yT) ? TT.value = yT >> 1 : TT.extended = yT >> 1;
                break
              }
            }
        } else TT.value = 0, TT.end = this.stream.clipPos(dT + 1)
      }
      putAction(TT, wT, NT, dT) {
        for (let yT = 0; yT < dT; yT += 3)
          if (this.actions[yT] == TT) return dT;
        return this.actions[dT++] = TT, this.actions[dT++] = wT, this.actions[dT++] = NT, dT
      }
      addActions(TT, wT, NT, dT) {
        let {
          state: yT
        } = TT, {
          parser: rT
        } = TT.p, {
          data: xT
        } = rT;
        for (let YT = 0; YT < 2; YT++)
          for (let TT = rT.stateSlot(yT, YT ? 2 : 1);; TT += 3) {
            if (65535 == xT[TT]) {
              if (1 != xT[TT + 1]) {
                0 == dT && 2 == xT[TT + 1] && (dT = this.putAction(gT(xT, TT + 2), wT, NT, dT));
                break
              }
              TT = gT(xT, TT + 2)
            }
            xT[TT] == wT && (dT = this.putAction(gT(xT, TT + 1), wT, NT, dT))
          }
        return dT
      }
    }
    class kT {
      constructor(TT, wT, NT, dT) {
        this.parser = TT, this.input = wT, this.Am = dT, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new hT(wT, dT), this.tokens = new fT(TT, this.stream), this.topTerm = TT.top[1];
        let {
          from: rT
        } = dT[0];
        this.stacks = [yT.start(this, TT.top[0], rT)], this.fragments = NT.length && this.stream.end - rT > 4 * TT.bufferLength ? new uT(NT, TT.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let TT, wT, NT = this.stacks,
          dT = this.minStackPos,
          yT = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == NT.length) {
          let [TT] = NT;
          for (; TT.forceReduce() && TT.stack.length && TT.stack[TT.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let rT = 0; rT < NT.length; rT++) {
          let xT = NT[rT];
          for (;;) {
            if (this.tokens.mainToken = null, xT.pos > dT) yT.push(xT);
            else {
              if (this.advanceStack(xT, yT, NT)) continue;
              {
                TT || (TT = [], wT = []), TT.push(xT);
                let NT = this.tokens.getMainToken(xT);
                wT.push(NT.value, NT.end)
              }
            }
            break
          }
        }
        if (!yT.length) {
          let wT = TT && function(TT) {
            let wT = null;
            for (let NT of TT) {
              let TT = NT.p.stoppedAt;
              (NT.pos == NT.p.stream.end || null != TT && NT.pos > TT) && NT.p.parser.stateFlag(NT.state, 2) && (!wT || wT.score < NT.score) && (wT = NT)
            }
            return wT
          }(TT);
          if (wT) return AT && console.log("Finish with " + this.stackID(wT)), this.stackToTree(wT);
          if (this.parser.strict) throw AT && TT && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + dT);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && TT) {
          let NT = null != this.stoppedAt && TT[0].pos > this.stoppedAt ? TT[0] : this.runRecovery(TT, wT, yT);
          if (NT) return AT && console.log("Force-finish " + this.stackID(NT)), this.stackToTree(NT.forceAll())
        }
        if (this.recovering) {
          let TT = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (yT.length > TT)
            for (yT.sort(((TT, wT) => wT.score - TT.score)); yT.length > TT;) yT.pop();
          yT.some((TT => TT.reducePos > dT)) && this.recovering--
        } else if (yT.length > 1) {
          TT: for (let TT = 0; TT < yT.length - 1; TT++) {
            let wT = yT[TT];
            for (let NT = TT + 1; NT < yT.length; NT++) {
              let dT = yT[NT];
              if (wT.sameState(dT) || wT.buffer.length > 500 && dT.buffer.length > 500) {
                if (!((wT.score - dT.score || wT.buffer.length - dT.buffer.length) > 0)) {
                  yT.splice(TT--, 1);
                  continue TT
                }
                yT.splice(NT--, 1)
              }
            }
          }
          yT.length > 12 && (yT.sort(((TT, wT) => wT.score - TT.score)), yT.splice(12, yT.length - 12))
        }
        this.minStackPos = yT[0].pos;
        for (let rT = 1; rT < yT.length; rT++) yT[rT].pos < this.minStackPos && (this.minStackPos = yT[rT].pos);
        return null
      }
      stopAt(TT) {
        if (null != this.stoppedAt && this.stoppedAt < TT) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = TT
      }
      advanceStack(TT, wT, NT) {
        let yT = TT.pos,
          {
            parser: rT
          } = this,
          xT = AT ? this.stackID(TT) + " -> " : "";
        if (null != this.stoppedAt && yT > this.stoppedAt) return TT.forceReduce() ? TT : null;
        if (this.fragments) {
          let wT = TT.curContext && TT.curContext.tracker.strict,
            NT = wT ? TT.curContext.hash : 0;
          for (let YT = this.fragments.nodeAt(yT); YT;) {
            let yT = this.parser.nodeSet.types[YT.type.id] == YT.type ? rT.getGoto(TT.state, YT.type.id) : -1;
            if (yT > -1 && YT.length && (!wT || (YT.prop(dT.j.contextHash) || 0) == NT)) return TT.useNode(YT, yT), AT && console.log(xT + this.stackID(TT) + ` (via reuse of ${rT.getName(YT.type.id)})`), !0;
            if (!(YT instanceof dT.B) || 0 == YT.children.length || YT.positions[0] > 0) break;
            let GT = YT.children[0];
            if (!(GT instanceof dT.B && 0 == YT.positions[0])) break;
            YT = GT
          }
        }
        let YT = rT.stateSlot(TT.state, 4);
        if (YT > 0) return TT.reduce(YT), AT && console.log(xT + this.stackID(TT) + ` (via always-reduce ${rT.getName(65535&YT)})`), !0;
        if (TT.stack.length >= 8400)
          for (; TT.stack.length > 6e3 && TT.forceReduce(););
        let GT = this.tokens.getActions(TT);
        for (let dT = 0; dT < GT.length;) {
          let YT = GT[dT++],
            oT = GT[dT++],
            VT = GT[dT++],
            hT = dT == GT.length || !NT,
            mT = hT ? TT : TT.split(),
            WT = this.tokens.mainToken;
          if (mT.apply(YT, oT, WT ? WT.start : mT.pos, VT), AT && console.log(xT + this.stackID(mT) + ` (via ${0==(65536&YT)?"shift":`reduce of ${rT.getName(65535&YT)}`} for ${rT.getName(oT)} @ ${yT}${mT==TT?"":", split"})`), hT) return !0;
          mT.pos > yT ? wT.push(mT) : NT.push(mT)
        }
        return !1
      }
      advanceFully(TT, wT) {
        let NT = TT.pos;
        for (;;) {
          if (!this.advanceStack(TT, null, null)) return !1;
          if (TT.pos > NT) return XT(TT, wT), !0
        }
      }
      runRecovery(TT, wT, NT) {
        let dT = null,
          yT = !1;
        for (let rT = 0; rT < TT.length; rT++) {
          let xT = TT[rT],
            YT = wT[rT << 1],
            GT = wT[1 + (rT << 1)],
            oT = AT ? this.stackID(xT) + " -> " : "";
          if (xT.deadEnd) {
            if (yT) continue;
            if (yT = !0, xT.restart(), AT && console.log(oT + this.stackID(xT) + " (restarted)"), this.advanceFully(xT, NT)) continue
          }
          let VT = xT.split(),
            hT = oT;
          for (let TT = 0; TT < 10 && VT.forceReduce(); TT++) {
            if (AT && console.log(hT + this.stackID(VT) + " (via force-reduce)"), this.advanceFully(VT, NT)) break;
            AT && (hT = this.stackID(VT) + " -> ")
          }
          for (let TT of xT.recoverByInsert(YT)) AT && console.log(oT + this.stackID(TT) + " (via recover-insert)"), this.advanceFully(TT, NT);
          this.stream.end > xT.pos ? (GT == xT.pos && (GT++, YT = 0), xT.recoverByDelete(YT, GT), AT && console.log(oT + this.stackID(xT) + ` (via recover-delete ${this.parser.getName(YT)})`), XT(xT, NT)) : (!dT || dT.score < VT.score) && (dT = VT)
        }
        return dT
      }
      stackToTree(TT) {
        return TT.close(), dT.B.build({
          buffer: YT.create(TT),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Am[0].from,
          length: TT.pos - this.Am[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(TT) {
        let wT = (DT || (DT = new WeakMap)).get(TT);
        return wT || DT.set(TT, wT = String.fromCodePoint(this.nextStackID++)), wT + TT
      }
    }

    function XT(TT, wT) {
      for (let NT = 0; NT < wT.length; NT++) {
        let dT = wT[NT];
        if (dT.pos == TT.pos && dT.sameState(TT)) return void(wT[NT].score < TT.score && (wT[NT] = TT))
      }
      wT.push(TT)
    }
    class UT {
      constructor(TT, wT, NT) {
        this.source = TT, this.flags = wT, this.disabled = NT
      }
      allows(TT) {
        return !this.disabled || 0 == this.disabled[TT]
      }
    }
    const lT = TT => TT;
    class bT extends dT.x {
      constructor(TT) {
        if (super(), this.wrappers = [], 14 != TT.version) throw new RangeError(`Parser version (${TT.version}) doesn't match runtime version (14)`);
        let wT = TT.nodeNames.split(" ");
        this.minRepeatTerm = wT.length;
        for (let dT = 0; dT < TT.repeatNodeCount; dT++) wT.push("");
        let NT = Object.keys(TT.topRules).map((wT => TT.topRules[wT][1])),
          yT = [];
        for (let dT = 0; dT < wT.length; dT++) yT.push([]);

        function rT(TT, wT, NT) {
          yT[TT].push([wT, wT.deserialize(String(NT))])
        }
        if (TT.nodeProps)
          for (let YT of TT.nodeProps) {
            let TT = YT[0];
            "string" == typeof TT && (TT = dT.j[TT]);
            for (let wT = 1; wT < YT.length;) {
              let NT = YT[wT++];
              if (NT >= 0) rT(NT, TT, YT[wT++]);
              else {
                let dT = YT[wT + -NT];
                for (let yT = -NT; yT > 0; yT--) rT(YT[wT++], TT, dT);
                wT++
              }
            }
          }
        this.nodeSet = new dT.m(wT.map(((wT, rT) => dT.q.define({
          name: rT >= this.minRepeatTerm ? void 0 : wT,
          id: rT,
          props: yT[rT],
          top: NT.indexOf(rT) > -1,
          error: 0 == rT,
          skipped: TT.skippedNodes && TT.skippedNodes.indexOf(rT) > -1
        })))), TT.propSources && (this.nodeSet = this.nodeSet.extend(...TT.propSources)), this.strict = !1, this.bufferLength = dT.e;
        let xT = GT(TT.tokenData);
        this.context = TT.context, this.specializerSpecs = TT.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let dT = 0; dT < this.specializerSpecs.length; dT++) this.specialized[dT] = this.specializerSpecs[dT].term;
        this.specializers = this.specializerSpecs.map(eT), this.states = GT(TT.states, Uint32Array), this.data = GT(TT.stateData), this.goto = GT(TT.goto), this.maxTerm = TT.maxTerm, this.tokenizers = TT.tokenizers.map((TT => "number" == typeof TT ? new mT(xT, TT) : TT)), this.topRules = TT.topRules, this.dialects = TT.dialects || {}, this.dynamicPrecedences = TT.dynamicPrecedences || null, this.tokenPrecTable = TT.tokenPrec, this.termNames = TT.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(TT, wT, NT) {
        let dT = new kT(this, TT, wT, NT);
        for (let yT of this.wrappers) dT = yT(dT, TT, wT, NT);
        return dT
      }
      getGoto(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dT = this.goto;
        if (wT >= dT[0]) return -1;
        for (let yT = dT[wT + 1];;) {
          let wT = dT[yT++],
            rT = 1 & wT,
            xT = dT[yT++];
          if (rT && NT) return xT;
          for (let NT = yT + (wT >> 1); yT < NT; yT++)
            if (dT[yT] == TT) return xT;
          if (rT) return -1
        }
      }
      hasAction(TT, wT) {
        let NT = this.data;
        for (let dT = 0; dT < 2; dT++)
          for (let yT, rT = this.stateSlot(TT, dT ? 2 : 1);; rT += 3) {
            if (65535 == (yT = NT[rT])) {
              if (1 != NT[rT + 1]) {
                if (2 == NT[rT + 1]) return gT(NT, rT + 2);
                break
              }
              yT = NT[rT = gT(NT, rT + 2)]
            }
            if (yT == wT || 0 == yT) return gT(NT, rT + 1)
          }
        return 0
      }
      stateSlot(TT, wT) {
        return this.states[6 * TT + wT]
      }
      stateFlag(TT, wT) {
        return (this.stateSlot(TT, 0) & wT) > 0
      }
      validAction(TT, wT) {
        return !!this.allActions(TT, (TT => TT == wT || null))
      }
      allActions(TT, wT) {
        let NT = this.stateSlot(TT, 4),
          dT = NT ? wT(NT) : void 0;
        for (let yT = this.stateSlot(TT, 1); null == dT; yT += 3) {
          if (65535 == this.data[yT]) {
            if (1 != this.data[yT + 1]) break;
            yT = gT(this.data, yT + 2)
          }
          dT = wT(gT(this.data, yT + 1))
        }
        return dT
      }
      nextStates(TT) {
        let wT = [];
        for (let NT = this.stateSlot(TT, 1);; NT += 3) {
          if (65535 == this.data[NT]) {
            if (1 != this.data[NT + 1]) break;
            NT = gT(this.data, NT + 2)
          }
          if (0 == (1 & this.data[NT + 2])) {
            let TT = this.data[NT + 1];
            wT.some(((wT, NT) => 1 & NT && wT == TT)) || wT.push(this.data[NT], TT)
          }
        }
        return wT
      }
      configure(TT) {
        let wT = Object.assign(Object.create(bT.prototype), this);
        if (TT.props && (wT.nodeSet = this.nodeSet.extend(...TT.props)), TT.top) {
          let NT = this.topRules[TT.top];
          if (!NT) throw new RangeError(`Invalid top rule name ${TT.top}`);
          wT.top = NT
        }
        return TT.tokenizers && (wT.tokenizers = this.tokenizers.map((wT => {
          let NT = TT.tokenizers.find((TT => TT.from == wT));
          return NT ? NT.to : wT
        }))), TT.specializers && (wT.specializers = this.specializers.slice(), wT.specializerSpecs = this.specializerSpecs.map(((NT, dT) => {
          let yT = TT.specializers.find((TT => TT.from == NT.external));
          if (!yT) return NT;
          let rT = Object.assign(Object.assign({}, NT), {
            external: yT.to
          });
          return wT.specializers[dT] = eT(rT), rT
        }))), TT.contextTracker && (wT.context = TT.contextTracker), TT.dialect && (wT.dialect = this.parseDialect(TT.dialect)), null != TT.strict && (wT.strict = TT.strict), TT.wrap && (wT.wrappers = wT.wrappers.concat(TT.wrap)), null != TT.bufferLength && (wT.bufferLength = TT.bufferLength), wT
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(TT) {
        return this.termNames ? this.termNames[TT] : String(TT <= this.maxNode && this.nodeSet.types[TT].name || TT)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(TT) {
        let wT = this.dynamicPrecedences;
        return null == wT ? 0 : wT[TT] || 0
      }
      parseDialect(TT) {
        let wT = Object.keys(this.dialects),
          NT = wT.map((() => !1));
        if (TT)
          for (let yT of TT.split(" ")) {
            let TT = wT.indexOf(yT);
            TT >= 0 && (NT[TT] = !0)
          }
        let dT = null;
        for (let yT = 0; yT < wT.length; yT++)
          if (!NT[yT])
            for (let TT, NT = this.dialects[wT[yT]]; 65535 != (TT = this.data[NT++]);)(dT || (dT = new Uint8Array(this.maxTerm + 1)))[TT] = 1;
        return new UT(TT, NT, dT)
      }
      static deserialize(TT) {
        return new bT(TT)
      }
    }

    function gT(TT, wT) {
      return TT[wT] | TT[wT + 1] << 16
    }

    function eT(TT) {
      if (TT.external) {
        let wT = TT.extend ? 1 : 0;
        return (NT, dT) => TT.external(NT, dT) << 1 | wT
      }
      return TT.get
    }
    var LT = NT(53396);
    const ET = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      iT = new class {
        constructor(TT) {
          this.start = TT.start, this.shift = TT.shift || lT, this.reduce = TT.reduce || lT, this.reuse = TT.reuse || lT, this.hash = TT.hash || (() => 0), this.strict = !1 !== TT.strict
        }
      }({
        start: !1,
        shift: (TT, wT) => 5 == wT || 6 == wT || 320 == wT ? TT : 321 == wT,
        strict: !1
      }),
      cT = new BT(((TT, wT) => {
        let {
          next: NT
        } = TT;
        (125 == NT || -1 == NT || wT.context) && TT.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      KT = new BT(((TT, wT) => {
        let NT, {
          next: dT
        } = TT;
        ET.indexOf(dT) > -1 || (47 != dT || 47 != (NT = TT.peek(1)) && 42 != NT) && (125 == dT || 59 == dT || -1 == dT || wT.context || TT.acceptToken(316))
      }), {
        contextual: !0
      }),
      jT = new BT(((TT, wT) => {
        91 != TT.next || wT.context || TT.acceptToken(317)
      }), {
        contextual: !0
      }),
      PT = new BT(((TT, wT) => {
        let {
          next: NT
        } = TT;
        if (43 == NT || 45 == NT) {
          if (TT.advance(), NT == TT.next) {
            TT.advance();
            let NT = !wT.context && wT.canShift(1);
            TT.acceptToken(NT ? 1 : 2)
          }
        } else 63 == NT && 46 == TT.peek(1) && (TT.advance(), TT.advance(), (TT.next < 48 || TT.next > 57) && TT.acceptToken(3))
      }), {
        contextual: !0
      });

    function qT(TT, wT) {
      return TT >= 65 && TT <= 90 || TT >= 97 && TT <= 122 || 95 == TT || TT >= 192 || !wT && TT >= 48 && TT <= 57
    }
    const zT = new BT(((TT, wT) => {
        if (60 != TT.next || !wT.dialectEnabled(0)) return;
        if (TT.advance(), 47 == TT.next) return;
        let NT = 0;
        for (; ET.indexOf(TT.next) > -1;) TT.advance(), NT++;
        if (qT(TT.next, !0)) {
          for (TT.advance(), NT++; qT(TT.next, !1);) TT.advance(), NT++;
          for (; ET.indexOf(TT.next) > -1;) TT.advance(), NT++;
          if (44 == TT.next) return;
          for (let wT = 0;; wT++) {
            if (7 == wT) {
              if (!qT(TT.next, !0)) return;
              break
            }
            if (TT.next != "extends".charCodeAt(wT)) break;
            TT.advance(), NT++
          }
        }
        TT.acceptToken(4, -NT)
      })),
      sT = (0, LT.f)({
        "get set async static": LT.k.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": LT.k.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": LT.k.operatorKeyword,
        "let var const using function class extends": LT.k.definitionKeyword,
        "import export from": LT.k.moduleKeyword,
        "with debugger new": LT.k.keyword,
        TemplateString: LT.k.special(LT.k.string),
        super: LT.k.atom,
        BooleanLiteral: LT.k.bool,
        this: LT.k.self,
        null: LT.k.null,
        Star: LT.k.modifier,
        VariableName: LT.k.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": LT.k.function(LT.k.variableName),
        VariableDefinition: LT.k.definition(LT.k.variableName),
        Label: LT.k.labelName,
        PropertyName: LT.k.propertyName,
        PrivatePropertyName: LT.k.special(LT.k.propertyName),
        "CallExpression/MemberExpression/PropertyName": LT.k.function(LT.k.propertyName),
        "FunctionDeclaration/VariableDefinition": LT.k.function(LT.k.definition(LT.k.variableName)),
        "ClassDeclaration/VariableDefinition": LT.k.definition(LT.k.className),
        "NewExpression/VariableName": LT.k.className,
        PropertyDefinition: LT.k.definition(LT.k.propertyName),
        PrivatePropertyDefinition: LT.k.definition(LT.k.special(LT.k.propertyName)),
        UpdateOp: LT.k.updateOperator,
        "LineComment Hashbang": LT.k.lineComment,
        BlockComment: LT.k.blockComment,
        Number: LT.k.number,
        String: LT.k.string,
        Escape: LT.k.escape,
        ArithOp: LT.k.arithmeticOperator,
        LogicOp: LT.k.logicOperator,
        BitOp: LT.k.bitwiseOperator,
        CompareOp: LT.k.compareOperator,
        RegExp: LT.k.regexp,
        Equals: LT.k.definitionOperator,
        Arrow: LT.k.function(LT.k.punctuation),
        ": Spread": LT.k.punctuation,
        "( )": LT.k.paren,
        "[ ]": LT.k.squareBracket,
        "{ }": LT.k.brace,
        "InterpolationStart InterpolationEnd": LT.k.special(LT.k.brace),
        ".": LT.k.derefOperator,
        ", ;": LT.k.separator,
        "@": LT.k.meta,
        TypeName: LT.k.typeName,
        TypeDefinition: LT.k.definition(LT.k.typeName),
        "type enum interface implements namespace module declare": LT.k.definitionKeyword,
        "abstract global Privacy readonly override": LT.k.modifier,
        "is keyof unique infer asserts": LT.k.operatorKeyword,
        JSXAttributeValue: LT.k.attributeValue,
        JSXText: LT.k.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": LT.k.angleBracket,
        "JSXIdentifier JSXNameSpacedName": LT.k.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": LT.k.attributeName,
        "JSXBuiltin/JSXIdentifier": LT.k.standard(LT.k.tagName)
      }),
      aT = {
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
      pT = {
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
      nT = {
        __proto__: null,
        "<": 193
      },
      vT = bT.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: iT,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [sT],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [KT, jT, PT, zT, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, cT, new WT("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new WT("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: TT => aT[TT] || -1
        }, {
          term: 343,
          get: TT => pT[TT] || -1
        }, {
          term: 95,
          get: TT => nT[TT] || -1
        }],
        tokenPrec: 15201
      });
    var JT = NT(53384),
      OT = NT(53370),
      CT = NT(53377),
      ZT = NT(53364);
    const IT = [(0, ZT.s)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, ZT.s)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, ZT.s)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, ZT.s)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, ZT.s)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, ZT.s)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, ZT.s)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, ZT.s)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, ZT.s)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, ZT.s)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, ZT.s)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      tT = IT.concat([(0, ZT.s)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, ZT.s)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, ZT.s)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      QT = new dT.u,
      HT = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function Tw(TT) {
      return (wT, NT) => {
        let dT = wT.node.getChild("VariableDefinition");
        return dT && NT(dT, TT), !0
      }
    }
    const ww = ["FunctionDeclaration"],
      Nw = {
        FunctionDeclaration: Tw("function"),
        ClassDeclaration: Tw("class"),
        ClassExpression: () => !0,
        EnumDeclaration: Tw("constant"),
        TypeAliasDeclaration: Tw("type"),
        NamespaceDeclaration: Tw("namespace"),
        VariableDefinition(TT, wT) {
          TT.matchContext(ww) || wT(TT, "variable")
        },
        TypeDefinition(TT, wT) {
          wT(TT, "type")
        },
        __proto__: null
      };

    function dw(TT, wT) {
      let NT = QT.get(wT);
      if (NT) return NT;
      let yT = [],
        rT = !0;

      function xT(wT, NT) {
        let dT = TT.sliceString(wT.from, wT.to);
        yT.push({
          label: dT,
          type: NT
        })
      }
      return wT.cursor(dT.h.IncludeAnonymous).iterate((wT => {
        if (rT) rT = !1;
        else if (wT.name) {
          let TT = Nw[wT.name];
          if (TT && TT(wT, xT) || HT.has(wT.name)) return !1
        } else if (wT.to - wT.from > 8192) {
          for (let NT of dw(TT, wT.node)) yT.push(NT);
          return !1
        }
      })), QT.set(wT, yT), yT
    }
    const yw = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      rw = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function xw(TT) {
      let wT = (0, JT.ub)(TT.state).resolveInner(TT.pos, -1);
      if (rw.indexOf(wT.name) > -1) return null;
      let NT = "VariableName" == wT.name || wT.to - wT.from < 20 && yw.test(TT.state.sliceDoc(wT.from, wT.to));
      if (!NT && !TT.explicit) return null;
      let dT = [];
      for (let yT = wT; yT; yT = yT.parent) HT.has(yT.name) && (dT = dT.concat(dw(TT.state.doc, yT)));
      return {
        options: dT,
        from: NT ? wT.from : TT.pos,
        validFor: yw
      }
    }
    const Yw = JT.m.define({
        name: "javascript",
        parser: vT.configure({
          props: [JT.bb.add({
            IfStatement: (0, JT.u)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, JT.u)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: JT.E,
            SwitchBody: TT => {
              let wT = TT.textAfter,
                NT = /^\s*\}/.test(wT),
                dT = /^\s*(case|default)\b/.test(wT);
              return TT.baseIndent + (NT ? 0 : dT ? 1 : 2) * TT.unit
            },
            Block: (0, JT.A)({
              closing: "}"
            }),
            ArrowFunction: TT => TT.baseIndent + TT.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, JT.u)({
              except: /^\s*{/
            }),
            JSXElement(TT) {
              let wT = /^\s*<\//.test(TT.textAfter);
              return TT.lineIndent(TT.node.from) + (wT ? 0 : TT.unit)
            },
            JSXEscape(TT) {
              let wT = /\s*\}/.test(TT.textAfter);
              return TT.lineIndent(TT.node.from) + (wT ? 0 : TT.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": TT => TT.column(TT.node.from) + TT.unit
          }), JT.Q.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": JT.K,
            BlockComment: TT => ({
              from: TT.from + 2,
              to: TT.to - 2
            }),
            JSXElement(TT) {
              let wT = TT.firstChild;
              if (!wT || "JSXSelfClosingTag" == wT.name) return null;
              let NT = TT.lastChild;
              return {
                from: wT.to,
                to: NT.type.isError ? TT.to : NT.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(TT) {
              var wT;
              let NT = null === (wT = TT.firstChild) || void 0 === wT ? void 0 : wT.nextSibling,
                dT = TT.lastChild;
              return !NT || NT.type.isError ? null : {
                from: NT.to,
                to: dT.type.isError ? TT.to : dT.from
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
      Gw = {
        test: TT => /^JSX/.test(TT.name),
        facet: (0, JT.x)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      ow = Yw.configure({
        dialect: "ts"
      }, "typescript"),
      Vw = Yw.configure({
        dialect: "jsx",
        props: [JT.nb.add((TT => TT.isTop ? [Gw] : void 0))]
      }),
      hw = Yw.configure({
        dialect: "jsx ts",
        props: [JT.nb.add((TT => TT.isTop ? [Gw] : void 0))]
      }, "typescript");
    let mw = TT => ({
      label: TT,
      type: "keyword"
    });
    const Ww = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(mw),
      Bw = Ww.concat(["declare", "implements", "private", "protected", "public"].map(mw));

    function Fw() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        wT = TT.jsx ? TT.typescript ? hw : Vw : TT.typescript ? ow : Yw,
        NT = TT.typescript ? tT.concat(Bw) : IT.concat(Ww);
      return new JT.q(wT, [Yw.data.of({
        autocomplete: (0, ZT.r)(rw, (0, ZT.l)(NT))
      }), Yw.data.of({
        autocomplete: xw
      }), TT.jsx ? Aw : []])
    }

    function Rw(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TT.length;
      for (let dT = null === wT || void 0 === wT ? void 0 : wT.firstChild; dT; dT = dT.nextSibling)
        if ("JSXIdentifier" == dT.name || "JSXBuiltin" == dT.name || "JSXNamespacedName" == dT.name || "JSXMemberExpression" == dT.name) return TT.sliceString(dT.from, Math.min(dT.to, NT));
      return ""
    }
    const Sw = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Aw = CT.i.inputHandler.of(((TT, wT, NT, dT, yT) => {
        if ((Sw ? TT.composing : TT.compositionStarted) || TT.state.readOnly || wT != NT || ">" != dT && "/" != dT || !Yw.isActiveAt(TT.state, wT, -1)) return !1;
        let rT = yT(),
          {
            state: xT
          } = rT,
          YT = xT.changeByRange((TT => {
            var wT;
            let NT, {
                head: yT
              } = TT,
              rT = (0, JT.ub)(xT).resolveInner(yT - 1, -1);
            if ("JSXStartTag" == rT.name && (rT = rT.parent), xT.doc.sliceString(yT - 1, yT) != dT || "JSXAttributeValue" == rT.name && rT.to > yT);
            else {
              if (">" == dT && "JSXFragmentTag" == rT.name) return {
                range: TT,
                changes: {
                  from: yT,
                  insert: "</>"
                }
              };
              if ("/" == dT && "JSXStartCloseTag" == rT.name) {
                let TT = rT.parent,
                  dT = TT.parent;
                if (dT && TT.from == yT - 2 && ((NT = Rw(xT.doc, dT.firstChild, yT)) || "JSXFragmentTag" == (null === (wT = dT.firstChild) || void 0 === wT ? void 0 : wT.name))) {
                  let TT = `${NT}>`;
                  return {
                    range: OT.g.cursor(yT + TT.length, -1),
                    changes: {
                      from: yT,
                      insert: TT
                    }
                  }
                }
              } else if (">" == dT) {
                let wT = function(TT) {
                  for (;;) {
                    if ("JSXOpenTag" == TT.name || "JSXSelfClosingTag" == TT.name || "JSXFragmentTag" == TT.name) return TT;
                    if ("JSXEscape" == TT.name || !TT.parent) return null;
                    TT = TT.parent
                  }
                }(rT);
                if (wT && "JSXOpenTag" == wT.name && !/^\/?>|^<\//.test(xT.doc.sliceString(yT, yT + 2)) && (NT = Rw(xT.doc, wT, yT))) return {
                  range: TT,
                  changes: {
                    from: yT,
                    insert: `</${NT}>`
                  }
                }
              }
            }
            return {
              range: TT
            }
          }));
        return !YT.changes.empty && (TT.dispatch([rT, xT.update(YT, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  53384: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => aT,
      E: () => nT,
      H: () => Aw,
      K: () => IT,
      N: () => ow,
      Q: () => ZT,
      T: () => ST,
      W: () => LT,
      Z: () => iT,
      bb: () => KT,
      db: () => OT,
      e: () => Mw,
      hb: () => ET,
      i: () => cT,
      ib: () => eT,
      jb: () => nw,
      m: () => BT,
      nb: () => hT,
      pb: () => Xw,
      q: () => bT,
      t: () => zw,
      tb: () => RT,
      u: () => vT,
      ub: () => FT,
      v: () => bw,
      x: () => VT
    });
    var dT, yT = NT(53390),
      rT = NT(53370),
      xT = NT(53377),
      YT = NT(53396),
      GT = NT(53380);
    const oT = new yT.j;

    function VT(TT) {
      return rT.l.define({
        combine: TT ? wT => wT.concat(TT) : void 0
      })
    }
    const hT = new yT.j;
    class mT {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = TT, this.name = dT, rT.k.prototype.hasOwnProperty("tree") || Object.defineProperty(rT.k.prototype, "tree", {
          get() {
            return FT(this)
          }
        }), this.parser = wT, this.extension = [lT.of(this), rT.k.languageData.of(((TT, wT, NT) => {
          let dT = WT(TT, wT, NT),
            yT = dT.type.prop(oT);
          if (!yT) return [];
          let rT = TT.facet(yT),
            xT = dT.type.prop(hT);
          if (xT) {
            let yT = dT.resolve(wT - dT.from, NT);
            for (let wT of xT)
              if (wT.test(yT, TT)) {
                let NT = TT.facet(wT.facet);
                return "replace" == wT.type ? NT : NT.concat(rT)
              }
          }
          return rT
        }))].concat(NT)
      }
      isActiveAt(TT, wT) {
        return WT(TT, wT, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(oT) == this.data
      }
      findRegions(TT) {
        let wT = TT.facet(lT);
        if ((null === wT || void 0 === wT ? void 0 : wT.data) == this.data) return [{
          from: 0,
          to: TT.doc.length
        }];
        if (!wT || !wT.allowsNesting) return [];
        let NT = [],
          dT = (TT, wT) => {
            if (TT.prop(oT) == this.data) return void NT.push({
              from: wT,
              to: wT + TT.length
            });
            let rT = TT.prop(yT.j.mounted);
            if (rT) {
              if (rT.tree.prop(oT) == this.data) {
                if (rT.overlay)
                  for (let TT of rT.overlay) NT.push({
                    from: TT.from + wT,
                    to: TT.to + wT
                  });
                else NT.push({
                  from: wT,
                  to: wT + TT.length
                });
                return
              }
              if (rT.overlay) {
                let TT = NT.length;
                if (dT(rT.tree, rT.overlay[0].from + wT), NT.length > TT) return
              }
            }
            for (let NT = 0; NT < TT.children.length; NT++) {
              let rT = TT.children[NT];
              rT instanceof yT.B && dT(rT, TT.positions[NT] + wT)
            }
          };
        return dT(FT(TT), 0), NT
      }
      get allowsNesting() {
        return !0
      }
    }

    function WT(TT, wT, NT) {
      let dT = TT.facet(lT),
        rT = FT(TT).topNode;
      if (!dT || dT.allowsNesting)
        for (let xT = rT; xT; xT = xT.enter(wT, NT, yT.h.ExcludeBuffers | yT.h.EnterBracketed)) xT.type.isTop && (rT = xT);
      return rT
    }
    mT.setState = rT.B.define();
    class BT extends mT {
      constructor(TT, wT, NT) {
        super(TT, wT, [], NT), this.parser = wT
      }
      static define(TT) {
        let wT = VT(TT.languageData);
        return new BT(wT, TT.parser.configure({
          props: [oT.add((TT => TT.isTop ? wT : void 0))]
        }), TT.name)
      }
      configure(TT, wT) {
        return new BT(this.data, this.parser.configure(TT), wT || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function FT(TT) {
      let wT = TT.field(mT.state, !1);
      return wT ? wT.tree : yT.B.empty
    }

    function RT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT.doc.length;
      var NT;
      return (null === (NT = TT.field(mT.state, !1)) || void 0 === NT ? void 0 : NT.context.isDone(wT)) || !1
    }

    function ST(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT.viewport.to,
        NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        dT = function(TT, wT) {
          let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var dT;
          let yT = null === (dT = TT.field(mT.state, !1)) || void 0 === dT ? void 0 : dT.context;
          if (!yT) return null;
          let rT = yT.viewport;
          yT.updateViewport({
            from: 0,
            to: wT
          });
          let xT = yT.isDone(wT) || yT.work(NT, wT) ? yT.tree : null;
          return yT.updateViewport(rT), xT
        }(TT.state, wT, NT);
      return dT != FT(TT.state) && TT.dispatch({}), !!dT
    }
    class AT {
      constructor(TT) {
        this.doc = TT, this.cursorPos = 0, this.string = "", this.cursor = TT.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(TT) {
        return this.string = this.cursor.next(TT - this.cursorPos).value, this.cursorPos = TT + this.string.length, this.cursorPos - this.string.length
      }
      chunk(TT) {
        return this.syncTo(TT), this.string
      }
      get lineChunks() {
        return !0
      }
      read(TT, wT) {
        let NT = this.cursorPos - this.string.length;
        return TT < NT || wT >= this.cursorPos ? this.doc.sliceString(TT, wT) : this.string.slice(TT - NT, wT - NT)
      }
    }
    let DT = null;
    class MT {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          dT = arguments.length > 3 ? arguments[3] : void 0,
          yT = arguments.length > 4 ? arguments[4] : void 0,
          rT = arguments.length > 5 ? arguments[5] : void 0,
          xT = arguments.length > 6 ? arguments[6] : void 0,
          YT = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = TT, this.state = wT, this.fragments = NT, this.tree = dT, this.treeLen = yT, this.viewport = rT, this.skipped = xT, this.scheduleOn = YT, this.parse = null, this.tempSkipped = []
      }
      static create(TT, wT, NT) {
        return new MT(TT, wT, [], yT.B.empty, 0, NT, [], null)
      }
      startParse() {
        return this.parser.startParse(new AT(this.state.doc), this.fragments)
      }
      work(TT, wT) {
        return null != wT && wT >= this.state.doc.length && (wT = void 0), this.tree != yT.B.empty && this.isDone(null !== wT && void 0 !== wT ? wT : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var NT;
          if ("number" == typeof TT) {
            let wT = Date.now() + TT;
            TT = () => Date.now() > wT
          }
          for (this.parse || (this.parse = this.startParse()), null != wT && (null == this.parse.stoppedAt || this.parse.stoppedAt > wT) && wT < this.state.doc.length && this.parse.stopAt(wT);;) {
            let dT = this.parse.advance();
            if (dT) {
              if (this.fragments = this.withoutTempSkipped(yT.z.addTree(dT, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (NT = this.parse.stoppedAt) && void 0 !== NT ? NT : this.state.doc.length, this.tree = dT, this.parse = null, !(this.treeLen < (null !== wT && void 0 !== wT ? wT : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (TT()) return !1
          }
        }))
      }
      takeTree() {
        let TT, wT;
        this.parse && (TT = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > TT) && this.parse.stopAt(TT), this.withContext((() => {
          for (; !(wT = this.parse.advance()););
        })), this.treeLen = TT, this.tree = wT, this.fragments = this.withoutTempSkipped(yT.z.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(TT) {
        let wT = DT;
        DT = this;
        try {
          return TT()
        } finally {
          DT = wT
        }
      }
      withoutTempSkipped(TT) {
        for (let wT; wT = this.tempSkipped.pop();) TT = uT(TT, wT.from, wT.to);
        return TT
      }
      changes(TT, wT) {
        let {
          fragments: NT,
          tree: dT,
          treeLen: rT,
          viewport: xT,
          skipped: YT
        } = this;
        if (this.takeTree(), !TT.empty) {
          let wT = [];
          if (TT.iterChangedRanges(((TT, NT, dT, yT) => wT.push({
              fromA: TT,
              toA: NT,
              fromB: dT,
              toB: yT
            }))), NT = yT.z.applyChanges(NT, wT), dT = yT.B.empty, rT = 0, xT = {
              from: TT.mapPos(xT.from, -1),
              to: TT.mapPos(xT.to, 1)
            }, this.skipped.length) {
            YT = [];
            for (let wT of this.skipped) {
              let NT = TT.mapPos(wT.from, 1),
                dT = TT.mapPos(wT.to, -1);
              NT < dT && YT.push({
                from: NT,
                to: dT
              })
            }
          }
        }
        return new MT(this.parser, wT, NT, dT, rT, xT, YT, this.scheduleOn)
      }
      updateViewport(TT) {
        if (this.viewport.from == TT.from && this.viewport.to == TT.to) return !1;
        this.viewport = TT;
        let wT = this.skipped.length;
        for (let NT = 0; NT < this.skipped.length; NT++) {
          let {
            from: wT,
            to: dT
          } = this.skipped[NT];
          wT < TT.to && dT > TT.from && (this.fragments = uT(this.fragments, wT, dT), this.skipped.splice(NT--, 1))
        }
        return !(this.skipped.length >= wT) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(TT, wT) {
        this.skipped.push({
          from: TT,
          to: wT
        })
      }
      static getSkippingParser(TT) {
        return new class extends yT.x {
          createParse(wT, NT, dT) {
            let rT = dT[0].from,
              xT = dT[dT.length - 1].to;
            return {
              parsedPos: rT,
              advance() {
                let wT = DT;
                if (wT) {
                  for (let TT of dT) wT.tempSkipped.push(TT);
                  TT && (wT.scheduleOn = wT.scheduleOn ? Promise.all([wT.scheduleOn, TT]) : TT)
                }
                return this.parsedPos = xT, new yT.B(yT.q.none, [], [], xT - rT)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(TT) {
        TT = Math.min(TT, this.state.doc.length);
        let wT = this.fragments;
        return this.treeLen >= TT && wT.length && 0 == wT[0].from && wT[0].to >= TT
      }
      static get() {
        return DT
      }
    }

    function uT(TT, wT, NT) {
      return yT.z.applyChanges(TT, [{
        fromA: wT,
        toA: NT,
        fromB: wT,
        toB: NT
      }])
    }
    class fT {
      constructor(TT) {
        this.context = TT, this.tree = TT.tree
      }
      apply(TT) {
        if (!TT.docChanged && this.tree == this.context.tree) return this;
        let wT = this.context.changes(TT.changes, TT.state),
          NT = this.context.treeLen == TT.startState.doc.length ? void 0 : Math.max(TT.changes.mapPos(this.context.treeLen), wT.viewport.to);
        return wT.work(20, NT) || wT.takeTree(), new fT(wT)
      }
      static init(TT) {
        let wT = Math.min(3e3, TT.doc.length),
          NT = MT.create(TT.facet(lT).parser, TT, {
            from: 0,
            to: wT
          });
        return NT.work(20, wT) || NT.takeTree(), new fT(NT)
      }
    }
    mT.state = rT.E.define({
      create: fT.init,
      update(TT, wT) {
        for (let NT of wT.effects)
          if (NT.is(mT.setState)) return NT.value;
        return wT.startState.facet(lT) != wT.state.facet(lT) ? fT.init(wT.state) : TT.apply(wT)
      }
    });
    let kT = TT => {
      let wT = setTimeout((() => TT()), 500);
      return () => clearTimeout(wT)
    };
    "undefined" != typeof requestIdleCallback && (kT = TT => {
      let wT = -1,
        NT = setTimeout((() => {
          wT = requestIdleCallback(TT, {
            timeout: 400
          })
        }), 100);
      return () => wT < 0 ? clearTimeout(NT) : cancelIdleCallback(wT)
    });
    const XT = "undefined" != typeof navigator && (null === (dT = navigator.scheduling) || void 0 === dT ? void 0 : dT.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      UT = xT.m.fromClass(class {
        constructor(TT) {
          this.view = TT, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(TT) {
          let wT = this.view.state.field(mT.state).context;
          (wT.updateViewport(TT.view.viewport) || this.view.viewport.to > wT.treeLen) && this.scheduleWork(), (TT.docChanged || TT.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(wT)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: TT
          } = this.view, wT = TT.field(mT.state);
          wT.tree == wT.context.tree && wT.context.isDone(TT.doc.length) || (this.working = kT(this.work))
        }
        work(TT) {
          this.working = null;
          let wT = Date.now();
          if (this.chunkEnd < wT && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = wT + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: NT,
            viewport: {
              to: dT
            }
          } = this.view, yT = NT.field(mT.state);
          if (yT.tree == yT.context.tree && yT.context.isDone(dT + 1e5)) return;
          let rT = Date.now() + Math.min(this.chunkBudget, 100, TT && !XT ? Math.max(25, TT.timeRemaining() - 5) : 1e9),
            xT = yT.context.treeLen < dT && NT.doc.length > dT + 1e3,
            YT = yT.context.work((() => XT && XT() || Date.now() > rT), dT + (xT ? 0 : 1e5));
          this.chunkBudget -= Date.now() - wT, (YT || this.chunkBudget <= 0) && (yT.context.takeTree(), this.view.dispatch({
            effects: mT.setState.of(new fT(yT.context))
          })), this.chunkBudget > 0 && (!YT || xT) && this.scheduleWork(), this.checkAsyncSchedule(yT.context)
        }
        checkAsyncSchedule(TT) {
          TT.scheduleOn && (this.workScheduled++, TT.scheduleOn.then((() => this.scheduleWork())).catch((TT => (0, xT.S)(this.view.state, TT))).then((() => this.workScheduled--)), TT.scheduleOn = null)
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
      lT = rT.l.define({
        combine: TT => TT.length ? TT[0] : null,
        enables: TT => [mT.state, UT, xT.i.contentAttributes.compute([TT], (wT => {
          let NT = wT.facet(TT);
          return NT && NT.name ? {
            "data-language": NT.name
          } : {}
        }))]
      });
    class bT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = TT, this.support = wT, this.extension = [TT, wT]
      }
    }
    const gT = rT.l.define(),
      eT = rT.l.define({
        combine: TT => {
          if (!TT.length) return "  ";
          let wT = TT[0];
          if (!wT || /\S/.test(wT) || Array.from(wT).some((TT => TT != wT[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(TT[0]));
          return wT
        }
      });

    function LT(TT) {
      let wT = TT.facet(eT);
      return 9 == wT.charCodeAt(0) ? TT.tabSize * wT.length : wT.length
    }

    function ET(TT, wT) {
      let NT = "",
        dT = TT.tabSize,
        yT = TT.facet(eT)[0];
      if ("\t" == yT) {
        for (; wT >= dT;) NT += "\t", wT -= dT;
        yT = " "
      }
      for (let rT = 0; rT < wT; rT++) NT += yT;
      return NT
    }

    function iT(TT, wT) {
      TT instanceof rT.k && (TT = new cT(TT));
      for (let dT of TT.state.facet(gT)) {
        let NT = dT(TT, wT);
        if (void 0 !== NT) return NT
      }
      let NT = FT(TT.state);
      return NT.length >= wT ? function(TT, wT, NT) {
        let dT = wT.resolveStack(NT),
          yT = wT.resolveInner(NT, -1).resolve(NT, 0).enterUnfinishedNodesBefore(NT);
        if (yT != dT.node) {
          let TT = [];
          for (let wT = yT; wT && !(wT.from < dT.node.from || wT.to > dT.node.to || wT.from == dT.node.from && wT.type == dT.node.type); wT = wT.parent) TT.push(wT);
          for (let wT = TT.length - 1; wT >= 0; wT--) dT = {
            node: TT[wT],
            next: dT
          }
        }
        return jT(dT, TT, NT)
      }(TT, NT, wT) : null
    }
    class cT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = TT, this.options = wT, this.unit = LT(TT)
      }
      lineAt(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          NT = this.state.doc.lineAt(TT),
          {
            simulateBreak: dT,
            simulateDoubleBreak: yT
          } = this.options;
        return null != dT && dT >= NT.from && dT <= NT.to ? yT && dT == TT ? {
          text: "",
          from: TT
        } : (wT < 0 ? dT < TT : dT <= TT) ? {
          text: NT.text.slice(dT - NT.from),
          from: dT
        } : {
          text: NT.text.slice(0, dT - NT.from),
          from: NT.from
        } : NT
      }
      textAfterPos(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && TT == this.options.simulateBreak) return "";
        let {
          text: NT,
          from: dT
        } = this.lineAt(TT, wT);
        return NT.slice(TT - dT, Math.min(NT.length, TT + 100 - dT))
      }
      column(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: NT,
            from: dT
          } = this.lineAt(TT, wT),
          yT = this.countColumn(NT, TT - dT),
          rT = this.options.overrideIndentation ? this.options.overrideIndentation(dT) : -1;
        return rT > -1 && (yT += rT - this.countColumn(NT, NT.search(/\S|$/))), yT
      }
      countColumn(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT.length;
        return (0, rT.T)(TT, this.state.tabSize, wT)
      }
      lineIndent(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: NT,
            from: dT
          } = this.lineAt(TT, wT),
          yT = this.options.overrideIndentation;
        if (yT) {
          let TT = yT(dT);
          if (TT > -1) return TT
        }
        return this.countColumn(NT, NT.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const KT = new yT.j;

    function jT(TT, wT, NT) {
      for (let dT = TT; dT; dT = dT.next) {
        let TT = PT(dT.node);
        if (TT) return TT(zT.create(wT, NT, dT))
      }
      return 0
    }

    function PT(TT) {
      let wT = TT.type.prop(KT);
      if (wT) return wT;
      let NT, dT = TT.firstChild;
      if (dT && (NT = dT.type.prop(yT.j.closedBy))) {
        let wT = TT.lastChild,
          dT = wT && NT.indexOf(wT.name) > -1;
        return TT => pT(TT, !0, 1, void 0, dT && ! function(TT) {
          return TT.pos == TT.options.simulateBreak && TT.options.simulateDoubleBreak
        }(TT) ? wT.from : void 0)
      }
      return null == TT.parent ? qT : null
    }

    function qT() {
      return 0
    }
    class zT extends cT {
      constructor(TT, wT, NT) {
        super(TT.state, TT.options), this.base = TT, this.pos = wT, this.context = NT
      }
      get node() {
        return this.context.node
      }
      static create(TT, wT, NT) {
        return new zT(TT, wT, NT)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(TT) {
        let wT = this.state.doc.lineAt(TT.from);
        for (;;) {
          let NT = TT.resolve(wT.from);
          for (; NT.parent && NT.parent.from == NT.from;) NT = NT.parent;
          if (sT(NT, TT)) break;
          wT = this.state.doc.lineAt(NT.from)
        }
        return this.lineIndent(wT.from)
      }
      continue () {
        return jT(this.context.next, this.base, this.pos)
      }
    }

    function sT(TT, wT) {
      for (let NT = wT; NT; NT = NT.parent)
        if (TT == NT) return !0;
      return !1
    }

    function aT(TT) {
      let {
        closing: wT,
        align: NT = !0,
        units: dT = 1
      } = TT;
      return TT => pT(TT, NT, dT, wT)
    }

    function pT(TT, wT, NT, dT, yT) {
      let rT = TT.textAfter,
        xT = rT.match(/^\s*/)[0].length,
        YT = dT && rT.slice(xT, xT + dT.length) == dT || yT == TT.pos + xT,
        GT = wT ? function(TT) {
          let wT = TT.node,
            NT = wT.childAfter(wT.from),
            dT = wT.lastChild;
          if (!NT) return null;
          let yT = TT.options.simulateBreak,
            rT = TT.state.doc.lineAt(NT.from),
            xT = null == yT || yT <= rT.from ? rT.to : Math.min(rT.to, yT);
          for (let YT = NT.to;;) {
            let TT = wT.childAfter(YT);
            if (!TT || TT == dT) return null;
            if (!TT.type.isSkipped) {
              if (TT.from >= xT) return null;
              let wT = /^ */.exec(rT.text.slice(NT.to - rT.from))[0].length;
              return {
                from: NT.from,
                to: NT.to + wT
              }
            }
            YT = TT.to
          }
        }(TT) : null;
      return GT ? YT ? TT.column(GT.from) : TT.column(GT.to) : TT.baseIndent + (YT ? 0 : TT.unit * NT)
    }
    const nT = TT => TT.baseIndent;

    function vT() {
      let {
        except: TT,
        units: wT = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return NT => {
        let dT = TT && TT.test(NT.textAfter);
        return NT.baseIndent + (dT ? 0 : wT * NT.unit)
      }
    }
    const JT = 200;

    function OT() {
      return rT.k.transactionFilter.of((TT => {
        if (!TT.docChanged || !TT.isUserEvent("input.type") && !TT.isUserEvent("input.complete")) return TT;
        let wT = TT.startState.languageDataAt("indentOnInput", TT.startState.selection.main.head);
        if (!wT.length) return TT;
        let NT = TT.newDoc,
          {
            head: dT
          } = TT.newSelection.main,
          yT = NT.lineAt(dT);
        if (dT > yT.from + JT) return TT;
        let rT = NT.sliceString(yT.from, dT);
        if (!wT.some((TT => TT.test(rT)))) return TT;
        let {
          state: xT
        } = TT, YT = -1, GT = [];
        for (let {
            head: oT
          }
          of xT.selection.Am) {
          let TT = xT.doc.lineAt(oT);
          if (TT.from == YT) continue;
          YT = TT.from;
          let wT = iT(xT, TT.from);
          if (null == wT) continue;
          let NT = /^\s*/.exec(TT.text)[0],
            dT = ET(xT, wT);
          NT != dT && GT.push({
            from: TT.from,
            to: TT.from + NT.length,
            insert: dT
          })
        }
        return GT.length ? [TT, {
          changes: GT,
          sequential: !0
        }] : TT
      }))
    }
    const CT = rT.l.define(),
      ZT = new yT.j;

    function IT(TT) {
      let wT = TT.firstChild,
        NT = TT.lastChild;
      return wT && wT.to < NT.from ? {
        from: wT.to,
        to: NT.type.isError ? TT.to : NT.from
      } : null
    }

    function tT(TT) {
      let wT = TT.lastChild;
      return wT && wT.to == TT.to && wT.type.isError
    }

    function QT(TT, wT, NT) {
      for (let dT of TT.facet(CT)) {
        let yT = dT(TT, wT, NT);
        if (yT) return yT
      }
      return function(TT, wT, NT) {
        let dT = FT(TT);
        if (dT.length < NT) return null;
        let yT = null;
        for (let rT = dT.resolveStack(NT, 1); rT; rT = rT.next) {
          let xT = rT.node;
          if (xT.to <= NT || xT.from > NT) continue;
          if (yT && xT.from < wT) break;
          let YT = xT.type.prop(ZT);
          if (YT && (xT.to < dT.length - 50 || dT.length == TT.doc.length || !tT(xT))) {
            let dT = YT(xT, TT);
            dT && dT.from <= NT && dT.from >= wT && dT.to > NT && (yT = dT)
          }
        }
        return yT
      }(TT, wT, NT)
    }

    function HT(TT, wT) {
      let NT = wT.mapPos(TT.from, 1),
        dT = wT.mapPos(TT.to, -1);
      return NT >= dT ? void 0 : {
        from: NT,
        to: dT
      }
    }
    const Tw = rT.B.define({
        map: HT
      }),
      ww = rT.B.define({
        map: HT
      });

    function Nw(TT) {
      let wT = [];
      for (let {
          head: NT
        }
        of TT.state.selection.Am) wT.some((TT => TT.from <= NT && TT.to >= NT)) || wT.push(TT.lineBlockAt(NT));
      return wT
    }
    const dw = rT.E.define({
      create: () => xT.c.none,
      update(TT, wT) {
        wT.isUserEvent("delete") && wT.changes.iterChangedRanges(((wT, NT) => TT = yw(TT, wT, NT))), TT = TT.map(wT.changes);
        for (let NT of wT.effects)
          if (NT.is(Tw) && !xw(TT, NT.value.from, NT.value.to)) {
            let {
              preparePlaceholder: dT
            } = wT.state.facet(hw), yT = dT ? xT.c.replace({
              widget: new Fw(dT(wT.state, NT.value))
            }) : Bw;
            TT = TT.update({
              add: [yT.range(NT.value.from, NT.value.to)]
            })
          } else NT.is(ww) && (TT = TT.update({
            filter: (TT, wT) => NT.value.from != TT || NT.value.to != wT,
            filterFrom: NT.value.from,
            filterTo: NT.value.to
          }));
        return wT.selection && (TT = yw(TT, wT.selection.main.head)), TT
      },
      provide: TT => xT.i.sd.from(TT),
      toJSON(TT, wT) {
        let NT = [];
        return TT.between(0, wT.doc.length, ((TT, wT) => {
          NT.push(TT, wT)
        })), NT
      },
      fromJSON(TT) {
        if (!Array.isArray(TT) || TT.length % 2) throw new RangeError("Invalid JSON for fold state");
        let wT = [];
        for (let NT = 0; NT < TT.length;) {
          let dT = TT[NT++],
            yT = TT[NT++];
          if ("number" != typeof dT || "number" != typeof yT) throw new RangeError("Invalid JSON for fold state");
          wT.push(Bw.range(dT, yT))
        }
        return xT.c.set(wT, !0)
      }
    });

    function yw(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wT,
        dT = !1;
      return TT.between(wT, NT, ((TT, yT) => {
        TT < NT && yT > wT && (dT = !0)
      })), dT ? TT.update({
        filterFrom: wT,
        filterTo: NT,
        filter: (TT, dT) => TT >= NT || dT <= wT
      }) : TT
    }

    function rw(TT, wT, NT) {
      var dT;
      let yT = null;
      return null === (dT = TT.field(dw, !1)) || void 0 === dT || dT.between(wT, NT, ((TT, wT) => {
        (!yT || yT.from > TT) && (yT = {
          from: TT,
          to: wT
        })
      })), yT
    }

    function xw(TT, wT, NT) {
      let dT = !1;
      return TT.between(wT, wT, ((TT, yT) => {
        TT == wT && yT == NT && (dT = !0)
      })), dT
    }

    function Yw(TT, wT) {
      return TT.field(dw, !1) ? wT : wT.concat(rT.B.appendConfig.of(mw()))
    }

    function Gw(TT, wT) {
      let NT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        dT = TT.state.doc.lineAt(wT.from).number,
        yT = TT.state.doc.lineAt(wT.to).number;
      return xT.i.announce.of(`${TT.state.phrase(NT?"Folded lines":"Unfolded lines")} ${dT} ${TT.state.phrase("to")} ${yT}.`)
    }
    const ow = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: TT => {
          for (let wT of Nw(TT)) {
            let NT = QT(TT.state, wT.from, wT.to);
            if (NT) return TT.dispatch({
              effects: Yw(TT.state, [Tw.of(NT), Gw(TT, NT)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: TT => {
          if (!TT.state.field(dw, !1)) return !1;
          let wT = [];
          for (let NT of Nw(TT)) {
            let dT = rw(TT.state, NT.from, NT.to);
            dT && wT.push(ww.of(dT), Gw(TT, dT, !1))
          }
          return wT.length && TT.dispatch({
            effects: wT
          }), wT.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: TT => {
          let {
            state: wT
          } = TT, NT = [];
          for (let dT = 0; dT < wT.doc.length;) {
            let yT = TT.lineBlockAt(dT),
              rT = QT(wT, yT.from, yT.to);
            rT && NT.push(Tw.of(rT)), dT = (rT ? TT.lineBlockAt(rT.to) : yT).to + 1
          }
          return NT.length && TT.dispatch({
            effects: Yw(TT.state, NT)
          }), !!NT.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: TT => {
          let wT = TT.state.field(dw, !1);
          if (!wT || !wT.size) return !1;
          let NT = [];
          return wT.between(0, TT.state.doc.length, ((TT, wT) => {
            NT.push(ww.of({
              from: TT,
              to: wT
            }))
          })), TT.dispatch({
            effects: NT
          }), !0
        }
      }],
      Vw = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      hw = rT.l.define({
        combine: TT => (0, rT.R)(TT, Vw)
      });

    function mw(TT) {
      let wT = [dw, Dw];
      return TT && wT.push(hw.of(TT)), wT
    }

    function Ww(TT, wT) {
      let {
        state: NT
      } = TT, dT = NT.facet(hw), yT = wT => {
        let NT = TT.lineBlockAt(TT.posAtDOM(wT.target)),
          dT = rw(TT.state, NT.from, NT.to);
        dT && TT.dispatch({
          effects: ww.of(dT)
        }), wT.preventDefault()
      };
      if (dT.placeholderDOM) return dT.placeholderDOM(TT, yT, wT);
      let rT = document.createElement("span");
      return rT.textContent = dT.placeholderText, rT.setAttribute("aria-label", NT.phrase("folded code")), rT.title = NT.phrase("unfold"), rT.className = "cm-foldPlaceholder", rT.onclick = yT, rT
    }
    const Bw = xT.c.replace({
      widget: new class extends xT.n {
        toDOM(TT) {
          return Ww(TT, null)
        }
      }
    });
    class Fw extends xT.n {
      constructor(TT) {
        super(), this.value = TT
      }
      eq(TT) {
        return this.value == TT.value
      }
      toDOM(TT) {
        return Ww(TT, this.value)
      }
    }
    const Rw = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class Sw extends xT.j {
      constructor(TT, wT) {
        super(), this.config = TT, this.open = wT
      }
      eq(TT) {
        return this.config == TT.config && this.open == TT.open
      }
      toDOM(TT) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let wT = document.createElement("span");
        return wT.textContent = this.open ? this.config.openText : this.config.closedText, wT.title = TT.state.phrase(this.open ? "Fold line" : "Unfold line"), wT
      }
    }

    function Aw() {
      let TT = {
          ...Rw,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        wT = new Sw(TT, !0),
        NT = new Sw(TT, !1),
        dT = xT.m.fromClass(class {
          constructor(TT) {
            this.from = TT.viewport.from, this.markers = this.buildMarkers(TT)
          }
          update(wT) {
            (wT.docChanged || wT.viewportChanged || wT.startState.facet(lT) != wT.state.facet(lT) || wT.startState.field(dw, !1) != wT.state.field(dw, !1) || FT(wT.startState) != FT(wT.state) || TT.foldingChanged(wT)) && (this.markers = this.buildMarkers(wT.view))
          }
          buildMarkers(TT) {
            let dT = new rT.u;
            for (let yT of TT.viewportLineBlocks) {
              let rT = rw(TT.state, yT.from, yT.to) ? NT : QT(TT.state, yT.from, yT.to) ? wT : null;
              rT && dT.add(yT.from, yT.from, rT)
            }
            return dT.finish()
          }
        }),
        {
          domEventHandlers: yT
        } = TT;
      return [dT, (0, xT.D)({
        class: "cm-foldGutter",
        markers(TT) {
          var wT;
          return (null === (wT = TT.plugin(dT)) || void 0 === wT ? void 0 : wT.markers) || rT.y.empty
        },
        initialSpacer: () => new Sw(TT, !1),
        domEventHandlers: {
          ...yT,
          click: (TT, wT, NT) => {
            if (yT.click && yT.click(TT, wT, NT)) return !0;
            let dT = rw(TT.state, wT.from, wT.to);
            if (dT) return TT.dispatch({
              effects: ww.of(dT)
            }), !0;
            let rT = QT(TT.state, wT.from, wT.to);
            return !!rT && (TT.dispatch({
              effects: Tw.of(rT)
            }), !0)
          }
        }
      }), mw()]
    }
    const Dw = xT.i.baseTheme({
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
    class Mw {
      constructor(TT, wT) {
        let NT;

        function dT(TT) {
          let wT = GT.c.newName();
          return (NT || (NT = Object.create(null)))["." + wT] = TT, wT
        }
        this.specs = TT;
        const yT = "string" == typeof wT.all ? wT.all : wT.all ? dT(wT.all) : void 0,
          rT = wT.scope;
        this.scope = rT instanceof mT ? TT => TT.prop(oT) == rT.data : rT ? TT => TT == rT : void 0, this.style = (0, YT.g)(TT.map((TT => ({
          tag: TT.tag,
          class: TT.class || dT(Object.assign({}, TT, {
            tag: null
          }))
        }))), {
          all: yT
        }).style, this.module = NT ? new GT.c(NT) : null, this.themeType = wT.themeType
      }
      static define(TT, wT) {
        return new Mw(TT, wT || {})
      }
    }
    const uw = rT.l.define(),
      fw = rT.l.define({
        combine: TT => TT.length ? [TT[0]] : null
      });

    function kw(TT) {
      let wT = TT.facet(uw);
      return wT.length ? wT : TT.facet(fw)
    }

    function Xw(TT, wT) {
      let NT, dT = [lw];
      return TT instanceof Mw && (TT.module && dT.push(xT.i.styleModule.of(TT.module)), NT = TT.themeType), (null === wT || void 0 === wT ? void 0 : wT.fallback) ? dT.push(fw.of(TT)) : NT ? dT.push(uw.computeN([xT.i.darkTheme], (wT => wT.facet(xT.i.darkTheme) == ("dark" == NT) ? [TT] : []))) : dT.push(uw.of(TT)), dT
    }
    class Uw {
      constructor(TT) {
        this.markCache = Object.create(null), this.tree = FT(TT.state), this.sd = this.buildDeco(TT, kw(TT.state)), this.decoratedTo = TT.viewport.to
      }
      update(TT) {
        let wT = FT(TT.state),
          NT = kw(TT.state),
          dT = NT != kw(TT.startState),
          {
            viewport: yT
          } = TT.view,
          rT = TT.changes.mapPos(this.decoratedTo, 1);
        wT.length < yT.to && !dT && wT.type == this.tree.type && rT >= yT.to ? (this.sd = this.sd.map(TT.changes), this.decoratedTo = rT) : (wT != this.tree || TT.viewportChanged || dT) && (this.tree = wT, this.sd = this.buildDeco(TT.view, NT), this.decoratedTo = yT.to)
      }
      buildDeco(TT, wT) {
        if (!wT || !this.tree.length) return xT.c.none;
        let NT = new rT.u;
        for (let {
            from: dT,
            to: yT
          }
          of TT.BrT)(0, YT.b)(this.tree, wT, ((TT, wT, dT) => {
          NT.add(TT, wT, this.markCache[dT] || (this.markCache[dT] = xT.c.mark({
            class: dT
          })))
        }), dT, yT);
        return NT.finish()
      }
    }
    const lw = rT.r.high(xT.m.fromClass(Uw, {
        sd: TT => TT.sd
      })),
      bw = Mw.define([{
        tag: YT.k.meta,
        color: "#404740"
      }, {
        tag: YT.k.link,
        textDecoration: "underline"
      }, {
        tag: YT.k.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: YT.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: YT.k.strong,
        fontWeight: "bold"
      }, {
        tag: YT.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: YT.k.keyword,
        color: "#708"
      }, {
        tag: [YT.k.atom, YT.k.bool, YT.k.url, YT.k.contentSeparator, YT.k.labelName],
        color: "#219"
      }, {
        tag: [YT.k.literal, YT.k.inserted],
        color: "#164"
      }, {
        tag: [YT.k.string, YT.k.deleted],
        color: "#a11"
      }, {
        tag: [YT.k.regexp, YT.k.escape, YT.k.special(YT.k.string)],
        color: "#e40"
      }, {
        tag: YT.k.definition(YT.k.variableName),
        color: "#00f"
      }, {
        tag: YT.k.local(YT.k.variableName),
        color: "#30a"
      }, {
        tag: [YT.k.typeName, YT.k.namespace],
        color: "#085"
      }, {
        tag: YT.k.className,
        color: "#167"
      }, {
        tag: [YT.k.special(YT.k.variableName), YT.k.macroName],
        color: "#256"
      }, {
        tag: YT.k.definition(YT.k.propertyName),
        color: "#00c"
      }, {
        tag: YT.k.comment,
        color: "#940"
      }, {
        tag: YT.k.invalid,
        color: "#f00"
      }]),
      gw = xT.i.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      ew = 1e4,
      Lw = "()[]{}",
      Ew = rT.l.define({
        combine: TT => (0, rT.R)(TT, {
          afterCursor: !0,
          brackets: Lw,
          maxScanDistance: ew,
          renderMatch: jw
        })
      }),
      iw = xT.c.mark({
        class: "cm-matchingBracket"
      }),
      Kw = xT.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function jw(TT) {
      let wT = [],
        NT = TT.matched ? iw : Kw;
      return wT.push(NT.range(TT.start.from, TT.start.to)), TT.end && wT.push(NT.range(TT.end.from, TT.end.to)), wT
    }

    function Pw(TT) {
      let wT = [],
        NT = TT.facet(Ew);
      for (let dT of TT.selection.Am) {
        if (!dT.empty) continue;
        let yT = nw(TT, dT.head, -1, NT) || dT.head > 0 && nw(TT, dT.head - 1, 1, NT) || NT.afterCursor && (nw(TT, dT.head, 1, NT) || dT.head < TT.doc.length && nw(TT, dT.head + 1, -1, NT));
        yT && (wT = wT.concat(NT.renderMatch(yT, TT)))
      }
      return xT.c.set(wT, !0)
    }
    const qw = [xT.m.fromClass(class {
      constructor(TT) {
        this.paused = !1, this.sd = Pw(TT.state)
      }
      update(TT) {
        (TT.docChanged || TT.selectionSet || this.paused) && (TT.view.composing ? (this.sd = this.sd.map(TT.changes), this.paused = !0) : (this.sd = Pw(TT.state), this.paused = !1))
      }
    }, {
      sd: TT => TT.sd
    }), gw];

    function zw() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Ew.of(TT), qw]
    }
    const sw = new yT.j;

    function aw(TT, wT, NT) {
      let dT = TT.prop(wT < 0 ? yT.j.openedBy : yT.j.closedBy);
      if (dT) return dT;
      if (1 == TT.name.length) {
        let dT = NT.indexOf(TT.name);
        if (dT > -1 && dT % 2 == (wT < 0 ? 1 : 0)) return [NT[dT + wT]]
      }
      return null
    }

    function pw(TT) {
      let wT = TT.type.prop(sw);
      return wT ? wT(TT.node) : TT
    }

    function nw(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        yT = dT.maxScanDistance || ew,
        rT = dT.brackets || Lw,
        xT = FT(TT),
        YT = xT.resolveInner(wT, NT);
      for (let GT = YT; GT; GT = GT.parent) {
        let dT = aw(GT.type, NT, rT);
        if (dT && GT.from < GT.to) {
          let yT = pw(GT);
          if (yT && (NT > 0 ? wT >= yT.from && wT < yT.to : wT > yT.from && wT <= yT.to)) return vw(TT, wT, NT, GT, yT, dT, rT)
        }
      }
      return function(TT, wT, NT, dT, yT, rT, xT) {
        if (NT < 0 ? !wT : wT == TT.doc.length) return null;
        let YT = NT < 0 ? TT.sliceDoc(wT - 1, wT) : TT.sliceDoc(wT, wT + 1),
          GT = xT.indexOf(YT);
        if (GT < 0 || GT % 2 == 0 != NT > 0) return null;
        let oT = {
            from: NT < 0 ? wT - 1 : wT,
            to: NT > 0 ? wT + 1 : wT
          },
          VT = TT.doc.iterRange(wT, NT > 0 ? TT.doc.length : 0),
          hT = 0;
        for (let mT = 0; !VT.next().done && mT <= rT;) {
          let TT = VT.value;
          NT < 0 && (mT += TT.length);
          let rT = wT + mT * NT;
          for (let wT = NT > 0 ? 0 : TT.length - 1, YT = NT > 0 ? TT.length : -1; wT != YT; wT += NT) {
            let YT = xT.indexOf(TT[wT]);
            if (!(YT < 0 || dT.resolveInner(rT + wT, 1).type != yT))
              if (YT % 2 == 0 == NT > 0) hT++;
              else {
                if (1 == hT) return {
                  start: oT,
                  end: {
                    from: rT + wT,
                    to: rT + wT + 1
                  },
                  matched: YT >> 1 == GT >> 1
                };
                hT--
              }
          }
          NT > 0 && (mT += TT.length)
        }
        return VT.done ? {
          start: oT,
          matched: !1
        } : null
      }(TT, wT, NT, xT, YT.type, yT, rT)
    }

    function vw(TT, wT, NT, dT, yT, rT, xT) {
      let YT = dT.parent,
        GT = {
          from: yT.from,
          to: yT.to
        },
        oT = 0,
        VT = null === YT || void 0 === YT ? void 0 : YT.cursor();
      if (VT && (NT < 0 ? VT.childBefore(dT.from) : VT.childAfter(dT.to)))
        do {
          if (NT < 0 ? VT.to <= dT.from : VT.from >= dT.to) {
            if (0 == oT && rT.indexOf(VT.type.name) > -1 && VT.from < VT.to) {
              let TT = pw(VT);
              return {
                start: GT,
                end: TT ? {
                  from: TT.from,
                  to: TT.to
                } : void 0,
                matched: !0
              }
            }
            if (aw(VT.type, NT, xT)) oT++;
            else if (aw(VT.type, -NT, xT)) {
              if (0 == oT) {
                let TT = pw(VT);
                return {
                  start: GT,
                  end: TT && TT.from < TT.to ? {
                    from: TT.from,
                    to: TT.to
                  } : void 0,
                  matched: !1
                }
              }
              oT--
            }
          }
        } while (NT < 0 ? VT.prevSibling() : VT.nextSibling());
      return {
        start: GT,
        matched: !1
      }
    }
    const Jw = Object.create(null),
      Ow = [yT.q.none],
      Cw = [],
      Zw = Object.create(null),
      Iw = Object.create(null);
    for (let [Hw, TN] of [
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
      ]) Iw[Hw] = Qw(Jw, TN);

    function tw(TT, wT) {
      Cw.indexOf(TT) > -1 || (Cw.push(TT), console.warn(wT))
    }

    function Qw(TT, wT) {
      let NT = [];
      for (let yT of wT.split(" ")) {
        let wT = [];
        for (let NT of yT.split(".")) {
          let dT = TT[NT] || YT.k[NT];
          dT ? "function" == typeof dT ? wT.length ? wT = wT.map(dT) : tw(NT, `Modifier ${NT} used at start of tag`) : wT.length ? tw(NT, `Tag ${NT} used as modifier`) : wT = Array.isArray(dT) ? dT : [dT] : tw(NT, `Unknown highlighting tag ${NT}`)
        }
        for (let TT of wT) NT.push(TT)
      }
      if (!NT.length) return 0;
      let dT = wT.replace(/ /g, "_"),
        rT = dT + " " + NT.map((TT => TT.id)),
        xT = Zw[rT];
      if (xT) return xT.id;
      let GT = Zw[rT] = yT.q.define({
        id: Ow.length,
        name: dT,
        props: [(0, YT.f)({
          [dT]: NT
        })]
      });
      return Ow.push(GT), GT.id
    }
    xT.g.RTL, xT.g.LTR
  },
  53423: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => DT,
      e: () => kT
    });
    var dT = NT(53377),
      yT = NT(53370),
      rT = NT(53382);
    class xT {
      constructor(TT, wT, NT) {
        this.from = TT, this.to = wT, this.diagnostic = NT
      }
    }
    class YT {
      constructor(TT, wT, NT) {
        this.diagnostics = TT, this.panel = wT, this.selected = NT
      }
      static init(TT, wT, NT) {
        let rT = NT.facet(uT).markerFilter;
        rT && (TT = rT(TT, NT));
        let xT = TT.slice().sort(((TT, wT) => TT.from - wT.from || TT.to - wT.to)),
          oT = new yT.u,
          VT = [],
          hT = 0,
          mT = NT.doc.iter(),
          WT = 0,
          BT = NT.doc.length;
        for (let yT = 0;;) {
          let TT, wT, NT = yT == xT.length ? null : xT[yT];
          if (!NT && !VT.length) break;
          if (VT.length) TT = hT, wT = VT.reduce(((TT, wT) => Math.min(TT, wT.to)), NT && NT.from > TT ? NT.from : 1e8);
          else {
            if (TT = NT.from, TT > BT) break;
            wT = NT.to, VT.push(NT), yT++
          }
          for (; yT < xT.length;) {
            let NT = xT[yT];
            if (NT.from != TT || !(NT.to > NT.from || NT.to == TT)) {
              wT = Math.min(NT.from, wT);
              break
            }
            VT.push(NT), yT++, wT = Math.min(NT.to, wT)
          }
          wT = Math.min(wT, BT);
          let rT = !1;
          if (VT.some((NT => NT.from == TT && (NT.to == wT || wT == BT))) && (rT = TT == wT, !rT && wT - TT < 10)) {
            let NT = TT - (WT + mT.value.length);
            NT > 0 && (mT.next(NT), WT = TT);
            for (let dT = TT;;) {
              if (dT >= wT) {
                rT = !0;
                break
              }
              if (!mT.lineBreak && WT + mT.value.length > dT) break;
              dT = WT + mT.value.length, WT += mT.value.length, mT.next()
            }
          }
          let YT = cT(VT);
          if (rT) oT.add(TT, TT, dT.c.widget({
            widget: new lT(YT),
            diagnostics: VT.slice()
          }));
          else {
            let NT = VT.reduce(((TT, wT) => wT.markClass ? TT + " " + wT.markClass : TT), "");
            oT.add(TT, wT, dT.c.mark({
              class: "cm-lintRange cm-lintRange-" + YT + NT,
              diagnostics: VT.slice(),
              inclusiveEnd: VT.some((TT => TT.to > wT))
            }))
          }
          if (hT = wT, hT == BT) break;
          for (let dT = 0; dT < VT.length; dT++) VT[dT].to <= hT && VT.splice(dT--, 1)
        }
        let FT = oT.finish();
        return new YT(FT, wT, GT(FT))
      }
    }

    function GT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        dT = null;
      return TT.between(NT, 1e9, ((TT, NT, yT) => {
        let {
          spec: rT
        } = yT;
        if (!(wT && rT.diagnostics.indexOf(wT) < 0))
          if (dT) {
            if (rT.diagnostics.indexOf(dT.diagnostic) < 0) return !1;
            dT = new xT(dT.from, NT, dT.diagnostic)
          } else dT = new xT(TT, NT, wT || rT.diagnostics[0])
      })), dT
    }

    function oT(TT, wT) {
      let NT = wT.pos,
        dT = wT.end || NT,
        yT = TT.state.facet(uT).hideOn(TT, NT, dT);
      if (null != yT) return yT;
      let rT = TT.startState.doc.lineAt(wT.pos);
      return !(!TT.effects.some((TT => TT.is(hT))) && !TT.changes.touchesRange(rT.from, Math.max(rT.to, dT)))
    }

    function VT(TT, wT) {
      return TT.field(BT, !1) ? wT : wT.concat(yT.B.appendConfig.of(KT))
    }
    const hT = yT.B.define(),
      mT = yT.B.define(),
      WT = yT.B.define(),
      BT = yT.E.define({
        create: () => new YT(dT.c.none, null, null),
        update(TT, wT) {
          if (wT.docChanged && TT.diagnostics.size) {
            let NT = TT.diagnostics.map(wT.changes),
              dT = null,
              yT = TT.panel;
            if (TT.selected) {
              let yT = wT.changes.mapPos(TT.selected.from, 1);
              dT = GT(NT, TT.selected.diagnostic, yT) || GT(NT, null, yT)
            }!NT.size && yT && wT.state.facet(uT).autoPanel && (yT = null), TT = new YT(NT, yT, dT)
          }
          for (let NT of wT.effects)
            if (NT.is(hT)) {
              let dT = wT.state.facet(uT).autoPanel ? NT.value.length ? gT.open : null : TT.panel;
              TT = YT.init(NT.value, dT, wT.state)
            } else NT.is(mT) ? TT = new YT(TT.diagnostics, NT.value ? gT.open : null, TT.selected) : NT.is(WT) && (TT = new YT(TT.diagnostics, TT.panel, NT.value));
          return TT
        },
        provide: TT => [dT.cb.from(TT, (TT => TT.panel)), dT.i.sd.from(TT, (TT => TT.diagnostics))]
      });
    const FT = dT.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function RT(TT, wT, NT) {
      let dT, {
          diagnostics: yT
        } = TT.state.field(BT),
        rT = -1,
        xT = -1;
      yT.between(wT - (NT < 0 ? 1 : 0), wT + (NT > 0 ? 1 : 0), ((TT, yT, YT) => {
        let {
          spec: GT
        } = YT;
        if (wT >= TT && wT <= yT && (TT == yT || (wT > TT || NT > 0) && (wT < yT || NT < 0))) return dT = GT.diagnostics, rT = TT, xT = yT, !1
      }));
      let YT = TT.state.facet(uT).tooltipFilter;
      return dT && YT && (dT = YT(dT, TT.state)), dT ? {
        pos: rT,
        end: xT,
        above: TT.state.doc.lineAt(rT).to < xT,
        create: () => ({
          dom: ST(TT, dT)
        })
      } : null
    }

    function ST(TT, wT) {
      return (0, rT.e)("ul", {
        class: "cm-tooltip-lint"
      }, wT.map((wT => UT(TT, wT, !1))))
    }
    const AT = TT => {
        let wT = TT.state.field(BT, !1);
        return !(!wT || !wT.panel) && (TT.dispatch({
          effects: mT.of(!1)
        }), !0)
      },
      DT = [{
        key: "Mod-Shift-m",
        run: TT => {
          let wT = TT.state.field(BT, !1);
          wT && wT.panel || TT.dispatch({
            effects: VT(TT.state, [mT.of(!0)])
          });
          let NT = (0, dT.x)(TT, gT.open);
          return NT && NT.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: TT => {
          let wT = TT.state.field(BT, !1);
          if (!wT) return !1;
          let NT = TT.state.selection.main,
            dT = GT(wT.diagnostics, null, NT.to + 1);
          return !(!dT && (dT = GT(wT.diagnostics, null, 0), !dT || dT.from == NT.from && dT.to == NT.to)) && (TT.dispatch({
            selection: {
              anchor: dT.from,
              head: dT.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      MT = dT.m.fromClass(class {
        constructor(TT) {
          this.view = TT, this.timeout = -1, this.set = !0;
          let {
            delay: wT
          } = TT.state.facet(uT);
          this.lintTime = Date.now() + wT, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, wT)
        }
        run() {
          clearTimeout(this.timeout);
          let TT = Date.now();
          if (TT < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - TT);
          else {
            this.set = !1;
            let {
              state: TT
            } = this.view, {
              sources: wT
            } = TT.facet(uT);
            wT.length && function(TT, wT, NT) {
              let dT = [],
                yT = -1;
              for (let rT of TT) rT.then((NT => {
                dT.push(NT), clearTimeout(yT), dT.length == TT.length ? wT(dT) : yT = setTimeout((() => wT(dT)), 200)
              }), NT)
            }(wT.map((TT => Promise.resolve(TT(this.view)))), (wT => {
              this.view.state.doc == TT.doc && this.view.dispatch(function(TT, wT) {
                return {
                  effects: VT(TT, [hT.of(wT)])
                }
              }(this.view.state, wT.reduce(((TT, wT) => TT.concat(wT)))))
            }), (TT => {
              (0, dT.S)(this.view.state, TT)
            }))
          }
        }
        update(TT) {
          let wT = TT.state.facet(uT);
          (TT.docChanged || wT != TT.startState.facet(uT) || wT.needsRefresh && wT.needsRefresh(TT)) && (this.lintTime = Date.now() + wT.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, wT.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const uT = yT.l.define({
      combine: TT => ({
        sources: TT.map((TT => TT.source)).filter((TT => null != TT)),
        ...(0, yT.R)(TT.map((TT => TT.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: fT,
          tooltipFilter: fT,
          needsRefresh: (TT, wT) => TT ? wT ? NT => TT(NT) || wT(NT) : TT : wT,
          hideOn: (TT, wT) => TT ? wT ? (NT, dT, yT) => TT(NT, dT, yT) || wT(NT, dT, yT) : TT : wT,
          autoPanel: (TT, wT) => TT || wT
        })
      })
    });

    function fT(TT, wT) {
      return TT ? wT ? (NT, dT) => wT(TT(NT, dT), dT) : TT : wT
    }

    function kT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [uT.of({
        source: TT,
        config: wT
      }), MT, KT]
    }

    function XT(TT) {
      let wT = [];
      if (TT) TT: for (let {
          name: NT
        }
        of TT) {
        for (let TT = 0; TT < NT.length; TT++) {
          let dT = NT[TT];
          if (/[a-zA-Z]/.test(dT) && !wT.some((TT => TT.toLowerCase() == dT.toLowerCase()))) {
            wT.push(dT);
            continue TT
          }
        }
        wT.push("")
      }
      return wT
    }

    function UT(TT, wT, NT) {
      var dT;
      let yT = NT ? XT(wT.actions) : [];
      return (0, rT.e)("li", {
        class: "cm-diagnostic cm-diagnostic-" + wT.severity
      }, (0, rT.e)("span", {
        class: "cm-diagnosticText"
      }, wT.renderMessage ? wT.renderMessage(TT) : wT.message), null === (dT = wT.actions) || void 0 === dT ? void 0 : dT.map(((NT, dT) => {
        let xT = !1,
          YT = dT => {
            if (dT.preventDefault(), xT) return;
            xT = !0;
            let yT = GT(TT.state.field(BT).diagnostics, wT);
            yT && NT.apply(TT, yT.from, yT.to)
          },
          {
            name: oT
          } = NT,
          VT = yT[dT] ? oT.indexOf(yT[dT]) : -1,
          hT = VT < 0 ? oT : [oT.slice(0, VT), (0, rT.e)("u", oT.slice(VT, VT + 1)), oT.slice(VT + 1)],
          mT = NT.markClass ? " " + NT.markClass : "";
        return (0, rT.e)("button", {
          type: "button",
          class: "cm-diagnosticAction" + mT,
          onclick: YT,
          onmousedown: YT,
          "aria-label": ` Action: ${oT}${VT<0?"":` (access key "${yT[dT]})"`}.`
        }, hT)
      })), wT.source && (0, rT.e)("div", {
        class: "cm-diagnosticSource"
      }, wT.source))
    }
    class lT extends dT.n {
      constructor(TT) {
        super(), this.sev = TT
      }
      eq(TT) {
        return TT.sev == this.sev
      }
      toDOM() {
        return (0, rT.e)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class bT {
      constructor(TT, wT) {
        this.diagnostic = wT, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = UT(TT, wT, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class gT {
      constructor(TT) {
        this.view = TT, this.items = [];
        this.list = (0, rT.e)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: wT => {
            if (!(wT.ctrlKey || wT.altKey || wT.metaKey)) {
              if (27 == wT.keyCode) AT(this.view), this.view.focus();
              else if (38 == wT.keyCode || 33 == wT.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == wT.keyCode || 34 == wT.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == wT.keyCode) this.moveSelection(0);
              else if (35 == wT.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == wT.keyCode) this.view.focus();
              else {
                if (!(wT.keyCode >= 65 && wT.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: NT
                  } = this.items[this.selectedIndex], dT = XT(NT.actions);
                  for (let yT = 0; yT < dT.length; yT++)
                    if (dT[yT].toUpperCase().charCodeAt(0) == wT.keyCode) {
                      let wT = GT(this.view.state.field(BT).diagnostics, NT);
                      wT && NT.actions[yT].apply(TT, wT.from, wT.to)
                    }
                }
              }
              wT.preventDefault()
            }
          },
          onclick: TT => {
            for (let wT = 0; wT < this.items.length; wT++) this.items[wT].dom.contains(TT.target) && this.moveSelection(wT)
          }
        }), this.dom = (0, rT.e)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, rT.e)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => AT(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let TT = this.view.state.field(BT).selected;
        if (!TT) return -1;
        for (let wT = 0; wT < this.items.length; wT++)
          if (this.items[wT].diagnostic == TT.diagnostic) return wT;
        return -1
      }
      update() {
        let {
          diagnostics: TT,
          selected: wT
        } = this.view.state.field(BT), NT = 0, dT = !1, yT = null, rT = new Set;
        for (TT.between(0, this.view.state.doc.length, ((TT, xT, YT) => {
            let {
              spec: GT
            } = YT;
            for (let oT of GT.diagnostics) {
              if (rT.has(oT)) continue;
              rT.add(oT);
              let TT, xT = -1;
              for (let wT = NT; wT < this.items.length; wT++)
                if (this.items[wT].diagnostic == oT) {
                  xT = wT;
                  break
                } xT < 0 ? (TT = new bT(this.view, oT), this.items.splice(NT, 0, TT), dT = !0) : (TT = this.items[xT], xT > NT && (this.items.splice(NT, xT - NT), dT = !0)), wT && TT.diagnostic == wT.diagnostic ? TT.dom.hasAttribute("aria-selected") || (TT.dom.setAttribute("aria-selected", "true"), yT = TT) : TT.dom.hasAttribute("aria-selected") && TT.dom.removeAttribute("aria-selected"), NT++
            }
          })); NT < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) dT = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new bT(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), dT = !0), yT ? (this.list.setAttribute("aria-activedescendant", yT.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: yT.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: TT => {
            let {
              sel: wT,
              panel: NT
            } = TT, dT = NT.height / this.list.offsetHeight;
            wT.top < NT.top ? this.list.scrollTop -= (NT.top - wT.top) / dT : wT.bottom > NT.bottom && (this.list.scrollTop += (wT.bottom - NT.bottom) / dT)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), dT && this.sync()
      }
      sync() {
        let TT = this.list.firstChild;

        function wT() {
          let wT = TT;
          TT = wT.nextSibling, wT.remove()
        }
        for (let NT of this.items)
          if (NT.dom.parentNode == this.list) {
            for (; TT != NT.dom;) wT();
            TT = NT.dom.nextSibling
          } else this.list.insertBefore(NT.dom, TT);
        for (; TT;) wT()
      }
      moveSelection(TT) {
        if (this.selectedIndex < 0) return;
        let wT = GT(this.view.state.field(BT).diagnostics, this.items[TT].diagnostic);
        wT && this.view.dispatch({
          selection: {
            anchor: wT.from,
            head: wT.to
          },
          scrollIntoView: !0,
          effects: WT.of(wT)
        })
      }
      static open(TT) {
        return new gT(TT)
      }
    }

    function eT(TT) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(TT)}</svg>')`
    }

    function LT(TT) {
      return eT(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${TT}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const ET = dT.i.baseTheme({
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
        backgroundImage: LT("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: LT("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: LT("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: LT("#66d")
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

    function iT(TT) {
      return "error" == TT ? 4 : "warning" == TT ? 3 : "info" == TT ? 2 : 1
    }

    function cT(TT) {
      let wT = "hint",
        NT = 1;
      for (let dT of TT) {
        let TT = iT(dT.severity);
        TT > NT && (NT = TT, wT = dT.severity)
      }
      return wT
    }
    dT.j;
    const KT = [BT, dT.i.sd.compute([BT], (TT => {
      let {
        selected: wT,
        panel: NT
      } = TT.field(BT);
      return wT && NT && wT.from != wT.to ? dT.c.set([FT.range(wT.from, wT.to)]) : dT.c.none
    })), (0, dT.L)(RT, {
      hideOn: oT
    }), ET]
  },
  53415: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => QT,
      h: () => ST,
      k: () => HT
    });
    var dT = NT(53377),
      yT = NT(53370),
      rT = NT(53382);
    const xT = "function" == typeof String.prototype.normalize ? TT => TT.normalize("NFKD") : TT => TT;
    class YT {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TT.length,
          yT = arguments.length > 4 ? arguments[4] : void 0,
          rT = arguments.length > 5 ? arguments[5] : void 0;
        this.test = rT, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = TT.iterRange(NT, dT), this.bufferStart = NT, this.normalize = yT ? TT => yT(xT(TT)) : xT, this.query = this.normalize(wT)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, yT.M)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let TT = this.peek();
          if (TT < 0) return this.done = !0, this;
          let wT = (0, yT.Y)(TT),
            NT = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, yT.O)(TT);
          let dT = this.normalize(wT);
          if (dT.length)
            for (let yT = 0, rT = NT;; yT++) {
              let TT = dT.charCodeAt(yT),
                xT = this.match(TT, rT, this.bufferPos + this.bufferStart);
              if (yT == dT.length - 1) {
                if (xT) return this.value = xT, this;
                break
              }
              rT == NT && yT < wT.length && wT.charCodeAt(yT) == TT && rT++
            }
        }
      }
      match(TT, wT, NT) {
        let dT = null;
        for (let yT = 0; yT < this.matches.length; yT += 2) {
          let wT = this.matches[yT],
            rT = !1;
          this.query.charCodeAt(wT) == TT && (wT == this.query.length - 1 ? dT = {
            from: this.matches[yT + 1],
            to: NT
          } : (this.matches[yT]++, rT = !0)), rT || (this.matches.splice(yT, 2), yT -= 2)
        }
        return this.query.charCodeAt(0) == TT && (1 == this.query.length ? dT = {
          from: wT,
          to: NT
        } : this.matches.push(1, wT)), dT && this.test && !this.test(dT.from, dT.to, this.buffer, this.bufferStart) && (dT = null), dT
      }
    }
    "undefined" != typeof Symbol && (YT.prototype[Symbol.iterator] = function() {
      return this
    });
    const GT = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      oT = "gm" + (null == /x/.unicode ? "" : "u");
    class VT {
      constructor(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : TT.length;
        if (this.text = TT, this.to = yT, this.curLine = "", this.done = !1, this.value = GT, /\\[sWDnr]|\n|\r|\[\^/.test(wT)) return new WT(TT, wT, NT, dT, yT);
        this.re = new RegExp(wT, oT + ((null === NT || void 0 === NT ? void 0 : NT.ignoreCase) ? "i" : "")), this.test = null === NT || void 0 === NT ? void 0 : NT.test, this.iter = TT.iter();
        let rT = TT.lineAt(dT);
        this.curLineStart = rT.from, this.matchPos = BT(TT, dT), this.getLine(this.curLineStart)
      }
      getLine(TT) {
        this.iter.next(TT), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let TT = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = TT;
          let wT = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (wT) {
            let NT = this.curLineStart + wT.index,
              dT = NT + wT[0].length;
            if (this.matchPos = BT(this.text, dT + (NT == dT ? 1 : 0)), NT == this.curLineStart + this.curLine.length && this.nextLine(), (NT < dT || NT > this.value.to) && (!this.test || this.test(NT, dT, wT))) return this.value = {
              from: NT,
              to: dT,
              match: wT
            }, this;
            TT = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), TT = 0
          }
        }
      }
    }
    const hT = new WeakMap;
    class mT {
      constructor(TT, wT) {
        this.from = TT, this.text = wT
      }
      get to() {
        return this.from + this.text.length
      }
      static get(TT, wT, NT) {
        let dT = hT.get(TT);
        if (!dT || dT.from >= NT || dT.to <= wT) {
          let dT = new mT(wT, TT.sliceString(wT, NT));
          return hT.set(TT, dT), dT
        }
        if (dT.from == wT && dT.to == NT) return dT;
        let {
          text: yT,
          from: rT
        } = dT;
        return rT > wT && (yT = TT.sliceString(wT, rT) + yT, rT = wT), dT.to < NT && (yT += TT.sliceString(dT.to, NT)), hT.set(TT, new mT(rT, yT)), new mT(wT, yT.slice(wT - rT, NT - rT))
      }
    }
    class WT {
      constructor(TT, wT, NT, dT, yT) {
        this.text = TT, this.to = yT, this.done = !1, this.value = GT, this.matchPos = BT(TT, dT), this.re = new RegExp(wT, oT + ((null === NT || void 0 === NT ? void 0 : NT.ignoreCase) ? "i" : "")), this.test = null === NT || void 0 === NT ? void 0 : NT.test, this.flat = mT.get(TT, dT, this.chunkEnd(dT + 5e3))
      }
      chunkEnd(TT) {
        return TT >= this.to ? this.to : this.text.lineAt(TT).to
      }
      next() {
        for (;;) {
          let TT = this.re.lastIndex = this.matchPos - this.flat.from,
            wT = this.re.exec(this.flat.text);
          if (wT && !wT[0] && wT.index == TT && (this.re.lastIndex = TT + 1, wT = this.re.exec(this.flat.text)), wT) {
            let TT = this.flat.from + wT.index,
              NT = TT + wT[0].length;
            if ((this.flat.to >= this.to || wT.index + wT[0].length <= this.flat.text.length - 10) && (!this.test || this.test(TT, NT, wT))) return this.value = {
              from: TT,
              to: NT,
              match: wT
            }, this.matchPos = BT(this.text, NT + (TT == NT ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = mT.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function BT(TT, wT) {
      if (wT >= TT.length) return wT;
      let NT, dT = TT.lineAt(wT);
      for (; wT < dT.to && (NT = dT.text.charCodeAt(wT - dT.from)) >= 56320 && NT < 57344;) wT++;
      return wT
    }
    "undefined" != typeof Symbol && (VT.prototype[Symbol.iterator] = WT.prototype[Symbol.iterator] = function() {
      return this
    });
    const FT = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      RT = yT.l.define({
        combine: TT => (0, yT.R)(TT, FT, {
          highlightWordAroundCursor: (TT, wT) => TT || wT,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function ST(TT) {
      let wT = [fT, uT];
      return TT && wT.push(RT.of(TT)), wT
    }
    const AT = dT.c.mark({
        class: "cm-selectionMatch"
      }),
      DT = dT.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function MT(TT, wT, NT, dT) {
      return (0 == NT || TT(wT.sliceDoc(NT - 1, NT)) != yT.f.Word) && (dT == wT.doc.length || TT(wT.sliceDoc(dT, dT + 1)) != yT.f.Word)
    }
    const uT = dT.m.fromClass(class {
        constructor(TT) {
          this.sd = this.getDeco(TT)
        }
        update(TT) {
          (TT.selectionSet || TT.docChanged || TT.viewportChanged) && (this.sd = this.getDeco(TT.view))
        }
        getDeco(TT) {
          let wT = TT.state.facet(RT),
            {
              state: NT
            } = TT,
            rT = NT.selection;
          if (rT.Am.length > 1) return dT.c.none;
          let xT, GT = rT.main,
            oT = null;
          if (GT.empty) {
            if (!wT.highlightWordAroundCursor) return dT.c.none;
            let TT = NT.wordAt(GT.head);
            if (!TT) return dT.c.none;
            oT = NT.charCategorizer(GT.head), xT = NT.sliceDoc(TT.from, TT.to)
          } else {
            let TT = GT.to - GT.from;
            if (TT < wT.minSelectionLength || TT > 200) return dT.c.none;
            if (wT.wholeWords) {
              if (xT = NT.sliceDoc(GT.from, GT.to), oT = NT.charCategorizer(GT.head), !MT(oT, NT, GT.from, GT.to) || ! function(TT, wT, NT, dT) {
                  return TT(wT.sliceDoc(NT, NT + 1)) == yT.f.Word && TT(wT.sliceDoc(dT - 1, dT)) == yT.f.Word
                }(oT, NT, GT.from, GT.to)) return dT.c.none
            } else if (xT = NT.sliceDoc(GT.from, GT.to), !xT) return dT.c.none
          }
          let VT = [];
          for (let yT of TT.BrT) {
            let TT = new YT(NT.doc, xT, yT.from, yT.to);
            for (; !TT.next().done;) {
              let {
                from: yT,
                to: rT
              } = TT.value;
              if ((!oT || MT(oT, NT, yT, rT)) && (GT.empty && yT <= GT.from && rT >= GT.to ? VT.push(DT.range(yT, rT)) : (yT >= GT.to || rT <= GT.from) && VT.push(AT.range(yT, rT)), VT.length > wT.maxMatches)) return dT.c.none
            }
          }
          return dT.c.set(VT)
        }
      }, {
        sd: TT => TT.sd
      }),
      fT = dT.i.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const kT = yT.l.define({
      combine: TT => (0, yT.R)(TT, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: TT => new Tw(TT),
        scrollToMatch: TT => dT.i.scrollIntoView(TT)
      })
    });
    class XT {
      constructor(TT) {
        this.search = TT.search, this.caseSensitive = !!TT.caseSensitive, this.literal = !!TT.literal, this.regexp = !!TT.regexp, this.replace = TT.replace || "", this.valid = !!this.search && (!this.regexp || function(TT) {
          try {
            return new RegExp(TT, oT), !0
          } catch (wT) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!TT.wholeWord, this.test = TT.test
      }
      unquote(TT) {
        return this.literal ? TT : TT.replace(/\\([nrt\\])/g, ((TT, wT) => "n" == wT ? "\n" : "r" == wT ? "\r" : "t" == wT ? "\t" : "\\"))
      }
      eq(TT) {
        return this.search == TT.search && this.replace == TT.replace && this.caseSensitive == TT.caseSensitive && this.regexp == TT.regexp && this.wholeWord == TT.wholeWord && this.test == TT.test
      }
      create() {
        return this.regexp ? new ET(this) : new bT(this)
      }
      getCursor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = arguments.length > 2 ? arguments[2] : void 0,
          dT = TT.doc ? TT : yT.k.create({
            doc: TT
          });
        return null == NT && (NT = dT.doc.length), this.regexp ? gT(this, dT, wT, NT) : lT(this, dT, wT, NT)
      }
    }
    class UT {
      constructor(TT) {
        this.spec = TT
      }
    }

    function lT(TT, wT, NT, dT) {
      let rT;
      var xT, GT;
      return TT.wholeWord && (xT = wT.doc, GT = wT.charCategorizer(wT.selection.main.head), rT = (TT, wT, NT, dT) => ((dT > TT || dT + NT.length < wT) && (dT = Math.max(0, TT - 2), NT = xT.sliceString(dT, Math.min(xT.length, wT + 2))), (GT(eT(NT, TT - dT)) != yT.f.Word || GT(LT(NT, TT - dT)) != yT.f.Word) && (GT(LT(NT, wT - dT)) != yT.f.Word || GT(eT(NT, wT - dT)) != yT.f.Word))), TT.test && (rT = function(TT, wT, NT) {
        return (dT, yT, rT, xT) => {
          if (NT && !NT(dT, yT, rT, xT)) return !1;
          let YT = dT >= xT && yT <= xT + rT.length ? rT.slice(dT - xT, yT - xT) : wT.doc.sliceString(dT, yT);
          return TT(YT, wT, dT, yT)
        }
      }(TT.test, wT, rT)), new YT(wT.doc, TT.unquoted, NT, dT, TT.caseSensitive ? void 0 : TT => TT.toLowerCase(), rT)
    }
    class bT extends UT {
      constructor(TT) {
        super(TT)
      }
      nextMatch(TT, wT, NT) {
        let dT = lT(this.spec, TT, NT, TT.doc.length).nextOverlapping();
        if (dT.done) {
          let NT = Math.min(TT.doc.length, wT + this.spec.unquoted.length);
          dT = lT(this.spec, TT, 0, NT).nextOverlapping()
        }
        return dT.done || dT.value.from == wT && dT.value.to == NT ? null : dT.value
      }
      prevMatchInRange(TT, wT, NT) {
        for (let dT = NT;;) {
          let NT = Math.max(wT, dT - 1e4 - this.spec.unquoted.length),
            yT = lT(this.spec, TT, NT, dT),
            rT = null;
          for (; !yT.nextOverlapping().done;) rT = yT.value;
          if (rT) return rT;
          if (NT == wT) return null;
          dT -= 1e4
        }
      }
      prevMatch(TT, wT, NT) {
        let dT = this.prevMatchInRange(TT, 0, wT);
        return dT || (dT = this.prevMatchInRange(TT, Math.max(0, NT - this.spec.unquoted.length), TT.doc.length)), !dT || dT.from == wT && dT.to == NT ? null : dT
      }
      getReplacement(TT) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(TT, wT) {
        let NT = lT(this.spec, TT, 0, TT.doc.length),
          dT = [];
        for (; !NT.next().done;) {
          if (dT.length >= wT) return null;
          dT.push(NT.value)
        }
        return dT
      }
      highlight(TT, wT, NT, dT) {
        let yT = lT(this.spec, TT, Math.max(0, wT - this.spec.unquoted.length), Math.min(NT + this.spec.unquoted.length, TT.doc.length));
        for (; !yT.next().done;) dT(yT.value.from, yT.value.to)
      }
    }

    function gT(TT, wT, NT, dT) {
      let rT;
      var xT;
      return TT.wholeWord && (xT = wT.charCategorizer(wT.selection.main.head), rT = (TT, wT, NT) => !NT[0].length || (xT(eT(NT.input, NT.index)) != yT.f.Word || xT(LT(NT.input, NT.index)) != yT.f.Word) && (xT(LT(NT.input, NT.index + NT[0].length)) != yT.f.Word || xT(eT(NT.input, NT.index + NT[0].length)) != yT.f.Word)), TT.test && (rT = function(TT, wT, NT) {
        return (dT, yT, rT) => (!NT || NT(dT, yT, rT)) && TT(rT[0], wT, dT, yT)
      }(TT.test, wT, rT)), new VT(wT.doc, TT.search, {
        ignoreCase: !TT.caseSensitive,
        test: rT
      }, NT, dT)
    }

    function eT(TT, wT) {
      return TT.slice((0, yT.W)(TT, wT, !1), wT)
    }

    function LT(TT, wT) {
      return TT.slice(wT, (0, yT.W)(TT, wT))
    }
    class ET extends UT {
      nextMatch(TT, wT, NT) {
        let dT = gT(this.spec, TT, NT, TT.doc.length).next();
        return dT.done && (dT = gT(this.spec, TT, 0, wT).next()), dT.done ? null : dT.value
      }
      prevMatchInRange(TT, wT, NT) {
        for (let dT = 1;; dT++) {
          let yT = Math.max(wT, NT - 1e4 * dT),
            rT = gT(this.spec, TT, yT, NT),
            xT = null;
          for (; !rT.next().done;) xT = rT.value;
          if (xT && (yT == wT || xT.from > yT + 10)) return xT;
          if (yT == wT) return null
        }
      }
      prevMatch(TT, wT, NT) {
        return this.prevMatchInRange(TT, 0, wT) || this.prevMatchInRange(TT, NT, TT.doc.length)
      }
      getReplacement(TT) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((wT, NT) => {
          if ("&" == NT) return TT.match[0];
          if ("$" == NT) return "$";
          for (let dT = NT.length; dT > 0; dT--) {
            let wT = +NT.slice(0, dT);
            if (wT > 0 && wT < TT.match.length) return TT.match[wT] + NT.slice(dT)
          }
          return wT
        }))
      }
      matchAll(TT, wT) {
        let NT = gT(this.spec, TT, 0, TT.doc.length),
          dT = [];
        for (; !NT.next().done;) {
          if (dT.length >= wT) return null;
          dT.push(NT.value)
        }
        return dT
      }
      highlight(TT, wT, NT, dT) {
        let yT = gT(this.spec, TT, Math.max(0, wT - 250), Math.min(NT + 250, TT.doc.length));
        for (; !yT.next().done;) dT(yT.value.from, yT.value.to)
      }
    }
    const iT = yT.B.define(),
      cT = yT.B.define(),
      KT = yT.E.define({
        create: TT => new jT(CT(TT).create(), null),
        update(TT, wT) {
          for (let NT of wT.effects) NT.is(iT) ? TT = new jT(NT.value.create(), TT.panel) : NT.is(cT) && (TT = new jT(TT.query, NT.value ? OT : null));
          return TT
        },
        provide: TT => dT.cb.from(TT, (TT => TT.panel))
      });
    class jT {
      constructor(TT, wT) {
        this.query = TT, this.panel = wT
      }
    }
    const PT = dT.c.mark({
        class: "cm-searchMatch"
      }),
      qT = dT.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      zT = dT.m.fromClass(class {
        constructor(TT) {
          this.view = TT, this.sd = this.highlight(TT.state.field(KT))
        }
        update(TT) {
          let wT = TT.state.field(KT);
          (wT != TT.startState.field(KT) || TT.docChanged || TT.selectionSet || TT.viewportChanged) && (this.sd = this.highlight(wT))
        }
        highlight(TT) {
          let {
            query: wT,
            panel: NT
          } = TT;
          if (!NT || !wT.spec.valid) return dT.c.none;
          let {
            view: rT
          } = this, xT = new yT.u;
          for (let dT = 0, yT = rT.BrT, YT = yT.length; dT < YT; dT++) {
            let {
              from: TT,
              to: NT
            } = yT[dT];
            for (; dT < YT - 1 && NT > yT[dT + 1].from - 500;) NT = yT[++dT].to;
            wT.highlight(rT.state, TT, NT, ((TT, wT) => {
              let NT = rT.state.selection.Am.some((NT => NT.from == TT && NT.to == wT));
              xT.add(TT, wT, NT ? qT : PT)
            }))
          }
          return xT.finish()
        }
      }, {
        sd: TT => TT.sd
      });

    function sT(TT) {
      return wT => {
        let NT = wT.state.field(KT, !1);
        return NT && NT.query.spec.valid ? TT(wT, NT) : tT(wT)
      }
    }
    const aT = sT(((TT, wT) => {
        let {
          query: NT
        } = wT, {
          to: dT
        } = TT.state.selection.main, rT = NT.nextMatch(TT.state, dT, dT);
        if (!rT) return !1;
        let xT = yT.g.single(rT.from, rT.to),
          YT = TT.state.facet(kT);
        return TT.dispatch({
          selection: xT,
          effects: [yw(TT, rT), YT.scrollToMatch(xT.main, TT)],
          userEvent: "select.search"
        }), IT(TT), !0
      })),
      pT = sT(((TT, wT) => {
        let {
          query: NT
        } = wT, {
          state: dT
        } = TT, {
          from: rT
        } = dT.selection.main, xT = NT.prevMatch(dT, rT, rT);
        if (!xT) return !1;
        let YT = yT.g.single(xT.from, xT.to),
          GT = TT.state.facet(kT);
        return TT.dispatch({
          selection: YT,
          effects: [yw(TT, xT), GT.scrollToMatch(YT.main, TT)],
          userEvent: "select.search"
        }), IT(TT), !0
      })),
      nT = sT(((TT, wT) => {
        let {
          query: NT
        } = wT, dT = NT.matchAll(TT.state, 1e3);
        return !(!dT || !dT.length) && (TT.dispatch({
          selection: yT.g.create(dT.map((TT => yT.g.range(TT.from, TT.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      vT = sT(((TT, wT) => {
        let {
          query: NT
        } = wT, {
          state: rT
        } = TT, {
          from: xT,
          to: YT
        } = rT.selection.main;
        if (rT.readOnly) return !1;
        let GT = NT.nextMatch(rT, xT, xT);
        if (!GT) return !1;
        let oT, VT, hT = GT,
          mT = [],
          WT = [];
        hT.from == xT && hT.to == YT && (VT = rT.toText(NT.getReplacement(hT)), mT.push({
          from: hT.from,
          to: hT.to,
          insert: VT
        }), hT = NT.nextMatch(rT, hT.from, hT.to), WT.push(dT.i.announce.of(rT.phrase("replaced match on line $", rT.doc.lineAt(xT).number) + ".")));
        let BT = TT.state.changes(mT);
        return hT && (oT = yT.g.single(hT.from, hT.to).map(BT), WT.push(yw(TT, hT)), WT.push(rT.facet(kT).scrollToMatch(oT.main, TT))), TT.dispatch({
          changes: BT,
          selection: oT,
          effects: WT,
          userEvent: "input.replace"
        }), !0
      })),
      JT = sT(((TT, wT) => {
        let {
          query: NT
        } = wT;
        if (TT.state.readOnly) return !1;
        let yT = NT.matchAll(TT.state, 1e9).map((TT => {
          let {
            from: wT,
            to: dT
          } = TT;
          return {
            from: wT,
            to: dT,
            insert: NT.getReplacement(TT)
          }
        }));
        if (!yT.length) return !1;
        let rT = TT.state.phrase("replaced $ matches", yT.length) + ".";
        return TT.dispatch({
          changes: yT,
          effects: dT.i.announce.of(rT),
          userEvent: "input.replace.all"
        }), !0
      }));

    function OT(TT) {
      return TT.state.facet(kT).createPanel(TT)
    }

    function CT(TT, wT) {
      var NT, dT, yT, rT, xT;
      let YT = TT.selection.main,
        GT = YT.empty || YT.to > YT.from + 100 ? "" : TT.sliceDoc(YT.from, YT.to);
      if (wT && !GT) return wT;
      let oT = TT.facet(kT);
      return new XT({
        search: (null !== (NT = null === wT || void 0 === wT ? void 0 : wT.literal) && void 0 !== NT ? NT : oT.literal) ? GT : GT.replace(/\n/g, "\\n"),
        caseSensitive: null !== (dT = null === wT || void 0 === wT ? void 0 : wT.caseSensitive) && void 0 !== dT ? dT : oT.caseSensitive,
        literal: null !== (yT = null === wT || void 0 === wT ? void 0 : wT.literal) && void 0 !== yT ? yT : oT.literal,
        regexp: null !== (rT = null === wT || void 0 === wT ? void 0 : wT.regexp) && void 0 !== rT ? rT : oT.regexp,
        wholeWord: null !== (xT = null === wT || void 0 === wT ? void 0 : wT.wholeWord) && void 0 !== xT ? xT : oT.wholeWord
      })
    }

    function ZT(TT) {
      let wT = (0, dT.x)(TT, OT);
      return wT && wT.dom.querySelector("[main-field]")
    }

    function IT(TT) {
      let wT = ZT(TT);
      wT && wT == TT.root.activeElement && wT.select()
    }
    const tT = TT => {
        let wT = TT.state.field(KT, !1);
        if (wT && wT.panel) {
          let NT = ZT(TT);
          if (NT && NT != TT.root.activeElement) {
            let dT = CT(TT.state, wT.query.spec);
            dT.valid && TT.dispatch({
              effects: iT.of(dT)
            }), NT.focus(), NT.select()
          }
        } else TT.dispatch({
          effects: [cT.of(!0), wT ? iT.of(CT(TT.state, wT.query.spec)) : yT.B.appendConfig.of(xw)]
        });
        return !0
      },
      QT = TT => {
        let wT = TT.state.field(KT, !1);
        if (!wT || !wT.panel) return !1;
        let NT = (0, dT.x)(TT, OT);
        return NT && NT.dom.contains(TT.root.activeElement) && TT.focus(), TT.dispatch({
          effects: cT.of(!1)
        }), !0
      },
      HT = [{
        key: "Mod-f",
        run: tT,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: aT,
        shift: pT,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: aT,
        shift: pT,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: QT,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: TT => {
          let {
            state: wT,
            dispatch: NT
          } = TT, dT = wT.selection;
          if (dT.Am.length > 1 || dT.main.empty) return !1;
          let {
            from: rT,
            to: xT
          } = dT.main, GT = [], oT = 0;
          for (let VT = new YT(wT.doc, wT.sliceDoc(rT, xT)); !VT.next().done;) {
            if (GT.length > 1e3) return !1;
            VT.value.from == rT && (oT = GT.length), GT.push(yT.g.range(VT.value.from, VT.value.to))
          }
          return NT(wT.update({
            selection: yT.g.create(GT, oT),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: TT => {
          let {
            state: wT
          } = TT, NT = String(wT.doc.lineAt(TT.state.selection.main.head).number), {
            close: rT,
            result: xT
          } = (0, dT.bb)(TT, {
            label: wT.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: NT
            },
            focus: !0,
            submitLabel: wT.phrase("go")
          });
          return xT.then((NT => {
            let xT = NT && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(NT.elements.line.value);
            if (!xT) return void TT.dispatch({
              effects: rT
            });
            let YT = wT.doc.lineAt(wT.selection.main.head),
              [, GT, oT, VT, hT] = xT,
              mT = VT ? +VT.slice(1) : 0,
              WT = oT ? +oT : YT.number;
            if (oT && hT) {
              let TT = WT / 100;
              GT && (TT = TT * ("-" == GT ? -1 : 1) + YT.number / wT.doc.lines), WT = Math.round(wT.doc.lines * TT)
            } else oT && GT && (WT = WT * ("-" == GT ? -1 : 1) + YT.number);
            let BT = wT.doc.line(Math.max(1, Math.min(wT.doc.lines, WT))),
              FT = yT.g.cursor(BT.from + Math.max(0, Math.min(mT, BT.length)));
            TT.dispatch({
              effects: [rT, dT.i.scrollIntoView(FT.from, {
                y: "center"
              })],
              selection: FT
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: TT => {
          let {
            state: wT,
            dispatch: NT
          } = TT, {
            Am: rT
          } = wT.selection;
          if (rT.some((TT => TT.from === TT.to))) return (TT => {
            let {
              state: wT,
              dispatch: NT
            } = TT, {
              selection: dT
            } = wT, rT = yT.g.create(dT.Am.map((TT => wT.wordAt(TT.head) || yT.g.cursor(TT.head))), dT.mainIndex);
            return !rT.eq(dT) && (NT(wT.update({
              selection: rT
            })), !0)
          })({
            state: wT,
            dispatch: NT
          });
          let xT = wT.sliceDoc(rT[0].from, rT[0].to);
          if (wT.selection.Am.some((TT => wT.sliceDoc(TT.from, TT.to) != xT))) return !1;
          let GT = function(TT, wT) {
            let {
              main: NT,
              Am: dT
            } = TT.selection, yT = TT.wordAt(NT.head), rT = yT && yT.from == NT.from && yT.to == NT.to;
            for (let xT = !1, GT = new YT(TT.doc, wT, dT[dT.length - 1].to);;) {
              if (GT.next(), !GT.done) {
                if (xT && dT.some((TT => TT.from == GT.value.from))) continue;
                if (rT) {
                  let wT = TT.wordAt(GT.value.from);
                  if (!wT || wT.from != GT.value.from || wT.to != GT.value.to) continue
                }
                return GT.value
              }
              if (xT) return null;
              GT = new YT(TT.doc, wT, 0, Math.max(0, dT[dT.length - 1].from - 1)), xT = !0
            }
          }(wT, xT);
          return !!GT && (NT(wT.update({
            selection: wT.selection.addRange(yT.g.range(GT.from, GT.to), !1),
            effects: dT.i.scrollIntoView(GT.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class Tw {
      constructor(TT) {
        this.view = TT;
        let wT = this.query = TT.state.field(KT).query.spec;

        function NT(TT, wT, NT) {
          return (0, rT.e)("button", {
            class: "cm-button",
            name: TT,
            onclick: wT,
            type: "button"
          }, NT)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, rT.e)("input", {
          value: wT.search,
          placeholder: ww(TT, "Find"),
          "aria-label": ww(TT, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, rT.e)("input", {
          value: wT.replace,
          placeholder: ww(TT, "Replace"),
          "aria-label": ww(TT, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, rT.e)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: wT.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, rT.e)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: wT.regexp,
          onchange: this.commit
        }), this.wordField = (0, rT.e)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: wT.wholeWord,
          onchange: this.commit
        }), this.dom = (0, rT.e)("div", {
          onkeydown: TT => this.keydown(TT),
          class: "cm-search"
        }, [this.searchField, NT("next", (() => aT(TT)), [ww(TT, "next")]), NT("prev", (() => pT(TT)), [ww(TT, "previous")]), NT("select", (() => nT(TT)), [ww(TT, "all")]), (0, rT.e)("label", null, [this.caseField, ww(TT, "match case")]), (0, rT.e)("label", null, [this.reField, ww(TT, "regexp")]), (0, rT.e)("label", null, [this.wordField, ww(TT, "by word")]), ...TT.state.readOnly ? [] : [(0, rT.e)("br"), this.replaceField, NT("replace", (() => vT(TT)), [ww(TT, "replace")]), NT("replaceAll", (() => JT(TT)), [ww(TT, "replace all")])], (0, rT.e)("button", {
          name: "close",
          onclick: () => QT(TT),
          "aria-label": ww(TT, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let TT = new XT({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        TT.eq(this.query) || (this.query = TT, this.view.dispatch({
          effects: iT.of(TT)
        }))
      }
      keydown(TT) {
        (0, dT.ab)(this.view, TT, "search-panel") ? TT.preventDefault(): 13 == TT.keyCode && TT.target == this.searchField ? (TT.preventDefault(), (TT.shiftKey ? pT : aT)(this.view)) : 13 == TT.keyCode && TT.target == this.replaceField && (TT.preventDefault(), vT(this.view))
      }
      update(TT) {
        for (let wT of TT.transactions)
          for (let TT of wT.effects) TT.is(iT) && !TT.value.eq(this.query) && this.setQuery(TT.value)
      }
      setQuery(TT) {
        this.query = TT, this.searchField.value = TT.search, this.replaceField.value = TT.replace, this.caseField.checked = TT.caseSensitive, this.reField.checked = TT.regexp, this.wordField.checked = TT.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(kT).top
      }
    }

    function ww(TT, wT) {
      return TT.state.phrase(wT)
    }
    const Nw = 30,
      dw = /[\s\.,:;?!]/;

    function yw(TT, wT) {
      let {
        from: NT,
        to: yT
      } = wT, rT = TT.state.doc.lineAt(NT), xT = TT.state.doc.lineAt(yT).to, YT = Math.max(rT.from, NT - Nw), GT = Math.min(xT, yT + Nw), oT = TT.state.sliceDoc(YT, GT);
      if (YT != rT.from)
        for (let dT = 0; dT < Nw; dT++)
          if (!dw.test(oT[dT + 1]) && dw.test(oT[dT])) {
            oT = oT.slice(dT);
            break
          } if (GT != xT)
        for (let dT = oT.length - 1; dT > oT.length - Nw; dT--)
          if (!dw.test(oT[dT - 1]) && dw.test(oT[dT])) {
            oT = oT.slice(0, dT);
            break
          } return dT.i.announce.of(`${TT.state.phrase("current match")}. ${oT} ${TT.state.phrase("on line")} ${rT.number}.`)
    }
    const rw = dT.i.baseTheme({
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
      xw = [KT, yT.r.low(zT), rw]
  },
  53377: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => ET,
      g: () => ow,
      i: () => gy,
      j: () => Gx,
      m: () => tw,
      n: () => eT,
      o: () => Er,
      q: () => Hy,
      t: () => Gr,
      x: () => Hr,
      z: () => Ir,
      D: () => Wx,
      J: () => Mr,
      G: () => ix,
      K: () => Rr,
      L: () => Zr,
      M: () => Py,
      P: () => gx,
      S: () => Ow,
      W: () => Xr,
      Y: () => gr,
      ab: () => sy,
      bb: () => yx,
      cb: () => dx,
      gb: () => pr
    });
    for (var dT = NT(53370), yT = NT(53380), rT = {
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
      }, xT = {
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
      }, YT = "undefined" != typeof navigator && /Mac/.test(navigator.platform), GT = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), oT = 0; oT < 10; oT++) rT[48 + oT] = rT[96 + oT] = String(oT);
    for (oT = 1; oT <= 24; oT++) rT[oT + 111] = "F" + oT;
    for (oT = 65; oT <= 90; oT++) rT[oT] = String.fromCharCode(oT + 32), xT[oT] = String.fromCharCode(oT);
    for (var VT in rT) xT.hasOwnProperty(VT) || (xT[VT] = rT[VT]);
    var hT = NT(53382);
    let mT = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      WT = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const BT = /Edge\/(\d+)/.exec(mT.userAgent),
      FT = /MSIE \d/.test(mT.userAgent),
      RT = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(mT.userAgent),
      ST = !!(FT || RT || BT),
      AT = !ST && /gecko\/(\d+)/i.test(mT.userAgent),
      DT = !ST && /Chrome\/(\d+)/.exec(mT.userAgent),
      MT = "webkitFontSmoothing" in WT.documentElement.style,
      uT = !ST && /Apple Computer/.test(mT.vendor),
      fT = uT && (/Mobile\/\w+/.test(mT.userAgent) || mT.maxTouchPoints > 2);
    var kT = {
      mac: fT || /Mac/.test(mT.platform),
      windows: /Win/.test(mT.platform),
      linux: /Linux|X11/.test(mT.platform),
      ie: ST,
      ie_version: FT ? WT.documentMode || 6 : RT ? +RT[1] : BT ? +BT[1] : 0,
      gecko: AT,
      gecko_version: AT ? +(/Firefox\/(\d+)/.exec(mT.userAgent) || [0, 0])[1] : 0,
      chrome: !!DT,
      chrome_version: DT ? +DT[1] : 0,
      ios: fT,
      android: /Android\b/.test(mT.userAgent),
      webkit: MT,
      webkit_version: MT ? +(/\bAppleWebKit\/(\d+)/.exec(mT.userAgent) || [0, 0])[1] : 0,
      safari: uT,
      safari_version: uT ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(mT.userAgent) || [0, 0])[1] : 0,
      tabSize: null != WT.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function XT(TT, wT) {
      for (let NT in TT) "class" == NT && wT.class ? wT.class += " " + TT.class : "style" == NT && wT.style ? wT.style += ";" + TT.style : wT[NT] = TT[NT];
      return wT
    }
    const UT = Object.create(null);

    function lT(TT, wT, NT) {
      if (TT == wT) return !0;
      TT || (TT = UT), wT || (wT = UT);
      let dT = Object.keys(TT),
        yT = Object.keys(wT);
      if (dT.length - (NT && dT.indexOf(NT) > -1 ? 1 : 0) != yT.length - (NT && yT.indexOf(NT) > -1 ? 1 : 0)) return !1;
      for (let rT of dT)
        if (rT != NT && (-1 == yT.indexOf(rT) || TT[rT] !== wT[rT])) return !1;
      return !0
    }

    function bT(TT, wT, NT) {
      let dT = !1;
      if (wT)
        for (let yT in wT) NT && yT in NT || (dT = !0, "style" == yT ? TT.style.cssText = "" : TT.removeAttribute(yT));
      if (NT)
        for (let yT in NT) wT && wT[yT] == NT[yT] || (dT = !0, "style" == yT ? TT.style.cssText = NT[yT] : TT.setAttribute(yT, NT[yT]));
      return dT
    }

    function gT(TT) {
      let wT = Object.create(null);
      for (let NT = 0; NT < TT.attributes.length; NT++) {
        let dT = TT.attributes[NT];
        wT[dT.name] = dT.value
      }
      return wT
    }
    class eT {
      eq(TT) {
        return !1
      }
      updateDOM(TT, wT, NT) {
        return !1
      }
      compare(TT) {
        return this == TT || this.constructor == TT.constructor && this.eq(TT)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(TT) {
        return !0
      }
      coordsAt(TT, wT, NT) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(TT) {}
    }
    var LT = function(TT) {
      return TT[TT.Text = 0] = "Text", TT[TT.WidgetBefore = 1] = "WidgetBefore", TT[TT.WidgetAfter = 2] = "WidgetAfter", TT[TT.WidgetRange = 3] = "WidgetRange", TT
    }(LT || (LT = {}));
    class ET extends dT.z {
      constructor(TT, wT, NT, dT) {
        super(), this.startSide = TT, this.endSide = wT, this.widget = NT, this.spec = dT
      }
      get heightRelevant() {
        return !1
      }
      static mark(TT) {
        return new iT(TT)
      }
      static widget(TT) {
        let wT = Math.max(-1e4, Math.min(1e4, TT.side || 0)),
          NT = !!TT.block;
        return wT += NT && !TT.inlineOrder ? wT > 0 ? 3e8 : -4e8 : wT > 0 ? 1e8 : -1e8, new KT(TT, wT, wT, NT, TT.widget || null, !1)
      }
      static replace(TT) {
        let wT, NT, dT = !!TT.block;
        if (TT.isBlockGap) wT = -5e8, NT = 4e8;
        else {
          let {
            start: yT,
            end: rT
          } = jT(TT, dT);
          wT = (yT ? dT ? -3e8 : -1 : 5e8) - 1, NT = 1 + (rT ? dT ? 2e8 : 1 : -6e8)
        }
        return new KT(TT, wT, NT, dT, TT.widget || null, !0)
      }
      static line(TT) {
        return new cT(TT)
      }
      static set(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return dT.y.of(TT, wT)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    ET.none = dT.y.empty;
    class iT extends ET {
      constructor(TT) {
        let {
          start: wT,
          end: NT
        } = jT(TT);
        super(wT ? -1 : 5e8, NT ? 1 : -6e8, null, TT), this.tagName = TT.tagName || "span", this.attrs = TT.class && TT.attributes ? XT(TT.attributes, {
          class: TT.class
        }) : TT.class ? {
          class: TT.class
        } : TT.attributes || UT
      }
      eq(TT) {
        return this == TT || TT instanceof iT && this.tagName == TT.tagName && lT(this.attrs, TT.attrs)
      }
      range(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT;
        if (TT >= wT) throw new RangeError("Mark decorations may not be empty");
        return super.range(TT, wT)
      }
    }
    iT.prototype.point = !1;
    class cT extends ET {
      constructor(TT) {
        super(-2e8, -2e8, null, TT)
      }
      eq(TT) {
        return TT instanceof cT && this.spec.class == TT.spec.class && lT(this.spec.attributes, TT.spec.attributes)
      }
      range(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT;
        if (wT != TT) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(TT, wT)
      }
    }
    cT.prototype.mapMode = dT.p.TrackBefore, cT.prototype.point = !0;
    class KT extends ET {
      constructor(TT, wT, NT, yT, rT, xT) {
        super(wT, NT, rT, TT), this.block = yT, this.isReplace = xT, this.mapMode = yT ? wT <= 0 ? dT.p.TrackBefore : dT.p.TrackAfter : dT.p.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? LT.WidgetRange : this.startSide <= 0 ? LT.WidgetBefore : LT.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(TT) {
        return TT instanceof KT && (wT = this.widget, NT = TT.widget, wT == NT || !!(wT && NT && wT.compare(NT))) && this.block == TT.block && this.startSide == TT.startSide && this.endSide == TT.endSide;
        var wT, NT
      }
      range(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT;
        if (this.isReplace && (TT > wT || TT == wT && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && wT != TT) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(TT, wT)
      }
    }

    function jT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: NT,
          inclusiveEnd: dT
        } = TT;
      return null == NT && (NT = TT.inclusive), null == dT && (dT = TT.inclusive), {
        start: null !== NT && void 0 !== NT ? NT : wT,
        end: null !== dT && void 0 !== dT ? dT : wT
      }
    }

    function PT(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        yT = NT.length - 1;
      yT >= 0 && NT[yT] + dT >= TT ? NT[yT] = Math.max(NT[yT], wT) : NT.push(TT, wT)
    }
    KT.prototype.point = !0;
    class qT extends dT.z {
      constructor(TT, wT) {
        super(), this.tagName = TT, this.attributes = wT
      }
      eq(TT) {
        return TT == this || TT instanceof qT && this.tagName == TT.tagName && lT(this.attributes, TT.attributes)
      }
      static create(TT) {
        return new qT(TT.tagName, TT.attributes || UT)
      }
      static set(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return dT.y.of(TT, wT)
      }
    }

    function zT(TT) {
      let wT;
      return wT = 11 == TT.nodeType ? TT.getSelection ? TT : TT.ownerDocument : TT, wT.getSelection()
    }

    function sT(TT, wT) {
      return !!wT && (TT == wT || TT.contains(1 != wT.nodeType ? wT.parentNode : wT))
    }

    function aT(TT, wT) {
      if (!wT.anchorNode) return !1;
      try {
        return sT(TT, wT.anchorNode)
      } catch (NT) {
        return !1
      }
    }

    function pT(TT) {
      return 3 == TT.nodeType ? dw(TT, 0, TT.nodeValue.length).getClientRects() : 1 == TT.nodeType ? TT.getClientRects() : []
    }

    function nT(TT, wT, NT, dT) {
      return !!NT && (OT(TT, wT, NT, dT, -1) || OT(TT, wT, NT, dT, 1))
    }

    function vT(TT) {
      for (var wT = 0;; wT++)
        if (!(TT = TT.previousSibling)) return wT
    }

    function JT(TT) {
      return 1 == TT.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(TT.nodeName)
    }

    function OT(TT, wT, NT, dT, yT) {
      for (;;) {
        if (TT == NT && wT == dT) return !0;
        if (wT == (yT < 0 ? 0 : CT(TT))) {
          if ("DIV" == TT.nodeName) return !1;
          let NT = TT.parentNode;
          if (!NT || 1 != NT.nodeType) return !1;
          wT = vT(TT) + (yT < 0 ? 0 : 1), TT = NT
        } else {
          if (1 != TT.nodeType) return !1;
          if (1 == (TT = TT.childNodes[wT + (yT < 0 ? -1 : 0)]).nodeType && "false" == TT.contentEditable) return !1;
          wT = yT < 0 ? CT(TT) : 0
        }
      }
    }

    function CT(TT) {
      return 3 == TT.nodeType ? TT.nodeValue.length : TT.childNodes.length
    }

    function ZT(TT, wT) {
      let NT = wT ? TT.left : TT.right;
      return {
        left: NT,
        right: NT,
        top: TT.top,
        bottom: TT.bottom
      }
    }

    function IT(TT) {
      let wT = TT.visualViewport;
      return wT ? {
        left: 0,
        right: wT.width,
        top: 0,
        bottom: wT.height
      } : {
        left: 0,
        right: TT.innerWidth,
        top: 0,
        bottom: TT.innerHeight
      }
    }

    function tT(TT, wT) {
      let NT = wT.width / TT.offsetWidth,
        dT = wT.height / TT.offsetHeight;
      return (NT > .995 && NT < 1.005 || !isFinite(NT) || Math.abs(wT.width - TT.offsetWidth) < 1) && (NT = 1), (dT > .995 && dT < 1.005 || !isFinite(dT) || Math.abs(wT.height - TT.offsetHeight) < 1) && (dT = 1), {
        scaleX: NT,
        scaleY: dT
      }
    }

    function QT(TT) {
      let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        NT = TT.ownerDocument,
        dT = null,
        yT = null;
      for (let rT = TT.parentNode; rT && (rT != NT.body && (wT && !dT || !yT));)
        if (1 == rT.nodeType) !yT && rT.scrollHeight > rT.clientHeight && (yT = rT), wT && !dT && rT.scrollWidth > rT.clientWidth && (dT = rT), rT = rT.assignedSlot || rT.parentNode;
        else {
          if (11 != rT.nodeType) break;
          rT = rT.host
        } return {
        x: dT,
        y: yT
      }
    }
    qT.prototype.startSide = qT.prototype.endSide = -1;
    class HT {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(TT) {
        return this.anchorNode == TT.anchorNode && this.anchorOffset == TT.anchorOffset && this.focusNode == TT.focusNode && this.focusOffset == TT.focusOffset
      }
      setRange(TT) {
        let {
          anchorNode: wT,
          focusNode: NT
        } = TT;
        this.set(wT, Math.min(TT.anchorOffset, wT ? CT(wT) : 0), NT, Math.min(TT.focusOffset, NT ? CT(NT) : 0))
      }
      set(TT, wT, NT, dT) {
        this.anchorNode = TT, this.anchorOffset = wT, this.focusNode = NT, this.focusOffset = dT
      }
    }
    let Tw, ww = null;

    function Nw(TT) {
      if (TT.setActive) return TT.setActive();
      if (ww) return TT.focus(ww);
      let wT = [];
      for (let NT = TT; NT && (wT.push(NT, NT.scrollTop, NT.scrollLeft), NT != NT.ownerDocument); NT = NT.parentNode);
      if (TT.focus(null == ww ? {
          get preventScroll() {
            return ww = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !ww) {
        ww = !1;
        for (let TT = 0; TT < wT.length;) {
          let NT = wT[TT++],
            dT = wT[TT++],
            yT = wT[TT++];
          NT.scrollTop != dT && (NT.scrollTop = dT), NT.scrollLeft != yT && (NT.scrollLeft = yT)
        }
      }
    }

    function dw(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wT,
        dT = Tw || (Tw = document.createRange());
      return dT.setEnd(TT, NT), dT.setStart(TT, wT), dT
    }

    function yw(TT, wT, NT, dT) {
      let yT = {
        key: wT,
        code: wT,
        keyCode: NT,
        which: NT,
        cancelable: !0
      };
      dT && ({
        altKey: yT.altKey,
        ctrlKey: yT.ctrlKey,
        shiftKey: yT.shiftKey,
        metaKey: yT.metaKey
      } = dT);
      let rT = new KeyboardEvent("keydown", yT);
      rT.synthetic = !0, TT.dispatchEvent(rT);
      let xT = new KeyboardEvent("keyup", yT);
      return xT.synthetic = !0, TT.dispatchEvent(xT), rT.defaultPrevented || xT.defaultPrevented
    }

    function rw(TT) {
      return TT instanceof Window ? TT.pageYOffset > Math.max(0, TT.document.documentElement.scrollHeight - TT.innerHeight - 4) : TT.scrollTop > Math.max(1, TT.scrollHeight - TT.clientHeight - 4)
    }

    function xw(TT, wT) {
      for (let NT = TT, dT = wT;;) {
        if (3 == NT.nodeType && dT > 0) return {
          node: NT,
          offset: dT
        };
        if (1 == NT.nodeType && dT > 0) {
          if ("false" == NT.contentEditable) return null;
          NT = NT.childNodes[dT - 1], dT = CT(NT)
        } else {
          if (!NT.parentNode || JT(NT)) return null;
          dT = vT(NT), NT = NT.parentNode
        }
      }
    }

    function Yw(TT, wT) {
      for (let NT = TT, dT = wT;;) {
        if (3 == NT.nodeType && dT < NT.nodeValue.length) return {
          node: NT,
          offset: dT
        };
        if (1 == NT.nodeType && dT < NT.childNodes.length) {
          if ("false" == NT.contentEditable) return null;
          NT = NT.childNodes[dT], dT = 0
        } else {
          if (!NT.parentNode || JT(NT)) return null;
          dT = vT(NT) + 1, NT = NT.parentNode
        }
      }
    }
    kT.safari && kT.safari_version >= 26 && (ww = !1);
    class Gw {
      constructor(TT, wT) {
        let NT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = TT, this.offset = wT, this.precise = NT
      }
      static before(TT, wT) {
        return new Gw(TT.parentNode, vT(TT), wT)
      }
      static after(TT, wT) {
        return new Gw(TT.parentNode, vT(TT) + 1, wT)
      }
    }
    var ow = function(TT) {
      return TT[TT.LTR = 0] = "LTR", TT[TT.RTL = 1] = "RTL", TT
    }(ow || (ow = {}));
    const Vw = ow.LTR,
      hw = ow.RTL;

    function mw(TT) {
      let wT = [];
      for (let NT = 0; NT < TT.length; NT++) wT.push(1 << +TT[NT]);
      return wT
    }
    const Ww = mw("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      Bw = mw("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      Fw = Object.create(null),
      Rw = [];
    for (let cx of ["()", "[]", "{}"]) {
      let TT = cx.charCodeAt(0),
        wT = cx.charCodeAt(1);
      Fw[TT] = wT, Fw[wT] = -TT
    }

    function Sw(TT) {
      return TT <= 247 ? Ww[TT] : 1424 <= TT && TT <= 1524 ? 2 : 1536 <= TT && TT <= 1785 ? Bw[TT - 1536] : 1774 <= TT && TT <= 2220 ? 4 : 8192 <= TT && TT <= 8204 ? 256 : 64336 <= TT && TT <= 65023 ? 4 : 1
    }
    const Aw = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class Dw {
      get dir() {
        return this.level % 2 ? hw : Vw
      }
      constructor(TT, wT, NT) {
        this.from = TT, this.to = wT, this.level = NT
      }
      side(TT, wT) {
        return this.dir == wT == TT ? this.to : this.from
      }
      forward(TT, wT) {
        return TT == (this.dir == wT)
      }
      static find(TT, wT, NT, dT) {
        let yT = -1;
        for (let rT = 0; rT < TT.length; rT++) {
          let xT = TT[rT];
          if (xT.from <= wT && xT.to >= wT) {
            if (xT.level == NT) return rT;
            (yT < 0 || (0 != dT ? dT < 0 ? xT.from < wT : xT.to > wT : TT[yT].level > xT.level)) && (yT = rT)
          }
        }
        if (yT < 0) throw new RangeError("Index out of range");
        return yT
      }
    }

    function Mw(TT, wT) {
      if (TT.length != wT.length) return !1;
      for (let NT = 0; NT < TT.length; NT++) {
        let dT = TT[NT],
          yT = wT[NT];
        if (dT.from != yT.from || dT.to != yT.to || dT.direction != yT.direction || !Mw(dT.inner, yT.inner)) return !1
      }
      return !0
    }
    const uw = [];

    function fw(TT, wT, NT, dT, yT, rT, xT) {
      let YT = dT % 2 ? 2 : 1;
      if (dT % 2 == yT % 2)
        for (let GT = wT, oT = 0; GT < NT;) {
          let wT = !0,
            VT = !1;
          if (oT == rT.length || GT < rT[oT].from) {
            let TT = uw[GT];
            TT != YT && (wT = !1, VT = 16 == TT)
          }
          let hT = wT || 1 != YT ? null : [],
            mT = wT ? dT : dT + 1,
            WT = GT;
          TT: for (;;)
            if (oT < rT.length && WT == rT[oT].from) {
              if (VT) break TT;
              let BT = rT[oT];
              if (!wT)
                for (let TT = BT.to, wT = oT + 1;;) {
                  if (TT == NT) break TT;
                  if (!(wT < rT.length && rT[wT].from == TT)) {
                    if (uw[TT] == YT) break TT;
                    break
                  }
                  TT = rT[wT++].to
                }
              if (oT++, hT) hT.push(BT);
              else {
                BT.from > GT && xT.push(new Dw(GT, BT.from, mT)), kw(TT, BT.direction == Vw != !(mT % 2) ? dT + 1 : dT, yT, BT.inner, BT.from, BT.to, xT), GT = BT.to
              }
              WT = BT.to
            } else {
              if (WT == NT || (wT ? uw[WT] != YT : uw[WT] == YT)) break;
              WT++
            } hT ? fw(TT, GT, WT, dT + 1, yT, hT, xT) : GT < WT && xT.push(new Dw(GT, WT, mT)), GT = WT
        } else
          for (let GT = NT, oT = rT.length; GT > wT;) {
            let NT = !0,
              VT = !1;
            if (!oT || GT > rT[oT - 1].to) {
              let TT = uw[GT - 1];
              TT != YT && (NT = !1, VT = 16 == TT)
            }
            let hT = NT || 1 != YT ? null : [],
              mT = NT ? dT : dT + 1,
              WT = GT;
            TT: for (;;)
              if (oT && WT == rT[oT - 1].to) {
                if (VT) break TT;
                let BT = rT[--oT];
                if (!NT)
                  for (let TT = BT.from, NT = oT;;) {
                    if (TT == wT) break TT;
                    if (!NT || rT[NT - 1].to != TT) {
                      if (uw[TT - 1] == YT) break TT;
                      break
                    }
                    TT = rT[--NT].from
                  }
                if (hT) hT.push(BT);
                else {
                  BT.to < GT && xT.push(new Dw(BT.to, GT, mT)), kw(TT, BT.direction == Vw != !(mT % 2) ? dT + 1 : dT, yT, BT.inner, BT.from, BT.to, xT), GT = BT.from
                }
                WT = BT.from
              } else {
                if (WT == wT || (NT ? uw[WT - 1] != YT : uw[WT - 1] == YT)) break;
                WT--
              } hT ? fw(TT, WT, GT, dT + 1, yT, hT, xT) : WT < GT && xT.push(new Dw(WT, GT, mT)), GT = WT
          }
    }

    function kw(TT, wT, NT, dT, yT, rT, xT) {
      let YT = wT % 2 ? 2 : 1;
      ! function(TT, wT, NT, dT, yT) {
        for (let rT = 0; rT <= dT.length; rT++) {
          let xT = rT ? dT[rT - 1].to : wT,
            YT = rT < dT.length ? dT[rT].from : NT,
            GT = rT ? 256 : yT;
          for (let wT = xT, NT = GT, dT = GT; wT < YT; wT++) {
            let yT = Sw(TT.charCodeAt(wT));
            512 == yT ? yT = NT : 8 == yT && 4 == dT && (yT = 16), uw[wT] = 4 == yT ? 2 : yT, 7 & yT && (dT = yT), NT = yT
          }
          for (let TT = xT, wT = GT, dT = GT; TT < YT; TT++) {
            let yT = uw[TT];
            if (128 == yT) TT < YT - 1 && wT == uw[TT + 1] && 24 & wT ? yT = uw[TT] = wT : uw[TT] = 256;
            else if (64 == yT) {
              let yT = TT + 1;
              for (; yT < YT && 64 == uw[yT];) yT++;
              let rT = TT && 8 == wT || yT < NT && 8 == uw[yT] ? 1 == dT ? 1 : 8 : 256;
              for (let wT = TT; wT < yT; wT++) uw[wT] = rT;
              TT = yT - 1
            } else 8 == yT && 1 == dT && (uw[TT] = 1);
            wT = yT, 7 & yT && (dT = yT)
          }
        }
      }(TT, yT, rT, dT, YT),
      function(TT, wT, NT, dT, yT) {
        let rT = 1 == yT ? 2 : 1;
        for (let xT = 0, YT = 0, GT = 0; xT <= dT.length; xT++) {
          let oT = xT ? dT[xT - 1].to : wT,
            VT = xT < dT.length ? dT[xT].from : NT;
          for (let wT, NT, dT, xT = oT; xT < VT; xT++)
            if (NT = Fw[wT = TT.charCodeAt(xT)])
              if (NT < 0) {
                for (let TT = YT - 3; TT >= 0; TT -= 3)
                  if (Rw[TT + 1] == -NT) {
                    let wT = Rw[TT + 2],
                      NT = 2 & wT ? yT : 4 & wT ? 1 & wT ? rT : yT : 0;
                    NT && (uw[xT] = uw[Rw[TT]] = NT), YT = TT;
                    break
                  }
              } else {
                if (189 == Rw.length) break;
                Rw[YT++] = xT, Rw[YT++] = wT, Rw[YT++] = GT
              }
          else if (2 == (dT = uw[xT]) || 1 == dT) {
            let TT = dT == yT;
            GT = TT ? 0 : 1;
            for (let wT = YT - 3; wT >= 0; wT -= 3) {
              let NT = Rw[wT + 2];
              if (2 & NT) break;
              if (TT) Rw[wT + 2] |= 2;
              else {
                if (4 & NT) break;
                Rw[wT + 2] |= 4
              }
            }
          }
        }
      }(TT, yT, rT, dT, YT),
      function(TT, wT, NT, dT) {
        for (let yT = 0, rT = dT; yT <= NT.length; yT++) {
          let xT = yT ? NT[yT - 1].to : TT,
            YT = yT < NT.length ? NT[yT].from : wT;
          for (let GT = xT; GT < YT;) {
            let xT = uw[GT];
            if (256 == xT) {
              let xT = GT + 1;
              for (;;)
                if (xT == YT) {
                  if (yT == NT.length) break;
                  xT = NT[yT++].to, YT = yT < NT.length ? NT[yT].from : wT
                } else {
                  if (256 != uw[xT]) break;
                  xT++
                } let oT = 1 == rT,
                VT = oT == (1 == (xT < wT ? uw[xT] : dT)) ? oT ? 1 : 2 : dT;
              for (let wT = xT, dT = yT, rT = dT ? NT[dT - 1].to : TT; wT > GT;) wT == rT && (wT = NT[--dT].from, rT = dT ? NT[dT - 1].to : TT), uw[--wT] = VT;
              GT = xT
            } else rT = xT, GT++
          }
        }
      }(yT, rT, dT, YT), fw(TT, yT, rT, wT, NT, dT, xT)
    }

    function Xw(TT, wT, NT) {
      if (!TT) return [new Dw(0, 0, wT == hw ? 1 : 0)];
      if (wT == Vw && !NT.length && !Aw.test(TT)) return Uw(TT.length);
      if (NT.length)
        for (; TT.length > uw.length;) uw[uw.length] = 256;
      let dT = [],
        yT = wT == Vw ? 0 : 1;
      return kw(TT, yT, yT, NT, 0, TT.length, dT), dT
    }

    function Uw(TT) {
      return [new Dw(0, TT, 0)]
    }
    let lw = "";

    function bw(TT, wT, NT, yT, rT) {
      var xT;
      let YT = yT.head - TT.from,
        GT = Dw.find(wT, YT, null !== (xT = yT.bidiLevel) && void 0 !== xT ? xT : -1, yT.assoc),
        oT = wT[GT],
        VT = oT.side(rT, NT);
      if (YT == VT) {
        let TT = GT += rT ? 1 : -1;
        if (TT < 0 || TT >= wT.length) return null;
        oT = wT[GT = TT], YT = oT.side(!rT, NT), VT = oT.side(rT, NT)
      }
      let hT = (0, dT.W)(TT.text, YT, oT.forward(rT, NT));
      (hT < oT.from || hT > oT.to) && (hT = VT), lw = TT.text.slice(Math.min(YT, hT), Math.max(YT, hT));
      let mT = GT == (rT ? wT.length - 1 : 0) ? null : wT[GT + (rT ? 1 : -1)];
      return mT && hT == VT && mT.level + (rT ? 0 : 1) < oT.level ? dT.g.cursor(mT.side(!rT, NT) + TT.from, mT.forward(rT, NT) ? 1 : -1, mT.level) : dT.g.cursor(hT + TT.from, oT.forward(rT, NT) ? -1 : 1, oT.level)
    }

    function gw(TT, wT, NT) {
      for (let dT = wT; dT < NT; dT++) {
        let wT = Sw(TT.charCodeAt(dT));
        if (1 == wT) return Vw;
        if (2 == wT || 4 == wT) return hw
      }
      return Vw
    }
    const ew = dT.l.define(),
      Lw = dT.l.define(),
      Ew = dT.l.define(),
      iw = dT.l.define(),
      Kw = dT.l.define(),
      jw = dT.l.define(),
      Pw = dT.l.define(),
      qw = dT.l.define(),
      zw = dT.l.define(),
      sw = dT.l.define({
        combine: TT => TT.some((TT => TT))
      }),
      aw = dT.l.define({
        combine: TT => TT.some((TT => TT))
      }),
      pw = dT.l.define();
    class nw {
      constructor(TT, wT, NT, dT, yT) {
        let rT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = TT, this.y = wT, this.x = NT, this.yMargin = dT, this.xMargin = yT, this.isSnapshot = rT
      }
      map(TT) {
        return TT.empty ? this : new nw(this.range.map(TT), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(TT) {
        return this.range.to <= TT.doc.length ? this : new nw(dT.g.cursor(TT.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const vw = dT.B.define({
        map: (TT, wT) => TT.map(wT)
      }),
      Jw = dT.B.define();

    function Ow(TT, wT, NT) {
      let dT = TT.facet(iw);
      dT.length ? dT[0](wT) : window.onerror && window.onerror(String(wT), NT, void 0, void 0, wT) || (NT ? console.error(NT + ":", wT) : console.error(wT))
    }
    const Cw = dT.l.define({
      combine: TT => !TT.length || TT[0]
    });
    let Zw = 0;
    const Iw = dT.l.define({
      combine: TT => TT.filter(((wT, NT) => {
        for (let dT = 0; dT < NT; dT++)
          if (TT[dT].plugin == wT.plugin) return !1;
        return !0
      }))
    });
    class tw {
      constructor(TT, wT, NT, dT, yT) {
        this.id = TT, this.create = wT, this.domEventHandlers = NT, this.domEventObservers = dT, this.baseExtensions = yT(this), this.extension = this.baseExtensions.concat(Iw.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(TT) {
        return this.baseExtensions.concat(Iw.of({
          plugin: this,
          arg: TT
        }))
      }
      static define(TT, wT) {
        const {
          eventHandlers: NT,
          eventObservers: dT,
          provide: yT,
          sd: rT
        } = wT || {};
        return new tw(Zw++, TT, NT, dT, (TT => {
          let wT = [];
          return rT && wT.push(wN.of((wT => {
            let NT = wT.plugin(TT);
            return NT ? rT(NT) : ET.none
          }))), yT && wT.push(yT(TT)), wT
        }))
      }
      static fromClass(TT, wT) {
        return tw.define(((wT, NT) => new TT(wT, NT)), wT)
      }
    }
    class Qw {
      constructor(TT) {
        this.spec = TT, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(TT) {
        if (this.value) {
          if (this.mustUpdate) {
            let TT = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(TT)
            } catch (wT) {
              if (Ow(TT.state, wT, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (NT) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(TT, this.spec.arg)
        } catch (wT) {
          Ow(TT.state, wT, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(TT) {
        var wT;
        if (null === (wT = this.value) || void 0 === wT ? void 0 : wT.destroy) try {
          this.value.destroy()
        } catch (NT) {
          Ow(TT.state, NT, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const Hw = dT.l.define(),
      TN = dT.l.define(),
      wN = dT.l.define(),
      NN = dT.l.define(),
      dN = dT.l.define(),
      yN = dT.l.define(),
      rN = dT.l.define();

    function xN(TT, wT) {
      let NT = TT.state.facet(rN);
      if (!NT.length) return NT;
      let yT = NT.map((wT => wT instanceof Function ? wT(TT) : wT)),
        rT = [];
      return dT.y.spans(yT, wT.from, wT.to, {
        point() {},
        span(TT, NT, dT, yT) {
          let xT = TT - wT.from,
            YT = NT - wT.from,
            GT = rT;
          for (let rT = dT.length - 1; rT >= 0; rT--, yT--) {
            let TT, NT = dT[rT].spec.bidiIsolate;
            if (null == NT && (NT = gw(wT.text, xT, YT)), yT > 0 && GT.length && (TT = GT[GT.length - 1]).to == xT && TT.direction == NT) TT.to = YT, GT = TT.inner;
            else {
              let TT = {
                from: xT,
                to: YT,
                direction: NT,
                inner: []
              };
              GT.push(TT), GT = TT.inner
            }
          }
        }
      }), rT
    }
    const YN = dT.l.define();

    function GN(TT) {
      let wT = 0,
        NT = 0,
        dT = 0,
        yT = 0;
      for (let rT of TT.state.facet(YN)) {
        let xT = rT(TT);
        xT && (null != xT.left && (wT = Math.max(wT, xT.left)), null != xT.right && (NT = Math.max(NT, xT.right)), null != xT.top && (dT = Math.max(dT, xT.top)), null != xT.bottom && (yT = Math.max(yT, xT.bottom)))
      }
      return {
        left: wT,
        right: NT,
        top: dT,
        bottom: yT
      }
    }
    const oN = dT.l.define();
    class VN {
      constructor(TT, wT, NT, dT) {
        this.fromA = TT, this.toA = wT, this.fromB = NT, this.toB = dT
      }
      join(TT) {
        return new VN(Math.min(this.fromA, TT.fromA), Math.max(this.toA, TT.toA), Math.min(this.fromB, TT.fromB), Math.max(this.toB, TT.toB))
      }
      addToSet(TT) {
        let wT = TT.length,
          NT = this;
        for (; wT > 0; wT--) {
          let dT = TT[wT - 1];
          if (!(dT.fromA > NT.toA)) {
            if (dT.toA < NT.fromA) break;
            NT = NT.join(dT), TT.splice(wT - 1, 1)
          }
        }
        return TT.splice(wT, 0, NT), TT
      }
      static extendWithRanges(TT, wT) {
        if (0 == wT.length) return TT;
        let NT = [];
        for (let dT = 0, yT = 0, rT = 0;;) {
          let xT = dT < TT.length ? TT[dT].fromB : 1e9,
            YT = yT < wT.length ? wT[yT] : 1e9,
            GT = Math.min(xT, YT);
          if (1e9 == GT) break;
          let oT = GT + rT,
            VT = GT,
            hT = oT;
          for (;;)
            if (yT < wT.length && wT[yT] <= VT) {
              let NT = wT[yT + 1];
              yT += 2, VT = Math.max(VT, NT);
              for (let wT = dT; wT < TT.length && TT[wT].fromB <= VT; wT++) rT = TT[wT].toA - TT[wT].toB;
              hT = Math.max(hT, NT + rT)
            } else {
              if (!(dT < TT.length && TT[dT].fromB <= VT)) break;
              {
                let wT = TT[dT++];
                VT = Math.max(VT, wT.toB), hT = Math.max(hT, wT.toA), rT = wT.toA - wT.toB
              }
            } NT.push(new VN(oT, hT, GT, VT))
        }
        return NT
      }
    }
    class hN {
      constructor(TT, wT, NT) {
        this.view = TT, this.state = wT, this.transactions = NT, this.flags = 0, this.startState = TT.state, this.changes = dT.ChangeSet.empty(this.startState.doc.length);
        for (let dT of NT) this.changes = this.changes.compose(dT.changes);
        let yT = [];
        this.changes.iterChangedRanges(((TT, wT, NT, dT) => yT.push(new VN(TT, wT, NT, dT)))), this.changedRanges = yT
      }
      static create(TT, wT, NT) {
        return new hN(TT, wT, NT)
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
        return this.transactions.some((TT => TT.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const mN = [];
    class WN {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = TT, this.length = wT, this.flags = NT, this.parent = null, TT.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return mN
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
      sync(TT) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let TT = this.domAttrs;
          TT && function(TT, wT) {
            for (let NT = TT.attributes.length - 1; NT >= 0; NT--) {
              let dT = TT.attributes[NT].name;
              null == wT[dT] && TT.removeAttribute(dT)
            }
            for (let NT in wT) {
              let dT = wT[NT];
              "style" == NT ? TT.style.cssText = dT : TT.getAttribute(NT) != dT && TT.setAttribute(NT, dT)
            }
          }(this.dom, TT)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(TT) {
        this.dom = TT, TT.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let NT of this.children) {
          if (NT == TT) return wT;
          wT += NT.length + NT.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(TT) {
        return this.posBefore(TT) + TT.length
      }
      covers(TT) {
        return !0
      }
      coordsIn(TT, wT) {
        return null
      }
      domPosFor(TT, wT) {
        let NT = vT(this.dom),
          dT = this.length ? TT > 0 : wT > 0;
        return new Gw(this.parent.dom, NT + (dT ? 1 : 0), 0 == TT || TT == this.length)
      }
      markDirty(TT) {
        this.flags &= -3, TT && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let TT = this; TT; TT = TT.parent)
          if (TT instanceof RN) return TT;
        return null
      }
      static get(TT) {
        return TT.cmTile
      }
    }
    class BN extends WN {
      constructor(TT) {
        super(TT, 0), this._children = []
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
      append(TT) {
        this.children.push(TT), TT.parent = this
      }
      sync(TT) {
        if (2 & this.flags) return;
        super.sync(TT);
        let wT, NT = this.dom,
          dT = null,
          yT = (null === TT || void 0 === TT ? void 0 : TT.node) == NT ? TT : null,
          rT = 0;
        for (let xT of this.children) {
          if (xT.sync(TT), rT += xT.length + xT.breakAfter, wT = dT ? dT.nextSibling : NT.firstChild, yT && wT != xT.dom && (yT.written = !0), xT.dom.parentNode == NT)
            for (; wT && wT != xT.dom;) wT = FN(wT);
          else NT.insertBefore(xT.dom, wT);
          dT = xT.dom
        }
        for (wT = dT ? dT.nextSibling : NT.firstChild, yT && wT && (yT.written = !0); wT;) wT = FN(wT);
        this.length = rT
      }
    }

    function FN(TT) {
      let wT = TT.nextSibling;
      return TT.parentNode.removeChild(TT), wT
    }
    class RN extends BN {
      constructor(TT, wT) {
        super(wT), this.view = TT
      }
      owns(TT) {
        for (; TT; TT = TT.parent)
          if (TT == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(TT) {
        for (;;) {
          if (!TT) return null;
          let wT = WN.get(TT);
          if (wT && this.owns(wT)) return wT;
          TT = TT.parentNode
        }
      }
      blockTiles(TT) {
        for (let wT = [], NT = this, dT = 0, yT = 0;;)
          if (dT == NT.children.length) {
            if (!wT.length) return;
            NT = NT.parent, NT.breakAfter && yT++, dT = wT.pop()
          } else {
            let rT = NT.children[dT++];
            if (rT instanceof SN) wT.push(dT), NT = rT, dT = 0;
            else {
              let wT = yT + rT.length,
                NT = TT(rT, yT);
              if (void 0 !== NT) return NT;
              yT = wT + rT.breakAfter
            }
          }
      }
      resolveBlock(TT, wT) {
        let NT, dT, yT = -1,
          rT = -1;
        if (this.blockTiles(((xT, YT) => {
            let GT = YT + xT.length;
            if (TT >= YT && TT <= GT) {
              if (xT.isWidget() && wT >= -1 && wT <= 1) {
                if (32 & xT.flags) return !0;
                16 & xT.flags && (NT = void 0)
              }(YT < TT || TT == GT && (wT < -1 ? xT.length : xT.covers(1))) && (!NT || !xT.isWidget() && NT.isWidget()) && (NT = xT, yT = TT - YT), (GT > TT || TT == YT && (wT > 1 ? xT.length : xT.covers(-1))) && (!dT || !xT.isWidget() && dT.isWidget()) && (dT = xT, rT = TT - YT)
            }
          })), !NT && !dT) throw new Error("No tile at position " + TT);
        return NT && wT < 0 || !dT ? {
          tile: NT,
          offset: yT
        } : {
          tile: dT,
          offset: rT
        }
      }
    }
    class SN extends BN {
      constructor(TT, wT) {
        super(TT), this.wrapper = wT
      }
      isBlock() {
        return !0
      }
      covers(TT) {
        return !!this.children.length && (TT < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (TT, wT) {
        let NT = new SN(wT || document.createElement(TT.tagName), TT);
        return wT || (NT.flags |= 4), NT
      }
    }
    class AN extends BN {
      constructor(TT, wT) {
        super(TT), this.attrs = wT
      }
      isLine() {
        return !0
      }
      static start(TT, wT, NT) {
        let dT = new AN(wT || document.createElement("div"), TT);
        return wT && NT || (dT.flags |= 4), dT
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(TT, wT, NT) {
        let dT = null,
          yT = -1,
          rT = null,
          xT = -1;
        ! function TT(YT, GT) {
          for (let oT = 0, VT = 0; oT < YT.children.length && VT <= GT; oT++) {
            let hT = YT.children[oT],
              mT = VT + hT.length;
            mT >= GT && (hT.isComposite() ? TT(hT, GT - VT) : (!rT || rT.isHidden && (wT > 0 || NT && DN(rT, hT))) && (mT > GT || 32 & hT.flags) ? (rT = hT, xT = GT - VT) : (VT < GT || 16 & hT.flags && !hT.isHidden) && (dT = hT, yT = GT - VT)), VT = mT
          }
        }(this, TT);
        let YT = (wT < 0 ? dT : rT) || dT || rT;
        return YT ? {
          tile: YT,
          offset: YT == dT ? yT : xT
        } : null
      }
      coordsIn(TT, wT) {
        let NT = this.resolveInline(TT, wT, !0);
        return NT ? NT.tile.coordsIn(Math.max(0, NT.offset), wT) : function(TT) {
          let wT = TT.dom.lastChild;
          if (!wT) return TT.dom.getBoundingClientRect();
          let NT = pT(wT);
          return NT[NT.length - 1] || null
        }(this)
      }
      domIn(TT, wT) {
        let NT = this.resolveInline(TT, wT);
        if (NT) {
          let {
            tile: TT,
            offset: dT
          } = NT;
          if (this.dom.contains(TT.dom)) return TT.isText() ? new Gw(TT.dom, Math.min(TT.dom.nodeValue.length, dT)) : TT.domPosFor(dT, 16 & TT.flags ? 1 : 32 & TT.flags ? -1 : wT);
          let yT = NT.tile.parent,
            rT = !1;
          for (let wT of yT.children) {
            if (rT) return new Gw(wT.dom, 0);
            wT == NT.tile && (rT = !0)
          }
        }
        return new Gw(this.dom, 0)
      }
    }

    function DN(TT, wT) {
      let NT = TT.coordsIn(0, 1),
        dT = wT.coordsIn(0, 1);
      return NT && dT && dT.top < NT.bottom
    }
    class MN extends BN {
      constructor(TT, wT) {
        super(TT), this.mark = wT
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (TT, wT) {
        let NT = new MN(wT || document.createElement(TT.tagName), TT);
        return wT || (NT.flags |= 4), NT
      }
    }
    class uN extends WN {
      constructor(TT, wT) {
        super(TT, wT.length), this.text = wT
      }
      sync(TT) {
        2 & this.flags || (super.sync(TT), this.dom.nodeValue != this.text && (TT && TT.node == this.dom && (TT.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(TT, wT) {
        let NT = this.dom.nodeValue.length;
        TT > NT && (TT = NT);
        let dT = TT,
          yT = TT,
          rT = 0;
        0 == TT && wT < 0 || TT == NT && wT >= 0 ? kT.chrome || kT.gecko || (TT ? (dT--, rT = 1) : yT < NT && (yT++, rT = -1)) : wT < 0 ? dT-- : yT < NT && yT++;
        let xT = dw(this.dom, dT, yT).getClientRects();
        if (!xT.length) return null;
        let YT = xT[(rT ? rT < 0 : wT >= 0) ? 0 : xT.length - 1];
        return kT.safari && !rT && 0 == YT.width && (YT = Array.prototype.find.call(xT, (TT => TT.width)) || YT), rT ? ZT(YT, rT < 0) : YT || null
      }
      static of (TT, wT) {
        let NT = new uN(wT || document.createTextNode(TT), TT);
        return wT || (NT.flags |= 2), NT
      }
    }
    class fN extends WN {
      constructor(TT, wT, NT, dT) {
        super(TT, wT, dT), this.widget = NT
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(TT) {
        return !(48 & this.flags) && (this.flags & (TT < 0 ? 64 : 128)) > 0
      }
      coordsIn(TT, wT) {
        return this.coordsInWidget(TT, wT, !1)
      }
      coordsInWidget(TT, wT, NT) {
        let dT = this.widget.coordsAt(this.dom, TT, wT);
        if (dT) return dT;
        if (NT) return ZT(this.dom.getBoundingClientRect(), this.length ? 0 == TT : wT <= 0);
        {
          let wT = this.dom.getClientRects(),
            NT = null;
          if (!wT.length) return null;
          let dT = !!(16 & this.flags) || !(32 & this.flags) && TT > 0;
          for (let yT = dT ? wT.length - 1 : 0; NT = wT[yT], !(TT > 0 ? 0 == yT : yT == wT.length - 1 || NT.top < NT.bottom); yT += dT ? -1 : 1);
          return ZT(NT, !dT)
        }
      }
      get overrideDOMText() {
        if (!this.length) return dT.I.empty;
        let {
          root: TT
        } = this;
        if (!TT) return dT.I.empty;
        let wT = this.posAtStart;
        return TT.view.state.doc.slice(wT, wT + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (TT, wT, NT, dT, yT) {
        return yT || (yT = TT.toDOM(wT), TT.editable || (yT.contentEditable = "false")), new fN(yT, NT, TT, dT)
      }
    }
    class kN extends WN {
      constructor(TT) {
        let wT = document.createElement("img");
        wT.className = "cm-widgetBuffer", wT.setAttribute("aria-hidden", "true"), super(wT, 0, TT)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return dT.I.empty
      }
      coordsIn(TT) {
        return this.dom.getBoundingClientRect()
      }
    }
    class XN {
      constructor(TT) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = TT
      }
      advance(TT, wT, NT) {
        let {
          tile: dT,
          index: yT,
          beforeBreak: rT,
          parents: xT
        } = this;
        for (; TT || wT > 0;)
          if (dT.isComposite())
            if (rT) {
              if (!TT) break;
              NT && NT.break(), TT--, rT = !1
            } else if (yT == dT.children.length) {
          if (!TT && !xT.length) break;
          NT && NT.leave(dT), rT = !!dT.breakAfter, ({
            tile: dT,
            index: yT
          } = xT.pop()), yT++
        } else {
          let YT = dT.children[yT],
            GT = YT.breakAfter;
          !(wT > 0 ? YT.length <= TT : YT.length < TT) || NT && !1 === NT.skip(YT, 0, YT.length) && YT.isComposite ? (xT.push({
            tile: dT,
            index: yT
          }), dT = YT, yT = 0, NT && YT.isComposite() && NT.enter(YT)) : (rT = !!GT, yT++, TT -= YT.length)
        } else if (yT == dT.length) rT = !!dT.breakAfter, ({
          tile: dT,
          index: yT
        } = xT.pop()), yT++;
        else {
          if (!TT) break;
          {
            let wT = Math.min(TT, dT.length - yT);
            NT && NT.skip(dT, yT, yT + wT), TT -= wT, yT += wT
          }
        }
        return this.tile = dT, this.index = yT, this.beforeBreak = rT, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class UN {
      constructor(TT, wT, NT, dT) {
        this.from = TT, this.to = wT, this.wrapper = NT, this.rank = dT
      }
    }
    class lN {
      constructor(TT, wT, NT) {
        this.cache = TT, this.root = wT, this.blockWrappers = NT, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(TT, wT, NT, dT) {
        var yT;
        this.flushBuffer();
        let rT = this.ensureMarks(wT, NT),
          xT = rT.lastChild;
        if (xT && xT.isText() && !(8 & xT.flags) && xT.length + TT.length < 512) {
          this.cache.reused.set(xT, 2), (rT.children[rT.children.length - 1] = new uN(xT.dom, xT.text + TT)).parent = rT
        } else rT.append(dT || uN.of(TT, null === (yT = this.cache.find(uN)) || void 0 === yT ? void 0 : yT.dom));
        this.pos += TT.length, this.afterWidget = null
      }
      addComposition(TT, wT) {
        let NT = this.curLine;
        NT.dom != wT.line.dom && (NT.setDOM(this.cache.reused.has(wT.line) ? cN(wT.line.dom) : wT.line.dom), this.cache.reused.set(wT.line, 2));
        let dT = NT;
        for (let xT = wT.marks.length - 1; xT >= 0; xT--) {
          let TT = wT.marks[xT],
            NT = dT.lastChild;
          if (NT instanceof MN && NT.mark.eq(TT.mark)) NT.dom != TT.dom && NT.setDOM(cN(TT.dom)), dT = NT;
          else {
            if (this.cache.reused.get(TT)) {
              let wT = WN.get(TT.dom);
              wT && wT.setDOM(cN(TT.dom))
            }
            let wT = MN.of(TT.mark, TT.dom);
            dT.append(wT), dT = wT
          }
          this.cache.reused.set(TT, 2)
        }
        let yT = WN.get(TT.text);
        yT && this.cache.reused.set(yT, 2);
        let rT = new uN(TT.text, TT.text.nodeValue);
        rT.flags |= 8, dT.append(rT)
      }
      addInlineWidget(TT, wT, NT) {
        let dT = this.afterWidget && 48 & TT.flags && (48 & this.afterWidget.flags) == (48 & TT.flags);
        dT || this.flushBuffer();
        let yT = this.ensureMarks(wT, NT);
        dT || 16 & TT.flags || yT.append(this.getBuffer(1)), yT.append(TT), this.pos += TT.length, this.afterWidget = TT
      }
      addMark(TT, wT, NT) {
        this.flushBuffer(), this.ensureMarks(wT, NT).append(TT), this.pos += TT.length, this.afterWidget = null
      }
      addBlockWidget(TT) {
        this.getBlockPos().append(TT), this.pos += TT.length, this.lastBlock = TT, this.endLine()
      }
      continueWidget(TT) {
        (this.afterWidget || this.lastBlock).length += TT, this.pos += TT
      }
      addLineStart(TT, wT) {
        var NT;
        TT || (TT = iN);
        let dT = AN.start(TT, wT || (null === (NT = this.cache.find(AN)) || void 0 === NT ? void 0 : NT.dom), !!wT);
        this.getBlockPos().append(this.lastBlock = this.curLine = dT)
      }
      addLine(TT) {
        this.getBlockPos().append(TT), this.pos += TT.length, this.lastBlock = TT, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(TT) {
        this.blockPosCovered() || this.addLineStart(TT)
      }
      ensureLine(TT) {
        this.curLine || this.addLineStart(TT)
      }
      ensureMarks(TT, wT) {
        var NT;
        let dT = this.curLine;
        for (let yT = TT.length - 1; yT >= 0; yT--) {
          let rT, xT = TT[yT];
          if (wT > 0 && (rT = dT.lastChild) && rT instanceof MN && rT.mark.eq(xT)) dT = rT, wT--;
          else {
            let TT = MN.of(xT, null === (NT = this.cache.find(MN, (TT => TT.mark.eq(xT)))) || void 0 === NT ? void 0 : NT.dom);
            dT.append(TT), dT = TT, wT = 0
          }
        }
        return dT
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let TT = this.curLine.lastChild;
          TT && EN(this.curLine, !1) && ("BR" == TT.dom.nodeName || !TT.isWidget() || kT.ios && EN(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(jN, 0, 32) || new fN(jN.toDOM(), 0, jN, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let TT = this.wrappers.length - 1; TT >= 0; TT--) this.wrappers[TT].to < this.pos && this.wrappers.splice(TT, 1);
        for (let TT = this.blockWrappers; TT.value && TT.from <= this.pos; TT.next())
          if (TT.to >= this.pos) {
            let wT = new UN(TT.from, TT.to, TT.value, TT.rank),
              NT = this.wrappers.length;
            for (; NT > 0 && (this.wrappers[NT - 1].rank - wT.rank || this.wrappers[NT - 1].to - wT.to) < 0;) NT--;
            this.wrappers.splice(NT, 0, wT)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var TT;
        this.updateBlockWrappers();
        let wT = this.root;
        for (let NT of this.wrappers) {
          let dT = wT.lastChild;
          if (NT.from < this.pos && dT instanceof SN && dT.wrapper.eq(NT.wrapper)) wT = dT;
          else {
            let dT = SN.of(NT.wrapper, null === (TT = this.cache.find(SN, (TT => TT.wrapper.eq(NT.wrapper)))) || void 0 === TT ? void 0 : TT.dom);
            wT.append(dT), wT = dT
          }
        }
        return wT
      }
      blockPosCovered() {
        let TT = this.lastBlock;
        return null != TT && !TT.breakAfter && (!TT.isWidget() || (160 & TT.flags) > 0)
      }
      getBuffer(TT) {
        let wT = 2 | (TT < 0 ? 16 : 32),
          NT = this.cache.find(kN, void 0, 1);
        return NT && (NT.flags = wT), NT || new kN(wT)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class bN {
      constructor(TT) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = TT.iter()
      }
      skip(TT) {
        this.textOff + TT <= this.text.length ? this.textOff += TT : (this.skipCount += TT - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(TT) {
        if (this.textOff == this.text.length) {
          let {
            value: wT,
            lineBreak: NT,
            done: dT
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, dT) throw new Error("Ran out of text content when drawing inline views");
          this.text = wT;
          let yT = this.textOff = Math.min(TT, wT.length);
          return NT ? null : wT.slice(0, yT)
        }
        let wT = Math.min(this.text.length, this.textOff + TT),
          NT = this.text.slice(this.textOff, wT);
        return this.textOff = wT, NT
      }
    }
    const gN = [fN, AN, uN, MN, kN, SN, RN];
    for (let cx = 0; cx < gN.length; cx++) gN[cx].bucket = cx;
    class eN {
      constructor(TT) {
        this.view = TT, this.buckets = gN.map((() => [])), this.index = gN.map((() => 0)), this.reused = new Map
      }
      add(TT) {
        let wT = TT.constructor.bucket,
          NT = this.buckets[wT];
        NT.length < 6 ? NT.push(TT) : NT[this.index[wT] = (this.index[wT] + 1) % 6] = TT
      }
      find(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          dT = TT.bucket,
          yT = this.buckets[dT],
          rT = this.index[dT];
        for (let xT = yT.length - 1; xT >= 0; xT--) {
          let TT = (xT + rT) % yT.length,
            YT = yT[TT];
          if ((!wT || wT(YT)) && !this.reused.has(YT)) return yT.splice(TT, 1), TT < rT && this.index[dT]--, this.reused.set(YT, NT), YT
        }
        return null
      }
      findWidget(TT, wT, NT) {
        let dT = this.buckets[0];
        if (dT.length)
          for (let yT = 0, rT = 0;; yT++) {
            if (yT == dT.length) {
              if (rT) return null;
              rT = 1, yT = 0
            }
            let xT = dT[yT];
            if (!this.reused.has(xT) && (0 == rT ? xT.widget.compare(TT) : xT.widget.constructor == TT.constructor && TT.updateDOM(xT.dom, this.view, xT.widget))) return dT.splice(yT, 1), yT < this.index[0] && this.index[0]--, xT.widget == TT && xT.length == wT && (497 & xT.flags) == NT ? (this.reused.set(xT, 1), xT) : (this.reused.set(xT, 2), new fN(xT.dom, wT, TT, -498 & xT.flags | NT))
          }
      }
      reuse(TT) {
        return this.reused.set(TT, 1), TT
      }
      maybeReuse(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(TT)) return this.reused.set(TT, wT), TT.dom
      }
      clear() {
        for (let TT = 0; TT < this.buckets.length; TT++) this.buckets[TT].length = this.index[TT] = 0
      }
    }
    class LN {
      constructor(TT, wT, NT, yT, rT) {
        this.view = TT, this.sd = yT, this.disallowBlockEffectsFor = rT, this.openWidget = !1, this.openMarks = 0, this.cache = new eN(TT), this.text = new bN(TT.state.doc), this.builder = new lN(this.cache, new RN(TT, TT.contentDOM), dT.y.iter(NT)), this.cache.reused.set(wT, 2), this.old = new XN(wT), this.reuseWalker = {
          skip: (TT, wT, NT) => {
            if (this.cache.add(TT), TT.isComposite()) return !1
          },
          enter: TT => this.cache.add(TT),
          leave: () => {},
          break: () => {}
        }
      }
      run(TT, wT) {
        let NT = wT && this.getCompositionContext(wT.text);
        for (let dT = 0, yT = 0, rT = 0;;) {
          let xT = rT < TT.length ? TT[rT++] : null,
            YT = xT ? xT.fromA : this.old.root.length;
          if (YT > dT) {
            let TT = YT - dT;
            this.preserve(TT, !rT, !xT), dT = YT, yT += TT
          }
          if (!xT) break;
          wT && xT.fromA <= wT.range.fromA && xT.toA >= wT.range.toA ? (this.forward(xT.fromA, wT.range.fromA, wT.range.fromA < wT.range.toA ? 1 : -1), this.emit(yT, wT.range.fromB), this.cache.clear(), this.builder.addComposition(wT, NT), this.text.skip(wT.range.toB - wT.range.fromB), this.forward(wT.range.fromA, xT.toA), this.emit(wT.range.toB, xT.toB)) : (this.forward(xT.fromA, xT.toA), this.emit(yT, xT.toB)), yT = xT.toB, dT = xT.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(TT, wT, NT) {
        let dT = function(TT) {
            let wT = [];
            for (let NT = TT.parents.length; NT > 1; NT--) {
              let dT = NT == TT.parents.length ? TT.tile : TT.parents[NT].tile;
              dT instanceof MN && wT.push(dT.mark)
            }
            return wT
          }(this.old),
          yT = this.openMarks;
        this.old.advance(TT, NT ? 1 : -1, {
          skip: (TT, wT, NT) => {
            if (TT.isWidget())
              if (this.openWidget) this.builder.continueWidget(NT - wT);
              else {
                let rT = NT > 0 || wT < TT.length ? fN.of(TT.widget, this.view, NT - wT, 496 & TT.flags, this.cache.maybeReuse(TT)) : this.cache.reuse(TT);
                256 & rT.flags ? (rT.flags &= -2, this.builder.addBlockWidget(rT)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(rT, dT, yT), yT = dT.length)
              }
            else if (TT.isText()) this.builder.ensureLine(null), wT || NT != TT.length || this.cache.reused.has(TT) ? (this.cache.add(TT), this.builder.addText(TT.text.slice(wT, NT), dT, yT)) : this.builder.addText(TT.text, dT, yT, this.cache.reuse(TT)), yT = dT.length;
            else if (TT.isLine()) TT.flags &= -2, this.cache.reused.set(TT, 1), this.builder.addLine(TT);
            else if (TT instanceof kN) this.cache.add(TT);
            else {
              if (!(TT instanceof MN)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(TT, dT, yT), this.cache.reused.set(TT, 1), yT = dT.length
            }
            this.openWidget = !1
          },
          enter: TT => {
            TT.isLine() ? this.builder.addLineStart(TT.attrs, this.cache.maybeReuse(TT)) : (this.cache.add(TT), TT instanceof MN && dT.unshift(TT.mark)), this.openWidget = !1
          },
          leave: TT => {
            TT.isLine() ? dT.length && (dT.length = yT = 0) : TT instanceof MN && (dT.shift(), yT = Math.min(yT, dT.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(TT)
      }
      emit(TT, wT) {
        let NT = null,
          yT = this.builder,
          rT = 0,
          xT = dT.y.spans(this.sd, TT, wT, {
            point: (TT, wT, dT, xT, YT, GT) => {
              if (dT instanceof KT) {
                if (this.disallowBlockEffectsFor[GT]) {
                  if (dT.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (wT > this.view.state.doc.lineAt(TT).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (rT = xT.length, YT > xT.length) yT.continueWidget(wT - TT);
                else {
                  let rT = dT.widget || (dT.block ? KN.block : KN.inline),
                    GT = function(TT) {
                      let wT = TT.isReplace ? (TT.startSide < 0 ? 64 : 0) | (TT.endSide > 0 ? 128 : 0) : TT.startSide > 0 ? 32 : 16;
                      TT.block && (wT |= 256);
                      return wT
                    }(dT),
                    oT = this.cache.findWidget(rT, wT - TT, GT) || fN.of(rT, this.view, wT - TT, GT);
                  dT.block ? (dT.startSide > 0 && yT.addLineStartIfNotCovered(NT), yT.addBlockWidget(oT)) : (yT.ensureLine(NT), yT.addInlineWidget(oT, xT, YT))
                }
                NT = null
              } else NT = function(TT, wT) {
                let NT = wT.spec.attributes,
                  dT = wT.spec.class;
                if (!NT && !dT) return TT;
                TT || (TT = {
                  class: "cm-line"
                });
                NT && XT(NT, TT);
                dT && (TT.class += " " + dT);
                return TT
              }(NT, dT);
              wT > TT && this.text.skip(wT - TT)
            },
            span: (TT, wT, dT, rT) => {
              for (let xT = TT; xT < wT;) {
                let YT = this.text.next(Math.min(512, wT - xT));
                null == YT ? (yT.addLineStartIfNotCovered(NT), yT.addBreak(), xT++) : (yT.ensureLine(NT), yT.addText(YT, dT, xT == TT ? rT : dT.length), xT += YT.length), NT = null
              }
            }
          });
        yT.addLineStartIfNotCovered(NT), this.openWidget = xT > rT, this.openMarks = xT
      }
      forward(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        wT - TT <= 10 ? this.old.advance(wT - TT, NT, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(wT - TT - 10, -1), this.old.advance(5, NT, this.reuseWalker))
      }
      getCompositionContext(TT) {
        let wT = [],
          NT = null;
        for (let dT = TT.parentNode;; dT = dT.parentNode) {
          let TT = WN.get(dT);
          if (dT == this.view.contentDOM) break;
          TT instanceof MN ? wT.push(TT) : (null === TT || void 0 === TT ? void 0 : TT.isLine()) ? NT = TT : TT instanceof SN || ("DIV" != dT.nodeName || NT || dT == this.view.contentDOM ? NT || wT.push(MN.of(new iT({
            tagName: dT.nodeName.toLowerCase(),
            attributes: gT(dT)
          }), dT)) : NT = new AN(dT, iN))
        }
        return {
          line: NT,
          marks: wT
        }
      }
    }

    function EN(TT, wT) {
      let NT = TT => {
        for (let dT of TT.children)
          if ((wT ? dT.isText() : dT.length) || NT(dT)) return !0;
        return !1
      };
      return NT(TT)
    }
    const iN = {
      class: "cm-line"
    };

    function cN(TT) {
      let wT = WN.get(TT);
      return wT && wT.setDOM(TT.cloneNode()), TT
    }
    class KN extends eT {
      constructor(TT) {
        super(), this.tag = TT
      }
      eq(TT) {
        return TT.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(TT) {
        return TT.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    KN.inline = new KN("span"), KN.block = new KN("div");
    const jN = new class extends eT {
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
    class PN {
      constructor(TT) {
        this.view = TT, this.sd = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = ET.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new RN(TT, TT.contentDOM), this.updateInner([new VN(0, 0, 0, TT.state.doc.length)], null)
      }
      update(TT) {
        var wT;
        let NT = TT.changedRanges;
        this.minWidth > 0 && NT.length && (NT.every((TT => {
          let {
            fromA: wT,
            toA: NT
          } = TT;
          return NT < this.minWidthFrom || wT > this.minWidthTo
        })) ? (this.minWidthFrom = TT.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = TT.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(TT);
        let yT = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (wT = this.domChanged) || void 0 === wT ? void 0 : wT.newSel) ? yT = this.domChanged.newSel.head : function(TT, wT) {
          let NT = !1;
          wT && TT.iterChangedRanges(((TT, dT) => {
            TT < wT.to && dT > wT.from && (NT = !0)
          }));
          return NT
        }(TT.changes, this.hasComposition) || TT.selectionSet || (yT = TT.state.selection.main.head));
        let rT = yT > -1 ? function(TT, wT, NT) {
          let dT = zN(TT, NT);
          if (!dT) return null;
          let {
            node: yT,
            from: rT,
            to: xT
          } = dT, YT = yT.nodeValue;
          if (/[\n\r]/.test(YT)) return null;
          if (TT.state.doc.sliceString(dT.from, dT.to) != YT) return null;
          let GT = wT.invertedDesc;
          return {
            range: new VN(GT.mapPos(rT), GT.mapPos(xT), rT, xT),
            text: yT
          }
        }(this.view, TT.changes, yT) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: wT,
            to: dT
          } = this.hasComposition;
          NT = new VN(wT, dT, TT.changes.mapPos(wT, -1), TT.changes.mapPos(dT, 1)).addToSet(NT.slice())
        }
        this.hasComposition = rT ? {
          from: rT.range.fromB,
          to: rT.range.toB
        } : null, (kT.ie || kT.chrome) && !rT && TT && TT.state.doc.lines != TT.startState.doc.lines && (this.forceSelection = !0);
        let xT = this.sd,
          YT = this.blockWrappers;
        this.updateDeco();
        let GT = function(TT, wT, NT) {
          let yT = new sN;
          return dT.y.compare(TT, wT, NT, yT), yT.changes
        }(xT, this.sd, TT.changes);
        GT.length && (NT = VN.extendWithRanges(NT, GT));
        let oT = function(TT, wT, NT) {
          let yT = new aN;
          return dT.y.compare(TT, wT, NT, yT), yT.changes
        }(YT, this.blockWrappers, TT.changes);
        return oT.length && (NT = VN.extendWithRanges(NT, oT)), rT && !NT.some((TT => TT.fromA <= rT.range.fromA && TT.toA >= rT.range.toA)) && (NT = rT.range.addToSet(NT.slice())), !(2 & this.tile.flags && 0 == NT.length) && (this.updateInner(NT, rT), TT.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(TT, wT) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: NT
        } = this.view;
        NT.ignore((() => {
          if (wT || TT.length) {
            let NT = this.tile,
              dT = new LN(this.view, NT, this.blockWrappers, this.sd, this.dynamicDecorationMap);
            wT && WN.get(wT.text) && dT.cache.reused.set(WN.get(wT.text), 2), this.tile = dT.run(TT, wT), qN(NT, dT.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let dT = kT.chrome || kT.ios ? {
            node: NT.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(dT), !dT || !dT.written && NT.selectionRange.focusNode == dT.node && this.tile.dom.contains(dT.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let dT = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let yT of this.tile.children) yT.isWidget() && yT.widget instanceof pN && dT.push(yT.dom);
        NT.updateGaps(dT)
      }
      updateEditContextFormatting(TT) {
        this.editContextFormatting = this.editContextFormatting.map(TT.changes);
        for (let wT of TT.transactions)
          for (let TT of wT.effects) TT.is(Jw) && (this.editContextFormatting = TT.value)
      }
      updateSelection() {
        let TT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: wT
        } = this.tile, NT = this.view.root.activeElement, dT = NT == wT, yT = !dT && !(this.view.state.facet(Cw) || wT.tabIndex > -1) && aT(wT, this.view.observer.selectionRange) && !(NT && wT.contains(NT));
        if (!(dT || TT || yT)) return;
        let rT = this.forceSelection;
        this.forceSelection = !1;
        let xT, YT, GT = this.view.state.selection.main;
        if (GT.empty ? YT = xT = this.inlineDOMNearPos(GT.anchor, GT.assoc || 1) : (YT = this.inlineDOMNearPos(GT.head, GT.head == GT.from ? 1 : -1), xT = this.inlineDOMNearPos(GT.anchor, GT.anchor == GT.from ? 1 : -1)), kT.gecko && GT.empty && !this.hasComposition && (1 == (oT = xT).node.nodeType && oT.node.firstChild && (0 == oT.offset || "false" == oT.node.childNodes[oT.offset - 1].contentEditable) && (oT.offset == oT.node.childNodes.length || "false" == oT.node.childNodes[oT.offset].contentEditable))) {
          let TT = document.createTextNode("");
          this.view.observer.ignore((() => xT.node.insertBefore(TT, xT.node.childNodes[xT.offset] || null))), xT = YT = new Gw(TT, 0), rT = !0
        }
        var oT;
        let VT = this.view.observer.selectionRange;
        !rT && VT.focusNode && (nT(xT.node, xT.offset, VT.anchorNode, VT.anchorOffset) && nT(YT.node, YT.offset, VT.focusNode, VT.focusOffset) || this.suppressWidgetCursorChange(VT, GT)) || (this.view.observer.ignore((() => {
          kT.android && kT.chrome && wT.contains(VT.focusNode) && function(TT, wT) {
            for (let NT = TT; NT && NT != wT; NT = NT.assignedSlot || NT.parentNode)
              if (1 == NT.nodeType && "false" == NT.contentEditable) return !0;
            return !1
          }(VT.focusNode, wT) && (wT.blur(), wT.focus({
            preventScroll: !0
          }));
          let TT = zT(this.view.root);
          if (TT)
            if (GT.empty) {
              if (kT.gecko) {
                let TT = (dT = xT.node, rT = xT.offset, 1 != dT.nodeType ? 0 : (rT && "false" == dT.childNodes[rT - 1].contentEditable ? 1 : 0) | (rT < dT.childNodes.length && "false" == dT.childNodes[rT].contentEditable ? 2 : 0));
                if (TT && 3 != TT) {
                  let wT = (1 == TT ? xw : Yw)(xT.node, xT.offset);
                  wT && (xT = new Gw(wT.node, wT.offset))
                }
              }
              TT.collapse(xT.node, xT.offset), null != GT.bidiLevel && void 0 !== TT.caretBidiLevel && (TT.caretBidiLevel = GT.bidiLevel)
            } else if (TT.extend) {
            TT.collapse(xT.node, xT.offset);
            try {
              TT.extend(YT.node, YT.offset)
            } catch (oT) {}
          } else {
            let wT = document.createRange();
            GT.anchor > GT.head && ([xT, YT] = [YT, xT]), wT.setEnd(YT.node, YT.offset), wT.setStart(xT.node, xT.offset), TT.removeAllRanges(), TT.addRange(wT)
          } else;
          var dT, rT;
          yT && this.view.root.activeElement == wT && (wT.blur(), NT && NT.focus())
        })), this.view.observer.setSelectionRange(xT, YT)), this.impreciseAnchor = xT.precise ? null : new Gw(VT.anchorNode, VT.anchorOffset), this.impreciseHead = YT.precise ? null : new Gw(VT.focusNode, VT.focusOffset)
      }
      suppressWidgetCursorChange(TT, wT) {
        return this.hasComposition && wT.empty && nT(TT.focusNode, TT.focusOffset, TT.anchorNode, TT.anchorOffset) && this.posFromDOM(TT.focusNode, TT.focusOffset) == wT.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: TT
        } = this, wT = TT.state.selection.main, NT = zT(TT.root), {
          anchorNode: dT,
          anchorOffset: yT
        } = TT.observer.selectionRange;
        if (!NT || !wT.empty || !wT.assoc || !NT.modify) return;
        let rT = this.lineAt(wT.head, wT.assoc);
        if (!rT) return;
        let xT = rT.posAtStart;
        if (wT.head == xT || wT.head == xT + rT.length) return;
        let YT = this.coordsAt(wT.head, -1),
          GT = this.coordsAt(wT.head, 1);
        if (!YT || !GT || YT.bottom > GT.top) return;
        let oT = this.domAtPos(wT.head + wT.assoc, wT.assoc);
        NT.collapse(oT.node, oT.offset), NT.modify("move", wT.assoc < 0 ? "forward" : "backward", "lineboundary"), TT.observer.readSelectionRange();
        let VT = TT.observer.selectionRange;
        TT.docView.posFromDOM(VT.anchorNode, VT.anchorOffset) != wT.from && NT.collapse(dT, yT)
      }
      posFromDOM(TT, wT) {
        let NT = this.tile.nearest(TT);
        if (!NT) return 2 & this.tile.dom.compareDocumentPosition(TT) ? 0 : this.view.state.doc.length;
        let dT = NT.posAtStart;
        if (!NT.isComposite()) return NT.isText() ? TT == NT.dom ? dT + wT : dT + (wT ? NT.length : 0) : dT;
        {
          let yT;
          if (TT == NT.dom) yT = NT.dom.childNodes[wT];
          else {
            let dT = 0 == CT(TT) ? 0 : 0 == wT ? -1 : 1;
            for (;;) {
              let wT = TT.parentNode;
              if (wT == NT.dom) break;
              0 == dT && wT.firstChild != wT.lastChild && (dT = TT == wT.firstChild ? -1 : 1), TT = wT
            }
            yT = dT < 0 ? TT : TT.nextSibling
          }
          if (yT == NT.dom.firstChild) return dT;
          for (; yT && !WN.get(yT);) yT = yT.nextSibling;
          if (!yT) return dT + NT.length;
          for (let TT = 0, wT = dT;; TT++) {
            let dT = NT.children[TT];
            if (dT.dom == yT) return wT;
            wT += dT.length + dT.breakAfter
          }
        }
      }
      domAtPos(TT, wT) {
        let {
          tile: NT,
          offset: dT
        } = this.tile.resolveBlock(TT, wT);
        return NT.isWidget() ? NT.domPosFor(TT, wT) : NT.domIn(dT, wT)
      }
      inlineDOMNearPos(TT, wT) {
        let NT, dT, yT = -1,
          rT = !1,
          xT = -1,
          YT = !1;
        return this.tile.blockTiles(((wT, GT) => {
          if (wT.isWidget()) {
            if (32 & wT.flags && GT >= TT) return !0;
            16 & wT.flags && (rT = !0)
          } else {
            let oT = GT + wT.length;
            if (GT <= TT && (NT = wT, yT = TT - GT, rT = oT < TT), oT >= TT && !dT && (dT = wT, xT = TT - GT, YT = GT > TT), GT > TT && dT) return !0
          }
        })), NT || dT ? (rT && dT ? NT = null : YT && NT && (dT = null), NT && wT < 0 || !dT ? NT.domIn(yT, wT) : dT.domIn(xT, wT)) : this.domAtPos(TT, wT)
      }
      coordsAt(TT, wT) {
        let {
          tile: NT,
          offset: dT
        } = this.tile.resolveBlock(TT, wT);
        return NT.isWidget() ? NT.widget instanceof pN ? null : NT.coordsInWidget(dT, wT, !0) : NT.coordsIn(dT, wT)
      }
      lineAt(TT, wT) {
        let {
          tile: NT
        } = this.tile.resolveBlock(TT, wT);
        return NT.isLine() ? NT : null
      }
      coordsForChar(TT) {
        let {
          tile: wT,
          offset: NT
        } = this.tile.resolveBlock(TT, 1);
        if (!wT.isLine()) return null;
        return function TT(wT, NT) {
          if (wT.isComposite())
            for (let dT of wT.children) {
              if (dT.length >= NT) {
                let wT = TT(dT, NT);
                if (wT) return wT
              }
              if ((NT -= dT.length) < 0) break
            } else if (wT.isText() && NT < wT.length) {
              let TT = (0, dT.W)(wT.text, NT);
              if (TT == NT) return null;
              let yT = dw(wT.dom, NT, TT).getClientRects();
              for (let wT = 0; wT < yT.length; wT++) {
                let TT = yT[wT];
                if (wT == yT.length - 1 || TT.top < TT.bottom && TT.left < TT.right) return TT
              }
            } return null
        }(wT, NT)
      }
      measureVisibleLineHeights(TT) {
        let wT = [],
          {
            from: NT,
            to: dT
          } = TT,
          yT = this.view.contentDOM.clientWidth,
          rT = yT > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          xT = -1,
          YT = this.view.textDirection == ow.LTR,
          GT = 0,
          oT = (TT, VT, hT) => {
            for (let mT = 0; mT < TT.children.length && !(VT > dT); mT++) {
              let dT = TT.children[mT],
                WT = VT + dT.length,
                BT = dT.dom.getBoundingClientRect(),
                {
                  height: FT
                } = BT;
              if (hT && !mT && (GT += BT.top - hT.top), dT instanceof SN) WT > NT && oT(dT, VT, BT);
              else if (VT >= NT && (GT > 0 && wT.push(-GT), wT.push(FT + GT), GT = 0, rT)) {
                let TT = dT.dom.lastChild,
                  wT = TT ? pT(TT) : [];
                if (wT.length) {
                  let TT = wT[wT.length - 1],
                    NT = YT ? TT.right - BT.left : BT.right - TT.left;
                  NT > xT && (xT = NT, this.minWidth = yT, this.minWidthFrom = VT, this.minWidthTo = WT)
                }
              }
              hT && mT == TT.children.length - 1 && (GT += hT.bottom - BT.bottom), VT = WT + dT.breakAfter
            }
          };
        return oT(this.tile, 0, null), wT
      }
      textDirectionAt(TT) {
        let {
          tile: wT
        } = this.tile.resolveBlock(TT, 1);
        return "rtl" == getComputedStyle(wT.dom).direction ? ow.RTL : ow.LTR
      }
      measureTextSize() {
        let TT = this.tile.blockTiles((TT => {
          if (TT.isLine() && TT.children.length && TT.length <= 20) {
            let wT, NT = 0;
            for (let dT of TT.children) {
              if (!dT.isText() || /[^ -~]/.test(dT.text)) return;
              let TT = pT(dT.dom);
              if (1 != TT.length) return;
              NT += TT[0].width, wT = TT[0].height
            }
            if (NT) return {
              lineHeight: TT.dom.getBoundingClientRect().height,
              charWidth: NT / TT.length,
              textHeight: wT
            }
          }
        }));
        if (TT) return TT;
        let wT, NT, dT, yT = document.createElement("div");
        return yT.className = "cm-line", yT.style.width = "99999px", yT.style.position = "absolute", yT.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(yT);
          let TT = pT(yT.firstChild)[0];
          wT = yT.getBoundingClientRect().height, NT = TT && TT.width ? TT.width / 27 : 7, dT = TT && TT.height ? TT.height : wT, yT.remove()
        })), {
          lineHeight: wT,
          charWidth: NT,
          textHeight: dT
        }
      }
      computeBlockGapDeco() {
        let TT = [],
          wT = this.view.viewState;
        for (let NT = 0, dT = 0;; dT++) {
          let yT = dT == wT.viewports.length ? null : wT.viewports[dT],
            rT = yT ? yT.from - 1 : this.view.state.doc.length;
          if (rT > NT) {
            let dT = (wT.lineBlockAt(rT).bottom - wT.lineBlockAt(NT).top) / this.view.scaleY;
            TT.push(ET.replace({
              widget: new pN(dT),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(NT, rT))
          }
          if (!yT) break;
          NT = yT.to + 1
        }
        return ET.set(TT)
      }
      updateDeco() {
        let TT = 1,
          wT = this.view.state.facet(wN).map((wT => (this.dynamicDecorationMap[TT++] = "function" == typeof wT) ? wT(this.view) : wT)),
          NT = !1,
          yT = this.view.state.facet(dN).map(((TT, wT) => {
            let dT = "function" == typeof TT;
            return dT && (NT = !0), dT ? TT(this.view) : TT
          }));
        for (yT.length && (this.dynamicDecorationMap[TT++] = NT, wT.push(dT.y.join(yT))), this.sd = [this.editContextFormatting, ...wT, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; TT < this.sd.length;) this.dynamicDecorationMap[TT++] = !1;
        this.blockWrappers = this.view.state.facet(NN).map((TT => "function" == typeof TT ? TT(this.view) : TT))
      }
      scrollIntoView(TT) {
        var wT;
        if (TT.isSnapshot) {
          let wT = this.view.viewState.lineBlockAt(TT.range.head);
          return this.view.scrollDOM.scrollTop = wT.top - TT.yMargin, void(this.view.scrollDOM.scrollLeft = TT.xMargin)
        }
        for (let VT of this.view.state.facet(pw)) try {
          if (VT(this.view, TT.range, TT)) return !0
        } catch (oT) {
          Ow(this.view.state, oT, "scroll handler")
        }
        let NT, {
            range: dT
          } = TT,
          yT = this.coordsAt(dT.head, null !== (wT = dT.assoc) && void 0 !== wT ? wT : dT.empty ? 0 : dT.head > dT.anchor ? -1 : 1);
        if (!yT) return;
        !dT.empty && (NT = this.coordsAt(dT.anchor, dT.anchor > dT.head ? -1 : 1)) && (yT = {
          left: Math.min(yT.left, NT.left),
          top: Math.min(yT.top, NT.top),
          right: Math.max(yT.right, NT.right),
          bottom: Math.max(yT.bottom, NT.bottom)
        });
        let rT = GN(this.view),
          xT = {
            left: yT.left - rT.left,
            top: yT.top - rT.top,
            right: yT.right + rT.right,
            bottom: yT.bottom + rT.bottom
          },
          {
            offsetWidth: YT,
            offsetHeight: GT
          } = this.view.scrollDOM;
        if (function(TT, wT, NT, dT, yT, rT, xT, YT) {
            let GT = TT.ownerDocument,
              oT = GT.defaultView || window;
            for (let VT = TT, hT = !1; VT && !hT;)
              if (1 == VT.nodeType) {
                let TT, mT = VT == GT.body,
                  WT = 1,
                  BT = 1;
                if (mT) TT = IT(oT);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(VT).position) && (hT = !0), VT.scrollHeight <= VT.clientHeight && VT.scrollWidth <= VT.clientWidth) {
                    VT = VT.assignedSlot || VT.parentNode;
                    continue
                  }
                  let wT = VT.getBoundingClientRect();
                  ({
                    scaleX: WT,
                    scaleY: BT
                  } = tT(VT, wT)), TT = {
                    left: wT.left,
                    right: wT.left + VT.clientWidth * WT,
                    top: wT.top,
                    bottom: wT.top + VT.clientHeight * BT
                  }
                }
                let FT = 0,
                  RT = 0;
                if ("nearest" == yT) wT.top < TT.top + xT ? (RT = wT.top - (TT.top + xT), NT > 0 && wT.bottom > TT.bottom + RT && (RT = wT.bottom - TT.bottom + xT)) : wT.bottom > TT.bottom - xT && (RT = wT.bottom - TT.bottom + xT, NT < 0 && wT.top - RT < TT.top && (RT = wT.top - (TT.top + xT)));
                else {
                  let dT = wT.bottom - wT.top,
                    rT = TT.bottom - TT.top;
                  RT = ("center" == yT && dT <= rT ? wT.top + dT / 2 - rT / 2 : "start" == yT || "center" == yT && NT < 0 ? wT.top - xT : wT.bottom - rT + xT) - TT.top
                }
                if ("nearest" == dT ? wT.left < TT.left + rT ? (FT = wT.left - (TT.left + rT), NT > 0 && wT.right > TT.right + FT && (FT = wT.right - TT.right + rT)) : wT.right > TT.right - rT && (FT = wT.right - TT.right + rT, NT < 0 && wT.left < TT.left + FT && (FT = wT.left - (TT.left + rT))) : FT = ("center" == dT ? wT.left + (wT.right - wT.left) / 2 - (TT.right - TT.left) / 2 : "start" == dT == YT ? wT.left - rT : wT.right - (TT.right - TT.left) + rT) - TT.left, FT || RT)
                  if (mT) oT.scrollBy(FT, RT);
                  else {
                    let TT = 0,
                      NT = 0;
                    if (RT) {
                      let TT = VT.scrollTop;
                      VT.scrollTop += RT / BT, NT = (VT.scrollTop - TT) * BT
                    }
                    if (FT) {
                      let wT = VT.scrollLeft;
                      VT.scrollLeft += FT / WT, TT = (VT.scrollLeft - wT) * WT
                    }
                    wT = {
                      left: wT.left - TT,
                      top: wT.top - NT,
                      right: wT.right - TT,
                      bottom: wT.bottom - NT
                    }, TT && Math.abs(TT - FT) < 1 && (dT = "nearest"), NT && Math.abs(NT - RT) < 1 && (yT = "nearest")
                  } if (mT) break;
                (wT.top < TT.top || wT.bottom > TT.bottom || wT.left < TT.left || wT.right > TT.right) && (wT = {
                  left: Math.max(wT.left, TT.left),
                  right: Math.min(wT.right, TT.right),
                  top: Math.max(wT.top, TT.top),
                  bottom: Math.min(wT.bottom, TT.bottom)
                }), VT = VT.assignedSlot || VT.parentNode
              } else {
                if (11 != VT.nodeType) break;
                VT = VT.host
              }
          }(this.view.scrollDOM, xT, dT.head < dT.anchor ? -1 : 1, TT.x, TT.y, Math.max(Math.min(TT.xMargin, YT), -YT), Math.max(Math.min(TT.yMargin, GT), -GT), this.view.textDirection == ow.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (yT.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || yT.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let TT = this.view.docView.lineAt(dT.head, 1);
          TT && TT.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(TT) {
        let wT = TT => TT.isWidget() || TT.children.some(wT);
        return wT(this.tile.resolveBlock(TT, 1).tile)
      }
      destroy() {
        qN(this.tile)
      }
    }

    function qN(TT, wT) {
      let NT = null === wT || void 0 === wT ? void 0 : wT.get(TT);
      if (1 != NT) {
        null == NT && TT.destroy();
        for (let NT of TT.children) qN(NT, wT)
      }
    }

    function zN(TT, wT) {
      let NT = TT.observer.selectionRange;
      if (!NT.focusNode) return null;
      let dT = xw(NT.focusNode, NT.focusOffset),
        yT = Yw(NT.focusNode, NT.focusOffset),
        rT = dT || yT;
      if (yT && dT && yT.node != dT.node) {
        let wT = WN.get(yT.node);
        if (!wT || wT.isText() && wT.text != yT.node.nodeValue) rT = yT;
        else if (TT.docView.lastCompositionAfterCursor) {
          let TT = WN.get(dT.node);
          !TT || TT.isText() && TT.text != dT.node.nodeValue || (rT = yT)
        }
      }
      if (TT.docView.lastCompositionAfterCursor = rT != dT, !rT) return null;
      let xT = wT - rT.offset;
      return {
        from: xT,
        to: xT + rT.node.nodeValue.length,
        node: rT.node
      }
    }
    let sN = class {
      constructor() {
        this.changes = []
      }
      compareRange(TT, wT) {
        PT(TT, wT, this.changes)
      }
      comparePoint(TT, wT) {
        PT(TT, wT, this.changes)
      }
      boundChange(TT) {
        PT(TT, TT, this.changes)
      }
    };
    class aN {
      constructor() {
        this.changes = []
      }
      compareRange(TT, wT) {
        PT(TT, wT, this.changes)
      }
      comparePoint() {}
      boundChange(TT) {
        PT(TT, TT, this.changes)
      }
    }
    class pN extends eT {
      constructor(TT) {
        super(), this.height = TT
      }
      toDOM() {
        let TT = document.createElement("div");
        return TT.className = "cm-gap", this.updateDOM(TT), TT
      }
      eq(TT) {
        return TT.height == this.height
      }
      updateDOM(TT) {
        return TT.style.height = this.height + "px", !0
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

    function nN(TT, wT, NT) {
      let dT = TT.lineBlockAt(wT);
      if (Array.isArray(dT.type)) {
        let TT;
        for (let yT of dT.type) {
          if (yT.from > wT) break;
          if (!(yT.to < wT)) {
            if (yT.from < wT && yT.to > wT) return yT;
            TT && (yT.type != LT.Text || TT.type == yT.type && !(NT < 0 ? yT.from < wT : yT.to > wT)) || (TT = yT)
          }
        }
        return TT || dT
      }
      return dT
    }

    function vN(TT, wT, NT, dT) {
      let yT = TT.state.doc.lineAt(wT.head),
        rT = TT.bidiSpans(yT),
        xT = TT.textDirectionAt(yT.from);
      for (let YT = wT, GT = null;;) {
        let wT = bw(yT, rT, xT, YT, NT),
          oT = lw;
        if (!wT) {
          if (yT.number == (NT ? TT.state.doc.lines : 1)) return YT;
          oT = "\n", yT = TT.state.doc.line(yT.number + (NT ? 1 : -1)), rT = TT.bidiSpans(yT), wT = TT.visualLineSide(yT, !NT)
        }
        if (GT) {
          if (!GT(oT)) return YT
        } else {
          if (!dT) return wT;
          GT = dT(oT)
        }
        YT = wT
      }
    }

    function JN(TT, wT, NT) {
      for (;;) {
        let dT = 0;
        for (let yT of TT) yT.between(wT - 1, wT + 1, ((TT, yT, rT) => {
          if (wT > TT && wT < yT) {
            let rT = dT || NT || (wT - TT < yT - wT ? -1 : 1);
            wT = rT < 0 ? TT : yT, dT = rT
          }
        }));
        if (!dT) return wT
      }
    }

    function ON(TT, wT) {
      let NT = null;
      for (let yT = 0; yT < wT.Am.length; yT++) {
        let rT = wT.Am[yT],
          xT = null;
        if (rT.empty) {
          let wT = JN(TT, rT.from, 0);
          wT != rT.from && (xT = dT.g.cursor(wT, -1))
        } else {
          let wT = JN(TT, rT.from, -1),
            NT = JN(TT, rT.to, 1);
          wT == rT.from && NT == rT.to || (xT = dT.g.range(rT.from == rT.anchor ? wT : NT, rT.from == rT.head ? wT : NT))
        }
        xT && (NT || (NT = wT.Am.slice()), NT[yT] = xT)
      }
      return NT ? dT.g.create(NT, wT.mainIndex) : wT
    }

    function CN(TT, wT, NT) {
      let yT = JN(TT.state.facet(yN).map((wT => wT(TT))), NT.from, wT.head > NT.from ? -1 : 1);
      return yT == NT.from ? NT : dT.g.cursor(yT, yT < NT.from ? 1 : -1)
    }
    class ZN {
      constructor(TT, wT) {
        this.pos = TT, this.assoc = wT
      }
    }

    function IN(TT, wT, NT, yT) {
      let rT, xT = TT.contentDOM.getBoundingClientRect(),
        YT = xT.top + TT.viewState.paddingTop,
        {
          x: GT,
          y: oT
        } = wT,
        VT = oT - YT;
      for (;;) {
        if (VT < 0) return new ZN(0, 1);
        if (VT > TT.viewState.docHeight) return new ZN(TT.state.doc.length, -1);
        if (rT = TT.elementAtHeight(VT), null == yT) break;
        if (rT.type == LT.Text) {
          if (yT < 0 ? rT.to < TT.viewport.from : rT.from > TT.viewport.to) break;
          let wT = TT.docView.coordsAt(yT < 0 ? rT.from : rT.to, yT > 0 ? -1 : 1);
          if (wT && (yT < 0 ? wT.top <= VT + YT : wT.bottom >= VT + YT)) break
        }
        let wT = TT.viewState.heightOracle.textHeight / 2;
        VT = yT > 0 ? rT.bottom + wT : rT.top - wT
      }
      if (TT.viewport.from >= rT.to || TT.viewport.to <= rT.from) {
        if (NT) return null;
        if (rT.type == LT.Text) {
          let wT = function(TT, wT, NT, yT, rT) {
            let xT = Math.round((yT - wT.left) * TT.defaultCharacterWidth);
            if (TT.lineWrapping && NT.height > 1.5 * TT.defaultLineHeight) {
              let wT = TT.viewState.heightOracle.textHeight;
              xT += Math.floor((rT - NT.top - .5 * (TT.defaultLineHeight - wT)) / wT) * TT.viewState.heightOracle.lineLength
            }
            let YT = TT.state.sliceDoc(NT.from, NT.to);
            return NT.from + (0, dT.X)(YT, xT, TT.state.tabSize)
          }(TT, xT, rT, GT, oT);
          return new ZN(wT, wT == rT.from ? 1 : -1)
        }
      }
      if (rT.type != LT.Text) return VT < (rT.top + rT.bottom) / 2 ? new ZN(rT.from, 1) : new ZN(rT.to, -1);
      let hT = TT.docView.lineAt(rT.from, 2);
      return hT && hT.length == rT.length || (hT = TT.docView.lineAt(rT.from, -2)), new tN(TT, GT, oT, TT.textDirectionAt(rT.from)).scanTile(hT, rT.from)
    }
    class tN {
      constructor(TT, wT, NT, dT) {
        this.view = TT, this.x = wT, this.y = NT, this.baseDir = dT, this.line = null, this.spans = null
      }
      bidiSpansAt(TT) {
        return (!this.line || this.line.from > TT || this.line.to < TT) && (this.line = this.view.state.doc.lineAt(TT), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(TT, wT) {
        let {
          line: NT,
          spans: dT
        } = this.bidiSpansAt(TT);
        return dT[Dw.find(dT, TT - NT.from, -1, wT)].level == this.baseDir
      }
      dirAt(TT, wT) {
        let {
          line: NT,
          spans: dT
        } = this.bidiSpansAt(TT);
        return dT[Dw.find(dT, TT - NT.from, -1, wT)].dir
      }
      bidiIn(TT, wT) {
        let {
          spans: NT,
          line: dT
        } = this.bidiSpansAt(TT);
        return NT.length > 1 || NT.length && (NT[0].level != this.baseDir || NT[0].to + dT.from < wT)
      }
      scan(TT, wT) {
        let NT, dT, yT, rT = 0,
          xT = TT.length - 1,
          YT = new Set,
          GT = this.bidiIn(TT[0], TT[xT]),
          oT = -1,
          VT = 1e9;
        TT: for (; rT < xT;) {
          let hT = xT - rT,
            mT = rT + xT >> 1;
          wT: if (YT.has(mT)) {
            let TT = rT + Math.floor(Math.random() * hT);
            for (let wT = 0; wT < hT; wT++) {
              if (!YT.has(TT)) {
                mT = TT;
                break wT
              }
              TT++, TT == xT && (TT = rT)
            }
            break TT
          } YT.add(mT);
          let WT = wT(mT);
          if (WT)
            for (let wT = 0; wT < WT.length; wT++) {
              let YT = WT[wT],
                hT = 0;
              if (!(0 == YT.width && WT.length > 1)) {
                if (YT.bottom < this.y)(!NT || NT.bottom < YT.bottom) && (NT = YT), hT = 1;
                else if (YT.top > this.y)(!dT || dT.top > YT.top) && (dT = YT), hT = -1;
                else {
                  let TT = YT.left > this.x ? this.x - YT.left : YT.right < this.x ? this.x - YT.right : 0,
                    wT = Math.abs(TT);
                  wT < VT && (oT = mT, VT = wT, yT = YT), TT && (hT = TT < 0 == (this.baseDir == ow.LTR) ? -1 : 1)
                } - 1 != hT || GT && !this.baseDirAt(TT[mT], 1) ? 1 != hT || GT && !this.baseDirAt(TT[mT + 1], -1) || (rT = mT + 1) : xT = mT
              }
            }
        }
        if (!yT) {
          let yT = NT && (!dT || this.y - NT.bottom < dT.top - this.y) ? NT : dT;
          return this.y = (yT.top + yT.bottom) / 2, this.scan(TT, wT)
        }
        if (VT) {
          if (NT && NT.bottom > yT.top) return this.y = NT.bottom - 1, this.scan(TT, wT);
          if (dT && dT.top < yT.bottom) return this.y = dT.top + 1, this.scan(TT, wT)
        }
        let hT = (GT ? this.dirAt(TT[oT], 1) : this.baseDir) == ow.LTR;
        return {
          i: oT,
          after: this.x > (yT.left + yT.right) / 2 == hT
        }
      }
      scanText(TT, wT) {
        let NT = [];
        for (let rT = 0; rT < TT.length; rT = (0, dT.W)(TT.text, rT)) NT.push(wT + rT);
        NT.push(wT + TT.length);
        let yT = this.scan(NT, (dT => {
          let yT = NT[dT] - wT,
            rT = NT[dT + 1] - wT;
          return dw(TT.dom, yT, rT).getClientRects()
        }));
        return yT.after ? new ZN(NT[yT.i + 1], -1) : new ZN(NT[yT.i], 1)
      }
      scanTile(TT, wT) {
        if (!TT.length) return new ZN(wT, 1);
        if (1 == TT.children.length) {
          let NT = TT.children[0];
          if (NT.isText()) return this.scanText(NT, wT);
          if (NT.isComposite()) return this.scanTile(NT, wT)
        }
        let NT = [wT];
        for (let xT = 0, YT = wT; xT < TT.children.length; xT++) NT.push(YT += TT.children[xT].length);
        let dT = this.scan(NT, (wT => {
            let NT = TT.children[wT];
            return 48 & NT.flags ? null : (1 == NT.dom.nodeType ? NT.dom : dw(NT.dom, 0, NT.length)).getClientRects()
          })),
          yT = TT.children[dT.i],
          rT = NT[dT.i];
        return yT.isText() ? this.scanText(yT, rT) : yT.isComposite() ? this.scanTile(yT, rT) : dT.after ? new ZN(NT[dT.i + 1], -1) : new ZN(rT, 1)
      }
    }
    const QN = "\uffff";
    class HN {
      constructor(TT, wT) {
        this.points = TT, this.view = wT, this.text = "", this.lineSeparator = wT.state.facet(dT.k.lineSeparator)
      }
      append(TT) {
        this.text += TT
      }
      lineBreak() {
        this.text += QN
      }
      readRange(TT, wT) {
        if (!TT) return this;
        let NT = TT.parentNode;
        for (let dT = TT;;) {
          this.findPointBefore(NT, dT);
          let TT = this.text.length;
          this.readNode(dT);
          let yT = WN.get(dT),
            rT = dT.nextSibling;
          if (rT == wT) {
            (null === yT || void 0 === yT ? void 0 : yT.breakAfter) && !rT && NT != this.view.contentDOM && this.lineBreak();
            break
          }
          let xT = WN.get(rT);
          (yT && xT ? yT.breakAfter : (yT ? yT.breakAfter : JT(dT)) || JT(rT) && ("BR" != dT.nodeName || (null === yT || void 0 === yT ? void 0 : yT.isWidget())) && this.text.length > TT) && !wd(rT, wT) && this.lineBreak(), dT = rT
        }
        return this.findPointBefore(NT, wT), this
      }
      readTextNode(TT) {
        let wT = TT.nodeValue;
        for (let NT of this.points) NT.node == TT && (NT.pos = this.text.length + Math.min(NT.offset, wT.length));
        for (let NT = 0, dT = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let yT, rT = -1,
            xT = 1;
          if (this.lineSeparator ? (rT = wT.indexOf(this.lineSeparator, NT), xT = this.lineSeparator.length) : (yT = dT.exec(wT)) && (rT = yT.index, xT = yT[0].length), this.append(wT.slice(NT, rT < 0 ? wT.length : rT)), rT < 0) break;
          if (this.lineBreak(), xT > 1)
            for (let wT of this.points) wT.node == TT && wT.pos > this.text.length && (wT.pos -= xT - 1);
          NT = rT + xT
        }
      }
      readNode(TT) {
        let wT = WN.get(TT),
          NT = wT && wT.overrideDOMText;
        if (null != NT) {
          this.findPointInside(TT, NT.length);
          for (let TT = NT.iter(); !TT.next().done;) TT.lineBreak ? this.lineBreak() : this.append(TT.value)
        } else 3 == TT.nodeType ? this.readTextNode(TT) : "BR" == TT.nodeName ? TT.nextSibling && this.lineBreak() : 1 == TT.nodeType && this.readRange(TT.firstChild, null)
      }
      findPointBefore(TT, wT) {
        for (let NT of this.points) NT.node == TT && TT.childNodes[NT.offset] == wT && (NT.pos = this.text.length)
      }
      findPointInside(TT, wT) {
        for (let NT of this.points)(3 == TT.nodeType ? NT.node == TT : TT.contains(NT.node)) && (NT.pos = this.text.length + (Td(TT, NT.node, NT.offset) ? wT : 0))
      }
    }

    function Td(TT, wT, NT) {
      for (;;) {
        if (!wT || NT < CT(wT)) return !1;
        if (wT == TT) return !0;
        NT = vT(wT) + 1, wT = wT.parentNode
      }
    }

    function wd(TT, wT) {
      let NT;
      for (; TT != wT && TT; TT = TT.nextSibling) {
        let wT = WN.get(TT);
        if (!(null === wT || void 0 === wT ? void 0 : wT.isWidget())) return !1;
        wT && (NT || (NT = [])).push(wT)
      }
      if (NT)
        for (let dT of NT) {
          let TT = dT.overrideDOMText;
          if (null === TT || void 0 === TT ? void 0 : TT.length) return !1
        }
      return !0
    }
    class Nd {
      constructor(TT, wT) {
        this.node = TT, this.offset = wT, this.pos = -1
      }
    }
    class dd {
      constructor(TT, wT, NT, yT) {
        this.typeOver = yT, this.bounds = null, this.text = "", this.domChanged = wT > -1;
        let {
          impreciseHead: rT,
          impreciseAnchor: xT
        } = TT.docView, YT = TT.state.selection;
        if (TT.state.readOnly && wT > -1) this.newSel = null;
        else if (wT > -1 && (this.bounds = yd(TT.docView.tile, wT, NT, 0))) {
          let wT = rT || xT ? [] : function(TT) {
              let wT = [];
              if (TT.root.activeElement != TT.contentDOM) return wT;
              let {
                anchorNode: NT,
                anchorOffset: dT,
                focusNode: yT,
                focusOffset: rT
              } = TT.observer.selectionRange;
              NT && (wT.push(new Nd(NT, dT)), yT == NT && rT == dT || wT.push(new Nd(yT, rT)));
              return wT
            }(TT),
            NT = new HN(wT, TT);
          NT.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = NT.text, this.newSel = function(TT, wT) {
            if (0 == TT.length) return null;
            let NT = TT[0].pos,
              yT = 2 == TT.length ? TT[1].pos : NT;
            return NT > -1 && yT > -1 ? dT.g.single(NT + wT, yT + wT) : null
          }(wT, this.bounds.from)
        } else {
          let wT = TT.observer.selectionRange,
            NT = rT && rT.node == wT.focusNode && rT.offset == wT.focusOffset || !sT(TT.contentDOM, wT.focusNode) ? YT.main.head : TT.docView.posFromDOM(wT.focusNode, wT.focusOffset),
            yT = xT && xT.node == wT.anchorNode && xT.offset == wT.anchorOffset || !sT(TT.contentDOM, wT.anchorNode) ? YT.main.anchor : TT.docView.posFromDOM(wT.anchorNode, wT.anchorOffset),
            GT = TT.viewport;
          if ((kT.ios || kT.chrome) && YT.main.empty && NT != yT && (GT.from > 0 || GT.to < TT.state.doc.length)) {
            let wT = Math.min(NT, yT),
              dT = Math.max(NT, yT),
              rT = GT.from - wT,
              xT = GT.to - dT;
            0 != rT && 1 != rT && 0 != wT || 0 != xT && -1 != xT && dT != TT.state.doc.length || (NT = 0, yT = TT.state.doc.length)
          }
          if (TT.inputState.composing > -1 && YT.Am.length > 1) this.newSel = YT.replaceRange(dT.g.range(yT, NT));
          else if (TT.lineWrapping && yT == NT && (!YT.main.empty || YT.main.head != NT) && TT.inputState.lastTouchTime > Date.now() - 100) {
            let wT = TT.coordsAtPos(NT, -1),
              yT = 0;
            wT && (yT = TT.inputState.lastTouchY <= wT.bottom ? -1 : 1), this.newSel = dT.g.create([dT.g.cursor(NT, yT)])
          } else this.newSel = dT.g.single(yT, NT)
        }
      }
    }

    function yd(TT, wT, NT, dT) {
      if (TT.isComposite()) {
        let yT = -1,
          rT = -1,
          xT = -1,
          YT = -1;
        for (let GT = 0, oT = dT, VT = dT; GT < TT.children.length; GT++) {
          let dT = TT.children[GT],
            hT = oT + dT.length;
          if (oT < wT && hT > NT) return yd(dT, wT, NT, oT);
          if (hT >= wT && -1 == yT && (yT = GT, rT = oT), oT > NT && dT.dom.parentNode == TT.dom) {
            xT = GT, YT = VT;
            break
          }
          VT = hT, oT = hT + dT.breakAfter
        }
        return {
          from: rT,
          to: YT < 0 ? dT + TT.length : YT,
          startDOM: (yT ? TT.children[yT - 1].dom.nextSibling : null) || TT.dom.firstChild,
          endDOM: xT < TT.children.length && xT >= 0 ? TT.children[xT].dom : null
        }
      }
      return TT.isText() ? {
        from: dT,
        to: dT + TT.length,
        startDOM: TT.dom,
        endDOM: TT.dom.nextSibling
      } : null
    }

    function rd(TT, wT) {
      let NT, {
          newSel: yT
        } = wT,
        {
          state: rT
        } = TT,
        xT = rT.selection.main,
        YT = TT.inputState.lastKeyTime > Date.now() - 100 ? TT.inputState.lastKeyCode : -1;
      if (wT.bounds) {
        let {
          from: TT,
          to: yT
        } = wT.bounds, GT = xT.from, oT = null;
        (8 === YT || kT.android && wT.text.length < yT - TT) && (GT = xT.to, oT = "end");
        let VT, hT, mT = rT.doc.sliceString(TT, yT, QN);
        !xT.empty && xT.from >= TT && xT.to <= yT && (wT.typeOver || mT != wT.text) && mT.slice(0, xT.from - TT) == wT.text.slice(0, xT.from - TT) && mT.slice(xT.to - TT) == wT.text.slice(VT = wT.text.length - (mT.length - (xT.to - TT))) ? NT = {
          from: xT.from,
          to: xT.to,
          insert: dT.I.of(wT.text.slice(xT.from - TT, VT).split(QN))
        } : (hT = Yd(mT, wT.text, GT - TT, oT)) && (kT.chrome && 13 == YT && hT.toB == hT.from + 2 && wT.text.slice(hT.from, hT.toB) == QN + QN && hT.toB--, NT = {
          from: TT + hT.from,
          to: TT + hT.toA,
          insert: dT.I.of(wT.text.slice(hT.from, hT.toB).split(QN))
        })
      } else yT && (!TT.hasFocus && rT.facet(Cw) || Gd(yT, xT)) && (yT = null);
      if (!NT && !yT) return !1;
      if ((kT.mac || kT.android) && NT && NT.from == NT.to && NT.from == xT.head - 1 && /^\. ?$/.test(NT.insert.toString()) && "off" == TT.contentDOM.getAttribute("autocorrect") ? (yT && 2 == NT.insert.length && (yT = dT.g.single(yT.main.anchor - 1, yT.main.head - 1)), NT = {
          from: NT.from,
          to: NT.to,
          insert: dT.I.of([NT.insert.toString().replace(".", " ")])
        }) : rT.doc.lineAt(xT.from).to < xT.to && TT.docView.lineHasWidget(xT.to) && TT.inputState.insertingTextAt > Date.now() - 50 ? NT = {
          from: xT.from,
          to: xT.to,
          insert: rT.toText(TT.inputState.insertingText)
        } : kT.chrome && NT && NT.from == NT.to && NT.from == xT.head && "\n " == NT.insert.toString() && TT.lineWrapping && (yT && (yT = dT.g.single(yT.main.anchor - 1, yT.main.head - 1)), NT = {
          from: xT.from,
          to: xT.to,
          insert: dT.I.of([" "])
        }), NT) return xd(TT, NT, yT, YT);
      if (yT && !Gd(yT, xT)) {
        let wT = !1,
          NT = "select";
        return TT.inputState.lastSelectionTime > Date.now() - 50 && ("select" == TT.inputState.lastSelectionOrigin && (wT = !0), NT = TT.inputState.lastSelectionOrigin, "select.pointer" == NT && (yT = ON(rT.facet(yN).map((wT => wT(TT))), yT))), TT.dispatch({
          selection: yT,
          scrollIntoView: wT,
          userEvent: NT
        }), !0
      }
      return !1
    }

    function xd(TT, wT, NT) {
      let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (kT.ios && TT.inputState.flushIOSKey(wT)) return !0;
      let rT = TT.state.selection.main;
      if (kT.android && (wT.to == rT.to && (wT.from == rT.from || wT.from == rT.from - 1 && " " == TT.state.sliceDoc(wT.from, rT.from)) && 1 == wT.insert.length && 2 == wT.insert.lines && yw(TT.contentDOM, "Enter", 13) || (wT.from == rT.from - 1 && wT.to == rT.to && 0 == wT.insert.length || 8 == yT && wT.insert.length < wT.to - wT.from && wT.to > rT.head) && yw(TT.contentDOM, "Backspace", 8) || wT.from == rT.from && wT.to == rT.to + 1 && 0 == wT.insert.length && yw(TT.contentDOM, "Delete", 46))) return !0;
      let xT, YT = wT.insert.toString();
      TT.inputState.composing >= 0 && TT.inputState.composing++;
      let GT = () => xT || (xT = function(TT, wT, NT) {
        let yT, rT = TT.state,
          xT = rT.selection.main,
          YT = -1;
        if (wT.from == wT.to && wT.from < xT.from || wT.from > xT.to) {
          let NT = wT.from < xT.from ? -1 : 1,
            dT = NT < 0 ? xT.from : xT.to,
            yT = JN(rT.facet(yN).map((wT => wT(TT))), dT, NT);
          wT.from == yT && (YT = yT)
        }
        if (YT > -1) yT = {
          changes: wT,
          selection: dT.g.cursor(wT.from + wT.insert.length, -1)
        };
        else if (wT.from >= xT.from && wT.to <= xT.to && wT.to - wT.from >= (xT.to - xT.from) / 3 && (!NT || NT.main.empty && NT.main.from == wT.from + wT.insert.length) && TT.inputState.composing < 0) {
          let NT = xT.from < wT.from ? rT.sliceDoc(xT.from, wT.from) : "",
            dT = xT.to > wT.to ? rT.sliceDoc(wT.to, xT.to) : "";
          yT = rT.replaceSelection(TT.state.toText(NT + wT.insert.sliceString(0, void 0, TT.state.lineBreak) + dT))
        } else {
          let YT = rT.changes(wT),
            GT = NT && NT.main.to <= YT.newLength ? NT.main : void 0;
          if (rT.selection.Am.length > 1 && (TT.inputState.composing >= 0 || TT.inputState.compositionPendingChange) && wT.to <= xT.to + 10 && wT.to >= xT.to - 10) {
            let oT, VT = TT.state.sliceDoc(wT.from, wT.to),
              hT = NT && zN(TT, NT.main.head);
            if (hT) {
              let TT = wT.insert.length - (wT.to - wT.from);
              oT = {
                from: hT.from,
                to: hT.to - TT
              }
            } else oT = TT.state.doc.lineAt(xT.head);
            let mT = xT.to - wT.to;
            yT = rT.changeByRange((NT => {
              if (NT.from == xT.from && NT.to == xT.to) return {
                changes: YT,
                range: GT || NT.map(YT)
              };
              let yT = NT.to - mT,
                hT = yT - VT.length;
              if (TT.state.sliceDoc(hT, yT) != VT || yT >= oT.from && hT <= oT.to) return {
                range: NT
              };
              let WT = rT.changes({
                  from: hT,
                  to: yT,
                  insert: wT.insert
                }),
                BT = NT.to - xT.to;
              return {
                changes: WT,
                range: GT ? dT.g.range(Math.max(0, GT.anchor + BT), Math.max(0, GT.head + BT)) : NT.map(WT)
              }
            }))
          } else yT = {
            changes: YT,
            selection: GT && rT.selection.replaceRange(GT)
          }
        }
        let GT = "input.type";
        (TT.composing || TT.inputState.compositionPendingChange && TT.inputState.compositionEndedAt > Date.now() - 50) && (TT.inputState.compositionPendingChange = !1, GT += ".compose", TT.inputState.compositionFirstChange && (GT += ".start", TT.inputState.compositionFirstChange = !1));
        return rT.update(yT, {
          userEvent: GT,
          scrollIntoView: !0
        })
      }(TT, wT, NT));
      return TT.state.facet(jw).some((NT => NT(TT, wT.from, wT.to, YT, GT))) || TT.dispatch(GT()), !0
    }

    function Yd(TT, wT, NT, dT) {
      let yT = Math.min(TT.length, wT.length),
        rT = 0;
      for (; rT < yT && TT.charCodeAt(rT) == wT.charCodeAt(rT);) rT++;
      if (rT == yT && TT.length == wT.length) return null;
      let xT = TT.length,
        YT = wT.length;
      for (; xT > 0 && YT > 0 && TT.charCodeAt(xT - 1) == wT.charCodeAt(YT - 1);) xT--, YT--;
      if ("end" == dT) {
        NT -= xT + Math.max(0, rT - Math.min(xT, YT)) - rT
      }
      if (xT < rT && TT.length < wT.length) {
        rT -= NT <= rT && NT >= xT ? rT - NT : 0, YT = rT + (YT - xT), xT = rT
      } else if (YT < rT) {
        rT -= NT <= rT && NT >= YT ? rT - NT : 0, xT = rT + (xT - YT), YT = rT
      }
      return {
        from: rT,
        toA: xT,
        toB: YT
      }
    }

    function Gd(TT, wT) {
      return wT.head == TT.main.head && wT.anchor == TT.main.anchor
    }
    class od {
      setSelectionOrigin(TT) {
        this.lastSelectionOrigin = TT, this.lastSelectionTime = Date.now()
      }
      constructor(TT) {
        this.view = TT, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = TT.hasFocus, kT.safari && TT.contentDOM.addEventListener("input", (() => null)), kT.gecko && function(TT) {
          Kd.has(TT) || (Kd.add(TT), TT.addEventListener("copy", (() => {})), TT.addEventListener("cut", (() => {})))
        }(TT.contentDOM.ownerDocument)
      }
      handleEvent(TT) {
        (function(TT, wT) {
          if (!wT.bubbles) return !0;
          if (wT.defaultPrevented) return !1;
          for (let NT, dT = wT.target; dT != TT.contentDOM; dT = dT.parentNode)
            if (!dT || 11 == dT.nodeType || (NT = WN.get(dT)) && NT.isWidget() && !NT.isHidden && NT.widget.ignoreEvent(wT)) return !1;
          return !0
        })(this.view, TT) && !this.ignoreDuringComposition(TT) && ("keydown" == TT.type && this.keydown(TT) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(TT.type, TT))) : this.runHandlers(TT.type, TT)))
      }
      runHandlers(TT, wT) {
        let NT = this.handlers[TT];
        if (NT) {
          for (let TT of NT.observers) TT(this.view, wT);
          for (let TT of NT.handlers) {
            if (wT.defaultPrevented) break;
            if (TT(this.view, wT)) {
              wT.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(TT) {
        let wT = hd(TT),
          NT = this.handlers,
          dT = this.view.contentDOM;
        for (let yT in wT)
          if ("scroll" != yT) {
            let TT = !wT[yT].handlers.length,
              rT = NT[yT];
            rT && TT != !rT.handlers.length && (dT.removeEventListener(yT, this.handleEvent), rT = null), rT || dT.addEventListener(yT, this.handleEvent, {
              passive: TT
            })
          } for (let yT in NT) "scroll" == yT || wT[yT] || dT.removeEventListener(yT, this.handleEvent);
        this.handlers = wT
      }
      keydown(TT) {
        if (this.lastKeyCode = TT.keyCode, this.lastKeyTime = Date.now(), 9 == TT.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != TT.keyCode && Bd.indexOf(TT.keyCode) < 0 && (this.tabFocusMode = -1), kT.android && kT.chrome && !TT.synthetic && (13 == TT.keyCode || 8 == TT.keyCode)) return this.view.observer.delayAndroidKey(TT.key, TT.keyCode), !0;
        let wT;
        return !kT.ios || TT.synthetic || TT.altKey || TT.metaKey || TT.shiftKey || !((wT = md.find((wT => wT.keyCode == TT.keyCode))) && !TT.ctrlKey || Wd.indexOf(TT.key) > -1 && TT.ctrlKey) ? (229 != TT.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = wT || TT, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(TT) {
        let wT = this.pendingIOSKey;
        return !!wT && (!("Enter" == wT.key && TT && TT.from < TT.to && /^\S+$/.test(TT.insert.toString())) && (this.pendingIOSKey = void 0, yw(this.view.contentDOM, wT.key, wT.keyCode, wT instanceof KeyboardEvent ? wT : void 0)))
      }
      ignoreDuringComposition(TT) {
        return !(!/^key/.test(TT.type) || TT.synthetic) && (this.composing > 0 || !!(kT.safari && !kT.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(TT) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = TT
      }
      update(TT) {
        this.view.observer.update(TT), this.mouseSelection && this.mouseSelection.update(TT), this.draggedContent && TT.docChanged && (this.draggedContent = this.draggedContent.map(TT.changes)), TT.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function Vd(TT, wT) {
      return (NT, dT) => {
        try {
          return wT.call(TT, dT, NT)
        } catch (yT) {
          Ow(NT.state, yT)
        }
      }
    }

    function hd(TT) {
      let wT = Object.create(null);

      function NT(TT) {
        return wT[TT] || (wT[TT] = {
          observers: [],
          handlers: []
        })
      }
      for (let dT of TT) {
        let TT = dT.spec,
          wT = TT && TT.plugin.domEventHandlers,
          yT = TT && TT.plugin.domEventObservers;
        if (wT)
          for (let rT in wT) {
            let TT = wT[rT];
            TT && NT(rT).handlers.push(Vd(dT.value, TT))
          }
        if (yT)
          for (let rT in yT) {
            let TT = yT[rT];
            TT && NT(rT).observers.push(Vd(dT.value, TT))
          }
      }
      for (let dT in Sd) NT(dT).handlers.push(Sd[dT]);
      for (let dT in Ad) NT(dT).observers.push(Ad[dT]);
      return wT
    }
    const md = [{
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
      Wd = "dthko",
      Bd = [16, 17, 18, 20, 91, 92, 224, 225];

    function Fd(TT) {
      return .7 * Math.max(0, TT) + 8
    }
    class Rd {
      constructor(TT, wT, NT, yT) {
        this.view = TT, this.startEvent = wT, this.style = NT, this.mustSelect = yT, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = wT, this.scrollParents = QT(TT.contentDOM), this.atoms = TT.state.facet(yN).map((wT => wT(TT)));
        let rT = TT.contentDOM.ownerDocument;
        rT.addEventListener("mousemove", this.move = this.move.bind(this)), rT.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = wT.shiftKey, this.multiple = TT.state.facet(dT.k.allowMultipleSelections) && function(TT, wT) {
          let NT = TT.state.facet(ew);
          return NT.length ? NT[0](wT) : kT.mac ? wT.metaKey : wT.ctrlKey
        }(TT, wT), this.dragging = !(! function(TT, wT) {
          let {
            main: NT
          } = TT.state.selection;
          if (NT.empty) return !1;
          let dT = zT(TT.root);
          if (!dT || 0 == dT.rangeCount) return !0;
          let yT = dT.getRangeAt(0).getClientRects();
          for (let rT = 0; rT < yT.length; rT++) {
            let TT = yT[rT];
            if (TT.left <= wT.clientX && TT.right >= wT.clientX && TT.top <= wT.clientY && TT.bottom >= wT.clientY) return !0
          }
          return !1
        }(TT, wT) || 1 != bd(wT)) && null
      }
      start(TT) {
        !1 === this.dragging && this.select(TT)
      }
      move(TT) {
        if (0 == TT.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (wT = this.startEvent, NT = TT, Math.max(Math.abs(wT.clientX - NT.clientX), Math.abs(wT.clientY - NT.clientY)) < 10)) return;
        var wT, NT;
        this.select(this.lastEvent = TT);
        let dT = 0,
          yT = 0,
          rT = 0,
          xT = 0,
          YT = this.view.win.innerWidth,
          GT = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: rT,
          right: YT
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: xT,
          bottom: GT
        } = this.scrollParents.y.getBoundingClientRect());
        let oT = GN(this.view);
        TT.clientX - oT.left <= rT + 6 ? dT = -Fd(rT - TT.clientX) : TT.clientX + oT.right >= YT - 6 && (dT = Fd(TT.clientX - YT)), TT.clientY - oT.top <= xT + 6 ? yT = -Fd(xT - TT.clientY) : TT.clientY + oT.bottom >= GT - 6 && (yT = Fd(TT.clientY - GT)), this.setScrollSpeed(dT, yT)
      }
      up(TT) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || TT.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let TT = this.view.contentDOM.ownerDocument;
        TT.removeEventListener("mousemove", this.move), TT.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(TT, wT) {
        this.scrollSpeed = {
          x: TT,
          y: wT
        }, TT || wT ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: TT,
          y: wT
        } = this.scrollSpeed;
        TT && this.scrollParents.x && (this.scrollParents.x.scrollLeft += TT, TT = 0), wT && this.scrollParents.y && (this.scrollParents.y.scrollTop += wT, wT = 0), (TT || wT) && this.view.win.scrollBy(TT, wT), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(TT) {
        let {
          view: wT
        } = this, NT = ON(this.atoms, this.style.get(TT, this.extend, this.multiple));
        !this.mustSelect && NT.eq(wT.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: NT,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(TT) {
        TT.transactions.some((TT => TT.isUserEvent("input.type"))) ? this.destroy() : this.style.update(TT) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const Sd = Object.create(null),
      Ad = Object.create(null),
      Dd = kT.ie && kT.ie_version < 15 || kT.ios && kT.webkit_version < 604;

    function Md(TT, wT, NT) {
      for (let dT of TT.facet(wT)) NT = dT(NT, TT);
      return NT
    }

    function ud(TT, wT) {
      wT = Md(TT.state, qw, wT);
      let NT, {
          state: yT
        } = TT,
        rT = 1,
        xT = yT.toText(wT),
        YT = xT.lines == yT.selection.Am.length;
      if (null != ed && yT.selection.Am.every((TT => TT.empty)) && ed == xT.toString()) {
        let TT = -1;
        NT = yT.changeByRange((NT => {
          let GT = yT.doc.lineAt(NT.from);
          if (GT.from == TT) return {
            range: NT
          };
          TT = GT.from;
          let oT = yT.toText((YT ? xT.line(rT++).text : wT) + yT.lineBreak);
          return {
            changes: {
              from: GT.from,
              insert: oT
            },
            range: dT.g.cursor(NT.from + oT.length)
          }
        }))
      } else NT = YT ? yT.changeByRange((TT => {
        let wT = xT.line(rT++);
        return {
          changes: {
            from: TT.from,
            to: TT.to,
            insert: wT.text
          },
          range: dT.g.cursor(TT.from + wT.length)
        }
      })) : yT.replaceSelection(xT);
      TT.dispatch(NT, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function fd(TT, wT, NT, yT) {
      if (1 == yT) return dT.g.cursor(wT, NT);
      if (2 == yT) return function(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          yT = TT.charCategorizer(wT),
          rT = TT.doc.lineAt(wT),
          xT = wT - rT.from;
        if (0 == rT.length) return dT.g.cursor(wT);
        0 == xT ? NT = 1 : xT == rT.length && (NT = -1);
        let YT = xT,
          GT = xT;
        NT < 0 ? YT = (0, dT.W)(rT.text, xT, !1) : GT = (0, dT.W)(rT.text, xT);
        let oT = yT(rT.text.slice(YT, GT));
        for (; YT > 0;) {
          let TT = (0, dT.W)(rT.text, YT, !1);
          if (yT(rT.text.slice(TT, YT)) != oT) break;
          YT = TT
        }
        for (; GT < rT.length;) {
          let TT = (0, dT.W)(rT.text, GT);
          if (yT(rT.text.slice(GT, TT)) != oT) break;
          GT = TT
        }
        return dT.g.range(YT + rT.from, GT + rT.from)
      }(TT.state, wT, NT);
      {
        let yT = TT.docView.lineAt(wT, NT),
          rT = TT.state.doc.lineAt(yT ? yT.posAtEnd : wT),
          xT = yT ? yT.posAtStart : rT.from,
          YT = yT ? yT.posAtEnd : rT.to;
        return YT < TT.state.doc.length && YT == rT.to && YT++, dT.g.range(xT, YT)
      }
    }
    Ad.scroll = TT => {
      TT.inputState.lastScrollTop = TT.scrollDOM.scrollTop, TT.inputState.lastScrollLeft = TT.scrollDOM.scrollLeft
    }, Ad.wheel = Ad.mousewheel = TT => {
      TT.inputState.lastWheelEvent = Date.now()
    }, Sd.keydown = (TT, wT) => (TT.inputState.setSelectionOrigin("select"), 27 == wT.keyCode && 0 != TT.inputState.tabFocusMode && (TT.inputState.tabFocusMode = Date.now() + 2e3), !1), Ad.touchstart = (TT, wT) => {
      let NT = TT.inputState,
        dT = wT.targetTouches[0];
      NT.lastTouchTime = Date.now(), dT && (NT.lastTouchX = dT.clientX, NT.lastTouchY = dT.clientY), NT.setSelectionOrigin("select.pointer")
    }, Ad.touchmove = TT => {
      TT.inputState.setSelectionOrigin("select.pointer")
    }, Sd.mousedown = (TT, wT) => {
      if (TT.observer.flush(), TT.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let NT = null;
      for (let dT of TT.state.facet(Ew))
        if (NT = dT(TT, wT), NT) break;
      if (NT || 0 != wT.button || (NT = function(TT, wT) {
          let NT = TT.posAndSideAtCoords({
              x: wT.clientX,
              y: wT.clientY
            }, !1),
            yT = bd(wT),
            rT = TT.state.selection;
          return {
            update(TT) {
              TT.docChanged && (NT.pos = TT.changes.mapPos(NT.pos), rT = rT.map(TT.changes))
            },
            get(wT, xT, YT) {
              let GT, oT = TT.posAndSideAtCoords({
                  x: wT.clientX,
                  y: wT.clientY
                }, !1),
                VT = fd(TT, oT.pos, oT.assoc, yT);
              if (NT.pos != oT.pos && !xT) {
                let wT = fd(TT, NT.pos, NT.assoc, yT),
                  rT = Math.min(wT.from, VT.from),
                  xT = Math.max(wT.to, VT.to);
                VT = rT < VT.from ? dT.g.range(rT, xT, VT.assoc) : dT.g.range(xT, rT, VT.assoc)
              }
              return xT ? rT.replaceRange(rT.main.extend(VT.from, VT.to, VT.assoc)) : YT && 1 == yT && rT.Am.length > 1 && (GT = function(TT, wT) {
                for (let NT = 0; NT < TT.Am.length; NT++) {
                  let {
                    from: yT,
                    to: rT
                  } = TT.Am[NT];
                  if (yT <= wT && rT >= wT) return dT.g.create(TT.Am.slice(0, NT).concat(TT.Am.slice(NT + 1)), TT.mainIndex == NT ? 0 : TT.mainIndex - (TT.mainIndex > NT ? 1 : 0))
                }
                return null
              }(rT, oT.pos)) ? GT : YT ? rT.addRange(VT) : dT.g.create([VT])
            }
          }
        }(TT, wT)), NT) {
        let dT = !TT.hasFocus;
        TT.inputState.startMouseSelection(new Rd(TT, wT, NT, dT)), dT && TT.observer.ignore((() => {
          Nw(TT.contentDOM);
          let wT = TT.root.activeElement;
          wT && !wT.contains(TT.contentDOM) && wT.blur()
        }));
        let yT = TT.inputState.mouseSelection;
        if (yT) return yT.start(wT), !1 === yT.dragging
      } else TT.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const kd = kT.ie && kT.ie_version <= 11;
    let Xd = null,
      Ud = 0,
      ld = 0;

    function bd(TT) {
      if (!kd) return TT.detail;
      let wT = Xd,
        NT = ld;
      return Xd = TT, ld = Date.now(), Ud = !wT || NT > Date.now() - 400 && Math.abs(wT.clientX - TT.clientX) < 2 && Math.abs(wT.clientY - TT.clientY) < 2 ? (Ud + 1) % 3 : 1
    }

    function gd(TT, wT, NT, dT) {
      if (!(NT = Md(TT.state, qw, NT))) return;
      let yT = TT.posAtCoords({
          x: wT.clientX,
          y: wT.clientY
        }, !1),
        {
          draggedContent: rT
        } = TT.inputState,
        xT = dT && rT && function(TT, wT) {
          let NT = TT.state.facet(Lw);
          return NT.length ? NT[0](wT) : kT.mac ? !wT.altKey : !wT.ctrlKey
        }(TT, wT) ? {
          from: rT.from,
          to: rT.to
        } : null,
        YT = {
          from: yT,
          insert: NT
        },
        GT = TT.state.changes(xT ? [xT, YT] : YT);
      TT.focus(), TT.dispatch({
        changes: GT,
        selection: {
          anchor: GT.mapPos(yT, -1),
          head: GT.mapPos(yT, 1)
        },
        userEvent: xT ? "move.drop" : "input.drop"
      }), TT.inputState.draggedContent = null
    }
    Sd.dragstart = (TT, wT) => {
      let {
        selection: {
          main: NT
        }
      } = TT.state;
      if (wT.target.draggable) {
        let yT = TT.docView.tile.nearest(wT.target);
        if (yT && yT.isWidget()) {
          let TT = yT.posAtStart,
            wT = TT + yT.length;
          (TT >= NT.to || wT <= NT.from) && (NT = dT.g.range(TT, wT))
        }
      }
      let {
        inputState: yT
      } = TT;
      return yT.mouseSelection && (yT.mouseSelection.dragging = !0), yT.draggedContent = NT, wT.dataTransfer && (wT.dataTransfer.setData("Text", Md(TT.state, zw, TT.state.sliceDoc(NT.from, NT.to))), wT.dataTransfer.effectAllowed = "copyMove"), !1
    }, Sd.dragend = TT => (TT.inputState.draggedContent = null, !1), Sd.drop = (TT, wT) => {
      if (!wT.dataTransfer) return !1;
      if (TT.state.readOnly) return !0;
      let NT = wT.dataTransfer.files;
      if (NT && NT.length) {
        let dT = Array(NT.length),
          yT = 0,
          rT = () => {
            ++yT == NT.length && gd(TT, wT, dT.filter((TT => null != TT)).join(TT.state.lineBreak), !1)
          };
        for (let TT = 0; TT < NT.length; TT++) {
          let wT = new FileReader;
          wT.onerror = rT, wT.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(wT.result) || (dT[TT] = wT.result), rT()
          }, wT.readAsText(NT[TT])
        }
        return !0
      } {
        let NT = wT.dataTransfer.getData("Text");
        if (NT) return gd(TT, wT, NT, !0), !0
      }
      return !1
    }, Sd.paste = (TT, wT) => {
      if (TT.state.readOnly) return !0;
      TT.observer.flush();
      let NT = Dd ? null : wT.clipboardData;
      return NT ? (ud(TT, NT.getData("text/plain") || NT.getData("text/uri-list")), !0) : (function(TT) {
        let wT = TT.dom.parentNode;
        if (!wT) return;
        let NT = wT.appendChild(document.createElement("textarea"));
        NT.style.cssText = "position: fixed; left: -10000px; top: 10px", NT.focus(), setTimeout((() => {
          TT.focus(), NT.remove(), ud(TT, NT.value)
        }), 50)
      }(TT), !1)
    };
    let ed = null;
    Sd.copy = Sd.cut = (TT, wT) => {
      if (!aT(TT.contentDOM, TT.observer.selectionRange)) return !1;
      let {
        text: NT,
        Am: dT,
        linewise: yT
      } = function(TT) {
        let wT = [],
          NT = [],
          dT = !1;
        for (let yT of TT.selection.Am) yT.empty || (wT.push(TT.sliceDoc(yT.from, yT.to)), NT.push(yT));
        if (!wT.length) {
          let yT = -1;
          for (let {
              from: dT
            }
            of TT.selection.Am) {
            let rT = TT.doc.lineAt(dT);
            rT.number > yT && (wT.push(rT.text), NT.push({
              from: rT.from,
              to: Math.min(TT.doc.length, rT.to + 1)
            })), yT = rT.number
          }
          dT = !0
        }
        return {
          text: Md(TT, zw, wT.join(TT.lineBreak)),
          Am: NT,
          linewise: dT
        }
      }(TT.state);
      if (!NT && !yT) return !1;
      ed = yT ? NT : null, "cut" != wT.type || TT.state.readOnly || TT.dispatch({
        changes: dT,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let rT = Dd ? null : wT.clipboardData;
      return rT ? (rT.clearData(), rT.setData("text/plain", NT), !0) : (function(TT, wT) {
        let NT = TT.dom.parentNode;
        if (!NT) return;
        let dT = NT.appendChild(document.createElement("textarea"));
        dT.style.cssText = "position: fixed; left: -10000px; top: 10px", dT.value = wT, dT.focus(), dT.selectionEnd = wT.length, dT.selectionStart = 0, setTimeout((() => {
          dT.remove(), TT.focus()
        }), 50)
      }(TT, NT), !1)
    };
    const Ld = dT.c.define();

    function Ed(TT, wT) {
      let NT = [];
      for (let dT of TT.facet(Pw)) {
        let yT = dT(TT, wT);
        yT && NT.push(yT)
      }
      return NT.length ? TT.update({
        effects: NT,
        annotations: Ld.of(!0)
      }) : null
    }

    function cd(TT) {
      setTimeout((() => {
        let wT = TT.hasFocus;
        if (wT != TT.inputState.notifiedFocused) {
          let NT = Ed(TT.state, wT);
          NT ? TT.dispatch(NT) : TT.update([])
        }
      }), 10)
    }
    Ad.focus = TT => {
      TT.inputState.lastFocusTime = Date.now(), TT.scrollDOM.scrollTop || !TT.inputState.lastScrollTop && !TT.inputState.lastScrollLeft || (TT.scrollDOM.scrollTop = TT.inputState.lastScrollTop, TT.scrollDOM.scrollLeft = TT.inputState.lastScrollLeft), cd(TT)
    }, Ad.blur = TT => {
      TT.observer.clearSelectionRange(), cd(TT)
    }, Ad.compositionstart = Ad.compositionupdate = TT => {
      TT.observer.editContext || (null == TT.inputState.compositionFirstChange && (TT.inputState.compositionFirstChange = !0), TT.inputState.composing < 0 && (TT.inputState.composing = 0))
    }, Ad.compositionend = TT => {
      TT.observer.editContext || (TT.inputState.composing = -1, TT.inputState.compositionEndedAt = Date.now(), TT.inputState.compositionPendingKey = !0, TT.inputState.compositionPendingChange = TT.observer.pendingRecords().length > 0, TT.inputState.compositionFirstChange = null, kT.chrome && kT.android ? TT.observer.flushSoon() : TT.inputState.compositionPendingChange ? Promise.resolve().then((() => TT.observer.flush())) : setTimeout((() => {
        TT.inputState.composing < 0 && TT.docView.hasComposition && TT.update([])
      }), 50))
    }, Ad.contextmenu = TT => {
      TT.inputState.lastContextMenu = Date.now()
    }, Sd.beforeinput = (TT, wT) => {
      var NT, dT;
      if ("insertText" != wT.inputType && "insertCompositionText" != wT.inputType || (TT.inputState.insertingText = wT.data, TT.inputState.insertingTextAt = Date.now()), "insertReplacementText" == wT.inputType && TT.observer.editContext) {
        let dT = null === (NT = wT.dataTransfer) || void 0 === NT ? void 0 : NT.getData("text/plain"),
          yT = wT.getTargetRanges();
        if (dT && yT.length) {
          let wT = yT[0],
            NT = TT.posAtDOM(wT.startContainer, wT.startOffset),
            rT = TT.posAtDOM(wT.endContainer, wT.endOffset);
          return xd(TT, {
            from: NT,
            to: rT,
            insert: TT.state.toText(dT)
          }, null), !0
        }
      }
      let yT;
      if (kT.chrome && kT.android && (yT = md.find((TT => TT.inputType == wT.inputType))) && (TT.observer.delayAndroidKey(yT.key, yT.keyCode), "Backspace" == yT.key || "Delete" == yT.key)) {
        let wT = (null === (dT = window.visualViewport) || void 0 === dT ? void 0 : dT.height) || 0;
        setTimeout((() => {
          var NT;
          ((null === (NT = window.visualViewport) || void 0 === NT ? void 0 : NT.height) || 0) > wT + 10 && TT.hasFocus && (TT.contentDOM.blur(), TT.focus())
        }), 100)
      }
      return kT.ios && "deleteContentForward" == wT.inputType && TT.observer.flushSoon(), kT.safari && "insertText" == wT.inputType && TT.inputState.composing >= 0 && setTimeout((() => Ad.compositionend(TT, wT)), 20), !1
    };
    const Kd = new Set;
    const jd = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let Pd = !1;

    function qd() {
      Pd = !1
    }
    class zd {
      constructor(TT) {
        this.lineWrapping = TT, this.doc = dT.I.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(TT, wT) {
        let NT = this.doc.lineAt(wT).number - this.doc.lineAt(TT).number + 1;
        return this.lineWrapping && (NT += Math.max(0, Math.ceil((wT - TT - NT * this.lineLength * .5) / this.lineLength))), this.lineHeight * NT
      }
      heightForLine(TT) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((TT - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(TT) {
        return this.doc = TT, this
      }
      mustRefreshForWrapping(TT) {
        return jd.indexOf(TT) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(TT) {
        let wT = !1;
        for (let NT = 0; NT < TT.length; NT++) {
          let dT = TT[NT];
          dT < 0 ? NT++ : this.heightSamples[Math.floor(10 * dT)] || (wT = !0, this.heightSamples[Math.floor(10 * dT)] = !0)
        }
        return wT
      }
      refresh(TT, wT, NT, dT, yT, rT) {
        let xT = jd.indexOf(TT) > -1,
          YT = Math.abs(wT - this.lineHeight) > .3 || this.lineWrapping != xT || Math.abs(NT - this.charWidth) > .1;
        if (this.lineWrapping = xT, this.lineHeight = wT, this.charWidth = NT, this.textHeight = dT, this.lineLength = yT, YT) {
          this.heightSamples = {};
          for (let TT = 0; TT < rT.length; TT++) {
            let wT = rT[TT];
            wT < 0 ? TT++ : this.heightSamples[Math.floor(10 * wT)] = !0
          }
        }
        return YT
      }
    }
    class sd {
      constructor(TT, wT) {
        this.from = TT, this.heights = wT, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class pd {
      constructor(TT, wT, NT, dT, yT) {
        this.from = TT, this.length = wT, this.top = NT, this.height = dT, this._content = yT
      }
      get type() {
        return "number" == typeof this._content ? LT.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof KT ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(TT) {
        let wT = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(TT._content) ? TT._content : [TT]);
        return new pd(this.from, this.length + TT.length, this.top, this.height + TT.height, wT)
      }
    }
    var nd = function(TT) {
      return TT[TT.ByPos = 0] = "ByPos", TT[TT.ByHeight = 1] = "ByHeight", TT[TT.ByPosNoHeight = 2] = "ByPosNoHeight", TT
    }(nd || (nd = {}));
    const vd = .001;
    class Jd {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = TT, this.height = wT, this.flags = NT
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(TT) {
        this.flags = (TT ? 2 : 0) | -3 & this.flags
      }
      setHeight(TT) {
        this.height != TT && (Math.abs(this.height - TT) > vd && (Pd = !0), this.height = TT)
      }
      replace(TT, wT, NT) {
        return Jd.of(NT)
      }
      decomposeLeft(TT, wT) {
        wT.push(this)
      }
      decomposeRight(TT, wT) {
        wT.push(this)
      }
      applyChanges(TT, wT, NT, dT) {
        let yT = this,
          rT = NT.doc;
        for (let xT = dT.length - 1; xT >= 0; xT--) {
          let {
            fromA: YT,
            toA: GT,
            fromB: oT,
            toB: VT
          } = dT[xT], hT = yT.lineAt(YT, nd.ByPosNoHeight, NT.setDoc(wT), 0, 0), mT = hT.to >= GT ? hT : yT.lineAt(GT, nd.ByPosNoHeight, NT, 0, 0);
          for (VT += mT.to - GT, GT = mT.to; xT > 0 && hT.from <= dT[xT - 1].toA;) YT = dT[xT - 1].fromA, oT = dT[xT - 1].fromB, xT--, YT < hT.from && (hT = yT.lineAt(YT, nd.ByPosNoHeight, NT, 0, 0));
          oT += hT.from - YT, YT = hT.from;
          let WT = Ty.build(NT.setDoc(rT), TT, oT, VT);
          yT = Od(yT, yT.replace(YT, GT, WT))
        }
        return yT.updateHeight(NT, 0)
      }
      static empty() {
        return new Id(0, 0, 0)
      }
      static of (TT) {
        if (1 == TT.length) return TT[0];
        let wT = 0,
          NT = TT.length,
          dT = 0,
          yT = 0;
        for (;;)
          if (wT == NT)
            if (dT > 2 * yT) {
              let yT = TT[wT - 1];
              yT.break ? TT.splice(--wT, 1, yT.left, null, yT.right) : TT.splice(--wT, 1, yT.left, yT.right), NT += 1 + yT.break, dT -= yT.size
            } else {
              if (!(yT > 2 * dT)) break;
              {
                let wT = TT[NT];
                wT.break ? TT.splice(NT, 1, wT.left, null, wT.right) : TT.splice(NT, 1, wT.left, wT.right), NT += 2 + wT.break, yT -= wT.size
              }
            }
        else if (dT < yT) {
          let NT = TT[wT++];
          NT && (dT += NT.size)
        } else {
          let wT = TT[--NT];
          wT && (yT += wT.size)
        }
        let rT = 0;
        return null == TT[wT - 1] ? (rT = 1, wT--) : null == TT[wT] && (rT = 1, NT++), new Qd(Jd.of(TT.slice(0, wT)), rT, Jd.of(TT.slice(NT)))
      }
    }

    function Od(TT, wT) {
      return TT == wT ? TT : (TT.constructor != wT.constructor && (Pd = !0), wT)
    }
    Jd.prototype.size = 1;
    const Cd = ET.replace({});
    class Zd extends Jd {
      constructor(TT, wT, NT) {
        super(TT, wT), this.deco = NT, this.spaceAbove = 0
      }
      mainBlock(TT, wT) {
        return new pd(wT, this.length, TT + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(TT, wT, NT, dT) {
        return this.spaceAbove && TT < NT + this.spaceAbove ? new pd(dT, 0, NT, this.spaceAbove, Cd) : this.mainBlock(NT, dT)
      }
      lineAt(TT, wT, NT, dT, yT) {
        let rT = this.mainBlock(dT, yT);
        return this.spaceAbove ? this.blockAt(0, NT, dT, yT).join(rT) : rT
      }
      forEachLine(TT, wT, NT, dT, yT, rT) {
        TT <= yT + this.length && wT >= yT && rT(this.lineAt(0, nd.ByPos, NT, dT, yT))
      }
      setMeasuredHeight(TT) {
        let wT = TT.heights[TT.index++];
        wT < 0 ? (this.spaceAbove = -wT, wT = TT.heights[TT.index++]) : this.spaceAbove = 0, this.setHeight(wT)
      }
      updateHeight(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = arguments.length > 3 ? arguments[3] : void 0;
        return NT && NT.from <= wT && NT.more && this.setMeasuredHeight(NT), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class Id extends Zd {
      constructor(TT, wT, NT) {
        super(TT, wT, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = NT
      }
      mainBlock(TT, wT) {
        return new pd(wT, this.length, TT + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(TT, wT, NT) {
        let dT = NT[0];
        return 1 == NT.length && (dT instanceof Id || dT instanceof td && 4 & dT.flags) && Math.abs(this.length - dT.length) < 10 ? (dT instanceof td ? dT = new Id(dT.length, this.height, this.spaceAbove) : dT.height = this.height, this.outdated || (dT.outdated = !1), dT) : Jd.of(NT)
      }
      updateHeight(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dT = arguments.length > 3 ? arguments[3] : void 0;
        return dT && dT.from <= wT && dT.more ? this.setMeasuredHeight(dT) : (NT || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, TT.heightForLine(this.length - this.collapsed)) + this.breaks * TT.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class td extends Jd {
      constructor(TT) {
        super(TT, 0)
      }
      heightMetrics(TT, wT) {
        let NT, dT = TT.doc.lineAt(wT).number,
          yT = TT.doc.lineAt(wT + this.length).number,
          rT = yT - dT + 1,
          xT = 0;
        if (TT.lineWrapping) {
          let wT = Math.min(this.height, TT.lineHeight * rT);
          NT = wT / rT, this.length > rT + 1 && (xT = (this.height - wT) / (this.length - rT - 1))
        } else NT = this.height / rT;
        return {
          firstLine: dT,
          lastLine: yT,
          perLine: NT,
          perChar: xT
        }
      }
      blockAt(TT, wT, NT, dT) {
        let {
          firstLine: yT,
          lastLine: rT,
          perLine: xT,
          perChar: YT
        } = this.heightMetrics(wT, dT);
        if (wT.lineWrapping) {
          let yT = dT + (TT < wT.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (TT - NT) / this.height)) * this.length)),
            rT = wT.doc.lineAt(yT),
            GT = xT + rT.length * YT,
            oT = Math.max(NT, TT - GT / 2);
          return new pd(rT.from, rT.length, oT, GT, 0)
        } {
          let dT = Math.max(0, Math.min(rT - yT, Math.floor((TT - NT) / xT))),
            {
              from: YT,
              length: GT
            } = wT.doc.line(yT + dT);
          return new pd(YT, GT, NT + xT * dT, xT, 0)
        }
      }
      lineAt(TT, wT, NT, dT, yT) {
        if (wT == nd.ByHeight) return this.blockAt(TT, NT, dT, yT);
        if (wT == nd.ByPosNoHeight) {
          let {
            from: wT,
            to: dT
          } = NT.doc.lineAt(TT);
          return new pd(wT, dT - wT, 0, 0, 0)
        }
        let {
          firstLine: rT,
          perLine: xT,
          perChar: YT
        } = this.heightMetrics(NT, yT), GT = NT.doc.lineAt(TT), oT = xT + GT.length * YT, VT = GT.number - rT, hT = dT + xT * VT + YT * (GT.from - yT - VT);
        return new pd(GT.from, GT.length, Math.max(dT, Math.min(hT, dT + this.height - oT)), oT, 0)
      }
      forEachLine(TT, wT, NT, dT, yT, rT) {
        TT = Math.max(TT, yT), wT = Math.min(wT, yT + this.length);
        let {
          firstLine: xT,
          perLine: YT,
          perChar: GT
        } = this.heightMetrics(NT, yT);
        for (let oT = TT, VT = dT; oT <= wT;) {
          let wT = NT.doc.lineAt(oT);
          if (oT == TT) {
            let NT = wT.number - xT;
            VT += YT * NT + GT * (TT - yT - NT)
          }
          let dT = YT + GT * wT.length;
          rT(new pd(wT.from, wT.length, VT, dT, 0)), VT += dT, oT = wT.to + 1
        }
      }
      replace(TT, wT, NT) {
        let dT = this.length - wT;
        if (dT > 0) {
          let TT = NT[NT.length - 1];
          TT instanceof td ? NT[NT.length - 1] = new td(TT.length + dT) : NT.push(null, new td(dT - 1))
        }
        if (TT > 0) {
          let wT = NT[0];
          wT instanceof td ? NT[0] = new td(TT + wT.length) : NT.unshift(new td(TT - 1), null)
        }
        return Jd.of(NT)
      }
      decomposeLeft(TT, wT) {
        wT.push(new td(TT - 1), null)
      }
      decomposeRight(TT, wT) {
        wT.push(null, new td(this.length - TT - 1))
      }
      updateHeight(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dT = arguments.length > 3 ? arguments[3] : void 0,
          yT = wT + this.length;
        if (dT && dT.from <= wT + this.length && dT.more) {
          let NT = [],
            rT = Math.max(wT, dT.from),
            xT = -1;
          for (dT.from > wT && NT.push(new td(dT.from - wT - 1).updateHeight(TT, wT)); rT <= yT && dT.more;) {
            let wT = TT.doc.lineAt(rT).length;
            NT.length && NT.push(null);
            let yT = dT.heights[dT.index++],
              YT = 0;
            yT < 0 && (YT = -yT, yT = dT.heights[dT.index++]), -1 == xT ? xT = yT : Math.abs(yT - xT) >= vd && (xT = -2);
            let GT = new Id(wT, yT, YT);
            GT.outdated = !1, NT.push(GT), rT += wT + 1
          }
          rT <= yT && NT.push(null, new td(yT - rT).updateHeight(TT, rT));
          let YT = Jd.of(NT);
          return (xT < 0 || Math.abs(YT.height - this.height) >= vd || Math.abs(xT - this.heightMetrics(TT, wT).perLine) >= vd) && (Pd = !0), Od(this, YT)
        }
        return (NT || this.outdated) && (this.setHeight(TT.heightForGap(wT, wT + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class Qd extends Jd {
      constructor(TT, wT, NT) {
        super(TT.length + wT + NT.length, TT.height + NT.height, wT | (TT.outdated || NT.outdated ? 2 : 0)), this.left = TT, this.right = NT, this.size = TT.size + NT.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(TT, wT, NT, dT) {
        let yT = NT + this.left.height;
        return TT < yT ? this.left.blockAt(TT, wT, NT, dT) : this.right.blockAt(TT, wT, yT, dT + this.left.length + this.break)
      }
      lineAt(TT, wT, NT, dT, yT) {
        let rT = dT + this.left.height,
          xT = yT + this.left.length + this.break,
          YT = wT == nd.ByHeight ? TT < rT : TT < xT,
          GT = YT ? this.left.lineAt(TT, wT, NT, dT, yT) : this.right.lineAt(TT, wT, NT, rT, xT);
        if (this.break || (YT ? GT.to < xT : GT.from > xT)) return GT;
        let oT = wT == nd.ByPosNoHeight ? nd.ByPosNoHeight : nd.ByPos;
        return YT ? GT.join(this.right.lineAt(xT, oT, NT, rT, xT)) : this.left.lineAt(xT, oT, NT, dT, yT).join(GT)
      }
      forEachLine(TT, wT, NT, dT, yT, rT) {
        let xT = dT + this.left.height,
          YT = yT + this.left.length + this.break;
        if (this.break) TT < YT && this.left.forEachLine(TT, wT, NT, dT, yT, rT), wT >= YT && this.right.forEachLine(TT, wT, NT, xT, YT, rT);
        else {
          let GT = this.lineAt(YT, nd.ByPos, NT, dT, yT);
          TT < GT.from && this.left.forEachLine(TT, GT.from - 1, NT, dT, yT, rT), GT.to >= TT && GT.from <= wT && rT(GT), wT > GT.to && this.right.forEachLine(GT.to + 1, wT, NT, xT, YT, rT)
        }
      }
      replace(TT, wT, NT) {
        let dT = this.left.length + this.break;
        if (wT < dT) return this.balanced(this.left.replace(TT, wT, NT), this.right);
        if (TT > this.left.length) return this.balanced(this.left, this.right.replace(TT - dT, wT - dT, NT));
        let yT = [];
        TT > 0 && this.decomposeLeft(TT, yT);
        let rT = yT.length;
        for (let xT of NT) yT.push(xT);
        if (TT > 0 && Hd(yT, rT - 1), wT < this.length) {
          let TT = yT.length;
          this.decomposeRight(wT, yT), Hd(yT, TT)
        }
        return Jd.of(yT)
      }
      decomposeLeft(TT, wT) {
        let NT = this.left.length;
        if (TT <= NT) return this.left.decomposeLeft(TT, wT);
        wT.push(this.left), this.break && (NT++, TT >= NT && wT.push(null)), TT > NT && this.right.decomposeLeft(TT - NT, wT)
      }
      decomposeRight(TT, wT) {
        let NT = this.left.length,
          dT = NT + this.break;
        if (TT >= dT) return this.right.decomposeRight(TT - dT, wT);
        TT < NT && this.left.decomposeRight(TT, wT), this.break && TT < dT && wT.push(null), wT.push(this.right)
      }
      balanced(TT, wT) {
        return TT.size > 2 * wT.size || wT.size > 2 * TT.size ? Jd.of(this.break ? [TT, null, wT] : [TT, wT]) : (this.left = Od(this.left, TT), this.right = Od(this.right, wT), this.setHeight(TT.height + wT.height), this.outdated = TT.outdated || wT.outdated, this.size = TT.size + wT.size, this.length = TT.length + this.break+wT.length, this)
      }
      updateHeight(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dT = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: yT,
            right: rT
          } = this,
          xT = wT + yT.length + this.break,
          YT = null;
        return dT && dT.from <= wT + yT.length && dT.more ? YT = yT = yT.updateHeight(TT, wT, NT, dT) : yT.updateHeight(TT, wT, NT), dT && dT.from <= xT + rT.length && dT.more ? YT = rT = rT.updateHeight(TT, xT, NT, dT) : rT.updateHeight(TT, xT, NT), YT ? this.balanced(yT, rT) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function Hd(TT, wT) {
      let NT, dT;
      null == TT[wT] && (NT = TT[wT - 1]) instanceof td && (dT = TT[wT + 1]) instanceof td && TT.splice(wT - 1, 3, new td(NT.length + 1 + dT.length))
    }
    class Ty {
      constructor(TT, wT) {
        this.pos = TT, this.oracle = wT, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = TT
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(TT, wT) {
        if (this.lineStart > -1) {
          let TT = Math.min(wT, this.lineEnd),
            NT = this.nodes[this.nodes.length - 1];
          NT instanceof Id ? NT.length += TT - this.pos : (TT > this.pos || !this.isCovered) && this.nodes.push(new Id(TT - this.pos, -1, 0)), this.writtenTo = TT, wT > TT && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = wT
      }
      point(TT, wT, NT) {
        if (TT < wT || NT.heightRelevant) {
          let dT = NT.widget ? NT.widget.estimatedHeight : 0,
            yT = NT.widget ? NT.widget.lineBreaks : 0;
          dT < 0 && (dT = this.oracle.lineHeight);
          let rT = wT - TT;
          NT.block ? this.FrT(new Zd(rT, dT, NT)) : (rT || yT || dT >= 5) && this.addLineDeco(dT, yT, rT)
        } else wT > TT && this.span(TT, wT);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: TT,
          to: wT
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = TT, this.lineEnd = wT, this.writtenTo < TT && ((this.writtenTo < TT - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, TT - 1)), this.nodes.push(null)), this.pos > TT && this.nodes.push(new Id(this.pos - TT, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(TT, wT) {
        let NT = new td(wT - TT);
        return this.oracle.doc.lineAt(TT).to == wT && (NT.flags |= 4), NT
      }
      ensureLine() {
        this.enterLine();
        let TT = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (TT instanceof Id) return TT;
        let wT = new Id(0, -1, 0);
        return this.nodes.push(wT), wT
      }
      FrT(TT) {
        this.enterLine();
        let wT = TT.deco;
        wT && wT.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(TT), this.writtenTo = this.pos = this.pos + TT.length, wT && wT.endSide > 0 && (this.covering = TT)
      }
      addLineDeco(TT, wT, NT) {
        let dT = this.ensureLine();
        dT.length += NT, dT.collapsed += NT, dT.widgetHeight = Math.max(dT.widgetHeight, TT), dT.breaks += wT, this.writtenTo = this.pos = this.pos + NT
      }
      finish(TT) {
        let wT = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || wT instanceof Id || this.isCovered ? (this.writtenTo < this.pos || null == wT) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new Id(0, -1, 0));
        let NT = TT;
        for (let dT of this.nodes) dT instanceof Id && dT.updateHeight(this.oracle, NT), NT += dT ? dT.length : 1;
        return this.nodes
      }
      static build(TT, wT, NT, yT) {
        let rT = new Ty(NT, TT);
        return dT.y.spans(wT, NT, yT, rT, 0), rT.finish(NT)
      }
    }
    class wy {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(TT, wT, NT, dT) {
        (TT < wT || NT && NT.heightRelevant || dT && dT.heightRelevant) && PT(TT, wT, this.changes, 5)
      }
    }

    function Ny(TT, wT) {
      let NT = TT.getBoundingClientRect(),
        dT = TT.ownerDocument,
        yT = dT.defaultView || window,
        rT = Math.max(0, NT.left),
        xT = Math.min(yT.innerWidth, NT.right),
        YT = Math.max(0, NT.top),
        GT = Math.min(yT.innerHeight, NT.bottom);
      for (let oT = TT.parentNode; oT && oT != dT.body;)
        if (1 == oT.nodeType) {
          let wT = oT,
            NT = window.getComputedStyle(wT);
          if ((wT.scrollHeight > wT.clientHeight || wT.scrollWidth > wT.clientWidth) && "visible" != NT.overflow) {
            let NT = wT.getBoundingClientRect();
            rT = Math.max(rT, NT.left), xT = Math.min(xT, NT.right), YT = Math.max(YT, NT.top), GT = Math.min(oT == TT.parentNode ? yT.innerHeight : GT, NT.bottom)
          }
          oT = "absolute" == NT.position || "fixed" == NT.position ? wT.offsetParent : wT.parentNode
        } else {
          if (11 != oT.nodeType) break;
          oT = oT.host
        } return {
        left: rT - NT.left,
        right: Math.max(rT, xT) - NT.left,
        top: YT - (NT.top + wT),
        bottom: Math.max(YT, GT) - (NT.top + wT)
      }
    }

    function dy(TT, wT) {
      let NT = TT.getBoundingClientRect();
      return {
        left: 0,
        right: NT.right - NT.left,
        top: wT,
        bottom: NT.bottom - (NT.top + wT)
      }
    }
    class yy {
      constructor(TT, wT, NT, dT) {
        this.from = TT, this.to = wT, this.size = NT, this.displaySize = dT
      }
      static same(TT, wT) {
        if (TT.length != wT.length) return !1;
        for (let NT = 0; NT < TT.length; NT++) {
          let dT = TT[NT],
            yT = wT[NT];
          if (dT.from != yT.from || dT.to != yT.to || dT.size != yT.size) return !1
        }
        return !0
      }
      draw(TT, wT) {
        return ET.replace({
          widget: new ry(this.displaySize * (wT ? TT.scaleY : TT.scaleX), wT)
        }).range(this.from, this.to)
      }
    }
    class ry extends eT {
      constructor(TT, wT) {
        super(), this.size = TT, this.vertical = wT
      }
      eq(TT) {
        return TT.size == this.size && TT.vertical == this.vertical
      }
      toDOM() {
        let TT = document.createElement("div");
        return this.vertical ? TT.style.height = this.size + "px" : (TT.style.width = this.size + "px", TT.style.height = "2px", TT.style.display = "inline-block"), TT
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class xy {
      constructor(TT, wT) {
        this.view = TT, this.state = wT, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = Vy, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = ow.LTR, this.BrT = [], this.mustEnforceCursorAssoc = !1;
        let NT = wT.facet(TN).some((TT => "function" != typeof TT && "cm-lineWrapping" == TT.class));
        this.heightOracle = new zd(NT), this.stateDeco = hy(wT), this.heightMap = Jd.empty().applyChanges(this.stateDeco, dT.I.empty, this.heightOracle.setDoc(wT.doc), [new VN(0, 0, 0, wT.doc.length)]);
        for (let dT = 0; dT < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); dT++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = ET.set(this.lineGaps.map((TT => TT.draw(this, !1)))), this.scrollParent = TT.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let TT = [this.viewport],
          {
            main: wT
          } = this.state.selection;
        for (let NT = 0; NT <= 1; NT++) {
          let dT = NT ? wT.head : wT.anchor;
          if (!TT.some((TT => {
              let {
                from: wT,
                to: NT
              } = TT;
              return dT >= wT && dT <= NT
            }))) {
            let {
              from: wT,
              to: NT
            } = this.lineBlockAt(dT);
            TT.push(new Yy(wT, NT))
          }
        }
        return this.viewports = TT.sort(((TT, wT) => TT.from - wT.from)), this.updateScaler()
      }
      updateScaler() {
        let TT = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? Vy : new my(this.heightOracle, this.heightMap, this.viewports), TT.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (TT => {
          this.viewportLines.push(Wy(TT, this.scaler))
        }))
      }
      update(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = TT.state;
        let NT = this.stateDeco;
        this.stateDeco = hy(this.state);
        let yT = TT.changedRanges,
          rT = VN.extendWithRanges(yT, function(TT, wT, NT) {
            let yT = new wy;
            return dT.y.compare(TT, wT, NT, yT, 0), yT.changes
          }(NT, this.stateDeco, TT ? TT.changes : dT.ChangeSet.empty(this.state.doc.length))),
          xT = this.heightMap.height,
          YT = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        qd(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, TT.startState.doc, this.heightOracle.setDoc(this.state.doc), rT), (this.heightMap.height != xT || Pd) && (TT.flags |= 2), YT ? (this.scrollAnchorPos = TT.changes.mapPos(YT.from, -1), this.scrollAnchorHeight = YT.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = xT);
        let GT = rT.length ? this.mapViewport(this.viewport, TT.changes) : this.viewport;
        (wT && (wT.range.head < GT.from || wT.range.head > GT.to) || !this.viewportIsAppropriate(GT)) && (GT = this.getViewport(0, wT));
        let oT = GT.from != this.viewport.from || GT.to != this.viewport.to;
        this.viewport = GT, TT.flags |= this.updateForViewport(), (oT || !TT.changes.empty || 2 & TT.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, TT.changes))), TT.flags |= this.computeVisibleRanges(TT.changes), wT && (this.scrollTarget = wT), !this.mustEnforceCursorAssoc && (TT.selectionSet || TT.focusChanged) && TT.view.lineWrapping && TT.state.selection.main.empty && TT.state.selection.main.assoc && !TT.state.facet(aw) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: TT
        } = this, wT = TT.contentDOM, NT = window.getComputedStyle(wT), yT = this.heightOracle, rT = NT.whiteSpace;
        this.defaultTextDirection = "rtl" == NT.direction ? ow.RTL : ow.LTR;
        let xT = this.heightOracle.mustRefreshForWrapping(rT) || "refresh" === this.mustMeasureContent,
          YT = wT.getBoundingClientRect(),
          GT = xT || this.mustMeasureContent || this.contentDOMHeight != YT.height;
        this.contentDOMHeight = YT.height, this.mustMeasureContent = !1;
        let oT = 0,
          VT = 0;
        if (YT.width && YT.height) {
          let {
            scaleX: TT,
            scaleY: NT
          } = tT(wT, YT);
          (TT > .005 && Math.abs(this.scaleX - TT) > .005 || NT > .005 && Math.abs(this.scaleY - NT) > .005) && (this.scaleX = TT, this.scaleY = NT, oT |= 16, xT = GT = !0)
        }
        let hT = (parseInt(NT.paddingTop) || 0) * this.scaleY,
          mT = (parseInt(NT.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == hT && this.paddingBottom == mT || (this.paddingTop = hT, this.paddingBottom = mT, oT |= 18), this.editorWidth != TT.scrollDOM.clientWidth && (yT.lineWrapping && (GT = !0), this.editorWidth = TT.scrollDOM.clientWidth, oT |= 16);
        let WT = QT(this.view.contentDOM, !1).y;
        WT != this.scrollParent && (this.scrollParent = WT, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let BT = this.getScrollOffset();
        this.scrollOffset != BT && (this.scrollAnchorHeight = -1, this.scrollOffset = BT), this.scrolledToBottom = rw(this.scrollParent || TT.win);
        let FT = (this.printing ? dy : Ny)(wT, this.paddingTop),
          RT = FT.top - this.pixelViewport.top,
          ST = FT.bottom - this.pixelViewport.bottom;
        this.pixelViewport = FT;
        let AT = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (AT != this.inView && (this.inView = AT, AT && (GT = !0)), !this.inView && !this.scrollTarget && ! function(TT) {
            let wT = TT.getBoundingClientRect(),
              NT = TT.ownerDocument.defaultView || window;
            return wT.left < NT.innerWidth && wT.right > 0 && wT.top < NT.innerHeight && wT.bottom > 0
          }(TT.dom)) return 0;
        let DT = YT.width;
        if (this.contentDOMWidth == DT && this.editorHeight == TT.scrollDOM.clientHeight || (this.contentDOMWidth = YT.width, this.editorHeight = TT.scrollDOM.clientHeight, oT |= 16), GT) {
          let wT = TT.docView.measureVisibleLineHeights(this.viewport);
          if (yT.mustRefreshForHeights(wT) && (xT = !0), xT || yT.lineWrapping && Math.abs(DT - this.contentDOMWidth) > yT.charWidth) {
            let {
              lineHeight: NT,
              charWidth: dT,
              textHeight: YT
            } = TT.docView.measureTextSize();
            xT = NT > 0 && yT.refresh(rT, NT, dT, YT, Math.max(5, DT / dT), wT), xT && (TT.docView.minWidth = 0, oT |= 16)
          }
          RT > 0 && ST > 0 ? VT = Math.max(RT, ST) : RT < 0 && ST < 0 && (VT = Math.min(RT, ST)), qd();
          for (let NT of this.viewports) {
            let rT = NT.from == this.viewport.from ? wT : TT.docView.measureVisibleLineHeights(NT);
            this.heightMap = (xT ? Jd.empty().applyChanges(this.stateDeco, dT.I.empty, this.heightOracle, [new VN(0, 0, 0, TT.state.doc.length)]) : this.heightMap).updateHeight(yT, 0, xT, new sd(NT.from, rT))
          }
          Pd && (oT |= 2)
        }
        let MT = !this.viewportIsAppropriate(this.viewport, VT) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return MT && (2 & oT && (oT |= this.updateScaler()), this.viewport = this.getViewport(VT, this.scrollTarget), oT |= this.updateForViewport()), (2 & oT || MT) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(xT ? [] : this.lineGaps, TT)), oT |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, TT.docView.enforceCursorAssoc()), oT
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(TT, wT) {
        let NT = .5 - Math.max(-.5, Math.min(.5, TT / 1e3 / 2)),
          dT = this.heightMap,
          yT = this.heightOracle,
          {
            visibleTop: rT,
            visibleBottom: xT
          } = this,
          YT = new Yy(dT.lineAt(rT - 1e3 * NT, nd.ByHeight, yT, 0, 0).from, dT.lineAt(xT + 1e3 * (1 - NT), nd.ByHeight, yT, 0, 0).to);
        if (wT) {
          let {
            head: TT
          } = wT.range;
          if (TT < YT.from || TT > YT.to) {
            let NT, rT = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              xT = dT.lineAt(TT, nd.ByPos, yT, 0, 0);
            NT = "center" == wT.y ? (xT.top + xT.bottom) / 2 - rT / 2 : "start" == wT.y || "nearest" == wT.y && TT < YT.from ? xT.top : xT.bottom - rT, YT = new Yy(dT.lineAt(NT - 500, nd.ByHeight, yT, 0, 0).from, dT.lineAt(NT + rT + 500, nd.ByHeight, yT, 0, 0).to)
          }
        }
        return YT
      }
      mapViewport(TT, wT) {
        let NT = wT.mapPos(TT.from, -1),
          dT = wT.mapPos(TT.to, 1);
        return new Yy(this.heightMap.lineAt(NT, nd.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(dT, nd.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(TT) {
        let {
          from: wT,
          to: NT
        } = TT, dT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: yT
        } = this.heightMap.lineAt(wT, nd.ByPos, this.heightOracle, 0, 0), {
          bottom: rT
        } = this.heightMap.lineAt(NT, nd.ByPos, this.heightOracle, 0, 0), {
          visibleTop: xT,
          visibleBottom: YT
        } = this;
        return (0 == wT || yT <= xT - Math.max(10, Math.min(-dT, 250))) && (NT == this.state.doc.length || rT >= YT + Math.max(10, Math.min(dT, 250))) && yT > xT - 2e3 && rT < YT + 2e3
      }
      mapLineGaps(TT, wT) {
        if (!TT.length || wT.empty) return TT;
        let NT = [];
        for (let dT of TT) wT.touchesRange(dT.from, dT.to) || NT.push(new yy(wT.mapPos(dT.from), wT.mapPos(dT.to), dT.size, dT.displaySize));
        return NT
      }
      ensureLineGaps(TT, wT) {
        let NT = this.heightOracle.lineWrapping,
          yT = NT ? 1e4 : 2e3,
          rT = yT >> 1,
          xT = yT << 1;
        if (this.defaultTextDirection != ow.LTR && !NT) return [];
        let YT = [],
          GT = (yT, xT, oT, VT) => {
            if (xT - yT < rT) return;
            let hT = this.state.selection.main,
              mT = [hT.from];
            hT.empty || mT.push(hT.to);
            for (let TT of mT)
              if (TT > yT && TT < xT) return GT(yT, TT - 10, oT, VT), void GT(TT + 10, xT, oT, VT);
            let WT = function(TT, wT) {
              for (let NT of TT)
                if (wT(NT)) return NT;
              return
            }(TT, (TT => TT.from >= oT.from && TT.to <= oT.to && Math.abs(TT.from - yT) < rT && Math.abs(TT.to - xT) < rT && !mT.some((wT => TT.from < wT && TT.to > wT))));
            if (!WT) {
              if (xT < oT.to && wT && NT && wT.BrT.some((TT => TT.from <= xT && TT.to >= xT))) {
                let TT = wT.moveToLineBoundary(dT.g.cursor(xT), !1, !0).head;
                TT > yT && (xT = TT)
              }
              let TT = this.gapSize(oT, yT, xT, VT);
              WT = new yy(yT, xT, TT, NT || TT < 2e6 ? TT : 2e6)
            }
            YT.push(WT)
          },
          oT = wT => {
            if (wT.length < xT || wT.type != LT.Text) return;
            let rT = function(TT, wT, NT) {
              let yT = [],
                rT = TT,
                xT = 0;
              dT.y.spans(NT, TT, wT, {
                span() {},
                point(TT, wT) {
                  TT > rT && (yT.push({
                    from: rT,
                    to: TT
                  }), xT += TT - rT), rT = wT
                }
              }, 20), rT < wT && (yT.push({
                from: rT,
                to: wT
              }), xT += wT - rT);
              return {
                total: xT,
                Am: yT
              }
            }(wT.from, wT.to, this.stateDeco);
            if (rT.total < xT) return;
            let YT, oT, VT = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (NT) {
              let TT, NT, dT = yT / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != VT) {
                let yT = oy(rT, VT),
                  xT = ((this.visibleBottom - this.visibleTop) / 2 + dT) / wT.height;
                TT = yT - xT, NT = yT + xT
              } else TT = (this.visibleTop - wT.top - dT) / wT.height, NT = (this.visibleBottom - wT.top + dT) / wT.height;
              YT = Gy(rT, TT), oT = Gy(rT, NT)
            } else {
              let NT = rT.total * this.heightOracle.charWidth,
                dT = yT * this.heightOracle.charWidth,
                xT = 0;
              if (NT > 2e6)
                for (let yT of TT) yT.from >= wT.from && yT.from < wT.to && yT.size != yT.displaySize && yT.from * this.heightOracle.charWidth + xT < this.pixelViewport.left && (xT = yT.size - yT.displaySize);
              let GT, hT, mT = this.pixelViewport.left + xT,
                WT = this.pixelViewport.right + xT;
              if (null != VT) {
                let TT = oy(rT, VT),
                  wT = ((WT - mT) / 2 + dT) / NT;
                GT = TT - wT, hT = TT + wT
              } else GT = (mT - dT) / NT, hT = (WT + dT) / NT;
              YT = Gy(rT, GT), oT = Gy(rT, hT)
            }
            YT > wT.from && GT(wT.from, YT, wT, rT), oT < wT.to && GT(oT, wT.to, wT, rT)
          };
        for (let dT of this.viewportLines) Array.isArray(dT.type) ? dT.type.forEach(oT) : oT(dT);
        return YT
      }
      gapSize(TT, wT, NT, dT) {
        let yT = oy(dT, NT) - oy(dT, wT);
        return this.heightOracle.lineWrapping ? TT.height * yT : dT.total * this.heightOracle.charWidth * yT
      }
      updateLineGaps(TT) {
        yy.same(TT, this.lineGaps) || (this.lineGaps = TT, this.lineGapDeco = ET.set(TT.map((TT => TT.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(TT) {
        let wT = this.stateDeco;
        this.lineGaps.length && (wT = wT.concat(this.lineGapDeco));
        let NT = [];
        dT.y.spans(wT, this.viewport.from, this.viewport.to, {
          span(TT, wT) {
            NT.push({
              from: TT,
              to: wT
            })
          },
          point() {}
        }, 20);
        let yT = 0;
        if (NT.length != this.BrT.length) yT = 12;
        else
          for (let dT = 0; dT < NT.length && !(8 & yT); dT++) {
            let wT = this.BrT[dT],
              rT = NT[dT];
            wT.from == rT.from && wT.to == rT.to || (yT |= 4, TT && TT.mapPos(wT.from, -1) == rT.from && TT.mapPos(wT.to, 1) == rT.to || (yT |= 8))
          }
        return this.BrT = NT, yT
      }
      lineBlockAt(TT) {
        return TT >= this.viewport.from && TT <= this.viewport.to && this.viewportLines.find((wT => wT.from <= TT && wT.to >= TT)) || Wy(this.heightMap.lineAt(TT, nd.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(TT) {
        return TT >= this.viewportLines[0].top && TT <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((wT => wT.top <= TT && wT.bottom >= TT)) || Wy(this.heightMap.lineAt(this.scaler.fromDOM(TT), nd.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(TT) {
        let wT = this.lineBlockAtHeight(TT + 8);
        return wT.from >= this.viewport.from || this.viewportLines[0].top - TT > 200 ? wT : this.viewportLines[0]
      }
      elementAtHeight(TT) {
        return Wy(this.heightMap.blockAt(this.scaler.fromDOM(TT), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class Yy {
      constructor(TT, wT) {
        this.from = TT, this.to = wT
      }
    }

    function Gy(TT, wT) {
      let {
        total: NT,
        Am: dT
      } = TT;
      if (wT <= 0) return dT[0].from;
      if (wT >= 1) return dT[dT.length - 1].to;
      let yT = Math.floor(NT * wT);
      for (let rT = 0;; rT++) {
        let {
          from: TT,
          to: wT
        } = dT[rT], NT = wT - TT;
        if (yT <= NT) return TT + yT;
        yT -= NT
      }
    }

    function oy(TT, wT) {
      let NT = 0;
      for (let {
          from: dT,
          to: yT
        }
        of TT.Am) {
        if (wT <= yT) {
          NT += wT - dT;
          break
        }
        NT += yT - dT
      }
      return NT / TT.total
    }
    const Vy = {
      toDOM: TT => TT,
      fromDOM: TT => TT,
      scale: 1,
      eq(TT) {
        return TT == this
      }
    };

    function hy(TT) {
      let wT = TT.facet(wN).filter((TT => "function" != typeof TT)),
        NT = TT.facet(dN).filter((TT => "function" != typeof TT));
      return NT.length && wT.push(dT.y.join(NT)), wT
    }
    class my {
      constructor(TT, wT, NT) {
        let dT = 0,
          yT = 0,
          rT = 0;
        this.viewports = NT.map((NT => {
          let {
            from: yT,
            to: rT
          } = NT, xT = wT.lineAt(yT, nd.ByPos, TT, 0, 0).top, YT = wT.lineAt(rT, nd.ByPos, TT, 0, 0).bottom;
          return dT += YT - xT, {
            from: yT,
            to: rT,
            top: xT,
            bottom: YT,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - dT) / (wT.height - dT);
        for (let xT of this.viewports) xT.domTop = rT + (xT.top - yT) * this.scale, rT = xT.domBottom = xT.domTop + (xT.bottom - xT.top), yT = xT.bottom
      }
      toDOM(TT) {
        for (let wT = 0, NT = 0, dT = 0;; wT++) {
          let yT = wT < this.viewports.length ? this.viewports[wT] : null;
          if (!yT || TT < yT.top) return dT + (TT - NT) * this.scale;
          if (TT <= yT.bottom) return yT.domTop + (TT - yT.top);
          NT = yT.bottom, dT = yT.domBottom
        }
      }
      fromDOM(TT) {
        for (let wT = 0, NT = 0, dT = 0;; wT++) {
          let yT = wT < this.viewports.length ? this.viewports[wT] : null;
          if (!yT || TT < yT.domTop) return NT + (TT - dT) / this.scale;
          if (TT <= yT.domBottom) return yT.top + (TT - yT.domTop);
          NT = yT.bottom, dT = yT.domBottom
        }
      }
      eq(TT) {
        return TT instanceof my && (this.scale == TT.scale && this.viewports.length == TT.viewports.length && this.viewports.every(((wT, NT) => wT.from == TT.viewports[NT].from && wT.to == TT.viewports[NT].to)))
      }
    }

    function Wy(TT, wT) {
      if (1 == wT.scale) return TT;
      let NT = wT.toDOM(TT.top),
        dT = wT.toDOM(TT.bottom);
      return new pd(TT.from, TT.length, NT, dT - NT, Array.isArray(TT._content) ? TT._content.map((TT => Wy(TT, wT))) : TT._content)
    }
    const By = dT.l.define({
        combine: TT => TT.join(" ")
      }),
      Fy = dT.l.define({
        combine: TT => TT.indexOf(!0) > -1
      }),
      Ry = yT.c.newName(),
      Sy = yT.c.newName(),
      Ay = yT.c.newName(),
      Dy = {
        "&light": "." + Sy,
        "&dark": "." + Ay
      };

    function My(TT, wT, NT) {
      return new yT.c(wT, {
        finish: wT => /&/.test(wT) ? wT.replace(/&\w*/, (wT => {
          if ("&" == wT) return TT;
          if (!NT || !NT[wT]) throw new RangeError(`Unsupported selector: ${wT}`);
          return NT[wT]
        })) : TT + " " + wT
      })
    }
    const uy = My("." + Ry, {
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
      }, Dy),
      fy = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      ky = kT.ie && kT.ie_version <= 11;
    class Xy {
      constructor(TT) {
        this.view = TT, this.active = !1, this.editContext = null, this.selectionRange = new HT, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = TT.contentDOM, this.observer = new MutationObserver((wT => {
          for (let TT of wT) this.queue.push(TT);
          (kT.ie && kT.ie_version <= 11 || kT.ios && TT.composing) && wT.some((TT => "childList" == TT.type && TT.removedNodes.length || "characterData" == TT.type && TT.oldValue.length > TT.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !kT.android || !1 === TT.constructor.EDIT_CONTEXT || kT.chrome && kT.chrome_version < 126 || (this.editContext = new by(TT), TT.state.facet(Cw) && (TT.contentDOM.editContext = this.editContext.editContext)), ky && (this.onCharData = TT => {
          this.queue.push({
            target: TT.target,
            type: "characterData",
            oldValue: TT.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.lD = this.lD.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var TT;
          (null === (TT = this.view.docView) || void 0 === TT ? void 0 : TT.lastUpdate) < Date.now() - 75 && this.lD()
        })), this.resizeScroll.observe(TT.scrollDOM)), this.addWindowListeners(this.win = TT.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((TT => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), TT.length > 0 && TT[TT.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((TT => {
          TT.length > 0 && TT[TT.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(TT) {
        this.view.inputState.runHandlers("scroll", TT), this.intersecting && this.view.measure()
      }
      onScroll(TT) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(TT)
      }
      lD() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(TT) {
        ("change" != TT.type && TT.type || TT.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(TT) {
        if (this.gapIntersection && (TT.length != this.gaps.length || this.gaps.some(((wT, NT) => wT != TT[NT])))) {
          this.gapIntersection.disconnect();
          for (let wT of TT) this.gapIntersection.observe(wT);
          this.gaps = TT
        }
      }
      onSelectionChange(TT) {
        let wT = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: NT
        } = this, dT = this.selectionRange;
        if (NT.state.facet(Cw) ? NT.root.activeElement != this.dom : !aT(this.dom, dT)) return;
        let yT = dT.anchorNode && NT.docView.tile.nearest(dT.anchorNode);
        yT && yT.isWidget() && yT.widget.ignoreEvent(TT) ? wT || (this.selectionChanged = !1) : (kT.ie && kT.ie_version <= 11 || kT.android && kT.chrome) && !NT.state.selection.main.empty && dT.focusNode && nT(dT.focusNode, dT.focusOffset, dT.anchorNode, dT.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: TT
        } = this, wT = zT(TT.root);
        if (!wT) return !1;
        let NT = kT.safari && 11 == TT.root.nodeType && TT.root.activeElement == this.dom && function(TT, wT) {
          if (wT.getComposedRanges) {
            let NT = wT.getComposedRanges(TT.root)[0];
            if (NT) return ly(TT, NT)
          }
          let NT = null;

          function dT(TT) {
            TT.preventDefault(), TT.stopImmediatePropagation(), NT = TT.getTargetRanges()[0]
          }
          return TT.contentDOM.addEventListener("beforeinput", dT, !0), TT.dom.ownerDocument.execCommand("indent"), TT.contentDOM.removeEventListener("beforeinput", dT, !0), NT ? ly(TT, NT) : null
        }(this.view, wT) || wT;
        if (!NT || this.selectionRange.eq(NT)) return !1;
        let dT = aT(this.dom, NT);
        return dT && !this.selectionChanged && TT.inputState.lastFocusTime > Date.now() - 200 && TT.inputState.lastTouchTime < Date.now() - 300 && function(TT, wT) {
          let NT = wT.focusNode,
            dT = wT.focusOffset;
          if (!NT || wT.anchorNode != NT || wT.anchorOffset != dT) return !1;
          for (dT = Math.min(dT, CT(NT));;)
            if (dT) {
              if (1 != NT.nodeType) return !1;
              let TT = NT.childNodes[dT - 1];
              "false" == TT.contentEditable ? dT-- : (NT = TT, dT = CT(NT))
            } else {
              if (NT == TT) return !0;
              dT = vT(NT), NT = NT.parentNode
            }
        }(this.dom, NT) ? (this.view.inputState.lastFocusTime = 0, TT.docView.updateSelection(), !1) : (this.selectionRange.setRange(NT), dT && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(TT, wT) {
        this.selectionRange.set(TT.node, TT.offset, wT.node, wT.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let TT = 0,
          wT = null;
        for (let NT = this.dom; NT;)
          if (1 == NT.nodeType) !wT && TT < this.scrollTargets.length && this.scrollTargets[TT] == NT ? TT++ : wT || (wT = this.scrollTargets.slice(0, TT)), wT && wT.push(NT), NT = NT.assignedSlot || NT.parentNode;
          else {
            if (11 != NT.nodeType) break;
            NT = NT.host
          } if (TT < this.scrollTargets.length && !wT && (wT = this.scrollTargets.slice(0, TT)), wT) {
          for (let TT of this.scrollTargets) TT.removeEventListener("scroll", this.onScroll);
          for (let TT of this.scrollTargets = wT) TT.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(TT) {
        if (!this.active) return TT();
        try {
          return this.stop(), TT()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, fy), ky && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), ky && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(TT, wT) {
        var NT;
        if (!this.delayedAndroidKey) {
          let TT = () => {
            let TT = this.delayedAndroidKey;
            if (TT) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = TT.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && TT.force && yw(this.dom, TT.key, TT.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(TT)
        }
        this.delayedAndroidKey && "Enter" != TT || (this.delayedAndroidKey = {
          key: TT,
          keyCode: wT,
          force: this.lastChange < Date.now() - 50 || !!(null === (NT = this.delayedAndroidKey) || void 0 === NT ? void 0 : NT.force)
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
        for (let TT of this.observer.takeRecords()) this.queue.push(TT);
        return this.queue
      }
      processRecords() {
        let TT = this.pendingRecords();
        TT.length && (this.queue = []);
        let wT = -1,
          NT = -1,
          dT = !1;
        for (let yT of TT) {
          let TT = this.readMutation(yT);
          TT && (TT.typeOver && (dT = !0), -1 == wT ? ({
            from: wT,
            to: NT
          } = TT) : (wT = Math.min(TT.from, wT), NT = Math.max(TT.to, NT)))
        }
        return {
          from: wT,
          to: NT,
          typeOver: dT
        }
      }
      readChange() {
        let {
          from: TT,
          to: wT,
          typeOver: NT
        } = this.processRecords(), dT = this.selectionChanged && aT(this.dom, this.selectionRange);
        if (TT < 0 && !dT) return null;
        TT > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let yT = new dd(this.view, TT, wT, NT);
        return this.view.docView.domChanged = {
          newSel: yT.newSel ? yT.newSel.main : null
        }, yT
      }
      flush() {
        let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        TT && this.readSelectionRange();
        let wT = this.readChange();
        if (!wT) return this.view.requestMeasure(), !1;
        let NT = this.view.state,
          dT = rd(this.view, wT);
        return this.view.state == NT && (wT.domChanged || wT.newSel && !Gd(this.view.state.selection, wT.newSel.main)) && this.view.update([]), dT
      }
      readMutation(TT) {
        let wT = this.view.docView.tile.nearest(TT.target);
        if (!wT || wT.isWidget()) return null;
        if (wT.markDirty("attributes" == TT.type), "childList" == TT.type) {
          let NT = Uy(wT, TT.previousSibling || TT.target.previousSibling, -1),
            dT = Uy(wT, TT.nextSibling || TT.target.nextSibling, 1);
          return {
            from: NT ? wT.posAfter(NT) : wT.posAtStart,
            to: dT ? wT.posBefore(dT) : wT.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == TT.type ? {
          from: wT.posAtStart,
          to: wT.posAtEnd,
          typeOver: TT.target.nodeValue == TT.oldValue
        } : null
      }
      setWindow(TT) {
        TT != this.win && (this.removeWindowListeners(this.win), this.win = TT, this.addWindowListeners(this.win))
      }
      addWindowListeners(TT) {
        TT.addEventListener("resize", this.lD), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : TT.addEventListener("beforeprint", this.onPrint), TT.addEventListener("scroll", this.onScroll), TT.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(TT) {
        TT.removeEventListener("scroll", this.onScroll), TT.removeEventListener("resize", this.lD), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : TT.removeEventListener("beforeprint", this.onPrint), TT.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(TT) {
        this.editContext && (this.editContext.update(TT), TT.startState.facet(Cw) != TT.state.facet(Cw) && (TT.view.contentDOM.editContext = TT.state.facet(Cw) ? this.editContext.editContext : null))
      }
      destroy() {
        var TT, wT, NT;
        this.stop(), null === (TT = this.intersection) || void 0 === TT || TT.disconnect(), null === (wT = this.gapIntersection) || void 0 === wT || wT.disconnect(), null === (NT = this.resizeScroll) || void 0 === NT || NT.disconnect();
        for (let dT of this.scrollTargets) dT.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function Uy(TT, wT, NT) {
      for (; wT;) {
        let dT = WN.get(wT);
        if (dT && dT.parent == TT) return dT;
        let yT = wT.parentNode;
        wT = yT != TT.dom ? yT : NT > 0 ? wT.nextSibling : wT.previousSibling
      }
      return null
    }

    function ly(TT, wT) {
      let NT = wT.startContainer,
        dT = wT.startOffset,
        yT = wT.endContainer,
        rT = wT.endOffset,
        xT = TT.docView.domAtPos(TT.state.selection.main.anchor, 1);
      return nT(xT.node, xT.offset, yT, rT) && ([NT, dT, yT, rT] = [yT, rT, NT, dT]), {
        anchorNode: NT,
        anchorOffset: dT,
        focusNode: yT,
        focusOffset: rT
      }
    }
    class by {
      constructor(TT) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(TT.state);
        let wT = this.editContext = new window.EditContext({
          text: TT.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, TT.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(TT.state.selection.main.head)
        });
        this.handlers.textupdate = NT => {
          let yT = TT.state.selection.main,
            {
              anchor: rT,
              head: xT
            } = yT,
            YT = this.toEditorPos(NT.updateRangeStart),
            GT = this.toEditorPos(NT.updateRangeEnd);
          TT.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: NT.updateRangeStart,
            editorBase: YT,
            drifted: !1
          });
          let oT = GT - YT > NT.text.length;
          YT == this.from && rT < this.from ? YT = rT : GT == this.to && rT > this.to && (GT = rT);
          let VT = Yd(TT.state.sliceDoc(YT, GT), NT.text, (oT ? yT.from : yT.to) - YT, oT ? "end" : null);
          if (!VT) {
            let wT = dT.g.single(this.toEditorPos(NT.selectionStart), this.toEditorPos(NT.selectionEnd));
            return void(Gd(wT, yT) || TT.dispatch({
              selection: wT,
              userEvent: "select"
            }))
          }
          let hT = {
            from: VT.from + YT,
            to: VT.toA + YT,
            insert: dT.I.of(NT.text.slice(VT.from, VT.toB).split("\n"))
          };
          if ((kT.mac || kT.android) && hT.from == xT - 1 && /^\. ?$/.test(NT.text) && "off" == TT.contentDOM.getAttribute("autocorrect") && (hT = {
              from: YT,
              to: GT,
              insert: dT.I.of([NT.text.replace(".", " ")])
            }), this.pendingContextChange = hT, !TT.state.readOnly) {
            let wT = this.to - this.from + (hT.to - hT.from + hT.insert.length);
            xd(TT, hT, dT.g.single(this.toEditorPos(NT.selectionStart, wT), this.toEditorPos(NT.selectionEnd, wT)))
          }
          this.pendingContextChange && (this.revertPending(TT.state), this.setSelection(TT.state)), hT.from < hT.to && !hT.insert.length && TT.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(wT.text.slice(Math.max(0, NT.updateRangeStart - 1), Math.min(wT.text.length, NT.updateRangeStart + 1))) && this.handlers.compositionend(NT)
        }, this.handlers.characterboundsupdate = NT => {
          let dT = [],
            yT = null;
          for (let wT = this.toEditorPos(NT.rangeStart), rT = this.toEditorPos(NT.rangeEnd); wT < rT; wT++) {
            let NT = TT.coordsForChar(wT);
            yT = NT && new DOMRect(NT.left, NT.top, NT.right - NT.left, NT.bottom - NT.top) || yT || new DOMRect, dT.push(yT)
          }
          wT.updateCharacterBounds(NT.rangeStart, dT)
        }, this.handlers.textformatupdate = wT => {
          let NT = [];
          for (let TT of wT.getTextFormats()) {
            let wT = TT.underlineStyle,
              dT = TT.underlineThickness;
            if (!/none/i.test(wT) && !/none/i.test(dT)) {
              let yT = this.toEditorPos(TT.rangeStart),
                rT = this.toEditorPos(TT.rangeEnd);
              if (yT < rT) {
                let TT = `text-decoration: underline ${/^[a-z]/.test(wT)?wT+" ":"Dashed"==wT?"dashed ":"Squiggle"==wT?"wavy ":""}${/thin/i.test(dT)?1:2}px`;
                NT.push(ET.mark({
                  attributes: {
                    style: TT
                  }
                }).range(yT, rT))
              }
            }
          }
          TT.dispatch({
            effects: Jw.of(ET.set(NT))
          })
        }, this.handlers.compositionstart = () => {
          TT.inputState.composing < 0 && (TT.inputState.composing = 0, TT.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (TT.inputState.composing = -1, TT.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: wT
            } = this.composing;
            this.composing = null, wT && this.reset(TT.state)
          }
        };
        for (let NT in this.handlers) wT.addEventListener(NT, this.handlers[NT]);
        this.measureReq = {
          read: TT => {
            this.editContext.updateControlBounds(TT.contentDOM.getBoundingClientRect());
            let wT = zT(TT.root);
            wT && wT.rangeCount && this.editContext.updateSelectionBounds(wT.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(TT) {
        let wT = 0,
          NT = !1,
          dT = this.pendingContextChange;
        return TT.changes.iterChanges(((yT, rT, xT, YT, GT) => {
          if (NT) return;
          let oT = GT.length - (rT - yT);
          if (dT && rT >= dT.to) {
            if (dT.from == yT && dT.to == rT && dT.insert.eq(GT)) return dT = this.pendingContextChange = null, wT += oT, void(this.to += oT);
            dT = null, this.revertPending(TT.state)
          }
          if (yT += wT, (rT += wT) <= this.from) this.from += oT, this.to += oT;
          else if (yT < this.to) {
            if (yT < this.from || rT > this.to || this.to - this.from + GT.length > 3e4) return void(NT = !0);
            this.editContext.updateText(this.toContextPos(yT), this.toContextPos(rT), GT.toString()), this.to += oT
          }
          wT += oT
        })), dT && !NT && this.revertPending(TT.state), !NT
      }
      update(TT) {
        let wT = this.pendingContextChange,
          NT = TT.startState.selection.main;
        this.composing && (this.composing.drifted || !TT.changes.touchesRange(NT.from, NT.to) && TT.transactions.some((TT => !TT.isUserEvent("input.type") && TT.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = TT.changes.mapPos(this.composing.editorBase)) : this.applyEdits(TT) && this.rangeIsValid(TT.state) ? (TT.docChanged || TT.selectionSet || wT) && this.setSelection(TT.state) : (this.pendingContextChange = null, this.reset(TT.state)), (TT.geometryChanged || TT.docChanged || TT.selectionSet) && TT.view.requestMeasure(this.measureReq)
      }
      resetRange(TT) {
        let {
          head: wT
        } = TT.selection.main;
        this.from = Math.max(0, wT - 1e4), this.to = Math.min(TT.doc.length, wT + 1e4)
      }
      reset(TT) {
        this.resetRange(TT), this.editContext.updateText(0, this.editContext.text.length, TT.doc.sliceString(this.from, this.to)), this.setSelection(TT)
      }
      revertPending(TT) {
        let wT = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(wT.from), this.toContextPos(wT.from + wT.insert.length), TT.doc.sliceString(wT.from, wT.to))
      }
      setSelection(TT) {
        let {
          main: wT
        } = TT.selection, NT = this.toContextPos(Math.max(this.from, Math.min(this.to, wT.anchor))), dT = this.toContextPos(wT.head);
        this.editContext.selectionStart == NT && this.editContext.selectionEnd == dT || this.editContext.updateSelection(NT, dT)
      }
      rangeIsValid(TT) {
        let {
          head: wT
        } = TT.selection.main;
        return !(this.from > 0 && wT - this.from < 500 || this.to < TT.doc.length && this.to - wT < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        TT = Math.min(TT, wT);
        let NT = this.composing;
        return NT && NT.drifted ? NT.editorBase + (TT - NT.contextBase) : TT + this.from
      }
      toContextPos(TT) {
        let wT = this.composing;
        return wT && wT.drifted ? wT.contextBase + (TT - wT.editorBase) : TT - this.from
      }
      destroy() {
        for (let TT in this.handlers) this.editContext.removeEventListener(TT, this.handlers[TT])
      }
    }
    class gy {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get BrT() {
        return this.viewState.BrT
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
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var wT;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), TT.parent && TT.parent.appendChild(this.dom);
        let {
          dispatch: NT
        } = TT;
        this.dispatchTransactions = TT.dispatchTransactions || NT && (TT => TT.forEach((TT => NT(TT, this)))) || (TT => this.update(TT)), this.dispatch = this.dispatch.bind(this), this._root = TT.root || function(TT) {
          for (; TT;) {
            if (TT && (9 == TT.nodeType || 11 == TT.nodeType && TT.host)) return TT;
            TT = TT.assignedSlot || TT.parentNode
          }
          return null
        }(TT.parent) || document, this.viewState = new xy(this, TT.state || dT.k.create(TT)), TT.scrollTo && TT.scrollTo.is(vw) && (this.viewState.scrollTarget = TT.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(Iw).map((TT => new Qw(TT)));
        for (let dT of this.plugins) dT.update(this);
        this.observer = new Xy(this), this.inputState = new od(this), this.inputState.ensureHandlers(this.plugins), this.docView = new PN(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (wT = document.fonts) || void 0 === wT ? void 0 : wT.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        let yT = 1 == wT.length && wT[0] instanceof dT.L ? wT : 1 == wT.length && Array.isArray(wT[0]) ? wT[0] : [this.state.update(...wT)];
        this.dispatchTransactions(yT, this)
      }
      update(TT) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let wT, NT = !1,
          yT = !1,
          rT = this.state;
        for (let dT of TT) {
          if (dT.startState != rT) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          rT = dT.state
        }
        if (this.destroyed) return void(this.viewState.state = rT);
        let xT = this.hasFocus,
          YT = 0,
          GT = null;
        TT.some((TT => TT.annotation(Ld))) ? (this.inputState.notifiedFocused = xT, YT = 1) : xT != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = xT, GT = Ed(rT, xT), GT || (YT = 1));
        let oT = this.observer.delayedAndroidKey,
          VT = null;
        if (oT ? (this.observer.clearDelayedAndroidKey(), VT = this.observer.readChange(), (VT && !this.state.doc.eq(rT.doc) || !this.state.selection.eq(rT.selection)) && (VT = null)) : this.observer.clear(), rT.facet(dT.k.phrases) != this.state.facet(dT.k.phrases)) return this.setState(rT);
        wT = hN.create(this, rT, TT), wT.flags |= YT;
        let hT = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let wT of TT) {
            if (hT && (hT = hT.map(wT.changes)), wT.scrollIntoView) {
              let {
                main: TT
              } = wT.state.selection, {
                x: NT,
                y: yT
              } = this.state.facet(gy.cursorScrollMargin);
              hT = new nw(TT.empty ? TT : dT.g.cursor(TT.head, TT.head > TT.anchor ? -1 : 1), "nearest", "nearest", yT, NT)
            }
            for (let TT of wT.effects) TT.is(vw) && (hT = TT.value.clip(this.state))
          }
          this.viewState.update(wT, hT), this.bidiCache = Ey.update(this.bidiCache, wT.changes), wT.empty || (this.updatePlugins(wT), this.inputState.update(wT)), NT = this.docView.update(wT), this.state.facet(oN) != this.styleModules && this.mountStyles(), yT = this.updateAttrs(), this.showAnnouncements(TT), this.docView.updateSelection(NT, TT.some((TT => TT.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (wT.startState.facet(By) != wT.state.facet(By) && (this.viewState.mustMeasureContent = !0), (NT || yT || hT || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), NT && this.docViewUpdate(), !wT.empty)
          for (let dT of this.state.facet(Kw)) try {
            dT(wT)
          } catch (mT) {
            Ow(this.state, mT, "update listener")
          }(GT || VT) && Promise.resolve().then((() => {
            GT && this.state == GT.startState && this.dispatch(GT), VT && !rd(this, VT) && oT.force && yw(this.contentDOM, oT.key, oT.keyCode)
          }))
      }
      setState(TT) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = TT);
        this.updateState = 2;
        let wT = this.hasFocus;
        try {
          for (let TT of this.plugins) TT.destroy(this);
          this.viewState = new xy(this, TT), this.plugins = TT.facet(Iw).map((TT => new Qw(TT))), this.pluginMap.clear();
          for (let TT of this.plugins) TT.update(this);
          this.docView.destroy(), this.docView = new PN(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        wT && this.focus(), this.requestMeasure()
      }
      updatePlugins(TT) {
        let wT = TT.startState.facet(Iw),
          NT = TT.state.facet(Iw);
        if (wT != NT) {
          let dT = [];
          for (let yT of NT) {
            let NT = wT.indexOf(yT);
            if (NT < 0) dT.push(new Qw(yT));
            else {
              let wT = this.plugins[NT];
              wT.mustUpdate = TT, dT.push(wT)
            }
          }
          for (let wT of this.plugins) wT.mustUpdate != TT && wT.destroy(this);
          this.plugins = dT, this.pluginMap.clear()
        } else
          for (let dT of this.plugins) dT.mustUpdate = TT;
        for (let dT = 0; dT < this.plugins.length; dT++) this.plugins[dT].update(this);
        wT != NT && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let wT of this.plugins) {
          let NT = wT.value;
          if (NT && NT.docViewUpdate) try {
            NT.docViewUpdate(this)
          } catch (TT) {
            Ow(this.state, TT, "doc view update listener")
          }
        }
      }
      measure() {
        let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, TT && this.observer.forceFlush();
        let wT = null,
          NT = this.viewState.scrollParent,
          dT = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: yT,
            scrollAnchorHeight: rT
          } = this.viewState;
        Math.abs(dT - this.viewState.scrollOffset) > 1 && (rT = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let TT = 0;; TT++) {
            if (rT < 0)
              if (rw(NT || this.win)) yT = -1, rT = this.viewState.heightMap.height;
              else {
                let TT = this.viewState.scrollAnchorAt(dT);
                yT = TT.from, rT = TT.top
              } this.updateState = 1;
            let YT = this.viewState.measure();
            if (!YT && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (TT > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let GT = [];
            4 & YT || ([this.measureRequests, GT] = [GT, this.measureRequests]);
            let oT = GT.map((TT => {
                try {
                  return TT.read(this)
                } catch (wT) {
                  return Ow(this.state, wT), Ly
                }
              })),
              VT = hN.create(this, this.state, []),
              hT = !1;
            VT.flags |= YT, wT ? wT.flags |= YT : wT = VT, this.updateState = 2, VT.empty || (this.updatePlugins(VT), this.inputState.update(VT), this.updateAttrs(), hT = this.docView.update(VT), hT && this.docViewUpdate());
            for (let TT = 0; TT < GT.length; TT++)
              if (oT[TT] != Ly) try {
                let wT = GT[TT];
                wT.write && wT.write(oT[TT], this)
              } catch (xT) {
                Ow(this.state, xT)
              }
            if (hT && this.docView.updateSelection(!0), !VT.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, rT = -1;
                  continue
                } {
                  let TT = ((yT < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(yT).top) - rT) / this.scaleY;
                  if ((TT > 1 || TT < -1) && (NT == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    dT += TT, NT ? NT.scrollTop += TT : this.win.scrollBy(0, TT), rT = -1;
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
        if (wT && !wT.empty)
          for (let YT of this.state.facet(Kw)) YT(wT)
      }
      get themeClasses() {
        return Ry + " " + (this.state.facet(Fy) ? Ay : Sy) + " " + this.state.facet(By)
      }
      updateAttrs() {
        let TT = iy(this, Hw, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          wT = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(Cw) ? "true" : "false",
            class: "cm-content",
            style: `${kT.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (wT["aria-readonly"] = "true"), iy(this, TN, wT);
        let NT = this.observer.ignore((() => {
          let NT = bT(this.contentDOM, this.contentAttrs, wT),
            dT = bT(this.dom, this.editorAttrs, TT);
          return NT || dT
        }));
        return this.editorAttrs = TT, this.contentAttrs = wT, NT
      }
      showAnnouncements(TT) {
        let wT = !0;
        for (let NT of TT)
          for (let TT of NT.effects)
            if (TT.is(gy.announce)) {
              wT && (this.announceDOM.textContent = ""), wT = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = TT.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(oN);
        let TT = this.state.facet(gy.cspNonce);
        yT.c.mount(this.root, this.styleModules.concat(uy).reverse(), TT ? {
          nonce: TT
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(TT) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), TT) {
          if (this.measureRequests.indexOf(TT) > -1) return;
          if (null != TT.key)
            for (let wT = 0; wT < this.measureRequests.length; wT++)
              if (this.measureRequests[wT].key === TT.key) return void(this.measureRequests[wT] = TT);
          this.measureRequests.push(TT)
        }
      }
      plugin(TT) {
        let wT = this.pluginMap.get(TT);
        return (void 0 === wT || wT && wT.plugin != TT) && this.pluginMap.set(TT, wT = this.plugins.find((wT => wT.plugin == TT)) || null), wT && wT.update(this).value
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
      elementAtHeight(TT) {
        return this.readMeasured(), this.viewState.elementAtHeight(TT)
      }
      lineBlockAtHeight(TT) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(TT)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(TT) {
        return this.viewState.lineBlockAt(TT)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(TT, wT, NT) {
        return CN(this, TT, vN(this, TT, wT, NT))
      }
      moveByGroup(TT, wT) {
        return CN(this, TT, vN(this, TT, wT, (wT => function(TT, wT, NT) {
          let yT = TT.state.charCategorizer(wT),
            rT = yT(NT);
          return TT => {
            let wT = yT(TT);
            return rT == dT.f.Space && (rT = wT), rT == wT
          }
        }(this, TT.head, wT))))
      }
      visualLineSide(TT, wT) {
        let NT = this.bidiSpans(TT),
          yT = this.textDirectionAt(TT.from),
          rT = NT[wT ? NT.length - 1 : 0];
        return dT.g.cursor(rT.side(wT, yT) + TT.from, rT.forward(!wT, yT) ? 1 : -1)
      }
      moveToLineBoundary(TT, wT) {
        return function(TT, wT, NT, yT) {
          let rT = nN(TT, wT.head, wT.assoc || -1),
            xT = yT && rT.type == LT.Text && (TT.lineWrapping || rT.widgetLineBreaks) ? TT.coordsAtPos(wT.assoc < 0 && wT.head > rT.from ? wT.head - 1 : wT.head) : null;
          if (xT) {
            let wT = TT.dom.getBoundingClientRect(),
              yT = TT.textDirectionAt(rT.from),
              YT = TT.posAtCoords({
                x: NT == (yT == ow.LTR) ? wT.right - 1 : wT.left + 1,
                y: (xT.top + xT.bottom) / 2
              });
            if (null != YT) return dT.g.cursor(YT, NT ? -1 : 1)
          }
          return dT.g.cursor(NT ? rT.to : rT.from, NT ? -1 : 1)
        }(this, TT, wT, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(TT, wT, NT) {
        return CN(this, TT, function(TT, wT, NT, yT) {
          let rT = wT.head,
            xT = NT ? 1 : -1;
          if (rT == (NT ? TT.state.doc.length : 0)) return dT.g.cursor(rT, wT.assoc);
          let YT, GT = wT.goalColumn,
            oT = TT.contentDOM.getBoundingClientRect(),
            VT = TT.coordsAtPos(rT, wT.assoc || ((wT.empty ? NT : wT.head == wT.from) ? 1 : -1)),
            hT = TT.documentTop;
          if (VT) null == GT && (GT = VT.left - oT.left), YT = xT < 0 ? VT.top : VT.bottom;
          else {
            let wT = TT.viewState.lineBlockAt(rT);
            null == GT && (GT = Math.min(oT.right - oT.left, TT.defaultCharacterWidth * (rT - wT.from))), YT = (xT < 0 ? wT.top : wT.bottom) + hT
          }
          let mT = oT.left + GT,
            WT = TT.viewState.heightOracle.textHeight >> 1,
            BT = null !== yT && void 0 !== yT ? yT : WT;
          for (let FT = 0;; FT += WT) {
            let wT = YT + (BT + FT) * xT,
              yT = IN(TT, {
                x: mT,
                y: wT
              }, !1, xT);
            if (NT ? wT > oT.bottom : wT < oT.top) return dT.g.cursor(yT.pos, yT.assoc);
            let rT = TT.coordsAtPos(yT.pos, yT.assoc),
              VT = rT ? (rT.top + rT.bottom) / 2 : 0;
            if (!rT || (NT ? VT > YT : VT < YT)) return dT.g.cursor(yT.pos, yT.assoc, void 0, GT)
          }
        }(this, TT, wT, NT))
      }
      domAtPos(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(TT, wT)
      }
      posAtDOM(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(TT, wT)
      }
      posAtCoords(TT) {
        let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let NT = IN(this, TT, wT);
        return NT && NT.pos
      }
      posAndSideAtCoords(TT) {
        let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), IN(this, TT, wT)
      }
      coordsAtPos(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let NT = this.docView.coordsAt(TT, wT);
        if (!NT || NT.left == NT.right) return NT;
        let dT = this.state.doc.lineAt(TT),
          yT = this.bidiSpans(dT);
        return ZT(NT, yT[Dw.find(yT, TT - dT.from, -1, wT)].dir == ow.LTR == wT > 0)
      }
      coordsForChar(TT) {
        return this.readMeasured(), this.docView.coordsForChar(TT)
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
      textDirectionAt(TT) {
        return !this.state.facet(sw) || TT < this.viewport.from || TT > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(TT))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(TT) {
        if (TT.length > ey) return Uw(TT.length);
        let wT, NT = this.textDirectionAt(TT.from);
        for (let yT of this.bidiCache)
          if (yT.from == TT.from && yT.dir == NT && (yT.fresh || Mw(yT.isolates, wT = xN(this, TT)))) return yT.order;
        wT || (wT = xN(this, TT));
        let dT = Xw(TT.text, NT, wT);
        return this.bidiCache.push(new Ey(TT.from, TT.to, NT, wT, !0, dT)), dT
      }
      get hasFocus() {
        var TT;
        return (this.dom.ownerDocument.hasFocus() || kT.safari && (null === (TT = this.inputState) || void 0 === TT ? void 0 : TT.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          Nw(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(TT) {
        this._root != TT && (this._root = TT, this.observer.setWindow((9 == TT.nodeType ? TT : TT.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let TT of this.plugins) TT.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var NT, yT, rT, xT;
        return vw.of(new nw("number" == typeof TT ? dT.g.cursor(TT) : TT, null !== (NT = wT.y) && void 0 !== NT ? NT : "nearest", null !== (yT = wT.x) && void 0 !== yT ? yT : "nearest", null !== (rT = wT.yMargin) && void 0 !== rT ? rT : 5, null !== (xT = wT.xMargin) && void 0 !== xT ? xT : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: TT,
          scrollLeft: wT
        } = this.scrollDOM, NT = this.viewState.scrollAnchorAt(TT);
        return vw.of(new nw(dT.g.cursor(NT.from), "start", "start", NT.top - TT, wT, !0))
      }
      setTabFocusMode(TT) {
        null == TT ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof TT ? this.inputState.tabFocusMode = TT ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + TT)
      }
      static domEventHandlers(TT) {
        return tw.define((() => ({})), {
          eventHandlers: TT
        })
      }
      static domEventObservers(TT) {
        return tw.define((() => ({})), {
          eventObservers: TT
        })
      }
      static theme(TT, wT) {
        let NT = yT.c.newName(),
          dT = [By.of(NT), oN.of(My(`.${NT}`, TT))];
        return wT && wT.dark && dT.push(Fy.of(!0)), dT
      }
      static baseTheme(TT) {
        return dT.r.lowest(oN.of(My("." + Ry, TT, Dy)))
      }
      static findFromDOM(TT) {
        var wT;
        let NT = TT.querySelector(".cm-content"),
          dT = NT && WN.get(NT) || WN.get(TT);
        return (null === (wT = null === dT || void 0 === dT ? void 0 : dT.root) || void 0 === wT ? void 0 : wT.view) || null
      }
    }
    gy.styleModule = oN, gy.inputHandler = jw, gy.clipboardInputFilter = qw, gy.clipboardOutputFilter = zw, gy.scrollHandler = pw, gy.focusChangeEffect = Pw, gy.perLineTextDirection = sw, gy.exceptionSink = iw, gy.updateListener = Kw, gy.editable = Cw, gy.mouseSelectionStyle = Ew, gy.dragMovesSelection = Lw, gy.clickAddsSelectionRange = ew, gy.sd = wN, gy.blockWrappers = NN, gy.outerDecorations = dN, gy.atomicRanges = yN, gy.bidiIsolatedRanges = rN, gy.cursorScrollMargin = dT.l.define({
      combine: TT => {
        let wT = 5,
          NT = 5;
        for (let dT of TT) "number" == typeof dT ? wT = NT = dT : ({
          x: wT,
          y: NT
        } = dT);
        return {
          x: wT,
          y: NT
        }
      }
    }), gy.scrollMargins = YN, gy.darkTheme = Fy, gy.cspNonce = dT.l.define({
      combine: TT => TT.length ? TT[0] : ""
    }), gy.contentAttributes = TN, gy.editorAttributes = Hw, gy.lineWrapping = gy.contentAttributes.of({
      class: "cm-lineWrapping"
    }), gy.announce = dT.B.define();
    const ey = 4096,
      Ly = {};
    class Ey {
      constructor(TT, wT, NT, dT, yT, rT) {
        this.from = TT, this.to = wT, this.dir = NT, this.isolates = dT, this.fresh = yT, this.order = rT
      }
      static update(TT, wT) {
        if (wT.empty && !TT.some((TT => TT.fresh))) return TT;
        let NT = [],
          dT = TT.length ? TT[TT.length - 1].dir : ow.LTR;
        for (let yT = Math.max(0, TT.length - 10); yT < TT.length; yT++) {
          let rT = TT[yT];
          rT.dir != dT || wT.touchesRange(rT.from, rT.to) || NT.push(new Ey(wT.mapPos(rT.from, 1), wT.mapPos(rT.to, -1), rT.dir, rT.isolates, !1, rT.order))
        }
        return NT
      }
    }

    function iy(TT, wT, NT) {
      for (let dT = TT.state.facet(wT), yT = dT.length - 1; yT >= 0; yT--) {
        let wT = dT[yT],
          rT = "function" == typeof wT ? wT(TT) : wT;
        rT && XT(rT, NT)
      }
      return NT
    }
    const cy = kT.mac ? "mac" : kT.windows ? "win" : kT.linux ? "linux" : "key";

    function Ky(TT, wT, NT) {
      return wT.altKey && (TT = "Alt-" + TT), wT.ctrlKey && (TT = "Ctrl-" + TT), wT.metaKey && (TT = "Meta-" + TT), !1 !== NT && wT.shiftKey && (TT = "Shift-" + TT), TT
    }
    const jy = dT.r.default(gy.domEventHandlers({
        keydown: (TT, wT) => vy(zy(wT.state), TT, wT, "editor")
      })),
      Py = dT.l.define({
        enables: jy
      }),
      qy = new WeakMap;

    function zy(TT) {
      let wT = TT.facet(Py),
        NT = qy.get(wT);
      return NT || qy.set(wT, NT = function(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cy,
          NT = Object.create(null),
          dT = Object.create(null),
          yT = (TT, wT) => {
            let NT = dT[TT];
            if (null == NT) dT[TT] = wT;
            else if (NT != wT) throw new Error("Key binding " + TT + " is used both as a regular binding and as a multi-stroke prefix")
          },
          rT = (TT, dT, rT, xT, YT) => {
            var GT, oT;
            let VT = NT[TT] || (NT[TT] = Object.create(null)),
              hT = dT.split(/ (?!$)/).map((TT => function(TT, wT) {
                const NT = TT.split(/-(?!$)/);
                let dT, yT, rT, xT, YT = NT[NT.length - 1];
                "Space" == YT && (YT = " ");
                for (let GT = 0; GT < NT.length - 1; ++GT) {
                  const TT = NT[GT];
                  if (/^(cmd|meta|m)$/i.test(TT)) xT = !0;
                  else if (/^a(lt)?$/i.test(TT)) dT = !0;
                  else if (/^(c|ctrl|control)$/i.test(TT)) yT = !0;
                  else if (/^s(hift)?$/i.test(TT)) rT = !0;
                  else {
                    if (!/^mod$/i.test(TT)) throw new Error("Unrecognized modifier name: " + TT);
                    "mac" == wT ? xT = !0 : yT = !0
                  }
                }
                return dT && (YT = "Alt-" + YT), yT && (YT = "Ctrl-" + YT), xT && (YT = "Meta-" + YT), rT && (YT = "Shift-" + YT), YT
              }(TT, wT)));
            for (let wT = 1; wT < hT.length; wT++) {
              let NT = hT.slice(0, wT).join(" ");
              yT(NT, !0), VT[NT] || (VT[NT] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [wT => {
                  let dT = ay = {
                    view: wT,
                    prefix: NT,
                    scope: TT
                  };
                  return setTimeout((() => {
                    ay == dT && (ay = null)
                  }), py), !0
                }]
              })
            }
            let mT = hT.join(" ");
            yT(mT, !1);
            let WT = VT[mT] || (VT[mT] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (oT = null === (GT = VT._any) || void 0 === GT ? void 0 : GT.run) || void 0 === oT ? void 0 : oT.slice()) || []
            });
            rT && WT.run.push(rT), xT && (WT.preventDefault = !0), YT && (WT.stopPropagation = !0)
          };
        for (let xT of TT) {
          let TT = xT.scope ? xT.scope.split(" ") : ["editor"];
          if (xT.any)
            for (let wT of TT) {
              let TT = NT[wT] || (NT[wT] = Object.create(null));
              TT._any || (TT._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: dT
              } = xT;
              for (let wT in TT) TT[wT].run.push((TT => dT(TT, ny)))
            }
          let dT = xT[wT] || xT.key;
          if (dT)
            for (let wT of TT) rT(wT, dT, xT.run, xT.preventDefault, xT.stopPropagation), xT.shift && rT(wT, "Shift-" + dT, xT.shift, xT.preventDefault, xT.stopPropagation)
        }
        return NT
      }(wT.reduce(((TT, wT) => TT.concat(wT)), []))), NT
    }

    function sy(TT, wT, NT) {
      return vy(zy(TT.state), wT, TT, NT)
    }
    let ay = null;
    const py = 4e3;
    let ny = null;

    function vy(TT, wT, NT, yT) {
      ny = wT;
      let oT = function(TT) {
          var wT = !(YT && TT.metaKey && TT.shiftKey && !TT.ctrlKey && !TT.altKey || GT && TT.shiftKey && TT.key && 1 == TT.key.length || "Unidentified" == TT.key) && TT.key || (TT.shiftKey ? xT : rT)[TT.keyCode] || TT.key || "Unidentified";
          return "Esc" == wT && (wT = "Escape"), "Del" == wT && (wT = "Delete"), "Left" == wT && (wT = "ArrowLeft"), "Up" == wT && (wT = "ArrowUp"), "Right" == wT && (wT = "ArrowRight"), "Down" == wT && (wT = "ArrowDown"), wT
        }(wT),
        VT = (0, dT.M)(oT, 0),
        hT = (0, dT.O)(VT) == oT.length && " " != oT,
        mT = "",
        WT = !1,
        BT = !1,
        FT = !1;
      ay && ay.view == NT && ay.scope == yT && (mT = ay.prefix + " ", Bd.indexOf(wT.keyCode) < 0 && (BT = !0, ay = null));
      let RT, ST, AT = new Set,
        DT = TT => {
          if (TT) {
            for (let wT of TT.run)
              if (!AT.has(wT) && (AT.add(wT), wT(NT))) return TT.stopPropagation && (FT = !0), !0;
            TT.preventDefault && (TT.stopPropagation && (FT = !0), BT = !0)
          }
          return !1
        },
        MT = TT[yT];
      return MT && (DT(MT[mT + Ky(oT, wT, !hT)]) ? WT = !0 : !hT || !(wT.altKey || wT.metaKey || wT.ctrlKey) || kT.windows && wT.ctrlKey && wT.altKey || kT.mac && wT.altKey && !wT.ctrlKey && !wT.metaKey || !(RT = rT[wT.keyCode]) || RT == oT ? hT && wT.shiftKey && DT(MT[mT + Ky(oT, wT, !0)]) && (WT = !0) : (DT(MT[mT + Ky(RT, wT, !0)]) || wT.shiftKey && (ST = xT[wT.keyCode]) != oT && ST != RT && DT(MT[mT + Ky(ST, wT, !1)])) && (WT = !0), !WT && DT(MT._any) && (WT = !0)), BT && (WT = !0), WT && FT && wT.stopPropagation(), ny = null, WT
    }
    class Jy {
      constructor(TT, wT, NT, dT, yT) {
        this.className = TT, this.left = wT, this.top = NT, this.width = dT, this.height = yT
      }
      draw() {
        let TT = document.createElement("div");
        return TT.className = this.className, this.adjust(TT), TT
      }
      update(TT, wT) {
        return wT.className == this.className && (this.adjust(TT), !0)
      }
      adjust(TT) {
        TT.style.left = this.left + "px", TT.style.top = this.top + "px", null != this.width && (TT.style.width = this.width + "px"), TT.style.height = this.height + "px"
      }
      eq(TT) {
        return this.left == TT.left && this.top == TT.top && this.width == TT.width && this.height == TT.height && this.className == TT.className
      }
      static forRange(TT, wT, NT) {
        if (NT.empty) {
          let dT = TT.coordsAtPos(NT.head, NT.assoc || 1);
          if (!dT) return [];
          let yT = Oy(TT);
          return [new Jy(wT, dT.left - yT.left, dT.top - yT.top, null, dT.bottom - dT.top)]
        }
        return function(TT, wT, NT) {
          if (NT.to <= TT.viewport.from || NT.from >= TT.viewport.to) return [];
          let dT = Math.max(NT.from, TT.viewport.from),
            yT = Math.min(NT.to, TT.viewport.to),
            rT = TT.textDirection == ow.LTR,
            xT = TT.contentDOM,
            YT = xT.getBoundingClientRect(),
            GT = Oy(TT),
            oT = xT.querySelector(".cm-line"),
            VT = oT && window.getComputedStyle(oT),
            hT = YT.left + (VT ? parseInt(VT.paddingLeft) + Math.min(0, parseInt(VT.textIndent)) : 0),
            mT = YT.right - (VT ? parseInt(VT.paddingRight) : 0),
            WT = nN(TT, dT, 1),
            BT = nN(TT, yT, -1),
            FT = WT.type == LT.Text ? WT : null,
            RT = BT.type == LT.Text ? BT : null;
          FT && (TT.lineWrapping || WT.widgetLineBreaks) && (FT = Cy(TT, dT, 1, FT));
          RT && (TT.lineWrapping || BT.widgetLineBreaks) && (RT = Cy(TT, yT, -1, RT));
          if (FT && RT && FT.from == RT.from && FT.to == RT.to) return AT(DT(NT.from, NT.to, FT));
          {
            let wT = FT ? DT(NT.from, null, FT) : MT(WT, !1),
              dT = RT ? DT(null, NT.to, RT) : MT(BT, !0),
              yT = [];
            return (FT || WT).to < (RT || BT).from - (FT && RT ? 1 : 0) || WT.widgetLineBreaks > 1 && wT.bottom + TT.defaultLineHeight / 2 < dT.top ? yT.push(ST(hT, wT.bottom, mT, dT.top)) : wT.bottom < dT.top && TT.elementAtHeight((wT.bottom + dT.top) / 2).type == LT.Text && (wT.bottom = dT.top = (wT.bottom + dT.top) / 2), AT(wT).concat(yT).concat(AT(dT))
          }

          function ST(TT, NT, dT, yT) {
            return new Jy(wT, TT - GT.left, NT - GT.top, Math.max(0, dT - TT), yT - NT)
          }

          function AT(TT) {
            let {
              top: wT,
              bottom: NT,
              horizontal: dT
            } = TT, yT = [];
            for (let rT = 0; rT < dT.length; rT += 2) yT.push(ST(dT[rT], wT, dT[rT + 1], NT));
            return yT
          }

          function DT(wT, NT, dT) {
            let yT = 1e9,
              xT = -1e9,
              YT = [];

            function GT(wT, NT, GT, oT, VT) {
              let WT = TT.coordsAtPos(wT, wT == dT.to ? -2 : 2),
                BT = TT.coordsAtPos(GT, GT == dT.from ? 2 : -2);
              WT && BT && (yT = Math.min(WT.top, BT.top, yT), xT = Math.max(WT.bottom, BT.bottom, xT), VT == ow.LTR ? YT.push(rT && NT ? hT : WT.left, rT && oT ? mT : BT.right) : YT.push(!rT && oT ? hT : BT.left, !rT && NT ? mT : WT.right))
            }
            let oT = null !== wT && void 0 !== wT ? wT : dT.from,
              VT = null !== NT && void 0 !== NT ? NT : dT.to;
            for (let rT of TT.BrT)
              if (rT.to > oT && rT.from < VT)
                for (let dT = Math.max(rT.from, oT), yT = Math.min(rT.to, VT);;) {
                  let rT = TT.state.doc.lineAt(dT);
                  for (let xT of TT.bidiSpans(rT)) {
                    let TT = xT.from + rT.from,
                      YT = xT.to + rT.from;
                    if (TT >= yT) break;
                    YT > dT && GT(Math.max(TT, dT), null == wT && TT <= oT, Math.min(YT, yT), null == NT && YT >= VT, xT.dir)
                  }
                  if (dT = rT.to + 1, dT >= yT) break
                }
            return 0 == YT.length && GT(oT, null == wT, VT, null == NT, TT.textDirection), {
              top: yT,
              bottom: xT,
              horizontal: YT
            }
          }

          function MT(TT, wT) {
            let NT = YT.top + (wT ? TT.top : TT.bottom);
            return {
              top: NT,
              bottom: NT,
              horizontal: []
            }
          }
        }(TT, wT, NT)
      }
    }

    function Oy(TT) {
      let wT = TT.scrollDOM.getBoundingClientRect();
      return {
        left: (TT.textDirection == ow.LTR ? wT.left : wT.right - TT.scrollDOM.clientWidth * TT.scaleX) - TT.scrollDOM.scrollLeft * TT.scaleX,
        top: wT.top - TT.scrollDOM.scrollTop * TT.scaleY
      }
    }

    function Cy(TT, wT, NT, dT) {
      let yT = TT.coordsAtPos(wT, 2 * NT);
      if (!yT) return dT;
      let rT = TT.dom.getBoundingClientRect(),
        xT = (yT.top + yT.bottom) / 2,
        YT = TT.posAtCoords({
          x: rT.left + 1,
          y: xT
        }),
        GT = TT.posAtCoords({
          x: rT.right - 1,
          y: xT
        });
      return null == YT || null == GT ? dT : {
        from: Math.max(dT.from, Math.min(YT, GT)),
        to: Math.min(dT.to, Math.max(YT, GT))
      }
    }
    class Zy {
      constructor(TT, wT) {
        this.view = TT, this.layer = wT, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = TT.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), wT.above && this.dom.classList.add("cm-layer-above"), wT.class && this.dom.classList.add(wT.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(TT.state), TT.requestMeasure(this.measureReq), wT.mount && wT.mount(this.dom, TT)
      }
      update(TT) {
        TT.startState.facet(Iy) != TT.state.facet(Iy) && this.setOrder(TT.state), (this.layer.update(TT, this.dom) || TT.geometryChanged) && (this.scale(), TT.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(TT) {
        !1 !== this.layer.updateOnDocViewUpdate && TT.requestMeasure(this.measureReq)
      }
      setOrder(TT) {
        let wT = 0,
          NT = TT.facet(Iy);
        for (; wT < NT.length && NT[wT] != this.layer;) wT++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - wT)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: TT,
          scaleY: wT
        } = this.view;
        TT == this.scaleX && wT == this.scaleY || (this.scaleX = TT, this.scaleY = wT, this.dom.style.transform = `scale(${1/TT}, ${1/wT})`)
      }
      draw(TT) {
        if (TT.length != this.drawn.length || TT.some(((TT, wT) => {
            return NT = TT, dT = this.drawn[wT], !(NT.constructor == dT.constructor && NT.eq(dT));
            var NT, dT
          }))) {
          let wT = this.dom.firstChild,
            NT = 0;
          for (let dT of TT) dT.update && wT && dT.constructor && this.drawn[NT].constructor && dT.update(wT, this.drawn[NT]) ? (wT = wT.nextSibling, NT++) : this.dom.insertBefore(dT.draw(), wT);
          for (; wT;) {
            let TT = wT.nextSibling;
            wT.remove(), wT = TT
          }
          this.drawn = TT, kT.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const Iy = dT.l.define();

    function ty(TT) {
      return [tw.define((wT => new Zy(wT, TT))), Iy.of(TT)]
    }
    const Qy = dT.l.define({
      combine: TT => (0, dT.R)(TT, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (TT, wT) => Math.min(TT, wT),
        drawRangeCursor: (TT, wT) => TT || wT
      })
    });

    function Hy() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Qy.of(TT), wr, dr, yr, aw.of(!0)]
    }

    function Tr(TT) {
      return TT.startState.facet(Qy) != TT.state.facet(Qy)
    }
    const wr = ty({
      above: !0,
      markers(TT) {
        let {
          state: wT
        } = TT, NT = wT.facet(Qy), yT = [];
        for (let rT of wT.selection.Am) {
          let xT = rT == wT.selection.main;
          if (rT.empty || NT.drawRangeCursor && !(xT && kT.ios && NT.iosSelectionHandles)) {
            let wT = xT ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              NT = rT.empty ? rT : dT.g.cursor(rT.head, rT.assoc);
            for (let dT of Jy.forRange(TT, wT, NT)) yT.push(dT)
          }
        }
        return yT
      },
      update(TT, wT) {
        TT.transactions.some((TT => TT.selection)) && (wT.style.animationName = "cm-blink" == wT.style.animationName ? "cm-blink2" : "cm-blink");
        let NT = Tr(TT);
        return NT && Nr(TT.state, wT), TT.docChanged || TT.selectionSet || NT
      },
      mount(TT, wT) {
        Nr(wT.state, TT)
      },
      class: "cm-cursorLayer"
    });

    function Nr(TT, wT) {
      wT.style.animationDuration = TT.facet(Qy).cursorBlinkRate + "ms"
    }
    const dr = ty({
        above: !1,
        markers(TT) {
          let wT = [],
            {
              main: NT,
              Am: yT
            } = TT.state.selection;
          for (let dT of yT)
            if (!dT.empty)
              for (let NT of Jy.forRange(TT, "cm-selectionBackground", dT)) wT.push(NT);
          if (kT.ios && !NT.empty && TT.state.facet(Qy).iosSelectionHandles) {
            for (let yT of Jy.forRange(TT, "cm-selectionHandle cm-selectionHandle-start", dT.g.cursor(NT.from, 1))) wT.push(yT);
            for (let yT of Jy.forRange(TT, "cm-selectionHandle cm-selectionHandle-end", dT.g.cursor(NT.to, 1))) wT.push(yT)
          }
          return wT
        },
        update: (TT, wT) => TT.docChanged || TT.selectionSet || TT.viewportChanged || Tr(TT),
        class: "cm-selectionLayer"
      }),
      yr = dT.r.highest(gy.theme({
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
      rr = dT.B.define({
        map: (TT, wT) => null == TT ? null : wT.mapPos(TT)
      }),
      xr = dT.E.define({
        create: () => null,
        update: (TT, wT) => (null != TT && (TT = wT.changes.mapPos(TT)), wT.effects.reduce(((TT, wT) => wT.is(rr) ? wT.value : TT), TT))
      }),
      Yr = tw.fromClass(class {
        constructor(TT) {
          this.view = TT, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(TT) {
          var wT;
          let NT = TT.state.field(xr);
          null == NT ? null != this.cursor && (null === (wT = this.cursor) || void 0 === wT || wT.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (TT.startState.field(xr) != NT || TT.docChanged || TT.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: TT
          } = this, wT = TT.state.field(xr), NT = null != wT && TT.coordsAtPos(wT);
          if (!NT) return null;
          let dT = TT.scrollDOM.getBoundingClientRect();
          return {
            left: NT.left - dT.left + TT.scrollDOM.scrollLeft * TT.scaleX,
            top: NT.top - dT.top + TT.scrollDOM.scrollTop * TT.scaleY,
            height: NT.bottom - NT.top
          }
        }
        drawCursor(TT) {
          if (this.cursor) {
            let {
              scaleX: wT,
              scaleY: NT
            } = this.view;
            TT ? (this.cursor.style.left = TT.left / wT + "px", this.cursor.style.top = TT.top / NT + "px", this.cursor.style.height = TT.height / NT + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(TT) {
          this.view.state.field(xr) != TT && this.view.dispatch({
            effects: rr.of(TT)
          })
        }
      }, {
        eventObservers: {
          dragover(TT) {
            this.setDropPos(this.view.posAtCoords({
              x: TT.clientX,
              y: TT.clientY
            }))
          },
          dragleave(TT) {
            TT.target != this.view.contentDOM && this.view.contentDOM.contains(TT.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function Gr() {
      return [xr, Yr]
    }

    function or(TT, wT, NT, dT, yT) {
      wT.lastIndex = 0;
      for (let rT, xT = TT.iterRange(NT, dT), YT = NT; !xT.next().done; YT += xT.value.length)
        if (!xT.lineBreak)
          for (; rT = wT.exec(xT.value);) yT(YT + rT.index, rT)
    }
    class Vr {
      constructor(TT) {
        const {
          regexp: wT,
          decoration: NT,
          decorate: dT,
          boundary: yT,
          maxLength: rT = 1e3
        } = TT;
        if (!wT.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = wT, dT) this.addMatch = (TT, wT, NT, yT) => dT(yT, NT, NT + TT[0].length, TT, wT);
        else if ("function" == typeof NT) this.addMatch = (TT, wT, dT, yT) => {
          let rT = NT(TT, wT, dT);
          rT && yT(dT, dT + TT[0].length, rT)
        };
        else {
          if (!NT) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (TT, wT, dT, yT) => yT(dT, dT + TT[0].length, NT)
        }
        this.boundary = yT, this.maxLength = rT
      }
      createDeco(TT) {
        let wT = new dT.u,
          NT = wT.add.bind(wT);
        for (let {
            from: dT,
            to: yT
          }
          of
          function(TT, wT) {
            let NT = TT.BrT;
            if (1 == NT.length && NT[0].from == TT.viewport.from && NT[0].to == TT.viewport.to) return NT;
            let dT = [];
            for (let {
                from: yT,
                to: rT
              }
              of NT) yT = Math.max(TT.state.doc.lineAt(yT).from, yT - wT), rT = Math.min(TT.state.doc.lineAt(rT).to, rT + wT), dT.length && dT[dT.length - 1].to >= yT ? dT[dT.length - 1].to = rT : dT.push({
              from: yT,
              to: rT
            });
            return dT
          }(TT, this.maxLength)) or(TT.state.doc, this.regexp, dT, yT, ((wT, dT) => this.addMatch(dT, TT, wT, NT)));
        return wT.finish()
      }
      updateDeco(TT, wT) {
        let NT = 1e9,
          dT = -1;
        return TT.docChanged && TT.changes.iterChanges(((wT, yT, rT, xT) => {
          xT >= TT.view.viewport.from && rT <= TT.view.viewport.to && (NT = Math.min(rT, NT), dT = Math.max(xT, dT))
        })), TT.viewportMoved || dT - NT > 1e3 ? this.createDeco(TT.view) : dT > -1 ? this.updateRange(TT.view, wT.map(TT.changes), NT, dT) : wT
      }
      updateRange(TT, wT, NT, dT) {
        for (let yT of TT.BrT) {
          let rT = Math.max(yT.from, NT),
            xT = Math.min(yT.to, dT);
          if (xT >= rT) {
            let NT = TT.state.doc.lineAt(rT),
              dT = NT.to < xT ? TT.state.doc.lineAt(xT) : NT,
              YT = Math.max(yT.from, NT.from),
              GT = Math.min(yT.to, dT.to);
            if (this.boundary) {
              for (; rT > NT.from; rT--)
                if (this.boundary.test(NT.text[rT - 1 - NT.from])) {
                  YT = rT;
                  break
                } for (; xT < dT.to; xT++)
                if (this.boundary.test(dT.text[xT - dT.from])) {
                  GT = xT;
                  break
                }
            }
            let oT, VT = [],
              hT = (TT, wT, NT) => VT.push(NT.range(TT, wT));
            if (NT == dT)
              for (this.regexp.lastIndex = YT - NT.from;
                (oT = this.regexp.exec(NT.text)) && oT.index < GT - NT.from;) this.addMatch(oT, TT, oT.index + NT.from, hT);
            else or(TT.state.doc, this.regexp, YT, GT, ((wT, NT) => this.addMatch(NT, TT, wT, hT)));
            wT = wT.update({
              filterFrom: YT,
              filterTo: GT,
              filter: (TT, wT) => TT < YT || wT > GT,
              add: VT
            })
          }
        }
        return wT
      }
    }
    const hr = null != /x/.unicode ? "gu" : "g",
      mr = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", hr),
      Wr = {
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
    let Br = null;
    const Fr = dT.l.define({
      combine(TT) {
        let wT = (0, dT.R)(TT, {
          render: null,
          specialChars: mr,
          addSpecialChars: null
        });
        return (wT.replaceTabs = ! function() {
          var TT;
          if (null == Br && "undefined" != typeof document && document.body) {
            let wT = document.body.style;
            Br = null != (null !== (TT = wT.tabSize) && void 0 !== TT ? TT : wT.MozTabSize)
          }
          return Br || !1
        }()) && (wT.specialChars = new RegExp("\t|" + wT.specialChars.source, hr)), wT.addSpecialChars && (wT.specialChars = new RegExp(wT.specialChars.source + "|" + wT.addSpecialChars.source, hr)), wT
      }
    });

    function Rr() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Fr.of(TT), Sr || (Sr = tw.fromClass(class {
        constructor(TT) {
          this.view = TT, this.sd = ET.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(TT.state.facet(Fr)), this.sd = this.decorator.createDeco(TT)
        }
        makeDecorator(TT) {
          return new Vr({
            regexp: TT.specialChars,
            decoration: (wT, NT, yT) => {
              let {
                doc: rT
              } = NT.state, xT = (0, dT.M)(wT[0], 0);
              if (9 == xT) {
                let TT = rT.lineAt(yT),
                  wT = NT.state.tabSize,
                  xT = (0, dT.T)(TT.text, wT, yT - TT.from);
                return ET.replace({
                  widget: new Dr((wT - xT % wT) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[xT] || (this.decorationCache[xT] = ET.replace({
                widget: new Ar(TT, xT)
              }))
            },
            boundary: TT.replaceTabs ? void 0 : /[^]/
          })
        }
        update(TT) {
          let wT = TT.state.facet(Fr);
          TT.startState.facet(Fr) != wT ? (this.decorator = this.makeDecorator(wT), this.sd = this.decorator.createDeco(TT.view)) : this.sd = this.decorator.updateDeco(TT, this.sd)
        }
      }, {
        sd: TT => TT.sd
      }))]
    }
    let Sr = null;
    class Ar extends eT {
      constructor(TT, wT) {
        super(), this.options = TT, this.code = wT
      }
      eq(TT) {
        return TT.code == this.code
      }
      toDOM(TT) {
        let wT = function(TT) {
            return TT >= 32 ? "\u2022" : 10 == TT ? "\u2424" : String.fromCharCode(9216 + TT)
          }(this.code),
          NT = TT.state.phrase("Control character") + " " + (Wr[this.code] || "0x" + this.code.toString(16)),
          dT = this.options.render && this.options.render(this.code, NT, wT);
        if (dT) return dT;
        let yT = document.createElement("span");
        return yT.textContent = wT, yT.title = NT, yT.setAttribute("aria-label", NT), yT.className = "cm-specialChar", yT
      }
      ignoreEvent() {
        return !1
      }
    }
    class Dr extends eT {
      constructor(TT) {
        super(), this.width = TT
      }
      eq(TT) {
        return TT.width == this.width
      }
      toDOM() {
        let TT = document.createElement("span");
        return TT.textContent = "\t", TT.className = "cm-tab", TT.style.width = this.width + "px", TT
      }
      ignoreEvent() {
        return !1
      }
    }

    function Mr() {
      return fr
    }
    const ur = ET.line({
        class: "cm-activeLine"
      }),
      fr = tw.fromClass(class {
        constructor(TT) {
          this.sd = this.getDeco(TT)
        }
        update(TT) {
          (TT.docChanged || TT.selectionSet) && (this.sd = this.getDeco(TT.view))
        }
        getDeco(TT) {
          let wT = -1,
            NT = [];
          for (let dT of TT.state.selection.Am) {
            let yT = TT.lineBlockAt(dT.head);
            yT.from > wT && (NT.push(ur.range(yT.from)), wT = yT.from)
          }
          return ET.set(NT)
        }
      }, {
        sd: TT => TT.sd
      });
    class kr extends eT {
      constructor(TT) {
        super(), this.content = TT
      }
      toDOM(TT) {
        let wT = document.createElement("span");
        return wT.className = "cm-placeholder", wT.style.pointerEvents = "none", wT.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(TT) : this.content.cloneNode(!0)), wT.setAttribute("aria-hidden", "true"), wT
      }
      coordsAt(TT) {
        let wT = TT.firstChild ? pT(TT.firstChild) : [];
        if (!wT.length) return null;
        let NT = window.getComputedStyle(TT.parentNode),
          dT = ZT(wT[0], "rtl" != NT.direction),
          yT = parseInt(NT.lineHeight);
        return dT.bottom - dT.top > 1.5 * yT ? {
          left: dT.left,
          right: dT.right,
          top: dT.top,
          bottom: dT.top + yT
        } : dT
      }
      ignoreEvent() {
        return !1
      }
    }

    function Xr(TT) {
      let wT = tw.fromClass(class {
        constructor(wT) {
          this.view = wT, this.placeholder = TT ? ET.set([ET.widget({
            widget: new kr(TT),
            side: 1
          }).range(0)]) : ET.none
        }
        get sd() {
          return this.view.state.doc.length ? ET.none : this.placeholder
        }
      }, {
        sd: TT => TT.sd
      });
      return "string" == typeof TT ? [wT, gy.contentAttributes.of({
        "aria-placeholder": TT
      })] : wT
    }
    const Ur = 2e3;

    function lr(TT, wT) {
      let NT = TT.posAtCoords({
          x: wT.clientX,
          y: wT.clientY
        }, !1),
        yT = TT.state.doc.lineAt(NT),
        rT = NT - yT.from,
        xT = rT > Ur ? -1 : rT == yT.length ? function(TT, wT) {
          let NT = TT.coordsAtPos(TT.viewport.from);
          return NT ? Math.round(Math.abs((NT.left - wT) / TT.defaultCharacterWidth)) : -1
        }(TT, wT.clientX) : (0, dT.T)(yT.text, TT.state.tabSize, NT - yT.from);
      return {
        line: yT.number,
        col: xT,
        off: rT
      }
    }

    function br(TT, wT) {
      let NT = lr(TT, wT),
        yT = TT.state.selection;
      return NT ? {
        update(TT) {
          if (TT.docChanged) {
            let wT = TT.changes.mapPos(TT.startState.doc.line(NT.line).from),
              dT = TT.state.doc.lineAt(wT);
            NT = {
              line: dT.number,
              col: NT.col,
              off: Math.min(NT.off, dT.length)
            }, yT = yT.map(TT.changes)
          }
        },
        get(wT, rT, xT) {
          let YT = lr(TT, wT);
          if (!YT) return yT;
          let GT = function(TT, wT, NT) {
            let yT = Math.min(wT.line, NT.line),
              rT = Math.max(wT.line, NT.line),
              xT = [];
            if (wT.off > Ur || NT.off > Ur || wT.col < 0 || NT.col < 0) {
              let YT = Math.min(wT.off, NT.off),
                GT = Math.max(wT.off, NT.off);
              for (let wT = yT; wT <= rT; wT++) {
                let NT = TT.doc.line(wT);
                NT.length <= GT && xT.push(dT.g.range(NT.from + YT, NT.to + GT))
              }
            } else {
              let YT = Math.min(wT.col, NT.col),
                GT = Math.max(wT.col, NT.col);
              for (let wT = yT; wT <= rT; wT++) {
                let NT = TT.doc.line(wT),
                  yT = (0, dT.X)(NT.text, YT, TT.tabSize, !0);
                if (yT < 0) xT.push(dT.g.cursor(NT.to));
                else {
                  let wT = (0, dT.X)(NT.text, GT, TT.tabSize);
                  xT.push(dT.g.range(NT.from + yT, NT.from + wT))
                }
              }
            }
            return xT
          }(TT.state, NT, YT);
          return GT.length ? xT ? dT.g.create(GT.concat(yT.Am)) : dT.g.create(GT) : yT
        }
      } : null
    }

    function gr(TT) {
      let wT = (null === TT || void 0 === TT ? void 0 : TT.eventFilter) || (TT => TT.altKey && 0 == TT.button);
      return gy.mouseSelectionStyle.of(((TT, NT) => wT(NT) ? br(TT, NT) : null))
    }
    const er = {
        Alt: [18, TT => !!TT.altKey],
        Control: [17, TT => !!TT.ctrlKey],
        Shift: [16, TT => !!TT.shiftKey],
        Meta: [91, TT => !!TT.metaKey]
      },
      Lr = {
        style: "cursor: crosshair"
      };

    function Er() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [wT, NT] = er[TT.key || "Alt"],
        dT = tw.fromClass(class {
          constructor(TT) {
            this.view = TT, this.isDown = !1
          }
          set(TT) {
            this.isDown != TT && (this.isDown = TT, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(TT) {
              this.set(TT.keyCode == wT || NT(TT))
            },
            keyup(TT) {
              TT.keyCode != wT && NT(TT) || this.set(!1)
            },
            mousemove(TT) {
              this.set(NT(TT))
            }
          }
        });
      return [dT, gy.contentAttributes.of((TT => {
        var wT;
        return (null === (wT = TT.plugin(dT)) || void 0 === wT ? void 0 : wT.isDown) ? Lr : null
      }))]
    }
    const ir = "-10000px";
    class cr {
      constructor(TT, wT, NT, dT) {
        this.facet = wT, this.createTooltipView = NT, this.removeTooltipView = dT, this.input = TT.state.facet(wT), this.tooltips = this.input.filter((TT => TT));
        let yT = null;
        this.tooltipViews = this.tooltips.map((TT => yT = NT(TT, yT)))
      }
      update(TT, wT) {
        var NT;
        let dT = TT.state.facet(this.facet),
          yT = dT.filter((TT => TT));
        if (dT === this.input) {
          for (let wT of this.tooltipViews) wT.update && wT.update(TT);
          return !1
        }
        let rT = [],
          xT = wT ? [] : null;
        for (let YT = 0; YT < yT.length; YT++) {
          let NT = yT[YT],
            dT = -1;
          if (NT) {
            for (let TT = 0; TT < this.tooltips.length; TT++) {
              let wT = this.tooltips[TT];
              wT && wT.create == NT.create && (dT = TT)
            }
            if (dT < 0) rT[YT] = this.createTooltipView(NT, YT ? rT[YT - 1] : null), xT && (xT[YT] = !!NT.above);
            else {
              let NT = rT[YT] = this.tooltipViews[dT];
              xT && (xT[YT] = wT[dT]), NT.update && NT.update(TT)
            }
          }
        }
        for (let YT of this.tooltipViews) rT.indexOf(YT) < 0 && (this.removeTooltipView(YT), null === (NT = YT.destroy) || void 0 === NT || NT.call(YT));
        return wT && (xT.forEach(((TT, NT) => wT[NT] = TT)), wT.length = xT.length), this.input = dT, this.tooltips = yT, this.tooltipViews = rT, !0
      }
    }

    function Kr(TT) {
      let wT = TT.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: wT.clientHeight,
        right: wT.clientWidth
      }
    }
    const jr = dT.l.define({
        combine: TT => {
          var wT, NT, dT;
          return {
            position: kT.ios ? "absolute" : (null === (wT = TT.find((TT => TT.position))) || void 0 === wT ? void 0 : wT.position) || "fixed",
            parent: (null === (NT = TT.find((TT => TT.parent))) || void 0 === NT ? void 0 : NT.parent) || null,
            tooltipSpace: (null === (dT = TT.find((TT => TT.tooltipSpace))) || void 0 === dT ? void 0 : dT.tooltipSpace) || Kr
          }
        }
      }),
      Pr = new WeakMap,
      qr = tw.fromClass(class {
        constructor(TT) {
          this.view = TT, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let wT = TT.state.facet(jr);
          this.position = wT.position, this.parent = wT.parent, this.classes = TT.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new cr(TT, pr, ((TT, wT) => this.createTooltip(TT, wT)), (TT => {
            this.resizeObserver && this.resizeObserver.unobserve(TT.dom), TT.dom.remove()
          })), this.above = this.manager.tooltips.map((TT => !!TT.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((TT => {
            Date.now() > this.lastTransaction - 50 && TT.length > 0 && TT[TT.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), TT.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let TT of this.manager.tooltipViews) this.intersectionObserver.observe(TT.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(TT) {
          TT.transactions.length && (this.lastTransaction = Date.now());
          let wT = this.manager.update(TT, this.above);
          wT && this.observeIntersection();
          let NT = wT || TT.geometryChanged,
            dT = TT.state.facet(jr);
          if (dT.position != this.position && !this.madeAbsolute) {
            this.position = dT.position;
            for (let TT of this.manager.tooltipViews) TT.dom.style.position = this.position;
            NT = !0
          }
          if (dT.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = dT.parent, this.createContainer();
            for (let TT of this.manager.tooltipViews) this.container.appendChild(TT.dom);
            NT = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          NT && this.maybeMeasure()
        }
        createTooltip(TT, wT) {
          let NT = TT.create(this.view),
            dT = wT ? wT.dom : null;
          if (NT.dom.classList.add("cm-tooltip"), TT.arrow && !NT.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let TT = document.createElement("div");
            TT.className = "cm-tooltip-arrow", NT.dom.appendChild(TT)
          }
          return NT.dom.style.position = this.position, NT.dom.style.top = ir, NT.dom.style.left = "0px", this.container.insertBefore(NT.dom, dT), NT.mount && NT.mount(this.view), this.resizeObserver && this.resizeObserver.observe(NT.dom), NT
        }
        destroy() {
          var TT, wT, NT;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let dT of this.manager.tooltipViews) dT.dom.remove(), null === (TT = dT.destroy) || void 0 === TT || TT.call(dT);
          this.parent && this.container.remove(), null === (wT = this.resizeObserver) || void 0 === wT || wT.disconnect(), null === (NT = this.intersectionObserver) || void 0 === NT || NT.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let TT = 1,
            wT = 1,
            NT = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: TT
            } = this.manager.tooltipViews[0];
            if (kT.safari) {
              let wT = TT.getBoundingClientRect();
              NT = Math.abs(wT.top + 1e4) > 1 || Math.abs(wT.left) > 1
            } else NT = !!TT.offsetParent && TT.offsetParent != this.container.ownerDocument.body
          }
          if (NT || "absolute" == this.position)
            if (this.parent) {
              let NT = this.parent.getBoundingClientRect();
              NT.width && NT.height && (TT = NT.width / this.parent.offsetWidth, wT = NT.height / this.parent.offsetHeight)
            } else({
              scaleX: TT,
              scaleY: wT
            } = this.view.viewState);
          let dT = this.view.scrollDOM.getBoundingClientRect(),
            yT = GN(this.view);
          return {
            visible: {
              left: dT.left + yT.left,
              top: dT.top + yT.top,
              right: dT.right - yT.right,
              bottom: dT.bottom - yT.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((TT, wT) => {
              let NT = this.manager.tooltipViews[wT];
              return NT.getCoords ? NT.getCoords(TT.pos) : this.view.coordsAtPos(TT.pos)
            })),
            size: this.manager.tooltipViews.map((TT => {
              let {
                dom: wT
              } = TT;
              return wT.getBoundingClientRect()
            })),
            space: this.view.state.facet(jr).tooltipSpace(this.view),
            scaleX: TT,
            scaleY: wT,
            makeAbsolute: NT
          }
        }
        writeMeasure(TT) {
          var wT;
          if (TT.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let TT of this.manager.tooltipViews) TT.dom.style.position = "absolute"
          }
          let {
            visible: NT,
            space: dT,
            scaleX: yT,
            scaleY: rT
          } = TT, xT = [];
          for (let YT = 0; YT < this.manager.tooltips.length; YT++) {
            let GT = this.manager.tooltips[YT],
              oT = this.manager.tooltipViews[YT],
              {
                dom: VT
              } = oT,
              hT = TT.pos[YT],
              mT = TT.size[YT];
            if (!hT || !1 !== GT.clip && (hT.bottom <= Math.max(NT.top, dT.top) || hT.top >= Math.min(NT.bottom, dT.bottom) || hT.right < Math.max(NT.left, dT.left) - .1 || hT.left > Math.min(NT.right, dT.right) + .1)) {
              VT.style.top = ir;
              continue
            }
            let WT = GT.arrow ? oT.dom.querySelector(".cm-tooltip-arrow") : null,
              BT = WT ? 7 : 0,
              FT = mT.right - mT.left,
              RT = null !== (wT = Pr.get(oT)) && void 0 !== wT ? wT : mT.bottom - mT.top,
              ST = oT.offset || ar,
              AT = this.view.textDirection == ow.LTR,
              DT = mT.width > dT.right - dT.left ? AT ? dT.left : dT.right - mT.width : AT ? Math.max(dT.left, Math.min(hT.left - (WT ? 14 : 0) + ST.x, dT.right - FT)) : Math.min(Math.max(dT.left, hT.left - FT + (WT ? 14 : 0) - ST.x), dT.right - FT),
              MT = this.above[YT];
            !GT.strictSide && (MT ? hT.top - RT - BT - ST.y < dT.top : hT.bottom + RT + BT + ST.y > dT.bottom) && MT == dT.bottom - hT.bottom > hT.top - dT.top && (MT = this.above[YT] = !MT);
            let uT = (MT ? hT.top - dT.top : dT.bottom - hT.bottom) - BT;
            if (uT < RT && !1 !== oT.resize) {
              if (uT < this.view.defaultLineHeight) {
                VT.style.top = ir;
                continue
              }
              Pr.set(oT, RT), VT.style.height = (RT = uT) / rT + "px"
            } else VT.style.height && (VT.style.height = "");
            let fT = MT ? hT.top - RT - BT - ST.y : hT.bottom + BT + ST.y,
              kT = DT + FT;
            if (!0 !== oT.overlap)
              for (let TT of xT) TT.left < kT && TT.right > DT && TT.top < fT + RT && TT.bottom > fT && (fT = MT ? TT.top - RT - 2 - BT : TT.bottom + BT + 2);
            if ("absolute" == this.position ? (VT.style.top = (fT - TT.parent.top) / rT + "px", zr(VT, (DT - TT.parent.left) / yT)) : (VT.style.top = fT / rT + "px", zr(VT, DT / yT)), WT) {
              let TT = hT.left + (AT ? ST.x : -ST.x) - (DT + 14 - 7);
              WT.style.left = TT / yT + "px"
            }!0 !== oT.overlap && xT.push({
              left: DT,
              top: fT,
              right: kT,
              bottom: fT + RT
            }), VT.classList.toggle("cm-tooltip-above", MT), VT.classList.toggle("cm-tooltip-below", !MT), oT.positioned && oT.positioned(TT.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let TT of this.manager.tooltipViews) TT.dom.style.top = ir
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function zr(TT, wT) {
      let NT = parseInt(TT.style.left, 10);
      (isNaN(NT) || Math.abs(wT - NT) > 1) && (TT.style.left = wT + "px")
    }
    const sr = gy.baseTheme({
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
      ar = {
        x: 0,
        y: 0
      },
      pr = dT.l.define({
        enables: [qr, sr]
      }),
      nr = dT.l.define({
        combine: TT => TT.reduce(((TT, wT) => TT.concat(wT)), [])
      });
    class vr {
      static create(TT) {
        return new vr(TT)
      }
      constructor(TT) {
        this.view = TT, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new cr(TT, nr, ((TT, wT) => this.createHostedView(TT, wT)), (TT => TT.dom.remove()))
      }
      createHostedView(TT, wT) {
        let NT = TT.create(this.view);
        return NT.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(NT.dom, wT ? wT.dom.nextSibling : this.dom.firstChild), this.mounted && NT.mount && NT.mount(this.view), NT
      }
      mount(TT) {
        for (let wT of this.manager.tooltipViews) wT.mount && wT.mount(TT);
        this.mounted = !0
      }
      positioned(TT) {
        for (let wT of this.manager.tooltipViews) wT.positioned && wT.positioned(TT)
      }
      update(TT) {
        this.manager.update(TT)
      }
      destroy() {
        var TT;
        for (let wT of this.manager.tooltipViews) null === (TT = wT.destroy) || void 0 === TT || TT.call(wT)
      }
      passProp(TT) {
        let wT;
        for (let NT of this.manager.tooltipViews) {
          let dT = NT[TT];
          if (void 0 !== dT)
            if (void 0 === wT) wT = dT;
            else if (wT !== dT) return
        }
        return wT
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
    const Jr = pr.compute([nr], (TT => {
      let wT = TT.facet(nr);
      return 0 === wT.length ? null : {
        pos: Math.min(...wT.map((TT => TT.pos))),
        end: Math.max(...wT.map((TT => {
          var wT;
          return null !== (wT = TT.end) && void 0 !== wT ? wT : TT.pos
        }))),
        create: vr.create,
        above: wT[0].above,
        arrow: wT.some((TT => TT.arrow))
      }
    }));
    class Or {
      constructor(TT, wT, NT, dT, yT) {
        this.view = TT, this.source = wT, this.field = NT, this.setHover = dT, this.hoverTime = yT, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: TT.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), TT.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), TT.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let TT = Date.now() - this.lastMove.time;
        TT < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - TT) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: TT,
          lastMove: wT
        } = this, NT = TT.docView.tile.nearest(wT.target);
        if (!NT) return;
        let dT, yT = 1;
        if (NT.isWidget()) dT = NT.posAtStart;
        else {
          if (dT = TT.posAtCoords(wT), null == dT) return;
          let NT = TT.coordsAtPos(dT);
          if (!NT || wT.y < NT.top || wT.y > NT.bottom || wT.x < NT.left - TT.defaultCharacterWidth || wT.x > NT.right + TT.defaultCharacterWidth) return;
          let rT = TT.bidiSpans(TT.state.doc.lineAt(dT)).find((TT => TT.from <= dT && TT.to >= dT)),
            xT = rT && rT.dir == ow.RTL ? -1 : 1;
          yT = wT.x < NT.left ? -xT : xT
        }
        let rT = this.source(TT, dT, yT);
        if (null === rT || void 0 === rT ? void 0 : rT.then) {
          let wT = this.pending = {
            pos: dT
          };
          rT.then((NT => {
            this.pending == wT && (this.pending = null, !NT || Array.isArray(NT) && !NT.length || TT.dispatch({
              effects: this.setHover.of(Array.isArray(NT) ? NT : [NT])
            }))
          }), (wT => Ow(TT.state, wT, "hover tooltip")))
        } else !rT || Array.isArray(rT) && !rT.length || TT.dispatch({
          effects: this.setHover.of(Array.isArray(rT) ? rT : [rT])
        })
      }
      get tooltip() {
        let TT = this.view.plugin(qr),
          wT = TT ? TT.manager.tooltips.findIndex((TT => TT.create == vr.create)) : -1;
        return wT > -1 ? TT.manager.tooltipViews[wT] : null
      }
      mousemove(TT) {
        var wT, NT;
        this.lastMove = {
          x: TT.clientX,
          y: TT.clientY,
          target: TT.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: dT,
          tooltip: yT
        } = this;
        if (dT.length && yT && ! function(TT, wT) {
            let NT, {
              left: dT,
              right: yT,
              top: rT,
              bottom: xT
            } = TT.getBoundingClientRect();
            if (NT = TT.querySelector(".cm-tooltip-arrow")) {
              let TT = NT.getBoundingClientRect();
              rT = Math.min(TT.top, rT), xT = Math.max(TT.bottom, xT)
            }
            return wT.clientX >= dT - Cr && wT.clientX <= yT + Cr && wT.clientY >= rT - Cr && wT.clientY <= xT + Cr
          }(yT.dom, TT) || this.pending) {
          let {
            pos: yT
          } = dT[0] || this.pending, rT = null !== (NT = null === (wT = dT[0]) || void 0 === wT ? void 0 : wT.end) && void 0 !== NT ? NT : yT;
          (yT == rT ? this.view.posAtCoords(this.lastMove) == yT : function(TT, wT, NT, dT, yT) {
            let rT = TT.scrollDOM.getBoundingClientRect(),
              xT = TT.documentTop + TT.documentPadding.top + TT.contentHeight;
            if (rT.left > dT || rT.right < dT || rT.top > yT || Math.min(rT.bottom, xT) < yT) return !1;
            let YT = TT.posAtCoords({
              x: dT,
              y: yT
            }, !1);
            return YT >= wT && YT <= NT
          }(this.view, yT, rT, TT.clientX, TT.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(TT) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: wT
        } = this;
        if (wT.length) {
          let {
            tooltip: wT
          } = this;
          wT && wT.dom.contains(TT.relatedTarget) ? this.watchTooltipLeave(wT.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(TT) {
        let wT = NT => {
          TT.removeEventListener("mouseleave", wT), this.active.length && !this.view.dom.contains(NT.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        TT.addEventListener("mouseleave", wT)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const Cr = 4;

    function Zr(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        NT = dT.B.define(),
        yT = dT.E.define({
          create: () => [],
          update(TT, yT) {
            if (TT.length && (wT.hideOnChange && (yT.docChanged || yT.selection) ? TT = [] : wT.hideOn && (TT = TT.filter((TT => !wT.hideOn(yT, TT)))), yT.docChanged)) {
              let wT = [];
              for (let NT of TT) {
                let TT = yT.changes.mapPos(NT.pos, -1, dT.p.TrackDel);
                if (null != TT) {
                  let dT = Object.assign(Object.create(null), NT);
                  dT.pos = TT, null != dT.end && (dT.end = yT.changes.mapPos(dT.end)), wT.push(dT)
                }
              }
              TT = wT
            }
            for (let wT of yT.effects) wT.is(NT) && (TT = wT.value), wT.is(tr) && (TT = []);
            return TT
          },
          provide: TT => nr.from(TT)
        });
      return {
        active: yT,
        extension: [yT, tw.define((dT => new Or(dT, TT, yT, NT, wT.hoverTime || 300))), Jr]
      }
    }

    function Ir(TT, wT) {
      let NT = TT.plugin(qr);
      if (!NT) return null;
      let dT = NT.manager.tooltips.indexOf(wT);
      return dT < 0 ? null : NT.manager.tooltipViews[dT]
    }
    const tr = dT.B.define();
    const Qr = dT.l.define({
      combine(TT) {
        let wT, NT;
        for (let dT of TT) wT = wT || dT.topContainer, NT = NT || dT.bottomContainer;
        return {
          topContainer: wT,
          bottomContainer: NT
        }
      }
    });

    function Hr(TT, wT) {
      let NT = TT.plugin(Tx),
        dT = NT ? NT.specs.indexOf(wT) : -1;
      return dT > -1 ? NT.panels[dT] : null
    }
    const Tx = tw.fromClass(class {
      constructor(TT) {
        this.input = TT.state.facet(dx), this.specs = this.input.filter((TT => TT)), this.panels = this.specs.map((wT => wT(TT)));
        let wT = TT.state.facet(Qr);
        this.top = new wx(TT, !0, wT.topContainer), this.bottom = new wx(TT, !1, wT.bottomContainer), this.top.sync(this.panels.filter((TT => TT.top))), this.bottom.sync(this.panels.filter((TT => !TT.top)));
        for (let NT of this.panels) NT.dom.classList.add("cm-panel"), NT.mount && NT.mount()
      }
      update(TT) {
        let wT = TT.state.facet(Qr);
        this.top.container != wT.topContainer && (this.top.sync([]), this.top = new wx(TT.view, !0, wT.topContainer)), this.bottom.container != wT.bottomContainer && (this.bottom.sync([]), this.bottom = new wx(TT.view, !1, wT.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let NT = TT.state.facet(dx);
        if (NT != this.input) {
          let wT = NT.filter((TT => TT)),
            dT = [],
            yT = [],
            rT = [],
            xT = [];
          for (let NT of wT) {
            let wT, YT = this.specs.indexOf(NT);
            YT < 0 ? (wT = NT(TT.view), xT.push(wT)) : (wT = this.panels[YT], wT.update && wT.update(TT)), dT.push(wT), (wT.top ? yT : rT).push(wT)
          }
          this.specs = wT, this.panels = dT, this.top.sync(yT), this.bottom.sync(rT);
          for (let TT of xT) TT.dom.classList.add("cm-panel"), TT.mount && TT.mount()
        } else
          for (let dT of this.panels) dT.update && dT.update(TT)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: TT => gy.scrollMargins.of((wT => {
        let NT = wT.plugin(TT);
        return NT && {
          top: NT.top.scrollMargin(),
          bottom: NT.bottom.scrollMargin()
        }
      }))
    });
    class wx {
      constructor(TT, wT, NT) {
        this.view = TT, this.top = wT, this.container = NT, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(TT) {
        for (let wT of this.panels) wT.destroy && TT.indexOf(wT) < 0 && wT.destroy();
        this.panels = TT, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let TT = this.container || this.view.dom;
          TT.insertBefore(this.dom, this.top ? TT.firstChild : null)
        }
        let TT = this.dom.firstChild;
        for (let wT of this.panels)
          if (wT.dom.parentNode == this.dom) {
            for (; TT != wT.dom;) TT = Nx(TT);
            TT = TT.nextSibling
          } else this.dom.insertBefore(wT.dom, TT);
        for (; TT;) TT = Nx(TT)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let TT of this.classes.split(" ")) TT && this.container.classList.remove(TT);
          for (let TT of (this.classes = this.view.themeClasses).split(" ")) TT && this.container.classList.add(TT)
        }
      }
    }

    function Nx(TT) {
      let wT = TT.nextSibling;
      return TT.remove(), wT
    }
    const dx = dT.l.define({
      enables: Tx
    });

    function yx(TT, wT) {
      let NT, yT = new Promise((TT => NT = TT)),
        rT = TT => function(TT, wT, NT) {
          let dT = wT.content ? wT.content(TT, (() => xT(null))) : null;
          if (!dT) {
            if (dT = (0, hT.e)("form"), wT.input) {
              let TT = (0, hT.e)("input", wT.input);
              /^(text|password|number|email|tel|url)$/.test(TT.type) && TT.classList.add("cm-textfield"), TT.name || (TT.name = "input"), dT.appendChild((0, hT.e)("label", (wT.label || "") + ": ", TT))
            } else dT.appendChild(document.createTextNode(wT.label || ""));
            dT.appendChild(document.createTextNode(" ")), dT.appendChild((0, hT.e)("button", {
              class: "cm-button",
              type: "submit"
            }, wT.submitLabel || "OK"))
          }
          let yT = "FORM" == dT.nodeName ? [dT] : dT.querySelectorAll("form");
          for (let YT = 0; YT < yT.length; YT++) {
            let TT = yT[YT];
            TT.addEventListener("keydown", (wT => {
              27 == wT.keyCode ? (wT.preventDefault(), xT(null)) : 13 == wT.keyCode && (wT.preventDefault(), xT(TT))
            })), TT.addEventListener("submit", (wT => {
              wT.preventDefault(), xT(TT)
            }))
          }
          let rT = (0, hT.e)("div", dT, (0, hT.e)("button", {
            onclick: () => xT(null),
            "aria-label": TT.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          wT.class && (rT.className = wT.class);

          function xT(wT) {
            rT.contains(rT.ownerDocument.activeElement) && TT.focus(), NT(wT)
          }
          return rT.classList.add("cm-dialog"), {
            dom: rT,
            top: wT.top,
            mount: () => {
              if (wT.focus) {
                let TT;
                TT = "string" == typeof wT.focus ? dT.querySelector(wT.focus) : dT.querySelector("input") || dT.querySelector("button"), TT && "select" in TT ? TT.select() : TT && "focus" in TT && TT.focus()
              }
            }
          }
        }(TT, wT, NT);
      TT.state.field(rx, !1) ? TT.dispatch({
        effects: xx.of(rT)
      }) : TT.dispatch({
        effects: dT.B.appendConfig.of(rx.init((() => [rT])))
      });
      let xT = Yx.of(rT);
      return {
        close: xT,
        result: yT.then((wT => ((TT.win.queueMicrotask || (wT => TT.win.setTimeout(wT, 10)))((() => {
          TT.state.field(rx).indexOf(rT) > -1 && TT.dispatch({
            effects: xT
          })
        })), wT)))
      }
    }
    const rx = dT.E.define({
        create: () => [],
        update(TT, wT) {
          for (let NT of wT.effects) NT.is(xx) ? TT = [NT.value].concat(TT) : NT.is(Yx) && (TT = TT.filter((TT => TT != NT.value)));
          return TT
        },
        provide: TT => dx.computeN([TT], (wT => wT.field(TT)))
      }),
      xx = dT.B.define(),
      Yx = dT.B.define();
    class Gx extends dT.z {
      compare(TT) {
        return this == TT || this.constructor == TT.constructor && this.eq(TT)
      }
      eq(TT) {
        return !1
      }
      destroy(TT) {}
    }
    Gx.prototype.elementClass = "", Gx.prototype.toDOM = void 0, Gx.prototype.mapMode = dT.p.TrackBefore, Gx.prototype.startSide = Gx.prototype.endSide = -1, Gx.prototype.point = !0;
    const ox = dT.l.define(),
      Vx = dT.l.define(),
      hx = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => dT.y.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      mx = dT.l.define();

    function Wx(TT) {
      return [Fx(), mx.of({
        ...hx,
        ...TT
      })]
    }
    const Bx = dT.l.define({
      combine: TT => TT.some((TT => TT))
    });

    function Fx(TT) {
      let wT = [Rx];
      return TT && !1 === TT.fixed && wT.push(Bx.of(!0)), wT
    }
    const Rx = tw.fromClass(class {
      constructor(TT) {
        this.view = TT, this.domAfter = null, this.prevViewport = TT.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = TT.state.facet(mx).map((wT => new Mx(TT, wT))), this.fixed = !TT.state.facet(Bx);
        for (let wT of this.gutters) "after" == wT.config.side ? this.getDOMAfter().appendChild(wT.dom) : this.dom.appendChild(wT.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), TT.scrollDOM.insertBefore(this.dom, TT.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(TT) {
        if (this.updateGutters(TT)) {
          let wT = this.prevViewport,
            NT = TT.view.viewport,
            dT = Math.min(wT.to, NT.to) - Math.max(wT.from, NT.from);
          this.syncGutters(dT < .8 * (NT.to - NT.from))
        }
        if (TT.geometryChanged) {
          let TT = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = TT, this.domAfter && (this.domAfter.style.minHeight = TT)
        }
        this.view.state.facet(Bx) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = TT.view.viewport
      }
      syncGutters(TT) {
        let wT = this.dom.nextSibling;
        TT && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let NT = dT.y.iter(this.view.state.facet(ox), this.view.viewport.from),
          yT = [],
          rT = this.gutters.map((TT => new Dx(TT, this.view.viewport, -this.view.documentPadding.top)));
        for (let dT of this.view.viewportLineBlocks)
          if (yT.length && (yT = []), Array.isArray(dT.type)) {
            let TT = !0;
            for (let wT of dT.type)
              if (wT.type == LT.Text && TT) {
                Ax(NT, yT, wT.from);
                for (let TT of rT) TT.line(this.view, wT, yT);
                TT = !1
              } else if (wT.widget)
              for (let TT of rT) TT.widget(this.view, wT)
          } else if (dT.type == LT.Text) {
          Ax(NT, yT, dT.from);
          for (let TT of rT) TT.line(this.view, dT, yT)
        } else if (dT.widget)
          for (let TT of rT) TT.widget(this.view, dT);
        for (let dT of rT) dT.finish();
        TT && (this.view.scrollDOM.insertBefore(this.dom, wT), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(TT) {
        let wT = TT.startState.facet(mx),
          NT = TT.state.facet(mx),
          yT = TT.docChanged || TT.heightChanged || TT.viewportChanged || !dT.y.eq(TT.startState.facet(ox), TT.state.facet(ox), TT.view.viewport.from, TT.view.viewport.to);
        if (wT == NT)
          for (let dT of this.gutters) dT.update(TT) && (yT = !0);
        else {
          yT = !0;
          let dT = [];
          for (let yT of NT) {
            let NT = wT.indexOf(yT);
            NT < 0 ? dT.push(new Mx(this.view, yT)) : (this.gutters[NT].update(TT), dT.push(this.gutters[NT]))
          }
          for (let TT of this.gutters) TT.dom.remove(), dT.indexOf(TT) < 0 && TT.destroy();
          for (let TT of dT) "after" == TT.config.side ? this.getDOMAfter().appendChild(TT.dom) : this.dom.appendChild(TT.dom);
          this.gutters = dT
        }
        return yT
      }
      destroy() {
        for (let TT of this.gutters) TT.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: TT => gy.scrollMargins.of((wT => {
        let NT = wT.plugin(TT);
        if (!NT || 0 == NT.gutters.length || !NT.fixed) return null;
        let dT = NT.dom.offsetWidth * wT.scaleX,
          yT = NT.domAfter ? NT.domAfter.offsetWidth * wT.scaleX : 0;
        return wT.textDirection == ow.LTR ? {
          left: dT,
          right: yT
        } : {
          right: dT,
          left: yT
        }
      }))
    });

    function Sx(TT) {
      return Array.isArray(TT) ? TT : [TT]
    }

    function Ax(TT, wT, NT) {
      for (; TT.value && TT.from <= NT;) TT.from == NT && wT.push(TT.value), TT.next()
    }
    class Dx {
      constructor(TT, wT, NT) {
        this.gutter = TT, this.height = NT, this.i = 0, this.cursor = dT.y.iter(TT.markers, wT.from)
      }
      addElement(TT, wT, NT) {
        let {
          gutter: dT
        } = this, yT = (wT.top - this.height) / TT.scaleY, rT = wT.height / TT.scaleY;
        if (this.i == dT.elements.length) {
          let wT = new ux(TT, rT, yT, NT);
          dT.elements.push(wT), dT.dom.appendChild(wT.dom)
        } else dT.elements[this.i].update(TT, rT, yT, NT);
        this.height = wT.bottom, this.i++
      }
      line(TT, wT, NT) {
        let dT = [];
        Ax(this.cursor, dT, wT.from), NT.length && (dT = dT.concat(NT));
        let yT = this.gutter.config.lineMarker(TT, wT, dT);
        yT && dT.unshift(yT);
        let rT = this.gutter;
        (0 != dT.length || rT.config.renderEmptyElements) && this.addElement(TT, wT, dT)
      }
      widget(TT, wT) {
        let NT = this.gutter.config.widgetMarker(TT, wT.widget, wT),
          dT = NT ? [NT] : null;
        for (let yT of TT.state.facet(Vx)) {
          let NT = yT(TT, wT.widget, wT);
          NT && (dT || (dT = [])).push(NT)
        }
        dT && this.addElement(TT, wT, dT)
      }
      finish() {
        let TT = this.gutter;
        for (; TT.elements.length > this.i;) {
          let wT = TT.elements.pop();
          TT.dom.removeChild(wT.dom), wT.destroy()
        }
      }
    }
    class Mx {
      constructor(TT, wT) {
        this.view = TT, this.config = wT, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let NT in wT.domEventHandlers) this.dom.addEventListener(NT, (dT => {
          let yT, rT = dT.target;
          if (rT != this.dom && this.dom.contains(rT)) {
            for (; rT.parentNode != this.dom;) rT = rT.parentNode;
            let TT = rT.getBoundingClientRect();
            yT = (TT.top + TT.bottom) / 2
          } else yT = dT.clientY;
          let xT = TT.lineBlockAtHeight(yT - TT.documentTop);
          wT.domEventHandlers[NT](TT, xT, dT) && dT.preventDefault()
        }));
        this.markers = Sx(wT.markers(TT)), wT.initialSpacer && (this.spacer = new ux(TT, 0, 0, [wT.initialSpacer(TT)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(TT) {
        let wT = this.markers;
        if (this.markers = Sx(this.config.markers(TT.view)), this.spacer && this.config.updateSpacer) {
          let wT = this.config.updateSpacer(this.spacer.markers[0], TT);
          wT != this.spacer.markers[0] && this.spacer.update(TT.view, 0, 0, [wT])
        }
        let NT = TT.view.viewport;
        return !dT.y.eq(this.markers, wT, NT.from, NT.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(TT)
      }
      destroy() {
        for (let TT of this.elements) TT.destroy()
      }
    }
    class ux {
      constructor(TT, wT, NT, dT) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(TT, wT, NT, dT)
      }
      update(TT, wT, NT, dT) {
        this.height != wT && (this.height = wT, this.dom.style.height = wT + "px"), this.above != NT && (this.dom.style.marginTop = (this.above = NT) ? NT + "px" : ""),
          function(TT, wT) {
            if (TT.length != wT.length) return !1;
            for (let NT = 0; NT < TT.length; NT++)
              if (!TT[NT].compare(wT[NT])) return !1;
            return !0
          }(this.markers, dT) || this.setMarkers(TT, dT)
      }
      setMarkers(TT, wT) {
        let NT = "cm-gutterElement",
          dT = this.dom.firstChild;
        for (let yT = 0, rT = 0;;) {
          let xT = rT,
            YT = yT < wT.length ? wT[yT++] : null,
            GT = !1;
          if (YT) {
            let TT = YT.elementClass;
            TT && (NT += " " + TT);
            for (let wT = rT; wT < this.markers.length; wT++)
              if (this.markers[wT].compare(YT)) {
                xT = wT, GT = !0;
                break
              }
          } else xT = this.markers.length;
          for (; rT < xT;) {
            let TT = this.markers[rT++];
            if (TT.toDOM) {
              TT.destroy(dT);
              let wT = dT.nextSibling;
              dT.remove(), dT = wT
            }
          }
          if (!YT) break;
          YT.toDOM && (GT ? dT = dT.nextSibling : this.dom.insertBefore(YT.toDOM(TT), dT)), GT && rT++
        }
        this.dom.className = NT, this.markers = wT
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const fx = dT.l.define(),
      kx = dT.l.define(),
      Xx = dT.l.define({
        combine: TT => (0, dT.R)(TT, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(TT, wT) {
            let NT = Object.assign({}, TT);
            for (let dT in wT) {
              let TT = NT[dT],
                yT = wT[dT];
              NT[dT] = TT ? (wT, NT, dT) => TT(wT, NT, dT) || yT(wT, NT, dT) : yT
            }
            return NT
          }
        })
      });
    class Ux extends Gx {
      constructor(TT) {
        super(), this.number = TT
      }
      eq(TT) {
        return this.number == TT.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function lx(TT, wT) {
      return TT.state.facet(Xx).formatNumber(wT, TT.state)
    }
    const bx = mx.compute([Xx], (TT => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: TT => TT.state.facet(fx),
      lineMarker: (TT, wT, NT) => NT.some((TT => TT.toDOM)) ? null : new Ux(lx(TT, TT.state.doc.lineAt(wT.from).number)),
      widgetMarker: (TT, wT, NT) => {
        for (let dT of TT.state.facet(kx)) {
          let yT = dT(TT, wT, NT);
          if (yT) return yT
        }
        return null
      },
      lineMarkerChange: TT => TT.startState.facet(Xx) != TT.state.facet(Xx),
      initialSpacer: TT => new Ux(lx(TT, ex(TT.state.doc.lines))),
      updateSpacer(TT, wT) {
        let NT = lx(wT.view, ex(wT.view.state.doc.lines));
        return NT == TT.number ? TT : new Ux(NT)
      },
      domEventHandlers: TT.facet(Xx).domEventHandlers,
      side: "before"
    })));

    function gx() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Xx.of(TT), Fx(), bx]
    }

    function ex(TT) {
      let wT = 9;
      for (; wT < TT;) wT = 10 * wT + 9;
      return wT
    }
    const Lx = new class extends Gx {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      Ex = ox.compute(["selection"], (TT => {
        let wT = [],
          NT = -1;
        for (let dT of TT.selection.Am) {
          let yT = TT.doc.lineAt(dT.head).from;
          yT > NT && (NT = yT, wT.push(Lx.range(yT)))
        }
        return dT.y.of(wT)
      }));

    function ix() {
      return Ex
    }
  },
  53390: (TT, wT, NT) => {
    NT.d(wT, {
      B: () => BT,
      e: () => dT,
      h: () => WT,
      j: () => xT,
      m: () => VT,
      q: () => oT,
      u: () => iT,
      x: () => KT,
      z: () => cT
    });
    const dT = 1024;
    let yT = 0;
    class rT {
      constructor(TT, wT) {
        this.from = TT, this.to = wT
      }
    }
    class xT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = yT++, this.perNode = !!TT.perNode, this.deserialize = TT.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = TT.combine || null
      }
      add(TT) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof TT && (TT = oT.match(TT)), wT => {
          let NT = TT(wT);
          return void 0 === NT ? null : [this, NT]
        }
      }
    }
    xT.closedBy = new xT({
      deserialize: TT => TT.split(" ")
    }), xT.openedBy = new xT({
      deserialize: TT => TT.split(" ")
    }), xT.group = new xT({
      deserialize: TT => TT.split(" ")
    }), xT.isolate = new xT({
      deserialize: TT => {
        if (TT && "rtl" != TT && "ltr" != TT && "auto" != TT) throw new RangeError("Invalid value for isolate: " + TT);
        return TT || "auto"
      }
    }), xT.contextHash = new xT({
      perNode: !0
    }), xT.lookAhead = new xT({
      perNode: !0
    }), xT.mounted = new xT({
      perNode: !0
    });
    class YT {
      constructor(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = TT, this.overlay = wT, this.parser = NT, this.bracketed = dT
      }
      static get(TT) {
        return TT && TT.props && TT.props[xT.mounted.id]
      }
    }
    const GT = Object.create(null);
    class oT {
      constructor(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = TT, this.props = wT, this.id = NT, this.flags = dT
      }
      static define(TT) {
        let wT = TT.props && TT.props.length ? Object.create(null) : GT,
          NT = (TT.top ? 1 : 0) | (TT.skipped ? 2 : 0) | (TT.error ? 4 : 0) | (null == TT.name ? 8 : 0),
          dT = new oT(TT.name || "", wT, TT.id, NT);
        if (TT.props)
          for (let yT of TT.props)
            if (Array.isArray(yT) || (yT = yT(dT)), yT) {
              if (yT[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              wT[yT[0].id] = yT[1]
            } return dT
      }
      prop(TT) {
        return this.props[TT.id]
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
      is(TT) {
        if ("string" == typeof TT) {
          if (this.name == TT) return !0;
          let wT = this.prop(xT.group);
          return !!wT && wT.indexOf(TT) > -1
        }
        return this.id == TT
      }
      static match(TT) {
        let wT = Object.create(null);
        for (let NT in TT)
          for (let dT of NT.split(" ")) wT[dT] = TT[NT];
        return TT => {
          for (let NT = TT.prop(xT.group), dT = -1; dT < (NT ? NT.length : 0); dT++) {
            let yT = wT[dT < 0 ? TT.name : NT[dT]];
            if (yT) return yT
          }
        }
      }
    }
    oT.none = new oT("", Object.create(null), 0, 8);
    class VT {
      constructor(TT) {
        this.types = TT;
        for (let wT = 0; wT < TT.length; wT++)
          if (TT[wT].id != wT) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let TT = [];
        for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        for (let yT of this.types) {
          let wT = null;
          for (let TT of NT) {
            let NT = TT(yT);
            if (NT) {
              wT || (wT = Object.assign({}, yT.props));
              let TT = NT[1],
                dT = NT[0];
              dT.combine && dT.id in wT && (TT = dT.combine(wT[dT.id], TT)), wT[dT.id] = TT
            }
          }
          TT.push(wT ? new oT(yT.name, wT, yT.id, yT.flags) : yT)
        }
        return new VT(TT)
      }
    }
    const hT = new WeakMap,
      mT = new WeakMap;
    var WT;
    ! function(TT) {
      TT[TT.ExcludeBuffers = 1] = "ExcludeBuffers", TT[TT.IncludeAnonymous = 2] = "IncludeAnonymous", TT[TT.IgnoreMounts = 4] = "IgnoreMounts", TT[TT.IgnoreOverlays = 8] = "IgnoreOverlays", TT[TT.EnterBracketed = 16] = "EnterBracketed"
    }(WT || (WT = {}));
    class BT {
      constructor(TT, wT, NT, dT, yT) {
        if (this.type = TT, this.children = wT, this.positions = NT, this.length = dT, this.props = null, yT && yT.length) {
          this.props = Object.create(null);
          for (let [TT, wT] of yT) this.props["number" == typeof TT ? TT : TT.id] = wT
        }
      }
      toString() {
        let TT = YT.get(this);
        if (TT && !TT.overlay) return TT.tree.toString();
        let wT = "";
        for (let NT of this.children) {
          let TT = NT.toString();
          TT && (wT && (wT += ","), wT += TT)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (wT.length ? "(" + wT + ")" : "") : wT
      }
      cursor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new bT(this.topNode, TT)
      }
      cursorAt(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = hT.get(this) || this.topNode,
          dT = new bT(NT);
        return dT.moveTo(TT, wT), hT.set(this, dT._tree), dT
      }
      get topNode() {
        return new MT(this, 0, 0, null)
      }
      resolve(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = AT(hT.get(this) || this.topNode, TT, wT, !1);
        return hT.set(this, NT), NT
      }
      resolveInner(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = AT(mT.get(this) || this.topNode, TT, wT, !0);
        return mT.set(this, NT), NT
      }
      resolveStack(TT) {
        return function(TT, wT, NT) {
          let dT = TT.resolveInner(wT, NT),
            yT = null;
          for (let rT = dT instanceof MT ? dT : dT.context.parent; rT; rT = rT.parent)
            if (rT.index < 0) {
              let TT = rT.parent;
              (yT || (yT = [dT])).push(TT.resolve(wT, NT)), rT = TT
            } else {
              let TT = YT.get(rT.tree);
              if (TT && TT.overlay && TT.overlay[0].from <= wT && TT.overlay[TT.overlay.length - 1].to >= wT) {
                let xT = new MT(TT.tree, TT.overlay[0].from + rT.from, -1, rT);
                (yT || (yT = [dT])).push(AT(xT, wT, NT, !1))
              }
            } return yT ? UT(yT) : dT
        }(this, TT, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(TT) {
        let {
          enter: wT,
          leave: NT,
          from: dT = 0,
          to: yT = this.length
        } = TT, rT = TT.mode || 0, xT = (rT & WT.IncludeAnonymous) > 0;
        for (let YT = this.cursor(rT | WT.IncludeAnonymous);;) {
          let TT = !1;
          if (YT.from <= yT && YT.to >= dT && (!xT && YT.type.isAnonymous || !1 !== wT(YT))) {
            if (YT.firstChild()) continue;
            TT = !0
          }
          for (; TT && NT && (xT || !YT.type.isAnonymous) && NT(YT), !YT.nextSibling();) {
            if (!YT.parent()) return;
            TT = !0
          }
        }
      }
      prop(TT) {
        return TT.perNode ? this.props ? this.props[TT.id] : void 0 : this.type.prop(TT)
      }
      get propValues() {
        let TT = [];
        if (this.props)
          for (let wT in this.props) TT.push([+wT, this.props[wT]]);
        return TT
      }
      balance() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : ET(oT.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((TT, wT, NT) => new BT(this.type, TT, wT, NT, this.propValues)), TT.makeTree || ((TT, wT, NT) => new BT(oT.none, TT, wT, NT)))
      }
      static build(TT) {
        return function(TT) {
          var wT;
          let {
            buffer: NT,
            nodeSet: yT,
            maxBufferLength: rT = dT,
            reused: YT = [],
            minRepeatType: GT = yT.types.length
          } = TT, oT = Array.isArray(NT) ? new FT(NT, NT.length) : NT, VT = yT.types, hT = 0, mT = 0;

          function WT(TT, wT, NT, dT, xT, BT) {
            let {
              id: FT,
              start: kT,
              end: XT,
              size: UT
            } = oT, lT = mT, bT = hT;
            if (UT < 0) {
              if (oT.next(), -1 == UT) {
                let wT = YT[FT];
                return NT.push(wT), void dT.push(kT - TT)
              }
              if (-3 == UT) return void(hT = FT);
              if (-4 == UT) return void(mT = FT);
              throw new RangeError(`Unrecognized record size: ${UT}`)
            }
            let gT, eT, LT = VT[FT],
              iT = kT - TT;
            if (XT - kT <= rT && (eT = uT(oT.pos - wT, xT))) {
              let wT = new Uint16Array(eT.size - eT.skip),
                NT = oT.pos - eT.size,
                dT = wT.length;
              for (; oT.pos > NT;) dT = fT(eT.start, wT, dT);
              gT = new RT(wT, XT - eT.start, yT), iT = eT.start - TT
            } else {
              let TT = oT.pos - UT;
              oT.next();
              let wT = [],
                NT = [],
                dT = FT >= GT ? FT : -1,
                yT = 0,
                xT = XT;
              for (; oT.pos > TT;) dT >= 0 && oT.id == dT && oT.size >= 0 ? (oT.end <= xT - rT && (DT(wT, NT, kT, yT, oT.end, xT, dT, lT, bT), yT = wT.length, xT = oT.end), oT.next()) : BT > 2500 ? ST(kT, TT, wT, NT) : WT(kT, TT, wT, NT, dT, BT + 1);
              if (dT >= 0 && yT > 0 && yT < wT.length && DT(wT, NT, kT, yT, kT, xT, dT, lT, bT), wT.reverse(), NT.reverse(), dT > -1 && yT > 0) {
                let TT = AT(LT, bT);
                gT = ET(LT, wT, NT, 0, wT.length, 0, XT - kT, TT, TT)
              } else gT = MT(LT, wT, NT, XT - kT, lT - XT, bT)
            }
            NT.push(gT), dT.push(iT)
          }

          function ST(TT, wT, NT, dT) {
            let xT = [],
              YT = 0,
              GT = -1;
            for (; oT.pos > wT;) {
              let {
                id: TT,
                start: wT,
                end: NT,
                size: dT
              } = oT;
              if (dT > 4) oT.next();
              else {
                if (GT > -1 && wT < GT) break;
                GT < 0 && (GT = NT - rT), xT.push(TT, wT, NT), YT++, oT.next()
              }
            }
            if (YT) {
              let wT = new Uint16Array(4 * YT),
                rT = xT[xT.length - 2];
              for (let TT = xT.length - 3, NT = 0; TT >= 0; TT -= 3) wT[NT++] = xT[TT], wT[NT++] = xT[TT + 1] - rT, wT[NT++] = xT[TT + 2] - rT, wT[NT++] = NT;
              NT.push(new RT(wT, xT[2] - rT, yT)), dT.push(rT - TT)
            }
          }

          function AT(TT, wT) {
            return (NT, dT, yT) => {
              let rT, YT, GT = 0,
                oT = NT.length - 1;
              if (oT >= 0 && (rT = NT[oT]) instanceof BT) {
                if (!oT && rT.type == TT && rT.length == yT) return rT;
                (YT = rT.prop(xT.lookAhead)) && (GT = dT[oT] + rT.length + YT)
              }
              return MT(TT, NT, dT, yT, GT, wT)
            }
          }

          function DT(TT, wT, NT, dT, rT, xT, YT, GT, oT) {
            let VT = [],
              hT = [];
            for (; TT.length > dT;) VT.push(TT.pop()), hT.push(wT.pop() + NT - rT);
            TT.push(MT(yT.types[YT], VT, hT, xT - rT, GT - xT, oT)), wT.push(rT - NT)
          }

          function MT(TT, wT, NT, dT, yT, rT, YT) {
            if (rT) {
              let TT = [xT.contextHash, rT];
              YT = YT ? [TT].concat(YT) : [TT]
            }
            if (yT > 25) {
              let TT = [xT.lookAhead, yT];
              YT = YT ? [TT].concat(YT) : [TT]
            }
            return new BT(TT, wT, NT, dT, YT)
          }

          function uT(TT, wT) {
            let NT = oT.fork(),
              dT = 0,
              yT = 0,
              xT = 0,
              YT = NT.end - rT,
              VT = {
                size: 0,
                start: 0,
                skip: 0
              };
            TT: for (let rT = NT.pos - TT; NT.pos > rT;) {
              let TT = NT.size;
              if (NT.id == wT && TT >= 0) {
                VT.size = dT, VT.start = yT, VT.skip = xT, xT += 4, dT += 4, NT.next();
                continue
              }
              let oT = NT.pos - TT;
              if (TT < 0 || oT < rT || NT.start < YT) break;
              let hT = NT.id >= GT ? 4 : 0,
                mT = NT.start;
              for (NT.next(); NT.pos > oT;) {
                if (NT.size < 0) {
                  if (-3 != NT.size && -4 != NT.size) break TT;
                  hT += 4
                } else NT.id >= GT && (hT += 4);
                NT.next()
              }
              yT = mT, dT += TT, xT += hT
            }
            return (wT < 0 || dT == TT) && (VT.size = dT, VT.start = yT, VT.skip = xT), VT.size > 4 ? VT : void 0
          }

          function fT(TT, wT, NT) {
            let {
              id: dT,
              start: yT,
              end: rT,
              size: xT
            } = oT;
            if (oT.next(), xT >= 0 && dT < GT) {
              let YT = NT;
              if (xT > 4) {
                let dT = oT.pos - (xT - 4);
                for (; oT.pos > dT;) NT = fT(TT, wT, NT)
              }
              wT[--NT] = YT, wT[--NT] = rT - TT, wT[--NT] = yT - TT, wT[--NT] = dT
            } else - 3 == xT ? hT = dT : -4 == xT && (mT = dT);
            return NT
          }
          let kT = [],
            XT = [];
          for (; oT.pos > 0;) WT(TT.start || 0, TT.bufferStart || 0, kT, XT, -1, 0);
          let UT = null !== (wT = TT.length) && void 0 !== wT ? wT : kT.length ? XT[0] + kT[0].length : 0;
          return new BT(VT[TT.topID], kT.reverse(), XT.reverse(), UT)
        }(TT)
      }
    }
    BT.empty = new BT(oT.none, [], [], 0);
    class FT {
      constructor(TT, wT) {
        this.buffer = TT, this.index = wT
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
        return new FT(this.buffer, this.index)
      }
    }
    class RT {
      constructor(TT, wT, NT) {
        this.buffer = TT, this.length = wT, this.set = NT
      }
      get type() {
        return oT.none
      }
      toString() {
        let TT = [];
        for (let wT = 0; wT < this.buffer.length;) TT.push(this.childString(wT)), wT = this.buffer[wT + 3];
        return TT.join(",")
      }
      childString(TT) {
        let wT = this.buffer[TT],
          NT = this.buffer[TT + 3],
          dT = this.set.types[wT],
          yT = dT.name;
        if (/\W/.test(yT) && !dT.isError && (yT = JSON.stringify(yT)), NT == (TT += 4)) return yT;
        let rT = [];
        for (; TT < NT;) rT.push(this.childString(TT)), TT = this.buffer[TT + 3];
        return yT + "(" + rT.join(",") + ")"
      }
      findChild(TT, wT, NT, dT, yT) {
        let {
          buffer: rT
        } = this, xT = -1;
        for (let YT = TT; YT != wT && !(ST(yT, dT, rT[YT + 1], rT[YT + 2]) && (xT = YT, NT > 0)); YT = rT[YT + 3]);
        return xT
      }
      slice(TT, wT, NT) {
        let dT = this.buffer,
          yT = new Uint16Array(wT - TT),
          rT = 0;
        for (let xT = TT, YT = 0; xT < wT;) {
          yT[YT++] = dT[xT++], yT[YT++] = dT[xT++] - NT;
          let wT = yT[YT++] = dT[xT++] - NT;
          yT[YT++] = dT[xT++] - TT, rT = Math.max(rT, wT)
        }
        return new RT(yT, rT, this.set)
      }
    }

    function ST(TT, wT, NT, dT) {
      switch (TT) {
        case -2:
          return NT < wT;
        case -1:
          return dT >= wT && NT < wT;
        case 0:
          return NT < wT && dT > wT;
        case 1:
          return NT <= wT && dT > wT;
        case 2:
          return dT > wT;
        case 4:
          return !0
      }
    }

    function AT(TT, wT, NT, dT) {
      for (var yT; TT.from == TT.to || (NT < 1 ? TT.from >= wT : TT.from > wT) || (NT > -1 ? TT.to <= wT : TT.to < wT);) {
        let wT = !dT && TT instanceof MT && TT.index < 0 ? null : TT.parent;
        if (!wT) return TT;
        TT = wT
      }
      let rT = dT ? 0 : WT.IgnoreOverlays;
      if (dT)
        for (let xT = TT, YT = xT.parent; YT; xT = YT, YT = xT.parent) xT instanceof MT && xT.index < 0 && (null === (yT = YT.enter(wT, NT, rT)) || void 0 === yT ? void 0 : yT.from) != xT.from && (TT = YT);
      for (;;) {
        let dT = TT.enter(wT, NT, rT);
        if (!dT) return TT;
        TT = dT
      }
    }
    class DT {
      cursor() {
        return new bT(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(TT) {
        let wT = uT(this, TT, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return wT.length ? wT[0] : null
      }
      getChildren(TT) {
        return uT(this, TT, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(TT) {
        return AT(this, TT, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(TT) {
        return AT(this, TT, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(TT) {
        return fT(this.parent, TT)
      }
      enterUnfinishedNodesBefore(TT) {
        let wT = this.childBefore(TT),
          NT = this;
        for (; wT;) {
          let TT = wT.lastChild;
          if (!TT || TT.to != wT.to) break;
          TT.type.isError && TT.from == TT.to ? (NT = wT, wT = TT.prevSibling) : wT = TT
        }
        return NT
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class MT extends DT {
      constructor(TT, wT, NT, dT) {
        super(), this._tree = TT, this.from = wT, this.index = NT, this._parent = dT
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
      nextChild(TT, wT, NT, dT) {
        let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let rT = this;;) {
          for (let {
              children: xT,
              positions: GT
            } = rT._tree, oT = wT > 0 ? xT.length : -1; TT != oT; TT += wT) {
            let oT, VT = xT[TT],
              hT = GT[TT] + rT.from;
            if (yT & WT.EnterBracketed && VT instanceof BT && (oT = YT.get(VT)) && !oT.overlay && oT.bracketed && NT >= hT && NT <= hT + VT.length || ST(dT, NT, hT, hT + VT.length))
              if (VT instanceof RT) {
                if (yT & WT.ExcludeBuffers) continue;
                let xT = VT.findChild(0, VT.buffer.length, wT, NT - hT, dT);
                if (xT > -1) return new XT(new kT(rT, VT, TT, hT), null, xT)
              } else if (yT & WT.IncludeAnonymous || !VT.type.isAnonymous || gT(VT)) {
              let xT;
              if (!(yT & WT.IgnoreMounts) && (xT = YT.get(VT)) && !xT.overlay) return new MT(xT.tree, hT, TT, rT);
              let GT = new MT(VT, hT, TT, rT);
              return yT & WT.IncludeAnonymous || !GT.type.isAnonymous ? GT : GT.nextChild(wT < 0 ? VT.children.length - 1 : 0, wT, NT, dT, yT)
            }
          }
          if (yT & WT.IncludeAnonymous || !rT.type.isAnonymous) return null;
          if (TT = rT.index >= 0 ? rT.index + wT : wT < 0 ? -1 : rT._parent._tree.children.length, rT = rT._parent, !rT) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(TT) {
        return this.nextChild(0, 1, TT, 2)
      }
      childBefore(TT) {
        return this.nextChild(this._tree.children.length - 1, -1, TT, -2)
      }
      prop(TT) {
        return this._tree.prop(TT)
      }
      enter(TT, wT) {
        let NT, dT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(dT & WT.IgnoreOverlays) && (NT = YT.get(this._tree)) && NT.overlay) {
          let yT = TT - this.from,
            rT = dT & WT.EnterBracketed && NT.bracketed;
          for (let {
              from: TT,
              to: dT
            }
            of NT.overlay)
            if ((wT > 0 || rT ? TT <= yT : TT < yT) && (wT < 0 || rT ? dT >= yT : dT > yT)) return new MT(NT.tree, NT.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, TT, wT, dT)
      }
      nextSignificantParent() {
        let TT = this;
        for (; TT.type.isAnonymous && TT._parent;) TT = TT._parent;
        return TT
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

    function uT(TT, wT, NT, dT) {
      let yT = TT.cursor(),
        rT = [];
      if (!yT.firstChild()) return rT;
      if (null != NT)
        for (let xT = !1; !xT;)
          if (xT = yT.type.is(NT), !yT.nextSibling()) return rT;
      for (;;) {
        if (null != dT && yT.type.is(dT)) return rT;
        if (yT.type.is(wT) && rT.push(yT.node), !yT.nextSibling()) return null == dT ? rT : []
      }
    }

    function fT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wT.length - 1;
      for (let dT = TT; NT >= 0; dT = dT.parent) {
        if (!dT) return !1;
        if (!dT.type.isAnonymous) {
          if (wT[NT] && wT[NT] != dT.name) return !1;
          NT--
        }
      }
      return !0
    }
    class kT {
      constructor(TT, wT, NT, dT) {
        this.parent = TT, this.buffer = wT, this.index = NT, this.start = dT
      }
    }
    class XT extends DT {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(TT, wT, NT) {
        super(), this.context = TT, this._parent = wT, this.index = NT, this.type = TT.buffer.set.types[TT.buffer.buffer[NT]]
      }
      child(TT, wT, NT) {
        let {
          buffer: dT
        } = this.context, yT = dT.findChild(this.index + 4, dT.buffer[this.index + 3], TT, wT - this.context.start, NT);
        return yT < 0 ? null : new XT(this.context, this, yT)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(TT) {
        return this.child(1, TT, 2)
      }
      childBefore(TT) {
        return this.child(-1, TT, -2)
      }
      prop(TT) {
        return this.type.prop(TT)
      }
      enter(TT, wT) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & WT.ExcludeBuffers) return null;
        let {
          buffer: NT
        } = this.context, dT = NT.findChild(this.index + 4, NT.buffer[this.index + 3], wT > 0 ? 1 : -1, TT - this.context.start, wT);
        return dT < 0 ? null : new XT(this.context, this, dT)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(TT) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + TT, TT, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: TT
        } = this.context, wT = TT.buffer[this.index + 3];
        return wT < (this._parent ? TT.buffer[this._parent.index + 3] : TT.buffer.length) ? new XT(this.context, this._parent, wT) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: TT
        } = this.context, wT = this._parent ? this._parent.index + 4 : 0;
        return this.index == wT ? this.externalSibling(-1) : new XT(this.context, this._parent, TT.findChild(wT, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let TT = [],
          wT = [],
          {
            buffer: NT
          } = this.context,
          dT = this.index + 4,
          yT = NT.buffer[this.index + 3];
        if (yT > dT) {
          let rT = NT.buffer[this.index + 1];
          TT.push(NT.slice(dT, yT, rT)), wT.push(0)
        }
        return new BT(this.type, TT, wT, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function UT(TT) {
      if (!TT.length) return null;
      let wT = 0,
        NT = TT[0];
      for (let rT = 1; rT < TT.length; rT++) {
        let dT = TT[rT];
        (dT.from > NT.from || dT.to < NT.to) && (NT = dT, wT = rT)
      }
      let dT = NT instanceof MT && NT.index < 0 ? null : NT.parent,
        yT = TT.slice();
      return dT ? yT[wT] = dT : yT.splice(wT, 1), new lT(yT, NT)
    }
    class lT {
      constructor(TT, wT) {
        this.heads = TT, this.node = wT
      }
      get next() {
        return UT(this.heads)
      }
    }
    class bT {
      get name() {
        return this.type.name
      }
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = wT & ~WT.EnterBracketed, TT instanceof MT) this.yieldNode(TT);
        else {
          this._tree = TT.context.parent, this.buffer = TT.context;
          for (let wT = TT._parent; wT; wT = wT._parent) this.stack.unshift(wT.index);
          this.bufferNode = TT, this.yieldBuf(TT.index)
        }
      }
      yieldNode(TT) {
        return !!TT && (this._tree = TT, this.type = TT.type, this.from = TT.from, this.to = TT.to, !0)
      }
      yieldBuf(TT, wT) {
        this.index = TT;
        let {
          start: NT,
          buffer: dT
        } = this.buffer;
        return this.type = wT || dT.set.types[dT.buffer[TT]], this.from = NT + dT.buffer[TT + 1], this.to = NT + dT.buffer[TT + 2], !0
      }
      yield(TT) {
        return !!TT && (TT instanceof MT ? (this.buffer = null, this.yieldNode(TT)) : (this.buffer = TT.context, this.yieldBuf(TT.index, TT.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(TT, wT, NT) {
        if (!this.buffer) return this.yield(this._tree.nextChild(TT < 0 ? this._tree._tree.children.length - 1 : 0, TT, wT, NT, this.mode));
        let {
          buffer: dT
        } = this.buffer, yT = dT.findChild(this.index + 4, dT.buffer[this.index + 3], TT, wT - this.buffer.start, NT);
        return !(yT < 0) && (this.stack.push(this.index), this.yieldBuf(yT))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(TT) {
        return this.enterChild(1, TT, 2)
      }
      childBefore(TT) {
        return this.enterChild(-1, TT, -2)
      }
      enter(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(NT & WT.ExcludeBuffers) && this.enterChild(1, TT, wT) : this.yield(this._tree.enter(TT, wT, NT))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & WT.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let TT = this.mode & WT.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(TT)
      }
      sibling(TT) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + TT, TT, 0, 4, this.mode));
        let {
          buffer: wT
        } = this.buffer, NT = this.stack.length - 1;
        if (TT < 0) {
          let TT = NT < 0 ? 0 : this.stack[NT] + 4;
          if (this.index != TT) return this.yieldBuf(wT.findChild(TT, this.index, -1, 0, 4))
        } else {
          let TT = wT.buffer[this.index + 3];
          if (TT < (NT < 0 ? wT.buffer.length : wT.buffer[this.stack[NT] + 3])) return this.yieldBuf(TT)
        }
        return NT < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + TT, TT, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(TT) {
        let wT, NT, {
          buffer: dT
        } = this;
        if (dT) {
          if (TT > 0) {
            if (this.index < dT.buffer.buffer.length) return !1
          } else
            for (let TT = 0; TT < this.index; TT++)
              if (dT.buffer.buffer[TT + 3] < this.index) return !1;
          ({
            index: wT,
            parent: NT
          } = dT)
        } else({
          index: wT,
          _parent: NT
        } = this._tree);
        for (; NT;
          ({
            index: wT,
            _parent: NT
          } = NT))
          if (wT > -1)
            for (let dT = wT + TT, yT = TT < 0 ? -1 : NT._tree.children.length; dT != yT; dT += TT) {
              let TT = NT._tree.children[dT];
              if (this.mode & WT.IncludeAnonymous || TT instanceof RT || !TT.type.isAnonymous || gT(TT)) return !1
            }
        return !0
      }
      move(TT, wT) {
        if (wT && this.enterChild(TT, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(TT)) return !0;
          if (this.atLastNode(TT) || !this.parent()) return !1
        }
      }
      next() {
        let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, TT)
      }
      prev() {
        let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, TT)
      }
      moveTo(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (wT < 1 ? this.from >= TT : this.from > TT) || (wT > -1 ? this.to <= TT : this.to < TT)) && this.parent(););
        for (; this.enterChild(1, TT, wT););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let TT = this.bufferNode,
          wT = null,
          NT = 0;
        if (TT && TT.context == this.buffer) TT: for (let dT = this.index, yT = this.stack.length; yT >= 0;) {
          for (let rT = TT; rT; rT = rT._parent)
            if (rT.index == dT) {
              if (dT == this.index) return rT;
              wT = rT, NT = yT + 1;
              break TT
            } dT = this.stack[--yT]
        }
        for (let dT = NT; dT < this.stack.length; dT++) wT = new XT(this.buffer, wT, this.stack[dT]);
        return this.bufferNode = new XT(this.buffer, wT, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(TT, wT) {
        for (let NT = 0;;) {
          let dT = !1;
          if (this.type.isAnonymous || !1 !== TT(this)) {
            if (this.firstChild()) {
              NT++;
              continue
            }
            this.type.isAnonymous || (dT = !0)
          }
          for (;;) {
            if (dT && wT && wT(this), dT = this.type.isAnonymous, !NT) return;
            if (this.nextSibling()) break;
            this.parent(), NT--, dT = !0
          }
        }
      }
      matchContext(TT) {
        if (!this.buffer) return fT(this.node.parent, TT);
        let {
          buffer: wT
        } = this.buffer, {
          types: NT
        } = wT.set;
        for (let dT = TT.length - 1, yT = this.stack.length - 1; dT >= 0; yT--) {
          if (yT < 0) return fT(this._tree, TT, dT);
          let rT = NT[wT.buffer[this.stack[yT]]];
          if (!rT.isAnonymous) {
            if (TT[dT] && TT[dT] != rT.name) return !1;
            dT--
          }
        }
        return !0
      }
    }

    function gT(TT) {
      return TT.children.some((TT => TT instanceof RT || !TT.type.isAnonymous || gT(TT)))
    }
    const eT = new WeakMap;

    function LT(TT, wT) {
      if (!TT.isAnonymous || wT instanceof RT || wT.type != TT) return 1;
      let NT = eT.get(wT);
      if (null == NT) {
        NT = 1;
        for (let dT of wT.children) {
          if (dT.type != TT || !(dT instanceof BT)) {
            NT = 1;
            break
          }
          NT += LT(TT, dT)
        }
        eT.set(wT, NT)
      }
      return NT
    }

    function ET(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
      let oT = 0;
      for (let WT = dT; WT < yT; WT++) oT += LT(TT, wT[WT]);
      let VT = Math.ceil(1.5 * oT / 8),
        hT = [],
        mT = [];
      return function wT(NT, dT, yT, xT, YT) {
        for (let oT = yT; oT < xT;) {
          let yT = oT,
            WT = dT[oT],
            BT = LT(TT, NT[oT]);
          for (oT++; oT < xT; oT++) {
            let wT = LT(TT, NT[oT]);
            if (BT + wT >= VT) break;
            BT += wT
          }
          if (oT == yT + 1) {
            if (BT > VT) {
              let TT = NT[yT];
              wT(TT.children, TT.positions, 0, TT.children.length, dT[yT] + YT);
              continue
            }
            hT.push(NT[yT])
          } else {
            let wT = dT[oT - 1] + NT[oT - 1].length - WT;
            hT.push(ET(TT, NT, dT, yT, oT, WT, wT, null, GT))
          }
          mT.push(WT + YT - rT)
        }
      }(wT, NT, dT, yT, 0), (YT || GT)(hT, mT, xT)
    }
    class iT {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(TT, wT, NT) {
        let dT = this.map.get(TT);
        dT || this.map.set(TT, dT = new Map), dT.set(wT, NT)
      }
      getBuffer(TT, wT) {
        let NT = this.map.get(TT);
        return NT && NT.get(wT)
      }
      set(TT, wT) {
        TT instanceof XT ? this.setBuffer(TT.context.buffer, TT.index, wT) : TT instanceof MT && this.map.set(TT.tree, wT)
      }
      get(TT) {
        return TT instanceof XT ? this.getBuffer(TT.context.buffer, TT.index) : TT instanceof MT ? this.map.get(TT.tree) : void 0
      }
      cursorSet(TT, wT) {
        TT.buffer ? this.setBuffer(TT.buffer.buffer, TT.index, wT) : this.map.set(TT.tree, wT)
      }
      cursorGet(TT) {
        return TT.buffer ? this.getBuffer(TT.buffer.buffer, TT.index) : this.map.get(TT.tree)
      }
    }
    class cT {
      constructor(TT, wT, NT, dT) {
        let yT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          rT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = TT, this.to = wT, this.tree = NT, this.offset = dT, this.open = (yT ? 1 : 0) | (rT ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dT = [new cT(0, TT.length, TT, 0, !1, NT)];
        for (let yT of wT) yT.to > TT.length && dT.push(yT);
        return dT
      }
      static applyChanges(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!wT.length) return TT;
        let dT = [],
          yT = 1,
          rT = TT.length ? TT[0] : null;
        for (let xT = 0, YT = 0, GT = 0;; xT++) {
          let oT = xT < wT.length ? wT[xT] : null,
            VT = oT ? oT.fromA : 1e9;
          if (VT - YT >= NT)
            for (; rT && rT.from < VT;) {
              let wT = rT;
              if (YT >= wT.from || VT <= wT.to || GT) {
                let TT = Math.max(wT.from, YT) - GT,
                  NT = Math.min(wT.to, VT) - GT;
                wT = TT >= NT ? null : new cT(TT, NT, wT.tree, wT.offset + GT, xT > 0, !!oT)
              }
              if (wT && dT.push(wT), rT.to > VT) break;
              rT = yT < TT.length ? TT[yT++] : null
            }
          if (!oT) break;
          YT = oT.toA, GT = oT.toA - oT.toB
        }
        return dT
      }
    }
    class KT {
      startParse(TT, wT, NT) {
        return "string" == typeof TT && (TT = new jT(TT)), NT = NT ? NT.length ? NT.map((TT => new rT(TT.from, TT.to))) : [new rT(0, 0)] : [new rT(0, TT.length)], this.createParse(TT, wT || [], NT)
      }
      parse(TT, wT, NT) {
        let dT = this.startParse(TT, wT, NT);
        for (;;) {
          let TT = dT.advance();
          if (TT) return TT
        }
      }
    }
    class jT {
      constructor(TT) {
        this.string = TT
      }
      get length() {
        return this.string.length
      }
      chunk(TT) {
        return this.string.slice(TT)
      }
      get lineChunks() {
        return !1
      }
      read(TT, wT) {
        return this.string.slice(TT, wT)
      }
    }
    new xT({
      perNode: !0
    })
  },
  53396: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => mT,
      f: () => GT,
      g: () => hT,
      k: () => eT
    });
    var dT = NT(53390);
    let yT = 0;
    class rT {
      constructor(TT, wT, NT, dT) {
        this.name = TT, this.set = wT, this.base = NT, this.modified = dT, this.id = yT++
      }
      toString() {
        let {
          name: TT
        } = this;
        for (let wT of this.modified) wT.name && (TT = `${wT.name}(${TT})`);
        return TT
      }
      static define(TT, wT) {
        let NT = "string" == typeof TT ? TT : "?";
        if (TT instanceof rT && (wT = TT), null === wT || void 0 === wT ? void 0 : wT.base) throw new Error("Can not derive from a modified tag");
        let dT = new rT(NT, [], null, []);
        if (dT.set.push(dT), wT)
          for (let yT of wT.set) dT.set.push(yT);
        return dT
      }
      static defineModifier(TT) {
        let wT = new YT(TT);
        return TT => TT.modified.indexOf(wT) > -1 ? TT : YT.get(TT.base || TT, TT.modified.concat(wT).sort(((TT, wT) => TT.id - wT.id)))
      }
    }
    let xT = 0;
    class YT {
      constructor(TT) {
        this.name = TT, this.instances = [], this.id = xT++
      }
      static get(TT, wT) {
        if (!wT.length) return TT;
        let NT = wT[0].instances.find((NT => {
          return NT.base == TT && (dT = wT, yT = NT.modified, dT.length == yT.length && dT.every(((TT, wT) => TT == yT[wT])));
          var dT, yT
        }));
        if (NT) return NT;
        let dT = [],
          yT = new rT(TT.name, dT, TT, wT);
        for (let rT of wT) rT.instances.push(yT);
        let xT = function(TT) {
          let wT = [
            []
          ];
          for (let NT = 0; NT < TT.length; NT++)
            for (let dT = 0, yT = wT.length; dT < yT; dT++) wT.push(wT[dT].concat(TT[NT]));
          return wT.sort(((TT, wT) => wT.length - TT.length))
        }(wT);
        for (let rT of TT.set)
          if (!rT.modified.length)
            for (let TT of xT) dT.push(YT.get(rT, TT));
        return yT
      }
    }

    function GT(TT) {
      let wT = Object.create(null);
      for (let NT in TT) {
        let dT = TT[NT];
        Array.isArray(dT) || (dT = [dT]);
        for (let TT of NT.split(" "))
          if (TT) {
            let NT = [],
              yT = 2,
              rT = TT;
            for (let wT = 0;;) {
              if ("..." == rT && wT > 0 && wT + 3 == TT.length) {
                yT = 1;
                break
              }
              let dT = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(rT);
              if (!dT) throw new RangeError("Invalid path: " + TT);
              if (NT.push("*" == dT[0] ? "" : '"' == dT[0][0] ? JSON.parse(dT[0]) : dT[0]), wT += dT[0].length, wT == TT.length) break;
              let xT = TT[wT++];
              if (wT == TT.length && "!" == xT) {
                yT = 0;
                break
              }
              if ("/" != xT) throw new RangeError("Invalid path: " + TT);
              rT = TT.slice(wT)
            }
            let xT = NT.length - 1,
              YT = NT[xT];
            if (!YT) throw new RangeError("Invalid path: " + TT);
            let GT = new VT(dT, yT, xT > 0 ? NT.slice(0, xT) : null);
            wT[YT] = GT.sort(wT[YT])
          }
      }
      return oT.add(wT)
    }
    const oT = new dT.j({
      combine(TT, wT) {
        let NT, dT, yT;
        for (; TT || wT;) {
          if (!TT || wT && TT.depth >= wT.depth ? (yT = wT, wT = wT.next) : (yT = TT, TT = TT.next), NT && NT.mode == yT.mode && !yT.context && !NT.context) continue;
          let rT = new VT(yT.tags, yT.mode, yT.context);
          NT ? NT.next = rT : dT = rT, NT = rT
        }
        return dT
      }
    });
    class VT {
      constructor(TT, wT, NT, dT) {
        this.tags = TT, this.mode = wT, this.context = NT, this.next = dT
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(TT) {
        return !TT || TT.depth < this.depth ? (this.next = TT, this) : (TT.next = this.sort(TT.next), TT)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function hT(TT, wT) {
      let NT = Object.create(null);
      for (let rT of TT)
        if (Array.isArray(rT.tag))
          for (let TT of rT.tag) NT[TT.id] = rT.class;
        else NT[rT.tag.id] = rT.class;
      let {
        scope: dT,
        all: yT = null
      } = wT || {};
      return {
        style: TT => {
          let wT = yT;
          for (let dT of TT)
            for (let TT of dT.set) {
              let dT = NT[TT.id];
              if (dT) {
                wT = wT ? wT + " " + dT : dT;
                break
              }
            }
          return wT
        },
        scope: dT
      }
    }

    function mT(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : TT.length,
        rT = new WT(dT, Array.isArray(wT) ? wT : [wT], NT);
      rT.highlightRange(TT.cursor(), dT, yT, "", rT.highlighters), rT.flush(yT)
    }
    VT.empty = new VT([], 2, null);
    class WT {
      constructor(TT, wT, NT) {
        this.at = TT, this.highlighters = wT, this.span = NT, this.class = ""
      }
      startSpan(TT, wT) {
        wT != this.class && (this.flush(TT), TT > this.at && (this.at = TT), this.class = wT)
      }
      flush(TT) {
        TT > this.at && this.class && this.span(this.at, TT, this.class)
      }
      highlightRange(TT, wT, NT, yT, rT) {
        let {
          type: xT,
          from: YT,
          to: GT
        } = TT;
        if (YT >= NT || GT <= wT) return;
        xT.isTop && (rT = this.highlighters.filter((TT => !TT.scope || TT.scope(xT))));
        let hT = yT,
          mT = function(TT) {
            let wT = TT.type.prop(oT);
            for (; wT && wT.context && !TT.matchContext(wT.context);) wT = wT.next;
            return wT || null
          }(TT) || VT.empty,
          WT = function(TT, wT) {
            let NT = null;
            for (let dT of TT) {
              let TT = dT.style(wT);
              TT && (NT = NT ? NT + " " + TT : TT)
            }
            return NT
          }(rT, mT.tags);
        if (WT && (hT && (hT += " "), hT += WT, 1 == mT.mode && (yT += (yT ? " " : "") + WT)), this.startSpan(Math.max(wT, YT), hT), mT.opaque) return;
        let BT = TT.tree && TT.tree.prop(dT.j.mounted);
        if (BT && BT.overlay) {
          let dT = TT.node.enter(BT.overlay[0].from + YT, 1),
            xT = this.highlighters.filter((TT => !TT.scope || TT.scope(BT.tree.type))),
            oT = TT.firstChild();
          for (let VT = 0, mT = YT;; VT++) {
            let WT = VT < BT.overlay.length ? BT.overlay[VT] : null,
              FT = WT ? WT.from + YT : GT,
              RT = Math.max(wT, mT),
              ST = Math.min(NT, FT);
            if (RT < ST && oT)
              for (; TT.from < ST && (this.highlightRange(TT, RT, ST, yT, rT), this.startSpan(Math.min(ST, TT.to), hT), !(TT.to >= FT) && TT.nextSibling()););
            if (!WT || FT > NT) break;
            mT = WT.to + YT, mT > wT && (this.highlightRange(dT.cursor(), Math.max(wT, WT.from + YT), Math.min(NT, mT), "", xT), this.startSpan(Math.min(NT, mT), hT))
          }
          oT && TT.parent()
        } else if (TT.firstChild()) {
          BT && (yT = "");
          do {
            if (!(TT.to <= wT)) {
              if (TT.from >= NT) break;
              this.highlightRange(TT, wT, NT, yT, rT), this.startSpan(Math.min(NT, TT.to), hT)
            }
          } while (TT.nextSibling());
          TT.parent()
        }
      }
    }
    const BT = rT.define,
      FT = BT(),
      RT = BT(),
      ST = BT(RT),
      AT = BT(RT),
      DT = BT(),
      MT = BT(DT),
      uT = BT(DT),
      fT = BT(),
      kT = BT(fT),
      XT = BT(),
      UT = BT(),
      lT = BT(),
      bT = BT(lT),
      gT = BT(),
      eT = {
        comment: FT,
        lineComment: BT(FT),
        blockComment: BT(FT),
        docComment: BT(FT),
        name: RT,
        variableName: BT(RT),
        typeName: ST,
        tagName: BT(ST),
        propertyName: AT,
        attributeName: BT(AT),
        className: BT(RT),
        labelName: BT(RT),
        namespace: BT(RT),
        macroName: BT(RT),
        literal: DT,
        string: MT,
        docString: BT(MT),
        character: BT(MT),
        attributeValue: BT(MT),
        number: uT,
        integer: BT(uT),
        float: BT(uT),
        bool: BT(DT),
        regexp: BT(DT),
        escape: BT(DT),
        color: BT(DT),
        url: BT(DT),
        keyword: XT,
        self: BT(XT),
        null: BT(XT),
        atom: BT(XT),
        unit: BT(XT),
        modifier: BT(XT),
        operatorKeyword: BT(XT),
        controlKeyword: BT(XT),
        definitionKeyword: BT(XT),
        moduleKeyword: BT(XT),
        operator: UT,
        derefOperator: BT(UT),
        arithmeticOperator: BT(UT),
        logicOperator: BT(UT),
        bitwiseOperator: BT(UT),
        compareOperator: BT(UT),
        updateOperator: BT(UT),
        definitionOperator: BT(UT),
        typeOperator: BT(UT),
        controlOperator: BT(UT),
        punctuation: lT,
        separator: BT(lT),
        bracket: bT,
        angleBracket: BT(bT),
        squareBracket: BT(bT),
        paren: BT(bT),
        brace: BT(bT),
        content: fT,
        heading: kT,
        heading1: BT(kT),
        heading2: BT(kT),
        heading3: BT(kT),
        heading4: BT(kT),
        heading5: BT(kT),
        heading6: BT(kT),
        contentSeparator: BT(fT),
        list: BT(fT),
        quote: BT(fT),
        emphasis: BT(fT),
        strong: BT(fT),
        link: BT(fT),
        monospace: BT(fT),
        strikethrough: BT(fT),
        inserted: BT(),
        deleted: BT(),
        changed: BT(),
        invalid: BT(),
        meta: gT,
        documentMeta: BT(gT),
        annotation: BT(gT),
        processingInstruction: BT(gT),
        definition: rT.defineModifier("definition"),
        constant: rT.defineModifier("constant"),
        function: rT.defineModifier("function"),
        standard: rT.defineModifier("standard"),
        local: rT.defineModifier("local"),
        special: rT.defineModifier("special")
      };
    for (let LT in eT) {
      let TT = eT[LT];
      TT instanceof rT && (TT.name = LT)
    }
    hT([{
      tag: eT.link,
      class: "tok-link"
    }, {
      tag: eT.heading,
      class: "tok-heading"
    }, {
      tag: eT.emphasis,
      class: "tok-emphasis"
    }, {
      tag: eT.strong,
      class: "tok-strong"
    }, {
      tag: eT.keyword,
      class: "tok-keyword"
    }, {
      tag: eT.atom,
      class: "tok-atom"
    }, {
      tag: eT.bool,
      class: "tok-bool"
    }, {
      tag: eT.url,
      class: "tok-url"
    }, {
      tag: eT.labelName,
      class: "tok-labelName"
    }, {
      tag: eT.inserted,
      class: "tok-inserted"
    }, {
      tag: eT.deleted,
      class: "tok-deleted"
    }, {
      tag: eT.literal,
      class: "tok-literal"
    }, {
      tag: eT.string,
      class: "tok-string"
    }, {
      tag: eT.number,
      class: "tok-number"
    }, {
      tag: [eT.regexp, eT.escape, eT.special(eT.string)],
      class: "tok-string2"
    }, {
      tag: eT.variableName,
      class: "tok-variableName"
    }, {
      tag: eT.local(eT.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: eT.definition(eT.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: eT.special(eT.variableName),
      class: "tok-variableName2"
    }, {
      tag: eT.definition(eT.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: eT.typeName,
      class: "tok-typeName"
    }, {
      tag: eT.namespace,
      class: "tok-namespace"
    }, {
      tag: eT.className,
      class: "tok-className"
    }, {
      tag: eT.macroName,
      class: "tok-macroName"
    }, {
      tag: eT.propertyName,
      class: "tok-propertyName"
    }, {
      tag: eT.operator,
      class: "tok-operator"
    }, {
      tag: eT.comment,
      class: "tok-comment"
    }, {
      tag: eT.meta,
      class: "tok-meta"
    }, {
      tag: eT.invalid,
      class: "tok-invalid"
    }, {
      tag: eT.punctuation,
      class: "tok-punctuation"
    }])
  },
  53411: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT.i,
      i: () => xT.r,
      m: () => xT.B,
      q: () => xT.E,
      t: () => YT.m,
      v: () => XN,
      x: () => YT.L,
      A: () => YT.gb
    });
    var dT = NT(1750),
      yT = NT(1746),
      rT = NT(78),
      xT = NT(53370),
      YT = NT(53377),
      GT = NT(53384),
      oT = NT(53390);

    function VT(TT, wT) {
      return NT => {
        let {
          state: dT,
          dispatch: yT
        } = NT;
        if (dT.readOnly) return !1;
        let rT = TT(wT, dT);
        return !!rT && (yT(dT.update(rT)), !0)
      }
    }
    const hT = VT(ST, 0),
      mT = VT(RT, 0),
      WT = VT(((TT, wT) => RT(TT, wT, function(TT) {
        let wT = [];
        for (let NT of TT.selection.Am) {
          let dT = TT.doc.lineAt(NT.from),
            yT = NT.to <= dT.to ? dT : TT.doc.lineAt(NT.to);
          yT.from > dT.from && yT.from == NT.to && (yT = NT.to == dT.to + 1 ? dT : TT.doc.lineAt(NT.to - 1));
          let rT = wT.length - 1;
          rT >= 0 && wT[rT].to > dT.from ? wT[rT].to = yT.to : wT.push({
            from: dT.from + /^\s*/.exec(dT.text)[0].length,
            to: yT.to
          })
        }
        return wT
      }(wT))), 0);

    function BT(TT, wT) {
      let NT = TT.languageDataAt("commentTokens", wT, 1);
      return NT.length ? NT[0] : {}
    }
    const FT = 50;

    function RT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wT.selection.Am,
        dT = NT.map((TT => BT(wT, TT.from).block));
      if (!dT.every((TT => TT))) return null;
      let yT = NT.map(((TT, NT) => function(TT, wT, NT, dT) {
        let yT, rT, {
            open: xT,
            close: YT
          } = wT,
          GT = TT.sliceDoc(NT - FT, NT),
          oT = TT.sliceDoc(dT, dT + FT),
          VT = /\s*$/.exec(GT)[0].length,
          hT = /^\s*/.exec(oT)[0].length,
          mT = GT.length - VT;
        if (GT.slice(mT - xT.length, mT) == xT && oT.slice(hT, hT + YT.length) == YT) return {
          open: {
            pos: NT - VT,
            margin: VT && 1
          },
          close: {
            pos: dT + hT,
            margin: hT && 1
          }
        };
        dT - NT <= 2 * FT ? yT = rT = TT.sliceDoc(NT, dT) : (yT = TT.sliceDoc(NT, NT + FT), rT = TT.sliceDoc(dT - FT, dT));
        let WT = /^\s*/.exec(yT)[0].length,
          BT = /\s*$/.exec(rT)[0].length,
          RT = rT.length - BT - YT.length;
        return yT.slice(WT, WT + xT.length) == xT && rT.slice(RT, RT + YT.length) == YT ? {
          open: {
            pos: NT + WT + xT.length,
            margin: /\s/.test(yT.charAt(WT + xT.length)) ? 1 : 0
          },
          close: {
            pos: dT - BT - YT.length,
            margin: /\s/.test(rT.charAt(RT - 1)) ? 1 : 0
          }
        } : null
      }(wT, dT[NT], TT.from, TT.to)));
      if (2 != TT && !yT.every((TT => TT))) return {
        changes: wT.changes(NT.map(((TT, wT) => yT[wT] ? [] : [{
          from: TT.from,
          insert: dT[wT].open + " "
        }, {
          from: TT.to,
          insert: " " + dT[wT].close
        }])))
      };
      if (1 != TT && yT.some((TT => TT))) {
        let TT = [];
        for (let wT, NT = 0; NT < yT.length; NT++)
          if (wT = yT[NT]) {
            let yT = dT[NT],
              {
                open: rT,
                close: xT
              } = wT;
            TT.push({
              from: rT.pos - yT.open.length,
              to: rT.pos + rT.margin
            }, {
              from: xT.pos - xT.margin,
              to: xT.pos + yT.close.length
            })
          } return {
          changes: TT
        }
      }
      return null
    }

    function ST(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wT.selection.Am,
        dT = [],
        yT = -1;
      TT: for (let {
          from: rT,
          to: xT
        }
        of NT) {
        let TT, NT = dT.length,
          YT = 1e9;
        for (let GT = rT; GT <= xT;) {
          let NT = wT.doc.lineAt(GT);
          if (void 0 == TT && (TT = BT(wT, NT.from).line, !TT)) continue TT;
          if (NT.from > yT && (rT == xT || xT > NT.from)) {
            yT = NT.from;
            let wT = /^\s*/.exec(NT.text)[0].length,
              rT = wT == NT.length,
              xT = NT.text.slice(wT, wT + TT.length) == TT ? wT : -1;
            wT < NT.text.length && wT < YT && (YT = wT), dT.push({
              line: NT,
              comment: xT,
              token: TT,
              indent: wT,
              empty: rT,
              single: !1
            })
          }
          GT = NT.to + 1
        }
        if (YT < 1e9)
          for (let wT = NT; wT < dT.length; wT++) dT[wT].indent < dT[wT].line.text.length && (dT[wT].indent = YT);
        dT.length == NT + 1 && (dT[NT].single = !0)
      }
      if (2 != TT && dT.some((TT => TT.comment < 0 && (!TT.empty || TT.single)))) {
        let TT = [];
        for (let {
            line: wT,
            token: yT,
            indent: rT,
            empty: xT,
            single: YT
          }
          of dT) !YT && xT || TT.push({
          from: wT.from + rT,
          insert: yT + " "
        });
        let NT = wT.changes(TT);
        return {
          changes: NT,
          selection: wT.selection.map(NT, 1)
        }
      }
      if (1 != TT && dT.some((TT => TT.comment >= 0))) {
        let TT = [];
        for (let {
            line: wT,
            comment: NT,
            token: yT
          }
          of dT)
          if (NT >= 0) {
            let dT = wT.from + NT,
              rT = dT + yT.length;
            " " == wT.text[rT - wT.from] && rT++, TT.push({
              from: dT,
              to: rT
            })
          } return {
          changes: TT
        }
      }
      return null
    }
    const AT = xT.c.define(),
      DT = xT.c.define(),
      MT = xT.l.define(),
      uT = xT.l.define({
        combine: TT => (0, xT.R)(TT, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (TT, wT) => wT
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (TT, wT) => (NT, dT) => TT(NT, dT) || wT(NT, dT)
        })
      }),
      fT = xT.E.define({
        create: () => zT.empty,
        update(TT, wT) {
          let NT = wT.state.facet(uT),
            dT = wT.annotation(AT);
          if (dT) {
            let yT = gT.fromTransaction(wT, dT.selection),
              rT = dT.side,
              xT = 0 == rT ? TT.undone : TT.done;
            return xT = yT ? eT(xT, xT.length, NT.minDepth, yT) : cT(xT, wT.startState.selection), new zT(0 == rT ? dT.rest : xT, 0 == rT ? xT : dT.rest)
          }
          let yT = wT.annotation(DT);
          if ("full" != yT && "before" != yT || (TT = TT.isolate()), !1 === wT.annotation(xT.L.addToHistory)) return wT.changes.empty ? TT : TT.addMapping(wT.changes.desc);
          let rT = gT.fromTransaction(wT),
            YT = wT.annotation(xT.L.time),
            GT = wT.annotation(xT.L.userEvent);
          return rT ? TT = TT.addChanges(rT, YT, GT, NT, wT) : wT.selection && (TT = TT.addSelection(wT.startState.selection, YT, GT, NT.newGroupDelay)), "full" != yT && "after" != yT || (TT = TT.isolate()), TT
        },
        toJSON: TT => ({
          done: TT.done.map((TT => TT.toJSON())),
          undone: TT.undone.map((TT => TT.toJSON()))
        }),
        fromJSON: TT => new zT(TT.done.map(gT.fromJSON), TT.undone.map(gT.fromJSON))
      });

    function kT(TT, wT) {
      return function(NT) {
        let {
          state: dT,
          dispatch: yT
        } = NT;
        if (!wT && dT.readOnly) return !1;
        let rT = dT.field(fT, !1);
        if (!rT) return !1;
        let xT = rT.pop(TT, dT, wT);
        return !!xT && (yT(xT), !0)
      }
    }
    const XT = kT(0, !1),
      UT = kT(1, !1),
      lT = kT(0, !0),
      bT = kT(1, !0);
    class gT {
      constructor(TT, wT, NT, dT, yT) {
        this.changes = TT, this.effects = wT, this.mapped = NT, this.startSelection = dT, this.selectionsAfter = yT
      }
      setSelAfter(TT) {
        return new gT(this.changes, this.effects, this.mapped, this.startSelection, TT)
      }
      toJSON() {
        var TT, wT, NT;
        return {
          changes: null === (TT = this.changes) || void 0 === TT ? void 0 : TT.toJSON(),
          mapped: null === (wT = this.mapped) || void 0 === wT ? void 0 : wT.toJSON(),
          startSelection: null === (NT = this.startSelection) || void 0 === NT ? void 0 : NT.toJSON(),
          selectionsAfter: this.selectionsAfter.map((TT => TT.toJSON()))
        }
      }
      static fromJSON(TT) {
        return new gT(TT.changes && xT.ChangeSet.fromJSON(TT.changes), [], TT.mapped && xT.d.fromJSON(TT.mapped), TT.startSelection && xT.g.fromJSON(TT.startSelection), TT.selectionsAfter.map(xT.g.fromJSON))
      }
      static fromTransaction(TT, wT) {
        let NT = ET;
        for (let dT of TT.startState.facet(MT)) {
          let wT = dT(TT);
          wT.length && (NT = NT.concat(wT))
        }
        return !NT.length && TT.changes.empty ? null : new gT(TT.changes.invert(TT.startState.doc), NT, void 0, wT || TT.startState.selection, ET)
      }
      static selection(TT) {
        return new gT(void 0, ET, void 0, void 0, TT)
      }
    }

    function eT(TT, wT, NT, dT) {
      let yT = wT + 1 > NT + 20 ? wT - NT - 1 : 0,
        rT = TT.slice(yT, wT);
      return rT.push(dT), rT
    }

    function LT(TT, wT) {
      return TT.length ? wT.length ? TT.concat(wT) : TT : wT
    }
    const ET = [],
      iT = 200;

    function cT(TT, wT) {
      if (TT.length) {
        let NT = TT[TT.length - 1],
          dT = NT.selectionsAfter.slice(Math.max(0, NT.selectionsAfter.length - iT));
        return dT.length && dT[dT.length - 1].eq(wT) ? TT : (dT.push(wT), eT(TT, TT.length - 1, 1e9, NT.setSelAfter(dT)))
      }
      return [gT.selection([wT])]
    }

    function KT(TT) {
      let wT = TT[TT.length - 1],
        NT = TT.slice();
      return NT[TT.length - 1] = wT.setSelAfter(wT.selectionsAfter.slice(0, wT.selectionsAfter.length - 1)), NT
    }

    function jT(TT, wT) {
      if (!TT.length) return TT;
      let NT = TT.length,
        dT = ET;
      for (; NT;) {
        let yT = PT(TT[NT - 1], wT, dT);
        if (yT.changes && !yT.changes.empty || yT.effects.length) {
          let wT = TT.slice(0, NT);
          return wT[NT - 1] = yT, wT
        }
        wT = yT.mapped, NT--, dT = yT.selectionsAfter
      }
      return dT.length ? [gT.selection(dT)] : ET
    }

    function PT(TT, wT, NT) {
      let dT = LT(TT.selectionsAfter.length ? TT.selectionsAfter.map((TT => TT.map(wT))) : ET, NT);
      if (!TT.changes) return gT.selection(dT);
      let yT = TT.changes.map(wT),
        rT = wT.mapDesc(TT.changes, !0),
        YT = TT.mapped ? TT.mapped.composeDesc(rT) : rT;
      return new gT(yT, xT.B.mapEffects(TT.effects, wT), YT, TT.startSelection.map(rT), dT)
    }
    const qT = /^(input\.type|delete)($|\.)/;
    class zT {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = TT, this.undone = wT, this.prevTime = NT, this.prevUserEvent = dT
      }
      isolate() {
        return this.prevTime ? new zT(this.done, this.undone) : this
      }
      addChanges(TT, wT, NT, dT, yT) {
        let rT = this.done,
          YT = rT[rT.length - 1];
        return rT = YT && YT.changes && !YT.changes.empty && TT.changes && (!NT || qT.test(NT)) && (!YT.selectionsAfter.length && wT - this.prevTime < dT.newGroupDelay && dT.joinToEvent(yT, function(TT, wT) {
          let NT = [],
            dT = !1;
          return TT.iterChangedRanges(((TT, wT) => NT.push(TT, wT))), wT.iterChangedRanges(((TT, wT, yT, rT) => {
            for (let xT = 0; xT < NT.length;) {
              let TT = NT[xT++],
                wT = NT[xT++];
              rT >= TT && yT <= wT && (dT = !0)
            }
          })), dT
        }(YT.changes, TT.changes)) || "input.type.compose" == NT) ? eT(rT, rT.length - 1, dT.minDepth, new gT(TT.changes.compose(YT.changes), LT(xT.B.mapEffects(TT.effects, YT.changes), YT.effects), YT.mapped, YT.startSelection, ET)) : eT(rT, rT.length, dT.minDepth, TT), new zT(rT, ET, wT, NT)
      }
      addSelection(TT, wT, NT, dT) {
        let yT = this.done.length ? this.done[this.done.length - 1].selectionsAfter : ET;
        return yT.length > 0 && wT - this.prevTime < dT && NT == this.prevUserEvent && NT && /^select($|\.)/.test(NT) && (rT = yT[yT.length - 1], xT = TT, rT.Am.length == xT.Am.length && 0 === rT.Am.filter(((TT, wT) => TT.empty != xT.Am[wT].empty)).length) ? this : new zT(cT(this.done, TT), this.undone, wT, NT);
        var rT, xT
      }
      addMapping(TT) {
        return new zT(jT(this.done, TT), jT(this.undone, TT), this.prevTime, this.prevUserEvent)
      }
      pop(TT, wT, NT) {
        let dT = 0 == TT ? this.done : this.undone;
        if (0 == dT.length) return null;
        let yT = dT[dT.length - 1],
          rT = yT.selectionsAfter[0] || (yT.startSelection ? yT.startSelection.map(yT.changes.invertedDesc, 1) : wT.selection);
        if (NT && yT.selectionsAfter.length) return wT.update({
          selection: yT.selectionsAfter[yT.selectionsAfter.length - 1],
          annotations: AT.of({
            side: TT,
            rest: KT(dT),
            selection: rT
          }),
          userEvent: 0 == TT ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (yT.changes) {
          let NT = 1 == dT.length ? ET : dT.slice(0, dT.length - 1);
          return yT.mapped && (NT = jT(NT, yT.mapped)), wT.update({
            changes: yT.changes,
            selection: yT.startSelection,
            effects: yT.effects,
            annotations: AT.of({
              side: TT,
              rest: NT,
              selection: rT
            }),
            filter: !1,
            userEvent: 0 == TT ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    zT.empty = new zT(ET, ET);
    const sT = [{
      key: "Mod-z",
      run: XT,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: UT,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: UT,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: lT,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: bT,
      preventDefault: !0
    }];

    function aT(TT, wT) {
      return xT.g.create(TT.Am.map(wT), TT.mainIndex)
    }

    function pT(TT, wT) {
      return TT.update({
        selection: wT,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function nT(TT, wT) {
      let {
        state: NT,
        dispatch: dT
      } = TT, yT = aT(NT.selection, wT);
      return !yT.eq(NT.selection, !0) && (dT(pT(NT, yT)), !0)
    }

    function vT(TT, wT) {
      return xT.g.cursor(wT ? TT.to : TT.from)
    }

    function JT(TT, wT) {
      return nT(TT, (NT => NT.empty ? TT.moveByChar(NT, wT) : vT(NT, wT)))
    }

    function OT(TT) {
      return TT.textDirectionAt(TT.state.selection.main.head) == YT.g.LTR
    }
    const CT = TT => JT(TT, !OT(TT)),
      ZT = TT => JT(TT, OT(TT));

    function IT(TT, wT) {
      return nT(TT, (NT => NT.empty ? TT.moveByGroup(NT, wT) : vT(NT, wT)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function tT(TT, wT, NT) {
      if (wT.type.prop(NT)) return !0;
      let dT = wT.to - wT.from;
      return dT && (dT > 2 || /[^\s,.;:]/.test(TT.sliceDoc(wT.from, wT.to))) || wT.firstChild
    }

    function QT(TT, wT, NT) {
      let dT, yT, rT = (0, GT.ub)(TT).resolveInner(wT.head),
        YT = NT ? oT.j.closedBy : oT.j.openedBy;
      for (let xT = wT.head;;) {
        let wT = NT ? rT.childAfter(xT) : rT.childBefore(xT);
        if (!wT) break;
        tT(TT, wT, YT) ? rT = wT : xT = NT ? wT.to : wT.from
      }
      return yT = rT.type.prop(YT) && (dT = NT ? (0, GT.jb)(TT, rT.from, 1) : (0, GT.jb)(TT, rT.to, -1)) && dT.matched ? NT ? dT.end.to : dT.end.from : NT ? rT.to : rT.from, xT.g.cursor(yT, NT ? -1 : 1)
    }

    function HT(TT, wT) {
      return nT(TT, (NT => {
        if (!NT.empty) return vT(NT, wT);
        let dT = TT.moveVertically(NT, wT);
        return dT.head != NT.head ? dT : TT.moveToLineBoundary(NT, wT)
      }))
    }
    const Tw = TT => HT(TT, !1),
      ww = TT => HT(TT, !0);

    function Nw(TT) {
      let wT, NT = TT.scrollDOM.clientHeight < TT.scrollDOM.scrollHeight - 2,
        dT = 0,
        yT = 0;
      if (NT) {
        for (let wT of TT.state.facet(YT.i.scrollMargins)) {
          let NT = wT(TT);
          (null === NT || void 0 === NT ? void 0 : NT.top) && (dT = Math.max(null === NT || void 0 === NT ? void 0 : NT.top, dT)), (null === NT || void 0 === NT ? void 0 : NT.bottom) && (yT = Math.max(null === NT || void 0 === NT ? void 0 : NT.bottom, yT))
        }
        wT = TT.scrollDOM.clientHeight - dT - yT
      } else wT = (TT.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: dT,
        marginBottom: yT,
        selfScroll: NT,
        height: Math.max(TT.defaultLineHeight, wT - 5)
      }
    }

    function dw(TT, wT) {
      let NT, dT = Nw(TT),
        {
          state: yT
        } = TT,
        rT = aT(yT.selection, (NT => NT.empty ? TT.moveVertically(NT, wT, dT.height) : vT(NT, wT)));
      if (rT.eq(yT.selection)) return !1;
      if (dT.selfScroll) {
        let wT = TT.coordsAtPos(yT.selection.main.head),
          xT = TT.scrollDOM.getBoundingClientRect(),
          GT = xT.top + dT.marginTop,
          oT = xT.bottom - dT.marginBottom;
        wT && wT.top > GT && wT.bottom < oT && (NT = YT.i.scrollIntoView(rT.main.head, {
          y: "start",
          yMargin: wT.top - GT
        }))
      }
      return TT.dispatch(pT(yT, rT), {
        effects: NT
      }), !0
    }
    const yw = TT => dw(TT, !1),
      rw = TT => dw(TT, !0);

    function xw(TT, wT, NT) {
      let dT = TT.lineBlockAt(wT.head),
        yT = TT.moveToLineBoundary(wT, NT);
      if (yT.head == wT.head && yT.head != (NT ? dT.to : dT.from) && (yT = TT.moveToLineBoundary(wT, NT, !1)), !NT && yT.head == dT.from && dT.length) {
        let NT = /^\s*/.exec(TT.state.sliceDoc(dT.from, Math.min(dT.from + 100, dT.to)))[0].length;
        NT && wT.head != dT.from + NT && (yT = xT.g.cursor(dT.from + NT))
      }
      return yT
    }

    function Yw(TT, wT, NT) {
      let dT = !1,
        yT = aT(TT.selection, (wT => {
          let yT = (0, GT.jb)(TT, wT.head, -1) || (0, GT.jb)(TT, wT.head, 1) || wT.head > 0 && (0, GT.jb)(TT, wT.head - 1, 1) || wT.head < TT.doc.length && (0, GT.jb)(TT, wT.head + 1, -1);
          if (!yT || !yT.end) return wT;
          dT = !0;
          let rT = yT.start.from == wT.head ? yT.end.to : yT.end.from;
          return NT ? xT.g.range(wT.anchor, rT) : xT.g.cursor(rT)
        }));
      return !!dT && (wT(pT(TT, yT)), !0)
    }

    function Gw(TT, wT) {
      let NT = aT(TT.state.selection, (TT => {
        let NT = wT(TT);
        return xT.g.range(TT.anchor, NT.head, NT.goalColumn, NT.bidiLevel || void 0, NT.assoc)
      }));
      return !NT.eq(TT.state.selection) && (TT.dispatch(pT(TT.state, NT)), !0)
    }

    function ow(TT, wT) {
      return Gw(TT, (NT => TT.moveByChar(NT, wT)))
    }
    const Vw = TT => ow(TT, !OT(TT)),
      hw = TT => ow(TT, OT(TT));

    function mw(TT, wT) {
      return Gw(TT, (NT => TT.moveByGroup(NT, wT)))
    }

    function Ww(TT, wT) {
      return Gw(TT, (NT => TT.moveVertically(NT, wT)))
    }
    const Bw = TT => Ww(TT, !1),
      Fw = TT => Ww(TT, !0);

    function Rw(TT, wT) {
      return Gw(TT, (NT => TT.moveVertically(NT, wT, Nw(TT).height)))
    }
    const Sw = TT => Rw(TT, !1),
      Aw = TT => Rw(TT, !0),
      Dw = TT => {
        let {
          state: wT,
          dispatch: NT
        } = TT;
        return NT(pT(wT, {
          anchor: 0
        })), !0
      },
      Mw = TT => {
        let {
          state: wT,
          dispatch: NT
        } = TT;
        return NT(pT(wT, {
          anchor: wT.doc.length
        })), !0
      },
      uw = TT => {
        let {
          state: wT,
          dispatch: NT
        } = TT;
        return NT(pT(wT, {
          anchor: wT.selection.main.anchor,
          head: 0
        })), !0
      },
      fw = TT => {
        let {
          state: wT,
          dispatch: NT
        } = TT;
        return NT(pT(wT, {
          anchor: wT.selection.main.anchor,
          head: wT.doc.length
        })), !0
      };

    function kw(TT, wT) {
      let {
        state: NT
      } = TT, dT = NT.selection, yT = NT.selection.Am.slice();
      for (let rT of NT.selection.Am) {
        let dT = NT.doc.lineAt(rT.head);
        if (wT ? dT.to < TT.state.doc.length : dT.from > 0)
          for (let NT = rT;;) {
            let rT = TT.moveVertically(NT, wT);
            if (rT.head < dT.from || rT.head > dT.to) {
              yT.some((TT => TT.head == rT.head)) || yT.push(rT);
              break
            }
            if (rT.head == NT.head) break;
            NT = rT
          }
      }
      return yT.length != dT.Am.length && (TT.dispatch(pT(NT, xT.g.create(yT, yT.length - 1))), !0)
    }

    function Xw(TT, wT) {
      if (TT.state.readOnly) return !1;
      let NT = "delete.selection",
        {
          state: dT
        } = TT,
        yT = dT.changeByRange((dT => {
          let {
            from: yT,
            to: rT
          } = dT;
          if (yT == rT) {
            let xT = wT(dT);
            xT < yT ? (NT = "delete.backward", xT = Uw(TT, xT, !1)) : xT > yT && (NT = "delete.forward", xT = Uw(TT, xT, !0)), yT = Math.min(yT, xT), rT = Math.max(rT, xT)
          } else yT = Uw(TT, yT, !1), rT = Uw(TT, rT, !0);
          return yT == rT ? {
            range: dT
          } : {
            changes: {
              from: yT,
              to: rT
            },
            range: xT.g.cursor(yT, yT < dT.head ? -1 : 1)
          }
        }));
      return !yT.changes.empty && (TT.dispatch(dT.update(yT, {
        scrollIntoView: !0,
        userEvent: NT,
        effects: "delete.selection" == NT ? YT.i.announce.of(dT.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function Uw(TT, wT, NT) {
      if (TT instanceof YT.i)
        for (let dT of TT.state.facet(YT.i.atomicRanges).map((wT => wT(TT)))) dT.between(wT, wT, ((TT, dT) => {
          TT < wT && dT > wT && (wT = NT ? dT : TT)
        }));
      return wT
    }
    const lw = (TT, wT, NT) => Xw(TT, (dT => {
        let yT, rT, YT = dT.from,
          {
            state: oT
          } = TT,
          VT = oT.doc.lineAt(YT);
        if (NT && !wT && YT > VT.from && YT < VT.from + 200 && !/[^ \t]/.test(yT = VT.text.slice(0, YT - VT.from))) {
          if ("\t" == yT[yT.length - 1]) return YT - 1;
          let TT = (0, xT.T)(yT, oT.tabSize) % (0, GT.W)(oT) || (0, GT.W)(oT);
          for (let wT = 0; wT < TT && " " == yT[yT.length - 1 - wT]; wT++) YT--;
          rT = YT
        } else rT = (0, xT.W)(VT.text, YT - VT.from, wT, wT) + VT.from, rT == YT && VT.number != (wT ? oT.doc.lines : 1) ? rT += wT ? 1 : -1 : !wT && /[\ufe00-\ufe0f]/.test(VT.text.slice(rT - VT.from, YT - VT.from)) && (rT = (0, xT.W)(VT.text, rT - VT.from, !1, !1) + VT.from);
        return rT
      })),
      bw = TT => lw(TT, !1, !0),
      gw = TT => lw(TT, !0, !1),
      ew = (TT, wT) => Xw(TT, (NT => {
        let dT = NT.head,
          {
            state: yT
          } = TT,
          rT = yT.doc.lineAt(dT),
          YT = yT.charCategorizer(dT);
        for (let TT = null;;) {
          if (dT == (wT ? rT.to : rT.from)) {
            dT == NT.head && rT.number != (wT ? yT.doc.lines : 1) && (dT += wT ? 1 : -1);
            break
          }
          let GT = (0, xT.W)(rT.text, dT - rT.from, wT) + rT.from,
            oT = rT.text.slice(Math.min(dT, GT) - rT.from, Math.max(dT, GT) - rT.from),
            VT = YT(oT);
          if (null != TT && VT != TT) break;
          " " == oT && dT == NT.head || (TT = VT), dT = GT
        }
        return dT
      })),
      Lw = TT => ew(TT, !1);

    function Ew(TT) {
      let wT = [],
        NT = -1;
      for (let dT of TT.selection.Am) {
        let yT = TT.doc.lineAt(dT.from),
          rT = TT.doc.lineAt(dT.to);
        if (dT.empty || dT.to != rT.from || (rT = TT.doc.lineAt(dT.to - 1)), NT >= yT.number) {
          let TT = wT[wT.length - 1];
          TT.to = rT.to, TT.Am.push(dT)
        } else wT.push({
          from: yT.from,
          to: rT.to,
          Am: [dT]
        });
        NT = rT.number + 1
      }
      return wT
    }

    function iw(TT, wT, NT) {
      if (TT.readOnly) return !1;
      let dT = [],
        yT = [];
      for (let rT of Ew(TT)) {
        if (NT ? rT.to == TT.doc.length : 0 == rT.from) continue;
        let wT = TT.doc.lineAt(NT ? rT.to + 1 : rT.from - 1),
          YT = wT.length + 1;
        if (NT) {
          dT.push({
            from: rT.to,
            to: wT.to
          }, {
            from: rT.from,
            insert: wT.text + TT.lineBreak
          });
          for (let wT of rT.Am) yT.push(xT.g.range(Math.min(TT.doc.length, wT.anchor + YT), Math.min(TT.doc.length, wT.head + YT)))
        } else {
          dT.push({
            from: wT.from,
            to: rT.from
          }, {
            from: rT.to,
            insert: TT.lineBreak + wT.text
          });
          for (let TT of rT.Am) yT.push(xT.g.range(TT.anchor - YT, TT.head - YT))
        }
      }
      return !!dT.length && (wT(TT.update({
        changes: dT,
        scrollIntoView: !0,
        selection: xT.g.create(yT, TT.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function Kw(TT, wT, NT) {
      if (TT.readOnly) return !1;
      let dT = [];
      for (let rT of Ew(TT)) NT ? dT.push({
        from: rT.from,
        insert: TT.doc.slice(rT.from, rT.to) + TT.lineBreak
      }) : dT.push({
        from: rT.to,
        insert: TT.lineBreak + TT.doc.slice(rT.from, rT.to)
      });
      let yT = TT.changes(dT);
      return wT(TT.update({
        changes: yT,
        selection: TT.selection.map(yT, NT ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const jw = Pw(!1);

    function Pw(TT) {
      return wT => {
        let {
          state: NT,
          dispatch: dT
        } = wT;
        if (NT.readOnly) return !1;
        let yT = NT.changeByRange((wT => {
          let {
            from: dT,
            to: yT
          } = wT, rT = NT.doc.lineAt(dT), YT = !TT && dT == yT && function(TT, wT) {
            if (/\(\)|\[\]|\{\}/.test(TT.sliceDoc(wT - 1, wT + 1))) return {
              from: wT,
              to: wT
            };
            let NT, dT = (0, GT.ub)(TT).resolveInner(wT),
              yT = dT.childBefore(wT),
              rT = dT.childAfter(wT);
            return yT && rT && yT.to <= wT && rT.from >= wT && (NT = yT.type.prop(oT.j.closedBy)) && NT.indexOf(rT.name) > -1 && TT.doc.lineAt(yT.to).from == TT.doc.lineAt(rT.from).from && !/\S/.test(TT.sliceDoc(yT.to, rT.from)) ? {
              from: yT.to,
              to: rT.from
            } : null
          }(NT, dT);
          TT && (dT = yT = (yT <= rT.to ? rT : NT.doc.lineAt(yT)).to);
          let VT = new GT.i(NT, {
              simulateBreak: dT,
              simulateDoubleBreak: !!YT
            }),
            hT = (0, GT.Z)(VT, dT);
          for (null == hT && (hT = (0, xT.T)(/^\s*/.exec(NT.doc.lineAt(dT).text)[0], NT.tabSize)); yT < rT.to && /\s/.test(rT.text[yT - rT.from]);) yT++;
          YT ? ({
            from: dT,
            to: yT
          } = YT) : dT > rT.from && dT < rT.from + 100 && !/\S/.test(rT.text.slice(0, dT)) && (dT = rT.from);
          let mT = ["", (0, GT.hb)(NT, hT)];
          return YT && mT.push((0, GT.hb)(NT, VT.lineIndent(rT.from, -1))), {
            changes: {
              from: dT,
              to: yT,
              insert: xT.I.of(mT)
            },
            range: xT.g.cursor(dT + 1 + mT[1].length)
          }
        }));
        return dT(NT.update(yT, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function qw(TT, wT) {
      let NT = -1;
      return TT.changeByRange((dT => {
        let yT = [];
        for (let xT = dT.from; xT <= dT.to;) {
          let rT = TT.doc.lineAt(xT);
          rT.number > NT && (dT.empty || dT.to > rT.from) && (wT(rT, yT, dT), NT = rT.number), xT = rT.to + 1
        }
        let rT = TT.changes(yT);
        return {
          changes: yT,
          range: xT.g.range(rT.mapPos(dT.anchor, 1), rT.mapPos(dT.head, 1))
        }
      }))
    }
    const zw = TT => {
        let {
          state: wT,
          dispatch: NT
        } = TT;
        return !wT.readOnly && (NT(wT.update(qw(wT, ((TT, NT) => {
          NT.push({
            from: TT.from,
            insert: wT.facet(GT.ib)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      sw = TT => {
        let {
          state: wT,
          dispatch: NT
        } = TT;
        return !wT.readOnly && (NT(wT.update(qw(wT, ((TT, NT) => {
          let dT = /^\s*/.exec(TT.text)[0];
          if (!dT) return;
          let yT = (0, xT.T)(dT, wT.tabSize),
            rT = 0,
            YT = (0, GT.hb)(wT, Math.max(0, yT - (0, GT.W)(wT)));
          for (; rT < dT.length && rT < YT.length && dT.charCodeAt(rT) == YT.charCodeAt(rT);) rT++;
          NT.push({
            from: TT.from + rT,
            to: TT.from + dT.length,
            insert: YT.slice(rT)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      aw = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: TT => nT(TT, (wT => QT(TT.state, wT, !OT(TT)))),
        shift: TT => Gw(TT, (wT => QT(TT.state, wT, !OT(TT))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: TT => nT(TT, (wT => QT(TT.state, wT, OT(TT)))),
        shift: TT => Gw(TT, (wT => QT(TT.state, wT, OT(TT))))
      }, {
        key: "Alt-ArrowUp",
        run: TT => {
          let {
            state: wT,
            dispatch: NT
          } = TT;
          return iw(wT, NT, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: TT => {
          let {
            state: wT,
            dispatch: NT
          } = TT;
          return Kw(wT, NT, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: TT => {
          let {
            state: wT,
            dispatch: NT
          } = TT;
          return iw(wT, NT, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: TT => {
          let {
            state: wT,
            dispatch: NT
          } = TT;
          return Kw(wT, NT, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: TT => kw(TT, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: TT => kw(TT, !0)
      }, {
        key: "Escape",
        run: TT => {
          let {
            state: wT,
            dispatch: NT
          } = TT, dT = wT.selection, yT = null;
          return dT.Am.length > 1 ? yT = xT.g.create([dT.main]) : dT.main.empty || (yT = xT.g.create([xT.g.cursor(dT.main.head)])), !!yT && (NT(pT(wT, yT)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: Pw(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: TT => {
          let {
            state: wT,
            dispatch: NT
          } = TT, dT = Ew(wT).map((TT => {
            let {
              from: NT,
              to: dT
            } = TT;
            return xT.g.range(NT, Math.min(dT + 1, wT.doc.length))
          }));
          return NT(wT.update({
            selection: xT.g.create(dT),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: TT => {
          let {
            state: wT,
            dispatch: NT
          } = TT, dT = aT(wT.selection, (TT => {
            let NT = (0, GT.ub)(wT),
              dT = NT.resolveStack(TT.from, 1);
            if (TT.empty) {
              let wT = NT.resolveStack(TT.from, -1);
              wT.node.from >= dT.node.from && wT.node.to <= dT.node.to && (dT = wT)
            }
            for (let wT = dT; wT; wT = wT.next) {
              let {
                node: NT
              } = wT;
              if ((NT.from < TT.from && NT.to >= TT.to || NT.to > TT.to && NT.from <= TT.from) && wT.next) return xT.g.range(NT.to, NT.from)
            }
            return TT
          }));
          return !dT.eq(wT.selection) && (NT(pT(wT, dT)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: sw
      }, {
        key: "Mod-]",
        run: zw
      }, {
        key: "Mod-Alt-\\",
        run: TT => {
          let {
            state: wT,
            dispatch: NT
          } = TT;
          if (wT.readOnly) return !1;
          let dT = Object.create(null),
            yT = new GT.i(wT, {
              overrideIndentation: TT => {
                let wT = dT[TT];
                return null == wT ? -1 : wT
              }
            }),
            rT = qw(wT, ((TT, NT, rT) => {
              let xT = (0, GT.Z)(yT, TT.from);
              if (null == xT) return;
              /\S/.test(TT.text) || (xT = 0);
              let YT = /^\s*/.exec(TT.text)[0],
                oT = (0, GT.hb)(wT, xT);
              (YT != oT || rT.from < TT.from + YT.length) && (dT[TT.from] = xT, NT.push({
                from: TT.from,
                to: TT.from + YT.length,
                insert: oT
              }))
            }));
          return rT.changes.empty || NT(wT.update(rT, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: TT => {
          if (TT.state.readOnly) return !1;
          let {
            state: wT
          } = TT, NT = wT.changes(Ew(wT).map((TT => {
            let {
              from: NT,
              to: dT
            } = TT;
            return NT > 0 ? NT-- : dT < wT.doc.length && dT++, {
              from: NT,
              to: dT
            }
          }))), dT = aT(wT.selection, (wT => {
            let NT;
            if (TT.lineWrapping) {
              let dT = TT.lineBlockAt(wT.head),
                yT = TT.coordsAtPos(wT.head, wT.assoc || 1);
              yT && (NT = dT.bottom + TT.documentTop - yT.bottom + TT.defaultLineHeight / 2)
            }
            return TT.moveVertically(wT, !0, NT)
          })).map(NT);
          return TT.dispatch({
            changes: NT,
            selection: dT,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: TT => {
          let {
            state: wT,
            dispatch: NT
          } = TT;
          return Yw(wT, NT, !1)
        }
      }, {
        key: "Mod-/",
        run: TT => {
          let {
            state: wT
          } = TT, NT = wT.doc.lineAt(wT.selection.main.from), dT = BT(TT.state, NT.from);
          return dT.line ? hT(TT) : !!dT.block && WT(TT)
        }
      }, {
        key: "Alt-A",
        run: mT
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: TT => (TT.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: CT,
        shift: Vw,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: TT => IT(TT, !OT(TT)),
        shift: TT => mw(TT, !OT(TT)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: TT => nT(TT, (wT => xw(TT, wT, !OT(TT)))),
        shift: TT => Gw(TT, (wT => xw(TT, wT, !OT(TT)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: ZT,
        shift: hw,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: TT => IT(TT, OT(TT)),
        shift: TT => mw(TT, OT(TT)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: TT => nT(TT, (wT => xw(TT, wT, OT(TT)))),
        shift: TT => Gw(TT, (wT => xw(TT, wT, OT(TT)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: Tw,
        shift: Bw,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: Dw,
        shift: uw
      }, {
        mac: "Ctrl-ArrowUp",
        run: yw,
        shift: Sw
      }, {
        key: "ArrowDown",
        run: ww,
        shift: Fw,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: Mw,
        shift: fw
      }, {
        mac: "Ctrl-ArrowDown",
        run: rw,
        shift: Aw
      }, {
        key: "PageUp",
        run: yw,
        shift: Sw
      }, {
        key: "PageDown",
        run: rw,
        shift: Aw
      }, {
        key: "Home",
        run: TT => nT(TT, (wT => xw(TT, wT, !1))),
        shift: TT => Gw(TT, (wT => xw(TT, wT, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: Dw,
        shift: uw
      }, {
        key: "End",
        run: TT => nT(TT, (wT => xw(TT, wT, !0))),
        shift: TT => Gw(TT, (wT => xw(TT, wT, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: Mw,
        shift: fw
      }, {
        key: "Enter",
        run: jw,
        shift: jw
      }, {
        key: "Mod-a",
        run: TT => {
          let {
            state: wT,
            dispatch: NT
          } = TT;
          return NT(wT.update({
            selection: {
              anchor: 0,
              head: wT.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: bw,
        shift: bw,
        preventDefault: !0
      }, {
        key: "Delete",
        run: gw,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: Lw,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: TT => ew(TT, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: TT => Xw(TT, (wT => {
          let NT = TT.moveToLineBoundary(wT, !1).head;
          return wT.head > NT ? NT : Math.max(0, wT.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: TT => Xw(TT, (wT => {
          let NT = TT.moveToLineBoundary(wT, !0).head;
          return wT.head < NT ? NT : Math.min(TT.state.doc.length, wT.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: CT,
        shift: Vw,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: ZT,
        shift: hw
      }, {
        key: "Ctrl-p",
        run: Tw,
        shift: Bw
      }, {
        key: "Ctrl-n",
        run: ww,
        shift: Fw
      }, {
        key: "Ctrl-a",
        run: TT => nT(TT, (wT => xT.g.cursor(TT.lineBlockAt(wT.head).from, 1))),
        shift: TT => Gw(TT, (wT => xT.g.cursor(TT.lineBlockAt(wT.head).from)))
      }, {
        key: "Ctrl-e",
        run: TT => nT(TT, (wT => xT.g.cursor(TT.lineBlockAt(wT.head).to, -1))),
        shift: TT => Gw(TT, (wT => xT.g.cursor(TT.lineBlockAt(wT.head).to)))
      }, {
        key: "Ctrl-d",
        run: gw
      }, {
        key: "Ctrl-h",
        run: bw
      }, {
        key: "Ctrl-k",
        run: TT => Xw(TT, (wT => {
          let NT = TT.lineBlockAt(wT.head).to;
          return wT.head < NT ? NT : Math.min(TT.state.doc.length, wT.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: Lw
      }, {
        key: "Ctrl-o",
        run: TT => {
          let {
            state: wT,
            dispatch: NT
          } = TT;
          if (wT.readOnly) return !1;
          let dT = wT.changeByRange((TT => ({
            changes: {
              from: TT.from,
              to: TT.to,
              insert: xT.I.of(["", ""])
            },
            range: xT.g.cursor(TT.from)
          })));
          return NT(wT.update(dT, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: TT => {
          let {
            state: wT,
            dispatch: NT
          } = TT;
          if (wT.readOnly) return !1;
          let dT = wT.changeByRange((TT => {
            if (!TT.empty || 0 == TT.from || TT.from == wT.doc.length) return {
              range: TT
            };
            let NT = TT.from,
              dT = wT.doc.lineAt(NT),
              yT = NT == dT.from ? NT - 1 : (0, xT.W)(dT.text, NT - dT.from, !1) + dT.from,
              rT = NT == dT.to ? NT + 1 : (0, xT.W)(dT.text, NT - dT.from, !0) + dT.from;
            return {
              changes: {
                from: yT,
                to: rT,
                insert: wT.doc.slice(NT, rT).append(wT.doc.slice(yT, NT))
              },
              range: xT.g.cursor(rT)
            }
          }));
          return !dT.changes.empty && (NT(wT.update(dT, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: rw
      }].map((TT => ({
        mac: TT.key,
        run: TT.run,
        shift: TT.shift
      }))))),
      pw = {
        key: "Tab",
        run: zw,
        shift: sw
      };
    var nw = NT(53415),
      vw = NT(53364),
      Jw = NT(53423),
      Ow = function(TT) {
        void 0 === TT && (TT = {});
        var {
          crosshairCursor: wT = !1
        } = TT, NT = [];
        !1 !== TT.closeBracketsKeymap && (NT = NT.concat(vw.f)), !1 !== TT.defaultKeymap && (NT = NT.concat(aw)), !1 !== TT.searchKeymap && (NT = NT.concat(nw.k)), !1 !== TT.historyKeymap && (NT = NT.concat(sT)), !1 !== TT.foldKeymap && (NT = NT.concat(GT.N)), !1 !== TT.completionKeymap && (NT = NT.concat(vw.n)), !1 !== TT.lintKeymap && (NT = NT.concat(Jw.b));
        var dT = [];
        return !1 !== TT.lineNumbers && dT.push((0, YT.P)()), !1 !== TT.highlightActiveLineGutter && dT.push((0, YT.G)()), !1 !== TT.highlightSpecialChars && dT.push((0, YT.K)()), !1 !== TT.history && dT.push(function() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [fT, uT.of(TT), YT.i.domEventHandlers({
            beforeinput(TT, wT) {
              let NT = "historyUndo" == TT.inputType ? XT : "historyRedo" == TT.inputType ? UT : null;
              return !!NT && (TT.preventDefault(), NT(wT))
            }
          })]
        }()), !1 !== TT.foldGutter && dT.push((0, GT.H)()), !1 !== TT.drawSelection && dT.push((0, YT.q)()), !1 !== TT.dropCursor && dT.push((0, YT.t)()), !1 !== TT.allowMultipleSelections && dT.push(xT.k.allowMultipleSelections.of(!0)), !1 !== TT.indentOnInput && dT.push((0, GT.db)()), !1 !== TT.syntaxHighlighting && dT.push((0, GT.pb)(GT.v, {
          fallback: !0
        })), !1 !== TT.bracketMatching && dT.push((0, GT.t)()), !1 !== TT.closeBrackets && dT.push((0, vw.h)()), !1 !== TT.autocompletion && dT.push((0, vw.c)()), !1 !== TT.rectangularSelection && dT.push((0, YT.Y)()), !1 !== wT && dT.push((0, YT.o)()), !1 !== TT.highlightActiveLine && dT.push((0, YT.J)()), !1 !== TT.highlightSelectionMatches && dT.push((0, nw.h)()), TT.tabSize && "number" === typeof TT.tabSize && dT.push(GT.ib.of(" ".repeat(TT.tabSize))), dT.concat([YT.M.of(NT.flat())]).filter(Boolean)
      },
      Cw = NT(53396);
    const Zw = "#e5c07b",
      Iw = "#e06c75",
      tw = "#56b6c2",
      Qw = "#ffffff",
      Hw = "#abb2bf",
      TN = "#7d8799",
      wN = "#61afef",
      NN = "#98c379",
      dN = "#d19a66",
      yN = "#c678dd",
      rN = "#21252b",
      xN = "#2c313a",
      YN = "#282c34",
      GN = "#353a42",
      oN = "#3E4451",
      VN = "#528bff",
      hN = YT.i.theme({
        "&": {
          color: Hw,
          backgroundColor: YN
        },
        ".cm-content": {
          caretColor: VN
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: VN
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: oN
        },
        ".cm-panels": {
          backgroundColor: rN,
          color: Hw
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
          color: TN,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: xN
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: GN
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: GN,
          borderBottomColor: GN
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: xN,
            color: Hw
          }
        }
      }, {
        dark: !0
      }),
      mN = GT.e.define([{
        tag: Cw.k.keyword,
        color: yN
      }, {
        tag: [Cw.k.name, Cw.k.deleted, Cw.k.character, Cw.k.propertyName, Cw.k.macroName],
        color: Iw
      }, {
        tag: [Cw.k.function(Cw.k.variableName), Cw.k.labelName],
        color: wN
      }, {
        tag: [Cw.k.color, Cw.k.constant(Cw.k.name), Cw.k.standard(Cw.k.name)],
        color: dN
      }, {
        tag: [Cw.k.definition(Cw.k.name), Cw.k.separator],
        color: Hw
      }, {
        tag: [Cw.k.typeName, Cw.k.className, Cw.k.number, Cw.k.changed, Cw.k.annotation, Cw.k.modifier, Cw.k.self, Cw.k.namespace],
        color: Zw
      }, {
        tag: [Cw.k.operator, Cw.k.operatorKeyword, Cw.k.url, Cw.k.escape, Cw.k.regexp, Cw.k.link, Cw.k.special(Cw.k.string)],
        color: tw
      }, {
        tag: [Cw.k.meta, Cw.k.comment],
        color: TN
      }, {
        tag: Cw.k.strong,
        fontWeight: "bold"
      }, {
        tag: Cw.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: Cw.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Cw.k.link,
        color: TN,
        textDecoration: "underline"
      }, {
        tag: Cw.k.heading,
        fontWeight: "bold",
        color: Iw
      }, {
        tag: [Cw.k.atom, Cw.k.bool, Cw.k.special(Cw.k.variableName)],
        color: dN
      }, {
        tag: [Cw.k.processingInstruction, Cw.k.string, Cw.k.inserted],
        color: NN
      }, {
        tag: Cw.k.invalid,
        color: Qw
      }]),
      WN = [hN, (0, GT.pb)(mN)];
    var BN = YT.i.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class FN {
      constructor(TT, wT) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = wT, this.timeoutMS = wT, this.callbacks.push(TT)
      }
      wm() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var TT = this.callbacks.slice();
          this.callbacks.length = 0, TT.forEach((TT => {
            try {
              TT()
            } catch (wT) {
              console.error("TimeoutLatch callback error:", wT)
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
    class RN {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(TT) {
        this.latches.add(TT), this.start()
      }
      remove(TT) {
        this.latches.delete(TT), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((TT => {
            TT.wm(), TT.isDone && this.remove(TT)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var SN = null,
      AN = xT.c.define(),
      DN = [];

    function MN(TT) {
      var {
        value: wT,
        selection: NT,
        onChange: dT,
        onStatistics: yT,
        onCreateEditor: GT,
        onUpdate: oT,
        extensions: VT = DN,
        autoFocus: hT,
        theme: mT = "light",
        height: WT = null,
        minHeight: BT = null,
        maxHeight: FT = null,
        width: RT = null,
        minWidth: ST = null,
        maxWidth: AT = null,
        placeholder: DT = "",
        editable: MT = !0,
        readOnly: uT = !1,
        indentWithTab: fT = !0,
        basicSetup: kT = !0,
        root: XT,
        initialState: UT
      } = TT, [lT, bT] = (0, rT.useState)(), [gT, eT] = (0, rT.useState)(), [LT, ET] = (0, rT.useState)(), iT = (0, rT.useState)((() => ({
        current: null
      })))[0], cT = (0, rT.useState)((() => ({
        current: null
      })))[0], KT = YT.i.theme({
        "&": {
          height: WT,
          minHeight: BT,
          maxHeight: FT,
          width: RT,
          minWidth: ST,
          maxWidth: AT
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), jT = YT.i.updateListener.of((TT => {
        if (TT.docChanged && "function" === typeof dT && !TT.transactions.some((TT => TT.annotation(AN)))) {
          iT.current ? iT.current.reset() : (iT.current = new FN((() => {
            if (cT.current) {
              var TT = cT.current;
              cT.current = null, TT()
            }
            iT.current = null
          }), 200), ("undefined" === typeof window ? new RN : (SN || (SN = new RN), SN)).add(iT.current));
          var wT = TT.state.doc.toString();
          dT(wT, TT)
        }
        yT && yT((TT => ({
          line: TT.state.doc.lineAt(TT.state.selection.main.from),
          lineCount: TT.state.doc.lines,
          lineBreak: TT.state.lineBreak,
          length: TT.state.doc.length,
          readOnly: TT.state.readOnly,
          tabSize: TT.state.tabSize,
          selection: TT.state.selection,
          selectionAsSingle: TT.state.selection.asSingle().main,
          Am: TT.state.selection.Am,
          selectionCode: TT.state.sliceDoc(TT.state.selection.main.from, TT.state.selection.main.to),
          selections: TT.state.selection.Am.map((wT => TT.state.sliceDoc(wT.from, wT.to))),
          selectedText: TT.state.selection.Am.some((TT => !TT.empty))
        }))(TT))
      })), PT = function(TT) {
        void 0 === TT && (TT = {});
        var {
          indentWithTab: wT = !0,
          editable: NT = !0,
          readOnly: dT = !1,
          theme: yT = "light",
          placeholder: rT = "",
          basicSetup: GT = !0
        } = TT, oT = [];
        switch (wT && oT.unshift(YT.M.of([pw])), GT && ("boolean" === typeof GT ? oT.unshift(Ow()) : oT.unshift(Ow(GT))), rT && oT.unshift((0, YT.W)(rT)), yT) {
          case "light":
            oT.push(BN);
            break;
          case "dark":
            oT.push(WN);
            break;
          case "none":
            break;
          default:
            oT.push(yT)
        }
        return !1 === NT && oT.push(YT.i.editable.of(!1)), dT && oT.push(xT.k.readOnly.of(!0)), [...oT]
      }({
        theme: mT,
        editable: MT,
        readOnly: uT,
        placeholder: DT,
        indentWithTab: fT,
        basicSetup: kT
      }), qT = [jT, KT, ...PT];
      return oT && "function" === typeof oT && qT.push(YT.i.updateListener.of(oT)), qT = qT.concat(VT), (0, rT.useLayoutEffect)((() => {
        if (lT && !LT) {
          var TT = {
              doc: wT,
              selection: NT,
              extensions: qT
            },
            dT = UT ? xT.k.fromJSON(UT.json, TT, UT.fields) : xT.k.create(TT);
          if (ET(dT), !gT) {
            var yT = new YT.i({
              state: dT,
              parent: lT,
              root: XT
            });
            eT(yT), GT && GT(yT, dT)
          }
        }
        return () => {
          gT && (ET(void 0), eT(void 0))
        }
      }), [lT, LT]), (0, rT.useEffect)((() => {
        TT.container && bT(TT.container)
      }), [TT.container]), (0, rT.useEffect)((() => () => {
        gT && (gT.destroy(), eT(void 0)), iT.current && (iT.current.cancel(), iT.current = null)
      }), [gT]), (0, rT.useEffect)((() => {
        hT && gT && gT.focus()
      }), [hT, gT]), (0, rT.useEffect)((() => {
        gT && gT.dispatch({
          effects: xT.B.reconfigure.of(qT)
        })
      }), [mT, VT, WT, BT, FT, RT, ST, AT, DT, MT, uT, fT, kT, dT, oT]), (0, rT.useEffect)((() => {
        if (void 0 !== wT) {
          var TT = gT ? gT.state.doc.toString() : "";
          if (gT && wT !== TT) {
            var NT = () => {
              gT && wT !== gT.state.doc.toString() && gT.dispatch({
                changes: {
                  from: 0,
                  to: gT.state.doc.toString().length,
                  insert: wT || ""
                },
                annotations: [AN.of(!0)]
              })
            };
            iT.current && !iT.current.isDone ? cT.current = NT : NT()
          }
        }
      }), [wT, gT]), {
        state: LT,
        setState: ET,
        view: gT,
        setView: eT,
        container: lT,
        setContainer: bT
      }
    }
    var uN = NT(1513),
      fN = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      kN = (0, rT.forwardRef)(((TT, wT) => {
        var {
          className: NT,
          value: xT = "",
          selection: YT,
          extensions: GT = [],
          onChange: oT,
          onStatistics: VT,
          onCreateEditor: hT,
          onUpdate: mT,
          autoFocus: WT,
          theme: BT = "light",
          height: FT,
          minHeight: RT,
          maxHeight: ST,
          width: AT,
          minWidth: DT,
          maxWidth: MT,
          basicSetup: uT,
          placeholder: fT,
          indentWithTab: kT,
          editable: XT,
          readOnly: UT,
          root: lT,
          initialState: bT
        } = TT, gT = (0, yT.d)(TT, fN), eT = (0, rT.useRef)(null), {
          state: LT,
          view: ET,
          container: iT,
          setContainer: cT
        } = MN({
          root: lT,
          value: xT,
          autoFocus: WT,
          theme: BT,
          height: FT,
          minHeight: RT,
          maxHeight: ST,
          width: AT,
          minWidth: DT,
          maxWidth: MT,
          basicSetup: uT,
          placeholder: fT,
          indentWithTab: kT,
          editable: XT,
          readOnly: UT,
          selection: YT,
          onChange: oT,
          onStatistics: VT,
          onCreateEditor: hT,
          onUpdate: mT,
          extensions: GT,
          initialState: bT
        });
        (0, rT.useImperativeHandle)(wT, (() => ({
          editor: eT.current,
          state: LT,
          view: ET
        })), [eT, iT, LT, ET]);
        var KT = (0, rT.useCallback)((TT => {
          eT.current = TT, cT(TT)
        }), [cT]);
        if ("string" !== typeof xT) throw new Error("value must be typeof string but got " + typeof xT);
        var jT = "string" === typeof BT ? "cm-theme-" + BT : "cm-theme";
        return (0, uN.jsx)("div", (0, dT.d)({
          ref: KT,
          className: jT + (NT ? " " + NT : "")
        }, gT))
      }));
    kN.displayName = "CodeMirror";
    const XN = kN
  },
  53382: (TT, wT, NT) => {
    function dT() {
      var TT = arguments[0];
      "string" == typeof TT && (TT = document.createElement(TT));
      var wT = 1,
        NT = arguments[1];
      if (NT && "object" == typeof NT && null == NT.nodeType && !Array.isArray(NT)) {
        for (var dT in NT)
          if (Object.prototype.hasOwnProperty.call(NT, dT)) {
            var rT = NT[dT];
            "string" == typeof rT ? TT.setAttribute(dT, rT) : null != rT && (TT[dT] = rT)
          } wT++
      }
      for (; wT < arguments.length; wT++) yT(TT, arguments[wT]);
      return TT
    }

    function yT(TT, wT) {
      if ("string" == typeof wT) TT.appendChild(document.createTextNode(wT));
      else if (null == wT);
      else if (null != wT.nodeType) TT.appendChild(wT);
      else {
        if (!Array.isArray(wT)) throw new RangeError("Unsupported child node: " + wT);
        for (var NT = 0; NT < wT.length; NT++) yT(TT, wT[NT])
      }
    }
    NT.d(wT, {
      e: () => dT
    })
  },
  53380: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => xT
    });
    const dT = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      yT = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      rT = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class xT {
      constructor(TT, wT) {
        this.rules = [];
        let {
          finish: NT
        } = wT || {};

        function dT(TT) {
          return /^@/.test(TT) ? [TT] : TT.split(/,\s*/)
        }

        function yT(TT, wT, rT, xT) {
          let YT = [],
            GT = /^@(\w+)\b/.exec(TT[0]),
            oT = GT && "keyframes" == GT[1];
          if (GT && null == wT) return rT.push(TT[0] + ";");
          for (let NT in wT) {
            let xT = wT[NT];
            if (/&/.test(NT)) yT(NT.split(/,\s*/).map((wT => TT.map((TT => wT.replace(/&/, TT))))).reduce(((TT, wT) => TT.concat(wT))), xT, rT);
            else if (xT && "object" == typeof xT) {
              if (!GT) throw new RangeError("The value of a property (" + NT + ") should be a primitive value.");
              yT(dT(NT), xT, YT, oT)
            } else null != xT && YT.push(NT.replace(/_.*/, "").replace(/[A-Z]/g, (TT => "-" + TT.toLowerCase())) + ": " + xT + ";")
          }(YT.length || oT) && rT.push((!NT || GT || xT ? TT : TT.map(NT)).join(", ") + " {" + YT.join(" ") + "}")
        }
        for (let rT in TT) yT(dT(rT), TT[rT], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let TT = rT[dT] || 1;
        return rT[dT] = TT + 1, "\u037c" + TT.toString(36)
      }
      static mount(TT, wT, NT) {
        let dT = TT[yT],
          rT = NT && NT.nonce;
        dT ? rT && dT.setNonce(rT) : dT = new GT(TT, rT), dT.mount(Array.isArray(wT) ? wT : [wT], TT)
      }
    }
    let YT = new Map;
    class GT {
      constructor(TT, wT) {
        let NT = TT.ownerDocument || TT,
          dT = NT.defaultView;
        if (!TT.head && TT.adoptedStyleSheets && dT.CSSStyleSheet) {
          let wT = YT.get(NT);
          if (wT) return TT[yT] = wT;
          this.sheet = new dT.CSSStyleSheet, YT.set(NT, this)
        } else this.styleTag = NT.createElement("style"), wT && this.styleTag.setAttribute("nonce", wT);
        this.modules = [], TT[yT] = this
      }
      mount(TT, wT) {
        let NT = this.sheet,
          dT = 0,
          yT = 0;
        for (let rT = 0; rT < TT.length; rT++) {
          let wT = TT[rT],
            xT = this.modules.indexOf(wT);
          if (xT < yT && xT > -1 && (this.modules.splice(xT, 1), yT--, xT = -1), -1 == xT) {
            if (this.modules.splice(yT++, 0, wT), NT)
              for (let TT = 0; TT < wT.rules.length; TT++) NT.insertRule(wT.rules[TT], dT++)
          } else {
            for (; yT < xT;) dT += this.modules[yT++].rules.length;
            dT += wT.rules.length, yT++
          }
        }
        if (NT) wT.adoptedStyleSheets.indexOf(this.sheet) < 0 && (wT.adoptedStyleSheets = [this.sheet, ...wT.adoptedStyleSheets]);
        else {
          let TT = "";
          for (let wT = 0; wT < this.modules.length; wT++) TT += this.modules[wT].getRules() + "\n";
          this.styleTag.textContent = TT;
          let NT = wT.head || wT;
          this.styleTag.parentNode != NT && NT.insertBefore(this.styleTag, NT.firstChild)
        }
      }
      setNonce(TT) {
        this.styleTag && this.styleTag.getAttribute("nonce") != TT && this.styleTag.setAttribute("nonce", TT)
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);