export const id = 647;
export const ids = [647];
export const modules = {
  56242: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => Zu,
      h: () => Pu,
      j: () => qu,
      k: () => NU,
      l: () => ju,
      m: () => dU,
      q: () => Wu
    });
    var tU = FU(56245),
      aU = FU(56250),
      gU = FU(56272);
    class pU {
      constructor(UU, uU, FU, tU) {
        this.state = UU, this.pos = uU, this.explicit = FU, this.view = tU, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(UU) {
        let uU = (0, gU.rb)(this.state).resolveInner(this.pos, -1);
        for (; uU && UU.indexOf(uU.name) < 0;) uU = uU.parent;
        return uU ? {
          from: uU.from,
          to: this.pos,
          text: this.state.sliceDoc(uU.from, this.pos),
          type: uU.type
        } : null
      }
      matchBefore(UU) {
        let uU = this.state.doc.lineAt(this.pos),
          FU = Math.max(uU.from, this.pos - 250),
          tU = uU.text.slice(FU - uU.from, this.pos - uU.from),
          aU = tU.search(WU(UU, !1));
        return aU < 0 ? null : {
          from: FU + aU,
          to: this.pos,
          text: tU.slice(aU)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(UU, uU, FU) {
        "abort" == UU && this.abortListeners && (this.abortListeners.push(uU), FU && FU.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function nU(UU) {
      let uU = Object.keys(UU).join(""),
        FU = /\w/.test(uU);
      return FU && (uU = uU.replace(/\w/g, "")), `[${FU?"\\w":""}${uU.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function NU(UU) {
      let uU = UU.map((UU => "string" == typeof UU ? {
          label: UU
        } : UU)),
        [FU, tU] = uU.every((UU => /^\w+$/.test(UU.label))) ? [/\w*$/, /\w+$/] : function(UU) {
          let uU = Object.create(null),
            FU = Object.create(null);
          for (let {
              label: aU
            }
            of UU) {
            uU[aU[0]] = !0;
            for (let UU = 1; UU < aU.length; UU++) FU[aU[UU]] = !0
          }
          let tU = nU(uU) + nU(FU) + "*$";
          return [new RegExp("^" + tU), new RegExp(tU)]
        }(uU);
      return UU => {
        let aU = UU.matchBefore(tU);
        return aU || UU.explicit ? {
          from: aU ? aU.from : UU.pos,
          options: uU,
          validFor: FU
        } : null
      }
    }

    function dU(UU, uU) {
      return FU => {
        for (let uU = (0, gU.rb)(FU.state).resolveInner(FU.pos, -1); uU; uU = uU.parent) {
          if (UU.indexOf(uU.name) > -1) return null;
          if (uU.type.isTop) break
        }
        return uU(FU)
      }
    }
    class AU {
      constructor(UU, uU, FU, tU) {
        this.completion = UU, this.source = uU, this.match = FU, this.score = tU
      }
    }

    function oU(UU) {
      return UU.selection.main.from
    }

    function WU(UU, uU) {
      var FU;
      let {
        source: tU
      } = UU, aU = uU && "^" != tU[0], gU = "$" != tU[tU.length - 1];
      return aU || gU ? new RegExp(`${aU?"^":""}(?:${tU})${gU?"$":""}`, null !== (FU = UU.flags) && void 0 !== FU ? FU : UU.ignoreCase ? "i" : "") : UU
    }
    const KU = tU.d.define();

    function xU(UU, uU, FU, aU) {
      let {
        main: gU
      } = UU.selection, pU = FU - gU.from, nU = aU - gU.from;
      return {
        ...UU.changeByRange((NU => {
          if (NU != gU && FU != aU && UU.sliceDoc(NU.from + pU, NU.from + nU) != UU.sliceDoc(FU, aU)) return {
            range: NU
          };
          let dU = UU.toText(uU);
          return {
            changes: {
              from: NU.from + pU,
              to: aU == gU.from ? NU.to : NU.from + nU,
              insert: dU
            },
            range: tU.l.cursor(NU.from + pU + dU.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const LU = new WeakMap;

    function eU(UU) {
      if (!Array.isArray(UU)) return UU;
      let uU = LU.get(UU);
      return uU || LU.set(UU, uU = NU(UU)), uU
    }
    const bU = tU.J.define(),
      qU = tU.J.define();
    class CU {
      constructor(UU) {
        this.pattern = UU, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let uU = 0; uU < UU.length;) {
          let FU = (0, tU.U)(UU, uU),
            aU = (0, tU.V)(FU);
          this.chars.push(FU);
          let gU = UU.slice(uU, uU + aU),
            pU = gU.toUpperCase();
          this.folded.push((0, tU.U)(pU == gU ? gU.toLowerCase() : pU, 0)), uU += aU
        }
        this.astral = UU.length != this.chars.length
      }
      ret(UU, uU) {
        return this.score = UU, this.matched = uU, this
      }
      match(UU) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (UU.length < this.pattern.length) return null;
        let {
          chars: uU,
          folded: FU,
          any: aU,
          precise: gU,
          byWord: pU
        } = this;
        if (1 == uU.length) {
          let aU = (0, tU.U)(UU, 0),
            gU = (0, tU.V)(aU),
            pU = gU == UU.length ? 0 : -100;
          if (aU == uU[0]);
          else {
            if (aU != FU[0]) return null;
            pU += -200
          }
          return this.ret(pU, [0, gU])
        }
        let nU = UU.indexOf(this.pattern);
        if (0 == nU) return this.ret(UU.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let NU = uU.length,
          dU = 0;
        if (nU < 0) {
          for (let gU = 0, pU = Math.min(UU.length, 200); gU < pU && dU < NU;) {
            let pU = (0, tU.U)(UU, gU);
            pU != uU[dU] && pU != FU[dU] || (aU[dU++] = gU), gU += (0, tU.V)(pU)
          }
          if (dU < NU) return null
        }
        let AU = 0,
          oU = 0,
          WU = !1,
          KU = 0,
          xU = -1,
          LU = -1,
          eU = /[a-z]/.test(UU),
          bU = !0;
        for (let qU = 0, CU = Math.min(UU.length, 200), vU = 0; qU < CU && oU < NU;) {
          let aU = (0, tU.U)(UU, qU);
          nU < 0 && (AU < NU && aU == uU[AU] && (gU[AU++] = qU), KU < NU && (aU == uU[KU] || aU == FU[KU] ? (0 == KU && (xU = qU), LU = qU + 1, KU++) : KU = 0));
          let dU, CU = aU < 255 ? aU >= 48 && aU <= 57 || aU >= 97 && aU <= 122 ? 2 : aU >= 65 && aU <= 90 ? 1 : 0 : (dU = (0, tU.eb)(aU)) != dU.toLowerCase() ? 1 : dU != dU.toUpperCase() ? 2 : 0;
          (!qU || 1 == CU && eU || 0 == vU && 0 != CU) && (uU[oU] == aU || FU[oU] == aU && (WU = !0) ? pU[oU++] = qU : pU.length && (bU = !1)), vU = CU, qU += (0, tU.V)(aU)
        }
        return oU == NU && 0 == pU[0] && bU ? this.result((WU ? -200 : 0) - 100, pU, UU) : KU == NU && 0 == xU ? this.ret(-200 - UU.length + (LU == UU.length ? 0 : -100), [0, LU]) : nU > -1 ? this.ret(-700 - UU.length, [nU, nU + this.pattern.length]) : KU == NU ? this.ret(-900 - UU.length, [xU, LU]) : oU == NU ? this.result((WU ? -200 : 0) - 100 - 700 + (bU ? 0 : -1100), pU, UU) : 2 == uU.length ? null : this.result((aU[0] ? -700 : 0) - 200 - 1100, aU, UU)
      }
      result(UU, uU, FU) {
        let aU = [],
          gU = 0;
        for (let pU of uU) {
          let UU = pU + (this.astral ? (0, tU.V)((0, tU.U)(FU, pU)) : 1);
          gU && aU[gU - 1] == pU ? aU[gU - 1] = UU : (aU[gU++] = pU, aU[gU++] = UU)
        }
        return this.ret(UU - FU.length, aU)
      }
    }
    class vU {
      constructor(UU) {
        this.pattern = UU, this.matched = [], this.score = 0, this.folded = UU.toLowerCase()
      }
      match(UU) {
        if (UU.length < this.pattern.length) return null;
        let uU = UU.slice(0, this.pattern.length),
          FU = uU == this.pattern ? 0 : uU.toLowerCase() == this.folded ? -200 : null;
        return null == FU ? null : (this.matched = [0, uU.length], this.score = FU + (UU.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const iU = tU.q.define({
      combine: UU => (0, tU.Y)(UU, {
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
        positionInfo: GU,
        filterStrict: !1,
        compareCompletions: (UU, uU) => (UU.sortText || UU.label).localeCompare(uU.sortText || uU.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (UU, uU) => UU && uU,
        closeOnBlur: (UU, uU) => UU && uU,
        icons: (UU, uU) => UU && uU,
        tooltipClass: (UU, uU) => FU => sU(UU(FU), uU(FU)),
        optionClass: (UU, uU) => FU => sU(UU(FU), uU(FU)),
        addToOptions: (UU, uU) => UU.concat(uU),
        filterStrict: (UU, uU) => UU || uU
      })
    });

    function sU(UU, uU) {
      return UU ? uU ? UU + " " + uU : UU : uU
    }

    function GU(UU, uU, FU, tU, gU, pU) {
      let nU, NU, dU = UU.textDirection == aU.f.RTL,
        AU = dU,
        oU = !1,
        WU = "top",
        KU = uU.left - gU.left,
        xU = gU.right - uU.right,
        LU = tU.right - tU.left,
        eU = tU.bottom - tU.top;
      if (AU && KU < Math.min(LU, xU) ? AU = !1 : !AU && xU < Math.min(LU, KU) && (AU = !0), LU <= (AU ? KU : xU)) nU = Math.max(gU.top, Math.min(FU.top, gU.bottom - eU)) - uU.top, NU = Math.min(400, AU ? KU : xU);
      else {
        oU = !0, NU = Math.min(400, (dU ? uU.right : gU.right - uU.left) - 30);
        let UU = gU.bottom - uU.bottom;
        UU >= eU || UU > uU.top ? nU = FU.bottom - uU.top : (WU = "bottom", nU = uU.bottom - FU.top)
      }
      return {
        style: `${WU}: ${nU/((uU.bottom-uU.top)/pU.offsetHeight)}px; max-width: ${NU/((uU.right-uU.left)/pU.offsetWidth)}px`,
        class: "cm-completionInfo-" + (oU ? dU ? "left-narrow" : "right-narrow" : AU ? "left" : "right")
      }
    }
    const PU = tU.J.define();

    function hU(UU, uU, FU) {
      if (UU <= FU) return {
        from: 0,
        to: UU
      };
      if (uU < 0 && (uU = 0), uU <= UU >> 1) {
        let UU = Math.floor(uU / FU);
        return {
          from: UU * FU,
          to: (UU + 1) * FU
        }
      }
      let tU = Math.floor((UU - uU) / FU);
      return {
        from: UU - (tU + 1) * FU,
        to: UU - tU * FU
      }
    }
    class EU {
      constructor(UU, uU, FU) {
        this.view = UU, this.stateField = uU, this.applyCompletion = FU, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: UU => this.placeInfo(UU),
          key: this
        }, this.space = null, this.currentClass = "";
        let tU = UU.state.field(uU),
          {
            options: aU,
            selected: gU
          } = tU.open,
          pU = UU.state.facet(iU);
        this.optionContent = function(UU) {
          let uU = UU.addToOptions.slice();
          return UU.icons && uU.push({
            render(UU) {
              let uU = document.createElement("div");
              return uU.classList.add("cm-completionIcon"), UU.type && uU.classList.add(...UU.type.split(/\s+/g).map((UU => "cm-completionIcon-" + UU))), uU.setAttribute("aria-hidden", "true"), uU
            },
            position: 20
          }), uU.push({
            render(UU, uU, FU, tU) {
              let aU = document.createElement("span");
              aU.className = "cm-completionLabel";
              let gU = UU.displayLabel || UU.label,
                pU = 0;
              for (let nU = 0; nU < tU.length;) {
                let UU = tU[nU++],
                  uU = tU[nU++];
                UU > pU && aU.appendChild(document.createTextNode(gU.slice(pU, UU)));
                let FU = aU.appendChild(document.createElement("span"));
                FU.appendChild(document.createTextNode(gU.slice(UU, uU))), FU.className = "cm-completionMatchedText", pU = uU
              }
              return pU < gU.length && aU.appendChild(document.createTextNode(gU.slice(pU))), aU
            },
            position: 50
          }, {
            render(UU) {
              if (!UU.detail) return null;
              let uU = document.createElement("span");
              return uU.className = "cm-completionDetail", uU.textContent = UU.detail, uU
            },
            position: 80
          }), uU.sort(((UU, uU) => UU.position - uU.position)).map((UU => UU.render))
        }(pU), this.optionClass = pU.optionClass, this.tooltipClass = pU.tooltipClass, this.range = hU(aU.length, gU, pU.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(UU.state), this.dom.addEventListener("mousedown", (FU => {
          let {
            options: tU
          } = UU.state.field(uU).open;
          for (let uU, aU = FU.target; aU && aU != this.dom; aU = aU.parentNode)
            if ("LI" == aU.nodeName && (uU = /-(\d+)$/.exec(aU.id)) && +uU[1] < tU.length) return this.applyCompletion(UU, tU[+uU[1]]), void FU.preventDefault();
          if (FU.target == this.list) {
            let uU = this.list.classList.contains("cm-completionListIncompleteTop") && FU.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && FU.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != uU && (UU.dispatch({
              effects: PU.of(uU)
            }), FU.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (uU => {
          let FU = UU.state.field(this.stateField, !1);
          FU && FU.tooltip && UU.state.facet(iU).closeOnBlur && uU.relatedTarget != UU.contentDOM && UU.dispatch({
            effects: qU.of(null)
          })
        })), this.showOptions(aU, tU.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(UU, uU) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(UU, uU, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(UU) {
        var uU;
        let FU = UU.state.field(this.stateField),
          tU = UU.startState.field(this.stateField);
        if (this.updateTooltipClass(UU.state), FU != tU) {
          let {
            options: aU,
            selected: gU,
            disabled: pU
          } = FU.open;
          tU.open && tU.open.options == aU || (this.range = hU(aU.length, gU, UU.state.facet(iU).maxRenderedOptions), this.showOptions(aU, FU.id)), this.updateSel(), pU != (null === (uU = tU.open) || void 0 === uU ? void 0 : uU.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!pU)
        }
      }
      updateTooltipClass(UU) {
        let uU = this.tooltipClass(UU);
        if (uU != this.currentClass) {
          for (let UU of this.currentClass.split(" ")) UU && this.dom.classList.remove(UU);
          for (let UU of uU.split(" ")) UU && this.dom.classList.add(UU);
          this.currentClass = uU
        }
      }
      positioned(UU) {
        this.space = UU, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let UU = this.view.state.field(this.stateField),
          uU = UU.open;
        (uU.selected > -1 && uU.selected < this.range.from || uU.selected >= this.range.to) && (this.range = hU(uU.options.length, uU.selected, this.view.state.facet(iU).maxRenderedOptions), this.showOptions(uU.options, UU.id));
        let FU = this.updateSelectedOption(uU.selected);
        if (FU) {
          this.destroyInfo();
          let {
            completion: tU
          } = uU.options[uU.selected], {
            info: gU
          } = tU;
          if (!gU) return;
          let pU = "string" === typeof gU ? document.createTextNode(gU) : gU(tU);
          if (!pU) return;
          "then" in pU ? pU.then((uU => {
            uU && this.view.state.field(this.stateField, !1) == UU && this.addInfoPane(uU, tU)
          })).catch((UU => (0, aU.O)(this.view.state, UU, "completion info"))) : (this.addInfoPane(pU, tU), FU.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(UU, uU) {
        this.destroyInfo();
        let FU = this.info = document.createElement("div");
        if (FU.className = "cm-tooltip cm-completionInfo", FU.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != UU.nodeType) FU.appendChild(UU), this.infoDestroy = null;
        else {
          let {
            dom: uU,
            destroy: tU
          } = UU;
          FU.appendChild(uU), this.infoDestroy = tU || null
        }
        this.dom.appendChild(FU), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(UU) {
        let uU = null;
        for (let FU = this.list.firstChild, tU = this.range.from; FU; FU = FU.nextSibling, tU++) "LI" == FU.nodeName && FU.id ? tU == UU ? FU.hasAttribute("aria-selected") || (FU.setAttribute("aria-selected", "true"), uU = FU) : FU.hasAttribute("aria-selected") && (FU.removeAttribute("aria-selected"), FU.removeAttribute("aria-describedby")) : tU--;
        return uU && function(UU, uU) {
          let FU = UU.getBoundingClientRect(),
            tU = uU.getBoundingClientRect(),
            aU = FU.height / UU.offsetHeight;
          tU.top < FU.top ? UU.scrollTop -= (FU.top - tU.top) / aU : tU.bottom > FU.bottom && (UU.scrollTop += (tU.bottom - FU.bottom) / aU)
        }(this.list, uU), uU
      }
      measureInfo() {
        let UU = this.dom.querySelector("[aria-selected]");
        if (!UU || !this.info) return null;
        let uU = this.dom.getBoundingClientRect(),
          FU = this.info.getBoundingClientRect(),
          tU = UU.getBoundingClientRect(),
          aU = this.space;
        if (!aU) {
          let UU = this.dom.ownerDocument.documentElement;
          aU = {
            left: 0,
            top: 0,
            right: UU.clientWidth,
            bottom: UU.clientHeight
          }
        }
        return tU.top > Math.min(aU.bottom, uU.bottom) - 10 || tU.bottom < Math.max(aU.top, uU.top) + 10 ? null : this.view.state.facet(iU).positionInfo(this.view, uU, tU, FU, aU, this.dom)
      }
      placeInfo(UU) {
        this.info && (UU ? (UU.style && (this.info.style.cssText = UU.style), this.info.className = "cm-tooltip cm-completionInfo " + (UU.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(UU, uU, FU) {
        const tU = document.createElement("ul");
        tU.id = uU, tU.setAttribute("role", "listbox"), tU.setAttribute("aria-expanded", "true"), tU.setAttribute("aria-label", this.view.state.phrase("Completions")), tU.addEventListener("mousedown", (UU => {
          UU.target == tU && UU.preventDefault()
        }));
        let aU = null;
        for (let gU = FU.from; gU < FU.to; gU++) {
          let {
            completion: pU,
            match: nU
          } = UU[gU], {
            section: NU
          } = pU;
          if (NU) {
            let UU = "string" == typeof NU ? NU : NU.name;
            if (UU != aU && (gU > FU.from || 0 == FU.from))
              if (aU = UU, "string" != typeof NU && NU.header) tU.appendChild(NU.header(NU));
              else {
                tU.appendChild(document.createElement("completion-section")).textContent = UU
              }
          }
          const dU = tU.appendChild(document.createElement("li"));
          dU.id = uU + "-" + gU, dU.setAttribute("role", "option");
          let AU = this.optionClass(pU);
          AU && (dU.className = AU);
          for (let UU of this.optionContent) {
            let uU = UU(pU, this.view.state, this.view, nU);
            uU && dU.appendChild(uU)
          }
        }
        return FU.from && tU.classList.add("cm-completionListIncompleteTop"), FU.to < UU.length && tU.classList.add("cm-completionListIncompleteBottom"), tU
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function yU(UU, uU) {
      return FU => new EU(FU, UU, uU)
    }

    function cU(UU) {
      return 100 * (UU.boost || 0) + (UU.apply ? 10 : 0) + (UU.info ? 5 : 0) + (UU.type ? 1 : 0)
    }
    class zU {
      constructor(UU, uU, FU, tU, aU, gU) {
        this.options = UU, this.attrs = uU, this.tooltip = FU, this.timestamp = tU, this.selected = aU, this.disabled = gU
      }
      setSelected(UU, uU) {
        return UU == this.selected || UU >= this.options.length ? this : new zU(this.options, jU(uU, UU), this.tooltip, this.timestamp, UU, this.disabled)
      }
      static build(UU, uU, FU, tU, aU, gU) {
        if (tU && !gU && UU.some((UU => UU.isPending))) return tU.setDisabled();
        let pU = function(UU, uU) {
          let FU = [],
            tU = null,
            aU = null,
            gU = UU => {
              FU.push(UU);
              let {
                section: uU
              } = UU.completion;
              if (uU) {
                tU || (tU = []);
                let UU = "string" == typeof uU ? uU : uU.name;
                tU.some((uU => uU.name == UU)) || tU.push("string" == typeof uU ? {
                  name: UU
                } : uU)
              }
            },
            pU = uU.facet(iU);
          for (let oU of UU)
            if (oU.hasResult()) {
              let UU = oU.result.getMatch;
              if (!1 === oU.result.filter)
                for (let uU of oU.result.options) gU(new AU(uU, oU.source, UU ? UU(uU) : [], 1e9 - FU.length));
              else {
                let FU, tU = uU.sliceDoc(oU.from, oU.to),
                  nU = pU.filterStrict ? new vU(tU) : new CU(tU);
                for (let uU of oU.result.options)
                  if (FU = nU.match(uU.label)) {
                    let tU = uU.displayLabel ? UU ? UU(uU, FU.matched) : [] : FU.matched,
                      pU = FU.score + (uU.boost || 0);
                    if (gU(new AU(uU, oU.source, tU, pU)), "object" == typeof uU.section && "dynamic" === uU.section.rank) {
                      let {
                        name: UU
                      } = uU.section;
                      aU || (aU = Object.create(null)), aU[UU] = Math.max(pU, aU[UU] || -1e9)
                    }
                  }
              }
            } if (tU) {
            let UU = Object.create(null),
              uU = 0,
              gU = (UU, uU) => ("dynamic" === UU.rank && "dynamic" === uU.rank ? aU[uU.name] - aU[UU.name] : 0) || ("number" == typeof UU.rank ? UU.rank : 1e9) - ("number" == typeof uU.rank ? uU.rank : 1e9) || (UU.name < uU.name ? -1 : 1);
            for (let FU of tU.sort(gU)) uU -= 1e5, UU[FU.name] = uU;
            for (let tU of FU) {
              let {
                section: uU
              } = tU.completion;
              uU && (tU.score += UU["string" == typeof uU ? uU : uU.name])
            }
          }
          let nU = [],
            NU = null,
            dU = pU.compareCompletions;
          for (let AU of FU.sort(((UU, uU) => uU.score - UU.score || dU(UU.completion, uU.completion)))) {
            let UU = AU.completion;
            !NU || NU.label != UU.label || NU.detail != UU.detail || null != NU.type && null != UU.type && NU.type != UU.type || NU.apply != UU.apply || NU.boost != UU.boost ? nU.push(AU) : cU(AU.completion) > cU(NU) && (nU[nU.length - 1] = AU), NU = AU.completion
          }
          return nU
        }(UU, uU);
        if (!pU.length) return tU && UU.some((UU => UU.isPending)) ? tU.setDisabled() : null;
        let nU = uU.facet(iU).selectOnOpen ? 0 : -1;
        if (tU && tU.selected != nU && -1 != tU.selected) {
          let UU = tU.options[tU.selected].completion;
          for (let uU = 0; uU < pU.length; uU++)
            if (pU[uU].completion == UU) {
              nU = uU;
              break
            }
        }
        return new zU(pU, jU(FU, nU), {
          pos: UU.reduce(((UU, uU) => uU.hasResult() ? Math.min(UU, uU.from) : UU), 1e8),
          create: RU,
          above: aU.aboveCursor
        }, tU ? tU.timestamp : Date.now(), nU, !1)
      }
      map(UU) {
        return new zU(this.options, this.attrs, {
          ...this.tooltip,
          pos: UU.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new zU(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class JU {
      constructor(UU, uU, FU) {
        this.active = UU, this.id = uU, this.open = FU
      }
      static start() {
        return new JU(QU, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(UU) {
        let {
          state: uU
        } = UU, FU = uU.facet(iU), tU = (FU.override || uU.languageDataAt("autocomplete", oU(uU)).map(eU)).map((uU => (this.active.find((UU => UU.source == uU)) || new IU(uU, this.active.some((UU => 0 != UU.state)) ? 1 : 0)).update(UU, FU)));
        tU.length == this.active.length && tU.every(((UU, uU) => UU == this.active[uU])) && (tU = this.active);
        let aU = this.open,
          gU = UU.effects.some((UU => UU.is(BU)));
        aU && UU.docChanged && (aU = aU.map(UU.changes)), UU.selection || tU.some((uU => uU.hasResult() && UU.changes.touchesRange(uU.from, uU.to))) || ! function(UU, uU) {
          if (UU == uU) return !0;
          for (let FU = 0, tU = 0;;) {
            for (; FU < UU.length && !UU[FU].hasResult();) FU++;
            for (; tU < uU.length && !uU[tU].hasResult();) tU++;
            let aU = FU == UU.length,
              gU = tU == uU.length;
            if (aU || gU) return aU == gU;
            if (UU[FU++].result != uU[tU++].result) return !1
          }
        }(tU, this.active) || gU ? aU = zU.build(tU, uU, this.id, aU, FU, gU) : aU && aU.disabled && !tU.some((UU => UU.isPending)) && (aU = null), !aU && tU.every((UU => !UU.isPending)) && tU.some((UU => UU.hasResult())) && (tU = tU.map((UU => UU.hasResult() ? new IU(UU.source, 0) : UU)));
        for (let pU of UU.effects) pU.is(PU) && (aU = aU && aU.setSelected(pU.value, this.id));
        return tU == this.active && aU == this.open ? this : new JU(tU, this.id, aU)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? SU : ZU
      }
    }
    const SU = {
        "aria-autocomplete": "list"
      },
      ZU = {};

    function jU(UU, uU) {
      let FU = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": UU
      };
      return uU > -1 && (FU["aria-activedescendant"] = UU + "-" + uU), FU
    }
    const QU = [];

    function rU(UU, uU) {
      if (UU.isUserEvent("input.complete")) {
        let FU = UU.annotation(KU);
        if (FU && uU.activateOnCompletion(FU)) return 12
      }
      let FU = UU.isUserEvent("input.type");
      return FU && uU.activateOnTyping ? 5 : FU ? 1 : UU.isUserEvent("delete.backward") ? 2 : UU.selection ? 8 : UU.docChanged ? 16 : 0
    }
    class IU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = UU, this.state = uU, this.explicit = FU
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(UU, uU) {
        let FU = rU(UU, uU),
          tU = this;
        (8 & FU || 16 & FU && this.touches(UU)) && (tU = new IU(tU.source, 0)), 4 & FU && 0 == tU.state && (tU = new IU(this.source, 1)), tU = tU.updateFor(UU, FU);
        for (let aU of UU.effects)
          if (aU.is(bU)) tU = new IU(tU.source, 1, aU.value);
          else if (aU.is(qU)) tU = new IU(tU.source, 0);
        else if (aU.is(BU))
          for (let UU of aU.value) UU.source == tU.source && (tU = UU);
        return tU
      }
      updateFor(UU, uU) {
        return this.map(UU.changes)
      }
      map(UU) {
        return this
      }
      touches(UU) {
        return UU.changes.touchesRange(oU(UU.state))
      }
    }
    class kU extends IU {
      constructor(UU, uU, FU, tU, aU, gU) {
        super(UU, 3, uU), this.limit = FU, this.result = tU, this.from = aU, this.to = gU
      }
      hasResult() {
        return !0
      }
      updateFor(UU, uU) {
        var FU;
        if (!(3 & uU)) return this.map(UU.changes);
        let tU = this.result;
        tU.map && !UU.changes.empty && (tU = tU.map(tU, UU.changes));
        let aU = UU.changes.mapPos(this.from),
          gU = UU.changes.mapPos(this.to, 1),
          nU = oU(UU.state);
        if (nU > gU || !tU || 2 & uU && (oU(UU.startState) == this.from || nU < this.limit)) return new IU(this.source, 4 & uU ? 1 : 0);
        let NU = UU.changes.mapPos(this.limit);
        return function(UU, uU, FU, tU) {
          if (!UU) return !1;
          let aU = uU.sliceDoc(FU, tU);
          return "function" == typeof UU ? UU(aU, FU, tU, uU) : WU(UU, !0).test(aU)
        }(tU.validFor, UU.state, aU, gU) ? new kU(this.source, this.explicit, NU, tU, aU, gU) : tU.update && (tU = tU.update(tU, aU, gU, new pU(UU.state, nU, !1))) ? new kU(this.source, this.explicit, NU, tU, tU.from, null !== (FU = tU.to) && void 0 !== FU ? FU : oU(UU.state)) : new IU(this.source, 1, this.explicit)
      }
      map(UU) {
        if (UU.empty) return this;
        return (this.result.map ? this.result.map(this.result, UU) : this.result) ? new kU(this.source, this.explicit, UU.mapPos(this.limit), this.result, UU.mapPos(this.from), UU.mapPos(this.to, 1)) : new IU(this.source, 0)
      }
      touches(UU) {
        return UU.changes.touchesRange(this.from, this.to)
      }
    }
    const BU = tU.J.define({
        map: (UU, uU) => UU.map((UU => UU.map(uU)))
      }),
      MU = tU.M.define({
        create: () => JU.start(),
        update: (UU, uU) => UU.update(uU),
        provide: UU => [aU.fb.from(UU, (UU => UU.tooltip)), aU.g.contentAttributes.from(UU, (UU => UU.attrs))]
      });

    function XU(UU, uU) {
      const FU = uU.completion.apply || uU.completion.label;
      let tU = UU.state.field(MU).active.find((UU => UU.source == uU.source));
      return tU instanceof kU && ("string" == typeof FU ? UU.dispatch({
        ...xU(UU.state, FU, tU.from, tU.to),
        annotations: KU.of(uU.completion)
      }) : FU(UU, uU.completion, tU.from, tU.to), !0)
    }
    const RU = yU(MU, XU);

    function fU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return FU => {
        let tU = FU.state.field(MU, !1);
        if (!tU || !tU.open || tU.open.disabled || Date.now() - tU.open.timestamp < FU.state.facet(iU).interactionDelay) return !1;
        let gU, pU = 1;
        "page" == uU && (gU = (0, aU.A)(FU, tU.open.tooltip)) && (pU = Math.max(2, Math.floor(gU.dom.offsetHeight / gU.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: nU
        } = tU.open.options, NU = tU.open.selected > -1 ? tU.open.selected + pU * (UU ? 1 : -1) : UU ? 0 : nU - 1;
        return NU < 0 ? NU = "page" == uU ? 0 : nU - 1 : NU >= nU && (NU = "page" == uU ? nU - 1 : 0), FU.dispatch({
          effects: PU.of(NU)
        }), !0
      }
    }
    const lU = UU => !!UU.state.field(MU, !1) && (UU.dispatch({
      effects: bU.of(!0)
    }), !0);
    class OU {
      constructor(UU, uU) {
        this.active = UU, this.context = uU, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const TU = aU.l.fromClass(class {
        constructor(UU) {
          this.view = UU, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let uU of UU.state.field(MU).active) uU.isPending && this.startQuery(uU)
        }
        update(UU) {
          let uU = UU.state.field(MU),
            FU = UU.state.facet(iU);
          if (!UU.selectionSet && !UU.docChanged && UU.startState.field(MU) == uU) return;
          let tU = UU.transactions.some((UU => {
            let uU = rU(UU, FU);
            return 8 & uU || (UU.selection || UU.docChanged) && !(3 & uU)
          }));
          for (let nU = 0; nU < this.running.length; nU++) {
            let uU = this.running[nU];
            if (tU || uU.context.abortOnDocChange && UU.docChanged || uU.updates.length + UU.transactions.length > 50 && Date.now() - uU.time > 1e3) {
              for (let UU of uU.context.abortListeners) try {
                UU()
              } catch (pU) {
                (0, aU.O)(this.view.state, pU)
              }
              uU.context.abortListeners = null, this.running.splice(nU--, 1)
            } else uU.updates.push(...UU.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), UU.transactions.some((UU => UU.effects.some((UU => UU.is(bU))))) && (this.pendingStart = !0);
          let gU = this.pendingStart ? 50 : FU.activateOnTypingDelay;
          if (this.debounceUpdate = uU.active.some((UU => UU.isPending && !this.running.some((uU => uU.active.source == UU.source)))) ? setTimeout((() => this.startUpdate()), gU) : -1, 0 != this.composing)
            for (let aU of UU.transactions) aU.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && aU.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: UU
          } = this.view, uU = UU.field(MU);
          for (let FU of uU.active) FU.isPending && !this.running.some((UU => UU.active.source == FU.source)) && this.startQuery(FU);
          this.running.length && uU.open && uU.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(iU).updateSyncTime))
        }
        startQuery(UU) {
          let {
            state: uU
          } = this.view, FU = oU(uU), tU = new pU(uU, FU, UU.explicit, this.view), gU = new OU(UU, tU);
          this.running.push(gU), Promise.resolve(UU.source(tU)).then((UU => {
            gU.context.aborted || (gU.done = UU || null, this.scheduleAccept())
          }), (UU => {
            this.view.dispatch({
              effects: qU.of(null)
            }), (0, aU.O)(this.view.state, UU)
          }))
        }
        scheduleAccept() {
          this.running.every((UU => void 0 !== UU.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(iU).updateSyncTime))
        }
        accept() {
          var UU;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let uU = [],
            FU = this.view.state.facet(iU),
            tU = this.view.state.field(MU);
          for (let aU = 0; aU < this.running.length; aU++) {
            let gU = this.running[aU];
            if (void 0 === gU.done) continue;
            if (this.running.splice(aU--, 1), gU.done) {
              let tU = oU(gU.updates.length ? gU.updates[0].startState : this.view.state),
                aU = Math.min(tU, gU.done.from + (gU.active.explicit ? 0 : 1)),
                pU = new kU(gU.active.source, gU.active.explicit, aU, gU.done, gU.done.from, null !== (UU = gU.done.to) && void 0 !== UU ? UU : tU);
              for (let UU of gU.updates) pU = pU.update(UU, FU);
              if (pU.hasResult()) {
                uU.push(pU);
                continue
              }
            }
            let pU = tU.active.find((UU => UU.source == gU.active.source));
            if (pU && pU.isPending)
              if (null == gU.done) {
                let UU = new IU(gU.active.source, 0);
                for (let uU of gU.updates) UU = UU.update(uU, FU);
                UU.isPending || uU.push(UU)
              } else this.startQuery(pU)
          }(uU.length || tU.open && tU.open.disabled) && this.view.dispatch({
            effects: BU.of(uU)
          })
        }
      }, {
        eventHandlers: {
          blur(UU) {
            let uU = this.view.state.field(MU, !1);
            if (uU && uU.tooltip && this.view.state.facet(iU).closeOnBlur) {
              let FU = uU.open && (0, aU.A)(this.view, uU.open.tooltip);
              FU && FU.dom.contains(UU.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: qU.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: bU.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      HU = "object" == typeof navigator && /Win/.test(navigator.platform),
      mU = tU.x.highest(aU.g.domEventHandlers({
        keydown(UU, uU) {
          let FU = uU.state.field(MU, !1);
          if (!FU || !FU.open || FU.open.disabled || FU.open.selected < 0 || UU.key.length > 1 || UU.ctrlKey && (!HU || !UU.altKey) || UU.metaKey) return !1;
          let tU = FU.open.options[FU.open.selected],
            aU = FU.active.find((UU => UU.source == tU.source)),
            gU = tU.completion.commitCharacters || aU.result.commitCharacters;
          return gU && gU.indexOf(UU.key) > -1 && XU(uU, tU), !1
        }
      })),
      wU = aU.g.baseTheme({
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
    class YU {
      constructor(UU, uU, FU, tU) {
        this.field = UU, this.line = uU, this.from = FU, this.to = tU
      }
    }
    class VU {
      constructor(UU, uU, FU) {
        this.field = UU, this.from = uU, this.to = FU
      }
      map(UU) {
        let uU = UU.mapPos(this.from, -1, tU.u.TrackDel),
          FU = UU.mapPos(this.to, 1, tU.u.TrackDel);
        return null == uU || null == FU ? null : new VU(this.field, uU, FU)
      }
    }
    class DU {
      constructor(UU, uU) {
        this.lines = UU, this.fieldPositions = uU
      }
      instantiate(UU, uU) {
        let FU = [],
          tU = [uU],
          aU = UU.doc.lineAt(uU),
          pU = /^\s*/.exec(aU.text)[0];
        for (let NU of this.lines) {
          if (FU.length) {
            let FU = pU,
              aU = /^\t*/.exec(NU)[0].length;
            for (let uU = 0; uU < aU; uU++) FU += UU.facet(gU.gb);
            tU.push(uU + FU.length - aU), NU = FU + NU.slice(aU)
          }
          FU.push(NU), uU += NU.length + 1
        }
        let nU = this.fieldPositions.map((UU => new VU(UU.field, tU[UU.line] + UU.from, tU[UU.line] + UU.to)));
        return {
          text: FU,
          Ie: nU
        }
      }
      static parse(UU) {
        let uU, FU = [],
          tU = [],
          aU = [];
        for (let gU of UU.split(/\r\n?|\n/)) {
          for (; uU = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(gU);) {
            let UU = uU[1] ? +uU[1] : null,
              pU = uU[2] || uU[3] || "",
              nU = -1,
              NU = pU.replace(/\\[{}]/g, (UU => UU[1]));
            for (let uU = 0; uU < FU.length; uU++)(null != UU ? FU[uU].seq == UU : NU && FU[uU].name == NU) && (nU = uU);
            if (nU < 0) {
              let uU = 0;
              for (; uU < FU.length && (null == UU || null != FU[uU].seq && FU[uU].seq < UU);) uU++;
              FU.splice(uU, 0, {
                seq: UU,
                name: NU
              }), nU = uU;
              for (let UU of aU) UU.field >= nU && UU.field++
            }
            for (let FU of aU)
              if (FU.line == tU.length && FU.from > uU.index) {
                let UU = uU[2] ? 3 + (uU[1] || "").length : 2;
                FU.from -= UU, FU.to -= UU
              } aU.push(new YU(nU, tU.length, uU.index, uU.index + NU.length)), gU = gU.slice(0, uU.index) + pU + gU.slice(uU.index + uU[0].length)
          }
          gU = gU.replace(/\\([{}])/g, ((UU, uU, FU) => {
            for (let gU of aU) gU.line == tU.length && gU.from > FU && (gU.from--, gU.to--);
            return uU
          })), tU.push(gU)
        }
        return new DU(tU, aU)
      }
    }
    let Uu = aU.e.widget({
        widget: new class extends aU.p {
          toDOM() {
            let UU = document.createElement("span");
            return UU.className = "cm-snippetFieldPosition", UU
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      uu = aU.e.mark({
        class: "cm-snippetField"
      });
    class Fu {
      constructor(UU, uU) {
        this.Ie = UU, this.active = uU, this.deco = aU.e.set(UU.map((UU => (UU.from == UU.to ? Uu : uu).range(UU.from, UU.to))), !0)
      }
      map(UU) {
        let uU = [];
        for (let FU of this.Ie) {
          let tU = FU.map(UU);
          if (!tU) return null;
          uU.push(tU)
        }
        return new Fu(uU, this.active)
      }
      selectionInsideField(UU) {
        return UU.Ie.every((UU => this.Ie.some((uU => uU.field == this.active && uU.from <= UU.from && uU.to >= UU.to))))
      }
    }
    const tu = tU.J.define({
        map: (UU, uU) => UU && UU.map(uU)
      }),
      au = tU.J.define(),
      gu = tU.M.define({
        create: () => null,
        update(UU, uU) {
          for (let FU of uU.effects) {
            if (FU.is(tu)) return FU.value;
            if (FU.is(au) && UU) return new Fu(UU.Ie, FU.value)
          }
          return UU && uU.docChanged && (UU = UU.map(uU.changes)), UU && uU.selection && !UU.selectionInsideField(uU.selection) && (UU = null), UU
        },
        provide: UU => aU.g.WF.from(UU, (UU => UU ? UU.deco : aU.e.none))
      });

    function pu(UU, uU) {
      return tU.l.create(UU.filter((UU => UU.field == uU)).map((UU => tU.l.range(UU.from, UU.to))))
    }

    function nu(UU) {
      let uU = DU.parse(UU);
      return (UU, FU, aU, gU) => {
        let {
          text: pU,
          Ie: nU
        } = uU.instantiate(UU.state, aU), {
          main: NU
        } = UU.state.selection, dU = {
          changes: {
            from: aU,
            to: gU == NU.from ? NU.to : gU,
            insert: tU.Q.of(pU)
          },
          scrollIntoView: !0,
          annotations: FU ? [KU.of(FU), tU.T.userEvent.of("input.complete")] : void 0
        };
        if (nU.length && (dU.selection = pu(nU, 0)), nU.some((UU => UU.field > 0))) {
          let uU = new Fu(nU, 0),
            FU = dU.effects = [tu.of(uU)];
          void 0 === UU.state.field(gu, !1) && FU.push(tU.J.appendConfig.of([gu, ou, Ku, wU]))
        }
        UU.dispatch(UU.state.update(dU))
      }
    }

    function Nu(UU) {
      return uU => {
        let {
          state: FU,
          dispatch: tU
        } = uU, aU = FU.field(gu, !1);
        if (!aU || UU < 0 && 0 == aU.active) return !1;
        let gU = aU.active + UU,
          pU = UU > 0 && !aU.Ie.some((uU => uU.field == gU + UU));
        return tU(FU.update({
          selection: pu(aU.Ie, gU),
          effects: tu.of(pU ? null : new Fu(aU.Ie, gU)),
          scrollIntoView: !0
        })), !0
      }
    }
    const du = [{
        key: "Tab",
        run: Nu(1),
        shift: Nu(-1)
      }, {
        key: "Escape",
        run: UU => {
          let {
            state: uU,
            dispatch: FU
          } = UU;
          return !!uU.field(gu, !1) && (FU(uU.update({
            effects: tu.of(null)
          })), !0)
        }
      }],
      Au = tU.q.define({
        combine: UU => UU.length ? UU[0] : du
      }),
      ou = tU.x.highest(aU.L.compute([Au], (UU => UU.facet(Au))));

    function Wu(UU, uU) {
      return {
        ...uU,
        apply: nu(UU)
      }
    }
    const Ku = aU.g.domEventHandlers({
      mousedown(UU, uU) {
        let FU, tU = uU.state.field(gu, !1);
        if (!tU || null == (FU = uU.posAtCoords({
            x: UU.clientX,
            y: UU.clientY
          }))) return !1;
        let aU = tU.Ie.find((UU => UU.from <= FU && UU.to >= FU));
        return !(!aU || aU.field == tU.active) && (uU.dispatch({
          selection: pu(tU.Ie, aU.field),
          effects: tu.of(tU.Ie.some((UU => UU.field > aU.field)) ? new Fu(tU.Ie, aU.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const xu = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      Lu = tU.J.define({
        map(UU, uU) {
          let FU = uU.mapPos(UU, -1, tU.u.TrackAfter);
          return null == FU ? void 0 : FU
        }
      }),
      eu = new class extends tU.F {};
    eu.startSide = 1, eu.endSide = -1;
    const bu = tU.M.define({
      create: () => tU.E.empty,
      update(UU, uU) {
        if (UU = UU.map(uU.changes), uU.selection) {
          let FU = uU.state.doc.lineAt(uU.selection.main.head);
          UU = UU.update({
            filter: UU => UU >= FU.from && UU <= FU.to
          })
        }
        for (let FU of uU.effects) FU.is(Lu) && (UU = UU.update({
          add: [eu.range(FU.value, FU.value + 1)]
        }));
        return UU
      }
    });

    function qu() {
      return [Gu, bu]
    }
    const Cu = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function vu(UU) {
      for (let uU = 0; uU < 16; uU += 2)
        if (Cu.charCodeAt(uU) == UU) return Cu.charAt(uU + 1);
      return (0, tU.eb)(UU < 128 ? UU : UU + 1)
    }

    function iu(UU, uU) {
      return UU.languageDataAt("closeBrackets", uU)[0] || xu
    }
    const su = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Gu = aU.g.inputHandler.of(((UU, uU, FU, aU) => {
        if ((su ? UU.composing : UU.compositionStarted) || UU.state.readOnly) return !1;
        let gU = UU.state.selection.main;
        if (aU.length > 2 || 2 == aU.length && 1 == (0, tU.V)((0, tU.U)(aU, 0)) || uU != gU.from || FU != gU.to) return !1;
        let pU = function(UU, uU) {
          let FU = iu(UU, UU.selection.main.head),
            aU = FU.brackets || xu.brackets;
          for (let gU of aU) {
            let pU = vu((0, tU.U)(gU, 0));
            if (uU == gU) return pU == gU ? zu(UU, gU, aU.indexOf(gU + gU + gU) > -1, FU) : yu(UU, gU, pU, FU.before || xu.before);
            if (uU == pU && hu(UU, UU.selection.main.from)) return cu(UU, gU, pU)
          }
          return null
        }(UU.state, aU);
        return !!pU && (UU.dispatch(pU), !0)
      })),
      Pu = [{
        key: "Backspace",
        run: UU => {
          let {
            state: uU,
            dispatch: FU
          } = UU;
          if (uU.readOnly) return !1;
          let aU = iu(uU, uU.selection.main.head).brackets || xu.brackets,
            gU = null,
            pU = uU.changeByRange((UU => {
              if (UU.empty) {
                let FU = function(UU, uU) {
                  let FU = UU.sliceString(uU - 2, uU);
                  return (0, tU.V)((0, tU.U)(FU, 0)) == FU.length ? FU : FU.slice(1)
                }(uU.doc, UU.head);
                for (let gU of aU)
                  if (gU == FU && Eu(uU.doc, UU.head) == vu((0, tU.U)(gU, 0))) return {
                    changes: {
                      from: UU.head - gU.length,
                      to: UU.head + gU.length
                    },
                    range: tU.l.cursor(UU.head - gU.length)
                  }
              }
              return {
                range: gU = UU
              }
            }));
          return gU || FU(uU.update(pU, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !gU
        }
      }];

    function hu(UU, uU) {
      let FU = !1;
      return UU.field(bu).between(0, UU.doc.length, (UU => {
        UU == uU && (FU = !0)
      })), FU
    }

    function Eu(UU, uU) {
      let FU = UU.sliceString(uU, uU + 2);
      return FU.slice(0, (0, tU.V)((0, tU.U)(FU, 0)))
    }

    function yu(UU, uU, FU, aU) {
      let gU = null,
        pU = UU.changeByRange((pU => {
          if (!pU.empty) return {
            changes: [{
              insert: uU,
              from: pU.from
            }, {
              insert: FU,
              from: pU.to
            }],
            effects: Lu.of(pU.to + uU.length),
            range: tU.l.range(pU.anchor + uU.length, pU.head + uU.length)
          };
          let nU = Eu(UU.doc, pU.head);
          return !nU || /\s/.test(nU) || aU.indexOf(nU) > -1 ? {
            changes: {
              insert: uU + FU,
              from: pU.head
            },
            effects: Lu.of(pU.head + uU.length),
            range: tU.l.cursor(pU.head + uU.length)
          } : {
            range: gU = pU
          }
        }));
      return gU ? null : UU.update(pU, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function cu(UU, uU, FU) {
      let aU = null,
        gU = UU.changeByRange((uU => uU.empty && Eu(UU.doc, uU.head) == FU ? {
          changes: {
            from: uU.head,
            to: uU.head + FU.length,
            insert: FU
          },
          range: tU.l.cursor(uU.head + FU.length)
        } : aU = {
          range: uU
        }));
      return aU ? null : UU.update(gU, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function zu(UU, uU, FU, aU) {
      let pU = aU.stringPrefixes || xu.stringPrefixes,
        nU = null,
        NU = UU.changeByRange((aU => {
          if (!aU.empty) return {
            changes: [{
              insert: uU,
              from: aU.from
            }, {
              insert: uU,
              from: aU.to
            }],
            effects: Lu.of(aU.to + uU.length),
            range: tU.l.range(aU.anchor + uU.length, aU.head + uU.length)
          };
          let NU, dU = aU.head,
            AU = Eu(UU.doc, dU);
          if (AU == uU) {
            if (Ju(UU, dU)) return {
              changes: {
                insert: uU + uU,
                from: dU
              },
              effects: Lu.of(dU + uU.length),
              range: tU.l.cursor(dU + uU.length)
            };
            if (hu(UU, dU)) {
              let aU = FU && UU.sliceDoc(dU, dU + 3 * uU.length) == uU + uU + uU ? uU + uU + uU : uU;
              return {
                changes: {
                  from: dU,
                  to: dU + aU.length,
                  insert: aU
                },
                range: tU.l.cursor(dU + aU.length)
              }
            }
          } else {
            if (FU && UU.sliceDoc(dU - 2 * uU.length, dU) == uU + uU && (NU = Su(UU, dU - 2 * uU.length, pU)) > -1 && Ju(UU, NU)) return {
              changes: {
                insert: uU + uU + uU + uU,
                from: dU
              },
              effects: Lu.of(dU + uU.length),
              range: tU.l.cursor(dU + uU.length)
            };
            if (UU.charCategorizer(dU)(AU) != tU.h.Word && Su(UU, dU, pU) > -1 && ! function(UU, uU, FU, tU) {
                let aU = (0, gU.rb)(UU).resolveInner(uU, -1),
                  pU = tU.reduce(((UU, uU) => Math.max(UU, uU.length)), 0);
                for (let gU = 0; gU < 5; gU++) {
                  let gU = UU.sliceDoc(aU.from, Math.min(aU.to, aU.from + FU.length + pU)),
                    nU = gU.indexOf(FU);
                  if (!nU || nU > -1 && tU.indexOf(gU.slice(0, nU)) > -1) {
                    let uU = aU.firstChild;
                    for (; uU && uU.from == aU.from && uU.to - uU.from > FU.length + nU;) {
                      if (UU.sliceDoc(uU.to - FU.length, uU.to) == FU) return !1;
                      uU = uU.firstChild
                    }
                    return !0
                  }
                  let NU = aU.to == uU && aU.parent;
                  if (!NU) break;
                  aU = NU
                }
                return !1
              }(UU, dU, uU, pU)) return {
              changes: {
                insert: uU + uU,
                from: dU
              },
              effects: Lu.of(dU + uU.length),
              range: tU.l.cursor(dU + uU.length)
            }
          }
          return {
            range: nU = aU
          }
        }));
      return nU ? null : UU.update(NU, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Ju(UU, uU) {
      let FU = (0, gU.rb)(UU).resolveInner(uU + 1);
      return FU.parent && FU.from == uU
    }

    function Su(UU, uU, FU) {
      let aU = UU.charCategorizer(uU);
      if (aU(UU.sliceDoc(uU - 1, uU)) != tU.h.Word) return uU;
      for (let gU of FU) {
        let FU = uU - gU.length;
        if (UU.sliceDoc(FU, uU) == gU && aU(UU.sliceDoc(FU - 1, FU)) != tU.h.Word) return FU
      }
      return -1
    }

    function Zu() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [mU, MU, iU.of(UU), TU, Qu, wU]
    }
    const ju = [{
        key: "Ctrl-Space",
        run: lU
      }, {
        mac: "Alt-`",
        run: lU
      }, {
        mac: "Alt-i",
        run: lU
      }, {
        key: "Escape",
        run: UU => {
          let uU = UU.state.field(MU, !1);
          return !(!uU || !uU.active.some((UU => 0 != UU.state))) && (UU.dispatch({
            effects: qU.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: fU(!0)
      }, {
        key: "ArrowUp",
        run: fU(!1)
      }, {
        key: "PageDown",
        run: fU(!0, "page")
      }, {
        key: "PageUp",
        run: fU(!1, "page")
      }, {
        key: "Enter",
        run: UU => {
          let uU = UU.state.field(MU, !1);
          return !(UU.state.readOnly || !uU || !uU.open || uU.open.selected < 0 || uU.open.disabled || Date.now() - uU.open.timestamp < UU.state.facet(iU).interactionDelay) && XU(UU, uU.open.options[uU.open.selected])
        }
      }],
      Qu = tU.x.highest(aU.L.computeN([iU], (UU => UU.facet(iU).defaultKeymap ? [ju] : [])))
  },
  56387: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => dU,
      g: () => WU,
      j: () => AU,
      n: () => oU
    });
    var tU = FU(56245);
    class aU {
      constructor(UU, uU, FU, tU) {
        this.origin = UU, this.changes = uU, this.effects = FU, this.clientID = tU
      }
    }
    class gU {
      constructor(UU, uU) {
        this.version = UU, this.unconfirmed = uU
      }
    }
    const pU = tU.q.define({
        combine(UU) {
          let uU = (0, tU.Y)(UU, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: UU => UU
          });
          return null == uU.clientID && (uU.clientID = UU.length && UU[0].generatedID || ""), uU
        }
      }),
      nU = tU.d.define(),
      NU = tU.M.define({
        create: UU => new gU(UU.facet(pU).startVersion, []),
        update(UU, uU) {
          let FU = uU.annotation(nU);
          if (FU) return FU;
          let {
            sharedEffects: tU,
            clientID: NU
          } = uU.startState.facet(pU), dU = tU(uU);
          return dU.length || !uU.changes.empty ? new gU(UU.version, UU.unconfirmed.concat(new aU(uU, uU.changes, dU, NU))) : UU
        }
      });

    function dU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [NU, pU.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, UU))]
    }

    function AU(UU, uU) {
      let {
        version: FU,
        unconfirmed: dU
      } = UU.field(NU), {
        clientID: AU
      } = UU.facet(pU);
      FU += uU.length;
      let oU = [],
        WU = null,
        KU = 0;
      for (let aU of uU) {
        let UU = KU < dU.length ? dU[KU] : null;
        UU && UU.clientID == aU.clientID ? (WU && (WU = WU.map(UU.changes, !0)), oU = tU.J.mapEffects(oU, aU.changes), KU++) : (oU = tU.J.mapEffects(oU, aU.changes), aU.effects && (oU = oU.concat(aU.effects)), WU = WU ? WU.compose(aU.changes) : aU.changes)
      }
      if (KU && (dU = dU.slice(KU)), dU.length && (WU && (dU = dU.map((UU => {
          let uU = UU.changes.map(WU);
          return WU = WU.map(UU.changes, !0), new aU(UU.origin, uU, tU.J.mapEffects(UU.effects, WU), AU)
        }))), oU.length)) {
        let UU = dU.reduce(((UU, uU) => UU.compose(uU.changes)), tU.ChangeSet.empty(dU[0].changes.length));
        oU = tU.J.mapEffects(oU, UU)
      }
      return WU ? UU.update({
        changes: WU,
        effects: oU,
        annotations: [tU.T.addToHistory.of(!1), tU.T.remote.of(!0), nU.of(new gU(FU, dU))],
        filter: !1
      }) : UU.update({
        annotations: [nU.of(new gU(FU, dU))]
      })
    }

    function oU(UU) {
      return UU.field(NU).unconfirmed
    }

    function WU(UU) {
      return UU.field(NU).version
    }
  },
  56287: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => Lu
    });
    var tU = FU(56275);
    class aU {
      constructor(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        let dU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          AU = arguments.length > 10 ? arguments[10] : void 0;
        this.p = UU, this.stack = uU, this.state = FU, this.reducePos = tU, this.pos = aU, this.score = gU, this.buffer = pU, this.bufferBase = nU, this.curContext = NU, this.lookAhead = dU, this.parent = AU
      }
      toString() {
        return `[${this.stack.filter(((UU,uU)=>uU%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tU = UU.parser.context;
        return new aU(UU, [], uU, FU, FU, 0, [], 0, tU ? new gU(tU, tU.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(UU, uU) {
        this.stack.push(this.state, uU, this.bufferBase + this.buffer.length), this.state = UU
      }
      reduce(UU) {
        var uU;
        let FU = UU >> 19,
          tU = 65535 & UU,
          {
            parser: aU
          } = this.p,
          gU = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          pU = aU.dynamicPrecedence(tU);
        if (pU && (this.score += pU), 0 == FU) return this.pushState(aU.getGoto(this.state, tU, !0), this.reducePos), tU < aU.minRepeatTerm && this.storeNode(tU, this.reducePos, this.reducePos, gU ? 8 : 4, !0), void this.reduceContext(tU, this.reducePos);
        let nU = this.stack.length - 3 * (FU - 1) - (262144 & UU ? 6 : 0),
          NU = nU ? this.stack[nU - 2] : this.p.Ie[0].from,
          dU = this.reducePos - NU;
        dU >= 2e3 && !(null === (uU = this.p.parser.nodeSet.types[tU]) || void 0 === uU ? void 0 : uU.isAnonymous) && (NU == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = dU) : this.p.lastBigReductionSize < dU && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = NU, this.p.lastBigReductionSize = dU));
        let AU = nU ? this.stack[nU - 1] : 0,
          oU = this.bufferBase + this.buffer.length - AU;
        if (tU < aU.minRepeatTerm || 131072 & UU) {
          let UU = aU.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(tU, NU, UU, oU + 4, !0)
        }
        if (262144 & UU) this.state = this.stack[nU];
        else {
          let UU = this.stack[nU - 3];
          this.state = aU.getGoto(UU, tU, !0)
        }
        for (; this.stack.length > nU;) this.stack.pop();
        this.reduceContext(tU, NU)
      }
      storeNode(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == UU && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let UU = this,
            tU = this.buffer.length;
          if (0 == tU && UU.parent && (tU = UU.bufferBase - UU.parent.bufferBase, UU = UU.parent), tU > 0 && 0 == UU.buffer[tU - 4] && UU.buffer[tU - 1] > -1) {
            if (uU == FU) return;
            if (UU.buffer[tU - 2] >= uU) return void(UU.buffer[tU - 2] = FU)
          }
        }
        if (aU && this.pos != FU) {
          let aU = this.buffer.length;
          if (aU > 0 && (0 != this.buffer[aU - 4] || this.buffer[aU - 1] < 0)) {
            let UU = !1;
            for (let uU = aU; uU > 0 && this.buffer[uU - 2] > FU; uU -= 4)
              if (this.buffer[uU - 1] >= 0) {
                UU = !0;
                break
              } if (UU)
              for (; aU > 0 && this.buffer[aU - 2] > FU;) this.buffer[aU] = this.buffer[aU - 4], this.buffer[aU + 1] = this.buffer[aU - 3], this.buffer[aU + 2] = this.buffer[aU - 2], this.buffer[aU + 3] = this.buffer[aU - 1], aU -= 4, tU > 4 && (tU -= 4)
          }
          this.buffer[aU] = UU, this.buffer[aU + 1] = uU, this.buffer[aU + 2] = FU, this.buffer[aU + 3] = tU
        } else this.buffer.push(UU, uU, FU, tU)
      }
      shift(UU, uU, FU, tU) {
        if (131072 & UU) this.pushState(65535 & UU, this.pos);
        else if (0 == (262144 & UU)) {
          let aU = UU,
            {
              parser: gU
            } = this.p;
          this.pos = tU;
          let pU = gU.stateFlag(aU, 1);
          !pU && (tU > FU || uU <= gU.maxNode) && (this.reducePos = tU), this.pushState(aU, pU ? FU : Math.min(FU, this.reducePos)), this.shiftContext(uU, FU), uU <= gU.maxNode && this.buffer.push(uU, FU, tU, 4)
        } else this.pos = tU, this.shiftContext(uU, FU), uU <= this.p.parser.maxNode && this.buffer.push(uU, FU, tU, 4)
      }
      apply(UU, uU, FU, tU) {
        65536 & UU ? this.reduce(UU) : this.shift(UU, uU, FU, tU)
      }
      useNode(UU, uU) {
        let FU = this.p.reused.length - 1;
        (FU < 0 || this.p.reused[FU] != UU) && (this.p.reused.push(UU), FU++);
        let tU = this.pos;
        this.reducePos = this.pos = tU + UU.length, this.pushState(uU, tU), this.buffer.push(FU, tU, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, UU, this, this.p.stream.reset(this.pos - UU.length)))
      }
      split() {
        let UU = this,
          uU = UU.buffer.length;
        for (; uU > 0 && UU.buffer[uU - 2] > UU.reducePos;) uU -= 4;
        let FU = UU.buffer.slice(uU),
          tU = UU.bufferBase + uU;
        for (; UU && tU == UU.bufferBase;) UU = UU.parent;
        return new aU(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, FU, tU, this.curContext, this.lookAhead, UU)
      }
      recoverByDelete(UU, uU) {
        let FU = UU <= this.p.parser.maxNode;
        FU && this.storeNode(UU, this.pos, uU, 4), this.storeNode(0, this.pos, uU, FU ? 8 : 4), this.pos = this.reducePos = uU, this.score -= 190
      }
      canShift(UU) {
        for (let uU = new pU(this);;) {
          let FU = this.p.parser.stateSlot(uU.state, 4) || this.p.parser.hasAction(uU.state, UU);
          if (0 == FU) return !1;
          if (0 == (65536 & FU)) return !0;
          uU.reduce(FU)
        }
      }
      recoverByInsert(UU) {
        if (this.stack.length >= 300) return [];
        let uU = this.p.parser.nextStates(this.state);
        if (uU.length > 8 || this.stack.length >= 120) {
          let FU = [];
          for (let tU, aU = 0; aU < uU.length; aU += 2)(tU = uU[aU + 1]) != this.state && this.p.parser.hasAction(tU, UU) && FU.push(uU[aU], tU);
          if (this.stack.length < 120)
            for (let UU = 0; FU.length < 8 && UU < uU.length; UU += 2) {
              let tU = uU[UU + 1];
              FU.some(((UU, uU) => 1 & uU && UU == tU)) || FU.push(uU[UU], tU)
            }
          uU = FU
        }
        let FU = [];
        for (let tU = 0; tU < uU.length && FU.length < 4; tU += 2) {
          let UU = uU[tU + 1];
          if (UU == this.state) continue;
          let aU = this.split();
          aU.pushState(UU, this.pos), aU.storeNode(0, aU.pos, aU.pos, 4, !0), aU.shiftContext(uU[tU], this.pos), aU.reducePos = this.pos, aU.score -= 200, FU.push(aU)
        }
        return FU
      }
      forceReduce() {
        let {
          parser: UU
        } = this.p, uU = UU.stateSlot(this.state, 5);
        if (0 == (65536 & uU)) return !1;
        if (!UU.validAction(this.state, uU)) {
          let FU = uU >> 19,
            tU = 65535 & uU,
            aU = this.stack.length - 3 * FU;
          if (aU < 0 || UU.getGoto(this.stack[aU], tU, !1) < 0) {
            let UU = this.findForcedReduction();
            if (null == UU) return !1;
            uU = UU
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(uU), !0
      }
      findForcedReduction() {
        let {
          parser: UU
        } = this.p, uU = [], FU = (tU, aU) => {
          if (!uU.includes(tU)) return uU.push(tU), UU.allActions(tU, (uU => {
            if (393216 & uU);
            else if (65536 & uU) {
              let FU = (uU >> 19) - aU;
              if (FU > 1) {
                let tU = 65535 & uU,
                  aU = this.stack.length - 3 * FU;
                if (aU >= 0 && UU.getGoto(this.stack[aU], tU, !1) >= 0) return FU << 19 | 65536 | tU
              }
            } else {
              let UU = FU(uU, aU + 1);
              if (null != UU) return UU
            }
          }))
        };
        return FU(this.state, 0)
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
        for (let uU = 0; uU < this.stack.length; uU += 3)
          if (this.stack[uU] != UU.stack[uU]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(UU) {
        return this.p.parser.dialect.flags[UU]
      }
      shiftContext(UU, uU) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, UU, this, this.p.stream.reset(uU)))
      }
      reduceContext(UU, uU) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, UU, this, this.p.stream.reset(uU)))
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
          let uU = new gU(this.curContext.tracker, UU);
          uU.hash != this.curContext.hash && this.emitContext(), this.curContext = uU
        }
      }
      setLookAhead(UU) {
        return !(UU <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = UU, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class gU {
      constructor(UU, uU) {
        this.tracker = UU, this.context = uU, this.hash = UU.strict ? UU.hash(uU) : 0
      }
    }
    class pU {
      constructor(UU) {
        this.start = UU, this.state = UU.state, this.stack = UU.stack, this.base = this.stack.length
      }
      reduce(UU) {
        let uU = 65535 & UU,
          FU = UU >> 19;
        0 == FU ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (FU - 1);
        let tU = this.start.p.parser.getGoto(this.stack[this.base - 3], uU, !0);
        this.state = tU
      }
    }
    class nU {
      constructor(UU, uU, FU) {
        this.stack = UU, this.pos = uU, this.index = FU, this.buffer = UU.buffer, 0 == this.index && this.maybeNext()
      }
      static create(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.bufferBase + UU.buffer.length;
        return new nU(UU, uU, uU - UU.bufferBase)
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
        return new nU(this.stack, this.pos, this.index)
      }
    }

    function NU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof UU) return UU;
      let FU = null;
      for (let tU = 0, aU = 0; tU < UU.length;) {
        let gU = 0;
        for (;;) {
          let uU = UU.charCodeAt(tU++),
            FU = !1;
          if (126 == uU) {
            gU = 65535;
            break
          }
          uU >= 92 && uU--, uU >= 34 && uU--;
          let aU = uU - 32;
          if (aU >= 46 && (aU -= 46, FU = !0), gU += aU, FU) break;
          gU *= 46
        }
        FU ? FU[aU++] = gU : FU = new uU(gU)
      }
      return FU
    }
    class dU {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const AU = new dU;
    class oU {
      constructor(UU, uU) {
        this.input = UU, this.Ie = uU, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = AU, this.rangeIndex = 0, this.pos = this.chunkPos = uU[0].from, this.range = uU[0], this.end = uU[uU.length - 1].to, this.readNext()
      }
      resolveOffset(UU, uU) {
        let FU = this.range,
          tU = this.rangeIndex,
          aU = this.pos + UU;
        for (; aU < FU.from;) {
          if (!tU) return null;
          let UU = this.Ie[--tU];
          aU -= FU.from - UU.to, FU = UU
        }
        for (; uU < 0 ? aU > FU.to : aU >= FU.to;) {
          if (tU == this.Ie.length - 1) return null;
          let UU = this.Ie[++tU];
          aU += UU.from - FU.to, FU = UU
        }
        return aU
      }
      clipPos(UU) {
        if (UU >= this.range.from && UU < this.range.to) return UU;
        for (let uU of this.Ie)
          if (uU.to > UU) return Math.max(UU, uU.from);
        return this.end
      }
      peek(UU) {
        let uU, FU, tU = this.chunkOff + UU;
        if (tU >= 0 && tU < this.chunk.length) uU = this.pos + UU, FU = this.chunk.charCodeAt(tU);
        else {
          let tU = this.resolveOffset(UU, 1);
          if (null == tU) return -1;
          if (uU = tU, uU >= this.chunk2Pos && uU < this.chunk2Pos + this.chunk2.length) FU = this.chunk2.charCodeAt(uU - this.chunk2Pos);
          else {
            let UU = this.rangeIndex,
              tU = this.range;
            for (; tU.to <= uU;) tU = this.Ie[++UU];
            this.chunk2 = this.input.chunk(this.chunk2Pos = uU), uU + this.chunk2.length > tU.to && (this.chunk2 = this.chunk2.slice(0, tU.to - uU)), FU = this.chunk2.charCodeAt(0)
          }
        }
        return uU >= this.token.lookAhead && (this.token.lookAhead = uU + 1), FU
      }
      acceptToken(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = uU ? this.resolveOffset(uU, -1) : this.pos;
        if (null == FU || FU < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = UU, this.token.end = FU
      }
      acceptTokenTo(UU, uU) {
        this.token.value = UU, this.token.end = uU
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: UU,
            chunkPos: uU
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = UU, this.chunk2Pos = uU, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let UU = this.input.chunk(this.pos),
            uU = this.pos + UU.length;
          this.chunk = uU > this.range.to ? UU.slice(0, this.range.to - this.pos) : UU, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += UU; this.pos + UU >= this.range.to;) {
          if (this.rangeIndex == this.Ie.length - 1) return this.setDone();
          UU -= this.range.to - this.pos, this.range = this.Ie[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += UU, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Ie[this.rangeIndex = this.Ie.length - 1], this.chunk = "", this.next = -1
      }
      reset(UU, uU) {
        if (uU ? (this.token = uU, uU.start = UU, uU.lookAhead = UU + 1, uU.value = uU.extended = -1) : this.token = AU, this.pos != UU) {
          if (this.pos = UU, UU == this.end) return this.setDone(), this;
          for (; UU < this.range.from;) this.range = this.Ie[--this.rangeIndex];
          for (; UU >= this.range.to;) this.range = this.Ie[++this.rangeIndex];
          UU >= this.chunkPos && UU < this.chunkPos + this.chunk.length ? this.chunkOff = UU - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(UU, uU) {
        if (UU >= this.chunkPos && uU <= this.chunkPos + this.chunk.length) return this.chunk.slice(UU - this.chunkPos, uU - this.chunkPos);
        if (UU >= this.chunk2Pos && uU <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(UU - this.chunk2Pos, uU - this.chunk2Pos);
        if (UU >= this.range.from && uU <= this.range.to) return this.input.read(UU, uU);
        let FU = "";
        for (let tU of this.Ie) {
          if (tU.from >= uU) break;
          tU.to > UU && (FU += this.input.read(Math.max(tU.from, UU), Math.min(tU.to, uU)))
        }
        return FU
      }
    }
    class WU {
      constructor(UU, uU) {
        this.data = UU, this.id = uU
      }
      token(UU, uU) {
        let {
          parser: FU
        } = uU.p;
        LU(this.data, UU, uU, this.id, FU.data, FU.tokenPrecTable)
      }
    }
    WU.prototype.contextual = WU.prototype.fallback = WU.prototype.extend = !1;
    class KU {
      constructor(UU, uU, FU) {
        this.precTable = uU, this.elseToken = FU, this.data = "string" == typeof UU ? NU(UU) : UU
      }
      token(UU, uU) {
        let FU = UU.pos,
          tU = 0;
        for (;;) {
          let FU = UU.next < 0,
            aU = UU.resolveOffset(1, 1);
          if (LU(this.data, UU, uU, 0, this.data, this.precTable), UU.token.value > -1) break;
          if (null == this.elseToken) return;
          if (FU || tU++, null == aU) break;
          UU.reset(aU, UU.token)
        }
        tU && (UU.reset(FU, UU.token), UU.acceptToken(this.elseToken, tU))
      }
    }
    KU.prototype.contextual = WU.prototype.fallback = WU.prototype.extend = !1;
    class xU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = UU, this.contextual = !!uU.contextual, this.fallback = !!uU.fallback, this.extend = !!uU.extend
      }
    }

    function LU(UU, uU, FU, tU, aU, gU) {
      let pU = 0,
        nU = 1 << tU,
        {
          dialect: NU
        } = FU.p.parser;
      UU: for (; 0 != (nU & UU[pU]);) {
        let FU = UU[pU + 1];
        for (let oU = pU + 3; oU < FU; oU += 2)
          if ((UU[oU + 1] & nU) > 0) {
            let FU = UU[oU];
            if (NU.allows(FU) && (-1 == uU.token.value || uU.token.value == FU || bU(FU, uU.token.value, aU, gU))) {
              uU.acceptToken(FU);
              break
            }
          } let tU = uU.next,
          dU = 0,
          AU = UU[pU + 2];
        if (!(uU.next < 0 && AU > dU && 65535 == UU[FU + 3 * AU - 3])) {
          for (; dU < AU;) {
            let aU = dU + AU >> 1,
              gU = FU + aU + (aU << 1),
              nU = UU[gU],
              NU = UU[gU + 1] || 65536;
            if (tU < nU) AU = aU;
            else {
              if (!(tU >= NU)) {
                pU = UU[gU + 2], uU.advance();
                continue UU
              }
              dU = aU + 1
            }
          }
          break
        }
        pU = UU[FU + 3 * AU - 1]
      }
    }

    function eU(UU, uU, FU) {
      for (let tU, aU = uU; 65535 != (tU = UU[aU]); aU++)
        if (tU == FU) return aU - uU;
      return -1
    }

    function bU(UU, uU, FU, tU) {
      let aU = eU(FU, tU, uU);
      return aU < 0 || eU(FU, tU, UU) < aU
    }
    const qU = "undefined" != typeof process && {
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
    let CU = null;

    function vU(UU, uU, FU) {
      let aU = UU.cursor(tU.f.IncludeAnonymous);
      for (aU.moveTo(uU);;)
        if (!(FU < 0 ? aU.childBefore(uU) : aU.childAfter(uU)))
          for (;;) {
            if ((FU < 0 ? aU.to < uU : aU.from > uU) && !aU.type.isError) return FU < 0 ? Math.max(0, Math.min(aU.to - 1, uU - 25)) : Math.min(UU.length, Math.max(aU.from + 1, uU + 25));
            if (FU < 0 ? aU.prevSibling() : aU.nextSibling()) break;
            if (!aU.parent()) return FU < 0 ? 0 : UU.length
          }
    }
    class iU {
      constructor(UU, uU) {
        this.fragments = UU, this.nodeSet = uU, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let UU = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (UU) {
          for (this.safeFrom = UU.openStart ? vU(UU.tree, UU.from + UU.offset, 1) - UU.offset : UU.from, this.safeTo = UU.openEnd ? vU(UU.tree, UU.to + UU.offset, -1) - UU.offset : UU.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(UU.tree), this.start.push(-UU.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(UU) {
        if (UU < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= UU;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let uU = this.trees.length - 1;
          if (uU < 0) return this.nextFragment(), null;
          let FU = this.trees[uU],
            aU = this.index[uU];
          if (aU == FU.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let gU = FU.children[aU],
            pU = this.start[uU] + FU.positions[aU];
          if (pU > UU) return this.nextStart = pU, null;
          if (gU instanceof tU.z) {
            if (pU == UU) {
              if (pU < this.safeFrom) return null;
              let UU = pU + gU.length;
              if (UU <= this.safeTo) {
                let uU = gU.prop(tU.i.lookAhead);
                if (!uU || UU + uU < this.fragment.to) return gU
              }
            }
            this.index[uU]++, pU + gU.length >= Math.max(this.safeFrom, UU) && (this.trees.push(gU), this.start.push(pU), this.index.push(0))
          } else this.index[uU]++, this.nextStart = pU + gU.length
        }
      }
    }
    class sU {
      constructor(UU, uU) {
        this.stream = uU, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = UU.tokenizers.map((UU => new dU))
      }
      getActions(UU) {
        let uU = 0,
          FU = null,
          {
            parser: tU
          } = UU.p,
          {
            tokenizers: aU
          } = tU,
          gU = tU.stateSlot(UU.state, 3),
          pU = UU.curContext ? UU.curContext.hash : 0,
          nU = 0;
        for (let NU = 0; NU < aU.length; NU++) {
          if (0 == (1 << NU & gU)) continue;
          let tU = aU[NU],
            dU = this.tokens[NU];
          if ((!FU || tU.fallback) && ((tU.contextual || dU.start != UU.pos || dU.mask != gU || dU.context != pU) && (this.updateCachedToken(dU, tU, UU), dU.mask = gU, dU.context = pU), dU.lookAhead > dU.end + 25 && (nU = Math.max(dU.lookAhead, nU)), 0 != dU.value)) {
            let aU = uU;
            if (dU.extended > -1 && (uU = this.addActions(UU, dU.extended, dU.end, uU)), uU = this.addActions(UU, dU.value, dU.end, uU), !tU.extend && (FU = dU, uU > aU)) break
          }
        }
        for (; this.actions.length > uU;) this.actions.pop();
        return nU && UU.setLookAhead(nU), FU || UU.pos != this.stream.end || (FU = new dU, FU.value = UU.p.parser.eofTerm, FU.start = FU.end = UU.pos, uU = this.addActions(UU, FU.value, FU.end, uU)), this.mainToken = FU, this.actions
      }
      getMainToken(UU) {
        if (this.mainToken) return this.mainToken;
        let uU = new dU,
          {
            pos: FU,
            p: tU
          } = UU;
        return uU.start = FU, uU.end = Math.min(FU + 1, tU.stream.end), uU.value = FU == tU.stream.end ? tU.parser.eofTerm : 0, uU
      }
      updateCachedToken(UU, uU, FU) {
        let tU = this.stream.clipPos(FU.pos);
        if (uU.token(this.stream.reset(tU, UU), FU), UU.value > -1) {
          let {
            parser: uU
          } = FU.p;
          for (let tU = 0; tU < uU.specialized.length; tU++)
            if (uU.specialized[tU] == UU.value) {
              let aU = uU.specializers[tU](this.stream.read(UU.start, UU.end), FU);
              if (aU >= 0 && FU.p.parser.dialect.allows(aU >> 1)) {
                0 == (1 & aU) ? UU.value = aU >> 1 : UU.extended = aU >> 1;
                break
              }
            }
        } else UU.value = 0, UU.end = this.stream.clipPos(tU + 1)
      }
      putAction(UU, uU, FU, tU) {
        for (let aU = 0; aU < tU; aU += 3)
          if (this.actions[aU] == UU) return tU;
        return this.actions[tU++] = UU, this.actions[tU++] = uU, this.actions[tU++] = FU, tU
      }
      addActions(UU, uU, FU, tU) {
        let {
          state: aU
        } = UU, {
          parser: gU
        } = UU.p, {
          data: pU
        } = gU;
        for (let nU = 0; nU < 2; nU++)
          for (let UU = gU.stateSlot(aU, nU ? 2 : 1);; UU += 3) {
            if (65535 == pU[UU]) {
              if (1 != pU[UU + 1]) {
                0 == tU && 2 == pU[UU + 1] && (tU = this.putAction(cU(pU, UU + 2), uU, FU, tU));
                break
              }
              UU = cU(pU, UU + 2)
            }
            pU[UU] == uU && (tU = this.putAction(cU(pU, UU + 1), uU, FU, tU))
          }
        return tU
      }
    }
    class GU {
      constructor(UU, uU, FU, tU) {
        this.parser = UU, this.input = uU, this.Ie = tU, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new oU(uU, tU), this.tokens = new sU(UU, this.stream), this.topTerm = UU.top[1];
        let {
          from: gU
        } = tU[0];
        this.stacks = [aU.start(this, UU.top[0], gU)], this.fragments = FU.length && this.stream.end - gU > 4 * UU.bufferLength ? new iU(FU, UU.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let UU, uU, FU = this.stacks,
          tU = this.minStackPos,
          aU = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == FU.length) {
          let [UU] = FU;
          for (; UU.forceReduce() && UU.stack.length && UU.stack[UU.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let gU = 0; gU < FU.length; gU++) {
          let pU = FU[gU];
          for (;;) {
            if (this.tokens.mainToken = null, pU.pos > tU) aU.push(pU);
            else {
              if (this.advanceStack(pU, aU, FU)) continue;
              {
                UU || (UU = [], uU = []), UU.push(pU);
                let FU = this.tokens.getMainToken(pU);
                uU.push(FU.value, FU.end)
              }
            }
            break
          }
        }
        if (!aU.length) {
          let uU = UU && function(UU) {
            let uU = null;
            for (let FU of UU) {
              let UU = FU.p.stoppedAt;
              (FU.pos == FU.p.stream.end || null != UU && FU.pos > UU) && FU.p.parser.stateFlag(FU.state, 2) && (!uU || uU.score < FU.score) && (uU = FU)
            }
            return uU
          }(UU);
          if (uU) return qU && console.log("Finish with " + this.stackID(uU)), this.stackToTree(uU);
          if (this.parser.strict) throw qU && UU && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + tU);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && UU) {
          let FU = null != this.stoppedAt && UU[0].pos > this.stoppedAt ? UU[0] : this.runRecovery(UU, uU, aU);
          if (FU) return qU && console.log("Force-finish " + this.stackID(FU)), this.stackToTree(FU.forceAll())
        }
        if (this.recovering) {
          let UU = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (aU.length > UU)
            for (aU.sort(((UU, uU) => uU.score - UU.score)); aU.length > UU;) aU.pop();
          aU.some((UU => UU.reducePos > tU)) && this.recovering--
        } else if (aU.length > 1) {
          UU: for (let UU = 0; UU < aU.length - 1; UU++) {
            let uU = aU[UU];
            for (let FU = UU + 1; FU < aU.length; FU++) {
              let tU = aU[FU];
              if (uU.sameState(tU) || uU.buffer.length > 500 && tU.buffer.length > 500) {
                if (!((uU.score - tU.score || uU.buffer.length - tU.buffer.length) > 0)) {
                  aU.splice(UU--, 1);
                  continue UU
                }
                aU.splice(FU--, 1)
              }
            }
          }
          aU.length > 12 && (aU.sort(((UU, uU) => uU.score - UU.score)), aU.splice(12, aU.length - 12))
        }
        this.minStackPos = aU[0].pos;
        for (let gU = 1; gU < aU.length; gU++) aU[gU].pos < this.minStackPos && (this.minStackPos = aU[gU].pos);
        return null
      }
      stopAt(UU) {
        if (null != this.stoppedAt && this.stoppedAt < UU) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = UU
      }
      advanceStack(UU, uU, FU) {
        let aU = UU.pos,
          {
            parser: gU
          } = this,
          pU = qU ? this.stackID(UU) + " -> " : "";
        if (null != this.stoppedAt && aU > this.stoppedAt) return UU.forceReduce() ? UU : null;
        if (this.fragments) {
          let uU = UU.curContext && UU.curContext.tracker.strict,
            FU = uU ? UU.curContext.hash : 0;
          for (let nU = this.fragments.nodeAt(aU); nU;) {
            let aU = this.parser.nodeSet.types[nU.type.id] == nU.type ? gU.getGoto(UU.state, nU.type.id) : -1;
            if (aU > -1 && nU.length && (!uU || (nU.prop(tU.i.contextHash) || 0) == FU)) return UU.useNode(nU, aU), qU && console.log(pU + this.stackID(UU) + ` (via reuse of ${gU.getName(nU.type.id)})`), !0;
            if (!(nU instanceof tU.z) || 0 == nU.children.length || nU.positions[0] > 0) break;
            let NU = nU.children[0];
            if (!(NU instanceof tU.z && 0 == nU.positions[0])) break;
            nU = NU
          }
        }
        let nU = gU.stateSlot(UU.state, 4);
        if (nU > 0) return UU.reduce(nU), qU && console.log(pU + this.stackID(UU) + ` (via always-reduce ${gU.getName(65535&nU)})`), !0;
        if (UU.stack.length >= 8400)
          for (; UU.stack.length > 6e3 && UU.forceReduce(););
        let NU = this.tokens.getActions(UU);
        for (let tU = 0; tU < NU.length;) {
          let nU = NU[tU++],
            dU = NU[tU++],
            AU = NU[tU++],
            oU = tU == NU.length || !FU,
            WU = oU ? UU : UU.split(),
            KU = this.tokens.mainToken;
          if (WU.apply(nU, dU, KU ? KU.start : WU.pos, AU), qU && console.log(pU + this.stackID(WU) + ` (via ${0==(65536&nU)?"shift":`reduce of ${gU.getName(65535&nU)}`} for ${gU.getName(dU)} @ ${aU}${WU==UU?"":", split"})`), oU) return !0;
          WU.pos > aU ? uU.push(WU) : FU.push(WU)
        }
        return !1
      }
      advanceFully(UU, uU) {
        let FU = UU.pos;
        for (;;) {
          if (!this.advanceStack(UU, null, null)) return !1;
          if (UU.pos > FU) return PU(UU, uU), !0
        }
      }
      runRecovery(UU, uU, FU) {
        let tU = null,
          aU = !1;
        for (let gU = 0; gU < UU.length; gU++) {
          let pU = UU[gU],
            nU = uU[gU << 1],
            NU = uU[1 + (gU << 1)],
            dU = qU ? this.stackID(pU) + " -> " : "";
          if (pU.deadEnd) {
            if (aU) continue;
            if (aU = !0, pU.restart(), qU && console.log(dU + this.stackID(pU) + " (restarted)"), this.advanceFully(pU, FU)) continue
          }
          let AU = pU.split(),
            oU = dU;
          for (let UU = 0; UU < 10 && AU.forceReduce(); UU++) {
            if (qU && console.log(oU + this.stackID(AU) + " (via force-reduce)"), this.advanceFully(AU, FU)) break;
            qU && (oU = this.stackID(AU) + " -> ")
          }
          for (let UU of pU.recoverByInsert(nU)) qU && console.log(dU + this.stackID(UU) + " (via recover-insert)"), this.advanceFully(UU, FU);
          this.stream.end > pU.pos ? (NU == pU.pos && (NU++, nU = 0), pU.recoverByDelete(nU, NU), qU && console.log(dU + this.stackID(pU) + ` (via recover-delete ${this.parser.getName(nU)})`), PU(pU, FU)) : (!tU || tU.score < AU.score) && (tU = AU)
        }
        return tU
      }
      stackToTree(UU) {
        return UU.close(), tU.z.build({
          buffer: nU.create(UU),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Ie[0].from,
          length: UU.pos - this.Ie[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(UU) {
        let uU = (CU || (CU = new WeakMap)).get(UU);
        return uU || CU.set(UU, uU = String.fromCodePoint(this.nextStackID++)), uU + UU
      }
    }

    function PU(UU, uU) {
      for (let FU = 0; FU < uU.length; FU++) {
        let tU = uU[FU];
        if (tU.pos == UU.pos && tU.sameState(UU)) return void(uU[FU].score < UU.score && (uU[FU] = UU))
      }
      uU.push(UU)
    }
    class hU {
      constructor(UU, uU, FU) {
        this.source = UU, this.flags = uU, this.disabled = FU
      }
      allows(UU) {
        return !this.disabled || 0 == this.disabled[UU]
      }
    }
    const EU = UU => UU;
    class yU extends tU.r {
      constructor(UU) {
        if (super(), this.wrappers = [], 14 != UU.version) throw new RangeError(`Parser version (${UU.version}) doesn't match runtime version (14)`);
        let uU = UU.nodeNames.split(" ");
        this.minRepeatTerm = uU.length;
        for (let tU = 0; tU < UU.repeatNodeCount; tU++) uU.push("");
        let FU = Object.keys(UU.topRules).map((uU => UU.topRules[uU][1])),
          aU = [];
        for (let tU = 0; tU < uU.length; tU++) aU.push([]);

        function gU(UU, uU, FU) {
          aU[UU].push([uU, uU.deserialize(String(FU))])
        }
        if (UU.nodeProps)
          for (let nU of UU.nodeProps) {
            let UU = nU[0];
            "string" == typeof UU && (UU = tU.i[UU]);
            for (let uU = 1; uU < nU.length;) {
              let FU = nU[uU++];
              if (FU >= 0) gU(FU, UU, nU[uU++]);
              else {
                let tU = nU[uU + -FU];
                for (let aU = -FU; aU > 0; aU--) gU(nU[uU++], UU, tU);
                uU++
              }
            }
          }
        this.nodeSet = new tU.j(uU.map(((uU, gU) => tU.m.define({
          name: gU >= this.minRepeatTerm ? void 0 : uU,
          id: gU,
          props: aU[gU],
          top: FU.indexOf(gU) > -1,
          error: 0 == gU,
          skipped: UU.skippedNodes && UU.skippedNodes.indexOf(gU) > -1
        })))), UU.propSources && (this.nodeSet = this.nodeSet.extend(...UU.propSources)), this.strict = !1, this.bufferLength = tU.c;
        let pU = NU(UU.tokenData);
        this.context = UU.context, this.specializerSpecs = UU.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let tU = 0; tU < this.specializerSpecs.length; tU++) this.specialized[tU] = this.specializerSpecs[tU].term;
        this.specializers = this.specializerSpecs.map(zU), this.states = NU(UU.states, Uint32Array), this.data = NU(UU.stateData), this.goto = NU(UU.goto), this.maxTerm = UU.maxTerm, this.tokenizers = UU.tokenizers.map((UU => "number" == typeof UU ? new WU(pU, UU) : UU)), this.topRules = UU.topRules, this.dialects = UU.dialects || {}, this.dynamicPrecedences = UU.dynamicPrecedences || null, this.tokenPrecTable = UU.tokenPrec, this.termNames = UU.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(UU, uU, FU) {
        let tU = new GU(this, UU, uU, FU);
        for (let aU of this.wrappers) tU = aU(tU, UU, uU, FU);
        return tU
      }
      getGoto(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = this.goto;
        if (uU >= tU[0]) return -1;
        for (let aU = tU[uU + 1];;) {
          let uU = tU[aU++],
            gU = 1 & uU,
            pU = tU[aU++];
          if (gU && FU) return pU;
          for (let FU = aU + (uU >> 1); aU < FU; aU++)
            if (tU[aU] == UU) return pU;
          if (gU) return -1
        }
      }
      hasAction(UU, uU) {
        let FU = this.data;
        for (let tU = 0; tU < 2; tU++)
          for (let aU, gU = this.stateSlot(UU, tU ? 2 : 1);; gU += 3) {
            if (65535 == (aU = FU[gU])) {
              if (1 != FU[gU + 1]) {
                if (2 == FU[gU + 1]) return cU(FU, gU + 2);
                break
              }
              aU = FU[gU = cU(FU, gU + 2)]
            }
            if (aU == uU || 0 == aU) return cU(FU, gU + 1)
          }
        return 0
      }
      stateSlot(UU, uU) {
        return this.states[6 * UU + uU]
      }
      stateFlag(UU, uU) {
        return (this.stateSlot(UU, 0) & uU) > 0
      }
      validAction(UU, uU) {
        return !!this.allActions(UU, (UU => UU == uU || null))
      }
      allActions(UU, uU) {
        let FU = this.stateSlot(UU, 4),
          tU = FU ? uU(FU) : void 0;
        for (let aU = this.stateSlot(UU, 1); null == tU; aU += 3) {
          if (65535 == this.data[aU]) {
            if (1 != this.data[aU + 1]) break;
            aU = cU(this.data, aU + 2)
          }
          tU = uU(cU(this.data, aU + 1))
        }
        return tU
      }
      nextStates(UU) {
        let uU = [];
        for (let FU = this.stateSlot(UU, 1);; FU += 3) {
          if (65535 == this.data[FU]) {
            if (1 != this.data[FU + 1]) break;
            FU = cU(this.data, FU + 2)
          }
          if (0 == (1 & this.data[FU + 2])) {
            let UU = this.data[FU + 1];
            uU.some(((uU, FU) => 1 & FU && uU == UU)) || uU.push(this.data[FU], UU)
          }
        }
        return uU
      }
      configure(UU) {
        let uU = Object.assign(Object.create(yU.prototype), this);
        if (UU.props && (uU.nodeSet = this.nodeSet.extend(...UU.props)), UU.top) {
          let FU = this.topRules[UU.top];
          if (!FU) throw new RangeError(`Invalid top rule name ${UU.top}`);
          uU.top = FU
        }
        return UU.tokenizers && (uU.tokenizers = this.tokenizers.map((uU => {
          let FU = UU.tokenizers.find((UU => UU.from == uU));
          return FU ? FU.to : uU
        }))), UU.specializers && (uU.specializers = this.specializers.slice(), uU.specializerSpecs = this.specializerSpecs.map(((FU, tU) => {
          let aU = UU.specializers.find((UU => UU.from == FU.external));
          if (!aU) return FU;
          let gU = Object.assign(Object.assign({}, FU), {
            external: aU.to
          });
          return uU.specializers[tU] = zU(gU), gU
        }))), UU.contextTracker && (uU.context = UU.contextTracker), UU.dialect && (uU.dialect = this.parseDialect(UU.dialect)), null != UU.strict && (uU.strict = UU.strict), UU.wrap && (uU.wrappers = uU.wrappers.concat(UU.wrap)), null != UU.bufferLength && (uU.bufferLength = UU.bufferLength), uU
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
        let uU = this.dynamicPrecedences;
        return null == uU ? 0 : uU[UU] || 0
      }
      parseDialect(UU) {
        let uU = Object.keys(this.dialects),
          FU = uU.map((() => !1));
        if (UU)
          for (let aU of UU.split(" ")) {
            let UU = uU.indexOf(aU);
            UU >= 0 && (FU[UU] = !0)
          }
        let tU = null;
        for (let aU = 0; aU < uU.length; aU++)
          if (!FU[aU])
            for (let UU, FU = this.dialects[uU[aU]]; 65535 != (UU = this.data[FU++]);)(tU || (tU = new Uint8Array(this.maxTerm + 1)))[UU] = 1;
        return new hU(UU, FU, tU)
      }
      static deserialize(UU) {
        return new yU(UU)
      }
    }

    function cU(UU, uU) {
      return UU[uU] | UU[uU + 1] << 16
    }

    function zU(UU) {
      if (UU.external) {
        let uU = UU.extend ? 1 : 0;
        return (FU, tU) => UU.external(FU, tU) << 1 | uU
      }
      return UU.get
    }
    var JU = FU(56284);
    const SU = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      ZU = new class {
        constructor(UU) {
          this.start = UU.start, this.shift = UU.shift || EU, this.reduce = UU.reduce || EU, this.reuse = UU.reuse || EU, this.hash = UU.hash || (() => 0), this.strict = !1 !== UU.strict
        }
      }({
        start: !1,
        shift: (UU, uU) => 5 == uU || 6 == uU || 320 == uU ? UU : 321 == uU,
        strict: !1
      }),
      jU = new xU(((UU, uU) => {
        let {
          next: FU
        } = UU;
        (125 == FU || -1 == FU || uU.context) && UU.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      QU = new xU(((UU, uU) => {
        let FU, {
          next: tU
        } = UU;
        SU.indexOf(tU) > -1 || (47 != tU || 47 != (FU = UU.peek(1)) && 42 != FU) && (125 == tU || 59 == tU || -1 == tU || uU.context || UU.acceptToken(316))
      }), {
        contextual: !0
      }),
      rU = new xU(((UU, uU) => {
        91 != UU.next || uU.context || UU.acceptToken(317)
      }), {
        contextual: !0
      }),
      IU = new xU(((UU, uU) => {
        let {
          next: FU
        } = UU;
        if (43 == FU || 45 == FU) {
          if (UU.advance(), FU == UU.next) {
            UU.advance();
            let FU = !uU.context && uU.canShift(1);
            UU.acceptToken(FU ? 1 : 2)
          }
        } else 63 == FU && 46 == UU.peek(1) && (UU.advance(), UU.advance(), (UU.next < 48 || UU.next > 57) && UU.acceptToken(3))
      }), {
        contextual: !0
      });

    function kU(UU, uU) {
      return UU >= 65 && UU <= 90 || UU >= 97 && UU <= 122 || 95 == UU || UU >= 192 || !uU && UU >= 48 && UU <= 57
    }
    const BU = new xU(((UU, uU) => {
        if (60 != UU.next || !uU.dialectEnabled(0)) return;
        if (UU.advance(), 47 == UU.next) return;
        let FU = 0;
        for (; SU.indexOf(UU.next) > -1;) UU.advance(), FU++;
        if (kU(UU.next, !0)) {
          for (UU.advance(), FU++; kU(UU.next, !1);) UU.advance(), FU++;
          for (; SU.indexOf(UU.next) > -1;) UU.advance(), FU++;
          if (44 == UU.next) return;
          for (let uU = 0;; uU++) {
            if (7 == uU) {
              if (!kU(UU.next, !0)) return;
              break
            }
            if (UU.next != "extends".charCodeAt(uU)) break;
            UU.advance(), FU++
          }
        }
        UU.acceptToken(4, -FU)
      })),
      MU = (0, JU.e)({
        "get set async static": JU.i.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": JU.i.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": JU.i.operatorKeyword,
        "let var const using function class extends": JU.i.definitionKeyword,
        "import export from": JU.i.moduleKeyword,
        "with debugger new": JU.i.keyword,
        TemplateString: JU.i.special(JU.i.string),
        super: JU.i.atom,
        BooleanLiteral: JU.i.bool,
        this: JU.i.self,
        null: JU.i.null,
        Star: JU.i.modifier,
        VariableName: JU.i.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": JU.i.function(JU.i.variableName),
        VariableDefinition: JU.i.definition(JU.i.variableName),
        Label: JU.i.labelName,
        PropertyName: JU.i.propertyName,
        PrivatePropertyName: JU.i.special(JU.i.propertyName),
        "CallExpression/MemberExpression/PropertyName": JU.i.function(JU.i.propertyName),
        "FunctionDeclaration/VariableDefinition": JU.i.function(JU.i.definition(JU.i.variableName)),
        "ClassDeclaration/VariableDefinition": JU.i.definition(JU.i.className),
        "NewExpression/VariableName": JU.i.className,
        PropertyDefinition: JU.i.definition(JU.i.propertyName),
        PrivatePropertyDefinition: JU.i.definition(JU.i.special(JU.i.propertyName)),
        UpdateOp: JU.i.updateOperator,
        "LineComment Hashbang": JU.i.lineComment,
        BlockComment: JU.i.blockComment,
        Number: JU.i.number,
        String: JU.i.string,
        Escape: JU.i.escape,
        ArithOp: JU.i.arithmeticOperator,
        LogicOp: JU.i.logicOperator,
        BitOp: JU.i.bitwiseOperator,
        CompareOp: JU.i.compareOperator,
        RegExp: JU.i.regexp,
        Equals: JU.i.definitionOperator,
        Arrow: JU.i.function(JU.i.punctuation),
        ": Spread": JU.i.punctuation,
        "( )": JU.i.paren,
        "[ ]": JU.i.squareBracket,
        "{ }": JU.i.brace,
        "InterpolationStart InterpolationEnd": JU.i.special(JU.i.brace),
        ".": JU.i.derefOperator,
        ", ;": JU.i.separator,
        "@": JU.i.meta,
        TypeName: JU.i.typeName,
        TypeDefinition: JU.i.definition(JU.i.typeName),
        "type enum interface implements namespace module declare": JU.i.definitionKeyword,
        "abstract global Privacy readonly override": JU.i.modifier,
        "is keyof unique infer asserts": JU.i.operatorKeyword,
        JSXAttributeValue: JU.i.attributeValue,
        JSXText: JU.i.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": JU.i.angleBracket,
        "JSXIdentifier JSXNameSpacedName": JU.i.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": JU.i.attributeName,
        "JSXBuiltin/JSXIdentifier": JU.i.standard(JU.i.tagName)
      }),
      XU = {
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
      RU = {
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
      fU = {
        __proto__: null,
        "<": 193
      },
      lU = yU.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: ZU,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [MU],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [QU, rU, IU, BU, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, jU, new KU("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new KU("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: UU => XU[UU] || -1
        }, {
          term: 343,
          get: UU => RU[UU] || -1
        }, {
          term: 95,
          get: UU => fU[UU] || -1
        }],
        tokenPrec: 15201
      });
    var OU = FU(56272),
      TU = FU(56245),
      HU = FU(56250),
      mU = FU(56242);
    const wU = [(0, mU.q)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, mU.q)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, mU.q)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, mU.q)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, mU.q)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, mU.q)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, mU.q)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, mU.q)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, mU.q)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, mU.q)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, mU.q)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      YU = wU.concat([(0, mU.q)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, mU.q)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, mU.q)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      VU = new tU.p,
      DU = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function Uu(UU) {
      return (uU, FU) => {
        let tU = uU.node.getChild("VariableDefinition");
        return tU && FU(tU, UU), !0
      }
    }
    const uu = ["FunctionDeclaration"],
      Fu = {
        FunctionDeclaration: Uu("function"),
        ClassDeclaration: Uu("class"),
        ClassExpression: () => !0,
        EnumDeclaration: Uu("constant"),
        TypeAliasDeclaration: Uu("type"),
        NamespaceDeclaration: Uu("namespace"),
        VariableDefinition(UU, uU) {
          UU.matchContext(uu) || uU(UU, "variable")
        },
        TypeDefinition(UU, uU) {
          uU(UU, "type")
        },
        __proto__: null
      };

    function tu(UU, uU) {
      let FU = VU.get(uU);
      if (FU) return FU;
      let aU = [],
        gU = !0;

      function pU(uU, FU) {
        let tU = UU.sliceString(uU.from, uU.to);
        aU.push({
          label: tU,
          type: FU
        })
      }
      return uU.cursor(tU.f.IncludeAnonymous).iterate((uU => {
        if (gU) gU = !1;
        else if (uU.name) {
          let UU = Fu[uU.name];
          if (UU && UU(uU, pU) || DU.has(uU.name)) return !1
        } else if (uU.to - uU.from > 8192) {
          for (let FU of tu(UU, uU.node)) aU.push(FU);
          return !1
        }
      })), VU.set(uU, aU), aU
    }
    const au = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      gu = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function pu(UU) {
      let uU = (0, OU.rb)(UU.state).resolveInner(UU.pos, -1);
      if (gu.indexOf(uU.name) > -1) return null;
      let FU = "VariableName" == uU.name || uU.to - uU.from < 20 && au.test(UU.state.sliceDoc(uU.from, uU.to));
      if (!FU && !UU.explicit) return null;
      let tU = [];
      for (let aU = uU; aU; aU = aU.parent) DU.has(aU.name) && (tU = tU.concat(tu(UU.state.doc, aU)));
      return {
        options: tU,
        from: FU ? uU.from : UU.pos,
        validFor: au
      }
    }
    const nu = OU.m.define({
        name: "javascript",
        parser: lU.configure({
          props: [OU._.add({
            IfStatement: (0, OU.u)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, OU.u)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: OU.I,
            SwitchBody: UU => {
              let uU = UU.textAfter,
                FU = /^\s*\}/.test(uU),
                tU = /^\s*(case|default)\b/.test(uU);
              return UU.baseIndent + (FU ? 0 : tU ? 1 : 2) * UU.unit
            },
            Block: (0, OU.E)({
              closing: "}"
            }),
            ArrowFunction: UU => UU.baseIndent + UU.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, OU.u)({
              except: /^\s*{/
            }),
            JSXElement(UU) {
              let uU = /^\s*<\//.test(UU.textAfter);
              return UU.lineIndent(UU.node.from) + (uU ? 0 : UU.unit)
            },
            JSXEscape(UU) {
              let uU = /\s*\}/.test(UU.textAfter);
              return UU.lineIndent(UU.node.from) + (uU ? 0 : UU.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": UU => UU.column(UU.node.from) + UU.unit
          }), OU.S.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": OU.N,
            BlockComment: UU => ({
              from: UU.from + 2,
              to: UU.to - 2
            }),
            JSXElement(UU) {
              let uU = UU.firstChild;
              if (!uU || "JSXSelfClosingTag" == uU.name) return null;
              let FU = UU.lastChild;
              return {
                from: uU.to,
                to: FU.type.isError ? UU.to : FU.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(UU) {
              var uU;
              let FU = null === (uU = UU.firstChild) || void 0 === uU ? void 0 : uU.nextSibling,
                tU = UU.lastChild;
              return !FU || FU.type.isError ? null : {
                from: FU.to,
                to: tU.type.isError ? UU.to : tU.from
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
      Nu = {
        test: UU => /^JSX/.test(UU.name),
        facet: (0, OU.B)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      du = nu.configure({
        dialect: "ts"
      }, "typescript"),
      Au = nu.configure({
        dialect: "jsx",
        props: [OU.lb.add((UU => UU.isTop ? [Nu] : void 0))]
      }),
      ou = nu.configure({
        dialect: "jsx ts",
        props: [OU.lb.add((UU => UU.isTop ? [Nu] : void 0))]
      }, "typescript");
    let Wu = UU => ({
      label: UU,
      type: "keyword"
    });
    const Ku = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(Wu),
      xu = Ku.concat(["declare", "implements", "private", "protected", "public"].map(Wu));

    function Lu() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        uU = UU.jsx ? UU.typescript ? ou : Au : UU.typescript ? du : nu,
        FU = UU.typescript ? YU.concat(xu) : wU.concat(Ku);
      return new OU.p(uU, [nu.data.of({
        autocomplete: (0, mU.m)(gu, (0, mU.k)(FU))
      }), nu.data.of({
        autocomplete: pu
      }), UU.jsx ? qu : []])
    }

    function eu(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UU.length;
      for (let tU = null === uU || void 0 === uU ? void 0 : uU.firstChild; tU; tU = tU.nextSibling)
        if ("JSXIdentifier" == tU.name || "JSXBuiltin" == tU.name || "JSXNamespacedName" == tU.name || "JSXMemberExpression" == tU.name) return UU.sliceString(tU.from, Math.min(tU.to, FU));
      return ""
    }
    const bu = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      qu = HU.g.inputHandler.of(((UU, uU, FU, tU, aU) => {
        if ((bu ? UU.composing : UU.compositionStarted) || UU.state.readOnly || uU != FU || ">" != tU && "/" != tU || !nu.isActiveAt(UU.state, uU, -1)) return !1;
        let gU = aU(),
          {
            state: pU
          } = gU,
          nU = pU.changeByRange((UU => {
            var uU;
            let FU, {
                head: aU
              } = UU,
              gU = (0, OU.rb)(pU).resolveInner(aU - 1, -1);
            if ("JSXStartTag" == gU.name && (gU = gU.parent), pU.doc.sliceString(aU - 1, aU) != tU || "JSXAttributeValue" == gU.name && gU.to > aU);
            else {
              if (">" == tU && "JSXFragmentTag" == gU.name) return {
                range: UU,
                changes: {
                  from: aU,
                  insert: "</>"
                }
              };
              if ("/" == tU && "JSXStartCloseTag" == gU.name) {
                let UU = gU.parent,
                  tU = UU.parent;
                if (tU && UU.from == aU - 2 && ((FU = eu(pU.doc, tU.firstChild, aU)) || "JSXFragmentTag" == (null === (uU = tU.firstChild) || void 0 === uU ? void 0 : uU.name))) {
                  let UU = `${FU}>`;
                  return {
                    range: TU.l.cursor(aU + UU.length, -1),
                    changes: {
                      from: aU,
                      insert: UU
                    }
                  }
                }
              } else if (">" == tU) {
                let uU = function(UU) {
                  for (;;) {
                    if ("JSXOpenTag" == UU.name || "JSXSelfClosingTag" == UU.name || "JSXFragmentTag" == UU.name) return UU;
                    if ("JSXEscape" == UU.name || !UU.parent) return null;
                    UU = UU.parent
                  }
                }(gU);
                if (uU && "JSXOpenTag" == uU.name && !/^\/?>|^<\//.test(pU.doc.sliceString(aU, aU + 2)) && (FU = eu(pU.doc, uU, aU))) return {
                  range: UU,
                  changes: {
                    from: aU,
                    insert: `</${FU}>`
                  }
                }
              }
            }
            return {
              range: UU
            }
          }));
        return !nU.changes.empty && (UU.dispatch([gU, pU.update(nU, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  56272: (UU, uU, FU) => {
    FU.d(uU, {
      B: () => AU,
      E: () => XU,
      I: () => fU,
      L: () => qu,
      N: () => wU,
      P: () => du,
      S: () => mU,
      T: () => bU,
      U: () => JU,
      W: () => ZU,
      _: () => QU,
      cb: () => TU,
      e: () => vu,
      fb: () => SU,
      gb: () => zU,
      hb: () => Ru,
      i: () => jU,
      lb: () => oU,
      m: () => xU,
      mb: () => Pu,
      p: () => yU,
      qb: () => eU,
      rb: () => LU,
      t: () => ku,
      u: () => lU,
      x: () => yu
    });
    var tU, aU = FU(56275),
      gU = FU(56245),
      pU = FU(56250),
      nU = FU(56284),
      NU = FU(56258);
    const dU = new aU.i;

    function AU(UU) {
      return gU.q.define({
        combine: UU ? uU => uU.concat(UU) : void 0
      })
    }
    const oU = new aU.i;
    class WU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = UU, this.name = tU, gU.p.prototype.hasOwnProperty("tree") || Object.defineProperty(gU.p.prototype, "tree", {
          get() {
            return LU(this)
          }
        }), this.parser = uU, this.extension = [EU.of(this), gU.p.languageData.of(((UU, uU, FU) => {
          let tU = KU(UU, uU, FU),
            aU = tU.type.prop(dU);
          if (!aU) return [];
          let gU = UU.facet(aU),
            pU = tU.type.prop(oU);
          if (pU) {
            let aU = tU.resolve(uU - tU.from, FU);
            for (let uU of pU)
              if (uU.test(aU, UU)) {
                let FU = UU.facet(uU.facet);
                return "replace" == uU.type ? FU : FU.concat(gU)
              }
          }
          return gU
        }))].concat(FU)
      }
      isActiveAt(UU, uU) {
        return KU(UU, uU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(dU) == this.data
      }
      findRegions(UU) {
        let uU = UU.facet(EU);
        if ((null === uU || void 0 === uU ? void 0 : uU.data) == this.data) return [{
          from: 0,
          to: UU.doc.length
        }];
        if (!uU || !uU.allowsNesting) return [];
        let FU = [],
          tU = (UU, uU) => {
            if (UU.prop(dU) == this.data) return void FU.push({
              from: uU,
              to: uU + UU.length
            });
            let gU = UU.prop(aU.i.mounted);
            if (gU) {
              if (gU.tree.prop(dU) == this.data) {
                if (gU.overlay)
                  for (let UU of gU.overlay) FU.push({
                    from: UU.from + uU,
                    to: UU.to + uU
                  });
                else FU.push({
                  from: uU,
                  to: uU + UU.length
                });
                return
              }
              if (gU.overlay) {
                let UU = FU.length;
                if (tU(gU.tree, gU.overlay[0].from + uU), FU.length > UU) return
              }
            }
            for (let FU = 0; FU < UU.children.length; FU++) {
              let gU = UU.children[FU];
              gU instanceof aU.z && tU(gU, UU.positions[FU] + uU)
            }
          };
        return tU(LU(UU), 0), FU
      }
      get allowsNesting() {
        return !0
      }
    }

    function KU(UU, uU, FU) {
      let tU = UU.facet(EU),
        gU = LU(UU).topNode;
      if (!tU || tU.allowsNesting)
        for (let pU = gU; pU; pU = pU.enter(uU, FU, aU.f.ExcludeBuffers | aU.f.EnterBracketed)) pU.type.isTop && (gU = pU);
      return gU
    }
    WU.setState = gU.J.define();
    class xU extends WU {
      constructor(UU, uU, FU) {
        super(UU, uU, [], FU), this.parser = uU
      }
      static define(UU) {
        let uU = AU(UU.languageData);
        return new xU(uU, UU.parser.configure({
          props: [dU.add((UU => UU.isTop ? uU : void 0))]
        }), UU.name)
      }
      configure(UU, uU) {
        return new xU(this.data, this.parser.configure(UU), uU || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function LU(UU) {
      let uU = UU.field(WU.state, !1);
      return uU ? uU.tree : aU.z.empty
    }

    function eU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.doc.length;
      var FU;
      return (null === (FU = UU.field(WU.state, !1)) || void 0 === FU ? void 0 : FU.context.isDone(uU)) || !1
    }

    function bU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.viewport.to,
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        tU = function(UU, uU) {
          let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var tU;
          let aU = null === (tU = UU.field(WU.state, !1)) || void 0 === tU ? void 0 : tU.context;
          if (!aU) return null;
          let gU = aU.viewport;
          aU.updateViewport({
            from: 0,
            to: uU
          });
          let pU = aU.isDone(uU) || aU.work(FU, uU) ? aU.tree : null;
          return aU.updateViewport(gU), pU
        }(UU.state, uU, FU);
      return tU != LU(UU.state) && UU.dispatch({}), !!tU
    }
    class qU {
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
      read(UU, uU) {
        let FU = this.cursorPos - this.string.length;
        return UU < FU || uU >= this.cursorPos ? this.doc.sliceString(UU, uU) : this.string.slice(UU - FU, uU - FU)
      }
    }
    let CU = null;
    class vU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          tU = arguments.length > 3 ? arguments[3] : void 0,
          aU = arguments.length > 4 ? arguments[4] : void 0,
          gU = arguments.length > 5 ? arguments[5] : void 0,
          pU = arguments.length > 6 ? arguments[6] : void 0,
          nU = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = UU, this.state = uU, this.fragments = FU, this.tree = tU, this.treeLen = aU, this.viewport = gU, this.skipped = pU, this.scheduleOn = nU, this.parse = null, this.tempSkipped = []
      }
      static create(UU, uU, FU) {
        return new vU(UU, uU, [], aU.z.empty, 0, FU, [], null)
      }
      startParse() {
        return this.parser.startParse(new qU(this.state.doc), this.fragments)
      }
      work(UU, uU) {
        return null != uU && uU >= this.state.doc.length && (uU = void 0), this.tree != aU.z.empty && this.isDone(null !== uU && void 0 !== uU ? uU : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var FU;
          if ("number" == typeof UU) {
            let uU = Date.now() + UU;
            UU = () => Date.now() > uU
          }
          for (this.parse || (this.parse = this.startParse()), null != uU && (null == this.parse.stoppedAt || this.parse.stoppedAt > uU) && uU < this.state.doc.length && this.parse.stopAt(uU);;) {
            let tU = this.parse.advance();
            if (tU) {
              if (this.fragments = this.withoutTempSkipped(aU.v.addTree(tU, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (FU = this.parse.stoppedAt) && void 0 !== FU ? FU : this.state.doc.length, this.tree = tU, this.parse = null, !(this.treeLen < (null !== uU && void 0 !== uU ? uU : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (UU()) return !1
          }
        }))
      }
      takeTree() {
        let UU, uU;
        this.parse && (UU = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > UU) && this.parse.stopAt(UU), this.withContext((() => {
          for (; !(uU = this.parse.advance()););
        })), this.treeLen = UU, this.tree = uU, this.fragments = this.withoutTempSkipped(aU.v.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(UU) {
        let uU = CU;
        CU = this;
        try {
          return UU()
        } finally {
          CU = uU
        }
      }
      withoutTempSkipped(UU) {
        for (let uU; uU = this.tempSkipped.pop();) UU = iU(UU, uU.from, uU.to);
        return UU
      }
      changes(UU, uU) {
        let {
          fragments: FU,
          tree: tU,
          treeLen: gU,
          viewport: pU,
          skipped: nU
        } = this;
        if (this.takeTree(), !UU.empty) {
          let uU = [];
          if (UU.iterChangedRanges(((UU, FU, tU, aU) => uU.push({
              fromA: UU,
              toA: FU,
              fromB: tU,
              toB: aU
            }))), FU = aU.v.applyChanges(FU, uU), tU = aU.z.empty, gU = 0, pU = {
              from: UU.mapPos(pU.from, -1),
              to: UU.mapPos(pU.to, 1)
            }, this.skipped.length) {
            nU = [];
            for (let uU of this.skipped) {
              let FU = UU.mapPos(uU.from, 1),
                tU = UU.mapPos(uU.to, -1);
              FU < tU && nU.push({
                from: FU,
                to: tU
              })
            }
          }
        }
        return new vU(this.parser, uU, FU, tU, gU, pU, nU, this.scheduleOn)
      }
      updateViewport(UU) {
        if (this.viewport.from == UU.from && this.viewport.to == UU.to) return !1;
        this.viewport = UU;
        let uU = this.skipped.length;
        for (let FU = 0; FU < this.skipped.length; FU++) {
          let {
            from: uU,
            to: tU
          } = this.skipped[FU];
          uU < UU.to && tU > UU.from && (this.fragments = iU(this.fragments, uU, tU), this.skipped.splice(FU--, 1))
        }
        return !(this.skipped.length >= uU) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(UU, uU) {
        this.skipped.push({
          from: UU,
          to: uU
        })
      }
      static getSkippingParser(UU) {
        return new class extends aU.r {
          createParse(uU, FU, tU) {
            let gU = tU[0].from,
              pU = tU[tU.length - 1].to;
            return {
              parsedPos: gU,
              advance() {
                let uU = CU;
                if (uU) {
                  for (let UU of tU) uU.tempSkipped.push(UU);
                  UU && (uU.scheduleOn = uU.scheduleOn ? Promise.all([uU.scheduleOn, UU]) : UU)
                }
                return this.parsedPos = pU, new aU.z(aU.m.none, [], [], pU - gU)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(UU) {
        UU = Math.min(UU, this.state.doc.length);
        let uU = this.fragments;
        return this.treeLen >= UU && uU.length && 0 == uU[0].from && uU[0].to >= UU
      }
      static get() {
        return CU
      }
    }

    function iU(UU, uU, FU) {
      return aU.v.applyChanges(UU, [{
        fromA: uU,
        toA: FU,
        fromB: uU,
        toB: FU
      }])
    }
    class sU {
      constructor(UU) {
        this.context = UU, this.tree = UU.tree
      }
      apply(UU) {
        if (!UU.docChanged && this.tree == this.context.tree) return this;
        let uU = this.context.changes(UU.changes, UU.state),
          FU = this.context.treeLen == UU.startState.doc.length ? void 0 : Math.max(UU.changes.mapPos(this.context.treeLen), uU.viewport.to);
        return uU.work(20, FU) || uU.takeTree(), new sU(uU)
      }
      static init(UU) {
        let uU = Math.min(3e3, UU.doc.length),
          FU = vU.create(UU.facet(EU).parser, UU, {
            from: 0,
            to: uU
          });
        return FU.work(20, uU) || FU.takeTree(), new sU(FU)
      }
    }
    WU.state = gU.M.define({
      create: sU.init,
      update(UU, uU) {
        for (let FU of uU.effects)
          if (FU.is(WU.setState)) return FU.value;
        return uU.startState.facet(EU) != uU.state.facet(EU) ? sU.init(uU.state) : UU.apply(uU)
      }
    });
    let GU = UU => {
      let uU = setTimeout((() => UU()), 500);
      return () => clearTimeout(uU)
    };
    "undefined" != typeof requestIdleCallback && (GU = UU => {
      let uU = -1,
        FU = setTimeout((() => {
          uU = requestIdleCallback(UU, {
            timeout: 400
          })
        }), 100);
      return () => uU < 0 ? clearTimeout(FU) : cancelIdleCallback(uU)
    });
    const PU = "undefined" != typeof navigator && (null === (tU = navigator.scheduling) || void 0 === tU ? void 0 : tU.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      hU = pU.l.fromClass(class {
        constructor(UU) {
          this.view = UU, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(UU) {
          let uU = this.view.state.field(WU.state).context;
          (uU.updateViewport(UU.view.viewport) || this.view.viewport.to > uU.treeLen) && this.scheduleWork(), (UU.docChanged || UU.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(uU)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: UU
          } = this.view, uU = UU.field(WU.state);
          uU.tree == uU.context.tree && uU.context.isDone(UU.doc.length) || (this.working = GU(this.work))
        }
        work(UU) {
          this.working = null;
          let uU = Date.now();
          if (this.chunkEnd < uU && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = uU + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: FU,
            viewport: {
              to: tU
            }
          } = this.view, aU = FU.field(WU.state);
          if (aU.tree == aU.context.tree && aU.context.isDone(tU + 1e5)) return;
          let gU = Date.now() + Math.min(this.chunkBudget, 100, UU && !PU ? Math.max(25, UU.timeRemaining() - 5) : 1e9),
            pU = aU.context.treeLen < tU && FU.doc.length > tU + 1e3,
            nU = aU.context.work((() => PU && PU() || Date.now() > gU), tU + (pU ? 0 : 1e5));
          this.chunkBudget -= Date.now() - uU, (nU || this.chunkBudget <= 0) && (aU.context.takeTree(), this.view.dispatch({
            effects: WU.setState.of(new sU(aU.context))
          })), this.chunkBudget > 0 && (!nU || pU) && this.scheduleWork(), this.checkAsyncSchedule(aU.context)
        }
        checkAsyncSchedule(UU) {
          UU.scheduleOn && (this.workScheduled++, UU.scheduleOn.then((() => this.scheduleWork())).catch((UU => (0, pU.O)(this.view.state, UU))).then((() => this.workScheduled--)), UU.scheduleOn = null)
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
      EU = gU.q.define({
        combine: UU => UU.length ? UU[0] : null,
        enables: UU => [WU.state, hU, pU.g.contentAttributes.compute([UU], (uU => {
          let FU = uU.facet(UU);
          return FU && FU.name ? {
            "data-language": FU.name
          } : {}
        }))]
      });
    class yU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = UU, this.support = uU, this.extension = [UU, uU]
      }
    }
    const cU = gU.q.define(),
      zU = gU.q.define({
        combine: UU => {
          if (!UU.length) return "  ";
          let uU = UU[0];
          if (!uU || /\S/.test(uU) || Array.from(uU).some((UU => UU != uU[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(UU[0]));
          return uU
        }
      });

    function JU(UU) {
      let uU = UU.facet(zU);
      return 9 == uU.charCodeAt(0) ? UU.tabSize * uU.length : uU.length
    }

    function SU(UU, uU) {
      let FU = "",
        tU = UU.tabSize,
        aU = UU.facet(zU)[0];
      if ("\t" == aU) {
        for (; uU >= tU;) FU += "\t", uU -= tU;
        aU = " "
      }
      for (let gU = 0; gU < uU; gU++) FU += aU;
      return FU
    }

    function ZU(UU, uU) {
      UU instanceof gU.p && (UU = new jU(UU));
      for (let tU of UU.state.facet(cU)) {
        let FU = tU(UU, uU);
        if (void 0 !== FU) return FU
      }
      let FU = LU(UU.state);
      return FU.length >= uU ? function(UU, uU, FU) {
        let tU = uU.resolveStack(FU),
          aU = uU.resolveInner(FU, -1).resolve(FU, 0).enterUnfinishedNodesBefore(FU);
        if (aU != tU.node) {
          let UU = [];
          for (let uU = aU; uU && !(uU.from < tU.node.from || uU.to > tU.node.to || uU.from == tU.node.from && uU.type == tU.node.type); uU = uU.parent) UU.push(uU);
          for (let uU = UU.length - 1; uU >= 0; uU--) tU = {
            node: UU[uU],
            next: tU
          }
        }
        return rU(tU, UU, FU)
      }(UU, FU, uU) : null
    }
    class jU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = UU, this.options = uU, this.unit = JU(UU)
      }
      lineAt(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FU = this.state.doc.lineAt(UU),
          {
            simulateBreak: tU,
            simulateDoubleBreak: aU
          } = this.options;
        return null != tU && tU >= FU.from && tU <= FU.to ? aU && tU == UU ? {
          text: "",
          from: UU
        } : (uU < 0 ? tU < UU : tU <= UU) ? {
          text: FU.text.slice(tU - FU.from),
          from: tU
        } : {
          text: FU.text.slice(0, tU - FU.from),
          from: FU.from
        } : FU
      }
      textAfterPos(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && UU == this.options.simulateBreak) return "";
        let {
          text: FU,
          from: tU
        } = this.lineAt(UU, uU);
        return FU.slice(UU - tU, Math.min(FU.length, UU + 100 - tU))
      }
      column(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: FU,
            from: tU
          } = this.lineAt(UU, uU),
          aU = this.countColumn(FU, UU - tU),
          gU = this.options.overrideIndentation ? this.options.overrideIndentation(tU) : -1;
        return gU > -1 && (aU += gU - this.countColumn(FU, FU.search(/\S|$/))), aU
      }
      countColumn(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.length;
        return (0, gU.Z)(UU, this.state.tabSize, uU)
      }
      lineIndent(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: FU,
            from: tU
          } = this.lineAt(UU, uU),
          aU = this.options.overrideIndentation;
        if (aU) {
          let UU = aU(tU);
          if (UU > -1) return UU
        }
        return this.countColumn(FU, FU.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const QU = new aU.i;

    function rU(UU, uU, FU) {
      for (let tU = UU; tU; tU = tU.next) {
        let UU = IU(tU.node);
        if (UU) return UU(BU.create(uU, FU, tU))
      }
      return 0
    }

    function IU(UU) {
      let uU = UU.type.prop(QU);
      if (uU) return uU;
      let FU, tU = UU.firstChild;
      if (tU && (FU = tU.type.prop(aU.i.closedBy))) {
        let uU = UU.lastChild,
          tU = uU && FU.indexOf(uU.name) > -1;
        return UU => RU(UU, !0, 1, void 0, tU && ! function(UU) {
          return UU.pos == UU.options.simulateBreak && UU.options.simulateDoubleBreak
        }(UU) ? uU.from : void 0)
      }
      return null == UU.parent ? kU : null
    }

    function kU() {
      return 0
    }
    class BU extends jU {
      constructor(UU, uU, FU) {
        super(UU.state, UU.options), this.base = UU, this.pos = uU, this.context = FU
      }
      get node() {
        return this.context.node
      }
      static create(UU, uU, FU) {
        return new BU(UU, uU, FU)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(UU) {
        let uU = this.state.doc.lineAt(UU.from);
        for (;;) {
          let FU = UU.resolve(uU.from);
          for (; FU.parent && FU.parent.from == FU.from;) FU = FU.parent;
          if (MU(FU, UU)) break;
          uU = this.state.doc.lineAt(FU.from)
        }
        return this.lineIndent(uU.from)
      }
      continue () {
        return rU(this.context.next, this.base, this.pos)
      }
    }

    function MU(UU, uU) {
      for (let FU = uU; FU; FU = FU.parent)
        if (UU == FU) return !0;
      return !1
    }

    function XU(UU) {
      let {
        closing: uU,
        align: FU = !0,
        units: tU = 1
      } = UU;
      return UU => RU(UU, FU, tU, uU)
    }

    function RU(UU, uU, FU, tU, aU) {
      let gU = UU.textAfter,
        pU = gU.match(/^\s*/)[0].length,
        nU = tU && gU.slice(pU, pU + tU.length) == tU || aU == UU.pos + pU,
        NU = uU ? function(UU) {
          let uU = UU.node,
            FU = uU.childAfter(uU.from),
            tU = uU.lastChild;
          if (!FU) return null;
          let aU = UU.options.simulateBreak,
            gU = UU.state.doc.lineAt(FU.from),
            pU = null == aU || aU <= gU.from ? gU.to : Math.min(gU.to, aU);
          for (let nU = FU.to;;) {
            let UU = uU.childAfter(nU);
            if (!UU || UU == tU) return null;
            if (!UU.type.isSkipped) {
              if (UU.from >= pU) return null;
              let uU = /^ */.exec(gU.text.slice(FU.to - gU.from))[0].length;
              return {
                from: FU.from,
                to: FU.to + uU
              }
            }
            nU = UU.to
          }
        }(UU) : null;
      return NU ? nU ? UU.column(NU.from) : UU.column(NU.to) : UU.baseIndent + (nU ? 0 : UU.unit * FU)
    }
    const fU = UU => UU.baseIndent;

    function lU() {
      let {
        except: UU,
        units: uU = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return FU => {
        let tU = UU && UU.test(FU.textAfter);
        return FU.baseIndent + (tU ? 0 : uU * FU.unit)
      }
    }
    const OU = 200;

    function TU() {
      return gU.p.transactionFilter.of((UU => {
        if (!UU.docChanged || !UU.isUserEvent("input.type") && !UU.isUserEvent("input.complete")) return UU;
        let uU = UU.startState.languageDataAt("indentOnInput", UU.startState.selection.main.head);
        if (!uU.length) return UU;
        let FU = UU.newDoc,
          {
            head: tU
          } = UU.newSelection.main,
          aU = FU.lineAt(tU);
        if (tU > aU.from + OU) return UU;
        let gU = FU.sliceString(aU.from, tU);
        if (!uU.some((UU => UU.test(gU)))) return UU;
        let {
          state: pU
        } = UU, nU = -1, NU = [];
        for (let {
            head: dU
          }
          of pU.selection.Ie) {
          let UU = pU.doc.lineAt(dU);
          if (UU.from == nU) continue;
          nU = UU.from;
          let uU = ZU(pU, UU.from);
          if (null == uU) continue;
          let FU = /^\s*/.exec(UU.text)[0],
            tU = SU(pU, uU);
          FU != tU && NU.push({
            from: UU.from,
            to: UU.from + FU.length,
            insert: tU
          })
        }
        return NU.length ? [UU, {
          changes: NU,
          sequential: !0
        }] : UU
      }))
    }
    const HU = gU.q.define(),
      mU = new aU.i;

    function wU(UU) {
      let uU = UU.firstChild,
        FU = UU.lastChild;
      return uU && uU.to < FU.from ? {
        from: uU.to,
        to: FU.type.isError ? UU.to : FU.from
      } : null
    }

    function YU(UU) {
      let uU = UU.lastChild;
      return uU && uU.to == UU.to && uU.type.isError
    }

    function VU(UU, uU, FU) {
      for (let tU of UU.facet(HU)) {
        let aU = tU(UU, uU, FU);
        if (aU) return aU
      }
      return function(UU, uU, FU) {
        let tU = LU(UU);
        if (tU.length < FU) return null;
        let aU = null;
        for (let gU = tU.resolveStack(FU, 1); gU; gU = gU.next) {
          let pU = gU.node;
          if (pU.to <= FU || pU.from > FU) continue;
          if (aU && pU.from < uU) break;
          let nU = pU.type.prop(mU);
          if (nU && (pU.to < tU.length - 50 || tU.length == UU.doc.length || !YU(pU))) {
            let tU = nU(pU, UU);
            tU && tU.from <= FU && tU.from >= uU && tU.to > FU && (aU = tU)
          }
        }
        return aU
      }(UU, uU, FU)
    }

    function DU(UU, uU) {
      let FU = uU.mapPos(UU.from, 1),
        tU = uU.mapPos(UU.to, -1);
      return FU >= tU ? void 0 : {
        from: FU,
        to: tU
      }
    }
    const Uu = gU.J.define({
        map: DU
      }),
      uu = gU.J.define({
        map: DU
      });

    function Fu(UU) {
      let uU = [];
      for (let {
          head: FU
        }
        of UU.state.selection.Ie) uU.some((UU => UU.from <= FU && UU.to >= FU)) || uU.push(UU.lineBlockAt(FU));
      return uU
    }
    const tu = gU.M.define({
      create: () => pU.e.none,
      update(UU, uU) {
        uU.isUserEvent("delete") && uU.changes.iterChangedRanges(((uU, FU) => UU = au(UU, uU, FU))), UU = UU.map(uU.changes);
        for (let FU of uU.effects)
          if (FU.is(Uu) && !pu(UU, FU.value.from, FU.value.to)) {
            let {
              preparePlaceholder: tU
            } = uU.state.facet(ou), aU = tU ? pU.e.replace({
              widget: new Lu(tU(uU.state, FU.value))
            }) : xu;
            UU = UU.update({
              add: [aU.range(FU.value.from, FU.value.to)]
            })
          } else FU.is(uu) && (UU = UU.update({
            filter: (UU, uU) => FU.value.from != UU || FU.value.to != uU,
            filterFrom: FU.value.from,
            filterTo: FU.value.to
          }));
        return uU.selection && (UU = au(UU, uU.selection.main.head)), UU
      },
      provide: UU => pU.g.WF.from(UU),
      toJSON(UU, uU) {
        let FU = [];
        return UU.between(0, uU.doc.length, ((UU, uU) => {
          FU.push(UU, uU)
        })), FU
      },
      fromJSON(UU) {
        if (!Array.isArray(UU) || UU.length % 2) throw new RangeError("Invalid JSON for fold state");
        let uU = [];
        for (let FU = 0; FU < UU.length;) {
          let tU = UU[FU++],
            aU = UU[FU++];
          if ("number" != typeof tU || "number" != typeof aU) throw new RangeError("Invalid JSON for fold state");
          uU.push(xu.range(tU, aU))
        }
        return pU.e.set(uU, !0)
      }
    });

    function au(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uU,
        tU = !1;
      return UU.between(uU, FU, ((UU, aU) => {
        UU < FU && aU > uU && (tU = !0)
      })), tU ? UU.update({
        filterFrom: uU,
        filterTo: FU,
        filter: (UU, tU) => UU >= FU || tU <= uU
      }) : UU
    }

    function gu(UU, uU, FU) {
      var tU;
      let aU = null;
      return null === (tU = UU.field(tu, !1)) || void 0 === tU || tU.between(uU, FU, ((UU, uU) => {
        (!aU || aU.from > UU) && (aU = {
          from: UU,
          to: uU
        })
      })), aU
    }

    function pu(UU, uU, FU) {
      let tU = !1;
      return UU.between(uU, uU, ((UU, aU) => {
        UU == uU && aU == FU && (tU = !0)
      })), tU
    }

    function nu(UU, uU) {
      return UU.field(tu, !1) ? uU : uU.concat(gU.J.appendConfig.of(Wu()))
    }

    function Nu(UU, uU) {
      let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        tU = UU.state.doc.lineAt(uU.from).number,
        aU = UU.state.doc.lineAt(uU.to).number;
      return pU.g.announce.of(`${UU.state.phrase(FU?"Folded lines":"Unfolded lines")} ${tU} ${UU.state.phrase("to")} ${aU}.`)
    }
    const du = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: UU => {
          for (let uU of Fu(UU)) {
            let FU = VU(UU.state, uU.from, uU.to);
            if (FU) return UU.dispatch({
              effects: nu(UU.state, [Uu.of(FU), Nu(UU, FU)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: UU => {
          if (!UU.state.field(tu, !1)) return !1;
          let uU = [];
          for (let FU of Fu(UU)) {
            let tU = gu(UU.state, FU.from, FU.to);
            tU && uU.push(uu.of(tU), Nu(UU, tU, !1))
          }
          return uU.length && UU.dispatch({
            effects: uU
          }), uU.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: UU => {
          let {
            state: uU
          } = UU, FU = [];
          for (let tU = 0; tU < uU.doc.length;) {
            let aU = UU.lineBlockAt(tU),
              gU = VU(uU, aU.from, aU.to);
            gU && FU.push(Uu.of(gU)), tU = (gU ? UU.lineBlockAt(gU.to) : aU).to + 1
          }
          return FU.length && UU.dispatch({
            effects: nu(UU.state, FU)
          }), !!FU.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: UU => {
          let uU = UU.state.field(tu, !1);
          if (!uU || !uU.size) return !1;
          let FU = [];
          return uU.between(0, UU.state.doc.length, ((UU, uU) => {
            FU.push(uu.of({
              from: UU,
              to: uU
            }))
          })), UU.dispatch({
            effects: FU
          }), !0
        }
      }],
      Au = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      ou = gU.q.define({
        combine: UU => (0, gU.Y)(UU, Au)
      });

    function Wu(UU) {
      let uU = [tu, Cu];
      return UU && uU.push(ou.of(UU)), uU
    }

    function Ku(UU, uU) {
      let {
        state: FU
      } = UU, tU = FU.facet(ou), aU = uU => {
        let FU = UU.lineBlockAt(UU.posAtDOM(uU.target)),
          tU = gu(UU.state, FU.from, FU.to);
        tU && UU.dispatch({
          effects: uu.of(tU)
        }), uU.preventDefault()
      };
      if (tU.placeholderDOM) return tU.placeholderDOM(UU, aU, uU);
      let gU = document.createElement("span");
      return gU.textContent = tU.placeholderText, gU.setAttribute("aria-label", FU.phrase("folded code")), gU.title = FU.phrase("unfold"), gU.className = "cm-foldPlaceholder", gU.onclick = aU, gU
    }
    const xu = pU.e.replace({
      widget: new class extends pU.p {
        toDOM(UU) {
          return Ku(UU, null)
        }
      }
    });
    class Lu extends pU.p {
      constructor(UU) {
        super(), this.value = UU
      }
      eq(UU) {
        return this.value == UU.value
      }
      toDOM(UU) {
        return Ku(UU, this.value)
      }
    }
    const eu = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class bu extends pU.k {
      constructor(UU, uU) {
        super(), this.config = UU, this.open = uU
      }
      eq(UU) {
        return this.config == UU.config && this.open == UU.open
      }
      toDOM(UU) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let uU = document.createElement("span");
        return uU.textContent = this.open ? this.config.openText : this.config.closedText, uU.title = UU.state.phrase(this.open ? "Fold line" : "Unfold line"), uU
      }
    }

    function qu() {
      let UU = {
          ...eu,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        uU = new bu(UU, !0),
        FU = new bu(UU, !1),
        tU = pU.l.fromClass(class {
          constructor(UU) {
            this.from = UU.viewport.from, this.markers = this.buildMarkers(UU)
          }
          update(uU) {
            (uU.docChanged || uU.viewportChanged || uU.startState.facet(EU) != uU.state.facet(EU) || uU.startState.field(tu, !1) != uU.state.field(tu, !1) || LU(uU.startState) != LU(uU.state) || UU.foldingChanged(uU)) && (this.markers = this.buildMarkers(uU.view))
          }
          buildMarkers(UU) {
            let tU = new gU.B;
            for (let aU of UU.viewportLineBlocks) {
              let gU = gu(UU.state, aU.from, aU.to) ? FU : VU(UU.state, aU.from, aU.to) ? uU : null;
              gU && tU.add(aU.from, aU.from, gU)
            }
            return tU.finish()
          }
        }),
        {
          domEventHandlers: aU
        } = UU;
      return [tU, (0, pU.C)({
        class: "cm-foldGutter",
        markers(UU) {
          var uU;
          return (null === (uU = UU.plugin(tU)) || void 0 === uU ? void 0 : uU.markers) || gU.E.empty
        },
        initialSpacer: () => new bu(UU, !1),
        domEventHandlers: {
          ...aU,
          click: (UU, uU, FU) => {
            if (aU.click && aU.click(UU, uU, FU)) return !0;
            let tU = gu(UU.state, uU.from, uU.to);
            if (tU) return UU.dispatch({
              effects: uu.of(tU)
            }), !0;
            let gU = VU(UU.state, uU.from, uU.to);
            return !!gU && (UU.dispatch({
              effects: Uu.of(gU)
            }), !0)
          }
        }
      }), Wu()]
    }
    const Cu = pU.g.baseTheme({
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
    class vu {
      constructor(UU, uU) {
        let FU;

        function tU(UU) {
          let uU = NU.d.newName();
          return (FU || (FU = Object.create(null)))["." + uU] = UU, uU
        }
        this.specs = UU;
        const aU = "string" == typeof uU.all ? uU.all : uU.all ? tU(uU.all) : void 0,
          gU = uU.scope;
        this.scope = gU instanceof WU ? UU => UU.prop(dU) == gU.data : gU ? UU => UU == gU : void 0, this.style = (0, nU.h)(UU.map((UU => ({
          tag: UU.tag,
          class: UU.class || tU(Object.assign({}, UU, {
            tag: null
          }))
        }))), {
          all: aU
        }).style, this.module = FU ? new NU.d(FU) : null, this.themeType = uU.themeType
      }
      static define(UU, uU) {
        return new vu(UU, uU || {})
      }
    }
    const iu = gU.q.define(),
      su = gU.q.define({
        combine: UU => UU.length ? [UU[0]] : null
      });

    function Gu(UU) {
      let uU = UU.facet(iu);
      return uU.length ? uU : UU.facet(su)
    }

    function Pu(UU, uU) {
      let FU, tU = [Eu];
      return UU instanceof vu && (UU.module && tU.push(pU.g.styleModule.of(UU.module)), FU = UU.themeType), (null === uU || void 0 === uU ? void 0 : uU.fallback) ? tU.push(su.of(UU)) : FU ? tU.push(iu.computeN([pU.g.darkTheme], (uU => uU.facet(pU.g.darkTheme) == ("dark" == FU) ? [UU] : []))) : tU.push(iu.of(UU)), tU
    }
    class hu {
      constructor(UU) {
        this.markCache = Object.create(null), this.tree = LU(UU.state), this.WF = this.buildDeco(UU, Gu(UU.state)), this.decoratedTo = UU.viewport.to
      }
      update(UU) {
        let uU = LU(UU.state),
          FU = Gu(UU.state),
          tU = FU != Gu(UU.startState),
          {
            viewport: aU
          } = UU.view,
          gU = UU.changes.mapPos(this.decoratedTo, 1);
        uU.length < aU.to && !tU && uU.type == this.tree.type && gU >= aU.to ? (this.WF = this.WF.map(UU.changes), this.decoratedTo = gU) : (uU != this.tree || UU.viewportChanged || tU) && (this.tree = uU, this.WF = this.buildDeco(UU.view, FU), this.decoratedTo = aU.to)
      }
      buildDeco(UU, uU) {
        if (!uU || !this.tree.length) return pU.e.none;
        let FU = new gU.B;
        for (let {
            from: tU,
            to: aU
          }
          of UU.QFU)(0, nU.d)(this.tree, uU, ((UU, uU, tU) => {
          FU.add(UU, uU, this.markCache[tU] || (this.markCache[tU] = pU.e.mark({
            class: tU
          })))
        }), tU, aU);
        return FU.finish()
      }
    }
    const Eu = gU.x.high(pU.l.fromClass(hu, {
        WF: UU => UU.WF
      })),
      yu = vu.define([{
        tag: nU.i.meta,
        color: "#404740"
      }, {
        tag: nU.i.link,
        textDecoration: "underline"
      }, {
        tag: nU.i.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: nU.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: nU.i.strong,
        fontWeight: "bold"
      }, {
        tag: nU.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: nU.i.keyword,
        color: "#708"
      }, {
        tag: [nU.i.atom, nU.i.bool, nU.i.url, nU.i.contentSeparator, nU.i.labelName],
        color: "#219"
      }, {
        tag: [nU.i.literal, nU.i.inserted],
        color: "#164"
      }, {
        tag: [nU.i.string, nU.i.deleted],
        color: "#a11"
      }, {
        tag: [nU.i.regexp, nU.i.escape, nU.i.special(nU.i.string)],
        color: "#e40"
      }, {
        tag: nU.i.definition(nU.i.variableName),
        color: "#00f"
      }, {
        tag: nU.i.local(nU.i.variableName),
        color: "#30a"
      }, {
        tag: [nU.i.typeName, nU.i.namespace],
        color: "#085"
      }, {
        tag: nU.i.className,
        color: "#167"
      }, {
        tag: [nU.i.special(nU.i.variableName), nU.i.macroName],
        color: "#256"
      }, {
        tag: nU.i.definition(nU.i.propertyName),
        color: "#00c"
      }, {
        tag: nU.i.comment,
        color: "#940"
      }, {
        tag: nU.i.invalid,
        color: "#f00"
      }]),
      cu = pU.g.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      zu = 1e4,
      Ju = "()[]{}",
      Su = gU.q.define({
        combine: UU => (0, gU.Y)(UU, {
          afterCursor: !0,
          brackets: Ju,
          maxScanDistance: zu,
          renderMatch: Qu
        })
      }),
      Zu = pU.e.mark({
        class: "cm-matchingBracket"
      }),
      ju = pU.e.mark({
        class: "cm-nonmatchingBracket"
      });

    function Qu(UU) {
      let uU = [],
        FU = UU.matched ? Zu : ju;
      return uU.push(FU.range(UU.start.from, UU.start.to)), UU.end && uU.push(FU.range(UU.end.from, UU.end.to)), uU
    }

    function ru(UU) {
      let uU = [],
        FU = UU.facet(Su);
      for (let tU of UU.selection.Ie) {
        if (!tU.empty) continue;
        let aU = Ru(UU, tU.head, -1, FU) || tU.head > 0 && Ru(UU, tU.head - 1, 1, FU) || FU.afterCursor && (Ru(UU, tU.head, 1, FU) || tU.head < UU.doc.length && Ru(UU, tU.head + 1, -1, FU));
        aU && (uU = uU.concat(FU.renderMatch(aU, UU)))
      }
      return pU.e.set(uU, !0)
    }
    const Iu = [pU.l.fromClass(class {
      constructor(UU) {
        this.paused = !1, this.WF = ru(UU.state)
      }
      update(UU) {
        (UU.docChanged || UU.selectionSet || this.paused) && (UU.view.composing ? (this.WF = this.WF.map(UU.changes), this.paused = !0) : (this.WF = ru(UU.state), this.paused = !1))
      }
    }, {
      WF: UU => UU.WF
    }), cu];

    function ku() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Su.of(UU), Iu]
    }
    const Bu = new aU.i;

    function Mu(UU, uU, FU) {
      let tU = UU.prop(uU < 0 ? aU.i.openedBy : aU.i.closedBy);
      if (tU) return tU;
      if (1 == UU.name.length) {
        let tU = FU.indexOf(UU.name);
        if (tU > -1 && tU % 2 == (uU < 0 ? 1 : 0)) return [FU[tU + uU]]
      }
      return null
    }

    function Xu(UU) {
      let uU = UU.type.prop(Bu);
      return uU ? uU(UU.node) : UU
    }

    function Ru(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        aU = tU.maxScanDistance || zu,
        gU = tU.brackets || Ju,
        pU = LU(UU),
        nU = pU.resolveInner(uU, FU);
      for (let NU = nU; NU; NU = NU.parent) {
        let tU = Mu(NU.type, FU, gU);
        if (tU && NU.from < NU.to) {
          let aU = Xu(NU);
          if (aU && (FU > 0 ? uU >= aU.from && uU < aU.to : uU > aU.from && uU <= aU.to)) return fu(UU, uU, FU, NU, aU, tU, gU)
        }
      }
      return function(UU, uU, FU, tU, aU, gU, pU) {
        if (FU < 0 ? !uU : uU == UU.doc.length) return null;
        let nU = FU < 0 ? UU.sliceDoc(uU - 1, uU) : UU.sliceDoc(uU, uU + 1),
          NU = pU.indexOf(nU);
        if (NU < 0 || NU % 2 == 0 != FU > 0) return null;
        let dU = {
            from: FU < 0 ? uU - 1 : uU,
            to: FU > 0 ? uU + 1 : uU
          },
          AU = UU.doc.iterRange(uU, FU > 0 ? UU.doc.length : 0),
          oU = 0;
        for (let WU = 0; !AU.next().done && WU <= gU;) {
          let UU = AU.value;
          FU < 0 && (WU += UU.length);
          let gU = uU + WU * FU;
          for (let uU = FU > 0 ? 0 : UU.length - 1, nU = FU > 0 ? UU.length : -1; uU != nU; uU += FU) {
            let nU = pU.indexOf(UU[uU]);
            if (!(nU < 0 || tU.resolveInner(gU + uU, 1).type != aU))
              if (nU % 2 == 0 == FU > 0) oU++;
              else {
                if (1 == oU) return {
                  start: dU,
                  end: {
                    from: gU + uU,
                    to: gU + uU + 1
                  },
                  matched: nU >> 1 == NU >> 1
                };
                oU--
              }
          }
          FU > 0 && (WU += UU.length)
        }
        return AU.done ? {
          start: dU,
          matched: !1
        } : null
      }(UU, uU, FU, pU, nU.type, aU, gU)
    }

    function fu(UU, uU, FU, tU, aU, gU, pU) {
      let nU = tU.parent,
        NU = {
          from: aU.from,
          to: aU.to
        },
        dU = 0,
        AU = null === nU || void 0 === nU ? void 0 : nU.cursor();
      if (AU && (FU < 0 ? AU.childBefore(tU.from) : AU.childAfter(tU.to)))
        do {
          if (FU < 0 ? AU.to <= tU.from : AU.from >= tU.to) {
            if (0 == dU && gU.indexOf(AU.type.name) > -1 && AU.from < AU.to) {
              let UU = Xu(AU);
              return {
                start: NU,
                end: UU ? {
                  from: UU.from,
                  to: UU.to
                } : void 0,
                matched: !0
              }
            }
            if (Mu(AU.type, FU, pU)) dU++;
            else if (Mu(AU.type, -FU, pU)) {
              if (0 == dU) {
                let UU = Xu(AU);
                return {
                  start: NU,
                  end: UU && UU.from < UU.to ? {
                    from: UU.from,
                    to: UU.to
                  } : void 0,
                  matched: !1
                }
              }
              dU--
            }
          }
        } while (FU < 0 ? AU.prevSibling() : AU.nextSibling());
      return {
        start: NU,
        matched: !1
      }
    }
    const lu = Object.create(null),
      Ou = [aU.m.none],
      Tu = [],
      Hu = Object.create(null),
      mu = Object.create(null);
    for (let [Vu, Du] of [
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
      ]) mu[Vu] = Yu(lu, Du);

    function wu(UU, uU) {
      Tu.indexOf(UU) > -1 || (Tu.push(UU), console.warn(uU))
    }

    function Yu(UU, uU) {
      let FU = [];
      for (let aU of uU.split(" ")) {
        let uU = [];
        for (let FU of aU.split(".")) {
          let tU = UU[FU] || nU.i[FU];
          tU ? "function" == typeof tU ? uU.length ? uU = uU.map(tU) : wu(FU, `Modifier ${FU} used at start of tag`) : uU.length ? wu(FU, `Tag ${FU} used as modifier`) : uU = Array.isArray(tU) ? tU : [tU] : wu(FU, `Unknown highlighting tag ${FU}`)
        }
        for (let UU of uU) FU.push(UU)
      }
      if (!FU.length) return 0;
      let tU = uU.replace(/ /g, "_"),
        gU = tU + " " + FU.map((UU => UU.id)),
        pU = Hu[gU];
      if (pU) return pU.id;
      let NU = Hu[gU] = aU.m.define({
        id: Ou.length,
        name: tU,
        props: [(0, nU.e)({
          [tU]: FU
        })]
      });
      return Ou.push(NU), NU.id
    }
    pU.f.RTL, pU.f.LTR
  },
  56304: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => CU,
      f: () => GU
    });
    var tU = FU(56250),
      aU = FU(56245),
      gU = FU(56267);
    class pU {
      constructor(UU, uU, FU) {
        this.from = UU, this.to = uU, this.diagnostic = FU
      }
    }
    class nU {
      constructor(UU, uU, FU) {
        this.diagnostics = UU, this.panel = uU, this.selected = FU
      }
      static init(UU, uU, FU) {
        let gU = FU.facet(iU).markerFilter;
        gU && (UU = gU(UU, FU));
        let pU = UU.slice().sort(((UU, uU) => UU.from - uU.from || UU.to - uU.to)),
          dU = new aU.B,
          AU = [],
          oU = 0,
          WU = FU.doc.iter(),
          KU = 0,
          xU = FU.doc.length;
        for (let aU = 0;;) {
          let UU, uU, FU = aU == pU.length ? null : pU[aU];
          if (!FU && !AU.length) break;
          if (AU.length) UU = oU, uU = AU.reduce(((UU, uU) => Math.min(UU, uU.to)), FU && FU.from > UU ? FU.from : 1e8);
          else {
            if (UU = FU.from, UU > xU) break;
            uU = FU.to, AU.push(FU), aU++
          }
          for (; aU < pU.length;) {
            let FU = pU[aU];
            if (FU.from != UU || !(FU.to > FU.from || FU.to == UU)) {
              uU = Math.min(FU.from, uU);
              break
            }
            AU.push(FU), aU++, uU = Math.min(FU.to, uU)
          }
          uU = Math.min(uU, xU);
          let gU = !1;
          if (AU.some((FU => FU.from == UU && (FU.to == uU || uU == xU))) && (gU = UU == uU, !gU && uU - UU < 10)) {
            let FU = UU - (KU + WU.value.length);
            FU > 0 && (WU.next(FU), KU = UU);
            for (let tU = UU;;) {
              if (tU >= uU) {
                gU = !0;
                break
              }
              if (!WU.lineBreak && KU + WU.value.length > tU) break;
              tU = KU + WU.value.length, KU += WU.value.length, WU.next()
            }
          }
          let nU = jU(AU);
          if (gU) dU.add(UU, UU, tU.e.widget({
            widget: new EU(nU),
            diagnostics: AU.slice()
          }));
          else {
            let FU = AU.reduce(((UU, uU) => uU.markClass ? UU + " " + uU.markClass : UU), "");
            dU.add(UU, uU, tU.e.mark({
              class: "cm-lintRange cm-lintRange-" + nU + FU,
              diagnostics: AU.slice(),
              inclusiveEnd: AU.some((UU => UU.to > uU))
            }))
          }
          if (oU = uU, oU == xU) break;
          for (let tU = 0; tU < AU.length; tU++) AU[tU].to <= oU && AU.splice(tU--, 1)
        }
        let LU = dU.finish();
        return new nU(LU, uU, NU(LU))
      }
    }

    function NU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tU = null;
      return UU.between(FU, 1e9, ((UU, FU, aU) => {
        let {
          spec: gU
        } = aU;
        if (!(uU && gU.diagnostics.indexOf(uU) < 0))
          if (tU) {
            if (gU.diagnostics.indexOf(tU.diagnostic) < 0) return !1;
            tU = new pU(tU.from, FU, tU.diagnostic)
          } else tU = new pU(UU, FU, uU || gU.diagnostics[0])
      })), tU
    }

    function dU(UU, uU) {
      let FU = uU.pos,
        tU = uU.end || FU,
        aU = UU.state.facet(iU).hideOn(UU, FU, tU);
      if (null != aU) return aU;
      let gU = UU.startState.doc.lineAt(uU.pos);
      return !(!UU.effects.some((UU => UU.is(oU))) && !UU.changes.touchesRange(gU.from, Math.max(gU.to, tU)))
    }

    function AU(UU, uU) {
      return UU.field(xU, !1) ? uU : uU.concat(aU.J.appendConfig.of(QU))
    }
    const oU = aU.J.define(),
      WU = aU.J.define(),
      KU = aU.J.define(),
      xU = aU.M.define({
        create: () => new nU(tU.e.none, null, null),
        update(UU, uU) {
          if (uU.docChanged && UU.diagnostics.size) {
            let FU = UU.diagnostics.map(uU.changes),
              tU = null,
              aU = UU.panel;
            if (UU.selected) {
              let aU = uU.changes.mapPos(UU.selected.from, 1);
              tU = NU(FU, UU.selected.diagnostic, aU) || NU(FU, null, aU)
            }!FU.size && aU && uU.state.facet(iU).autoPanel && (aU = null), UU = new nU(FU, aU, tU)
          }
          for (let FU of uU.effects)
            if (FU.is(oU)) {
              let tU = uU.state.facet(iU).autoPanel ? FU.value.length ? cU.open : null : UU.panel;
              UU = nU.init(FU.value, tU, uU.state)
            } else FU.is(WU) ? UU = new nU(UU.diagnostics, FU.value ? cU.open : null, UU.selected) : FU.is(KU) && (UU = new nU(UU.diagnostics, UU.panel, FU.value));
          return UU
        },
        provide: UU => [tU.cb.from(UU, (UU => UU.panel)), tU.g.WF.from(UU, (UU => UU.diagnostics))]
      });
    const LU = tU.e.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function eU(UU, uU, FU) {
      let tU, {
          diagnostics: aU
        } = UU.state.field(xU),
        gU = -1,
        pU = -1;
      aU.between(uU - (FU < 0 ? 1 : 0), uU + (FU > 0 ? 1 : 0), ((UU, aU, nU) => {
        let {
          spec: NU
        } = nU;
        if (uU >= UU && uU <= aU && (UU == aU || (uU > UU || FU > 0) && (uU < aU || FU < 0))) return tU = NU.diagnostics, gU = UU, pU = aU, !1
      }));
      let nU = UU.state.facet(iU).tooltipFilter;
      return tU && nU && (tU = nU(tU, UU.state)), tU ? {
        pos: gU,
        end: pU,
        above: UU.state.doc.lineAt(gU).to < pU,
        create: () => ({
          dom: bU(UU, tU)
        })
      } : null
    }

    function bU(UU, uU) {
      return (0, gU.c)("ul", {
        class: "cm-tooltip-lint"
      }, uU.map((uU => hU(UU, uU, !1))))
    }
    const qU = UU => {
        let uU = UU.state.field(xU, !1);
        return !(!uU || !uU.panel) && (UU.dispatch({
          effects: WU.of(!1)
        }), !0)
      },
      CU = [{
        key: "Mod-Shift-m",
        run: UU => {
          let uU = UU.state.field(xU, !1);
          uU && uU.panel || UU.dispatch({
            effects: AU(UU.state, [WU.of(!0)])
          });
          let FU = (0, tU.x)(UU, cU.open);
          return FU && FU.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: UU => {
          let uU = UU.state.field(xU, !1);
          if (!uU) return !1;
          let FU = UU.state.selection.main,
            tU = NU(uU.diagnostics, null, FU.to + 1);
          return !(!tU && (tU = NU(uU.diagnostics, null, 0), !tU || tU.from == FU.from && tU.to == FU.to)) && (UU.dispatch({
            selection: {
              anchor: tU.from,
              head: tU.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      vU = tU.l.fromClass(class {
        constructor(UU) {
          this.view = UU, this.timeout = -1, this.set = !0;
          let {
            delay: uU
          } = UU.state.facet(iU);
          this.lintTime = Date.now() + uU, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, uU)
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
              sources: uU
            } = UU.facet(iU);
            uU.length && function(UU, uU, FU) {
              let tU = [],
                aU = -1;
              for (let gU of UU) gU.then((FU => {
                tU.push(FU), clearTimeout(aU), tU.length == UU.length ? uU(tU) : aU = setTimeout((() => uU(tU)), 200)
              }), FU)
            }(uU.map((UU => Promise.resolve(UU(this.view)))), (uU => {
              this.view.state.doc == UU.doc && this.view.dispatch(function(UU, uU) {
                return {
                  effects: AU(UU, [oU.of(uU)])
                }
              }(this.view.state, uU.reduce(((UU, uU) => UU.concat(uU)))))
            }), (UU => {
              (0, tU.O)(this.view.state, UU)
            }))
          }
        }
        update(UU) {
          let uU = UU.state.facet(iU);
          (UU.docChanged || uU != UU.startState.facet(iU) || uU.needsRefresh && uU.needsRefresh(UU)) && (this.lintTime = Date.now() + uU.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, uU.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const iU = aU.q.define({
      combine: UU => ({
        sources: UU.map((UU => UU.source)).filter((UU => null != UU)),
        ...(0, aU.Y)(UU.map((UU => UU.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: sU,
          tooltipFilter: sU,
          needsRefresh: (UU, uU) => UU ? uU ? FU => UU(FU) || uU(FU) : UU : uU,
          hideOn: (UU, uU) => UU ? uU ? (FU, tU, aU) => UU(FU, tU, aU) || uU(FU, tU, aU) : UU : uU,
          autoPanel: (UU, uU) => UU || uU
        })
      })
    });

    function sU(UU, uU) {
      return UU ? uU ? (FU, tU) => uU(UU(FU, tU), tU) : UU : uU
    }

    function GU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [iU.of({
        source: UU,
        config: uU
      }), vU, QU]
    }

    function PU(UU) {
      let uU = [];
      if (UU) UU: for (let {
          name: FU
        }
        of UU) {
        for (let UU = 0; UU < FU.length; UU++) {
          let tU = FU[UU];
          if (/[a-zA-Z]/.test(tU) && !uU.some((UU => UU.toLowerCase() == tU.toLowerCase()))) {
            uU.push(tU);
            continue UU
          }
        }
        uU.push("")
      }
      return uU
    }

    function hU(UU, uU, FU) {
      var tU;
      let aU = FU ? PU(uU.actions) : [];
      return (0, gU.c)("li", {
        class: "cm-diagnostic cm-diagnostic-" + uU.severity
      }, (0, gU.c)("span", {
        class: "cm-diagnosticText"
      }, uU.renderMessage ? uU.renderMessage(UU) : uU.message), null === (tU = uU.actions) || void 0 === tU ? void 0 : tU.map(((FU, tU) => {
        let pU = !1,
          nU = tU => {
            if (tU.preventDefault(), pU) return;
            pU = !0;
            let aU = NU(UU.state.field(xU).diagnostics, uU);
            aU && FU.apply(UU, aU.from, aU.to)
          },
          {
            name: dU
          } = FU,
          AU = aU[tU] ? dU.indexOf(aU[tU]) : -1,
          oU = AU < 0 ? dU : [dU.slice(0, AU), (0, gU.c)("u", dU.slice(AU, AU + 1)), dU.slice(AU + 1)],
          WU = FU.markClass ? " " + FU.markClass : "";
        return (0, gU.c)("button", {
          type: "button",
          class: "cm-diagnosticAction" + WU,
          onclick: nU,
          onmousedown: nU,
          "aria-label": ` Action: ${dU}${AU<0?"":` (access key "${aU[tU]})"`}.`
        }, oU)
      })), uU.source && (0, gU.c)("div", {
        class: "cm-diagnosticSource"
      }, uU.source))
    }
    class EU extends tU.p {
      constructor(UU) {
        super(), this.sev = UU
      }
      eq(UU) {
        return UU.sev == this.sev
      }
      toDOM() {
        return (0, gU.c)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class yU {
      constructor(UU, uU) {
        this.diagnostic = uU, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = hU(UU, uU, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class cU {
      constructor(UU) {
        this.view = UU, this.items = [];
        this.list = (0, gU.c)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: uU => {
            if (!(uU.ctrlKey || uU.altKey || uU.metaKey)) {
              if (27 == uU.keyCode) qU(this.view), this.view.focus();
              else if (38 == uU.keyCode || 33 == uU.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == uU.keyCode || 34 == uU.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == uU.keyCode) this.moveSelection(0);
              else if (35 == uU.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == uU.keyCode) this.view.focus();
              else {
                if (!(uU.keyCode >= 65 && uU.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: FU
                  } = this.items[this.selectedIndex], tU = PU(FU.actions);
                  for (let aU = 0; aU < tU.length; aU++)
                    if (tU[aU].toUpperCase().charCodeAt(0) == uU.keyCode) {
                      let uU = NU(this.view.state.field(xU).diagnostics, FU);
                      uU && FU.actions[aU].apply(UU, uU.from, uU.to)
                    }
                }
              }
              uU.preventDefault()
            }
          },
          onclick: UU => {
            for (let uU = 0; uU < this.items.length; uU++) this.items[uU].dom.contains(UU.target) && this.moveSelection(uU)
          }
        }), this.dom = (0, gU.c)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, gU.c)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => qU(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let UU = this.view.state.field(xU).selected;
        if (!UU) return -1;
        for (let uU = 0; uU < this.items.length; uU++)
          if (this.items[uU].diagnostic == UU.diagnostic) return uU;
        return -1
      }
      update() {
        let {
          diagnostics: UU,
          selected: uU
        } = this.view.state.field(xU), FU = 0, tU = !1, aU = null, gU = new Set;
        for (UU.between(0, this.view.state.doc.length, ((UU, pU, nU) => {
            let {
              spec: NU
            } = nU;
            for (let dU of NU.diagnostics) {
              if (gU.has(dU)) continue;
              gU.add(dU);
              let UU, pU = -1;
              for (let uU = FU; uU < this.items.length; uU++)
                if (this.items[uU].diagnostic == dU) {
                  pU = uU;
                  break
                } pU < 0 ? (UU = new yU(this.view, dU), this.items.splice(FU, 0, UU), tU = !0) : (UU = this.items[pU], pU > FU && (this.items.splice(FU, pU - FU), tU = !0)), uU && UU.diagnostic == uU.diagnostic ? UU.dom.hasAttribute("aria-selected") || (UU.dom.setAttribute("aria-selected", "true"), aU = UU) : UU.dom.hasAttribute("aria-selected") && UU.dom.removeAttribute("aria-selected"), FU++
            }
          })); FU < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) tU = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new yU(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), tU = !0), aU ? (this.list.setAttribute("aria-activedescendant", aU.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: aU.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: UU => {
            let {
              sel: uU,
              panel: FU
            } = UU, tU = FU.height / this.list.offsetHeight;
            uU.top < FU.top ? this.list.scrollTop -= (FU.top - uU.top) / tU : uU.bottom > FU.bottom && (this.list.scrollTop += (uU.bottom - FU.bottom) / tU)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), tU && this.sync()
      }
      sync() {
        let UU = this.list.firstChild;

        function uU() {
          let uU = UU;
          UU = uU.nextSibling, uU.remove()
        }
        for (let FU of this.items)
          if (FU.dom.parentNode == this.list) {
            for (; UU != FU.dom;) uU();
            UU = FU.dom.nextSibling
          } else this.list.insertBefore(FU.dom, UU);
        for (; UU;) uU()
      }
      moveSelection(UU) {
        if (this.selectedIndex < 0) return;
        let uU = NU(this.view.state.field(xU).diagnostics, this.items[UU].diagnostic);
        uU && this.view.dispatch({
          selection: {
            anchor: uU.from,
            head: uU.to
          },
          scrollIntoView: !0,
          effects: KU.of(uU)
        })
      }
      static open(UU) {
        return new cU(UU)
      }
    }

    function zU(UU) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(UU)}</svg>')`
    }

    function JU(UU) {
      return zU(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${UU}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const SU = tU.g.baseTheme({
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
        backgroundImage: JU("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: JU("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: JU("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: JU("#66d")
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

    function ZU(UU) {
      return "error" == UU ? 4 : "warning" == UU ? 3 : "info" == UU ? 2 : 1
    }

    function jU(UU) {
      let uU = "hint",
        FU = 1;
      for (let tU of UU) {
        let UU = ZU(tU.severity);
        UU > FU && (FU = UU, uU = tU.severity)
      }
      return uU
    }
    tU.k;
    const QU = [xU, tU.g.WF.compute([xU], (UU => {
      let {
        selected: uU,
        panel: FU
      } = UU.field(xU);
      return uU && FU && uU.from != uU.to ? tU.e.set([LU.range(uU.from, uU.to)]) : tU.e.none
    })), (0, tU.K)(eU, {
      hideOn: dU
    }), SU]
  },
  56299: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => VU,
      e: () => bU,
      g: () => DU
    });
    var tU = FU(56250),
      aU = FU(56245),
      gU = FU(56267);
    const pU = "function" == typeof String.prototype.normalize ? UU => UU.normalize("NFKD") : UU => UU;
    class nU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.length,
          aU = arguments.length > 4 ? arguments[4] : void 0,
          gU = arguments.length > 5 ? arguments[5] : void 0;
        this.test = gU, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = UU.iterRange(FU, tU), this.bufferStart = FU, this.normalize = aU ? UU => aU(pU(UU)) : pU, this.query = this.normalize(uU)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, aU.U)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let UU = this.peek();
          if (UU < 0) return this.done = !0, this;
          let uU = (0, aU.eb)(UU),
            FU = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, aU.V)(UU);
          let tU = this.normalize(uU);
          if (tU.length)
            for (let aU = 0, gU = FU;; aU++) {
              let UU = tU.charCodeAt(aU),
                pU = this.match(UU, gU, this.bufferPos + this.bufferStart);
              if (aU == tU.length - 1) {
                if (pU) return this.value = pU, this;
                break
              }
              gU == FU && aU < uU.length && uU.charCodeAt(aU) == UU && gU++
            }
        }
      }
      match(UU, uU, FU) {
        let tU = null;
        for (let aU = 0; aU < this.matches.length; aU += 2) {
          let uU = this.matches[aU],
            gU = !1;
          this.query.charCodeAt(uU) == UU && (uU == this.query.length - 1 ? tU = {
            from: this.matches[aU + 1],
            to: FU
          } : (this.matches[aU]++, gU = !0)), gU || (this.matches.splice(aU, 2), aU -= 2)
        }
        return this.query.charCodeAt(0) == UU && (1 == this.query.length ? tU = {
          from: uU,
          to: FU
        } : this.matches.push(1, uU)), tU && this.test && !this.test(tU.from, tU.to, this.buffer, this.bufferStart) && (tU = null), tU
      }
    }
    "undefined" != typeof Symbol && (nU.prototype[Symbol.iterator] = function() {
      return this
    });
    const NU = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      dU = "gm" + (null == /x/.unicode ? "" : "u");
    class AU {
      constructor(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : UU.length;
        if (this.text = UU, this.to = aU, this.curLine = "", this.done = !1, this.value = NU, /\\[sWDnr]|\n|\r|\[\^/.test(uU)) return new KU(UU, uU, FU, tU, aU);
        this.re = new RegExp(uU, dU + ((null === FU || void 0 === FU ? void 0 : FU.ignoreCase) ? "i" : "")), this.test = null === FU || void 0 === FU ? void 0 : FU.test, this.iter = UU.iter();
        let gU = UU.lineAt(tU);
        this.curLineStart = gU.from, this.matchPos = xU(UU, tU), this.getLine(this.curLineStart)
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
          let uU = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (uU) {
            let FU = this.curLineStart + uU.index,
              tU = FU + uU[0].length;
            if (this.matchPos = xU(this.text, tU + (FU == tU ? 1 : 0)), FU == this.curLineStart + this.curLine.length && this.nextLine(), (FU < tU || FU > this.value.to) && (!this.test || this.test(FU, tU, uU))) return this.value = {
              from: FU,
              to: tU,
              match: uU
            }, this;
            UU = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), UU = 0
          }
        }
      }
    }
    const oU = new WeakMap;
    class WU {
      constructor(UU, uU) {
        this.from = UU, this.text = uU
      }
      get to() {
        return this.from + this.text.length
      }
      static get(UU, uU, FU) {
        let tU = oU.get(UU);
        if (!tU || tU.from >= FU || tU.to <= uU) {
          let tU = new WU(uU, UU.sliceString(uU, FU));
          return oU.set(UU, tU), tU
        }
        if (tU.from == uU && tU.to == FU) return tU;
        let {
          text: aU,
          from: gU
        } = tU;
        return gU > uU && (aU = UU.sliceString(uU, gU) + aU, gU = uU), tU.to < FU && (aU += UU.sliceString(tU.to, FU)), oU.set(UU, new WU(gU, aU)), new WU(uU, aU.slice(uU - gU, FU - gU))
      }
    }
    class KU {
      constructor(UU, uU, FU, tU, aU) {
        this.text = UU, this.to = aU, this.done = !1, this.value = NU, this.matchPos = xU(UU, tU), this.re = new RegExp(uU, dU + ((null === FU || void 0 === FU ? void 0 : FU.ignoreCase) ? "i" : "")), this.test = null === FU || void 0 === FU ? void 0 : FU.test, this.flat = WU.get(UU, tU, this.chunkEnd(tU + 5e3))
      }
      chunkEnd(UU) {
        return UU >= this.to ? this.to : this.text.lineAt(UU).to
      }
      next() {
        for (;;) {
          let UU = this.re.lastIndex = this.matchPos - this.flat.from,
            uU = this.re.exec(this.flat.text);
          if (uU && !uU[0] && uU.index == UU && (this.re.lastIndex = UU + 1, uU = this.re.exec(this.flat.text)), uU) {
            let UU = this.flat.from + uU.index,
              FU = UU + uU[0].length;
            if ((this.flat.to >= this.to || uU.index + uU[0].length <= this.flat.text.length - 10) && (!this.test || this.test(UU, FU, uU))) return this.value = {
              from: UU,
              to: FU,
              match: uU
            }, this.matchPos = xU(this.text, FU + (UU == FU ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = WU.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function xU(UU, uU) {
      if (uU >= UU.length) return uU;
      let FU, tU = UU.lineAt(uU);
      for (; uU < tU.to && (FU = tU.text.charCodeAt(uU - tU.from)) >= 56320 && FU < 57344;) uU++;
      return uU
    }
    "undefined" != typeof Symbol && (AU.prototype[Symbol.iterator] = KU.prototype[Symbol.iterator] = function() {
      return this
    });
    const LU = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      eU = aU.q.define({
        combine: UU => (0, aU.Y)(UU, LU, {
          highlightWordAroundCursor: (UU, uU) => UU || uU,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function bU(UU) {
      let uU = [sU, iU];
      return UU && uU.push(eU.of(UU)), uU
    }
    const qU = tU.e.mark({
        class: "cm-selectionMatch"
      }),
      CU = tU.e.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function vU(UU, uU, FU, tU) {
      return (0 == FU || UU(uU.sliceDoc(FU - 1, FU)) != aU.h.Word) && (tU == uU.doc.length || UU(uU.sliceDoc(tU, tU + 1)) != aU.h.Word)
    }
    const iU = tU.l.fromClass(class {
        constructor(UU) {
          this.WF = this.getDeco(UU)
        }
        update(UU) {
          (UU.selectionSet || UU.docChanged || UU.viewportChanged) && (this.WF = this.getDeco(UU.view))
        }
        getDeco(UU) {
          let uU = UU.state.facet(eU),
            {
              state: FU
            } = UU,
            gU = FU.selection;
          if (gU.Ie.length > 1) return tU.e.none;
          let pU, NU = gU.main,
            dU = null;
          if (NU.empty) {
            if (!uU.highlightWordAroundCursor) return tU.e.none;
            let UU = FU.wordAt(NU.head);
            if (!UU) return tU.e.none;
            dU = FU.charCategorizer(NU.head), pU = FU.sliceDoc(UU.from, UU.to)
          } else {
            let UU = NU.to - NU.from;
            if (UU < uU.minSelectionLength || UU > 200) return tU.e.none;
            if (uU.wholeWords) {
              if (pU = FU.sliceDoc(NU.from, NU.to), dU = FU.charCategorizer(NU.head), !vU(dU, FU, NU.from, NU.to) || ! function(UU, uU, FU, tU) {
                  return UU(uU.sliceDoc(FU, FU + 1)) == aU.h.Word && UU(uU.sliceDoc(tU - 1, tU)) == aU.h.Word
                }(dU, FU, NU.from, NU.to)) return tU.e.none
            } else if (pU = FU.sliceDoc(NU.from, NU.to), !pU) return tU.e.none
          }
          let AU = [];
          for (let aU of UU.QFU) {
            let UU = new nU(FU.doc, pU, aU.from, aU.to);
            for (; !UU.next().done;) {
              let {
                from: aU,
                to: gU
              } = UU.value;
              if ((!dU || vU(dU, FU, aU, gU)) && (NU.empty && aU <= NU.from && gU >= NU.to ? AU.push(CU.range(aU, gU)) : (aU >= NU.to || gU <= NU.from) && AU.push(qU.range(aU, gU)), AU.length > uU.maxMatches)) return tU.e.none
            }
          }
          return tU.e.set(AU)
        }
      }, {
        WF: UU => UU.WF
      }),
      sU = tU.g.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const GU = aU.q.define({
      combine: UU => (0, aU.Y)(UU, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: UU => new Uu(UU),
        scrollToMatch: UU => tU.g.scrollIntoView(UU)
      })
    });
    class PU {
      constructor(UU) {
        this.search = UU.search, this.caseSensitive = !!UU.caseSensitive, this.literal = !!UU.literal, this.regexp = !!UU.regexp, this.replace = UU.replace || "", this.valid = !!this.search && (!this.regexp || function(UU) {
          try {
            return new RegExp(UU, dU), !0
          } catch (uU) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!UU.wholeWord, this.test = UU.test
      }
      unquote(UU) {
        return this.literal ? UU : UU.replace(/\\([nrt\\])/g, ((UU, uU) => "n" == uU ? "\n" : "r" == uU ? "\r" : "t" == uU ? "\t" : "\\"))
      }
      eq(UU) {
        return this.search == UU.search && this.replace == UU.replace && this.caseSensitive == UU.caseSensitive && this.regexp == UU.regexp && this.wholeWord == UU.wholeWord && this.test == UU.test
      }
      create() {
        return this.regexp ? new SU(this) : new yU(this)
      }
      getCursor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = UU.doc ? UU : aU.p.create({
            doc: UU
          });
        return null == FU && (FU = tU.doc.length), this.regexp ? cU(this, tU, uU, FU) : EU(this, tU, uU, FU)
      }
    }
    class hU {
      constructor(UU) {
        this.spec = UU
      }
    }

    function EU(UU, uU, FU, tU) {
      let gU;
      var pU, NU;
      return UU.wholeWord && (pU = uU.doc, NU = uU.charCategorizer(uU.selection.main.head), gU = (UU, uU, FU, tU) => ((tU > UU || tU + FU.length < uU) && (tU = Math.max(0, UU - 2), FU = pU.sliceString(tU, Math.min(pU.length, uU + 2))), (NU(zU(FU, UU - tU)) != aU.h.Word || NU(JU(FU, UU - tU)) != aU.h.Word) && (NU(JU(FU, uU - tU)) != aU.h.Word || NU(zU(FU, uU - tU)) != aU.h.Word))), UU.test && (gU = function(UU, uU, FU) {
        return (tU, aU, gU, pU) => {
          if (FU && !FU(tU, aU, gU, pU)) return !1;
          let nU = tU >= pU && aU <= pU + gU.length ? gU.slice(tU - pU, aU - pU) : uU.doc.sliceString(tU, aU);
          return UU(nU, uU, tU, aU)
        }
      }(UU.test, uU, gU)), new nU(uU.doc, UU.unquoted, FU, tU, UU.caseSensitive ? void 0 : UU => UU.toLowerCase(), gU)
    }
    class yU extends hU {
      constructor(UU) {
        super(UU)
      }
      nextMatch(UU, uU, FU) {
        let tU = EU(this.spec, UU, FU, UU.doc.length).nextOverlapping();
        if (tU.done) {
          let FU = Math.min(UU.doc.length, uU + this.spec.unquoted.length);
          tU = EU(this.spec, UU, 0, FU).nextOverlapping()
        }
        return tU.done || tU.value.from == uU && tU.value.to == FU ? null : tU.value
      }
      prevMatchInRange(UU, uU, FU) {
        for (let tU = FU;;) {
          let FU = Math.max(uU, tU - 1e4 - this.spec.unquoted.length),
            aU = EU(this.spec, UU, FU, tU),
            gU = null;
          for (; !aU.nextOverlapping().done;) gU = aU.value;
          if (gU) return gU;
          if (FU == uU) return null;
          tU -= 1e4
        }
      }
      prevMatch(UU, uU, FU) {
        let tU = this.prevMatchInRange(UU, 0, uU);
        return tU || (tU = this.prevMatchInRange(UU, Math.max(0, FU - this.spec.unquoted.length), UU.doc.length)), !tU || tU.from == uU && tU.to == FU ? null : tU
      }
      getReplacement(UU) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(UU, uU) {
        let FU = EU(this.spec, UU, 0, UU.doc.length),
          tU = [];
        for (; !FU.next().done;) {
          if (tU.length >= uU) return null;
          tU.push(FU.value)
        }
        return tU
      }
      highlight(UU, uU, FU, tU) {
        let aU = EU(this.spec, UU, Math.max(0, uU - this.spec.unquoted.length), Math.min(FU + this.spec.unquoted.length, UU.doc.length));
        for (; !aU.next().done;) tU(aU.value.from, aU.value.to)
      }
    }

    function cU(UU, uU, FU, tU) {
      let gU;
      var pU;
      return UU.wholeWord && (pU = uU.charCategorizer(uU.selection.main.head), gU = (UU, uU, FU) => !FU[0].length || (pU(zU(FU.input, FU.index)) != aU.h.Word || pU(JU(FU.input, FU.index)) != aU.h.Word) && (pU(JU(FU.input, FU.index + FU[0].length)) != aU.h.Word || pU(zU(FU.input, FU.index + FU[0].length)) != aU.h.Word)), UU.test && (gU = function(UU, uU, FU) {
        return (tU, aU, gU) => (!FU || FU(tU, aU, gU)) && UU(gU[0], uU, tU, aU)
      }(UU.test, uU, gU)), new AU(uU.doc, UU.search, {
        ignoreCase: !UU.caseSensitive,
        test: gU
      }, FU, tU)
    }

    function zU(UU, uU) {
      return UU.slice((0, aU.bb)(UU, uU, !1), uU)
    }

    function JU(UU, uU) {
      return UU.slice(uU, (0, aU.bb)(UU, uU))
    }
    class SU extends hU {
      nextMatch(UU, uU, FU) {
        let tU = cU(this.spec, UU, FU, UU.doc.length).next();
        return tU.done && (tU = cU(this.spec, UU, 0, uU).next()), tU.done ? null : tU.value
      }
      prevMatchInRange(UU, uU, FU) {
        for (let tU = 1;; tU++) {
          let aU = Math.max(uU, FU - 1e4 * tU),
            gU = cU(this.spec, UU, aU, FU),
            pU = null;
          for (; !gU.next().done;) pU = gU.value;
          if (pU && (aU == uU || pU.from > aU + 10)) return pU;
          if (aU == uU) return null
        }
      }
      prevMatch(UU, uU, FU) {
        return this.prevMatchInRange(UU, 0, uU) || this.prevMatchInRange(UU, FU, UU.doc.length)
      }
      getReplacement(UU) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((uU, FU) => {
          if ("&" == FU) return UU.match[0];
          if ("$" == FU) return "$";
          for (let tU = FU.length; tU > 0; tU--) {
            let uU = +FU.slice(0, tU);
            if (uU > 0 && uU < UU.match.length) return UU.match[uU] + FU.slice(tU)
          }
          return uU
        }))
      }
      matchAll(UU, uU) {
        let FU = cU(this.spec, UU, 0, UU.doc.length),
          tU = [];
        for (; !FU.next().done;) {
          if (tU.length >= uU) return null;
          tU.push(FU.value)
        }
        return tU
      }
      highlight(UU, uU, FU, tU) {
        let aU = cU(this.spec, UU, Math.max(0, uU - 250), Math.min(FU + 250, UU.doc.length));
        for (; !aU.next().done;) tU(aU.value.from, aU.value.to)
      }
    }
    const ZU = aU.J.define(),
      jU = aU.J.define(),
      QU = aU.M.define({
        create: UU => new rU(HU(UU).create(), null),
        update(UU, uU) {
          for (let FU of uU.effects) FU.is(ZU) ? UU = new rU(FU.value.create(), UU.panel) : FU.is(jU) && (UU = new rU(UU.query, FU.value ? TU : null));
          return UU
        },
        provide: UU => tU.cb.from(UU, (UU => UU.panel))
      });
    class rU {
      constructor(UU, uU) {
        this.query = UU, this.panel = uU
      }
    }
    const IU = tU.e.mark({
        class: "cm-searchMatch"
      }),
      kU = tU.e.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      BU = tU.l.fromClass(class {
        constructor(UU) {
          this.view = UU, this.WF = this.highlight(UU.state.field(QU))
        }
        update(UU) {
          let uU = UU.state.field(QU);
          (uU != UU.startState.field(QU) || UU.docChanged || UU.selectionSet || UU.viewportChanged) && (this.WF = this.highlight(uU))
        }
        highlight(UU) {
          let {
            query: uU,
            panel: FU
          } = UU;
          if (!FU || !uU.spec.valid) return tU.e.none;
          let {
            view: gU
          } = this, pU = new aU.B;
          for (let tU = 0, aU = gU.QFU, nU = aU.length; tU < nU; tU++) {
            let {
              from: UU,
              to: FU
            } = aU[tU];
            for (; tU < nU - 1 && FU > aU[tU + 1].from - 500;) FU = aU[++tU].to;
            uU.highlight(gU.state, UU, FU, ((UU, uU) => {
              let FU = gU.state.selection.Ie.some((FU => FU.from == UU && FU.to == uU));
              pU.add(UU, uU, FU ? kU : IU)
            }))
          }
          return pU.finish()
        }
      }, {
        WF: UU => UU.WF
      });

    function MU(UU) {
      return uU => {
        let FU = uU.state.field(QU, !1);
        return FU && FU.query.spec.valid ? UU(uU, FU) : YU(uU)
      }
    }
    const XU = MU(((UU, uU) => {
        let {
          query: FU
        } = uU, {
          to: tU
        } = UU.state.selection.main, gU = FU.nextMatch(UU.state, tU, tU);
        if (!gU) return !1;
        let pU = aU.l.single(gU.from, gU.to),
          nU = UU.state.facet(GU);
        return UU.dispatch({
          selection: pU,
          effects: [au(UU, gU), nU.scrollToMatch(pU.main, UU)],
          userEvent: "select.search"
        }), wU(UU), !0
      })),
      RU = MU(((UU, uU) => {
        let {
          query: FU
        } = uU, {
          state: tU
        } = UU, {
          from: gU
        } = tU.selection.main, pU = FU.prevMatch(tU, gU, gU);
        if (!pU) return !1;
        let nU = aU.l.single(pU.from, pU.to),
          NU = UU.state.facet(GU);
        return UU.dispatch({
          selection: nU,
          effects: [au(UU, pU), NU.scrollToMatch(nU.main, UU)],
          userEvent: "select.search"
        }), wU(UU), !0
      })),
      fU = MU(((UU, uU) => {
        let {
          query: FU
        } = uU, tU = FU.matchAll(UU.state, 1e3);
        return !(!tU || !tU.length) && (UU.dispatch({
          selection: aU.l.create(tU.map((UU => aU.l.range(UU.from, UU.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      lU = MU(((UU, uU) => {
        let {
          query: FU
        } = uU, {
          state: gU
        } = UU, {
          from: pU,
          to: nU
        } = gU.selection.main;
        if (gU.readOnly) return !1;
        let NU = FU.nextMatch(gU, pU, pU);
        if (!NU) return !1;
        let dU, AU, oU = NU,
          WU = [],
          KU = [];
        oU.from == pU && oU.to == nU && (AU = gU.toText(FU.getReplacement(oU)), WU.push({
          from: oU.from,
          to: oU.to,
          insert: AU
        }), oU = FU.nextMatch(gU, oU.from, oU.to), KU.push(tU.g.announce.of(gU.phrase("replaced match on line $", gU.doc.lineAt(pU).number) + ".")));
        let xU = UU.state.changes(WU);
        return oU && (dU = aU.l.single(oU.from, oU.to).map(xU), KU.push(au(UU, oU)), KU.push(gU.facet(GU).scrollToMatch(dU.main, UU))), UU.dispatch({
          changes: xU,
          selection: dU,
          effects: KU,
          userEvent: "input.replace"
        }), !0
      })),
      OU = MU(((UU, uU) => {
        let {
          query: FU
        } = uU;
        if (UU.state.readOnly) return !1;
        let aU = FU.matchAll(UU.state, 1e9).map((UU => {
          let {
            from: uU,
            to: tU
          } = UU;
          return {
            from: uU,
            to: tU,
            insert: FU.getReplacement(UU)
          }
        }));
        if (!aU.length) return !1;
        let gU = UU.state.phrase("replaced $ matches", aU.length) + ".";
        return UU.dispatch({
          changes: aU,
          effects: tU.g.announce.of(gU),
          userEvent: "input.replace.all"
        }), !0
      }));

    function TU(UU) {
      return UU.state.facet(GU).createPanel(UU)
    }

    function HU(UU, uU) {
      var FU, tU, aU, gU, pU;
      let nU = UU.selection.main,
        NU = nU.empty || nU.to > nU.from + 100 ? "" : UU.sliceDoc(nU.from, nU.to);
      if (uU && !NU) return uU;
      let dU = UU.facet(GU);
      return new PU({
        search: (null !== (FU = null === uU || void 0 === uU ? void 0 : uU.literal) && void 0 !== FU ? FU : dU.literal) ? NU : NU.replace(/\n/g, "\\n"),
        caseSensitive: null !== (tU = null === uU || void 0 === uU ? void 0 : uU.caseSensitive) && void 0 !== tU ? tU : dU.caseSensitive,
        literal: null !== (aU = null === uU || void 0 === uU ? void 0 : uU.literal) && void 0 !== aU ? aU : dU.literal,
        regexp: null !== (gU = null === uU || void 0 === uU ? void 0 : uU.regexp) && void 0 !== gU ? gU : dU.regexp,
        wholeWord: null !== (pU = null === uU || void 0 === uU ? void 0 : uU.wholeWord) && void 0 !== pU ? pU : dU.wholeWord
      })
    }

    function mU(UU) {
      let uU = (0, tU.x)(UU, TU);
      return uU && uU.dom.querySelector("[main-field]")
    }

    function wU(UU) {
      let uU = mU(UU);
      uU && uU == UU.root.activeElement && uU.select()
    }
    const YU = UU => {
        let uU = UU.state.field(QU, !1);
        if (uU && uU.panel) {
          let FU = mU(UU);
          if (FU && FU != UU.root.activeElement) {
            let tU = HU(UU.state, uU.query.spec);
            tU.valid && UU.dispatch({
              effects: ZU.of(tU)
            }), FU.focus(), FU.select()
          }
        } else UU.dispatch({
          effects: [jU.of(!0), uU ? ZU.of(HU(UU.state, uU.query.spec)) : aU.J.appendConfig.of(pu)]
        });
        return !0
      },
      VU = UU => {
        let uU = UU.state.field(QU, !1);
        if (!uU || !uU.panel) return !1;
        let FU = (0, tU.x)(UU, TU);
        return FU && FU.dom.contains(UU.root.activeElement) && UU.focus(), UU.dispatch({
          effects: jU.of(!1)
        }), !0
      },
      DU = [{
        key: "Mod-f",
        run: YU,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: XU,
        shift: RU,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: XU,
        shift: RU,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: VU,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: UU => {
          let {
            state: uU,
            dispatch: FU
          } = UU, tU = uU.selection;
          if (tU.Ie.length > 1 || tU.main.empty) return !1;
          let {
            from: gU,
            to: pU
          } = tU.main, NU = [], dU = 0;
          for (let AU = new nU(uU.doc, uU.sliceDoc(gU, pU)); !AU.next().done;) {
            if (NU.length > 1e3) return !1;
            AU.value.from == gU && (dU = NU.length), NU.push(aU.l.range(AU.value.from, AU.value.to))
          }
          return FU(uU.update({
            selection: aU.l.create(NU, dU),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: UU => {
          let {
            state: uU
          } = UU, FU = String(uU.doc.lineAt(UU.state.selection.main.head).number), {
            close: gU,
            result: pU
          } = (0, tU.$)(UU, {
            label: uU.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: FU
            },
            focus: !0,
            submitLabel: uU.phrase("go")
          });
          return pU.then((FU => {
            let pU = FU && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(FU.elements.line.value);
            if (!pU) return void UU.dispatch({
              effects: gU
            });
            let nU = uU.doc.lineAt(uU.selection.main.head),
              [, NU, dU, AU, oU] = pU,
              WU = AU ? +AU.slice(1) : 0,
              KU = dU ? +dU : nU.number;
            if (dU && oU) {
              let UU = KU / 100;
              NU && (UU = UU * ("-" == NU ? -1 : 1) + nU.number / uU.doc.lines), KU = Math.round(uU.doc.lines * UU)
            } else dU && NU && (KU = KU * ("-" == NU ? -1 : 1) + nU.number);
            let xU = uU.doc.line(Math.max(1, Math.min(uU.doc.lines, KU))),
              LU = aU.l.cursor(xU.from + Math.max(0, Math.min(WU, xU.length)));
            UU.dispatch({
              effects: [gU, tU.g.scrollIntoView(LU.from, {
                y: "center"
              })],
              selection: LU
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: UU => {
          let {
            state: uU,
            dispatch: FU
          } = UU, {
            Ie: gU
          } = uU.selection;
          if (gU.some((UU => UU.from === UU.to))) return (UU => {
            let {
              state: uU,
              dispatch: FU
            } = UU, {
              selection: tU
            } = uU, gU = aU.l.create(tU.Ie.map((UU => uU.wordAt(UU.head) || aU.l.cursor(UU.head))), tU.mainIndex);
            return !gU.eq(tU) && (FU(uU.update({
              selection: gU
            })), !0)
          })({
            state: uU,
            dispatch: FU
          });
          let pU = uU.sliceDoc(gU[0].from, gU[0].to);
          if (uU.selection.Ie.some((UU => uU.sliceDoc(UU.from, UU.to) != pU))) return !1;
          let NU = function(UU, uU) {
            let {
              main: FU,
              Ie: tU
            } = UU.selection, aU = UU.wordAt(FU.head), gU = aU && aU.from == FU.from && aU.to == FU.to;
            for (let pU = !1, NU = new nU(UU.doc, uU, tU[tU.length - 1].to);;) {
              if (NU.next(), !NU.done) {
                if (pU && tU.some((UU => UU.from == NU.value.from))) continue;
                if (gU) {
                  let uU = UU.wordAt(NU.value.from);
                  if (!uU || uU.from != NU.value.from || uU.to != NU.value.to) continue
                }
                return NU.value
              }
              if (pU) return null;
              NU = new nU(UU.doc, uU, 0, Math.max(0, tU[tU.length - 1].from - 1)), pU = !0
            }
          }(uU, pU);
          return !!NU && (FU(uU.update({
            selection: uU.selection.addRange(aU.l.range(NU.from, NU.to), !1),
            effects: tU.g.scrollIntoView(NU.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class Uu {
      constructor(UU) {
        this.view = UU;
        let uU = this.query = UU.state.field(QU).query.spec;

        function FU(UU, uU, FU) {
          return (0, gU.c)("button", {
            class: "cm-button",
            name: UU,
            onclick: uU,
            type: "button"
          }, FU)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, gU.c)("input", {
          value: uU.search,
          placeholder: uu(UU, "Find"),
          "aria-label": uu(UU, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, gU.c)("input", {
          value: uU.replace,
          placeholder: uu(UU, "Replace"),
          "aria-label": uu(UU, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, gU.c)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: uU.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, gU.c)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: uU.regexp,
          onchange: this.commit
        }), this.wordField = (0, gU.c)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: uU.wholeWord,
          onchange: this.commit
        }), this.dom = (0, gU.c)("div", {
          onkeydown: UU => this.keydown(UU),
          class: "cm-search"
        }, [this.searchField, FU("next", (() => XU(UU)), [uu(UU, "next")]), FU("prev", (() => RU(UU)), [uu(UU, "previous")]), FU("select", (() => fU(UU)), [uu(UU, "all")]), (0, gU.c)("label", null, [this.caseField, uu(UU, "match case")]), (0, gU.c)("label", null, [this.reField, uu(UU, "regexp")]), (0, gU.c)("label", null, [this.wordField, uu(UU, "by word")]), ...UU.state.readOnly ? [] : [(0, gU.c)("br"), this.replaceField, FU("replace", (() => lU(UU)), [uu(UU, "replace")]), FU("replaceAll", (() => OU(UU)), [uu(UU, "replace all")])], (0, gU.c)("button", {
          name: "close",
          onclick: () => VU(UU),
          "aria-label": uu(UU, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let UU = new PU({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        UU.eq(this.query) || (this.query = UU, this.view.dispatch({
          effects: ZU.of(UU)
        }))
      }
      keydown(UU) {
        (0, tU.Y)(this.view, UU, "search-panel") ? UU.preventDefault(): 13 == UU.keyCode && UU.target == this.searchField ? (UU.preventDefault(), (UU.shiftKey ? RU : XU)(this.view)) : 13 == UU.keyCode && UU.target == this.replaceField && (UU.preventDefault(), lU(this.view))
      }
      update(UU) {
        for (let uU of UU.transactions)
          for (let UU of uU.effects) UU.is(ZU) && !UU.value.eq(this.query) && this.setQuery(UU.value)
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
        return this.view.state.facet(GU).top
      }
    }

    function uu(UU, uU) {
      return UU.state.phrase(uU)
    }
    const Fu = 30,
      tu = /[\s\.,:;?!]/;

    function au(UU, uU) {
      let {
        from: FU,
        to: aU
      } = uU, gU = UU.state.doc.lineAt(FU), pU = UU.state.doc.lineAt(aU).to, nU = Math.max(gU.from, FU - Fu), NU = Math.min(pU, aU + Fu), dU = UU.state.sliceDoc(nU, NU);
      if (nU != gU.from)
        for (let tU = 0; tU < Fu; tU++)
          if (!tu.test(dU[tU + 1]) && tu.test(dU[tU])) {
            dU = dU.slice(tU);
            break
          } if (NU != pU)
        for (let tU = dU.length - 1; tU > dU.length - Fu; tU--)
          if (!tu.test(dU[tU - 1]) && tu.test(dU[tU])) {
            dU = dU.slice(0, tU);
            break
          } return tU.g.announce.of(`${UU.state.phrase("current match")}. ${dU} ${UU.state.phrase("on line")} ${gU.number}.`)
    }
    const gu = tU.g.baseTheme({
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
      pu = [QU, aU.x.low(BU), gu]
  },
  56250: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => SU,
      f: () => du,
      g: () => Ea,
      k: () => np,
      l: () => wu,
      p: () => zU,
      r: () => zg,
      u: () => Ya,
      v: () => pg,
      x: () => Yg,
      A: () => Hg,
      C: () => Wp,
      E: () => qg,
      D: () => Sp,
      I: () => xg,
      K: () => Tg,
      L: () => Qa,
      M: () => yp,
      O: () => Ou,
      S: () => sg,
      W: () => Eg,
      Y: () => ka,
      $: () => tp,
      cb: () => Fp,
      fb: () => Mg
    });
    for (var tU = FU(56245), aU = FU(56258), gU = {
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
      }, nU = "undefined" != typeof navigator && /Mac/.test(navigator.platform), NU = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), dU = 0; dU < 10; dU++) gU[48 + dU] = gU[96 + dU] = String(dU);
    for (dU = 1; dU <= 24; dU++) gU[dU + 111] = "F" + dU;
    for (dU = 65; dU <= 90; dU++) gU[dU] = String.fromCharCode(dU + 32), pU[dU] = String.fromCharCode(dU);
    for (var AU in gU) pU.hasOwnProperty(AU) || (pU[AU] = gU[AU]);
    var oU = FU(56267);
    let WU = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      KU = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const xU = /Edge\/(\d+)/.exec(WU.userAgent),
      LU = /MSIE \d/.test(WU.userAgent),
      eU = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(WU.userAgent),
      bU = !!(LU || eU || xU),
      qU = !bU && /gecko\/(\d+)/i.test(WU.userAgent),
      CU = !bU && /Chrome\/(\d+)/.exec(WU.userAgent),
      vU = "webkitFontSmoothing" in KU.documentElement.style,
      iU = !bU && /Apple Computer/.test(WU.vendor),
      sU = iU && (/Mobile\/\w+/.test(WU.userAgent) || WU.maxTouchPoints > 2);
    var GU = {
      mac: sU || /Mac/.test(WU.platform),
      windows: /Win/.test(WU.platform),
      linux: /Linux|X11/.test(WU.platform),
      ie: bU,
      ie_version: LU ? KU.documentMode || 6 : eU ? +eU[1] : xU ? +xU[1] : 0,
      gecko: qU,
      gecko_version: qU ? +(/Firefox\/(\d+)/.exec(WU.userAgent) || [0, 0])[1] : 0,
      chrome: !!CU,
      chrome_version: CU ? +CU[1] : 0,
      ios: sU,
      android: /Android\b/.test(WU.userAgent),
      webkit: vU,
      webkit_version: vU ? +(/\bAppleWebKit\/(\d+)/.exec(WU.userAgent) || [0, 0])[1] : 0,
      safari: iU,
      safari_version: iU ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(WU.userAgent) || [0, 0])[1] : 0,
      tabSize: null != KU.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function PU(UU, uU) {
      for (let FU in UU) "class" == FU && uU.class ? uU.class += " " + UU.class : "style" == FU && uU.style ? uU.style += ";" + UU.style : uU[FU] = UU[FU];
      return uU
    }
    const hU = Object.create(null);

    function EU(UU, uU, FU) {
      if (UU == uU) return !0;
      UU || (UU = hU), uU || (uU = hU);
      let tU = Object.keys(UU),
        aU = Object.keys(uU);
      if (tU.length - (FU && tU.indexOf(FU) > -1 ? 1 : 0) != aU.length - (FU && aU.indexOf(FU) > -1 ? 1 : 0)) return !1;
      for (let gU of tU)
        if (gU != FU && (-1 == aU.indexOf(gU) || UU[gU] !== uU[gU])) return !1;
      return !0
    }

    function yU(UU, uU, FU) {
      let tU = !1;
      if (uU)
        for (let aU in uU) FU && aU in FU || (tU = !0, "style" == aU ? UU.style.cssText = "" : UU.removeAttribute(aU));
      if (FU)
        for (let aU in FU) uU && uU[aU] == FU[aU] || (tU = !0, "style" == aU ? UU.style.cssText = FU[aU] : UU.setAttribute(aU, FU[aU]));
      return tU
    }

    function cU(UU) {
      let uU = Object.create(null);
      for (let FU = 0; FU < UU.attributes.length; FU++) {
        let tU = UU.attributes[FU];
        uU[tU.name] = tU.value
      }
      return uU
    }
    class zU {
      eq(UU) {
        return !1
      }
      updateDOM(UU, uU, FU) {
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
      coordsAt(UU, uU, FU) {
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
    var JU = function(UU) {
      return UU[UU.Text = 0] = "Text", UU[UU.WidgetBefore = 1] = "WidgetBefore", UU[UU.WidgetAfter = 2] = "WidgetAfter", UU[UU.WidgetRange = 3] = "WidgetRange", UU
    }(JU || (JU = {}));
    class SU extends tU.F {
      constructor(UU, uU, FU, tU) {
        super(), this.startSide = UU, this.endSide = uU, this.widget = FU, this.spec = tU
      }
      get heightRelevant() {
        return !1
      }
      static mark(UU) {
        return new ZU(UU)
      }
      static widget(UU) {
        let uU = Math.max(-1e4, Math.min(1e4, UU.side || 0)),
          FU = !!UU.block;
        return uU += FU && !UU.inlineOrder ? uU > 0 ? 3e8 : -4e8 : uU > 0 ? 1e8 : -1e8, new QU(UU, uU, uU, FU, UU.widget || null, !1)
      }
      static replace(UU) {
        let uU, FU, tU = !!UU.block;
        if (UU.isBlockGap) uU = -5e8, FU = 4e8;
        else {
          let {
            start: aU,
            end: gU
          } = rU(UU, tU);
          uU = (aU ? tU ? -3e8 : -1 : 5e8) - 1, FU = 1 + (gU ? tU ? 2e8 : 1 : -6e8)
        }
        return new QU(UU, uU, FU, tU, UU.widget || null, !0)
      }
      static line(UU) {
        return new jU(UU)
      }
      static set(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return tU.E.of(UU, uU)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    SU.none = tU.E.empty;
    class ZU extends SU {
      constructor(UU) {
        let {
          start: uU,
          end: FU
        } = rU(UU);
        super(uU ? -1 : 5e8, FU ? 1 : -6e8, null, UU), this.tagName = UU.tagName || "span", this.attrs = UU.class && UU.attributes ? PU(UU.attributes, {
          class: UU.class
        }) : UU.class ? {
          class: UU.class
        } : UU.attributes || hU
      }
      eq(UU) {
        return this == UU || UU instanceof ZU && this.tagName == UU.tagName && EU(this.attrs, UU.attrs)
      }
      range(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        if (UU >= uU) throw new RangeError("Mark decorations may not be empty");
        return super.range(UU, uU)
      }
    }
    ZU.prototype.point = !1;
    class jU extends SU {
      constructor(UU) {
        super(-2e8, -2e8, null, UU)
      }
      eq(UU) {
        return UU instanceof jU && this.spec.class == UU.spec.class && EU(this.spec.attributes, UU.spec.attributes)
      }
      range(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        if (uU != UU) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(UU, uU)
      }
    }
    jU.prototype.mapMode = tU.u.TrackBefore, jU.prototype.point = !0;
    class QU extends SU {
      constructor(UU, uU, FU, aU, gU, pU) {
        super(uU, FU, gU, UU), this.block = aU, this.isReplace = pU, this.mapMode = aU ? uU <= 0 ? tU.u.TrackBefore : tU.u.TrackAfter : tU.u.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? JU.WidgetRange : this.startSide <= 0 ? JU.WidgetBefore : JU.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(UU) {
        return UU instanceof QU && (uU = this.widget, FU = UU.widget, uU == FU || !!(uU && FU && uU.compare(FU))) && this.block == UU.block && this.startSide == UU.startSide && this.endSide == UU.endSide;
        var uU, FU
      }
      range(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        if (this.isReplace && (UU > uU || UU == uU && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && uU != UU) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(UU, uU)
      }
    }

    function rU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: FU,
          inclusiveEnd: tU
        } = UU;
      return null == FU && (FU = UU.inclusive), null == tU && (tU = UU.inclusive), {
        start: null !== FU && void 0 !== FU ? FU : uU,
        end: null !== tU && void 0 !== tU ? tU : uU
      }
    }

    function IU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aU = FU.length - 1;
      aU >= 0 && FU[aU] + tU >= UU ? FU[aU] = Math.max(FU[aU], uU) : FU.push(UU, uU)
    }
    QU.prototype.point = !0;
    class kU extends tU.F {
      constructor(UU, uU) {
        super(), this.tagName = UU, this.attributes = uU
      }
      eq(UU) {
        return UU == this || UU instanceof kU && this.tagName == UU.tagName && EU(this.attributes, UU.attributes)
      }
      static create(UU) {
        return new kU(UU.tagName, UU.attributes || hU)
      }
      static set(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return tU.E.of(UU, uU)
      }
    }

    function BU(UU) {
      let uU;
      return uU = 11 == UU.nodeType ? UU.getSelection ? UU : UU.ownerDocument : UU, uU.getSelection()
    }

    function MU(UU, uU) {
      return !!uU && (UU == uU || UU.contains(1 != uU.nodeType ? uU.parentNode : uU))
    }

    function XU(UU, uU) {
      if (!uU.anchorNode) return !1;
      try {
        return MU(UU, uU.anchorNode)
      } catch (FU) {
        return !1
      }
    }

    function RU(UU) {
      return 3 == UU.nodeType ? tu(UU, 0, UU.nodeValue.length).getClientRects() : 1 == UU.nodeType ? UU.getClientRects() : []
    }

    function fU(UU, uU, FU, tU) {
      return !!FU && (TU(UU, uU, FU, tU, -1) || TU(UU, uU, FU, tU, 1))
    }

    function lU(UU) {
      for (var uU = 0;; uU++)
        if (!(UU = UU.previousSibling)) return uU
    }

    function OU(UU) {
      return 1 == UU.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(UU.nodeName)
    }

    function TU(UU, uU, FU, tU, aU) {
      for (;;) {
        if (UU == FU && uU == tU) return !0;
        if (uU == (aU < 0 ? 0 : HU(UU))) {
          if ("DIV" == UU.nodeName) return !1;
          let FU = UU.parentNode;
          if (!FU || 1 != FU.nodeType) return !1;
          uU = lU(UU) + (aU < 0 ? 0 : 1), UU = FU
        } else {
          if (1 != UU.nodeType) return !1;
          if (1 == (UU = UU.childNodes[uU + (aU < 0 ? -1 : 0)]).nodeType && "false" == UU.contentEditable) return !1;
          uU = aU < 0 ? HU(UU) : 0
        }
      }
    }

    function HU(UU) {
      return 3 == UU.nodeType ? UU.nodeValue.length : UU.childNodes.length
    }

    function mU(UU, uU) {
      let FU = uU ? UU.left : UU.right;
      return {
        left: FU,
        right: FU,
        top: UU.top,
        bottom: UU.bottom
      }
    }

    function wU(UU) {
      let uU = UU.visualViewport;
      return uU ? {
        left: 0,
        right: uU.width,
        top: 0,
        bottom: uU.height
      } : {
        left: 0,
        right: UU.innerWidth,
        top: 0,
        bottom: UU.innerHeight
      }
    }

    function YU(UU, uU) {
      let FU = uU.width / UU.offsetWidth,
        tU = uU.height / UU.offsetHeight;
      return (FU > .995 && FU < 1.005 || !isFinite(FU) || Math.abs(uU.width - UU.offsetWidth) < 1) && (FU = 1), (tU > .995 && tU < 1.005 || !isFinite(tU) || Math.abs(uU.height - UU.offsetHeight) < 1) && (tU = 1), {
        scaleX: FU,
        scaleY: tU
      }
    }

    function VU(UU) {
      let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        FU = UU.ownerDocument,
        tU = null,
        aU = null;
      for (let gU = UU.parentNode; gU && (gU != FU.body && (uU && !tU || !aU));)
        if (1 == gU.nodeType) !aU && gU.scrollHeight > gU.clientHeight && (aU = gU), uU && !tU && gU.scrollWidth > gU.clientWidth && (tU = gU), gU = gU.assignedSlot || gU.parentNode;
        else {
          if (11 != gU.nodeType) break;
          gU = gU.host
        } return {
        x: tU,
        y: aU
      }
    }
    kU.prototype.startSide = kU.prototype.endSide = -1;
    class DU {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(UU) {
        return this.anchorNode == UU.anchorNode && this.anchorOffset == UU.anchorOffset && this.focusNode == UU.focusNode && this.focusOffset == UU.focusOffset
      }
      setRange(UU) {
        let {
          anchorNode: uU,
          focusNode: FU
        } = UU;
        this.set(uU, Math.min(UU.anchorOffset, uU ? HU(uU) : 0), FU, Math.min(UU.focusOffset, FU ? HU(FU) : 0))
      }
      set(UU, uU, FU, tU) {
        this.anchorNode = UU, this.anchorOffset = uU, this.focusNode = FU, this.focusOffset = tU
      }
    }
    let Uu, uu = null;

    function Fu(UU) {
      if (UU.setActive) return UU.setActive();
      if (uu) return UU.focus(uu);
      let uU = [];
      for (let FU = UU; FU && (uU.push(FU, FU.scrollTop, FU.scrollLeft), FU != FU.ownerDocument); FU = FU.parentNode);
      if (UU.focus(null == uu ? {
          get preventScroll() {
            return uu = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !uu) {
        uu = !1;
        for (let UU = 0; UU < uU.length;) {
          let FU = uU[UU++],
            tU = uU[UU++],
            aU = uU[UU++];
          FU.scrollTop != tU && (FU.scrollTop = tU), FU.scrollLeft != aU && (FU.scrollLeft = aU)
        }
      }
    }

    function tu(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uU,
        tU = Uu || (Uu = document.createRange());
      return tU.setEnd(UU, FU), tU.setStart(UU, uU), tU
    }

    function au(UU, uU, FU, tU) {
      let aU = {
        key: uU,
        code: uU,
        keyCode: FU,
        which: FU,
        cancelable: !0
      };
      tU && ({
        altKey: aU.altKey,
        ctrlKey: aU.ctrlKey,
        shiftKey: aU.shiftKey,
        metaKey: aU.metaKey
      } = tU);
      let gU = new KeyboardEvent("keydown", aU);
      gU.synthetic = !0, UU.dispatchEvent(gU);
      let pU = new KeyboardEvent("keyup", aU);
      return pU.synthetic = !0, UU.dispatchEvent(pU), gU.defaultPrevented || pU.defaultPrevented
    }

    function gu(UU) {
      return UU instanceof Window ? UU.pageYOffset > Math.max(0, UU.document.documentElement.scrollHeight - UU.innerHeight - 4) : UU.scrollTop > Math.max(1, UU.scrollHeight - UU.clientHeight - 4)
    }

    function pu(UU, uU) {
      for (let FU = UU, tU = uU;;) {
        if (3 == FU.nodeType && tU > 0) return {
          node: FU,
          offset: tU
        };
        if (1 == FU.nodeType && tU > 0) {
          if ("false" == FU.contentEditable) return null;
          FU = FU.childNodes[tU - 1], tU = HU(FU)
        } else {
          if (!FU.parentNode || OU(FU)) return null;
          tU = lU(FU), FU = FU.parentNode
        }
      }
    }

    function nu(UU, uU) {
      for (let FU = UU, tU = uU;;) {
        if (3 == FU.nodeType && tU < FU.nodeValue.length) return {
          node: FU,
          offset: tU
        };
        if (1 == FU.nodeType && tU < FU.childNodes.length) {
          if ("false" == FU.contentEditable) return null;
          FU = FU.childNodes[tU], tU = 0
        } else {
          if (!FU.parentNode || OU(FU)) return null;
          tU = lU(FU) + 1, FU = FU.parentNode
        }
      }
    }
    GU.safari && GU.safari_version >= 26 && (uu = !1);
    class Nu {
      constructor(UU, uU) {
        let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = UU, this.offset = uU, this.precise = FU
      }
      static before(UU, uU) {
        return new Nu(UU.parentNode, lU(UU), uU)
      }
      static after(UU, uU) {
        return new Nu(UU.parentNode, lU(UU) + 1, uU)
      }
    }
    var du = function(UU) {
      return UU[UU.LTR = 0] = "LTR", UU[UU.RTL = 1] = "RTL", UU
    }(du || (du = {}));
    const Au = du.LTR,
      ou = du.RTL;

    function Wu(UU) {
      let uU = [];
      for (let FU = 0; FU < UU.length; FU++) uU.push(1 << +UU[FU]);
      return uU
    }
    const Ku = Wu("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      xu = Wu("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      Lu = Object.create(null),
      eu = [];
    for (let Zp of ["()", "[]", "{}"]) {
      let UU = Zp.charCodeAt(0),
        uU = Zp.charCodeAt(1);
      Lu[UU] = uU, Lu[uU] = -UU
    }

    function bu(UU) {
      return UU <= 247 ? Ku[UU] : 1424 <= UU && UU <= 1524 ? 2 : 1536 <= UU && UU <= 1785 ? xu[UU - 1536] : 1774 <= UU && UU <= 2220 ? 4 : 8192 <= UU && UU <= 8204 ? 256 : 64336 <= UU && UU <= 65023 ? 4 : 1
    }
    const qu = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class Cu {
      get dir() {
        return this.level % 2 ? ou : Au
      }
      constructor(UU, uU, FU) {
        this.from = UU, this.to = uU, this.level = FU
      }
      side(UU, uU) {
        return this.dir == uU == UU ? this.to : this.from
      }
      forward(UU, uU) {
        return UU == (this.dir == uU)
      }
      static find(UU, uU, FU, tU) {
        let aU = -1;
        for (let gU = 0; gU < UU.length; gU++) {
          let pU = UU[gU];
          if (pU.from <= uU && pU.to >= uU) {
            if (pU.level == FU) return gU;
            (aU < 0 || (0 != tU ? tU < 0 ? pU.from < uU : pU.to > uU : UU[aU].level > pU.level)) && (aU = gU)
          }
        }
        if (aU < 0) throw new RangeError("Index out of range");
        return aU
      }
    }

    function vu(UU, uU) {
      if (UU.length != uU.length) return !1;
      for (let FU = 0; FU < UU.length; FU++) {
        let tU = UU[FU],
          aU = uU[FU];
        if (tU.from != aU.from || tU.to != aU.to || tU.direction != aU.direction || !vu(tU.inner, aU.inner)) return !1
      }
      return !0
    }
    const iu = [];

    function su(UU, uU, FU, tU, aU, gU, pU) {
      let nU = tU % 2 ? 2 : 1;
      if (tU % 2 == aU % 2)
        for (let NU = uU, dU = 0; NU < FU;) {
          let uU = !0,
            AU = !1;
          if (dU == gU.length || NU < gU[dU].from) {
            let UU = iu[NU];
            UU != nU && (uU = !1, AU = 16 == UU)
          }
          let oU = uU || 1 != nU ? null : [],
            WU = uU ? tU : tU + 1,
            KU = NU;
          UU: for (;;)
            if (dU < gU.length && KU == gU[dU].from) {
              if (AU) break UU;
              let xU = gU[dU];
              if (!uU)
                for (let UU = xU.to, uU = dU + 1;;) {
                  if (UU == FU) break UU;
                  if (!(uU < gU.length && gU[uU].from == UU)) {
                    if (iu[UU] == nU) break UU;
                    break
                  }
                  UU = gU[uU++].to
                }
              if (dU++, oU) oU.push(xU);
              else {
                xU.from > NU && pU.push(new Cu(NU, xU.from, WU)), Gu(UU, xU.direction == Au != !(WU % 2) ? tU + 1 : tU, aU, xU.inner, xU.from, xU.to, pU), NU = xU.to
              }
              KU = xU.to
            } else {
              if (KU == FU || (uU ? iu[KU] != nU : iu[KU] == nU)) break;
              KU++
            } oU ? su(UU, NU, KU, tU + 1, aU, oU, pU) : NU < KU && pU.push(new Cu(NU, KU, WU)), NU = KU
        } else
          for (let NU = FU, dU = gU.length; NU > uU;) {
            let FU = !0,
              AU = !1;
            if (!dU || NU > gU[dU - 1].to) {
              let UU = iu[NU - 1];
              UU != nU && (FU = !1, AU = 16 == UU)
            }
            let oU = FU || 1 != nU ? null : [],
              WU = FU ? tU : tU + 1,
              KU = NU;
            UU: for (;;)
              if (dU && KU == gU[dU - 1].to) {
                if (AU) break UU;
                let xU = gU[--dU];
                if (!FU)
                  for (let UU = xU.from, FU = dU;;) {
                    if (UU == uU) break UU;
                    if (!FU || gU[FU - 1].to != UU) {
                      if (iu[UU - 1] == nU) break UU;
                      break
                    }
                    UU = gU[--FU].from
                  }
                if (oU) oU.push(xU);
                else {
                  xU.to < NU && pU.push(new Cu(xU.to, NU, WU)), Gu(UU, xU.direction == Au != !(WU % 2) ? tU + 1 : tU, aU, xU.inner, xU.from, xU.to, pU), NU = xU.from
                }
                KU = xU.from
              } else {
                if (KU == uU || (FU ? iu[KU - 1] != nU : iu[KU - 1] == nU)) break;
                KU--
              } oU ? su(UU, KU, NU, tU + 1, aU, oU, pU) : KU < NU && pU.push(new Cu(KU, NU, WU)), NU = KU
          }
    }

    function Gu(UU, uU, FU, tU, aU, gU, pU) {
      let nU = uU % 2 ? 2 : 1;
      ! function(UU, uU, FU, tU, aU) {
        for (let gU = 0; gU <= tU.length; gU++) {
          let pU = gU ? tU[gU - 1].to : uU,
            nU = gU < tU.length ? tU[gU].from : FU,
            NU = gU ? 256 : aU;
          for (let uU = pU, FU = NU, tU = NU; uU < nU; uU++) {
            let aU = bu(UU.charCodeAt(uU));
            512 == aU ? aU = FU : 8 == aU && 4 == tU && (aU = 16), iu[uU] = 4 == aU ? 2 : aU, 7 & aU && (tU = aU), FU = aU
          }
          for (let UU = pU, uU = NU, tU = NU; UU < nU; UU++) {
            let aU = iu[UU];
            if (128 == aU) UU < nU - 1 && uU == iu[UU + 1] && 24 & uU ? aU = iu[UU] = uU : iu[UU] = 256;
            else if (64 == aU) {
              let aU = UU + 1;
              for (; aU < nU && 64 == iu[aU];) aU++;
              let gU = UU && 8 == uU || aU < FU && 8 == iu[aU] ? 1 == tU ? 1 : 8 : 256;
              for (let uU = UU; uU < aU; uU++) iu[uU] = gU;
              UU = aU - 1
            } else 8 == aU && 1 == tU && (iu[UU] = 1);
            uU = aU, 7 & aU && (tU = aU)
          }
        }
      }(UU, aU, gU, tU, nU),
      function(UU, uU, FU, tU, aU) {
        let gU = 1 == aU ? 2 : 1;
        for (let pU = 0, nU = 0, NU = 0; pU <= tU.length; pU++) {
          let dU = pU ? tU[pU - 1].to : uU,
            AU = pU < tU.length ? tU[pU].from : FU;
          for (let uU, FU, tU, pU = dU; pU < AU; pU++)
            if (FU = Lu[uU = UU.charCodeAt(pU)])
              if (FU < 0) {
                for (let UU = nU - 3; UU >= 0; UU -= 3)
                  if (eu[UU + 1] == -FU) {
                    let uU = eu[UU + 2],
                      FU = 2 & uU ? aU : 4 & uU ? 1 & uU ? gU : aU : 0;
                    FU && (iu[pU] = iu[eu[UU]] = FU), nU = UU;
                    break
                  }
              } else {
                if (189 == eu.length) break;
                eu[nU++] = pU, eu[nU++] = uU, eu[nU++] = NU
              }
          else if (2 == (tU = iu[pU]) || 1 == tU) {
            let UU = tU == aU;
            NU = UU ? 0 : 1;
            for (let uU = nU - 3; uU >= 0; uU -= 3) {
              let FU = eu[uU + 2];
              if (2 & FU) break;
              if (UU) eu[uU + 2] |= 2;
              else {
                if (4 & FU) break;
                eu[uU + 2] |= 4
              }
            }
          }
        }
      }(UU, aU, gU, tU, nU),
      function(UU, uU, FU, tU) {
        for (let aU = 0, gU = tU; aU <= FU.length; aU++) {
          let pU = aU ? FU[aU - 1].to : UU,
            nU = aU < FU.length ? FU[aU].from : uU;
          for (let NU = pU; NU < nU;) {
            let pU = iu[NU];
            if (256 == pU) {
              let pU = NU + 1;
              for (;;)
                if (pU == nU) {
                  if (aU == FU.length) break;
                  pU = FU[aU++].to, nU = aU < FU.length ? FU[aU].from : uU
                } else {
                  if (256 != iu[pU]) break;
                  pU++
                } let dU = 1 == gU,
                AU = dU == (1 == (pU < uU ? iu[pU] : tU)) ? dU ? 1 : 2 : tU;
              for (let uU = pU, tU = aU, gU = tU ? FU[tU - 1].to : UU; uU > NU;) uU == gU && (uU = FU[--tU].from, gU = tU ? FU[tU - 1].to : UU), iu[--uU] = AU;
              NU = pU
            } else gU = pU, NU++
          }
        }
      }(aU, gU, tU, nU), su(UU, aU, gU, uU, FU, tU, pU)
    }

    function Pu(UU, uU, FU) {
      if (!UU) return [new Cu(0, 0, uU == ou ? 1 : 0)];
      if (uU == Au && !FU.length && !qu.test(UU)) return hu(UU.length);
      if (FU.length)
        for (; UU.length > iu.length;) iu[iu.length] = 256;
      let tU = [],
        aU = uU == Au ? 0 : 1;
      return Gu(UU, aU, aU, FU, 0, UU.length, tU), tU
    }

    function hu(UU) {
      return [new Cu(0, UU, 0)]
    }
    let Eu = "";

    function yu(UU, uU, FU, aU, gU) {
      var pU;
      let nU = aU.head - UU.from,
        NU = Cu.find(uU, nU, null !== (pU = aU.bidiLevel) && void 0 !== pU ? pU : -1, aU.assoc),
        dU = uU[NU],
        AU = dU.side(gU, FU);
      if (nU == AU) {
        let UU = NU += gU ? 1 : -1;
        if (UU < 0 || UU >= uU.length) return null;
        dU = uU[NU = UU], nU = dU.side(!gU, FU), AU = dU.side(gU, FU)
      }
      let oU = (0, tU.bb)(UU.text, nU, dU.forward(gU, FU));
      (oU < dU.from || oU > dU.to) && (oU = AU), Eu = UU.text.slice(Math.min(nU, oU), Math.max(nU, oU));
      let WU = NU == (gU ? uU.length - 1 : 0) ? null : uU[NU + (gU ? 1 : -1)];
      return WU && oU == AU && WU.level + (gU ? 0 : 1) < dU.level ? tU.l.cursor(WU.side(!gU, FU) + UU.from, WU.forward(gU, FU) ? 1 : -1, WU.level) : tU.l.cursor(oU + UU.from, dU.forward(gU, FU) ? -1 : 1, dU.level)
    }

    function cu(UU, uU, FU) {
      for (let tU = uU; tU < FU; tU++) {
        let uU = bu(UU.charCodeAt(tU));
        if (1 == uU) return Au;
        if (2 == uU || 4 == uU) return ou
      }
      return Au
    }
    const zu = tU.q.define(),
      Ju = tU.q.define(),
      Su = tU.q.define(),
      Zu = tU.q.define(),
      ju = tU.q.define(),
      Qu = tU.q.define(),
      ru = tU.q.define(),
      Iu = tU.q.define(),
      ku = tU.q.define(),
      Bu = tU.q.define({
        combine: UU => UU.some((UU => UU))
      }),
      Mu = tU.q.define({
        combine: UU => UU.some((UU => UU))
      }),
      Xu = tU.q.define();
    class Ru {
      constructor(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = UU, this.y = uU, this.x = FU, this.yMargin = tU, this.xMargin = aU, this.isSnapshot = gU
      }
      map(UU) {
        return UU.empty ? this : new Ru(this.range.map(UU), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(UU) {
        return this.range.to <= UU.doc.length ? this : new Ru(tU.l.cursor(UU.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const fu = tU.J.define({
        map: (UU, uU) => UU.map(uU)
      }),
      lu = tU.J.define();

    function Ou(UU, uU, FU) {
      let tU = UU.facet(Zu);
      tU.length ? tU[0](uU) : window.onerror && window.onerror(String(uU), FU, void 0, void 0, uU) || (FU ? console.error(FU + ":", uU) : console.error(uU))
    }
    const Tu = tU.q.define({
      combine: UU => !UU.length || UU[0]
    });
    let Hu = 0;
    const mu = tU.q.define({
      combine: UU => UU.filter(((uU, FU) => {
        for (let tU = 0; tU < FU; tU++)
          if (UU[tU].plugin == uU.plugin) return !1;
        return !0
      }))
    });
    class wu {
      constructor(UU, uU, FU, tU, aU) {
        this.id = UU, this.create = uU, this.domEventHandlers = FU, this.domEventObservers = tU, this.baseExtensions = aU(this), this.extension = this.baseExtensions.concat(mu.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(UU) {
        return this.baseExtensions.concat(mu.of({
          plugin: this,
          arg: UU
        }))
      }
      static define(UU, uU) {
        const {
          eventHandlers: FU,
          eventObservers: tU,
          provide: aU,
          WF: gU
        } = uU || {};
        return new wu(Hu++, UU, FU, tU, (UU => {
          let uU = [];
          return gU && uU.push(UF.of((uU => {
            let FU = uU.plugin(UU);
            return FU ? gU(FU) : SU.none
          }))), aU && uU.push(aU(UU)), uU
        }))
      }
      static fromClass(UU, uU) {
        return wu.define(((uU, FU) => new UU(uU, FU)), uU)
      }
    }
    class Yu {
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
            } catch (uU) {
              if (Ou(UU.state, uU, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (FU) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(UU, this.spec.arg)
        } catch (uU) {
          Ou(UU.state, uU, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(UU) {
        var uU;
        if (null === (uU = this.value) || void 0 === uU ? void 0 : uU.destroy) try {
          this.value.destroy()
        } catch (FU) {
          Ou(UU.state, FU, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const Vu = tU.q.define(),
      Du = tU.q.define(),
      UF = tU.q.define(),
      uF = tU.q.define(),
      FF = tU.q.define(),
      tF = tU.q.define(),
      aF = tU.q.define();

    function gF(UU, uU) {
      let FU = UU.state.facet(aF);
      if (!FU.length) return FU;
      let aU = FU.map((uU => uU instanceof Function ? uU(UU) : uU)),
        gU = [];
      return tU.E.spans(aU, uU.from, uU.to, {
        point() {},
        span(UU, FU, tU, aU) {
          let pU = UU - uU.from,
            nU = FU - uU.from,
            NU = gU;
          for (let gU = tU.length - 1; gU >= 0; gU--, aU--) {
            let UU, FU = tU[gU].spec.bidiIsolate;
            if (null == FU && (FU = cu(uU.text, pU, nU)), aU > 0 && NU.length && (UU = NU[NU.length - 1]).to == pU && UU.direction == FU) UU.to = nU, NU = UU.inner;
            else {
              let UU = {
                from: pU,
                to: nU,
                direction: FU,
                inner: []
              };
              NU.push(UU), NU = UU.inner
            }
          }
        }
      }), gU
    }
    const pF = tU.q.define();

    function nF(UU) {
      let uU = 0,
        FU = 0,
        tU = 0,
        aU = 0;
      for (let gU of UU.state.facet(pF)) {
        let pU = gU(UU);
        pU && (null != pU.left && (uU = Math.max(uU, pU.left)), null != pU.right && (FU = Math.max(FU, pU.right)), null != pU.top && (tU = Math.max(tU, pU.top)), null != pU.bottom && (aU = Math.max(aU, pU.bottom)))
      }
      return {
        left: uU,
        right: FU,
        top: tU,
        bottom: aU
      }
    }
    const NF = tU.q.define();
    class dF {
      constructor(UU, uU, FU, tU) {
        this.fromA = UU, this.toA = uU, this.fromB = FU, this.toB = tU
      }
      join(UU) {
        return new dF(Math.min(this.fromA, UU.fromA), Math.max(this.toA, UU.toA), Math.min(this.fromB, UU.fromB), Math.max(this.toB, UU.toB))
      }
      addToSet(UU) {
        let uU = UU.length,
          FU = this;
        for (; uU > 0; uU--) {
          let tU = UU[uU - 1];
          if (!(tU.fromA > FU.toA)) {
            if (tU.toA < FU.fromA) break;
            FU = FU.join(tU), UU.splice(uU - 1, 1)
          }
        }
        return UU.splice(uU, 0, FU), UU
      }
      static extendWithRanges(UU, uU) {
        if (0 == uU.length) return UU;
        let FU = [];
        for (let tU = 0, aU = 0, gU = 0;;) {
          let pU = tU < UU.length ? UU[tU].fromB : 1e9,
            nU = aU < uU.length ? uU[aU] : 1e9,
            NU = Math.min(pU, nU);
          if (1e9 == NU) break;
          let dU = NU + gU,
            AU = NU,
            oU = dU;
          for (;;)
            if (aU < uU.length && uU[aU] <= AU) {
              let FU = uU[aU + 1];
              aU += 2, AU = Math.max(AU, FU);
              for (let uU = tU; uU < UU.length && UU[uU].fromB <= AU; uU++) gU = UU[uU].toA - UU[uU].toB;
              oU = Math.max(oU, FU + gU)
            } else {
              if (!(tU < UU.length && UU[tU].fromB <= AU)) break;
              {
                let uU = UU[tU++];
                AU = Math.max(AU, uU.toB), oU = Math.max(oU, uU.toA), gU = uU.toA - uU.toB
              }
            } FU.push(new dF(dU, oU, NU, AU))
        }
        return FU
      }
    }
    class AF {
      constructor(UU, uU, FU) {
        this.view = UU, this.state = uU, this.transactions = FU, this.flags = 0, this.startState = UU.state, this.changes = tU.ChangeSet.empty(this.startState.doc.length);
        for (let tU of FU) this.changes = this.changes.compose(tU.changes);
        let aU = [];
        this.changes.iterChangedRanges(((UU, uU, FU, tU) => aU.push(new dF(UU, uU, FU, tU)))), this.changedRanges = aU
      }
      static create(UU, uU, FU) {
        return new AF(UU, uU, FU)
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
    const oF = [];
    class WF {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = UU, this.length = uU, this.flags = FU, this.parent = null, UU.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return oF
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
          UU && function(UU, uU) {
            for (let FU = UU.attributes.length - 1; FU >= 0; FU--) {
              let tU = UU.attributes[FU].name;
              null == uU[tU] && UU.removeAttribute(tU)
            }
            for (let FU in uU) {
              let tU = uU[FU];
              "style" == FU ? UU.style.cssText = tU : UU.getAttribute(FU) != tU && UU.setAttribute(FU, tU)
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
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let FU of this.children) {
          if (FU == UU) return uU;
          uU += FU.length + FU.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(UU) {
        return this.posBefore(UU) + UU.length
      }
      covers(UU) {
        return !0
      }
      coordsIn(UU, uU) {
        return null
      }
      domPosFor(UU, uU) {
        let FU = lU(this.dom),
          tU = this.length ? UU > 0 : uU > 0;
        return new Nu(this.parent.dom, FU + (tU ? 1 : 0), 0 == UU || UU == this.length)
      }
      markDirty(UU) {
        this.flags &= -3, UU && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let UU = this; UU; UU = UU.parent)
          if (UU instanceof LF) return UU;
        return null
      }
      static get(UU) {
        return UU.cmTile
      }
    }
    class KF extends WF {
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
        let uU, FU = this.dom,
          tU = null,
          aU = (null === UU || void 0 === UU ? void 0 : UU.node) == FU ? UU : null,
          gU = 0;
        for (let pU of this.children) {
          if (pU.sync(UU), gU += pU.length + pU.breakAfter, uU = tU ? tU.nextSibling : FU.firstChild, aU && uU != pU.dom && (aU.written = !0), pU.dom.parentNode == FU)
            for (; uU && uU != pU.dom;) uU = xF(uU);
          else FU.insertBefore(pU.dom, uU);
          tU = pU.dom
        }
        for (uU = tU ? tU.nextSibling : FU.firstChild, aU && uU && (aU.written = !0); uU;) uU = xF(uU);
        this.length = gU
      }
    }

    function xF(UU) {
      let uU = UU.nextSibling;
      return UU.parentNode.removeChild(UU), uU
    }
    class LF extends KF {
      constructor(UU, uU) {
        super(uU), this.view = UU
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
          let uU = WF.get(UU);
          if (uU && this.owns(uU)) return uU;
          UU = UU.parentNode
        }
      }
      blockTiles(UU) {
        for (let uU = [], FU = this, tU = 0, aU = 0;;)
          if (tU == FU.children.length) {
            if (!uU.length) return;
            FU = FU.parent, FU.breakAfter && aU++, tU = uU.pop()
          } else {
            let gU = FU.children[tU++];
            if (gU instanceof eF) uU.push(tU), FU = gU, tU = 0;
            else {
              let uU = aU + gU.length,
                FU = UU(gU, aU);
              if (void 0 !== FU) return FU;
              aU = uU + gU.breakAfter
            }
          }
      }
      resolveBlock(UU, uU) {
        let FU, tU, aU = -1,
          gU = -1;
        if (this.blockTiles(((pU, nU) => {
            let NU = nU + pU.length;
            if (UU >= nU && UU <= NU) {
              if (pU.isWidget() && uU >= -1 && uU <= 1) {
                if (32 & pU.flags) return !0;
                16 & pU.flags && (FU = void 0)
              }(nU < UU || UU == NU && (uU < -1 ? pU.length : pU.covers(1))) && (!FU || !pU.isWidget() && FU.isWidget()) && (FU = pU, aU = UU - nU), (NU > UU || UU == nU && (uU > 1 ? pU.length : pU.covers(-1))) && (!tU || !pU.isWidget() && tU.isWidget()) && (tU = pU, gU = UU - nU)
            }
          })), !FU && !tU) throw new Error("No tile at position " + UU);
        return FU && uU < 0 || !tU ? {
          tile: FU,
          offset: aU
        } : {
          tile: tU,
          offset: gU
        }
      }
    }
    class eF extends KF {
      constructor(UU, uU) {
        super(UU), this.wrapper = uU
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
      static of (UU, uU) {
        let FU = new eF(uU || document.createElement(UU.tagName), UU);
        return uU || (FU.flags |= 4), FU
      }
    }
    class bF extends KF {
      constructor(UU, uU) {
        super(UU), this.attrs = uU
      }
      isLine() {
        return !0
      }
      static start(UU, uU, FU) {
        let tU = new bF(uU || document.createElement("div"), UU);
        return uU && FU || (tU.flags |= 4), tU
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(UU, uU, FU) {
        let tU = null,
          aU = -1,
          gU = null,
          pU = -1;
        ! function UU(nU, NU) {
          for (let dU = 0, AU = 0; dU < nU.children.length && AU <= NU; dU++) {
            let oU = nU.children[dU],
              WU = AU + oU.length;
            WU >= NU && (oU.isComposite() ? UU(oU, NU - AU) : (!gU || gU.isHidden && (uU > 0 || FU && qF(gU, oU))) && (WU > NU || 32 & oU.flags) ? (gU = oU, pU = NU - AU) : (AU < NU || 16 & oU.flags && !oU.isHidden) && (tU = oU, aU = NU - AU)), AU = WU
          }
        }(this, UU);
        let nU = (uU < 0 ? tU : gU) || tU || gU;
        return nU ? {
          tile: nU,
          offset: nU == tU ? aU : pU
        } : null
      }
      coordsIn(UU, uU) {
        let FU = this.resolveInline(UU, uU, !0);
        return FU ? FU.tile.coordsIn(Math.max(0, FU.offset), uU) : function(UU) {
          let uU = UU.dom.lastChild;
          if (!uU) return UU.dom.getBoundingClientRect();
          let FU = RU(uU);
          return FU[FU.length - 1] || null
        }(this)
      }
      domIn(UU, uU) {
        let FU = this.resolveInline(UU, uU);
        if (FU) {
          let {
            tile: UU,
            offset: tU
          } = FU;
          if (this.dom.contains(UU.dom)) return UU.isText() ? new Nu(UU.dom, Math.min(UU.dom.nodeValue.length, tU)) : UU.domPosFor(tU, 16 & UU.flags ? 1 : 32 & UU.flags ? -1 : uU);
          let aU = FU.tile.parent,
            gU = !1;
          for (let uU of aU.children) {
            if (gU) return new Nu(uU.dom, 0);
            uU == FU.tile && (gU = !0)
          }
        }
        return new Nu(this.dom, 0)
      }
    }

    function qF(UU, uU) {
      let FU = UU.coordsIn(0, 1),
        tU = uU.coordsIn(0, 1);
      return FU && tU && tU.top < FU.bottom
    }
    class CF extends KF {
      constructor(UU, uU) {
        super(UU), this.mark = uU
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (UU, uU) {
        let FU = new CF(uU || document.createElement(UU.tagName), UU);
        return uU || (FU.flags |= 4), FU
      }
    }
    class vF extends WF {
      constructor(UU, uU) {
        super(UU, uU.length), this.text = uU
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
      coordsIn(UU, uU) {
        let FU = this.dom.nodeValue.length;
        UU > FU && (UU = FU);
        let tU = UU,
          aU = UU,
          gU = 0;
        0 == UU && uU < 0 || UU == FU && uU >= 0 ? GU.chrome || GU.gecko || (UU ? (tU--, gU = 1) : aU < FU && (aU++, gU = -1)) : uU < 0 ? tU-- : aU < FU && aU++;
        let pU = tu(this.dom, tU, aU).getClientRects();
        if (!pU.length) return null;
        let nU = pU[(gU ? gU < 0 : uU >= 0) ? 0 : pU.length - 1];
        return GU.safari && !gU && 0 == nU.width && (nU = Array.prototype.find.call(pU, (UU => UU.width)) || nU), gU ? mU(nU, gU < 0) : nU || null
      }
      static of (UU, uU) {
        let FU = new vF(uU || document.createTextNode(UU), UU);
        return uU || (FU.flags |= 2), FU
      }
    }
    class iF extends WF {
      constructor(UU, uU, FU, tU) {
        super(UU, uU, tU), this.widget = FU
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
      coordsIn(UU, uU) {
        return this.coordsInWidget(UU, uU, !1)
      }
      coordsInWidget(UU, uU, FU) {
        let tU = this.widget.coordsAt(this.dom, UU, uU);
        if (tU) return tU;
        if (FU) return mU(this.dom.getBoundingClientRect(), this.length ? 0 == UU : uU <= 0);
        {
          let uU = this.dom.getClientRects(),
            FU = null;
          if (!uU.length) return null;
          let tU = !!(16 & this.flags) || !(32 & this.flags) && UU > 0;
          for (let aU = tU ? uU.length - 1 : 0; FU = uU[aU], !(UU > 0 ? 0 == aU : aU == uU.length - 1 || FU.top < FU.bottom); aU += tU ? -1 : 1);
          return mU(FU, !tU)
        }
      }
      get overrideDOMText() {
        if (!this.length) return tU.Q.empty;
        let {
          root: UU
        } = this;
        if (!UU) return tU.Q.empty;
        let uU = this.posAtStart;
        return UU.view.state.doc.slice(uU, uU + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (UU, uU, FU, tU, aU) {
        return aU || (aU = UU.toDOM(uU), UU.editable || (aU.contentEditable = "false")), new iF(aU, FU, UU, tU)
      }
    }
    class sF extends WF {
      constructor(UU) {
        let uU = document.createElement("img");
        uU.className = "cm-widgetBuffer", uU.setAttribute("aria-hidden", "true"), super(uU, 0, UU)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return tU.Q.empty
      }
      coordsIn(UU) {
        return this.dom.getBoundingClientRect()
      }
    }
    class GF {
      constructor(UU) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = UU
      }
      advance(UU, uU, FU) {
        let {
          tile: tU,
          index: aU,
          beforeBreak: gU,
          parents: pU
        } = this;
        for (; UU || uU > 0;)
          if (tU.isComposite())
            if (gU) {
              if (!UU) break;
              FU && FU.break(), UU--, gU = !1
            } else if (aU == tU.children.length) {
          if (!UU && !pU.length) break;
          FU && FU.leave(tU), gU = !!tU.breakAfter, ({
            tile: tU,
            index: aU
          } = pU.pop()), aU++
        } else {
          let nU = tU.children[aU],
            NU = nU.breakAfter;
          !(uU > 0 ? nU.length <= UU : nU.length < UU) || FU && !1 === FU.skip(nU, 0, nU.length) && nU.isComposite ? (pU.push({
            tile: tU,
            index: aU
          }), tU = nU, aU = 0, FU && nU.isComposite() && FU.enter(nU)) : (gU = !!NU, aU++, UU -= nU.length)
        } else if (aU == tU.length) gU = !!tU.breakAfter, ({
          tile: tU,
          index: aU
        } = pU.pop()), aU++;
        else {
          if (!UU) break;
          {
            let uU = Math.min(UU, tU.length - aU);
            FU && FU.skip(tU, aU, aU + uU), UU -= uU, aU += uU
          }
        }
        return this.tile = tU, this.index = aU, this.beforeBreak = gU, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class PF {
      constructor(UU, uU, FU, tU) {
        this.from = UU, this.to = uU, this.wrapper = FU, this.rank = tU
      }
    }
    class hF {
      constructor(UU, uU, FU) {
        this.cache = UU, this.root = uU, this.blockWrappers = FU, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(UU, uU, FU, tU) {
        var aU;
        this.flushBuffer();
        let gU = this.ensureMarks(uU, FU),
          pU = gU.lastChild;
        if (pU && pU.isText() && !(8 & pU.flags) && pU.length + UU.length < 512) {
          this.cache.reused.set(pU, 2), (gU.children[gU.children.length - 1] = new vF(pU.dom, pU.text + UU)).parent = gU
        } else gU.append(tU || vF.of(UU, null === (aU = this.cache.find(vF)) || void 0 === aU ? void 0 : aU.dom));
        this.pos += UU.length, this.afterWidget = null
      }
      addComposition(UU, uU) {
        let FU = this.curLine;
        FU.dom != uU.line.dom && (FU.setDOM(this.cache.reused.has(uU.line) ? ZF(uU.line.dom) : uU.line.dom), this.cache.reused.set(uU.line, 2));
        let tU = FU;
        for (let pU = uU.marks.length - 1; pU >= 0; pU--) {
          let UU = uU.marks[pU],
            FU = tU.lastChild;
          if (FU instanceof CF && FU.mark.eq(UU.mark)) FU.dom != UU.dom && FU.setDOM(ZF(UU.dom)), tU = FU;
          else {
            if (this.cache.reused.get(UU)) {
              let uU = WF.get(UU.dom);
              uU && uU.setDOM(ZF(UU.dom))
            }
            let uU = CF.of(UU.mark, UU.dom);
            tU.append(uU), tU = uU
          }
          this.cache.reused.set(UU, 2)
        }
        let aU = WF.get(UU.text);
        aU && this.cache.reused.set(aU, 2);
        let gU = new vF(UU.text, UU.text.nodeValue);
        gU.flags |= 8, tU.append(gU)
      }
      addInlineWidget(UU, uU, FU) {
        let tU = this.afterWidget && 48 & UU.flags && (48 & this.afterWidget.flags) == (48 & UU.flags);
        tU || this.flushBuffer();
        let aU = this.ensureMarks(uU, FU);
        tU || 16 & UU.flags || aU.append(this.getBuffer(1)), aU.append(UU), this.pos += UU.length, this.afterWidget = UU
      }
      addMark(UU, uU, FU) {
        this.flushBuffer(), this.ensureMarks(uU, FU).append(UU), this.pos += UU.length, this.afterWidget = null
      }
      addBlockWidget(UU) {
        this.getBlockPos().append(UU), this.pos += UU.length, this.lastBlock = UU, this.endLine()
      }
      continueWidget(UU) {
        (this.afterWidget || this.lastBlock).length += UU, this.pos += UU
      }
      addLineStart(UU, uU) {
        var FU;
        UU || (UU = SF);
        let tU = bF.start(UU, uU || (null === (FU = this.cache.find(bF)) || void 0 === FU ? void 0 : FU.dom), !!uU);
        this.getBlockPos().append(this.lastBlock = this.curLine = tU)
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
      ensureMarks(UU, uU) {
        var FU;
        let tU = this.curLine;
        for (let aU = UU.length - 1; aU >= 0; aU--) {
          let gU, pU = UU[aU];
          if (uU > 0 && (gU = tU.lastChild) && gU instanceof CF && gU.mark.eq(pU)) tU = gU, uU--;
          else {
            let UU = CF.of(pU, null === (FU = this.cache.find(CF, (UU => UU.mark.eq(pU)))) || void 0 === FU ? void 0 : FU.dom);
            tU.append(UU), tU = UU, uU = 0
          }
        }
        return tU
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let UU = this.curLine.lastChild;
          UU && JF(this.curLine, !1) && ("BR" == UU.dom.nodeName || !UU.isWidget() || GU.ios && JF(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(QF, 0, 32) || new iF(QF.toDOM(), 0, QF, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let UU = this.wrappers.length - 1; UU >= 0; UU--) this.wrappers[UU].to < this.pos && this.wrappers.splice(UU, 1);
        for (let UU = this.blockWrappers; UU.value && UU.from <= this.pos; UU.next())
          if (UU.to >= this.pos) {
            let uU = new PF(UU.from, UU.to, UU.value, UU.rank),
              FU = this.wrappers.length;
            for (; FU > 0 && (this.wrappers[FU - 1].rank - uU.rank || this.wrappers[FU - 1].to - uU.to) < 0;) FU--;
            this.wrappers.splice(FU, 0, uU)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var UU;
        this.updateBlockWrappers();
        let uU = this.root;
        for (let FU of this.wrappers) {
          let tU = uU.lastChild;
          if (FU.from < this.pos && tU instanceof eF && tU.wrapper.eq(FU.wrapper)) uU = tU;
          else {
            let tU = eF.of(FU.wrapper, null === (UU = this.cache.find(eF, (UU => UU.wrapper.eq(FU.wrapper)))) || void 0 === UU ? void 0 : UU.dom);
            uU.append(tU), uU = tU
          }
        }
        return uU
      }
      blockPosCovered() {
        let UU = this.lastBlock;
        return null != UU && !UU.breakAfter && (!UU.isWidget() || (160 & UU.flags) > 0)
      }
      getBuffer(UU) {
        let uU = 2 | (UU < 0 ? 16 : 32),
          FU = this.cache.find(sF, void 0, 1);
        return FU && (FU.flags = uU), FU || new sF(uU)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class EF {
      constructor(UU) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = UU.iter()
      }
      skip(UU) {
        this.textOff + UU <= this.text.length ? this.textOff += UU : (this.skipCount += UU - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(UU) {
        if (this.textOff == this.text.length) {
          let {
            value: uU,
            lineBreak: FU,
            done: tU
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, tU) throw new Error("Ran out of text content when drawing inline views");
          this.text = uU;
          let aU = this.textOff = Math.min(UU, uU.length);
          return FU ? null : uU.slice(0, aU)
        }
        let uU = Math.min(this.text.length, this.textOff + UU),
          FU = this.text.slice(this.textOff, uU);
        return this.textOff = uU, FU
      }
    }
    const yF = [iF, bF, vF, CF, sF, eF, LF];
    for (let Zp = 0; Zp < yF.length; Zp++) yF[Zp].bucket = Zp;
    class cF {
      constructor(UU) {
        this.view = UU, this.buckets = yF.map((() => [])), this.index = yF.map((() => 0)), this.reused = new Map
      }
      add(UU) {
        let uU = UU.constructor.bucket,
          FU = this.buckets[uU];
        FU.length < 6 ? FU.push(UU) : FU[this.index[uU] = (this.index[uU] + 1) % 6] = UU
      }
      find(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          tU = UU.bucket,
          aU = this.buckets[tU],
          gU = this.index[tU];
        for (let pU = aU.length - 1; pU >= 0; pU--) {
          let UU = (pU + gU) % aU.length,
            nU = aU[UU];
          if ((!uU || uU(nU)) && !this.reused.has(nU)) return aU.splice(UU, 1), UU < gU && this.index[tU]--, this.reused.set(nU, FU), nU
        }
        return null
      }
      findWidget(UU, uU, FU) {
        let tU = this.buckets[0];
        if (tU.length)
          for (let aU = 0, gU = 0;; aU++) {
            if (aU == tU.length) {
              if (gU) return null;
              gU = 1, aU = 0
            }
            let pU = tU[aU];
            if (!this.reused.has(pU) && (0 == gU ? pU.widget.compare(UU) : pU.widget.constructor == UU.constructor && UU.updateDOM(pU.dom, this.view, pU.widget))) return tU.splice(aU, 1), aU < this.index[0] && this.index[0]--, pU.widget == UU && pU.length == uU && (497 & pU.flags) == FU ? (this.reused.set(pU, 1), pU) : (this.reused.set(pU, 2), new iF(pU.dom, uU, UU, -498 & pU.flags | FU))
          }
      }
      reuse(UU) {
        return this.reused.set(UU, 1), UU
      }
      maybeReuse(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(UU)) return this.reused.set(UU, uU), UU.dom
      }
      clear() {
        for (let UU = 0; UU < this.buckets.length; UU++) this.buckets[UU].length = this.index[UU] = 0
      }
    }
    class zF {
      constructor(UU, uU, FU, aU, gU) {
        this.view = UU, this.WF = aU, this.disallowBlockEffectsFor = gU, this.openWidget = !1, this.openMarks = 0, this.cache = new cF(UU), this.text = new EF(UU.state.doc), this.builder = new hF(this.cache, new LF(UU, UU.contentDOM), tU.E.iter(FU)), this.cache.reused.set(uU, 2), this.old = new GF(uU), this.reuseWalker = {
          skip: (UU, uU, FU) => {
            if (this.cache.add(UU), UU.isComposite()) return !1
          },
          enter: UU => this.cache.add(UU),
          leave: () => {},
          break: () => {}
        }
      }
      run(UU, uU) {
        let FU = uU && this.getCompositionContext(uU.text);
        for (let tU = 0, aU = 0, gU = 0;;) {
          let pU = gU < UU.length ? UU[gU++] : null,
            nU = pU ? pU.fromA : this.old.root.length;
          if (nU > tU) {
            let UU = nU - tU;
            this.preserve(UU, !gU, !pU), tU = nU, aU += UU
          }
          if (!pU) break;
          uU && pU.fromA <= uU.range.fromA && pU.toA >= uU.range.toA ? (this.forward(pU.fromA, uU.range.fromA, uU.range.fromA < uU.range.toA ? 1 : -1), this.emit(aU, uU.range.fromB), this.cache.clear(), this.builder.addComposition(uU, FU), this.text.skip(uU.range.toB - uU.range.fromB), this.forward(uU.range.fromA, pU.toA), this.emit(uU.range.toB, pU.toB)) : (this.forward(pU.fromA, pU.toA), this.emit(aU, pU.toB)), aU = pU.toB, tU = pU.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(UU, uU, FU) {
        let tU = function(UU) {
            let uU = [];
            for (let FU = UU.parents.length; FU > 1; FU--) {
              let tU = FU == UU.parents.length ? UU.tile : UU.parents[FU].tile;
              tU instanceof CF && uU.push(tU.mark)
            }
            return uU
          }(this.old),
          aU = this.openMarks;
        this.old.advance(UU, FU ? 1 : -1, {
          skip: (UU, uU, FU) => {
            if (UU.isWidget())
              if (this.openWidget) this.builder.continueWidget(FU - uU);
              else {
                let gU = FU > 0 || uU < UU.length ? iF.of(UU.widget, this.view, FU - uU, 496 & UU.flags, this.cache.maybeReuse(UU)) : this.cache.reuse(UU);
                256 & gU.flags ? (gU.flags &= -2, this.builder.addBlockWidget(gU)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(gU, tU, aU), aU = tU.length)
              }
            else if (UU.isText()) this.builder.ensureLine(null), uU || FU != UU.length || this.cache.reused.has(UU) ? (this.cache.add(UU), this.builder.addText(UU.text.slice(uU, FU), tU, aU)) : this.builder.addText(UU.text, tU, aU, this.cache.reuse(UU)), aU = tU.length;
            else if (UU.isLine()) UU.flags &= -2, this.cache.reused.set(UU, 1), this.builder.addLine(UU);
            else if (UU instanceof sF) this.cache.add(UU);
            else {
              if (!(UU instanceof CF)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(UU, tU, aU), this.cache.reused.set(UU, 1), aU = tU.length
            }
            this.openWidget = !1
          },
          enter: UU => {
            UU.isLine() ? this.builder.addLineStart(UU.attrs, this.cache.maybeReuse(UU)) : (this.cache.add(UU), UU instanceof CF && tU.unshift(UU.mark)), this.openWidget = !1
          },
          leave: UU => {
            UU.isLine() ? tU.length && (tU.length = aU = 0) : UU instanceof CF && (tU.shift(), aU = Math.min(aU, tU.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(UU)
      }
      emit(UU, uU) {
        let FU = null,
          aU = this.builder,
          gU = 0,
          pU = tU.E.spans(this.WF, UU, uU, {
            point: (UU, uU, tU, pU, nU, NU) => {
              if (tU instanceof QU) {
                if (this.disallowBlockEffectsFor[NU]) {
                  if (tU.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (uU > this.view.state.doc.lineAt(UU).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (gU = pU.length, nU > pU.length) aU.continueWidget(uU - UU);
                else {
                  let gU = tU.widget || (tU.block ? jF.block : jF.inline),
                    NU = function(UU) {
                      let uU = UU.isReplace ? (UU.startSide < 0 ? 64 : 0) | (UU.endSide > 0 ? 128 : 0) : UU.startSide > 0 ? 32 : 16;
                      UU.block && (uU |= 256);
                      return uU
                    }(tU),
                    dU = this.cache.findWidget(gU, uU - UU, NU) || iF.of(gU, this.view, uU - UU, NU);
                  tU.block ? (tU.startSide > 0 && aU.addLineStartIfNotCovered(FU), aU.addBlockWidget(dU)) : (aU.ensureLine(FU), aU.addInlineWidget(dU, pU, nU))
                }
                FU = null
              } else FU = function(UU, uU) {
                let FU = uU.spec.attributes,
                  tU = uU.spec.class;
                if (!FU && !tU) return UU;
                UU || (UU = {
                  class: "cm-line"
                });
                FU && PU(FU, UU);
                tU && (UU.class += " " + tU);
                return UU
              }(FU, tU);
              uU > UU && this.text.skip(uU - UU)
            },
            span: (UU, uU, tU, gU) => {
              for (let pU = UU; pU < uU;) {
                let nU = this.text.next(Math.min(512, uU - pU));
                null == nU ? (aU.addLineStartIfNotCovered(FU), aU.addBreak(), pU++) : (aU.ensureLine(FU), aU.addText(nU, tU, pU == UU ? gU : tU.length), pU += nU.length), FU = null
              }
            }
          });
        aU.addLineStartIfNotCovered(FU), this.openWidget = pU > gU, this.openMarks = pU
      }
      forward(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        uU - UU <= 10 ? this.old.advance(uU - UU, FU, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(uU - UU - 10, -1), this.old.advance(5, FU, this.reuseWalker))
      }
      getCompositionContext(UU) {
        let uU = [],
          FU = null;
        for (let tU = UU.parentNode;; tU = tU.parentNode) {
          let UU = WF.get(tU);
          if (tU == this.view.contentDOM) break;
          UU instanceof CF ? uU.push(UU) : (null === UU || void 0 === UU ? void 0 : UU.isLine()) ? FU = UU : UU instanceof eF || ("DIV" != tU.nodeName || FU || tU == this.view.contentDOM ? FU || uU.push(CF.of(new ZU({
            tagName: tU.nodeName.toLowerCase(),
            attributes: cU(tU)
          }), tU)) : FU = new bF(tU, SF))
        }
        return {
          line: FU,
          marks: uU
        }
      }
    }

    function JF(UU, uU) {
      let FU = UU => {
        for (let tU of UU.children)
          if ((uU ? tU.isText() : tU.length) || FU(tU)) return !0;
        return !1
      };
      return FU(UU)
    }
    const SF = {
      class: "cm-line"
    };

    function ZF(UU) {
      let uU = WF.get(UU);
      return uU && uU.setDOM(UU.cloneNode()), UU
    }
    class jF extends zU {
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
    jF.inline = new jF("span"), jF.block = new jF("div");
    const QF = new class extends zU {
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
    class rF {
      constructor(UU) {
        this.view = UU, this.WF = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = SU.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new LF(UU, UU.contentDOM), this.updateInner([new dF(0, 0, 0, UU.state.doc.length)], null)
      }
      update(UU) {
        var uU;
        let FU = UU.changedRanges;
        this.minWidth > 0 && FU.length && (FU.every((UU => {
          let {
            fromA: uU,
            toA: FU
          } = UU;
          return FU < this.minWidthFrom || uU > this.minWidthTo
        })) ? (this.minWidthFrom = UU.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = UU.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(UU);
        let aU = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (uU = this.domChanged) || void 0 === uU ? void 0 : uU.newSel) ? aU = this.domChanged.newSel.head : function(UU, uU) {
          let FU = !1;
          uU && UU.iterChangedRanges(((UU, tU) => {
            UU < uU.to && tU > uU.from && (FU = !0)
          }));
          return FU
        }(UU.changes, this.hasComposition) || UU.selectionSet || (aU = UU.state.selection.main.head));
        let gU = aU > -1 ? function(UU, uU, FU) {
          let tU = kF(UU, FU);
          if (!tU) return null;
          let {
            node: aU,
            from: gU,
            to: pU
          } = tU, nU = aU.nodeValue;
          if (/[\n\r]/.test(nU)) return null;
          if (UU.state.doc.sliceString(tU.from, tU.to) != nU) return null;
          let NU = uU.invertedDesc;
          return {
            range: new dF(NU.mapPos(gU), NU.mapPos(pU), gU, pU),
            text: aU
          }
        }(this.view, UU.changes, aU) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: uU,
            to: tU
          } = this.hasComposition;
          FU = new dF(uU, tU, UU.changes.mapPos(uU, -1), UU.changes.mapPos(tU, 1)).addToSet(FU.slice())
        }
        this.hasComposition = gU ? {
          from: gU.range.fromB,
          to: gU.range.toB
        } : null, (GU.ie || GU.chrome) && !gU && UU && UU.state.doc.lines != UU.startState.doc.lines && (this.forceSelection = !0);
        let pU = this.WF,
          nU = this.blockWrappers;
        this.updateDeco();
        let NU = function(UU, uU, FU) {
          let aU = new BF;
          return tU.E.compare(UU, uU, FU, aU), aU.changes
        }(pU, this.WF, UU.changes);
        NU.length && (FU = dF.extendWithRanges(FU, NU));
        let dU = function(UU, uU, FU) {
          let aU = new MF;
          return tU.E.compare(UU, uU, FU, aU), aU.changes
        }(nU, this.blockWrappers, UU.changes);
        return dU.length && (FU = dF.extendWithRanges(FU, dU)), gU && !FU.some((UU => UU.fromA <= gU.range.fromA && UU.toA >= gU.range.toA)) && (FU = gU.range.addToSet(FU.slice())), !(2 & this.tile.flags && 0 == FU.length) && (this.updateInner(FU, gU), UU.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(UU, uU) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: FU
        } = this.view;
        FU.ignore((() => {
          if (uU || UU.length) {
            let FU = this.tile,
              tU = new zF(this.view, FU, this.blockWrappers, this.WF, this.dynamicDecorationMap);
            uU && WF.get(uU.text) && tU.cache.reused.set(WF.get(uU.text), 2), this.tile = tU.run(UU, uU), IF(FU, tU.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let tU = GU.chrome || GU.ios ? {
            node: FU.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(tU), !tU || !tU.written && FU.selectionRange.focusNode == tU.node && this.tile.dom.contains(tU.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let tU = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let aU of this.tile.children) aU.isWidget() && aU.widget instanceof XF && tU.push(aU.dom);
        FU.updateGaps(tU)
      }
      updateEditContextFormatting(UU) {
        this.editContextFormatting = this.editContextFormatting.map(UU.changes);
        for (let uU of UU.transactions)
          for (let UU of uU.effects) UU.is(lu) && (this.editContextFormatting = UU.value)
      }
      updateSelection() {
        let UU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: uU
        } = this.tile, FU = this.view.root.activeElement, tU = FU == uU, aU = !tU && !(this.view.state.facet(Tu) || uU.tabIndex > -1) && XU(uU, this.view.observer.selectionRange) && !(FU && uU.contains(FU));
        if (!(tU || UU || aU)) return;
        let gU = this.forceSelection;
        this.forceSelection = !1;
        let pU, nU, NU = this.view.state.selection.main;
        if (NU.empty ? nU = pU = this.inlineDOMNearPos(NU.anchor, NU.assoc || 1) : (nU = this.inlineDOMNearPos(NU.head, NU.head == NU.from ? 1 : -1), pU = this.inlineDOMNearPos(NU.anchor, NU.anchor == NU.from ? 1 : -1)), GU.gecko && NU.empty && !this.hasComposition && (1 == (dU = pU).node.nodeType && dU.node.firstChild && (0 == dU.offset || "false" == dU.node.childNodes[dU.offset - 1].contentEditable) && (dU.offset == dU.node.childNodes.length || "false" == dU.node.childNodes[dU.offset].contentEditable))) {
          let UU = document.createTextNode("");
          this.view.observer.ignore((() => pU.node.insertBefore(UU, pU.node.childNodes[pU.offset] || null))), pU = nU = new Nu(UU, 0), gU = !0
        }
        var dU;
        let AU = this.view.observer.selectionRange;
        !gU && AU.focusNode && (fU(pU.node, pU.offset, AU.anchorNode, AU.anchorOffset) && fU(nU.node, nU.offset, AU.focusNode, AU.focusOffset) || this.suppressWidgetCursorChange(AU, NU)) || (this.view.observer.ignore((() => {
          GU.android && GU.chrome && uU.contains(AU.focusNode) && function(UU, uU) {
            for (let FU = UU; FU && FU != uU; FU = FU.assignedSlot || FU.parentNode)
              if (1 == FU.nodeType && "false" == FU.contentEditable) return !0;
            return !1
          }(AU.focusNode, uU) && (uU.blur(), uU.focus({
            preventScroll: !0
          }));
          let UU = BU(this.view.root);
          if (UU)
            if (NU.empty) {
              if (GU.gecko) {
                let UU = (tU = pU.node, gU = pU.offset, 1 != tU.nodeType ? 0 : (gU && "false" == tU.childNodes[gU - 1].contentEditable ? 1 : 0) | (gU < tU.childNodes.length && "false" == tU.childNodes[gU].contentEditable ? 2 : 0));
                if (UU && 3 != UU) {
                  let uU = (1 == UU ? pu : nu)(pU.node, pU.offset);
                  uU && (pU = new Nu(uU.node, uU.offset))
                }
              }
              UU.collapse(pU.node, pU.offset), null != NU.bidiLevel && void 0 !== UU.caretBidiLevel && (UU.caretBidiLevel = NU.bidiLevel)
            } else if (UU.extend) {
            UU.collapse(pU.node, pU.offset);
            try {
              UU.extend(nU.node, nU.offset)
            } catch (dU) {}
          } else {
            let uU = document.createRange();
            NU.anchor > NU.head && ([pU, nU] = [nU, pU]), uU.setEnd(nU.node, nU.offset), uU.setStart(pU.node, pU.offset), UU.removeAllRanges(), UU.addRange(uU)
          } else;
          var tU, gU;
          aU && this.view.root.activeElement == uU && (uU.blur(), FU && FU.focus())
        })), this.view.observer.setSelectionRange(pU, nU)), this.impreciseAnchor = pU.precise ? null : new Nu(AU.anchorNode, AU.anchorOffset), this.impreciseHead = nU.precise ? null : new Nu(AU.focusNode, AU.focusOffset)
      }
      suppressWidgetCursorChange(UU, uU) {
        return this.hasComposition && uU.empty && fU(UU.focusNode, UU.focusOffset, UU.anchorNode, UU.anchorOffset) && this.posFromDOM(UU.focusNode, UU.focusOffset) == uU.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: UU
        } = this, uU = UU.state.selection.main, FU = BU(UU.root), {
          anchorNode: tU,
          anchorOffset: aU
        } = UU.observer.selectionRange;
        if (!FU || !uU.empty || !uU.assoc || !FU.modify) return;
        let gU = this.lineAt(uU.head, uU.assoc);
        if (!gU) return;
        let pU = gU.posAtStart;
        if (uU.head == pU || uU.head == pU + gU.length) return;
        let nU = this.coordsAt(uU.head, -1),
          NU = this.coordsAt(uU.head, 1);
        if (!nU || !NU || nU.bottom > NU.top) return;
        let dU = this.domAtPos(uU.head + uU.assoc, uU.assoc);
        FU.collapse(dU.node, dU.offset), FU.modify("move", uU.assoc < 0 ? "forward" : "backward", "lineboundary"), UU.observer.readSelectionRange();
        let AU = UU.observer.selectionRange;
        UU.docView.posFromDOM(AU.anchorNode, AU.anchorOffset) != uU.from && FU.collapse(tU, aU)
      }
      posFromDOM(UU, uU) {
        let FU = this.tile.nearest(UU);
        if (!FU) return 2 & this.tile.dom.compareDocumentPosition(UU) ? 0 : this.view.state.doc.length;
        let tU = FU.posAtStart;
        if (!FU.isComposite()) return FU.isText() ? UU == FU.dom ? tU + uU : tU + (uU ? FU.length : 0) : tU;
        {
          let aU;
          if (UU == FU.dom) aU = FU.dom.childNodes[uU];
          else {
            let tU = 0 == HU(UU) ? 0 : 0 == uU ? -1 : 1;
            for (;;) {
              let uU = UU.parentNode;
              if (uU == FU.dom) break;
              0 == tU && uU.firstChild != uU.lastChild && (tU = UU == uU.firstChild ? -1 : 1), UU = uU
            }
            aU = tU < 0 ? UU : UU.nextSibling
          }
          if (aU == FU.dom.firstChild) return tU;
          for (; aU && !WF.get(aU);) aU = aU.nextSibling;
          if (!aU) return tU + FU.length;
          for (let UU = 0, uU = tU;; UU++) {
            let tU = FU.children[UU];
            if (tU.dom == aU) return uU;
            uU += tU.length + tU.breakAfter
          }
        }
      }
      domAtPos(UU, uU) {
        let {
          tile: FU,
          offset: tU
        } = this.tile.resolveBlock(UU, uU);
        return FU.isWidget() ? FU.domPosFor(UU, uU) : FU.domIn(tU, uU)
      }
      inlineDOMNearPos(UU, uU) {
        let FU, tU, aU = -1,
          gU = !1,
          pU = -1,
          nU = !1;
        return this.tile.blockTiles(((uU, NU) => {
          if (uU.isWidget()) {
            if (32 & uU.flags && NU >= UU) return !0;
            16 & uU.flags && (gU = !0)
          } else {
            let dU = NU + uU.length;
            if (NU <= UU && (FU = uU, aU = UU - NU, gU = dU < UU), dU >= UU && !tU && (tU = uU, pU = UU - NU, nU = NU > UU), NU > UU && tU) return !0
          }
        })), FU || tU ? (gU && tU ? FU = null : nU && FU && (tU = null), FU && uU < 0 || !tU ? FU.domIn(aU, uU) : tU.domIn(pU, uU)) : this.domAtPos(UU, uU)
      }
      coordsAt(UU, uU) {
        let {
          tile: FU,
          offset: tU
        } = this.tile.resolveBlock(UU, uU);
        return FU.isWidget() ? FU.widget instanceof XF ? null : FU.coordsInWidget(tU, uU, !0) : FU.coordsIn(tU, uU)
      }
      lineAt(UU, uU) {
        let {
          tile: FU
        } = this.tile.resolveBlock(UU, uU);
        return FU.isLine() ? FU : null
      }
      coordsForChar(UU) {
        let {
          tile: uU,
          offset: FU
        } = this.tile.resolveBlock(UU, 1);
        if (!uU.isLine()) return null;
        return function UU(uU, FU) {
          if (uU.isComposite())
            for (let tU of uU.children) {
              if (tU.length >= FU) {
                let uU = UU(tU, FU);
                if (uU) return uU
              }
              if ((FU -= tU.length) < 0) break
            } else if (uU.isText() && FU < uU.length) {
              let UU = (0, tU.bb)(uU.text, FU);
              if (UU == FU) return null;
              let aU = tu(uU.dom, FU, UU).getClientRects();
              for (let uU = 0; uU < aU.length; uU++) {
                let UU = aU[uU];
                if (uU == aU.length - 1 || UU.top < UU.bottom && UU.left < UU.right) return UU
              }
            } return null
        }(uU, FU)
      }
      measureVisibleLineHeights(UU) {
        let uU = [],
          {
            from: FU,
            to: tU
          } = UU,
          aU = this.view.contentDOM.clientWidth,
          gU = aU > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          pU = -1,
          nU = this.view.textDirection == du.LTR,
          NU = 0,
          dU = (UU, AU, oU) => {
            for (let WU = 0; WU < UU.children.length && !(AU > tU); WU++) {
              let tU = UU.children[WU],
                KU = AU + tU.length,
                xU = tU.dom.getBoundingClientRect(),
                {
                  height: LU
                } = xU;
              if (oU && !WU && (NU += xU.top - oU.top), tU instanceof eF) KU > FU && dU(tU, AU, xU);
              else if (AU >= FU && (NU > 0 && uU.push(-NU), uU.push(LU + NU), NU = 0, gU)) {
                let UU = tU.dom.lastChild,
                  uU = UU ? RU(UU) : [];
                if (uU.length) {
                  let UU = uU[uU.length - 1],
                    FU = nU ? UU.right - xU.left : xU.right - UU.left;
                  FU > pU && (pU = FU, this.minWidth = aU, this.minWidthFrom = AU, this.minWidthTo = KU)
                }
              }
              oU && WU == UU.children.length - 1 && (NU += oU.bottom - xU.bottom), AU = KU + tU.breakAfter
            }
          };
        return dU(this.tile, 0, null), uU
      }
      textDirectionAt(UU) {
        let {
          tile: uU
        } = this.tile.resolveBlock(UU, 1);
        return "rtl" == getComputedStyle(uU.dom).direction ? du.RTL : du.LTR
      }
      measureTextSize() {
        let UU = this.tile.blockTiles((UU => {
          if (UU.isLine() && UU.children.length && UU.length <= 20) {
            let uU, FU = 0;
            for (let tU of UU.children) {
              if (!tU.isText() || /[^ -~]/.test(tU.text)) return;
              let UU = RU(tU.dom);
              if (1 != UU.length) return;
              FU += UU[0].width, uU = UU[0].height
            }
            if (FU) return {
              lineHeight: UU.dom.getBoundingClientRect().height,
              charWidth: FU / UU.length,
              textHeight: uU
            }
          }
        }));
        if (UU) return UU;
        let uU, FU, tU, aU = document.createElement("div");
        return aU.className = "cm-line", aU.style.width = "99999px", aU.style.position = "absolute", aU.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(aU);
          let UU = RU(aU.firstChild)[0];
          uU = aU.getBoundingClientRect().height, FU = UU && UU.width ? UU.width / 27 : 7, tU = UU && UU.height ? UU.height : uU, aU.remove()
        })), {
          lineHeight: uU,
          charWidth: FU,
          textHeight: tU
        }
      }
      computeBlockGapDeco() {
        let UU = [],
          uU = this.view.viewState;
        for (let FU = 0, tU = 0;; tU++) {
          let aU = tU == uU.viewports.length ? null : uU.viewports[tU],
            gU = aU ? aU.from - 1 : this.view.state.doc.length;
          if (gU > FU) {
            let tU = (uU.lineBlockAt(gU).bottom - uU.lineBlockAt(FU).top) / this.view.scaleY;
            UU.push(SU.replace({
              widget: new XF(tU),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(FU, gU))
          }
          if (!aU) break;
          FU = aU.to + 1
        }
        return SU.set(UU)
      }
      updateDeco() {
        let UU = 1,
          uU = this.view.state.facet(UF).map((uU => (this.dynamicDecorationMap[UU++] = "function" == typeof uU) ? uU(this.view) : uU)),
          FU = !1,
          aU = this.view.state.facet(FF).map(((UU, uU) => {
            let tU = "function" == typeof UU;
            return tU && (FU = !0), tU ? UU(this.view) : UU
          }));
        for (aU.length && (this.dynamicDecorationMap[UU++] = FU, uU.push(tU.E.join(aU))), this.WF = [this.editContextFormatting, ...uU, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; UU < this.WF.length;) this.dynamicDecorationMap[UU++] = !1;
        this.blockWrappers = this.view.state.facet(uF).map((UU => "function" == typeof UU ? UU(this.view) : UU))
      }
      scrollIntoView(UU) {
        var uU;
        if (UU.isSnapshot) {
          let uU = this.view.viewState.lineBlockAt(UU.range.head);
          return this.view.scrollDOM.scrollTop = uU.top - UU.yMargin, void(this.view.scrollDOM.scrollLeft = UU.xMargin)
        }
        for (let AU of this.view.state.facet(Xu)) try {
          if (AU(this.view, UU.range, UU)) return !0
        } catch (dU) {
          Ou(this.view.state, dU, "scroll handler")
        }
        let FU, {
            range: tU
          } = UU,
          aU = this.coordsAt(tU.head, null !== (uU = tU.assoc) && void 0 !== uU ? uU : tU.empty ? 0 : tU.head > tU.anchor ? -1 : 1);
        if (!aU) return;
        !tU.empty && (FU = this.coordsAt(tU.anchor, tU.anchor > tU.head ? -1 : 1)) && (aU = {
          left: Math.min(aU.left, FU.left),
          top: Math.min(aU.top, FU.top),
          right: Math.max(aU.right, FU.right),
          bottom: Math.max(aU.bottom, FU.bottom)
        });
        let gU = nF(this.view),
          pU = {
            left: aU.left - gU.left,
            top: aU.top - gU.top,
            right: aU.right + gU.right,
            bottom: aU.bottom + gU.bottom
          },
          {
            offsetWidth: nU,
            offsetHeight: NU
          } = this.view.scrollDOM;
        if (function(UU, uU, FU, tU, aU, gU, pU, nU) {
            let NU = UU.ownerDocument,
              dU = NU.defaultView || window;
            for (let AU = UU, oU = !1; AU && !oU;)
              if (1 == AU.nodeType) {
                let UU, WU = AU == NU.body,
                  KU = 1,
                  xU = 1;
                if (WU) UU = wU(dU);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(AU).position) && (oU = !0), AU.scrollHeight <= AU.clientHeight && AU.scrollWidth <= AU.clientWidth) {
                    AU = AU.assignedSlot || AU.parentNode;
                    continue
                  }
                  let uU = AU.getBoundingClientRect();
                  ({
                    scaleX: KU,
                    scaleY: xU
                  } = YU(AU, uU)), UU = {
                    left: uU.left,
                    right: uU.left + AU.clientWidth * KU,
                    top: uU.top,
                    bottom: uU.top + AU.clientHeight * xU
                  }
                }
                let LU = 0,
                  eU = 0;
                if ("nearest" == aU) uU.top < UU.top + pU ? (eU = uU.top - (UU.top + pU), FU > 0 && uU.bottom > UU.bottom + eU && (eU = uU.bottom - UU.bottom + pU)) : uU.bottom > UU.bottom - pU && (eU = uU.bottom - UU.bottom + pU, FU < 0 && uU.top - eU < UU.top && (eU = uU.top - (UU.top + pU)));
                else {
                  let tU = uU.bottom - uU.top,
                    gU = UU.bottom - UU.top;
                  eU = ("center" == aU && tU <= gU ? uU.top + tU / 2 - gU / 2 : "start" == aU || "center" == aU && FU < 0 ? uU.top - pU : uU.bottom - gU + pU) - UU.top
                }
                if ("nearest" == tU ? uU.left < UU.left + gU ? (LU = uU.left - (UU.left + gU), FU > 0 && uU.right > UU.right + LU && (LU = uU.right - UU.right + gU)) : uU.right > UU.right - gU && (LU = uU.right - UU.right + gU, FU < 0 && uU.left < UU.left + LU && (LU = uU.left - (UU.left + gU))) : LU = ("center" == tU ? uU.left + (uU.right - uU.left) / 2 - (UU.right - UU.left) / 2 : "start" == tU == nU ? uU.left - gU : uU.right - (UU.right - UU.left) + gU) - UU.left, LU || eU)
                  if (WU) dU.scrollBy(LU, eU);
                  else {
                    let UU = 0,
                      FU = 0;
                    if (eU) {
                      let UU = AU.scrollTop;
                      AU.scrollTop += eU / xU, FU = (AU.scrollTop - UU) * xU
                    }
                    if (LU) {
                      let uU = AU.scrollLeft;
                      AU.scrollLeft += LU / KU, UU = (AU.scrollLeft - uU) * KU
                    }
                    uU = {
                      left: uU.left - UU,
                      top: uU.top - FU,
                      right: uU.right - UU,
                      bottom: uU.bottom - FU
                    }, UU && Math.abs(UU - LU) < 1 && (tU = "nearest"), FU && Math.abs(FU - eU) < 1 && (aU = "nearest")
                  } if (WU) break;
                (uU.top < UU.top || uU.bottom > UU.bottom || uU.left < UU.left || uU.right > UU.right) && (uU = {
                  left: Math.max(uU.left, UU.left),
                  right: Math.min(uU.right, UU.right),
                  top: Math.max(uU.top, UU.top),
                  bottom: Math.min(uU.bottom, UU.bottom)
                }), AU = AU.assignedSlot || AU.parentNode
              } else {
                if (11 != AU.nodeType) break;
                AU = AU.host
              }
          }(this.view.scrollDOM, pU, tU.head < tU.anchor ? -1 : 1, UU.x, UU.y, Math.max(Math.min(UU.xMargin, nU), -nU), Math.max(Math.min(UU.yMargin, NU), -NU), this.view.textDirection == du.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (aU.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || aU.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let UU = this.view.docView.lineAt(tU.head, 1);
          UU && UU.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(UU) {
        let uU = UU => UU.isWidget() || UU.children.some(uU);
        return uU(this.tile.resolveBlock(UU, 1).tile)
      }
      destroy() {
        IF(this.tile)
      }
    }

    function IF(UU, uU) {
      let FU = null === uU || void 0 === uU ? void 0 : uU.get(UU);
      if (1 != FU) {
        null == FU && UU.destroy();
        for (let FU of UU.children) IF(FU, uU)
      }
    }

    function kF(UU, uU) {
      let FU = UU.observer.selectionRange;
      if (!FU.focusNode) return null;
      let tU = pu(FU.focusNode, FU.focusOffset),
        aU = nu(FU.focusNode, FU.focusOffset),
        gU = tU || aU;
      if (aU && tU && aU.node != tU.node) {
        let uU = WF.get(aU.node);
        if (!uU || uU.isText() && uU.text != aU.node.nodeValue) gU = aU;
        else if (UU.docView.lastCompositionAfterCursor) {
          let UU = WF.get(tU.node);
          !UU || UU.isText() && UU.text != tU.node.nodeValue || (gU = aU)
        }
      }
      if (UU.docView.lastCompositionAfterCursor = gU != tU, !gU) return null;
      let pU = uU - gU.offset;
      return {
        from: pU,
        to: pU + gU.node.nodeValue.length,
        node: gU.node
      }
    }
    let BF = class {
      constructor() {
        this.changes = []
      }
      compareRange(UU, uU) {
        IU(UU, uU, this.changes)
      }
      comparePoint(UU, uU) {
        IU(UU, uU, this.changes)
      }
      boundChange(UU) {
        IU(UU, UU, this.changes)
      }
    };
    class MF {
      constructor() {
        this.changes = []
      }
      compareRange(UU, uU) {
        IU(UU, uU, this.changes)
      }
      comparePoint() {}
      boundChange(UU) {
        IU(UU, UU, this.changes)
      }
    }
    class XF extends zU {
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

    function RF(UU, uU, FU) {
      let tU = UU.lineBlockAt(uU);
      if (Array.isArray(tU.type)) {
        let UU;
        for (let aU of tU.type) {
          if (aU.from > uU) break;
          if (!(aU.to < uU)) {
            if (aU.from < uU && aU.to > uU) return aU;
            UU && (aU.type != JU.Text || UU.type == aU.type && !(FU < 0 ? aU.from < uU : aU.to > uU)) || (UU = aU)
          }
        }
        return UU || tU
      }
      return tU
    }

    function fF(UU, uU, FU, tU) {
      let aU = UU.state.doc.lineAt(uU.head),
        gU = UU.bidiSpans(aU),
        pU = UU.textDirectionAt(aU.from);
      for (let nU = uU, NU = null;;) {
        let uU = yu(aU, gU, pU, nU, FU),
          dU = Eu;
        if (!uU) {
          if (aU.number == (FU ? UU.state.doc.lines : 1)) return nU;
          dU = "\n", aU = UU.state.doc.line(aU.number + (FU ? 1 : -1)), gU = UU.bidiSpans(aU), uU = UU.visualLineSide(aU, !FU)
        }
        if (NU) {
          if (!NU(dU)) return nU
        } else {
          if (!tU) return uU;
          NU = tU(dU)
        }
        nU = uU
      }
    }

    function lF(UU, uU, FU) {
      for (;;) {
        let tU = 0;
        for (let aU of UU) aU.between(uU - 1, uU + 1, ((UU, aU, gU) => {
          if (uU > UU && uU < aU) {
            let gU = tU || FU || (uU - UU < aU - uU ? -1 : 1);
            uU = gU < 0 ? UU : aU, tU = gU
          }
        }));
        if (!tU) return uU
      }
    }

    function OF(UU, uU) {
      let FU = null;
      for (let aU = 0; aU < uU.Ie.length; aU++) {
        let gU = uU.Ie[aU],
          pU = null;
        if (gU.empty) {
          let uU = lF(UU, gU.from, 0);
          uU != gU.from && (pU = tU.l.cursor(uU, -1))
        } else {
          let uU = lF(UU, gU.from, -1),
            FU = lF(UU, gU.to, 1);
          uU == gU.from && FU == gU.to || (pU = tU.l.range(gU.from == gU.anchor ? uU : FU, gU.from == gU.head ? uU : FU))
        }
        pU && (FU || (FU = uU.Ie.slice()), FU[aU] = pU)
      }
      return FU ? tU.l.create(FU, uU.mainIndex) : uU
    }

    function TF(UU, uU, FU) {
      let aU = lF(UU.state.facet(tF).map((uU => uU(UU))), FU.from, uU.head > FU.from ? -1 : 1);
      return aU == FU.from ? FU : tU.l.cursor(aU, aU < FU.from ? 1 : -1)
    }
    class HF {
      constructor(UU, uU) {
        this.pos = UU, this.assoc = uU
      }
    }

    function mF(UU, uU, FU, aU) {
      let gU, pU = UU.contentDOM.getBoundingClientRect(),
        nU = pU.top + UU.viewState.paddingTop,
        {
          x: NU,
          y: dU
        } = uU,
        AU = dU - nU;
      for (;;) {
        if (AU < 0) return new HF(0, 1);
        if (AU > UU.viewState.docHeight) return new HF(UU.state.doc.length, -1);
        if (gU = UU.elementAtHeight(AU), null == aU) break;
        if (gU.type == JU.Text) {
          if (aU < 0 ? gU.to < UU.viewport.from : gU.from > UU.viewport.to) break;
          let uU = UU.docView.coordsAt(aU < 0 ? gU.from : gU.to, aU > 0 ? -1 : 1);
          if (uU && (aU < 0 ? uU.top <= AU + nU : uU.bottom >= AU + nU)) break
        }
        let uU = UU.viewState.heightOracle.textHeight / 2;
        AU = aU > 0 ? gU.bottom + uU : gU.top - uU
      }
      if (UU.viewport.from >= gU.to || UU.viewport.to <= gU.from) {
        if (FU) return null;
        if (gU.type == JU.Text) {
          let uU = function(UU, uU, FU, aU, gU) {
            let pU = Math.round((aU - uU.left) * UU.defaultCharacterWidth);
            if (UU.lineWrapping && FU.height > 1.5 * UU.defaultLineHeight) {
              let uU = UU.viewState.heightOracle.textHeight;
              pU += Math.floor((gU - FU.top - .5 * (UU.defaultLineHeight - uU)) / uU) * UU.viewState.heightOracle.lineLength
            }
            let nU = UU.state.sliceDoc(FU.from, FU.to);
            return FU.from + (0, tU.db)(nU, pU, UU.state.tabSize)
          }(UU, pU, gU, NU, dU);
          return new HF(uU, uU == gU.from ? 1 : -1)
        }
      }
      if (gU.type != JU.Text) return AU < (gU.top + gU.bottom) / 2 ? new HF(gU.from, 1) : new HF(gU.to, -1);
      let oU = UU.docView.lineAt(gU.from, 2);
      return oU && oU.length == gU.length || (oU = UU.docView.lineAt(gU.from, -2)), new wF(UU, NU, dU, UU.textDirectionAt(gU.from)).scanTile(oU, gU.from)
    }
    class wF {
      constructor(UU, uU, FU, tU) {
        this.view = UU, this.x = uU, this.y = FU, this.baseDir = tU, this.line = null, this.spans = null
      }
      bidiSpansAt(UU) {
        return (!this.line || this.line.from > UU || this.line.to < UU) && (this.line = this.view.state.doc.lineAt(UU), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(UU, uU) {
        let {
          line: FU,
          spans: tU
        } = this.bidiSpansAt(UU);
        return tU[Cu.find(tU, UU - FU.from, -1, uU)].level == this.baseDir
      }
      dirAt(UU, uU) {
        let {
          line: FU,
          spans: tU
        } = this.bidiSpansAt(UU);
        return tU[Cu.find(tU, UU - FU.from, -1, uU)].dir
      }
      bidiIn(UU, uU) {
        let {
          spans: FU,
          line: tU
        } = this.bidiSpansAt(UU);
        return FU.length > 1 || FU.length && (FU[0].level != this.baseDir || FU[0].to + tU.from < uU)
      }
      scan(UU, uU) {
        let FU, tU, aU, gU = 0,
          pU = UU.length - 1,
          nU = new Set,
          NU = this.bidiIn(UU[0], UU[pU]),
          dU = -1,
          AU = 1e9;
        UU: for (; gU < pU;) {
          let oU = pU - gU,
            WU = gU + pU >> 1;
          uU: if (nU.has(WU)) {
            let UU = gU + Math.floor(Math.random() * oU);
            for (let uU = 0; uU < oU; uU++) {
              if (!nU.has(UU)) {
                WU = UU;
                break uU
              }
              UU++, UU == pU && (UU = gU)
            }
            break UU
          } nU.add(WU);
          let KU = uU(WU);
          if (KU)
            for (let uU = 0; uU < KU.length; uU++) {
              let nU = KU[uU],
                oU = 0;
              if (!(0 == nU.width && KU.length > 1)) {
                if (nU.bottom < this.y)(!FU || FU.bottom < nU.bottom) && (FU = nU), oU = 1;
                else if (nU.top > this.y)(!tU || tU.top > nU.top) && (tU = nU), oU = -1;
                else {
                  let UU = nU.left > this.x ? this.x - nU.left : nU.right < this.x ? this.x - nU.right : 0,
                    uU = Math.abs(UU);
                  uU < AU && (dU = WU, AU = uU, aU = nU), UU && (oU = UU < 0 == (this.baseDir == du.LTR) ? -1 : 1)
                } - 1 != oU || NU && !this.baseDirAt(UU[WU], 1) ? 1 != oU || NU && !this.baseDirAt(UU[WU + 1], -1) || (gU = WU + 1) : pU = WU
              }
            }
        }
        if (!aU) {
          let aU = FU && (!tU || this.y - FU.bottom < tU.top - this.y) ? FU : tU;
          return this.y = (aU.top + aU.bottom) / 2, this.scan(UU, uU)
        }
        if (AU) {
          if (FU && FU.bottom > aU.top) return this.y = FU.bottom - 1, this.scan(UU, uU);
          if (tU && tU.top < aU.bottom) return this.y = tU.top + 1, this.scan(UU, uU)
        }
        let oU = (NU ? this.dirAt(UU[dU], 1) : this.baseDir) == du.LTR;
        return {
          i: dU,
          after: this.x > (aU.left + aU.right) / 2 == oU
        }
      }
      scanText(UU, uU) {
        let FU = [];
        for (let gU = 0; gU < UU.length; gU = (0, tU.bb)(UU.text, gU)) FU.push(uU + gU);
        FU.push(uU + UU.length);
        let aU = this.scan(FU, (tU => {
          let aU = FU[tU] - uU,
            gU = FU[tU + 1] - uU;
          return tu(UU.dom, aU, gU).getClientRects()
        }));
        return aU.after ? new HF(FU[aU.i + 1], -1) : new HF(FU[aU.i], 1)
      }
      scanTile(UU, uU) {
        if (!UU.length) return new HF(uU, 1);
        if (1 == UU.children.length) {
          let FU = UU.children[0];
          if (FU.isText()) return this.scanText(FU, uU);
          if (FU.isComposite()) return this.scanTile(FU, uU)
        }
        let FU = [uU];
        for (let pU = 0, nU = uU; pU < UU.children.length; pU++) FU.push(nU += UU.children[pU].length);
        let tU = this.scan(FU, (uU => {
            let FU = UU.children[uU];
            return 48 & FU.flags ? null : (1 == FU.dom.nodeType ? FU.dom : tu(FU.dom, 0, FU.length)).getClientRects()
          })),
          aU = UU.children[tU.i],
          gU = FU[tU.i];
        return aU.isText() ? this.scanText(aU, gU) : aU.isComposite() ? this.scanTile(aU, gU) : tU.after ? new HF(FU[tU.i + 1], -1) : new HF(gU, 1)
      }
    }
    const YF = "\uffff";
    class VF {
      constructor(UU, uU) {
        this.points = UU, this.view = uU, this.text = "", this.lineSeparator = uU.state.facet(tU.p.lineSeparator)
      }
      append(UU) {
        this.text += UU
      }
      lineBreak() {
        this.text += YF
      }
      readRange(UU, uU) {
        if (!UU) return this;
        let FU = UU.parentNode;
        for (let tU = UU;;) {
          this.findPointBefore(FU, tU);
          let UU = this.text.length;
          this.readNode(tU);
          let aU = WF.get(tU),
            gU = tU.nextSibling;
          if (gU == uU) {
            (null === aU || void 0 === aU ? void 0 : aU.breakAfter) && !gU && FU != this.view.contentDOM && this.lineBreak();
            break
          }
          let pU = WF.get(gU);
          (aU && pU ? aU.breakAfter : (aU ? aU.breakAfter : OU(tU)) || OU(gU) && ("BR" != tU.nodeName || (null === aU || void 0 === aU ? void 0 : aU.isWidget())) && this.text.length > UU) && !Ut(gU, uU) && this.lineBreak(), tU = gU
        }
        return this.findPointBefore(FU, uU), this
      }
      readTextNode(UU) {
        let uU = UU.nodeValue;
        for (let FU of this.points) FU.node == UU && (FU.pos = this.text.length + Math.min(FU.offset, uU.length));
        for (let FU = 0, tU = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let aU, gU = -1,
            pU = 1;
          if (this.lineSeparator ? (gU = uU.indexOf(this.lineSeparator, FU), pU = this.lineSeparator.length) : (aU = tU.exec(uU)) && (gU = aU.index, pU = aU[0].length), this.append(uU.slice(FU, gU < 0 ? uU.length : gU)), gU < 0) break;
          if (this.lineBreak(), pU > 1)
            for (let uU of this.points) uU.node == UU && uU.pos > this.text.length && (uU.pos -= pU - 1);
          FU = gU + pU
        }
      }
      readNode(UU) {
        let uU = WF.get(UU),
          FU = uU && uU.overrideDOMText;
        if (null != FU) {
          this.findPointInside(UU, FU.length);
          for (let UU = FU.iter(); !UU.next().done;) UU.lineBreak ? this.lineBreak() : this.append(UU.value)
        } else 3 == UU.nodeType ? this.readTextNode(UU) : "BR" == UU.nodeName ? UU.nextSibling && this.lineBreak() : 1 == UU.nodeType && this.readRange(UU.firstChild, null)
      }
      findPointBefore(UU, uU) {
        for (let FU of this.points) FU.node == UU && UU.childNodes[FU.offset] == uU && (FU.pos = this.text.length)
      }
      findPointInside(UU, uU) {
        for (let FU of this.points)(3 == UU.nodeType ? FU.node == UU : UU.contains(FU.node)) && (FU.pos = this.text.length + (DF(UU, FU.node, FU.offset) ? uU : 0))
      }
    }

    function DF(UU, uU, FU) {
      for (;;) {
        if (!uU || FU < HU(uU)) return !1;
        if (uU == UU) return !0;
        FU = lU(uU) + 1, uU = uU.parentNode
      }
    }

    function Ut(UU, uU) {
      let FU;
      for (; UU != uU && UU; UU = UU.nextSibling) {
        let uU = WF.get(UU);
        if (!(null === uU || void 0 === uU ? void 0 : uU.isWidget())) return !1;
        uU && (FU || (FU = [])).push(uU)
      }
      if (FU)
        for (let tU of FU) {
          let UU = tU.overrideDOMText;
          if (null === UU || void 0 === UU ? void 0 : UU.length) return !1
        }
      return !0
    }
    class ut {
      constructor(UU, uU) {
        this.node = UU, this.offset = uU, this.pos = -1
      }
    }
    class Ft {
      constructor(UU, uU, FU, aU) {
        this.typeOver = aU, this.bounds = null, this.text = "", this.domChanged = uU > -1;
        let {
          impreciseHead: gU,
          impreciseAnchor: pU
        } = UU.docView, nU = UU.state.selection;
        if (UU.state.readOnly && uU > -1) this.newSel = null;
        else if (uU > -1 && (this.bounds = tt(UU.docView.tile, uU, FU, 0))) {
          let uU = gU || pU ? [] : function(UU) {
              let uU = [];
              if (UU.root.activeElement != UU.contentDOM) return uU;
              let {
                anchorNode: FU,
                anchorOffset: tU,
                focusNode: aU,
                focusOffset: gU
              } = UU.observer.selectionRange;
              FU && (uU.push(new ut(FU, tU)), aU == FU && gU == tU || uU.push(new ut(aU, gU)));
              return uU
            }(UU),
            FU = new VF(uU, UU);
          FU.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = FU.text, this.newSel = function(UU, uU) {
            if (0 == UU.length) return null;
            let FU = UU[0].pos,
              aU = 2 == UU.length ? UU[1].pos : FU;
            return FU > -1 && aU > -1 ? tU.l.single(FU + uU, aU + uU) : null
          }(uU, this.bounds.from)
        } else {
          let uU = UU.observer.selectionRange,
            FU = gU && gU.node == uU.focusNode && gU.offset == uU.focusOffset || !MU(UU.contentDOM, uU.focusNode) ? nU.main.head : UU.docView.posFromDOM(uU.focusNode, uU.focusOffset),
            aU = pU && pU.node == uU.anchorNode && pU.offset == uU.anchorOffset || !MU(UU.contentDOM, uU.anchorNode) ? nU.main.anchor : UU.docView.posFromDOM(uU.anchorNode, uU.anchorOffset),
            NU = UU.viewport;
          if ((GU.ios || GU.chrome) && nU.main.empty && FU != aU && (NU.from > 0 || NU.to < UU.state.doc.length)) {
            let uU = Math.min(FU, aU),
              tU = Math.max(FU, aU),
              gU = NU.from - uU,
              pU = NU.to - tU;
            0 != gU && 1 != gU && 0 != uU || 0 != pU && -1 != pU && tU != UU.state.doc.length || (FU = 0, aU = UU.state.doc.length)
          }
          if (UU.inputState.composing > -1 && nU.Ie.length > 1) this.newSel = nU.replaceRange(tU.l.range(aU, FU));
          else if (UU.lineWrapping && aU == FU && (!nU.main.empty || nU.main.head != FU) && UU.inputState.lastTouchTime > Date.now() - 100) {
            let uU = UU.coordsAtPos(FU, -1),
              aU = 0;
            uU && (aU = UU.inputState.lastTouchY <= uU.bottom ? -1 : 1), this.newSel = tU.l.create([tU.l.cursor(FU, aU)])
          } else this.newSel = tU.l.single(aU, FU)
        }
      }
    }

    function tt(UU, uU, FU, tU) {
      if (UU.isComposite()) {
        let aU = -1,
          gU = -1,
          pU = -1,
          nU = -1;
        for (let NU = 0, dU = tU, AU = tU; NU < UU.children.length; NU++) {
          let tU = UU.children[NU],
            oU = dU + tU.length;
          if (dU < uU && oU > FU) return tt(tU, uU, FU, dU);
          if (oU >= uU && -1 == aU && (aU = NU, gU = dU), dU > FU && tU.dom.parentNode == UU.dom) {
            pU = NU, nU = AU;
            break
          }
          AU = oU, dU = oU + tU.breakAfter
        }
        return {
          from: gU,
          to: nU < 0 ? tU + UU.length : nU,
          startDOM: (aU ? UU.children[aU - 1].dom.nextSibling : null) || UU.dom.firstChild,
          endDOM: pU < UU.children.length && pU >= 0 ? UU.children[pU].dom : null
        }
      }
      return UU.isText() ? {
        from: tU,
        to: tU + UU.length,
        startDOM: UU.dom,
        endDOM: UU.dom.nextSibling
      } : null
    }

    function gt(UU, uU) {
      let FU, {
          newSel: aU
        } = uU,
        {
          state: gU
        } = UU,
        pU = gU.selection.main,
        nU = UU.inputState.lastKeyTime > Date.now() - 100 ? UU.inputState.lastKeyCode : -1;
      if (uU.bounds) {
        let {
          from: UU,
          to: aU
        } = uU.bounds, NU = pU.from, dU = null;
        (8 === nU || GU.android && uU.text.length < aU - UU) && (NU = pU.to, dU = "end");
        let AU, oU, WU = gU.doc.sliceString(UU, aU, YF);
        !pU.empty && pU.from >= UU && pU.to <= aU && (uU.typeOver || WU != uU.text) && WU.slice(0, pU.from - UU) == uU.text.slice(0, pU.from - UU) && WU.slice(pU.to - UU) == uU.text.slice(AU = uU.text.length - (WU.length - (pU.to - UU))) ? FU = {
          from: pU.from,
          to: pU.to,
          insert: tU.Q.of(uU.text.slice(pU.from - UU, AU).split(YF))
        } : (oU = nt(WU, uU.text, NU - UU, dU)) && (GU.chrome && 13 == nU && oU.toB == oU.from + 2 && uU.text.slice(oU.from, oU.toB) == YF + YF && oU.toB--, FU = {
          from: UU + oU.from,
          to: UU + oU.toA,
          insert: tU.Q.of(uU.text.slice(oU.from, oU.toB).split(YF))
        })
      } else aU && (!UU.hasFocus && gU.facet(Tu) || Nt(aU, pU)) && (aU = null);
      if (!FU && !aU) return !1;
      if ((GU.mac || GU.android) && FU && FU.from == FU.to && FU.from == pU.head - 1 && /^\. ?$/.test(FU.insert.toString()) && "off" == UU.contentDOM.getAttribute("autocorrect") ? (aU && 2 == FU.insert.length && (aU = tU.l.single(aU.main.anchor - 1, aU.main.head - 1)), FU = {
          from: FU.from,
          to: FU.to,
          insert: tU.Q.of([FU.insert.toString().replace(".", " ")])
        }) : gU.doc.lineAt(pU.from).to < pU.to && UU.docView.lineHasWidget(pU.to) && UU.inputState.insertingTextAt > Date.now() - 50 ? FU = {
          from: pU.from,
          to: pU.to,
          insert: gU.toText(UU.inputState.insertingText)
        } : GU.chrome && FU && FU.from == FU.to && FU.from == pU.head && "\n " == FU.insert.toString() && UU.lineWrapping && (aU && (aU = tU.l.single(aU.main.anchor - 1, aU.main.head - 1)), FU = {
          from: pU.from,
          to: pU.to,
          insert: tU.Q.of([" "])
        }), FU) return pt(UU, FU, aU, nU);
      if (aU && !Nt(aU, pU)) {
        let uU = !1,
          FU = "select";
        return UU.inputState.lastSelectionTime > Date.now() - 50 && ("select" == UU.inputState.lastSelectionOrigin && (uU = !0), FU = UU.inputState.lastSelectionOrigin, "select.pointer" == FU && (aU = OF(gU.facet(tF).map((uU => uU(UU))), aU))), UU.dispatch({
          selection: aU,
          scrollIntoView: uU,
          userEvent: FU
        }), !0
      }
      return !1
    }

    function pt(UU, uU, FU) {
      let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (GU.ios && UU.inputState.flushIOSKey(uU)) return !0;
      let gU = UU.state.selection.main;
      if (GU.android && (uU.to == gU.to && (uU.from == gU.from || uU.from == gU.from - 1 && " " == UU.state.sliceDoc(uU.from, gU.from)) && 1 == uU.insert.length && 2 == uU.insert.lines && au(UU.contentDOM, "Enter", 13) || (uU.from == gU.from - 1 && uU.to == gU.to && 0 == uU.insert.length || 8 == aU && uU.insert.length < uU.to - uU.from && uU.to > gU.head) && au(UU.contentDOM, "Backspace", 8) || uU.from == gU.from && uU.to == gU.to + 1 && 0 == uU.insert.length && au(UU.contentDOM, "Delete", 46))) return !0;
      let pU, nU = uU.insert.toString();
      UU.inputState.composing >= 0 && UU.inputState.composing++;
      let NU = () => pU || (pU = function(UU, uU, FU) {
        let aU, gU = UU.state,
          pU = gU.selection.main,
          nU = -1;
        if (uU.from == uU.to && uU.from < pU.from || uU.from > pU.to) {
          let FU = uU.from < pU.from ? -1 : 1,
            tU = FU < 0 ? pU.from : pU.to,
            aU = lF(gU.facet(tF).map((uU => uU(UU))), tU, FU);
          uU.from == aU && (nU = aU)
        }
        if (nU > -1) aU = {
          changes: uU,
          selection: tU.l.cursor(uU.from + uU.insert.length, -1)
        };
        else if (uU.from >= pU.from && uU.to <= pU.to && uU.to - uU.from >= (pU.to - pU.from) / 3 && (!FU || FU.main.empty && FU.main.from == uU.from + uU.insert.length) && UU.inputState.composing < 0) {
          let FU = pU.from < uU.from ? gU.sliceDoc(pU.from, uU.from) : "",
            tU = pU.to > uU.to ? gU.sliceDoc(uU.to, pU.to) : "";
          aU = gU.replaceSelection(UU.state.toText(FU + uU.insert.sliceString(0, void 0, UU.state.lineBreak) + tU))
        } else {
          let nU = gU.changes(uU),
            NU = FU && FU.main.to <= nU.newLength ? FU.main : void 0;
          if (gU.selection.Ie.length > 1 && (UU.inputState.composing >= 0 || UU.inputState.compositionPendingChange) && uU.to <= pU.to + 10 && uU.to >= pU.to - 10) {
            let dU, AU = UU.state.sliceDoc(uU.from, uU.to),
              oU = FU && kF(UU, FU.main.head);
            if (oU) {
              let UU = uU.insert.length - (uU.to - uU.from);
              dU = {
                from: oU.from,
                to: oU.to - UU
              }
            } else dU = UU.state.doc.lineAt(pU.head);
            let WU = pU.to - uU.to;
            aU = gU.changeByRange((FU => {
              if (FU.from == pU.from && FU.to == pU.to) return {
                changes: nU,
                range: NU || FU.map(nU)
              };
              let aU = FU.to - WU,
                oU = aU - AU.length;
              if (UU.state.sliceDoc(oU, aU) != AU || aU >= dU.from && oU <= dU.to) return {
                range: FU
              };
              let KU = gU.changes({
                  from: oU,
                  to: aU,
                  insert: uU.insert
                }),
                xU = FU.to - pU.to;
              return {
                changes: KU,
                range: NU ? tU.l.range(Math.max(0, NU.anchor + xU), Math.max(0, NU.head + xU)) : FU.map(KU)
              }
            }))
          } else aU = {
            changes: nU,
            selection: NU && gU.selection.replaceRange(NU)
          }
        }
        let NU = "input.type";
        (UU.composing || UU.inputState.compositionPendingChange && UU.inputState.compositionEndedAt > Date.now() - 50) && (UU.inputState.compositionPendingChange = !1, NU += ".compose", UU.inputState.compositionFirstChange && (NU += ".start", UU.inputState.compositionFirstChange = !1));
        return gU.update(aU, {
          userEvent: NU,
          scrollIntoView: !0
        })
      }(UU, uU, FU));
      return UU.state.facet(Qu).some((FU => FU(UU, uU.from, uU.to, nU, NU))) || UU.dispatch(NU()), !0
    }

    function nt(UU, uU, FU, tU) {
      let aU = Math.min(UU.length, uU.length),
        gU = 0;
      for (; gU < aU && UU.charCodeAt(gU) == uU.charCodeAt(gU);) gU++;
      if (gU == aU && UU.length == uU.length) return null;
      let pU = UU.length,
        nU = uU.length;
      for (; pU > 0 && nU > 0 && UU.charCodeAt(pU - 1) == uU.charCodeAt(nU - 1);) pU--, nU--;
      if ("end" == tU) {
        FU -= pU + Math.max(0, gU - Math.min(pU, nU)) - gU
      }
      if (pU < gU && UU.length < uU.length) {
        gU -= FU <= gU && FU >= pU ? gU - FU : 0, nU = gU + (nU - pU), pU = gU
      } else if (nU < gU) {
        gU -= FU <= gU && FU >= nU ? gU - FU : 0, pU = gU + (pU - nU), nU = gU
      }
      return {
        from: gU,
        toA: pU,
        toB: nU
      }
    }

    function Nt(UU, uU) {
      return uU.head == UU.main.head && uU.anchor == UU.main.anchor
    }
    class dt {
      setSelectionOrigin(UU) {
        this.lastSelectionOrigin = UU, this.lastSelectionTime = Date.now()
      }
      constructor(UU) {
        this.view = UU, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = UU.hasFocus, GU.safari && UU.contentDOM.addEventListener("input", (() => null)), GU.gecko && function(UU) {
          jt.has(UU) || (jt.add(UU), UU.addEventListener("copy", (() => {})), UU.addEventListener("cut", (() => {})))
        }(UU.contentDOM.ownerDocument)
      }
      handleEvent(UU) {
        (function(UU, uU) {
          if (!uU.bubbles) return !0;
          if (uU.defaultPrevented) return !1;
          for (let FU, tU = uU.target; tU != UU.contentDOM; tU = tU.parentNode)
            if (!tU || 11 == tU.nodeType || (FU = WF.get(tU)) && FU.isWidget() && !FU.isHidden && FU.widget.ignoreEvent(uU)) return !1;
          return !0
        })(this.view, UU) && !this.ignoreDuringComposition(UU) && ("keydown" == UU.type && this.keydown(UU) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(UU.type, UU))) : this.runHandlers(UU.type, UU)))
      }
      runHandlers(UU, uU) {
        let FU = this.handlers[UU];
        if (FU) {
          for (let UU of FU.observers) UU(this.view, uU);
          for (let UU of FU.handlers) {
            if (uU.defaultPrevented) break;
            if (UU(this.view, uU)) {
              uU.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(UU) {
        let uU = ot(UU),
          FU = this.handlers,
          tU = this.view.contentDOM;
        for (let aU in uU)
          if ("scroll" != aU) {
            let UU = !uU[aU].handlers.length,
              gU = FU[aU];
            gU && UU != !gU.handlers.length && (tU.removeEventListener(aU, this.handleEvent), gU = null), gU || tU.addEventListener(aU, this.handleEvent, {
              passive: UU
            })
          } for (let aU in FU) "scroll" == aU || uU[aU] || tU.removeEventListener(aU, this.handleEvent);
        this.handlers = uU
      }
      keydown(UU) {
        if (this.lastKeyCode = UU.keyCode, this.lastKeyTime = Date.now(), 9 == UU.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != UU.keyCode && xt.indexOf(UU.keyCode) < 0 && (this.tabFocusMode = -1), GU.android && GU.chrome && !UU.synthetic && (13 == UU.keyCode || 8 == UU.keyCode)) return this.view.observer.delayAndroidKey(UU.key, UU.keyCode), !0;
        let uU;
        return !GU.ios || UU.synthetic || UU.altKey || UU.metaKey || UU.shiftKey || !((uU = Wt.find((uU => uU.keyCode == UU.keyCode))) && !UU.ctrlKey || Kt.indexOf(UU.key) > -1 && UU.ctrlKey) ? (229 != UU.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = uU || UU, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(UU) {
        let uU = this.pendingIOSKey;
        return !!uU && (!("Enter" == uU.key && UU && UU.from < UU.to && /^\S+$/.test(UU.insert.toString())) && (this.pendingIOSKey = void 0, au(this.view.contentDOM, uU.key, uU.keyCode, uU instanceof KeyboardEvent ? uU : void 0)))
      }
      ignoreDuringComposition(UU) {
        return !(!/^key/.test(UU.type) || UU.synthetic) && (this.composing > 0 || !!(GU.safari && !GU.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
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

    function At(UU, uU) {
      return (FU, tU) => {
        try {
          return uU.call(UU, tU, FU)
        } catch (aU) {
          Ou(FU.state, aU)
        }
      }
    }

    function ot(UU) {
      let uU = Object.create(null);

      function FU(UU) {
        return uU[UU] || (uU[UU] = {
          observers: [],
          handlers: []
        })
      }
      for (let tU of UU) {
        let UU = tU.spec,
          uU = UU && UU.plugin.domEventHandlers,
          aU = UU && UU.plugin.domEventObservers;
        if (uU)
          for (let gU in uU) {
            let UU = uU[gU];
            UU && FU(gU).handlers.push(At(tU.value, UU))
          }
        if (aU)
          for (let gU in aU) {
            let UU = aU[gU];
            UU && FU(gU).observers.push(At(tU.value, UU))
          }
      }
      for (let tU in bt) FU(tU).handlers.push(bt[tU]);
      for (let tU in qt) FU(tU).observers.push(qt[tU]);
      return uU
    }
    const Wt = [{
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
      Kt = "dthko",
      xt = [16, 17, 18, 20, 91, 92, 224, 225];

    function Lt(UU) {
      return .7 * Math.max(0, UU) + 8
    }
    class et {
      constructor(UU, uU, FU, aU) {
        this.view = UU, this.startEvent = uU, this.style = FU, this.mustSelect = aU, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = uU, this.scrollParents = VU(UU.contentDOM), this.atoms = UU.state.facet(tF).map((uU => uU(UU)));
        let gU = UU.contentDOM.ownerDocument;
        gU.addEventListener("mousemove", this.move = this.move.bind(this)), gU.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = uU.shiftKey, this.multiple = UU.state.facet(tU.p.allowMultipleSelections) && function(UU, uU) {
          let FU = UU.state.facet(zu);
          return FU.length ? FU[0](uU) : GU.mac ? uU.metaKey : uU.ctrlKey
        }(UU, uU), this.dragging = !(! function(UU, uU) {
          let {
            main: FU
          } = UU.state.selection;
          if (FU.empty) return !1;
          let tU = BU(UU.root);
          if (!tU || 0 == tU.rangeCount) return !0;
          let aU = tU.getRangeAt(0).getClientRects();
          for (let gU = 0; gU < aU.length; gU++) {
            let UU = aU[gU];
            if (UU.left <= uU.clientX && UU.right >= uU.clientX && UU.top <= uU.clientY && UU.bottom >= uU.clientY) return !0
          }
          return !1
        }(UU, uU) || 1 != yt(uU)) && null
      }
      start(UU) {
        !1 === this.dragging && this.select(UU)
      }
      move(UU) {
        if (0 == UU.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (uU = this.startEvent, FU = UU, Math.max(Math.abs(uU.clientX - FU.clientX), Math.abs(uU.clientY - FU.clientY)) < 10)) return;
        var uU, FU;
        this.select(this.lastEvent = UU);
        let tU = 0,
          aU = 0,
          gU = 0,
          pU = 0,
          nU = this.view.win.innerWidth,
          NU = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: gU,
          right: nU
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: pU,
          bottom: NU
        } = this.scrollParents.y.getBoundingClientRect());
        let dU = nF(this.view);
        UU.clientX - dU.left <= gU + 6 ? tU = -Lt(gU - UU.clientX) : UU.clientX + dU.right >= nU - 6 && (tU = Lt(UU.clientX - nU)), UU.clientY - dU.top <= pU + 6 ? aU = -Lt(pU - UU.clientY) : UU.clientY + dU.bottom >= NU - 6 && (aU = Lt(UU.clientY - NU)), this.setScrollSpeed(tU, aU)
      }
      up(UU) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || UU.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let UU = this.view.contentDOM.ownerDocument;
        UU.removeEventListener("mousemove", this.move), UU.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(UU, uU) {
        this.scrollSpeed = {
          x: UU,
          y: uU
        }, UU || uU ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: UU,
          y: uU
        } = this.scrollSpeed;
        UU && this.scrollParents.x && (this.scrollParents.x.scrollLeft += UU, UU = 0), uU && this.scrollParents.y && (this.scrollParents.y.scrollTop += uU, uU = 0), (UU || uU) && this.view.win.scrollBy(UU, uU), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(UU) {
        let {
          view: uU
        } = this, FU = OF(this.atoms, this.style.get(UU, this.extend, this.multiple));
        !this.mustSelect && FU.eq(uU.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: FU,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(UU) {
        UU.transactions.some((UU => UU.isUserEvent("input.type"))) ? this.destroy() : this.style.update(UU) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const bt = Object.create(null),
      qt = Object.create(null),
      Ct = GU.ie && GU.ie_version < 15 || GU.ios && GU.webkit_version < 604;

    function vt(UU, uU, FU) {
      for (let tU of UU.facet(uU)) FU = tU(FU, UU);
      return FU
    }

    function it(UU, uU) {
      uU = vt(UU.state, Iu, uU);
      let FU, {
          state: aU
        } = UU,
        gU = 1,
        pU = aU.toText(uU),
        nU = pU.lines == aU.selection.Ie.length;
      if (null != zt && aU.selection.Ie.every((UU => UU.empty)) && zt == pU.toString()) {
        let UU = -1;
        FU = aU.changeByRange((FU => {
          let NU = aU.doc.lineAt(FU.from);
          if (NU.from == UU) return {
            range: FU
          };
          UU = NU.from;
          let dU = aU.toText((nU ? pU.line(gU++).text : uU) + aU.lineBreak);
          return {
            changes: {
              from: NU.from,
              insert: dU
            },
            range: tU.l.cursor(FU.from + dU.length)
          }
        }))
      } else FU = nU ? aU.changeByRange((UU => {
        let uU = pU.line(gU++);
        return {
          changes: {
            from: UU.from,
            to: UU.to,
            insert: uU.text
          },
          range: tU.l.cursor(UU.from + uU.length)
        }
      })) : aU.replaceSelection(pU);
      UU.dispatch(FU, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function st(UU, uU, FU, aU) {
      if (1 == aU) return tU.l.cursor(uU, FU);
      if (2 == aU) return function(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          aU = UU.charCategorizer(uU),
          gU = UU.doc.lineAt(uU),
          pU = uU - gU.from;
        if (0 == gU.length) return tU.l.cursor(uU);
        0 == pU ? FU = 1 : pU == gU.length && (FU = -1);
        let nU = pU,
          NU = pU;
        FU < 0 ? nU = (0, tU.bb)(gU.text, pU, !1) : NU = (0, tU.bb)(gU.text, pU);
        let dU = aU(gU.text.slice(nU, NU));
        for (; nU > 0;) {
          let UU = (0, tU.bb)(gU.text, nU, !1);
          if (aU(gU.text.slice(UU, nU)) != dU) break;
          nU = UU
        }
        for (; NU < gU.length;) {
          let UU = (0, tU.bb)(gU.text, NU);
          if (aU(gU.text.slice(NU, UU)) != dU) break;
          NU = UU
        }
        return tU.l.range(nU + gU.from, NU + gU.from)
      }(UU.state, uU, FU);
      {
        let aU = UU.docView.lineAt(uU, FU),
          gU = UU.state.doc.lineAt(aU ? aU.posAtEnd : uU),
          pU = aU ? aU.posAtStart : gU.from,
          nU = aU ? aU.posAtEnd : gU.to;
        return nU < UU.state.doc.length && nU == gU.to && nU++, tU.l.range(pU, nU)
      }
    }
    qt.scroll = UU => {
      UU.inputState.lastScrollTop = UU.scrollDOM.scrollTop, UU.inputState.lastScrollLeft = UU.scrollDOM.scrollLeft
    }, qt.wheel = qt.mousewheel = UU => {
      UU.inputState.lastWheelEvent = Date.now()
    }, bt.keydown = (UU, uU) => (UU.inputState.setSelectionOrigin("select"), 27 == uU.keyCode && 0 != UU.inputState.tabFocusMode && (UU.inputState.tabFocusMode = Date.now() + 2e3), !1), qt.touchstart = (UU, uU) => {
      let FU = UU.inputState,
        tU = uU.targetTouches[0];
      FU.lastTouchTime = Date.now(), tU && (FU.lastTouchX = tU.clientX, FU.lastTouchY = tU.clientY), FU.setSelectionOrigin("select.pointer")
    }, qt.touchmove = UU => {
      UU.inputState.setSelectionOrigin("select.pointer")
    }, bt.mousedown = (UU, uU) => {
      if (UU.observer.flush(), UU.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let FU = null;
      for (let tU of UU.state.facet(Su))
        if (FU = tU(UU, uU), FU) break;
      if (FU || 0 != uU.button || (FU = function(UU, uU) {
          let FU = UU.posAndSideAtCoords({
              x: uU.clientX,
              y: uU.clientY
            }, !1),
            aU = yt(uU),
            gU = UU.state.selection;
          return {
            update(UU) {
              UU.docChanged && (FU.pos = UU.changes.mapPos(FU.pos), gU = gU.map(UU.changes))
            },
            get(uU, pU, nU) {
              let NU, dU = UU.posAndSideAtCoords({
                  x: uU.clientX,
                  y: uU.clientY
                }, !1),
                AU = st(UU, dU.pos, dU.assoc, aU);
              if (FU.pos != dU.pos && !pU) {
                let uU = st(UU, FU.pos, FU.assoc, aU),
                  gU = Math.min(uU.from, AU.from),
                  pU = Math.max(uU.to, AU.to);
                AU = gU < AU.from ? tU.l.range(gU, pU, AU.assoc) : tU.l.range(pU, gU, AU.assoc)
              }
              return pU ? gU.replaceRange(gU.main.extend(AU.from, AU.to, AU.assoc)) : nU && 1 == aU && gU.Ie.length > 1 && (NU = function(UU, uU) {
                for (let FU = 0; FU < UU.Ie.length; FU++) {
                  let {
                    from: aU,
                    to: gU
                  } = UU.Ie[FU];
                  if (aU <= uU && gU >= uU) return tU.l.create(UU.Ie.slice(0, FU).concat(UU.Ie.slice(FU + 1)), UU.mainIndex == FU ? 0 : UU.mainIndex - (UU.mainIndex > FU ? 1 : 0))
                }
                return null
              }(gU, dU.pos)) ? NU : nU ? gU.addRange(AU) : tU.l.create([AU])
            }
          }
        }(UU, uU)), FU) {
        let tU = !UU.hasFocus;
        UU.inputState.startMouseSelection(new et(UU, uU, FU, tU)), tU && UU.observer.ignore((() => {
          Fu(UU.contentDOM);
          let uU = UU.root.activeElement;
          uU && !uU.contains(UU.contentDOM) && uU.blur()
        }));
        let aU = UU.inputState.mouseSelection;
        if (aU) return aU.start(uU), !1 === aU.dragging
      } else UU.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Gt = GU.ie && GU.ie_version <= 11;
    let Pt = null,
      ht = 0,
      Et = 0;

    function yt(UU) {
      if (!Gt) return UU.detail;
      let uU = Pt,
        FU = Et;
      return Pt = UU, Et = Date.now(), ht = !uU || FU > Date.now() - 400 && Math.abs(uU.clientX - UU.clientX) < 2 && Math.abs(uU.clientY - UU.clientY) < 2 ? (ht + 1) % 3 : 1
    }

    function ct(UU, uU, FU, tU) {
      if (!(FU = vt(UU.state, Iu, FU))) return;
      let aU = UU.posAtCoords({
          x: uU.clientX,
          y: uU.clientY
        }, !1),
        {
          draggedContent: gU
        } = UU.inputState,
        pU = tU && gU && function(UU, uU) {
          let FU = UU.state.facet(Ju);
          return FU.length ? FU[0](uU) : GU.mac ? !uU.altKey : !uU.ctrlKey
        }(UU, uU) ? {
          from: gU.from,
          to: gU.to
        } : null,
        nU = {
          from: aU,
          insert: FU
        },
        NU = UU.state.changes(pU ? [pU, nU] : nU);
      UU.focus(), UU.dispatch({
        changes: NU,
        selection: {
          anchor: NU.mapPos(aU, -1),
          head: NU.mapPos(aU, 1)
        },
        userEvent: pU ? "move.drop" : "input.drop"
      }), UU.inputState.draggedContent = null
    }
    bt.dragstart = (UU, uU) => {
      let {
        selection: {
          main: FU
        }
      } = UU.state;
      if (uU.target.draggable) {
        let aU = UU.docView.tile.nearest(uU.target);
        if (aU && aU.isWidget()) {
          let UU = aU.posAtStart,
            uU = UU + aU.length;
          (UU >= FU.to || uU <= FU.from) && (FU = tU.l.range(UU, uU))
        }
      }
      let {
        inputState: aU
      } = UU;
      return aU.mouseSelection && (aU.mouseSelection.dragging = !0), aU.draggedContent = FU, uU.dataTransfer && (uU.dataTransfer.setData("Text", vt(UU.state, ku, UU.state.sliceDoc(FU.from, FU.to))), uU.dataTransfer.effectAllowed = "copyMove"), !1
    }, bt.dragend = UU => (UU.inputState.draggedContent = null, !1), bt.drop = (UU, uU) => {
      if (!uU.dataTransfer) return !1;
      if (UU.state.readOnly) return !0;
      let FU = uU.dataTransfer.files;
      if (FU && FU.length) {
        let tU = Array(FU.length),
          aU = 0,
          gU = () => {
            ++aU == FU.length && ct(UU, uU, tU.filter((UU => null != UU)).join(UU.state.lineBreak), !1)
          };
        for (let UU = 0; UU < FU.length; UU++) {
          let uU = new FileReader;
          uU.onerror = gU, uU.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(uU.result) || (tU[UU] = uU.result), gU()
          }, uU.readAsText(FU[UU])
        }
        return !0
      } {
        let FU = uU.dataTransfer.getData("Text");
        if (FU) return ct(UU, uU, FU, !0), !0
      }
      return !1
    }, bt.paste = (UU, uU) => {
      if (UU.state.readOnly) return !0;
      UU.observer.flush();
      let FU = Ct ? null : uU.clipboardData;
      return FU ? (it(UU, FU.getData("text/plain") || FU.getData("text/uri-list")), !0) : (function(UU) {
        let uU = UU.dom.parentNode;
        if (!uU) return;
        let FU = uU.appendChild(document.createElement("textarea"));
        FU.style.cssText = "position: fixed; left: -10000px; top: 10px", FU.focus(), setTimeout((() => {
          UU.focus(), FU.remove(), it(UU, FU.value)
        }), 50)
      }(UU), !1)
    };
    let zt = null;
    bt.copy = bt.cut = (UU, uU) => {
      if (!XU(UU.contentDOM, UU.observer.selectionRange)) return !1;
      let {
        text: FU,
        Ie: tU,
        linewise: aU
      } = function(UU) {
        let uU = [],
          FU = [],
          tU = !1;
        for (let aU of UU.selection.Ie) aU.empty || (uU.push(UU.sliceDoc(aU.from, aU.to)), FU.push(aU));
        if (!uU.length) {
          let aU = -1;
          for (let {
              from: tU
            }
            of UU.selection.Ie) {
            let gU = UU.doc.lineAt(tU);
            gU.number > aU && (uU.push(gU.text), FU.push({
              from: gU.from,
              to: Math.min(UU.doc.length, gU.to + 1)
            })), aU = gU.number
          }
          tU = !0
        }
        return {
          text: vt(UU, ku, uU.join(UU.lineBreak)),
          Ie: FU,
          linewise: tU
        }
      }(UU.state);
      if (!FU && !aU) return !1;
      zt = aU ? FU : null, "cut" != uU.type || UU.state.readOnly || UU.dispatch({
        changes: tU,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let gU = Ct ? null : uU.clipboardData;
      return gU ? (gU.clearData(), gU.setData("text/plain", FU), !0) : (function(UU, uU) {
        let FU = UU.dom.parentNode;
        if (!FU) return;
        let tU = FU.appendChild(document.createElement("textarea"));
        tU.style.cssText = "position: fixed; left: -10000px; top: 10px", tU.value = uU, tU.focus(), tU.selectionEnd = uU.length, tU.selectionStart = 0, setTimeout((() => {
          tU.remove(), UU.focus()
        }), 50)
      }(UU, FU), !1)
    };
    const Jt = tU.d.define();

    function St(UU, uU) {
      let FU = [];
      for (let tU of UU.facet(ru)) {
        let aU = tU(UU, uU);
        aU && FU.push(aU)
      }
      return FU.length ? UU.update({
        effects: FU,
        annotations: Jt.of(!0)
      }) : null
    }

    function Zt(UU) {
      setTimeout((() => {
        let uU = UU.hasFocus;
        if (uU != UU.inputState.notifiedFocused) {
          let FU = St(UU.state, uU);
          FU ? UU.dispatch(FU) : UU.update([])
        }
      }), 10)
    }
    qt.focus = UU => {
      UU.inputState.lastFocusTime = Date.now(), UU.scrollDOM.scrollTop || !UU.inputState.lastScrollTop && !UU.inputState.lastScrollLeft || (UU.scrollDOM.scrollTop = UU.inputState.lastScrollTop, UU.scrollDOM.scrollLeft = UU.inputState.lastScrollLeft), Zt(UU)
    }, qt.blur = UU => {
      UU.observer.clearSelectionRange(), Zt(UU)
    }, qt.compositionstart = qt.compositionupdate = UU => {
      UU.observer.editContext || (null == UU.inputState.compositionFirstChange && (UU.inputState.compositionFirstChange = !0), UU.inputState.composing < 0 && (UU.inputState.composing = 0))
    }, qt.compositionend = UU => {
      UU.observer.editContext || (UU.inputState.composing = -1, UU.inputState.compositionEndedAt = Date.now(), UU.inputState.compositionPendingKey = !0, UU.inputState.compositionPendingChange = UU.observer.pendingRecords().length > 0, UU.inputState.compositionFirstChange = null, GU.chrome && GU.android ? UU.observer.flushSoon() : UU.inputState.compositionPendingChange ? Promise.resolve().then((() => UU.observer.flush())) : setTimeout((() => {
        UU.inputState.composing < 0 && UU.docView.hasComposition && UU.update([])
      }), 50))
    }, qt.contextmenu = UU => {
      UU.inputState.lastContextMenu = Date.now()
    }, bt.beforeinput = (UU, uU) => {
      var FU, tU;
      if ("insertText" != uU.inputType && "insertCompositionText" != uU.inputType || (UU.inputState.insertingText = uU.data, UU.inputState.insertingTextAt = Date.now()), "insertReplacementText" == uU.inputType && UU.observer.editContext) {
        let tU = null === (FU = uU.dataTransfer) || void 0 === FU ? void 0 : FU.getData("text/plain"),
          aU = uU.getTargetRanges();
        if (tU && aU.length) {
          let uU = aU[0],
            FU = UU.posAtDOM(uU.startContainer, uU.startOffset),
            gU = UU.posAtDOM(uU.endContainer, uU.endOffset);
          return pt(UU, {
            from: FU,
            to: gU,
            insert: UU.state.toText(tU)
          }, null), !0
        }
      }
      let aU;
      if (GU.chrome && GU.android && (aU = Wt.find((UU => UU.inputType == uU.inputType))) && (UU.observer.delayAndroidKey(aU.key, aU.keyCode), "Backspace" == aU.key || "Delete" == aU.key)) {
        let uU = (null === (tU = window.visualViewport) || void 0 === tU ? void 0 : tU.height) || 0;
        setTimeout((() => {
          var FU;
          ((null === (FU = window.visualViewport) || void 0 === FU ? void 0 : FU.height) || 0) > uU + 10 && UU.hasFocus && (UU.contentDOM.blur(), UU.focus())
        }), 100)
      }
      return GU.ios && "deleteContentForward" == uU.inputType && UU.observer.flushSoon(), GU.safari && "insertText" == uU.inputType && UU.inputState.composing >= 0 && setTimeout((() => qt.compositionend(UU, uU)), 20), !1
    };
    const jt = new Set;
    const Qt = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let rt = !1;

    function It() {
      rt = !1
    }
    class kt {
      constructor(UU) {
        this.lineWrapping = UU, this.doc = tU.Q.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(UU, uU) {
        let FU = this.doc.lineAt(uU).number - this.doc.lineAt(UU).number + 1;
        return this.lineWrapping && (FU += Math.max(0, Math.ceil((uU - UU - FU * this.lineLength * .5) / this.lineLength))), this.lineHeight * FU
      }
      heightForLine(UU) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((UU - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(UU) {
        return this.doc = UU, this
      }
      mustRefreshForWrapping(UU) {
        return Qt.indexOf(UU) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(UU) {
        let uU = !1;
        for (let FU = 0; FU < UU.length; FU++) {
          let tU = UU[FU];
          tU < 0 ? FU++ : this.heightSamples[Math.floor(10 * tU)] || (uU = !0, this.heightSamples[Math.floor(10 * tU)] = !0)
        }
        return uU
      }
      refresh(UU, uU, FU, tU, aU, gU) {
        let pU = Qt.indexOf(UU) > -1,
          nU = Math.abs(uU - this.lineHeight) > .3 || this.lineWrapping != pU || Math.abs(FU - this.charWidth) > .1;
        if (this.lineWrapping = pU, this.lineHeight = uU, this.charWidth = FU, this.textHeight = tU, this.lineLength = aU, nU) {
          this.heightSamples = {};
          for (let UU = 0; UU < gU.length; UU++) {
            let uU = gU[UU];
            uU < 0 ? UU++ : this.heightSamples[Math.floor(10 * uU)] = !0
          }
        }
        return nU
      }
    }
    class Bt {
      constructor(UU, uU) {
        this.from = UU, this.heights = uU, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Mt {
      constructor(UU, uU, FU, tU, aU) {
        this.from = UU, this.length = uU, this.top = FU, this.height = tU, this._content = aU
      }
      get type() {
        return "number" == typeof this._content ? JU.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof QU ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(UU) {
        let uU = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(UU._content) ? UU._content : [UU]);
        return new Mt(this.from, this.length + UU.length, this.top, this.height + UU.height, uU)
      }
    }
    var Xt = function(UU) {
      return UU[UU.ByPos = 0] = "ByPos", UU[UU.ByHeight = 1] = "ByHeight", UU[UU.ByPosNoHeight = 2] = "ByPosNoHeight", UU
    }(Xt || (Xt = {}));
    const Rt = .001;
    class ft {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = UU, this.height = uU, this.flags = FU
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(UU) {
        this.flags = (UU ? 2 : 0) | -3 & this.flags
      }
      setHeight(UU) {
        this.height != UU && (Math.abs(this.height - UU) > Rt && (rt = !0), this.height = UU)
      }
      replace(UU, uU, FU) {
        return ft.of(FU)
      }
      decomposeLeft(UU, uU) {
        uU.push(this)
      }
      decomposeRight(UU, uU) {
        uU.push(this)
      }
      applyChanges(UU, uU, FU, tU) {
        let aU = this,
          gU = FU.doc;
        for (let pU = tU.length - 1; pU >= 0; pU--) {
          let {
            fromA: nU,
            toA: NU,
            fromB: dU,
            toB: AU
          } = tU[pU], oU = aU.lineAt(nU, Xt.ByPosNoHeight, FU.setDoc(uU), 0, 0), WU = oU.to >= NU ? oU : aU.lineAt(NU, Xt.ByPosNoHeight, FU, 0, 0);
          for (AU += WU.to - NU, NU = WU.to; pU > 0 && oU.from <= tU[pU - 1].toA;) nU = tU[pU - 1].fromA, dU = tU[pU - 1].fromB, pU--, nU < oU.from && (oU = aU.lineAt(nU, Xt.ByPosNoHeight, FU, 0, 0));
          dU += oU.from - nU, nU = oU.from;
          let KU = Vt.build(FU.setDoc(gU), UU, dU, AU);
          aU = lt(aU, aU.replace(nU, NU, KU))
        }
        return aU.updateHeight(FU, 0)
      }
      static empty() {
        return new Ht(0, 0, 0)
      }
      static of (UU) {
        if (1 == UU.length) return UU[0];
        let uU = 0,
          FU = UU.length,
          tU = 0,
          aU = 0;
        for (;;)
          if (uU == FU)
            if (tU > 2 * aU) {
              let aU = UU[uU - 1];
              aU.break ? UU.splice(--uU, 1, aU.left, null, aU.right) : UU.splice(--uU, 1, aU.left, aU.right), FU += 1 + aU.break, tU -= aU.size
            } else {
              if (!(aU > 2 * tU)) break;
              {
                let uU = UU[FU];
                uU.break ? UU.splice(FU, 1, uU.left, null, uU.right) : UU.splice(FU, 1, uU.left, uU.right), FU += 2 + uU.break, aU -= uU.size
              }
            }
        else if (tU < aU) {
          let FU = UU[uU++];
          FU && (tU += FU.size)
        } else {
          let uU = UU[--FU];
          uU && (aU += uU.size)
        }
        let gU = 0;
        return null == UU[uU - 1] ? (gU = 1, uU--) : null == UU[uU] && (gU = 1, FU++), new wt(ft.of(UU.slice(0, uU)), gU, ft.of(UU.slice(FU)))
      }
    }

    function lt(UU, uU) {
      return UU == uU ? UU : (UU.constructor != uU.constructor && (rt = !0), uU)
    }
    ft.prototype.size = 1;
    const Ot = SU.replace({});
    class Tt extends ft {
      constructor(UU, uU, FU) {
        super(UU, uU), this.deco = FU, this.spaceAbove = 0
      }
      mainBlock(UU, uU) {
        return new Mt(uU, this.length, UU + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(UU, uU, FU, tU) {
        return this.spaceAbove && UU < FU + this.spaceAbove ? new Mt(tU, 0, FU, this.spaceAbove, Ot) : this.mainBlock(FU, tU)
      }
      lineAt(UU, uU, FU, tU, aU) {
        let gU = this.mainBlock(tU, aU);
        return this.spaceAbove ? this.blockAt(0, FU, tU, aU).join(gU) : gU
      }
      forEachLine(UU, uU, FU, tU, aU, gU) {
        UU <= aU + this.length && uU >= aU && gU(this.lineAt(0, Xt.ByPos, FU, tU, aU))
      }
      setMeasuredHeight(UU) {
        let uU = UU.heights[UU.index++];
        uU < 0 ? (this.spaceAbove = -uU, uU = UU.heights[UU.index++]) : this.spaceAbove = 0, this.setHeight(uU)
      }
      updateHeight(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 3 ? arguments[3] : void 0;
        return FU && FU.from <= uU && FU.more && this.setMeasuredHeight(FU), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class Ht extends Tt {
      constructor(UU, uU, FU) {
        super(UU, uU, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = FU
      }
      mainBlock(UU, uU) {
        return new Mt(uU, this.length, UU + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(UU, uU, FU) {
        let tU = FU[0];
        return 1 == FU.length && (tU instanceof Ht || tU instanceof mt && 4 & tU.flags) && Math.abs(this.length - tU.length) < 10 ? (tU instanceof mt ? tU = new Ht(tU.length, this.height, this.spaceAbove) : tU.height = this.height, this.outdated || (tU.outdated = !1), tU) : ft.of(FU)
      }
      updateHeight(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = arguments.length > 3 ? arguments[3] : void 0;
        return tU && tU.from <= uU && tU.more ? this.setMeasuredHeight(tU) : (FU || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, UU.heightForLine(this.length - this.collapsed)) + this.breaks * UU.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class mt extends ft {
      constructor(UU) {
        super(UU, 0)
      }
      heightMetrics(UU, uU) {
        let FU, tU = UU.doc.lineAt(uU).number,
          aU = UU.doc.lineAt(uU + this.length).number,
          gU = aU - tU + 1,
          pU = 0;
        if (UU.lineWrapping) {
          let uU = Math.min(this.height, UU.lineHeight * gU);
          FU = uU / gU, this.length > gU + 1 && (pU = (this.height - uU) / (this.length - gU - 1))
        } else FU = this.height / gU;
        return {
          firstLine: tU,
          lastLine: aU,
          perLine: FU,
          perChar: pU
        }
      }
      blockAt(UU, uU, FU, tU) {
        let {
          firstLine: aU,
          lastLine: gU,
          perLine: pU,
          perChar: nU
        } = this.heightMetrics(uU, tU);
        if (uU.lineWrapping) {
          let aU = tU + (UU < uU.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (UU - FU) / this.height)) * this.length)),
            gU = uU.doc.lineAt(aU),
            NU = pU + gU.length * nU,
            dU = Math.max(FU, UU - NU / 2);
          return new Mt(gU.from, gU.length, dU, NU, 0)
        } {
          let tU = Math.max(0, Math.min(gU - aU, Math.floor((UU - FU) / pU))),
            {
              from: nU,
              length: NU
            } = uU.doc.line(aU + tU);
          return new Mt(nU, NU, FU + pU * tU, pU, 0)
        }
      }
      lineAt(UU, uU, FU, tU, aU) {
        if (uU == Xt.ByHeight) return this.blockAt(UU, FU, tU, aU);
        if (uU == Xt.ByPosNoHeight) {
          let {
            from: uU,
            to: tU
          } = FU.doc.lineAt(UU);
          return new Mt(uU, tU - uU, 0, 0, 0)
        }
        let {
          firstLine: gU,
          perLine: pU,
          perChar: nU
        } = this.heightMetrics(FU, aU), NU = FU.doc.lineAt(UU), dU = pU + NU.length * nU, AU = NU.number - gU, oU = tU + pU * AU + nU * (NU.from - aU - AU);
        return new Mt(NU.from, NU.length, Math.max(tU, Math.min(oU, tU + this.height - dU)), dU, 0)
      }
      forEachLine(UU, uU, FU, tU, aU, gU) {
        UU = Math.max(UU, aU), uU = Math.min(uU, aU + this.length);
        let {
          firstLine: pU,
          perLine: nU,
          perChar: NU
        } = this.heightMetrics(FU, aU);
        for (let dU = UU, AU = tU; dU <= uU;) {
          let uU = FU.doc.lineAt(dU);
          if (dU == UU) {
            let FU = uU.number - pU;
            AU += nU * FU + NU * (UU - aU - FU)
          }
          let tU = nU + NU * uU.length;
          gU(new Mt(uU.from, uU.length, AU, tU, 0)), AU += tU, dU = uU.to + 1
        }
      }
      replace(UU, uU, FU) {
        let tU = this.length - uU;
        if (tU > 0) {
          let UU = FU[FU.length - 1];
          UU instanceof mt ? FU[FU.length - 1] = new mt(UU.length + tU) : FU.push(null, new mt(tU - 1))
        }
        if (UU > 0) {
          let uU = FU[0];
          uU instanceof mt ? FU[0] = new mt(UU + uU.length) : FU.unshift(new mt(UU - 1), null)
        }
        return ft.of(FU)
      }
      decomposeLeft(UU, uU) {
        uU.push(new mt(UU - 1), null)
      }
      decomposeRight(UU, uU) {
        uU.push(null, new mt(this.length - UU - 1))
      }
      updateHeight(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = arguments.length > 3 ? arguments[3] : void 0,
          aU = uU + this.length;
        if (tU && tU.from <= uU + this.length && tU.more) {
          let FU = [],
            gU = Math.max(uU, tU.from),
            pU = -1;
          for (tU.from > uU && FU.push(new mt(tU.from - uU - 1).updateHeight(UU, uU)); gU <= aU && tU.more;) {
            let uU = UU.doc.lineAt(gU).length;
            FU.length && FU.push(null);
            let aU = tU.heights[tU.index++],
              nU = 0;
            aU < 0 && (nU = -aU, aU = tU.heights[tU.index++]), -1 == pU ? pU = aU : Math.abs(aU - pU) >= Rt && (pU = -2);
            let NU = new Ht(uU, aU, nU);
            NU.outdated = !1, FU.push(NU), gU += uU + 1
          }
          gU <= aU && FU.push(null, new mt(aU - gU).updateHeight(UU, gU));
          let nU = ft.of(FU);
          return (pU < 0 || Math.abs(nU.height - this.height) >= Rt || Math.abs(pU - this.heightMetrics(UU, uU).perLine) >= Rt) && (rt = !0), lt(this, nU)
        }
        return (FU || this.outdated) && (this.setHeight(UU.heightForGap(uU, uU + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class wt extends ft {
      constructor(UU, uU, FU) {
        super(UU.length + uU + FU.length, UU.height + FU.height, uU | (UU.outdated || FU.outdated ? 2 : 0)), this.left = UU, this.right = FU, this.size = UU.size + FU.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(UU, uU, FU, tU) {
        let aU = FU + this.left.height;
        return UU < aU ? this.left.blockAt(UU, uU, FU, tU) : this.right.blockAt(UU, uU, aU, tU + this.left.length + this.break)
      }
      lineAt(UU, uU, FU, tU, aU) {
        let gU = tU + this.left.height,
          pU = aU + this.left.length + this.break,
          nU = uU == Xt.ByHeight ? UU < gU : UU < pU,
          NU = nU ? this.left.lineAt(UU, uU, FU, tU, aU) : this.right.lineAt(UU, uU, FU, gU, pU);
        if (this.break || (nU ? NU.to < pU : NU.from > pU)) return NU;
        let dU = uU == Xt.ByPosNoHeight ? Xt.ByPosNoHeight : Xt.ByPos;
        return nU ? NU.join(this.right.lineAt(pU, dU, FU, gU, pU)) : this.left.lineAt(pU, dU, FU, tU, aU).join(NU)
      }
      forEachLine(UU, uU, FU, tU, aU, gU) {
        let pU = tU + this.left.height,
          nU = aU + this.left.length + this.break;
        if (this.break) UU < nU && this.left.forEachLine(UU, uU, FU, tU, aU, gU), uU >= nU && this.right.forEachLine(UU, uU, FU, pU, nU, gU);
        else {
          let NU = this.lineAt(nU, Xt.ByPos, FU, tU, aU);
          UU < NU.from && this.left.forEachLine(UU, NU.from - 1, FU, tU, aU, gU), NU.to >= UU && NU.from <= uU && gU(NU), uU > NU.to && this.right.forEachLine(NU.to + 1, uU, FU, pU, nU, gU)
        }
      }
      replace(UU, uU, FU) {
        let tU = this.left.length + this.break;
        if (uU < tU) return this.balanced(this.left.replace(UU, uU, FU), this.right);
        if (UU > this.left.length) return this.balanced(this.left, this.right.replace(UU - tU, uU - tU, FU));
        let aU = [];
        UU > 0 && this.decomposeLeft(UU, aU);
        let gU = aU.length;
        for (let pU of FU) aU.push(pU);
        if (UU > 0 && Yt(aU, gU - 1), uU < this.length) {
          let UU = aU.length;
          this.decomposeRight(uU, aU), Yt(aU, UU)
        }
        return ft.of(aU)
      }
      decomposeLeft(UU, uU) {
        let FU = this.left.length;
        if (UU <= FU) return this.left.decomposeLeft(UU, uU);
        uU.push(this.left), this.break && (FU++, UU >= FU && uU.push(null)), UU > FU && this.right.decomposeLeft(UU - FU, uU)
      }
      decomposeRight(UU, uU) {
        let FU = this.left.length,
          tU = FU + this.break;
        if (UU >= tU) return this.right.decomposeRight(UU - tU, uU);
        UU < FU && this.left.decomposeRight(UU, uU), this.break && UU < tU && uU.push(null), uU.push(this.right)
      }
      balanced(UU, uU) {
        return UU.size > 2 * uU.size || uU.size > 2 * UU.size ? ft.of(this.break ? [UU, null, uU] : [UU, uU]) : (this.left = lt(this.left, UU), this.right = lt(this.right, uU), this.setHeight(UU.height + uU.height), this.outdated = UU.outdated || uU.outdated, this.size = UU.size + uU.size, this.length = UU.length + this.break+uU.length, this)
      }
      updateHeight(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: aU,
            right: gU
          } = this,
          pU = uU + aU.length + this.break,
          nU = null;
        return tU && tU.from <= uU + aU.length && tU.more ? nU = aU = aU.updateHeight(UU, uU, FU, tU) : aU.updateHeight(UU, uU, FU), tU && tU.from <= pU + gU.length && tU.more ? nU = gU = gU.updateHeight(UU, pU, FU, tU) : gU.updateHeight(UU, pU, FU), nU ? this.balanced(aU, gU) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function Yt(UU, uU) {
      let FU, tU;
      null == UU[uU] && (FU = UU[uU - 1]) instanceof mt && (tU = UU[uU + 1]) instanceof mt && UU.splice(uU - 1, 3, new mt(FU.length + 1 + tU.length))
    }
    class Vt {
      constructor(UU, uU) {
        this.pos = UU, this.oracle = uU, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = UU
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(UU, uU) {
        if (this.lineStart > -1) {
          let UU = Math.min(uU, this.lineEnd),
            FU = this.nodes[this.nodes.length - 1];
          FU instanceof Ht ? FU.length += UU - this.pos : (UU > this.pos || !this.isCovered) && this.nodes.push(new Ht(UU - this.pos, -1, 0)), this.writtenTo = UU, uU > UU && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = uU
      }
      point(UU, uU, FU) {
        if (UU < uU || FU.heightRelevant) {
          let tU = FU.widget ? FU.widget.estimatedHeight : 0,
            aU = FU.widget ? FU.widget.lineBreaks : 0;
          tU < 0 && (tU = this.oracle.lineHeight);
          let gU = uU - UU;
          FU.block ? this.gaU(new Tt(gU, tU, FU)) : (gU || aU || tU >= 5) && this.addLineDeco(tU, aU, gU)
        } else uU > UU && this.span(UU, uU);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: UU,
          to: uU
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = UU, this.lineEnd = uU, this.writtenTo < UU && ((this.writtenTo < UU - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, UU - 1)), this.nodes.push(null)), this.pos > UU && this.nodes.push(new Ht(this.pos - UU, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(UU, uU) {
        let FU = new mt(uU - UU);
        return this.oracle.doc.lineAt(UU).to == uU && (FU.flags |= 4), FU
      }
      ensureLine() {
        this.enterLine();
        let UU = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (UU instanceof Ht) return UU;
        let uU = new Ht(0, -1, 0);
        return this.nodes.push(uU), uU
      }
      gaU(UU) {
        this.enterLine();
        let uU = UU.deco;
        uU && uU.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(UU), this.writtenTo = this.pos = this.pos + UU.length, uU && uU.endSide > 0 && (this.covering = UU)
      }
      addLineDeco(UU, uU, FU) {
        let tU = this.ensureLine();
        tU.length += FU, tU.collapsed += FU, tU.widgetHeight = Math.max(tU.widgetHeight, UU), tU.breaks += uU, this.writtenTo = this.pos = this.pos + FU
      }
      finish(UU) {
        let uU = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || uU instanceof Ht || this.isCovered ? (this.writtenTo < this.pos || null == uU) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new Ht(0, -1, 0));
        let FU = UU;
        for (let tU of this.nodes) tU instanceof Ht && tU.updateHeight(this.oracle, FU), FU += tU ? tU.length : 1;
        return this.nodes
      }
      static build(UU, uU, FU, aU) {
        let gU = new Vt(FU, UU);
        return tU.E.spans(uU, FU, aU, gU, 0), gU.finish(FU)
      }
    }
    class Dt {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(UU, uU, FU, tU) {
        (UU < uU || FU && FU.heightRelevant || tU && tU.heightRelevant) && IU(UU, uU, this.changes, 5)
      }
    }

    function Ua(UU, uU) {
      let FU = UU.getBoundingClientRect(),
        tU = UU.ownerDocument,
        aU = tU.defaultView || window,
        gU = Math.max(0, FU.left),
        pU = Math.min(aU.innerWidth, FU.right),
        nU = Math.max(0, FU.top),
        NU = Math.min(aU.innerHeight, FU.bottom);
      for (let dU = UU.parentNode; dU && dU != tU.body;)
        if (1 == dU.nodeType) {
          let uU = dU,
            FU = window.getComputedStyle(uU);
          if ((uU.scrollHeight > uU.clientHeight || uU.scrollWidth > uU.clientWidth) && "visible" != FU.overflow) {
            let FU = uU.getBoundingClientRect();
            gU = Math.max(gU, FU.left), pU = Math.min(pU, FU.right), nU = Math.max(nU, FU.top), NU = Math.min(dU == UU.parentNode ? aU.innerHeight : NU, FU.bottom)
          }
          dU = "absolute" == FU.position || "fixed" == FU.position ? uU.offsetParent : uU.parentNode
        } else {
          if (11 != dU.nodeType) break;
          dU = dU.host
        } return {
        left: gU - FU.left,
        right: Math.max(gU, pU) - FU.left,
        top: nU - (FU.top + uU),
        bottom: Math.max(nU, NU) - (FU.top + uU)
      }
    }

    function ua(UU, uU) {
      let FU = UU.getBoundingClientRect();
      return {
        left: 0,
        right: FU.right - FU.left,
        top: uU,
        bottom: FU.bottom - (FU.top + uU)
      }
    }
    class Fa {
      constructor(UU, uU, FU, tU) {
        this.from = UU, this.to = uU, this.size = FU, this.displaySize = tU
      }
      static same(UU, uU) {
        if (UU.length != uU.length) return !1;
        for (let FU = 0; FU < UU.length; FU++) {
          let tU = UU[FU],
            aU = uU[FU];
          if (tU.from != aU.from || tU.to != aU.to || tU.size != aU.size) return !1
        }
        return !0
      }
      draw(UU, uU) {
        return SU.replace({
          widget: new ta(this.displaySize * (uU ? UU.scaleY : UU.scaleX), uU)
        }).range(this.from, this.to)
      }
    }
    class ta extends zU {
      constructor(UU, uU) {
        super(), this.size = UU, this.vertical = uU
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
    class aa {
      constructor(UU, uU) {
        this.view = UU, this.state = uU, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = Na, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = du.LTR, this.QFU = [], this.mustEnforceCursorAssoc = !1;
        let FU = uU.facet(Du).some((UU => "function" != typeof UU && "cm-lineWrapping" == UU.class));
        this.heightOracle = new kt(FU), this.stateDeco = da(uU), this.heightMap = ft.empty().applyChanges(this.stateDeco, tU.Q.empty, this.heightOracle.setDoc(uU.doc), [new dF(0, 0, 0, uU.doc.length)]);
        for (let tU = 0; tU < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); tU++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = SU.set(this.lineGaps.map((UU => UU.draw(this, !1)))), this.scrollParent = UU.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let UU = [this.viewport],
          {
            main: uU
          } = this.state.selection;
        for (let FU = 0; FU <= 1; FU++) {
          let tU = FU ? uU.head : uU.anchor;
          if (!UU.some((UU => {
              let {
                from: uU,
                to: FU
              } = UU;
              return tU >= uU && tU <= FU
            }))) {
            let {
              from: uU,
              to: FU
            } = this.lineBlockAt(tU);
            UU.push(new ga(uU, FU))
          }
        }
        return this.viewports = UU.sort(((UU, uU) => UU.from - uU.from)), this.updateScaler()
      }
      updateScaler() {
        let UU = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? Na : new Aa(this.heightOracle, this.heightMap, this.viewports), UU.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (UU => {
          this.viewportLines.push(oa(UU, this.scaler))
        }))
      }
      update(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = UU.state;
        let FU = this.stateDeco;
        this.stateDeco = da(this.state);
        let aU = UU.changedRanges,
          gU = dF.extendWithRanges(aU, function(UU, uU, FU) {
            let aU = new Dt;
            return tU.E.compare(UU, uU, FU, aU, 0), aU.changes
          }(FU, this.stateDeco, UU ? UU.changes : tU.ChangeSet.empty(this.state.doc.length))),
          pU = this.heightMap.height,
          nU = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        It(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, UU.startState.doc, this.heightOracle.setDoc(this.state.doc), gU), (this.heightMap.height != pU || rt) && (UU.flags |= 2), nU ? (this.scrollAnchorPos = UU.changes.mapPos(nU.from, -1), this.scrollAnchorHeight = nU.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = pU);
        let NU = gU.length ? this.mapViewport(this.viewport, UU.changes) : this.viewport;
        (uU && (uU.range.head < NU.from || uU.range.head > NU.to) || !this.viewportIsAppropriate(NU)) && (NU = this.getViewport(0, uU));
        let dU = NU.from != this.viewport.from || NU.to != this.viewport.to;
        this.viewport = NU, UU.flags |= this.updateForViewport(), (dU || !UU.changes.empty || 2 & UU.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, UU.changes))), UU.flags |= this.computeVisibleRanges(UU.changes), uU && (this.scrollTarget = uU), !this.mustEnforceCursorAssoc && (UU.selectionSet || UU.focusChanged) && UU.view.lineWrapping && UU.state.selection.main.empty && UU.state.selection.main.assoc && !UU.state.facet(Mu) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: UU
        } = this, uU = UU.contentDOM, FU = window.getComputedStyle(uU), aU = this.heightOracle, gU = FU.whiteSpace;
        this.defaultTextDirection = "rtl" == FU.direction ? du.RTL : du.LTR;
        let pU = this.heightOracle.mustRefreshForWrapping(gU) || "refresh" === this.mustMeasureContent,
          nU = uU.getBoundingClientRect(),
          NU = pU || this.mustMeasureContent || this.contentDOMHeight != nU.height;
        this.contentDOMHeight = nU.height, this.mustMeasureContent = !1;
        let dU = 0,
          AU = 0;
        if (nU.width && nU.height) {
          let {
            scaleX: UU,
            scaleY: FU
          } = YU(uU, nU);
          (UU > .005 && Math.abs(this.scaleX - UU) > .005 || FU > .005 && Math.abs(this.scaleY - FU) > .005) && (this.scaleX = UU, this.scaleY = FU, dU |= 16, pU = NU = !0)
        }
        let oU = (parseInt(FU.paddingTop) || 0) * this.scaleY,
          WU = (parseInt(FU.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == oU && this.paddingBottom == WU || (this.paddingTop = oU, this.paddingBottom = WU, dU |= 18), this.editorWidth != UU.scrollDOM.clientWidth && (aU.lineWrapping && (NU = !0), this.editorWidth = UU.scrollDOM.clientWidth, dU |= 16);
        let KU = VU(this.view.contentDOM, !1).y;
        KU != this.scrollParent && (this.scrollParent = KU, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let xU = this.getScrollOffset();
        this.scrollOffset != xU && (this.scrollAnchorHeight = -1, this.scrollOffset = xU), this.scrolledToBottom = gu(this.scrollParent || UU.win);
        let LU = (this.printing ? ua : Ua)(uU, this.paddingTop),
          eU = LU.top - this.pixelViewport.top,
          bU = LU.bottom - this.pixelViewport.bottom;
        this.pixelViewport = LU;
        let qU = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (qU != this.inView && (this.inView = qU, qU && (NU = !0)), !this.inView && !this.scrollTarget && ! function(UU) {
            let uU = UU.getBoundingClientRect(),
              FU = UU.ownerDocument.defaultView || window;
            return uU.left < FU.innerWidth && uU.right > 0 && uU.top < FU.innerHeight && uU.bottom > 0
          }(UU.dom)) return 0;
        let CU = nU.width;
        if (this.contentDOMWidth == CU && this.editorHeight == UU.scrollDOM.clientHeight || (this.contentDOMWidth = nU.width, this.editorHeight = UU.scrollDOM.clientHeight, dU |= 16), NU) {
          let uU = UU.docView.measureVisibleLineHeights(this.viewport);
          if (aU.mustRefreshForHeights(uU) && (pU = !0), pU || aU.lineWrapping && Math.abs(CU - this.contentDOMWidth) > aU.charWidth) {
            let {
              lineHeight: FU,
              charWidth: tU,
              textHeight: nU
            } = UU.docView.measureTextSize();
            pU = FU > 0 && aU.refresh(gU, FU, tU, nU, Math.max(5, CU / tU), uU), pU && (UU.docView.minWidth = 0, dU |= 16)
          }
          eU > 0 && bU > 0 ? AU = Math.max(eU, bU) : eU < 0 && bU < 0 && (AU = Math.min(eU, bU)), It();
          for (let FU of this.viewports) {
            let gU = FU.from == this.viewport.from ? uU : UU.docView.measureVisibleLineHeights(FU);
            this.heightMap = (pU ? ft.empty().applyChanges(this.stateDeco, tU.Q.empty, this.heightOracle, [new dF(0, 0, 0, UU.state.doc.length)]) : this.heightMap).updateHeight(aU, 0, pU, new Bt(FU.from, gU))
          }
          rt && (dU |= 2)
        }
        let vU = !this.viewportIsAppropriate(this.viewport, AU) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return vU && (2 & dU && (dU |= this.updateScaler()), this.viewport = this.getViewport(AU, this.scrollTarget), dU |= this.updateForViewport()), (2 & dU || vU) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(pU ? [] : this.lineGaps, UU)), dU |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, UU.docView.enforceCursorAssoc()), dU
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(UU, uU) {
        let FU = .5 - Math.max(-.5, Math.min(.5, UU / 1e3 / 2)),
          tU = this.heightMap,
          aU = this.heightOracle,
          {
            visibleTop: gU,
            visibleBottom: pU
          } = this,
          nU = new ga(tU.lineAt(gU - 1e3 * FU, Xt.ByHeight, aU, 0, 0).from, tU.lineAt(pU + 1e3 * (1 - FU), Xt.ByHeight, aU, 0, 0).to);
        if (uU) {
          let {
            head: UU
          } = uU.range;
          if (UU < nU.from || UU > nU.to) {
            let FU, gU = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              pU = tU.lineAt(UU, Xt.ByPos, aU, 0, 0);
            FU = "center" == uU.y ? (pU.top + pU.bottom) / 2 - gU / 2 : "start" == uU.y || "nearest" == uU.y && UU < nU.from ? pU.top : pU.bottom - gU, nU = new ga(tU.lineAt(FU - 500, Xt.ByHeight, aU, 0, 0).from, tU.lineAt(FU + gU + 500, Xt.ByHeight, aU, 0, 0).to)
          }
        }
        return nU
      }
      mapViewport(UU, uU) {
        let FU = uU.mapPos(UU.from, -1),
          tU = uU.mapPos(UU.to, 1);
        return new ga(this.heightMap.lineAt(FU, Xt.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(tU, Xt.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(UU) {
        let {
          from: uU,
          to: FU
        } = UU, tU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: aU
        } = this.heightMap.lineAt(uU, Xt.ByPos, this.heightOracle, 0, 0), {
          bottom: gU
        } = this.heightMap.lineAt(FU, Xt.ByPos, this.heightOracle, 0, 0), {
          visibleTop: pU,
          visibleBottom: nU
        } = this;
        return (0 == uU || aU <= pU - Math.max(10, Math.min(-tU, 250))) && (FU == this.state.doc.length || gU >= nU + Math.max(10, Math.min(tU, 250))) && aU > pU - 2e3 && gU < nU + 2e3
      }
      mapLineGaps(UU, uU) {
        if (!UU.length || uU.empty) return UU;
        let FU = [];
        for (let tU of UU) uU.touchesRange(tU.from, tU.to) || FU.push(new Fa(uU.mapPos(tU.from), uU.mapPos(tU.to), tU.size, tU.displaySize));
        return FU
      }
      ensureLineGaps(UU, uU) {
        let FU = this.heightOracle.lineWrapping,
          aU = FU ? 1e4 : 2e3,
          gU = aU >> 1,
          pU = aU << 1;
        if (this.defaultTextDirection != du.LTR && !FU) return [];
        let nU = [],
          NU = (aU, pU, dU, AU) => {
            if (pU - aU < gU) return;
            let oU = this.state.selection.main,
              WU = [oU.from];
            oU.empty || WU.push(oU.to);
            for (let UU of WU)
              if (UU > aU && UU < pU) return NU(aU, UU - 10, dU, AU), void NU(UU + 10, pU, dU, AU);
            let KU = function(UU, uU) {
              for (let FU of UU)
                if (uU(FU)) return FU;
              return
            }(UU, (UU => UU.from >= dU.from && UU.to <= dU.to && Math.abs(UU.from - aU) < gU && Math.abs(UU.to - pU) < gU && !WU.some((uU => UU.from < uU && UU.to > uU))));
            if (!KU) {
              if (pU < dU.to && uU && FU && uU.QFU.some((UU => UU.from <= pU && UU.to >= pU))) {
                let UU = uU.moveToLineBoundary(tU.l.cursor(pU), !1, !0).head;
                UU > aU && (pU = UU)
              }
              let UU = this.gapSize(dU, aU, pU, AU);
              KU = new Fa(aU, pU, UU, FU || UU < 2e6 ? UU : 2e6)
            }
            nU.push(KU)
          },
          dU = uU => {
            if (uU.length < pU || uU.type != JU.Text) return;
            let gU = function(UU, uU, FU) {
              let aU = [],
                gU = UU,
                pU = 0;
              tU.E.spans(FU, UU, uU, {
                span() {},
                point(UU, uU) {
                  UU > gU && (aU.push({
                    from: gU,
                    to: UU
                  }), pU += UU - gU), gU = uU
                }
              }, 20), gU < uU && (aU.push({
                from: gU,
                to: uU
              }), pU += uU - gU);
              return {
                total: pU,
                Ie: aU
              }
            }(uU.from, uU.to, this.stateDeco);
            if (gU.total < pU) return;
            let nU, dU, AU = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (FU) {
              let UU, FU, tU = aU / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != AU) {
                let aU = na(gU, AU),
                  pU = ((this.visibleBottom - this.visibleTop) / 2 + tU) / uU.height;
                UU = aU - pU, FU = aU + pU
              } else UU = (this.visibleTop - uU.top - tU) / uU.height, FU = (this.visibleBottom - uU.top + tU) / uU.height;
              nU = pa(gU, UU), dU = pa(gU, FU)
            } else {
              let FU = gU.total * this.heightOracle.charWidth,
                tU = aU * this.heightOracle.charWidth,
                pU = 0;
              if (FU > 2e6)
                for (let aU of UU) aU.from >= uU.from && aU.from < uU.to && aU.size != aU.displaySize && aU.from * this.heightOracle.charWidth + pU < this.pixelViewport.left && (pU = aU.size - aU.displaySize);
              let NU, oU, WU = this.pixelViewport.left + pU,
                KU = this.pixelViewport.right + pU;
              if (null != AU) {
                let UU = na(gU, AU),
                  uU = ((KU - WU) / 2 + tU) / FU;
                NU = UU - uU, oU = UU + uU
              } else NU = (WU - tU) / FU, oU = (KU + tU) / FU;
              nU = pa(gU, NU), dU = pa(gU, oU)
            }
            nU > uU.from && NU(uU.from, nU, uU, gU), dU < uU.to && NU(dU, uU.to, uU, gU)
          };
        for (let tU of this.viewportLines) Array.isArray(tU.type) ? tU.type.forEach(dU) : dU(tU);
        return nU
      }
      gapSize(UU, uU, FU, tU) {
        let aU = na(tU, FU) - na(tU, uU);
        return this.heightOracle.lineWrapping ? UU.height * aU : tU.total * this.heightOracle.charWidth * aU
      }
      updateLineGaps(UU) {
        Fa.same(UU, this.lineGaps) || (this.lineGaps = UU, this.lineGapDeco = SU.set(UU.map((UU => UU.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(UU) {
        let uU = this.stateDeco;
        this.lineGaps.length && (uU = uU.concat(this.lineGapDeco));
        let FU = [];
        tU.E.spans(uU, this.viewport.from, this.viewport.to, {
          span(UU, uU) {
            FU.push({
              from: UU,
              to: uU
            })
          },
          point() {}
        }, 20);
        let aU = 0;
        if (FU.length != this.QFU.length) aU = 12;
        else
          for (let tU = 0; tU < FU.length && !(8 & aU); tU++) {
            let uU = this.QFU[tU],
              gU = FU[tU];
            uU.from == gU.from && uU.to == gU.to || (aU |= 4, UU && UU.mapPos(uU.from, -1) == gU.from && UU.mapPos(uU.to, 1) == gU.to || (aU |= 8))
          }
        return this.QFU = FU, aU
      }
      lineBlockAt(UU) {
        return UU >= this.viewport.from && UU <= this.viewport.to && this.viewportLines.find((uU => uU.from <= UU && uU.to >= UU)) || oa(this.heightMap.lineAt(UU, Xt.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(UU) {
        return UU >= this.viewportLines[0].top && UU <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((uU => uU.top <= UU && uU.bottom >= UU)) || oa(this.heightMap.lineAt(this.scaler.fromDOM(UU), Xt.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(UU) {
        let uU = this.lineBlockAtHeight(UU + 8);
        return uU.from >= this.viewport.from || this.viewportLines[0].top - UU > 200 ? uU : this.viewportLines[0]
      }
      elementAtHeight(UU) {
        return oa(this.heightMap.blockAt(this.scaler.fromDOM(UU), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class ga {
      constructor(UU, uU) {
        this.from = UU, this.to = uU
      }
    }

    function pa(UU, uU) {
      let {
        total: FU,
        Ie: tU
      } = UU;
      if (uU <= 0) return tU[0].from;
      if (uU >= 1) return tU[tU.length - 1].to;
      let aU = Math.floor(FU * uU);
      for (let gU = 0;; gU++) {
        let {
          from: UU,
          to: uU
        } = tU[gU], FU = uU - UU;
        if (aU <= FU) return UU + aU;
        aU -= FU
      }
    }

    function na(UU, uU) {
      let FU = 0;
      for (let {
          from: tU,
          to: aU
        }
        of UU.Ie) {
        if (uU <= aU) {
          FU += uU - tU;
          break
        }
        FU += aU - tU
      }
      return FU / UU.total
    }
    const Na = {
      toDOM: UU => UU,
      fromDOM: UU => UU,
      scale: 1,
      eq(UU) {
        return UU == this
      }
    };

    function da(UU) {
      let uU = UU.facet(UF).filter((UU => "function" != typeof UU)),
        FU = UU.facet(FF).filter((UU => "function" != typeof UU));
      return FU.length && uU.push(tU.E.join(FU)), uU
    }
    class Aa {
      constructor(UU, uU, FU) {
        let tU = 0,
          aU = 0,
          gU = 0;
        this.viewports = FU.map((FU => {
          let {
            from: aU,
            to: gU
          } = FU, pU = uU.lineAt(aU, Xt.ByPos, UU, 0, 0).top, nU = uU.lineAt(gU, Xt.ByPos, UU, 0, 0).bottom;
          return tU += nU - pU, {
            from: aU,
            to: gU,
            top: pU,
            bottom: nU,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - tU) / (uU.height - tU);
        for (let pU of this.viewports) pU.domTop = gU + (pU.top - aU) * this.scale, gU = pU.domBottom = pU.domTop + (pU.bottom - pU.top), aU = pU.bottom
      }
      toDOM(UU) {
        for (let uU = 0, FU = 0, tU = 0;; uU++) {
          let aU = uU < this.viewports.length ? this.viewports[uU] : null;
          if (!aU || UU < aU.top) return tU + (UU - FU) * this.scale;
          if (UU <= aU.bottom) return aU.domTop + (UU - aU.top);
          FU = aU.bottom, tU = aU.domBottom
        }
      }
      fromDOM(UU) {
        for (let uU = 0, FU = 0, tU = 0;; uU++) {
          let aU = uU < this.viewports.length ? this.viewports[uU] : null;
          if (!aU || UU < aU.domTop) return FU + (UU - tU) / this.scale;
          if (UU <= aU.domBottom) return aU.top + (UU - aU.domTop);
          FU = aU.bottom, tU = aU.domBottom
        }
      }
      eq(UU) {
        return UU instanceof Aa && (this.scale == UU.scale && this.viewports.length == UU.viewports.length && this.viewports.every(((uU, FU) => uU.from == UU.viewports[FU].from && uU.to == UU.viewports[FU].to)))
      }
    }

    function oa(UU, uU) {
      if (1 == uU.scale) return UU;
      let FU = uU.toDOM(UU.top),
        tU = uU.toDOM(UU.bottom);
      return new Mt(UU.from, UU.length, FU, tU - FU, Array.isArray(UU._content) ? UU._content.map((UU => oa(UU, uU))) : UU._content)
    }
    const Wa = tU.q.define({
        combine: UU => UU.join(" ")
      }),
      Ka = tU.q.define({
        combine: UU => UU.indexOf(!0) > -1
      }),
      xa = aU.d.newName(),
      La = aU.d.newName(),
      ea = aU.d.newName(),
      ba = {
        "&light": "." + La,
        "&dark": "." + ea
      };

    function qa(UU, uU, FU) {
      return new aU.d(uU, {
        finish: uU => /&/.test(uU) ? uU.replace(/&\w*/, (uU => {
          if ("&" == uU) return UU;
          if (!FU || !FU[uU]) throw new RangeError(`Unsupported selector: ${uU}`);
          return FU[uU]
        })) : UU + " " + uU
      })
    }
    const Ca = qa("." + xa, {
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
      }, ba),
      va = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      ia = GU.ie && GU.ie_version <= 11;
    class sa {
      constructor(UU) {
        this.view = UU, this.active = !1, this.editContext = null, this.selectionRange = new DU, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = UU.contentDOM, this.observer = new MutationObserver((uU => {
          for (let UU of uU) this.queue.push(UU);
          (GU.ie && GU.ie_version <= 11 || GU.ios && UU.composing) && uU.some((UU => "childList" == UU.type && UU.removedNodes.length || "characterData" == UU.type && UU.oldValue.length > UU.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !GU.android || !1 === UU.constructor.EDIT_CONTEXT || GU.chrome && GU.chrome_version < 126 || (this.editContext = new ha(UU), UU.state.facet(Tu) && (UU.contentDOM.editContext = this.editContext.editContext)), ia && (this.onCharData = UU => {
          this.queue.push({
            target: UU.target,
            type: "characterData",
            oldValue: UU.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.eC = this.eC.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var UU;
          (null === (UU = this.view.docView) || void 0 === UU ? void 0 : UU.lastUpdate) < Date.now() - 75 && this.eC()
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
      eC() {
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
        if (this.gapIntersection && (UU.length != this.gaps.length || this.gaps.some(((uU, FU) => uU != UU[FU])))) {
          this.gapIntersection.disconnect();
          for (let uU of UU) this.gapIntersection.observe(uU);
          this.gaps = UU
        }
      }
      onSelectionChange(UU) {
        let uU = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: FU
        } = this, tU = this.selectionRange;
        if (FU.state.facet(Tu) ? FU.root.activeElement != this.dom : !XU(this.dom, tU)) return;
        let aU = tU.anchorNode && FU.docView.tile.nearest(tU.anchorNode);
        aU && aU.isWidget() && aU.widget.ignoreEvent(UU) ? uU || (this.selectionChanged = !1) : (GU.ie && GU.ie_version <= 11 || GU.android && GU.chrome) && !FU.state.selection.main.empty && tU.focusNode && fU(tU.focusNode, tU.focusOffset, tU.anchorNode, tU.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: UU
        } = this, uU = BU(UU.root);
        if (!uU) return !1;
        let FU = GU.safari && 11 == UU.root.nodeType && UU.root.activeElement == this.dom && function(UU, uU) {
          if (uU.getComposedRanges) {
            let FU = uU.getComposedRanges(UU.root)[0];
            if (FU) return Pa(UU, FU)
          }
          let FU = null;

          function tU(UU) {
            UU.preventDefault(), UU.stopImmediatePropagation(), FU = UU.getTargetRanges()[0]
          }
          return UU.contentDOM.addEventListener("beforeinput", tU, !0), UU.dom.ownerDocument.execCommand("indent"), UU.contentDOM.removeEventListener("beforeinput", tU, !0), FU ? Pa(UU, FU) : null
        }(this.view, uU) || uU;
        if (!FU || this.selectionRange.eq(FU)) return !1;
        let tU = XU(this.dom, FU);
        return tU && !this.selectionChanged && UU.inputState.lastFocusTime > Date.now() - 200 && UU.inputState.lastTouchTime < Date.now() - 300 && function(UU, uU) {
          let FU = uU.focusNode,
            tU = uU.focusOffset;
          if (!FU || uU.anchorNode != FU || uU.anchorOffset != tU) return !1;
          for (tU = Math.min(tU, HU(FU));;)
            if (tU) {
              if (1 != FU.nodeType) return !1;
              let UU = FU.childNodes[tU - 1];
              "false" == UU.contentEditable ? tU-- : (FU = UU, tU = HU(FU))
            } else {
              if (FU == UU) return !0;
              tU = lU(FU), FU = FU.parentNode
            }
        }(this.dom, FU) ? (this.view.inputState.lastFocusTime = 0, UU.docView.updateSelection(), !1) : (this.selectionRange.setRange(FU), tU && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(UU, uU) {
        this.selectionRange.set(UU.node, UU.offset, uU.node, uU.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let UU = 0,
          uU = null;
        for (let FU = this.dom; FU;)
          if (1 == FU.nodeType) !uU && UU < this.scrollTargets.length && this.scrollTargets[UU] == FU ? UU++ : uU || (uU = this.scrollTargets.slice(0, UU)), uU && uU.push(FU), FU = FU.assignedSlot || FU.parentNode;
          else {
            if (11 != FU.nodeType) break;
            FU = FU.host
          } if (UU < this.scrollTargets.length && !uU && (uU = this.scrollTargets.slice(0, UU)), uU) {
          for (let UU of this.scrollTargets) UU.removeEventListener("scroll", this.onScroll);
          for (let UU of this.scrollTargets = uU) UU.addEventListener("scroll", this.onScroll)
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
        this.active || (this.observer.observe(this.dom, va), ia && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), ia && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(UU, uU) {
        var FU;
        if (!this.delayedAndroidKey) {
          let UU = () => {
            let UU = this.delayedAndroidKey;
            if (UU) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = UU.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && UU.force && au(this.dom, UU.key, UU.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(UU)
        }
        this.delayedAndroidKey && "Enter" != UU || (this.delayedAndroidKey = {
          key: UU,
          keyCode: uU,
          force: this.lastChange < Date.now() - 50 || !!(null === (FU = this.delayedAndroidKey) || void 0 === FU ? void 0 : FU.force)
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
        let uU = -1,
          FU = -1,
          tU = !1;
        for (let aU of UU) {
          let UU = this.readMutation(aU);
          UU && (UU.typeOver && (tU = !0), -1 == uU ? ({
            from: uU,
            to: FU
          } = UU) : (uU = Math.min(UU.from, uU), FU = Math.max(UU.to, FU)))
        }
        return {
          from: uU,
          to: FU,
          typeOver: tU
        }
      }
      readChange() {
        let {
          from: UU,
          to: uU,
          typeOver: FU
        } = this.processRecords(), tU = this.selectionChanged && XU(this.dom, this.selectionRange);
        if (UU < 0 && !tU) return null;
        UU > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let aU = new Ft(this.view, UU, uU, FU);
        return this.view.docView.domChanged = {
          newSel: aU.newSel ? aU.newSel.main : null
        }, aU
      }
      flush() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        UU && this.readSelectionRange();
        let uU = this.readChange();
        if (!uU) return this.view.requestMeasure(), !1;
        let FU = this.view.state,
          tU = gt(this.view, uU);
        return this.view.state == FU && (uU.domChanged || uU.newSel && !Nt(this.view.state.selection, uU.newSel.main)) && this.view.update([]), tU
      }
      readMutation(UU) {
        let uU = this.view.docView.tile.nearest(UU.target);
        if (!uU || uU.isWidget()) return null;
        if (uU.markDirty("attributes" == UU.type), "childList" == UU.type) {
          let FU = Ga(uU, UU.previousSibling || UU.target.previousSibling, -1),
            tU = Ga(uU, UU.nextSibling || UU.target.nextSibling, 1);
          return {
            from: FU ? uU.posAfter(FU) : uU.posAtStart,
            to: tU ? uU.posBefore(tU) : uU.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == UU.type ? {
          from: uU.posAtStart,
          to: uU.posAtEnd,
          typeOver: UU.target.nodeValue == UU.oldValue
        } : null
      }
      setWindow(UU) {
        UU != this.win && (this.removeWindowListeners(this.win), this.win = UU, this.addWindowListeners(this.win))
      }
      addWindowListeners(UU) {
        UU.addEventListener("resize", this.eC), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : UU.addEventListener("beforeprint", this.onPrint), UU.addEventListener("scroll", this.onScroll), UU.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(UU) {
        UU.removeEventListener("scroll", this.onScroll), UU.removeEventListener("resize", this.eC), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : UU.removeEventListener("beforeprint", this.onPrint), UU.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(UU) {
        this.editContext && (this.editContext.update(UU), UU.startState.facet(Tu) != UU.state.facet(Tu) && (UU.view.contentDOM.editContext = UU.state.facet(Tu) ? this.editContext.editContext : null))
      }
      destroy() {
        var UU, uU, FU;
        this.stop(), null === (UU = this.intersection) || void 0 === UU || UU.disconnect(), null === (uU = this.gapIntersection) || void 0 === uU || uU.disconnect(), null === (FU = this.resizeScroll) || void 0 === FU || FU.disconnect();
        for (let tU of this.scrollTargets) tU.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function Ga(UU, uU, FU) {
      for (; uU;) {
        let tU = WF.get(uU);
        if (tU && tU.parent == UU) return tU;
        let aU = uU.parentNode;
        uU = aU != UU.dom ? aU : FU > 0 ? uU.nextSibling : uU.previousSibling
      }
      return null
    }

    function Pa(UU, uU) {
      let FU = uU.startContainer,
        tU = uU.startOffset,
        aU = uU.endContainer,
        gU = uU.endOffset,
        pU = UU.docView.domAtPos(UU.state.selection.main.anchor, 1);
      return fU(pU.node, pU.offset, aU, gU) && ([FU, tU, aU, gU] = [aU, gU, FU, tU]), {
        anchorNode: FU,
        anchorOffset: tU,
        focusNode: aU,
        focusOffset: gU
      }
    }
    class ha {
      constructor(UU) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(UU.state);
        let uU = this.editContext = new window.EditContext({
          text: UU.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, UU.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(UU.state.selection.main.head)
        });
        this.handlers.textupdate = FU => {
          let aU = UU.state.selection.main,
            {
              anchor: gU,
              head: pU
            } = aU,
            nU = this.toEditorPos(FU.updateRangeStart),
            NU = this.toEditorPos(FU.updateRangeEnd);
          UU.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: FU.updateRangeStart,
            editorBase: nU,
            drifted: !1
          });
          let dU = NU - nU > FU.text.length;
          nU == this.from && gU < this.from ? nU = gU : NU == this.to && gU > this.to && (NU = gU);
          let AU = nt(UU.state.sliceDoc(nU, NU), FU.text, (dU ? aU.from : aU.to) - nU, dU ? "end" : null);
          if (!AU) {
            let uU = tU.l.single(this.toEditorPos(FU.selectionStart), this.toEditorPos(FU.selectionEnd));
            return void(Nt(uU, aU) || UU.dispatch({
              selection: uU,
              userEvent: "select"
            }))
          }
          let oU = {
            from: AU.from + nU,
            to: AU.toA + nU,
            insert: tU.Q.of(FU.text.slice(AU.from, AU.toB).split("\n"))
          };
          if ((GU.mac || GU.android) && oU.from == pU - 1 && /^\. ?$/.test(FU.text) && "off" == UU.contentDOM.getAttribute("autocorrect") && (oU = {
              from: nU,
              to: NU,
              insert: tU.Q.of([FU.text.replace(".", " ")])
            }), this.pendingContextChange = oU, !UU.state.readOnly) {
            let uU = this.to - this.from + (oU.to - oU.from + oU.insert.length);
            pt(UU, oU, tU.l.single(this.toEditorPos(FU.selectionStart, uU), this.toEditorPos(FU.selectionEnd, uU)))
          }
          this.pendingContextChange && (this.revertPending(UU.state), this.setSelection(UU.state)), oU.from < oU.to && !oU.insert.length && UU.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(uU.text.slice(Math.max(0, FU.updateRangeStart - 1), Math.min(uU.text.length, FU.updateRangeStart + 1))) && this.handlers.compositionend(FU)
        }, this.handlers.characterboundsupdate = FU => {
          let tU = [],
            aU = null;
          for (let uU = this.toEditorPos(FU.rangeStart), gU = this.toEditorPos(FU.rangeEnd); uU < gU; uU++) {
            let FU = UU.coordsForChar(uU);
            aU = FU && new DOMRect(FU.left, FU.top, FU.right - FU.left, FU.bottom - FU.top) || aU || new DOMRect, tU.push(aU)
          }
          uU.updateCharacterBounds(FU.rangeStart, tU)
        }, this.handlers.textformatupdate = uU => {
          let FU = [];
          for (let UU of uU.getTextFormats()) {
            let uU = UU.underlineStyle,
              tU = UU.underlineThickness;
            if (!/none/i.test(uU) && !/none/i.test(tU)) {
              let aU = this.toEditorPos(UU.rangeStart),
                gU = this.toEditorPos(UU.rangeEnd);
              if (aU < gU) {
                let UU = `text-decoration: underline ${/^[a-z]/.test(uU)?uU+" ":"Dashed"==uU?"dashed ":"Squiggle"==uU?"wavy ":""}${/thin/i.test(tU)?1:2}px`;
                FU.push(SU.mark({
                  attributes: {
                    style: UU
                  }
                }).range(aU, gU))
              }
            }
          }
          UU.dispatch({
            effects: lu.of(SU.set(FU))
          })
        }, this.handlers.compositionstart = () => {
          UU.inputState.composing < 0 && (UU.inputState.composing = 0, UU.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (UU.inputState.composing = -1, UU.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: uU
            } = this.composing;
            this.composing = null, uU && this.reset(UU.state)
          }
        };
        for (let FU in this.handlers) uU.addEventListener(FU, this.handlers[FU]);
        this.measureReq = {
          read: UU => {
            this.editContext.updateControlBounds(UU.contentDOM.getBoundingClientRect());
            let uU = BU(UU.root);
            uU && uU.rangeCount && this.editContext.updateSelectionBounds(uU.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(UU) {
        let uU = 0,
          FU = !1,
          tU = this.pendingContextChange;
        return UU.changes.iterChanges(((aU, gU, pU, nU, NU) => {
          if (FU) return;
          let dU = NU.length - (gU - aU);
          if (tU && gU >= tU.to) {
            if (tU.from == aU && tU.to == gU && tU.insert.eq(NU)) return tU = this.pendingContextChange = null, uU += dU, void(this.to += dU);
            tU = null, this.revertPending(UU.state)
          }
          if (aU += uU, (gU += uU) <= this.from) this.from += dU, this.to += dU;
          else if (aU < this.to) {
            if (aU < this.from || gU > this.to || this.to - this.from + NU.length > 3e4) return void(FU = !0);
            this.editContext.updateText(this.toContextPos(aU), this.toContextPos(gU), NU.toString()), this.to += dU
          }
          uU += dU
        })), tU && !FU && this.revertPending(UU.state), !FU
      }
      update(UU) {
        let uU = this.pendingContextChange,
          FU = UU.startState.selection.main;
        this.composing && (this.composing.drifted || !UU.changes.touchesRange(FU.from, FU.to) && UU.transactions.some((UU => !UU.isUserEvent("input.type") && UU.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = UU.changes.mapPos(this.composing.editorBase)) : this.applyEdits(UU) && this.rangeIsValid(UU.state) ? (UU.docChanged || UU.selectionSet || uU) && this.setSelection(UU.state) : (this.pendingContextChange = null, this.reset(UU.state)), (UU.geometryChanged || UU.docChanged || UU.selectionSet) && UU.view.requestMeasure(this.measureReq)
      }
      resetRange(UU) {
        let {
          head: uU
        } = UU.selection.main;
        this.from = Math.max(0, uU - 1e4), this.to = Math.min(UU.doc.length, uU + 1e4)
      }
      reset(UU) {
        this.resetRange(UU), this.editContext.updateText(0, this.editContext.text.length, UU.doc.sliceString(this.from, this.to)), this.setSelection(UU)
      }
      revertPending(UU) {
        let uU = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(uU.from), this.toContextPos(uU.from + uU.insert.length), UU.doc.sliceString(uU.from, uU.to))
      }
      setSelection(UU) {
        let {
          main: uU
        } = UU.selection, FU = this.toContextPos(Math.max(this.from, Math.min(this.to, uU.anchor))), tU = this.toContextPos(uU.head);
        this.editContext.selectionStart == FU && this.editContext.selectionEnd == tU || this.editContext.updateSelection(FU, tU)
      }
      rangeIsValid(UU) {
        let {
          head: uU
        } = UU.selection.main;
        return !(this.from > 0 && uU - this.from < 500 || this.to < UU.doc.length && this.to - uU < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        UU = Math.min(UU, uU);
        let FU = this.composing;
        return FU && FU.drifted ? FU.editorBase + (UU - FU.contextBase) : UU + this.from
      }
      toContextPos(UU) {
        let uU = this.composing;
        return uU && uU.drifted ? uU.contextBase + (UU - uU.editorBase) : UU - this.from
      }
      destroy() {
        for (let UU in this.handlers) this.editContext.removeEventListener(UU, this.handlers[UU])
      }
    }
    class Ea {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get QFU() {
        return this.viewState.QFU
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
        var uU;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), UU.parent && UU.parent.appendChild(this.dom);
        let {
          dispatch: FU
        } = UU;
        this.dispatchTransactions = UU.dispatchTransactions || FU && (UU => UU.forEach((UU => FU(UU, this)))) || (UU => this.update(UU)), this.dispatch = this.dispatch.bind(this), this._root = UU.root || function(UU) {
          for (; UU;) {
            if (UU && (9 == UU.nodeType || 11 == UU.nodeType && UU.host)) return UU;
            UU = UU.assignedSlot || UU.parentNode
          }
          return null
        }(UU.parent) || document, this.viewState = new aa(this, UU.state || tU.p.create(UU)), UU.scrollTo && UU.scrollTo.is(fu) && (this.viewState.scrollTarget = UU.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(mu).map((UU => new Yu(UU)));
        for (let tU of this.plugins) tU.update(this);
        this.observer = new sa(this), this.inputState = new dt(this), this.inputState.ensureHandlers(this.plugins), this.docView = new rF(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (uU = document.fonts) || void 0 === uU ? void 0 : uU.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        let aU = 1 == uU.length && uU[0] instanceof tU.T ? uU : 1 == uU.length && Array.isArray(uU[0]) ? uU[0] : [this.state.update(...uU)];
        this.dispatchTransactions(aU, this)
      }
      update(UU) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let uU, FU = !1,
          aU = !1,
          gU = this.state;
        for (let tU of UU) {
          if (tU.startState != gU) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          gU = tU.state
        }
        if (this.destroyed) return void(this.viewState.state = gU);
        let pU = this.hasFocus,
          nU = 0,
          NU = null;
        UU.some((UU => UU.annotation(Jt))) ? (this.inputState.notifiedFocused = pU, nU = 1) : pU != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = pU, NU = St(gU, pU), NU || (nU = 1));
        let dU = this.observer.delayedAndroidKey,
          AU = null;
        if (dU ? (this.observer.clearDelayedAndroidKey(), AU = this.observer.readChange(), (AU && !this.state.doc.eq(gU.doc) || !this.state.selection.eq(gU.selection)) && (AU = null)) : this.observer.clear(), gU.facet(tU.p.phrases) != this.state.facet(tU.p.phrases)) return this.setState(gU);
        uU = AF.create(this, gU, UU), uU.flags |= nU;
        let oU = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let uU of UU) {
            if (oU && (oU = oU.map(uU.changes)), uU.scrollIntoView) {
              let {
                main: UU
              } = uU.state.selection, {
                x: FU,
                y: aU
              } = this.state.facet(Ea.cursorScrollMargin);
              oU = new Ru(UU.empty ? UU : tU.l.cursor(UU.head, UU.head > UU.anchor ? -1 : 1), "nearest", "nearest", aU, FU)
            }
            for (let UU of uU.effects) UU.is(fu) && (oU = UU.value.clip(this.state))
          }
          this.viewState.update(uU, oU), this.bidiCache = za.update(this.bidiCache, uU.changes), uU.empty || (this.updatePlugins(uU), this.inputState.update(uU)), FU = this.docView.update(uU), this.state.facet(NF) != this.styleModules && this.mountStyles(), aU = this.updateAttrs(), this.showAnnouncements(UU), this.docView.updateSelection(FU, UU.some((UU => UU.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (uU.startState.facet(Wa) != uU.state.facet(Wa) && (this.viewState.mustMeasureContent = !0), (FU || aU || oU || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), FU && this.docViewUpdate(), !uU.empty)
          for (let tU of this.state.facet(ju)) try {
            tU(uU)
          } catch (WU) {
            Ou(this.state, WU, "update listener")
          }(NU || AU) && Promise.resolve().then((() => {
            NU && this.state == NU.startState && this.dispatch(NU), AU && !gt(this, AU) && dU.force && au(this.contentDOM, dU.key, dU.keyCode)
          }))
      }
      setState(UU) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = UU);
        this.updateState = 2;
        let uU = this.hasFocus;
        try {
          for (let UU of this.plugins) UU.destroy(this);
          this.viewState = new aa(this, UU), this.plugins = UU.facet(mu).map((UU => new Yu(UU))), this.pluginMap.clear();
          for (let UU of this.plugins) UU.update(this);
          this.docView.destroy(), this.docView = new rF(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        uU && this.focus(), this.requestMeasure()
      }
      updatePlugins(UU) {
        let uU = UU.startState.facet(mu),
          FU = UU.state.facet(mu);
        if (uU != FU) {
          let tU = [];
          for (let aU of FU) {
            let FU = uU.indexOf(aU);
            if (FU < 0) tU.push(new Yu(aU));
            else {
              let uU = this.plugins[FU];
              uU.mustUpdate = UU, tU.push(uU)
            }
          }
          for (let uU of this.plugins) uU.mustUpdate != UU && uU.destroy(this);
          this.plugins = tU, this.pluginMap.clear()
        } else
          for (let tU of this.plugins) tU.mustUpdate = UU;
        for (let tU = 0; tU < this.plugins.length; tU++) this.plugins[tU].update(this);
        uU != FU && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let uU of this.plugins) {
          let FU = uU.value;
          if (FU && FU.docViewUpdate) try {
            FU.docViewUpdate(this)
          } catch (UU) {
            Ou(this.state, UU, "doc view update listener")
          }
        }
      }
      measure() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, UU && this.observer.forceFlush();
        let uU = null,
          FU = this.viewState.scrollParent,
          tU = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: aU,
            scrollAnchorHeight: gU
          } = this.viewState;
        Math.abs(tU - this.viewState.scrollOffset) > 1 && (gU = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let UU = 0;; UU++) {
            if (gU < 0)
              if (gu(FU || this.win)) aU = -1, gU = this.viewState.heightMap.height;
              else {
                let UU = this.viewState.scrollAnchorAt(tU);
                aU = UU.from, gU = UU.top
              } this.updateState = 1;
            let nU = this.viewState.measure();
            if (!nU && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (UU > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let NU = [];
            4 & nU || ([this.measureRequests, NU] = [NU, this.measureRequests]);
            let dU = NU.map((UU => {
                try {
                  return UU.read(this)
                } catch (uU) {
                  return Ou(this.state, uU), ca
                }
              })),
              AU = AF.create(this, this.state, []),
              oU = !1;
            AU.flags |= nU, uU ? uU.flags |= nU : uU = AU, this.updateState = 2, AU.empty || (this.updatePlugins(AU), this.inputState.update(AU), this.updateAttrs(), oU = this.docView.update(AU), oU && this.docViewUpdate());
            for (let UU = 0; UU < NU.length; UU++)
              if (dU[UU] != ca) try {
                let uU = NU[UU];
                uU.write && uU.write(dU[UU], this)
              } catch (pU) {
                Ou(this.state, pU)
              }
            if (oU && this.docView.updateSelection(!0), !AU.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, gU = -1;
                  continue
                } {
                  let UU = ((aU < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(aU).top) - gU) / this.scaleY;
                  if ((UU > 1 || UU < -1) && (FU == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    tU += UU, FU ? FU.scrollTop += UU : this.win.scrollBy(0, UU), gU = -1;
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
        if (uU && !uU.empty)
          for (let nU of this.state.facet(ju)) nU(uU)
      }
      get themeClasses() {
        return xa + " " + (this.state.facet(Ka) ? ea : La) + " " + this.state.facet(Wa)
      }
      updateAttrs() {
        let UU = Ja(this, Vu, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          uU = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(Tu) ? "true" : "false",
            class: "cm-content",
            style: `${GU.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (uU["aria-readonly"] = "true"), Ja(this, Du, uU);
        let FU = this.observer.ignore((() => {
          let FU = yU(this.contentDOM, this.contentAttrs, uU),
            tU = yU(this.dom, this.editorAttrs, UU);
          return FU || tU
        }));
        return this.editorAttrs = UU, this.contentAttrs = uU, FU
      }
      showAnnouncements(UU) {
        let uU = !0;
        for (let FU of UU)
          for (let UU of FU.effects)
            if (UU.is(Ea.announce)) {
              uU && (this.announceDOM.textContent = ""), uU = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = UU.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(NF);
        let UU = this.state.facet(Ea.cspNonce);
        aU.d.mount(this.root, this.styleModules.concat(Ca).reverse(), UU ? {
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
            for (let uU = 0; uU < this.measureRequests.length; uU++)
              if (this.measureRequests[uU].key === UU.key) return void(this.measureRequests[uU] = UU);
          this.measureRequests.push(UU)
        }
      }
      plugin(UU) {
        let uU = this.pluginMap.get(UU);
        return (void 0 === uU || uU && uU.plugin != UU) && this.pluginMap.set(UU, uU = this.plugins.find((uU => uU.plugin == UU)) || null), uU && uU.update(this).value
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
      moveByChar(UU, uU, FU) {
        return TF(this, UU, fF(this, UU, uU, FU))
      }
      moveByGroup(UU, uU) {
        return TF(this, UU, fF(this, UU, uU, (uU => function(UU, uU, FU) {
          let aU = UU.state.charCategorizer(uU),
            gU = aU(FU);
          return UU => {
            let uU = aU(UU);
            return gU == tU.h.Space && (gU = uU), gU == uU
          }
        }(this, UU.head, uU))))
      }
      visualLineSide(UU, uU) {
        let FU = this.bidiSpans(UU),
          aU = this.textDirectionAt(UU.from),
          gU = FU[uU ? FU.length - 1 : 0];
        return tU.l.cursor(gU.side(uU, aU) + UU.from, gU.forward(!uU, aU) ? 1 : -1)
      }
      moveToLineBoundary(UU, uU) {
        return function(UU, uU, FU, aU) {
          let gU = RF(UU, uU.head, uU.assoc || -1),
            pU = aU && gU.type == JU.Text && (UU.lineWrapping || gU.widgetLineBreaks) ? UU.coordsAtPos(uU.assoc < 0 && uU.head > gU.from ? uU.head - 1 : uU.head) : null;
          if (pU) {
            let uU = UU.dom.getBoundingClientRect(),
              aU = UU.textDirectionAt(gU.from),
              nU = UU.posAtCoords({
                x: FU == (aU == du.LTR) ? uU.right - 1 : uU.left + 1,
                y: (pU.top + pU.bottom) / 2
              });
            if (null != nU) return tU.l.cursor(nU, FU ? -1 : 1)
          }
          return tU.l.cursor(FU ? gU.to : gU.from, FU ? -1 : 1)
        }(this, UU, uU, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(UU, uU, FU) {
        return TF(this, UU, function(UU, uU, FU, aU) {
          let gU = uU.head,
            pU = FU ? 1 : -1;
          if (gU == (FU ? UU.state.doc.length : 0)) return tU.l.cursor(gU, uU.assoc);
          let nU, NU = uU.goalColumn,
            dU = UU.contentDOM.getBoundingClientRect(),
            AU = UU.coordsAtPos(gU, uU.assoc || ((uU.empty ? FU : uU.head == uU.from) ? 1 : -1)),
            oU = UU.documentTop;
          if (AU) null == NU && (NU = AU.left - dU.left), nU = pU < 0 ? AU.top : AU.bottom;
          else {
            let uU = UU.viewState.lineBlockAt(gU);
            null == NU && (NU = Math.min(dU.right - dU.left, UU.defaultCharacterWidth * (gU - uU.from))), nU = (pU < 0 ? uU.top : uU.bottom) + oU
          }
          let WU = dU.left + NU,
            KU = UU.viewState.heightOracle.textHeight >> 1,
            xU = null !== aU && void 0 !== aU ? aU : KU;
          for (let LU = 0;; LU += KU) {
            let uU = nU + (xU + LU) * pU,
              aU = mF(UU, {
                x: WU,
                y: uU
              }, !1, pU);
            if (FU ? uU > dU.bottom : uU < dU.top) return tU.l.cursor(aU.pos, aU.assoc);
            let gU = UU.coordsAtPos(aU.pos, aU.assoc),
              AU = gU ? (gU.top + gU.bottom) / 2 : 0;
            if (!gU || (FU ? AU > nU : AU < nU)) return tU.l.cursor(aU.pos, aU.assoc, void 0, NU)
          }
        }(this, UU, uU, FU))
      }
      domAtPos(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(UU, uU)
      }
      posAtDOM(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(UU, uU)
      }
      posAtCoords(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let FU = mF(this, UU, uU);
        return FU && FU.pos
      }
      posAndSideAtCoords(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), mF(this, UU, uU)
      }
      coordsAtPos(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let FU = this.docView.coordsAt(UU, uU);
        if (!FU || FU.left == FU.right) return FU;
        let tU = this.state.doc.lineAt(UU),
          aU = this.bidiSpans(tU);
        return mU(FU, aU[Cu.find(aU, UU - tU.from, -1, uU)].dir == du.LTR == uU > 0)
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
        return !this.state.facet(Bu) || UU < this.viewport.from || UU > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(UU))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(UU) {
        if (UU.length > ya) return hu(UU.length);
        let uU, FU = this.textDirectionAt(UU.from);
        for (let aU of this.bidiCache)
          if (aU.from == UU.from && aU.dir == FU && (aU.fresh || vu(aU.isolates, uU = gF(this, UU)))) return aU.order;
        uU || (uU = gF(this, UU));
        let tU = Pu(UU.text, FU, uU);
        return this.bidiCache.push(new za(UU.from, UU.to, FU, uU, !0, tU)), tU
      }
      get hasFocus() {
        var UU;
        return (this.dom.ownerDocument.hasFocus() || GU.safari && (null === (UU = this.inputState) || void 0 === UU ? void 0 : UU.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          Fu(this.contentDOM), this.docView.updateSelection()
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
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var FU, aU, gU, pU;
        return fu.of(new Ru("number" == typeof UU ? tU.l.cursor(UU) : UU, null !== (FU = uU.y) && void 0 !== FU ? FU : "nearest", null !== (aU = uU.x) && void 0 !== aU ? aU : "nearest", null !== (gU = uU.yMargin) && void 0 !== gU ? gU : 5, null !== (pU = uU.xMargin) && void 0 !== pU ? pU : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: UU,
          scrollLeft: uU
        } = this.scrollDOM, FU = this.viewState.scrollAnchorAt(UU);
        return fu.of(new Ru(tU.l.cursor(FU.from), "start", "start", FU.top - UU, uU, !0))
      }
      setTabFocusMode(UU) {
        null == UU ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof UU ? this.inputState.tabFocusMode = UU ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + UU)
      }
      static domEventHandlers(UU) {
        return wu.define((() => ({})), {
          eventHandlers: UU
        })
      }
      static domEventObservers(UU) {
        return wu.define((() => ({})), {
          eventObservers: UU
        })
      }
      static theme(UU, uU) {
        let FU = aU.d.newName(),
          tU = [Wa.of(FU), NF.of(qa(`.${FU}`, UU))];
        return uU && uU.dark && tU.push(Ka.of(!0)), tU
      }
      static baseTheme(UU) {
        return tU.x.lowest(NF.of(qa("." + xa, UU, ba)))
      }
      static findFromDOM(UU) {
        var uU;
        let FU = UU.querySelector(".cm-content"),
          tU = FU && WF.get(FU) || WF.get(UU);
        return (null === (uU = null === tU || void 0 === tU ? void 0 : tU.root) || void 0 === uU ? void 0 : uU.view) || null
      }
    }
    Ea.styleModule = NF, Ea.inputHandler = Qu, Ea.clipboardInputFilter = Iu, Ea.clipboardOutputFilter = ku, Ea.scrollHandler = Xu, Ea.focusChangeEffect = ru, Ea.perLineTextDirection = Bu, Ea.exceptionSink = Zu, Ea.updateListener = ju, Ea.editable = Tu, Ea.mouseSelectionStyle = Su, Ea.dragMovesSelection = Ju, Ea.clickAddsSelectionRange = zu, Ea.WF = UF, Ea.blockWrappers = uF, Ea.outerDecorations = FF, Ea.atomicRanges = tF, Ea.bidiIsolatedRanges = aF, Ea.cursorScrollMargin = tU.q.define({
      combine: UU => {
        let uU = 5,
          FU = 5;
        for (let tU of UU) "number" == typeof tU ? uU = FU = tU : ({
          x: uU,
          y: FU
        } = tU);
        return {
          x: uU,
          y: FU
        }
      }
    }), Ea.scrollMargins = pF, Ea.darkTheme = Ka, Ea.cspNonce = tU.q.define({
      combine: UU => UU.length ? UU[0] : ""
    }), Ea.contentAttributes = Du, Ea.editorAttributes = Vu, Ea.lineWrapping = Ea.contentAttributes.of({
      class: "cm-lineWrapping"
    }), Ea.announce = tU.J.define();
    const ya = 4096,
      ca = {};
    class za {
      constructor(UU, uU, FU, tU, aU, gU) {
        this.from = UU, this.to = uU, this.dir = FU, this.isolates = tU, this.fresh = aU, this.order = gU
      }
      static update(UU, uU) {
        if (uU.empty && !UU.some((UU => UU.fresh))) return UU;
        let FU = [],
          tU = UU.length ? UU[UU.length - 1].dir : du.LTR;
        for (let aU = Math.max(0, UU.length - 10); aU < UU.length; aU++) {
          let gU = UU[aU];
          gU.dir != tU || uU.touchesRange(gU.from, gU.to) || FU.push(new za(uU.mapPos(gU.from, 1), uU.mapPos(gU.to, -1), gU.dir, gU.isolates, !1, gU.order))
        }
        return FU
      }
    }

    function Ja(UU, uU, FU) {
      for (let tU = UU.state.facet(uU), aU = tU.length - 1; aU >= 0; aU--) {
        let uU = tU[aU],
          gU = "function" == typeof uU ? uU(UU) : uU;
        gU && PU(gU, FU)
      }
      return FU
    }
    const Sa = GU.mac ? "mac" : GU.windows ? "win" : GU.linux ? "linux" : "key";

    function Za(UU, uU, FU) {
      return uU.altKey && (UU = "Alt-" + UU), uU.ctrlKey && (UU = "Ctrl-" + UU), uU.metaKey && (UU = "Meta-" + UU), !1 !== FU && uU.shiftKey && (UU = "Shift-" + UU), UU
    }
    const ja = tU.x.default(Ea.domEventHandlers({
        keydown: (UU, uU) => Ra(Ia(uU.state), UU, uU, "editor")
      })),
      Qa = tU.q.define({
        enables: ja
      }),
      ra = new WeakMap;

    function Ia(UU) {
      let uU = UU.facet(Qa),
        FU = ra.get(uU);
      return FU || ra.set(uU, FU = function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sa,
          FU = Object.create(null),
          tU = Object.create(null),
          aU = (UU, uU) => {
            let FU = tU[UU];
            if (null == FU) tU[UU] = uU;
            else if (FU != uU) throw new Error("Key binding " + UU + " is used both as a regular binding and as a multi-stroke prefix")
          },
          gU = (UU, tU, gU, pU, nU) => {
            var NU, dU;
            let AU = FU[UU] || (FU[UU] = Object.create(null)),
              oU = tU.split(/ (?!$)/).map((UU => function(UU, uU) {
                const FU = UU.split(/-(?!$)/);
                let tU, aU, gU, pU, nU = FU[FU.length - 1];
                "Space" == nU && (nU = " ");
                for (let NU = 0; NU < FU.length - 1; ++NU) {
                  const UU = FU[NU];
                  if (/^(cmd|meta|m)$/i.test(UU)) pU = !0;
                  else if (/^a(lt)?$/i.test(UU)) tU = !0;
                  else if (/^(c|ctrl|control)$/i.test(UU)) aU = !0;
                  else if (/^s(hift)?$/i.test(UU)) gU = !0;
                  else {
                    if (!/^mod$/i.test(UU)) throw new Error("Unrecognized modifier name: " + UU);
                    "mac" == uU ? pU = !0 : aU = !0
                  }
                }
                return tU && (nU = "Alt-" + nU), aU && (nU = "Ctrl-" + nU), pU && (nU = "Meta-" + nU), gU && (nU = "Shift-" + nU), nU
              }(UU, uU)));
            for (let uU = 1; uU < oU.length; uU++) {
              let FU = oU.slice(0, uU).join(" ");
              aU(FU, !0), AU[FU] || (AU[FU] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [uU => {
                  let tU = Ba = {
                    view: uU,
                    prefix: FU,
                    scope: UU
                  };
                  return setTimeout((() => {
                    Ba == tU && (Ba = null)
                  }), Ma), !0
                }]
              })
            }
            let WU = oU.join(" ");
            aU(WU, !1);
            let KU = AU[WU] || (AU[WU] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (dU = null === (NU = AU._any) || void 0 === NU ? void 0 : NU.run) || void 0 === dU ? void 0 : dU.slice()) || []
            });
            gU && KU.run.push(gU), pU && (KU.preventDefault = !0), nU && (KU.stopPropagation = !0)
          };
        for (let pU of UU) {
          let UU = pU.scope ? pU.scope.split(" ") : ["editor"];
          if (pU.any)
            for (let uU of UU) {
              let UU = FU[uU] || (FU[uU] = Object.create(null));
              UU._any || (UU._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: tU
              } = pU;
              for (let uU in UU) UU[uU].run.push((UU => tU(UU, Xa)))
            }
          let tU = pU[uU] || pU.key;
          if (tU)
            for (let uU of UU) gU(uU, tU, pU.run, pU.preventDefault, pU.stopPropagation), pU.shift && gU(uU, "Shift-" + tU, pU.shift, pU.preventDefault, pU.stopPropagation)
        }
        return FU
      }(uU.reduce(((UU, uU) => UU.concat(uU)), []))), FU
    }

    function ka(UU, uU, FU) {
      return Ra(Ia(UU.state), uU, UU, FU)
    }
    let Ba = null;
    const Ma = 4e3;
    let Xa = null;

    function Ra(UU, uU, FU, aU) {
      Xa = uU;
      let dU = function(UU) {
          var uU = !(nU && UU.metaKey && UU.shiftKey && !UU.ctrlKey && !UU.altKey || NU && UU.shiftKey && UU.key && 1 == UU.key.length || "Unidentified" == UU.key) && UU.key || (UU.shiftKey ? pU : gU)[UU.keyCode] || UU.key || "Unidentified";
          return "Esc" == uU && (uU = "Escape"), "Del" == uU && (uU = "Delete"), "Left" == uU && (uU = "ArrowLeft"), "Up" == uU && (uU = "ArrowUp"), "Right" == uU && (uU = "ArrowRight"), "Down" == uU && (uU = "ArrowDown"), uU
        }(uU),
        AU = (0, tU.U)(dU, 0),
        oU = (0, tU.V)(AU) == dU.length && " " != dU,
        WU = "",
        KU = !1,
        xU = !1,
        LU = !1;
      Ba && Ba.view == FU && Ba.scope == aU && (WU = Ba.prefix + " ", xt.indexOf(uU.keyCode) < 0 && (xU = !0, Ba = null));
      let eU, bU, qU = new Set,
        CU = UU => {
          if (UU) {
            for (let uU of UU.run)
              if (!qU.has(uU) && (qU.add(uU), uU(FU))) return UU.stopPropagation && (LU = !0), !0;
            UU.preventDefault && (UU.stopPropagation && (LU = !0), xU = !0)
          }
          return !1
        },
        vU = UU[aU];
      return vU && (CU(vU[WU + Za(dU, uU, !oU)]) ? KU = !0 : !oU || !(uU.altKey || uU.metaKey || uU.ctrlKey) || GU.windows && uU.ctrlKey && uU.altKey || GU.mac && uU.altKey && !uU.ctrlKey && !uU.metaKey || !(eU = gU[uU.keyCode]) || eU == dU ? oU && uU.shiftKey && CU(vU[WU + Za(dU, uU, !0)]) && (KU = !0) : (CU(vU[WU + Za(eU, uU, !0)]) || uU.shiftKey && (bU = pU[uU.keyCode]) != dU && bU != eU && CU(vU[WU + Za(bU, uU, !1)])) && (KU = !0), !KU && CU(vU._any) && (KU = !0)), xU && (KU = !0), KU && LU && uU.stopPropagation(), Xa = null, KU
    }
    class fa {
      constructor(UU, uU, FU, tU, aU) {
        this.className = UU, this.left = uU, this.top = FU, this.width = tU, this.height = aU
      }
      draw() {
        let UU = document.createElement("div");
        return UU.className = this.className, this.adjust(UU), UU
      }
      update(UU, uU) {
        return uU.className == this.className && (this.adjust(UU), !0)
      }
      adjust(UU) {
        UU.style.left = this.left + "px", UU.style.top = this.top + "px", null != this.width && (UU.style.width = this.width + "px"), UU.style.height = this.height + "px"
      }
      eq(UU) {
        return this.left == UU.left && this.top == UU.top && this.width == UU.width && this.height == UU.height && this.className == UU.className
      }
      static forRange(UU, uU, FU) {
        if (FU.empty) {
          let tU = UU.coordsAtPos(FU.head, FU.assoc || 1);
          if (!tU) return [];
          let aU = la(UU);
          return [new fa(uU, tU.left - aU.left, tU.top - aU.top, null, tU.bottom - tU.top)]
        }
        return function(UU, uU, FU) {
          if (FU.to <= UU.viewport.from || FU.from >= UU.viewport.to) return [];
          let tU = Math.max(FU.from, UU.viewport.from),
            aU = Math.min(FU.to, UU.viewport.to),
            gU = UU.textDirection == du.LTR,
            pU = UU.contentDOM,
            nU = pU.getBoundingClientRect(),
            NU = la(UU),
            dU = pU.querySelector(".cm-line"),
            AU = dU && window.getComputedStyle(dU),
            oU = nU.left + (AU ? parseInt(AU.paddingLeft) + Math.min(0, parseInt(AU.textIndent)) : 0),
            WU = nU.right - (AU ? parseInt(AU.paddingRight) : 0),
            KU = RF(UU, tU, 1),
            xU = RF(UU, aU, -1),
            LU = KU.type == JU.Text ? KU : null,
            eU = xU.type == JU.Text ? xU : null;
          LU && (UU.lineWrapping || KU.widgetLineBreaks) && (LU = Oa(UU, tU, 1, LU));
          eU && (UU.lineWrapping || xU.widgetLineBreaks) && (eU = Oa(UU, aU, -1, eU));
          if (LU && eU && LU.from == eU.from && LU.to == eU.to) return qU(CU(FU.from, FU.to, LU));
          {
            let uU = LU ? CU(FU.from, null, LU) : vU(KU, !1),
              tU = eU ? CU(null, FU.to, eU) : vU(xU, !0),
              aU = [];
            return (LU || KU).to < (eU || xU).from - (LU && eU ? 1 : 0) || KU.widgetLineBreaks > 1 && uU.bottom + UU.defaultLineHeight / 2 < tU.top ? aU.push(bU(oU, uU.bottom, WU, tU.top)) : uU.bottom < tU.top && UU.elementAtHeight((uU.bottom + tU.top) / 2).type == JU.Text && (uU.bottom = tU.top = (uU.bottom + tU.top) / 2), qU(uU).concat(aU).concat(qU(tU))
          }

          function bU(UU, FU, tU, aU) {
            return new fa(uU, UU - NU.left, FU - NU.top, Math.max(0, tU - UU), aU - FU)
          }

          function qU(UU) {
            let {
              top: uU,
              bottom: FU,
              horizontal: tU
            } = UU, aU = [];
            for (let gU = 0; gU < tU.length; gU += 2) aU.push(bU(tU[gU], uU, tU[gU + 1], FU));
            return aU
          }

          function CU(uU, FU, tU) {
            let aU = 1e9,
              pU = -1e9,
              nU = [];

            function NU(uU, FU, NU, dU, AU) {
              let KU = UU.coordsAtPos(uU, uU == tU.to ? -2 : 2),
                xU = UU.coordsAtPos(NU, NU == tU.from ? 2 : -2);
              KU && xU && (aU = Math.min(KU.top, xU.top, aU), pU = Math.max(KU.bottom, xU.bottom, pU), AU == du.LTR ? nU.push(gU && FU ? oU : KU.left, gU && dU ? WU : xU.right) : nU.push(!gU && dU ? oU : xU.left, !gU && FU ? WU : KU.right))
            }
            let dU = null !== uU && void 0 !== uU ? uU : tU.from,
              AU = null !== FU && void 0 !== FU ? FU : tU.to;
            for (let gU of UU.QFU)
              if (gU.to > dU && gU.from < AU)
                for (let tU = Math.max(gU.from, dU), aU = Math.min(gU.to, AU);;) {
                  let gU = UU.state.doc.lineAt(tU);
                  for (let pU of UU.bidiSpans(gU)) {
                    let UU = pU.from + gU.from,
                      nU = pU.to + gU.from;
                    if (UU >= aU) break;
                    nU > tU && NU(Math.max(UU, tU), null == uU && UU <= dU, Math.min(nU, aU), null == FU && nU >= AU, pU.dir)
                  }
                  if (tU = gU.to + 1, tU >= aU) break
                }
            return 0 == nU.length && NU(dU, null == uU, AU, null == FU, UU.textDirection), {
              top: aU,
              bottom: pU,
              horizontal: nU
            }
          }

          function vU(UU, uU) {
            let FU = nU.top + (uU ? UU.top : UU.bottom);
            return {
              top: FU,
              bottom: FU,
              horizontal: []
            }
          }
        }(UU, uU, FU)
      }
    }

    function la(UU) {
      let uU = UU.scrollDOM.getBoundingClientRect();
      return {
        left: (UU.textDirection == du.LTR ? uU.left : uU.right - UU.scrollDOM.clientWidth * UU.scaleX) - UU.scrollDOM.scrollLeft * UU.scaleX,
        top: uU.top - UU.scrollDOM.scrollTop * UU.scaleY
      }
    }

    function Oa(UU, uU, FU, tU) {
      let aU = UU.coordsAtPos(uU, 2 * FU);
      if (!aU) return tU;
      let gU = UU.dom.getBoundingClientRect(),
        pU = (aU.top + aU.bottom) / 2,
        nU = UU.posAtCoords({
          x: gU.left + 1,
          y: pU
        }),
        NU = UU.posAtCoords({
          x: gU.right - 1,
          y: pU
        });
      return null == nU || null == NU ? tU : {
        from: Math.max(tU.from, Math.min(nU, NU)),
        to: Math.min(tU.to, Math.max(nU, NU))
      }
    }
    class Ta {
      constructor(UU, uU) {
        this.view = UU, this.layer = uU, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = UU.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), uU.above && this.dom.classList.add("cm-layer-above"), uU.class && this.dom.classList.add(uU.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(UU.state), UU.requestMeasure(this.measureReq), uU.mount && uU.mount(this.dom, UU)
      }
      update(UU) {
        UU.startState.facet(Ha) != UU.state.facet(Ha) && this.setOrder(UU.state), (this.layer.update(UU, this.dom) || UU.geometryChanged) && (this.scale(), UU.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(UU) {
        !1 !== this.layer.updateOnDocViewUpdate && UU.requestMeasure(this.measureReq)
      }
      setOrder(UU) {
        let uU = 0,
          FU = UU.facet(Ha);
        for (; uU < FU.length && FU[uU] != this.layer;) uU++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - uU)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: UU,
          scaleY: uU
        } = this.view;
        UU == this.scaleX && uU == this.scaleY || (this.scaleX = UU, this.scaleY = uU, this.dom.style.transform = `scale(${1/UU}, ${1/uU})`)
      }
      draw(UU) {
        if (UU.length != this.drawn.length || UU.some(((UU, uU) => {
            return FU = UU, tU = this.drawn[uU], !(FU.constructor == tU.constructor && FU.eq(tU));
            var FU, tU
          }))) {
          let uU = this.dom.firstChild,
            FU = 0;
          for (let tU of UU) tU.update && uU && tU.constructor && this.drawn[FU].constructor && tU.update(uU, this.drawn[FU]) ? (uU = uU.nextSibling, FU++) : this.dom.insertBefore(tU.draw(), uU);
          for (; uU;) {
            let UU = uU.nextSibling;
            uU.remove(), uU = UU
          }
          this.drawn = UU, GU.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const Ha = tU.q.define();

    function ma(UU) {
      return [wu.define((uU => new Ta(uU, UU))), Ha.of(UU)]
    }
    const wa = tU.q.define({
      combine: UU => (0, tU.Y)(UU, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (UU, uU) => Math.min(UU, uU),
        drawRangeCursor: (UU, uU) => UU || uU
      })
    });

    function Ya() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [wa.of(UU), Da, ug, Fg, Mu.of(!0)]
    }

    function Va(UU) {
      return UU.startState.facet(wa) != UU.state.facet(wa)
    }
    const Da = ma({
      above: !0,
      markers(UU) {
        let {
          state: uU
        } = UU, FU = uU.facet(wa), aU = [];
        for (let gU of uU.selection.Ie) {
          let pU = gU == uU.selection.main;
          if (gU.empty || FU.drawRangeCursor && !(pU && GU.ios && FU.iosSelectionHandles)) {
            let uU = pU ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              FU = gU.empty ? gU : tU.l.cursor(gU.head, gU.assoc);
            for (let tU of fa.forRange(UU, uU, FU)) aU.push(tU)
          }
        }
        return aU
      },
      update(UU, uU) {
        UU.transactions.some((UU => UU.selection)) && (uU.style.animationName = "cm-blink" == uU.style.animationName ? "cm-blink2" : "cm-blink");
        let FU = Va(UU);
        return FU && Ug(UU.state, uU), UU.docChanged || UU.selectionSet || FU
      },
      mount(UU, uU) {
        Ug(uU.state, UU)
      },
      class: "cm-cursorLayer"
    });

    function Ug(UU, uU) {
      uU.style.animationDuration = UU.facet(wa).cursorBlinkRate + "ms"
    }
    const ug = ma({
        above: !1,
        markers(UU) {
          let uU = [],
            {
              main: FU,
              Ie: aU
            } = UU.state.selection;
          for (let tU of aU)
            if (!tU.empty)
              for (let FU of fa.forRange(UU, "cm-selectionBackground", tU)) uU.push(FU);
          if (GU.ios && !FU.empty && UU.state.facet(wa).iosSelectionHandles) {
            for (let aU of fa.forRange(UU, "cm-selectionHandle cm-selectionHandle-start", tU.l.cursor(FU.from, 1))) uU.push(aU);
            for (let aU of fa.forRange(UU, "cm-selectionHandle cm-selectionHandle-end", tU.l.cursor(FU.to, 1))) uU.push(aU)
          }
          return uU
        },
        update: (UU, uU) => UU.docChanged || UU.selectionSet || UU.viewportChanged || Va(UU),
        class: "cm-selectionLayer"
      }),
      Fg = tU.x.highest(Ea.theme({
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
      tg = tU.J.define({
        map: (UU, uU) => null == UU ? null : uU.mapPos(UU)
      }),
      ag = tU.M.define({
        create: () => null,
        update: (UU, uU) => (null != UU && (UU = uU.changes.mapPos(UU)), uU.effects.reduce(((UU, uU) => uU.is(tg) ? uU.value : UU), UU))
      }),
      gg = wu.fromClass(class {
        constructor(UU) {
          this.view = UU, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(UU) {
          var uU;
          let FU = UU.state.field(ag);
          null == FU ? null != this.cursor && (null === (uU = this.cursor) || void 0 === uU || uU.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (UU.startState.field(ag) != FU || UU.docChanged || UU.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: UU
          } = this, uU = UU.state.field(ag), FU = null != uU && UU.coordsAtPos(uU);
          if (!FU) return null;
          let tU = UU.scrollDOM.getBoundingClientRect();
          return {
            left: FU.left - tU.left + UU.scrollDOM.scrollLeft * UU.scaleX,
            top: FU.top - tU.top + UU.scrollDOM.scrollTop * UU.scaleY,
            height: FU.bottom - FU.top
          }
        }
        drawCursor(UU) {
          if (this.cursor) {
            let {
              scaleX: uU,
              scaleY: FU
            } = this.view;
            UU ? (this.cursor.style.left = UU.left / uU + "px", this.cursor.style.top = UU.top / FU + "px", this.cursor.style.height = UU.height / FU + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(UU) {
          this.view.state.field(ag) != UU && this.view.dispatch({
            effects: tg.of(UU)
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

    function pg() {
      return [ag, gg]
    }

    function ng(UU, uU, FU, tU, aU) {
      uU.lastIndex = 0;
      for (let gU, pU = UU.iterRange(FU, tU), nU = FU; !pU.next().done; nU += pU.value.length)
        if (!pU.lineBreak)
          for (; gU = uU.exec(pU.value);) aU(nU + gU.index, gU)
    }
    class Ng {
      constructor(UU) {
        const {
          regexp: uU,
          decoration: FU,
          decorate: tU,
          boundary: aU,
          maxLength: gU = 1e3
        } = UU;
        if (!uU.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = uU, tU) this.addMatch = (UU, uU, FU, aU) => tU(aU, FU, FU + UU[0].length, UU, uU);
        else if ("function" == typeof FU) this.addMatch = (UU, uU, tU, aU) => {
          let gU = FU(UU, uU, tU);
          gU && aU(tU, tU + UU[0].length, gU)
        };
        else {
          if (!FU) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (UU, uU, tU, aU) => aU(tU, tU + UU[0].length, FU)
        }
        this.boundary = aU, this.maxLength = gU
      }
      createDeco(UU) {
        let uU = new tU.B,
          FU = uU.add.bind(uU);
        for (let {
            from: tU,
            to: aU
          }
          of
          function(UU, uU) {
            let FU = UU.QFU;
            if (1 == FU.length && FU[0].from == UU.viewport.from && FU[0].to == UU.viewport.to) return FU;
            let tU = [];
            for (let {
                from: aU,
                to: gU
              }
              of FU) aU = Math.max(UU.state.doc.lineAt(aU).from, aU - uU), gU = Math.min(UU.state.doc.lineAt(gU).to, gU + uU), tU.length && tU[tU.length - 1].to >= aU ? tU[tU.length - 1].to = gU : tU.push({
              from: aU,
              to: gU
            });
            return tU
          }(UU, this.maxLength)) ng(UU.state.doc, this.regexp, tU, aU, ((uU, tU) => this.addMatch(tU, UU, uU, FU)));
        return uU.finish()
      }
      updateDeco(UU, uU) {
        let FU = 1e9,
          tU = -1;
        return UU.docChanged && UU.changes.iterChanges(((uU, aU, gU, pU) => {
          pU >= UU.view.viewport.from && gU <= UU.view.viewport.to && (FU = Math.min(gU, FU), tU = Math.max(pU, tU))
        })), UU.viewportMoved || tU - FU > 1e3 ? this.createDeco(UU.view) : tU > -1 ? this.updateRange(UU.view, uU.map(UU.changes), FU, tU) : uU
      }
      updateRange(UU, uU, FU, tU) {
        for (let aU of UU.QFU) {
          let gU = Math.max(aU.from, FU),
            pU = Math.min(aU.to, tU);
          if (pU >= gU) {
            let FU = UU.state.doc.lineAt(gU),
              tU = FU.to < pU ? UU.state.doc.lineAt(pU) : FU,
              nU = Math.max(aU.from, FU.from),
              NU = Math.min(aU.to, tU.to);
            if (this.boundary) {
              for (; gU > FU.from; gU--)
                if (this.boundary.test(FU.text[gU - 1 - FU.from])) {
                  nU = gU;
                  break
                } for (; pU < tU.to; pU++)
                if (this.boundary.test(tU.text[pU - tU.from])) {
                  NU = pU;
                  break
                }
            }
            let dU, AU = [],
              oU = (UU, uU, FU) => AU.push(FU.range(UU, uU));
            if (FU == tU)
              for (this.regexp.lastIndex = nU - FU.from;
                (dU = this.regexp.exec(FU.text)) && dU.index < NU - FU.from;) this.addMatch(dU, UU, dU.index + FU.from, oU);
            else ng(UU.state.doc, this.regexp, nU, NU, ((uU, FU) => this.addMatch(FU, UU, uU, oU)));
            uU = uU.update({
              filterFrom: nU,
              filterTo: NU,
              filter: (UU, uU) => UU < nU || uU > NU,
              add: AU
            })
          }
        }
        return uU
      }
    }
    const dg = null != /x/.unicode ? "gu" : "g",
      Ag = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", dg),
      og = {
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
    let Wg = null;
    const Kg = tU.q.define({
      combine(UU) {
        let uU = (0, tU.Y)(UU, {
          render: null,
          specialChars: Ag,
          addSpecialChars: null
        });
        return (uU.replaceTabs = ! function() {
          var UU;
          if (null == Wg && "undefined" != typeof document && document.body) {
            let uU = document.body.style;
            Wg = null != (null !== (UU = uU.tabSize) && void 0 !== UU ? UU : uU.MozTabSize)
          }
          return Wg || !1
        }()) && (uU.specialChars = new RegExp("\t|" + uU.specialChars.source, dg)), uU.addSpecialChars && (uU.specialChars = new RegExp(uU.specialChars.source + "|" + uU.addSpecialChars.source, dg)), uU
      }
    });

    function xg() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Kg.of(UU), Lg || (Lg = wu.fromClass(class {
        constructor(UU) {
          this.view = UU, this.WF = SU.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(UU.state.facet(Kg)), this.WF = this.decorator.createDeco(UU)
        }
        makeDecorator(UU) {
          return new Ng({
            regexp: UU.specialChars,
            decoration: (uU, FU, aU) => {
              let {
                doc: gU
              } = FU.state, pU = (0, tU.U)(uU[0], 0);
              if (9 == pU) {
                let UU = gU.lineAt(aU),
                  uU = FU.state.tabSize,
                  pU = (0, tU.Z)(UU.text, uU, aU - UU.from);
                return SU.replace({
                  widget: new bg((uU - pU % uU) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[pU] || (this.decorationCache[pU] = SU.replace({
                widget: new eg(UU, pU)
              }))
            },
            boundary: UU.replaceTabs ? void 0 : /[^]/
          })
        }
        update(UU) {
          let uU = UU.state.facet(Kg);
          UU.startState.facet(Kg) != uU ? (this.decorator = this.makeDecorator(uU), this.WF = this.decorator.createDeco(UU.view)) : this.WF = this.decorator.updateDeco(UU, this.WF)
        }
      }, {
        WF: UU => UU.WF
      }))]
    }
    let Lg = null;
    class eg extends zU {
      constructor(UU, uU) {
        super(), this.options = UU, this.code = uU
      }
      eq(UU) {
        return UU.code == this.code
      }
      toDOM(UU) {
        let uU = function(UU) {
            return UU >= 32 ? "\u2022" : 10 == UU ? "\u2424" : String.fromCharCode(9216 + UU)
          }(this.code),
          FU = UU.state.phrase("Control character") + " " + (og[this.code] || "0x" + this.code.toString(16)),
          tU = this.options.render && this.options.render(this.code, FU, uU);
        if (tU) return tU;
        let aU = document.createElement("span");
        return aU.textContent = uU, aU.title = FU, aU.setAttribute("aria-label", FU), aU.className = "cm-specialChar", aU
      }
      ignoreEvent() {
        return !1
      }
    }
    class bg extends zU {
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

    function qg() {
      return vg
    }
    const Cg = SU.line({
        class: "cm-activeLine"
      }),
      vg = wu.fromClass(class {
        constructor(UU) {
          this.WF = this.getDeco(UU)
        }
        update(UU) {
          (UU.docChanged || UU.selectionSet) && (this.WF = this.getDeco(UU.view))
        }
        getDeco(UU) {
          let uU = -1,
            FU = [];
          for (let tU of UU.state.selection.Ie) {
            let aU = UU.lineBlockAt(tU.head);
            aU.from > uU && (FU.push(Cg.range(aU.from)), uU = aU.from)
          }
          return SU.set(FU)
        }
      }, {
        WF: UU => UU.WF
      });
    class ig extends zU {
      constructor(UU) {
        super(), this.content = UU
      }
      toDOM(UU) {
        let uU = document.createElement("span");
        return uU.className = "cm-placeholder", uU.style.pointerEvents = "none", uU.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(UU) : this.content.cloneNode(!0)), uU.setAttribute("aria-hidden", "true"), uU
      }
      coordsAt(UU) {
        let uU = UU.firstChild ? RU(UU.firstChild) : [];
        if (!uU.length) return null;
        let FU = window.getComputedStyle(UU.parentNode),
          tU = mU(uU[0], "rtl" != FU.direction),
          aU = parseInt(FU.lineHeight);
        return tU.bottom - tU.top > 1.5 * aU ? {
          left: tU.left,
          right: tU.right,
          top: tU.top,
          bottom: tU.top + aU
        } : tU
      }
      ignoreEvent() {
        return !1
      }
    }

    function sg(UU) {
      let uU = wu.fromClass(class {
        constructor(uU) {
          this.view = uU, this.placeholder = UU ? SU.set([SU.widget({
            widget: new ig(UU),
            side: 1
          }).range(0)]) : SU.none
        }
        get WF() {
          return this.view.state.doc.length ? SU.none : this.placeholder
        }
      }, {
        WF: UU => UU.WF
      });
      return "string" == typeof UU ? [uU, Ea.contentAttributes.of({
        "aria-placeholder": UU
      })] : uU
    }
    const Gg = 2e3;

    function Pg(UU, uU) {
      let FU = UU.posAtCoords({
          x: uU.clientX,
          y: uU.clientY
        }, !1),
        aU = UU.state.doc.lineAt(FU),
        gU = FU - aU.from,
        pU = gU > Gg ? -1 : gU == aU.length ? function(UU, uU) {
          let FU = UU.coordsAtPos(UU.viewport.from);
          return FU ? Math.round(Math.abs((FU.left - uU) / UU.defaultCharacterWidth)) : -1
        }(UU, uU.clientX) : (0, tU.Z)(aU.text, UU.state.tabSize, FU - aU.from);
      return {
        line: aU.number,
        col: pU,
        off: gU
      }
    }

    function hg(UU, uU) {
      let FU = Pg(UU, uU),
        aU = UU.state.selection;
      return FU ? {
        update(UU) {
          if (UU.docChanged) {
            let uU = UU.changes.mapPos(UU.startState.doc.line(FU.line).from),
              tU = UU.state.doc.lineAt(uU);
            FU = {
              line: tU.number,
              col: FU.col,
              off: Math.min(FU.off, tU.length)
            }, aU = aU.map(UU.changes)
          }
        },
        get(uU, gU, pU) {
          let nU = Pg(UU, uU);
          if (!nU) return aU;
          let NU = function(UU, uU, FU) {
            let aU = Math.min(uU.line, FU.line),
              gU = Math.max(uU.line, FU.line),
              pU = [];
            if (uU.off > Gg || FU.off > Gg || uU.col < 0 || FU.col < 0) {
              let nU = Math.min(uU.off, FU.off),
                NU = Math.max(uU.off, FU.off);
              for (let uU = aU; uU <= gU; uU++) {
                let FU = UU.doc.line(uU);
                FU.length <= NU && pU.push(tU.l.range(FU.from + nU, FU.to + NU))
              }
            } else {
              let nU = Math.min(uU.col, FU.col),
                NU = Math.max(uU.col, FU.col);
              for (let uU = aU; uU <= gU; uU++) {
                let FU = UU.doc.line(uU),
                  aU = (0, tU.db)(FU.text, nU, UU.tabSize, !0);
                if (aU < 0) pU.push(tU.l.cursor(FU.to));
                else {
                  let uU = (0, tU.db)(FU.text, NU, UU.tabSize);
                  pU.push(tU.l.range(FU.from + aU, FU.from + uU))
                }
              }
            }
            return pU
          }(UU.state, FU, nU);
          return NU.length ? pU ? tU.l.create(NU.concat(aU.Ie)) : tU.l.create(NU) : aU
        }
      } : null
    }

    function Eg(UU) {
      let uU = (null === UU || void 0 === UU ? void 0 : UU.eventFilter) || (UU => UU.altKey && 0 == UU.button);
      return Ea.mouseSelectionStyle.of(((UU, FU) => uU(FU) ? hg(UU, FU) : null))
    }
    const yg = {
        Alt: [18, UU => !!UU.altKey],
        Control: [17, UU => !!UU.ctrlKey],
        Shift: [16, UU => !!UU.shiftKey],
        Meta: [91, UU => !!UU.metaKey]
      },
      cg = {
        style: "cursor: crosshair"
      };

    function zg() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [uU, FU] = yg[UU.key || "Alt"],
        tU = wu.fromClass(class {
          constructor(UU) {
            this.view = UU, this.isDown = !1
          }
          set(UU) {
            this.isDown != UU && (this.isDown = UU, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(UU) {
              this.set(UU.keyCode == uU || FU(UU))
            },
            keyup(UU) {
              UU.keyCode != uU && FU(UU) || this.set(!1)
            },
            mousemove(UU) {
              this.set(FU(UU))
            }
          }
        });
      return [tU, Ea.contentAttributes.of((UU => {
        var uU;
        return (null === (uU = UU.plugin(tU)) || void 0 === uU ? void 0 : uU.isDown) ? cg : null
      }))]
    }
    const Jg = "-10000px";
    class Sg {
      constructor(UU, uU, FU, tU) {
        this.facet = uU, this.createTooltipView = FU, this.removeTooltipView = tU, this.input = UU.state.facet(uU), this.tooltips = this.input.filter((UU => UU));
        let aU = null;
        this.tooltipViews = this.tooltips.map((UU => aU = FU(UU, aU)))
      }
      update(UU, uU) {
        var FU;
        let tU = UU.state.facet(this.facet),
          aU = tU.filter((UU => UU));
        if (tU === this.input) {
          for (let uU of this.tooltipViews) uU.update && uU.update(UU);
          return !1
        }
        let gU = [],
          pU = uU ? [] : null;
        for (let nU = 0; nU < aU.length; nU++) {
          let FU = aU[nU],
            tU = -1;
          if (FU) {
            for (let UU = 0; UU < this.tooltips.length; UU++) {
              let uU = this.tooltips[UU];
              uU && uU.create == FU.create && (tU = UU)
            }
            if (tU < 0) gU[nU] = this.createTooltipView(FU, nU ? gU[nU - 1] : null), pU && (pU[nU] = !!FU.above);
            else {
              let FU = gU[nU] = this.tooltipViews[tU];
              pU && (pU[nU] = uU[tU]), FU.update && FU.update(UU)
            }
          }
        }
        for (let nU of this.tooltipViews) gU.indexOf(nU) < 0 && (this.removeTooltipView(nU), null === (FU = nU.destroy) || void 0 === FU || FU.call(nU));
        return uU && (pU.forEach(((UU, FU) => uU[FU] = UU)), uU.length = pU.length), this.input = tU, this.tooltips = aU, this.tooltipViews = gU, !0
      }
    }

    function Zg(UU) {
      let uU = UU.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: uU.clientHeight,
        right: uU.clientWidth
      }
    }
    const jg = tU.q.define({
        combine: UU => {
          var uU, FU, tU;
          return {
            position: GU.ios ? "absolute" : (null === (uU = UU.find((UU => UU.position))) || void 0 === uU ? void 0 : uU.position) || "fixed",
            parent: (null === (FU = UU.find((UU => UU.parent))) || void 0 === FU ? void 0 : FU.parent) || null,
            tooltipSpace: (null === (tU = UU.find((UU => UU.tooltipSpace))) || void 0 === tU ? void 0 : tU.tooltipSpace) || Zg
          }
        }
      }),
      Qg = new WeakMap,
      rg = wu.fromClass(class {
        constructor(UU) {
          this.view = UU, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let uU = UU.state.facet(jg);
          this.position = uU.position, this.parent = uU.parent, this.classes = UU.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new Sg(UU, Mg, ((UU, uU) => this.createTooltip(UU, uU)), (UU => {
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
          let uU = this.manager.update(UU, this.above);
          uU && this.observeIntersection();
          let FU = uU || UU.geometryChanged,
            tU = UU.state.facet(jg);
          if (tU.position != this.position && !this.madeAbsolute) {
            this.position = tU.position;
            for (let UU of this.manager.tooltipViews) UU.dom.style.position = this.position;
            FU = !0
          }
          if (tU.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = tU.parent, this.createContainer();
            for (let UU of this.manager.tooltipViews) this.container.appendChild(UU.dom);
            FU = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          FU && this.maybeMeasure()
        }
        createTooltip(UU, uU) {
          let FU = UU.create(this.view),
            tU = uU ? uU.dom : null;
          if (FU.dom.classList.add("cm-tooltip"), UU.arrow && !FU.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let UU = document.createElement("div");
            UU.className = "cm-tooltip-arrow", FU.dom.appendChild(UU)
          }
          return FU.dom.style.position = this.position, FU.dom.style.top = Jg, FU.dom.style.left = "0px", this.container.insertBefore(FU.dom, tU), FU.mount && FU.mount(this.view), this.resizeObserver && this.resizeObserver.observe(FU.dom), FU
        }
        destroy() {
          var UU, uU, FU;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let tU of this.manager.tooltipViews) tU.dom.remove(), null === (UU = tU.destroy) || void 0 === UU || UU.call(tU);
          this.parent && this.container.remove(), null === (uU = this.resizeObserver) || void 0 === uU || uU.disconnect(), null === (FU = this.intersectionObserver) || void 0 === FU || FU.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let UU = 1,
            uU = 1,
            FU = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: UU
            } = this.manager.tooltipViews[0];
            if (GU.safari) {
              let uU = UU.getBoundingClientRect();
              FU = Math.abs(uU.top + 1e4) > 1 || Math.abs(uU.left) > 1
            } else FU = !!UU.offsetParent && UU.offsetParent != this.container.ownerDocument.body
          }
          if (FU || "absolute" == this.position)
            if (this.parent) {
              let FU = this.parent.getBoundingClientRect();
              FU.width && FU.height && (UU = FU.width / this.parent.offsetWidth, uU = FU.height / this.parent.offsetHeight)
            } else({
              scaleX: UU,
              scaleY: uU
            } = this.view.viewState);
          let tU = this.view.scrollDOM.getBoundingClientRect(),
            aU = nF(this.view);
          return {
            visible: {
              left: tU.left + aU.left,
              top: tU.top + aU.top,
              right: tU.right - aU.right,
              bottom: tU.bottom - aU.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((UU, uU) => {
              let FU = this.manager.tooltipViews[uU];
              return FU.getCoords ? FU.getCoords(UU.pos) : this.view.coordsAtPos(UU.pos)
            })),
            size: this.manager.tooltipViews.map((UU => {
              let {
                dom: uU
              } = UU;
              return uU.getBoundingClientRect()
            })),
            space: this.view.state.facet(jg).tooltipSpace(this.view),
            scaleX: UU,
            scaleY: uU,
            makeAbsolute: FU
          }
        }
        writeMeasure(UU) {
          var uU;
          if (UU.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let UU of this.manager.tooltipViews) UU.dom.style.position = "absolute"
          }
          let {
            visible: FU,
            space: tU,
            scaleX: aU,
            scaleY: gU
          } = UU, pU = [];
          for (let nU = 0; nU < this.manager.tooltips.length; nU++) {
            let NU = this.manager.tooltips[nU],
              dU = this.manager.tooltipViews[nU],
              {
                dom: AU
              } = dU,
              oU = UU.pos[nU],
              WU = UU.size[nU];
            if (!oU || !1 !== NU.clip && (oU.bottom <= Math.max(FU.top, tU.top) || oU.top >= Math.min(FU.bottom, tU.bottom) || oU.right < Math.max(FU.left, tU.left) - .1 || oU.left > Math.min(FU.right, tU.right) + .1)) {
              AU.style.top = Jg;
              continue
            }
            let KU = NU.arrow ? dU.dom.querySelector(".cm-tooltip-arrow") : null,
              xU = KU ? 7 : 0,
              LU = WU.right - WU.left,
              eU = null !== (uU = Qg.get(dU)) && void 0 !== uU ? uU : WU.bottom - WU.top,
              bU = dU.offset || Bg,
              qU = this.view.textDirection == du.LTR,
              CU = WU.width > tU.right - tU.left ? qU ? tU.left : tU.right - WU.width : qU ? Math.max(tU.left, Math.min(oU.left - (KU ? 14 : 0) + bU.x, tU.right - LU)) : Math.min(Math.max(tU.left, oU.left - LU + (KU ? 14 : 0) - bU.x), tU.right - LU),
              vU = this.above[nU];
            !NU.strictSide && (vU ? oU.top - eU - xU - bU.y < tU.top : oU.bottom + eU + xU + bU.y > tU.bottom) && vU == tU.bottom - oU.bottom > oU.top - tU.top && (vU = this.above[nU] = !vU);
            let iU = (vU ? oU.top - tU.top : tU.bottom - oU.bottom) - xU;
            if (iU < eU && !1 !== dU.resize) {
              if (iU < this.view.defaultLineHeight) {
                AU.style.top = Jg;
                continue
              }
              Qg.set(dU, eU), AU.style.height = (eU = iU) / gU + "px"
            } else AU.style.height && (AU.style.height = "");
            let sU = vU ? oU.top - eU - xU - bU.y : oU.bottom + xU + bU.y,
              GU = CU + LU;
            if (!0 !== dU.overlap)
              for (let UU of pU) UU.left < GU && UU.right > CU && UU.top < sU + eU && UU.bottom > sU && (sU = vU ? UU.top - eU - 2 - xU : UU.bottom + xU + 2);
            if ("absolute" == this.position ? (AU.style.top = (sU - UU.parent.top) / gU + "px", Ig(AU, (CU - UU.parent.left) / aU)) : (AU.style.top = sU / gU + "px", Ig(AU, CU / aU)), KU) {
              let UU = oU.left + (qU ? bU.x : -bU.x) - (CU + 14 - 7);
              KU.style.left = UU / aU + "px"
            }!0 !== dU.overlap && pU.push({
              left: CU,
              top: sU,
              right: GU,
              bottom: sU + eU
            }), AU.classList.toggle("cm-tooltip-above", vU), AU.classList.toggle("cm-tooltip-below", !vU), dU.positioned && dU.positioned(UU.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let UU of this.manager.tooltipViews) UU.dom.style.top = Jg
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function Ig(UU, uU) {
      let FU = parseInt(UU.style.left, 10);
      (isNaN(FU) || Math.abs(uU - FU) > 1) && (UU.style.left = uU + "px")
    }
    const kg = Ea.baseTheme({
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
      Bg = {
        x: 0,
        y: 0
      },
      Mg = tU.q.define({
        enables: [rg, kg]
      }),
      Xg = tU.q.define({
        combine: UU => UU.reduce(((UU, uU) => UU.concat(uU)), [])
      });
    class Rg {
      static create(UU) {
        return new Rg(UU)
      }
      constructor(UU) {
        this.view = UU, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Sg(UU, Xg, ((UU, uU) => this.createHostedView(UU, uU)), (UU => UU.dom.remove()))
      }
      createHostedView(UU, uU) {
        let FU = UU.create(this.view);
        return FU.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(FU.dom, uU ? uU.dom.nextSibling : this.dom.firstChild), this.mounted && FU.mount && FU.mount(this.view), FU
      }
      mount(UU) {
        for (let uU of this.manager.tooltipViews) uU.mount && uU.mount(UU);
        this.mounted = !0
      }
      positioned(UU) {
        for (let uU of this.manager.tooltipViews) uU.positioned && uU.positioned(UU)
      }
      update(UU) {
        this.manager.update(UU)
      }
      destroy() {
        var UU;
        for (let uU of this.manager.tooltipViews) null === (UU = uU.destroy) || void 0 === UU || UU.call(uU)
      }
      passProp(UU) {
        let uU;
        for (let FU of this.manager.tooltipViews) {
          let tU = FU[UU];
          if (void 0 !== tU)
            if (void 0 === uU) uU = tU;
            else if (uU !== tU) return
        }
        return uU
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
    const fg = Mg.compute([Xg], (UU => {
      let uU = UU.facet(Xg);
      return 0 === uU.length ? null : {
        pos: Math.min(...uU.map((UU => UU.pos))),
        end: Math.max(...uU.map((UU => {
          var uU;
          return null !== (uU = UU.end) && void 0 !== uU ? uU : UU.pos
        }))),
        create: Rg.create,
        above: uU[0].above,
        arrow: uU.some((UU => UU.arrow))
      }
    }));
    class lg {
      constructor(UU, uU, FU, tU, aU) {
        this.view = UU, this.source = uU, this.field = FU, this.setHover = tU, this.hoverTime = aU, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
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
          lastMove: uU
        } = this, FU = UU.docView.tile.nearest(uU.target);
        if (!FU) return;
        let tU, aU = 1;
        if (FU.isWidget()) tU = FU.posAtStart;
        else {
          if (tU = UU.posAtCoords(uU), null == tU) return;
          let FU = UU.coordsAtPos(tU);
          if (!FU || uU.y < FU.top || uU.y > FU.bottom || uU.x < FU.left - UU.defaultCharacterWidth || uU.x > FU.right + UU.defaultCharacterWidth) return;
          let gU = UU.bidiSpans(UU.state.doc.lineAt(tU)).find((UU => UU.from <= tU && UU.to >= tU)),
            pU = gU && gU.dir == du.RTL ? -1 : 1;
          aU = uU.x < FU.left ? -pU : pU
        }
        let gU = this.source(UU, tU, aU);
        if (null === gU || void 0 === gU ? void 0 : gU.then) {
          let uU = this.pending = {
            pos: tU
          };
          gU.then((FU => {
            this.pending == uU && (this.pending = null, !FU || Array.isArray(FU) && !FU.length || UU.dispatch({
              effects: this.setHover.of(Array.isArray(FU) ? FU : [FU])
            }))
          }), (uU => Ou(UU.state, uU, "hover tooltip")))
        } else !gU || Array.isArray(gU) && !gU.length || UU.dispatch({
          effects: this.setHover.of(Array.isArray(gU) ? gU : [gU])
        })
      }
      get tooltip() {
        let UU = this.view.plugin(rg),
          uU = UU ? UU.manager.tooltips.findIndex((UU => UU.create == Rg.create)) : -1;
        return uU > -1 ? UU.manager.tooltipViews[uU] : null
      }
      mousemove(UU) {
        var uU, FU;
        this.lastMove = {
          x: UU.clientX,
          y: UU.clientY,
          target: UU.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: tU,
          tooltip: aU
        } = this;
        if (tU.length && aU && ! function(UU, uU) {
            let FU, {
              left: tU,
              right: aU,
              top: gU,
              bottom: pU
            } = UU.getBoundingClientRect();
            if (FU = UU.querySelector(".cm-tooltip-arrow")) {
              let UU = FU.getBoundingClientRect();
              gU = Math.min(UU.top, gU), pU = Math.max(UU.bottom, pU)
            }
            return uU.clientX >= tU - Og && uU.clientX <= aU + Og && uU.clientY >= gU - Og && uU.clientY <= pU + Og
          }(aU.dom, UU) || this.pending) {
          let {
            pos: aU
          } = tU[0] || this.pending, gU = null !== (FU = null === (uU = tU[0]) || void 0 === uU ? void 0 : uU.end) && void 0 !== FU ? FU : aU;
          (aU == gU ? this.view.posAtCoords(this.lastMove) == aU : function(UU, uU, FU, tU, aU) {
            let gU = UU.scrollDOM.getBoundingClientRect(),
              pU = UU.documentTop + UU.documentPadding.top + UU.contentHeight;
            if (gU.left > tU || gU.right < tU || gU.top > aU || Math.min(gU.bottom, pU) < aU) return !1;
            let nU = UU.posAtCoords({
              x: tU,
              y: aU
            }, !1);
            return nU >= uU && nU <= FU
          }(this.view, aU, gU, UU.clientX, UU.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(UU) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: uU
        } = this;
        if (uU.length) {
          let {
            tooltip: uU
          } = this;
          uU && uU.dom.contains(UU.relatedTarget) ? this.watchTooltipLeave(uU.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(UU) {
        let uU = FU => {
          UU.removeEventListener("mouseleave", uU), this.active.length && !this.view.dom.contains(FU.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        UU.addEventListener("mouseleave", uU)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const Og = 4;

    function Tg(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        FU = tU.J.define(),
        aU = tU.M.define({
          create: () => [],
          update(UU, aU) {
            if (UU.length && (uU.hideOnChange && (aU.docChanged || aU.selection) ? UU = [] : uU.hideOn && (UU = UU.filter((UU => !uU.hideOn(aU, UU)))), aU.docChanged)) {
              let uU = [];
              for (let FU of UU) {
                let UU = aU.changes.mapPos(FU.pos, -1, tU.u.TrackDel);
                if (null != UU) {
                  let tU = Object.assign(Object.create(null), FU);
                  tU.pos = UU, null != tU.end && (tU.end = aU.changes.mapPos(tU.end)), uU.push(tU)
                }
              }
              UU = uU
            }
            for (let uU of aU.effects) uU.is(FU) && (UU = uU.value), uU.is(mg) && (UU = []);
            return UU
          },
          provide: UU => Xg.from(UU)
        });
      return {
        active: aU,
        extension: [aU, wu.define((tU => new lg(tU, UU, aU, FU, uU.hoverTime || 300))), fg]
      }
    }

    function Hg(UU, uU) {
      let FU = UU.plugin(rg);
      if (!FU) return null;
      let tU = FU.manager.tooltips.indexOf(uU);
      return tU < 0 ? null : FU.manager.tooltipViews[tU]
    }
    const mg = tU.J.define();
    const wg = tU.q.define({
      combine(UU) {
        let uU, FU;
        for (let tU of UU) uU = uU || tU.topContainer, FU = FU || tU.bottomContainer;
        return {
          topContainer: uU,
          bottomContainer: FU
        }
      }
    });

    function Yg(UU, uU) {
      let FU = UU.plugin(Vg),
        tU = FU ? FU.specs.indexOf(uU) : -1;
      return tU > -1 ? FU.panels[tU] : null
    }
    const Vg = wu.fromClass(class {
      constructor(UU) {
        this.input = UU.state.facet(Fp), this.specs = this.input.filter((UU => UU)), this.panels = this.specs.map((uU => uU(UU)));
        let uU = UU.state.facet(wg);
        this.top = new Dg(UU, !0, uU.topContainer), this.bottom = new Dg(UU, !1, uU.bottomContainer), this.top.sync(this.panels.filter((UU => UU.top))), this.bottom.sync(this.panels.filter((UU => !UU.top)));
        for (let FU of this.panels) FU.dom.classList.add("cm-panel"), FU.mount && FU.mount()
      }
      update(UU) {
        let uU = UU.state.facet(wg);
        this.top.container != uU.topContainer && (this.top.sync([]), this.top = new Dg(UU.view, !0, uU.topContainer)), this.bottom.container != uU.bottomContainer && (this.bottom.sync([]), this.bottom = new Dg(UU.view, !1, uU.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let FU = UU.state.facet(Fp);
        if (FU != this.input) {
          let uU = FU.filter((UU => UU)),
            tU = [],
            aU = [],
            gU = [],
            pU = [];
          for (let FU of uU) {
            let uU, nU = this.specs.indexOf(FU);
            nU < 0 ? (uU = FU(UU.view), pU.push(uU)) : (uU = this.panels[nU], uU.update && uU.update(UU)), tU.push(uU), (uU.top ? aU : gU).push(uU)
          }
          this.specs = uU, this.panels = tU, this.top.sync(aU), this.bottom.sync(gU);
          for (let UU of pU) UU.dom.classList.add("cm-panel"), UU.mount && UU.mount()
        } else
          for (let tU of this.panels) tU.update && tU.update(UU)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: UU => Ea.scrollMargins.of((uU => {
        let FU = uU.plugin(UU);
        return FU && {
          top: FU.top.scrollMargin(),
          bottom: FU.bottom.scrollMargin()
        }
      }))
    });
    class Dg {
      constructor(UU, uU, FU) {
        this.view = UU, this.top = uU, this.container = FU, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(UU) {
        for (let uU of this.panels) uU.destroy && UU.indexOf(uU) < 0 && uU.destroy();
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
        for (let uU of this.panels)
          if (uU.dom.parentNode == this.dom) {
            for (; UU != uU.dom;) UU = Up(UU);
            UU = UU.nextSibling
          } else this.dom.insertBefore(uU.dom, UU);
        for (; UU;) UU = Up(UU)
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

    function Up(UU) {
      let uU = UU.nextSibling;
      return UU.remove(), uU
    }
    const Fp = tU.q.define({
      enables: Vg
    });

    function tp(UU, uU) {
      let FU, aU = new Promise((UU => FU = UU)),
        gU = UU => function(UU, uU, FU) {
          let tU = uU.content ? uU.content(UU, (() => pU(null))) : null;
          if (!tU) {
            if (tU = (0, oU.c)("form"), uU.input) {
              let UU = (0, oU.c)("input", uU.input);
              /^(text|password|number|email|tel|url)$/.test(UU.type) && UU.classList.add("cm-textfield"), UU.name || (UU.name = "input"), tU.appendChild((0, oU.c)("label", (uU.label || "") + ": ", UU))
            } else tU.appendChild(document.createTextNode(uU.label || ""));
            tU.appendChild(document.createTextNode(" ")), tU.appendChild((0, oU.c)("button", {
              class: "cm-button",
              type: "submit"
            }, uU.submitLabel || "OK"))
          }
          let aU = "FORM" == tU.nodeName ? [tU] : tU.querySelectorAll("form");
          for (let nU = 0; nU < aU.length; nU++) {
            let UU = aU[nU];
            UU.addEventListener("keydown", (uU => {
              27 == uU.keyCode ? (uU.preventDefault(), pU(null)) : 13 == uU.keyCode && (uU.preventDefault(), pU(UU))
            })), UU.addEventListener("submit", (uU => {
              uU.preventDefault(), pU(UU)
            }))
          }
          let gU = (0, oU.c)("div", tU, (0, oU.c)("button", {
            onclick: () => pU(null),
            "aria-label": UU.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          uU.class && (gU.className = uU.class);

          function pU(uU) {
            gU.contains(gU.ownerDocument.activeElement) && UU.focus(), FU(uU)
          }
          return gU.classList.add("cm-dialog"), {
            dom: gU,
            top: uU.top,
            mount: () => {
              if (uU.focus) {
                let UU;
                UU = "string" == typeof uU.focus ? tU.querySelector(uU.focus) : tU.querySelector("input") || tU.querySelector("button"), UU && "select" in UU ? UU.select() : UU && "focus" in UU && UU.focus()
              }
            }
          }
        }(UU, uU, FU);
      UU.state.field(ap, !1) ? UU.dispatch({
        effects: gp.of(gU)
      }) : UU.dispatch({
        effects: tU.J.appendConfig.of(ap.init((() => [gU])))
      });
      let pU = pp.of(gU);
      return {
        close: pU,
        result: aU.then((uU => ((UU.win.queueMicrotask || (uU => UU.win.setTimeout(uU, 10)))((() => {
          UU.state.field(ap).indexOf(gU) > -1 && UU.dispatch({
            effects: pU
          })
        })), uU)))
      }
    }
    const ap = tU.M.define({
        create: () => [],
        update(UU, uU) {
          for (let FU of uU.effects) FU.is(gp) ? UU = [FU.value].concat(UU) : FU.is(pp) && (UU = UU.filter((UU => UU != FU.value)));
          return UU
        },
        provide: UU => Fp.computeN([UU], (uU => uU.field(UU)))
      }),
      gp = tU.J.define(),
      pp = tU.J.define();
    class np extends tU.F {
      compare(UU) {
        return this == UU || this.constructor == UU.constructor && this.eq(UU)
      }
      eq(UU) {
        return !1
      }
      destroy(UU) {}
    }
    np.prototype.elementClass = "", np.prototype.toDOM = void 0, np.prototype.mapMode = tU.u.TrackBefore, np.prototype.startSide = np.prototype.endSide = -1, np.prototype.point = !0;
    const Np = tU.q.define(),
      dp = tU.q.define(),
      Ap = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => tU.E.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      op = tU.q.define();

    function Wp(UU) {
      return [xp(), op.of({
        ...Ap,
        ...UU
      })]
    }
    const Kp = tU.q.define({
      combine: UU => UU.some((UU => UU))
    });

    function xp(UU) {
      let uU = [Lp];
      return UU && !1 === UU.fixed && uU.push(Kp.of(!0)), uU
    }
    const Lp = wu.fromClass(class {
      constructor(UU) {
        this.view = UU, this.domAfter = null, this.prevViewport = UU.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = UU.state.facet(op).map((uU => new Cp(UU, uU))), this.fixed = !UU.state.facet(Kp);
        for (let uU of this.gutters) "after" == uU.config.side ? this.getDOMAfter().appendChild(uU.dom) : this.dom.appendChild(uU.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), UU.scrollDOM.insertBefore(this.dom, UU.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(UU) {
        if (this.updateGutters(UU)) {
          let uU = this.prevViewport,
            FU = UU.view.viewport,
            tU = Math.min(uU.to, FU.to) - Math.max(uU.from, FU.from);
          this.syncGutters(tU < .8 * (FU.to - FU.from))
        }
        if (UU.geometryChanged) {
          let UU = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = UU, this.domAfter && (this.domAfter.style.minHeight = UU)
        }
        this.view.state.facet(Kp) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = UU.view.viewport
      }
      syncGutters(UU) {
        let uU = this.dom.nextSibling;
        UU && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let FU = tU.E.iter(this.view.state.facet(Np), this.view.viewport.from),
          aU = [],
          gU = this.gutters.map((UU => new qp(UU, this.view.viewport, -this.view.documentPadding.top)));
        for (let tU of this.view.viewportLineBlocks)
          if (aU.length && (aU = []), Array.isArray(tU.type)) {
            let UU = !0;
            for (let uU of tU.type)
              if (uU.type == JU.Text && UU) {
                bp(FU, aU, uU.from);
                for (let UU of gU) UU.line(this.view, uU, aU);
                UU = !1
              } else if (uU.widget)
              for (let UU of gU) UU.widget(this.view, uU)
          } else if (tU.type == JU.Text) {
          bp(FU, aU, tU.from);
          for (let UU of gU) UU.line(this.view, tU, aU)
        } else if (tU.widget)
          for (let UU of gU) UU.widget(this.view, tU);
        for (let tU of gU) tU.finish();
        UU && (this.view.scrollDOM.insertBefore(this.dom, uU), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(UU) {
        let uU = UU.startState.facet(op),
          FU = UU.state.facet(op),
          aU = UU.docChanged || UU.heightChanged || UU.viewportChanged || !tU.E.eq(UU.startState.facet(Np), UU.state.facet(Np), UU.view.viewport.from, UU.view.viewport.to);
        if (uU == FU)
          for (let tU of this.gutters) tU.update(UU) && (aU = !0);
        else {
          aU = !0;
          let tU = [];
          for (let aU of FU) {
            let FU = uU.indexOf(aU);
            FU < 0 ? tU.push(new Cp(this.view, aU)) : (this.gutters[FU].update(UU), tU.push(this.gutters[FU]))
          }
          for (let UU of this.gutters) UU.dom.remove(), tU.indexOf(UU) < 0 && UU.destroy();
          for (let UU of tU) "after" == UU.config.side ? this.getDOMAfter().appendChild(UU.dom) : this.dom.appendChild(UU.dom);
          this.gutters = tU
        }
        return aU
      }
      destroy() {
        for (let UU of this.gutters) UU.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: UU => Ea.scrollMargins.of((uU => {
        let FU = uU.plugin(UU);
        if (!FU || 0 == FU.gutters.length || !FU.fixed) return null;
        let tU = FU.dom.offsetWidth * uU.scaleX,
          aU = FU.domAfter ? FU.domAfter.offsetWidth * uU.scaleX : 0;
        return uU.textDirection == du.LTR ? {
          left: tU,
          right: aU
        } : {
          right: tU,
          left: aU
        }
      }))
    });

    function ep(UU) {
      return Array.isArray(UU) ? UU : [UU]
    }

    function bp(UU, uU, FU) {
      for (; UU.value && UU.from <= FU;) UU.from == FU && uU.push(UU.value), UU.next()
    }
    class qp {
      constructor(UU, uU, FU) {
        this.gutter = UU, this.height = FU, this.i = 0, this.cursor = tU.E.iter(UU.markers, uU.from)
      }
      addElement(UU, uU, FU) {
        let {
          gutter: tU
        } = this, aU = (uU.top - this.height) / UU.scaleY, gU = uU.height / UU.scaleY;
        if (this.i == tU.elements.length) {
          let uU = new vp(UU, gU, aU, FU);
          tU.elements.push(uU), tU.dom.appendChild(uU.dom)
        } else tU.elements[this.i].update(UU, gU, aU, FU);
        this.height = uU.bottom, this.i++
      }
      line(UU, uU, FU) {
        let tU = [];
        bp(this.cursor, tU, uU.from), FU.length && (tU = tU.concat(FU));
        let aU = this.gutter.config.lineMarker(UU, uU, tU);
        aU && tU.unshift(aU);
        let gU = this.gutter;
        (0 != tU.length || gU.config.renderEmptyElements) && this.addElement(UU, uU, tU)
      }
      widget(UU, uU) {
        let FU = this.gutter.config.widgetMarker(UU, uU.widget, uU),
          tU = FU ? [FU] : null;
        for (let aU of UU.state.facet(dp)) {
          let FU = aU(UU, uU.widget, uU);
          FU && (tU || (tU = [])).push(FU)
        }
        tU && this.addElement(UU, uU, tU)
      }
      finish() {
        let UU = this.gutter;
        for (; UU.elements.length > this.i;) {
          let uU = UU.elements.pop();
          UU.dom.removeChild(uU.dom), uU.destroy()
        }
      }
    }
    class Cp {
      constructor(UU, uU) {
        this.view = UU, this.config = uU, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let FU in uU.domEventHandlers) this.dom.addEventListener(FU, (tU => {
          let aU, gU = tU.target;
          if (gU != this.dom && this.dom.contains(gU)) {
            for (; gU.parentNode != this.dom;) gU = gU.parentNode;
            let UU = gU.getBoundingClientRect();
            aU = (UU.top + UU.bottom) / 2
          } else aU = tU.clientY;
          let pU = UU.lineBlockAtHeight(aU - UU.documentTop);
          uU.domEventHandlers[FU](UU, pU, tU) && tU.preventDefault()
        }));
        this.markers = ep(uU.markers(UU)), uU.initialSpacer && (this.spacer = new vp(UU, 0, 0, [uU.initialSpacer(UU)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(UU) {
        let uU = this.markers;
        if (this.markers = ep(this.config.markers(UU.view)), this.spacer && this.config.updateSpacer) {
          let uU = this.config.updateSpacer(this.spacer.markers[0], UU);
          uU != this.spacer.markers[0] && this.spacer.update(UU.view, 0, 0, [uU])
        }
        let FU = UU.view.viewport;
        return !tU.E.eq(this.markers, uU, FU.from, FU.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(UU)
      }
      destroy() {
        for (let UU of this.elements) UU.destroy()
      }
    }
    class vp {
      constructor(UU, uU, FU, tU) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(UU, uU, FU, tU)
      }
      update(UU, uU, FU, tU) {
        this.height != uU && (this.height = uU, this.dom.style.height = uU + "px"), this.above != FU && (this.dom.style.marginTop = (this.above = FU) ? FU + "px" : ""),
          function(UU, uU) {
            if (UU.length != uU.length) return !1;
            for (let FU = 0; FU < UU.length; FU++)
              if (!UU[FU].compare(uU[FU])) return !1;
            return !0
          }(this.markers, tU) || this.setMarkers(UU, tU)
      }
      setMarkers(UU, uU) {
        let FU = "cm-gutterElement",
          tU = this.dom.firstChild;
        for (let aU = 0, gU = 0;;) {
          let pU = gU,
            nU = aU < uU.length ? uU[aU++] : null,
            NU = !1;
          if (nU) {
            let UU = nU.elementClass;
            UU && (FU += " " + UU);
            for (let uU = gU; uU < this.markers.length; uU++)
              if (this.markers[uU].compare(nU)) {
                pU = uU, NU = !0;
                break
              }
          } else pU = this.markers.length;
          for (; gU < pU;) {
            let UU = this.markers[gU++];
            if (UU.toDOM) {
              UU.destroy(tU);
              let uU = tU.nextSibling;
              tU.remove(), tU = uU
            }
          }
          if (!nU) break;
          nU.toDOM && (NU ? tU = tU.nextSibling : this.dom.insertBefore(nU.toDOM(UU), tU)), NU && gU++
        }
        this.dom.className = FU, this.markers = uU
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const ip = tU.q.define(),
      sp = tU.q.define(),
      Gp = tU.q.define({
        combine: UU => (0, tU.Y)(UU, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(UU, uU) {
            let FU = Object.assign({}, UU);
            for (let tU in uU) {
              let UU = FU[tU],
                aU = uU[tU];
              FU[tU] = UU ? (uU, FU, tU) => UU(uU, FU, tU) || aU(uU, FU, tU) : aU
            }
            return FU
          }
        })
      });
    class Pp extends np {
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

    function hp(UU, uU) {
      return UU.state.facet(Gp).formatNumber(uU, UU.state)
    }
    const Ep = op.compute([Gp], (UU => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: UU => UU.state.facet(ip),
      lineMarker: (UU, uU, FU) => FU.some((UU => UU.toDOM)) ? null : new Pp(hp(UU, UU.state.doc.lineAt(uU.from).number)),
      widgetMarker: (UU, uU, FU) => {
        for (let tU of UU.state.facet(sp)) {
          let aU = tU(UU, uU, FU);
          if (aU) return aU
        }
        return null
      },
      lineMarkerChange: UU => UU.startState.facet(Gp) != UU.state.facet(Gp),
      initialSpacer: UU => new Pp(hp(UU, cp(UU.state.doc.lines))),
      updateSpacer(UU, uU) {
        let FU = hp(uU.view, cp(uU.view.state.doc.lines));
        return FU == UU.number ? UU : new Pp(FU)
      },
      domEventHandlers: UU.facet(Gp).domEventHandlers,
      side: "before"
    })));

    function yp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Gp.of(UU), xp(), Ep]
    }

    function cp(UU) {
      let uU = 9;
      for (; uU < UU;) uU = 10 * uU + 9;
      return uU
    }
    const zp = new class extends np {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      Jp = Np.compute(["selection"], (UU => {
        let uU = [],
          FU = -1;
        for (let tU of UU.selection.Ie) {
          let aU = UU.doc.lineAt(tU.head).from;
          aU > FU && (FU = aU, uU.push(zp.range(aU)))
        }
        return tU.E.of(uU)
      }));

    function Sp() {
      return Jp
    }
  },
  56275: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU,
      f: () => KU,
      i: () => pU,
      j: () => AU,
      m: () => dU,
      p: () => ZU,
      r: () => QU,
      v: () => jU,
      z: () => xU
    });
    const tU = 1024;
    let aU = 0;
    class gU {
      constructor(UU, uU) {
        this.from = UU, this.to = uU
      }
    }
    class pU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = aU++, this.perNode = !!UU.perNode, this.deserialize = UU.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = UU.combine || null
      }
      add(UU) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof UU && (UU = dU.match(UU)), uU => {
          let FU = UU(uU);
          return void 0 === FU ? null : [this, FU]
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
    class nU {
      constructor(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = UU, this.overlay = uU, this.parser = FU, this.bracketed = tU
      }
      static get(UU) {
        return UU && UU.props && UU.props[pU.mounted.id]
      }
    }
    const NU = Object.create(null);
    class dU {
      constructor(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = UU, this.props = uU, this.id = FU, this.flags = tU
      }
      static define(UU) {
        let uU = UU.props && UU.props.length ? Object.create(null) : NU,
          FU = (UU.top ? 1 : 0) | (UU.skipped ? 2 : 0) | (UU.error ? 4 : 0) | (null == UU.name ? 8 : 0),
          tU = new dU(UU.name || "", uU, UU.id, FU);
        if (UU.props)
          for (let aU of UU.props)
            if (Array.isArray(aU) || (aU = aU(tU)), aU) {
              if (aU[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              uU[aU[0].id] = aU[1]
            } return tU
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
          let uU = this.prop(pU.group);
          return !!uU && uU.indexOf(UU) > -1
        }
        return this.id == UU
      }
      static match(UU) {
        let uU = Object.create(null);
        for (let FU in UU)
          for (let tU of FU.split(" ")) uU[tU] = UU[FU];
        return UU => {
          for (let FU = UU.prop(pU.group), tU = -1; tU < (FU ? FU.length : 0); tU++) {
            let aU = uU[tU < 0 ? UU.name : FU[tU]];
            if (aU) return aU
          }
        }
      }
    }
    dU.none = new dU("", Object.create(null), 0, 8);
    class AU {
      constructor(UU) {
        this.types = UU;
        for (let uU = 0; uU < UU.length; uU++)
          if (UU[uU].id != uU) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let UU = [];
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        for (let aU of this.types) {
          let uU = null;
          for (let UU of FU) {
            let FU = UU(aU);
            if (FU) {
              uU || (uU = Object.assign({}, aU.props));
              let UU = FU[1],
                tU = FU[0];
              tU.combine && tU.id in uU && (UU = tU.combine(uU[tU.id], UU)), uU[tU.id] = UU
            }
          }
          UU.push(uU ? new dU(aU.name, uU, aU.id, aU.flags) : aU)
        }
        return new AU(UU)
      }
    }
    const oU = new WeakMap,
      WU = new WeakMap;
    var KU;
    ! function(UU) {
      UU[UU.ExcludeBuffers = 1] = "ExcludeBuffers", UU[UU.IncludeAnonymous = 2] = "IncludeAnonymous", UU[UU.IgnoreMounts = 4] = "IgnoreMounts", UU[UU.IgnoreOverlays = 8] = "IgnoreOverlays", UU[UU.EnterBracketed = 16] = "EnterBracketed"
    }(KU || (KU = {}));
    class xU {
      constructor(UU, uU, FU, tU, aU) {
        if (this.type = UU, this.children = uU, this.positions = FU, this.length = tU, this.props = null, aU && aU.length) {
          this.props = Object.create(null);
          for (let [UU, uU] of aU) this.props["number" == typeof UU ? UU : UU.id] = uU
        }
      }
      toString() {
        let UU = nU.get(this);
        if (UU && !UU.overlay) return UU.tree.toString();
        let uU = "";
        for (let FU of this.children) {
          let UU = FU.toString();
          UU && (uU && (uU += ","), uU += UU)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (uU.length ? "(" + uU + ")" : "") : uU
      }
      cursor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new yU(this.topNode, UU)
      }
      cursorAt(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = oU.get(this) || this.topNode,
          tU = new yU(FU);
        return tU.moveTo(UU, uU), oU.set(this, tU._tree), tU
      }
      get topNode() {
        return new vU(this, 0, 0, null)
      }
      resolve(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = qU(oU.get(this) || this.topNode, UU, uU, !1);
        return oU.set(this, FU), FU
      }
      resolveInner(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = qU(WU.get(this) || this.topNode, UU, uU, !0);
        return WU.set(this, FU), FU
      }
      resolveStack(UU) {
        return function(UU, uU, FU) {
          let tU = UU.resolveInner(uU, FU),
            aU = null;
          for (let gU = tU instanceof vU ? tU : tU.context.parent; gU; gU = gU.parent)
            if (gU.index < 0) {
              let UU = gU.parent;
              (aU || (aU = [tU])).push(UU.resolve(uU, FU)), gU = UU
            } else {
              let UU = nU.get(gU.tree);
              if (UU && UU.overlay && UU.overlay[0].from <= uU && UU.overlay[UU.overlay.length - 1].to >= uU) {
                let pU = new vU(UU.tree, UU.overlay[0].from + gU.from, -1, gU);
                (aU || (aU = [tU])).push(qU(pU, uU, FU, !1))
              }
            } return aU ? hU(aU) : tU
        }(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(UU) {
        let {
          enter: uU,
          leave: FU,
          from: tU = 0,
          to: aU = this.length
        } = UU, gU = UU.mode || 0, pU = (gU & KU.IncludeAnonymous) > 0;
        for (let nU = this.cursor(gU | KU.IncludeAnonymous);;) {
          let UU = !1;
          if (nU.from <= aU && nU.to >= tU && (!pU && nU.type.isAnonymous || !1 !== uU(nU))) {
            if (nU.firstChild()) continue;
            UU = !0
          }
          for (; UU && FU && (pU || !nU.type.isAnonymous) && FU(nU), !nU.nextSibling();) {
            if (!nU.parent()) return;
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
          for (let uU in this.props) UU.push([+uU, this.props[uU]]);
        return UU
      }
      balance() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : SU(dU.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((UU, uU, FU) => new xU(this.type, UU, uU, FU, this.propValues)), UU.makeTree || ((UU, uU, FU) => new xU(dU.none, UU, uU, FU)))
      }
      static build(UU) {
        return function(UU) {
          var uU;
          let {
            buffer: FU,
            nodeSet: aU,
            maxBufferLength: gU = tU,
            reused: nU = [],
            minRepeatType: NU = aU.types.length
          } = UU, dU = Array.isArray(FU) ? new LU(FU, FU.length) : FU, AU = aU.types, oU = 0, WU = 0;

          function KU(UU, uU, FU, tU, pU, xU) {
            let {
              id: LU,
              start: GU,
              end: PU,
              size: hU
            } = dU, EU = WU, yU = oU;
            if (hU < 0) {
              if (dU.next(), -1 == hU) {
                let uU = nU[LU];
                return FU.push(uU), void tU.push(GU - UU)
              }
              if (-3 == hU) return void(oU = LU);
              if (-4 == hU) return void(WU = LU);
              throw new RangeError(`Unrecognized record size: ${hU}`)
            }
            let cU, zU, JU = AU[LU],
              ZU = GU - UU;
            if (PU - GU <= gU && (zU = iU(dU.pos - uU, pU))) {
              let uU = new Uint16Array(zU.size - zU.skip),
                FU = dU.pos - zU.size,
                tU = uU.length;
              for (; dU.pos > FU;) tU = sU(zU.start, uU, tU);
              cU = new eU(uU, PU - zU.start, aU), ZU = zU.start - UU
            } else {
              let UU = dU.pos - hU;
              dU.next();
              let uU = [],
                FU = [],
                tU = LU >= NU ? LU : -1,
                aU = 0,
                pU = PU;
              for (; dU.pos > UU;) tU >= 0 && dU.id == tU && dU.size >= 0 ? (dU.end <= pU - gU && (CU(uU, FU, GU, aU, dU.end, pU, tU, EU, yU), aU = uU.length, pU = dU.end), dU.next()) : xU > 2500 ? bU(GU, UU, uU, FU) : KU(GU, UU, uU, FU, tU, xU + 1);
              if (tU >= 0 && aU > 0 && aU < uU.length && CU(uU, FU, GU, aU, GU, pU, tU, EU, yU), uU.reverse(), FU.reverse(), tU > -1 && aU > 0) {
                let UU = qU(JU, yU);
                cU = SU(JU, uU, FU, 0, uU.length, 0, PU - GU, UU, UU)
              } else cU = vU(JU, uU, FU, PU - GU, EU - PU, yU)
            }
            FU.push(cU), tU.push(ZU)
          }

          function bU(UU, uU, FU, tU) {
            let pU = [],
              nU = 0,
              NU = -1;
            for (; dU.pos > uU;) {
              let {
                id: UU,
                start: uU,
                end: FU,
                size: tU
              } = dU;
              if (tU > 4) dU.next();
              else {
                if (NU > -1 && uU < NU) break;
                NU < 0 && (NU = FU - gU), pU.push(UU, uU, FU), nU++, dU.next()
              }
            }
            if (nU) {
              let uU = new Uint16Array(4 * nU),
                gU = pU[pU.length - 2];
              for (let UU = pU.length - 3, FU = 0; UU >= 0; UU -= 3) uU[FU++] = pU[UU], uU[FU++] = pU[UU + 1] - gU, uU[FU++] = pU[UU + 2] - gU, uU[FU++] = FU;
              FU.push(new eU(uU, pU[2] - gU, aU)), tU.push(gU - UU)
            }
          }

          function qU(UU, uU) {
            return (FU, tU, aU) => {
              let gU, nU, NU = 0,
                dU = FU.length - 1;
              if (dU >= 0 && (gU = FU[dU]) instanceof xU) {
                if (!dU && gU.type == UU && gU.length == aU) return gU;
                (nU = gU.prop(pU.lookAhead)) && (NU = tU[dU] + gU.length + nU)
              }
              return vU(UU, FU, tU, aU, NU, uU)
            }
          }

          function CU(UU, uU, FU, tU, gU, pU, nU, NU, dU) {
            let AU = [],
              oU = [];
            for (; UU.length > tU;) AU.push(UU.pop()), oU.push(uU.pop() + FU - gU);
            UU.push(vU(aU.types[nU], AU, oU, pU - gU, NU - pU, dU)), uU.push(gU - FU)
          }

          function vU(UU, uU, FU, tU, aU, gU, nU) {
            if (gU) {
              let UU = [pU.contextHash, gU];
              nU = nU ? [UU].concat(nU) : [UU]
            }
            if (aU > 25) {
              let UU = [pU.lookAhead, aU];
              nU = nU ? [UU].concat(nU) : [UU]
            }
            return new xU(UU, uU, FU, tU, nU)
          }

          function iU(UU, uU) {
            let FU = dU.fork(),
              tU = 0,
              aU = 0,
              pU = 0,
              nU = FU.end - gU,
              AU = {
                size: 0,
                start: 0,
                skip: 0
              };
            UU: for (let gU = FU.pos - UU; FU.pos > gU;) {
              let UU = FU.size;
              if (FU.id == uU && UU >= 0) {
                AU.size = tU, AU.start = aU, AU.skip = pU, pU += 4, tU += 4, FU.next();
                continue
              }
              let dU = FU.pos - UU;
              if (UU < 0 || dU < gU || FU.start < nU) break;
              let oU = FU.id >= NU ? 4 : 0,
                WU = FU.start;
              for (FU.next(); FU.pos > dU;) {
                if (FU.size < 0) {
                  if (-3 != FU.size && -4 != FU.size) break UU;
                  oU += 4
                } else FU.id >= NU && (oU += 4);
                FU.next()
              }
              aU = WU, tU += UU, pU += oU
            }
            return (uU < 0 || tU == UU) && (AU.size = tU, AU.start = aU, AU.skip = pU), AU.size > 4 ? AU : void 0
          }

          function sU(UU, uU, FU) {
            let {
              id: tU,
              start: aU,
              end: gU,
              size: pU
            } = dU;
            if (dU.next(), pU >= 0 && tU < NU) {
              let nU = FU;
              if (pU > 4) {
                let tU = dU.pos - (pU - 4);
                for (; dU.pos > tU;) FU = sU(UU, uU, FU)
              }
              uU[--FU] = nU, uU[--FU] = gU - UU, uU[--FU] = aU - UU, uU[--FU] = tU
            } else - 3 == pU ? oU = tU : -4 == pU && (WU = tU);
            return FU
          }
          let GU = [],
            PU = [];
          for (; dU.pos > 0;) KU(UU.start || 0, UU.bufferStart || 0, GU, PU, -1, 0);
          let hU = null !== (uU = UU.length) && void 0 !== uU ? uU : GU.length ? PU[0] + GU[0].length : 0;
          return new xU(AU[UU.topID], GU.reverse(), PU.reverse(), hU)
        }(UU)
      }
    }
    xU.empty = new xU(dU.none, [], [], 0);
    class LU {
      constructor(UU, uU) {
        this.buffer = UU, this.index = uU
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
        return new LU(this.buffer, this.index)
      }
    }
    class eU {
      constructor(UU, uU, FU) {
        this.buffer = UU, this.length = uU, this.set = FU
      }
      get type() {
        return dU.none
      }
      toString() {
        let UU = [];
        for (let uU = 0; uU < this.buffer.length;) UU.push(this.childString(uU)), uU = this.buffer[uU + 3];
        return UU.join(",")
      }
      childString(UU) {
        let uU = this.buffer[UU],
          FU = this.buffer[UU + 3],
          tU = this.set.types[uU],
          aU = tU.name;
        if (/\W/.test(aU) && !tU.isError && (aU = JSON.stringify(aU)), FU == (UU += 4)) return aU;
        let gU = [];
        for (; UU < FU;) gU.push(this.childString(UU)), UU = this.buffer[UU + 3];
        return aU + "(" + gU.join(",") + ")"
      }
      findChild(UU, uU, FU, tU, aU) {
        let {
          buffer: gU
        } = this, pU = -1;
        for (let nU = UU; nU != uU && !(bU(aU, tU, gU[nU + 1], gU[nU + 2]) && (pU = nU, FU > 0)); nU = gU[nU + 3]);
        return pU
      }
      slice(UU, uU, FU) {
        let tU = this.buffer,
          aU = new Uint16Array(uU - UU),
          gU = 0;
        for (let pU = UU, nU = 0; pU < uU;) {
          aU[nU++] = tU[pU++], aU[nU++] = tU[pU++] - FU;
          let uU = aU[nU++] = tU[pU++] - FU;
          aU[nU++] = tU[pU++] - UU, gU = Math.max(gU, uU)
        }
        return new eU(aU, gU, this.set)
      }
    }

    function bU(UU, uU, FU, tU) {
      switch (UU) {
        case -2:
          return FU < uU;
        case -1:
          return tU >= uU && FU < uU;
        case 0:
          return FU < uU && tU > uU;
        case 1:
          return FU <= uU && tU > uU;
        case 2:
          return tU > uU;
        case 4:
          return !0
      }
    }

    function qU(UU, uU, FU, tU) {
      for (var aU; UU.from == UU.to || (FU < 1 ? UU.from >= uU : UU.from > uU) || (FU > -1 ? UU.to <= uU : UU.to < uU);) {
        let uU = !tU && UU instanceof vU && UU.index < 0 ? null : UU.parent;
        if (!uU) return UU;
        UU = uU
      }
      let gU = tU ? 0 : KU.IgnoreOverlays;
      if (tU)
        for (let pU = UU, nU = pU.parent; nU; pU = nU, nU = pU.parent) pU instanceof vU && pU.index < 0 && (null === (aU = nU.enter(uU, FU, gU)) || void 0 === aU ? void 0 : aU.from) != pU.from && (UU = nU);
      for (;;) {
        let tU = UU.enter(uU, FU, gU);
        if (!tU) return UU;
        UU = tU
      }
    }
    class CU {
      cursor() {
        return new yU(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(UU) {
        let uU = iU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return uU.length ? uU[0] : null
      }
      getChildren(UU) {
        return iU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(UU) {
        return qU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(UU) {
        return qU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(UU) {
        return sU(this.parent, UU)
      }
      enterUnfinishedNodesBefore(UU) {
        let uU = this.childBefore(UU),
          FU = this;
        for (; uU;) {
          let UU = uU.lastChild;
          if (!UU || UU.to != uU.to) break;
          UU.type.isError && UU.from == UU.to ? (FU = uU, uU = UU.prevSibling) : uU = UU
        }
        return FU
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class vU extends CU {
      constructor(UU, uU, FU, tU) {
        super(), this._tree = UU, this.from = uU, this.index = FU, this._parent = tU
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
      nextChild(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let gU = this;;) {
          for (let {
              children: pU,
              positions: NU
            } = gU._tree, dU = uU > 0 ? pU.length : -1; UU != dU; UU += uU) {
            let dU, AU = pU[UU],
              oU = NU[UU] + gU.from;
            if (aU & KU.EnterBracketed && AU instanceof xU && (dU = nU.get(AU)) && !dU.overlay && dU.bracketed && FU >= oU && FU <= oU + AU.length || bU(tU, FU, oU, oU + AU.length))
              if (AU instanceof eU) {
                if (aU & KU.ExcludeBuffers) continue;
                let pU = AU.findChild(0, AU.buffer.length, uU, FU - oU, tU);
                if (pU > -1) return new PU(new GU(gU, AU, UU, oU), null, pU)
              } else if (aU & KU.IncludeAnonymous || !AU.type.isAnonymous || cU(AU)) {
              let pU;
              if (!(aU & KU.IgnoreMounts) && (pU = nU.get(AU)) && !pU.overlay) return new vU(pU.tree, oU, UU, gU);
              let NU = new vU(AU, oU, UU, gU);
              return aU & KU.IncludeAnonymous || !NU.type.isAnonymous ? NU : NU.nextChild(uU < 0 ? AU.children.length - 1 : 0, uU, FU, tU, aU)
            }
          }
          if (aU & KU.IncludeAnonymous || !gU.type.isAnonymous) return null;
          if (UU = gU.index >= 0 ? gU.index + uU : uU < 0 ? -1 : gU._parent._tree.children.length, gU = gU._parent, !gU) return null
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
      enter(UU, uU) {
        let FU, tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(tU & KU.IgnoreOverlays) && (FU = nU.get(this._tree)) && FU.overlay) {
          let aU = UU - this.from,
            gU = tU & KU.EnterBracketed && FU.bracketed;
          for (let {
              from: UU,
              to: tU
            }
            of FU.overlay)
            if ((uU > 0 || gU ? UU <= aU : UU < aU) && (uU < 0 || gU ? tU >= aU : tU > aU)) return new vU(FU.tree, FU.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, UU, uU, tU)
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

    function iU(UU, uU, FU, tU) {
      let aU = UU.cursor(),
        gU = [];
      if (!aU.firstChild()) return gU;
      if (null != FU)
        for (let pU = !1; !pU;)
          if (pU = aU.type.is(FU), !aU.nextSibling()) return gU;
      for (;;) {
        if (null != tU && aU.type.is(tU)) return gU;
        if (aU.type.is(uU) && gU.push(aU.node), !aU.nextSibling()) return null == tU ? gU : []
      }
    }

    function sU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uU.length - 1;
      for (let tU = UU; FU >= 0; tU = tU.parent) {
        if (!tU) return !1;
        if (!tU.type.isAnonymous) {
          if (uU[FU] && uU[FU] != tU.name) return !1;
          FU--
        }
      }
      return !0
    }
    class GU {
      constructor(UU, uU, FU, tU) {
        this.parent = UU, this.buffer = uU, this.index = FU, this.start = tU
      }
    }
    class PU extends CU {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(UU, uU, FU) {
        super(), this.context = UU, this._parent = uU, this.index = FU, this.type = UU.buffer.set.types[UU.buffer.buffer[FU]]
      }
      child(UU, uU, FU) {
        let {
          buffer: tU
        } = this.context, aU = tU.findChild(this.index + 4, tU.buffer[this.index + 3], UU, uU - this.context.start, FU);
        return aU < 0 ? null : new PU(this.context, this, aU)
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
      enter(UU, uU) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & KU.ExcludeBuffers) return null;
        let {
          buffer: FU
        } = this.context, tU = FU.findChild(this.index + 4, FU.buffer[this.index + 3], uU > 0 ? 1 : -1, UU - this.context.start, uU);
        return tU < 0 ? null : new PU(this.context, this, tU)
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
        } = this.context, uU = UU.buffer[this.index + 3];
        return uU < (this._parent ? UU.buffer[this._parent.index + 3] : UU.buffer.length) ? new PU(this.context, this._parent, uU) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: UU
        } = this.context, uU = this._parent ? this._parent.index + 4 : 0;
        return this.index == uU ? this.externalSibling(-1) : new PU(this.context, this._parent, UU.findChild(uU, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let UU = [],
          uU = [],
          {
            buffer: FU
          } = this.context,
          tU = this.index + 4,
          aU = FU.buffer[this.index + 3];
        if (aU > tU) {
          let gU = FU.buffer[this.index + 1];
          UU.push(FU.slice(tU, aU, gU)), uU.push(0)
        }
        return new xU(this.type, UU, uU, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function hU(UU) {
      if (!UU.length) return null;
      let uU = 0,
        FU = UU[0];
      for (let gU = 1; gU < UU.length; gU++) {
        let tU = UU[gU];
        (tU.from > FU.from || tU.to < FU.to) && (FU = tU, uU = gU)
      }
      let tU = FU instanceof vU && FU.index < 0 ? null : FU.parent,
        aU = UU.slice();
      return tU ? aU[uU] = tU : aU.splice(uU, 1), new EU(aU, FU)
    }
    class EU {
      constructor(UU, uU) {
        this.heads = UU, this.node = uU
      }
      get next() {
        return hU(this.heads)
      }
    }
    class yU {
      get name() {
        return this.type.name
      }
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = uU & ~KU.EnterBracketed, UU instanceof vU) this.yieldNode(UU);
        else {
          this._tree = UU.context.parent, this.buffer = UU.context;
          for (let uU = UU._parent; uU; uU = uU._parent) this.stack.unshift(uU.index);
          this.bufferNode = UU, this.yieldBuf(UU.index)
        }
      }
      yieldNode(UU) {
        return !!UU && (this._tree = UU, this.type = UU.type, this.from = UU.from, this.to = UU.to, !0)
      }
      yieldBuf(UU, uU) {
        this.index = UU;
        let {
          start: FU,
          buffer: tU
        } = this.buffer;
        return this.type = uU || tU.set.types[tU.buffer[UU]], this.from = FU + tU.buffer[UU + 1], this.to = FU + tU.buffer[UU + 2], !0
      }
      yield(UU) {
        return !!UU && (UU instanceof vU ? (this.buffer = null, this.yieldNode(UU)) : (this.buffer = UU.context, this.yieldBuf(UU.index, UU.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(UU, uU, FU) {
        if (!this.buffer) return this.yield(this._tree.nextChild(UU < 0 ? this._tree._tree.children.length - 1 : 0, UU, uU, FU, this.mode));
        let {
          buffer: tU
        } = this.buffer, aU = tU.findChild(this.index + 4, tU.buffer[this.index + 3], UU, uU - this.buffer.start, FU);
        return !(aU < 0) && (this.stack.push(this.index), this.yieldBuf(aU))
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
      enter(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(FU & KU.ExcludeBuffers) && this.enterChild(1, UU, uU) : this.yield(this._tree.enter(UU, uU, FU))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & KU.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let UU = this.mode & KU.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(UU)
      }
      sibling(UU) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + UU, UU, 0, 4, this.mode));
        let {
          buffer: uU
        } = this.buffer, FU = this.stack.length - 1;
        if (UU < 0) {
          let UU = FU < 0 ? 0 : this.stack[FU] + 4;
          if (this.index != UU) return this.yieldBuf(uU.findChild(UU, this.index, -1, 0, 4))
        } else {
          let UU = uU.buffer[this.index + 3];
          if (UU < (FU < 0 ? uU.buffer.length : uU.buffer[this.stack[FU] + 3])) return this.yieldBuf(UU)
        }
        return FU < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + UU, UU, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(UU) {
        let uU, FU, {
          buffer: tU
        } = this;
        if (tU) {
          if (UU > 0) {
            if (this.index < tU.buffer.buffer.length) return !1
          } else
            for (let UU = 0; UU < this.index; UU++)
              if (tU.buffer.buffer[UU + 3] < this.index) return !1;
          ({
            index: uU,
            parent: FU
          } = tU)
        } else({
          index: uU,
          _parent: FU
        } = this._tree);
        for (; FU;
          ({
            index: uU,
            _parent: FU
          } = FU))
          if (uU > -1)
            for (let tU = uU + UU, aU = UU < 0 ? -1 : FU._tree.children.length; tU != aU; tU += UU) {
              let UU = FU._tree.children[tU];
              if (this.mode & KU.IncludeAnonymous || UU instanceof eU || !UU.type.isAnonymous || cU(UU)) return !1
            }
        return !0
      }
      move(UU, uU) {
        if (uU && this.enterChild(UU, 0, 4)) return !0;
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
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (uU < 1 ? this.from >= UU : this.from > UU) || (uU > -1 ? this.to <= UU : this.to < UU)) && this.parent(););
        for (; this.enterChild(1, UU, uU););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let UU = this.bufferNode,
          uU = null,
          FU = 0;
        if (UU && UU.context == this.buffer) UU: for (let tU = this.index, aU = this.stack.length; aU >= 0;) {
          for (let gU = UU; gU; gU = gU._parent)
            if (gU.index == tU) {
              if (tU == this.index) return gU;
              uU = gU, FU = aU + 1;
              break UU
            } tU = this.stack[--aU]
        }
        for (let tU = FU; tU < this.stack.length; tU++) uU = new PU(this.buffer, uU, this.stack[tU]);
        return this.bufferNode = new PU(this.buffer, uU, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(UU, uU) {
        for (let FU = 0;;) {
          let tU = !1;
          if (this.type.isAnonymous || !1 !== UU(this)) {
            if (this.firstChild()) {
              FU++;
              continue
            }
            this.type.isAnonymous || (tU = !0)
          }
          for (;;) {
            if (tU && uU && uU(this), tU = this.type.isAnonymous, !FU) return;
            if (this.nextSibling()) break;
            this.parent(), FU--, tU = !0
          }
        }
      }
      matchContext(UU) {
        if (!this.buffer) return sU(this.node.parent, UU);
        let {
          buffer: uU
        } = this.buffer, {
          types: FU
        } = uU.set;
        for (let tU = UU.length - 1, aU = this.stack.length - 1; tU >= 0; aU--) {
          if (aU < 0) return sU(this._tree, UU, tU);
          let gU = FU[uU.buffer[this.stack[aU]]];
          if (!gU.isAnonymous) {
            if (UU[tU] && UU[tU] != gU.name) return !1;
            tU--
          }
        }
        return !0
      }
    }

    function cU(UU) {
      return UU.children.some((UU => UU instanceof eU || !UU.type.isAnonymous || cU(UU)))
    }
    const zU = new WeakMap;

    function JU(UU, uU) {
      if (!UU.isAnonymous || uU instanceof eU || uU.type != UU) return 1;
      let FU = zU.get(uU);
      if (null == FU) {
        FU = 1;
        for (let tU of uU.children) {
          if (tU.type != UU || !(tU instanceof xU)) {
            FU = 1;
            break
          }
          FU += JU(UU, tU)
        }
        zU.set(uU, FU)
      }
      return FU
    }

    function SU(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
      let dU = 0;
      for (let KU = tU; KU < aU; KU++) dU += JU(UU, uU[KU]);
      let AU = Math.ceil(1.5 * dU / 8),
        oU = [],
        WU = [];
      return function uU(FU, tU, aU, pU, nU) {
        for (let dU = aU; dU < pU;) {
          let aU = dU,
            KU = tU[dU],
            xU = JU(UU, FU[dU]);
          for (dU++; dU < pU; dU++) {
            let uU = JU(UU, FU[dU]);
            if (xU + uU >= AU) break;
            xU += uU
          }
          if (dU == aU + 1) {
            if (xU > AU) {
              let UU = FU[aU];
              uU(UU.children, UU.positions, 0, UU.children.length, tU[aU] + nU);
              continue
            }
            oU.push(FU[aU])
          } else {
            let uU = tU[dU - 1] + FU[dU - 1].length - KU;
            oU.push(SU(UU, FU, tU, aU, dU, KU, uU, null, NU))
          }
          WU.push(KU + nU - gU)
        }
      }(uU, FU, tU, aU, 0), (nU || NU)(oU, WU, pU)
    }
    class ZU {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(UU, uU, FU) {
        let tU = this.map.get(UU);
        tU || this.map.set(UU, tU = new Map), tU.set(uU, FU)
      }
      getBuffer(UU, uU) {
        let FU = this.map.get(UU);
        return FU && FU.get(uU)
      }
      set(UU, uU) {
        UU instanceof PU ? this.setBuffer(UU.context.buffer, UU.index, uU) : UU instanceof vU && this.map.set(UU.tree, uU)
      }
      get(UU) {
        return UU instanceof PU ? this.getBuffer(UU.context.buffer, UU.index) : UU instanceof vU ? this.map.get(UU.tree) : void 0
      }
      cursorSet(UU, uU) {
        UU.buffer ? this.setBuffer(UU.buffer.buffer, UU.index, uU) : this.map.set(UU.tree, uU)
      }
      cursorGet(UU) {
        return UU.buffer ? this.getBuffer(UU.buffer.buffer, UU.index) : this.map.get(UU.tree)
      }
    }
    class jU {
      constructor(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = UU, this.to = uU, this.tree = FU, this.offset = tU, this.open = (aU ? 1 : 0) | (gU ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = [new jU(0, UU.length, UU, 0, !1, FU)];
        for (let aU of uU) aU.to > UU.length && tU.push(aU);
        return tU
      }
      static applyChanges(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!uU.length) return UU;
        let tU = [],
          aU = 1,
          gU = UU.length ? UU[0] : null;
        for (let pU = 0, nU = 0, NU = 0;; pU++) {
          let dU = pU < uU.length ? uU[pU] : null,
            AU = dU ? dU.fromA : 1e9;
          if (AU - nU >= FU)
            for (; gU && gU.from < AU;) {
              let uU = gU;
              if (nU >= uU.from || AU <= uU.to || NU) {
                let UU = Math.max(uU.from, nU) - NU,
                  FU = Math.min(uU.to, AU) - NU;
                uU = UU >= FU ? null : new jU(UU, FU, uU.tree, uU.offset + NU, pU > 0, !!dU)
              }
              if (uU && tU.push(uU), gU.to > AU) break;
              gU = aU < UU.length ? UU[aU++] : null
            }
          if (!dU) break;
          nU = dU.toA, NU = dU.toA - dU.toB
        }
        return tU
      }
    }
    class QU {
      startParse(UU, uU, FU) {
        return "string" == typeof UU && (UU = new rU(UU)), FU = FU ? FU.length ? FU.map((UU => new gU(UU.from, UU.to))) : [new gU(0, 0)] : [new gU(0, UU.length)], this.createParse(UU, uU || [], FU)
      }
      parse(UU, uU, FU) {
        let tU = this.startParse(UU, uU, FU);
        for (;;) {
          let UU = tU.advance();
          if (UU) return UU
        }
      }
    }
    class rU {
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
      read(UU, uU) {
        return this.string.slice(UU, uU)
      }
    }
    new pU({
      perNode: !0
    })
  },
  56284: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => WU,
      e: () => NU,
      h: () => oU,
      i: () => zU
    });
    var tU = FU(56275);
    let aU = 0;
    class gU {
      constructor(UU, uU, FU, tU) {
        this.name = UU, this.set = uU, this.base = FU, this.modified = tU, this.id = aU++
      }
      toString() {
        let {
          name: UU
        } = this;
        for (let uU of this.modified) uU.name && (UU = `${uU.name}(${UU})`);
        return UU
      }
      static define(UU, uU) {
        let FU = "string" == typeof UU ? UU : "?";
        if (UU instanceof gU && (uU = UU), null === uU || void 0 === uU ? void 0 : uU.base) throw new Error("Can not derive from a modified tag");
        let tU = new gU(FU, [], null, []);
        if (tU.set.push(tU), uU)
          for (let aU of uU.set) tU.set.push(aU);
        return tU
      }
      static defineModifier(UU) {
        let uU = new nU(UU);
        return UU => UU.modified.indexOf(uU) > -1 ? UU : nU.get(UU.base || UU, UU.modified.concat(uU).sort(((UU, uU) => UU.id - uU.id)))
      }
    }
    let pU = 0;
    class nU {
      constructor(UU) {
        this.name = UU, this.instances = [], this.id = pU++
      }
      static get(UU, uU) {
        if (!uU.length) return UU;
        let FU = uU[0].instances.find((FU => {
          return FU.base == UU && (tU = uU, aU = FU.modified, tU.length == aU.length && tU.every(((UU, uU) => UU == aU[uU])));
          var tU, aU
        }));
        if (FU) return FU;
        let tU = [],
          aU = new gU(UU.name, tU, UU, uU);
        for (let gU of uU) gU.instances.push(aU);
        let pU = function(UU) {
          let uU = [
            []
          ];
          for (let FU = 0; FU < UU.length; FU++)
            for (let tU = 0, aU = uU.length; tU < aU; tU++) uU.push(uU[tU].concat(UU[FU]));
          return uU.sort(((UU, uU) => uU.length - UU.length))
        }(uU);
        for (let gU of UU.set)
          if (!gU.modified.length)
            for (let UU of pU) tU.push(nU.get(gU, UU));
        return aU
      }
    }

    function NU(UU) {
      let uU = Object.create(null);
      for (let FU in UU) {
        let tU = UU[FU];
        Array.isArray(tU) || (tU = [tU]);
        for (let UU of FU.split(" "))
          if (UU) {
            let FU = [],
              aU = 2,
              gU = UU;
            for (let uU = 0;;) {
              if ("..." == gU && uU > 0 && uU + 3 == UU.length) {
                aU = 1;
                break
              }
              let tU = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(gU);
              if (!tU) throw new RangeError("Invalid path: " + UU);
              if (FU.push("*" == tU[0] ? "" : '"' == tU[0][0] ? JSON.parse(tU[0]) : tU[0]), uU += tU[0].length, uU == UU.length) break;
              let pU = UU[uU++];
              if (uU == UU.length && "!" == pU) {
                aU = 0;
                break
              }
              if ("/" != pU) throw new RangeError("Invalid path: " + UU);
              gU = UU.slice(uU)
            }
            let pU = FU.length - 1,
              nU = FU[pU];
            if (!nU) throw new RangeError("Invalid path: " + UU);
            let NU = new AU(tU, aU, pU > 0 ? FU.slice(0, pU) : null);
            uU[nU] = NU.sort(uU[nU])
          }
      }
      return dU.add(uU)
    }
    const dU = new tU.i({
      combine(UU, uU) {
        let FU, tU, aU;
        for (; UU || uU;) {
          if (!UU || uU && UU.depth >= uU.depth ? (aU = uU, uU = uU.next) : (aU = UU, UU = UU.next), FU && FU.mode == aU.mode && !aU.context && !FU.context) continue;
          let gU = new AU(aU.tags, aU.mode, aU.context);
          FU ? FU.next = gU : tU = gU, FU = gU
        }
        return tU
      }
    });
    class AU {
      constructor(UU, uU, FU, tU) {
        this.tags = UU, this.mode = uU, this.context = FU, this.next = tU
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

    function oU(UU, uU) {
      let FU = Object.create(null);
      for (let gU of UU)
        if (Array.isArray(gU.tag))
          for (let UU of gU.tag) FU[UU.id] = gU.class;
        else FU[gU.tag.id] = gU.class;
      let {
        scope: tU,
        all: aU = null
      } = uU || {};
      return {
        style: UU => {
          let uU = aU;
          for (let tU of UU)
            for (let UU of tU.set) {
              let tU = FU[UU.id];
              if (tU) {
                uU = uU ? uU + " " + tU : tU;
                break
              }
            }
          return uU
        },
        scope: tU
      }
    }

    function WU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : UU.length,
        gU = new KU(tU, Array.isArray(uU) ? uU : [uU], FU);
      gU.highlightRange(UU.cursor(), tU, aU, "", gU.highlighters), gU.flush(aU)
    }
    AU.empty = new AU([], 2, null);
    class KU {
      constructor(UU, uU, FU) {
        this.at = UU, this.highlighters = uU, this.span = FU, this.class = ""
      }
      startSpan(UU, uU) {
        uU != this.class && (this.flush(UU), UU > this.at && (this.at = UU), this.class = uU)
      }
      flush(UU) {
        UU > this.at && this.class && this.span(this.at, UU, this.class)
      }
      highlightRange(UU, uU, FU, aU, gU) {
        let {
          type: pU,
          from: nU,
          to: NU
        } = UU;
        if (nU >= FU || NU <= uU) return;
        pU.isTop && (gU = this.highlighters.filter((UU => !UU.scope || UU.scope(pU))));
        let oU = aU,
          WU = function(UU) {
            let uU = UU.type.prop(dU);
            for (; uU && uU.context && !UU.matchContext(uU.context);) uU = uU.next;
            return uU || null
          }(UU) || AU.empty,
          KU = function(UU, uU) {
            let FU = null;
            for (let tU of UU) {
              let UU = tU.style(uU);
              UU && (FU = FU ? FU + " " + UU : UU)
            }
            return FU
          }(gU, WU.tags);
        if (KU && (oU && (oU += " "), oU += KU, 1 == WU.mode && (aU += (aU ? " " : "") + KU)), this.startSpan(Math.max(uU, nU), oU), WU.opaque) return;
        let xU = UU.tree && UU.tree.prop(tU.i.mounted);
        if (xU && xU.overlay) {
          let tU = UU.node.enter(xU.overlay[0].from + nU, 1),
            pU = this.highlighters.filter((UU => !UU.scope || UU.scope(xU.tree.type))),
            dU = UU.firstChild();
          for (let AU = 0, WU = nU;; AU++) {
            let KU = AU < xU.overlay.length ? xU.overlay[AU] : null,
              LU = KU ? KU.from + nU : NU,
              eU = Math.max(uU, WU),
              bU = Math.min(FU, LU);
            if (eU < bU && dU)
              for (; UU.from < bU && (this.highlightRange(UU, eU, bU, aU, gU), this.startSpan(Math.min(bU, UU.to), oU), !(UU.to >= LU) && UU.nextSibling()););
            if (!KU || LU > FU) break;
            WU = KU.to + nU, WU > uU && (this.highlightRange(tU.cursor(), Math.max(uU, KU.from + nU), Math.min(FU, WU), "", pU), this.startSpan(Math.min(FU, WU), oU))
          }
          dU && UU.parent()
        } else if (UU.firstChild()) {
          xU && (aU = "");
          do {
            if (!(UU.to <= uU)) {
              if (UU.from >= FU) break;
              this.highlightRange(UU, uU, FU, aU, gU), this.startSpan(Math.min(FU, UU.to), oU)
            }
          } while (UU.nextSibling());
          UU.parent()
        }
      }
    }
    const xU = gU.define,
      LU = xU(),
      eU = xU(),
      bU = xU(eU),
      qU = xU(eU),
      CU = xU(),
      vU = xU(CU),
      iU = xU(CU),
      sU = xU(),
      GU = xU(sU),
      PU = xU(),
      hU = xU(),
      EU = xU(),
      yU = xU(EU),
      cU = xU(),
      zU = {
        comment: LU,
        lineComment: xU(LU),
        blockComment: xU(LU),
        docComment: xU(LU),
        name: eU,
        variableName: xU(eU),
        typeName: bU,
        tagName: xU(bU),
        propertyName: qU,
        attributeName: xU(qU),
        className: xU(eU),
        labelName: xU(eU),
        namespace: xU(eU),
        macroName: xU(eU),
        literal: CU,
        string: vU,
        docString: xU(vU),
        character: xU(vU),
        attributeValue: xU(vU),
        number: iU,
        integer: xU(iU),
        float: xU(iU),
        bool: xU(CU),
        regexp: xU(CU),
        escape: xU(CU),
        color: xU(CU),
        url: xU(CU),
        keyword: PU,
        self: xU(PU),
        null: xU(PU),
        atom: xU(PU),
        unit: xU(PU),
        modifier: xU(PU),
        operatorKeyword: xU(PU),
        controlKeyword: xU(PU),
        definitionKeyword: xU(PU),
        moduleKeyword: xU(PU),
        operator: hU,
        derefOperator: xU(hU),
        arithmeticOperator: xU(hU),
        logicOperator: xU(hU),
        bitwiseOperator: xU(hU),
        compareOperator: xU(hU),
        updateOperator: xU(hU),
        definitionOperator: xU(hU),
        typeOperator: xU(hU),
        controlOperator: xU(hU),
        punctuation: EU,
        separator: xU(EU),
        bracket: yU,
        angleBracket: xU(yU),
        squareBracket: xU(yU),
        paren: xU(yU),
        brace: xU(yU),
        content: sU,
        heading: GU,
        heading1: xU(GU),
        heading2: xU(GU),
        heading3: xU(GU),
        heading4: xU(GU),
        heading5: xU(GU),
        heading6: xU(GU),
        contentSeparator: xU(sU),
        list: xU(sU),
        quote: xU(sU),
        emphasis: xU(sU),
        strong: xU(sU),
        link: xU(sU),
        monospace: xU(sU),
        strikethrough: xU(sU),
        inserted: xU(),
        deleted: xU(),
        changed: xU(),
        invalid: xU(),
        meta: cU,
        documentMeta: xU(cU),
        annotation: xU(cU),
        processingInstruction: xU(cU),
        definition: gU.defineModifier("definition"),
        constant: gU.defineModifier("constant"),
        function: gU.defineModifier("function"),
        standard: gU.defineModifier("standard"),
        local: gU.defineModifier("local"),
        special: gU.defineModifier("special")
      };
    for (let JU in zU) {
      let UU = zU[JU];
      UU instanceof gU && (UU.name = JU)
    }
    oU([{
      tag: zU.link,
      class: "tok-link"
    }, {
      tag: zU.heading,
      class: "tok-heading"
    }, {
      tag: zU.emphasis,
      class: "tok-emphasis"
    }, {
      tag: zU.strong,
      class: "tok-strong"
    }, {
      tag: zU.keyword,
      class: "tok-keyword"
    }, {
      tag: zU.atom,
      class: "tok-atom"
    }, {
      tag: zU.bool,
      class: "tok-bool"
    }, {
      tag: zU.url,
      class: "tok-url"
    }, {
      tag: zU.labelName,
      class: "tok-labelName"
    }, {
      tag: zU.inserted,
      class: "tok-inserted"
    }, {
      tag: zU.deleted,
      class: "tok-deleted"
    }, {
      tag: zU.literal,
      class: "tok-literal"
    }, {
      tag: zU.string,
      class: "tok-string"
    }, {
      tag: zU.number,
      class: "tok-number"
    }, {
      tag: [zU.regexp, zU.escape, zU.special(zU.string)],
      class: "tok-string2"
    }, {
      tag: zU.variableName,
      class: "tok-variableName"
    }, {
      tag: zU.local(zU.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: zU.definition(zU.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: zU.special(zU.variableName),
      class: "tok-variableName2"
    }, {
      tag: zU.definition(zU.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: zU.typeName,
      class: "tok-typeName"
    }, {
      tag: zU.namespace,
      class: "tok-namespace"
    }, {
      tag: zU.className,
      class: "tok-className"
    }, {
      tag: zU.macroName,
      class: "tok-macroName"
    }, {
      tag: zU.propertyName,
      class: "tok-propertyName"
    }, {
      tag: zU.operator,
      class: "tok-operator"
    }, {
      tag: zU.comment,
      class: "tok-comment"
    }, {
      tag: zU.meta,
      class: "tok-meta"
    }, {
      tag: zU.invalid,
      class: "tok-invalid"
    }, {
      tag: zU.punctuation,
      class: "tok-punctuation"
    }])
  },
  56295: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU.g,
      i: () => pU.x,
      m: () => pU.J,
      p: () => pU.M,
      q: () => nU.l,
      s: () => GF,
      v: () => nU.K,
      y: () => nU.fb
    });
    var tU = FU(1702),
      aU = FU(1697),
      gU = FU(55),
      pU = FU(56245),
      nU = FU(56250),
      NU = FU(56272),
      dU = FU(56275);

    function AU(UU, uU) {
      return FU => {
        let {
          state: tU,
          dispatch: aU
        } = FU;
        if (tU.readOnly) return !1;
        let gU = UU(uU, tU);
        return !!gU && (aU(tU.update(gU)), !0)
      }
    }
    const oU = AU(bU, 0),
      WU = AU(eU, 0),
      KU = AU(((UU, uU) => eU(UU, uU, function(UU) {
        let uU = [];
        for (let FU of UU.selection.Ie) {
          let tU = UU.doc.lineAt(FU.from),
            aU = FU.to <= tU.to ? tU : UU.doc.lineAt(FU.to);
          aU.from > tU.from && aU.from == FU.to && (aU = FU.to == tU.to + 1 ? tU : UU.doc.lineAt(FU.to - 1));
          let gU = uU.length - 1;
          gU >= 0 && uU[gU].to > tU.from ? uU[gU].to = aU.to : uU.push({
            from: tU.from + /^\s*/.exec(tU.text)[0].length,
            to: aU.to
          })
        }
        return uU
      }(uU))), 0);

    function xU(UU, uU) {
      let FU = UU.languageDataAt("commentTokens", uU, 1);
      return FU.length ? FU[0] : {}
    }
    const LU = 50;

    function eU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uU.selection.Ie,
        tU = FU.map((UU => xU(uU, UU.from).block));
      if (!tU.every((UU => UU))) return null;
      let aU = FU.map(((UU, FU) => function(UU, uU, FU, tU) {
        let aU, gU, {
            open: pU,
            close: nU
          } = uU,
          NU = UU.sliceDoc(FU - LU, FU),
          dU = UU.sliceDoc(tU, tU + LU),
          AU = /\s*$/.exec(NU)[0].length,
          oU = /^\s*/.exec(dU)[0].length,
          WU = NU.length - AU;
        if (NU.slice(WU - pU.length, WU) == pU && dU.slice(oU, oU + nU.length) == nU) return {
          open: {
            pos: FU - AU,
            margin: AU && 1
          },
          close: {
            pos: tU + oU,
            margin: oU && 1
          }
        };
        tU - FU <= 2 * LU ? aU = gU = UU.sliceDoc(FU, tU) : (aU = UU.sliceDoc(FU, FU + LU), gU = UU.sliceDoc(tU - LU, tU));
        let KU = /^\s*/.exec(aU)[0].length,
          xU = /\s*$/.exec(gU)[0].length,
          eU = gU.length - xU - nU.length;
        return aU.slice(KU, KU + pU.length) == pU && gU.slice(eU, eU + nU.length) == nU ? {
          open: {
            pos: FU + KU + pU.length,
            margin: /\s/.test(aU.charAt(KU + pU.length)) ? 1 : 0
          },
          close: {
            pos: tU - xU - nU.length,
            margin: /\s/.test(gU.charAt(eU - 1)) ? 1 : 0
          }
        } : null
      }(uU, tU[FU], UU.from, UU.to)));
      if (2 != UU && !aU.every((UU => UU))) return {
        changes: uU.changes(FU.map(((UU, uU) => aU[uU] ? [] : [{
          from: UU.from,
          insert: tU[uU].open + " "
        }, {
          from: UU.to,
          insert: " " + tU[uU].close
        }])))
      };
      if (1 != UU && aU.some((UU => UU))) {
        let UU = [];
        for (let uU, FU = 0; FU < aU.length; FU++)
          if (uU = aU[FU]) {
            let aU = tU[FU],
              {
                open: gU,
                close: pU
              } = uU;
            UU.push({
              from: gU.pos - aU.open.length,
              to: gU.pos + gU.margin
            }, {
              from: pU.pos - pU.margin,
              to: pU.pos + aU.close.length
            })
          } return {
          changes: UU
        }
      }
      return null
    }

    function bU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uU.selection.Ie,
        tU = [],
        aU = -1;
      UU: for (let {
          from: gU,
          to: pU
        }
        of FU) {
        let UU, FU = tU.length,
          nU = 1e9;
        for (let NU = gU; NU <= pU;) {
          let FU = uU.doc.lineAt(NU);
          if (void 0 == UU && (UU = xU(uU, FU.from).line, !UU)) continue UU;
          if (FU.from > aU && (gU == pU || pU > FU.from)) {
            aU = FU.from;
            let uU = /^\s*/.exec(FU.text)[0].length,
              gU = uU == FU.length,
              pU = FU.text.slice(uU, uU + UU.length) == UU ? uU : -1;
            uU < FU.text.length && uU < nU && (nU = uU), tU.push({
              line: FU,
              comment: pU,
              token: UU,
              indent: uU,
              empty: gU,
              single: !1
            })
          }
          NU = FU.to + 1
        }
        if (nU < 1e9)
          for (let uU = FU; uU < tU.length; uU++) tU[uU].indent < tU[uU].line.text.length && (tU[uU].indent = nU);
        tU.length == FU + 1 && (tU[FU].single = !0)
      }
      if (2 != UU && tU.some((UU => UU.comment < 0 && (!UU.empty || UU.single)))) {
        let UU = [];
        for (let {
            line: uU,
            token: aU,
            indent: gU,
            empty: pU,
            single: nU
          }
          of tU) !nU && pU || UU.push({
          from: uU.from + gU,
          insert: aU + " "
        });
        let FU = uU.changes(UU);
        return {
          changes: FU,
          selection: uU.selection.map(FU, 1)
        }
      }
      if (1 != UU && tU.some((UU => UU.comment >= 0))) {
        let UU = [];
        for (let {
            line: uU,
            comment: FU,
            token: aU
          }
          of tU)
          if (FU >= 0) {
            let tU = uU.from + FU,
              gU = tU + aU.length;
            " " == uU.text[gU - uU.from] && gU++, UU.push({
              from: tU,
              to: gU
            })
          } return {
          changes: UU
        }
      }
      return null
    }
    const qU = pU.d.define(),
      CU = pU.d.define(),
      vU = pU.q.define(),
      iU = pU.q.define({
        combine: UU => (0, pU.Y)(UU, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (UU, uU) => uU
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (UU, uU) => (FU, tU) => UU(FU, tU) || uU(FU, tU)
        })
      }),
      sU = pU.M.define({
        create: () => BU.empty,
        update(UU, uU) {
          let FU = uU.state.facet(iU),
            tU = uU.annotation(qU);
          if (tU) {
            let aU = cU.fromTransaction(uU, tU.selection),
              gU = tU.side,
              pU = 0 == gU ? UU.undone : UU.done;
            return pU = aU ? zU(pU, pU.length, FU.minDepth, aU) : jU(pU, uU.startState.selection), new BU(0 == gU ? tU.rest : pU, 0 == gU ? pU : tU.rest)
          }
          let aU = uU.annotation(CU);
          if ("full" != aU && "before" != aU || (UU = UU.isolate()), !1 === uU.annotation(pU.T.addToHistory)) return uU.changes.empty ? UU : UU.addMapping(uU.changes.desc);
          let gU = cU.fromTransaction(uU),
            nU = uU.annotation(pU.T.time),
            NU = uU.annotation(pU.T.userEvent);
          return gU ? UU = UU.addChanges(gU, nU, NU, FU, uU) : uU.selection && (UU = UU.addSelection(uU.startState.selection, nU, NU, FU.newGroupDelay)), "full" != aU && "after" != aU || (UU = UU.isolate()), UU
        },
        toJSON: UU => ({
          done: UU.done.map((UU => UU.toJSON())),
          undone: UU.undone.map((UU => UU.toJSON()))
        }),
        fromJSON: UU => new BU(UU.done.map(cU.fromJSON), UU.undone.map(cU.fromJSON))
      });

    function GU(UU, uU) {
      return function(FU) {
        let {
          state: tU,
          dispatch: aU
        } = FU;
        if (!uU && tU.readOnly) return !1;
        let gU = tU.field(sU, !1);
        if (!gU) return !1;
        let pU = gU.pop(UU, tU, uU);
        return !!pU && (aU(pU), !0)
      }
    }
    const PU = GU(0, !1),
      hU = GU(1, !1),
      EU = GU(0, !0),
      yU = GU(1, !0);
    class cU {
      constructor(UU, uU, FU, tU, aU) {
        this.changes = UU, this.effects = uU, this.mapped = FU, this.startSelection = tU, this.selectionsAfter = aU
      }
      setSelAfter(UU) {
        return new cU(this.changes, this.effects, this.mapped, this.startSelection, UU)
      }
      toJSON() {
        var UU, uU, FU;
        return {
          changes: null === (UU = this.changes) || void 0 === UU ? void 0 : UU.toJSON(),
          mapped: null === (uU = this.mapped) || void 0 === uU ? void 0 : uU.toJSON(),
          startSelection: null === (FU = this.startSelection) || void 0 === FU ? void 0 : FU.toJSON(),
          selectionsAfter: this.selectionsAfter.map((UU => UU.toJSON()))
        }
      }
      static fromJSON(UU) {
        return new cU(UU.changes && pU.ChangeSet.fromJSON(UU.changes), [], UU.mapped && pU.e.fromJSON(UU.mapped), UU.startSelection && pU.l.fromJSON(UU.startSelection), UU.selectionsAfter.map(pU.l.fromJSON))
      }
      static fromTransaction(UU, uU) {
        let FU = SU;
        for (let tU of UU.startState.facet(vU)) {
          let uU = tU(UU);
          uU.length && (FU = FU.concat(uU))
        }
        return !FU.length && UU.changes.empty ? null : new cU(UU.changes.invert(UU.startState.doc), FU, void 0, uU || UU.startState.selection, SU)
      }
      static selection(UU) {
        return new cU(void 0, SU, void 0, void 0, UU)
      }
    }

    function zU(UU, uU, FU, tU) {
      let aU = uU + 1 > FU + 20 ? uU - FU - 1 : 0,
        gU = UU.slice(aU, uU);
      return gU.push(tU), gU
    }

    function JU(UU, uU) {
      return UU.length ? uU.length ? UU.concat(uU) : UU : uU
    }
    const SU = [],
      ZU = 200;

    function jU(UU, uU) {
      if (UU.length) {
        let FU = UU[UU.length - 1],
          tU = FU.selectionsAfter.slice(Math.max(0, FU.selectionsAfter.length - ZU));
        return tU.length && tU[tU.length - 1].eq(uU) ? UU : (tU.push(uU), zU(UU, UU.length - 1, 1e9, FU.setSelAfter(tU)))
      }
      return [cU.selection([uU])]
    }

    function QU(UU) {
      let uU = UU[UU.length - 1],
        FU = UU.slice();
      return FU[UU.length - 1] = uU.setSelAfter(uU.selectionsAfter.slice(0, uU.selectionsAfter.length - 1)), FU
    }

    function rU(UU, uU) {
      if (!UU.length) return UU;
      let FU = UU.length,
        tU = SU;
      for (; FU;) {
        let aU = IU(UU[FU - 1], uU, tU);
        if (aU.changes && !aU.changes.empty || aU.effects.length) {
          let uU = UU.slice(0, FU);
          return uU[FU - 1] = aU, uU
        }
        uU = aU.mapped, FU--, tU = aU.selectionsAfter
      }
      return tU.length ? [cU.selection(tU)] : SU
    }

    function IU(UU, uU, FU) {
      let tU = JU(UU.selectionsAfter.length ? UU.selectionsAfter.map((UU => UU.map(uU))) : SU, FU);
      if (!UU.changes) return cU.selection(tU);
      let aU = UU.changes.map(uU),
        gU = uU.mapDesc(UU.changes, !0),
        nU = UU.mapped ? UU.mapped.composeDesc(gU) : gU;
      return new cU(aU, pU.J.mapEffects(UU.effects, uU), nU, UU.startSelection.map(gU), tU)
    }
    const kU = /^(input\.type|delete)($|\.)/;
    class BU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = UU, this.undone = uU, this.prevTime = FU, this.prevUserEvent = tU
      }
      isolate() {
        return this.prevTime ? new BU(this.done, this.undone) : this
      }
      addChanges(UU, uU, FU, tU, aU) {
        let gU = this.done,
          nU = gU[gU.length - 1];
        return gU = nU && nU.changes && !nU.changes.empty && UU.changes && (!FU || kU.test(FU)) && (!nU.selectionsAfter.length && uU - this.prevTime < tU.newGroupDelay && tU.joinToEvent(aU, function(UU, uU) {
          let FU = [],
            tU = !1;
          return UU.iterChangedRanges(((UU, uU) => FU.push(UU, uU))), uU.iterChangedRanges(((UU, uU, aU, gU) => {
            for (let pU = 0; pU < FU.length;) {
              let UU = FU[pU++],
                uU = FU[pU++];
              gU >= UU && aU <= uU && (tU = !0)
            }
          })), tU
        }(nU.changes, UU.changes)) || "input.type.compose" == FU) ? zU(gU, gU.length - 1, tU.minDepth, new cU(UU.changes.compose(nU.changes), JU(pU.J.mapEffects(UU.effects, nU.changes), nU.effects), nU.mapped, nU.startSelection, SU)) : zU(gU, gU.length, tU.minDepth, UU), new BU(gU, SU, uU, FU)
      }
      addSelection(UU, uU, FU, tU) {
        let aU = this.done.length ? this.done[this.done.length - 1].selectionsAfter : SU;
        return aU.length > 0 && uU - this.prevTime < tU && FU == this.prevUserEvent && FU && /^select($|\.)/.test(FU) && (gU = aU[aU.length - 1], pU = UU, gU.Ie.length == pU.Ie.length && 0 === gU.Ie.filter(((UU, uU) => UU.empty != pU.Ie[uU].empty)).length) ? this : new BU(jU(this.done, UU), this.undone, uU, FU);
        var gU, pU
      }
      addMapping(UU) {
        return new BU(rU(this.done, UU), rU(this.undone, UU), this.prevTime, this.prevUserEvent)
      }
      pop(UU, uU, FU) {
        let tU = 0 == UU ? this.done : this.undone;
        if (0 == tU.length) return null;
        let aU = tU[tU.length - 1],
          gU = aU.selectionsAfter[0] || (aU.startSelection ? aU.startSelection.map(aU.changes.invertedDesc, 1) : uU.selection);
        if (FU && aU.selectionsAfter.length) return uU.update({
          selection: aU.selectionsAfter[aU.selectionsAfter.length - 1],
          annotations: qU.of({
            side: UU,
            rest: QU(tU),
            selection: gU
          }),
          userEvent: 0 == UU ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (aU.changes) {
          let FU = 1 == tU.length ? SU : tU.slice(0, tU.length - 1);
          return aU.mapped && (FU = rU(FU, aU.mapped)), uU.update({
            changes: aU.changes,
            selection: aU.startSelection,
            effects: aU.effects,
            annotations: qU.of({
              side: UU,
              rest: FU,
              selection: gU
            }),
            filter: !1,
            userEvent: 0 == UU ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    BU.empty = new BU(SU, SU);
    const MU = [{
      key: "Mod-z",
      run: PU,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: hU,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: hU,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: EU,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: yU,
      preventDefault: !0
    }];

    function XU(UU, uU) {
      return pU.l.create(UU.Ie.map(uU), UU.mainIndex)
    }

    function RU(UU, uU) {
      return UU.update({
        selection: uU,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function fU(UU, uU) {
      let {
        state: FU,
        dispatch: tU
      } = UU, aU = XU(FU.selection, uU);
      return !aU.eq(FU.selection, !0) && (tU(RU(FU, aU)), !0)
    }

    function lU(UU, uU) {
      return pU.l.cursor(uU ? UU.to : UU.from)
    }

    function OU(UU, uU) {
      return fU(UU, (FU => FU.empty ? UU.moveByChar(FU, uU) : lU(FU, uU)))
    }

    function TU(UU) {
      return UU.textDirectionAt(UU.state.selection.main.head) == nU.f.LTR
    }
    const HU = UU => OU(UU, !TU(UU)),
      mU = UU => OU(UU, TU(UU));

    function wU(UU, uU) {
      return fU(UU, (FU => FU.empty ? UU.moveByGroup(FU, uU) : lU(FU, uU)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function YU(UU, uU, FU) {
      if (uU.type.prop(FU)) return !0;
      let tU = uU.to - uU.from;
      return tU && (tU > 2 || /[^\s,.;:]/.test(UU.sliceDoc(uU.from, uU.to))) || uU.firstChild
    }

    function VU(UU, uU, FU) {
      let tU, aU, gU = (0, NU.rb)(UU).resolveInner(uU.head),
        nU = FU ? dU.i.closedBy : dU.i.openedBy;
      for (let pU = uU.head;;) {
        let uU = FU ? gU.childAfter(pU) : gU.childBefore(pU);
        if (!uU) break;
        YU(UU, uU, nU) ? gU = uU : pU = FU ? uU.to : uU.from
      }
      return aU = gU.type.prop(nU) && (tU = FU ? (0, NU.hb)(UU, gU.from, 1) : (0, NU.hb)(UU, gU.to, -1)) && tU.matched ? FU ? tU.end.to : tU.end.from : FU ? gU.to : gU.from, pU.l.cursor(aU, FU ? -1 : 1)
    }

    function DU(UU, uU) {
      return fU(UU, (FU => {
        if (!FU.empty) return lU(FU, uU);
        let tU = UU.moveVertically(FU, uU);
        return tU.head != FU.head ? tU : UU.moveToLineBoundary(FU, uU)
      }))
    }
    const Uu = UU => DU(UU, !1),
      uu = UU => DU(UU, !0);

    function Fu(UU) {
      let uU, FU = UU.scrollDOM.clientHeight < UU.scrollDOM.scrollHeight - 2,
        tU = 0,
        aU = 0;
      if (FU) {
        for (let uU of UU.state.facet(nU.g.scrollMargins)) {
          let FU = uU(UU);
          (null === FU || void 0 === FU ? void 0 : FU.top) && (tU = Math.max(null === FU || void 0 === FU ? void 0 : FU.top, tU)), (null === FU || void 0 === FU ? void 0 : FU.bottom) && (aU = Math.max(null === FU || void 0 === FU ? void 0 : FU.bottom, aU))
        }
        uU = UU.scrollDOM.clientHeight - tU - aU
      } else uU = (UU.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: tU,
        marginBottom: aU,
        selfScroll: FU,
        height: Math.max(UU.defaultLineHeight, uU - 5)
      }
    }

    function tu(UU, uU) {
      let FU, tU = Fu(UU),
        {
          state: aU
        } = UU,
        gU = XU(aU.selection, (FU => FU.empty ? UU.moveVertically(FU, uU, tU.height) : lU(FU, uU)));
      if (gU.eq(aU.selection)) return !1;
      if (tU.selfScroll) {
        let uU = UU.coordsAtPos(aU.selection.main.head),
          pU = UU.scrollDOM.getBoundingClientRect(),
          NU = pU.top + tU.marginTop,
          dU = pU.bottom - tU.marginBottom;
        uU && uU.top > NU && uU.bottom < dU && (FU = nU.g.scrollIntoView(gU.main.head, {
          y: "start",
          yMargin: uU.top - NU
        }))
      }
      return UU.dispatch(RU(aU, gU), {
        effects: FU
      }), !0
    }
    const au = UU => tu(UU, !1),
      gu = UU => tu(UU, !0);

    function pu(UU, uU, FU) {
      let tU = UU.lineBlockAt(uU.head),
        aU = UU.moveToLineBoundary(uU, FU);
      if (aU.head == uU.head && aU.head != (FU ? tU.to : tU.from) && (aU = UU.moveToLineBoundary(uU, FU, !1)), !FU && aU.head == tU.from && tU.length) {
        let FU = /^\s*/.exec(UU.state.sliceDoc(tU.from, Math.min(tU.from + 100, tU.to)))[0].length;
        FU && uU.head != tU.from + FU && (aU = pU.l.cursor(tU.from + FU))
      }
      return aU
    }

    function nu(UU, uU, FU) {
      let tU = !1,
        aU = XU(UU.selection, (uU => {
          let aU = (0, NU.hb)(UU, uU.head, -1) || (0, NU.hb)(UU, uU.head, 1) || uU.head > 0 && (0, NU.hb)(UU, uU.head - 1, 1) || uU.head < UU.doc.length && (0, NU.hb)(UU, uU.head + 1, -1);
          if (!aU || !aU.end) return uU;
          tU = !0;
          let gU = aU.start.from == uU.head ? aU.end.to : aU.end.from;
          return FU ? pU.l.range(uU.anchor, gU) : pU.l.cursor(gU)
        }));
      return !!tU && (uU(RU(UU, aU)), !0)
    }

    function Nu(UU, uU) {
      let FU = XU(UU.state.selection, (UU => {
        let FU = uU(UU);
        return pU.l.range(UU.anchor, FU.head, FU.goalColumn, FU.bidiLevel || void 0, FU.assoc)
      }));
      return !FU.eq(UU.state.selection) && (UU.dispatch(RU(UU.state, FU)), !0)
    }

    function du(UU, uU) {
      return Nu(UU, (FU => UU.moveByChar(FU, uU)))
    }
    const Au = UU => du(UU, !TU(UU)),
      ou = UU => du(UU, TU(UU));

    function Wu(UU, uU) {
      return Nu(UU, (FU => UU.moveByGroup(FU, uU)))
    }

    function Ku(UU, uU) {
      return Nu(UU, (FU => UU.moveVertically(FU, uU)))
    }
    const xu = UU => Ku(UU, !1),
      Lu = UU => Ku(UU, !0);

    function eu(UU, uU) {
      return Nu(UU, (FU => UU.moveVertically(FU, uU, Fu(UU).height)))
    }
    const bu = UU => eu(UU, !1),
      qu = UU => eu(UU, !0),
      Cu = UU => {
        let {
          state: uU,
          dispatch: FU
        } = UU;
        return FU(RU(uU, {
          anchor: 0
        })), !0
      },
      vu = UU => {
        let {
          state: uU,
          dispatch: FU
        } = UU;
        return FU(RU(uU, {
          anchor: uU.doc.length
        })), !0
      },
      iu = UU => {
        let {
          state: uU,
          dispatch: FU
        } = UU;
        return FU(RU(uU, {
          anchor: uU.selection.main.anchor,
          head: 0
        })), !0
      },
      su = UU => {
        let {
          state: uU,
          dispatch: FU
        } = UU;
        return FU(RU(uU, {
          anchor: uU.selection.main.anchor,
          head: uU.doc.length
        })), !0
      };

    function Gu(UU, uU) {
      let {
        state: FU
      } = UU, tU = FU.selection, aU = FU.selection.Ie.slice();
      for (let gU of FU.selection.Ie) {
        let tU = FU.doc.lineAt(gU.head);
        if (uU ? tU.to < UU.state.doc.length : tU.from > 0)
          for (let FU = gU;;) {
            let gU = UU.moveVertically(FU, uU);
            if (gU.head < tU.from || gU.head > tU.to) {
              aU.some((UU => UU.head == gU.head)) || aU.push(gU);
              break
            }
            if (gU.head == FU.head) break;
            FU = gU
          }
      }
      return aU.length != tU.Ie.length && (UU.dispatch(RU(FU, pU.l.create(aU, aU.length - 1))), !0)
    }

    function Pu(UU, uU) {
      if (UU.state.readOnly) return !1;
      let FU = "delete.selection",
        {
          state: tU
        } = UU,
        aU = tU.changeByRange((tU => {
          let {
            from: aU,
            to: gU
          } = tU;
          if (aU == gU) {
            let pU = uU(tU);
            pU < aU ? (FU = "delete.backward", pU = hu(UU, pU, !1)) : pU > aU && (FU = "delete.forward", pU = hu(UU, pU, !0)), aU = Math.min(aU, pU), gU = Math.max(gU, pU)
          } else aU = hu(UU, aU, !1), gU = hu(UU, gU, !0);
          return aU == gU ? {
            range: tU
          } : {
            changes: {
              from: aU,
              to: gU
            },
            range: pU.l.cursor(aU, aU < tU.head ? -1 : 1)
          }
        }));
      return !aU.changes.empty && (UU.dispatch(tU.update(aU, {
        scrollIntoView: !0,
        userEvent: FU,
        effects: "delete.selection" == FU ? nU.g.announce.of(tU.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function hu(UU, uU, FU) {
      if (UU instanceof nU.g)
        for (let tU of UU.state.facet(nU.g.atomicRanges).map((uU => uU(UU)))) tU.between(uU, uU, ((UU, tU) => {
          UU < uU && tU > uU && (uU = FU ? tU : UU)
        }));
      return uU
    }
    const Eu = (UU, uU, FU) => Pu(UU, (tU => {
        let aU, gU, nU = tU.from,
          {
            state: dU
          } = UU,
          AU = dU.doc.lineAt(nU);
        if (FU && !uU && nU > AU.from && nU < AU.from + 200 && !/[^ \t]/.test(aU = AU.text.slice(0, nU - AU.from))) {
          if ("\t" == aU[aU.length - 1]) return nU - 1;
          let UU = (0, pU.Z)(aU, dU.tabSize) % (0, NU.U)(dU) || (0, NU.U)(dU);
          for (let uU = 0; uU < UU && " " == aU[aU.length - 1 - uU]; uU++) nU--;
          gU = nU
        } else gU = (0, pU.bb)(AU.text, nU - AU.from, uU, uU) + AU.from, gU == nU && AU.number != (uU ? dU.doc.lines : 1) ? gU += uU ? 1 : -1 : !uU && /[\ufe00-\ufe0f]/.test(AU.text.slice(gU - AU.from, nU - AU.from)) && (gU = (0, pU.bb)(AU.text, gU - AU.from, !1, !1) + AU.from);
        return gU
      })),
      yu = UU => Eu(UU, !1, !0),
      cu = UU => Eu(UU, !0, !1),
      zu = (UU, uU) => Pu(UU, (FU => {
        let tU = FU.head,
          {
            state: aU
          } = UU,
          gU = aU.doc.lineAt(tU),
          nU = aU.charCategorizer(tU);
        for (let UU = null;;) {
          if (tU == (uU ? gU.to : gU.from)) {
            tU == FU.head && gU.number != (uU ? aU.doc.lines : 1) && (tU += uU ? 1 : -1);
            break
          }
          let NU = (0, pU.bb)(gU.text, tU - gU.from, uU) + gU.from,
            dU = gU.text.slice(Math.min(tU, NU) - gU.from, Math.max(tU, NU) - gU.from),
            AU = nU(dU);
          if (null != UU && AU != UU) break;
          " " == dU && tU == FU.head || (UU = AU), tU = NU
        }
        return tU
      })),
      Ju = UU => zu(UU, !1);

    function Su(UU) {
      let uU = [],
        FU = -1;
      for (let tU of UU.selection.Ie) {
        let aU = UU.doc.lineAt(tU.from),
          gU = UU.doc.lineAt(tU.to);
        if (tU.empty || tU.to != gU.from || (gU = UU.doc.lineAt(tU.to - 1)), FU >= aU.number) {
          let UU = uU[uU.length - 1];
          UU.to = gU.to, UU.Ie.push(tU)
        } else uU.push({
          from: aU.from,
          to: gU.to,
          Ie: [tU]
        });
        FU = gU.number + 1
      }
      return uU
    }

    function Zu(UU, uU, FU) {
      if (UU.readOnly) return !1;
      let tU = [],
        aU = [];
      for (let gU of Su(UU)) {
        if (FU ? gU.to == UU.doc.length : 0 == gU.from) continue;
        let uU = UU.doc.lineAt(FU ? gU.to + 1 : gU.from - 1),
          nU = uU.length + 1;
        if (FU) {
          tU.push({
            from: gU.to,
            to: uU.to
          }, {
            from: gU.from,
            insert: uU.text + UU.lineBreak
          });
          for (let uU of gU.Ie) aU.push(pU.l.range(Math.min(UU.doc.length, uU.anchor + nU), Math.min(UU.doc.length, uU.head + nU)))
        } else {
          tU.push({
            from: uU.from,
            to: gU.from
          }, {
            from: gU.to,
            insert: UU.lineBreak + uU.text
          });
          for (let UU of gU.Ie) aU.push(pU.l.range(UU.anchor - nU, UU.head - nU))
        }
      }
      return !!tU.length && (uU(UU.update({
        changes: tU,
        scrollIntoView: !0,
        selection: pU.l.create(aU, UU.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function ju(UU, uU, FU) {
      if (UU.readOnly) return !1;
      let tU = [];
      for (let gU of Su(UU)) FU ? tU.push({
        from: gU.from,
        insert: UU.doc.slice(gU.from, gU.to) + UU.lineBreak
      }) : tU.push({
        from: gU.to,
        insert: UU.lineBreak + UU.doc.slice(gU.from, gU.to)
      });
      let aU = UU.changes(tU);
      return uU(UU.update({
        changes: aU,
        selection: UU.selection.map(aU, FU ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const Qu = ru(!1);

    function ru(UU) {
      return uU => {
        let {
          state: FU,
          dispatch: tU
        } = uU;
        if (FU.readOnly) return !1;
        let aU = FU.changeByRange((uU => {
          let {
            from: tU,
            to: aU
          } = uU, gU = FU.doc.lineAt(tU), nU = !UU && tU == aU && function(UU, uU) {
            if (/\(\)|\[\]|\{\}/.test(UU.sliceDoc(uU - 1, uU + 1))) return {
              from: uU,
              to: uU
            };
            let FU, tU = (0, NU.rb)(UU).resolveInner(uU),
              aU = tU.childBefore(uU),
              gU = tU.childAfter(uU);
            return aU && gU && aU.to <= uU && gU.from >= uU && (FU = aU.type.prop(dU.i.closedBy)) && FU.indexOf(gU.name) > -1 && UU.doc.lineAt(aU.to).from == UU.doc.lineAt(gU.from).from && !/\S/.test(UU.sliceDoc(aU.to, gU.from)) ? {
              from: aU.to,
              to: gU.from
            } : null
          }(FU, tU);
          UU && (tU = aU = (aU <= gU.to ? gU : FU.doc.lineAt(aU)).to);
          let AU = new NU.i(FU, {
              simulateBreak: tU,
              simulateDoubleBreak: !!nU
            }),
            oU = (0, NU.W)(AU, tU);
          for (null == oU && (oU = (0, pU.Z)(/^\s*/.exec(FU.doc.lineAt(tU).text)[0], FU.tabSize)); aU < gU.to && /\s/.test(gU.text[aU - gU.from]);) aU++;
          nU ? ({
            from: tU,
            to: aU
          } = nU) : tU > gU.from && tU < gU.from + 100 && !/\S/.test(gU.text.slice(0, tU)) && (tU = gU.from);
          let WU = ["", (0, NU.fb)(FU, oU)];
          return nU && WU.push((0, NU.fb)(FU, AU.lineIndent(gU.from, -1))), {
            changes: {
              from: tU,
              to: aU,
              insert: pU.Q.of(WU)
            },
            range: pU.l.cursor(tU + 1 + WU[1].length)
          }
        }));
        return tU(FU.update(aU, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function Iu(UU, uU) {
      let FU = -1;
      return UU.changeByRange((tU => {
        let aU = [];
        for (let pU = tU.from; pU <= tU.to;) {
          let gU = UU.doc.lineAt(pU);
          gU.number > FU && (tU.empty || tU.to > gU.from) && (uU(gU, aU, tU), FU = gU.number), pU = gU.to + 1
        }
        let gU = UU.changes(aU);
        return {
          changes: aU,
          range: pU.l.range(gU.mapPos(tU.anchor, 1), gU.mapPos(tU.head, 1))
        }
      }))
    }
    const ku = UU => {
        let {
          state: uU,
          dispatch: FU
        } = UU;
        return !uU.readOnly && (FU(uU.update(Iu(uU, ((UU, FU) => {
          FU.push({
            from: UU.from,
            insert: uU.facet(NU.gb)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      Bu = UU => {
        let {
          state: uU,
          dispatch: FU
        } = UU;
        return !uU.readOnly && (FU(uU.update(Iu(uU, ((UU, FU) => {
          let tU = /^\s*/.exec(UU.text)[0];
          if (!tU) return;
          let aU = (0, pU.Z)(tU, uU.tabSize),
            gU = 0,
            nU = (0, NU.fb)(uU, Math.max(0, aU - (0, NU.U)(uU)));
          for (; gU < tU.length && gU < nU.length && tU.charCodeAt(gU) == nU.charCodeAt(gU);) gU++;
          FU.push({
            from: UU.from + gU,
            to: UU.from + tU.length,
            insert: nU.slice(gU)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      Mu = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: UU => fU(UU, (uU => VU(UU.state, uU, !TU(UU)))),
        shift: UU => Nu(UU, (uU => VU(UU.state, uU, !TU(UU))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: UU => fU(UU, (uU => VU(UU.state, uU, TU(UU)))),
        shift: UU => Nu(UU, (uU => VU(UU.state, uU, TU(UU))))
      }, {
        key: "Alt-ArrowUp",
        run: UU => {
          let {
            state: uU,
            dispatch: FU
          } = UU;
          return Zu(uU, FU, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: UU => {
          let {
            state: uU,
            dispatch: FU
          } = UU;
          return ju(uU, FU, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: UU => {
          let {
            state: uU,
            dispatch: FU
          } = UU;
          return Zu(uU, FU, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: UU => {
          let {
            state: uU,
            dispatch: FU
          } = UU;
          return ju(uU, FU, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: UU => Gu(UU, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: UU => Gu(UU, !0)
      }, {
        key: "Escape",
        run: UU => {
          let {
            state: uU,
            dispatch: FU
          } = UU, tU = uU.selection, aU = null;
          return tU.Ie.length > 1 ? aU = pU.l.create([tU.main]) : tU.main.empty || (aU = pU.l.create([pU.l.cursor(tU.main.head)])), !!aU && (FU(RU(uU, aU)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: ru(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: UU => {
          let {
            state: uU,
            dispatch: FU
          } = UU, tU = Su(uU).map((UU => {
            let {
              from: FU,
              to: tU
            } = UU;
            return pU.l.range(FU, Math.min(tU + 1, uU.doc.length))
          }));
          return FU(uU.update({
            selection: pU.l.create(tU),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: UU => {
          let {
            state: uU,
            dispatch: FU
          } = UU, tU = XU(uU.selection, (UU => {
            let FU = (0, NU.rb)(uU),
              tU = FU.resolveStack(UU.from, 1);
            if (UU.empty) {
              let uU = FU.resolveStack(UU.from, -1);
              uU.node.from >= tU.node.from && uU.node.to <= tU.node.to && (tU = uU)
            }
            for (let uU = tU; uU; uU = uU.next) {
              let {
                node: FU
              } = uU;
              if ((FU.from < UU.from && FU.to >= UU.to || FU.to > UU.to && FU.from <= UU.from) && uU.next) return pU.l.range(FU.to, FU.from)
            }
            return UU
          }));
          return !tU.eq(uU.selection) && (FU(RU(uU, tU)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: Bu
      }, {
        key: "Mod-]",
        run: ku
      }, {
        key: "Mod-Alt-\\",
        run: UU => {
          let {
            state: uU,
            dispatch: FU
          } = UU;
          if (uU.readOnly) return !1;
          let tU = Object.create(null),
            aU = new NU.i(uU, {
              overrideIndentation: UU => {
                let uU = tU[UU];
                return null == uU ? -1 : uU
              }
            }),
            gU = Iu(uU, ((UU, FU, gU) => {
              let pU = (0, NU.W)(aU, UU.from);
              if (null == pU) return;
              /\S/.test(UU.text) || (pU = 0);
              let nU = /^\s*/.exec(UU.text)[0],
                dU = (0, NU.fb)(uU, pU);
              (nU != dU || gU.from < UU.from + nU.length) && (tU[UU.from] = pU, FU.push({
                from: UU.from,
                to: UU.from + nU.length,
                insert: dU
              }))
            }));
          return gU.changes.empty || FU(uU.update(gU, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: UU => {
          if (UU.state.readOnly) return !1;
          let {
            state: uU
          } = UU, FU = uU.changes(Su(uU).map((UU => {
            let {
              from: FU,
              to: tU
            } = UU;
            return FU > 0 ? FU-- : tU < uU.doc.length && tU++, {
              from: FU,
              to: tU
            }
          }))), tU = XU(uU.selection, (uU => {
            let FU;
            if (UU.lineWrapping) {
              let tU = UU.lineBlockAt(uU.head),
                aU = UU.coordsAtPos(uU.head, uU.assoc || 1);
              aU && (FU = tU.bottom + UU.documentTop - aU.bottom + UU.defaultLineHeight / 2)
            }
            return UU.moveVertically(uU, !0, FU)
          })).map(FU);
          return UU.dispatch({
            changes: FU,
            selection: tU,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: UU => {
          let {
            state: uU,
            dispatch: FU
          } = UU;
          return nu(uU, FU, !1)
        }
      }, {
        key: "Mod-/",
        run: UU => {
          let {
            state: uU
          } = UU, FU = uU.doc.lineAt(uU.selection.main.from), tU = xU(UU.state, FU.from);
          return tU.line ? oU(UU) : !!tU.block && KU(UU)
        }
      }, {
        key: "Alt-A",
        run: WU
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: UU => (UU.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: HU,
        shift: Au,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: UU => wU(UU, !TU(UU)),
        shift: UU => Wu(UU, !TU(UU)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: UU => fU(UU, (uU => pu(UU, uU, !TU(UU)))),
        shift: UU => Nu(UU, (uU => pu(UU, uU, !TU(UU)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: mU,
        shift: ou,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: UU => wU(UU, TU(UU)),
        shift: UU => Wu(UU, TU(UU)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: UU => fU(UU, (uU => pu(UU, uU, TU(UU)))),
        shift: UU => Nu(UU, (uU => pu(UU, uU, TU(UU)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: Uu,
        shift: xu,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: Cu,
        shift: iu
      }, {
        mac: "Ctrl-ArrowUp",
        run: au,
        shift: bu
      }, {
        key: "ArrowDown",
        run: uu,
        shift: Lu,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: vu,
        shift: su
      }, {
        mac: "Ctrl-ArrowDown",
        run: gu,
        shift: qu
      }, {
        key: "PageUp",
        run: au,
        shift: bu
      }, {
        key: "PageDown",
        run: gu,
        shift: qu
      }, {
        key: "Home",
        run: UU => fU(UU, (uU => pu(UU, uU, !1))),
        shift: UU => Nu(UU, (uU => pu(UU, uU, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: Cu,
        shift: iu
      }, {
        key: "End",
        run: UU => fU(UU, (uU => pu(UU, uU, !0))),
        shift: UU => Nu(UU, (uU => pu(UU, uU, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: vu,
        shift: su
      }, {
        key: "Enter",
        run: Qu,
        shift: Qu
      }, {
        key: "Mod-a",
        run: UU => {
          let {
            state: uU,
            dispatch: FU
          } = UU;
          return FU(uU.update({
            selection: {
              anchor: 0,
              head: uU.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: yu,
        shift: yu,
        preventDefault: !0
      }, {
        key: "Delete",
        run: cu,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: Ju,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: UU => zu(UU, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: UU => Pu(UU, (uU => {
          let FU = UU.moveToLineBoundary(uU, !1).head;
          return uU.head > FU ? FU : Math.max(0, uU.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: UU => Pu(UU, (uU => {
          let FU = UU.moveToLineBoundary(uU, !0).head;
          return uU.head < FU ? FU : Math.min(UU.state.doc.length, uU.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: HU,
        shift: Au,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: mU,
        shift: ou
      }, {
        key: "Ctrl-p",
        run: Uu,
        shift: xu
      }, {
        key: "Ctrl-n",
        run: uu,
        shift: Lu
      }, {
        key: "Ctrl-a",
        run: UU => fU(UU, (uU => pU.l.cursor(UU.lineBlockAt(uU.head).from, 1))),
        shift: UU => Nu(UU, (uU => pU.l.cursor(UU.lineBlockAt(uU.head).from)))
      }, {
        key: "Ctrl-e",
        run: UU => fU(UU, (uU => pU.l.cursor(UU.lineBlockAt(uU.head).to, -1))),
        shift: UU => Nu(UU, (uU => pU.l.cursor(UU.lineBlockAt(uU.head).to)))
      }, {
        key: "Ctrl-d",
        run: cu
      }, {
        key: "Ctrl-h",
        run: yu
      }, {
        key: "Ctrl-k",
        run: UU => Pu(UU, (uU => {
          let FU = UU.lineBlockAt(uU.head).to;
          return uU.head < FU ? FU : Math.min(UU.state.doc.length, uU.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: Ju
      }, {
        key: "Ctrl-o",
        run: UU => {
          let {
            state: uU,
            dispatch: FU
          } = UU;
          if (uU.readOnly) return !1;
          let tU = uU.changeByRange((UU => ({
            changes: {
              from: UU.from,
              to: UU.to,
              insert: pU.Q.of(["", ""])
            },
            range: pU.l.cursor(UU.from)
          })));
          return FU(uU.update(tU, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: UU => {
          let {
            state: uU,
            dispatch: FU
          } = UU;
          if (uU.readOnly) return !1;
          let tU = uU.changeByRange((UU => {
            if (!UU.empty || 0 == UU.from || UU.from == uU.doc.length) return {
              range: UU
            };
            let FU = UU.from,
              tU = uU.doc.lineAt(FU),
              aU = FU == tU.from ? FU - 1 : (0, pU.bb)(tU.text, FU - tU.from, !1) + tU.from,
              gU = FU == tU.to ? FU + 1 : (0, pU.bb)(tU.text, FU - tU.from, !0) + tU.from;
            return {
              changes: {
                from: aU,
                to: gU,
                insert: uU.doc.slice(FU, gU).append(uU.doc.slice(aU, FU))
              },
              range: pU.l.cursor(gU)
            }
          }));
          return !tU.changes.empty && (FU(uU.update(tU, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: gu
      }].map((UU => ({
        mac: UU.key,
        run: UU.run,
        shift: UU.shift
      }))))),
      Xu = {
        key: "Tab",
        run: ku,
        shift: Bu
      };
    var Ru = FU(56299),
      fu = FU(56242),
      lu = FU(56304),
      Ou = function(UU) {
        void 0 === UU && (UU = {});
        var {
          crosshairCursor: uU = !1
        } = UU, FU = [];
        !1 !== UU.closeBracketsKeymap && (FU = FU.concat(fu.h)), !1 !== UU.defaultKeymap && (FU = FU.concat(Mu)), !1 !== UU.searchKeymap && (FU = FU.concat(Ru.g)), !1 !== UU.historyKeymap && (FU = FU.concat(MU)), !1 !== UU.foldKeymap && (FU = FU.concat(NU.P)), !1 !== UU.completionKeymap && (FU = FU.concat(fu.l)), !1 !== UU.lintKeymap && (FU = FU.concat(lu.b));
        var tU = [];
        return !1 !== UU.lineNumbers && tU.push((0, nU.M)()), !1 !== UU.highlightActiveLineGutter && tU.push((0, nU.D)()), !1 !== UU.highlightSpecialChars && tU.push((0, nU.I)()), !1 !== UU.history && tU.push(function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [sU, iU.of(UU), nU.g.domEventHandlers({
            beforeinput(UU, uU) {
              let FU = "historyUndo" == UU.inputType ? PU : "historyRedo" == UU.inputType ? hU : null;
              return !!FU && (UU.preventDefault(), FU(uU))
            }
          })]
        }()), !1 !== UU.foldGutter && tU.push((0, NU.L)()), !1 !== UU.drawSelection && tU.push((0, nU.u)()), !1 !== UU.dropCursor && tU.push((0, nU.v)()), !1 !== UU.allowMultipleSelections && tU.push(pU.p.allowMultipleSelections.of(!0)), !1 !== UU.indentOnInput && tU.push((0, NU.cb)()), !1 !== UU.syntaxHighlighting && tU.push((0, NU.mb)(NU.x, {
          fallback: !0
        })), !1 !== UU.bracketMatching && tU.push((0, NU.t)()), !1 !== UU.closeBrackets && tU.push((0, fu.j)()), !1 !== UU.autocompletion && tU.push((0, fu.d)()), !1 !== UU.rectangularSelection && tU.push((0, nU.W)()), !1 !== uU && tU.push((0, nU.r)()), !1 !== UU.highlightActiveLine && tU.push((0, nU.E)()), !1 !== UU.highlightSelectionMatches && tU.push((0, Ru.e)()), UU.tabSize && "number" === typeof UU.tabSize && tU.push(NU.gb.of(" ".repeat(UU.tabSize))), tU.concat([nU.L.of(FU.flat())]).filter(Boolean)
      },
      Tu = FU(56284);
    const Hu = "#e5c07b",
      mu = "#e06c75",
      wu = "#56b6c2",
      Yu = "#ffffff",
      Vu = "#abb2bf",
      Du = "#7d8799",
      UF = "#61afef",
      uF = "#98c379",
      FF = "#d19a66",
      tF = "#c678dd",
      aF = "#21252b",
      gF = "#2c313a",
      pF = "#282c34",
      nF = "#353a42",
      NF = "#3E4451",
      dF = "#528bff",
      AF = nU.g.theme({
        "&": {
          color: Vu,
          backgroundColor: pF
        },
        ".cm-content": {
          caretColor: dF
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: dF
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: NF
        },
        ".cm-panels": {
          backgroundColor: aF,
          color: Vu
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
          backgroundColor: pF,
          color: Du,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: gF
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: nF
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: nF,
          borderBottomColor: nF
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: gF,
            color: Vu
          }
        }
      }, {
        dark: !0
      }),
      oF = NU.e.define([{
        tag: Tu.i.keyword,
        color: tF
      }, {
        tag: [Tu.i.name, Tu.i.deleted, Tu.i.character, Tu.i.propertyName, Tu.i.macroName],
        color: mu
      }, {
        tag: [Tu.i.function(Tu.i.variableName), Tu.i.labelName],
        color: UF
      }, {
        tag: [Tu.i.color, Tu.i.constant(Tu.i.name), Tu.i.standard(Tu.i.name)],
        color: FF
      }, {
        tag: [Tu.i.definition(Tu.i.name), Tu.i.separator],
        color: Vu
      }, {
        tag: [Tu.i.typeName, Tu.i.className, Tu.i.number, Tu.i.changed, Tu.i.annotation, Tu.i.modifier, Tu.i.self, Tu.i.namespace],
        color: Hu
      }, {
        tag: [Tu.i.operator, Tu.i.operatorKeyword, Tu.i.url, Tu.i.escape, Tu.i.regexp, Tu.i.link, Tu.i.special(Tu.i.string)],
        color: wu
      }, {
        tag: [Tu.i.meta, Tu.i.comment],
        color: Du
      }, {
        tag: Tu.i.strong,
        fontWeight: "bold"
      }, {
        tag: Tu.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: Tu.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Tu.i.link,
        color: Du,
        textDecoration: "underline"
      }, {
        tag: Tu.i.heading,
        fontWeight: "bold",
        color: mu
      }, {
        tag: [Tu.i.atom, Tu.i.bool, Tu.i.special(Tu.i.variableName)],
        color: FF
      }, {
        tag: [Tu.i.processingInstruction, Tu.i.string, Tu.i.inserted],
        color: uF
      }, {
        tag: Tu.i.invalid,
        color: Yu
      }]),
      WF = [AF, (0, NU.mb)(oF)];
    var KF = nU.g.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class xF {
      constructor(UU, uU) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = uU, this.timeoutMS = uU, this.callbacks.push(UU)
      }
      Bo() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var UU = this.callbacks.slice();
          this.callbacks.length = 0, UU.forEach((UU => {
            try {
              UU()
            } catch (uU) {
              console.error("TimeoutLatch callback error:", uU)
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
    class LF {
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
            UU.Bo(), UU.isDone && this.remove(UU)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var eF = null,
      bF = pU.d.define(),
      qF = [];

    function CF(UU) {
      var {
        value: uU,
        selection: FU,
        onChange: tU,
        onStatistics: aU,
        onCreateEditor: NU,
        onUpdate: dU,
        extensions: AU = qF,
        autoFocus: oU,
        theme: WU = "light",
        height: KU = null,
        minHeight: xU = null,
        maxHeight: LU = null,
        width: eU = null,
        minWidth: bU = null,
        maxWidth: qU = null,
        placeholder: CU = "",
        editable: vU = !0,
        readOnly: iU = !1,
        indentWithTab: sU = !0,
        basicSetup: GU = !0,
        root: PU,
        initialState: hU
      } = UU, [EU, yU] = (0, gU.useState)(), [cU, zU] = (0, gU.useState)(), [JU, SU] = (0, gU.useState)(), ZU = (0, gU.useState)((() => ({
        current: null
      })))[0], jU = (0, gU.useState)((() => ({
        current: null
      })))[0], QU = nU.g.theme({
        "&": {
          height: KU,
          minHeight: xU,
          maxHeight: LU,
          width: eU,
          minWidth: bU,
          maxWidth: qU
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), rU = nU.g.updateListener.of((UU => {
        if (UU.docChanged && "function" === typeof tU && !UU.transactions.some((UU => UU.annotation(bF)))) {
          ZU.current ? ZU.current.reset() : (ZU.current = new xF((() => {
            if (jU.current) {
              var UU = jU.current;
              jU.current = null, UU()
            }
            ZU.current = null
          }), 200), ("undefined" === typeof window ? new LF : (eF || (eF = new LF), eF)).add(ZU.current));
          var uU = UU.state.doc.toString();
          tU(uU, UU)
        }
        aU && aU((UU => ({
          line: UU.state.doc.lineAt(UU.state.selection.main.from),
          lineCount: UU.state.doc.lines,
          lineBreak: UU.state.lineBreak,
          length: UU.state.doc.length,
          readOnly: UU.state.readOnly,
          tabSize: UU.state.tabSize,
          selection: UU.state.selection,
          selectionAsSingle: UU.state.selection.asSingle().main,
          Ie: UU.state.selection.Ie,
          selectionCode: UU.state.sliceDoc(UU.state.selection.main.from, UU.state.selection.main.to),
          selections: UU.state.selection.Ie.map((uU => UU.state.sliceDoc(uU.from, uU.to))),
          selectedText: UU.state.selection.Ie.some((UU => !UU.empty))
        }))(UU))
      })), IU = function(UU) {
        void 0 === UU && (UU = {});
        var {
          indentWithTab: uU = !0,
          editable: FU = !0,
          readOnly: tU = !1,
          theme: aU = "light",
          placeholder: gU = "",
          basicSetup: NU = !0
        } = UU, dU = [];
        switch (uU && dU.unshift(nU.L.of([Xu])), NU && ("boolean" === typeof NU ? dU.unshift(Ou()) : dU.unshift(Ou(NU))), gU && dU.unshift((0, nU.S)(gU)), aU) {
          case "light":
            dU.push(KF);
            break;
          case "dark":
            dU.push(WF);
            break;
          case "none":
            break;
          default:
            dU.push(aU)
        }
        return !1 === FU && dU.push(nU.g.editable.of(!1)), tU && dU.push(pU.p.readOnly.of(!0)), [...dU]
      }({
        theme: WU,
        editable: vU,
        readOnly: iU,
        placeholder: CU,
        indentWithTab: sU,
        basicSetup: GU
      }), kU = [rU, QU, ...IU];
      return dU && "function" === typeof dU && kU.push(nU.g.updateListener.of(dU)), kU = kU.concat(AU), (0, gU.useLayoutEffect)((() => {
        if (EU && !JU) {
          var UU = {
              doc: uU,
              selection: FU,
              extensions: kU
            },
            tU = hU ? pU.p.fromJSON(hU.json, UU, hU.fields) : pU.p.create(UU);
          if (SU(tU), !cU) {
            var aU = new nU.g({
              state: tU,
              parent: EU,
              root: PU
            });
            zU(aU), NU && NU(aU, tU)
          }
        }
        return () => {
          cU && (SU(void 0), zU(void 0))
        }
      }), [EU, JU]), (0, gU.useEffect)((() => {
        UU.container && yU(UU.container)
      }), [UU.container]), (0, gU.useEffect)((() => () => {
        cU && (cU.destroy(), zU(void 0)), ZU.current && (ZU.current.cancel(), ZU.current = null)
      }), [cU]), (0, gU.useEffect)((() => {
        oU && cU && cU.focus()
      }), [oU, cU]), (0, gU.useEffect)((() => {
        cU && cU.dispatch({
          effects: pU.J.reconfigure.of(kU)
        })
      }), [WU, AU, KU, xU, LU, eU, bU, qU, CU, vU, iU, sU, GU, tU, dU]), (0, gU.useEffect)((() => {
        if (void 0 !== uU) {
          var UU = cU ? cU.state.doc.toString() : "";
          if (cU && uU !== UU) {
            var FU = () => {
              cU && uU !== cU.state.doc.toString() && cU.dispatch({
                changes: {
                  from: 0,
                  to: cU.state.doc.toString().length,
                  insert: uU || ""
                },
                annotations: [bF.of(!0)]
              })
            };
            ZU.current && !ZU.current.isDone ? jU.current = FU : FU()
          }
        }
      }), [uU, cU]), {
        state: JU,
        setState: SU,
        view: cU,
        setView: zU,
        container: EU,
        setContainer: yU
      }
    }
    var vF = FU(1548),
      iF = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      sF = (0, gU.forwardRef)(((UU, uU) => {
        var {
          className: FU,
          value: pU = "",
          selection: nU,
          extensions: NU = [],
          onChange: dU,
          onStatistics: AU,
          onCreateEditor: oU,
          onUpdate: WU,
          autoFocus: KU,
          theme: xU = "light",
          height: LU,
          minHeight: eU,
          maxHeight: bU,
          width: qU,
          minWidth: CU,
          maxWidth: vU,
          basicSetup: iU,
          placeholder: sU,
          indentWithTab: GU,
          editable: PU,
          readOnly: hU,
          root: EU,
          initialState: yU
        } = UU, cU = (0, aU.e)(UU, iF), zU = (0, gU.useRef)(null), {
          state: JU,
          view: SU,
          container: ZU,
          setContainer: jU
        } = CF({
          root: EU,
          value: pU,
          autoFocus: KU,
          theme: xU,
          height: LU,
          minHeight: eU,
          maxHeight: bU,
          width: qU,
          minWidth: CU,
          maxWidth: vU,
          basicSetup: iU,
          placeholder: sU,
          indentWithTab: GU,
          editable: PU,
          readOnly: hU,
          selection: nU,
          onChange: dU,
          onStatistics: AU,
          onCreateEditor: oU,
          onUpdate: WU,
          extensions: NU,
          initialState: yU
        });
        (0, gU.useImperativeHandle)(uU, (() => ({
          editor: zU.current,
          state: JU,
          view: SU
        })), [zU, ZU, JU, SU]);
        var QU = (0, gU.useCallback)((UU => {
          zU.current = UU, jU(UU)
        }), [jU]);
        if ("string" !== typeof pU) throw new Error("value must be typeof string but got " + typeof pU);
        var rU = "string" === typeof xU ? "cm-theme-" + xU : "cm-theme";
        return (0, vF.jsx)("div", (0, tU.c)({
          ref: QU,
          className: rU + (FU ? " " + FU : "")
        }, cU))
      }));
    sF.displayName = "CodeMirror";
    const GF = sF
  },
  56267: (UU, uU, FU) => {
    function tU() {
      var UU = arguments[0];
      "string" == typeof UU && (UU = document.createElement(UU));
      var uU = 1,
        FU = arguments[1];
      if (FU && "object" == typeof FU && null == FU.nodeType && !Array.isArray(FU)) {
        for (var tU in FU)
          if (Object.prototype.hasOwnProperty.call(FU, tU)) {
            var gU = FU[tU];
            "string" == typeof gU ? UU.setAttribute(tU, gU) : null != gU && (UU[tU] = gU)
          } uU++
      }
      for (; uU < arguments.length; uU++) aU(UU, arguments[uU]);
      return UU
    }

    function aU(UU, uU) {
      if ("string" == typeof uU) UU.appendChild(document.createTextNode(uU));
      else if (null == uU);
      else if (null != uU.nodeType) UU.appendChild(uU);
      else {
        if (!Array.isArray(uU)) throw new RangeError("Unsupported child node: " + uU);
        for (var FU = 0; FU < uU.length; FU++) aU(UU, uU[FU])
      }
    }
    FU.d(uU, {
      c: () => tU
    })
  },
  56258: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU
    });
    const tU = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      aU = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      gU = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class pU {
      constructor(UU, uU) {
        this.rules = [];
        let {
          finish: FU
        } = uU || {};

        function tU(UU) {
          return /^@/.test(UU) ? [UU] : UU.split(/,\s*/)
        }

        function aU(UU, uU, gU, pU) {
          let nU = [],
            NU = /^@(\w+)\b/.exec(UU[0]),
            dU = NU && "keyframes" == NU[1];
          if (NU && null == uU) return gU.push(UU[0] + ";");
          for (let FU in uU) {
            let pU = uU[FU];
            if (/&/.test(FU)) aU(FU.split(/,\s*/).map((uU => UU.map((UU => uU.replace(/&/, UU))))).reduce(((UU, uU) => UU.concat(uU))), pU, gU);
            else if (pU && "object" == typeof pU) {
              if (!NU) throw new RangeError("The value of a property (" + FU + ") should be a primitive value.");
              aU(tU(FU), pU, nU, dU)
            } else null != pU && nU.push(FU.replace(/_.*/, "").replace(/[A-Z]/g, (UU => "-" + UU.toLowerCase())) + ": " + pU + ";")
          }(nU.length || dU) && gU.push((!FU || NU || pU ? UU : UU.map(FU)).join(", ") + " {" + nU.join(" ") + "}")
        }
        for (let gU in UU) aU(tU(gU), UU[gU], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let UU = gU[tU] || 1;
        return gU[tU] = UU + 1, "\u037c" + UU.toString(36)
      }
      static mount(UU, uU, FU) {
        let tU = UU[aU],
          gU = FU && FU.nonce;
        tU ? gU && tU.setNonce(gU) : tU = new NU(UU, gU), tU.mount(Array.isArray(uU) ? uU : [uU], UU)
      }
    }
    let nU = new Map;
    class NU {
      constructor(UU, uU) {
        let FU = UU.ownerDocument || UU,
          tU = FU.defaultView;
        if (!UU.head && UU.adoptedStyleSheets && tU.CSSStyleSheet) {
          let uU = nU.get(FU);
          if (uU) return UU[aU] = uU;
          this.sheet = new tU.CSSStyleSheet, nU.set(FU, this)
        } else this.styleTag = FU.createElement("style"), uU && this.styleTag.setAttribute("nonce", uU);
        this.modules = [], UU[aU] = this
      }
      mount(UU, uU) {
        let FU = this.sheet,
          tU = 0,
          aU = 0;
        for (let gU = 0; gU < UU.length; gU++) {
          let uU = UU[gU],
            pU = this.modules.indexOf(uU);
          if (pU < aU && pU > -1 && (this.modules.splice(pU, 1), aU--, pU = -1), -1 == pU) {
            if (this.modules.splice(aU++, 0, uU), FU)
              for (let UU = 0; UU < uU.rules.length; UU++) FU.insertRule(uU.rules[UU], tU++)
          } else {
            for (; aU < pU;) tU += this.modules[aU++].rules.length;
            tU += uU.rules.length, aU++
          }
        }
        if (FU) uU.adoptedStyleSheets.indexOf(this.sheet) < 0 && (uU.adoptedStyleSheets = [this.sheet, ...uU.adoptedStyleSheets]);
        else {
          let UU = "";
          for (let uU = 0; uU < this.modules.length; uU++) UU += this.modules[uU].getRules() + "\n";
          this.styleTag.textContent = UU;
          let FU = uU.head || uU;
          this.styleTag.parentNode != FU && FU.insertBefore(this.styleTag, FU.firstChild)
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