export const id = 630;
export const ids = [630];
export const modules = {
  55108: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => iX,
      h: () => EX,
      k: () => eX,
      o: () => gV,
      p: () => zX,
      t: () => jV,
      w: () => bX
    });
    var tV = PV(55116),
      pV = PV(55119),
      fV = PV(55137);
    class IV {
      constructor(VV, XV, PV, tV) {
        this.state = VV, this.pos = XV, this.explicit = PV, this.view = tV, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(VV) {
        let XV = (0, fV.vb)(this.state).resolveInner(this.pos, -1);
        for (; XV && VV.indexOf(XV.name) < 0;) XV = XV.parent;
        return XV ? {
          from: XV.from,
          to: this.pos,
          text: this.state.sliceDoc(XV.from, this.pos),
          type: XV.type
        } : null
      }
      matchBefore(VV) {
        let XV = this.state.doc.lineAt(this.pos),
          PV = Math.max(XV.from, this.pos - 250),
          tV = XV.text.slice(PV - XV.from, this.pos - XV.from),
          pV = tV.search(bV(VV, !1));
        return pV < 0 ? null : {
          from: PV + pV,
          to: this.pos,
          text: tV.slice(pV)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(VV, XV, PV) {
        "abort" == VV && this.abortListeners && (this.abortListeners.push(XV), PV && PV.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function SV(VV) {
      let XV = Object.keys(VV).join(""),
        PV = /\w/.test(XV);
      return PV && (XV = XV.replace(/\w/g, "")), `[${PV?"\\w":""}${XV.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function gV(VV) {
      let XV = VV.map((VV => "string" == typeof VV ? {
          label: VV
        } : VV)),
        [PV, tV] = XV.every((VV => /^\w+$/.test(VV.label))) ? [/\w*$/, /\w+$/] : function(VV) {
          let XV = Object.create(null),
            PV = Object.create(null);
          for (let {
              label: pV
            }
            of VV) {
            XV[pV[0]] = !0;
            for (let VV = 1; VV < pV.length; VV++) PV[pV[VV]] = !0
          }
          let tV = SV(XV) + SV(PV) + "*$";
          return [new RegExp("^" + tV), new RegExp(tV)]
        }(XV);
      return VV => {
        let pV = VV.matchBefore(tV);
        return pV || VV.explicit ? {
          from: pV ? pV.from : VV.pos,
          options: XV,
          validFor: PV
        } : null
      }
    }

    function jV(VV, XV) {
      return PV => {
        for (let XV = (0, fV.vb)(PV.state).resolveInner(PV.pos, -1); XV; XV = XV.parent) {
          if (VV.indexOf(XV.name) > -1) return null;
          if (XV.type.isTop) break
        }
        return XV(PV)
      }
    }
    class ZV {
      constructor(VV, XV, PV, tV) {
        this.completion = VV, this.source = XV, this.match = PV, this.score = tV
      }
    }

    function cV(VV) {
      return VV.selection.main.from
    }

    function bV(VV, XV) {
      var PV;
      let {
        source: tV
      } = VV, pV = XV && "^" != tV[0], fV = "$" != tV[tV.length - 1];
      return pV || fV ? new RegExp(`${pV?"^":""}(?:${tV})${fV?"$":""}`, null !== (PV = VV.flags) && void 0 !== PV ? PV : VV.ignoreCase ? "i" : "") : VV
    }
    const kV = tV.b.define();

    function LV(VV, XV, PV, pV) {
      let {
        main: fV
      } = VV.selection, IV = PV - fV.from, SV = pV - fV.from;
      return {
        ...VV.changeByRange((gV => {
          if (gV != fV && PV != pV && VV.sliceDoc(gV.from + IV, gV.from + SV) != VV.sliceDoc(PV, pV)) return {
            range: gV
          };
          let jV = VV.toText(XV);
          return {
            changes: {
              from: gV.from + IV,
              to: pV == fV.from ? gV.to : gV.from + SV,
              insert: jV
            },
            range: tV.i.cursor(gV.from + IV + jV.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const TV = new WeakMap;

    function wV(VV) {
      if (!Array.isArray(VV)) return VV;
      let XV = TV.get(VV);
      return XV || TV.set(VV, XV = gV(VV)), XV
    }
    const nV = tV.I.define(),
      eV = tV.I.define();
    class sV {
      constructor(VV) {
        this.pattern = VV, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let XV = 0; XV < VV.length;) {
          let PV = (0, tV.V)(VV, XV),
            pV = (0, tV.W)(PV);
          this.chars.push(PV);
          let fV = VV.slice(XV, XV + pV),
            IV = fV.toUpperCase();
          this.folded.push((0, tV.V)(IV == fV ? fV.toLowerCase() : IV, 0)), XV += pV
        }
        this.astral = VV.length != this.chars.length
      }
      ret(VV, XV) {
        return this.score = VV, this.matched = XV, this
      }
      match(VV) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (VV.length < this.pattern.length) return null;
        let {
          chars: XV,
          folded: PV,
          any: pV,
          precise: fV,
          byWord: IV
        } = this;
        if (1 == XV.length) {
          let pV = (0, tV.V)(VV, 0),
            fV = (0, tV.W)(pV),
            IV = fV == VV.length ? 0 : -100;
          if (pV == XV[0]);
          else {
            if (pV != PV[0]) return null;
            IV += -200
          }
          return this.ret(IV, [0, fV])
        }
        let SV = VV.indexOf(this.pattern);
        if (0 == SV) return this.ret(VV.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let gV = XV.length,
          jV = 0;
        if (SV < 0) {
          for (let fV = 0, IV = Math.min(VV.length, 200); fV < IV && jV < gV;) {
            let IV = (0, tV.V)(VV, fV);
            IV != XV[jV] && IV != PV[jV] || (pV[jV++] = fV), fV += (0, tV.W)(IV)
          }
          if (jV < gV) return null
        }
        let ZV = 0,
          cV = 0,
          bV = !1,
          kV = 0,
          LV = -1,
          TV = -1,
          wV = /[a-z]/.test(VV),
          nV = !0;
        for (let eV = 0, sV = Math.min(VV.length, 200), YV = 0; eV < sV && cV < gV;) {
          let pV = (0, tV.V)(VV, eV);
          SV < 0 && (ZV < gV && pV == XV[ZV] && (fV[ZV++] = eV), kV < gV && (pV == XV[kV] || pV == PV[kV] ? (0 == kV && (LV = eV), TV = eV + 1, kV++) : kV = 0));
          let jV, sV = pV < 255 ? pV >= 48 && pV <= 57 || pV >= 97 && pV <= 122 ? 2 : pV >= 65 && pV <= 90 ? 1 : 0 : (jV = (0, tV.kb)(pV)) != jV.toLowerCase() ? 1 : jV != jV.toUpperCase() ? 2 : 0;
          (!eV || 1 == sV && wV || 0 == YV && 0 != sV) && (XV[cV] == pV || PV[cV] == pV && (bV = !0) ? IV[cV++] = eV : IV.length && (nV = !1)), YV = sV, eV += (0, tV.W)(pV)
        }
        return cV == gV && 0 == IV[0] && nV ? this.result((bV ? -200 : 0) - 100, IV, VV) : kV == gV && 0 == LV ? this.ret(-200 - VV.length + (TV == VV.length ? 0 : -100), [0, TV]) : SV > -1 ? this.ret(-700 - VV.length, [SV, SV + this.pattern.length]) : kV == gV ? this.ret(-900 - VV.length, [LV, TV]) : cV == gV ? this.result((bV ? -200 : 0) - 100 - 700 + (nV ? 0 : -1100), IV, VV) : 2 == XV.length ? null : this.result((pV[0] ? -700 : 0) - 200 - 1100, pV, VV)
      }
      result(VV, XV, PV) {
        let pV = [],
          fV = 0;
        for (let IV of XV) {
          let VV = IV + (this.astral ? (0, tV.W)((0, tV.V)(PV, IV)) : 1);
          fV && pV[fV - 1] == IV ? pV[fV - 1] = VV : (pV[fV++] = IV, pV[fV++] = VV)
        }
        return this.ret(VV - PV.length, pV)
      }
    }
    class YV {
      constructor(VV) {
        this.pattern = VV, this.matched = [], this.score = 0, this.folded = VV.toLowerCase()
      }
      match(VV) {
        if (VV.length < this.pattern.length) return null;
        let XV = VV.slice(0, this.pattern.length),
          PV = XV == this.pattern ? 0 : XV.toLowerCase() == this.folded ? -200 : null;
        return null == PV ? null : (this.matched = [0, XV.length], this.score = PV + (VV.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const UV = tV.q.define({
      combine: VV => (0, tV.Z)(VV, {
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
        positionInfo: lV,
        filterStrict: !1,
        compareCompletions: (VV, XV) => (VV.sortText || VV.label).localeCompare(XV.sortText || XV.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (VV, XV) => VV && XV,
        closeOnBlur: (VV, XV) => VV && XV,
        icons: (VV, XV) => VV && XV,
        tooltipClass: (VV, XV) => PV => CV(VV(PV), XV(PV)),
        optionClass: (VV, XV) => PV => CV(VV(PV), XV(PV)),
        addToOptions: (VV, XV) => VV.concat(XV),
        filterStrict: (VV, XV) => VV || XV
      })
    });

    function CV(VV, XV) {
      return VV ? XV ? VV + " " + XV : VV : XV
    }

    function lV(VV, XV, PV, tV, fV, IV) {
      let SV, gV, jV = VV.textDirection == pV.e.RTL,
        ZV = jV,
        cV = !1,
        bV = "top",
        kV = XV.left - fV.left,
        LV = fV.right - XV.right,
        TV = tV.right - tV.left,
        wV = tV.bottom - tV.top;
      if (ZV && kV < Math.min(TV, LV) ? ZV = !1 : !ZV && LV < Math.min(TV, kV) && (ZV = !0), TV <= (ZV ? kV : LV)) SV = Math.max(fV.top, Math.min(PV.top, fV.bottom - wV)) - XV.top, gV = Math.min(400, ZV ? kV : LV);
      else {
        cV = !0, gV = Math.min(400, (jV ? XV.right : fV.right - XV.left) - 30);
        let VV = fV.bottom - XV.bottom;
        VV >= wV || VV > XV.top ? SV = PV.bottom - XV.top : (bV = "bottom", SV = XV.bottom - PV.top)
      }
      return {
        style: `${bV}: ${SV/((XV.bottom-XV.top)/IV.offsetHeight)}px; max-width: ${gV/((XV.right-XV.left)/IV.offsetWidth)}px`,
        class: "cm-completionInfo-" + (cV ? jV ? "left-narrow" : "right-narrow" : ZV ? "left" : "right")
      }
    }
    const EV = tV.I.define();

    function OV(VV, XV, PV) {
      if (VV <= PV) return {
        from: 0,
        to: VV
      };
      if (XV < 0 && (XV = 0), XV <= VV >> 1) {
        let VV = Math.floor(XV / PV);
        return {
          from: VV * PV,
          to: (VV + 1) * PV
        }
      }
      let tV = Math.floor((VV - XV) / PV);
      return {
        from: VV - (tV + 1) * PV,
        to: VV - tV * PV
      }
    }
    class FV {
      constructor(VV, XV, PV) {
        this.view = VV, this.stateField = XV, this.applyCompletion = PV, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: VV => this.placeInfo(VV),
          key: this
        }, this.space = null, this.currentClass = "";
        let tV = VV.state.field(XV),
          {
            options: pV,
            selected: fV
          } = tV.open,
          IV = VV.state.facet(UV);
        this.optionContent = function(VV) {
          let XV = VV.addToOptions.slice();
          return VV.icons && XV.push({
            render(VV) {
              let XV = document.createElement("div");
              return XV.classList.add("cm-completionIcon"), VV.type && XV.classList.add(...VV.type.split(/\s+/g).map((VV => "cm-completionIcon-" + VV))), XV.setAttribute("aria-hidden", "true"), XV
            },
            position: 20
          }), XV.push({
            render(VV, XV, PV, tV) {
              let pV = document.createElement("span");
              pV.className = "cm-completionLabel";
              let fV = VV.displayLabel || VV.label,
                IV = 0;
              for (let SV = 0; SV < tV.length;) {
                let VV = tV[SV++],
                  XV = tV[SV++];
                VV > IV && pV.appendChild(document.createTextNode(fV.slice(IV, VV)));
                let PV = pV.appendChild(document.createElement("span"));
                PV.appendChild(document.createTextNode(fV.slice(VV, XV))), PV.className = "cm-completionMatchedText", IV = XV
              }
              return IV < fV.length && pV.appendChild(document.createTextNode(fV.slice(IV))), pV
            },
            position: 50
          }, {
            render(VV) {
              if (!VV.detail) return null;
              let XV = document.createElement("span");
              return XV.className = "cm-completionDetail", XV.textContent = VV.detail, XV
            },
            position: 80
          }), XV.sort(((VV, XV) => VV.position - XV.position)).map((VV => VV.render))
        }(IV), this.optionClass = IV.optionClass, this.tooltipClass = IV.tooltipClass, this.range = OV(pV.length, fV, IV.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(VV.state), this.dom.addEventListener("mousedown", (PV => {
          let {
            options: tV
          } = VV.state.field(XV).open;
          for (let XV, pV = PV.target; pV && pV != this.dom; pV = pV.parentNode)
            if ("LI" == pV.nodeName && (XV = /-(\d+)$/.exec(pV.id)) && +XV[1] < tV.length) return this.applyCompletion(VV, tV[+XV[1]]), void PV.preventDefault();
          if (PV.target == this.list) {
            let XV = this.list.classList.contains("cm-completionListIncompleteTop") && PV.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && PV.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != XV && (VV.dispatch({
              effects: EV.of(XV)
            }), PV.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (XV => {
          let PV = VV.state.field(this.stateField, !1);
          PV && PV.tooltip && VV.state.facet(UV).closeOnBlur && XV.relatedTarget != VV.contentDOM && VV.dispatch({
            effects: eV.of(null)
          })
        })), this.showOptions(pV, tV.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(VV, XV) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(VV, XV, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(VV) {
        var XV;
        let PV = VV.state.field(this.stateField),
          tV = VV.startState.field(this.stateField);
        if (this.updateTooltipClass(VV.state), PV != tV) {
          let {
            options: pV,
            selected: fV,
            disabled: IV
          } = PV.open;
          tV.open && tV.open.options == pV || (this.range = OV(pV.length, fV, VV.state.facet(UV).maxRenderedOptions), this.showOptions(pV, PV.id)), this.updateSel(), IV != (null === (XV = tV.open) || void 0 === XV ? void 0 : XV.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!IV)
        }
      }
      updateTooltipClass(VV) {
        let XV = this.tooltipClass(VV);
        if (XV != this.currentClass) {
          for (let VV of this.currentClass.split(" ")) VV && this.dom.classList.remove(VV);
          for (let VV of XV.split(" ")) VV && this.dom.classList.add(VV);
          this.currentClass = XV
        }
      }
      positioned(VV) {
        this.space = VV, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let VV = this.view.state.field(this.stateField),
          XV = VV.open;
        (XV.selected > -1 && XV.selected < this.range.from || XV.selected >= this.range.to) && (this.range = OV(XV.options.length, XV.selected, this.view.state.facet(UV).maxRenderedOptions), this.showOptions(XV.options, VV.id));
        let PV = this.updateSelectedOption(XV.selected);
        if (PV) {
          this.destroyInfo();
          let {
            completion: tV
          } = XV.options[XV.selected], {
            info: fV
          } = tV;
          if (!fV) return;
          let IV = "string" === typeof fV ? document.createTextNode(fV) : fV(tV);
          if (!IV) return;
          "then" in IV ? IV.then((XV => {
            XV && this.view.state.field(this.stateField, !1) == VV && this.addInfoPane(XV, tV)
          })).catch((VV => (0, pV.V)(this.view.state, VV, "completion info"))) : (this.addInfoPane(IV, tV), PV.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(VV, XV) {
        this.destroyInfo();
        let PV = this.info = document.createElement("div");
        if (PV.className = "cm-tooltip cm-completionInfo", PV.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != VV.nodeType) PV.appendChild(VV), this.infoDestroy = null;
        else {
          let {
            dom: XV,
            destroy: tV
          } = VV;
          PV.appendChild(XV), this.infoDestroy = tV || null
        }
        this.dom.appendChild(PV), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(VV) {
        let XV = null;
        for (let PV = this.list.firstChild, tV = this.range.from; PV; PV = PV.nextSibling, tV++) "LI" == PV.nodeName && PV.id ? tV == VV ? PV.hasAttribute("aria-selected") || (PV.setAttribute("aria-selected", "true"), XV = PV) : PV.hasAttribute("aria-selected") && (PV.removeAttribute("aria-selected"), PV.removeAttribute("aria-describedby")) : tV--;
        return XV && function(VV, XV) {
          let PV = VV.getBoundingClientRect(),
            tV = XV.getBoundingClientRect(),
            pV = PV.height / VV.offsetHeight;
          tV.top < PV.top ? VV.scrollTop -= (PV.top - tV.top) / pV : tV.bottom > PV.bottom && (VV.scrollTop += (tV.bottom - PV.bottom) / pV)
        }(this.list, XV), XV
      }
      measureInfo() {
        let VV = this.dom.querySelector("[aria-selected]");
        if (!VV || !this.info) return null;
        let XV = this.dom.getBoundingClientRect(),
          PV = this.info.getBoundingClientRect(),
          tV = VV.getBoundingClientRect(),
          pV = this.space;
        if (!pV) {
          let VV = this.dom.ownerDocument.documentElement;
          pV = {
            left: 0,
            top: 0,
            right: VV.clientWidth,
            bottom: VV.clientHeight
          }
        }
        return tV.top > Math.min(pV.bottom, XV.bottom) - 10 || tV.bottom < Math.max(pV.top, XV.top) + 10 ? null : this.view.state.facet(UV).positionInfo(this.view, XV, tV, PV, pV, this.dom)
      }
      placeInfo(VV) {
        this.info && (VV ? (VV.style && (this.info.style.cssText = VV.style), this.info.className = "cm-tooltip cm-completionInfo " + (VV.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(VV, XV, PV) {
        const tV = document.createElement("ul");
        tV.id = XV, tV.setAttribute("role", "listbox"), tV.setAttribute("aria-expanded", "true"), tV.setAttribute("aria-label", this.view.state.phrase("Completions")), tV.addEventListener("mousedown", (VV => {
          VV.target == tV && VV.preventDefault()
        }));
        let pV = null;
        for (let fV = PV.from; fV < PV.to; fV++) {
          let {
            completion: IV,
            match: SV
          } = VV[fV], {
            section: gV
          } = IV;
          if (gV) {
            let VV = "string" == typeof gV ? gV : gV.name;
            if (VV != pV && (fV > PV.from || 0 == PV.from))
              if (pV = VV, "string" != typeof gV && gV.header) tV.appendChild(gV.header(gV));
              else {
                tV.appendChild(document.createElement("completion-section")).textContent = VV
              }
          }
          const jV = tV.appendChild(document.createElement("li"));
          jV.id = XV + "-" + fV, jV.setAttribute("role", "option");
          let ZV = this.optionClass(IV);
          ZV && (jV.className = ZV);
          for (let VV of this.optionContent) {
            let XV = VV(IV, this.view.state, this.view, SV);
            XV && jV.appendChild(XV)
          }
        }
        return PV.from && tV.classList.add("cm-completionListIncompleteTop"), PV.to < VV.length && tV.classList.add("cm-completionListIncompleteBottom"), tV
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function KV(VV, XV) {
      return PV => new FV(PV, VV, XV)
    }

    function rV(VV) {
      return 100 * (VV.boost || 0) + (VV.apply ? 10 : 0) + (VV.info ? 5 : 0) + (VV.type ? 1 : 0)
    }
    class WV {
      constructor(VV, XV, PV, tV, pV, fV) {
        this.options = VV, this.attrs = XV, this.tooltip = PV, this.timestamp = tV, this.selected = pV, this.disabled = fV
      }
      setSelected(VV, XV) {
        return VV == this.selected || VV >= this.options.length ? this : new WV(this.options, zV(XV, VV), this.tooltip, this.timestamp, VV, this.disabled)
      }
      static build(VV, XV, PV, tV, pV, fV) {
        if (tV && !fV && VV.some((VV => VV.isPending))) return tV.setDisabled();
        let IV = function(VV, XV) {
          let PV = [],
            tV = null,
            pV = null,
            fV = VV => {
              PV.push(VV);
              let {
                section: XV
              } = VV.completion;
              if (XV) {
                tV || (tV = []);
                let VV = "string" == typeof XV ? XV : XV.name;
                tV.some((XV => XV.name == VV)) || tV.push("string" == typeof XV ? {
                  name: VV
                } : XV)
              }
            },
            IV = XV.facet(UV);
          for (let cV of VV)
            if (cV.hasResult()) {
              let VV = cV.result.getMatch;
              if (!1 === cV.result.filter)
                for (let XV of cV.result.options) fV(new ZV(XV, cV.source, VV ? VV(XV) : [], 1e9 - PV.length));
              else {
                let PV, tV = XV.sliceDoc(cV.from, cV.to),
                  SV = IV.filterStrict ? new YV(tV) : new sV(tV);
                for (let XV of cV.result.options)
                  if (PV = SV.match(XV.label)) {
                    let tV = XV.displayLabel ? VV ? VV(XV, PV.matched) : [] : PV.matched,
                      IV = PV.score + (XV.boost || 0);
                    if (fV(new ZV(XV, cV.source, tV, IV)), "object" == typeof XV.section && "dynamic" === XV.section.rank) {
                      let {
                        name: VV
                      } = XV.section;
                      pV || (pV = Object.create(null)), pV[VV] = Math.max(IV, pV[VV] || -1e9)
                    }
                  }
              }
            } if (tV) {
            let VV = Object.create(null),
              XV = 0,
              fV = (VV, XV) => ("dynamic" === VV.rank && "dynamic" === XV.rank ? pV[XV.name] - pV[VV.name] : 0) || ("number" == typeof VV.rank ? VV.rank : 1e9) - ("number" == typeof XV.rank ? XV.rank : 1e9) || (VV.name < XV.name ? -1 : 1);
            for (let PV of tV.sort(fV)) XV -= 1e5, VV[PV.name] = XV;
            for (let tV of PV) {
              let {
                section: XV
              } = tV.completion;
              XV && (tV.score += VV["string" == typeof XV ? XV : XV.name])
            }
          }
          let SV = [],
            gV = null,
            jV = IV.compareCompletions;
          for (let ZV of PV.sort(((VV, XV) => XV.score - VV.score || jV(VV.completion, XV.completion)))) {
            let VV = ZV.completion;
            !gV || gV.label != VV.label || gV.detail != VV.detail || null != gV.type && null != VV.type && gV.type != VV.type || gV.apply != VV.apply || gV.boost != VV.boost ? SV.push(ZV) : rV(ZV.completion) > rV(gV) && (SV[SV.length - 1] = ZV), gV = ZV.completion
          }
          return SV
        }(VV, XV);
        if (!IV.length) return tV && VV.some((VV => VV.isPending)) ? tV.setDisabled() : null;
        let SV = XV.facet(UV).selectOnOpen ? 0 : -1;
        if (tV && tV.selected != SV && -1 != tV.selected) {
          let VV = tV.options[tV.selected].completion;
          for (let XV = 0; XV < IV.length; XV++)
            if (IV[XV].completion == VV) {
              SV = XV;
              break
            }
        }
        return new WV(IV, zV(PV, SV), {
          pos: VV.reduce(((VV, XV) => XV.hasResult() ? Math.min(VV, XV.from) : VV), 1e8),
          create: qV,
          above: pV.aboveCursor
        }, tV ? tV.timestamp : Date.now(), SV, !1)
      }
      map(VV) {
        return new WV(this.options, this.attrs, {
          ...this.tooltip,
          pos: VV.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new WV(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class dV {
      constructor(VV, XV, PV) {
        this.active = VV, this.id = XV, this.open = PV
      }
      static start() {
        return new dV(uV, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(VV) {
        let {
          state: XV
        } = VV, PV = XV.facet(UV), tV = (PV.override || XV.languageDataAt("autocomplete", cV(XV)).map(wV)).map((XV => (this.active.find((VV => VV.source == XV)) || new DV(XV, this.active.some((VV => 0 != VV.state)) ? 1 : 0)).update(VV, PV)));
        tV.length == this.active.length && tV.every(((VV, XV) => VV == this.active[XV])) && (tV = this.active);
        let pV = this.open,
          fV = VV.effects.some((VV => VV.is(QV)));
        pV && VV.docChanged && (pV = pV.map(VV.changes)), VV.selection || tV.some((XV => XV.hasResult() && VV.changes.touchesRange(XV.from, XV.to))) || ! function(VV, XV) {
          if (VV == XV) return !0;
          for (let PV = 0, tV = 0;;) {
            for (; PV < VV.length && !VV[PV].hasResult();) PV++;
            for (; tV < XV.length && !XV[tV].hasResult();) tV++;
            let pV = PV == VV.length,
              fV = tV == XV.length;
            if (pV || fV) return pV == fV;
            if (VV[PV++].result != XV[tV++].result) return !1
          }
        }(tV, this.active) || fV ? pV = WV.build(tV, XV, this.id, pV, PV, fV) : pV && pV.disabled && !tV.some((VV => VV.isPending)) && (pV = null), !pV && tV.every((VV => !VV.isPending)) && tV.some((VV => VV.hasResult())) && (tV = tV.map((VV => VV.hasResult() ? new DV(VV.source, 0) : VV)));
        for (let IV of VV.effects) IV.is(EV) && (pV = pV && pV.setSelected(IV.value, this.id));
        return tV == this.active && pV == this.open ? this : new dV(tV, this.id, pV)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? aV : iV
      }
    }
    const aV = {
        "aria-autocomplete": "list"
      },
      iV = {};

    function zV(VV, XV) {
      let PV = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": VV
      };
      return XV > -1 && (PV["aria-activedescendant"] = VV + "-" + XV), PV
    }
    const uV = [];

    function vV(VV, XV) {
      if (VV.isUserEvent("input.complete")) {
        let PV = VV.annotation(kV);
        if (PV && XV.activateOnCompletion(PV)) return 12
      }
      let PV = VV.isUserEvent("input.type");
      return PV && XV.activateOnTyping ? 5 : PV ? 1 : VV.isUserEvent("delete.backward") ? 2 : VV.selection ? 8 : VV.docChanged ? 16 : 0
    }
    class DV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = VV, this.state = XV, this.explicit = PV
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(VV, XV) {
        let PV = vV(VV, XV),
          tV = this;
        (8 & PV || 16 & PV && this.touches(VV)) && (tV = new DV(tV.source, 0)), 4 & PV && 0 == tV.state && (tV = new DV(this.source, 1)), tV = tV.updateFor(VV, PV);
        for (let pV of VV.effects)
          if (pV.is(nV)) tV = new DV(tV.source, 1, pV.value);
          else if (pV.is(eV)) tV = new DV(tV.source, 0);
        else if (pV.is(QV))
          for (let VV of pV.value) VV.source == tV.source && (tV = VV);
        return tV
      }
      updateFor(VV, XV) {
        return this.map(VV.changes)
      }
      map(VV) {
        return this
      }
      touches(VV) {
        return VV.changes.touchesRange(cV(VV.state))
      }
    }
    class BV extends DV {
      constructor(VV, XV, PV, tV, pV, fV) {
        super(VV, 3, XV), this.limit = PV, this.result = tV, this.from = pV, this.to = fV
      }
      hasResult() {
        return !0
      }
      updateFor(VV, XV) {
        var PV;
        if (!(3 & XV)) return this.map(VV.changes);
        let tV = this.result;
        tV.map && !VV.changes.empty && (tV = tV.map(tV, VV.changes));
        let pV = VV.changes.mapPos(this.from),
          fV = VV.changes.mapPos(this.to, 1),
          SV = cV(VV.state);
        if (SV > fV || !tV || 2 & XV && (cV(VV.startState) == this.from || SV < this.limit)) return new DV(this.source, 4 & XV ? 1 : 0);
        let gV = VV.changes.mapPos(this.limit);
        return function(VV, XV, PV, tV) {
          if (!VV) return !1;
          let pV = XV.sliceDoc(PV, tV);
          return "function" == typeof VV ? VV(pV, PV, tV, XV) : bV(VV, !0).test(pV)
        }(tV.validFor, VV.state, pV, fV) ? new BV(this.source, this.explicit, gV, tV, pV, fV) : tV.update && (tV = tV.update(tV, pV, fV, new IV(VV.state, SV, !1))) ? new BV(this.source, this.explicit, gV, tV, tV.from, null !== (PV = tV.to) && void 0 !== PV ? PV : cV(VV.state)) : new DV(this.source, 1, this.explicit)
      }
      map(VV) {
        if (VV.empty) return this;
        return (this.result.map ? this.result.map(this.result, VV) : this.result) ? new BV(this.source, this.explicit, VV.mapPos(this.limit), this.result, VV.mapPos(this.from), VV.mapPos(this.to, 1)) : new DV(this.source, 0)
      }
      touches(VV) {
        return VV.changes.touchesRange(this.from, this.to)
      }
    }
    const QV = tV.I.define({
        map: (VV, XV) => VV.map((VV => VV.map(XV)))
      }),
      oV = tV.M.define({
        create: () => dV.start(),
        update: (VV, XV) => VV.update(XV),
        provide: VV => [pV.hb.from(VV, (VV => VV.tooltip)), pV.h.contentAttributes.from(VV, (VV => VV.attrs))]
      });

    function hV(VV, XV) {
      const PV = XV.completion.apply || XV.completion.label;
      let tV = VV.state.field(oV).active.find((VV => VV.source == XV.source));
      return tV instanceof BV && ("string" == typeof PV ? VV.dispatch({
        ...LV(VV.state, PV, tV.from, tV.to),
        annotations: kV.of(XV.completion)
      }) : PV(VV, XV.completion, tV.from, tV.to), !0)
    }
    const qV = KV(oV, hV);

    function GV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return PV => {
        let tV = PV.state.field(oV, !1);
        if (!tV || !tV.open || tV.open.disabled || Date.now() - tV.open.timestamp < PV.state.facet(UV).interactionDelay) return !1;
        let fV, IV = 1;
        "page" == XV && (fV = (0, pV.C)(PV, tV.open.tooltip)) && (IV = Math.max(2, Math.floor(fV.dom.offsetHeight / fV.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: SV
        } = tV.open.options, gV = tV.open.selected > -1 ? tV.open.selected + IV * (VV ? 1 : -1) : VV ? 0 : SV - 1;
        return gV < 0 ? gV = "page" == XV ? 0 : SV - 1 : gV >= SV && (gV = "page" == XV ? SV - 1 : 0), PV.dispatch({
          effects: EV.of(gV)
        }), !0
      }
    }
    const JV = VV => !!VV.state.field(oV, !1) && (VV.dispatch({
      effects: nV.of(!0)
    }), !0);
    class NV {
      constructor(VV, XV) {
        this.active = VV, this.context = XV, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const RV = pV.m.fromClass(class {
        constructor(VV) {
          this.view = VV, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let XV of VV.state.field(oV).active) XV.isPending && this.startQuery(XV)
        }
        update(VV) {
          let XV = VV.state.field(oV),
            PV = VV.state.facet(UV);
          if (!VV.selectionSet && !VV.docChanged && VV.startState.field(oV) == XV) return;
          let tV = VV.transactions.some((VV => {
            let XV = vV(VV, PV);
            return 8 & XV || (VV.selection || VV.docChanged) && !(3 & XV)
          }));
          for (let SV = 0; SV < this.running.length; SV++) {
            let XV = this.running[SV];
            if (tV || XV.context.abortOnDocChange && VV.docChanged || XV.updates.length + VV.transactions.length > 50 && Date.now() - XV.time > 1e3) {
              for (let VV of XV.context.abortListeners) try {
                VV()
              } catch (IV) {
                (0, pV.V)(this.view.state, IV)
              }
              XV.context.abortListeners = null, this.running.splice(SV--, 1)
            } else XV.updates.push(...VV.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), VV.transactions.some((VV => VV.effects.some((VV => VV.is(nV))))) && (this.pendingStart = !0);
          let fV = this.pendingStart ? 50 : PV.activateOnTypingDelay;
          if (this.debounceUpdate = XV.active.some((VV => VV.isPending && !this.running.some((XV => XV.active.source == VV.source)))) ? setTimeout((() => this.startUpdate()), fV) : -1, 0 != this.composing)
            for (let pV of VV.transactions) pV.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && pV.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: VV
          } = this.view, XV = VV.field(oV);
          for (let PV of XV.active) PV.isPending && !this.running.some((VV => VV.active.source == PV.source)) && this.startQuery(PV);
          this.running.length && XV.open && XV.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(UV).updateSyncTime))
        }
        startQuery(VV) {
          let {
            state: XV
          } = this.view, PV = cV(XV), tV = new IV(XV, PV, VV.explicit, this.view), fV = new NV(VV, tV);
          this.running.push(fV), Promise.resolve(VV.source(tV)).then((VV => {
            fV.context.aborted || (fV.done = VV || null, this.scheduleAccept())
          }), (VV => {
            this.view.dispatch({
              effects: eV.of(null)
            }), (0, pV.V)(this.view.state, VV)
          }))
        }
        scheduleAccept() {
          this.running.every((VV => void 0 !== VV.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(UV).updateSyncTime))
        }
        accept() {
          var VV;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let XV = [],
            PV = this.view.state.facet(UV),
            tV = this.view.state.field(oV);
          for (let pV = 0; pV < this.running.length; pV++) {
            let fV = this.running[pV];
            if (void 0 === fV.done) continue;
            if (this.running.splice(pV--, 1), fV.done) {
              let tV = cV(fV.updates.length ? fV.updates[0].startState : this.view.state),
                pV = Math.min(tV, fV.done.from + (fV.active.explicit ? 0 : 1)),
                IV = new BV(fV.active.source, fV.active.explicit, pV, fV.done, fV.done.from, null !== (VV = fV.done.to) && void 0 !== VV ? VV : tV);
              for (let VV of fV.updates) IV = IV.update(VV, PV);
              if (IV.hasResult()) {
                XV.push(IV);
                continue
              }
            }
            let IV = tV.active.find((VV => VV.source == fV.active.source));
            if (IV && IV.isPending)
              if (null == fV.done) {
                let VV = new DV(fV.active.source, 0);
                for (let XV of fV.updates) VV = VV.update(XV, PV);
                VV.isPending || XV.push(VV)
              } else this.startQuery(IV)
          }(XV.length || tV.open && tV.open.disabled) && this.view.dispatch({
            effects: QV.of(XV)
          })
        }
      }, {
        eventHandlers: {
          blur(VV) {
            let XV = this.view.state.field(oV, !1);
            if (XV && XV.tooltip && this.view.state.facet(UV).closeOnBlur) {
              let PV = XV.open && (0, pV.C)(this.view, XV.open.tooltip);
              PV && PV.dom.contains(VV.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: eV.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: nV.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      MV = "object" == typeof navigator && /Win/.test(navigator.platform),
      AV = tV.v.highest(pV.h.domEventHandlers({
        keydown(VV, XV) {
          let PV = XV.state.field(oV, !1);
          if (!PV || !PV.open || PV.open.disabled || PV.open.selected < 0 || VV.key.length > 1 || VV.ctrlKey && (!MV || !VV.altKey) || VV.metaKey) return !1;
          let tV = PV.open.options[PV.open.selected],
            pV = PV.active.find((VV => VV.source == tV.source)),
            fV = tV.completion.commitCharacters || pV.result.commitCharacters;
          return fV && fV.indexOf(VV.key) > -1 && hV(XV, tV), !1
        }
      })),
      yV = pV.h.baseTheme({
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
    class xV {
      constructor(VV, XV, PV, tV) {
        this.field = VV, this.line = XV, this.from = PV, this.to = tV
      }
    }
    class HV {
      constructor(VV, XV, PV) {
        this.field = VV, this.from = XV, this.to = PV
      }
      map(VV) {
        let XV = VV.mapPos(this.from, -1, tV.r.TrackDel),
          PV = VV.mapPos(this.to, 1, tV.r.TrackDel);
        return null == XV || null == PV ? null : new HV(this.field, XV, PV)
      }
    }
    class mV {
      constructor(VV, XV) {
        this.lines = VV, this.fieldPositions = XV
      }
      instantiate(VV, XV) {
        let PV = [],
          tV = [XV],
          pV = VV.doc.lineAt(XV),
          IV = /^\s*/.exec(pV.text)[0];
        for (let gV of this.lines) {
          if (PV.length) {
            let PV = IV,
              pV = /^\t*/.exec(gV)[0].length;
            for (let XV = 0; XV < pV; XV++) PV += VV.facet(fV.db);
            tV.push(XV + PV.length - pV), gV = PV + gV.slice(pV)
          }
          PV.push(gV), XV += gV.length + 1
        }
        let SV = this.fieldPositions.map((VV => new HV(VV.field, tV[VV.line] + VV.from, tV[VV.line] + VV.to)));
        return {
          text: PV,
          Lw: SV
        }
      }
      static parse(VV) {
        let XV, PV = [],
          tV = [],
          pV = [];
        for (let fV of VV.split(/\r\n?|\n/)) {
          for (; XV = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(fV);) {
            let VV = XV[1] ? +XV[1] : null,
              IV = XV[2] || XV[3] || "",
              SV = -1,
              gV = IV.replace(/\\[{}]/g, (VV => VV[1]));
            for (let XV = 0; XV < PV.length; XV++)(null != VV ? PV[XV].seq == VV : gV && PV[XV].name == gV) && (SV = XV);
            if (SV < 0) {
              let XV = 0;
              for (; XV < PV.length && (null == VV || null != PV[XV].seq && PV[XV].seq < VV);) XV++;
              PV.splice(XV, 0, {
                seq: VV,
                name: gV
              }), SV = XV;
              for (let VV of pV) VV.field >= SV && VV.field++
            }
            for (let PV of pV)
              if (PV.line == tV.length && PV.from > XV.index) {
                let VV = XV[2] ? 3 + (XV[1] || "").length : 2;
                PV.from -= VV, PV.to -= VV
              } pV.push(new xV(SV, tV.length, XV.index, XV.index + gV.length)), fV = fV.slice(0, XV.index) + IV + fV.slice(XV.index + XV[0].length)
          }
          fV = fV.replace(/\\([{}])/g, ((VV, XV, PV) => {
            for (let fV of pV) fV.line == tV.length && fV.from > PV && (fV.from--, fV.to--);
            return XV
          })), tV.push(fV)
        }
        return new mV(tV, pV)
      }
    }
    let VX = pV.b.widget({
        widget: new class extends pV.n {
          toDOM() {
            let VV = document.createElement("span");
            return VV.className = "cm-snippetFieldPosition", VV
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      XX = pV.b.mark({
        class: "cm-snippetField"
      });
    class PX {
      constructor(VV, XV) {
        this.Lw = VV, this.active = XV, this.deco = pV.b.set(VV.map((VV => (VV.from == VV.to ? VX : XX).range(VV.from, VV.to))), !0)
      }
      map(VV) {
        let XV = [];
        for (let PV of this.Lw) {
          let tV = PV.map(VV);
          if (!tV) return null;
          XV.push(tV)
        }
        return new PX(XV, this.active)
      }
      selectionInsideField(VV) {
        return VV.Lw.every((VV => this.Lw.some((XV => XV.field == this.active && XV.from <= VV.from && XV.to >= VV.to))))
      }
    }
    const tX = tV.I.define({
        map: (VV, XV) => VV && VV.map(XV)
      }),
      pX = tV.I.define(),
      fX = tV.M.define({
        create: () => null,
        update(VV, XV) {
          for (let PV of XV.effects) {
            if (PV.is(tX)) return PV.value;
            if (PV.is(pX) && VV) return new PX(VV.Lw, PV.value)
          }
          return VV && XV.docChanged && (VV = VV.map(XV.changes)), VV && XV.selection && !VV.selectionInsideField(XV.selection) && (VV = null), VV
        },
        provide: VV => pV.h.UX.from(VV, (VV => VV ? VV.deco : pV.b.none))
      });

    function IX(VV, XV) {
      return tV.i.create(VV.filter((VV => VV.field == XV)).map((VV => tV.i.range(VV.from, VV.to))))
    }

    function SX(VV) {
      let XV = mV.parse(VV);
      return (VV, PV, pV, fV) => {
        let {
          text: IV,
          Lw: SV
        } = XV.instantiate(VV.state, pV), {
          main: gV
        } = VV.state.selection, jV = {
          changes: {
            from: pV,
            to: fV == gV.from ? gV.to : fV,
            insert: tV.Q.of(IV)
          },
          scrollIntoView: !0,
          annotations: PV ? [kV.of(PV), tV.R.userEvent.of("input.complete")] : void 0
        };
        if (SV.length && (jV.selection = IX(SV, 0)), SV.some((VV => VV.field > 0))) {
          let XV = new PX(SV, 0),
            PV = jV.effects = [tX.of(XV)];
          void 0 === VV.state.field(fX, !1) && PV.push(tV.I.appendConfig.of([fX, cX, kX, yV]))
        }
        VV.dispatch(VV.state.update(jV))
      }
    }

    function gX(VV) {
      return XV => {
        let {
          state: PV,
          dispatch: tV
        } = XV, pV = PV.field(fX, !1);
        if (!pV || VV < 0 && 0 == pV.active) return !1;
        let fV = pV.active + VV,
          IV = VV > 0 && !pV.Lw.some((XV => XV.field == fV + VV));
        return tV(PV.update({
          selection: IX(pV.Lw, fV),
          effects: tX.of(IV ? null : new PX(pV.Lw, fV)),
          scrollIntoView: !0
        })), !0
      }
    }
    const jX = [{
        key: "Tab",
        run: gX(1),
        shift: gX(-1)
      }, {
        key: "Escape",
        run: VV => {
          let {
            state: XV,
            dispatch: PV
          } = VV;
          return !!XV.field(fX, !1) && (PV(XV.update({
            effects: tX.of(null)
          })), !0)
        }
      }],
      ZX = tV.q.define({
        combine: VV => VV.length ? VV[0] : jX
      }),
      cX = tV.v.highest(pV.R.compute([ZX], (VV => VV.facet(ZX))));

    function bX(VV, XV) {
      return {
        ...XV,
        apply: SX(VV)
      }
    }
    const kX = pV.h.domEventHandlers({
      mousedown(VV, XV) {
        let PV, tV = XV.state.field(fX, !1);
        if (!tV || null == (PV = XV.posAtCoords({
            x: VV.clientX,
            y: VV.clientY
          }))) return !1;
        let pV = tV.Lw.find((VV => VV.from <= PV && VV.to >= PV));
        return !(!pV || pV.field == tV.active) && (XV.dispatch({
          selection: IX(tV.Lw, pV.field),
          effects: tX.of(tV.Lw.some((VV => VV.field > pV.field)) ? new PX(tV.Lw, pV.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const LX = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      TX = tV.I.define({
        map(VV, XV) {
          let PV = XV.mapPos(VV, -1, tV.r.TrackAfter);
          return null == PV ? void 0 : PV
        }
      }),
      wX = new class extends tV.G {};
    wX.startSide = 1, wX.endSide = -1;
    const nX = tV.M.define({
      create: () => tV.C.empty,
      update(VV, XV) {
        if (VV = VV.map(XV.changes), XV.selection) {
          let PV = XV.state.doc.lineAt(XV.selection.main.head);
          VV = VV.update({
            filter: VV => VV >= PV.from && VV <= PV.to
          })
        }
        for (let PV of XV.effects) PV.is(TX) && (VV = VV.update({
          add: [wX.range(PV.value, PV.value + 1)]
        }));
        return VV
      }
    });

    function eX() {
      return [lX, nX]
    }
    const sX = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function YX(VV) {
      for (let XV = 0; XV < 16; XV += 2)
        if (sX.charCodeAt(XV) == VV) return sX.charAt(XV + 1);
      return (0, tV.kb)(VV < 128 ? VV : VV + 1)
    }

    function UX(VV, XV) {
      return VV.languageDataAt("closeBrackets", XV)[0] || LX
    }
    const CX = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      lX = pV.h.inputHandler.of(((VV, XV, PV, pV) => {
        if ((CX ? VV.composing : VV.compositionStarted) || VV.state.readOnly) return !1;
        let fV = VV.state.selection.main;
        if (pV.length > 2 || 2 == pV.length && 1 == (0, tV.W)((0, tV.V)(pV, 0)) || XV != fV.from || PV != fV.to) return !1;
        let IV = function(VV, XV) {
          let PV = UX(VV, VV.selection.main.head),
            pV = PV.brackets || LX.brackets;
          for (let fV of pV) {
            let IV = YX((0, tV.V)(fV, 0));
            if (XV == fV) return IV == fV ? WX(VV, fV, pV.indexOf(fV + fV + fV) > -1, PV) : KX(VV, fV, IV, PV.before || LX.before);
            if (XV == IV && OX(VV, VV.selection.main.from)) return rX(VV, fV, IV)
          }
          return null
        }(VV.state, pV);
        return !!IV && (VV.dispatch(IV), !0)
      })),
      EX = [{
        key: "Backspace",
        run: VV => {
          let {
            state: XV,
            dispatch: PV
          } = VV;
          if (XV.readOnly) return !1;
          let pV = UX(XV, XV.selection.main.head).brackets || LX.brackets,
            fV = null,
            IV = XV.changeByRange((VV => {
              if (VV.empty) {
                let PV = function(VV, XV) {
                  let PV = VV.sliceString(XV - 2, XV);
                  return (0, tV.W)((0, tV.V)(PV, 0)) == PV.length ? PV : PV.slice(1)
                }(XV.doc, VV.head);
                for (let fV of pV)
                  if (fV == PV && FX(XV.doc, VV.head) == YX((0, tV.V)(fV, 0))) return {
                    changes: {
                      from: VV.head - fV.length,
                      to: VV.head + fV.length
                    },
                    range: tV.i.cursor(VV.head - fV.length)
                  }
              }
              return {
                range: fV = VV
              }
            }));
          return fV || PV(XV.update(IV, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !fV
        }
      }];

    function OX(VV, XV) {
      let PV = !1;
      return VV.field(nX).between(0, VV.doc.length, (VV => {
        VV == XV && (PV = !0)
      })), PV
    }

    function FX(VV, XV) {
      let PV = VV.sliceString(XV, XV + 2);
      return PV.slice(0, (0, tV.W)((0, tV.V)(PV, 0)))
    }

    function KX(VV, XV, PV, pV) {
      let fV = null,
        IV = VV.changeByRange((IV => {
          if (!IV.empty) return {
            changes: [{
              insert: XV,
              from: IV.from
            }, {
              insert: PV,
              from: IV.to
            }],
            effects: TX.of(IV.to + XV.length),
            range: tV.i.range(IV.anchor + XV.length, IV.head + XV.length)
          };
          let SV = FX(VV.doc, IV.head);
          return !SV || /\s/.test(SV) || pV.indexOf(SV) > -1 ? {
            changes: {
              insert: XV + PV,
              from: IV.head
            },
            effects: TX.of(IV.head + XV.length),
            range: tV.i.cursor(IV.head + XV.length)
          } : {
            range: fV = IV
          }
        }));
      return fV ? null : VV.update(IV, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function rX(VV, XV, PV) {
      let pV = null,
        fV = VV.changeByRange((XV => XV.empty && FX(VV.doc, XV.head) == PV ? {
          changes: {
            from: XV.head,
            to: XV.head + PV.length,
            insert: PV
          },
          range: tV.i.cursor(XV.head + PV.length)
        } : pV = {
          range: XV
        }));
      return pV ? null : VV.update(fV, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function WX(VV, XV, PV, pV) {
      let IV = pV.stringPrefixes || LX.stringPrefixes,
        SV = null,
        gV = VV.changeByRange((pV => {
          if (!pV.empty) return {
            changes: [{
              insert: XV,
              from: pV.from
            }, {
              insert: XV,
              from: pV.to
            }],
            effects: TX.of(pV.to + XV.length),
            range: tV.i.range(pV.anchor + XV.length, pV.head + XV.length)
          };
          let gV, jV = pV.head,
            ZV = FX(VV.doc, jV);
          if (ZV == XV) {
            if (dX(VV, jV)) return {
              changes: {
                insert: XV + XV,
                from: jV
              },
              effects: TX.of(jV + XV.length),
              range: tV.i.cursor(jV + XV.length)
            };
            if (OX(VV, jV)) {
              let pV = PV && VV.sliceDoc(jV, jV + 3 * XV.length) == XV + XV + XV ? XV + XV + XV : XV;
              return {
                changes: {
                  from: jV,
                  to: jV + pV.length,
                  insert: pV
                },
                range: tV.i.cursor(jV + pV.length)
              }
            }
          } else {
            if (PV && VV.sliceDoc(jV - 2 * XV.length, jV) == XV + XV && (gV = aX(VV, jV - 2 * XV.length, IV)) > -1 && dX(VV, gV)) return {
              changes: {
                insert: XV + XV + XV + XV,
                from: jV
              },
              effects: TX.of(jV + XV.length),
              range: tV.i.cursor(jV + XV.length)
            };
            if (VV.charCategorizer(jV)(ZV) != tV.e.Word && aX(VV, jV, IV) > -1 && ! function(VV, XV, PV, tV) {
                let pV = (0, fV.vb)(VV).resolveInner(XV, -1),
                  IV = tV.reduce(((VV, XV) => Math.max(VV, XV.length)), 0);
                for (let fV = 0; fV < 5; fV++) {
                  let fV = VV.sliceDoc(pV.from, Math.min(pV.to, pV.from + PV.length + IV)),
                    SV = fV.indexOf(PV);
                  if (!SV || SV > -1 && tV.indexOf(fV.slice(0, SV)) > -1) {
                    let XV = pV.firstChild;
                    for (; XV && XV.from == pV.from && XV.to - XV.from > PV.length + SV;) {
                      if (VV.sliceDoc(XV.to - PV.length, XV.to) == PV) return !1;
                      XV = XV.firstChild
                    }
                    return !0
                  }
                  let gV = pV.to == XV && pV.parent;
                  if (!gV) break;
                  pV = gV
                }
                return !1
              }(VV, jV, XV, IV)) return {
              changes: {
                insert: XV + XV,
                from: jV
              },
              effects: TX.of(jV + XV.length),
              range: tV.i.cursor(jV + XV.length)
            }
          }
          return {
            range: SV = pV
          }
        }));
      return SV ? null : VV.update(gV, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function dX(VV, XV) {
      let PV = (0, fV.vb)(VV).resolveInner(XV + 1);
      return PV.parent && PV.from == XV
    }

    function aX(VV, XV, PV) {
      let pV = VV.charCategorizer(XV);
      if (pV(VV.sliceDoc(XV - 1, XV)) != tV.e.Word) return XV;
      for (let fV of PV) {
        let PV = XV - fV.length;
        if (VV.sliceDoc(PV, XV) == fV && pV(VV.sliceDoc(PV - 1, PV)) != tV.e.Word) return PV
      }
      return -1
    }

    function iX() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [AV, oV, UV.of(VV), RV, uX, yV]
    }
    const zX = [{
        key: "Ctrl-Space",
        run: JV
      }, {
        mac: "Alt-`",
        run: JV
      }, {
        mac: "Alt-i",
        run: JV
      }, {
        key: "Escape",
        run: VV => {
          let XV = VV.state.field(oV, !1);
          return !(!XV || !XV.active.some((VV => 0 != VV.state))) && (VV.dispatch({
            effects: eV.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: GV(!0)
      }, {
        key: "ArrowUp",
        run: GV(!1)
      }, {
        key: "PageDown",
        run: GV(!0, "page")
      }, {
        key: "PageUp",
        run: GV(!1, "page")
      }, {
        key: "Enter",
        run: VV => {
          let XV = VV.state.field(oV, !1);
          return !(VV.state.readOnly || !XV || !XV.open || XV.open.selected < 0 || XV.open.disabled || Date.now() - XV.open.timestamp < VV.state.facet(UV).interactionDelay) && hV(VV, XV.open.options[XV.open.selected])
        }
      }],
      uX = tV.v.highest(pV.R.computeN([UV], (VV => VV.facet(UV).defaultKeymap ? [zX] : [])))
  },
  55251: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => jV,
      d: () => bV,
      e: () => ZV,
      g: () => cV
    });
    var tV = PV(55116);
    class pV {
      constructor(VV, XV, PV, tV) {
        this.origin = VV, this.changes = XV, this.effects = PV, this.clientID = tV
      }
    }
    class fV {
      constructor(VV, XV) {
        this.version = VV, this.unconfirmed = XV
      }
    }
    const IV = tV.q.define({
        combine(VV) {
          let XV = (0, tV.Z)(VV, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: VV => VV
          });
          return null == XV.clientID && (XV.clientID = VV.length && VV[0].generatedID || ""), XV
        }
      }),
      SV = tV.b.define(),
      gV = tV.M.define({
        create: VV => new fV(VV.facet(IV).startVersion, []),
        update(VV, XV) {
          let PV = XV.annotation(SV);
          if (PV) return PV;
          let {
            sharedEffects: tV,
            clientID: gV
          } = XV.startState.facet(IV), jV = tV(XV);
          return jV.length || !XV.changes.empty ? new fV(VV.version, VV.unconfirmed.concat(new pV(XV, XV.changes, jV, gV))) : VV
        }
      });

    function jV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [gV, IV.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, VV))]
    }

    function ZV(VV, XV) {
      let {
        version: PV,
        unconfirmed: jV
      } = VV.field(gV), {
        clientID: ZV
      } = VV.facet(IV);
      PV += XV.length;
      let cV = [],
        bV = null,
        kV = 0;
      for (let pV of XV) {
        let VV = kV < jV.length ? jV[kV] : null;
        VV && VV.clientID == pV.clientID ? (bV && (bV = bV.map(VV.changes, !0)), cV = tV.I.mapEffects(cV, pV.changes), kV++) : (cV = tV.I.mapEffects(cV, pV.changes), pV.effects && (cV = cV.concat(pV.effects)), bV = bV ? bV.compose(pV.changes) : pV.changes)
      }
      if (kV && (jV = jV.slice(kV)), jV.length && (bV && (jV = jV.map((VV => {
          let XV = VV.changes.map(bV);
          return bV = bV.map(VV.changes, !0), new pV(VV.origin, XV, tV.I.mapEffects(VV.effects, bV), ZV)
        }))), cV.length)) {
        let VV = jV.reduce(((VV, XV) => VV.compose(XV.changes)), tV.ChangeSet.empty(jV[0].changes.length));
        cV = tV.I.mapEffects(cV, VV)
      }
      return bV ? VV.update({
        changes: bV,
        effects: cV,
        annotations: [tV.R.addToHistory.of(!1), tV.R.remote.of(!0), SV.of(new fV(PV, jV))],
        filter: !1
      }) : VV.update({
        annotations: [SV.of(new fV(PV, jV))]
      })
    }

    function cV(VV) {
      return VV.field(gV).unconfirmed
    }

    function bV(VV) {
      return VV.field(gV).version
    }
  },
  55157: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => TX
    });
    var tV = PV(55144);
    class pV {
      constructor(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        let jV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          ZV = arguments.length > 10 ? arguments[10] : void 0;
        this.p = VV, this.stack = XV, this.state = PV, this.reducePos = tV, this.pos = pV, this.score = fV, this.buffer = IV, this.bufferBase = SV, this.curContext = gV, this.lookAhead = jV, this.parent = ZV
      }
      toString() {
        return `[${this.stack.filter(((VV,XV)=>XV%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tV = VV.parser.context;
        return new pV(VV, [], XV, PV, PV, 0, [], 0, tV ? new fV(tV, tV.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(VV, XV) {
        this.stack.push(this.state, XV, this.bufferBase + this.buffer.length), this.state = VV
      }
      reduce(VV) {
        var XV;
        let PV = VV >> 19,
          tV = 65535 & VV,
          {
            parser: pV
          } = this.p,
          fV = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          IV = pV.dynamicPrecedence(tV);
        if (IV && (this.score += IV), 0 == PV) return this.pushState(pV.getGoto(this.state, tV, !0), this.reducePos), tV < pV.minRepeatTerm && this.storeNode(tV, this.reducePos, this.reducePos, fV ? 8 : 4, !0), void this.reduceContext(tV, this.reducePos);
        let SV = this.stack.length - 3 * (PV - 1) - (262144 & VV ? 6 : 0),
          gV = SV ? this.stack[SV - 2] : this.p.Lw[0].from,
          jV = this.reducePos - gV;
        jV >= 2e3 && !(null === (XV = this.p.parser.nodeSet.types[tV]) || void 0 === XV ? void 0 : XV.isAnonymous) && (gV == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = jV) : this.p.lastBigReductionSize < jV && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = gV, this.p.lastBigReductionSize = jV));
        let ZV = SV ? this.stack[SV - 1] : 0,
          cV = this.bufferBase + this.buffer.length - ZV;
        if (tV < pV.minRepeatTerm || 131072 & VV) {
          let VV = pV.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(tV, gV, VV, cV + 4, !0)
        }
        if (262144 & VV) this.state = this.stack[SV];
        else {
          let VV = this.stack[SV - 3];
          this.state = pV.getGoto(VV, tV, !0)
        }
        for (; this.stack.length > SV;) this.stack.pop();
        this.reduceContext(tV, gV)
      }
      storeNode(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == VV && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let VV = this,
            tV = this.buffer.length;
          if (0 == tV && VV.parent && (tV = VV.bufferBase - VV.parent.bufferBase, VV = VV.parent), tV > 0 && 0 == VV.buffer[tV - 4] && VV.buffer[tV - 1] > -1) {
            if (XV == PV) return;
            if (VV.buffer[tV - 2] >= XV) return void(VV.buffer[tV - 2] = PV)
          }
        }
        if (pV && this.pos != PV) {
          let pV = this.buffer.length;
          if (pV > 0 && (0 != this.buffer[pV - 4] || this.buffer[pV - 1] < 0)) {
            let VV = !1;
            for (let XV = pV; XV > 0 && this.buffer[XV - 2] > PV; XV -= 4)
              if (this.buffer[XV - 1] >= 0) {
                VV = !0;
                break
              } if (VV)
              for (; pV > 0 && this.buffer[pV - 2] > PV;) this.buffer[pV] = this.buffer[pV - 4], this.buffer[pV + 1] = this.buffer[pV - 3], this.buffer[pV + 2] = this.buffer[pV - 2], this.buffer[pV + 3] = this.buffer[pV - 1], pV -= 4, tV > 4 && (tV -= 4)
          }
          this.buffer[pV] = VV, this.buffer[pV + 1] = XV, this.buffer[pV + 2] = PV, this.buffer[pV + 3] = tV
        } else this.buffer.push(VV, XV, PV, tV)
      }
      shift(VV, XV, PV, tV) {
        if (131072 & VV) this.pushState(65535 & VV, this.pos);
        else if (0 == (262144 & VV)) {
          let pV = VV,
            {
              parser: fV
            } = this.p;
          this.pos = tV;
          let IV = fV.stateFlag(pV, 1);
          !IV && (tV > PV || XV <= fV.maxNode) && (this.reducePos = tV), this.pushState(pV, IV ? PV : Math.min(PV, this.reducePos)), this.shiftContext(XV, PV), XV <= fV.maxNode && this.buffer.push(XV, PV, tV, 4)
        } else this.pos = tV, this.shiftContext(XV, PV), XV <= this.p.parser.maxNode && this.buffer.push(XV, PV, tV, 4)
      }
      apply(VV, XV, PV, tV) {
        65536 & VV ? this.reduce(VV) : this.shift(VV, XV, PV, tV)
      }
      useNode(VV, XV) {
        let PV = this.p.reused.length - 1;
        (PV < 0 || this.p.reused[PV] != VV) && (this.p.reused.push(VV), PV++);
        let tV = this.pos;
        this.reducePos = this.pos = tV + VV.length, this.pushState(XV, tV), this.buffer.push(PV, tV, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, VV, this, this.p.stream.reset(this.pos - VV.length)))
      }
      split() {
        let VV = this,
          XV = VV.buffer.length;
        for (; XV > 0 && VV.buffer[XV - 2] > VV.reducePos;) XV -= 4;
        let PV = VV.buffer.slice(XV),
          tV = VV.bufferBase + XV;
        for (; VV && tV == VV.bufferBase;) VV = VV.parent;
        return new pV(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, PV, tV, this.curContext, this.lookAhead, VV)
      }
      recoverByDelete(VV, XV) {
        let PV = VV <= this.p.parser.maxNode;
        PV && this.storeNode(VV, this.pos, XV, 4), this.storeNode(0, this.pos, XV, PV ? 8 : 4), this.pos = this.reducePos = XV, this.score -= 190
      }
      canShift(VV) {
        for (let XV = new IV(this);;) {
          let PV = this.p.parser.stateSlot(XV.state, 4) || this.p.parser.hasAction(XV.state, VV);
          if (0 == PV) return !1;
          if (0 == (65536 & PV)) return !0;
          XV.reduce(PV)
        }
      }
      recoverByInsert(VV) {
        if (this.stack.length >= 300) return [];
        let XV = this.p.parser.nextStates(this.state);
        if (XV.length > 8 || this.stack.length >= 120) {
          let PV = [];
          for (let tV, pV = 0; pV < XV.length; pV += 2)(tV = XV[pV + 1]) != this.state && this.p.parser.hasAction(tV, VV) && PV.push(XV[pV], tV);
          if (this.stack.length < 120)
            for (let VV = 0; PV.length < 8 && VV < XV.length; VV += 2) {
              let tV = XV[VV + 1];
              PV.some(((VV, XV) => 1 & XV && VV == tV)) || PV.push(XV[VV], tV)
            }
          XV = PV
        }
        let PV = [];
        for (let tV = 0; tV < XV.length && PV.length < 4; tV += 2) {
          let VV = XV[tV + 1];
          if (VV == this.state) continue;
          let pV = this.split();
          pV.pushState(VV, this.pos), pV.storeNode(0, pV.pos, pV.pos, 4, !0), pV.shiftContext(XV[tV], this.pos), pV.reducePos = this.pos, pV.score -= 200, PV.push(pV)
        }
        return PV
      }
      forceReduce() {
        let {
          parser: VV
        } = this.p, XV = VV.stateSlot(this.state, 5);
        if (0 == (65536 & XV)) return !1;
        if (!VV.validAction(this.state, XV)) {
          let PV = XV >> 19,
            tV = 65535 & XV,
            pV = this.stack.length - 3 * PV;
          if (pV < 0 || VV.getGoto(this.stack[pV], tV, !1) < 0) {
            let VV = this.findForcedReduction();
            if (null == VV) return !1;
            XV = VV
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(XV), !0
      }
      findForcedReduction() {
        let {
          parser: VV
        } = this.p, XV = [], PV = (tV, pV) => {
          if (!XV.includes(tV)) return XV.push(tV), VV.allActions(tV, (XV => {
            if (393216 & XV);
            else if (65536 & XV) {
              let PV = (XV >> 19) - pV;
              if (PV > 1) {
                let tV = 65535 & XV,
                  pV = this.stack.length - 3 * PV;
                if (pV >= 0 && VV.getGoto(this.stack[pV], tV, !1) >= 0) return PV << 19 | 65536 | tV
              }
            } else {
              let VV = PV(XV, pV + 1);
              if (null != VV) return VV
            }
          }))
        };
        return PV(this.state, 0)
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
          parser: VV
        } = this.p;
        return 65535 == VV.data[VV.stateSlot(this.state, 1)] && !VV.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(VV) {
        if (this.state != VV.state || this.stack.length != VV.stack.length) return !1;
        for (let XV = 0; XV < this.stack.length; XV += 3)
          if (this.stack[XV] != VV.stack[XV]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(VV) {
        return this.p.parser.dialect.flags[VV]
      }
      shiftContext(VV, XV) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, VV, this, this.p.stream.reset(XV)))
      }
      reduceContext(VV, XV) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, VV, this, this.p.stream.reset(XV)))
      }
      emitContext() {
        let VV = this.buffer.length - 1;
        (VV < 0 || -3 != this.buffer[VV]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let VV = this.buffer.length - 1;
        (VV < 0 || -4 != this.buffer[VV]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(VV) {
        if (VV != this.curContext.context) {
          let XV = new fV(this.curContext.tracker, VV);
          XV.hash != this.curContext.hash && this.emitContext(), this.curContext = XV
        }
      }
      setLookAhead(VV) {
        return !(VV <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = VV, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class fV {
      constructor(VV, XV) {
        this.tracker = VV, this.context = XV, this.hash = VV.strict ? VV.hash(XV) : 0
      }
    }
    class IV {
      constructor(VV) {
        this.start = VV, this.state = VV.state, this.stack = VV.stack, this.base = this.stack.length
      }
      reduce(VV) {
        let XV = 65535 & VV,
          PV = VV >> 19;
        0 == PV ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (PV - 1);
        let tV = this.start.p.parser.getGoto(this.stack[this.base - 3], XV, !0);
        this.state = tV
      }
    }
    class SV {
      constructor(VV, XV, PV) {
        this.stack = VV, this.pos = XV, this.index = PV, this.buffer = VV.buffer, 0 == this.index && this.maybeNext()
      }
      static create(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.bufferBase + VV.buffer.length;
        return new SV(VV, XV, XV - VV.bufferBase)
      }
      maybeNext() {
        let VV = this.stack.parent;
        null != VV && (this.index = this.stack.bufferBase - VV.bufferBase, this.stack = VV, this.buffer = VV.buffer)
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
        return new SV(this.stack, this.pos, this.index)
      }
    }

    function gV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof VV) return VV;
      let PV = null;
      for (let tV = 0, pV = 0; tV < VV.length;) {
        let fV = 0;
        for (;;) {
          let XV = VV.charCodeAt(tV++),
            PV = !1;
          if (126 == XV) {
            fV = 65535;
            break
          }
          XV >= 92 && XV--, XV >= 34 && XV--;
          let pV = XV - 32;
          if (pV >= 46 && (pV -= 46, PV = !0), fV += pV, PV) break;
          fV *= 46
        }
        PV ? PV[pV++] = fV : PV = new XV(fV)
      }
      return PV
    }
    class jV {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const ZV = new jV;
    class cV {
      constructor(VV, XV) {
        this.input = VV, this.Lw = XV, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = ZV, this.rangeIndex = 0, this.pos = this.chunkPos = XV[0].from, this.range = XV[0], this.end = XV[XV.length - 1].to, this.readNext()
      }
      resolveOffset(VV, XV) {
        let PV = this.range,
          tV = this.rangeIndex,
          pV = this.pos + VV;
        for (; pV < PV.from;) {
          if (!tV) return null;
          let VV = this.Lw[--tV];
          pV -= PV.from - VV.to, PV = VV
        }
        for (; XV < 0 ? pV > PV.to : pV >= PV.to;) {
          if (tV == this.Lw.length - 1) return null;
          let VV = this.Lw[++tV];
          pV += VV.from - PV.to, PV = VV
        }
        return pV
      }
      clipPos(VV) {
        if (VV >= this.range.from && VV < this.range.to) return VV;
        for (let XV of this.Lw)
          if (XV.to > VV) return Math.max(VV, XV.from);
        return this.end
      }
      peek(VV) {
        let XV, PV, tV = this.chunkOff + VV;
        if (tV >= 0 && tV < this.chunk.length) XV = this.pos + VV, PV = this.chunk.charCodeAt(tV);
        else {
          let tV = this.resolveOffset(VV, 1);
          if (null == tV) return -1;
          if (XV = tV, XV >= this.chunk2Pos && XV < this.chunk2Pos + this.chunk2.length) PV = this.chunk2.charCodeAt(XV - this.chunk2Pos);
          else {
            let VV = this.rangeIndex,
              tV = this.range;
            for (; tV.to <= XV;) tV = this.Lw[++VV];
            this.chunk2 = this.input.chunk(this.chunk2Pos = XV), XV + this.chunk2.length > tV.to && (this.chunk2 = this.chunk2.slice(0, tV.to - XV)), PV = this.chunk2.charCodeAt(0)
          }
        }
        return XV >= this.token.lookAhead && (this.token.lookAhead = XV + 1), PV
      }
      acceptToken(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = XV ? this.resolveOffset(XV, -1) : this.pos;
        if (null == PV || PV < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = VV, this.token.end = PV
      }
      acceptTokenTo(VV, XV) {
        this.token.value = VV, this.token.end = XV
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: VV,
            chunkPos: XV
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = VV, this.chunk2Pos = XV, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let VV = this.input.chunk(this.pos),
            XV = this.pos + VV.length;
          this.chunk = XV > this.range.to ? VV.slice(0, this.range.to - this.pos) : VV, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += VV; this.pos + VV >= this.range.to;) {
          if (this.rangeIndex == this.Lw.length - 1) return this.setDone();
          VV -= this.range.to - this.pos, this.range = this.Lw[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += VV, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Lw[this.rangeIndex = this.Lw.length - 1], this.chunk = "", this.next = -1
      }
      reset(VV, XV) {
        if (XV ? (this.token = XV, XV.start = VV, XV.lookAhead = VV + 1, XV.value = XV.extended = -1) : this.token = ZV, this.pos != VV) {
          if (this.pos = VV, VV == this.end) return this.setDone(), this;
          for (; VV < this.range.from;) this.range = this.Lw[--this.rangeIndex];
          for (; VV >= this.range.to;) this.range = this.Lw[++this.rangeIndex];
          VV >= this.chunkPos && VV < this.chunkPos + this.chunk.length ? this.chunkOff = VV - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(VV, XV) {
        if (VV >= this.chunkPos && XV <= this.chunkPos + this.chunk.length) return this.chunk.slice(VV - this.chunkPos, XV - this.chunkPos);
        if (VV >= this.chunk2Pos && XV <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(VV - this.chunk2Pos, XV - this.chunk2Pos);
        if (VV >= this.range.from && XV <= this.range.to) return this.input.read(VV, XV);
        let PV = "";
        for (let tV of this.Lw) {
          if (tV.from >= XV) break;
          tV.to > VV && (PV += this.input.read(Math.max(tV.from, VV), Math.min(tV.to, XV)))
        }
        return PV
      }
    }
    class bV {
      constructor(VV, XV) {
        this.data = VV, this.id = XV
      }
      token(VV, XV) {
        let {
          parser: PV
        } = XV.p;
        TV(this.data, VV, XV, this.id, PV.data, PV.tokenPrecTable)
      }
    }
    bV.prototype.contextual = bV.prototype.fallback = bV.prototype.extend = !1;
    class kV {
      constructor(VV, XV, PV) {
        this.precTable = XV, this.elseToken = PV, this.data = "string" == typeof VV ? gV(VV) : VV
      }
      token(VV, XV) {
        let PV = VV.pos,
          tV = 0;
        for (;;) {
          let PV = VV.next < 0,
            pV = VV.resolveOffset(1, 1);
          if (TV(this.data, VV, XV, 0, this.data, this.precTable), VV.token.value > -1) break;
          if (null == this.elseToken) return;
          if (PV || tV++, null == pV) break;
          VV.reset(pV, VV.token)
        }
        tV && (VV.reset(PV, VV.token), VV.acceptToken(this.elseToken, tV))
      }
    }
    kV.prototype.contextual = bV.prototype.fallback = bV.prototype.extend = !1;
    class LV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = VV, this.contextual = !!XV.contextual, this.fallback = !!XV.fallback, this.extend = !!XV.extend
      }
    }

    function TV(VV, XV, PV, tV, pV, fV) {
      let IV = 0,
        SV = 1 << tV,
        {
          dialect: gV
        } = PV.p.parser;
      VV: for (; 0 != (SV & VV[IV]);) {
        let PV = VV[IV + 1];
        for (let cV = IV + 3; cV < PV; cV += 2)
          if ((VV[cV + 1] & SV) > 0) {
            let PV = VV[cV];
            if (gV.allows(PV) && (-1 == XV.token.value || XV.token.value == PV || nV(PV, XV.token.value, pV, fV))) {
              XV.acceptToken(PV);
              break
            }
          } let tV = XV.next,
          jV = 0,
          ZV = VV[IV + 2];
        if (!(XV.next < 0 && ZV > jV && 65535 == VV[PV + 3 * ZV - 3])) {
          for (; jV < ZV;) {
            let pV = jV + ZV >> 1,
              fV = PV + pV + (pV << 1),
              SV = VV[fV],
              gV = VV[fV + 1] || 65536;
            if (tV < SV) ZV = pV;
            else {
              if (!(tV >= gV)) {
                IV = VV[fV + 2], XV.advance();
                continue VV
              }
              jV = pV + 1
            }
          }
          break
        }
        IV = VV[PV + 3 * ZV - 1]
      }
    }

    function wV(VV, XV, PV) {
      for (let tV, pV = XV; 65535 != (tV = VV[pV]); pV++)
        if (tV == PV) return pV - XV;
      return -1
    }

    function nV(VV, XV, PV, tV) {
      let pV = wV(PV, tV, XV);
      return pV < 0 || wV(PV, tV, VV) < pV
    }
    const eV = "undefined" != typeof process && {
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
    let sV = null;

    function YV(VV, XV, PV) {
      let pV = VV.cursor(tV.g.IncludeAnonymous);
      for (pV.moveTo(XV);;)
        if (!(PV < 0 ? pV.childBefore(XV) : pV.childAfter(XV)))
          for (;;) {
            if ((PV < 0 ? pV.to < XV : pV.from > XV) && !pV.type.isError) return PV < 0 ? Math.max(0, Math.min(pV.to - 1, XV - 25)) : Math.min(VV.length, Math.max(pV.from + 1, XV + 25));
            if (PV < 0 ? pV.prevSibling() : pV.nextSibling()) break;
            if (!pV.parent()) return PV < 0 ? 0 : VV.length
          }
    }
    class UV {
      constructor(VV, XV) {
        this.fragments = VV, this.nodeSet = XV, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let VV = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (VV) {
          for (this.safeFrom = VV.openStart ? YV(VV.tree, VV.from + VV.offset, 1) - VV.offset : VV.from, this.safeTo = VV.openEnd ? YV(VV.tree, VV.to + VV.offset, -1) - VV.offset : VV.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(VV.tree), this.start.push(-VV.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(VV) {
        if (VV < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= VV;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let XV = this.trees.length - 1;
          if (XV < 0) return this.nextFragment(), null;
          let PV = this.trees[XV],
            pV = this.index[XV];
          if (pV == PV.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let fV = PV.children[pV],
            IV = this.start[XV] + PV.positions[pV];
          if (IV > VV) return this.nextStart = IV, null;
          if (fV instanceof tV.x) {
            if (IV == VV) {
              if (IV < this.safeFrom) return null;
              let VV = IV + fV.length;
              if (VV <= this.safeTo) {
                let XV = fV.prop(tV.i.lookAhead);
                if (!XV || VV + XV < this.fragment.to) return fV
              }
            }
            this.index[XV]++, IV + fV.length >= Math.max(this.safeFrom, VV) && (this.trees.push(fV), this.start.push(IV), this.index.push(0))
          } else this.index[XV]++, this.nextStart = IV + fV.length
        }
      }
    }
    class CV {
      constructor(VV, XV) {
        this.stream = XV, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = VV.tokenizers.map((VV => new jV))
      }
      getActions(VV) {
        let XV = 0,
          PV = null,
          {
            parser: tV
          } = VV.p,
          {
            tokenizers: pV
          } = tV,
          fV = tV.stateSlot(VV.state, 3),
          IV = VV.curContext ? VV.curContext.hash : 0,
          SV = 0;
        for (let gV = 0; gV < pV.length; gV++) {
          if (0 == (1 << gV & fV)) continue;
          let tV = pV[gV],
            jV = this.tokens[gV];
          if ((!PV || tV.fallback) && ((tV.contextual || jV.start != VV.pos || jV.mask != fV || jV.context != IV) && (this.updateCachedToken(jV, tV, VV), jV.mask = fV, jV.context = IV), jV.lookAhead > jV.end + 25 && (SV = Math.max(jV.lookAhead, SV)), 0 != jV.value)) {
            let pV = XV;
            if (jV.extended > -1 && (XV = this.addActions(VV, jV.extended, jV.end, XV)), XV = this.addActions(VV, jV.value, jV.end, XV), !tV.extend && (PV = jV, XV > pV)) break
          }
        }
        for (; this.actions.length > XV;) this.actions.pop();
        return SV && VV.setLookAhead(SV), PV || VV.pos != this.stream.end || (PV = new jV, PV.value = VV.p.parser.eofTerm, PV.start = PV.end = VV.pos, XV = this.addActions(VV, PV.value, PV.end, XV)), this.mainToken = PV, this.actions
      }
      getMainToken(VV) {
        if (this.mainToken) return this.mainToken;
        let XV = new jV,
          {
            pos: PV,
            p: tV
          } = VV;
        return XV.start = PV, XV.end = Math.min(PV + 1, tV.stream.end), XV.value = PV == tV.stream.end ? tV.parser.eofTerm : 0, XV
      }
      updateCachedToken(VV, XV, PV) {
        let tV = this.stream.clipPos(PV.pos);
        if (XV.token(this.stream.reset(tV, VV), PV), VV.value > -1) {
          let {
            parser: XV
          } = PV.p;
          for (let tV = 0; tV < XV.specialized.length; tV++)
            if (XV.specialized[tV] == VV.value) {
              let pV = XV.specializers[tV](this.stream.read(VV.start, VV.end), PV);
              if (pV >= 0 && PV.p.parser.dialect.allows(pV >> 1)) {
                0 == (1 & pV) ? VV.value = pV >> 1 : VV.extended = pV >> 1;
                break
              }
            }
        } else VV.value = 0, VV.end = this.stream.clipPos(tV + 1)
      }
      putAction(VV, XV, PV, tV) {
        for (let pV = 0; pV < tV; pV += 3)
          if (this.actions[pV] == VV) return tV;
        return this.actions[tV++] = VV, this.actions[tV++] = XV, this.actions[tV++] = PV, tV
      }
      addActions(VV, XV, PV, tV) {
        let {
          state: pV
        } = VV, {
          parser: fV
        } = VV.p, {
          data: IV
        } = fV;
        for (let SV = 0; SV < 2; SV++)
          for (let VV = fV.stateSlot(pV, SV ? 2 : 1);; VV += 3) {
            if (65535 == IV[VV]) {
              if (1 != IV[VV + 1]) {
                0 == tV && 2 == IV[VV + 1] && (tV = this.putAction(rV(IV, VV + 2), XV, PV, tV));
                break
              }
              VV = rV(IV, VV + 2)
            }
            IV[VV] == XV && (tV = this.putAction(rV(IV, VV + 1), XV, PV, tV))
          }
        return tV
      }
    }
    class lV {
      constructor(VV, XV, PV, tV) {
        this.parser = VV, this.input = XV, this.Lw = tV, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new cV(XV, tV), this.tokens = new CV(VV, this.stream), this.topTerm = VV.top[1];
        let {
          from: fV
        } = tV[0];
        this.stacks = [pV.start(this, VV.top[0], fV)], this.fragments = PV.length && this.stream.end - fV > 4 * VV.bufferLength ? new UV(PV, VV.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let VV, XV, PV = this.stacks,
          tV = this.minStackPos,
          pV = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == PV.length) {
          let [VV] = PV;
          for (; VV.forceReduce() && VV.stack.length && VV.stack[VV.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let fV = 0; fV < PV.length; fV++) {
          let IV = PV[fV];
          for (;;) {
            if (this.tokens.mainToken = null, IV.pos > tV) pV.push(IV);
            else {
              if (this.advanceStack(IV, pV, PV)) continue;
              {
                VV || (VV = [], XV = []), VV.push(IV);
                let PV = this.tokens.getMainToken(IV);
                XV.push(PV.value, PV.end)
              }
            }
            break
          }
        }
        if (!pV.length) {
          let XV = VV && function(VV) {
            let XV = null;
            for (let PV of VV) {
              let VV = PV.p.stoppedAt;
              (PV.pos == PV.p.stream.end || null != VV && PV.pos > VV) && PV.p.parser.stateFlag(PV.state, 2) && (!XV || XV.score < PV.score) && (XV = PV)
            }
            return XV
          }(VV);
          if (XV) return eV && console.log("Finish with " + this.stackID(XV)), this.stackToTree(XV);
          if (this.parser.strict) throw eV && VV && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + tV);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && VV) {
          let PV = null != this.stoppedAt && VV[0].pos > this.stoppedAt ? VV[0] : this.runRecovery(VV, XV, pV);
          if (PV) return eV && console.log("Force-finish " + this.stackID(PV)), this.stackToTree(PV.forceAll())
        }
        if (this.recovering) {
          let VV = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (pV.length > VV)
            for (pV.sort(((VV, XV) => XV.score - VV.score)); pV.length > VV;) pV.pop();
          pV.some((VV => VV.reducePos > tV)) && this.recovering--
        } else if (pV.length > 1) {
          VV: for (let VV = 0; VV < pV.length - 1; VV++) {
            let XV = pV[VV];
            for (let PV = VV + 1; PV < pV.length; PV++) {
              let tV = pV[PV];
              if (XV.sameState(tV) || XV.buffer.length > 500 && tV.buffer.length > 500) {
                if (!((XV.score - tV.score || XV.buffer.length - tV.buffer.length) > 0)) {
                  pV.splice(VV--, 1);
                  continue VV
                }
                pV.splice(PV--, 1)
              }
            }
          }
          pV.length > 12 && (pV.sort(((VV, XV) => XV.score - VV.score)), pV.splice(12, pV.length - 12))
        }
        this.minStackPos = pV[0].pos;
        for (let fV = 1; fV < pV.length; fV++) pV[fV].pos < this.minStackPos && (this.minStackPos = pV[fV].pos);
        return null
      }
      stopAt(VV) {
        if (null != this.stoppedAt && this.stoppedAt < VV) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = VV
      }
      advanceStack(VV, XV, PV) {
        let pV = VV.pos,
          {
            parser: fV
          } = this,
          IV = eV ? this.stackID(VV) + " -> " : "";
        if (null != this.stoppedAt && pV > this.stoppedAt) return VV.forceReduce() ? VV : null;
        if (this.fragments) {
          let XV = VV.curContext && VV.curContext.tracker.strict,
            PV = XV ? VV.curContext.hash : 0;
          for (let SV = this.fragments.nodeAt(pV); SV;) {
            let pV = this.parser.nodeSet.types[SV.type.id] == SV.type ? fV.getGoto(VV.state, SV.type.id) : -1;
            if (pV > -1 && SV.length && (!XV || (SV.prop(tV.i.contextHash) || 0) == PV)) return VV.useNode(SV, pV), eV && console.log(IV + this.stackID(VV) + ` (via reuse of ${fV.getName(SV.type.id)})`), !0;
            if (!(SV instanceof tV.x) || 0 == SV.children.length || SV.positions[0] > 0) break;
            let gV = SV.children[0];
            if (!(gV instanceof tV.x && 0 == SV.positions[0])) break;
            SV = gV
          }
        }
        let SV = fV.stateSlot(VV.state, 4);
        if (SV > 0) return VV.reduce(SV), eV && console.log(IV + this.stackID(VV) + ` (via always-reduce ${fV.getName(65535&SV)})`), !0;
        if (VV.stack.length >= 8400)
          for (; VV.stack.length > 6e3 && VV.forceReduce(););
        let gV = this.tokens.getActions(VV);
        for (let tV = 0; tV < gV.length;) {
          let SV = gV[tV++],
            jV = gV[tV++],
            ZV = gV[tV++],
            cV = tV == gV.length || !PV,
            bV = cV ? VV : VV.split(),
            kV = this.tokens.mainToken;
          if (bV.apply(SV, jV, kV ? kV.start : bV.pos, ZV), eV && console.log(IV + this.stackID(bV) + ` (via ${0==(65536&SV)?"shift":`reduce of ${fV.getName(65535&SV)}`} for ${fV.getName(jV)} @ ${pV}${bV==VV?"":", split"})`), cV) return !0;
          bV.pos > pV ? XV.push(bV) : PV.push(bV)
        }
        return !1
      }
      advanceFully(VV, XV) {
        let PV = VV.pos;
        for (;;) {
          if (!this.advanceStack(VV, null, null)) return !1;
          if (VV.pos > PV) return EV(VV, XV), !0
        }
      }
      runRecovery(VV, XV, PV) {
        let tV = null,
          pV = !1;
        for (let fV = 0; fV < VV.length; fV++) {
          let IV = VV[fV],
            SV = XV[fV << 1],
            gV = XV[1 + (fV << 1)],
            jV = eV ? this.stackID(IV) + " -> " : "";
          if (IV.deadEnd) {
            if (pV) continue;
            if (pV = !0, IV.restart(), eV && console.log(jV + this.stackID(IV) + " (restarted)"), this.advanceFully(IV, PV)) continue
          }
          let ZV = IV.split(),
            cV = jV;
          for (let VV = 0; VV < 10 && ZV.forceReduce(); VV++) {
            if (eV && console.log(cV + this.stackID(ZV) + " (via force-reduce)"), this.advanceFully(ZV, PV)) break;
            eV && (cV = this.stackID(ZV) + " -> ")
          }
          for (let VV of IV.recoverByInsert(SV)) eV && console.log(jV + this.stackID(VV) + " (via recover-insert)"), this.advanceFully(VV, PV);
          this.stream.end > IV.pos ? (gV == IV.pos && (gV++, SV = 0), IV.recoverByDelete(SV, gV), eV && console.log(jV + this.stackID(IV) + ` (via recover-delete ${this.parser.getName(SV)})`), EV(IV, PV)) : (!tV || tV.score < ZV.score) && (tV = ZV)
        }
        return tV
      }
      stackToTree(VV) {
        return VV.close(), tV.x.build({
          buffer: SV.create(VV),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Lw[0].from,
          length: VV.pos - this.Lw[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(VV) {
        let XV = (sV || (sV = new WeakMap)).get(VV);
        return XV || sV.set(VV, XV = String.fromCodePoint(this.nextStackID++)), XV + VV
      }
    }

    function EV(VV, XV) {
      for (let PV = 0; PV < XV.length; PV++) {
        let tV = XV[PV];
        if (tV.pos == VV.pos && tV.sameState(VV)) return void(XV[PV].score < VV.score && (XV[PV] = VV))
      }
      XV.push(VV)
    }
    class OV {
      constructor(VV, XV, PV) {
        this.source = VV, this.flags = XV, this.disabled = PV
      }
      allows(VV) {
        return !this.disabled || 0 == this.disabled[VV]
      }
    }
    const FV = VV => VV;
    class KV extends tV.q {
      constructor(VV) {
        if (super(), this.wrappers = [], 14 != VV.version) throw new RangeError(`Parser version (${VV.version}) doesn't match runtime version (14)`);
        let XV = VV.nodeNames.split(" ");
        this.minRepeatTerm = XV.length;
        for (let tV = 0; tV < VV.repeatNodeCount; tV++) XV.push("");
        let PV = Object.keys(VV.topRules).map((XV => VV.topRules[XV][1])),
          pV = [];
        for (let tV = 0; tV < XV.length; tV++) pV.push([]);

        function fV(VV, XV, PV) {
          pV[VV].push([XV, XV.deserialize(String(PV))])
        }
        if (VV.nodeProps)
          for (let SV of VV.nodeProps) {
            let VV = SV[0];
            "string" == typeof VV && (VV = tV.i[VV]);
            for (let XV = 1; XV < SV.length;) {
              let PV = SV[XV++];
              if (PV >= 0) fV(PV, VV, SV[XV++]);
              else {
                let tV = SV[XV + -PV];
                for (let pV = -PV; pV > 0; pV--) fV(SV[XV++], VV, tV);
                XV++
              }
            }
          }
        this.nodeSet = new tV.j(XV.map(((XV, fV) => tV.k.define({
          name: fV >= this.minRepeatTerm ? void 0 : XV,
          id: fV,
          props: pV[fV],
          top: PV.indexOf(fV) > -1,
          error: 0 == fV,
          skipped: VV.skippedNodes && VV.skippedNodes.indexOf(fV) > -1
        })))), VV.propSources && (this.nodeSet = this.nodeSet.extend(...VV.propSources)), this.strict = !1, this.bufferLength = tV.e;
        let IV = gV(VV.tokenData);
        this.context = VV.context, this.specializerSpecs = VV.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let tV = 0; tV < this.specializerSpecs.length; tV++) this.specialized[tV] = this.specializerSpecs[tV].term;
        this.specializers = this.specializerSpecs.map(WV), this.states = gV(VV.states, Uint32Array), this.data = gV(VV.stateData), this.goto = gV(VV.goto), this.maxTerm = VV.maxTerm, this.tokenizers = VV.tokenizers.map((VV => "number" == typeof VV ? new bV(IV, VV) : VV)), this.topRules = VV.topRules, this.dialects = VV.dialects || {}, this.dynamicPrecedences = VV.dynamicPrecedences || null, this.tokenPrecTable = VV.tokenPrec, this.termNames = VV.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(VV, XV, PV) {
        let tV = new lV(this, VV, XV, PV);
        for (let pV of this.wrappers) tV = pV(tV, VV, XV, PV);
        return tV
      }
      getGoto(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = this.goto;
        if (XV >= tV[0]) return -1;
        for (let pV = tV[XV + 1];;) {
          let XV = tV[pV++],
            fV = 1 & XV,
            IV = tV[pV++];
          if (fV && PV) return IV;
          for (let PV = pV + (XV >> 1); pV < PV; pV++)
            if (tV[pV] == VV) return IV;
          if (fV) return -1
        }
      }
      hasAction(VV, XV) {
        let PV = this.data;
        for (let tV = 0; tV < 2; tV++)
          for (let pV, fV = this.stateSlot(VV, tV ? 2 : 1);; fV += 3) {
            if (65535 == (pV = PV[fV])) {
              if (1 != PV[fV + 1]) {
                if (2 == PV[fV + 1]) return rV(PV, fV + 2);
                break
              }
              pV = PV[fV = rV(PV, fV + 2)]
            }
            if (pV == XV || 0 == pV) return rV(PV, fV + 1)
          }
        return 0
      }
      stateSlot(VV, XV) {
        return this.states[6 * VV + XV]
      }
      stateFlag(VV, XV) {
        return (this.stateSlot(VV, 0) & XV) > 0
      }
      validAction(VV, XV) {
        return !!this.allActions(VV, (VV => VV == XV || null))
      }
      allActions(VV, XV) {
        let PV = this.stateSlot(VV, 4),
          tV = PV ? XV(PV) : void 0;
        for (let pV = this.stateSlot(VV, 1); null == tV; pV += 3) {
          if (65535 == this.data[pV]) {
            if (1 != this.data[pV + 1]) break;
            pV = rV(this.data, pV + 2)
          }
          tV = XV(rV(this.data, pV + 1))
        }
        return tV
      }
      nextStates(VV) {
        let XV = [];
        for (let PV = this.stateSlot(VV, 1);; PV += 3) {
          if (65535 == this.data[PV]) {
            if (1 != this.data[PV + 1]) break;
            PV = rV(this.data, PV + 2)
          }
          if (0 == (1 & this.data[PV + 2])) {
            let VV = this.data[PV + 1];
            XV.some(((XV, PV) => 1 & PV && XV == VV)) || XV.push(this.data[PV], VV)
          }
        }
        return XV
      }
      configure(VV) {
        let XV = Object.assign(Object.create(KV.prototype), this);
        if (VV.props && (XV.nodeSet = this.nodeSet.extend(...VV.props)), VV.top) {
          let PV = this.topRules[VV.top];
          if (!PV) throw new RangeError(`Invalid top rule name ${VV.top}`);
          XV.top = PV
        }
        return VV.tokenizers && (XV.tokenizers = this.tokenizers.map((XV => {
          let PV = VV.tokenizers.find((VV => VV.from == XV));
          return PV ? PV.to : XV
        }))), VV.specializers && (XV.specializers = this.specializers.slice(), XV.specializerSpecs = this.specializerSpecs.map(((PV, tV) => {
          let pV = VV.specializers.find((VV => VV.from == PV.external));
          if (!pV) return PV;
          let fV = Object.assign(Object.assign({}, PV), {
            external: pV.to
          });
          return XV.specializers[tV] = WV(fV), fV
        }))), VV.contextTracker && (XV.context = VV.contextTracker), VV.dialect && (XV.dialect = this.parseDialect(VV.dialect)), null != VV.strict && (XV.strict = VV.strict), VV.wrap && (XV.wrappers = XV.wrappers.concat(VV.wrap)), null != VV.bufferLength && (XV.bufferLength = VV.bufferLength), XV
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(VV) {
        return this.termNames ? this.termNames[VV] : String(VV <= this.maxNode && this.nodeSet.types[VV].name || VV)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(VV) {
        let XV = this.dynamicPrecedences;
        return null == XV ? 0 : XV[VV] || 0
      }
      parseDialect(VV) {
        let XV = Object.keys(this.dialects),
          PV = XV.map((() => !1));
        if (VV)
          for (let pV of VV.split(" ")) {
            let VV = XV.indexOf(pV);
            VV >= 0 && (PV[VV] = !0)
          }
        let tV = null;
        for (let pV = 0; pV < XV.length; pV++)
          if (!PV[pV])
            for (let VV, PV = this.dialects[XV[pV]]; 65535 != (VV = this.data[PV++]);)(tV || (tV = new Uint8Array(this.maxTerm + 1)))[VV] = 1;
        return new OV(VV, PV, tV)
      }
      static deserialize(VV) {
        return new KV(VV)
      }
    }

    function rV(VV, XV) {
      return VV[XV] | VV[XV + 1] << 16
    }

    function WV(VV) {
      if (VV.external) {
        let XV = VV.extend ? 1 : 0;
        return (PV, tV) => VV.external(PV, tV) << 1 | XV
      }
      return VV.get
    }
    var dV = PV(55150);
    const aV = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      iV = new class {
        constructor(VV) {
          this.start = VV.start, this.shift = VV.shift || FV, this.reduce = VV.reduce || FV, this.reuse = VV.reuse || FV, this.hash = VV.hash || (() => 0), this.strict = !1 !== VV.strict
        }
      }({
        start: !1,
        shift: (VV, XV) => 5 == XV || 6 == XV || 320 == XV ? VV : 321 == XV,
        strict: !1
      }),
      zV = new LV(((VV, XV) => {
        let {
          next: PV
        } = VV;
        (125 == PV || -1 == PV || XV.context) && VV.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      uV = new LV(((VV, XV) => {
        let PV, {
          next: tV
        } = VV;
        aV.indexOf(tV) > -1 || (47 != tV || 47 != (PV = VV.peek(1)) && 42 != PV) && (125 == tV || 59 == tV || -1 == tV || XV.context || VV.acceptToken(316))
      }), {
        contextual: !0
      }),
      vV = new LV(((VV, XV) => {
        91 != VV.next || XV.context || VV.acceptToken(317)
      }), {
        contextual: !0
      }),
      DV = new LV(((VV, XV) => {
        let {
          next: PV
        } = VV;
        if (43 == PV || 45 == PV) {
          if (VV.advance(), PV == VV.next) {
            VV.advance();
            let PV = !XV.context && XV.canShift(1);
            VV.acceptToken(PV ? 1 : 2)
          }
        } else 63 == PV && 46 == VV.peek(1) && (VV.advance(), VV.advance(), (VV.next < 48 || VV.next > 57) && VV.acceptToken(3))
      }), {
        contextual: !0
      });

    function BV(VV, XV) {
      return VV >= 65 && VV <= 90 || VV >= 97 && VV <= 122 || 95 == VV || VV >= 192 || !XV && VV >= 48 && VV <= 57
    }
    const QV = new LV(((VV, XV) => {
        if (60 != VV.next || !XV.dialectEnabled(0)) return;
        if (VV.advance(), 47 == VV.next) return;
        let PV = 0;
        for (; aV.indexOf(VV.next) > -1;) VV.advance(), PV++;
        if (BV(VV.next, !0)) {
          for (VV.advance(), PV++; BV(VV.next, !1);) VV.advance(), PV++;
          for (; aV.indexOf(VV.next) > -1;) VV.advance(), PV++;
          if (44 == VV.next) return;
          for (let XV = 0;; XV++) {
            if (7 == XV) {
              if (!BV(VV.next, !0)) return;
              break
            }
            if (VV.next != "extends".charCodeAt(XV)) break;
            VV.advance(), PV++
          }
        }
        VV.acceptToken(4, -PV)
      })),
      oV = (0, dV.f)({
        "get set async static": dV.m.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": dV.m.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": dV.m.operatorKeyword,
        "let var const using function class extends": dV.m.definitionKeyword,
        "import export from": dV.m.moduleKeyword,
        "with debugger new": dV.m.keyword,
        TemplateString: dV.m.special(dV.m.string),
        super: dV.m.atom,
        BooleanLiteral: dV.m.bool,
        this: dV.m.self,
        null: dV.m.null,
        Star: dV.m.modifier,
        VariableName: dV.m.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": dV.m.function(dV.m.variableName),
        VariableDefinition: dV.m.definition(dV.m.variableName),
        Label: dV.m.labelName,
        PropertyName: dV.m.propertyName,
        PrivatePropertyName: dV.m.special(dV.m.propertyName),
        "CallExpression/MemberExpression/PropertyName": dV.m.function(dV.m.propertyName),
        "FunctionDeclaration/VariableDefinition": dV.m.function(dV.m.definition(dV.m.variableName)),
        "ClassDeclaration/VariableDefinition": dV.m.definition(dV.m.className),
        "NewExpression/VariableName": dV.m.className,
        PropertyDefinition: dV.m.definition(dV.m.propertyName),
        PrivatePropertyDefinition: dV.m.definition(dV.m.special(dV.m.propertyName)),
        UpdateOp: dV.m.updateOperator,
        "LineComment Hashbang": dV.m.lineComment,
        BlockComment: dV.m.blockComment,
        Number: dV.m.number,
        String: dV.m.string,
        Escape: dV.m.escape,
        ArithOp: dV.m.arithmeticOperator,
        LogicOp: dV.m.logicOperator,
        BitOp: dV.m.bitwiseOperator,
        CompareOp: dV.m.compareOperator,
        RegExp: dV.m.regexp,
        Equals: dV.m.definitionOperator,
        Arrow: dV.m.function(dV.m.punctuation),
        ": Spread": dV.m.punctuation,
        "( )": dV.m.paren,
        "[ ]": dV.m.squareBracket,
        "{ }": dV.m.brace,
        "InterpolationStart InterpolationEnd": dV.m.special(dV.m.brace),
        ".": dV.m.derefOperator,
        ", ;": dV.m.separator,
        "@": dV.m.meta,
        TypeName: dV.m.typeName,
        TypeDefinition: dV.m.definition(dV.m.typeName),
        "type enum interface implements namespace module declare": dV.m.definitionKeyword,
        "abstract global Privacy readonly override": dV.m.modifier,
        "is keyof unique infer asserts": dV.m.operatorKeyword,
        JSXAttributeValue: dV.m.attributeValue,
        JSXText: dV.m.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": dV.m.angleBracket,
        "JSXIdentifier JSXNameSpacedName": dV.m.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": dV.m.attributeName,
        "JSXBuiltin/JSXIdentifier": dV.m.standard(dV.m.tagName)
      }),
      hV = {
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
      qV = {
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
      GV = {
        __proto__: null,
        "<": 193
      },
      JV = KV.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: iV,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [oV],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [uV, vV, DV, QV, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, zV, new kV("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new kV("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: VV => hV[VV] || -1
        }, {
          term: 343,
          get: VV => qV[VV] || -1
        }, {
          term: 95,
          get: VV => GV[VV] || -1
        }],
        tokenPrec: 15201
      });
    var NV = PV(55137),
      RV = PV(55116),
      MV = PV(55119),
      AV = PV(55108);
    const yV = [(0, AV.w)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, AV.w)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, AV.w)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, AV.w)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, AV.w)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, AV.w)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, AV.w)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, AV.w)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, AV.w)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, AV.w)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, AV.w)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      xV = yV.concat([(0, AV.w)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, AV.w)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, AV.w)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      HV = new tV.m,
      mV = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function VX(VV) {
      return (XV, PV) => {
        let tV = XV.node.getChild("VariableDefinition");
        return tV && PV(tV, VV), !0
      }
    }
    const XX = ["FunctionDeclaration"],
      PX = {
        FunctionDeclaration: VX("function"),
        ClassDeclaration: VX("class"),
        ClassExpression: () => !0,
        EnumDeclaration: VX("constant"),
        TypeAliasDeclaration: VX("type"),
        NamespaceDeclaration: VX("namespace"),
        VariableDefinition(VV, XV) {
          VV.matchContext(XX) || XV(VV, "variable")
        },
        TypeDefinition(VV, XV) {
          XV(VV, "type")
        },
        __proto__: null
      };

    function tX(VV, XV) {
      let PV = HV.get(XV);
      if (PV) return PV;
      let pV = [],
        fV = !0;

      function IV(XV, PV) {
        let tV = VV.sliceString(XV.from, XV.to);
        pV.push({
          label: tV,
          type: PV
        })
      }
      return XV.cursor(tV.g.IncludeAnonymous).iterate((XV => {
        if (fV) fV = !1;
        else if (XV.name) {
          let VV = PX[XV.name];
          if (VV && VV(XV, IV) || mV.has(XV.name)) return !1
        } else if (XV.to - XV.from > 8192) {
          for (let PV of tX(VV, XV.node)) pV.push(PV);
          return !1
        }
      })), HV.set(XV, pV), pV
    }
    const pX = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      fX = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function IX(VV) {
      let XV = (0, NV.vb)(VV.state).resolveInner(VV.pos, -1);
      if (fX.indexOf(XV.name) > -1) return null;
      let PV = "VariableName" == XV.name || XV.to - XV.from < 20 && pX.test(VV.state.sliceDoc(XV.from, XV.to));
      if (!PV && !VV.explicit) return null;
      let tV = [];
      for (let pV = XV; pV; pV = pV.parent) mV.has(pV.name) && (tV = tV.concat(tX(VV.state.doc, pV)));
      return {
        options: tV,
        from: PV ? XV.from : VV.pos,
        validFor: pX
      }
    }
    const SX = NV.i.define({
        name: "javascript",
        parser: JV.configure({
          props: [NV.W.add({
            IfStatement: (0, NV.s)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, NV.s)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: NV.C,
            SwitchBody: VV => {
              let XV = VV.textAfter,
                PV = /^\s*\}/.test(XV),
                tV = /^\s*(case|default)\b/.test(XV);
              return VV.baseIndent + (PV ? 0 : tV ? 1 : 2) * VV.unit
            },
            Block: (0, NV.y)({
              closing: "}"
            }),
            ArrowFunction: VV => VV.baseIndent + VV.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, NV.s)({
              except: /^\s*{/
            }),
            JSXElement(VV) {
              let XV = /^\s*<\//.test(VV.textAfter);
              return VV.lineIndent(VV.node.from) + (XV ? 0 : VV.unit)
            },
            JSXEscape(VV) {
              let XV = /\s*\}/.test(VV.textAfter);
              return VV.lineIndent(VV.node.from) + (XV ? 0 : VV.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": VV => VV.column(VV.node.from) + VV.unit
          }), NV.M.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": NV.J,
            BlockComment: VV => ({
              from: VV.from + 2,
              to: VV.to - 2
            }),
            JSXElement(VV) {
              let XV = VV.firstChild;
              if (!XV || "JSXSelfClosingTag" == XV.name) return null;
              let PV = VV.lastChild;
              return {
                from: XV.to,
                to: PV.type.isError ? VV.to : PV.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(VV) {
              var XV;
              let PV = null === (XV = VV.firstChild) || void 0 === XV ? void 0 : XV.nextSibling,
                tV = VV.lastChild;
              return !PV || PV.type.isError ? null : {
                from: PV.to,
                to: tV.type.isError ? VV.to : tV.from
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
      gX = {
        test: VV => /^JSX/.test(VV.name),
        facet: (0, NV.v)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      jX = SX.configure({
        dialect: "ts"
      }, "typescript"),
      ZX = SX.configure({
        dialect: "jsx",
        props: [NV.lb.add((VV => VV.isTop ? [gX] : void 0))]
      }),
      cX = SX.configure({
        dialect: "jsx ts",
        props: [NV.lb.add((VV => VV.isTop ? [gX] : void 0))]
      }, "typescript");
    let bX = VV => ({
      label: VV,
      type: "keyword"
    });
    const kX = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(bX),
      LX = kX.concat(["declare", "implements", "private", "protected", "public"].map(bX));

    function TX() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        XV = VV.jsx ? VV.typescript ? cX : ZX : VV.typescript ? jX : SX,
        PV = VV.typescript ? xV.concat(LX) : yV.concat(kX);
      return new NV.m(XV, [SX.data.of({
        autocomplete: (0, AV.t)(fX, (0, AV.o)(PV))
      }), SX.data.of({
        autocomplete: IX
      }), VV.jsx ? eX : []])
    }

    function wX(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VV.length;
      for (let tV = null === XV || void 0 === XV ? void 0 : XV.firstChild; tV; tV = tV.nextSibling)
        if ("JSXIdentifier" == tV.name || "JSXBuiltin" == tV.name || "JSXNamespacedName" == tV.name || "JSXMemberExpression" == tV.name) return VV.sliceString(tV.from, Math.min(tV.to, PV));
      return ""
    }
    const nX = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      eX = MV.h.inputHandler.of(((VV, XV, PV, tV, pV) => {
        if ((nX ? VV.composing : VV.compositionStarted) || VV.state.readOnly || XV != PV || ">" != tV && "/" != tV || !SX.isActiveAt(VV.state, XV, -1)) return !1;
        let fV = pV(),
          {
            state: IV
          } = fV,
          SV = IV.changeByRange((VV => {
            var XV;
            let PV, {
                head: pV
              } = VV,
              fV = (0, NV.vb)(IV).resolveInner(pV - 1, -1);
            if ("JSXStartTag" == fV.name && (fV = fV.parent), IV.doc.sliceString(pV - 1, pV) != tV || "JSXAttributeValue" == fV.name && fV.to > pV);
            else {
              if (">" == tV && "JSXFragmentTag" == fV.name) return {
                range: VV,
                changes: {
                  from: pV,
                  insert: "</>"
                }
              };
              if ("/" == tV && "JSXStartCloseTag" == fV.name) {
                let VV = fV.parent,
                  tV = VV.parent;
                if (tV && VV.from == pV - 2 && ((PV = wX(IV.doc, tV.firstChild, pV)) || "JSXFragmentTag" == (null === (XV = tV.firstChild) || void 0 === XV ? void 0 : XV.name))) {
                  let VV = `${PV}>`;
                  return {
                    range: RV.i.cursor(pV + VV.length, -1),
                    changes: {
                      from: pV,
                      insert: VV
                    }
                  }
                }
              } else if (">" == tV) {
                let XV = function(VV) {
                  for (;;) {
                    if ("JSXOpenTag" == VV.name || "JSXSelfClosingTag" == VV.name || "JSXFragmentTag" == VV.name) return VV;
                    if ("JSXEscape" == VV.name || !VV.parent) return null;
                    VV = VV.parent
                  }
                }(fV);
                if (XV && "JSXOpenTag" == XV.name && !/^\/?>|^<\//.test(IV.doc.sliceString(pV, pV + 2)) && (PV = wX(IV.doc, XV, pV))) return {
                  range: VV,
                  changes: {
                    from: pV,
                    insert: `</${PV}>`
                  }
                }
              }
            }
            return {
              range: VV
            }
          }));
        return !SV.changes.empty && (VV.dispatch([fV, IV.update(SV, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55137: (VV, XV, PV) => {
    PV.d(XV, {
      $: () => aV,
      C: () => GV,
      F: () => eX,
      J: () => yV,
      K: () => jX,
      M: () => AV,
      P: () => nV,
      Q: () => dV,
      U: () => iV,
      W: () => uV,
      _: () => RV,
      db: () => WV,
      e: () => YX,
      g: () => zV,
      hb: () => qX,
      i: () => LV,
      lb: () => cV,
      m: () => KV,
      nb: () => EX,
      q: () => BX,
      rb: () => wV,
      s: () => JV,
      u: () => KX,
      v: () => ZV,
      vb: () => TV,
      y: () => hV
    });
    var tV, pV = PV(55144),
      fV = PV(55116),
      IV = PV(55119),
      SV = PV(55150),
      gV = PV(55121);
    const jV = new pV.i;

    function ZV(VV) {
      return fV.q.define({
        combine: VV ? XV => XV.concat(VV) : void 0
      })
    }
    const cV = new pV.i;
    class bV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = VV, this.name = tV, fV.m.prototype.hasOwnProperty("tree") || Object.defineProperty(fV.m.prototype, "tree", {
          get() {
            return TV(this)
          }
        }), this.parser = XV, this.extension = [FV.of(this), fV.m.languageData.of(((VV, XV, PV) => {
          let tV = kV(VV, XV, PV),
            pV = tV.type.prop(jV);
          if (!pV) return [];
          let fV = VV.facet(pV),
            IV = tV.type.prop(cV);
          if (IV) {
            let pV = tV.resolve(XV - tV.from, PV);
            for (let XV of IV)
              if (XV.test(pV, VV)) {
                let PV = VV.facet(XV.facet);
                return "replace" == XV.type ? PV : PV.concat(fV)
              }
          }
          return fV
        }))].concat(PV)
      }
      isActiveAt(VV, XV) {
        return kV(VV, XV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(jV) == this.data
      }
      findRegions(VV) {
        let XV = VV.facet(FV);
        if ((null === XV || void 0 === XV ? void 0 : XV.data) == this.data) return [{
          from: 0,
          to: VV.doc.length
        }];
        if (!XV || !XV.allowsNesting) return [];
        let PV = [],
          tV = (VV, XV) => {
            if (VV.prop(jV) == this.data) return void PV.push({
              from: XV,
              to: XV + VV.length
            });
            let fV = VV.prop(pV.i.mounted);
            if (fV) {
              if (fV.tree.prop(jV) == this.data) {
                if (fV.overlay)
                  for (let VV of fV.overlay) PV.push({
                    from: VV.from + XV,
                    to: VV.to + XV
                  });
                else PV.push({
                  from: XV,
                  to: XV + VV.length
                });
                return
              }
              if (fV.overlay) {
                let VV = PV.length;
                if (tV(fV.tree, fV.overlay[0].from + XV), PV.length > VV) return
              }
            }
            for (let PV = 0; PV < VV.children.length; PV++) {
              let fV = VV.children[PV];
              fV instanceof pV.x && tV(fV, VV.positions[PV] + XV)
            }
          };
        return tV(TV(VV), 0), PV
      }
      get allowsNesting() {
        return !0
      }
    }

    function kV(VV, XV, PV) {
      let tV = VV.facet(FV),
        fV = TV(VV).topNode;
      if (!tV || tV.allowsNesting)
        for (let IV = fV; IV; IV = IV.enter(XV, PV, pV.g.ExcludeBuffers | pV.g.EnterBracketed)) IV.type.isTop && (fV = IV);
      return fV
    }
    bV.setState = fV.I.define();
    class LV extends bV {
      constructor(VV, XV, PV) {
        super(VV, XV, [], PV), this.parser = XV
      }
      static define(VV) {
        let XV = ZV(VV.languageData);
        return new LV(XV, VV.parser.configure({
          props: [jV.add((VV => VV.isTop ? XV : void 0))]
        }), VV.name)
      }
      configure(VV, XV) {
        return new LV(this.data, this.parser.configure(VV), XV || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function TV(VV) {
      let XV = VV.field(bV.state, !1);
      return XV ? XV.tree : pV.x.empty
    }

    function wV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.doc.length;
      var PV;
      return (null === (PV = VV.field(bV.state, !1)) || void 0 === PV ? void 0 : PV.context.isDone(XV)) || !1
    }

    function nV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.viewport.to,
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        tV = function(VV, XV) {
          let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var tV;
          let pV = null === (tV = VV.field(bV.state, !1)) || void 0 === tV ? void 0 : tV.context;
          if (!pV) return null;
          let fV = pV.viewport;
          pV.updateViewport({
            from: 0,
            to: XV
          });
          let IV = pV.isDone(XV) || pV.work(PV, XV) ? pV.tree : null;
          return pV.updateViewport(fV), IV
        }(VV.state, XV, PV);
      return tV != TV(VV.state) && VV.dispatch({}), !!tV
    }
    class eV {
      constructor(VV) {
        this.doc = VV, this.cursorPos = 0, this.string = "", this.cursor = VV.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(VV) {
        return this.string = this.cursor.next(VV - this.cursorPos).value, this.cursorPos = VV + this.string.length, this.cursorPos - this.string.length
      }
      chunk(VV) {
        return this.syncTo(VV), this.string
      }
      get lineChunks() {
        return !0
      }
      read(VV, XV) {
        let PV = this.cursorPos - this.string.length;
        return VV < PV || XV >= this.cursorPos ? this.doc.sliceString(VV, XV) : this.string.slice(VV - PV, XV - PV)
      }
    }
    let sV = null;
    class YV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          tV = arguments.length > 3 ? arguments[3] : void 0,
          pV = arguments.length > 4 ? arguments[4] : void 0,
          fV = arguments.length > 5 ? arguments[5] : void 0,
          IV = arguments.length > 6 ? arguments[6] : void 0,
          SV = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = VV, this.state = XV, this.fragments = PV, this.tree = tV, this.treeLen = pV, this.viewport = fV, this.skipped = IV, this.scheduleOn = SV, this.parse = null, this.tempSkipped = []
      }
      static create(VV, XV, PV) {
        return new YV(VV, XV, [], pV.x.empty, 0, PV, [], null)
      }
      startParse() {
        return this.parser.startParse(new eV(this.state.doc), this.fragments)
      }
      work(VV, XV) {
        return null != XV && XV >= this.state.doc.length && (XV = void 0), this.tree != pV.x.empty && this.isDone(null !== XV && void 0 !== XV ? XV : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var PV;
          if ("number" == typeof VV) {
            let XV = Date.now() + VV;
            VV = () => Date.now() > XV
          }
          for (this.parse || (this.parse = this.startParse()), null != XV && (null == this.parse.stoppedAt || this.parse.stoppedAt > XV) && XV < this.state.doc.length && this.parse.stopAt(XV);;) {
            let tV = this.parse.advance();
            if (tV) {
              if (this.fragments = this.withoutTempSkipped(pV.t.addTree(tV, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (PV = this.parse.stoppedAt) && void 0 !== PV ? PV : this.state.doc.length, this.tree = tV, this.parse = null, !(this.treeLen < (null !== XV && void 0 !== XV ? XV : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (VV()) return !1
          }
        }))
      }
      takeTree() {
        let VV, XV;
        this.parse && (VV = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > VV) && this.parse.stopAt(VV), this.withContext((() => {
          for (; !(XV = this.parse.advance()););
        })), this.treeLen = VV, this.tree = XV, this.fragments = this.withoutTempSkipped(pV.t.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(VV) {
        let XV = sV;
        sV = this;
        try {
          return VV()
        } finally {
          sV = XV
        }
      }
      withoutTempSkipped(VV) {
        for (let XV; XV = this.tempSkipped.pop();) VV = UV(VV, XV.from, XV.to);
        return VV
      }
      changes(VV, XV) {
        let {
          fragments: PV,
          tree: tV,
          treeLen: fV,
          viewport: IV,
          skipped: SV
        } = this;
        if (this.takeTree(), !VV.empty) {
          let XV = [];
          if (VV.iterChangedRanges(((VV, PV, tV, pV) => XV.push({
              fromA: VV,
              toA: PV,
              fromB: tV,
              toB: pV
            }))), PV = pV.t.applyChanges(PV, XV), tV = pV.x.empty, fV = 0, IV = {
              from: VV.mapPos(IV.from, -1),
              to: VV.mapPos(IV.to, 1)
            }, this.skipped.length) {
            SV = [];
            for (let XV of this.skipped) {
              let PV = VV.mapPos(XV.from, 1),
                tV = VV.mapPos(XV.to, -1);
              PV < tV && SV.push({
                from: PV,
                to: tV
              })
            }
          }
        }
        return new YV(this.parser, XV, PV, tV, fV, IV, SV, this.scheduleOn)
      }
      updateViewport(VV) {
        if (this.viewport.from == VV.from && this.viewport.to == VV.to) return !1;
        this.viewport = VV;
        let XV = this.skipped.length;
        for (let PV = 0; PV < this.skipped.length; PV++) {
          let {
            from: XV,
            to: tV
          } = this.skipped[PV];
          XV < VV.to && tV > VV.from && (this.fragments = UV(this.fragments, XV, tV), this.skipped.splice(PV--, 1))
        }
        return !(this.skipped.length >= XV) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(VV, XV) {
        this.skipped.push({
          from: VV,
          to: XV
        })
      }
      static getSkippingParser(VV) {
        return new class extends pV.q {
          createParse(XV, PV, tV) {
            let fV = tV[0].from,
              IV = tV[tV.length - 1].to;
            return {
              parsedPos: fV,
              advance() {
                let XV = sV;
                if (XV) {
                  for (let VV of tV) XV.tempSkipped.push(VV);
                  VV && (XV.scheduleOn = XV.scheduleOn ? Promise.all([XV.scheduleOn, VV]) : VV)
                }
                return this.parsedPos = IV, new pV.x(pV.k.none, [], [], IV - fV)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(VV) {
        VV = Math.min(VV, this.state.doc.length);
        let XV = this.fragments;
        return this.treeLen >= VV && XV.length && 0 == XV[0].from && XV[0].to >= VV
      }
      static get() {
        return sV
      }
    }

    function UV(VV, XV, PV) {
      return pV.t.applyChanges(VV, [{
        fromA: XV,
        toA: PV,
        fromB: XV,
        toB: PV
      }])
    }
    class CV {
      constructor(VV) {
        this.context = VV, this.tree = VV.tree
      }
      apply(VV) {
        if (!VV.docChanged && this.tree == this.context.tree) return this;
        let XV = this.context.changes(VV.changes, VV.state),
          PV = this.context.treeLen == VV.startState.doc.length ? void 0 : Math.max(VV.changes.mapPos(this.context.treeLen), XV.viewport.to);
        return XV.work(20, PV) || XV.takeTree(), new CV(XV)
      }
      static init(VV) {
        let XV = Math.min(3e3, VV.doc.length),
          PV = YV.create(VV.facet(FV).parser, VV, {
            from: 0,
            to: XV
          });
        return PV.work(20, XV) || PV.takeTree(), new CV(PV)
      }
    }
    bV.state = fV.M.define({
      create: CV.init,
      update(VV, XV) {
        for (let PV of XV.effects)
          if (PV.is(bV.setState)) return PV.value;
        return XV.startState.facet(FV) != XV.state.facet(FV) ? CV.init(XV.state) : VV.apply(XV)
      }
    });
    let lV = VV => {
      let XV = setTimeout((() => VV()), 500);
      return () => clearTimeout(XV)
    };
    "undefined" != typeof requestIdleCallback && (lV = VV => {
      let XV = -1,
        PV = setTimeout((() => {
          XV = requestIdleCallback(VV, {
            timeout: 400
          })
        }), 100);
      return () => XV < 0 ? clearTimeout(PV) : cancelIdleCallback(XV)
    });
    const EV = "undefined" != typeof navigator && (null === (tV = navigator.scheduling) || void 0 === tV ? void 0 : tV.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      OV = IV.m.fromClass(class {
        constructor(VV) {
          this.view = VV, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(VV) {
          let XV = this.view.state.field(bV.state).context;
          (XV.updateViewport(VV.view.viewport) || this.view.viewport.to > XV.treeLen) && this.scheduleWork(), (VV.docChanged || VV.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(XV)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: VV
          } = this.view, XV = VV.field(bV.state);
          XV.tree == XV.context.tree && XV.context.isDone(VV.doc.length) || (this.working = lV(this.work))
        }
        work(VV) {
          this.working = null;
          let XV = Date.now();
          if (this.chunkEnd < XV && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = XV + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: PV,
            viewport: {
              to: tV
            }
          } = this.view, pV = PV.field(bV.state);
          if (pV.tree == pV.context.tree && pV.context.isDone(tV + 1e5)) return;
          let fV = Date.now() + Math.min(this.chunkBudget, 100, VV && !EV ? Math.max(25, VV.timeRemaining() - 5) : 1e9),
            IV = pV.context.treeLen < tV && PV.doc.length > tV + 1e3,
            SV = pV.context.work((() => EV && EV() || Date.now() > fV), tV + (IV ? 0 : 1e5));
          this.chunkBudget -= Date.now() - XV, (SV || this.chunkBudget <= 0) && (pV.context.takeTree(), this.view.dispatch({
            effects: bV.setState.of(new CV(pV.context))
          })), this.chunkBudget > 0 && (!SV || IV) && this.scheduleWork(), this.checkAsyncSchedule(pV.context)
        }
        checkAsyncSchedule(VV) {
          VV.scheduleOn && (this.workScheduled++, VV.scheduleOn.then((() => this.scheduleWork())).catch((VV => (0, IV.V)(this.view.state, VV))).then((() => this.workScheduled--)), VV.scheduleOn = null)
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
      FV = fV.q.define({
        combine: VV => VV.length ? VV[0] : null,
        enables: VV => [bV.state, OV, IV.h.contentAttributes.compute([VV], (XV => {
          let PV = XV.facet(VV);
          return PV && PV.name ? {
            "data-language": PV.name
          } : {}
        }))]
      });
    class KV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = VV, this.support = XV, this.extension = [VV, XV]
      }
    }
    const rV = fV.q.define(),
      WV = fV.q.define({
        combine: VV => {
          if (!VV.length) return "  ";
          let XV = VV[0];
          if (!XV || /\S/.test(XV) || Array.from(XV).some((VV => VV != XV[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(VV[0]));
          return XV
        }
      });

    function dV(VV) {
      let XV = VV.facet(WV);
      return 9 == XV.charCodeAt(0) ? VV.tabSize * XV.length : XV.length
    }

    function aV(VV, XV) {
      let PV = "",
        tV = VV.tabSize,
        pV = VV.facet(WV)[0];
      if ("\t" == pV) {
        for (; XV >= tV;) PV += "\t", XV -= tV;
        pV = " "
      }
      for (let fV = 0; fV < XV; fV++) PV += pV;
      return PV
    }

    function iV(VV, XV) {
      VV instanceof fV.m && (VV = new zV(VV));
      for (let tV of VV.state.facet(rV)) {
        let PV = tV(VV, XV);
        if (void 0 !== PV) return PV
      }
      let PV = TV(VV.state);
      return PV.length >= XV ? function(VV, XV, PV) {
        let tV = XV.resolveStack(PV),
          pV = XV.resolveInner(PV, -1).resolve(PV, 0).enterUnfinishedNodesBefore(PV);
        if (pV != tV.node) {
          let VV = [];
          for (let XV = pV; XV && !(XV.from < tV.node.from || XV.to > tV.node.to || XV.from == tV.node.from && XV.type == tV.node.type); XV = XV.parent) VV.push(XV);
          for (let XV = VV.length - 1; XV >= 0; XV--) tV = {
            node: VV[XV],
            next: tV
          }
        }
        return vV(tV, VV, PV)
      }(VV, PV, XV) : null
    }
    class zV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = VV, this.options = XV, this.unit = dV(VV)
      }
      lineAt(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          PV = this.state.doc.lineAt(VV),
          {
            simulateBreak: tV,
            simulateDoubleBreak: pV
          } = this.options;
        return null != tV && tV >= PV.from && tV <= PV.to ? pV && tV == VV ? {
          text: "",
          from: VV
        } : (XV < 0 ? tV < VV : tV <= VV) ? {
          text: PV.text.slice(tV - PV.from),
          from: tV
        } : {
          text: PV.text.slice(0, tV - PV.from),
          from: PV.from
        } : PV
      }
      textAfterPos(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && VV == this.options.simulateBreak) return "";
        let {
          text: PV,
          from: tV
        } = this.lineAt(VV, XV);
        return PV.slice(VV - tV, Math.min(PV.length, VV + 100 - tV))
      }
      column(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: PV,
            from: tV
          } = this.lineAt(VV, XV),
          pV = this.countColumn(PV, VV - tV),
          fV = this.options.overrideIndentation ? this.options.overrideIndentation(tV) : -1;
        return fV > -1 && (pV += fV - this.countColumn(PV, PV.search(/\S|$/))), pV
      }
      countColumn(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.length;
        return (0, fV.bb)(VV, this.state.tabSize, XV)
      }
      lineIndent(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: PV,
            from: tV
          } = this.lineAt(VV, XV),
          pV = this.options.overrideIndentation;
        if (pV) {
          let VV = pV(tV);
          if (VV > -1) return VV
        }
        return this.countColumn(PV, PV.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const uV = new pV.i;

    function vV(VV, XV, PV) {
      for (let tV = VV; tV; tV = tV.next) {
        let VV = DV(tV.node);
        if (VV) return VV(QV.create(XV, PV, tV))
      }
      return 0
    }

    function DV(VV) {
      let XV = VV.type.prop(uV);
      if (XV) return XV;
      let PV, tV = VV.firstChild;
      if (tV && (PV = tV.type.prop(pV.i.closedBy))) {
        let XV = VV.lastChild,
          tV = XV && PV.indexOf(XV.name) > -1;
        return VV => qV(VV, !0, 1, void 0, tV && ! function(VV) {
          return VV.pos == VV.options.simulateBreak && VV.options.simulateDoubleBreak
        }(VV) ? XV.from : void 0)
      }
      return null == VV.parent ? BV : null
    }

    function BV() {
      return 0
    }
    class QV extends zV {
      constructor(VV, XV, PV) {
        super(VV.state, VV.options), this.base = VV, this.pos = XV, this.context = PV
      }
      get node() {
        return this.context.node
      }
      static create(VV, XV, PV) {
        return new QV(VV, XV, PV)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(VV) {
        let XV = this.state.doc.lineAt(VV.from);
        for (;;) {
          let PV = VV.resolve(XV.from);
          for (; PV.parent && PV.parent.from == PV.from;) PV = PV.parent;
          if (oV(PV, VV)) break;
          XV = this.state.doc.lineAt(PV.from)
        }
        return this.lineIndent(XV.from)
      }
      continue () {
        return vV(this.context.next, this.base, this.pos)
      }
    }

    function oV(VV, XV) {
      for (let PV = XV; PV; PV = PV.parent)
        if (VV == PV) return !0;
      return !1
    }

    function hV(VV) {
      let {
        closing: XV,
        align: PV = !0,
        units: tV = 1
      } = VV;
      return VV => qV(VV, PV, tV, XV)
    }

    function qV(VV, XV, PV, tV, pV) {
      let fV = VV.textAfter,
        IV = fV.match(/^\s*/)[0].length,
        SV = tV && fV.slice(IV, IV + tV.length) == tV || pV == VV.pos + IV,
        gV = XV ? function(VV) {
          let XV = VV.node,
            PV = XV.childAfter(XV.from),
            tV = XV.lastChild;
          if (!PV) return null;
          let pV = VV.options.simulateBreak,
            fV = VV.state.doc.lineAt(PV.from),
            IV = null == pV || pV <= fV.from ? fV.to : Math.min(fV.to, pV);
          for (let SV = PV.to;;) {
            let VV = XV.childAfter(SV);
            if (!VV || VV == tV) return null;
            if (!VV.type.isSkipped) {
              if (VV.from >= IV) return null;
              let XV = /^ */.exec(fV.text.slice(PV.to - fV.from))[0].length;
              return {
                from: PV.from,
                to: PV.to + XV
              }
            }
            SV = VV.to
          }
        }(VV) : null;
      return gV ? SV ? VV.column(gV.from) : VV.column(gV.to) : VV.baseIndent + (SV ? 0 : VV.unit * PV)
    }
    const GV = VV => VV.baseIndent;

    function JV() {
      let {
        except: VV,
        units: XV = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return PV => {
        let tV = VV && VV.test(PV.textAfter);
        return PV.baseIndent + (tV ? 0 : XV * PV.unit)
      }
    }
    const NV = 200;

    function RV() {
      return fV.m.transactionFilter.of((VV => {
        if (!VV.docChanged || !VV.isUserEvent("input.type") && !VV.isUserEvent("input.complete")) return VV;
        let XV = VV.startState.languageDataAt("indentOnInput", VV.startState.selection.main.head);
        if (!XV.length) return VV;
        let PV = VV.newDoc,
          {
            head: tV
          } = VV.newSelection.main,
          pV = PV.lineAt(tV);
        if (tV > pV.from + NV) return VV;
        let fV = PV.sliceString(pV.from, tV);
        if (!XV.some((VV => VV.test(fV)))) return VV;
        let {
          state: IV
        } = VV, SV = -1, gV = [];
        for (let {
            head: jV
          }
          of IV.selection.Lw) {
          let VV = IV.doc.lineAt(jV);
          if (VV.from == SV) continue;
          SV = VV.from;
          let XV = iV(IV, VV.from);
          if (null == XV) continue;
          let PV = /^\s*/.exec(VV.text)[0],
            tV = aV(IV, XV);
          PV != tV && gV.push({
            from: VV.from,
            to: VV.from + PV.length,
            insert: tV
          })
        }
        return gV.length ? [VV, {
          changes: gV,
          sequential: !0
        }] : VV
      }))
    }
    const MV = fV.q.define(),
      AV = new pV.i;

    function yV(VV) {
      let XV = VV.firstChild,
        PV = VV.lastChild;
      return XV && XV.to < PV.from ? {
        from: XV.to,
        to: PV.type.isError ? VV.to : PV.from
      } : null
    }

    function xV(VV) {
      let XV = VV.lastChild;
      return XV && XV.to == VV.to && XV.type.isError
    }

    function HV(VV, XV, PV) {
      for (let tV of VV.facet(MV)) {
        let pV = tV(VV, XV, PV);
        if (pV) return pV
      }
      return function(VV, XV, PV) {
        let tV = TV(VV);
        if (tV.length < PV) return null;
        let pV = null;
        for (let fV = tV.resolveStack(PV, 1); fV; fV = fV.next) {
          let IV = fV.node;
          if (IV.to <= PV || IV.from > PV) continue;
          if (pV && IV.from < XV) break;
          let SV = IV.type.prop(AV);
          if (SV && (IV.to < tV.length - 50 || tV.length == VV.doc.length || !xV(IV))) {
            let tV = SV(IV, VV);
            tV && tV.from <= PV && tV.from >= XV && tV.to > PV && (pV = tV)
          }
        }
        return pV
      }(VV, XV, PV)
    }

    function mV(VV, XV) {
      let PV = XV.mapPos(VV.from, 1),
        tV = XV.mapPos(VV.to, -1);
      return PV >= tV ? void 0 : {
        from: PV,
        to: tV
      }
    }
    const VX = fV.I.define({
        map: mV
      }),
      XX = fV.I.define({
        map: mV
      });

    function PX(VV) {
      let XV = [];
      for (let {
          head: PV
        }
        of VV.state.selection.Lw) XV.some((VV => VV.from <= PV && VV.to >= PV)) || XV.push(VV.lineBlockAt(PV));
      return XV
    }
    const tX = fV.M.define({
      create: () => IV.b.none,
      update(VV, XV) {
        XV.isUserEvent("delete") && XV.changes.iterChangedRanges(((XV, PV) => VV = pX(VV, XV, PV))), VV = VV.map(XV.changes);
        for (let PV of XV.effects)
          if (PV.is(VX) && !IX(VV, PV.value.from, PV.value.to)) {
            let {
              preparePlaceholder: tV
            } = XV.state.facet(cX), pV = tV ? IV.b.replace({
              widget: new TX(tV(XV.state, PV.value))
            }) : LX;
            VV = VV.update({
              add: [pV.range(PV.value.from, PV.value.to)]
            })
          } else PV.is(XX) && (VV = VV.update({
            filter: (VV, XV) => PV.value.from != VV || PV.value.to != XV,
            filterFrom: PV.value.from,
            filterTo: PV.value.to
          }));
        return XV.selection && (VV = pX(VV, XV.selection.main.head)), VV
      },
      provide: VV => IV.h.UX.from(VV),
      toJSON(VV, XV) {
        let PV = [];
        return VV.between(0, XV.doc.length, ((VV, XV) => {
          PV.push(VV, XV)
        })), PV
      },
      fromJSON(VV) {
        if (!Array.isArray(VV) || VV.length % 2) throw new RangeError("Invalid JSON for fold state");
        let XV = [];
        for (let PV = 0; PV < VV.length;) {
          let tV = VV[PV++],
            pV = VV[PV++];
          if ("number" != typeof tV || "number" != typeof pV) throw new RangeError("Invalid JSON for fold state");
          XV.push(LX.range(tV, pV))
        }
        return IV.b.set(XV, !0)
      }
    });

    function pX(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XV,
        tV = !1;
      return VV.between(XV, PV, ((VV, pV) => {
        VV < PV && pV > XV && (tV = !0)
      })), tV ? VV.update({
        filterFrom: XV,
        filterTo: PV,
        filter: (VV, tV) => VV >= PV || tV <= XV
      }) : VV
    }

    function fX(VV, XV, PV) {
      var tV;
      let pV = null;
      return null === (tV = VV.field(tX, !1)) || void 0 === tV || tV.between(XV, PV, ((VV, XV) => {
        (!pV || pV.from > VV) && (pV = {
          from: VV,
          to: XV
        })
      })), pV
    }

    function IX(VV, XV, PV) {
      let tV = !1;
      return VV.between(XV, XV, ((VV, pV) => {
        VV == XV && pV == PV && (tV = !0)
      })), tV
    }

    function SX(VV, XV) {
      return VV.field(tX, !1) ? XV : XV.concat(fV.I.appendConfig.of(bX()))
    }

    function gX(VV, XV) {
      let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        tV = VV.state.doc.lineAt(XV.from).number,
        pV = VV.state.doc.lineAt(XV.to).number;
      return IV.h.announce.of(`${VV.state.phrase(PV?"Folded lines":"Unfolded lines")} ${tV} ${VV.state.phrase("to")} ${pV}.`)
    }
    const jX = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: VV => {
          for (let XV of PX(VV)) {
            let PV = HV(VV.state, XV.from, XV.to);
            if (PV) return VV.dispatch({
              effects: SX(VV.state, [VX.of(PV), gX(VV, PV)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: VV => {
          if (!VV.state.field(tX, !1)) return !1;
          let XV = [];
          for (let PV of PX(VV)) {
            let tV = fX(VV.state, PV.from, PV.to);
            tV && XV.push(XX.of(tV), gX(VV, tV, !1))
          }
          return XV.length && VV.dispatch({
            effects: XV
          }), XV.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: VV => {
          let {
            state: XV
          } = VV, PV = [];
          for (let tV = 0; tV < XV.doc.length;) {
            let pV = VV.lineBlockAt(tV),
              fV = HV(XV, pV.from, pV.to);
            fV && PV.push(VX.of(fV)), tV = (fV ? VV.lineBlockAt(fV.to) : pV).to + 1
          }
          return PV.length && VV.dispatch({
            effects: SX(VV.state, PV)
          }), !!PV.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: VV => {
          let XV = VV.state.field(tX, !1);
          if (!XV || !XV.size) return !1;
          let PV = [];
          return XV.between(0, VV.state.doc.length, ((VV, XV) => {
            PV.push(XX.of({
              from: VV,
              to: XV
            }))
          })), VV.dispatch({
            effects: PV
          }), !0
        }
      }],
      ZX = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      cX = fV.q.define({
        combine: VV => (0, fV.Z)(VV, ZX)
      });

    function bX(VV) {
      let XV = [tX, sX];
      return VV && XV.push(cX.of(VV)), XV
    }

    function kX(VV, XV) {
      let {
        state: PV
      } = VV, tV = PV.facet(cX), pV = XV => {
        let PV = VV.lineBlockAt(VV.posAtDOM(XV.target)),
          tV = fX(VV.state, PV.from, PV.to);
        tV && VV.dispatch({
          effects: XX.of(tV)
        }), XV.preventDefault()
      };
      if (tV.placeholderDOM) return tV.placeholderDOM(VV, pV, XV);
      let fV = document.createElement("span");
      return fV.textContent = tV.placeholderText, fV.setAttribute("aria-label", PV.phrase("folded code")), fV.title = PV.phrase("unfold"), fV.className = "cm-foldPlaceholder", fV.onclick = pV, fV
    }
    const LX = IV.b.replace({
      widget: new class extends IV.n {
        toDOM(VV) {
          return kX(VV, null)
        }
      }
    });
    class TX extends IV.n {
      constructor(VV) {
        super(), this.value = VV
      }
      eq(VV) {
        return this.value == VV.value
      }
      toDOM(VV) {
        return kX(VV, this.value)
      }
    }
    const wX = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class nX extends IV.l {
      constructor(VV, XV) {
        super(), this.config = VV, this.open = XV
      }
      eq(VV) {
        return this.config == VV.config && this.open == VV.open
      }
      toDOM(VV) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let XV = document.createElement("span");
        return XV.textContent = this.open ? this.config.openText : this.config.closedText, XV.title = VV.state.phrase(this.open ? "Fold line" : "Unfold line"), XV
      }
    }

    function eX() {
      let VV = {
          ...wX,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        XV = new nX(VV, !0),
        PV = new nX(VV, !1),
        tV = IV.m.fromClass(class {
          constructor(VV) {
            this.from = VV.viewport.from, this.markers = this.buildMarkers(VV)
          }
          update(XV) {
            (XV.docChanged || XV.viewportChanged || XV.startState.facet(FV) != XV.state.facet(FV) || XV.startState.field(tX, !1) != XV.state.field(tX, !1) || TV(XV.startState) != TV(XV.state) || VV.foldingChanged(XV)) && (this.markers = this.buildMarkers(XV.view))
          }
          buildMarkers(VV) {
            let tV = new fV.z;
            for (let pV of VV.viewportLineBlocks) {
              let fV = fX(VV.state, pV.from, pV.to) ? PV : HV(VV.state, pV.from, pV.to) ? XV : null;
              fV && tV.add(pV.from, pV.from, fV)
            }
            return tV.finish()
          }
        }),
        {
          domEventHandlers: pV
        } = VV;
      return [tV, (0, IV.F)({
        class: "cm-foldGutter",
        markers(VV) {
          var XV;
          return (null === (XV = VV.plugin(tV)) || void 0 === XV ? void 0 : XV.markers) || fV.C.empty
        },
        initialSpacer: () => new nX(VV, !1),
        domEventHandlers: {
          ...pV,
          click: (VV, XV, PV) => {
            if (pV.click && pV.click(VV, XV, PV)) return !0;
            let tV = fX(VV.state, XV.from, XV.to);
            if (tV) return VV.dispatch({
              effects: XX.of(tV)
            }), !0;
            let fV = HV(VV.state, XV.from, XV.to);
            return !!fV && (VV.dispatch({
              effects: VX.of(fV)
            }), !0)
          }
        }
      }), bX()]
    }
    const sX = IV.h.baseTheme({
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
    class YX {
      constructor(VV, XV) {
        let PV;

        function tV(VV) {
          let XV = gV.e.newName();
          return (PV || (PV = Object.create(null)))["." + XV] = VV, XV
        }
        this.specs = VV;
        const pV = "string" == typeof XV.all ? XV.all : XV.all ? tV(XV.all) : void 0,
          fV = XV.scope;
        this.scope = fV instanceof bV ? VV => VV.prop(jV) == fV.data : fV ? VV => VV == fV : void 0, this.style = (0, SV.i)(VV.map((VV => ({
          tag: VV.tag,
          class: VV.class || tV(Object.assign({}, VV, {
            tag: null
          }))
        }))), {
          all: pV
        }).style, this.module = PV ? new gV.e(PV) : null, this.themeType = XV.themeType
      }
      static define(VV, XV) {
        return new YX(VV, XV || {})
      }
    }
    const UX = fV.q.define(),
      CX = fV.q.define({
        combine: VV => VV.length ? [VV[0]] : null
      });

    function lX(VV) {
      let XV = VV.facet(UX);
      return XV.length ? XV : VV.facet(CX)
    }

    function EX(VV, XV) {
      let PV, tV = [FX];
      return VV instanceof YX && (VV.module && tV.push(IV.h.styleModule.of(VV.module)), PV = VV.themeType), (null === XV || void 0 === XV ? void 0 : XV.fallback) ? tV.push(CX.of(VV)) : PV ? tV.push(UX.computeN([IV.h.darkTheme], (XV => XV.facet(IV.h.darkTheme) == ("dark" == PV) ? [VV] : []))) : tV.push(UX.of(VV)), tV
    }
    class OX {
      constructor(VV) {
        this.markCache = Object.create(null), this.tree = TV(VV.state), this.UX = this.buildDeco(VV, lX(VV.state)), this.decoratedTo = VV.viewport.to
      }
      update(VV) {
        let XV = TV(VV.state),
          PV = lX(VV.state),
          tV = PV != lX(VV.startState),
          {
            viewport: pV
          } = VV.view,
          fV = VV.changes.mapPos(this.decoratedTo, 1);
        XV.length < pV.to && !tV && XV.type == this.tree.type && fV >= pV.to ? (this.UX = this.UX.map(VV.changes), this.decoratedTo = fV) : (XV != this.tree || VV.viewportChanged || tV) && (this.tree = XV, this.UX = this.buildDeco(VV.view, PV), this.decoratedTo = pV.to)
      }
      buildDeco(VV, XV) {
        if (!XV || !this.tree.length) return IV.b.none;
        let PV = new fV.z;
        for (let {
            from: tV,
            to: pV
          }
          of VV.HXV)(0, SV.e)(this.tree, XV, ((VV, XV, tV) => {
          PV.add(VV, XV, this.markCache[tV] || (this.markCache[tV] = IV.b.mark({
            class: tV
          })))
        }), tV, pV);
        return PV.finish()
      }
    }
    const FX = fV.v.high(IV.m.fromClass(OX, {
        UX: VV => VV.UX
      })),
      KX = YX.define([{
        tag: SV.m.meta,
        color: "#404740"
      }, {
        tag: SV.m.link,
        textDecoration: "underline"
      }, {
        tag: SV.m.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: SV.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: SV.m.strong,
        fontWeight: "bold"
      }, {
        tag: SV.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: SV.m.keyword,
        color: "#708"
      }, {
        tag: [SV.m.atom, SV.m.bool, SV.m.url, SV.m.contentSeparator, SV.m.labelName],
        color: "#219"
      }, {
        tag: [SV.m.literal, SV.m.inserted],
        color: "#164"
      }, {
        tag: [SV.m.string, SV.m.deleted],
        color: "#a11"
      }, {
        tag: [SV.m.regexp, SV.m.escape, SV.m.special(SV.m.string)],
        color: "#e40"
      }, {
        tag: SV.m.definition(SV.m.variableName),
        color: "#00f"
      }, {
        tag: SV.m.local(SV.m.variableName),
        color: "#30a"
      }, {
        tag: [SV.m.typeName, SV.m.namespace],
        color: "#085"
      }, {
        tag: SV.m.className,
        color: "#167"
      }, {
        tag: [SV.m.special(SV.m.variableName), SV.m.macroName],
        color: "#256"
      }, {
        tag: SV.m.definition(SV.m.propertyName),
        color: "#00c"
      }, {
        tag: SV.m.comment,
        color: "#940"
      }, {
        tag: SV.m.invalid,
        color: "#f00"
      }]),
      rX = IV.h.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      WX = 1e4,
      dX = "()[]{}",
      aX = fV.q.define({
        combine: VV => (0, fV.Z)(VV, {
          afterCursor: !0,
          brackets: dX,
          maxScanDistance: WX,
          renderMatch: uX
        })
      }),
      iX = IV.b.mark({
        class: "cm-matchingBracket"
      }),
      zX = IV.b.mark({
        class: "cm-nonmatchingBracket"
      });

    function uX(VV) {
      let XV = [],
        PV = VV.matched ? iX : zX;
      return XV.push(PV.range(VV.start.from, VV.start.to)), VV.end && XV.push(PV.range(VV.end.from, VV.end.to)), XV
    }

    function vX(VV) {
      let XV = [],
        PV = VV.facet(aX);
      for (let tV of VV.selection.Lw) {
        if (!tV.empty) continue;
        let pV = qX(VV, tV.head, -1, PV) || tV.head > 0 && qX(VV, tV.head - 1, 1, PV) || PV.afterCursor && (qX(VV, tV.head, 1, PV) || tV.head < VV.doc.length && qX(VV, tV.head + 1, -1, PV));
        pV && (XV = XV.concat(PV.renderMatch(pV, VV)))
      }
      return IV.b.set(XV, !0)
    }
    const DX = [IV.m.fromClass(class {
      constructor(VV) {
        this.paused = !1, this.UX = vX(VV.state)
      }
      update(VV) {
        (VV.docChanged || VV.selectionSet || this.paused) && (VV.view.composing ? (this.UX = this.UX.map(VV.changes), this.paused = !0) : (this.UX = vX(VV.state), this.paused = !1))
      }
    }, {
      UX: VV => VV.UX
    }), rX];

    function BX() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [aX.of(VV), DX]
    }
    const QX = new pV.i;

    function oX(VV, XV, PV) {
      let tV = VV.prop(XV < 0 ? pV.i.openedBy : pV.i.closedBy);
      if (tV) return tV;
      if (1 == VV.name.length) {
        let tV = PV.indexOf(VV.name);
        if (tV > -1 && tV % 2 == (XV < 0 ? 1 : 0)) return [PV[tV + XV]]
      }
      return null
    }

    function hX(VV) {
      let XV = VV.type.prop(QX);
      return XV ? XV(VV.node) : VV
    }

    function qX(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        pV = tV.maxScanDistance || WX,
        fV = tV.brackets || dX,
        IV = TV(VV),
        SV = IV.resolveInner(XV, PV);
      for (let gV = SV; gV; gV = gV.parent) {
        let tV = oX(gV.type, PV, fV);
        if (tV && gV.from < gV.to) {
          let pV = hX(gV);
          if (pV && (PV > 0 ? XV >= pV.from && XV < pV.to : XV > pV.from && XV <= pV.to)) return GX(VV, XV, PV, gV, pV, tV, fV)
        }
      }
      return function(VV, XV, PV, tV, pV, fV, IV) {
        if (PV < 0 ? !XV : XV == VV.doc.length) return null;
        let SV = PV < 0 ? VV.sliceDoc(XV - 1, XV) : VV.sliceDoc(XV, XV + 1),
          gV = IV.indexOf(SV);
        if (gV < 0 || gV % 2 == 0 != PV > 0) return null;
        let jV = {
            from: PV < 0 ? XV - 1 : XV,
            to: PV > 0 ? XV + 1 : XV
          },
          ZV = VV.doc.iterRange(XV, PV > 0 ? VV.doc.length : 0),
          cV = 0;
        for (let bV = 0; !ZV.next().done && bV <= fV;) {
          let VV = ZV.value;
          PV < 0 && (bV += VV.length);
          let fV = XV + bV * PV;
          for (let XV = PV > 0 ? 0 : VV.length - 1, SV = PV > 0 ? VV.length : -1; XV != SV; XV += PV) {
            let SV = IV.indexOf(VV[XV]);
            if (!(SV < 0 || tV.resolveInner(fV + XV, 1).type != pV))
              if (SV % 2 == 0 == PV > 0) cV++;
              else {
                if (1 == cV) return {
                  start: jV,
                  end: {
                    from: fV + XV,
                    to: fV + XV + 1
                  },
                  matched: SV >> 1 == gV >> 1
                };
                cV--
              }
          }
          PV > 0 && (bV += VV.length)
        }
        return ZV.done ? {
          start: jV,
          matched: !1
        } : null
      }(VV, XV, PV, IV, SV.type, pV, fV)
    }

    function GX(VV, XV, PV, tV, pV, fV, IV) {
      let SV = tV.parent,
        gV = {
          from: pV.from,
          to: pV.to
        },
        jV = 0,
        ZV = null === SV || void 0 === SV ? void 0 : SV.cursor();
      if (ZV && (PV < 0 ? ZV.childBefore(tV.from) : ZV.childAfter(tV.to)))
        do {
          if (PV < 0 ? ZV.to <= tV.from : ZV.from >= tV.to) {
            if (0 == jV && fV.indexOf(ZV.type.name) > -1 && ZV.from < ZV.to) {
              let VV = hX(ZV);
              return {
                start: gV,
                end: VV ? {
                  from: VV.from,
                  to: VV.to
                } : void 0,
                matched: !0
              }
            }
            if (oX(ZV.type, PV, IV)) jV++;
            else if (oX(ZV.type, -PV, IV)) {
              if (0 == jV) {
                let VV = hX(ZV);
                return {
                  start: gV,
                  end: VV && VV.from < VV.to ? {
                    from: VV.from,
                    to: VV.to
                  } : void 0,
                  matched: !1
                }
              }
              jV--
            }
          }
        } while (PV < 0 ? ZV.prevSibling() : ZV.nextSibling());
      return {
        start: gV,
        matched: !1
      }
    }
    const JX = Object.create(null),
      NX = [pV.k.none],
      RX = [],
      MX = Object.create(null),
      AX = Object.create(null);
    for (let [HX, mX] of [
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
      ]) AX[HX] = xX(JX, mX);

    function yX(VV, XV) {
      RX.indexOf(VV) > -1 || (RX.push(VV), console.warn(XV))
    }

    function xX(VV, XV) {
      let PV = [];
      for (let pV of XV.split(" ")) {
        let XV = [];
        for (let PV of pV.split(".")) {
          let tV = VV[PV] || SV.m[PV];
          tV ? "function" == typeof tV ? XV.length ? XV = XV.map(tV) : yX(PV, `Modifier ${PV} used at start of tag`) : XV.length ? yX(PV, `Tag ${PV} used as modifier`) : XV = Array.isArray(tV) ? tV : [tV] : yX(PV, `Unknown highlighting tag ${PV}`)
        }
        for (let VV of XV) PV.push(VV)
      }
      if (!PV.length) return 0;
      let tV = XV.replace(/ /g, "_"),
        fV = tV + " " + PV.map((VV => VV.id)),
        IV = MX[fV];
      if (IV) return IV.id;
      let gV = MX[fV] = pV.k.define({
        id: NX.length,
        name: tV,
        props: [(0, SV.f)({
          [tV]: PV
        })]
      });
      return NX.push(gV), gV.id
    }
    IV.e.RTL, IV.e.LTR
  },
  55169: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => sV,
      h: () => lV
    });
    var tV = PV(55119),
      pV = PV(55116),
      fV = PV(55130);
    class IV {
      constructor(VV, XV, PV) {
        this.from = VV, this.to = XV, this.diagnostic = PV
      }
    }
    class SV {
      constructor(VV, XV, PV) {
        this.diagnostics = VV, this.panel = XV, this.selected = PV
      }
      static init(VV, XV, PV) {
        let fV = PV.facet(UV).markerFilter;
        fV && (VV = fV(VV, PV));
        let IV = VV.slice().sort(((VV, XV) => VV.from - XV.from || VV.to - XV.to)),
          jV = new pV.z,
          ZV = [],
          cV = 0,
          bV = PV.doc.iter(),
          kV = 0,
          LV = PV.doc.length;
        for (let pV = 0;;) {
          let VV, XV, PV = pV == IV.length ? null : IV[pV];
          if (!PV && !ZV.length) break;
          if (ZV.length) VV = cV, XV = ZV.reduce(((VV, XV) => Math.min(VV, XV.to)), PV && PV.from > VV ? PV.from : 1e8);
          else {
            if (VV = PV.from, VV > LV) break;
            XV = PV.to, ZV.push(PV), pV++
          }
          for (; pV < IV.length;) {
            let PV = IV[pV];
            if (PV.from != VV || !(PV.to > PV.from || PV.to == VV)) {
              XV = Math.min(PV.from, XV);
              break
            }
            ZV.push(PV), pV++, XV = Math.min(PV.to, XV)
          }
          XV = Math.min(XV, LV);
          let fV = !1;
          if (ZV.some((PV => PV.from == VV && (PV.to == XV || XV == LV))) && (fV = VV == XV, !fV && XV - VV < 10)) {
            let PV = VV - (kV + bV.value.length);
            PV > 0 && (bV.next(PV), kV = VV);
            for (let tV = VV;;) {
              if (tV >= XV) {
                fV = !0;
                break
              }
              if (!bV.lineBreak && kV + bV.value.length > tV) break;
              tV = kV + bV.value.length, kV += bV.value.length, bV.next()
            }
          }
          let SV = zV(ZV);
          if (fV) jV.add(VV, VV, tV.b.widget({
            widget: new FV(SV),
            diagnostics: ZV.slice()
          }));
          else {
            let PV = ZV.reduce(((VV, XV) => XV.markClass ? VV + " " + XV.markClass : VV), "");
            jV.add(VV, XV, tV.b.mark({
              class: "cm-lintRange cm-lintRange-" + SV + PV,
              diagnostics: ZV.slice(),
              inclusiveEnd: ZV.some((VV => VV.to > XV))
            }))
          }
          if (cV = XV, cV == LV) break;
          for (let tV = 0; tV < ZV.length; tV++) ZV[tV].to <= cV && ZV.splice(tV--, 1)
        }
        let TV = jV.finish();
        return new SV(TV, XV, gV(TV))
      }
    }

    function gV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tV = null;
      return VV.between(PV, 1e9, ((VV, PV, pV) => {
        let {
          spec: fV
        } = pV;
        if (!(XV && fV.diagnostics.indexOf(XV) < 0))
          if (tV) {
            if (fV.diagnostics.indexOf(tV.diagnostic) < 0) return !1;
            tV = new IV(tV.from, PV, tV.diagnostic)
          } else tV = new IV(VV, PV, XV || fV.diagnostics[0])
      })), tV
    }

    function jV(VV, XV) {
      let PV = XV.pos,
        tV = XV.end || PV,
        pV = VV.state.facet(UV).hideOn(VV, PV, tV);
      if (null != pV) return pV;
      let fV = VV.startState.doc.lineAt(XV.pos);
      return !(!VV.effects.some((VV => VV.is(cV))) && !VV.changes.touchesRange(fV.from, Math.max(fV.to, tV)))
    }

    function ZV(VV, XV) {
      return VV.field(LV, !1) ? XV : XV.concat(pV.I.appendConfig.of(uV))
    }
    const cV = pV.I.define(),
      bV = pV.I.define(),
      kV = pV.I.define(),
      LV = pV.M.define({
        create: () => new SV(tV.b.none, null, null),
        update(VV, XV) {
          if (XV.docChanged && VV.diagnostics.size) {
            let PV = VV.diagnostics.map(XV.changes),
              tV = null,
              pV = VV.panel;
            if (VV.selected) {
              let pV = XV.changes.mapPos(VV.selected.from, 1);
              tV = gV(PV, VV.selected.diagnostic, pV) || gV(PV, null, pV)
            }!PV.size && pV && XV.state.facet(UV).autoPanel && (pV = null), VV = new SV(PV, pV, tV)
          }
          for (let PV of XV.effects)
            if (PV.is(cV)) {
              let tV = XV.state.facet(UV).autoPanel ? PV.value.length ? rV.open : null : VV.panel;
              VV = SV.init(PV.value, tV, XV.state)
            } else PV.is(bV) ? VV = new SV(VV.diagnostics, PV.value ? rV.open : null, VV.selected) : PV.is(kV) && (VV = new SV(VV.diagnostics, VV.panel, PV.value));
          return VV
        },
        provide: VV => [tV.gb.from(VV, (VV => VV.panel)), tV.h.UX.from(VV, (VV => VV.diagnostics))]
      });
    const TV = tV.b.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function wV(VV, XV, PV) {
      let tV, {
          diagnostics: pV
        } = VV.state.field(LV),
        fV = -1,
        IV = -1;
      pV.between(XV - (PV < 0 ? 1 : 0), XV + (PV > 0 ? 1 : 0), ((VV, pV, SV) => {
        let {
          spec: gV
        } = SV;
        if (XV >= VV && XV <= pV && (VV == pV || (XV > VV || PV > 0) && (XV < pV || PV < 0))) return tV = gV.diagnostics, fV = VV, IV = pV, !1
      }));
      let SV = VV.state.facet(UV).tooltipFilter;
      return tV && SV && (tV = SV(tV, VV.state)), tV ? {
        pos: fV,
        end: IV,
        above: VV.state.doc.lineAt(fV).to < IV,
        create: () => ({
          dom: nV(VV, tV)
        })
      } : null
    }

    function nV(VV, XV) {
      return (0, fV.d)("ul", {
        class: "cm-tooltip-lint"
      }, XV.map((XV => OV(VV, XV, !1))))
    }
    const eV = VV => {
        let XV = VV.state.field(LV, !1);
        return !(!XV || !XV.panel) && (VV.dispatch({
          effects: bV.of(!1)
        }), !0)
      },
      sV = [{
        key: "Mod-Shift-m",
        run: VV => {
          let XV = VV.state.field(LV, !1);
          XV && XV.panel || VV.dispatch({
            effects: ZV(VV.state, [bV.of(!0)])
          });
          let PV = (0, tV.A)(VV, rV.open);
          return PV && PV.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: VV => {
          let XV = VV.state.field(LV, !1);
          if (!XV) return !1;
          let PV = VV.state.selection.main,
            tV = gV(XV.diagnostics, null, PV.to + 1);
          return !(!tV && (tV = gV(XV.diagnostics, null, 0), !tV || tV.from == PV.from && tV.to == PV.to)) && (VV.dispatch({
            selection: {
              anchor: tV.from,
              head: tV.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      YV = tV.m.fromClass(class {
        constructor(VV) {
          this.view = VV, this.timeout = -1, this.set = !0;
          let {
            delay: XV
          } = VV.state.facet(UV);
          this.lintTime = Date.now() + XV, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, XV)
        }
        run() {
          clearTimeout(this.timeout);
          let VV = Date.now();
          if (VV < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - VV);
          else {
            this.set = !1;
            let {
              state: VV
            } = this.view, {
              sources: XV
            } = VV.facet(UV);
            XV.length && function(VV, XV, PV) {
              let tV = [],
                pV = -1;
              for (let fV of VV) fV.then((PV => {
                tV.push(PV), clearTimeout(pV), tV.length == VV.length ? XV(tV) : pV = setTimeout((() => XV(tV)), 200)
              }), PV)
            }(XV.map((VV => Promise.resolve(VV(this.view)))), (XV => {
              this.view.state.doc == VV.doc && this.view.dispatch(function(VV, XV) {
                return {
                  effects: ZV(VV, [cV.of(XV)])
                }
              }(this.view.state, XV.reduce(((VV, XV) => VV.concat(XV)))))
            }), (VV => {
              (0, tV.V)(this.view.state, VV)
            }))
          }
        }
        update(VV) {
          let XV = VV.state.facet(UV);
          (VV.docChanged || XV != VV.startState.facet(UV) || XV.needsRefresh && XV.needsRefresh(VV)) && (this.lintTime = Date.now() + XV.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, XV.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const UV = pV.q.define({
      combine: VV => ({
        sources: VV.map((VV => VV.source)).filter((VV => null != VV)),
        ...(0, pV.Z)(VV.map((VV => VV.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: CV,
          tooltipFilter: CV,
          needsRefresh: (VV, XV) => VV ? XV ? PV => VV(PV) || XV(PV) : VV : XV,
          hideOn: (VV, XV) => VV ? XV ? (PV, tV, pV) => VV(PV, tV, pV) || XV(PV, tV, pV) : VV : XV,
          autoPanel: (VV, XV) => VV || XV
        })
      })
    });

    function CV(VV, XV) {
      return VV ? XV ? (PV, tV) => XV(VV(PV, tV), tV) : VV : XV
    }

    function lV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [UV.of({
        source: VV,
        config: XV
      }), YV, uV]
    }

    function EV(VV) {
      let XV = [];
      if (VV) VV: for (let {
          name: PV
        }
        of VV) {
        for (let VV = 0; VV < PV.length; VV++) {
          let tV = PV[VV];
          if (/[a-zA-Z]/.test(tV) && !XV.some((VV => VV.toLowerCase() == tV.toLowerCase()))) {
            XV.push(tV);
            continue VV
          }
        }
        XV.push("")
      }
      return XV
    }

    function OV(VV, XV, PV) {
      var tV;
      let pV = PV ? EV(XV.actions) : [];
      return (0, fV.d)("li", {
        class: "cm-diagnostic cm-diagnostic-" + XV.severity
      }, (0, fV.d)("span", {
        class: "cm-diagnosticText"
      }, XV.renderMessage ? XV.renderMessage(VV) : XV.message), null === (tV = XV.actions) || void 0 === tV ? void 0 : tV.map(((PV, tV) => {
        let IV = !1,
          SV = tV => {
            if (tV.preventDefault(), IV) return;
            IV = !0;
            let pV = gV(VV.state.field(LV).diagnostics, XV);
            pV && PV.apply(VV, pV.from, pV.to)
          },
          {
            name: jV
          } = PV,
          ZV = pV[tV] ? jV.indexOf(pV[tV]) : -1,
          cV = ZV < 0 ? jV : [jV.slice(0, ZV), (0, fV.d)("u", jV.slice(ZV, ZV + 1)), jV.slice(ZV + 1)],
          bV = PV.markClass ? " " + PV.markClass : "";
        return (0, fV.d)("button", {
          type: "button",
          class: "cm-diagnosticAction" + bV,
          onclick: SV,
          onmousedown: SV,
          "aria-label": ` Action: ${jV}${ZV<0?"":` (access key "${pV[tV]})"`}.`
        }, cV)
      })), XV.source && (0, fV.d)("div", {
        class: "cm-diagnosticSource"
      }, XV.source))
    }
    class FV extends tV.n {
      constructor(VV) {
        super(), this.sev = VV
      }
      eq(VV) {
        return VV.sev == this.sev
      }
      toDOM() {
        return (0, fV.d)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class KV {
      constructor(VV, XV) {
        this.diagnostic = XV, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = OV(VV, XV, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class rV {
      constructor(VV) {
        this.view = VV, this.items = [];
        this.list = (0, fV.d)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: XV => {
            if (!(XV.ctrlKey || XV.altKey || XV.metaKey)) {
              if (27 == XV.keyCode) eV(this.view), this.view.focus();
              else if (38 == XV.keyCode || 33 == XV.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == XV.keyCode || 34 == XV.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == XV.keyCode) this.moveSelection(0);
              else if (35 == XV.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == XV.keyCode) this.view.focus();
              else {
                if (!(XV.keyCode >= 65 && XV.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: PV
                  } = this.items[this.selectedIndex], tV = EV(PV.actions);
                  for (let pV = 0; pV < tV.length; pV++)
                    if (tV[pV].toUpperCase().charCodeAt(0) == XV.keyCode) {
                      let XV = gV(this.view.state.field(LV).diagnostics, PV);
                      XV && PV.actions[pV].apply(VV, XV.from, XV.to)
                    }
                }
              }
              XV.preventDefault()
            }
          },
          onclick: VV => {
            for (let XV = 0; XV < this.items.length; XV++) this.items[XV].dom.contains(VV.target) && this.moveSelection(XV)
          }
        }), this.dom = (0, fV.d)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, fV.d)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => eV(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let VV = this.view.state.field(LV).selected;
        if (!VV) return -1;
        for (let XV = 0; XV < this.items.length; XV++)
          if (this.items[XV].diagnostic == VV.diagnostic) return XV;
        return -1
      }
      update() {
        let {
          diagnostics: VV,
          selected: XV
        } = this.view.state.field(LV), PV = 0, tV = !1, pV = null, fV = new Set;
        for (VV.between(0, this.view.state.doc.length, ((VV, IV, SV) => {
            let {
              spec: gV
            } = SV;
            for (let jV of gV.diagnostics) {
              if (fV.has(jV)) continue;
              fV.add(jV);
              let VV, IV = -1;
              for (let XV = PV; XV < this.items.length; XV++)
                if (this.items[XV].diagnostic == jV) {
                  IV = XV;
                  break
                } IV < 0 ? (VV = new KV(this.view, jV), this.items.splice(PV, 0, VV), tV = !0) : (VV = this.items[IV], IV > PV && (this.items.splice(PV, IV - PV), tV = !0)), XV && VV.diagnostic == XV.diagnostic ? VV.dom.hasAttribute("aria-selected") || (VV.dom.setAttribute("aria-selected", "true"), pV = VV) : VV.dom.hasAttribute("aria-selected") && VV.dom.removeAttribute("aria-selected"), PV++
            }
          })); PV < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) tV = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new KV(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), tV = !0), pV ? (this.list.setAttribute("aria-activedescendant", pV.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: pV.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: VV => {
            let {
              sel: XV,
              panel: PV
            } = VV, tV = PV.height / this.list.offsetHeight;
            XV.top < PV.top ? this.list.scrollTop -= (PV.top - XV.top) / tV : XV.bottom > PV.bottom && (this.list.scrollTop += (XV.bottom - PV.bottom) / tV)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), tV && this.sync()
      }
      sync() {
        let VV = this.list.firstChild;

        function XV() {
          let XV = VV;
          VV = XV.nextSibling, XV.remove()
        }
        for (let PV of this.items)
          if (PV.dom.parentNode == this.list) {
            for (; VV != PV.dom;) XV();
            VV = PV.dom.nextSibling
          } else this.list.insertBefore(PV.dom, VV);
        for (; VV;) XV()
      }
      moveSelection(VV) {
        if (this.selectedIndex < 0) return;
        let XV = gV(this.view.state.field(LV).diagnostics, this.items[VV].diagnostic);
        XV && this.view.dispatch({
          selection: {
            anchor: XV.from,
            head: XV.to
          },
          scrollIntoView: !0,
          effects: kV.of(XV)
        })
      }
      static open(VV) {
        return new rV(VV)
      }
    }

    function WV(VV) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(VV)}</svg>')`
    }

    function dV(VV) {
      return WV(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${VV}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const aV = tV.h.baseTheme({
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
        backgroundImage: dV("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: dV("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: dV("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: dV("#66d")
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

    function iV(VV) {
      return "error" == VV ? 4 : "warning" == VV ? 3 : "info" == VV ? 2 : 1
    }

    function zV(VV) {
      let XV = "hint",
        PV = 1;
      for (let tV of VV) {
        let VV = iV(tV.severity);
        VV > PV && (PV = VV, XV = tV.severity)
      }
      return XV
    }
    tV.l;
    const uV = [LV, tV.h.UX.compute([LV], (VV => {
      let {
        selected: XV,
        panel: PV
      } = VV.field(LV);
      return XV && PV && XV.from != XV.to ? tV.b.set([TV.range(XV.from, XV.to)]) : tV.b.none
    })), (0, tV.N)(wV, {
      hideOn: jV
    }), aV]
  },
  55162: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => HV,
      g: () => nV,
      k: () => mV
    });
    var tV = PV(55119),
      pV = PV(55116),
      fV = PV(55130);
    const IV = "function" == typeof String.prototype.normalize ? VV => VV.normalize("NFKD") : VV => VV;
    class SV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV.length,
          pV = arguments.length > 4 ? arguments[4] : void 0,
          fV = arguments.length > 5 ? arguments[5] : void 0;
        this.test = fV, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = VV.iterRange(PV, tV), this.bufferStart = PV, this.normalize = pV ? VV => pV(IV(VV)) : IV, this.query = this.normalize(XV)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, pV.V)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let VV = this.peek();
          if (VV < 0) return this.done = !0, this;
          let XV = (0, pV.kb)(VV),
            PV = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, pV.W)(VV);
          let tV = this.normalize(XV);
          if (tV.length)
            for (let pV = 0, fV = PV;; pV++) {
              let VV = tV.charCodeAt(pV),
                IV = this.match(VV, fV, this.bufferPos + this.bufferStart);
              if (pV == tV.length - 1) {
                if (IV) return this.value = IV, this;
                break
              }
              fV == PV && pV < XV.length && XV.charCodeAt(pV) == VV && fV++
            }
        }
      }
      match(VV, XV, PV) {
        let tV = null;
        for (let pV = 0; pV < this.matches.length; pV += 2) {
          let XV = this.matches[pV],
            fV = !1;
          this.query.charCodeAt(XV) == VV && (XV == this.query.length - 1 ? tV = {
            from: this.matches[pV + 1],
            to: PV
          } : (this.matches[pV]++, fV = !0)), fV || (this.matches.splice(pV, 2), pV -= 2)
        }
        return this.query.charCodeAt(0) == VV && (1 == this.query.length ? tV = {
          from: XV,
          to: PV
        } : this.matches.push(1, XV)), tV && this.test && !this.test(tV.from, tV.to, this.buffer, this.bufferStart) && (tV = null), tV
      }
    }
    "undefined" != typeof Symbol && (SV.prototype[Symbol.iterator] = function() {
      return this
    });
    const gV = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      jV = "gm" + (null == /x/.unicode ? "" : "u");
    class ZV {
      constructor(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : VV.length;
        if (this.text = VV, this.to = pV, this.curLine = "", this.done = !1, this.value = gV, /\\[sWDnr]|\n|\r|\[\^/.test(XV)) return new kV(VV, XV, PV, tV, pV);
        this.re = new RegExp(XV, jV + ((null === PV || void 0 === PV ? void 0 : PV.ignoreCase) ? "i" : "")), this.test = null === PV || void 0 === PV ? void 0 : PV.test, this.iter = VV.iter();
        let fV = VV.lineAt(tV);
        this.curLineStart = fV.from, this.matchPos = LV(VV, tV), this.getLine(this.curLineStart)
      }
      getLine(VV) {
        this.iter.next(VV), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let VV = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = VV;
          let XV = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (XV) {
            let PV = this.curLineStart + XV.index,
              tV = PV + XV[0].length;
            if (this.matchPos = LV(this.text, tV + (PV == tV ? 1 : 0)), PV == this.curLineStart + this.curLine.length && this.nextLine(), (PV < tV || PV > this.value.to) && (!this.test || this.test(PV, tV, XV))) return this.value = {
              from: PV,
              to: tV,
              match: XV
            }, this;
            VV = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), VV = 0
          }
        }
      }
    }
    const cV = new WeakMap;
    class bV {
      constructor(VV, XV) {
        this.from = VV, this.text = XV
      }
      get to() {
        return this.from + this.text.length
      }
      static get(VV, XV, PV) {
        let tV = cV.get(VV);
        if (!tV || tV.from >= PV || tV.to <= XV) {
          let tV = new bV(XV, VV.sliceString(XV, PV));
          return cV.set(VV, tV), tV
        }
        if (tV.from == XV && tV.to == PV) return tV;
        let {
          text: pV,
          from: fV
        } = tV;
        return fV > XV && (pV = VV.sliceString(XV, fV) + pV, fV = XV), tV.to < PV && (pV += VV.sliceString(tV.to, PV)), cV.set(VV, new bV(fV, pV)), new bV(XV, pV.slice(XV - fV, PV - fV))
      }
    }
    class kV {
      constructor(VV, XV, PV, tV, pV) {
        this.text = VV, this.to = pV, this.done = !1, this.value = gV, this.matchPos = LV(VV, tV), this.re = new RegExp(XV, jV + ((null === PV || void 0 === PV ? void 0 : PV.ignoreCase) ? "i" : "")), this.test = null === PV || void 0 === PV ? void 0 : PV.test, this.flat = bV.get(VV, tV, this.chunkEnd(tV + 5e3))
      }
      chunkEnd(VV) {
        return VV >= this.to ? this.to : this.text.lineAt(VV).to
      }
      next() {
        for (;;) {
          let VV = this.re.lastIndex = this.matchPos - this.flat.from,
            XV = this.re.exec(this.flat.text);
          if (XV && !XV[0] && XV.index == VV && (this.re.lastIndex = VV + 1, XV = this.re.exec(this.flat.text)), XV) {
            let VV = this.flat.from + XV.index,
              PV = VV + XV[0].length;
            if ((this.flat.to >= this.to || XV.index + XV[0].length <= this.flat.text.length - 10) && (!this.test || this.test(VV, PV, XV))) return this.value = {
              from: VV,
              to: PV,
              match: XV
            }, this.matchPos = LV(this.text, PV + (VV == PV ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = bV.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function LV(VV, XV) {
      if (XV >= VV.length) return XV;
      let PV, tV = VV.lineAt(XV);
      for (; XV < tV.to && (PV = tV.text.charCodeAt(XV - tV.from)) >= 56320 && PV < 57344;) XV++;
      return XV
    }
    "undefined" != typeof Symbol && (ZV.prototype[Symbol.iterator] = kV.prototype[Symbol.iterator] = function() {
      return this
    });
    const TV = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      wV = pV.q.define({
        combine: VV => (0, pV.Z)(VV, TV, {
          highlightWordAroundCursor: (VV, XV) => VV || XV,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function nV(VV) {
      let XV = [CV, UV];
      return VV && XV.push(wV.of(VV)), XV
    }
    const eV = tV.b.mark({
        class: "cm-selectionMatch"
      }),
      sV = tV.b.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function YV(VV, XV, PV, tV) {
      return (0 == PV || VV(XV.sliceDoc(PV - 1, PV)) != pV.e.Word) && (tV == XV.doc.length || VV(XV.sliceDoc(tV, tV + 1)) != pV.e.Word)
    }
    const UV = tV.m.fromClass(class {
        constructor(VV) {
          this.UX = this.getDeco(VV)
        }
        update(VV) {
          (VV.selectionSet || VV.docChanged || VV.viewportChanged) && (this.UX = this.getDeco(VV.view))
        }
        getDeco(VV) {
          let XV = VV.state.facet(wV),
            {
              state: PV
            } = VV,
            fV = PV.selection;
          if (fV.Lw.length > 1) return tV.b.none;
          let IV, gV = fV.main,
            jV = null;
          if (gV.empty) {
            if (!XV.highlightWordAroundCursor) return tV.b.none;
            let VV = PV.wordAt(gV.head);
            if (!VV) return tV.b.none;
            jV = PV.charCategorizer(gV.head), IV = PV.sliceDoc(VV.from, VV.to)
          } else {
            let VV = gV.to - gV.from;
            if (VV < XV.minSelectionLength || VV > 200) return tV.b.none;
            if (XV.wholeWords) {
              if (IV = PV.sliceDoc(gV.from, gV.to), jV = PV.charCategorizer(gV.head), !YV(jV, PV, gV.from, gV.to) || ! function(VV, XV, PV, tV) {
                  return VV(XV.sliceDoc(PV, PV + 1)) == pV.e.Word && VV(XV.sliceDoc(tV - 1, tV)) == pV.e.Word
                }(jV, PV, gV.from, gV.to)) return tV.b.none
            } else if (IV = PV.sliceDoc(gV.from, gV.to), !IV) return tV.b.none
          }
          let ZV = [];
          for (let pV of VV.HXV) {
            let VV = new SV(PV.doc, IV, pV.from, pV.to);
            for (; !VV.next().done;) {
              let {
                from: pV,
                to: fV
              } = VV.value;
              if ((!jV || YV(jV, PV, pV, fV)) && (gV.empty && pV <= gV.from && fV >= gV.to ? ZV.push(sV.range(pV, fV)) : (pV >= gV.to || fV <= gV.from) && ZV.push(eV.range(pV, fV)), ZV.length > XV.maxMatches)) return tV.b.none
            }
          }
          return tV.b.set(ZV)
        }
      }, {
        UX: VV => VV.UX
      }),
      CV = tV.h.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const lV = pV.q.define({
      combine: VV => (0, pV.Z)(VV, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: VV => new VX(VV),
        scrollToMatch: VV => tV.h.scrollIntoView(VV)
      })
    });
    class EV {
      constructor(VV) {
        this.search = VV.search, this.caseSensitive = !!VV.caseSensitive, this.literal = !!VV.literal, this.regexp = !!VV.regexp, this.replace = VV.replace || "", this.valid = !!this.search && (!this.regexp || function(VV) {
          try {
            return new RegExp(VV, jV), !0
          } catch (XV) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!VV.wholeWord, this.test = VV.test
      }
      unquote(VV) {
        return this.literal ? VV : VV.replace(/\\([nrt\\])/g, ((VV, XV) => "n" == XV ? "\n" : "r" == XV ? "\r" : "t" == XV ? "\t" : "\\"))
      }
      eq(VV) {
        return this.search == VV.search && this.replace == VV.replace && this.caseSensitive == VV.caseSensitive && this.regexp == VV.regexp && this.wholeWord == VV.wholeWord && this.test == VV.test
      }
      create() {
        return this.regexp ? new aV(this) : new KV(this)
      }
      getCursor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = VV.doc ? VV : pV.m.create({
            doc: VV
          });
        return null == PV && (PV = tV.doc.length), this.regexp ? rV(this, tV, XV, PV) : FV(this, tV, XV, PV)
      }
    }
    class OV {
      constructor(VV) {
        this.spec = VV
      }
    }

    function FV(VV, XV, PV, tV) {
      let fV;
      var IV, gV;
      return VV.wholeWord && (IV = XV.doc, gV = XV.charCategorizer(XV.selection.main.head), fV = (VV, XV, PV, tV) => ((tV > VV || tV + PV.length < XV) && (tV = Math.max(0, VV - 2), PV = IV.sliceString(tV, Math.min(IV.length, XV + 2))), (gV(WV(PV, VV - tV)) != pV.e.Word || gV(dV(PV, VV - tV)) != pV.e.Word) && (gV(dV(PV, XV - tV)) != pV.e.Word || gV(WV(PV, XV - tV)) != pV.e.Word))), VV.test && (fV = function(VV, XV, PV) {
        return (tV, pV, fV, IV) => {
          if (PV && !PV(tV, pV, fV, IV)) return !1;
          let SV = tV >= IV && pV <= IV + fV.length ? fV.slice(tV - IV, pV - IV) : XV.doc.sliceString(tV, pV);
          return VV(SV, XV, tV, pV)
        }
      }(VV.test, XV, fV)), new SV(XV.doc, VV.unquoted, PV, tV, VV.caseSensitive ? void 0 : VV => VV.toLowerCase(), fV)
    }
    class KV extends OV {
      constructor(VV) {
        super(VV)
      }
      nextMatch(VV, XV, PV) {
        let tV = FV(this.spec, VV, PV, VV.doc.length).nextOverlapping();
        if (tV.done) {
          let PV = Math.min(VV.doc.length, XV + this.spec.unquoted.length);
          tV = FV(this.spec, VV, 0, PV).nextOverlapping()
        }
        return tV.done || tV.value.from == XV && tV.value.to == PV ? null : tV.value
      }
      prevMatchInRange(VV, XV, PV) {
        for (let tV = PV;;) {
          let PV = Math.max(XV, tV - 1e4 - this.spec.unquoted.length),
            pV = FV(this.spec, VV, PV, tV),
            fV = null;
          for (; !pV.nextOverlapping().done;) fV = pV.value;
          if (fV) return fV;
          if (PV == XV) return null;
          tV -= 1e4
        }
      }
      prevMatch(VV, XV, PV) {
        let tV = this.prevMatchInRange(VV, 0, XV);
        return tV || (tV = this.prevMatchInRange(VV, Math.max(0, PV - this.spec.unquoted.length), VV.doc.length)), !tV || tV.from == XV && tV.to == PV ? null : tV
      }
      getReplacement(VV) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(VV, XV) {
        let PV = FV(this.spec, VV, 0, VV.doc.length),
          tV = [];
        for (; !PV.next().done;) {
          if (tV.length >= XV) return null;
          tV.push(PV.value)
        }
        return tV
      }
      highlight(VV, XV, PV, tV) {
        let pV = FV(this.spec, VV, Math.max(0, XV - this.spec.unquoted.length), Math.min(PV + this.spec.unquoted.length, VV.doc.length));
        for (; !pV.next().done;) tV(pV.value.from, pV.value.to)
      }
    }

    function rV(VV, XV, PV, tV) {
      let fV;
      var IV;
      return VV.wholeWord && (IV = XV.charCategorizer(XV.selection.main.head), fV = (VV, XV, PV) => !PV[0].length || (IV(WV(PV.input, PV.index)) != pV.e.Word || IV(dV(PV.input, PV.index)) != pV.e.Word) && (IV(dV(PV.input, PV.index + PV[0].length)) != pV.e.Word || IV(WV(PV.input, PV.index + PV[0].length)) != pV.e.Word)), VV.test && (fV = function(VV, XV, PV) {
        return (tV, pV, fV) => (!PV || PV(tV, pV, fV)) && VV(fV[0], XV, tV, pV)
      }(VV.test, XV, fV)), new ZV(XV.doc, VV.search, {
        ignoreCase: !VV.caseSensitive,
        test: fV
      }, PV, tV)
    }

    function WV(VV, XV) {
      return VV.slice((0, pV.cb)(VV, XV, !1), XV)
    }

    function dV(VV, XV) {
      return VV.slice(XV, (0, pV.cb)(VV, XV))
    }
    class aV extends OV {
      nextMatch(VV, XV, PV) {
        let tV = rV(this.spec, VV, PV, VV.doc.length).next();
        return tV.done && (tV = rV(this.spec, VV, 0, XV).next()), tV.done ? null : tV.value
      }
      prevMatchInRange(VV, XV, PV) {
        for (let tV = 1;; tV++) {
          let pV = Math.max(XV, PV - 1e4 * tV),
            fV = rV(this.spec, VV, pV, PV),
            IV = null;
          for (; !fV.next().done;) IV = fV.value;
          if (IV && (pV == XV || IV.from > pV + 10)) return IV;
          if (pV == XV) return null
        }
      }
      prevMatch(VV, XV, PV) {
        return this.prevMatchInRange(VV, 0, XV) || this.prevMatchInRange(VV, PV, VV.doc.length)
      }
      getReplacement(VV) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((XV, PV) => {
          if ("&" == PV) return VV.match[0];
          if ("$" == PV) return "$";
          for (let tV = PV.length; tV > 0; tV--) {
            let XV = +PV.slice(0, tV);
            if (XV > 0 && XV < VV.match.length) return VV.match[XV] + PV.slice(tV)
          }
          return XV
        }))
      }
      matchAll(VV, XV) {
        let PV = rV(this.spec, VV, 0, VV.doc.length),
          tV = [];
        for (; !PV.next().done;) {
          if (tV.length >= XV) return null;
          tV.push(PV.value)
        }
        return tV
      }
      highlight(VV, XV, PV, tV) {
        let pV = rV(this.spec, VV, Math.max(0, XV - 250), Math.min(PV + 250, VV.doc.length));
        for (; !pV.next().done;) tV(pV.value.from, pV.value.to)
      }
    }
    const iV = pV.I.define(),
      zV = pV.I.define(),
      uV = pV.M.define({
        create: VV => new vV(MV(VV).create(), null),
        update(VV, XV) {
          for (let PV of XV.effects) PV.is(iV) ? VV = new vV(PV.value.create(), VV.panel) : PV.is(zV) && (VV = new vV(VV.query, PV.value ? RV : null));
          return VV
        },
        provide: VV => tV.gb.from(VV, (VV => VV.panel))
      });
    class vV {
      constructor(VV, XV) {
        this.query = VV, this.panel = XV
      }
    }
    const DV = tV.b.mark({
        class: "cm-searchMatch"
      }),
      BV = tV.b.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      QV = tV.m.fromClass(class {
        constructor(VV) {
          this.view = VV, this.UX = this.highlight(VV.state.field(uV))
        }
        update(VV) {
          let XV = VV.state.field(uV);
          (XV != VV.startState.field(uV) || VV.docChanged || VV.selectionSet || VV.viewportChanged) && (this.UX = this.highlight(XV))
        }
        highlight(VV) {
          let {
            query: XV,
            panel: PV
          } = VV;
          if (!PV || !XV.spec.valid) return tV.b.none;
          let {
            view: fV
          } = this, IV = new pV.z;
          for (let tV = 0, pV = fV.HXV, SV = pV.length; tV < SV; tV++) {
            let {
              from: VV,
              to: PV
            } = pV[tV];
            for (; tV < SV - 1 && PV > pV[tV + 1].from - 500;) PV = pV[++tV].to;
            XV.highlight(fV.state, VV, PV, ((VV, XV) => {
              let PV = fV.state.selection.Lw.some((PV => PV.from == VV && PV.to == XV));
              IV.add(VV, XV, PV ? BV : DV)
            }))
          }
          return IV.finish()
        }
      }, {
        UX: VV => VV.UX
      });

    function oV(VV) {
      return XV => {
        let PV = XV.state.field(uV, !1);
        return PV && PV.query.spec.valid ? VV(XV, PV) : xV(XV)
      }
    }
    const hV = oV(((VV, XV) => {
        let {
          query: PV
        } = XV, {
          to: tV
        } = VV.state.selection.main, fV = PV.nextMatch(VV.state, tV, tV);
        if (!fV) return !1;
        let IV = pV.i.single(fV.from, fV.to),
          SV = VV.state.facet(lV);
        return VV.dispatch({
          selection: IV,
          effects: [pX(VV, fV), SV.scrollToMatch(IV.main, VV)],
          userEvent: "select.search"
        }), yV(VV), !0
      })),
      qV = oV(((VV, XV) => {
        let {
          query: PV
        } = XV, {
          state: tV
        } = VV, {
          from: fV
        } = tV.selection.main, IV = PV.prevMatch(tV, fV, fV);
        if (!IV) return !1;
        let SV = pV.i.single(IV.from, IV.to),
          gV = VV.state.facet(lV);
        return VV.dispatch({
          selection: SV,
          effects: [pX(VV, IV), gV.scrollToMatch(SV.main, VV)],
          userEvent: "select.search"
        }), yV(VV), !0
      })),
      GV = oV(((VV, XV) => {
        let {
          query: PV
        } = XV, tV = PV.matchAll(VV.state, 1e3);
        return !(!tV || !tV.length) && (VV.dispatch({
          selection: pV.i.create(tV.map((VV => pV.i.range(VV.from, VV.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      JV = oV(((VV, XV) => {
        let {
          query: PV
        } = XV, {
          state: fV
        } = VV, {
          from: IV,
          to: SV
        } = fV.selection.main;
        if (fV.readOnly) return !1;
        let gV = PV.nextMatch(fV, IV, IV);
        if (!gV) return !1;
        let jV, ZV, cV = gV,
          bV = [],
          kV = [];
        cV.from == IV && cV.to == SV && (ZV = fV.toText(PV.getReplacement(cV)), bV.push({
          from: cV.from,
          to: cV.to,
          insert: ZV
        }), cV = PV.nextMatch(fV, cV.from, cV.to), kV.push(tV.h.announce.of(fV.phrase("replaced match on line $", fV.doc.lineAt(IV).number) + ".")));
        let LV = VV.state.changes(bV);
        return cV && (jV = pV.i.single(cV.from, cV.to).map(LV), kV.push(pX(VV, cV)), kV.push(fV.facet(lV).scrollToMatch(jV.main, VV))), VV.dispatch({
          changes: LV,
          selection: jV,
          effects: kV,
          userEvent: "input.replace"
        }), !0
      })),
      NV = oV(((VV, XV) => {
        let {
          query: PV
        } = XV;
        if (VV.state.readOnly) return !1;
        let pV = PV.matchAll(VV.state, 1e9).map((VV => {
          let {
            from: XV,
            to: tV
          } = VV;
          return {
            from: XV,
            to: tV,
            insert: PV.getReplacement(VV)
          }
        }));
        if (!pV.length) return !1;
        let fV = VV.state.phrase("replaced $ matches", pV.length) + ".";
        return VV.dispatch({
          changes: pV,
          effects: tV.h.announce.of(fV),
          userEvent: "input.replace.all"
        }), !0
      }));

    function RV(VV) {
      return VV.state.facet(lV).createPanel(VV)
    }

    function MV(VV, XV) {
      var PV, tV, pV, fV, IV;
      let SV = VV.selection.main,
        gV = SV.empty || SV.to > SV.from + 100 ? "" : VV.sliceDoc(SV.from, SV.to);
      if (XV && !gV) return XV;
      let jV = VV.facet(lV);
      return new EV({
        search: (null !== (PV = null === XV || void 0 === XV ? void 0 : XV.literal) && void 0 !== PV ? PV : jV.literal) ? gV : gV.replace(/\n/g, "\\n"),
        caseSensitive: null !== (tV = null === XV || void 0 === XV ? void 0 : XV.caseSensitive) && void 0 !== tV ? tV : jV.caseSensitive,
        literal: null !== (pV = null === XV || void 0 === XV ? void 0 : XV.literal) && void 0 !== pV ? pV : jV.literal,
        regexp: null !== (fV = null === XV || void 0 === XV ? void 0 : XV.regexp) && void 0 !== fV ? fV : jV.regexp,
        wholeWord: null !== (IV = null === XV || void 0 === XV ? void 0 : XV.wholeWord) && void 0 !== IV ? IV : jV.wholeWord
      })
    }

    function AV(VV) {
      let XV = (0, tV.A)(VV, RV);
      return XV && XV.dom.querySelector("[main-field]")
    }

    function yV(VV) {
      let XV = AV(VV);
      XV && XV == VV.root.activeElement && XV.select()
    }
    const xV = VV => {
        let XV = VV.state.field(uV, !1);
        if (XV && XV.panel) {
          let PV = AV(VV);
          if (PV && PV != VV.root.activeElement) {
            let tV = MV(VV.state, XV.query.spec);
            tV.valid && VV.dispatch({
              effects: iV.of(tV)
            }), PV.focus(), PV.select()
          }
        } else VV.dispatch({
          effects: [zV.of(!0), XV ? iV.of(MV(VV.state, XV.query.spec)) : pV.I.appendConfig.of(IX)]
        });
        return !0
      },
      HV = VV => {
        let XV = VV.state.field(uV, !1);
        if (!XV || !XV.panel) return !1;
        let PV = (0, tV.A)(VV, RV);
        return PV && PV.dom.contains(VV.root.activeElement) && VV.focus(), VV.dispatch({
          effects: zV.of(!1)
        }), !0
      },
      mV = [{
        key: "Mod-f",
        run: xV,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: hV,
        shift: qV,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: hV,
        shift: qV,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: HV,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: VV => {
          let {
            state: XV,
            dispatch: PV
          } = VV, tV = XV.selection;
          if (tV.Lw.length > 1 || tV.main.empty) return !1;
          let {
            from: fV,
            to: IV
          } = tV.main, gV = [], jV = 0;
          for (let ZV = new SV(XV.doc, XV.sliceDoc(fV, IV)); !ZV.next().done;) {
            if (gV.length > 1e3) return !1;
            ZV.value.from == fV && (jV = gV.length), gV.push(pV.i.range(ZV.value.from, ZV.value.to))
          }
          return PV(XV.update({
            selection: pV.i.create(gV, jV),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: VV => {
          let {
            state: XV
          } = VV, PV = String(XV.doc.lineAt(VV.state.selection.main.head).number), {
            close: fV,
            result: IV
          } = (0, tV.eb)(VV, {
            label: XV.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: PV
            },
            focus: !0,
            submitLabel: XV.phrase("go")
          });
          return IV.then((PV => {
            let IV = PV && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(PV.elements.line.value);
            if (!IV) return void VV.dispatch({
              effects: fV
            });
            let SV = XV.doc.lineAt(XV.selection.main.head),
              [, gV, jV, ZV, cV] = IV,
              bV = ZV ? +ZV.slice(1) : 0,
              kV = jV ? +jV : SV.number;
            if (jV && cV) {
              let VV = kV / 100;
              gV && (VV = VV * ("-" == gV ? -1 : 1) + SV.number / XV.doc.lines), kV = Math.round(XV.doc.lines * VV)
            } else jV && gV && (kV = kV * ("-" == gV ? -1 : 1) + SV.number);
            let LV = XV.doc.line(Math.max(1, Math.min(XV.doc.lines, kV))),
              TV = pV.i.cursor(LV.from + Math.max(0, Math.min(bV, LV.length)));
            VV.dispatch({
              effects: [fV, tV.h.scrollIntoView(TV.from, {
                y: "center"
              })],
              selection: TV
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: VV => {
          let {
            state: XV,
            dispatch: PV
          } = VV, {
            Lw: fV
          } = XV.selection;
          if (fV.some((VV => VV.from === VV.to))) return (VV => {
            let {
              state: XV,
              dispatch: PV
            } = VV, {
              selection: tV
            } = XV, fV = pV.i.create(tV.Lw.map((VV => XV.wordAt(VV.head) || pV.i.cursor(VV.head))), tV.mainIndex);
            return !fV.eq(tV) && (PV(XV.update({
              selection: fV
            })), !0)
          })({
            state: XV,
            dispatch: PV
          });
          let IV = XV.sliceDoc(fV[0].from, fV[0].to);
          if (XV.selection.Lw.some((VV => XV.sliceDoc(VV.from, VV.to) != IV))) return !1;
          let gV = function(VV, XV) {
            let {
              main: PV,
              Lw: tV
            } = VV.selection, pV = VV.wordAt(PV.head), fV = pV && pV.from == PV.from && pV.to == PV.to;
            for (let IV = !1, gV = new SV(VV.doc, XV, tV[tV.length - 1].to);;) {
              if (gV.next(), !gV.done) {
                if (IV && tV.some((VV => VV.from == gV.value.from))) continue;
                if (fV) {
                  let XV = VV.wordAt(gV.value.from);
                  if (!XV || XV.from != gV.value.from || XV.to != gV.value.to) continue
                }
                return gV.value
              }
              if (IV) return null;
              gV = new SV(VV.doc, XV, 0, Math.max(0, tV[tV.length - 1].from - 1)), IV = !0
            }
          }(XV, IV);
          return !!gV && (PV(XV.update({
            selection: XV.selection.addRange(pV.i.range(gV.from, gV.to), !1),
            effects: tV.h.scrollIntoView(gV.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class VX {
      constructor(VV) {
        this.view = VV;
        let XV = this.query = VV.state.field(uV).query.spec;

        function PV(VV, XV, PV) {
          return (0, fV.d)("button", {
            class: "cm-button",
            name: VV,
            onclick: XV,
            type: "button"
          }, PV)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, fV.d)("input", {
          value: XV.search,
          placeholder: XX(VV, "Find"),
          "aria-label": XX(VV, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, fV.d)("input", {
          value: XV.replace,
          placeholder: XX(VV, "Replace"),
          "aria-label": XX(VV, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, fV.d)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: XV.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, fV.d)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: XV.regexp,
          onchange: this.commit
        }), this.wordField = (0, fV.d)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: XV.wholeWord,
          onchange: this.commit
        }), this.dom = (0, fV.d)("div", {
          onkeydown: VV => this.keydown(VV),
          class: "cm-search"
        }, [this.searchField, PV("next", (() => hV(VV)), [XX(VV, "next")]), PV("prev", (() => qV(VV)), [XX(VV, "previous")]), PV("select", (() => GV(VV)), [XX(VV, "all")]), (0, fV.d)("label", null, [this.caseField, XX(VV, "match case")]), (0, fV.d)("label", null, [this.reField, XX(VV, "regexp")]), (0, fV.d)("label", null, [this.wordField, XX(VV, "by word")]), ...VV.state.readOnly ? [] : [(0, fV.d)("br"), this.replaceField, PV("replace", (() => JV(VV)), [XX(VV, "replace")]), PV("replaceAll", (() => NV(VV)), [XX(VV, "replace all")])], (0, fV.d)("button", {
          name: "close",
          onclick: () => HV(VV),
          "aria-label": XX(VV, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let VV = new EV({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        VV.eq(this.query) || (this.query = VV, this.view.dispatch({
          effects: iV.of(VV)
        }))
      }
      keydown(VV) {
        (0, tV.ab)(this.view, VV, "search-panel") ? VV.preventDefault(): 13 == VV.keyCode && VV.target == this.searchField ? (VV.preventDefault(), (VV.shiftKey ? qV : hV)(this.view)) : 13 == VV.keyCode && VV.target == this.replaceField && (VV.preventDefault(), JV(this.view))
      }
      update(VV) {
        for (let XV of VV.transactions)
          for (let VV of XV.effects) VV.is(iV) && !VV.value.eq(this.query) && this.setQuery(VV.value)
      }
      setQuery(VV) {
        this.query = VV, this.searchField.value = VV.search, this.replaceField.value = VV.replace, this.caseField.checked = VV.caseSensitive, this.reField.checked = VV.regexp, this.wordField.checked = VV.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(lV).top
      }
    }

    function XX(VV, XV) {
      return VV.state.phrase(XV)
    }
    const PX = 30,
      tX = /[\s\.,:;?!]/;

    function pX(VV, XV) {
      let {
        from: PV,
        to: pV
      } = XV, fV = VV.state.doc.lineAt(PV), IV = VV.state.doc.lineAt(pV).to, SV = Math.max(fV.from, PV - PX), gV = Math.min(IV, pV + PX), jV = VV.state.sliceDoc(SV, gV);
      if (SV != fV.from)
        for (let tV = 0; tV < PX; tV++)
          if (!tX.test(jV[tV + 1]) && tX.test(jV[tV])) {
            jV = jV.slice(tV);
            break
          } if (gV != IV)
        for (let tV = jV.length - 1; tV > jV.length - PX; tV--)
          if (!tX.test(jV[tV - 1]) && tX.test(jV[tV])) {
            jV = jV.slice(0, tV);
            break
          } return tV.h.announce.of(`${VV.state.phrase("current match")}. ${jV} ${VV.state.phrase("on line")} ${fV.number}.`)
    }
    const fX = tV.h.baseTheme({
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
      IX = [uV, pV.v.low(QV), fX]
  },
  55119: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => aV,
      e: () => jX,
      h: () => Fp,
      l: () => jI,
      m: () => yX,
      n: () => WV,
      p: () => af,
      t: () => Hp,
      x: () => Sf,
      A: () => VI,
      C: () => xf,
      F: () => LI,
      K: () => Yf,
      I: () => zI,
      M: () => wf,
      N: () => yf,
      R: () => vp,
      U: () => WI,
      V: () => NX,
      X: () => Ef,
      _: () => rf,
      ab: () => Qp,
      eb: () => fI,
      gb: () => pI,
      hb: () => Gf
    });
    for (var tV = PV(55116), pV = PV(55121), fV = {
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
      }, IV = {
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
      }, SV = "undefined" != typeof navigator && /Mac/.test(navigator.platform), gV = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), jV = 0; jV < 10; jV++) fV[48 + jV] = fV[96 + jV] = String(jV);
    for (jV = 1; jV <= 24; jV++) fV[jV + 111] = "F" + jV;
    for (jV = 65; jV <= 90; jV++) fV[jV] = String.fromCharCode(jV + 32), IV[jV] = String.fromCharCode(jV);
    for (var ZV in fV) IV.hasOwnProperty(ZV) || (IV[ZV] = fV[ZV]);
    var cV = PV(55130);
    let bV = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      kV = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const LV = /Edge\/(\d+)/.exec(bV.userAgent),
      TV = /MSIE \d/.test(bV.userAgent),
      wV = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(bV.userAgent),
      nV = !!(TV || wV || LV),
      eV = !nV && /gecko\/(\d+)/i.test(bV.userAgent),
      sV = !nV && /Chrome\/(\d+)/.exec(bV.userAgent),
      YV = "webkitFontSmoothing" in kV.documentElement.style,
      UV = !nV && /Apple Computer/.test(bV.vendor),
      CV = UV && (/Mobile\/\w+/.test(bV.userAgent) || bV.maxTouchPoints > 2);
    var lV = {
      mac: CV || /Mac/.test(bV.platform),
      windows: /Win/.test(bV.platform),
      linux: /Linux|X11/.test(bV.platform),
      ie: nV,
      ie_version: TV ? kV.documentMode || 6 : wV ? +wV[1] : LV ? +LV[1] : 0,
      gecko: eV,
      gecko_version: eV ? +(/Firefox\/(\d+)/.exec(bV.userAgent) || [0, 0])[1] : 0,
      chrome: !!sV,
      chrome_version: sV ? +sV[1] : 0,
      ios: CV,
      android: /Android\b/.test(bV.userAgent),
      webkit: YV,
      webkit_version: YV ? +(/\bAppleWebKit\/(\d+)/.exec(bV.userAgent) || [0, 0])[1] : 0,
      safari: UV,
      safari_version: UV ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(bV.userAgent) || [0, 0])[1] : 0,
      tabSize: null != kV.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function EV(VV, XV) {
      for (let PV in VV) "class" == PV && XV.class ? XV.class += " " + VV.class : "style" == PV && XV.style ? XV.style += ";" + VV.style : XV[PV] = VV[PV];
      return XV
    }
    const OV = Object.create(null);

    function FV(VV, XV, PV) {
      if (VV == XV) return !0;
      VV || (VV = OV), XV || (XV = OV);
      let tV = Object.keys(VV),
        pV = Object.keys(XV);
      if (tV.length - (PV && tV.indexOf(PV) > -1 ? 1 : 0) != pV.length - (PV && pV.indexOf(PV) > -1 ? 1 : 0)) return !1;
      for (let fV of tV)
        if (fV != PV && (-1 == pV.indexOf(fV) || VV[fV] !== XV[fV])) return !1;
      return !0
    }

    function KV(VV, XV, PV) {
      let tV = !1;
      if (XV)
        for (let pV in XV) PV && pV in PV || (tV = !0, "style" == pV ? VV.style.cssText = "" : VV.removeAttribute(pV));
      if (PV)
        for (let pV in PV) XV && XV[pV] == PV[pV] || (tV = !0, "style" == pV ? VV.style.cssText = PV[pV] : VV.setAttribute(pV, PV[pV]));
      return tV
    }

    function rV(VV) {
      let XV = Object.create(null);
      for (let PV = 0; PV < VV.attributes.length; PV++) {
        let tV = VV.attributes[PV];
        XV[tV.name] = tV.value
      }
      return XV
    }
    class WV {
      eq(VV) {
        return !1
      }
      updateDOM(VV, XV, PV) {
        return !1
      }
      compare(VV) {
        return this == VV || this.constructor == VV.constructor && this.eq(VV)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(VV) {
        return !0
      }
      coordsAt(VV, XV, PV) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(VV) {}
    }
    var dV = function(VV) {
      return VV[VV.Text = 0] = "Text", VV[VV.WidgetBefore = 1] = "WidgetBefore", VV[VV.WidgetAfter = 2] = "WidgetAfter", VV[VV.WidgetRange = 3] = "WidgetRange", VV
    }(dV || (dV = {}));
    class aV extends tV.G {
      constructor(VV, XV, PV, tV) {
        super(), this.startSide = VV, this.endSide = XV, this.widget = PV, this.spec = tV
      }
      get heightRelevant() {
        return !1
      }
      static mark(VV) {
        return new iV(VV)
      }
      static widget(VV) {
        let XV = Math.max(-1e4, Math.min(1e4, VV.side || 0)),
          PV = !!VV.block;
        return XV += PV && !VV.inlineOrder ? XV > 0 ? 3e8 : -4e8 : XV > 0 ? 1e8 : -1e8, new uV(VV, XV, XV, PV, VV.widget || null, !1)
      }
      static replace(VV) {
        let XV, PV, tV = !!VV.block;
        if (VV.isBlockGap) XV = -5e8, PV = 4e8;
        else {
          let {
            start: pV,
            end: fV
          } = vV(VV, tV);
          XV = (pV ? tV ? -3e8 : -1 : 5e8) - 1, PV = 1 + (fV ? tV ? 2e8 : 1 : -6e8)
        }
        return new uV(VV, XV, PV, tV, VV.widget || null, !0)
      }
      static line(VV) {
        return new zV(VV)
      }
      static set(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return tV.C.of(VV, XV)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    aV.none = tV.C.empty;
    class iV extends aV {
      constructor(VV) {
        let {
          start: XV,
          end: PV
        } = vV(VV);
        super(XV ? -1 : 5e8, PV ? 1 : -6e8, null, VV), this.tagName = VV.tagName || "span", this.attrs = VV.class && VV.attributes ? EV(VV.attributes, {
          class: VV.class
        }) : VV.class ? {
          class: VV.class
        } : VV.attributes || OV
      }
      eq(VV) {
        return this == VV || VV instanceof iV && this.tagName == VV.tagName && FV(this.attrs, VV.attrs)
      }
      range(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
        if (VV >= XV) throw new RangeError("Mark decorations may not be empty");
        return super.range(VV, XV)
      }
    }
    iV.prototype.point = !1;
    class zV extends aV {
      constructor(VV) {
        super(-2e8, -2e8, null, VV)
      }
      eq(VV) {
        return VV instanceof zV && this.spec.class == VV.spec.class && FV(this.spec.attributes, VV.spec.attributes)
      }
      range(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
        if (XV != VV) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(VV, XV)
      }
    }
    zV.prototype.mapMode = tV.r.TrackBefore, zV.prototype.point = !0;
    class uV extends aV {
      constructor(VV, XV, PV, pV, fV, IV) {
        super(XV, PV, fV, VV), this.block = pV, this.isReplace = IV, this.mapMode = pV ? XV <= 0 ? tV.r.TrackBefore : tV.r.TrackAfter : tV.r.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? dV.WidgetRange : this.startSide <= 0 ? dV.WidgetBefore : dV.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(VV) {
        return VV instanceof uV && (XV = this.widget, PV = VV.widget, XV == PV || !!(XV && PV && XV.compare(PV))) && this.block == VV.block && this.startSide == VV.startSide && this.endSide == VV.endSide;
        var XV, PV
      }
      range(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
        if (this.isReplace && (VV > XV || VV == XV && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && XV != VV) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(VV, XV)
      }
    }

    function vV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: PV,
          inclusiveEnd: tV
        } = VV;
      return null == PV && (PV = VV.inclusive), null == tV && (tV = VV.inclusive), {
        start: null !== PV && void 0 !== PV ? PV : XV,
        end: null !== tV && void 0 !== tV ? tV : XV
      }
    }

    function DV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        pV = PV.length - 1;
      pV >= 0 && PV[pV] + tV >= VV ? PV[pV] = Math.max(PV[pV], XV) : PV.push(VV, XV)
    }
    uV.prototype.point = !0;
    class BV extends tV.G {
      constructor(VV, XV) {
        super(), this.tagName = VV, this.attributes = XV
      }
      eq(VV) {
        return VV == this || VV instanceof BV && this.tagName == VV.tagName && FV(this.attributes, VV.attributes)
      }
      static create(VV) {
        return new BV(VV.tagName, VV.attributes || OV)
      }
      static set(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return tV.C.of(VV, XV)
      }
    }

    function QV(VV) {
      let XV;
      return XV = 11 == VV.nodeType ? VV.getSelection ? VV : VV.ownerDocument : VV, XV.getSelection()
    }

    function oV(VV, XV) {
      return !!XV && (VV == XV || VV.contains(1 != XV.nodeType ? XV.parentNode : XV))
    }

    function hV(VV, XV) {
      if (!XV.anchorNode) return !1;
      try {
        return oV(VV, XV.anchorNode)
      } catch (PV) {
        return !1
      }
    }

    function qV(VV) {
      return 3 == VV.nodeType ? tX(VV, 0, VV.nodeValue.length).getClientRects() : 1 == VV.nodeType ? VV.getClientRects() : []
    }

    function GV(VV, XV, PV, tV) {
      return !!PV && (RV(VV, XV, PV, tV, -1) || RV(VV, XV, PV, tV, 1))
    }

    function JV(VV) {
      for (var XV = 0;; XV++)
        if (!(VV = VV.previousSibling)) return XV
    }

    function NV(VV) {
      return 1 == VV.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(VV.nodeName)
    }

    function RV(VV, XV, PV, tV, pV) {
      for (;;) {
        if (VV == PV && XV == tV) return !0;
        if (XV == (pV < 0 ? 0 : MV(VV))) {
          if ("DIV" == VV.nodeName) return !1;
          let PV = VV.parentNode;
          if (!PV || 1 != PV.nodeType) return !1;
          XV = JV(VV) + (pV < 0 ? 0 : 1), VV = PV
        } else {
          if (1 != VV.nodeType) return !1;
          if (1 == (VV = VV.childNodes[XV + (pV < 0 ? -1 : 0)]).nodeType && "false" == VV.contentEditable) return !1;
          XV = pV < 0 ? MV(VV) : 0
        }
      }
    }

    function MV(VV) {
      return 3 == VV.nodeType ? VV.nodeValue.length : VV.childNodes.length
    }

    function AV(VV, XV) {
      let PV = XV ? VV.left : VV.right;
      return {
        left: PV,
        right: PV,
        top: VV.top,
        bottom: VV.bottom
      }
    }

    function yV(VV) {
      let XV = VV.visualViewport;
      return XV ? {
        left: 0,
        right: XV.width,
        top: 0,
        bottom: XV.height
      } : {
        left: 0,
        right: VV.innerWidth,
        top: 0,
        bottom: VV.innerHeight
      }
    }

    function xV(VV, XV) {
      let PV = XV.width / VV.offsetWidth,
        tV = XV.height / VV.offsetHeight;
      return (PV > .995 && PV < 1.005 || !isFinite(PV) || Math.abs(XV.width - VV.offsetWidth) < 1) && (PV = 1), (tV > .995 && tV < 1.005 || !isFinite(tV) || Math.abs(XV.height - VV.offsetHeight) < 1) && (tV = 1), {
        scaleX: PV,
        scaleY: tV
      }
    }

    function HV(VV) {
      let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        PV = VV.ownerDocument,
        tV = null,
        pV = null;
      for (let fV = VV.parentNode; fV && (fV != PV.body && (XV && !tV || !pV));)
        if (1 == fV.nodeType) !pV && fV.scrollHeight > fV.clientHeight && (pV = fV), XV && !tV && fV.scrollWidth > fV.clientWidth && (tV = fV), fV = fV.assignedSlot || fV.parentNode;
        else {
          if (11 != fV.nodeType) break;
          fV = fV.host
        } return {
        x: tV,
        y: pV
      }
    }
    BV.prototype.startSide = BV.prototype.endSide = -1;
    class mV {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(VV) {
        return this.anchorNode == VV.anchorNode && this.anchorOffset == VV.anchorOffset && this.focusNode == VV.focusNode && this.focusOffset == VV.focusOffset
      }
      setRange(VV) {
        let {
          anchorNode: XV,
          focusNode: PV
        } = VV;
        this.set(XV, Math.min(VV.anchorOffset, XV ? MV(XV) : 0), PV, Math.min(VV.focusOffset, PV ? MV(PV) : 0))
      }
      set(VV, XV, PV, tV) {
        this.anchorNode = VV, this.anchorOffset = XV, this.focusNode = PV, this.focusOffset = tV
      }
    }
    let VX, XX = null;

    function PX(VV) {
      if (VV.setActive) return VV.setActive();
      if (XX) return VV.focus(XX);
      let XV = [];
      for (let PV = VV; PV && (XV.push(PV, PV.scrollTop, PV.scrollLeft), PV != PV.ownerDocument); PV = PV.parentNode);
      if (VV.focus(null == XX ? {
          get preventScroll() {
            return XX = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !XX) {
        XX = !1;
        for (let VV = 0; VV < XV.length;) {
          let PV = XV[VV++],
            tV = XV[VV++],
            pV = XV[VV++];
          PV.scrollTop != tV && (PV.scrollTop = tV), PV.scrollLeft != pV && (PV.scrollLeft = pV)
        }
      }
    }

    function tX(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XV,
        tV = VX || (VX = document.createRange());
      return tV.setEnd(VV, PV), tV.setStart(VV, XV), tV
    }

    function pX(VV, XV, PV, tV) {
      let pV = {
        key: XV,
        code: XV,
        keyCode: PV,
        which: PV,
        cancelable: !0
      };
      tV && ({
        altKey: pV.altKey,
        ctrlKey: pV.ctrlKey,
        shiftKey: pV.shiftKey,
        metaKey: pV.metaKey
      } = tV);
      let fV = new KeyboardEvent("keydown", pV);
      fV.synthetic = !0, VV.dispatchEvent(fV);
      let IV = new KeyboardEvent("keyup", pV);
      return IV.synthetic = !0, VV.dispatchEvent(IV), fV.defaultPrevented || IV.defaultPrevented
    }

    function fX(VV) {
      return VV instanceof Window ? VV.pageYOffset > Math.max(0, VV.document.documentElement.scrollHeight - VV.innerHeight - 4) : VV.scrollTop > Math.max(1, VV.scrollHeight - VV.clientHeight - 4)
    }

    function IX(VV, XV) {
      for (let PV = VV, tV = XV;;) {
        if (3 == PV.nodeType && tV > 0) return {
          node: PV,
          offset: tV
        };
        if (1 == PV.nodeType && tV > 0) {
          if ("false" == PV.contentEditable) return null;
          PV = PV.childNodes[tV - 1], tV = MV(PV)
        } else {
          if (!PV.parentNode || NV(PV)) return null;
          tV = JV(PV), PV = PV.parentNode
        }
      }
    }

    function SX(VV, XV) {
      for (let PV = VV, tV = XV;;) {
        if (3 == PV.nodeType && tV < PV.nodeValue.length) return {
          node: PV,
          offset: tV
        };
        if (1 == PV.nodeType && tV < PV.childNodes.length) {
          if ("false" == PV.contentEditable) return null;
          PV = PV.childNodes[tV], tV = 0
        } else {
          if (!PV.parentNode || NV(PV)) return null;
          tV = JV(PV) + 1, PV = PV.parentNode
        }
      }
    }
    lV.safari && lV.safari_version >= 26 && (XX = !1);
    class gX {
      constructor(VV, XV) {
        let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = VV, this.offset = XV, this.precise = PV
      }
      static before(VV, XV) {
        return new gX(VV.parentNode, JV(VV), XV)
      }
      static after(VV, XV) {
        return new gX(VV.parentNode, JV(VV) + 1, XV)
      }
    }
    var jX = function(VV) {
      return VV[VV.LTR = 0] = "LTR", VV[VV.RTL = 1] = "RTL", VV
    }(jX || (jX = {}));
    const ZX = jX.LTR,
      cX = jX.RTL;

    function bX(VV) {
      let XV = [];
      for (let PV = 0; PV < VV.length; PV++) XV.push(1 << +VV[PV]);
      return XV
    }
    const kX = bX("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      LX = bX("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      TX = Object.create(null),
      wX = [];
    for (let uI of ["()", "[]", "{}"]) {
      let VV = uI.charCodeAt(0),
        XV = uI.charCodeAt(1);
      TX[VV] = XV, TX[XV] = -VV
    }

    function nX(VV) {
      return VV <= 247 ? kX[VV] : 1424 <= VV && VV <= 1524 ? 2 : 1536 <= VV && VV <= 1785 ? LX[VV - 1536] : 1774 <= VV && VV <= 2220 ? 4 : 8192 <= VV && VV <= 8204 ? 256 : 64336 <= VV && VV <= 65023 ? 4 : 1
    }
    const eX = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class sX {
      get dir() {
        return this.level % 2 ? cX : ZX
      }
      constructor(VV, XV, PV) {
        this.from = VV, this.to = XV, this.level = PV
      }
      side(VV, XV) {
        return this.dir == XV == VV ? this.to : this.from
      }
      forward(VV, XV) {
        return VV == (this.dir == XV)
      }
      static find(VV, XV, PV, tV) {
        let pV = -1;
        for (let fV = 0; fV < VV.length; fV++) {
          let IV = VV[fV];
          if (IV.from <= XV && IV.to >= XV) {
            if (IV.level == PV) return fV;
            (pV < 0 || (0 != tV ? tV < 0 ? IV.from < XV : IV.to > XV : VV[pV].level > IV.level)) && (pV = fV)
          }
        }
        if (pV < 0) throw new RangeError("Index out of range");
        return pV
      }
    }

    function YX(VV, XV) {
      if (VV.length != XV.length) return !1;
      for (let PV = 0; PV < VV.length; PV++) {
        let tV = VV[PV],
          pV = XV[PV];
        if (tV.from != pV.from || tV.to != pV.to || tV.direction != pV.direction || !YX(tV.inner, pV.inner)) return !1
      }
      return !0
    }
    const UX = [];

    function CX(VV, XV, PV, tV, pV, fV, IV) {
      let SV = tV % 2 ? 2 : 1;
      if (tV % 2 == pV % 2)
        for (let gV = XV, jV = 0; gV < PV;) {
          let XV = !0,
            ZV = !1;
          if (jV == fV.length || gV < fV[jV].from) {
            let VV = UX[gV];
            VV != SV && (XV = !1, ZV = 16 == VV)
          }
          let cV = XV || 1 != SV ? null : [],
            bV = XV ? tV : tV + 1,
            kV = gV;
          VV: for (;;)
            if (jV < fV.length && kV == fV[jV].from) {
              if (ZV) break VV;
              let LV = fV[jV];
              if (!XV)
                for (let VV = LV.to, XV = jV + 1;;) {
                  if (VV == PV) break VV;
                  if (!(XV < fV.length && fV[XV].from == VV)) {
                    if (UX[VV] == SV) break VV;
                    break
                  }
                  VV = fV[XV++].to
                }
              if (jV++, cV) cV.push(LV);
              else {
                LV.from > gV && IV.push(new sX(gV, LV.from, bV)), lX(VV, LV.direction == ZX != !(bV % 2) ? tV + 1 : tV, pV, LV.inner, LV.from, LV.to, IV), gV = LV.to
              }
              kV = LV.to
            } else {
              if (kV == PV || (XV ? UX[kV] != SV : UX[kV] == SV)) break;
              kV++
            } cV ? CX(VV, gV, kV, tV + 1, pV, cV, IV) : gV < kV && IV.push(new sX(gV, kV, bV)), gV = kV
        } else
          for (let gV = PV, jV = fV.length; gV > XV;) {
            let PV = !0,
              ZV = !1;
            if (!jV || gV > fV[jV - 1].to) {
              let VV = UX[gV - 1];
              VV != SV && (PV = !1, ZV = 16 == VV)
            }
            let cV = PV || 1 != SV ? null : [],
              bV = PV ? tV : tV + 1,
              kV = gV;
            VV: for (;;)
              if (jV && kV == fV[jV - 1].to) {
                if (ZV) break VV;
                let LV = fV[--jV];
                if (!PV)
                  for (let VV = LV.from, PV = jV;;) {
                    if (VV == XV) break VV;
                    if (!PV || fV[PV - 1].to != VV) {
                      if (UX[VV - 1] == SV) break VV;
                      break
                    }
                    VV = fV[--PV].from
                  }
                if (cV) cV.push(LV);
                else {
                  LV.to < gV && IV.push(new sX(LV.to, gV, bV)), lX(VV, LV.direction == ZX != !(bV % 2) ? tV + 1 : tV, pV, LV.inner, LV.from, LV.to, IV), gV = LV.from
                }
                kV = LV.from
              } else {
                if (kV == XV || (PV ? UX[kV - 1] != SV : UX[kV - 1] == SV)) break;
                kV--
              } cV ? CX(VV, kV, gV, tV + 1, pV, cV, IV) : kV < gV && IV.push(new sX(kV, gV, bV)), gV = kV
          }
    }

    function lX(VV, XV, PV, tV, pV, fV, IV) {
      let SV = XV % 2 ? 2 : 1;
      ! function(VV, XV, PV, tV, pV) {
        for (let fV = 0; fV <= tV.length; fV++) {
          let IV = fV ? tV[fV - 1].to : XV,
            SV = fV < tV.length ? tV[fV].from : PV,
            gV = fV ? 256 : pV;
          for (let XV = IV, PV = gV, tV = gV; XV < SV; XV++) {
            let pV = nX(VV.charCodeAt(XV));
            512 == pV ? pV = PV : 8 == pV && 4 == tV && (pV = 16), UX[XV] = 4 == pV ? 2 : pV, 7 & pV && (tV = pV), PV = pV
          }
          for (let VV = IV, XV = gV, tV = gV; VV < SV; VV++) {
            let pV = UX[VV];
            if (128 == pV) VV < SV - 1 && XV == UX[VV + 1] && 24 & XV ? pV = UX[VV] = XV : UX[VV] = 256;
            else if (64 == pV) {
              let pV = VV + 1;
              for (; pV < SV && 64 == UX[pV];) pV++;
              let fV = VV && 8 == XV || pV < PV && 8 == UX[pV] ? 1 == tV ? 1 : 8 : 256;
              for (let XV = VV; XV < pV; XV++) UX[XV] = fV;
              VV = pV - 1
            } else 8 == pV && 1 == tV && (UX[VV] = 1);
            XV = pV, 7 & pV && (tV = pV)
          }
        }
      }(VV, pV, fV, tV, SV),
      function(VV, XV, PV, tV, pV) {
        let fV = 1 == pV ? 2 : 1;
        for (let IV = 0, SV = 0, gV = 0; IV <= tV.length; IV++) {
          let jV = IV ? tV[IV - 1].to : XV,
            ZV = IV < tV.length ? tV[IV].from : PV;
          for (let XV, PV, tV, IV = jV; IV < ZV; IV++)
            if (PV = TX[XV = VV.charCodeAt(IV)])
              if (PV < 0) {
                for (let VV = SV - 3; VV >= 0; VV -= 3)
                  if (wX[VV + 1] == -PV) {
                    let XV = wX[VV + 2],
                      PV = 2 & XV ? pV : 4 & XV ? 1 & XV ? fV : pV : 0;
                    PV && (UX[IV] = UX[wX[VV]] = PV), SV = VV;
                    break
                  }
              } else {
                if (189 == wX.length) break;
                wX[SV++] = IV, wX[SV++] = XV, wX[SV++] = gV
              }
          else if (2 == (tV = UX[IV]) || 1 == tV) {
            let VV = tV == pV;
            gV = VV ? 0 : 1;
            for (let XV = SV - 3; XV >= 0; XV -= 3) {
              let PV = wX[XV + 2];
              if (2 & PV) break;
              if (VV) wX[XV + 2] |= 2;
              else {
                if (4 & PV) break;
                wX[XV + 2] |= 4
              }
            }
          }
        }
      }(VV, pV, fV, tV, SV),
      function(VV, XV, PV, tV) {
        for (let pV = 0, fV = tV; pV <= PV.length; pV++) {
          let IV = pV ? PV[pV - 1].to : VV,
            SV = pV < PV.length ? PV[pV].from : XV;
          for (let gV = IV; gV < SV;) {
            let IV = UX[gV];
            if (256 == IV) {
              let IV = gV + 1;
              for (;;)
                if (IV == SV) {
                  if (pV == PV.length) break;
                  IV = PV[pV++].to, SV = pV < PV.length ? PV[pV].from : XV
                } else {
                  if (256 != UX[IV]) break;
                  IV++
                } let jV = 1 == fV,
                ZV = jV == (1 == (IV < XV ? UX[IV] : tV)) ? jV ? 1 : 2 : tV;
              for (let XV = IV, tV = pV, fV = tV ? PV[tV - 1].to : VV; XV > gV;) XV == fV && (XV = PV[--tV].from, fV = tV ? PV[tV - 1].to : VV), UX[--XV] = ZV;
              gV = IV
            } else fV = IV, gV++
          }
        }
      }(pV, fV, tV, SV), CX(VV, pV, fV, XV, PV, tV, IV)
    }

    function EX(VV, XV, PV) {
      if (!VV) return [new sX(0, 0, XV == cX ? 1 : 0)];
      if (XV == ZX && !PV.length && !eX.test(VV)) return OX(VV.length);
      if (PV.length)
        for (; VV.length > UX.length;) UX[UX.length] = 256;
      let tV = [],
        pV = XV == ZX ? 0 : 1;
      return lX(VV, pV, pV, PV, 0, VV.length, tV), tV
    }

    function OX(VV) {
      return [new sX(0, VV, 0)]
    }
    let FX = "";

    function KX(VV, XV, PV, pV, fV) {
      var IV;
      let SV = pV.head - VV.from,
        gV = sX.find(XV, SV, null !== (IV = pV.bidiLevel) && void 0 !== IV ? IV : -1, pV.assoc),
        jV = XV[gV],
        ZV = jV.side(fV, PV);
      if (SV == ZV) {
        let VV = gV += fV ? 1 : -1;
        if (VV < 0 || VV >= XV.length) return null;
        jV = XV[gV = VV], SV = jV.side(!fV, PV), ZV = jV.side(fV, PV)
      }
      let cV = (0, tV.cb)(VV.text, SV, jV.forward(fV, PV));
      (cV < jV.from || cV > jV.to) && (cV = ZV), FX = VV.text.slice(Math.min(SV, cV), Math.max(SV, cV));
      let bV = gV == (fV ? XV.length - 1 : 0) ? null : XV[gV + (fV ? 1 : -1)];
      return bV && cV == ZV && bV.level + (fV ? 0 : 1) < jV.level ? tV.i.cursor(bV.side(!fV, PV) + VV.from, bV.forward(fV, PV) ? 1 : -1, bV.level) : tV.i.cursor(cV + VV.from, jV.forward(fV, PV) ? -1 : 1, jV.level)
    }

    function rX(VV, XV, PV) {
      for (let tV = XV; tV < PV; tV++) {
        let XV = nX(VV.charCodeAt(tV));
        if (1 == XV) return ZX;
        if (2 == XV || 4 == XV) return cX
      }
      return ZX
    }
    const WX = tV.q.define(),
      dX = tV.q.define(),
      aX = tV.q.define(),
      iX = tV.q.define(),
      zX = tV.q.define(),
      uX = tV.q.define(),
      vX = tV.q.define(),
      DX = tV.q.define(),
      BX = tV.q.define(),
      QX = tV.q.define({
        combine: VV => VV.some((VV => VV))
      }),
      oX = tV.q.define({
        combine: VV => VV.some((VV => VV))
      }),
      hX = tV.q.define();
    class qX {
      constructor(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = VV, this.y = XV, this.x = PV, this.yMargin = tV, this.xMargin = pV, this.isSnapshot = fV
      }
      map(VV) {
        return VV.empty ? this : new qX(this.range.map(VV), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(VV) {
        return this.range.to <= VV.doc.length ? this : new qX(tV.i.cursor(VV.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const GX = tV.I.define({
        map: (VV, XV) => VV.map(XV)
      }),
      JX = tV.I.define();

    function NX(VV, XV, PV) {
      let tV = VV.facet(iX);
      tV.length ? tV[0](XV) : window.onerror && window.onerror(String(XV), PV, void 0, void 0, XV) || (PV ? console.error(PV + ":", XV) : console.error(XV))
    }
    const RX = tV.q.define({
      combine: VV => !VV.length || VV[0]
    });
    let MX = 0;
    const AX = tV.q.define({
      combine: VV => VV.filter(((XV, PV) => {
        for (let tV = 0; tV < PV; tV++)
          if (VV[tV].plugin == XV.plugin) return !1;
        return !0
      }))
    });
    class yX {
      constructor(VV, XV, PV, tV, pV) {
        this.id = VV, this.create = XV, this.domEventHandlers = PV, this.domEventObservers = tV, this.baseExtensions = pV(this), this.extension = this.baseExtensions.concat(AX.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(VV) {
        return this.baseExtensions.concat(AX.of({
          plugin: this,
          arg: VV
        }))
      }
      static define(VV, XV) {
        const {
          eventHandlers: PV,
          eventObservers: tV,
          provide: pV,
          UX: fV
        } = XV || {};
        return new yX(MX++, VV, PV, tV, (VV => {
          let XV = [];
          return fV && XV.push(VP.of((XV => {
            let PV = XV.plugin(VV);
            return PV ? fV(PV) : aV.none
          }))), pV && XV.push(pV(VV)), XV
        }))
      }
      static fromClass(VV, XV) {
        return yX.define(((XV, PV) => new VV(XV, PV)), XV)
      }
    }
    class xX {
      constructor(VV) {
        this.spec = VV, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(VV) {
        if (this.value) {
          if (this.mustUpdate) {
            let VV = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(VV)
            } catch (XV) {
              if (NX(VV.state, XV, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (PV) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(VV, this.spec.arg)
        } catch (XV) {
          NX(VV.state, XV, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(VV) {
        var XV;
        if (null === (XV = this.value) || void 0 === XV ? void 0 : XV.destroy) try {
          this.value.destroy()
        } catch (PV) {
          NX(VV.state, PV, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const HX = tV.q.define(),
      mX = tV.q.define(),
      VP = tV.q.define(),
      XP = tV.q.define(),
      PP = tV.q.define(),
      tP = tV.q.define(),
      pP = tV.q.define();

    function fP(VV, XV) {
      let PV = VV.state.facet(pP);
      if (!PV.length) return PV;
      let pV = PV.map((XV => XV instanceof Function ? XV(VV) : XV)),
        fV = [];
      return tV.C.spans(pV, XV.from, XV.to, {
        point() {},
        span(VV, PV, tV, pV) {
          let IV = VV - XV.from,
            SV = PV - XV.from,
            gV = fV;
          for (let fV = tV.length - 1; fV >= 0; fV--, pV--) {
            let VV, PV = tV[fV].spec.bidiIsolate;
            if (null == PV && (PV = rX(XV.text, IV, SV)), pV > 0 && gV.length && (VV = gV[gV.length - 1]).to == IV && VV.direction == PV) VV.to = SV, gV = VV.inner;
            else {
              let VV = {
                from: IV,
                to: SV,
                direction: PV,
                inner: []
              };
              gV.push(VV), gV = VV.inner
            }
          }
        }
      }), fV
    }
    const IP = tV.q.define();

    function SP(VV) {
      let XV = 0,
        PV = 0,
        tV = 0,
        pV = 0;
      for (let fV of VV.state.facet(IP)) {
        let IV = fV(VV);
        IV && (null != IV.left && (XV = Math.max(XV, IV.left)), null != IV.right && (PV = Math.max(PV, IV.right)), null != IV.top && (tV = Math.max(tV, IV.top)), null != IV.bottom && (pV = Math.max(pV, IV.bottom)))
      }
      return {
        left: XV,
        right: PV,
        top: tV,
        bottom: pV
      }
    }
    const gP = tV.q.define();
    class jP {
      constructor(VV, XV, PV, tV) {
        this.fromA = VV, this.toA = XV, this.fromB = PV, this.toB = tV
      }
      join(VV) {
        return new jP(Math.min(this.fromA, VV.fromA), Math.max(this.toA, VV.toA), Math.min(this.fromB, VV.fromB), Math.max(this.toB, VV.toB))
      }
      addToSet(VV) {
        let XV = VV.length,
          PV = this;
        for (; XV > 0; XV--) {
          let tV = VV[XV - 1];
          if (!(tV.fromA > PV.toA)) {
            if (tV.toA < PV.fromA) break;
            PV = PV.join(tV), VV.splice(XV - 1, 1)
          }
        }
        return VV.splice(XV, 0, PV), VV
      }
      static extendWithRanges(VV, XV) {
        if (0 == XV.length) return VV;
        let PV = [];
        for (let tV = 0, pV = 0, fV = 0;;) {
          let IV = tV < VV.length ? VV[tV].fromB : 1e9,
            SV = pV < XV.length ? XV[pV] : 1e9,
            gV = Math.min(IV, SV);
          if (1e9 == gV) break;
          let jV = gV + fV,
            ZV = gV,
            cV = jV;
          for (;;)
            if (pV < XV.length && XV[pV] <= ZV) {
              let PV = XV[pV + 1];
              pV += 2, ZV = Math.max(ZV, PV);
              for (let XV = tV; XV < VV.length && VV[XV].fromB <= ZV; XV++) fV = VV[XV].toA - VV[XV].toB;
              cV = Math.max(cV, PV + fV)
            } else {
              if (!(tV < VV.length && VV[tV].fromB <= ZV)) break;
              {
                let XV = VV[tV++];
                ZV = Math.max(ZV, XV.toB), cV = Math.max(cV, XV.toA), fV = XV.toA - XV.toB
              }
            } PV.push(new jP(jV, cV, gV, ZV))
        }
        return PV
      }
    }
    class ZP {
      constructor(VV, XV, PV) {
        this.view = VV, this.state = XV, this.transactions = PV, this.flags = 0, this.startState = VV.state, this.changes = tV.ChangeSet.empty(this.startState.doc.length);
        for (let tV of PV) this.changes = this.changes.compose(tV.changes);
        let pV = [];
        this.changes.iterChangedRanges(((VV, XV, PV, tV) => pV.push(new jP(VV, XV, PV, tV)))), this.changedRanges = pV
      }
      static create(VV, XV, PV) {
        return new ZP(VV, XV, PV)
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
        return this.transactions.some((VV => VV.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const cP = [];
    class bP {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = VV, this.length = XV, this.flags = PV, this.parent = null, VV.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return cP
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
      sync(VV) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let VV = this.domAttrs;
          VV && function(VV, XV) {
            for (let PV = VV.attributes.length - 1; PV >= 0; PV--) {
              let tV = VV.attributes[PV].name;
              null == XV[tV] && VV.removeAttribute(tV)
            }
            for (let PV in XV) {
              let tV = XV[PV];
              "style" == PV ? VV.style.cssText = tV : VV.getAttribute(PV) != tV && VV.setAttribute(PV, tV)
            }
          }(this.dom, VV)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(VV) {
        this.dom = VV, VV.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let PV of this.children) {
          if (PV == VV) return XV;
          XV += PV.length + PV.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(VV) {
        return this.posBefore(VV) + VV.length
      }
      covers(VV) {
        return !0
      }
      coordsIn(VV, XV) {
        return null
      }
      domPosFor(VV, XV) {
        let PV = JV(this.dom),
          tV = this.length ? VV > 0 : XV > 0;
        return new gX(this.parent.dom, PV + (tV ? 1 : 0), 0 == VV || VV == this.length)
      }
      markDirty(VV) {
        this.flags &= -3, VV && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let VV = this; VV; VV = VV.parent)
          if (VV instanceof TP) return VV;
        return null
      }
      static get(VV) {
        return VV.cmTile
      }
    }
    class kP extends bP {
      constructor(VV) {
        super(VV, 0), this._children = []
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
      append(VV) {
        this.children.push(VV), VV.parent = this
      }
      sync(VV) {
        if (2 & this.flags) return;
        super.sync(VV);
        let XV, PV = this.dom,
          tV = null,
          pV = (null === VV || void 0 === VV ? void 0 : VV.node) == PV ? VV : null,
          fV = 0;
        for (let IV of this.children) {
          if (IV.sync(VV), fV += IV.length + IV.breakAfter, XV = tV ? tV.nextSibling : PV.firstChild, pV && XV != IV.dom && (pV.written = !0), IV.dom.parentNode == PV)
            for (; XV && XV != IV.dom;) XV = LP(XV);
          else PV.insertBefore(IV.dom, XV);
          tV = IV.dom
        }
        for (XV = tV ? tV.nextSibling : PV.firstChild, pV && XV && (pV.written = !0); XV;) XV = LP(XV);
        this.length = fV
      }
    }

    function LP(VV) {
      let XV = VV.nextSibling;
      return VV.parentNode.removeChild(VV), XV
    }
    class TP extends kP {
      constructor(VV, XV) {
        super(XV), this.view = VV
      }
      owns(VV) {
        for (; VV; VV = VV.parent)
          if (VV == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(VV) {
        for (;;) {
          if (!VV) return null;
          let XV = bP.get(VV);
          if (XV && this.owns(XV)) return XV;
          VV = VV.parentNode
        }
      }
      blockTiles(VV) {
        for (let XV = [], PV = this, tV = 0, pV = 0;;)
          if (tV == PV.children.length) {
            if (!XV.length) return;
            PV = PV.parent, PV.breakAfter && pV++, tV = XV.pop()
          } else {
            let fV = PV.children[tV++];
            if (fV instanceof wP) XV.push(tV), PV = fV, tV = 0;
            else {
              let XV = pV + fV.length,
                PV = VV(fV, pV);
              if (void 0 !== PV) return PV;
              pV = XV + fV.breakAfter
            }
          }
      }
      resolveBlock(VV, XV) {
        let PV, tV, pV = -1,
          fV = -1;
        if (this.blockTiles(((IV, SV) => {
            let gV = SV + IV.length;
            if (VV >= SV && VV <= gV) {
              if (IV.isWidget() && XV >= -1 && XV <= 1) {
                if (32 & IV.flags) return !0;
                16 & IV.flags && (PV = void 0)
              }(SV < VV || VV == gV && (XV < -1 ? IV.length : IV.covers(1))) && (!PV || !IV.isWidget() && PV.isWidget()) && (PV = IV, pV = VV - SV), (gV > VV || VV == SV && (XV > 1 ? IV.length : IV.covers(-1))) && (!tV || !IV.isWidget() && tV.isWidget()) && (tV = IV, fV = VV - SV)
            }
          })), !PV && !tV) throw new Error("No tile at position " + VV);
        return PV && XV < 0 || !tV ? {
          tile: PV,
          offset: pV
        } : {
          tile: tV,
          offset: fV
        }
      }
    }
    class wP extends kP {
      constructor(VV, XV) {
        super(VV), this.wrapper = XV
      }
      isBlock() {
        return !0
      }
      covers(VV) {
        return !!this.children.length && (VV < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (VV, XV) {
        let PV = new wP(XV || document.createElement(VV.tagName), VV);
        return XV || (PV.flags |= 4), PV
      }
    }
    class nP extends kP {
      constructor(VV, XV) {
        super(VV), this.attrs = XV
      }
      isLine() {
        return !0
      }
      static start(VV, XV, PV) {
        let tV = new nP(XV || document.createElement("div"), VV);
        return XV && PV || (tV.flags |= 4), tV
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(VV, XV, PV) {
        let tV = null,
          pV = -1,
          fV = null,
          IV = -1;
        ! function VV(SV, gV) {
          for (let jV = 0, ZV = 0; jV < SV.children.length && ZV <= gV; jV++) {
            let cV = SV.children[jV],
              bV = ZV + cV.length;
            bV >= gV && (cV.isComposite() ? VV(cV, gV - ZV) : (!fV || fV.isHidden && (XV > 0 || PV && eP(fV, cV))) && (bV > gV || 32 & cV.flags) ? (fV = cV, IV = gV - ZV) : (ZV < gV || 16 & cV.flags && !cV.isHidden) && (tV = cV, pV = gV - ZV)), ZV = bV
          }
        }(this, VV);
        let SV = (XV < 0 ? tV : fV) || tV || fV;
        return SV ? {
          tile: SV,
          offset: SV == tV ? pV : IV
        } : null
      }
      coordsIn(VV, XV) {
        let PV = this.resolveInline(VV, XV, !0);
        return PV ? PV.tile.coordsIn(Math.max(0, PV.offset), XV) : function(VV) {
          let XV = VV.dom.lastChild;
          if (!XV) return VV.dom.getBoundingClientRect();
          let PV = qV(XV);
          return PV[PV.length - 1] || null
        }(this)
      }
      domIn(VV, XV) {
        let PV = this.resolveInline(VV, XV);
        if (PV) {
          let {
            tile: VV,
            offset: tV
          } = PV;
          if (this.dom.contains(VV.dom)) return VV.isText() ? new gX(VV.dom, Math.min(VV.dom.nodeValue.length, tV)) : VV.domPosFor(tV, 16 & VV.flags ? 1 : 32 & VV.flags ? -1 : XV);
          let pV = PV.tile.parent,
            fV = !1;
          for (let XV of pV.children) {
            if (fV) return new gX(XV.dom, 0);
            XV == PV.tile && (fV = !0)
          }
        }
        return new gX(this.dom, 0)
      }
    }

    function eP(VV, XV) {
      let PV = VV.coordsIn(0, 1),
        tV = XV.coordsIn(0, 1);
      return PV && tV && tV.top < PV.bottom
    }
    class sP extends kP {
      constructor(VV, XV) {
        super(VV), this.mark = XV
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (VV, XV) {
        let PV = new sP(XV || document.createElement(VV.tagName), VV);
        return XV || (PV.flags |= 4), PV
      }
    }
    class YP extends bP {
      constructor(VV, XV) {
        super(VV, XV.length), this.text = XV
      }
      sync(VV) {
        2 & this.flags || (super.sync(VV), this.dom.nodeValue != this.text && (VV && VV.node == this.dom && (VV.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(VV, XV) {
        let PV = this.dom.nodeValue.length;
        VV > PV && (VV = PV);
        let tV = VV,
          pV = VV,
          fV = 0;
        0 == VV && XV < 0 || VV == PV && XV >= 0 ? lV.chrome || lV.gecko || (VV ? (tV--, fV = 1) : pV < PV && (pV++, fV = -1)) : XV < 0 ? tV-- : pV < PV && pV++;
        let IV = tX(this.dom, tV, pV).getClientRects();
        if (!IV.length) return null;
        let SV = IV[(fV ? fV < 0 : XV >= 0) ? 0 : IV.length - 1];
        return lV.safari && !fV && 0 == SV.width && (SV = Array.prototype.find.call(IV, (VV => VV.width)) || SV), fV ? AV(SV, fV < 0) : SV || null
      }
      static of (VV, XV) {
        let PV = new YP(XV || document.createTextNode(VV), VV);
        return XV || (PV.flags |= 2), PV
      }
    }
    class UP extends bP {
      constructor(VV, XV, PV, tV) {
        super(VV, XV, tV), this.widget = PV
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(VV) {
        return !(48 & this.flags) && (this.flags & (VV < 0 ? 64 : 128)) > 0
      }
      coordsIn(VV, XV) {
        return this.coordsInWidget(VV, XV, !1)
      }
      coordsInWidget(VV, XV, PV) {
        let tV = this.widget.coordsAt(this.dom, VV, XV);
        if (tV) return tV;
        if (PV) return AV(this.dom.getBoundingClientRect(), this.length ? 0 == VV : XV <= 0);
        {
          let XV = this.dom.getClientRects(),
            PV = null;
          if (!XV.length) return null;
          let tV = !!(16 & this.flags) || !(32 & this.flags) && VV > 0;
          for (let pV = tV ? XV.length - 1 : 0; PV = XV[pV], !(VV > 0 ? 0 == pV : pV == XV.length - 1 || PV.top < PV.bottom); pV += tV ? -1 : 1);
          return AV(PV, !tV)
        }
      }
      get overrideDOMText() {
        if (!this.length) return tV.Q.empty;
        let {
          root: VV
        } = this;
        if (!VV) return tV.Q.empty;
        let XV = this.posAtStart;
        return VV.view.state.doc.slice(XV, XV + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (VV, XV, PV, tV, pV) {
        return pV || (pV = VV.toDOM(XV), VV.editable || (pV.contentEditable = "false")), new UP(pV, PV, VV, tV)
      }
    }
    class CP extends bP {
      constructor(VV) {
        let XV = document.createElement("img");
        XV.className = "cm-widgetBuffer", XV.setAttribute("aria-hidden", "true"), super(XV, 0, VV)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return tV.Q.empty
      }
      coordsIn(VV) {
        return this.dom.getBoundingClientRect()
      }
    }
    class lP {
      constructor(VV) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = VV
      }
      advance(VV, XV, PV) {
        let {
          tile: tV,
          index: pV,
          beforeBreak: fV,
          parents: IV
        } = this;
        for (; VV || XV > 0;)
          if (tV.isComposite())
            if (fV) {
              if (!VV) break;
              PV && PV.break(), VV--, fV = !1
            } else if (pV == tV.children.length) {
          if (!VV && !IV.length) break;
          PV && PV.leave(tV), fV = !!tV.breakAfter, ({
            tile: tV,
            index: pV
          } = IV.pop()), pV++
        } else {
          let SV = tV.children[pV],
            gV = SV.breakAfter;
          !(XV > 0 ? SV.length <= VV : SV.length < VV) || PV && !1 === PV.skip(SV, 0, SV.length) && SV.isComposite ? (IV.push({
            tile: tV,
            index: pV
          }), tV = SV, pV = 0, PV && SV.isComposite() && PV.enter(SV)) : (fV = !!gV, pV++, VV -= SV.length)
        } else if (pV == tV.length) fV = !!tV.breakAfter, ({
          tile: tV,
          index: pV
        } = IV.pop()), pV++;
        else {
          if (!VV) break;
          {
            let XV = Math.min(VV, tV.length - pV);
            PV && PV.skip(tV, pV, pV + XV), VV -= XV, pV += XV
          }
        }
        return this.tile = tV, this.index = pV, this.beforeBreak = fV, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class EP {
      constructor(VV, XV, PV, tV) {
        this.from = VV, this.to = XV, this.wrapper = PV, this.rank = tV
      }
    }
    class OP {
      constructor(VV, XV, PV) {
        this.cache = VV, this.root = XV, this.blockWrappers = PV, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(VV, XV, PV, tV) {
        var pV;
        this.flushBuffer();
        let fV = this.ensureMarks(XV, PV),
          IV = fV.lastChild;
        if (IV && IV.isText() && !(8 & IV.flags) && IV.length + VV.length < 512) {
          this.cache.reused.set(IV, 2), (fV.children[fV.children.length - 1] = new YP(IV.dom, IV.text + VV)).parent = fV
        } else fV.append(tV || YP.of(VV, null === (pV = this.cache.find(YP)) || void 0 === pV ? void 0 : pV.dom));
        this.pos += VV.length, this.afterWidget = null
      }
      addComposition(VV, XV) {
        let PV = this.curLine;
        PV.dom != XV.line.dom && (PV.setDOM(this.cache.reused.has(XV.line) ? iP(XV.line.dom) : XV.line.dom), this.cache.reused.set(XV.line, 2));
        let tV = PV;
        for (let IV = XV.marks.length - 1; IV >= 0; IV--) {
          let VV = XV.marks[IV],
            PV = tV.lastChild;
          if (PV instanceof sP && PV.mark.eq(VV.mark)) PV.dom != VV.dom && PV.setDOM(iP(VV.dom)), tV = PV;
          else {
            if (this.cache.reused.get(VV)) {
              let XV = bP.get(VV.dom);
              XV && XV.setDOM(iP(VV.dom))
            }
            let XV = sP.of(VV.mark, VV.dom);
            tV.append(XV), tV = XV
          }
          this.cache.reused.set(VV, 2)
        }
        let pV = bP.get(VV.text);
        pV && this.cache.reused.set(pV, 2);
        let fV = new YP(VV.text, VV.text.nodeValue);
        fV.flags |= 8, tV.append(fV)
      }
      addInlineWidget(VV, XV, PV) {
        let tV = this.afterWidget && 48 & VV.flags && (48 & this.afterWidget.flags) == (48 & VV.flags);
        tV || this.flushBuffer();
        let pV = this.ensureMarks(XV, PV);
        tV || 16 & VV.flags || pV.append(this.getBuffer(1)), pV.append(VV), this.pos += VV.length, this.afterWidget = VV
      }
      addMark(VV, XV, PV) {
        this.flushBuffer(), this.ensureMarks(XV, PV).append(VV), this.pos += VV.length, this.afterWidget = null
      }
      addBlockWidget(VV) {
        this.getBlockPos().append(VV), this.pos += VV.length, this.lastBlock = VV, this.endLine()
      }
      continueWidget(VV) {
        (this.afterWidget || this.lastBlock).length += VV, this.pos += VV
      }
      addLineStart(VV, XV) {
        var PV;
        VV || (VV = aP);
        let tV = nP.start(VV, XV || (null === (PV = this.cache.find(nP)) || void 0 === PV ? void 0 : PV.dom), !!XV);
        this.getBlockPos().append(this.lastBlock = this.curLine = tV)
      }
      addLine(VV) {
        this.getBlockPos().append(VV), this.pos += VV.length, this.lastBlock = VV, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(VV) {
        this.blockPosCovered() || this.addLineStart(VV)
      }
      ensureLine(VV) {
        this.curLine || this.addLineStart(VV)
      }
      ensureMarks(VV, XV) {
        var PV;
        let tV = this.curLine;
        for (let pV = VV.length - 1; pV >= 0; pV--) {
          let fV, IV = VV[pV];
          if (XV > 0 && (fV = tV.lastChild) && fV instanceof sP && fV.mark.eq(IV)) tV = fV, XV--;
          else {
            let VV = sP.of(IV, null === (PV = this.cache.find(sP, (VV => VV.mark.eq(IV)))) || void 0 === PV ? void 0 : PV.dom);
            tV.append(VV), tV = VV, XV = 0
          }
        }
        return tV
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let VV = this.curLine.lastChild;
          VV && dP(this.curLine, !1) && ("BR" == VV.dom.nodeName || !VV.isWidget() || lV.ios && dP(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(uP, 0, 32) || new UP(uP.toDOM(), 0, uP, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let VV = this.wrappers.length - 1; VV >= 0; VV--) this.wrappers[VV].to < this.pos && this.wrappers.splice(VV, 1);
        for (let VV = this.blockWrappers; VV.value && VV.from <= this.pos; VV.next())
          if (VV.to >= this.pos) {
            let XV = new EP(VV.from, VV.to, VV.value, VV.rank),
              PV = this.wrappers.length;
            for (; PV > 0 && (this.wrappers[PV - 1].rank - XV.rank || this.wrappers[PV - 1].to - XV.to) < 0;) PV--;
            this.wrappers.splice(PV, 0, XV)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var VV;
        this.updateBlockWrappers();
        let XV = this.root;
        for (let PV of this.wrappers) {
          let tV = XV.lastChild;
          if (PV.from < this.pos && tV instanceof wP && tV.wrapper.eq(PV.wrapper)) XV = tV;
          else {
            let tV = wP.of(PV.wrapper, null === (VV = this.cache.find(wP, (VV => VV.wrapper.eq(PV.wrapper)))) || void 0 === VV ? void 0 : VV.dom);
            XV.append(tV), XV = tV
          }
        }
        return XV
      }
      blockPosCovered() {
        let VV = this.lastBlock;
        return null != VV && !VV.breakAfter && (!VV.isWidget() || (160 & VV.flags) > 0)
      }
      getBuffer(VV) {
        let XV = 2 | (VV < 0 ? 16 : 32),
          PV = this.cache.find(CP, void 0, 1);
        return PV && (PV.flags = XV), PV || new CP(XV)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class FP {
      constructor(VV) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = VV.iter()
      }
      skip(VV) {
        this.textOff + VV <= this.text.length ? this.textOff += VV : (this.skipCount += VV - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(VV) {
        if (this.textOff == this.text.length) {
          let {
            value: XV,
            lineBreak: PV,
            done: tV
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, tV) throw new Error("Ran out of text content when drawing inline views");
          this.text = XV;
          let pV = this.textOff = Math.min(VV, XV.length);
          return PV ? null : XV.slice(0, pV)
        }
        let XV = Math.min(this.text.length, this.textOff + VV),
          PV = this.text.slice(this.textOff, XV);
        return this.textOff = XV, PV
      }
    }
    const KP = [UP, nP, YP, sP, CP, wP, TP];
    for (let uI = 0; uI < KP.length; uI++) KP[uI].bucket = uI;
    class rP {
      constructor(VV) {
        this.view = VV, this.buckets = KP.map((() => [])), this.index = KP.map((() => 0)), this.reused = new Map
      }
      add(VV) {
        let XV = VV.constructor.bucket,
          PV = this.buckets[XV];
        PV.length < 6 ? PV.push(VV) : PV[this.index[XV] = (this.index[XV] + 1) % 6] = VV
      }
      find(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          tV = VV.bucket,
          pV = this.buckets[tV],
          fV = this.index[tV];
        for (let IV = pV.length - 1; IV >= 0; IV--) {
          let VV = (IV + fV) % pV.length,
            SV = pV[VV];
          if ((!XV || XV(SV)) && !this.reused.has(SV)) return pV.splice(VV, 1), VV < fV && this.index[tV]--, this.reused.set(SV, PV), SV
        }
        return null
      }
      findWidget(VV, XV, PV) {
        let tV = this.buckets[0];
        if (tV.length)
          for (let pV = 0, fV = 0;; pV++) {
            if (pV == tV.length) {
              if (fV) return null;
              fV = 1, pV = 0
            }
            let IV = tV[pV];
            if (!this.reused.has(IV) && (0 == fV ? IV.widget.compare(VV) : IV.widget.constructor == VV.constructor && VV.updateDOM(IV.dom, this.view, IV.widget))) return tV.splice(pV, 1), pV < this.index[0] && this.index[0]--, IV.widget == VV && IV.length == XV && (497 & IV.flags) == PV ? (this.reused.set(IV, 1), IV) : (this.reused.set(IV, 2), new UP(IV.dom, XV, VV, -498 & IV.flags | PV))
          }
      }
      reuse(VV) {
        return this.reused.set(VV, 1), VV
      }
      maybeReuse(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(VV)) return this.reused.set(VV, XV), VV.dom
      }
      clear() {
        for (let VV = 0; VV < this.buckets.length; VV++) this.buckets[VV].length = this.index[VV] = 0
      }
    }
    class WP {
      constructor(VV, XV, PV, pV, fV) {
        this.view = VV, this.UX = pV, this.disallowBlockEffectsFor = fV, this.openWidget = !1, this.openMarks = 0, this.cache = new rP(VV), this.text = new FP(VV.state.doc), this.builder = new OP(this.cache, new TP(VV, VV.contentDOM), tV.C.iter(PV)), this.cache.reused.set(XV, 2), this.old = new lP(XV), this.reuseWalker = {
          skip: (VV, XV, PV) => {
            if (this.cache.add(VV), VV.isComposite()) return !1
          },
          enter: VV => this.cache.add(VV),
          leave: () => {},
          break: () => {}
        }
      }
      run(VV, XV) {
        let PV = XV && this.getCompositionContext(XV.text);
        for (let tV = 0, pV = 0, fV = 0;;) {
          let IV = fV < VV.length ? VV[fV++] : null,
            SV = IV ? IV.fromA : this.old.root.length;
          if (SV > tV) {
            let VV = SV - tV;
            this.preserve(VV, !fV, !IV), tV = SV, pV += VV
          }
          if (!IV) break;
          XV && IV.fromA <= XV.range.fromA && IV.toA >= XV.range.toA ? (this.forward(IV.fromA, XV.range.fromA, XV.range.fromA < XV.range.toA ? 1 : -1), this.emit(pV, XV.range.fromB), this.cache.clear(), this.builder.addComposition(XV, PV), this.text.skip(XV.range.toB - XV.range.fromB), this.forward(XV.range.fromA, IV.toA), this.emit(XV.range.toB, IV.toB)) : (this.forward(IV.fromA, IV.toA), this.emit(pV, IV.toB)), pV = IV.toB, tV = IV.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(VV, XV, PV) {
        let tV = function(VV) {
            let XV = [];
            for (let PV = VV.parents.length; PV > 1; PV--) {
              let tV = PV == VV.parents.length ? VV.tile : VV.parents[PV].tile;
              tV instanceof sP && XV.push(tV.mark)
            }
            return XV
          }(this.old),
          pV = this.openMarks;
        this.old.advance(VV, PV ? 1 : -1, {
          skip: (VV, XV, PV) => {
            if (VV.isWidget())
              if (this.openWidget) this.builder.continueWidget(PV - XV);
              else {
                let fV = PV > 0 || XV < VV.length ? UP.of(VV.widget, this.view, PV - XV, 496 & VV.flags, this.cache.maybeReuse(VV)) : this.cache.reuse(VV);
                256 & fV.flags ? (fV.flags &= -2, this.builder.addBlockWidget(fV)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(fV, tV, pV), pV = tV.length)
              }
            else if (VV.isText()) this.builder.ensureLine(null), XV || PV != VV.length || this.cache.reused.has(VV) ? (this.cache.add(VV), this.builder.addText(VV.text.slice(XV, PV), tV, pV)) : this.builder.addText(VV.text, tV, pV, this.cache.reuse(VV)), pV = tV.length;
            else if (VV.isLine()) VV.flags &= -2, this.cache.reused.set(VV, 1), this.builder.addLine(VV);
            else if (VV instanceof CP) this.cache.add(VV);
            else {
              if (!(VV instanceof sP)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(VV, tV, pV), this.cache.reused.set(VV, 1), pV = tV.length
            }
            this.openWidget = !1
          },
          enter: VV => {
            VV.isLine() ? this.builder.addLineStart(VV.attrs, this.cache.maybeReuse(VV)) : (this.cache.add(VV), VV instanceof sP && tV.unshift(VV.mark)), this.openWidget = !1
          },
          leave: VV => {
            VV.isLine() ? tV.length && (tV.length = pV = 0) : VV instanceof sP && (tV.shift(), pV = Math.min(pV, tV.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(VV)
      }
      emit(VV, XV) {
        let PV = null,
          pV = this.builder,
          fV = 0,
          IV = tV.C.spans(this.UX, VV, XV, {
            point: (VV, XV, tV, IV, SV, gV) => {
              if (tV instanceof uV) {
                if (this.disallowBlockEffectsFor[gV]) {
                  if (tV.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (XV > this.view.state.doc.lineAt(VV).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (fV = IV.length, SV > IV.length) pV.continueWidget(XV - VV);
                else {
                  let fV = tV.widget || (tV.block ? zP.block : zP.inline),
                    gV = function(VV) {
                      let XV = VV.isReplace ? (VV.startSide < 0 ? 64 : 0) | (VV.endSide > 0 ? 128 : 0) : VV.startSide > 0 ? 32 : 16;
                      VV.block && (XV |= 256);
                      return XV
                    }(tV),
                    jV = this.cache.findWidget(fV, XV - VV, gV) || UP.of(fV, this.view, XV - VV, gV);
                  tV.block ? (tV.startSide > 0 && pV.addLineStartIfNotCovered(PV), pV.addBlockWidget(jV)) : (pV.ensureLine(PV), pV.addInlineWidget(jV, IV, SV))
                }
                PV = null
              } else PV = function(VV, XV) {
                let PV = XV.spec.attributes,
                  tV = XV.spec.class;
                if (!PV && !tV) return VV;
                VV || (VV = {
                  class: "cm-line"
                });
                PV && EV(PV, VV);
                tV && (VV.class += " " + tV);
                return VV
              }(PV, tV);
              XV > VV && this.text.skip(XV - VV)
            },
            span: (VV, XV, tV, fV) => {
              for (let IV = VV; IV < XV;) {
                let SV = this.text.next(Math.min(512, XV - IV));
                null == SV ? (pV.addLineStartIfNotCovered(PV), pV.addBreak(), IV++) : (pV.ensureLine(PV), pV.addText(SV, tV, IV == VV ? fV : tV.length), IV += SV.length), PV = null
              }
            }
          });
        pV.addLineStartIfNotCovered(PV), this.openWidget = IV > fV, this.openMarks = IV
      }
      forward(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        XV - VV <= 10 ? this.old.advance(XV - VV, PV, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(XV - VV - 10, -1), this.old.advance(5, PV, this.reuseWalker))
      }
      getCompositionContext(VV) {
        let XV = [],
          PV = null;
        for (let tV = VV.parentNode;; tV = tV.parentNode) {
          let VV = bP.get(tV);
          if (tV == this.view.contentDOM) break;
          VV instanceof sP ? XV.push(VV) : (null === VV || void 0 === VV ? void 0 : VV.isLine()) ? PV = VV : VV instanceof wP || ("DIV" != tV.nodeName || PV || tV == this.view.contentDOM ? PV || XV.push(sP.of(new iV({
            tagName: tV.nodeName.toLowerCase(),
            attributes: rV(tV)
          }), tV)) : PV = new nP(tV, aP))
        }
        return {
          line: PV,
          marks: XV
        }
      }
    }

    function dP(VV, XV) {
      let PV = VV => {
        for (let tV of VV.children)
          if ((XV ? tV.isText() : tV.length) || PV(tV)) return !0;
        return !1
      };
      return PV(VV)
    }
    const aP = {
      class: "cm-line"
    };

    function iP(VV) {
      let XV = bP.get(VV);
      return XV && XV.setDOM(VV.cloneNode()), VV
    }
    class zP extends WV {
      constructor(VV) {
        super(), this.tag = VV
      }
      eq(VV) {
        return VV.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(VV) {
        return VV.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    zP.inline = new zP("span"), zP.block = new zP("div");
    const uP = new class extends WV {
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
    class vP {
      constructor(VV) {
        this.view = VV, this.UX = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = aV.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new TP(VV, VV.contentDOM), this.updateInner([new jP(0, 0, 0, VV.state.doc.length)], null)
      }
      update(VV) {
        var XV;
        let PV = VV.changedRanges;
        this.minWidth > 0 && PV.length && (PV.every((VV => {
          let {
            fromA: XV,
            toA: PV
          } = VV;
          return PV < this.minWidthFrom || XV > this.minWidthTo
        })) ? (this.minWidthFrom = VV.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = VV.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(VV);
        let pV = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (XV = this.domChanged) || void 0 === XV ? void 0 : XV.newSel) ? pV = this.domChanged.newSel.head : function(VV, XV) {
          let PV = !1;
          XV && VV.iterChangedRanges(((VV, tV) => {
            VV < XV.to && tV > XV.from && (PV = !0)
          }));
          return PV
        }(VV.changes, this.hasComposition) || VV.selectionSet || (pV = VV.state.selection.main.head));
        let fV = pV > -1 ? function(VV, XV, PV) {
          let tV = BP(VV, PV);
          if (!tV) return null;
          let {
            node: pV,
            from: fV,
            to: IV
          } = tV, SV = pV.nodeValue;
          if (/[\n\r]/.test(SV)) return null;
          if (VV.state.doc.sliceString(tV.from, tV.to) != SV) return null;
          let gV = XV.invertedDesc;
          return {
            range: new jP(gV.mapPos(fV), gV.mapPos(IV), fV, IV),
            text: pV
          }
        }(this.view, VV.changes, pV) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: XV,
            to: tV
          } = this.hasComposition;
          PV = new jP(XV, tV, VV.changes.mapPos(XV, -1), VV.changes.mapPos(tV, 1)).addToSet(PV.slice())
        }
        this.hasComposition = fV ? {
          from: fV.range.fromB,
          to: fV.range.toB
        } : null, (lV.ie || lV.chrome) && !fV && VV && VV.state.doc.lines != VV.startState.doc.lines && (this.forceSelection = !0);
        let IV = this.UX,
          SV = this.blockWrappers;
        this.updateDeco();
        let gV = function(VV, XV, PV) {
          let pV = new QP;
          return tV.C.compare(VV, XV, PV, pV), pV.changes
        }(IV, this.UX, VV.changes);
        gV.length && (PV = jP.extendWithRanges(PV, gV));
        let jV = function(VV, XV, PV) {
          let pV = new oP;
          return tV.C.compare(VV, XV, PV, pV), pV.changes
        }(SV, this.blockWrappers, VV.changes);
        return jV.length && (PV = jP.extendWithRanges(PV, jV)), fV && !PV.some((VV => VV.fromA <= fV.range.fromA && VV.toA >= fV.range.toA)) && (PV = fV.range.addToSet(PV.slice())), !(2 & this.tile.flags && 0 == PV.length) && (this.updateInner(PV, fV), VV.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(VV, XV) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: PV
        } = this.view;
        PV.ignore((() => {
          if (XV || VV.length) {
            let PV = this.tile,
              tV = new WP(this.view, PV, this.blockWrappers, this.UX, this.dynamicDecorationMap);
            XV && bP.get(XV.text) && tV.cache.reused.set(bP.get(XV.text), 2), this.tile = tV.run(VV, XV), DP(PV, tV.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let tV = lV.chrome || lV.ios ? {
            node: PV.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(tV), !tV || !tV.written && PV.selectionRange.focusNode == tV.node && this.tile.dom.contains(tV.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let tV = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let pV of this.tile.children) pV.isWidget() && pV.widget instanceof hP && tV.push(pV.dom);
        PV.updateGaps(tV)
      }
      updateEditContextFormatting(VV) {
        this.editContextFormatting = this.editContextFormatting.map(VV.changes);
        for (let XV of VV.transactions)
          for (let VV of XV.effects) VV.is(JX) && (this.editContextFormatting = VV.value)
      }
      updateSelection() {
        let VV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: XV
        } = this.tile, PV = this.view.root.activeElement, tV = PV == XV, pV = !tV && !(this.view.state.facet(RX) || XV.tabIndex > -1) && hV(XV, this.view.observer.selectionRange) && !(PV && XV.contains(PV));
        if (!(tV || VV || pV)) return;
        let fV = this.forceSelection;
        this.forceSelection = !1;
        let IV, SV, gV = this.view.state.selection.main;
        if (gV.empty ? SV = IV = this.inlineDOMNearPos(gV.anchor, gV.assoc || 1) : (SV = this.inlineDOMNearPos(gV.head, gV.head == gV.from ? 1 : -1), IV = this.inlineDOMNearPos(gV.anchor, gV.anchor == gV.from ? 1 : -1)), lV.gecko && gV.empty && !this.hasComposition && (1 == (jV = IV).node.nodeType && jV.node.firstChild && (0 == jV.offset || "false" == jV.node.childNodes[jV.offset - 1].contentEditable) && (jV.offset == jV.node.childNodes.length || "false" == jV.node.childNodes[jV.offset].contentEditable))) {
          let VV = document.createTextNode("");
          this.view.observer.ignore((() => IV.node.insertBefore(VV, IV.node.childNodes[IV.offset] || null))), IV = SV = new gX(VV, 0), fV = !0
        }
        var jV;
        let ZV = this.view.observer.selectionRange;
        !fV && ZV.focusNode && (GV(IV.node, IV.offset, ZV.anchorNode, ZV.anchorOffset) && GV(SV.node, SV.offset, ZV.focusNode, ZV.focusOffset) || this.suppressWidgetCursorChange(ZV, gV)) || (this.view.observer.ignore((() => {
          lV.android && lV.chrome && XV.contains(ZV.focusNode) && function(VV, XV) {
            for (let PV = VV; PV && PV != XV; PV = PV.assignedSlot || PV.parentNode)
              if (1 == PV.nodeType && "false" == PV.contentEditable) return !0;
            return !1
          }(ZV.focusNode, XV) && (XV.blur(), XV.focus({
            preventScroll: !0
          }));
          let VV = QV(this.view.root);
          if (VV)
            if (gV.empty) {
              if (lV.gecko) {
                let VV = (tV = IV.node, fV = IV.offset, 1 != tV.nodeType ? 0 : (fV && "false" == tV.childNodes[fV - 1].contentEditable ? 1 : 0) | (fV < tV.childNodes.length && "false" == tV.childNodes[fV].contentEditable ? 2 : 0));
                if (VV && 3 != VV) {
                  let XV = (1 == VV ? IX : SX)(IV.node, IV.offset);
                  XV && (IV = new gX(XV.node, XV.offset))
                }
              }
              VV.collapse(IV.node, IV.offset), null != gV.bidiLevel && void 0 !== VV.caretBidiLevel && (VV.caretBidiLevel = gV.bidiLevel)
            } else if (VV.extend) {
            VV.collapse(IV.node, IV.offset);
            try {
              VV.extend(SV.node, SV.offset)
            } catch (jV) {}
          } else {
            let XV = document.createRange();
            gV.anchor > gV.head && ([IV, SV] = [SV, IV]), XV.setEnd(SV.node, SV.offset), XV.setStart(IV.node, IV.offset), VV.removeAllRanges(), VV.addRange(XV)
          } else;
          var tV, fV;
          pV && this.view.root.activeElement == XV && (XV.blur(), PV && PV.focus())
        })), this.view.observer.setSelectionRange(IV, SV)), this.impreciseAnchor = IV.precise ? null : new gX(ZV.anchorNode, ZV.anchorOffset), this.impreciseHead = SV.precise ? null : new gX(ZV.focusNode, ZV.focusOffset)
      }
      suppressWidgetCursorChange(VV, XV) {
        return this.hasComposition && XV.empty && GV(VV.focusNode, VV.focusOffset, VV.anchorNode, VV.anchorOffset) && this.posFromDOM(VV.focusNode, VV.focusOffset) == XV.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: VV
        } = this, XV = VV.state.selection.main, PV = QV(VV.root), {
          anchorNode: tV,
          anchorOffset: pV
        } = VV.observer.selectionRange;
        if (!PV || !XV.empty || !XV.assoc || !PV.modify) return;
        let fV = this.lineAt(XV.head, XV.assoc);
        if (!fV) return;
        let IV = fV.posAtStart;
        if (XV.head == IV || XV.head == IV + fV.length) return;
        let SV = this.coordsAt(XV.head, -1),
          gV = this.coordsAt(XV.head, 1);
        if (!SV || !gV || SV.bottom > gV.top) return;
        let jV = this.domAtPos(XV.head + XV.assoc, XV.assoc);
        PV.collapse(jV.node, jV.offset), PV.modify("move", XV.assoc < 0 ? "forward" : "backward", "lineboundary"), VV.observer.readSelectionRange();
        let ZV = VV.observer.selectionRange;
        VV.docView.posFromDOM(ZV.anchorNode, ZV.anchorOffset) != XV.from && PV.collapse(tV, pV)
      }
      posFromDOM(VV, XV) {
        let PV = this.tile.nearest(VV);
        if (!PV) return 2 & this.tile.dom.compareDocumentPosition(VV) ? 0 : this.view.state.doc.length;
        let tV = PV.posAtStart;
        if (!PV.isComposite()) return PV.isText() ? VV == PV.dom ? tV + XV : tV + (XV ? PV.length : 0) : tV;
        {
          let pV;
          if (VV == PV.dom) pV = PV.dom.childNodes[XV];
          else {
            let tV = 0 == MV(VV) ? 0 : 0 == XV ? -1 : 1;
            for (;;) {
              let XV = VV.parentNode;
              if (XV == PV.dom) break;
              0 == tV && XV.firstChild != XV.lastChild && (tV = VV == XV.firstChild ? -1 : 1), VV = XV
            }
            pV = tV < 0 ? VV : VV.nextSibling
          }
          if (pV == PV.dom.firstChild) return tV;
          for (; pV && !bP.get(pV);) pV = pV.nextSibling;
          if (!pV) return tV + PV.length;
          for (let VV = 0, XV = tV;; VV++) {
            let tV = PV.children[VV];
            if (tV.dom == pV) return XV;
            XV += tV.length + tV.breakAfter
          }
        }
      }
      domAtPos(VV, XV) {
        let {
          tile: PV,
          offset: tV
        } = this.tile.resolveBlock(VV, XV);
        return PV.isWidget() ? PV.domPosFor(VV, XV) : PV.domIn(tV, XV)
      }
      inlineDOMNearPos(VV, XV) {
        let PV, tV, pV = -1,
          fV = !1,
          IV = -1,
          SV = !1;
        return this.tile.blockTiles(((XV, gV) => {
          if (XV.isWidget()) {
            if (32 & XV.flags && gV >= VV) return !0;
            16 & XV.flags && (fV = !0)
          } else {
            let jV = gV + XV.length;
            if (gV <= VV && (PV = XV, pV = VV - gV, fV = jV < VV), jV >= VV && !tV && (tV = XV, IV = VV - gV, SV = gV > VV), gV > VV && tV) return !0
          }
        })), PV || tV ? (fV && tV ? PV = null : SV && PV && (tV = null), PV && XV < 0 || !tV ? PV.domIn(pV, XV) : tV.domIn(IV, XV)) : this.domAtPos(VV, XV)
      }
      coordsAt(VV, XV) {
        let {
          tile: PV,
          offset: tV
        } = this.tile.resolveBlock(VV, XV);
        return PV.isWidget() ? PV.widget instanceof hP ? null : PV.coordsInWidget(tV, XV, !0) : PV.coordsIn(tV, XV)
      }
      lineAt(VV, XV) {
        let {
          tile: PV
        } = this.tile.resolveBlock(VV, XV);
        return PV.isLine() ? PV : null
      }
      coordsForChar(VV) {
        let {
          tile: XV,
          offset: PV
        } = this.tile.resolveBlock(VV, 1);
        if (!XV.isLine()) return null;
        return function VV(XV, PV) {
          if (XV.isComposite())
            for (let tV of XV.children) {
              if (tV.length >= PV) {
                let XV = VV(tV, PV);
                if (XV) return XV
              }
              if ((PV -= tV.length) < 0) break
            } else if (XV.isText() && PV < XV.length) {
              let VV = (0, tV.cb)(XV.text, PV);
              if (VV == PV) return null;
              let pV = tX(XV.dom, PV, VV).getClientRects();
              for (let XV = 0; XV < pV.length; XV++) {
                let VV = pV[XV];
                if (XV == pV.length - 1 || VV.top < VV.bottom && VV.left < VV.right) return VV
              }
            } return null
        }(XV, PV)
      }
      measureVisibleLineHeights(VV) {
        let XV = [],
          {
            from: PV,
            to: tV
          } = VV,
          pV = this.view.contentDOM.clientWidth,
          fV = pV > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          IV = -1,
          SV = this.view.textDirection == jX.LTR,
          gV = 0,
          jV = (VV, ZV, cV) => {
            for (let bV = 0; bV < VV.children.length && !(ZV > tV); bV++) {
              let tV = VV.children[bV],
                kV = ZV + tV.length,
                LV = tV.dom.getBoundingClientRect(),
                {
                  height: TV
                } = LV;
              if (cV && !bV && (gV += LV.top - cV.top), tV instanceof wP) kV > PV && jV(tV, ZV, LV);
              else if (ZV >= PV && (gV > 0 && XV.push(-gV), XV.push(TV + gV), gV = 0, fV)) {
                let VV = tV.dom.lastChild,
                  XV = VV ? qV(VV) : [];
                if (XV.length) {
                  let VV = XV[XV.length - 1],
                    PV = SV ? VV.right - LV.left : LV.right - VV.left;
                  PV > IV && (IV = PV, this.minWidth = pV, this.minWidthFrom = ZV, this.minWidthTo = kV)
                }
              }
              cV && bV == VV.children.length - 1 && (gV += cV.bottom - LV.bottom), ZV = kV + tV.breakAfter
            }
          };
        return jV(this.tile, 0, null), XV
      }
      textDirectionAt(VV) {
        let {
          tile: XV
        } = this.tile.resolveBlock(VV, 1);
        return "rtl" == getComputedStyle(XV.dom).direction ? jX.RTL : jX.LTR
      }
      measureTextSize() {
        let VV = this.tile.blockTiles((VV => {
          if (VV.isLine() && VV.children.length && VV.length <= 20) {
            let XV, PV = 0;
            for (let tV of VV.children) {
              if (!tV.isText() || /[^ -~]/.test(tV.text)) return;
              let VV = qV(tV.dom);
              if (1 != VV.length) return;
              PV += VV[0].width, XV = VV[0].height
            }
            if (PV) return {
              lineHeight: VV.dom.getBoundingClientRect().height,
              charWidth: PV / VV.length,
              textHeight: XV
            }
          }
        }));
        if (VV) return VV;
        let XV, PV, tV, pV = document.createElement("div");
        return pV.className = "cm-line", pV.style.width = "99999px", pV.style.position = "absolute", pV.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(pV);
          let VV = qV(pV.firstChild)[0];
          XV = pV.getBoundingClientRect().height, PV = VV && VV.width ? VV.width / 27 : 7, tV = VV && VV.height ? VV.height : XV, pV.remove()
        })), {
          lineHeight: XV,
          charWidth: PV,
          textHeight: tV
        }
      }
      computeBlockGapDeco() {
        let VV = [],
          XV = this.view.viewState;
        for (let PV = 0, tV = 0;; tV++) {
          let pV = tV == XV.viewports.length ? null : XV.viewports[tV],
            fV = pV ? pV.from - 1 : this.view.state.doc.length;
          if (fV > PV) {
            let tV = (XV.lineBlockAt(fV).bottom - XV.lineBlockAt(PV).top) / this.view.scaleY;
            VV.push(aV.replace({
              widget: new hP(tV),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(PV, fV))
          }
          if (!pV) break;
          PV = pV.to + 1
        }
        return aV.set(VV)
      }
      updateDeco() {
        let VV = 1,
          XV = this.view.state.facet(VP).map((XV => (this.dynamicDecorationMap[VV++] = "function" == typeof XV) ? XV(this.view) : XV)),
          PV = !1,
          pV = this.view.state.facet(PP).map(((VV, XV) => {
            let tV = "function" == typeof VV;
            return tV && (PV = !0), tV ? VV(this.view) : VV
          }));
        for (pV.length && (this.dynamicDecorationMap[VV++] = PV, XV.push(tV.C.join(pV))), this.UX = [this.editContextFormatting, ...XV, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; VV < this.UX.length;) this.dynamicDecorationMap[VV++] = !1;
        this.blockWrappers = this.view.state.facet(XP).map((VV => "function" == typeof VV ? VV(this.view) : VV))
      }
      scrollIntoView(VV) {
        var XV;
        if (VV.isSnapshot) {
          let XV = this.view.viewState.lineBlockAt(VV.range.head);
          return this.view.scrollDOM.scrollTop = XV.top - VV.yMargin, void(this.view.scrollDOM.scrollLeft = VV.xMargin)
        }
        for (let ZV of this.view.state.facet(hX)) try {
          if (ZV(this.view, VV.range, VV)) return !0
        } catch (jV) {
          NX(this.view.state, jV, "scroll handler")
        }
        let PV, {
            range: tV
          } = VV,
          pV = this.coordsAt(tV.head, null !== (XV = tV.assoc) && void 0 !== XV ? XV : tV.empty ? 0 : tV.head > tV.anchor ? -1 : 1);
        if (!pV) return;
        !tV.empty && (PV = this.coordsAt(tV.anchor, tV.anchor > tV.head ? -1 : 1)) && (pV = {
          left: Math.min(pV.left, PV.left),
          top: Math.min(pV.top, PV.top),
          right: Math.max(pV.right, PV.right),
          bottom: Math.max(pV.bottom, PV.bottom)
        });
        let fV = SP(this.view),
          IV = {
            left: pV.left - fV.left,
            top: pV.top - fV.top,
            right: pV.right + fV.right,
            bottom: pV.bottom + fV.bottom
          },
          {
            offsetWidth: SV,
            offsetHeight: gV
          } = this.view.scrollDOM;
        if (function(VV, XV, PV, tV, pV, fV, IV, SV) {
            let gV = VV.ownerDocument,
              jV = gV.defaultView || window;
            for (let ZV = VV, cV = !1; ZV && !cV;)
              if (1 == ZV.nodeType) {
                let VV, bV = ZV == gV.body,
                  kV = 1,
                  LV = 1;
                if (bV) VV = yV(jV);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(ZV).position) && (cV = !0), ZV.scrollHeight <= ZV.clientHeight && ZV.scrollWidth <= ZV.clientWidth) {
                    ZV = ZV.assignedSlot || ZV.parentNode;
                    continue
                  }
                  let XV = ZV.getBoundingClientRect();
                  ({
                    scaleX: kV,
                    scaleY: LV
                  } = xV(ZV, XV)), VV = {
                    left: XV.left,
                    right: XV.left + ZV.clientWidth * kV,
                    top: XV.top,
                    bottom: XV.top + ZV.clientHeight * LV
                  }
                }
                let TV = 0,
                  wV = 0;
                if ("nearest" == pV) XV.top < VV.top + IV ? (wV = XV.top - (VV.top + IV), PV > 0 && XV.bottom > VV.bottom + wV && (wV = XV.bottom - VV.bottom + IV)) : XV.bottom > VV.bottom - IV && (wV = XV.bottom - VV.bottom + IV, PV < 0 && XV.top - wV < VV.top && (wV = XV.top - (VV.top + IV)));
                else {
                  let tV = XV.bottom - XV.top,
                    fV = VV.bottom - VV.top;
                  wV = ("center" == pV && tV <= fV ? XV.top + tV / 2 - fV / 2 : "start" == pV || "center" == pV && PV < 0 ? XV.top - IV : XV.bottom - fV + IV) - VV.top
                }
                if ("nearest" == tV ? XV.left < VV.left + fV ? (TV = XV.left - (VV.left + fV), PV > 0 && XV.right > VV.right + TV && (TV = XV.right - VV.right + fV)) : XV.right > VV.right - fV && (TV = XV.right - VV.right + fV, PV < 0 && XV.left < VV.left + TV && (TV = XV.left - (VV.left + fV))) : TV = ("center" == tV ? XV.left + (XV.right - XV.left) / 2 - (VV.right - VV.left) / 2 : "start" == tV == SV ? XV.left - fV : XV.right - (VV.right - VV.left) + fV) - VV.left, TV || wV)
                  if (bV) jV.scrollBy(TV, wV);
                  else {
                    let VV = 0,
                      PV = 0;
                    if (wV) {
                      let VV = ZV.scrollTop;
                      ZV.scrollTop += wV / LV, PV = (ZV.scrollTop - VV) * LV
                    }
                    if (TV) {
                      let XV = ZV.scrollLeft;
                      ZV.scrollLeft += TV / kV, VV = (ZV.scrollLeft - XV) * kV
                    }
                    XV = {
                      left: XV.left - VV,
                      top: XV.top - PV,
                      right: XV.right - VV,
                      bottom: XV.bottom - PV
                    }, VV && Math.abs(VV - TV) < 1 && (tV = "nearest"), PV && Math.abs(PV - wV) < 1 && (pV = "nearest")
                  } if (bV) break;
                (XV.top < VV.top || XV.bottom > VV.bottom || XV.left < VV.left || XV.right > VV.right) && (XV = {
                  left: Math.max(XV.left, VV.left),
                  right: Math.min(XV.right, VV.right),
                  top: Math.max(XV.top, VV.top),
                  bottom: Math.min(XV.bottom, VV.bottom)
                }), ZV = ZV.assignedSlot || ZV.parentNode
              } else {
                if (11 != ZV.nodeType) break;
                ZV = ZV.host
              }
          }(this.view.scrollDOM, IV, tV.head < tV.anchor ? -1 : 1, VV.x, VV.y, Math.max(Math.min(VV.xMargin, SV), -SV), Math.max(Math.min(VV.yMargin, gV), -gV), this.view.textDirection == jX.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (pV.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || pV.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let VV = this.view.docView.lineAt(tV.head, 1);
          VV && VV.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(VV) {
        let XV = VV => VV.isWidget() || VV.children.some(XV);
        return XV(this.tile.resolveBlock(VV, 1).tile)
      }
      destroy() {
        DP(this.tile)
      }
    }

    function DP(VV, XV) {
      let PV = null === XV || void 0 === XV ? void 0 : XV.get(VV);
      if (1 != PV) {
        null == PV && VV.destroy();
        for (let PV of VV.children) DP(PV, XV)
      }
    }

    function BP(VV, XV) {
      let PV = VV.observer.selectionRange;
      if (!PV.focusNode) return null;
      let tV = IX(PV.focusNode, PV.focusOffset),
        pV = SX(PV.focusNode, PV.focusOffset),
        fV = tV || pV;
      if (pV && tV && pV.node != tV.node) {
        let XV = bP.get(pV.node);
        if (!XV || XV.isText() && XV.text != pV.node.nodeValue) fV = pV;
        else if (VV.docView.lastCompositionAfterCursor) {
          let VV = bP.get(tV.node);
          !VV || VV.isText() && VV.text != tV.node.nodeValue || (fV = pV)
        }
      }
      if (VV.docView.lastCompositionAfterCursor = fV != tV, !fV) return null;
      let IV = XV - fV.offset;
      return {
        from: IV,
        to: IV + fV.node.nodeValue.length,
        node: fV.node
      }
    }
    let QP = class {
      constructor() {
        this.changes = []
      }
      compareRange(VV, XV) {
        DV(VV, XV, this.changes)
      }
      comparePoint(VV, XV) {
        DV(VV, XV, this.changes)
      }
      boundChange(VV) {
        DV(VV, VV, this.changes)
      }
    };
    class oP {
      constructor() {
        this.changes = []
      }
      compareRange(VV, XV) {
        DV(VV, XV, this.changes)
      }
      comparePoint() {}
      boundChange(VV) {
        DV(VV, VV, this.changes)
      }
    }
    class hP extends WV {
      constructor(VV) {
        super(), this.height = VV
      }
      toDOM() {
        let VV = document.createElement("div");
        return VV.className = "cm-gap", this.updateDOM(VV), VV
      }
      eq(VV) {
        return VV.height == this.height
      }
      updateDOM(VV) {
        return VV.style.height = this.height + "px", !0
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

    function qP(VV, XV, PV) {
      let tV = VV.lineBlockAt(XV);
      if (Array.isArray(tV.type)) {
        let VV;
        for (let pV of tV.type) {
          if (pV.from > XV) break;
          if (!(pV.to < XV)) {
            if (pV.from < XV && pV.to > XV) return pV;
            VV && (pV.type != dV.Text || VV.type == pV.type && !(PV < 0 ? pV.from < XV : pV.to > XV)) || (VV = pV)
          }
        }
        return VV || tV
      }
      return tV
    }

    function GP(VV, XV, PV, tV) {
      let pV = VV.state.doc.lineAt(XV.head),
        fV = VV.bidiSpans(pV),
        IV = VV.textDirectionAt(pV.from);
      for (let SV = XV, gV = null;;) {
        let XV = KX(pV, fV, IV, SV, PV),
          jV = FX;
        if (!XV) {
          if (pV.number == (PV ? VV.state.doc.lines : 1)) return SV;
          jV = "\n", pV = VV.state.doc.line(pV.number + (PV ? 1 : -1)), fV = VV.bidiSpans(pV), XV = VV.visualLineSide(pV, !PV)
        }
        if (gV) {
          if (!gV(jV)) return SV
        } else {
          if (!tV) return XV;
          gV = tV(jV)
        }
        SV = XV
      }
    }

    function JP(VV, XV, PV) {
      for (;;) {
        let tV = 0;
        for (let pV of VV) pV.between(XV - 1, XV + 1, ((VV, pV, fV) => {
          if (XV > VV && XV < pV) {
            let fV = tV || PV || (XV - VV < pV - XV ? -1 : 1);
            XV = fV < 0 ? VV : pV, tV = fV
          }
        }));
        if (!tV) return XV
      }
    }

    function NP(VV, XV) {
      let PV = null;
      for (let pV = 0; pV < XV.Lw.length; pV++) {
        let fV = XV.Lw[pV],
          IV = null;
        if (fV.empty) {
          let XV = JP(VV, fV.from, 0);
          XV != fV.from && (IV = tV.i.cursor(XV, -1))
        } else {
          let XV = JP(VV, fV.from, -1),
            PV = JP(VV, fV.to, 1);
          XV == fV.from && PV == fV.to || (IV = tV.i.range(fV.from == fV.anchor ? XV : PV, fV.from == fV.head ? XV : PV))
        }
        IV && (PV || (PV = XV.Lw.slice()), PV[pV] = IV)
      }
      return PV ? tV.i.create(PV, XV.mainIndex) : XV
    }

    function RP(VV, XV, PV) {
      let pV = JP(VV.state.facet(tP).map((XV => XV(VV))), PV.from, XV.head > PV.from ? -1 : 1);
      return pV == PV.from ? PV : tV.i.cursor(pV, pV < PV.from ? 1 : -1)
    }
    class MP {
      constructor(VV, XV) {
        this.pos = VV, this.assoc = XV
      }
    }

    function AP(VV, XV, PV, pV) {
      let fV, IV = VV.contentDOM.getBoundingClientRect(),
        SV = IV.top + VV.viewState.paddingTop,
        {
          x: gV,
          y: jV
        } = XV,
        ZV = jV - SV;
      for (;;) {
        if (ZV < 0) return new MP(0, 1);
        if (ZV > VV.viewState.docHeight) return new MP(VV.state.doc.length, -1);
        if (fV = VV.elementAtHeight(ZV), null == pV) break;
        if (fV.type == dV.Text) {
          if (pV < 0 ? fV.to < VV.viewport.from : fV.from > VV.viewport.to) break;
          let XV = VV.docView.coordsAt(pV < 0 ? fV.from : fV.to, pV > 0 ? -1 : 1);
          if (XV && (pV < 0 ? XV.top <= ZV + SV : XV.bottom >= ZV + SV)) break
        }
        let XV = VV.viewState.heightOracle.textHeight / 2;
        ZV = pV > 0 ? fV.bottom + XV : fV.top - XV
      }
      if (VV.viewport.from >= fV.to || VV.viewport.to <= fV.from) {
        if (PV) return null;
        if (fV.type == dV.Text) {
          let XV = function(VV, XV, PV, pV, fV) {
            let IV = Math.round((pV - XV.left) * VV.defaultCharacterWidth);
            if (VV.lineWrapping && PV.height > 1.5 * VV.defaultLineHeight) {
              let XV = VV.viewState.heightOracle.textHeight;
              IV += Math.floor((fV - PV.top - .5 * (VV.defaultLineHeight - XV)) / XV) * VV.viewState.heightOracle.lineLength
            }
            let SV = VV.state.sliceDoc(PV.from, PV.to);
            return PV.from + (0, tV.gb)(SV, IV, VV.state.tabSize)
          }(VV, IV, fV, gV, jV);
          return new MP(XV, XV == fV.from ? 1 : -1)
        }
      }
      if (fV.type != dV.Text) return ZV < (fV.top + fV.bottom) / 2 ? new MP(fV.from, 1) : new MP(fV.to, -1);
      let cV = VV.docView.lineAt(fV.from, 2);
      return cV && cV.length == fV.length || (cV = VV.docView.lineAt(fV.from, -2)), new yP(VV, gV, jV, VV.textDirectionAt(fV.from)).scanTile(cV, fV.from)
    }
    class yP {
      constructor(VV, XV, PV, tV) {
        this.view = VV, this.x = XV, this.y = PV, this.baseDir = tV, this.line = null, this.spans = null
      }
      bidiSpansAt(VV) {
        return (!this.line || this.line.from > VV || this.line.to < VV) && (this.line = this.view.state.doc.lineAt(VV), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(VV, XV) {
        let {
          line: PV,
          spans: tV
        } = this.bidiSpansAt(VV);
        return tV[sX.find(tV, VV - PV.from, -1, XV)].level == this.baseDir
      }
      dirAt(VV, XV) {
        let {
          line: PV,
          spans: tV
        } = this.bidiSpansAt(VV);
        return tV[sX.find(tV, VV - PV.from, -1, XV)].dir
      }
      bidiIn(VV, XV) {
        let {
          spans: PV,
          line: tV
        } = this.bidiSpansAt(VV);
        return PV.length > 1 || PV.length && (PV[0].level != this.baseDir || PV[0].to + tV.from < XV)
      }
      scan(VV, XV) {
        let PV, tV, pV, fV = 0,
          IV = VV.length - 1,
          SV = new Set,
          gV = this.bidiIn(VV[0], VV[IV]),
          jV = -1,
          ZV = 1e9;
        VV: for (; fV < IV;) {
          let cV = IV - fV,
            bV = fV + IV >> 1;
          XV: if (SV.has(bV)) {
            let VV = fV + Math.floor(Math.random() * cV);
            for (let XV = 0; XV < cV; XV++) {
              if (!SV.has(VV)) {
                bV = VV;
                break XV
              }
              VV++, VV == IV && (VV = fV)
            }
            break VV
          } SV.add(bV);
          let kV = XV(bV);
          if (kV)
            for (let XV = 0; XV < kV.length; XV++) {
              let SV = kV[XV],
                cV = 0;
              if (!(0 == SV.width && kV.length > 1)) {
                if (SV.bottom < this.y)(!PV || PV.bottom < SV.bottom) && (PV = SV), cV = 1;
                else if (SV.top > this.y)(!tV || tV.top > SV.top) && (tV = SV), cV = -1;
                else {
                  let VV = SV.left > this.x ? this.x - SV.left : SV.right < this.x ? this.x - SV.right : 0,
                    XV = Math.abs(VV);
                  XV < ZV && (jV = bV, ZV = XV, pV = SV), VV && (cV = VV < 0 == (this.baseDir == jX.LTR) ? -1 : 1)
                } - 1 != cV || gV && !this.baseDirAt(VV[bV], 1) ? 1 != cV || gV && !this.baseDirAt(VV[bV + 1], -1) || (fV = bV + 1) : IV = bV
              }
            }
        }
        if (!pV) {
          let pV = PV && (!tV || this.y - PV.bottom < tV.top - this.y) ? PV : tV;
          return this.y = (pV.top + pV.bottom) / 2, this.scan(VV, XV)
        }
        if (ZV) {
          if (PV && PV.bottom > pV.top) return this.y = PV.bottom - 1, this.scan(VV, XV);
          if (tV && tV.top < pV.bottom) return this.y = tV.top + 1, this.scan(VV, XV)
        }
        let cV = (gV ? this.dirAt(VV[jV], 1) : this.baseDir) == jX.LTR;
        return {
          i: jV,
          after: this.x > (pV.left + pV.right) / 2 == cV
        }
      }
      scanText(VV, XV) {
        let PV = [];
        for (let fV = 0; fV < VV.length; fV = (0, tV.cb)(VV.text, fV)) PV.push(XV + fV);
        PV.push(XV + VV.length);
        let pV = this.scan(PV, (tV => {
          let pV = PV[tV] - XV,
            fV = PV[tV + 1] - XV;
          return tX(VV.dom, pV, fV).getClientRects()
        }));
        return pV.after ? new MP(PV[pV.i + 1], -1) : new MP(PV[pV.i], 1)
      }
      scanTile(VV, XV) {
        if (!VV.length) return new MP(XV, 1);
        if (1 == VV.children.length) {
          let PV = VV.children[0];
          if (PV.isText()) return this.scanText(PV, XV);
          if (PV.isComposite()) return this.scanTile(PV, XV)
        }
        let PV = [XV];
        for (let IV = 0, SV = XV; IV < VV.children.length; IV++) PV.push(SV += VV.children[IV].length);
        let tV = this.scan(PV, (XV => {
            let PV = VV.children[XV];
            return 48 & PV.flags ? null : (1 == PV.dom.nodeType ? PV.dom : tX(PV.dom, 0, PV.length)).getClientRects()
          })),
          pV = VV.children[tV.i],
          fV = PV[tV.i];
        return pV.isText() ? this.scanText(pV, fV) : pV.isComposite() ? this.scanTile(pV, fV) : tV.after ? new MP(PV[tV.i + 1], -1) : new MP(fV, 1)
      }
    }
    const xP = "\uffff";
    class HP {
      constructor(VV, XV) {
        this.points = VV, this.view = XV, this.text = "", this.lineSeparator = XV.state.facet(tV.m.lineSeparator)
      }
      append(VV) {
        this.text += VV
      }
      lineBreak() {
        this.text += xP
      }
      readRange(VV, XV) {
        if (!VV) return this;
        let PV = VV.parentNode;
        for (let tV = VV;;) {
          this.findPointBefore(PV, tV);
          let VV = this.text.length;
          this.readNode(tV);
          let pV = bP.get(tV),
            fV = tV.nextSibling;
          if (fV == XV) {
            (null === pV || void 0 === pV ? void 0 : pV.breakAfter) && !fV && PV != this.view.contentDOM && this.lineBreak();
            break
          }
          let IV = bP.get(fV);
          (pV && IV ? pV.breakAfter : (pV ? pV.breakAfter : NV(tV)) || NV(fV) && ("BR" != tV.nodeName || (null === pV || void 0 === pV ? void 0 : pV.isWidget())) && this.text.length > VV) && !Vt(fV, XV) && this.lineBreak(), tV = fV
        }
        return this.findPointBefore(PV, XV), this
      }
      readTextNode(VV) {
        let XV = VV.nodeValue;
        for (let PV of this.points) PV.node == VV && (PV.pos = this.text.length + Math.min(PV.offset, XV.length));
        for (let PV = 0, tV = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let pV, fV = -1,
            IV = 1;
          if (this.lineSeparator ? (fV = XV.indexOf(this.lineSeparator, PV), IV = this.lineSeparator.length) : (pV = tV.exec(XV)) && (fV = pV.index, IV = pV[0].length), this.append(XV.slice(PV, fV < 0 ? XV.length : fV)), fV < 0) break;
          if (this.lineBreak(), IV > 1)
            for (let XV of this.points) XV.node == VV && XV.pos > this.text.length && (XV.pos -= IV - 1);
          PV = fV + IV
        }
      }
      readNode(VV) {
        let XV = bP.get(VV),
          PV = XV && XV.overrideDOMText;
        if (null != PV) {
          this.findPointInside(VV, PV.length);
          for (let VV = PV.iter(); !VV.next().done;) VV.lineBreak ? this.lineBreak() : this.append(VV.value)
        } else 3 == VV.nodeType ? this.readTextNode(VV) : "BR" == VV.nodeName ? VV.nextSibling && this.lineBreak() : 1 == VV.nodeType && this.readRange(VV.firstChild, null)
      }
      findPointBefore(VV, XV) {
        for (let PV of this.points) PV.node == VV && VV.childNodes[PV.offset] == XV && (PV.pos = this.text.length)
      }
      findPointInside(VV, XV) {
        for (let PV of this.points)(3 == VV.nodeType ? PV.node == VV : VV.contains(PV.node)) && (PV.pos = this.text.length + (mP(VV, PV.node, PV.offset) ? XV : 0))
      }
    }

    function mP(VV, XV, PV) {
      for (;;) {
        if (!XV || PV < MV(XV)) return !1;
        if (XV == VV) return !0;
        PV = JV(XV) + 1, XV = XV.parentNode
      }
    }

    function Vt(VV, XV) {
      let PV;
      for (; VV != XV && VV; VV = VV.nextSibling) {
        let XV = bP.get(VV);
        if (!(null === XV || void 0 === XV ? void 0 : XV.isWidget())) return !1;
        XV && (PV || (PV = [])).push(XV)
      }
      if (PV)
        for (let tV of PV) {
          let VV = tV.overrideDOMText;
          if (null === VV || void 0 === VV ? void 0 : VV.length) return !1
        }
      return !0
    }
    class Xt {
      constructor(VV, XV) {
        this.node = VV, this.offset = XV, this.pos = -1
      }
    }
    class Pt {
      constructor(VV, XV, PV, pV) {
        this.typeOver = pV, this.bounds = null, this.text = "", this.domChanged = XV > -1;
        let {
          impreciseHead: fV,
          impreciseAnchor: IV
        } = VV.docView, SV = VV.state.selection;
        if (VV.state.readOnly && XV > -1) this.newSel = null;
        else if (XV > -1 && (this.bounds = tt(VV.docView.tile, XV, PV, 0))) {
          let XV = fV || IV ? [] : function(VV) {
              let XV = [];
              if (VV.root.activeElement != VV.contentDOM) return XV;
              let {
                anchorNode: PV,
                anchorOffset: tV,
                focusNode: pV,
                focusOffset: fV
              } = VV.observer.selectionRange;
              PV && (XV.push(new Xt(PV, tV)), pV == PV && fV == tV || XV.push(new Xt(pV, fV)));
              return XV
            }(VV),
            PV = new HP(XV, VV);
          PV.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = PV.text, this.newSel = function(VV, XV) {
            if (0 == VV.length) return null;
            let PV = VV[0].pos,
              pV = 2 == VV.length ? VV[1].pos : PV;
            return PV > -1 && pV > -1 ? tV.i.single(PV + XV, pV + XV) : null
          }(XV, this.bounds.from)
        } else {
          let XV = VV.observer.selectionRange,
            PV = fV && fV.node == XV.focusNode && fV.offset == XV.focusOffset || !oV(VV.contentDOM, XV.focusNode) ? SV.main.head : VV.docView.posFromDOM(XV.focusNode, XV.focusOffset),
            pV = IV && IV.node == XV.anchorNode && IV.offset == XV.anchorOffset || !oV(VV.contentDOM, XV.anchorNode) ? SV.main.anchor : VV.docView.posFromDOM(XV.anchorNode, XV.anchorOffset),
            gV = VV.viewport;
          if ((lV.ios || lV.chrome) && SV.main.empty && PV != pV && (gV.from > 0 || gV.to < VV.state.doc.length)) {
            let XV = Math.min(PV, pV),
              tV = Math.max(PV, pV),
              fV = gV.from - XV,
              IV = gV.to - tV;
            0 != fV && 1 != fV && 0 != XV || 0 != IV && -1 != IV && tV != VV.state.doc.length || (PV = 0, pV = VV.state.doc.length)
          }
          if (VV.inputState.composing > -1 && SV.Lw.length > 1) this.newSel = SV.replaceRange(tV.i.range(pV, PV));
          else if (VV.lineWrapping && pV == PV && (!SV.main.empty || SV.main.head != PV) && VV.inputState.lastTouchTime > Date.now() - 100) {
            let XV = VV.coordsAtPos(PV, -1),
              pV = 0;
            XV && (pV = VV.inputState.lastTouchY <= XV.bottom ? -1 : 1), this.newSel = tV.i.create([tV.i.cursor(PV, pV)])
          } else this.newSel = tV.i.single(pV, PV)
        }
      }
    }

    function tt(VV, XV, PV, tV) {
      if (VV.isComposite()) {
        let pV = -1,
          fV = -1,
          IV = -1,
          SV = -1;
        for (let gV = 0, jV = tV, ZV = tV; gV < VV.children.length; gV++) {
          let tV = VV.children[gV],
            cV = jV + tV.length;
          if (jV < XV && cV > PV) return tt(tV, XV, PV, jV);
          if (cV >= XV && -1 == pV && (pV = gV, fV = jV), jV > PV && tV.dom.parentNode == VV.dom) {
            IV = gV, SV = ZV;
            break
          }
          ZV = cV, jV = cV + tV.breakAfter
        }
        return {
          from: fV,
          to: SV < 0 ? tV + VV.length : SV,
          startDOM: (pV ? VV.children[pV - 1].dom.nextSibling : null) || VV.dom.firstChild,
          endDOM: IV < VV.children.length && IV >= 0 ? VV.children[IV].dom : null
        }
      }
      return VV.isText() ? {
        from: tV,
        to: tV + VV.length,
        startDOM: VV.dom,
        endDOM: VV.dom.nextSibling
      } : null
    }

    function pt(VV, XV) {
      let PV, {
          newSel: pV
        } = XV,
        {
          state: fV
        } = VV,
        IV = fV.selection.main,
        SV = VV.inputState.lastKeyTime > Date.now() - 100 ? VV.inputState.lastKeyCode : -1;
      if (XV.bounds) {
        let {
          from: VV,
          to: pV
        } = XV.bounds, gV = IV.from, jV = null;
        (8 === SV || lV.android && XV.text.length < pV - VV) && (gV = IV.to, jV = "end");
        let ZV, cV, bV = fV.doc.sliceString(VV, pV, xP);
        !IV.empty && IV.from >= VV && IV.to <= pV && (XV.typeOver || bV != XV.text) && bV.slice(0, IV.from - VV) == XV.text.slice(0, IV.from - VV) && bV.slice(IV.to - VV) == XV.text.slice(ZV = XV.text.length - (bV.length - (IV.to - VV))) ? PV = {
          from: IV.from,
          to: IV.to,
          insert: tV.Q.of(XV.text.slice(IV.from - VV, ZV).split(xP))
        } : (cV = It(bV, XV.text, gV - VV, jV)) && (lV.chrome && 13 == SV && cV.toB == cV.from + 2 && XV.text.slice(cV.from, cV.toB) == xP + xP && cV.toB--, PV = {
          from: VV + cV.from,
          to: VV + cV.toA,
          insert: tV.Q.of(XV.text.slice(cV.from, cV.toB).split(xP))
        })
      } else pV && (!VV.hasFocus && fV.facet(RX) || St(pV, IV)) && (pV = null);
      if (!PV && !pV) return !1;
      if ((lV.mac || lV.android) && PV && PV.from == PV.to && PV.from == IV.head - 1 && /^\. ?$/.test(PV.insert.toString()) && "off" == VV.contentDOM.getAttribute("autocorrect") ? (pV && 2 == PV.insert.length && (pV = tV.i.single(pV.main.anchor - 1, pV.main.head - 1)), PV = {
          from: PV.from,
          to: PV.to,
          insert: tV.Q.of([PV.insert.toString().replace(".", " ")])
        }) : fV.doc.lineAt(IV.from).to < IV.to && VV.docView.lineHasWidget(IV.to) && VV.inputState.insertingTextAt > Date.now() - 50 ? PV = {
          from: IV.from,
          to: IV.to,
          insert: fV.toText(VV.inputState.insertingText)
        } : lV.chrome && PV && PV.from == PV.to && PV.from == IV.head && "\n " == PV.insert.toString() && VV.lineWrapping && (pV && (pV = tV.i.single(pV.main.anchor - 1, pV.main.head - 1)), PV = {
          from: IV.from,
          to: IV.to,
          insert: tV.Q.of([" "])
        }), PV) return ft(VV, PV, pV, SV);
      if (pV && !St(pV, IV)) {
        let XV = !1,
          PV = "select";
        return VV.inputState.lastSelectionTime > Date.now() - 50 && ("select" == VV.inputState.lastSelectionOrigin && (XV = !0), PV = VV.inputState.lastSelectionOrigin, "select.pointer" == PV && (pV = NP(fV.facet(tP).map((XV => XV(VV))), pV))), VV.dispatch({
          selection: pV,
          scrollIntoView: XV,
          userEvent: PV
        }), !0
      }
      return !1
    }

    function ft(VV, XV, PV) {
      let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (lV.ios && VV.inputState.flushIOSKey(XV)) return !0;
      let fV = VV.state.selection.main;
      if (lV.android && (XV.to == fV.to && (XV.from == fV.from || XV.from == fV.from - 1 && " " == VV.state.sliceDoc(XV.from, fV.from)) && 1 == XV.insert.length && 2 == XV.insert.lines && pX(VV.contentDOM, "Enter", 13) || (XV.from == fV.from - 1 && XV.to == fV.to && 0 == XV.insert.length || 8 == pV && XV.insert.length < XV.to - XV.from && XV.to > fV.head) && pX(VV.contentDOM, "Backspace", 8) || XV.from == fV.from && XV.to == fV.to + 1 && 0 == XV.insert.length && pX(VV.contentDOM, "Delete", 46))) return !0;
      let IV, SV = XV.insert.toString();
      VV.inputState.composing >= 0 && VV.inputState.composing++;
      let gV = () => IV || (IV = function(VV, XV, PV) {
        let pV, fV = VV.state,
          IV = fV.selection.main,
          SV = -1;
        if (XV.from == XV.to && XV.from < IV.from || XV.from > IV.to) {
          let PV = XV.from < IV.from ? -1 : 1,
            tV = PV < 0 ? IV.from : IV.to,
            pV = JP(fV.facet(tP).map((XV => XV(VV))), tV, PV);
          XV.from == pV && (SV = pV)
        }
        if (SV > -1) pV = {
          changes: XV,
          selection: tV.i.cursor(XV.from + XV.insert.length, -1)
        };
        else if (XV.from >= IV.from && XV.to <= IV.to && XV.to - XV.from >= (IV.to - IV.from) / 3 && (!PV || PV.main.empty && PV.main.from == XV.from + XV.insert.length) && VV.inputState.composing < 0) {
          let PV = IV.from < XV.from ? fV.sliceDoc(IV.from, XV.from) : "",
            tV = IV.to > XV.to ? fV.sliceDoc(XV.to, IV.to) : "";
          pV = fV.replaceSelection(VV.state.toText(PV + XV.insert.sliceString(0, void 0, VV.state.lineBreak) + tV))
        } else {
          let SV = fV.changes(XV),
            gV = PV && PV.main.to <= SV.newLength ? PV.main : void 0;
          if (fV.selection.Lw.length > 1 && (VV.inputState.composing >= 0 || VV.inputState.compositionPendingChange) && XV.to <= IV.to + 10 && XV.to >= IV.to - 10) {
            let jV, ZV = VV.state.sliceDoc(XV.from, XV.to),
              cV = PV && BP(VV, PV.main.head);
            if (cV) {
              let VV = XV.insert.length - (XV.to - XV.from);
              jV = {
                from: cV.from,
                to: cV.to - VV
              }
            } else jV = VV.state.doc.lineAt(IV.head);
            let bV = IV.to - XV.to;
            pV = fV.changeByRange((PV => {
              if (PV.from == IV.from && PV.to == IV.to) return {
                changes: SV,
                range: gV || PV.map(SV)
              };
              let pV = PV.to - bV,
                cV = pV - ZV.length;
              if (VV.state.sliceDoc(cV, pV) != ZV || pV >= jV.from && cV <= jV.to) return {
                range: PV
              };
              let kV = fV.changes({
                  from: cV,
                  to: pV,
                  insert: XV.insert
                }),
                LV = PV.to - IV.to;
              return {
                changes: kV,
                range: gV ? tV.i.range(Math.max(0, gV.anchor + LV), Math.max(0, gV.head + LV)) : PV.map(kV)
              }
            }))
          } else pV = {
            changes: SV,
            selection: gV && fV.selection.replaceRange(gV)
          }
        }
        let gV = "input.type";
        (VV.composing || VV.inputState.compositionPendingChange && VV.inputState.compositionEndedAt > Date.now() - 50) && (VV.inputState.compositionPendingChange = !1, gV += ".compose", VV.inputState.compositionFirstChange && (gV += ".start", VV.inputState.compositionFirstChange = !1));
        return fV.update(pV, {
          userEvent: gV,
          scrollIntoView: !0
        })
      }(VV, XV, PV));
      return VV.state.facet(uX).some((PV => PV(VV, XV.from, XV.to, SV, gV))) || VV.dispatch(gV()), !0
    }

    function It(VV, XV, PV, tV) {
      let pV = Math.min(VV.length, XV.length),
        fV = 0;
      for (; fV < pV && VV.charCodeAt(fV) == XV.charCodeAt(fV);) fV++;
      if (fV == pV && VV.length == XV.length) return null;
      let IV = VV.length,
        SV = XV.length;
      for (; IV > 0 && SV > 0 && VV.charCodeAt(IV - 1) == XV.charCodeAt(SV - 1);) IV--, SV--;
      if ("end" == tV) {
        PV -= IV + Math.max(0, fV - Math.min(IV, SV)) - fV
      }
      if (IV < fV && VV.length < XV.length) {
        fV -= PV <= fV && PV >= IV ? fV - PV : 0, SV = fV + (SV - IV), IV = fV
      } else if (SV < fV) {
        fV -= PV <= fV && PV >= SV ? fV - PV : 0, IV = fV + (IV - SV), SV = fV
      }
      return {
        from: fV,
        toA: IV,
        toB: SV
      }
    }

    function St(VV, XV) {
      return XV.head == VV.main.head && XV.anchor == VV.main.anchor
    }
    class gt {
      setSelectionOrigin(VV) {
        this.lastSelectionOrigin = VV, this.lastSelectionTime = Date.now()
      }
      constructor(VV) {
        this.view = VV, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = VV.hasFocus, lV.safari && VV.contentDOM.addEventListener("input", (() => null)), lV.gecko && function(VV) {
          zt.has(VV) || (zt.add(VV), VV.addEventListener("copy", (() => {})), VV.addEventListener("cut", (() => {})))
        }(VV.contentDOM.ownerDocument)
      }
      handleEvent(VV) {
        (function(VV, XV) {
          if (!XV.bubbles) return !0;
          if (XV.defaultPrevented) return !1;
          for (let PV, tV = XV.target; tV != VV.contentDOM; tV = tV.parentNode)
            if (!tV || 11 == tV.nodeType || (PV = bP.get(tV)) && PV.isWidget() && !PV.isHidden && PV.widget.ignoreEvent(XV)) return !1;
          return !0
        })(this.view, VV) && !this.ignoreDuringComposition(VV) && ("keydown" == VV.type && this.keydown(VV) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(VV.type, VV))) : this.runHandlers(VV.type, VV)))
      }
      runHandlers(VV, XV) {
        let PV = this.handlers[VV];
        if (PV) {
          for (let VV of PV.observers) VV(this.view, XV);
          for (let VV of PV.handlers) {
            if (XV.defaultPrevented) break;
            if (VV(this.view, XV)) {
              XV.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(VV) {
        let XV = Zt(VV),
          PV = this.handlers,
          tV = this.view.contentDOM;
        for (let pV in XV)
          if ("scroll" != pV) {
            let VV = !XV[pV].handlers.length,
              fV = PV[pV];
            fV && VV != !fV.handlers.length && (tV.removeEventListener(pV, this.handleEvent), fV = null), fV || tV.addEventListener(pV, this.handleEvent, {
              passive: VV
            })
          } for (let pV in PV) "scroll" == pV || XV[pV] || tV.removeEventListener(pV, this.handleEvent);
        this.handlers = XV
      }
      keydown(VV) {
        if (this.lastKeyCode = VV.keyCode, this.lastKeyTime = Date.now(), 9 == VV.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != VV.keyCode && kt.indexOf(VV.keyCode) < 0 && (this.tabFocusMode = -1), lV.android && lV.chrome && !VV.synthetic && (13 == VV.keyCode || 8 == VV.keyCode)) return this.view.observer.delayAndroidKey(VV.key, VV.keyCode), !0;
        let XV;
        return !lV.ios || VV.synthetic || VV.altKey || VV.metaKey || VV.shiftKey || !((XV = ct.find((XV => XV.keyCode == VV.keyCode))) && !VV.ctrlKey || bt.indexOf(VV.key) > -1 && VV.ctrlKey) ? (229 != VV.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = XV || VV, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(VV) {
        let XV = this.pendingIOSKey;
        return !!XV && (!("Enter" == XV.key && VV && VV.from < VV.to && /^\S+$/.test(VV.insert.toString())) && (this.pendingIOSKey = void 0, pX(this.view.contentDOM, XV.key, XV.keyCode, XV instanceof KeyboardEvent ? XV : void 0)))
      }
      ignoreDuringComposition(VV) {
        return !(!/^key/.test(VV.type) || VV.synthetic) && (this.composing > 0 || !!(lV.safari && !lV.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(VV) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = VV
      }
      update(VV) {
        this.view.observer.update(VV), this.mouseSelection && this.mouseSelection.update(VV), this.draggedContent && VV.docChanged && (this.draggedContent = this.draggedContent.map(VV.changes)), VV.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function jt(VV, XV) {
      return (PV, tV) => {
        try {
          return XV.call(VV, tV, PV)
        } catch (pV) {
          NX(PV.state, pV)
        }
      }
    }

    function Zt(VV) {
      let XV = Object.create(null);

      function PV(VV) {
        return XV[VV] || (XV[VV] = {
          observers: [],
          handlers: []
        })
      }
      for (let tV of VV) {
        let VV = tV.spec,
          XV = VV && VV.plugin.domEventHandlers,
          pV = VV && VV.plugin.domEventObservers;
        if (XV)
          for (let fV in XV) {
            let VV = XV[fV];
            VV && PV(fV).handlers.push(jt(tV.value, VV))
          }
        if (pV)
          for (let fV in pV) {
            let VV = pV[fV];
            VV && PV(fV).observers.push(jt(tV.value, VV))
          }
      }
      for (let tV in wt) PV(tV).handlers.push(wt[tV]);
      for (let tV in nt) PV(tV).observers.push(nt[tV]);
      return XV
    }
    const ct = [{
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
      bt = "dthko",
      kt = [16, 17, 18, 20, 91, 92, 224, 225];

    function Lt(VV) {
      return .7 * Math.max(0, VV) + 8
    }
    class Tt {
      constructor(VV, XV, PV, pV) {
        this.view = VV, this.startEvent = XV, this.style = PV, this.mustSelect = pV, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = XV, this.scrollParents = HV(VV.contentDOM), this.atoms = VV.state.facet(tP).map((XV => XV(VV)));
        let fV = VV.contentDOM.ownerDocument;
        fV.addEventListener("mousemove", this.move = this.move.bind(this)), fV.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = XV.shiftKey, this.multiple = VV.state.facet(tV.m.allowMultipleSelections) && function(VV, XV) {
          let PV = VV.state.facet(WX);
          return PV.length ? PV[0](XV) : lV.mac ? XV.metaKey : XV.ctrlKey
        }(VV, XV), this.dragging = !(! function(VV, XV) {
          let {
            main: PV
          } = VV.state.selection;
          if (PV.empty) return !1;
          let tV = QV(VV.root);
          if (!tV || 0 == tV.rangeCount) return !0;
          let pV = tV.getRangeAt(0).getClientRects();
          for (let fV = 0; fV < pV.length; fV++) {
            let VV = pV[fV];
            if (VV.left <= XV.clientX && VV.right >= XV.clientX && VV.top <= XV.clientY && VV.bottom >= XV.clientY) return !0
          }
          return !1
        }(VV, XV) || 1 != Ft(XV)) && null
      }
      start(VV) {
        !1 === this.dragging && this.select(VV)
      }
      move(VV) {
        if (0 == VV.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (XV = this.startEvent, PV = VV, Math.max(Math.abs(XV.clientX - PV.clientX), Math.abs(XV.clientY - PV.clientY)) < 10)) return;
        var XV, PV;
        this.select(this.lastEvent = VV);
        let tV = 0,
          pV = 0,
          fV = 0,
          IV = 0,
          SV = this.view.win.innerWidth,
          gV = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: fV,
          right: SV
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: IV,
          bottom: gV
        } = this.scrollParents.y.getBoundingClientRect());
        let jV = SP(this.view);
        VV.clientX - jV.left <= fV + 6 ? tV = -Lt(fV - VV.clientX) : VV.clientX + jV.right >= SV - 6 && (tV = Lt(VV.clientX - SV)), VV.clientY - jV.top <= IV + 6 ? pV = -Lt(IV - VV.clientY) : VV.clientY + jV.bottom >= gV - 6 && (pV = Lt(VV.clientY - gV)), this.setScrollSpeed(tV, pV)
      }
      up(VV) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || VV.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let VV = this.view.contentDOM.ownerDocument;
        VV.removeEventListener("mousemove", this.move), VV.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(VV, XV) {
        this.scrollSpeed = {
          x: VV,
          y: XV
        }, VV || XV ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: VV,
          y: XV
        } = this.scrollSpeed;
        VV && this.scrollParents.x && (this.scrollParents.x.scrollLeft += VV, VV = 0), XV && this.scrollParents.y && (this.scrollParents.y.scrollTop += XV, XV = 0), (VV || XV) && this.view.win.scrollBy(VV, XV), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(VV) {
        let {
          view: XV
        } = this, PV = NP(this.atoms, this.style.get(VV, this.extend, this.multiple));
        !this.mustSelect && PV.eq(XV.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: PV,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(VV) {
        VV.transactions.some((VV => VV.isUserEvent("input.type"))) ? this.destroy() : this.style.update(VV) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const wt = Object.create(null),
      nt = Object.create(null),
      et = lV.ie && lV.ie_version < 15 || lV.ios && lV.webkit_version < 604;

    function st(VV, XV, PV) {
      for (let tV of VV.facet(XV)) PV = tV(PV, VV);
      return PV
    }

    function Yt(VV, XV) {
      XV = st(VV.state, DX, XV);
      let PV, {
          state: pV
        } = VV,
        fV = 1,
        IV = pV.toText(XV),
        SV = IV.lines == pV.selection.Lw.length;
      if (null != rt && pV.selection.Lw.every((VV => VV.empty)) && rt == IV.toString()) {
        let VV = -1;
        PV = pV.changeByRange((PV => {
          let gV = pV.doc.lineAt(PV.from);
          if (gV.from == VV) return {
            range: PV
          };
          VV = gV.from;
          let jV = pV.toText((SV ? IV.line(fV++).text : XV) + pV.lineBreak);
          return {
            changes: {
              from: gV.from,
              insert: jV
            },
            range: tV.i.cursor(PV.from + jV.length)
          }
        }))
      } else PV = SV ? pV.changeByRange((VV => {
        let XV = IV.line(fV++);
        return {
          changes: {
            from: VV.from,
            to: VV.to,
            insert: XV.text
          },
          range: tV.i.cursor(VV.from + XV.length)
        }
      })) : pV.replaceSelection(IV);
      VV.dispatch(PV, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function Ut(VV, XV, PV, pV) {
      if (1 == pV) return tV.i.cursor(XV, PV);
      if (2 == pV) return function(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          pV = VV.charCategorizer(XV),
          fV = VV.doc.lineAt(XV),
          IV = XV - fV.from;
        if (0 == fV.length) return tV.i.cursor(XV);
        0 == IV ? PV = 1 : IV == fV.length && (PV = -1);
        let SV = IV,
          gV = IV;
        PV < 0 ? SV = (0, tV.cb)(fV.text, IV, !1) : gV = (0, tV.cb)(fV.text, IV);
        let jV = pV(fV.text.slice(SV, gV));
        for (; SV > 0;) {
          let VV = (0, tV.cb)(fV.text, SV, !1);
          if (pV(fV.text.slice(VV, SV)) != jV) break;
          SV = VV
        }
        for (; gV < fV.length;) {
          let VV = (0, tV.cb)(fV.text, gV);
          if (pV(fV.text.slice(gV, VV)) != jV) break;
          gV = VV
        }
        return tV.i.range(SV + fV.from, gV + fV.from)
      }(VV.state, XV, PV);
      {
        let pV = VV.docView.lineAt(XV, PV),
          fV = VV.state.doc.lineAt(pV ? pV.posAtEnd : XV),
          IV = pV ? pV.posAtStart : fV.from,
          SV = pV ? pV.posAtEnd : fV.to;
        return SV < VV.state.doc.length && SV == fV.to && SV++, tV.i.range(IV, SV)
      }
    }
    nt.scroll = VV => {
      VV.inputState.lastScrollTop = VV.scrollDOM.scrollTop, VV.inputState.lastScrollLeft = VV.scrollDOM.scrollLeft
    }, nt.wheel = nt.mousewheel = VV => {
      VV.inputState.lastWheelEvent = Date.now()
    }, wt.keydown = (VV, XV) => (VV.inputState.setSelectionOrigin("select"), 27 == XV.keyCode && 0 != VV.inputState.tabFocusMode && (VV.inputState.tabFocusMode = Date.now() + 2e3), !1), nt.touchstart = (VV, XV) => {
      let PV = VV.inputState,
        tV = XV.targetTouches[0];
      PV.lastTouchTime = Date.now(), tV && (PV.lastTouchX = tV.clientX, PV.lastTouchY = tV.clientY), PV.setSelectionOrigin("select.pointer")
    }, nt.touchmove = VV => {
      VV.inputState.setSelectionOrigin("select.pointer")
    }, wt.mousedown = (VV, XV) => {
      if (VV.observer.flush(), VV.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let PV = null;
      for (let tV of VV.state.facet(aX))
        if (PV = tV(VV, XV), PV) break;
      if (PV || 0 != XV.button || (PV = function(VV, XV) {
          let PV = VV.posAndSideAtCoords({
              x: XV.clientX,
              y: XV.clientY
            }, !1),
            pV = Ft(XV),
            fV = VV.state.selection;
          return {
            update(VV) {
              VV.docChanged && (PV.pos = VV.changes.mapPos(PV.pos), fV = fV.map(VV.changes))
            },
            get(XV, IV, SV) {
              let gV, jV = VV.posAndSideAtCoords({
                  x: XV.clientX,
                  y: XV.clientY
                }, !1),
                ZV = Ut(VV, jV.pos, jV.assoc, pV);
              if (PV.pos != jV.pos && !IV) {
                let XV = Ut(VV, PV.pos, PV.assoc, pV),
                  fV = Math.min(XV.from, ZV.from),
                  IV = Math.max(XV.to, ZV.to);
                ZV = fV < ZV.from ? tV.i.range(fV, IV, ZV.assoc) : tV.i.range(IV, fV, ZV.assoc)
              }
              return IV ? fV.replaceRange(fV.main.extend(ZV.from, ZV.to, ZV.assoc)) : SV && 1 == pV && fV.Lw.length > 1 && (gV = function(VV, XV) {
                for (let PV = 0; PV < VV.Lw.length; PV++) {
                  let {
                    from: pV,
                    to: fV
                  } = VV.Lw[PV];
                  if (pV <= XV && fV >= XV) return tV.i.create(VV.Lw.slice(0, PV).concat(VV.Lw.slice(PV + 1)), VV.mainIndex == PV ? 0 : VV.mainIndex - (VV.mainIndex > PV ? 1 : 0))
                }
                return null
              }(fV, jV.pos)) ? gV : SV ? fV.addRange(ZV) : tV.i.create([ZV])
            }
          }
        }(VV, XV)), PV) {
        let tV = !VV.hasFocus;
        VV.inputState.startMouseSelection(new Tt(VV, XV, PV, tV)), tV && VV.observer.ignore((() => {
          PX(VV.contentDOM);
          let XV = VV.root.activeElement;
          XV && !XV.contains(VV.contentDOM) && XV.blur()
        }));
        let pV = VV.inputState.mouseSelection;
        if (pV) return pV.start(XV), !1 === pV.dragging
      } else VV.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Ct = lV.ie && lV.ie_version <= 11;
    let lt = null,
      Et = 0,
      Ot = 0;

    function Ft(VV) {
      if (!Ct) return VV.detail;
      let XV = lt,
        PV = Ot;
      return lt = VV, Ot = Date.now(), Et = !XV || PV > Date.now() - 400 && Math.abs(XV.clientX - VV.clientX) < 2 && Math.abs(XV.clientY - VV.clientY) < 2 ? (Et + 1) % 3 : 1
    }

    function Kt(VV, XV, PV, tV) {
      if (!(PV = st(VV.state, DX, PV))) return;
      let pV = VV.posAtCoords({
          x: XV.clientX,
          y: XV.clientY
        }, !1),
        {
          draggedContent: fV
        } = VV.inputState,
        IV = tV && fV && function(VV, XV) {
          let PV = VV.state.facet(dX);
          return PV.length ? PV[0](XV) : lV.mac ? !XV.altKey : !XV.ctrlKey
        }(VV, XV) ? {
          from: fV.from,
          to: fV.to
        } : null,
        SV = {
          from: pV,
          insert: PV
        },
        gV = VV.state.changes(IV ? [IV, SV] : SV);
      VV.focus(), VV.dispatch({
        changes: gV,
        selection: {
          anchor: gV.mapPos(pV, -1),
          head: gV.mapPos(pV, 1)
        },
        userEvent: IV ? "move.drop" : "input.drop"
      }), VV.inputState.draggedContent = null
    }
    wt.dragstart = (VV, XV) => {
      let {
        selection: {
          main: PV
        }
      } = VV.state;
      if (XV.target.draggable) {
        let pV = VV.docView.tile.nearest(XV.target);
        if (pV && pV.isWidget()) {
          let VV = pV.posAtStart,
            XV = VV + pV.length;
          (VV >= PV.to || XV <= PV.from) && (PV = tV.i.range(VV, XV))
        }
      }
      let {
        inputState: pV
      } = VV;
      return pV.mouseSelection && (pV.mouseSelection.dragging = !0), pV.draggedContent = PV, XV.dataTransfer && (XV.dataTransfer.setData("Text", st(VV.state, BX, VV.state.sliceDoc(PV.from, PV.to))), XV.dataTransfer.effectAllowed = "copyMove"), !1
    }, wt.dragend = VV => (VV.inputState.draggedContent = null, !1), wt.drop = (VV, XV) => {
      if (!XV.dataTransfer) return !1;
      if (VV.state.readOnly) return !0;
      let PV = XV.dataTransfer.files;
      if (PV && PV.length) {
        let tV = Array(PV.length),
          pV = 0,
          fV = () => {
            ++pV == PV.length && Kt(VV, XV, tV.filter((VV => null != VV)).join(VV.state.lineBreak), !1)
          };
        for (let VV = 0; VV < PV.length; VV++) {
          let XV = new FileReader;
          XV.onerror = fV, XV.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(XV.result) || (tV[VV] = XV.result), fV()
          }, XV.readAsText(PV[VV])
        }
        return !0
      } {
        let PV = XV.dataTransfer.getData("Text");
        if (PV) return Kt(VV, XV, PV, !0), !0
      }
      return !1
    }, wt.paste = (VV, XV) => {
      if (VV.state.readOnly) return !0;
      VV.observer.flush();
      let PV = et ? null : XV.clipboardData;
      return PV ? (Yt(VV, PV.getData("text/plain") || PV.getData("text/uri-list")), !0) : (function(VV) {
        let XV = VV.dom.parentNode;
        if (!XV) return;
        let PV = XV.appendChild(document.createElement("textarea"));
        PV.style.cssText = "position: fixed; left: -10000px; top: 10px", PV.focus(), setTimeout((() => {
          VV.focus(), PV.remove(), Yt(VV, PV.value)
        }), 50)
      }(VV), !1)
    };
    let rt = null;
    wt.copy = wt.cut = (VV, XV) => {
      if (!hV(VV.contentDOM, VV.observer.selectionRange)) return !1;
      let {
        text: PV,
        Lw: tV,
        linewise: pV
      } = function(VV) {
        let XV = [],
          PV = [],
          tV = !1;
        for (let pV of VV.selection.Lw) pV.empty || (XV.push(VV.sliceDoc(pV.from, pV.to)), PV.push(pV));
        if (!XV.length) {
          let pV = -1;
          for (let {
              from: tV
            }
            of VV.selection.Lw) {
            let fV = VV.doc.lineAt(tV);
            fV.number > pV && (XV.push(fV.text), PV.push({
              from: fV.from,
              to: Math.min(VV.doc.length, fV.to + 1)
            })), pV = fV.number
          }
          tV = !0
        }
        return {
          text: st(VV, BX, XV.join(VV.lineBreak)),
          Lw: PV,
          linewise: tV
        }
      }(VV.state);
      if (!PV && !pV) return !1;
      rt = pV ? PV : null, "cut" != XV.type || VV.state.readOnly || VV.dispatch({
        changes: tV,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let fV = et ? null : XV.clipboardData;
      return fV ? (fV.clearData(), fV.setData("text/plain", PV), !0) : (function(VV, XV) {
        let PV = VV.dom.parentNode;
        if (!PV) return;
        let tV = PV.appendChild(document.createElement("textarea"));
        tV.style.cssText = "position: fixed; left: -10000px; top: 10px", tV.value = XV, tV.focus(), tV.selectionEnd = XV.length, tV.selectionStart = 0, setTimeout((() => {
          tV.remove(), VV.focus()
        }), 50)
      }(VV, PV), !1)
    };
    const Wt = tV.b.define();

    function dt(VV, XV) {
      let PV = [];
      for (let tV of VV.facet(vX)) {
        let pV = tV(VV, XV);
        pV && PV.push(pV)
      }
      return PV.length ? VV.update({
        effects: PV,
        annotations: Wt.of(!0)
      }) : null
    }

    function it(VV) {
      setTimeout((() => {
        let XV = VV.hasFocus;
        if (XV != VV.inputState.notifiedFocused) {
          let PV = dt(VV.state, XV);
          PV ? VV.dispatch(PV) : VV.update([])
        }
      }), 10)
    }
    nt.focus = VV => {
      VV.inputState.lastFocusTime = Date.now(), VV.scrollDOM.scrollTop || !VV.inputState.lastScrollTop && !VV.inputState.lastScrollLeft || (VV.scrollDOM.scrollTop = VV.inputState.lastScrollTop, VV.scrollDOM.scrollLeft = VV.inputState.lastScrollLeft), it(VV)
    }, nt.blur = VV => {
      VV.observer.clearSelectionRange(), it(VV)
    }, nt.compositionstart = nt.compositionupdate = VV => {
      VV.observer.editContext || (null == VV.inputState.compositionFirstChange && (VV.inputState.compositionFirstChange = !0), VV.inputState.composing < 0 && (VV.inputState.composing = 0))
    }, nt.compositionend = VV => {
      VV.observer.editContext || (VV.inputState.composing = -1, VV.inputState.compositionEndedAt = Date.now(), VV.inputState.compositionPendingKey = !0, VV.inputState.compositionPendingChange = VV.observer.pendingRecords().length > 0, VV.inputState.compositionFirstChange = null, lV.chrome && lV.android ? VV.observer.flushSoon() : VV.inputState.compositionPendingChange ? Promise.resolve().then((() => VV.observer.flush())) : setTimeout((() => {
        VV.inputState.composing < 0 && VV.docView.hasComposition && VV.update([])
      }), 50))
    }, nt.contextmenu = VV => {
      VV.inputState.lastContextMenu = Date.now()
    }, wt.beforeinput = (VV, XV) => {
      var PV, tV;
      if ("insertText" != XV.inputType && "insertCompositionText" != XV.inputType || (VV.inputState.insertingText = XV.data, VV.inputState.insertingTextAt = Date.now()), "insertReplacementText" == XV.inputType && VV.observer.editContext) {
        let tV = null === (PV = XV.dataTransfer) || void 0 === PV ? void 0 : PV.getData("text/plain"),
          pV = XV.getTargetRanges();
        if (tV && pV.length) {
          let XV = pV[0],
            PV = VV.posAtDOM(XV.startContainer, XV.startOffset),
            fV = VV.posAtDOM(XV.endContainer, XV.endOffset);
          return ft(VV, {
            from: PV,
            to: fV,
            insert: VV.state.toText(tV)
          }, null), !0
        }
      }
      let pV;
      if (lV.chrome && lV.android && (pV = ct.find((VV => VV.inputType == XV.inputType))) && (VV.observer.delayAndroidKey(pV.key, pV.keyCode), "Backspace" == pV.key || "Delete" == pV.key)) {
        let XV = (null === (tV = window.visualViewport) || void 0 === tV ? void 0 : tV.height) || 0;
        setTimeout((() => {
          var PV;
          ((null === (PV = window.visualViewport) || void 0 === PV ? void 0 : PV.height) || 0) > XV + 10 && VV.hasFocus && (VV.contentDOM.blur(), VV.focus())
        }), 100)
      }
      return lV.ios && "deleteContentForward" == XV.inputType && VV.observer.flushSoon(), lV.safari && "insertText" == XV.inputType && VV.inputState.composing >= 0 && setTimeout((() => nt.compositionend(VV, XV)), 20), !1
    };
    const zt = new Set;
    const ut = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let vt = !1;

    function Dt() {
      vt = !1
    }
    class Bt {
      constructor(VV) {
        this.lineWrapping = VV, this.doc = tV.Q.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(VV, XV) {
        let PV = this.doc.lineAt(XV).number - this.doc.lineAt(VV).number + 1;
        return this.lineWrapping && (PV += Math.max(0, Math.ceil((XV - VV - PV * this.lineLength * .5) / this.lineLength))), this.lineHeight * PV
      }
      heightForLine(VV) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((VV - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(VV) {
        return this.doc = VV, this
      }
      mustRefreshForWrapping(VV) {
        return ut.indexOf(VV) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(VV) {
        let XV = !1;
        for (let PV = 0; PV < VV.length; PV++) {
          let tV = VV[PV];
          tV < 0 ? PV++ : this.heightSamples[Math.floor(10 * tV)] || (XV = !0, this.heightSamples[Math.floor(10 * tV)] = !0)
        }
        return XV
      }
      refresh(VV, XV, PV, tV, pV, fV) {
        let IV = ut.indexOf(VV) > -1,
          SV = Math.abs(XV - this.lineHeight) > .3 || this.lineWrapping != IV || Math.abs(PV - this.charWidth) > .1;
        if (this.lineWrapping = IV, this.lineHeight = XV, this.charWidth = PV, this.textHeight = tV, this.lineLength = pV, SV) {
          this.heightSamples = {};
          for (let VV = 0; VV < fV.length; VV++) {
            let XV = fV[VV];
            XV < 0 ? VV++ : this.heightSamples[Math.floor(10 * XV)] = !0
          }
        }
        return SV
      }
    }
    class Qt {
      constructor(VV, XV) {
        this.from = VV, this.heights = XV, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class ot {
      constructor(VV, XV, PV, tV, pV) {
        this.from = VV, this.length = XV, this.top = PV, this.height = tV, this._content = pV
      }
      get type() {
        return "number" == typeof this._content ? dV.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof uV ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(VV) {
        let XV = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(VV._content) ? VV._content : [VV]);
        return new ot(this.from, this.length + VV.length, this.top, this.height + VV.height, XV)
      }
    }
    var ht = function(VV) {
      return VV[VV.ByPos = 0] = "ByPos", VV[VV.ByHeight = 1] = "ByHeight", VV[VV.ByPosNoHeight = 2] = "ByPosNoHeight", VV
    }(ht || (ht = {}));
    const qt = .001;
    class Gt {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = VV, this.height = XV, this.flags = PV
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(VV) {
        this.flags = (VV ? 2 : 0) | -3 & this.flags
      }
      setHeight(VV) {
        this.height != VV && (Math.abs(this.height - VV) > qt && (vt = !0), this.height = VV)
      }
      replace(VV, XV, PV) {
        return Gt.of(PV)
      }
      decomposeLeft(VV, XV) {
        XV.push(this)
      }
      decomposeRight(VV, XV) {
        XV.push(this)
      }
      applyChanges(VV, XV, PV, tV) {
        let pV = this,
          fV = PV.doc;
        for (let IV = tV.length - 1; IV >= 0; IV--) {
          let {
            fromA: SV,
            toA: gV,
            fromB: jV,
            toB: ZV
          } = tV[IV], cV = pV.lineAt(SV, ht.ByPosNoHeight, PV.setDoc(XV), 0, 0), bV = cV.to >= gV ? cV : pV.lineAt(gV, ht.ByPosNoHeight, PV, 0, 0);
          for (ZV += bV.to - gV, gV = bV.to; IV > 0 && cV.from <= tV[IV - 1].toA;) SV = tV[IV - 1].fromA, jV = tV[IV - 1].fromB, IV--, SV < cV.from && (cV = pV.lineAt(SV, ht.ByPosNoHeight, PV, 0, 0));
          jV += cV.from - SV, SV = cV.from;
          let kV = Ht.build(PV.setDoc(fV), VV, jV, ZV);
          pV = Jt(pV, pV.replace(SV, gV, kV))
        }
        return pV.updateHeight(PV, 0)
      }
      static empty() {
        return new Mt(0, 0, 0)
      }
      static of (VV) {
        if (1 == VV.length) return VV[0];
        let XV = 0,
          PV = VV.length,
          tV = 0,
          pV = 0;
        for (;;)
          if (XV == PV)
            if (tV > 2 * pV) {
              let pV = VV[XV - 1];
              pV.break ? VV.splice(--XV, 1, pV.left, null, pV.right) : VV.splice(--XV, 1, pV.left, pV.right), PV += 1 + pV.break, tV -= pV.size
            } else {
              if (!(pV > 2 * tV)) break;
              {
                let XV = VV[PV];
                XV.break ? VV.splice(PV, 1, XV.left, null, XV.right) : VV.splice(PV, 1, XV.left, XV.right), PV += 2 + XV.break, pV -= XV.size
              }
            }
        else if (tV < pV) {
          let PV = VV[XV++];
          PV && (tV += PV.size)
        } else {
          let XV = VV[--PV];
          XV && (pV += XV.size)
        }
        let fV = 0;
        return null == VV[XV - 1] ? (fV = 1, XV--) : null == VV[XV] && (fV = 1, PV++), new yt(Gt.of(VV.slice(0, XV)), fV, Gt.of(VV.slice(PV)))
      }
    }

    function Jt(VV, XV) {
      return VV == XV ? VV : (VV.constructor != XV.constructor && (vt = !0), XV)
    }
    Gt.prototype.size = 1;
    const Nt = aV.replace({});
    class Rt extends Gt {
      constructor(VV, XV, PV) {
        super(VV, XV), this.deco = PV, this.spaceAbove = 0
      }
      mainBlock(VV, XV) {
        return new ot(XV, this.length, VV + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(VV, XV, PV, tV) {
        return this.spaceAbove && VV < PV + this.spaceAbove ? new ot(tV, 0, PV, this.spaceAbove, Nt) : this.mainBlock(PV, tV)
      }
      lineAt(VV, XV, PV, tV, pV) {
        let fV = this.mainBlock(tV, pV);
        return this.spaceAbove ? this.blockAt(0, PV, tV, pV).join(fV) : fV
      }
      forEachLine(VV, XV, PV, tV, pV, fV) {
        VV <= pV + this.length && XV >= pV && fV(this.lineAt(0, ht.ByPos, PV, tV, pV))
      }
      setMeasuredHeight(VV) {
        let XV = VV.heights[VV.index++];
        XV < 0 ? (this.spaceAbove = -XV, XV = VV.heights[VV.index++]) : this.spaceAbove = 0, this.setHeight(XV)
      }
      updateHeight(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 3 ? arguments[3] : void 0;
        return PV && PV.from <= XV && PV.more && this.setMeasuredHeight(PV), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class Mt extends Rt {
      constructor(VV, XV, PV) {
        super(VV, XV, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = PV
      }
      mainBlock(VV, XV) {
        return new ot(XV, this.length, VV + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(VV, XV, PV) {
        let tV = PV[0];
        return 1 == PV.length && (tV instanceof Mt || tV instanceof At && 4 & tV.flags) && Math.abs(this.length - tV.length) < 10 ? (tV instanceof At ? tV = new Mt(tV.length, this.height, this.spaceAbove) : tV.height = this.height, this.outdated || (tV.outdated = !1), tV) : Gt.of(PV)
      }
      updateHeight(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = arguments.length > 3 ? arguments[3] : void 0;
        return tV && tV.from <= XV && tV.more ? this.setMeasuredHeight(tV) : (PV || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, VV.heightForLine(this.length - this.collapsed)) + this.breaks * VV.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class At extends Gt {
      constructor(VV) {
        super(VV, 0)
      }
      heightMetrics(VV, XV) {
        let PV, tV = VV.doc.lineAt(XV).number,
          pV = VV.doc.lineAt(XV + this.length).number,
          fV = pV - tV + 1,
          IV = 0;
        if (VV.lineWrapping) {
          let XV = Math.min(this.height, VV.lineHeight * fV);
          PV = XV / fV, this.length > fV + 1 && (IV = (this.height - XV) / (this.length - fV - 1))
        } else PV = this.height / fV;
        return {
          firstLine: tV,
          lastLine: pV,
          perLine: PV,
          perChar: IV
        }
      }
      blockAt(VV, XV, PV, tV) {
        let {
          firstLine: pV,
          lastLine: fV,
          perLine: IV,
          perChar: SV
        } = this.heightMetrics(XV, tV);
        if (XV.lineWrapping) {
          let pV = tV + (VV < XV.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (VV - PV) / this.height)) * this.length)),
            fV = XV.doc.lineAt(pV),
            gV = IV + fV.length * SV,
            jV = Math.max(PV, VV - gV / 2);
          return new ot(fV.from, fV.length, jV, gV, 0)
        } {
          let tV = Math.max(0, Math.min(fV - pV, Math.floor((VV - PV) / IV))),
            {
              from: SV,
              length: gV
            } = XV.doc.line(pV + tV);
          return new ot(SV, gV, PV + IV * tV, IV, 0)
        }
      }
      lineAt(VV, XV, PV, tV, pV) {
        if (XV == ht.ByHeight) return this.blockAt(VV, PV, tV, pV);
        if (XV == ht.ByPosNoHeight) {
          let {
            from: XV,
            to: tV
          } = PV.doc.lineAt(VV);
          return new ot(XV, tV - XV, 0, 0, 0)
        }
        let {
          firstLine: fV,
          perLine: IV,
          perChar: SV
        } = this.heightMetrics(PV, pV), gV = PV.doc.lineAt(VV), jV = IV + gV.length * SV, ZV = gV.number - fV, cV = tV + IV * ZV + SV * (gV.from - pV - ZV);
        return new ot(gV.from, gV.length, Math.max(tV, Math.min(cV, tV + this.height - jV)), jV, 0)
      }
      forEachLine(VV, XV, PV, tV, pV, fV) {
        VV = Math.max(VV, pV), XV = Math.min(XV, pV + this.length);
        let {
          firstLine: IV,
          perLine: SV,
          perChar: gV
        } = this.heightMetrics(PV, pV);
        for (let jV = VV, ZV = tV; jV <= XV;) {
          let XV = PV.doc.lineAt(jV);
          if (jV == VV) {
            let PV = XV.number - IV;
            ZV += SV * PV + gV * (VV - pV - PV)
          }
          let tV = SV + gV * XV.length;
          fV(new ot(XV.from, XV.length, ZV, tV, 0)), ZV += tV, jV = XV.to + 1
        }
      }
      replace(VV, XV, PV) {
        let tV = this.length - XV;
        if (tV > 0) {
          let VV = PV[PV.length - 1];
          VV instanceof At ? PV[PV.length - 1] = new At(VV.length + tV) : PV.push(null, new At(tV - 1))
        }
        if (VV > 0) {
          let XV = PV[0];
          XV instanceof At ? PV[0] = new At(VV + XV.length) : PV.unshift(new At(VV - 1), null)
        }
        return Gt.of(PV)
      }
      decomposeLeft(VV, XV) {
        XV.push(new At(VV - 1), null)
      }
      decomposeRight(VV, XV) {
        XV.push(null, new At(this.length - VV - 1))
      }
      updateHeight(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = arguments.length > 3 ? arguments[3] : void 0,
          pV = XV + this.length;
        if (tV && tV.from <= XV + this.length && tV.more) {
          let PV = [],
            fV = Math.max(XV, tV.from),
            IV = -1;
          for (tV.from > XV && PV.push(new At(tV.from - XV - 1).updateHeight(VV, XV)); fV <= pV && tV.more;) {
            let XV = VV.doc.lineAt(fV).length;
            PV.length && PV.push(null);
            let pV = tV.heights[tV.index++],
              SV = 0;
            pV < 0 && (SV = -pV, pV = tV.heights[tV.index++]), -1 == IV ? IV = pV : Math.abs(pV - IV) >= qt && (IV = -2);
            let gV = new Mt(XV, pV, SV);
            gV.outdated = !1, PV.push(gV), fV += XV + 1
          }
          fV <= pV && PV.push(null, new At(pV - fV).updateHeight(VV, fV));
          let SV = Gt.of(PV);
          return (IV < 0 || Math.abs(SV.height - this.height) >= qt || Math.abs(IV - this.heightMetrics(VV, XV).perLine) >= qt) && (vt = !0), Jt(this, SV)
        }
        return (PV || this.outdated) && (this.setHeight(VV.heightForGap(XV, XV + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class yt extends Gt {
      constructor(VV, XV, PV) {
        super(VV.length + XV + PV.length, VV.height + PV.height, XV | (VV.outdated || PV.outdated ? 2 : 0)), this.left = VV, this.right = PV, this.size = VV.size + PV.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(VV, XV, PV, tV) {
        let pV = PV + this.left.height;
        return VV < pV ? this.left.blockAt(VV, XV, PV, tV) : this.right.blockAt(VV, XV, pV, tV + this.left.length + this.break)
      }
      lineAt(VV, XV, PV, tV, pV) {
        let fV = tV + this.left.height,
          IV = pV + this.left.length + this.break,
          SV = XV == ht.ByHeight ? VV < fV : VV < IV,
          gV = SV ? this.left.lineAt(VV, XV, PV, tV, pV) : this.right.lineAt(VV, XV, PV, fV, IV);
        if (this.break || (SV ? gV.to < IV : gV.from > IV)) return gV;
        let jV = XV == ht.ByPosNoHeight ? ht.ByPosNoHeight : ht.ByPos;
        return SV ? gV.join(this.right.lineAt(IV, jV, PV, fV, IV)) : this.left.lineAt(IV, jV, PV, tV, pV).join(gV)
      }
      forEachLine(VV, XV, PV, tV, pV, fV) {
        let IV = tV + this.left.height,
          SV = pV + this.left.length + this.break;
        if (this.break) VV < SV && this.left.forEachLine(VV, XV, PV, tV, pV, fV), XV >= SV && this.right.forEachLine(VV, XV, PV, IV, SV, fV);
        else {
          let gV = this.lineAt(SV, ht.ByPos, PV, tV, pV);
          VV < gV.from && this.left.forEachLine(VV, gV.from - 1, PV, tV, pV, fV), gV.to >= VV && gV.from <= XV && fV(gV), XV > gV.to && this.right.forEachLine(gV.to + 1, XV, PV, IV, SV, fV)
        }
      }
      replace(VV, XV, PV) {
        let tV = this.left.length + this.break;
        if (XV < tV) return this.balanced(this.left.replace(VV, XV, PV), this.right);
        if (VV > this.left.length) return this.balanced(this.left, this.right.replace(VV - tV, XV - tV, PV));
        let pV = [];
        VV > 0 && this.decomposeLeft(VV, pV);
        let fV = pV.length;
        for (let IV of PV) pV.push(IV);
        if (VV > 0 && xt(pV, fV - 1), XV < this.length) {
          let VV = pV.length;
          this.decomposeRight(XV, pV), xt(pV, VV)
        }
        return Gt.of(pV)
      }
      decomposeLeft(VV, XV) {
        let PV = this.left.length;
        if (VV <= PV) return this.left.decomposeLeft(VV, XV);
        XV.push(this.left), this.break && (PV++, VV >= PV && XV.push(null)), VV > PV && this.right.decomposeLeft(VV - PV, XV)
      }
      decomposeRight(VV, XV) {
        let PV = this.left.length,
          tV = PV + this.break;
        if (VV >= tV) return this.right.decomposeRight(VV - tV, XV);
        VV < PV && this.left.decomposeRight(VV, XV), this.break && VV < tV && XV.push(null), XV.push(this.right)
      }
      balanced(VV, XV) {
        return VV.size > 2 * XV.size || XV.size > 2 * VV.size ? Gt.of(this.break ? [VV, null, XV] : [VV, XV]) : (this.left = Jt(this.left, VV), this.right = Jt(this.right, XV), this.setHeight(VV.height + XV.height), this.outdated = VV.outdated || XV.outdated, this.size = VV.size + XV.size, this.length = VV.length + this.break+XV.length, this)
      }
      updateHeight(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: pV,
            right: fV
          } = this,
          IV = XV + pV.length + this.break,
          SV = null;
        return tV && tV.from <= XV + pV.length && tV.more ? SV = pV = pV.updateHeight(VV, XV, PV, tV) : pV.updateHeight(VV, XV, PV), tV && tV.from <= IV + fV.length && tV.more ? SV = fV = fV.updateHeight(VV, IV, PV, tV) : fV.updateHeight(VV, IV, PV), SV ? this.balanced(pV, fV) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function xt(VV, XV) {
      let PV, tV;
      null == VV[XV] && (PV = VV[XV - 1]) instanceof At && (tV = VV[XV + 1]) instanceof At && VV.splice(XV - 1, 3, new At(PV.length + 1 + tV.length))
    }
    class Ht {
      constructor(VV, XV) {
        this.pos = VV, this.oracle = XV, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = VV
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(VV, XV) {
        if (this.lineStart > -1) {
          let VV = Math.min(XV, this.lineEnd),
            PV = this.nodes[this.nodes.length - 1];
          PV instanceof Mt ? PV.length += VV - this.pos : (VV > this.pos || !this.isCovered) && this.nodes.push(new Mt(VV - this.pos, -1, 0)), this.writtenTo = VV, XV > VV && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = XV
      }
      point(VV, XV, PV) {
        if (VV < XV || PV.heightRelevant) {
          let tV = PV.widget ? PV.widget.estimatedHeight : 0,
            pV = PV.widget ? PV.widget.lineBreaks : 0;
          tV < 0 && (tV = this.oracle.lineHeight);
          let fV = XV - VV;
          PV.block ? this.etV(new Rt(fV, tV, PV)) : (fV || pV || tV >= 5) && this.addLineDeco(tV, pV, fV)
        } else XV > VV && this.span(VV, XV);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: VV,
          to: XV
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = VV, this.lineEnd = XV, this.writtenTo < VV && ((this.writtenTo < VV - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, VV - 1)), this.nodes.push(null)), this.pos > VV && this.nodes.push(new Mt(this.pos - VV, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(VV, XV) {
        let PV = new At(XV - VV);
        return this.oracle.doc.lineAt(VV).to == XV && (PV.flags |= 4), PV
      }
      ensureLine() {
        this.enterLine();
        let VV = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (VV instanceof Mt) return VV;
        let XV = new Mt(0, -1, 0);
        return this.nodes.push(XV), XV
      }
      etV(VV) {
        this.enterLine();
        let XV = VV.deco;
        XV && XV.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(VV), this.writtenTo = this.pos = this.pos + VV.length, XV && XV.endSide > 0 && (this.covering = VV)
      }
      addLineDeco(VV, XV, PV) {
        let tV = this.ensureLine();
        tV.length += PV, tV.collapsed += PV, tV.widgetHeight = Math.max(tV.widgetHeight, VV), tV.breaks += XV, this.writtenTo = this.pos = this.pos + PV
      }
      finish(VV) {
        let XV = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || XV instanceof Mt || this.isCovered ? (this.writtenTo < this.pos || null == XV) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new Mt(0, -1, 0));
        let PV = VV;
        for (let tV of this.nodes) tV instanceof Mt && tV.updateHeight(this.oracle, PV), PV += tV ? tV.length : 1;
        return this.nodes
      }
      static build(VV, XV, PV, pV) {
        let fV = new Ht(PV, VV);
        return tV.C.spans(XV, PV, pV, fV, 0), fV.finish(PV)
      }
    }
    class mt {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(VV, XV, PV, tV) {
        (VV < XV || PV && PV.heightRelevant || tV && tV.heightRelevant) && DV(VV, XV, this.changes, 5)
      }
    }

    function Vp(VV, XV) {
      let PV = VV.getBoundingClientRect(),
        tV = VV.ownerDocument,
        pV = tV.defaultView || window,
        fV = Math.max(0, PV.left),
        IV = Math.min(pV.innerWidth, PV.right),
        SV = Math.max(0, PV.top),
        gV = Math.min(pV.innerHeight, PV.bottom);
      for (let jV = VV.parentNode; jV && jV != tV.body;)
        if (1 == jV.nodeType) {
          let XV = jV,
            PV = window.getComputedStyle(XV);
          if ((XV.scrollHeight > XV.clientHeight || XV.scrollWidth > XV.clientWidth) && "visible" != PV.overflow) {
            let PV = XV.getBoundingClientRect();
            fV = Math.max(fV, PV.left), IV = Math.min(IV, PV.right), SV = Math.max(SV, PV.top), gV = Math.min(jV == VV.parentNode ? pV.innerHeight : gV, PV.bottom)
          }
          jV = "absolute" == PV.position || "fixed" == PV.position ? XV.offsetParent : XV.parentNode
        } else {
          if (11 != jV.nodeType) break;
          jV = jV.host
        } return {
        left: fV - PV.left,
        right: Math.max(fV, IV) - PV.left,
        top: SV - (PV.top + XV),
        bottom: Math.max(SV, gV) - (PV.top + XV)
      }
    }

    function Xp(VV, XV) {
      let PV = VV.getBoundingClientRect();
      return {
        left: 0,
        right: PV.right - PV.left,
        top: XV,
        bottom: PV.bottom - (PV.top + XV)
      }
    }
    class Pp {
      constructor(VV, XV, PV, tV) {
        this.from = VV, this.to = XV, this.size = PV, this.displaySize = tV
      }
      static same(VV, XV) {
        if (VV.length != XV.length) return !1;
        for (let PV = 0; PV < VV.length; PV++) {
          let tV = VV[PV],
            pV = XV[PV];
          if (tV.from != pV.from || tV.to != pV.to || tV.size != pV.size) return !1
        }
        return !0
      }
      draw(VV, XV) {
        return aV.replace({
          widget: new tp(this.displaySize * (XV ? VV.scaleY : VV.scaleX), XV)
        }).range(this.from, this.to)
      }
    }
    class tp extends WV {
      constructor(VV, XV) {
        super(), this.size = VV, this.vertical = XV
      }
      eq(VV) {
        return VV.size == this.size && VV.vertical == this.vertical
      }
      toDOM() {
        let VV = document.createElement("div");
        return this.vertical ? VV.style.height = this.size + "px" : (VV.style.width = this.size + "px", VV.style.height = "2px", VV.style.display = "inline-block"), VV
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class pp {
      constructor(VV, XV) {
        this.view = VV, this.state = XV, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = gp, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = jX.LTR, this.HXV = [], this.mustEnforceCursorAssoc = !1;
        let PV = XV.facet(mX).some((VV => "function" != typeof VV && "cm-lineWrapping" == VV.class));
        this.heightOracle = new Bt(PV), this.stateDeco = jp(XV), this.heightMap = Gt.empty().applyChanges(this.stateDeco, tV.Q.empty, this.heightOracle.setDoc(XV.doc), [new jP(0, 0, 0, XV.doc.length)]);
        for (let tV = 0; tV < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); tV++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = aV.set(this.lineGaps.map((VV => VV.draw(this, !1)))), this.scrollParent = VV.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let VV = [this.viewport],
          {
            main: XV
          } = this.state.selection;
        for (let PV = 0; PV <= 1; PV++) {
          let tV = PV ? XV.head : XV.anchor;
          if (!VV.some((VV => {
              let {
                from: XV,
                to: PV
              } = VV;
              return tV >= XV && tV <= PV
            }))) {
            let {
              from: XV,
              to: PV
            } = this.lineBlockAt(tV);
            VV.push(new fp(XV, PV))
          }
        }
        return this.viewports = VV.sort(((VV, XV) => VV.from - XV.from)), this.updateScaler()
      }
      updateScaler() {
        let VV = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? gp : new Zp(this.heightOracle, this.heightMap, this.viewports), VV.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (VV => {
          this.viewportLines.push(cp(VV, this.scaler))
        }))
      }
      update(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = VV.state;
        let PV = this.stateDeco;
        this.stateDeco = jp(this.state);
        let pV = VV.changedRanges,
          fV = jP.extendWithRanges(pV, function(VV, XV, PV) {
            let pV = new mt;
            return tV.C.compare(VV, XV, PV, pV, 0), pV.changes
          }(PV, this.stateDeco, VV ? VV.changes : tV.ChangeSet.empty(this.state.doc.length))),
          IV = this.heightMap.height,
          SV = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Dt(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, VV.startState.doc, this.heightOracle.setDoc(this.state.doc), fV), (this.heightMap.height != IV || vt) && (VV.flags |= 2), SV ? (this.scrollAnchorPos = VV.changes.mapPos(SV.from, -1), this.scrollAnchorHeight = SV.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = IV);
        let gV = fV.length ? this.mapViewport(this.viewport, VV.changes) : this.viewport;
        (XV && (XV.range.head < gV.from || XV.range.head > gV.to) || !this.viewportIsAppropriate(gV)) && (gV = this.getViewport(0, XV));
        let jV = gV.from != this.viewport.from || gV.to != this.viewport.to;
        this.viewport = gV, VV.flags |= this.updateForViewport(), (jV || !VV.changes.empty || 2 & VV.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, VV.changes))), VV.flags |= this.computeVisibleRanges(VV.changes), XV && (this.scrollTarget = XV), !this.mustEnforceCursorAssoc && (VV.selectionSet || VV.focusChanged) && VV.view.lineWrapping && VV.state.selection.main.empty && VV.state.selection.main.assoc && !VV.state.facet(oX) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: VV
        } = this, XV = VV.contentDOM, PV = window.getComputedStyle(XV), pV = this.heightOracle, fV = PV.whiteSpace;
        this.defaultTextDirection = "rtl" == PV.direction ? jX.RTL : jX.LTR;
        let IV = this.heightOracle.mustRefreshForWrapping(fV) || "refresh" === this.mustMeasureContent,
          SV = XV.getBoundingClientRect(),
          gV = IV || this.mustMeasureContent || this.contentDOMHeight != SV.height;
        this.contentDOMHeight = SV.height, this.mustMeasureContent = !1;
        let jV = 0,
          ZV = 0;
        if (SV.width && SV.height) {
          let {
            scaleX: VV,
            scaleY: PV
          } = xV(XV, SV);
          (VV > .005 && Math.abs(this.scaleX - VV) > .005 || PV > .005 && Math.abs(this.scaleY - PV) > .005) && (this.scaleX = VV, this.scaleY = PV, jV |= 16, IV = gV = !0)
        }
        let cV = (parseInt(PV.paddingTop) || 0) * this.scaleY,
          bV = (parseInt(PV.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == cV && this.paddingBottom == bV || (this.paddingTop = cV, this.paddingBottom = bV, jV |= 18), this.editorWidth != VV.scrollDOM.clientWidth && (pV.lineWrapping && (gV = !0), this.editorWidth = VV.scrollDOM.clientWidth, jV |= 16);
        let kV = HV(this.view.contentDOM, !1).y;
        kV != this.scrollParent && (this.scrollParent = kV, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let LV = this.getScrollOffset();
        this.scrollOffset != LV && (this.scrollAnchorHeight = -1, this.scrollOffset = LV), this.scrolledToBottom = fX(this.scrollParent || VV.win);
        let TV = (this.printing ? Xp : Vp)(XV, this.paddingTop),
          wV = TV.top - this.pixelViewport.top,
          nV = TV.bottom - this.pixelViewport.bottom;
        this.pixelViewport = TV;
        let eV = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (eV != this.inView && (this.inView = eV, eV && (gV = !0)), !this.inView && !this.scrollTarget && ! function(VV) {
            let XV = VV.getBoundingClientRect(),
              PV = VV.ownerDocument.defaultView || window;
            return XV.left < PV.innerWidth && XV.right > 0 && XV.top < PV.innerHeight && XV.bottom > 0
          }(VV.dom)) return 0;
        let sV = SV.width;
        if (this.contentDOMWidth == sV && this.editorHeight == VV.scrollDOM.clientHeight || (this.contentDOMWidth = SV.width, this.editorHeight = VV.scrollDOM.clientHeight, jV |= 16), gV) {
          let XV = VV.docView.measureVisibleLineHeights(this.viewport);
          if (pV.mustRefreshForHeights(XV) && (IV = !0), IV || pV.lineWrapping && Math.abs(sV - this.contentDOMWidth) > pV.charWidth) {
            let {
              lineHeight: PV,
              charWidth: tV,
              textHeight: SV
            } = VV.docView.measureTextSize();
            IV = PV > 0 && pV.refresh(fV, PV, tV, SV, Math.max(5, sV / tV), XV), IV && (VV.docView.minWidth = 0, jV |= 16)
          }
          wV > 0 && nV > 0 ? ZV = Math.max(wV, nV) : wV < 0 && nV < 0 && (ZV = Math.min(wV, nV)), Dt();
          for (let PV of this.viewports) {
            let fV = PV.from == this.viewport.from ? XV : VV.docView.measureVisibleLineHeights(PV);
            this.heightMap = (IV ? Gt.empty().applyChanges(this.stateDeco, tV.Q.empty, this.heightOracle, [new jP(0, 0, 0, VV.state.doc.length)]) : this.heightMap).updateHeight(pV, 0, IV, new Qt(PV.from, fV))
          }
          vt && (jV |= 2)
        }
        let YV = !this.viewportIsAppropriate(this.viewport, ZV) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return YV && (2 & jV && (jV |= this.updateScaler()), this.viewport = this.getViewport(ZV, this.scrollTarget), jV |= this.updateForViewport()), (2 & jV || YV) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(IV ? [] : this.lineGaps, VV)), jV |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, VV.docView.enforceCursorAssoc()), jV
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(VV, XV) {
        let PV = .5 - Math.max(-.5, Math.min(.5, VV / 1e3 / 2)),
          tV = this.heightMap,
          pV = this.heightOracle,
          {
            visibleTop: fV,
            visibleBottom: IV
          } = this,
          SV = new fp(tV.lineAt(fV - 1e3 * PV, ht.ByHeight, pV, 0, 0).from, tV.lineAt(IV + 1e3 * (1 - PV), ht.ByHeight, pV, 0, 0).to);
        if (XV) {
          let {
            head: VV
          } = XV.range;
          if (VV < SV.from || VV > SV.to) {
            let PV, fV = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              IV = tV.lineAt(VV, ht.ByPos, pV, 0, 0);
            PV = "center" == XV.y ? (IV.top + IV.bottom) / 2 - fV / 2 : "start" == XV.y || "nearest" == XV.y && VV < SV.from ? IV.top : IV.bottom - fV, SV = new fp(tV.lineAt(PV - 500, ht.ByHeight, pV, 0, 0).from, tV.lineAt(PV + fV + 500, ht.ByHeight, pV, 0, 0).to)
          }
        }
        return SV
      }
      mapViewport(VV, XV) {
        let PV = XV.mapPos(VV.from, -1),
          tV = XV.mapPos(VV.to, 1);
        return new fp(this.heightMap.lineAt(PV, ht.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(tV, ht.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(VV) {
        let {
          from: XV,
          to: PV
        } = VV, tV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: pV
        } = this.heightMap.lineAt(XV, ht.ByPos, this.heightOracle, 0, 0), {
          bottom: fV
        } = this.heightMap.lineAt(PV, ht.ByPos, this.heightOracle, 0, 0), {
          visibleTop: IV,
          visibleBottom: SV
        } = this;
        return (0 == XV || pV <= IV - Math.max(10, Math.min(-tV, 250))) && (PV == this.state.doc.length || fV >= SV + Math.max(10, Math.min(tV, 250))) && pV > IV - 2e3 && fV < SV + 2e3
      }
      mapLineGaps(VV, XV) {
        if (!VV.length || XV.empty) return VV;
        let PV = [];
        for (let tV of VV) XV.touchesRange(tV.from, tV.to) || PV.push(new Pp(XV.mapPos(tV.from), XV.mapPos(tV.to), tV.size, tV.displaySize));
        return PV
      }
      ensureLineGaps(VV, XV) {
        let PV = this.heightOracle.lineWrapping,
          pV = PV ? 1e4 : 2e3,
          fV = pV >> 1,
          IV = pV << 1;
        if (this.defaultTextDirection != jX.LTR && !PV) return [];
        let SV = [],
          gV = (pV, IV, jV, ZV) => {
            if (IV - pV < fV) return;
            let cV = this.state.selection.main,
              bV = [cV.from];
            cV.empty || bV.push(cV.to);
            for (let VV of bV)
              if (VV > pV && VV < IV) return gV(pV, VV - 10, jV, ZV), void gV(VV + 10, IV, jV, ZV);
            let kV = function(VV, XV) {
              for (let PV of VV)
                if (XV(PV)) return PV;
              return
            }(VV, (VV => VV.from >= jV.from && VV.to <= jV.to && Math.abs(VV.from - pV) < fV && Math.abs(VV.to - IV) < fV && !bV.some((XV => VV.from < XV && VV.to > XV))));
            if (!kV) {
              if (IV < jV.to && XV && PV && XV.HXV.some((VV => VV.from <= IV && VV.to >= IV))) {
                let VV = XV.moveToLineBoundary(tV.i.cursor(IV), !1, !0).head;
                VV > pV && (IV = VV)
              }
              let VV = this.gapSize(jV, pV, IV, ZV);
              kV = new Pp(pV, IV, VV, PV || VV < 2e6 ? VV : 2e6)
            }
            SV.push(kV)
          },
          jV = XV => {
            if (XV.length < IV || XV.type != dV.Text) return;
            let fV = function(VV, XV, PV) {
              let pV = [],
                fV = VV,
                IV = 0;
              tV.C.spans(PV, VV, XV, {
                span() {},
                point(VV, XV) {
                  VV > fV && (pV.push({
                    from: fV,
                    to: VV
                  }), IV += VV - fV), fV = XV
                }
              }, 20), fV < XV && (pV.push({
                from: fV,
                to: XV
              }), IV += XV - fV);
              return {
                total: IV,
                Lw: pV
              }
            }(XV.from, XV.to, this.stateDeco);
            if (fV.total < IV) return;
            let SV, jV, ZV = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (PV) {
              let VV, PV, tV = pV / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != ZV) {
                let pV = Sp(fV, ZV),
                  IV = ((this.visibleBottom - this.visibleTop) / 2 + tV) / XV.height;
                VV = pV - IV, PV = pV + IV
              } else VV = (this.visibleTop - XV.top - tV) / XV.height, PV = (this.visibleBottom - XV.top + tV) / XV.height;
              SV = Ip(fV, VV), jV = Ip(fV, PV)
            } else {
              let PV = fV.total * this.heightOracle.charWidth,
                tV = pV * this.heightOracle.charWidth,
                IV = 0;
              if (PV > 2e6)
                for (let pV of VV) pV.from >= XV.from && pV.from < XV.to && pV.size != pV.displaySize && pV.from * this.heightOracle.charWidth + IV < this.pixelViewport.left && (IV = pV.size - pV.displaySize);
              let gV, cV, bV = this.pixelViewport.left + IV,
                kV = this.pixelViewport.right + IV;
              if (null != ZV) {
                let VV = Sp(fV, ZV),
                  XV = ((kV - bV) / 2 + tV) / PV;
                gV = VV - XV, cV = VV + XV
              } else gV = (bV - tV) / PV, cV = (kV + tV) / PV;
              SV = Ip(fV, gV), jV = Ip(fV, cV)
            }
            SV > XV.from && gV(XV.from, SV, XV, fV), jV < XV.to && gV(jV, XV.to, XV, fV)
          };
        for (let tV of this.viewportLines) Array.isArray(tV.type) ? tV.type.forEach(jV) : jV(tV);
        return SV
      }
      gapSize(VV, XV, PV, tV) {
        let pV = Sp(tV, PV) - Sp(tV, XV);
        return this.heightOracle.lineWrapping ? VV.height * pV : tV.total * this.heightOracle.charWidth * pV
      }
      updateLineGaps(VV) {
        Pp.same(VV, this.lineGaps) || (this.lineGaps = VV, this.lineGapDeco = aV.set(VV.map((VV => VV.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(VV) {
        let XV = this.stateDeco;
        this.lineGaps.length && (XV = XV.concat(this.lineGapDeco));
        let PV = [];
        tV.C.spans(XV, this.viewport.from, this.viewport.to, {
          span(VV, XV) {
            PV.push({
              from: VV,
              to: XV
            })
          },
          point() {}
        }, 20);
        let pV = 0;
        if (PV.length != this.HXV.length) pV = 12;
        else
          for (let tV = 0; tV < PV.length && !(8 & pV); tV++) {
            let XV = this.HXV[tV],
              fV = PV[tV];
            XV.from == fV.from && XV.to == fV.to || (pV |= 4, VV && VV.mapPos(XV.from, -1) == fV.from && VV.mapPos(XV.to, 1) == fV.to || (pV |= 8))
          }
        return this.HXV = PV, pV
      }
      lineBlockAt(VV) {
        return VV >= this.viewport.from && VV <= this.viewport.to && this.viewportLines.find((XV => XV.from <= VV && XV.to >= VV)) || cp(this.heightMap.lineAt(VV, ht.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(VV) {
        return VV >= this.viewportLines[0].top && VV <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((XV => XV.top <= VV && XV.bottom >= VV)) || cp(this.heightMap.lineAt(this.scaler.fromDOM(VV), ht.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(VV) {
        let XV = this.lineBlockAtHeight(VV + 8);
        return XV.from >= this.viewport.from || this.viewportLines[0].top - VV > 200 ? XV : this.viewportLines[0]
      }
      elementAtHeight(VV) {
        return cp(this.heightMap.blockAt(this.scaler.fromDOM(VV), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class fp {
      constructor(VV, XV) {
        this.from = VV, this.to = XV
      }
    }

    function Ip(VV, XV) {
      let {
        total: PV,
        Lw: tV
      } = VV;
      if (XV <= 0) return tV[0].from;
      if (XV >= 1) return tV[tV.length - 1].to;
      let pV = Math.floor(PV * XV);
      for (let fV = 0;; fV++) {
        let {
          from: VV,
          to: XV
        } = tV[fV], PV = XV - VV;
        if (pV <= PV) return VV + pV;
        pV -= PV
      }
    }

    function Sp(VV, XV) {
      let PV = 0;
      for (let {
          from: tV,
          to: pV
        }
        of VV.Lw) {
        if (XV <= pV) {
          PV += XV - tV;
          break
        }
        PV += pV - tV
      }
      return PV / VV.total
    }
    const gp = {
      toDOM: VV => VV,
      fromDOM: VV => VV,
      scale: 1,
      eq(VV) {
        return VV == this
      }
    };

    function jp(VV) {
      let XV = VV.facet(VP).filter((VV => "function" != typeof VV)),
        PV = VV.facet(PP).filter((VV => "function" != typeof VV));
      return PV.length && XV.push(tV.C.join(PV)), XV
    }
    class Zp {
      constructor(VV, XV, PV) {
        let tV = 0,
          pV = 0,
          fV = 0;
        this.viewports = PV.map((PV => {
          let {
            from: pV,
            to: fV
          } = PV, IV = XV.lineAt(pV, ht.ByPos, VV, 0, 0).top, SV = XV.lineAt(fV, ht.ByPos, VV, 0, 0).bottom;
          return tV += SV - IV, {
            from: pV,
            to: fV,
            top: IV,
            bottom: SV,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - tV) / (XV.height - tV);
        for (let IV of this.viewports) IV.domTop = fV + (IV.top - pV) * this.scale, fV = IV.domBottom = IV.domTop + (IV.bottom - IV.top), pV = IV.bottom
      }
      toDOM(VV) {
        for (let XV = 0, PV = 0, tV = 0;; XV++) {
          let pV = XV < this.viewports.length ? this.viewports[XV] : null;
          if (!pV || VV < pV.top) return tV + (VV - PV) * this.scale;
          if (VV <= pV.bottom) return pV.domTop + (VV - pV.top);
          PV = pV.bottom, tV = pV.domBottom
        }
      }
      fromDOM(VV) {
        for (let XV = 0, PV = 0, tV = 0;; XV++) {
          let pV = XV < this.viewports.length ? this.viewports[XV] : null;
          if (!pV || VV < pV.domTop) return PV + (VV - tV) / this.scale;
          if (VV <= pV.domBottom) return pV.top + (VV - pV.domTop);
          PV = pV.bottom, tV = pV.domBottom
        }
      }
      eq(VV) {
        return VV instanceof Zp && (this.scale == VV.scale && this.viewports.length == VV.viewports.length && this.viewports.every(((XV, PV) => XV.from == VV.viewports[PV].from && XV.to == VV.viewports[PV].to)))
      }
    }

    function cp(VV, XV) {
      if (1 == XV.scale) return VV;
      let PV = XV.toDOM(VV.top),
        tV = XV.toDOM(VV.bottom);
      return new ot(VV.from, VV.length, PV, tV - PV, Array.isArray(VV._content) ? VV._content.map((VV => cp(VV, XV))) : VV._content)
    }
    const bp = tV.q.define({
        combine: VV => VV.join(" ")
      }),
      kp = tV.q.define({
        combine: VV => VV.indexOf(!0) > -1
      }),
      Lp = pV.e.newName(),
      Tp = pV.e.newName(),
      wp = pV.e.newName(),
      np = {
        "&light": "." + Tp,
        "&dark": "." + wp
      };

    function ep(VV, XV, PV) {
      return new pV.e(XV, {
        finish: XV => /&/.test(XV) ? XV.replace(/&\w*/, (XV => {
          if ("&" == XV) return VV;
          if (!PV || !PV[XV]) throw new RangeError(`Unsupported selector: ${XV}`);
          return PV[XV]
        })) : VV + " " + XV
      })
    }
    const sp = ep("." + Lp, {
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
      }, np),
      Yp = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      Up = lV.ie && lV.ie_version <= 11;
    class Cp {
      constructor(VV) {
        this.view = VV, this.active = !1, this.editContext = null, this.selectionRange = new mV, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = VV.contentDOM, this.observer = new MutationObserver((XV => {
          for (let VV of XV) this.queue.push(VV);
          (lV.ie && lV.ie_version <= 11 || lV.ios && VV.composing) && XV.some((VV => "childList" == VV.type && VV.removedNodes.length || "characterData" == VV.type && VV.oldValue.length > VV.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !lV.android || !1 === VV.constructor.EDIT_CONTEXT || lV.chrome && lV.chrome_version < 126 || (this.editContext = new Op(VV), VV.state.facet(RX) && (VV.contentDOM.editContext = this.editContext.editContext)), Up && (this.onCharData = VV => {
          this.queue.push({
            target: VV.target,
            type: "characterData",
            oldValue: VV.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.AY = this.AY.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var VV;
          (null === (VV = this.view.docView) || void 0 === VV ? void 0 : VV.lastUpdate) < Date.now() - 75 && this.AY()
        })), this.resizeScroll.observe(VV.scrollDOM)), this.addWindowListeners(this.win = VV.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((VV => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), VV.length > 0 && VV[VV.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((VV => {
          VV.length > 0 && VV[VV.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(VV) {
        this.view.inputState.runHandlers("scroll", VV), this.intersecting && this.view.measure()
      }
      onScroll(VV) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(VV)
      }
      AY() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(VV) {
        ("change" != VV.type && VV.type || VV.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(VV) {
        if (this.gapIntersection && (VV.length != this.gaps.length || this.gaps.some(((XV, PV) => XV != VV[PV])))) {
          this.gapIntersection.disconnect();
          for (let XV of VV) this.gapIntersection.observe(XV);
          this.gaps = VV
        }
      }
      onSelectionChange(VV) {
        let XV = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: PV
        } = this, tV = this.selectionRange;
        if (PV.state.facet(RX) ? PV.root.activeElement != this.dom : !hV(this.dom, tV)) return;
        let pV = tV.anchorNode && PV.docView.tile.nearest(tV.anchorNode);
        pV && pV.isWidget() && pV.widget.ignoreEvent(VV) ? XV || (this.selectionChanged = !1) : (lV.ie && lV.ie_version <= 11 || lV.android && lV.chrome) && !PV.state.selection.main.empty && tV.focusNode && GV(tV.focusNode, tV.focusOffset, tV.anchorNode, tV.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: VV
        } = this, XV = QV(VV.root);
        if (!XV) return !1;
        let PV = lV.safari && 11 == VV.root.nodeType && VV.root.activeElement == this.dom && function(VV, XV) {
          if (XV.getComposedRanges) {
            let PV = XV.getComposedRanges(VV.root)[0];
            if (PV) return Ep(VV, PV)
          }
          let PV = null;

          function tV(VV) {
            VV.preventDefault(), VV.stopImmediatePropagation(), PV = VV.getTargetRanges()[0]
          }
          return VV.contentDOM.addEventListener("beforeinput", tV, !0), VV.dom.ownerDocument.execCommand("indent"), VV.contentDOM.removeEventListener("beforeinput", tV, !0), PV ? Ep(VV, PV) : null
        }(this.view, XV) || XV;
        if (!PV || this.selectionRange.eq(PV)) return !1;
        let tV = hV(this.dom, PV);
        return tV && !this.selectionChanged && VV.inputState.lastFocusTime > Date.now() - 200 && VV.inputState.lastTouchTime < Date.now() - 300 && function(VV, XV) {
          let PV = XV.focusNode,
            tV = XV.focusOffset;
          if (!PV || XV.anchorNode != PV || XV.anchorOffset != tV) return !1;
          for (tV = Math.min(tV, MV(PV));;)
            if (tV) {
              if (1 != PV.nodeType) return !1;
              let VV = PV.childNodes[tV - 1];
              "false" == VV.contentEditable ? tV-- : (PV = VV, tV = MV(PV))
            } else {
              if (PV == VV) return !0;
              tV = JV(PV), PV = PV.parentNode
            }
        }(this.dom, PV) ? (this.view.inputState.lastFocusTime = 0, VV.docView.updateSelection(), !1) : (this.selectionRange.setRange(PV), tV && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(VV, XV) {
        this.selectionRange.set(VV.node, VV.offset, XV.node, XV.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let VV = 0,
          XV = null;
        for (let PV = this.dom; PV;)
          if (1 == PV.nodeType) !XV && VV < this.scrollTargets.length && this.scrollTargets[VV] == PV ? VV++ : XV || (XV = this.scrollTargets.slice(0, VV)), XV && XV.push(PV), PV = PV.assignedSlot || PV.parentNode;
          else {
            if (11 != PV.nodeType) break;
            PV = PV.host
          } if (VV < this.scrollTargets.length && !XV && (XV = this.scrollTargets.slice(0, VV)), XV) {
          for (let VV of this.scrollTargets) VV.removeEventListener("scroll", this.onScroll);
          for (let VV of this.scrollTargets = XV) VV.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(VV) {
        if (!this.active) return VV();
        try {
          return this.stop(), VV()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, Yp), Up && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), Up && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(VV, XV) {
        var PV;
        if (!this.delayedAndroidKey) {
          let VV = () => {
            let VV = this.delayedAndroidKey;
            if (VV) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = VV.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && VV.force && pX(this.dom, VV.key, VV.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(VV)
        }
        this.delayedAndroidKey && "Enter" != VV || (this.delayedAndroidKey = {
          key: VV,
          keyCode: XV,
          force: this.lastChange < Date.now() - 50 || !!(null === (PV = this.delayedAndroidKey) || void 0 === PV ? void 0 : PV.force)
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
        for (let VV of this.observer.takeRecords()) this.queue.push(VV);
        return this.queue
      }
      processRecords() {
        let VV = this.pendingRecords();
        VV.length && (this.queue = []);
        let XV = -1,
          PV = -1,
          tV = !1;
        for (let pV of VV) {
          let VV = this.readMutation(pV);
          VV && (VV.typeOver && (tV = !0), -1 == XV ? ({
            from: XV,
            to: PV
          } = VV) : (XV = Math.min(VV.from, XV), PV = Math.max(VV.to, PV)))
        }
        return {
          from: XV,
          to: PV,
          typeOver: tV
        }
      }
      readChange() {
        let {
          from: VV,
          to: XV,
          typeOver: PV
        } = this.processRecords(), tV = this.selectionChanged && hV(this.dom, this.selectionRange);
        if (VV < 0 && !tV) return null;
        VV > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let pV = new Pt(this.view, VV, XV, PV);
        return this.view.docView.domChanged = {
          newSel: pV.newSel ? pV.newSel.main : null
        }, pV
      }
      flush() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        VV && this.readSelectionRange();
        let XV = this.readChange();
        if (!XV) return this.view.requestMeasure(), !1;
        let PV = this.view.state,
          tV = pt(this.view, XV);
        return this.view.state == PV && (XV.domChanged || XV.newSel && !St(this.view.state.selection, XV.newSel.main)) && this.view.update([]), tV
      }
      readMutation(VV) {
        let XV = this.view.docView.tile.nearest(VV.target);
        if (!XV || XV.isWidget()) return null;
        if (XV.markDirty("attributes" == VV.type), "childList" == VV.type) {
          let PV = lp(XV, VV.previousSibling || VV.target.previousSibling, -1),
            tV = lp(XV, VV.nextSibling || VV.target.nextSibling, 1);
          return {
            from: PV ? XV.posAfter(PV) : XV.posAtStart,
            to: tV ? XV.posBefore(tV) : XV.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == VV.type ? {
          from: XV.posAtStart,
          to: XV.posAtEnd,
          typeOver: VV.target.nodeValue == VV.oldValue
        } : null
      }
      setWindow(VV) {
        VV != this.win && (this.removeWindowListeners(this.win), this.win = VV, this.addWindowListeners(this.win))
      }
      addWindowListeners(VV) {
        VV.addEventListener("resize", this.AY), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : VV.addEventListener("beforeprint", this.onPrint), VV.addEventListener("scroll", this.onScroll), VV.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(VV) {
        VV.removeEventListener("scroll", this.onScroll), VV.removeEventListener("resize", this.AY), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : VV.removeEventListener("beforeprint", this.onPrint), VV.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(VV) {
        this.editContext && (this.editContext.update(VV), VV.startState.facet(RX) != VV.state.facet(RX) && (VV.view.contentDOM.editContext = VV.state.facet(RX) ? this.editContext.editContext : null))
      }
      destroy() {
        var VV, XV, PV;
        this.stop(), null === (VV = this.intersection) || void 0 === VV || VV.disconnect(), null === (XV = this.gapIntersection) || void 0 === XV || XV.disconnect(), null === (PV = this.resizeScroll) || void 0 === PV || PV.disconnect();
        for (let tV of this.scrollTargets) tV.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function lp(VV, XV, PV) {
      for (; XV;) {
        let tV = bP.get(XV);
        if (tV && tV.parent == VV) return tV;
        let pV = XV.parentNode;
        XV = pV != VV.dom ? pV : PV > 0 ? XV.nextSibling : XV.previousSibling
      }
      return null
    }

    function Ep(VV, XV) {
      let PV = XV.startContainer,
        tV = XV.startOffset,
        pV = XV.endContainer,
        fV = XV.endOffset,
        IV = VV.docView.domAtPos(VV.state.selection.main.anchor, 1);
      return GV(IV.node, IV.offset, pV, fV) && ([PV, tV, pV, fV] = [pV, fV, PV, tV]), {
        anchorNode: PV,
        anchorOffset: tV,
        focusNode: pV,
        focusOffset: fV
      }
    }
    class Op {
      constructor(VV) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(VV.state);
        let XV = this.editContext = new window.EditContext({
          text: VV.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, VV.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(VV.state.selection.main.head)
        });
        this.handlers.textupdate = PV => {
          let pV = VV.state.selection.main,
            {
              anchor: fV,
              head: IV
            } = pV,
            SV = this.toEditorPos(PV.updateRangeStart),
            gV = this.toEditorPos(PV.updateRangeEnd);
          VV.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: PV.updateRangeStart,
            editorBase: SV,
            drifted: !1
          });
          let jV = gV - SV > PV.text.length;
          SV == this.from && fV < this.from ? SV = fV : gV == this.to && fV > this.to && (gV = fV);
          let ZV = It(VV.state.sliceDoc(SV, gV), PV.text, (jV ? pV.from : pV.to) - SV, jV ? "end" : null);
          if (!ZV) {
            let XV = tV.i.single(this.toEditorPos(PV.selectionStart), this.toEditorPos(PV.selectionEnd));
            return void(St(XV, pV) || VV.dispatch({
              selection: XV,
              userEvent: "select"
            }))
          }
          let cV = {
            from: ZV.from + SV,
            to: ZV.toA + SV,
            insert: tV.Q.of(PV.text.slice(ZV.from, ZV.toB).split("\n"))
          };
          if ((lV.mac || lV.android) && cV.from == IV - 1 && /^\. ?$/.test(PV.text) && "off" == VV.contentDOM.getAttribute("autocorrect") && (cV = {
              from: SV,
              to: gV,
              insert: tV.Q.of([PV.text.replace(".", " ")])
            }), this.pendingContextChange = cV, !VV.state.readOnly) {
            let XV = this.to - this.from + (cV.to - cV.from + cV.insert.length);
            ft(VV, cV, tV.i.single(this.toEditorPos(PV.selectionStart, XV), this.toEditorPos(PV.selectionEnd, XV)))
          }
          this.pendingContextChange && (this.revertPending(VV.state), this.setSelection(VV.state)), cV.from < cV.to && !cV.insert.length && VV.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(XV.text.slice(Math.max(0, PV.updateRangeStart - 1), Math.min(XV.text.length, PV.updateRangeStart + 1))) && this.handlers.compositionend(PV)
        }, this.handlers.characterboundsupdate = PV => {
          let tV = [],
            pV = null;
          for (let XV = this.toEditorPos(PV.rangeStart), fV = this.toEditorPos(PV.rangeEnd); XV < fV; XV++) {
            let PV = VV.coordsForChar(XV);
            pV = PV && new DOMRect(PV.left, PV.top, PV.right - PV.left, PV.bottom - PV.top) || pV || new DOMRect, tV.push(pV)
          }
          XV.updateCharacterBounds(PV.rangeStart, tV)
        }, this.handlers.textformatupdate = XV => {
          let PV = [];
          for (let VV of XV.getTextFormats()) {
            let XV = VV.underlineStyle,
              tV = VV.underlineThickness;
            if (!/none/i.test(XV) && !/none/i.test(tV)) {
              let pV = this.toEditorPos(VV.rangeStart),
                fV = this.toEditorPos(VV.rangeEnd);
              if (pV < fV) {
                let VV = `text-decoration: underline ${/^[a-z]/.test(XV)?XV+" ":"Dashed"==XV?"dashed ":"Squiggle"==XV?"wavy ":""}${/thin/i.test(tV)?1:2}px`;
                PV.push(aV.mark({
                  attributes: {
                    style: VV
                  }
                }).range(pV, fV))
              }
            }
          }
          VV.dispatch({
            effects: JX.of(aV.set(PV))
          })
        }, this.handlers.compositionstart = () => {
          VV.inputState.composing < 0 && (VV.inputState.composing = 0, VV.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (VV.inputState.composing = -1, VV.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: XV
            } = this.composing;
            this.composing = null, XV && this.reset(VV.state)
          }
        };
        for (let PV in this.handlers) XV.addEventListener(PV, this.handlers[PV]);
        this.measureReq = {
          read: VV => {
            this.editContext.updateControlBounds(VV.contentDOM.getBoundingClientRect());
            let XV = QV(VV.root);
            XV && XV.rangeCount && this.editContext.updateSelectionBounds(XV.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(VV) {
        let XV = 0,
          PV = !1,
          tV = this.pendingContextChange;
        return VV.changes.iterChanges(((pV, fV, IV, SV, gV) => {
          if (PV) return;
          let jV = gV.length - (fV - pV);
          if (tV && fV >= tV.to) {
            if (tV.from == pV && tV.to == fV && tV.insert.eq(gV)) return tV = this.pendingContextChange = null, XV += jV, void(this.to += jV);
            tV = null, this.revertPending(VV.state)
          }
          if (pV += XV, (fV += XV) <= this.from) this.from += jV, this.to += jV;
          else if (pV < this.to) {
            if (pV < this.from || fV > this.to || this.to - this.from + gV.length > 3e4) return void(PV = !0);
            this.editContext.updateText(this.toContextPos(pV), this.toContextPos(fV), gV.toString()), this.to += jV
          }
          XV += jV
        })), tV && !PV && this.revertPending(VV.state), !PV
      }
      update(VV) {
        let XV = this.pendingContextChange,
          PV = VV.startState.selection.main;
        this.composing && (this.composing.drifted || !VV.changes.touchesRange(PV.from, PV.to) && VV.transactions.some((VV => !VV.isUserEvent("input.type") && VV.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = VV.changes.mapPos(this.composing.editorBase)) : this.applyEdits(VV) && this.rangeIsValid(VV.state) ? (VV.docChanged || VV.selectionSet || XV) && this.setSelection(VV.state) : (this.pendingContextChange = null, this.reset(VV.state)), (VV.geometryChanged || VV.docChanged || VV.selectionSet) && VV.view.requestMeasure(this.measureReq)
      }
      resetRange(VV) {
        let {
          head: XV
        } = VV.selection.main;
        this.from = Math.max(0, XV - 1e4), this.to = Math.min(VV.doc.length, XV + 1e4)
      }
      reset(VV) {
        this.resetRange(VV), this.editContext.updateText(0, this.editContext.text.length, VV.doc.sliceString(this.from, this.to)), this.setSelection(VV)
      }
      revertPending(VV) {
        let XV = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(XV.from), this.toContextPos(XV.from + XV.insert.length), VV.doc.sliceString(XV.from, XV.to))
      }
      setSelection(VV) {
        let {
          main: XV
        } = VV.selection, PV = this.toContextPos(Math.max(this.from, Math.min(this.to, XV.anchor))), tV = this.toContextPos(XV.head);
        this.editContext.selectionStart == PV && this.editContext.selectionEnd == tV || this.editContext.updateSelection(PV, tV)
      }
      rangeIsValid(VV) {
        let {
          head: XV
        } = VV.selection.main;
        return !(this.from > 0 && XV - this.from < 500 || this.to < VV.doc.length && this.to - XV < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        VV = Math.min(VV, XV);
        let PV = this.composing;
        return PV && PV.drifted ? PV.editorBase + (VV - PV.contextBase) : VV + this.from
      }
      toContextPos(VV) {
        let XV = this.composing;
        return XV && XV.drifted ? XV.contextBase + (VV - XV.editorBase) : VV - this.from
      }
      destroy() {
        for (let VV in this.handlers) this.editContext.removeEventListener(VV, this.handlers[VV])
      }
    }
    class Fp {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get HXV() {
        return this.viewState.HXV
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
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var XV;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), VV.parent && VV.parent.appendChild(this.dom);
        let {
          dispatch: PV
        } = VV;
        this.dispatchTransactions = VV.dispatchTransactions || PV && (VV => VV.forEach((VV => PV(VV, this)))) || (VV => this.update(VV)), this.dispatch = this.dispatch.bind(this), this._root = VV.root || function(VV) {
          for (; VV;) {
            if (VV && (9 == VV.nodeType || 11 == VV.nodeType && VV.host)) return VV;
            VV = VV.assignedSlot || VV.parentNode
          }
          return null
        }(VV.parent) || document, this.viewState = new pp(this, VV.state || tV.m.create(VV)), VV.scrollTo && VV.scrollTo.is(GX) && (this.viewState.scrollTarget = VV.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(AX).map((VV => new xX(VV)));
        for (let tV of this.plugins) tV.update(this);
        this.observer = new Cp(this), this.inputState = new gt(this), this.inputState.ensureHandlers(this.plugins), this.docView = new vP(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (XV = document.fonts) || void 0 === XV ? void 0 : XV.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        let pV = 1 == XV.length && XV[0] instanceof tV.R ? XV : 1 == XV.length && Array.isArray(XV[0]) ? XV[0] : [this.state.update(...XV)];
        this.dispatchTransactions(pV, this)
      }
      update(VV) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let XV, PV = !1,
          pV = !1,
          fV = this.state;
        for (let tV of VV) {
          if (tV.startState != fV) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          fV = tV.state
        }
        if (this.destroyed) return void(this.viewState.state = fV);
        let IV = this.hasFocus,
          SV = 0,
          gV = null;
        VV.some((VV => VV.annotation(Wt))) ? (this.inputState.notifiedFocused = IV, SV = 1) : IV != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = IV, gV = dt(fV, IV), gV || (SV = 1));
        let jV = this.observer.delayedAndroidKey,
          ZV = null;
        if (jV ? (this.observer.clearDelayedAndroidKey(), ZV = this.observer.readChange(), (ZV && !this.state.doc.eq(fV.doc) || !this.state.selection.eq(fV.selection)) && (ZV = null)) : this.observer.clear(), fV.facet(tV.m.phrases) != this.state.facet(tV.m.phrases)) return this.setState(fV);
        XV = ZP.create(this, fV, VV), XV.flags |= SV;
        let cV = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let XV of VV) {
            if (cV && (cV = cV.map(XV.changes)), XV.scrollIntoView) {
              let {
                main: VV
              } = XV.state.selection, {
                x: PV,
                y: pV
              } = this.state.facet(Fp.cursorScrollMargin);
              cV = new qX(VV.empty ? VV : tV.i.cursor(VV.head, VV.head > VV.anchor ? -1 : 1), "nearest", "nearest", pV, PV)
            }
            for (let VV of XV.effects) VV.is(GX) && (cV = VV.value.clip(this.state))
          }
          this.viewState.update(XV, cV), this.bidiCache = Wp.update(this.bidiCache, XV.changes), XV.empty || (this.updatePlugins(XV), this.inputState.update(XV)), PV = this.docView.update(XV), this.state.facet(gP) != this.styleModules && this.mountStyles(), pV = this.updateAttrs(), this.showAnnouncements(VV), this.docView.updateSelection(PV, VV.some((VV => VV.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (XV.startState.facet(bp) != XV.state.facet(bp) && (this.viewState.mustMeasureContent = !0), (PV || pV || cV || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), PV && this.docViewUpdate(), !XV.empty)
          for (let tV of this.state.facet(zX)) try {
            tV(XV)
          } catch (bV) {
            NX(this.state, bV, "update listener")
          }(gV || ZV) && Promise.resolve().then((() => {
            gV && this.state == gV.startState && this.dispatch(gV), ZV && !pt(this, ZV) && jV.force && pX(this.contentDOM, jV.key, jV.keyCode)
          }))
      }
      setState(VV) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = VV);
        this.updateState = 2;
        let XV = this.hasFocus;
        try {
          for (let VV of this.plugins) VV.destroy(this);
          this.viewState = new pp(this, VV), this.plugins = VV.facet(AX).map((VV => new xX(VV))), this.pluginMap.clear();
          for (let VV of this.plugins) VV.update(this);
          this.docView.destroy(), this.docView = new vP(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        XV && this.focus(), this.requestMeasure()
      }
      updatePlugins(VV) {
        let XV = VV.startState.facet(AX),
          PV = VV.state.facet(AX);
        if (XV != PV) {
          let tV = [];
          for (let pV of PV) {
            let PV = XV.indexOf(pV);
            if (PV < 0) tV.push(new xX(pV));
            else {
              let XV = this.plugins[PV];
              XV.mustUpdate = VV, tV.push(XV)
            }
          }
          for (let XV of this.plugins) XV.mustUpdate != VV && XV.destroy(this);
          this.plugins = tV, this.pluginMap.clear()
        } else
          for (let tV of this.plugins) tV.mustUpdate = VV;
        for (let tV = 0; tV < this.plugins.length; tV++) this.plugins[tV].update(this);
        XV != PV && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let XV of this.plugins) {
          let PV = XV.value;
          if (PV && PV.docViewUpdate) try {
            PV.docViewUpdate(this)
          } catch (VV) {
            NX(this.state, VV, "doc view update listener")
          }
        }
      }
      measure() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, VV && this.observer.forceFlush();
        let XV = null,
          PV = this.viewState.scrollParent,
          tV = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: pV,
            scrollAnchorHeight: fV
          } = this.viewState;
        Math.abs(tV - this.viewState.scrollOffset) > 1 && (fV = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let VV = 0;; VV++) {
            if (fV < 0)
              if (fX(PV || this.win)) pV = -1, fV = this.viewState.heightMap.height;
              else {
                let VV = this.viewState.scrollAnchorAt(tV);
                pV = VV.from, fV = VV.top
              } this.updateState = 1;
            let SV = this.viewState.measure();
            if (!SV && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (VV > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let gV = [];
            4 & SV || ([this.measureRequests, gV] = [gV, this.measureRequests]);
            let jV = gV.map((VV => {
                try {
                  return VV.read(this)
                } catch (XV) {
                  return NX(this.state, XV), rp
                }
              })),
              ZV = ZP.create(this, this.state, []),
              cV = !1;
            ZV.flags |= SV, XV ? XV.flags |= SV : XV = ZV, this.updateState = 2, ZV.empty || (this.updatePlugins(ZV), this.inputState.update(ZV), this.updateAttrs(), cV = this.docView.update(ZV), cV && this.docViewUpdate());
            for (let VV = 0; VV < gV.length; VV++)
              if (jV[VV] != rp) try {
                let XV = gV[VV];
                XV.write && XV.write(jV[VV], this)
              } catch (IV) {
                NX(this.state, IV)
              }
            if (cV && this.docView.updateSelection(!0), !ZV.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, fV = -1;
                  continue
                } {
                  let VV = ((pV < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(pV).top) - fV) / this.scaleY;
                  if ((VV > 1 || VV < -1) && (PV == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    tV += VV, PV ? PV.scrollTop += VV : this.win.scrollBy(0, VV), fV = -1;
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
        if (XV && !XV.empty)
          for (let SV of this.state.facet(zX)) SV(XV)
      }
      get themeClasses() {
        return Lp + " " + (this.state.facet(kp) ? wp : Tp) + " " + this.state.facet(bp)
      }
      updateAttrs() {
        let VV = dp(this, HX, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          XV = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(RX) ? "true" : "false",
            class: "cm-content",
            style: `${lV.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (XV["aria-readonly"] = "true"), dp(this, mX, XV);
        let PV = this.observer.ignore((() => {
          let PV = KV(this.contentDOM, this.contentAttrs, XV),
            tV = KV(this.dom, this.editorAttrs, VV);
          return PV || tV
        }));
        return this.editorAttrs = VV, this.contentAttrs = XV, PV
      }
      showAnnouncements(VV) {
        let XV = !0;
        for (let PV of VV)
          for (let VV of PV.effects)
            if (VV.is(Fp.announce)) {
              XV && (this.announceDOM.textContent = ""), XV = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = VV.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(gP);
        let VV = this.state.facet(Fp.cspNonce);
        pV.e.mount(this.root, this.styleModules.concat(sp).reverse(), VV ? {
          nonce: VV
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(VV) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), VV) {
          if (this.measureRequests.indexOf(VV) > -1) return;
          if (null != VV.key)
            for (let XV = 0; XV < this.measureRequests.length; XV++)
              if (this.measureRequests[XV].key === VV.key) return void(this.measureRequests[XV] = VV);
          this.measureRequests.push(VV)
        }
      }
      plugin(VV) {
        let XV = this.pluginMap.get(VV);
        return (void 0 === XV || XV && XV.plugin != VV) && this.pluginMap.set(VV, XV = this.plugins.find((XV => XV.plugin == VV)) || null), XV && XV.update(this).value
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
      elementAtHeight(VV) {
        return this.readMeasured(), this.viewState.elementAtHeight(VV)
      }
      lineBlockAtHeight(VV) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(VV)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(VV) {
        return this.viewState.lineBlockAt(VV)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(VV, XV, PV) {
        return RP(this, VV, GP(this, VV, XV, PV))
      }
      moveByGroup(VV, XV) {
        return RP(this, VV, GP(this, VV, XV, (XV => function(VV, XV, PV) {
          let pV = VV.state.charCategorizer(XV),
            fV = pV(PV);
          return VV => {
            let XV = pV(VV);
            return fV == tV.e.Space && (fV = XV), fV == XV
          }
        }(this, VV.head, XV))))
      }
      visualLineSide(VV, XV) {
        let PV = this.bidiSpans(VV),
          pV = this.textDirectionAt(VV.from),
          fV = PV[XV ? PV.length - 1 : 0];
        return tV.i.cursor(fV.side(XV, pV) + VV.from, fV.forward(!XV, pV) ? 1 : -1)
      }
      moveToLineBoundary(VV, XV) {
        return function(VV, XV, PV, pV) {
          let fV = qP(VV, XV.head, XV.assoc || -1),
            IV = pV && fV.type == dV.Text && (VV.lineWrapping || fV.widgetLineBreaks) ? VV.coordsAtPos(XV.assoc < 0 && XV.head > fV.from ? XV.head - 1 : XV.head) : null;
          if (IV) {
            let XV = VV.dom.getBoundingClientRect(),
              pV = VV.textDirectionAt(fV.from),
              SV = VV.posAtCoords({
                x: PV == (pV == jX.LTR) ? XV.right - 1 : XV.left + 1,
                y: (IV.top + IV.bottom) / 2
              });
            if (null != SV) return tV.i.cursor(SV, PV ? -1 : 1)
          }
          return tV.i.cursor(PV ? fV.to : fV.from, PV ? -1 : 1)
        }(this, VV, XV, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(VV, XV, PV) {
        return RP(this, VV, function(VV, XV, PV, pV) {
          let fV = XV.head,
            IV = PV ? 1 : -1;
          if (fV == (PV ? VV.state.doc.length : 0)) return tV.i.cursor(fV, XV.assoc);
          let SV, gV = XV.goalColumn,
            jV = VV.contentDOM.getBoundingClientRect(),
            ZV = VV.coordsAtPos(fV, XV.assoc || ((XV.empty ? PV : XV.head == XV.from) ? 1 : -1)),
            cV = VV.documentTop;
          if (ZV) null == gV && (gV = ZV.left - jV.left), SV = IV < 0 ? ZV.top : ZV.bottom;
          else {
            let XV = VV.viewState.lineBlockAt(fV);
            null == gV && (gV = Math.min(jV.right - jV.left, VV.defaultCharacterWidth * (fV - XV.from))), SV = (IV < 0 ? XV.top : XV.bottom) + cV
          }
          let bV = jV.left + gV,
            kV = VV.viewState.heightOracle.textHeight >> 1,
            LV = null !== pV && void 0 !== pV ? pV : kV;
          for (let TV = 0;; TV += kV) {
            let XV = SV + (LV + TV) * IV,
              pV = AP(VV, {
                x: bV,
                y: XV
              }, !1, IV);
            if (PV ? XV > jV.bottom : XV < jV.top) return tV.i.cursor(pV.pos, pV.assoc);
            let fV = VV.coordsAtPos(pV.pos, pV.assoc),
              ZV = fV ? (fV.top + fV.bottom) / 2 : 0;
            if (!fV || (PV ? ZV > SV : ZV < SV)) return tV.i.cursor(pV.pos, pV.assoc, void 0, gV)
          }
        }(this, VV, XV, PV))
      }
      domAtPos(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(VV, XV)
      }
      posAtDOM(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(VV, XV)
      }
      posAtCoords(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let PV = AP(this, VV, XV);
        return PV && PV.pos
      }
      posAndSideAtCoords(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), AP(this, VV, XV)
      }
      coordsAtPos(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let PV = this.docView.coordsAt(VV, XV);
        if (!PV || PV.left == PV.right) return PV;
        let tV = this.state.doc.lineAt(VV),
          pV = this.bidiSpans(tV);
        return AV(PV, pV[sX.find(pV, VV - tV.from, -1, XV)].dir == jX.LTR == XV > 0)
      }
      coordsForChar(VV) {
        return this.readMeasured(), this.docView.coordsForChar(VV)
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
      textDirectionAt(VV) {
        return !this.state.facet(QX) || VV < this.viewport.from || VV > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(VV))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(VV) {
        if (VV.length > Kp) return OX(VV.length);
        let XV, PV = this.textDirectionAt(VV.from);
        for (let pV of this.bidiCache)
          if (pV.from == VV.from && pV.dir == PV && (pV.fresh || YX(pV.isolates, XV = fP(this, VV)))) return pV.order;
        XV || (XV = fP(this, VV));
        let tV = EX(VV.text, PV, XV);
        return this.bidiCache.push(new Wp(VV.from, VV.to, PV, XV, !0, tV)), tV
      }
      get hasFocus() {
        var VV;
        return (this.dom.ownerDocument.hasFocus() || lV.safari && (null === (VV = this.inputState) || void 0 === VV ? void 0 : VV.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          PX(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(VV) {
        this._root != VV && (this._root = VV, this.observer.setWindow((9 == VV.nodeType ? VV : VV.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let VV of this.plugins) VV.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var PV, pV, fV, IV;
        return GX.of(new qX("number" == typeof VV ? tV.i.cursor(VV) : VV, null !== (PV = XV.y) && void 0 !== PV ? PV : "nearest", null !== (pV = XV.x) && void 0 !== pV ? pV : "nearest", null !== (fV = XV.yMargin) && void 0 !== fV ? fV : 5, null !== (IV = XV.xMargin) && void 0 !== IV ? IV : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: VV,
          scrollLeft: XV
        } = this.scrollDOM, PV = this.viewState.scrollAnchorAt(VV);
        return GX.of(new qX(tV.i.cursor(PV.from), "start", "start", PV.top - VV, XV, !0))
      }
      setTabFocusMode(VV) {
        null == VV ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof VV ? this.inputState.tabFocusMode = VV ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + VV)
      }
      static domEventHandlers(VV) {
        return yX.define((() => ({})), {
          eventHandlers: VV
        })
      }
      static domEventObservers(VV) {
        return yX.define((() => ({})), {
          eventObservers: VV
        })
      }
      static theme(VV, XV) {
        let PV = pV.e.newName(),
          tV = [bp.of(PV), gP.of(ep(`.${PV}`, VV))];
        return XV && XV.dark && tV.push(kp.of(!0)), tV
      }
      static baseTheme(VV) {
        return tV.v.lowest(gP.of(ep("." + Lp, VV, np)))
      }
      static findFromDOM(VV) {
        var XV;
        let PV = VV.querySelector(".cm-content"),
          tV = PV && bP.get(PV) || bP.get(VV);
        return (null === (XV = null === tV || void 0 === tV ? void 0 : tV.root) || void 0 === XV ? void 0 : XV.view) || null
      }
    }
    Fp.styleModule = gP, Fp.inputHandler = uX, Fp.clipboardInputFilter = DX, Fp.clipboardOutputFilter = BX, Fp.scrollHandler = hX, Fp.focusChangeEffect = vX, Fp.perLineTextDirection = QX, Fp.exceptionSink = iX, Fp.updateListener = zX, Fp.editable = RX, Fp.mouseSelectionStyle = aX, Fp.dragMovesSelection = dX, Fp.clickAddsSelectionRange = WX, Fp.UX = VP, Fp.blockWrappers = XP, Fp.outerDecorations = PP, Fp.atomicRanges = tP, Fp.bidiIsolatedRanges = pP, Fp.cursorScrollMargin = tV.q.define({
      combine: VV => {
        let XV = 5,
          PV = 5;
        for (let tV of VV) "number" == typeof tV ? XV = PV = tV : ({
          x: XV,
          y: PV
        } = tV);
        return {
          x: XV,
          y: PV
        }
      }
    }), Fp.scrollMargins = IP, Fp.darkTheme = kp, Fp.cspNonce = tV.q.define({
      combine: VV => VV.length ? VV[0] : ""
    }), Fp.contentAttributes = mX, Fp.editorAttributes = HX, Fp.lineWrapping = Fp.contentAttributes.of({
      class: "cm-lineWrapping"
    }), Fp.announce = tV.I.define();
    const Kp = 4096,
      rp = {};
    class Wp {
      constructor(VV, XV, PV, tV, pV, fV) {
        this.from = VV, this.to = XV, this.dir = PV, this.isolates = tV, this.fresh = pV, this.order = fV
      }
      static update(VV, XV) {
        if (XV.empty && !VV.some((VV => VV.fresh))) return VV;
        let PV = [],
          tV = VV.length ? VV[VV.length - 1].dir : jX.LTR;
        for (let pV = Math.max(0, VV.length - 10); pV < VV.length; pV++) {
          let fV = VV[pV];
          fV.dir != tV || XV.touchesRange(fV.from, fV.to) || PV.push(new Wp(XV.mapPos(fV.from, 1), XV.mapPos(fV.to, -1), fV.dir, fV.isolates, !1, fV.order))
        }
        return PV
      }
    }

    function dp(VV, XV, PV) {
      for (let tV = VV.state.facet(XV), pV = tV.length - 1; pV >= 0; pV--) {
        let XV = tV[pV],
          fV = "function" == typeof XV ? XV(VV) : XV;
        fV && EV(fV, PV)
      }
      return PV
    }
    const ap = lV.mac ? "mac" : lV.windows ? "win" : lV.linux ? "linux" : "key";

    function ip(VV, XV, PV) {
      return XV.altKey && (VV = "Alt-" + VV), XV.ctrlKey && (VV = "Ctrl-" + VV), XV.metaKey && (VV = "Meta-" + VV), !1 !== PV && XV.shiftKey && (VV = "Shift-" + VV), VV
    }
    const zp = tV.v.default(Fp.domEventHandlers({
        keydown: (VV, XV) => Gp(Bp(XV.state), VV, XV, "editor")
      })),
      vp = tV.q.define({
        enables: zp
      }),
      Dp = new WeakMap;

    function Bp(VV) {
      let XV = VV.facet(vp),
        PV = Dp.get(XV);
      return PV || Dp.set(XV, PV = function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ap,
          PV = Object.create(null),
          tV = Object.create(null),
          pV = (VV, XV) => {
            let PV = tV[VV];
            if (null == PV) tV[VV] = XV;
            else if (PV != XV) throw new Error("Key binding " + VV + " is used both as a regular binding and as a multi-stroke prefix")
          },
          fV = (VV, tV, fV, IV, SV) => {
            var gV, jV;
            let ZV = PV[VV] || (PV[VV] = Object.create(null)),
              cV = tV.split(/ (?!$)/).map((VV => function(VV, XV) {
                const PV = VV.split(/-(?!$)/);
                let tV, pV, fV, IV, SV = PV[PV.length - 1];
                "Space" == SV && (SV = " ");
                for (let gV = 0; gV < PV.length - 1; ++gV) {
                  const VV = PV[gV];
                  if (/^(cmd|meta|m)$/i.test(VV)) IV = !0;
                  else if (/^a(lt)?$/i.test(VV)) tV = !0;
                  else if (/^(c|ctrl|control)$/i.test(VV)) pV = !0;
                  else if (/^s(hift)?$/i.test(VV)) fV = !0;
                  else {
                    if (!/^mod$/i.test(VV)) throw new Error("Unrecognized modifier name: " + VV);
                    "mac" == XV ? IV = !0 : pV = !0
                  }
                }
                return tV && (SV = "Alt-" + SV), pV && (SV = "Ctrl-" + SV), IV && (SV = "Meta-" + SV), fV && (SV = "Shift-" + SV), SV
              }(VV, XV)));
            for (let XV = 1; XV < cV.length; XV++) {
              let PV = cV.slice(0, XV).join(" ");
              pV(PV, !0), ZV[PV] || (ZV[PV] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [XV => {
                  let tV = op = {
                    view: XV,
                    prefix: PV,
                    scope: VV
                  };
                  return setTimeout((() => {
                    op == tV && (op = null)
                  }), hp), !0
                }]
              })
            }
            let bV = cV.join(" ");
            pV(bV, !1);
            let kV = ZV[bV] || (ZV[bV] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (jV = null === (gV = ZV._any) || void 0 === gV ? void 0 : gV.run) || void 0 === jV ? void 0 : jV.slice()) || []
            });
            fV && kV.run.push(fV), IV && (kV.preventDefault = !0), SV && (kV.stopPropagation = !0)
          };
        for (let IV of VV) {
          let VV = IV.scope ? IV.scope.split(" ") : ["editor"];
          if (IV.any)
            for (let XV of VV) {
              let VV = PV[XV] || (PV[XV] = Object.create(null));
              VV._any || (VV._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: tV
              } = IV;
              for (let XV in VV) VV[XV].run.push((VV => tV(VV, qp)))
            }
          let tV = IV[XV] || IV.key;
          if (tV)
            for (let XV of VV) fV(XV, tV, IV.run, IV.preventDefault, IV.stopPropagation), IV.shift && fV(XV, "Shift-" + tV, IV.shift, IV.preventDefault, IV.stopPropagation)
        }
        return PV
      }(XV.reduce(((VV, XV) => VV.concat(XV)), []))), PV
    }

    function Qp(VV, XV, PV) {
      return Gp(Bp(VV.state), XV, VV, PV)
    }
    let op = null;
    const hp = 4e3;
    let qp = null;

    function Gp(VV, XV, PV, pV) {
      qp = XV;
      let jV = function(VV) {
          var XV = !(SV && VV.metaKey && VV.shiftKey && !VV.ctrlKey && !VV.altKey || gV && VV.shiftKey && VV.key && 1 == VV.key.length || "Unidentified" == VV.key) && VV.key || (VV.shiftKey ? IV : fV)[VV.keyCode] || VV.key || "Unidentified";
          return "Esc" == XV && (XV = "Escape"), "Del" == XV && (XV = "Delete"), "Left" == XV && (XV = "ArrowLeft"), "Up" == XV && (XV = "ArrowUp"), "Right" == XV && (XV = "ArrowRight"), "Down" == XV && (XV = "ArrowDown"), XV
        }(XV),
        ZV = (0, tV.V)(jV, 0),
        cV = (0, tV.W)(ZV) == jV.length && " " != jV,
        bV = "",
        kV = !1,
        LV = !1,
        TV = !1;
      op && op.view == PV && op.scope == pV && (bV = op.prefix + " ", kt.indexOf(XV.keyCode) < 0 && (LV = !0, op = null));
      let wV, nV, eV = new Set,
        sV = VV => {
          if (VV) {
            for (let XV of VV.run)
              if (!eV.has(XV) && (eV.add(XV), XV(PV))) return VV.stopPropagation && (TV = !0), !0;
            VV.preventDefault && (VV.stopPropagation && (TV = !0), LV = !0)
          }
          return !1
        },
        YV = VV[pV];
      return YV && (sV(YV[bV + ip(jV, XV, !cV)]) ? kV = !0 : !cV || !(XV.altKey || XV.metaKey || XV.ctrlKey) || lV.windows && XV.ctrlKey && XV.altKey || lV.mac && XV.altKey && !XV.ctrlKey && !XV.metaKey || !(wV = fV[XV.keyCode]) || wV == jV ? cV && XV.shiftKey && sV(YV[bV + ip(jV, XV, !0)]) && (kV = !0) : (sV(YV[bV + ip(wV, XV, !0)]) || XV.shiftKey && (nV = IV[XV.keyCode]) != jV && nV != wV && sV(YV[bV + ip(nV, XV, !1)])) && (kV = !0), !kV && sV(YV._any) && (kV = !0)), LV && (kV = !0), kV && TV && XV.stopPropagation(), qp = null, kV
    }
    class Jp {
      constructor(VV, XV, PV, tV, pV) {
        this.className = VV, this.left = XV, this.top = PV, this.width = tV, this.height = pV
      }
      draw() {
        let VV = document.createElement("div");
        return VV.className = this.className, this.adjust(VV), VV
      }
      update(VV, XV) {
        return XV.className == this.className && (this.adjust(VV), !0)
      }
      adjust(VV) {
        VV.style.left = this.left + "px", VV.style.top = this.top + "px", null != this.width && (VV.style.width = this.width + "px"), VV.style.height = this.height + "px"
      }
      eq(VV) {
        return this.left == VV.left && this.top == VV.top && this.width == VV.width && this.height == VV.height && this.className == VV.className
      }
      static forRange(VV, XV, PV) {
        if (PV.empty) {
          let tV = VV.coordsAtPos(PV.head, PV.assoc || 1);
          if (!tV) return [];
          let pV = Np(VV);
          return [new Jp(XV, tV.left - pV.left, tV.top - pV.top, null, tV.bottom - tV.top)]
        }
        return function(VV, XV, PV) {
          if (PV.to <= VV.viewport.from || PV.from >= VV.viewport.to) return [];
          let tV = Math.max(PV.from, VV.viewport.from),
            pV = Math.min(PV.to, VV.viewport.to),
            fV = VV.textDirection == jX.LTR,
            IV = VV.contentDOM,
            SV = IV.getBoundingClientRect(),
            gV = Np(VV),
            jV = IV.querySelector(".cm-line"),
            ZV = jV && window.getComputedStyle(jV),
            cV = SV.left + (ZV ? parseInt(ZV.paddingLeft) + Math.min(0, parseInt(ZV.textIndent)) : 0),
            bV = SV.right - (ZV ? parseInt(ZV.paddingRight) : 0),
            kV = qP(VV, tV, 1),
            LV = qP(VV, pV, -1),
            TV = kV.type == dV.Text ? kV : null,
            wV = LV.type == dV.Text ? LV : null;
          TV && (VV.lineWrapping || kV.widgetLineBreaks) && (TV = Rp(VV, tV, 1, TV));
          wV && (VV.lineWrapping || LV.widgetLineBreaks) && (wV = Rp(VV, pV, -1, wV));
          if (TV && wV && TV.from == wV.from && TV.to == wV.to) return eV(sV(PV.from, PV.to, TV));
          {
            let XV = TV ? sV(PV.from, null, TV) : YV(kV, !1),
              tV = wV ? sV(null, PV.to, wV) : YV(LV, !0),
              pV = [];
            return (TV || kV).to < (wV || LV).from - (TV && wV ? 1 : 0) || kV.widgetLineBreaks > 1 && XV.bottom + VV.defaultLineHeight / 2 < tV.top ? pV.push(nV(cV, XV.bottom, bV, tV.top)) : XV.bottom < tV.top && VV.elementAtHeight((XV.bottom + tV.top) / 2).type == dV.Text && (XV.bottom = tV.top = (XV.bottom + tV.top) / 2), eV(XV).concat(pV).concat(eV(tV))
          }

          function nV(VV, PV, tV, pV) {
            return new Jp(XV, VV - gV.left, PV - gV.top, Math.max(0, tV - VV), pV - PV)
          }

          function eV(VV) {
            let {
              top: XV,
              bottom: PV,
              horizontal: tV
            } = VV, pV = [];
            for (let fV = 0; fV < tV.length; fV += 2) pV.push(nV(tV[fV], XV, tV[fV + 1], PV));
            return pV
          }

          function sV(XV, PV, tV) {
            let pV = 1e9,
              IV = -1e9,
              SV = [];

            function gV(XV, PV, gV, jV, ZV) {
              let kV = VV.coordsAtPos(XV, XV == tV.to ? -2 : 2),
                LV = VV.coordsAtPos(gV, gV == tV.from ? 2 : -2);
              kV && LV && (pV = Math.min(kV.top, LV.top, pV), IV = Math.max(kV.bottom, LV.bottom, IV), ZV == jX.LTR ? SV.push(fV && PV ? cV : kV.left, fV && jV ? bV : LV.right) : SV.push(!fV && jV ? cV : LV.left, !fV && PV ? bV : kV.right))
            }
            let jV = null !== XV && void 0 !== XV ? XV : tV.from,
              ZV = null !== PV && void 0 !== PV ? PV : tV.to;
            for (let fV of VV.HXV)
              if (fV.to > jV && fV.from < ZV)
                for (let tV = Math.max(fV.from, jV), pV = Math.min(fV.to, ZV);;) {
                  let fV = VV.state.doc.lineAt(tV);
                  for (let IV of VV.bidiSpans(fV)) {
                    let VV = IV.from + fV.from,
                      SV = IV.to + fV.from;
                    if (VV >= pV) break;
                    SV > tV && gV(Math.max(VV, tV), null == XV && VV <= jV, Math.min(SV, pV), null == PV && SV >= ZV, IV.dir)
                  }
                  if (tV = fV.to + 1, tV >= pV) break
                }
            return 0 == SV.length && gV(jV, null == XV, ZV, null == PV, VV.textDirection), {
              top: pV,
              bottom: IV,
              horizontal: SV
            }
          }

          function YV(VV, XV) {
            let PV = SV.top + (XV ? VV.top : VV.bottom);
            return {
              top: PV,
              bottom: PV,
              horizontal: []
            }
          }
        }(VV, XV, PV)
      }
    }

    function Np(VV) {
      let XV = VV.scrollDOM.getBoundingClientRect();
      return {
        left: (VV.textDirection == jX.LTR ? XV.left : XV.right - VV.scrollDOM.clientWidth * VV.scaleX) - VV.scrollDOM.scrollLeft * VV.scaleX,
        top: XV.top - VV.scrollDOM.scrollTop * VV.scaleY
      }
    }

    function Rp(VV, XV, PV, tV) {
      let pV = VV.coordsAtPos(XV, 2 * PV);
      if (!pV) return tV;
      let fV = VV.dom.getBoundingClientRect(),
        IV = (pV.top + pV.bottom) / 2,
        SV = VV.posAtCoords({
          x: fV.left + 1,
          y: IV
        }),
        gV = VV.posAtCoords({
          x: fV.right - 1,
          y: IV
        });
      return null == SV || null == gV ? tV : {
        from: Math.max(tV.from, Math.min(SV, gV)),
        to: Math.min(tV.to, Math.max(SV, gV))
      }
    }
    class Mp {
      constructor(VV, XV) {
        this.view = VV, this.layer = XV, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = VV.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), XV.above && this.dom.classList.add("cm-layer-above"), XV.class && this.dom.classList.add(XV.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(VV.state), VV.requestMeasure(this.measureReq), XV.mount && XV.mount(this.dom, VV)
      }
      update(VV) {
        VV.startState.facet(Ap) != VV.state.facet(Ap) && this.setOrder(VV.state), (this.layer.update(VV, this.dom) || VV.geometryChanged) && (this.scale(), VV.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(VV) {
        !1 !== this.layer.updateOnDocViewUpdate && VV.requestMeasure(this.measureReq)
      }
      setOrder(VV) {
        let XV = 0,
          PV = VV.facet(Ap);
        for (; XV < PV.length && PV[XV] != this.layer;) XV++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - XV)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: VV,
          scaleY: XV
        } = this.view;
        VV == this.scaleX && XV == this.scaleY || (this.scaleX = VV, this.scaleY = XV, this.dom.style.transform = `scale(${1/VV}, ${1/XV})`)
      }
      draw(VV) {
        if (VV.length != this.drawn.length || VV.some(((VV, XV) => {
            return PV = VV, tV = this.drawn[XV], !(PV.constructor == tV.constructor && PV.eq(tV));
            var PV, tV
          }))) {
          let XV = this.dom.firstChild,
            PV = 0;
          for (let tV of VV) tV.update && XV && tV.constructor && this.drawn[PV].constructor && tV.update(XV, this.drawn[PV]) ? (XV = XV.nextSibling, PV++) : this.dom.insertBefore(tV.draw(), XV);
          for (; XV;) {
            let VV = XV.nextSibling;
            XV.remove(), XV = VV
          }
          this.drawn = VV, lV.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const Ap = tV.q.define();

    function yp(VV) {
      return [yX.define((XV => new Mp(XV, VV))), Ap.of(VV)]
    }
    const xp = tV.q.define({
      combine: VV => (0, tV.Z)(VV, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (VV, XV) => Math.min(VV, XV),
        drawRangeCursor: (VV, XV) => VV || XV
      })
    });

    function Hp() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [xp.of(VV), Vf, Pf, tf, oX.of(!0)]
    }

    function mp(VV) {
      return VV.startState.facet(xp) != VV.state.facet(xp)
    }
    const Vf = yp({
      above: !0,
      markers(VV) {
        let {
          state: XV
        } = VV, PV = XV.facet(xp), pV = [];
        for (let fV of XV.selection.Lw) {
          let IV = fV == XV.selection.main;
          if (fV.empty || PV.drawRangeCursor && !(IV && lV.ios && PV.iosSelectionHandles)) {
            let XV = IV ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              PV = fV.empty ? fV : tV.i.cursor(fV.head, fV.assoc);
            for (let tV of Jp.forRange(VV, XV, PV)) pV.push(tV)
          }
        }
        return pV
      },
      update(VV, XV) {
        VV.transactions.some((VV => VV.selection)) && (XV.style.animationName = "cm-blink" == XV.style.animationName ? "cm-blink2" : "cm-blink");
        let PV = mp(VV);
        return PV && Xf(VV.state, XV), VV.docChanged || VV.selectionSet || PV
      },
      mount(VV, XV) {
        Xf(XV.state, VV)
      },
      class: "cm-cursorLayer"
    });

    function Xf(VV, XV) {
      XV.style.animationDuration = VV.facet(xp).cursorBlinkRate + "ms"
    }
    const Pf = yp({
        above: !1,
        markers(VV) {
          let XV = [],
            {
              main: PV,
              Lw: pV
            } = VV.state.selection;
          for (let tV of pV)
            if (!tV.empty)
              for (let PV of Jp.forRange(VV, "cm-selectionBackground", tV)) XV.push(PV);
          if (lV.ios && !PV.empty && VV.state.facet(xp).iosSelectionHandles) {
            for (let pV of Jp.forRange(VV, "cm-selectionHandle cm-selectionHandle-start", tV.i.cursor(PV.from, 1))) XV.push(pV);
            for (let pV of Jp.forRange(VV, "cm-selectionHandle cm-selectionHandle-end", tV.i.cursor(PV.to, 1))) XV.push(pV)
          }
          return XV
        },
        update: (VV, XV) => VV.docChanged || VV.selectionSet || VV.viewportChanged || mp(VV),
        class: "cm-selectionLayer"
      }),
      tf = tV.v.highest(Fp.theme({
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
      pf = tV.I.define({
        map: (VV, XV) => null == VV ? null : XV.mapPos(VV)
      }),
      ff = tV.M.define({
        create: () => null,
        update: (VV, XV) => (null != VV && (VV = XV.changes.mapPos(VV)), XV.effects.reduce(((VV, XV) => XV.is(pf) ? XV.value : VV), VV))
      }),
      If = yX.fromClass(class {
        constructor(VV) {
          this.view = VV, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(VV) {
          var XV;
          let PV = VV.state.field(ff);
          null == PV ? null != this.cursor && (null === (XV = this.cursor) || void 0 === XV || XV.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (VV.startState.field(ff) != PV || VV.docChanged || VV.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: VV
          } = this, XV = VV.state.field(ff), PV = null != XV && VV.coordsAtPos(XV);
          if (!PV) return null;
          let tV = VV.scrollDOM.getBoundingClientRect();
          return {
            left: PV.left - tV.left + VV.scrollDOM.scrollLeft * VV.scaleX,
            top: PV.top - tV.top + VV.scrollDOM.scrollTop * VV.scaleY,
            height: PV.bottom - PV.top
          }
        }
        drawCursor(VV) {
          if (this.cursor) {
            let {
              scaleX: XV,
              scaleY: PV
            } = this.view;
            VV ? (this.cursor.style.left = VV.left / XV + "px", this.cursor.style.top = VV.top / PV + "px", this.cursor.style.height = VV.height / PV + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(VV) {
          this.view.state.field(ff) != VV && this.view.dispatch({
            effects: pf.of(VV)
          })
        }
      }, {
        eventObservers: {
          dragover(VV) {
            this.setDropPos(this.view.posAtCoords({
              x: VV.clientX,
              y: VV.clientY
            }))
          },
          dragleave(VV) {
            VV.target != this.view.contentDOM && this.view.contentDOM.contains(VV.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function Sf() {
      return [ff, If]
    }

    function gf(VV, XV, PV, tV, pV) {
      XV.lastIndex = 0;
      for (let fV, IV = VV.iterRange(PV, tV), SV = PV; !IV.next().done; SV += IV.value.length)
        if (!IV.lineBreak)
          for (; fV = XV.exec(IV.value);) pV(SV + fV.index, fV)
    }
    class jf {
      constructor(VV) {
        const {
          regexp: XV,
          decoration: PV,
          decorate: tV,
          boundary: pV,
          maxLength: fV = 1e3
        } = VV;
        if (!XV.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = XV, tV) this.addMatch = (VV, XV, PV, pV) => tV(pV, PV, PV + VV[0].length, VV, XV);
        else if ("function" == typeof PV) this.addMatch = (VV, XV, tV, pV) => {
          let fV = PV(VV, XV, tV);
          fV && pV(tV, tV + VV[0].length, fV)
        };
        else {
          if (!PV) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (VV, XV, tV, pV) => pV(tV, tV + VV[0].length, PV)
        }
        this.boundary = pV, this.maxLength = fV
      }
      createDeco(VV) {
        let XV = new tV.z,
          PV = XV.add.bind(XV);
        for (let {
            from: tV,
            to: pV
          }
          of
          function(VV, XV) {
            let PV = VV.HXV;
            if (1 == PV.length && PV[0].from == VV.viewport.from && PV[0].to == VV.viewport.to) return PV;
            let tV = [];
            for (let {
                from: pV,
                to: fV
              }
              of PV) pV = Math.max(VV.state.doc.lineAt(pV).from, pV - XV), fV = Math.min(VV.state.doc.lineAt(fV).to, fV + XV), tV.length && tV[tV.length - 1].to >= pV ? tV[tV.length - 1].to = fV : tV.push({
              from: pV,
              to: fV
            });
            return tV
          }(VV, this.maxLength)) gf(VV.state.doc, this.regexp, tV, pV, ((XV, tV) => this.addMatch(tV, VV, XV, PV)));
        return XV.finish()
      }
      updateDeco(VV, XV) {
        let PV = 1e9,
          tV = -1;
        return VV.docChanged && VV.changes.iterChanges(((XV, pV, fV, IV) => {
          IV >= VV.view.viewport.from && fV <= VV.view.viewport.to && (PV = Math.min(fV, PV), tV = Math.max(IV, tV))
        })), VV.viewportMoved || tV - PV > 1e3 ? this.createDeco(VV.view) : tV > -1 ? this.updateRange(VV.view, XV.map(VV.changes), PV, tV) : XV
      }
      updateRange(VV, XV, PV, tV) {
        for (let pV of VV.HXV) {
          let fV = Math.max(pV.from, PV),
            IV = Math.min(pV.to, tV);
          if (IV >= fV) {
            let PV = VV.state.doc.lineAt(fV),
              tV = PV.to < IV ? VV.state.doc.lineAt(IV) : PV,
              SV = Math.max(pV.from, PV.from),
              gV = Math.min(pV.to, tV.to);
            if (this.boundary) {
              for (; fV > PV.from; fV--)
                if (this.boundary.test(PV.text[fV - 1 - PV.from])) {
                  SV = fV;
                  break
                } for (; IV < tV.to; IV++)
                if (this.boundary.test(tV.text[IV - tV.from])) {
                  gV = IV;
                  break
                }
            }
            let jV, ZV = [],
              cV = (VV, XV, PV) => ZV.push(PV.range(VV, XV));
            if (PV == tV)
              for (this.regexp.lastIndex = SV - PV.from;
                (jV = this.regexp.exec(PV.text)) && jV.index < gV - PV.from;) this.addMatch(jV, VV, jV.index + PV.from, cV);
            else gf(VV.state.doc, this.regexp, SV, gV, ((XV, PV) => this.addMatch(PV, VV, XV, cV)));
            XV = XV.update({
              filterFrom: SV,
              filterTo: gV,
              filter: (VV, XV) => VV < SV || XV > gV,
              add: ZV
            })
          }
        }
        return XV
      }
    }
    const Zf = null != /x/.unicode ? "gu" : "g",
      bf = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", Zf),
      kf = {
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
    let Lf = null;
    const Tf = tV.q.define({
      combine(VV) {
        let XV = (0, tV.Z)(VV, {
          render: null,
          specialChars: bf,
          addSpecialChars: null
        });
        return (XV.replaceTabs = ! function() {
          var VV;
          if (null == Lf && "undefined" != typeof document && document.body) {
            let XV = document.body.style;
            Lf = null != (null !== (VV = XV.tabSize) && void 0 !== VV ? VV : XV.MozTabSize)
          }
          return Lf || !1
        }()) && (XV.specialChars = new RegExp("\t|" + XV.specialChars.source, Zf)), XV.addSpecialChars && (XV.specialChars = new RegExp(XV.specialChars.source + "|" + XV.addSpecialChars.source, Zf)), XV
      }
    });

    function wf() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Tf.of(VV), nf || (nf = yX.fromClass(class {
        constructor(VV) {
          this.view = VV, this.UX = aV.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(VV.state.facet(Tf)), this.UX = this.decorator.createDeco(VV)
        }
        makeDecorator(VV) {
          return new jf({
            regexp: VV.specialChars,
            decoration: (XV, PV, pV) => {
              let {
                doc: fV
              } = PV.state, IV = (0, tV.V)(XV[0], 0);
              if (9 == IV) {
                let VV = fV.lineAt(pV),
                  XV = PV.state.tabSize,
                  IV = (0, tV.bb)(VV.text, XV, pV - VV.from);
                return aV.replace({
                  widget: new sf((XV - IV % XV) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[IV] || (this.decorationCache[IV] = aV.replace({
                widget: new ef(VV, IV)
              }))
            },
            boundary: VV.replaceTabs ? void 0 : /[^]/
          })
        }
        update(VV) {
          let XV = VV.state.facet(Tf);
          VV.startState.facet(Tf) != XV ? (this.decorator = this.makeDecorator(XV), this.UX = this.decorator.createDeco(VV.view)) : this.UX = this.decorator.updateDeco(VV, this.UX)
        }
      }, {
        UX: VV => VV.UX
      }))]
    }
    let nf = null;
    class ef extends WV {
      constructor(VV, XV) {
        super(), this.options = VV, this.code = XV
      }
      eq(VV) {
        return VV.code == this.code
      }
      toDOM(VV) {
        let XV = function(VV) {
            return VV >= 32 ? "\u2022" : 10 == VV ? "\u2424" : String.fromCharCode(9216 + VV)
          }(this.code),
          PV = VV.state.phrase("Control character") + " " + (kf[this.code] || "0x" + this.code.toString(16)),
          tV = this.options.render && this.options.render(this.code, PV, XV);
        if (tV) return tV;
        let pV = document.createElement("span");
        return pV.textContent = XV, pV.title = PV, pV.setAttribute("aria-label", PV), pV.className = "cm-specialChar", pV
      }
      ignoreEvent() {
        return !1
      }
    }
    class sf extends WV {
      constructor(VV) {
        super(), this.width = VV
      }
      eq(VV) {
        return VV.width == this.width
      }
      toDOM() {
        let VV = document.createElement("span");
        return VV.textContent = "\t", VV.className = "cm-tab", VV.style.width = this.width + "px", VV
      }
      ignoreEvent() {
        return !1
      }
    }

    function Yf() {
      return Cf
    }
    const Uf = aV.line({
        class: "cm-activeLine"
      }),
      Cf = yX.fromClass(class {
        constructor(VV) {
          this.UX = this.getDeco(VV)
        }
        update(VV) {
          (VV.docChanged || VV.selectionSet) && (this.UX = this.getDeco(VV.view))
        }
        getDeco(VV) {
          let XV = -1,
            PV = [];
          for (let tV of VV.state.selection.Lw) {
            let pV = VV.lineBlockAt(tV.head);
            pV.from > XV && (PV.push(Uf.range(pV.from)), XV = pV.from)
          }
          return aV.set(PV)
        }
      }, {
        UX: VV => VV.UX
      });
    class lf extends WV {
      constructor(VV) {
        super(), this.content = VV
      }
      toDOM(VV) {
        let XV = document.createElement("span");
        return XV.className = "cm-placeholder", XV.style.pointerEvents = "none", XV.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(VV) : this.content.cloneNode(!0)), XV.setAttribute("aria-hidden", "true"), XV
      }
      coordsAt(VV) {
        let XV = VV.firstChild ? qV(VV.firstChild) : [];
        if (!XV.length) return null;
        let PV = window.getComputedStyle(VV.parentNode),
          tV = AV(XV[0], "rtl" != PV.direction),
          pV = parseInt(PV.lineHeight);
        return tV.bottom - tV.top > 1.5 * pV ? {
          left: tV.left,
          right: tV.right,
          top: tV.top,
          bottom: tV.top + pV
        } : tV
      }
      ignoreEvent() {
        return !1
      }
    }

    function Ef(VV) {
      let XV = yX.fromClass(class {
        constructor(XV) {
          this.view = XV, this.placeholder = VV ? aV.set([aV.widget({
            widget: new lf(VV),
            side: 1
          }).range(0)]) : aV.none
        }
        get UX() {
          return this.view.state.doc.length ? aV.none : this.placeholder
        }
      }, {
        UX: VV => VV.UX
      });
      return "string" == typeof VV ? [XV, Fp.contentAttributes.of({
        "aria-placeholder": VV
      })] : XV
    }
    const Of = 2e3;

    function Ff(VV, XV) {
      let PV = VV.posAtCoords({
          x: XV.clientX,
          y: XV.clientY
        }, !1),
        pV = VV.state.doc.lineAt(PV),
        fV = PV - pV.from,
        IV = fV > Of ? -1 : fV == pV.length ? function(VV, XV) {
          let PV = VV.coordsAtPos(VV.viewport.from);
          return PV ? Math.round(Math.abs((PV.left - XV) / VV.defaultCharacterWidth)) : -1
        }(VV, XV.clientX) : (0, tV.bb)(pV.text, VV.state.tabSize, PV - pV.from);
      return {
        line: pV.number,
        col: IV,
        off: fV
      }
    }

    function Kf(VV, XV) {
      let PV = Ff(VV, XV),
        pV = VV.state.selection;
      return PV ? {
        update(VV) {
          if (VV.docChanged) {
            let XV = VV.changes.mapPos(VV.startState.doc.line(PV.line).from),
              tV = VV.state.doc.lineAt(XV);
            PV = {
              line: tV.number,
              col: PV.col,
              off: Math.min(PV.off, tV.length)
            }, pV = pV.map(VV.changes)
          }
        },
        get(XV, fV, IV) {
          let SV = Ff(VV, XV);
          if (!SV) return pV;
          let gV = function(VV, XV, PV) {
            let pV = Math.min(XV.line, PV.line),
              fV = Math.max(XV.line, PV.line),
              IV = [];
            if (XV.off > Of || PV.off > Of || XV.col < 0 || PV.col < 0) {
              let SV = Math.min(XV.off, PV.off),
                gV = Math.max(XV.off, PV.off);
              for (let XV = pV; XV <= fV; XV++) {
                let PV = VV.doc.line(XV);
                PV.length <= gV && IV.push(tV.i.range(PV.from + SV, PV.to + gV))
              }
            } else {
              let SV = Math.min(XV.col, PV.col),
                gV = Math.max(XV.col, PV.col);
              for (let XV = pV; XV <= fV; XV++) {
                let PV = VV.doc.line(XV),
                  pV = (0, tV.gb)(PV.text, SV, VV.tabSize, !0);
                if (pV < 0) IV.push(tV.i.cursor(PV.to));
                else {
                  let XV = (0, tV.gb)(PV.text, gV, VV.tabSize);
                  IV.push(tV.i.range(PV.from + pV, PV.from + XV))
                }
              }
            }
            return IV
          }(VV.state, PV, SV);
          return gV.length ? IV ? tV.i.create(gV.concat(pV.Lw)) : tV.i.create(gV) : pV
        }
      } : null
    }

    function rf(VV) {
      let XV = (null === VV || void 0 === VV ? void 0 : VV.eventFilter) || (VV => VV.altKey && 0 == VV.button);
      return Fp.mouseSelectionStyle.of(((VV, PV) => XV(PV) ? Kf(VV, PV) : null))
    }
    const Wf = {
        Alt: [18, VV => !!VV.altKey],
        Control: [17, VV => !!VV.ctrlKey],
        Shift: [16, VV => !!VV.shiftKey],
        Meta: [91, VV => !!VV.metaKey]
      },
      df = {
        style: "cursor: crosshair"
      };

    function af() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [XV, PV] = Wf[VV.key || "Alt"],
        tV = yX.fromClass(class {
          constructor(VV) {
            this.view = VV, this.isDown = !1
          }
          set(VV) {
            this.isDown != VV && (this.isDown = VV, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(VV) {
              this.set(VV.keyCode == XV || PV(VV))
            },
            keyup(VV) {
              VV.keyCode != XV && PV(VV) || this.set(!1)
            },
            mousemove(VV) {
              this.set(PV(VV))
            }
          }
        });
      return [tV, Fp.contentAttributes.of((VV => {
        var XV;
        return (null === (XV = VV.plugin(tV)) || void 0 === XV ? void 0 : XV.isDown) ? df : null
      }))]
    }
    const zf = "-10000px";
    class uf {
      constructor(VV, XV, PV, tV) {
        this.facet = XV, this.createTooltipView = PV, this.removeTooltipView = tV, this.input = VV.state.facet(XV), this.tooltips = this.input.filter((VV => VV));
        let pV = null;
        this.tooltipViews = this.tooltips.map((VV => pV = PV(VV, pV)))
      }
      update(VV, XV) {
        var PV;
        let tV = VV.state.facet(this.facet),
          pV = tV.filter((VV => VV));
        if (tV === this.input) {
          for (let XV of this.tooltipViews) XV.update && XV.update(VV);
          return !1
        }
        let fV = [],
          IV = XV ? [] : null;
        for (let SV = 0; SV < pV.length; SV++) {
          let PV = pV[SV],
            tV = -1;
          if (PV) {
            for (let VV = 0; VV < this.tooltips.length; VV++) {
              let XV = this.tooltips[VV];
              XV && XV.create == PV.create && (tV = VV)
            }
            if (tV < 0) fV[SV] = this.createTooltipView(PV, SV ? fV[SV - 1] : null), IV && (IV[SV] = !!PV.above);
            else {
              let PV = fV[SV] = this.tooltipViews[tV];
              IV && (IV[SV] = XV[tV]), PV.update && PV.update(VV)
            }
          }
        }
        for (let SV of this.tooltipViews) fV.indexOf(SV) < 0 && (this.removeTooltipView(SV), null === (PV = SV.destroy) || void 0 === PV || PV.call(SV));
        return XV && (IV.forEach(((VV, PV) => XV[PV] = VV)), XV.length = IV.length), this.input = tV, this.tooltips = pV, this.tooltipViews = fV, !0
      }
    }

    function vf(VV) {
      let XV = VV.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: XV.clientHeight,
        right: XV.clientWidth
      }
    }
    const Df = tV.q.define({
        combine: VV => {
          var XV, PV, tV;
          return {
            position: lV.ios ? "absolute" : (null === (XV = VV.find((VV => VV.position))) || void 0 === XV ? void 0 : XV.position) || "fixed",
            parent: (null === (PV = VV.find((VV => VV.parent))) || void 0 === PV ? void 0 : PV.parent) || null,
            tooltipSpace: (null === (tV = VV.find((VV => VV.tooltipSpace))) || void 0 === tV ? void 0 : tV.tooltipSpace) || vf
          }
        }
      }),
      Bf = new WeakMap,
      Qf = yX.fromClass(class {
        constructor(VV) {
          this.view = VV, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let XV = VV.state.facet(Df);
          this.position = XV.position, this.parent = XV.parent, this.classes = VV.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new uf(VV, Gf, ((VV, XV) => this.createTooltip(VV, XV)), (VV => {
            this.resizeObserver && this.resizeObserver.unobserve(VV.dom), VV.dom.remove()
          })), this.above = this.manager.tooltips.map((VV => !!VV.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((VV => {
            Date.now() > this.lastTransaction - 50 && VV.length > 0 && VV[VV.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), VV.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let VV of this.manager.tooltipViews) this.intersectionObserver.observe(VV.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(VV) {
          VV.transactions.length && (this.lastTransaction = Date.now());
          let XV = this.manager.update(VV, this.above);
          XV && this.observeIntersection();
          let PV = XV || VV.geometryChanged,
            tV = VV.state.facet(Df);
          if (tV.position != this.position && !this.madeAbsolute) {
            this.position = tV.position;
            for (let VV of this.manager.tooltipViews) VV.dom.style.position = this.position;
            PV = !0
          }
          if (tV.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = tV.parent, this.createContainer();
            for (let VV of this.manager.tooltipViews) this.container.appendChild(VV.dom);
            PV = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          PV && this.maybeMeasure()
        }
        createTooltip(VV, XV) {
          let PV = VV.create(this.view),
            tV = XV ? XV.dom : null;
          if (PV.dom.classList.add("cm-tooltip"), VV.arrow && !PV.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let VV = document.createElement("div");
            VV.className = "cm-tooltip-arrow", PV.dom.appendChild(VV)
          }
          return PV.dom.style.position = this.position, PV.dom.style.top = zf, PV.dom.style.left = "0px", this.container.insertBefore(PV.dom, tV), PV.mount && PV.mount(this.view), this.resizeObserver && this.resizeObserver.observe(PV.dom), PV
        }
        destroy() {
          var VV, XV, PV;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let tV of this.manager.tooltipViews) tV.dom.remove(), null === (VV = tV.destroy) || void 0 === VV || VV.call(tV);
          this.parent && this.container.remove(), null === (XV = this.resizeObserver) || void 0 === XV || XV.disconnect(), null === (PV = this.intersectionObserver) || void 0 === PV || PV.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let VV = 1,
            XV = 1,
            PV = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: VV
            } = this.manager.tooltipViews[0];
            if (lV.safari) {
              let XV = VV.getBoundingClientRect();
              PV = Math.abs(XV.top + 1e4) > 1 || Math.abs(XV.left) > 1
            } else PV = !!VV.offsetParent && VV.offsetParent != this.container.ownerDocument.body
          }
          if (PV || "absolute" == this.position)
            if (this.parent) {
              let PV = this.parent.getBoundingClientRect();
              PV.width && PV.height && (VV = PV.width / this.parent.offsetWidth, XV = PV.height / this.parent.offsetHeight)
            } else({
              scaleX: VV,
              scaleY: XV
            } = this.view.viewState);
          let tV = this.view.scrollDOM.getBoundingClientRect(),
            pV = SP(this.view);
          return {
            visible: {
              left: tV.left + pV.left,
              top: tV.top + pV.top,
              right: tV.right - pV.right,
              bottom: tV.bottom - pV.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((VV, XV) => {
              let PV = this.manager.tooltipViews[XV];
              return PV.getCoords ? PV.getCoords(VV.pos) : this.view.coordsAtPos(VV.pos)
            })),
            size: this.manager.tooltipViews.map((VV => {
              let {
                dom: XV
              } = VV;
              return XV.getBoundingClientRect()
            })),
            space: this.view.state.facet(Df).tooltipSpace(this.view),
            scaleX: VV,
            scaleY: XV,
            makeAbsolute: PV
          }
        }
        writeMeasure(VV) {
          var XV;
          if (VV.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let VV of this.manager.tooltipViews) VV.dom.style.position = "absolute"
          }
          let {
            visible: PV,
            space: tV,
            scaleX: pV,
            scaleY: fV
          } = VV, IV = [];
          for (let SV = 0; SV < this.manager.tooltips.length; SV++) {
            let gV = this.manager.tooltips[SV],
              jV = this.manager.tooltipViews[SV],
              {
                dom: ZV
              } = jV,
              cV = VV.pos[SV],
              bV = VV.size[SV];
            if (!cV || !1 !== gV.clip && (cV.bottom <= Math.max(PV.top, tV.top) || cV.top >= Math.min(PV.bottom, tV.bottom) || cV.right < Math.max(PV.left, tV.left) - .1 || cV.left > Math.min(PV.right, tV.right) + .1)) {
              ZV.style.top = zf;
              continue
            }
            let kV = gV.arrow ? jV.dom.querySelector(".cm-tooltip-arrow") : null,
              LV = kV ? 7 : 0,
              TV = bV.right - bV.left,
              wV = null !== (XV = Bf.get(jV)) && void 0 !== XV ? XV : bV.bottom - bV.top,
              nV = jV.offset || qf,
              eV = this.view.textDirection == jX.LTR,
              sV = bV.width > tV.right - tV.left ? eV ? tV.left : tV.right - bV.width : eV ? Math.max(tV.left, Math.min(cV.left - (kV ? 14 : 0) + nV.x, tV.right - TV)) : Math.min(Math.max(tV.left, cV.left - TV + (kV ? 14 : 0) - nV.x), tV.right - TV),
              YV = this.above[SV];
            !gV.strictSide && (YV ? cV.top - wV - LV - nV.y < tV.top : cV.bottom + wV + LV + nV.y > tV.bottom) && YV == tV.bottom - cV.bottom > cV.top - tV.top && (YV = this.above[SV] = !YV);
            let UV = (YV ? cV.top - tV.top : tV.bottom - cV.bottom) - LV;
            if (UV < wV && !1 !== jV.resize) {
              if (UV < this.view.defaultLineHeight) {
                ZV.style.top = zf;
                continue
              }
              Bf.set(jV, wV), ZV.style.height = (wV = UV) / fV + "px"
            } else ZV.style.height && (ZV.style.height = "");
            let CV = YV ? cV.top - wV - LV - nV.y : cV.bottom + LV + nV.y,
              lV = sV + TV;
            if (!0 !== jV.overlap)
              for (let VV of IV) VV.left < lV && VV.right > sV && VV.top < CV + wV && VV.bottom > CV && (CV = YV ? VV.top - wV - 2 - LV : VV.bottom + LV + 2);
            if ("absolute" == this.position ? (ZV.style.top = (CV - VV.parent.top) / fV + "px", of(ZV, (sV - VV.parent.left) / pV)) : (ZV.style.top = CV / fV + "px", of(ZV, sV / pV)), kV) {
              let VV = cV.left + (eV ? nV.x : -nV.x) - (sV + 14 - 7);
              kV.style.left = VV / pV + "px"
            }!0 !== jV.overlap && IV.push({
              left: sV,
              top: CV,
              right: lV,
              bottom: CV + wV
            }), ZV.classList.toggle("cm-tooltip-above", YV), ZV.classList.toggle("cm-tooltip-below", !YV), jV.positioned && jV.positioned(VV.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let VV of this.manager.tooltipViews) VV.dom.style.top = zf
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function of(VV, XV) {
      let PV = parseInt(VV.style.left, 10);
      (isNaN(PV) || Math.abs(XV - PV) > 1) && (VV.style.left = XV + "px")
    }
    const hf = Fp.baseTheme({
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
      qf = {
        x: 0,
        y: 0
      },
      Gf = tV.q.define({
        enables: [Qf, hf]
      }),
      Jf = tV.q.define({
        combine: VV => VV.reduce(((VV, XV) => VV.concat(XV)), [])
      });
    class Nf {
      static create(VV) {
        return new Nf(VV)
      }
      constructor(VV) {
        this.view = VV, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new uf(VV, Jf, ((VV, XV) => this.createHostedView(VV, XV)), (VV => VV.dom.remove()))
      }
      createHostedView(VV, XV) {
        let PV = VV.create(this.view);
        return PV.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(PV.dom, XV ? XV.dom.nextSibling : this.dom.firstChild), this.mounted && PV.mount && PV.mount(this.view), PV
      }
      mount(VV) {
        for (let XV of this.manager.tooltipViews) XV.mount && XV.mount(VV);
        this.mounted = !0
      }
      positioned(VV) {
        for (let XV of this.manager.tooltipViews) XV.positioned && XV.positioned(VV)
      }
      update(VV) {
        this.manager.update(VV)
      }
      destroy() {
        var VV;
        for (let XV of this.manager.tooltipViews) null === (VV = XV.destroy) || void 0 === VV || VV.call(XV)
      }
      passProp(VV) {
        let XV;
        for (let PV of this.manager.tooltipViews) {
          let tV = PV[VV];
          if (void 0 !== tV)
            if (void 0 === XV) XV = tV;
            else if (XV !== tV) return
        }
        return XV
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
    const Rf = Gf.compute([Jf], (VV => {
      let XV = VV.facet(Jf);
      return 0 === XV.length ? null : {
        pos: Math.min(...XV.map((VV => VV.pos))),
        end: Math.max(...XV.map((VV => {
          var XV;
          return null !== (XV = VV.end) && void 0 !== XV ? XV : VV.pos
        }))),
        create: Nf.create,
        above: XV[0].above,
        arrow: XV.some((VV => VV.arrow))
      }
    }));
    class Mf {
      constructor(VV, XV, PV, tV, pV) {
        this.view = VV, this.source = XV, this.field = PV, this.setHover = tV, this.hoverTime = pV, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: VV.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), VV.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), VV.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let VV = Date.now() - this.lastMove.time;
        VV < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - VV) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: VV,
          lastMove: XV
        } = this, PV = VV.docView.tile.nearest(XV.target);
        if (!PV) return;
        let tV, pV = 1;
        if (PV.isWidget()) tV = PV.posAtStart;
        else {
          if (tV = VV.posAtCoords(XV), null == tV) return;
          let PV = VV.coordsAtPos(tV);
          if (!PV || XV.y < PV.top || XV.y > PV.bottom || XV.x < PV.left - VV.defaultCharacterWidth || XV.x > PV.right + VV.defaultCharacterWidth) return;
          let fV = VV.bidiSpans(VV.state.doc.lineAt(tV)).find((VV => VV.from <= tV && VV.to >= tV)),
            IV = fV && fV.dir == jX.RTL ? -1 : 1;
          pV = XV.x < PV.left ? -IV : IV
        }
        let fV = this.source(VV, tV, pV);
        if (null === fV || void 0 === fV ? void 0 : fV.then) {
          let XV = this.pending = {
            pos: tV
          };
          fV.then((PV => {
            this.pending == XV && (this.pending = null, !PV || Array.isArray(PV) && !PV.length || VV.dispatch({
              effects: this.setHover.of(Array.isArray(PV) ? PV : [PV])
            }))
          }), (XV => NX(VV.state, XV, "hover tooltip")))
        } else !fV || Array.isArray(fV) && !fV.length || VV.dispatch({
          effects: this.setHover.of(Array.isArray(fV) ? fV : [fV])
        })
      }
      get tooltip() {
        let VV = this.view.plugin(Qf),
          XV = VV ? VV.manager.tooltips.findIndex((VV => VV.create == Nf.create)) : -1;
        return XV > -1 ? VV.manager.tooltipViews[XV] : null
      }
      mousemove(VV) {
        var XV, PV;
        this.lastMove = {
          x: VV.clientX,
          y: VV.clientY,
          target: VV.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: tV,
          tooltip: pV
        } = this;
        if (tV.length && pV && ! function(VV, XV) {
            let PV, {
              left: tV,
              right: pV,
              top: fV,
              bottom: IV
            } = VV.getBoundingClientRect();
            if (PV = VV.querySelector(".cm-tooltip-arrow")) {
              let VV = PV.getBoundingClientRect();
              fV = Math.min(VV.top, fV), IV = Math.max(VV.bottom, IV)
            }
            return XV.clientX >= tV - Af && XV.clientX <= pV + Af && XV.clientY >= fV - Af && XV.clientY <= IV + Af
          }(pV.dom, VV) || this.pending) {
          let {
            pos: pV
          } = tV[0] || this.pending, fV = null !== (PV = null === (XV = tV[0]) || void 0 === XV ? void 0 : XV.end) && void 0 !== PV ? PV : pV;
          (pV == fV ? this.view.posAtCoords(this.lastMove) == pV : function(VV, XV, PV, tV, pV) {
            let fV = VV.scrollDOM.getBoundingClientRect(),
              IV = VV.documentTop + VV.documentPadding.top + VV.contentHeight;
            if (fV.left > tV || fV.right < tV || fV.top > pV || Math.min(fV.bottom, IV) < pV) return !1;
            let SV = VV.posAtCoords({
              x: tV,
              y: pV
            }, !1);
            return SV >= XV && SV <= PV
          }(this.view, pV, fV, VV.clientX, VV.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(VV) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: XV
        } = this;
        if (XV.length) {
          let {
            tooltip: XV
          } = this;
          XV && XV.dom.contains(VV.relatedTarget) ? this.watchTooltipLeave(XV.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(VV) {
        let XV = PV => {
          VV.removeEventListener("mouseleave", XV), this.active.length && !this.view.dom.contains(PV.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        VV.addEventListener("mouseleave", XV)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const Af = 4;

    function yf(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        PV = tV.I.define(),
        pV = tV.M.define({
          create: () => [],
          update(VV, pV) {
            if (VV.length && (XV.hideOnChange && (pV.docChanged || pV.selection) ? VV = [] : XV.hideOn && (VV = VV.filter((VV => !XV.hideOn(pV, VV)))), pV.docChanged)) {
              let XV = [];
              for (let PV of VV) {
                let VV = pV.changes.mapPos(PV.pos, -1, tV.r.TrackDel);
                if (null != VV) {
                  let tV = Object.assign(Object.create(null), PV);
                  tV.pos = VV, null != tV.end && (tV.end = pV.changes.mapPos(tV.end)), XV.push(tV)
                }
              }
              VV = XV
            }
            for (let XV of pV.effects) XV.is(PV) && (VV = XV.value), XV.is(Hf) && (VV = []);
            return VV
          },
          provide: VV => Jf.from(VV)
        });
      return {
        active: pV,
        extension: [pV, yX.define((tV => new Mf(tV, VV, pV, PV, XV.hoverTime || 300))), Rf]
      }
    }

    function xf(VV, XV) {
      let PV = VV.plugin(Qf);
      if (!PV) return null;
      let tV = PV.manager.tooltips.indexOf(XV);
      return tV < 0 ? null : PV.manager.tooltipViews[tV]
    }
    const Hf = tV.I.define();
    const mf = tV.q.define({
      combine(VV) {
        let XV, PV;
        for (let tV of VV) XV = XV || tV.topContainer, PV = PV || tV.bottomContainer;
        return {
          topContainer: XV,
          bottomContainer: PV
        }
      }
    });

    function VI(VV, XV) {
      let PV = VV.plugin(XI),
        tV = PV ? PV.specs.indexOf(XV) : -1;
      return tV > -1 ? PV.panels[tV] : null
    }
    const XI = yX.fromClass(class {
      constructor(VV) {
        this.input = VV.state.facet(pI), this.specs = this.input.filter((VV => VV)), this.panels = this.specs.map((XV => XV(VV)));
        let XV = VV.state.facet(mf);
        this.top = new PI(VV, !0, XV.topContainer), this.bottom = new PI(VV, !1, XV.bottomContainer), this.top.sync(this.panels.filter((VV => VV.top))), this.bottom.sync(this.panels.filter((VV => !VV.top)));
        for (let PV of this.panels) PV.dom.classList.add("cm-panel"), PV.mount && PV.mount()
      }
      update(VV) {
        let XV = VV.state.facet(mf);
        this.top.container != XV.topContainer && (this.top.sync([]), this.top = new PI(VV.view, !0, XV.topContainer)), this.bottom.container != XV.bottomContainer && (this.bottom.sync([]), this.bottom = new PI(VV.view, !1, XV.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let PV = VV.state.facet(pI);
        if (PV != this.input) {
          let XV = PV.filter((VV => VV)),
            tV = [],
            pV = [],
            fV = [],
            IV = [];
          for (let PV of XV) {
            let XV, SV = this.specs.indexOf(PV);
            SV < 0 ? (XV = PV(VV.view), IV.push(XV)) : (XV = this.panels[SV], XV.update && XV.update(VV)), tV.push(XV), (XV.top ? pV : fV).push(XV)
          }
          this.specs = XV, this.panels = tV, this.top.sync(pV), this.bottom.sync(fV);
          for (let VV of IV) VV.dom.classList.add("cm-panel"), VV.mount && VV.mount()
        } else
          for (let tV of this.panels) tV.update && tV.update(VV)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: VV => Fp.scrollMargins.of((XV => {
        let PV = XV.plugin(VV);
        return PV && {
          top: PV.top.scrollMargin(),
          bottom: PV.bottom.scrollMargin()
        }
      }))
    });
    class PI {
      constructor(VV, XV, PV) {
        this.view = VV, this.top = XV, this.container = PV, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(VV) {
        for (let XV of this.panels) XV.destroy && VV.indexOf(XV) < 0 && XV.destroy();
        this.panels = VV, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let VV = this.container || this.view.dom;
          VV.insertBefore(this.dom, this.top ? VV.firstChild : null)
        }
        let VV = this.dom.firstChild;
        for (let XV of this.panels)
          if (XV.dom.parentNode == this.dom) {
            for (; VV != XV.dom;) VV = tI(VV);
            VV = VV.nextSibling
          } else this.dom.insertBefore(XV.dom, VV);
        for (; VV;) VV = tI(VV)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let VV of this.classes.split(" ")) VV && this.container.classList.remove(VV);
          for (let VV of (this.classes = this.view.themeClasses).split(" ")) VV && this.container.classList.add(VV)
        }
      }
    }

    function tI(VV) {
      let XV = VV.nextSibling;
      return VV.remove(), XV
    }
    const pI = tV.q.define({
      enables: XI
    });

    function fI(VV, XV) {
      let PV, pV = new Promise((VV => PV = VV)),
        fV = VV => function(VV, XV, PV) {
          let tV = XV.content ? XV.content(VV, (() => IV(null))) : null;
          if (!tV) {
            if (tV = (0, cV.d)("form"), XV.input) {
              let VV = (0, cV.d)("input", XV.input);
              /^(text|password|number|email|tel|url)$/.test(VV.type) && VV.classList.add("cm-textfield"), VV.name || (VV.name = "input"), tV.appendChild((0, cV.d)("label", (XV.label || "") + ": ", VV))
            } else tV.appendChild(document.createTextNode(XV.label || ""));
            tV.appendChild(document.createTextNode(" ")), tV.appendChild((0, cV.d)("button", {
              class: "cm-button",
              type: "submit"
            }, XV.submitLabel || "OK"))
          }
          let pV = "FORM" == tV.nodeName ? [tV] : tV.querySelectorAll("form");
          for (let SV = 0; SV < pV.length; SV++) {
            let VV = pV[SV];
            VV.addEventListener("keydown", (XV => {
              27 == XV.keyCode ? (XV.preventDefault(), IV(null)) : 13 == XV.keyCode && (XV.preventDefault(), IV(VV))
            })), VV.addEventListener("submit", (XV => {
              XV.preventDefault(), IV(VV)
            }))
          }
          let fV = (0, cV.d)("div", tV, (0, cV.d)("button", {
            onclick: () => IV(null),
            "aria-label": VV.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          XV.class && (fV.className = XV.class);

          function IV(XV) {
            fV.contains(fV.ownerDocument.activeElement) && VV.focus(), PV(XV)
          }
          return fV.classList.add("cm-dialog"), {
            dom: fV,
            top: XV.top,
            mount: () => {
              if (XV.focus) {
                let VV;
                VV = "string" == typeof XV.focus ? tV.querySelector(XV.focus) : tV.querySelector("input") || tV.querySelector("button"), VV && "select" in VV ? VV.select() : VV && "focus" in VV && VV.focus()
              }
            }
          }
        }(VV, XV, PV);
      VV.state.field(II, !1) ? VV.dispatch({
        effects: SI.of(fV)
      }) : VV.dispatch({
        effects: tV.I.appendConfig.of(II.init((() => [fV])))
      });
      let IV = gI.of(fV);
      return {
        close: IV,
        result: pV.then((XV => ((VV.win.queueMicrotask || (XV => VV.win.setTimeout(XV, 10)))((() => {
          VV.state.field(II).indexOf(fV) > -1 && VV.dispatch({
            effects: IV
          })
        })), XV)))
      }
    }
    const II = tV.M.define({
        create: () => [],
        update(VV, XV) {
          for (let PV of XV.effects) PV.is(SI) ? VV = [PV.value].concat(VV) : PV.is(gI) && (VV = VV.filter((VV => VV != PV.value)));
          return VV
        },
        provide: VV => pI.computeN([VV], (XV => XV.field(VV)))
      }),
      SI = tV.I.define(),
      gI = tV.I.define();
    class jI extends tV.G {
      compare(VV) {
        return this == VV || this.constructor == VV.constructor && this.eq(VV)
      }
      eq(VV) {
        return !1
      }
      destroy(VV) {}
    }
    jI.prototype.elementClass = "", jI.prototype.toDOM = void 0, jI.prototype.mapMode = tV.r.TrackBefore, jI.prototype.startSide = jI.prototype.endSide = -1, jI.prototype.point = !0;
    const ZI = tV.q.define(),
      cI = tV.q.define(),
      bI = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => tV.C.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      kI = tV.q.define();

    function LI(VV) {
      return [wI(), kI.of({
        ...bI,
        ...VV
      })]
    }
    const TI = tV.q.define({
      combine: VV => VV.some((VV => VV))
    });

    function wI(VV) {
      let XV = [nI];
      return VV && !1 === VV.fixed && XV.push(TI.of(!0)), XV
    }
    const nI = yX.fromClass(class {
      constructor(VV) {
        this.view = VV, this.domAfter = null, this.prevViewport = VV.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = VV.state.facet(kI).map((XV => new UI(VV, XV))), this.fixed = !VV.state.facet(TI);
        for (let XV of this.gutters) "after" == XV.config.side ? this.getDOMAfter().appendChild(XV.dom) : this.dom.appendChild(XV.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), VV.scrollDOM.insertBefore(this.dom, VV.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(VV) {
        if (this.updateGutters(VV)) {
          let XV = this.prevViewport,
            PV = VV.view.viewport,
            tV = Math.min(XV.to, PV.to) - Math.max(XV.from, PV.from);
          this.syncGutters(tV < .8 * (PV.to - PV.from))
        }
        if (VV.geometryChanged) {
          let VV = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = VV, this.domAfter && (this.domAfter.style.minHeight = VV)
        }
        this.view.state.facet(TI) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = VV.view.viewport
      }
      syncGutters(VV) {
        let XV = this.dom.nextSibling;
        VV && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let PV = tV.C.iter(this.view.state.facet(ZI), this.view.viewport.from),
          pV = [],
          fV = this.gutters.map((VV => new YI(VV, this.view.viewport, -this.view.documentPadding.top)));
        for (let tV of this.view.viewportLineBlocks)
          if (pV.length && (pV = []), Array.isArray(tV.type)) {
            let VV = !0;
            for (let XV of tV.type)
              if (XV.type == dV.Text && VV) {
                sI(PV, pV, XV.from);
                for (let VV of fV) VV.line(this.view, XV, pV);
                VV = !1
              } else if (XV.widget)
              for (let VV of fV) VV.widget(this.view, XV)
          } else if (tV.type == dV.Text) {
          sI(PV, pV, tV.from);
          for (let VV of fV) VV.line(this.view, tV, pV)
        } else if (tV.widget)
          for (let VV of fV) VV.widget(this.view, tV);
        for (let tV of fV) tV.finish();
        VV && (this.view.scrollDOM.insertBefore(this.dom, XV), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(VV) {
        let XV = VV.startState.facet(kI),
          PV = VV.state.facet(kI),
          pV = VV.docChanged || VV.heightChanged || VV.viewportChanged || !tV.C.eq(VV.startState.facet(ZI), VV.state.facet(ZI), VV.view.viewport.from, VV.view.viewport.to);
        if (XV == PV)
          for (let tV of this.gutters) tV.update(VV) && (pV = !0);
        else {
          pV = !0;
          let tV = [];
          for (let pV of PV) {
            let PV = XV.indexOf(pV);
            PV < 0 ? tV.push(new UI(this.view, pV)) : (this.gutters[PV].update(VV), tV.push(this.gutters[PV]))
          }
          for (let VV of this.gutters) VV.dom.remove(), tV.indexOf(VV) < 0 && VV.destroy();
          for (let VV of tV) "after" == VV.config.side ? this.getDOMAfter().appendChild(VV.dom) : this.dom.appendChild(VV.dom);
          this.gutters = tV
        }
        return pV
      }
      destroy() {
        for (let VV of this.gutters) VV.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: VV => Fp.scrollMargins.of((XV => {
        let PV = XV.plugin(VV);
        if (!PV || 0 == PV.gutters.length || !PV.fixed) return null;
        let tV = PV.dom.offsetWidth * XV.scaleX,
          pV = PV.domAfter ? PV.domAfter.offsetWidth * XV.scaleX : 0;
        return XV.textDirection == jX.LTR ? {
          left: tV,
          right: pV
        } : {
          right: tV,
          left: pV
        }
      }))
    });

    function eI(VV) {
      return Array.isArray(VV) ? VV : [VV]
    }

    function sI(VV, XV, PV) {
      for (; VV.value && VV.from <= PV;) VV.from == PV && XV.push(VV.value), VV.next()
    }
    class YI {
      constructor(VV, XV, PV) {
        this.gutter = VV, this.height = PV, this.i = 0, this.cursor = tV.C.iter(VV.markers, XV.from)
      }
      addElement(VV, XV, PV) {
        let {
          gutter: tV
        } = this, pV = (XV.top - this.height) / VV.scaleY, fV = XV.height / VV.scaleY;
        if (this.i == tV.elements.length) {
          let XV = new CI(VV, fV, pV, PV);
          tV.elements.push(XV), tV.dom.appendChild(XV.dom)
        } else tV.elements[this.i].update(VV, fV, pV, PV);
        this.height = XV.bottom, this.i++
      }
      line(VV, XV, PV) {
        let tV = [];
        sI(this.cursor, tV, XV.from), PV.length && (tV = tV.concat(PV));
        let pV = this.gutter.config.lineMarker(VV, XV, tV);
        pV && tV.unshift(pV);
        let fV = this.gutter;
        (0 != tV.length || fV.config.renderEmptyElements) && this.addElement(VV, XV, tV)
      }
      widget(VV, XV) {
        let PV = this.gutter.config.widgetMarker(VV, XV.widget, XV),
          tV = PV ? [PV] : null;
        for (let pV of VV.state.facet(cI)) {
          let PV = pV(VV, XV.widget, XV);
          PV && (tV || (tV = [])).push(PV)
        }
        tV && this.addElement(VV, XV, tV)
      }
      finish() {
        let VV = this.gutter;
        for (; VV.elements.length > this.i;) {
          let XV = VV.elements.pop();
          VV.dom.removeChild(XV.dom), XV.destroy()
        }
      }
    }
    class UI {
      constructor(VV, XV) {
        this.view = VV, this.config = XV, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let PV in XV.domEventHandlers) this.dom.addEventListener(PV, (tV => {
          let pV, fV = tV.target;
          if (fV != this.dom && this.dom.contains(fV)) {
            for (; fV.parentNode != this.dom;) fV = fV.parentNode;
            let VV = fV.getBoundingClientRect();
            pV = (VV.top + VV.bottom) / 2
          } else pV = tV.clientY;
          let IV = VV.lineBlockAtHeight(pV - VV.documentTop);
          XV.domEventHandlers[PV](VV, IV, tV) && tV.preventDefault()
        }));
        this.markers = eI(XV.markers(VV)), XV.initialSpacer && (this.spacer = new CI(VV, 0, 0, [XV.initialSpacer(VV)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(VV) {
        let XV = this.markers;
        if (this.markers = eI(this.config.markers(VV.view)), this.spacer && this.config.updateSpacer) {
          let XV = this.config.updateSpacer(this.spacer.markers[0], VV);
          XV != this.spacer.markers[0] && this.spacer.update(VV.view, 0, 0, [XV])
        }
        let PV = VV.view.viewport;
        return !tV.C.eq(this.markers, XV, PV.from, PV.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(VV)
      }
      destroy() {
        for (let VV of this.elements) VV.destroy()
      }
    }
    class CI {
      constructor(VV, XV, PV, tV) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(VV, XV, PV, tV)
      }
      update(VV, XV, PV, tV) {
        this.height != XV && (this.height = XV, this.dom.style.height = XV + "px"), this.above != PV && (this.dom.style.marginTop = (this.above = PV) ? PV + "px" : ""),
          function(VV, XV) {
            if (VV.length != XV.length) return !1;
            for (let PV = 0; PV < VV.length; PV++)
              if (!VV[PV].compare(XV[PV])) return !1;
            return !0
          }(this.markers, tV) || this.setMarkers(VV, tV)
      }
      setMarkers(VV, XV) {
        let PV = "cm-gutterElement",
          tV = this.dom.firstChild;
        for (let pV = 0, fV = 0;;) {
          let IV = fV,
            SV = pV < XV.length ? XV[pV++] : null,
            gV = !1;
          if (SV) {
            let VV = SV.elementClass;
            VV && (PV += " " + VV);
            for (let XV = fV; XV < this.markers.length; XV++)
              if (this.markers[XV].compare(SV)) {
                IV = XV, gV = !0;
                break
              }
          } else IV = this.markers.length;
          for (; fV < IV;) {
            let VV = this.markers[fV++];
            if (VV.toDOM) {
              VV.destroy(tV);
              let XV = tV.nextSibling;
              tV.remove(), tV = XV
            }
          }
          if (!SV) break;
          SV.toDOM && (gV ? tV = tV.nextSibling : this.dom.insertBefore(SV.toDOM(VV), tV)), gV && fV++
        }
        this.dom.className = PV, this.markers = XV
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const lI = tV.q.define(),
      EI = tV.q.define(),
      OI = tV.q.define({
        combine: VV => (0, tV.Z)(VV, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(VV, XV) {
            let PV = Object.assign({}, VV);
            for (let tV in XV) {
              let VV = PV[tV],
                pV = XV[tV];
              PV[tV] = VV ? (XV, PV, tV) => VV(XV, PV, tV) || pV(XV, PV, tV) : pV
            }
            return PV
          }
        })
      });
    class FI extends jI {
      constructor(VV) {
        super(), this.number = VV
      }
      eq(VV) {
        return this.number == VV.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function KI(VV, XV) {
      return VV.state.facet(OI).formatNumber(XV, VV.state)
    }
    const rI = kI.compute([OI], (VV => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: VV => VV.state.facet(lI),
      lineMarker: (VV, XV, PV) => PV.some((VV => VV.toDOM)) ? null : new FI(KI(VV, VV.state.doc.lineAt(XV.from).number)),
      widgetMarker: (VV, XV, PV) => {
        for (let tV of VV.state.facet(EI)) {
          let pV = tV(VV, XV, PV);
          if (pV) return pV
        }
        return null
      },
      lineMarkerChange: VV => VV.startState.facet(OI) != VV.state.facet(OI),
      initialSpacer: VV => new FI(KI(VV, dI(VV.state.doc.lines))),
      updateSpacer(VV, XV) {
        let PV = KI(XV.view, dI(XV.view.state.doc.lines));
        return PV == VV.number ? VV : new FI(PV)
      },
      domEventHandlers: VV.facet(OI).domEventHandlers,
      side: "before"
    })));

    function WI() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [OI.of(VV), wI(), rI]
    }

    function dI(VV) {
      let XV = 9;
      for (; XV < VV;) XV = 10 * XV + 9;
      return XV
    }
    const aI = new class extends jI {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      iI = ZI.compute(["selection"], (VV => {
        let XV = [],
          PV = -1;
        for (let tV of VV.selection.Lw) {
          let pV = VV.doc.lineAt(tV.head).from;
          pV > PV && (PV = pV, XV.push(aI.range(pV)))
        }
        return tV.C.of(XV)
      }));

    function zI() {
      return iI
    }
  },
  55144: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV,
      g: () => kV,
      i: () => IV,
      j: () => ZV,
      k: () => jV,
      m: () => iV,
      q: () => uV,
      t: () => zV,
      x: () => LV
    });
    const tV = 1024;
    let pV = 0;
    class fV {
      constructor(VV, XV) {
        this.from = VV, this.to = XV
      }
    }
    class IV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = pV++, this.perNode = !!VV.perNode, this.deserialize = VV.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = VV.combine || null
      }
      add(VV) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof VV && (VV = jV.match(VV)), XV => {
          let PV = VV(XV);
          return void 0 === PV ? null : [this, PV]
        }
      }
    }
    IV.closedBy = new IV({
      deserialize: VV => VV.split(" ")
    }), IV.openedBy = new IV({
      deserialize: VV => VV.split(" ")
    }), IV.group = new IV({
      deserialize: VV => VV.split(" ")
    }), IV.isolate = new IV({
      deserialize: VV => {
        if (VV && "rtl" != VV && "ltr" != VV && "auto" != VV) throw new RangeError("Invalid value for isolate: " + VV);
        return VV || "auto"
      }
    }), IV.contextHash = new IV({
      perNode: !0
    }), IV.lookAhead = new IV({
      perNode: !0
    }), IV.mounted = new IV({
      perNode: !0
    });
    class SV {
      constructor(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = VV, this.overlay = XV, this.parser = PV, this.bracketed = tV
      }
      static get(VV) {
        return VV && VV.props && VV.props[IV.mounted.id]
      }
    }
    const gV = Object.create(null);
    class jV {
      constructor(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = VV, this.props = XV, this.id = PV, this.flags = tV
      }
      static define(VV) {
        let XV = VV.props && VV.props.length ? Object.create(null) : gV,
          PV = (VV.top ? 1 : 0) | (VV.skipped ? 2 : 0) | (VV.error ? 4 : 0) | (null == VV.name ? 8 : 0),
          tV = new jV(VV.name || "", XV, VV.id, PV);
        if (VV.props)
          for (let pV of VV.props)
            if (Array.isArray(pV) || (pV = pV(tV)), pV) {
              if (pV[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              XV[pV[0].id] = pV[1]
            } return tV
      }
      prop(VV) {
        return this.props[VV.id]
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
      is(VV) {
        if ("string" == typeof VV) {
          if (this.name == VV) return !0;
          let XV = this.prop(IV.group);
          return !!XV && XV.indexOf(VV) > -1
        }
        return this.id == VV
      }
      static match(VV) {
        let XV = Object.create(null);
        for (let PV in VV)
          for (let tV of PV.split(" ")) XV[tV] = VV[PV];
        return VV => {
          for (let PV = VV.prop(IV.group), tV = -1; tV < (PV ? PV.length : 0); tV++) {
            let pV = XV[tV < 0 ? VV.name : PV[tV]];
            if (pV) return pV
          }
        }
      }
    }
    jV.none = new jV("", Object.create(null), 0, 8);
    class ZV {
      constructor(VV) {
        this.types = VV;
        for (let XV = 0; XV < VV.length; XV++)
          if (VV[XV].id != XV) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let VV = [];
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        for (let pV of this.types) {
          let XV = null;
          for (let VV of PV) {
            let PV = VV(pV);
            if (PV) {
              XV || (XV = Object.assign({}, pV.props));
              let VV = PV[1],
                tV = PV[0];
              tV.combine && tV.id in XV && (VV = tV.combine(XV[tV.id], VV)), XV[tV.id] = VV
            }
          }
          VV.push(XV ? new jV(pV.name, XV, pV.id, pV.flags) : pV)
        }
        return new ZV(VV)
      }
    }
    const cV = new WeakMap,
      bV = new WeakMap;
    var kV;
    ! function(VV) {
      VV[VV.ExcludeBuffers = 1] = "ExcludeBuffers", VV[VV.IncludeAnonymous = 2] = "IncludeAnonymous", VV[VV.IgnoreMounts = 4] = "IgnoreMounts", VV[VV.IgnoreOverlays = 8] = "IgnoreOverlays", VV[VV.EnterBracketed = 16] = "EnterBracketed"
    }(kV || (kV = {}));
    class LV {
      constructor(VV, XV, PV, tV, pV) {
        if (this.type = VV, this.children = XV, this.positions = PV, this.length = tV, this.props = null, pV && pV.length) {
          this.props = Object.create(null);
          for (let [VV, XV] of pV) this.props["number" == typeof VV ? VV : VV.id] = XV
        }
      }
      toString() {
        let VV = SV.get(this);
        if (VV && !VV.overlay) return VV.tree.toString();
        let XV = "";
        for (let PV of this.children) {
          let VV = PV.toString();
          VV && (XV && (XV += ","), XV += VV)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (XV.length ? "(" + XV + ")" : "") : XV
      }
      cursor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new KV(this.topNode, VV)
      }
      cursorAt(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = cV.get(this) || this.topNode,
          tV = new KV(PV);
        return tV.moveTo(VV, XV), cV.set(this, tV._tree), tV
      }
      get topNode() {
        return new YV(this, 0, 0, null)
      }
      resolve(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = eV(cV.get(this) || this.topNode, VV, XV, !1);
        return cV.set(this, PV), PV
      }
      resolveInner(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = eV(bV.get(this) || this.topNode, VV, XV, !0);
        return bV.set(this, PV), PV
      }
      resolveStack(VV) {
        return function(VV, XV, PV) {
          let tV = VV.resolveInner(XV, PV),
            pV = null;
          for (let fV = tV instanceof YV ? tV : tV.context.parent; fV; fV = fV.parent)
            if (fV.index < 0) {
              let VV = fV.parent;
              (pV || (pV = [tV])).push(VV.resolve(XV, PV)), fV = VV
            } else {
              let VV = SV.get(fV.tree);
              if (VV && VV.overlay && VV.overlay[0].from <= XV && VV.overlay[VV.overlay.length - 1].to >= XV) {
                let IV = new YV(VV.tree, VV.overlay[0].from + fV.from, -1, fV);
                (pV || (pV = [tV])).push(eV(IV, XV, PV, !1))
              }
            } return pV ? OV(pV) : tV
        }(this, VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(VV) {
        let {
          enter: XV,
          leave: PV,
          from: tV = 0,
          to: pV = this.length
        } = VV, fV = VV.mode || 0, IV = (fV & kV.IncludeAnonymous) > 0;
        for (let SV = this.cursor(fV | kV.IncludeAnonymous);;) {
          let VV = !1;
          if (SV.from <= pV && SV.to >= tV && (!IV && SV.type.isAnonymous || !1 !== XV(SV))) {
            if (SV.firstChild()) continue;
            VV = !0
          }
          for (; VV && PV && (IV || !SV.type.isAnonymous) && PV(SV), !SV.nextSibling();) {
            if (!SV.parent()) return;
            VV = !0
          }
        }
      }
      prop(VV) {
        return VV.perNode ? this.props ? this.props[VV.id] : void 0 : this.type.prop(VV)
      }
      get propValues() {
        let VV = [];
        if (this.props)
          for (let XV in this.props) VV.push([+XV, this.props[XV]]);
        return VV
      }
      balance() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : aV(jV.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((VV, XV, PV) => new LV(this.type, VV, XV, PV, this.propValues)), VV.makeTree || ((VV, XV, PV) => new LV(jV.none, VV, XV, PV)))
      }
      static build(VV) {
        return function(VV) {
          var XV;
          let {
            buffer: PV,
            nodeSet: pV,
            maxBufferLength: fV = tV,
            reused: SV = [],
            minRepeatType: gV = pV.types.length
          } = VV, jV = Array.isArray(PV) ? new TV(PV, PV.length) : PV, ZV = pV.types, cV = 0, bV = 0;

          function kV(VV, XV, PV, tV, IV, LV) {
            let {
              id: TV,
              start: lV,
              end: EV,
              size: OV
            } = jV, FV = bV, KV = cV;
            if (OV < 0) {
              if (jV.next(), -1 == OV) {
                let XV = SV[TV];
                return PV.push(XV), void tV.push(lV - VV)
              }
              if (-3 == OV) return void(cV = TV);
              if (-4 == OV) return void(bV = TV);
              throw new RangeError(`Unrecognized record size: ${OV}`)
            }
            let rV, WV, dV = ZV[TV],
              iV = lV - VV;
            if (EV - lV <= fV && (WV = UV(jV.pos - XV, IV))) {
              let XV = new Uint16Array(WV.size - WV.skip),
                PV = jV.pos - WV.size,
                tV = XV.length;
              for (; jV.pos > PV;) tV = CV(WV.start, XV, tV);
              rV = new wV(XV, EV - WV.start, pV), iV = WV.start - VV
            } else {
              let VV = jV.pos - OV;
              jV.next();
              let XV = [],
                PV = [],
                tV = TV >= gV ? TV : -1,
                pV = 0,
                IV = EV;
              for (; jV.pos > VV;) tV >= 0 && jV.id == tV && jV.size >= 0 ? (jV.end <= IV - fV && (sV(XV, PV, lV, pV, jV.end, IV, tV, FV, KV), pV = XV.length, IV = jV.end), jV.next()) : LV > 2500 ? nV(lV, VV, XV, PV) : kV(lV, VV, XV, PV, tV, LV + 1);
              if (tV >= 0 && pV > 0 && pV < XV.length && sV(XV, PV, lV, pV, lV, IV, tV, FV, KV), XV.reverse(), PV.reverse(), tV > -1 && pV > 0) {
                let VV = eV(dV, KV);
                rV = aV(dV, XV, PV, 0, XV.length, 0, EV - lV, VV, VV)
              } else rV = YV(dV, XV, PV, EV - lV, FV - EV, KV)
            }
            PV.push(rV), tV.push(iV)
          }

          function nV(VV, XV, PV, tV) {
            let IV = [],
              SV = 0,
              gV = -1;
            for (; jV.pos > XV;) {
              let {
                id: VV,
                start: XV,
                end: PV,
                size: tV
              } = jV;
              if (tV > 4) jV.next();
              else {
                if (gV > -1 && XV < gV) break;
                gV < 0 && (gV = PV - fV), IV.push(VV, XV, PV), SV++, jV.next()
              }
            }
            if (SV) {
              let XV = new Uint16Array(4 * SV),
                fV = IV[IV.length - 2];
              for (let VV = IV.length - 3, PV = 0; VV >= 0; VV -= 3) XV[PV++] = IV[VV], XV[PV++] = IV[VV + 1] - fV, XV[PV++] = IV[VV + 2] - fV, XV[PV++] = PV;
              PV.push(new wV(XV, IV[2] - fV, pV)), tV.push(fV - VV)
            }
          }

          function eV(VV, XV) {
            return (PV, tV, pV) => {
              let fV, SV, gV = 0,
                jV = PV.length - 1;
              if (jV >= 0 && (fV = PV[jV]) instanceof LV) {
                if (!jV && fV.type == VV && fV.length == pV) return fV;
                (SV = fV.prop(IV.lookAhead)) && (gV = tV[jV] + fV.length + SV)
              }
              return YV(VV, PV, tV, pV, gV, XV)
            }
          }

          function sV(VV, XV, PV, tV, fV, IV, SV, gV, jV) {
            let ZV = [],
              cV = [];
            for (; VV.length > tV;) ZV.push(VV.pop()), cV.push(XV.pop() + PV - fV);
            VV.push(YV(pV.types[SV], ZV, cV, IV - fV, gV - IV, jV)), XV.push(fV - PV)
          }

          function YV(VV, XV, PV, tV, pV, fV, SV) {
            if (fV) {
              let VV = [IV.contextHash, fV];
              SV = SV ? [VV].concat(SV) : [VV]
            }
            if (pV > 25) {
              let VV = [IV.lookAhead, pV];
              SV = SV ? [VV].concat(SV) : [VV]
            }
            return new LV(VV, XV, PV, tV, SV)
          }

          function UV(VV, XV) {
            let PV = jV.fork(),
              tV = 0,
              pV = 0,
              IV = 0,
              SV = PV.end - fV,
              ZV = {
                size: 0,
                start: 0,
                skip: 0
              };
            VV: for (let fV = PV.pos - VV; PV.pos > fV;) {
              let VV = PV.size;
              if (PV.id == XV && VV >= 0) {
                ZV.size = tV, ZV.start = pV, ZV.skip = IV, IV += 4, tV += 4, PV.next();
                continue
              }
              let jV = PV.pos - VV;
              if (VV < 0 || jV < fV || PV.start < SV) break;
              let cV = PV.id >= gV ? 4 : 0,
                bV = PV.start;
              for (PV.next(); PV.pos > jV;) {
                if (PV.size < 0) {
                  if (-3 != PV.size && -4 != PV.size) break VV;
                  cV += 4
                } else PV.id >= gV && (cV += 4);
                PV.next()
              }
              pV = bV, tV += VV, IV += cV
            }
            return (XV < 0 || tV == VV) && (ZV.size = tV, ZV.start = pV, ZV.skip = IV), ZV.size > 4 ? ZV : void 0
          }

          function CV(VV, XV, PV) {
            let {
              id: tV,
              start: pV,
              end: fV,
              size: IV
            } = jV;
            if (jV.next(), IV >= 0 && tV < gV) {
              let SV = PV;
              if (IV > 4) {
                let tV = jV.pos - (IV - 4);
                for (; jV.pos > tV;) PV = CV(VV, XV, PV)
              }
              XV[--PV] = SV, XV[--PV] = fV - VV, XV[--PV] = pV - VV, XV[--PV] = tV
            } else - 3 == IV ? cV = tV : -4 == IV && (bV = tV);
            return PV
          }
          let lV = [],
            EV = [];
          for (; jV.pos > 0;) kV(VV.start || 0, VV.bufferStart || 0, lV, EV, -1, 0);
          let OV = null !== (XV = VV.length) && void 0 !== XV ? XV : lV.length ? EV[0] + lV[0].length : 0;
          return new LV(ZV[VV.topID], lV.reverse(), EV.reverse(), OV)
        }(VV)
      }
    }
    LV.empty = new LV(jV.none, [], [], 0);
    class TV {
      constructor(VV, XV) {
        this.buffer = VV, this.index = XV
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
        return new TV(this.buffer, this.index)
      }
    }
    class wV {
      constructor(VV, XV, PV) {
        this.buffer = VV, this.length = XV, this.set = PV
      }
      get type() {
        return jV.none
      }
      toString() {
        let VV = [];
        for (let XV = 0; XV < this.buffer.length;) VV.push(this.childString(XV)), XV = this.buffer[XV + 3];
        return VV.join(",")
      }
      childString(VV) {
        let XV = this.buffer[VV],
          PV = this.buffer[VV + 3],
          tV = this.set.types[XV],
          pV = tV.name;
        if (/\W/.test(pV) && !tV.isError && (pV = JSON.stringify(pV)), PV == (VV += 4)) return pV;
        let fV = [];
        for (; VV < PV;) fV.push(this.childString(VV)), VV = this.buffer[VV + 3];
        return pV + "(" + fV.join(",") + ")"
      }
      findChild(VV, XV, PV, tV, pV) {
        let {
          buffer: fV
        } = this, IV = -1;
        for (let SV = VV; SV != XV && !(nV(pV, tV, fV[SV + 1], fV[SV + 2]) && (IV = SV, PV > 0)); SV = fV[SV + 3]);
        return IV
      }
      slice(VV, XV, PV) {
        let tV = this.buffer,
          pV = new Uint16Array(XV - VV),
          fV = 0;
        for (let IV = VV, SV = 0; IV < XV;) {
          pV[SV++] = tV[IV++], pV[SV++] = tV[IV++] - PV;
          let XV = pV[SV++] = tV[IV++] - PV;
          pV[SV++] = tV[IV++] - VV, fV = Math.max(fV, XV)
        }
        return new wV(pV, fV, this.set)
      }
    }

    function nV(VV, XV, PV, tV) {
      switch (VV) {
        case -2:
          return PV < XV;
        case -1:
          return tV >= XV && PV < XV;
        case 0:
          return PV < XV && tV > XV;
        case 1:
          return PV <= XV && tV > XV;
        case 2:
          return tV > XV;
        case 4:
          return !0
      }
    }

    function eV(VV, XV, PV, tV) {
      for (var pV; VV.from == VV.to || (PV < 1 ? VV.from >= XV : VV.from > XV) || (PV > -1 ? VV.to <= XV : VV.to < XV);) {
        let XV = !tV && VV instanceof YV && VV.index < 0 ? null : VV.parent;
        if (!XV) return VV;
        VV = XV
      }
      let fV = tV ? 0 : kV.IgnoreOverlays;
      if (tV)
        for (let IV = VV, SV = IV.parent; SV; IV = SV, SV = IV.parent) IV instanceof YV && IV.index < 0 && (null === (pV = SV.enter(XV, PV, fV)) || void 0 === pV ? void 0 : pV.from) != IV.from && (VV = SV);
      for (;;) {
        let tV = VV.enter(XV, PV, fV);
        if (!tV) return VV;
        VV = tV
      }
    }
    class sV {
      cursor() {
        return new KV(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(VV) {
        let XV = UV(this, VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return XV.length ? XV[0] : null
      }
      getChildren(VV) {
        return UV(this, VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(VV) {
        return eV(this, VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(VV) {
        return eV(this, VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(VV) {
        return CV(this.parent, VV)
      }
      enterUnfinishedNodesBefore(VV) {
        let XV = this.childBefore(VV),
          PV = this;
        for (; XV;) {
          let VV = XV.lastChild;
          if (!VV || VV.to != XV.to) break;
          VV.type.isError && VV.from == VV.to ? (PV = XV, XV = VV.prevSibling) : XV = VV
        }
        return PV
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class YV extends sV {
      constructor(VV, XV, PV, tV) {
        super(), this._tree = VV, this.from = XV, this.index = PV, this._parent = tV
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
      nextChild(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let fV = this;;) {
          for (let {
              children: IV,
              positions: gV
            } = fV._tree, jV = XV > 0 ? IV.length : -1; VV != jV; VV += XV) {
            let jV, ZV = IV[VV],
              cV = gV[VV] + fV.from;
            if (pV & kV.EnterBracketed && ZV instanceof LV && (jV = SV.get(ZV)) && !jV.overlay && jV.bracketed && PV >= cV && PV <= cV + ZV.length || nV(tV, PV, cV, cV + ZV.length))
              if (ZV instanceof wV) {
                if (pV & kV.ExcludeBuffers) continue;
                let IV = ZV.findChild(0, ZV.buffer.length, XV, PV - cV, tV);
                if (IV > -1) return new EV(new lV(fV, ZV, VV, cV), null, IV)
              } else if (pV & kV.IncludeAnonymous || !ZV.type.isAnonymous || rV(ZV)) {
              let IV;
              if (!(pV & kV.IgnoreMounts) && (IV = SV.get(ZV)) && !IV.overlay) return new YV(IV.tree, cV, VV, fV);
              let gV = new YV(ZV, cV, VV, fV);
              return pV & kV.IncludeAnonymous || !gV.type.isAnonymous ? gV : gV.nextChild(XV < 0 ? ZV.children.length - 1 : 0, XV, PV, tV, pV)
            }
          }
          if (pV & kV.IncludeAnonymous || !fV.type.isAnonymous) return null;
          if (VV = fV.index >= 0 ? fV.index + XV : XV < 0 ? -1 : fV._parent._tree.children.length, fV = fV._parent, !fV) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(VV) {
        return this.nextChild(0, 1, VV, 2)
      }
      childBefore(VV) {
        return this.nextChild(this._tree.children.length - 1, -1, VV, -2)
      }
      prop(VV) {
        return this._tree.prop(VV)
      }
      enter(VV, XV) {
        let PV, tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(tV & kV.IgnoreOverlays) && (PV = SV.get(this._tree)) && PV.overlay) {
          let pV = VV - this.from,
            fV = tV & kV.EnterBracketed && PV.bracketed;
          for (let {
              from: VV,
              to: tV
            }
            of PV.overlay)
            if ((XV > 0 || fV ? VV <= pV : VV < pV) && (XV < 0 || fV ? tV >= pV : tV > pV)) return new YV(PV.tree, PV.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, VV, XV, tV)
      }
      nextSignificantParent() {
        let VV = this;
        for (; VV.type.isAnonymous && VV._parent;) VV = VV._parent;
        return VV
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

    function UV(VV, XV, PV, tV) {
      let pV = VV.cursor(),
        fV = [];
      if (!pV.firstChild()) return fV;
      if (null != PV)
        for (let IV = !1; !IV;)
          if (IV = pV.type.is(PV), !pV.nextSibling()) return fV;
      for (;;) {
        if (null != tV && pV.type.is(tV)) return fV;
        if (pV.type.is(XV) && fV.push(pV.node), !pV.nextSibling()) return null == tV ? fV : []
      }
    }

    function CV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XV.length - 1;
      for (let tV = VV; PV >= 0; tV = tV.parent) {
        if (!tV) return !1;
        if (!tV.type.isAnonymous) {
          if (XV[PV] && XV[PV] != tV.name) return !1;
          PV--
        }
      }
      return !0
    }
    class lV {
      constructor(VV, XV, PV, tV) {
        this.parent = VV, this.buffer = XV, this.index = PV, this.start = tV
      }
    }
    class EV extends sV {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(VV, XV, PV) {
        super(), this.context = VV, this._parent = XV, this.index = PV, this.type = VV.buffer.set.types[VV.buffer.buffer[PV]]
      }
      child(VV, XV, PV) {
        let {
          buffer: tV
        } = this.context, pV = tV.findChild(this.index + 4, tV.buffer[this.index + 3], VV, XV - this.context.start, PV);
        return pV < 0 ? null : new EV(this.context, this, pV)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(VV) {
        return this.child(1, VV, 2)
      }
      childBefore(VV) {
        return this.child(-1, VV, -2)
      }
      prop(VV) {
        return this.type.prop(VV)
      }
      enter(VV, XV) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & kV.ExcludeBuffers) return null;
        let {
          buffer: PV
        } = this.context, tV = PV.findChild(this.index + 4, PV.buffer[this.index + 3], XV > 0 ? 1 : -1, VV - this.context.start, XV);
        return tV < 0 ? null : new EV(this.context, this, tV)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(VV) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + VV, VV, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: VV
        } = this.context, XV = VV.buffer[this.index + 3];
        return XV < (this._parent ? VV.buffer[this._parent.index + 3] : VV.buffer.length) ? new EV(this.context, this._parent, XV) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: VV
        } = this.context, XV = this._parent ? this._parent.index + 4 : 0;
        return this.index == XV ? this.externalSibling(-1) : new EV(this.context, this._parent, VV.findChild(XV, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let VV = [],
          XV = [],
          {
            buffer: PV
          } = this.context,
          tV = this.index + 4,
          pV = PV.buffer[this.index + 3];
        if (pV > tV) {
          let fV = PV.buffer[this.index + 1];
          VV.push(PV.slice(tV, pV, fV)), XV.push(0)
        }
        return new LV(this.type, VV, XV, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function OV(VV) {
      if (!VV.length) return null;
      let XV = 0,
        PV = VV[0];
      for (let fV = 1; fV < VV.length; fV++) {
        let tV = VV[fV];
        (tV.from > PV.from || tV.to < PV.to) && (PV = tV, XV = fV)
      }
      let tV = PV instanceof YV && PV.index < 0 ? null : PV.parent,
        pV = VV.slice();
      return tV ? pV[XV] = tV : pV.splice(XV, 1), new FV(pV, PV)
    }
    class FV {
      constructor(VV, XV) {
        this.heads = VV, this.node = XV
      }
      get next() {
        return OV(this.heads)
      }
    }
    class KV {
      get name() {
        return this.type.name
      }
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = XV & ~kV.EnterBracketed, VV instanceof YV) this.yieldNode(VV);
        else {
          this._tree = VV.context.parent, this.buffer = VV.context;
          for (let XV = VV._parent; XV; XV = XV._parent) this.stack.unshift(XV.index);
          this.bufferNode = VV, this.yieldBuf(VV.index)
        }
      }
      yieldNode(VV) {
        return !!VV && (this._tree = VV, this.type = VV.type, this.from = VV.from, this.to = VV.to, !0)
      }
      yieldBuf(VV, XV) {
        this.index = VV;
        let {
          start: PV,
          buffer: tV
        } = this.buffer;
        return this.type = XV || tV.set.types[tV.buffer[VV]], this.from = PV + tV.buffer[VV + 1], this.to = PV + tV.buffer[VV + 2], !0
      }
      yield(VV) {
        return !!VV && (VV instanceof YV ? (this.buffer = null, this.yieldNode(VV)) : (this.buffer = VV.context, this.yieldBuf(VV.index, VV.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(VV, XV, PV) {
        if (!this.buffer) return this.yield(this._tree.nextChild(VV < 0 ? this._tree._tree.children.length - 1 : 0, VV, XV, PV, this.mode));
        let {
          buffer: tV
        } = this.buffer, pV = tV.findChild(this.index + 4, tV.buffer[this.index + 3], VV, XV - this.buffer.start, PV);
        return !(pV < 0) && (this.stack.push(this.index), this.yieldBuf(pV))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(VV) {
        return this.enterChild(1, VV, 2)
      }
      childBefore(VV) {
        return this.enterChild(-1, VV, -2)
      }
      enter(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(PV & kV.ExcludeBuffers) && this.enterChild(1, VV, XV) : this.yield(this._tree.enter(VV, XV, PV))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & kV.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let VV = this.mode & kV.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(VV)
      }
      sibling(VV) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + VV, VV, 0, 4, this.mode));
        let {
          buffer: XV
        } = this.buffer, PV = this.stack.length - 1;
        if (VV < 0) {
          let VV = PV < 0 ? 0 : this.stack[PV] + 4;
          if (this.index != VV) return this.yieldBuf(XV.findChild(VV, this.index, -1, 0, 4))
        } else {
          let VV = XV.buffer[this.index + 3];
          if (VV < (PV < 0 ? XV.buffer.length : XV.buffer[this.stack[PV] + 3])) return this.yieldBuf(VV)
        }
        return PV < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + VV, VV, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(VV) {
        let XV, PV, {
          buffer: tV
        } = this;
        if (tV) {
          if (VV > 0) {
            if (this.index < tV.buffer.buffer.length) return !1
          } else
            for (let VV = 0; VV < this.index; VV++)
              if (tV.buffer.buffer[VV + 3] < this.index) return !1;
          ({
            index: XV,
            parent: PV
          } = tV)
        } else({
          index: XV,
          _parent: PV
        } = this._tree);
        for (; PV;
          ({
            index: XV,
            _parent: PV
          } = PV))
          if (XV > -1)
            for (let tV = XV + VV, pV = VV < 0 ? -1 : PV._tree.children.length; tV != pV; tV += VV) {
              let VV = PV._tree.children[tV];
              if (this.mode & kV.IncludeAnonymous || VV instanceof wV || !VV.type.isAnonymous || rV(VV)) return !1
            }
        return !0
      }
      move(VV, XV) {
        if (XV && this.enterChild(VV, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(VV)) return !0;
          if (this.atLastNode(VV) || !this.parent()) return !1
        }
      }
      next() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, VV)
      }
      prev() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, VV)
      }
      moveTo(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (XV < 1 ? this.from >= VV : this.from > VV) || (XV > -1 ? this.to <= VV : this.to < VV)) && this.parent(););
        for (; this.enterChild(1, VV, XV););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let VV = this.bufferNode,
          XV = null,
          PV = 0;
        if (VV && VV.context == this.buffer) VV: for (let tV = this.index, pV = this.stack.length; pV >= 0;) {
          for (let fV = VV; fV; fV = fV._parent)
            if (fV.index == tV) {
              if (tV == this.index) return fV;
              XV = fV, PV = pV + 1;
              break VV
            } tV = this.stack[--pV]
        }
        for (let tV = PV; tV < this.stack.length; tV++) XV = new EV(this.buffer, XV, this.stack[tV]);
        return this.bufferNode = new EV(this.buffer, XV, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(VV, XV) {
        for (let PV = 0;;) {
          let tV = !1;
          if (this.type.isAnonymous || !1 !== VV(this)) {
            if (this.firstChild()) {
              PV++;
              continue
            }
            this.type.isAnonymous || (tV = !0)
          }
          for (;;) {
            if (tV && XV && XV(this), tV = this.type.isAnonymous, !PV) return;
            if (this.nextSibling()) break;
            this.parent(), PV--, tV = !0
          }
        }
      }
      matchContext(VV) {
        if (!this.buffer) return CV(this.node.parent, VV);
        let {
          buffer: XV
        } = this.buffer, {
          types: PV
        } = XV.set;
        for (let tV = VV.length - 1, pV = this.stack.length - 1; tV >= 0; pV--) {
          if (pV < 0) return CV(this._tree, VV, tV);
          let fV = PV[XV.buffer[this.stack[pV]]];
          if (!fV.isAnonymous) {
            if (VV[tV] && VV[tV] != fV.name) return !1;
            tV--
          }
        }
        return !0
      }
    }

    function rV(VV) {
      return VV.children.some((VV => VV instanceof wV || !VV.type.isAnonymous || rV(VV)))
    }
    const WV = new WeakMap;

    function dV(VV, XV) {
      if (!VV.isAnonymous || XV instanceof wV || XV.type != VV) return 1;
      let PV = WV.get(XV);
      if (null == PV) {
        PV = 1;
        for (let tV of XV.children) {
          if (tV.type != VV || !(tV instanceof LV)) {
            PV = 1;
            break
          }
          PV += dV(VV, tV)
        }
        WV.set(XV, PV)
      }
      return PV
    }

    function aV(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
      let jV = 0;
      for (let kV = tV; kV < pV; kV++) jV += dV(VV, XV[kV]);
      let ZV = Math.ceil(1.5 * jV / 8),
        cV = [],
        bV = [];
      return function XV(PV, tV, pV, IV, SV) {
        for (let jV = pV; jV < IV;) {
          let pV = jV,
            kV = tV[jV],
            LV = dV(VV, PV[jV]);
          for (jV++; jV < IV; jV++) {
            let XV = dV(VV, PV[jV]);
            if (LV + XV >= ZV) break;
            LV += XV
          }
          if (jV == pV + 1) {
            if (LV > ZV) {
              let VV = PV[pV];
              XV(VV.children, VV.positions, 0, VV.children.length, tV[pV] + SV);
              continue
            }
            cV.push(PV[pV])
          } else {
            let XV = tV[jV - 1] + PV[jV - 1].length - kV;
            cV.push(aV(VV, PV, tV, pV, jV, kV, XV, null, gV))
          }
          bV.push(kV + SV - fV)
        }
      }(XV, PV, tV, pV, 0), (SV || gV)(cV, bV, IV)
    }
    class iV {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(VV, XV, PV) {
        let tV = this.map.get(VV);
        tV || this.map.set(VV, tV = new Map), tV.set(XV, PV)
      }
      getBuffer(VV, XV) {
        let PV = this.map.get(VV);
        return PV && PV.get(XV)
      }
      set(VV, XV) {
        VV instanceof EV ? this.setBuffer(VV.context.buffer, VV.index, XV) : VV instanceof YV && this.map.set(VV.tree, XV)
      }
      get(VV) {
        return VV instanceof EV ? this.getBuffer(VV.context.buffer, VV.index) : VV instanceof YV ? this.map.get(VV.tree) : void 0
      }
      cursorSet(VV, XV) {
        VV.buffer ? this.setBuffer(VV.buffer.buffer, VV.index, XV) : this.map.set(VV.tree, XV)
      }
      cursorGet(VV) {
        return VV.buffer ? this.getBuffer(VV.buffer.buffer, VV.index) : this.map.get(VV.tree)
      }
    }
    class zV {
      constructor(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = VV, this.to = XV, this.tree = PV, this.offset = tV, this.open = (pV ? 1 : 0) | (fV ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = [new zV(0, VV.length, VV, 0, !1, PV)];
        for (let pV of XV) pV.to > VV.length && tV.push(pV);
        return tV
      }
      static applyChanges(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!XV.length) return VV;
        let tV = [],
          pV = 1,
          fV = VV.length ? VV[0] : null;
        for (let IV = 0, SV = 0, gV = 0;; IV++) {
          let jV = IV < XV.length ? XV[IV] : null,
            ZV = jV ? jV.fromA : 1e9;
          if (ZV - SV >= PV)
            for (; fV && fV.from < ZV;) {
              let XV = fV;
              if (SV >= XV.from || ZV <= XV.to || gV) {
                let VV = Math.max(XV.from, SV) - gV,
                  PV = Math.min(XV.to, ZV) - gV;
                XV = VV >= PV ? null : new zV(VV, PV, XV.tree, XV.offset + gV, IV > 0, !!jV)
              }
              if (XV && tV.push(XV), fV.to > ZV) break;
              fV = pV < VV.length ? VV[pV++] : null
            }
          if (!jV) break;
          SV = jV.toA, gV = jV.toA - jV.toB
        }
        return tV
      }
    }
    class uV {
      startParse(VV, XV, PV) {
        return "string" == typeof VV && (VV = new vV(VV)), PV = PV ? PV.length ? PV.map((VV => new fV(VV.from, VV.to))) : [new fV(0, 0)] : [new fV(0, VV.length)], this.createParse(VV, XV || [], PV)
      }
      parse(VV, XV, PV) {
        let tV = this.startParse(VV, XV, PV);
        for (;;) {
          let VV = tV.advance();
          if (VV) return VV
        }
      }
    }
    class vV {
      constructor(VV) {
        this.string = VV
      }
      get length() {
        return this.string.length
      }
      chunk(VV) {
        return this.string.slice(VV)
      }
      get lineChunks() {
        return !1
      }
      read(VV, XV) {
        return this.string.slice(VV, XV)
      }
    }
    new IV({
      perNode: !0
    })
  },
  55150: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => bV,
      f: () => gV,
      i: () => cV,
      m: () => WV
    });
    var tV = PV(55144);
    let pV = 0;
    class fV {
      constructor(VV, XV, PV, tV) {
        this.name = VV, this.set = XV, this.base = PV, this.modified = tV, this.id = pV++
      }
      toString() {
        let {
          name: VV
        } = this;
        for (let XV of this.modified) XV.name && (VV = `${XV.name}(${VV})`);
        return VV
      }
      static define(VV, XV) {
        let PV = "string" == typeof VV ? VV : "?";
        if (VV instanceof fV && (XV = VV), null === XV || void 0 === XV ? void 0 : XV.base) throw new Error("Can not derive from a modified tag");
        let tV = new fV(PV, [], null, []);
        if (tV.set.push(tV), XV)
          for (let pV of XV.set) tV.set.push(pV);
        return tV
      }
      static defineModifier(VV) {
        let XV = new SV(VV);
        return VV => VV.modified.indexOf(XV) > -1 ? VV : SV.get(VV.base || VV, VV.modified.concat(XV).sort(((VV, XV) => VV.id - XV.id)))
      }
    }
    let IV = 0;
    class SV {
      constructor(VV) {
        this.name = VV, this.instances = [], this.id = IV++
      }
      static get(VV, XV) {
        if (!XV.length) return VV;
        let PV = XV[0].instances.find((PV => {
          return PV.base == VV && (tV = XV, pV = PV.modified, tV.length == pV.length && tV.every(((VV, XV) => VV == pV[XV])));
          var tV, pV
        }));
        if (PV) return PV;
        let tV = [],
          pV = new fV(VV.name, tV, VV, XV);
        for (let fV of XV) fV.instances.push(pV);
        let IV = function(VV) {
          let XV = [
            []
          ];
          for (let PV = 0; PV < VV.length; PV++)
            for (let tV = 0, pV = XV.length; tV < pV; tV++) XV.push(XV[tV].concat(VV[PV]));
          return XV.sort(((VV, XV) => XV.length - VV.length))
        }(XV);
        for (let fV of VV.set)
          if (!fV.modified.length)
            for (let VV of IV) tV.push(SV.get(fV, VV));
        return pV
      }
    }

    function gV(VV) {
      let XV = Object.create(null);
      for (let PV in VV) {
        let tV = VV[PV];
        Array.isArray(tV) || (tV = [tV]);
        for (let VV of PV.split(" "))
          if (VV) {
            let PV = [],
              pV = 2,
              fV = VV;
            for (let XV = 0;;) {
              if ("..." == fV && XV > 0 && XV + 3 == VV.length) {
                pV = 1;
                break
              }
              let tV = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(fV);
              if (!tV) throw new RangeError("Invalid path: " + VV);
              if (PV.push("*" == tV[0] ? "" : '"' == tV[0][0] ? JSON.parse(tV[0]) : tV[0]), XV += tV[0].length, XV == VV.length) break;
              let IV = VV[XV++];
              if (XV == VV.length && "!" == IV) {
                pV = 0;
                break
              }
              if ("/" != IV) throw new RangeError("Invalid path: " + VV);
              fV = VV.slice(XV)
            }
            let IV = PV.length - 1,
              SV = PV[IV];
            if (!SV) throw new RangeError("Invalid path: " + VV);
            let gV = new ZV(tV, pV, IV > 0 ? PV.slice(0, IV) : null);
            XV[SV] = gV.sort(XV[SV])
          }
      }
      return jV.add(XV)
    }
    const jV = new tV.i({
      combine(VV, XV) {
        let PV, tV, pV;
        for (; VV || XV;) {
          if (!VV || XV && VV.depth >= XV.depth ? (pV = XV, XV = XV.next) : (pV = VV, VV = VV.next), PV && PV.mode == pV.mode && !pV.context && !PV.context) continue;
          let fV = new ZV(pV.tags, pV.mode, pV.context);
          PV ? PV.next = fV : tV = fV, PV = fV
        }
        return tV
      }
    });
    class ZV {
      constructor(VV, XV, PV, tV) {
        this.tags = VV, this.mode = XV, this.context = PV, this.next = tV
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(VV) {
        return !VV || VV.depth < this.depth ? (this.next = VV, this) : (VV.next = this.sort(VV.next), VV)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function cV(VV, XV) {
      let PV = Object.create(null);
      for (let fV of VV)
        if (Array.isArray(fV.tag))
          for (let VV of fV.tag) PV[VV.id] = fV.class;
        else PV[fV.tag.id] = fV.class;
      let {
        scope: tV,
        all: pV = null
      } = XV || {};
      return {
        style: VV => {
          let XV = pV;
          for (let tV of VV)
            for (let VV of tV.set) {
              let tV = PV[VV.id];
              if (tV) {
                XV = XV ? XV + " " + tV : tV;
                break
              }
            }
          return XV
        },
        scope: tV
      }
    }

    function bV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : VV.length,
        fV = new kV(tV, Array.isArray(XV) ? XV : [XV], PV);
      fV.highlightRange(VV.cursor(), tV, pV, "", fV.highlighters), fV.flush(pV)
    }
    ZV.empty = new ZV([], 2, null);
    class kV {
      constructor(VV, XV, PV) {
        this.at = VV, this.highlighters = XV, this.span = PV, this.class = ""
      }
      startSpan(VV, XV) {
        XV != this.class && (this.flush(VV), VV > this.at && (this.at = VV), this.class = XV)
      }
      flush(VV) {
        VV > this.at && this.class && this.span(this.at, VV, this.class)
      }
      highlightRange(VV, XV, PV, pV, fV) {
        let {
          type: IV,
          from: SV,
          to: gV
        } = VV;
        if (SV >= PV || gV <= XV) return;
        IV.isTop && (fV = this.highlighters.filter((VV => !VV.scope || VV.scope(IV))));
        let cV = pV,
          bV = function(VV) {
            let XV = VV.type.prop(jV);
            for (; XV && XV.context && !VV.matchContext(XV.context);) XV = XV.next;
            return XV || null
          }(VV) || ZV.empty,
          kV = function(VV, XV) {
            let PV = null;
            for (let tV of VV) {
              let VV = tV.style(XV);
              VV && (PV = PV ? PV + " " + VV : VV)
            }
            return PV
          }(fV, bV.tags);
        if (kV && (cV && (cV += " "), cV += kV, 1 == bV.mode && (pV += (pV ? " " : "") + kV)), this.startSpan(Math.max(XV, SV), cV), bV.opaque) return;
        let LV = VV.tree && VV.tree.prop(tV.i.mounted);
        if (LV && LV.overlay) {
          let tV = VV.node.enter(LV.overlay[0].from + SV, 1),
            IV = this.highlighters.filter((VV => !VV.scope || VV.scope(LV.tree.type))),
            jV = VV.firstChild();
          for (let ZV = 0, bV = SV;; ZV++) {
            let kV = ZV < LV.overlay.length ? LV.overlay[ZV] : null,
              TV = kV ? kV.from + SV : gV,
              wV = Math.max(XV, bV),
              nV = Math.min(PV, TV);
            if (wV < nV && jV)
              for (; VV.from < nV && (this.highlightRange(VV, wV, nV, pV, fV), this.startSpan(Math.min(nV, VV.to), cV), !(VV.to >= TV) && VV.nextSibling()););
            if (!kV || TV > PV) break;
            bV = kV.to + SV, bV > XV && (this.highlightRange(tV.cursor(), Math.max(XV, kV.from + SV), Math.min(PV, bV), "", IV), this.startSpan(Math.min(PV, bV), cV))
          }
          jV && VV.parent()
        } else if (VV.firstChild()) {
          LV && (pV = "");
          do {
            if (!(VV.to <= XV)) {
              if (VV.from >= PV) break;
              this.highlightRange(VV, XV, PV, pV, fV), this.startSpan(Math.min(PV, VV.to), cV)
            }
          } while (VV.nextSibling());
          VV.parent()
        }
      }
    }
    const LV = fV.define,
      TV = LV(),
      wV = LV(),
      nV = LV(wV),
      eV = LV(wV),
      sV = LV(),
      YV = LV(sV),
      UV = LV(sV),
      CV = LV(),
      lV = LV(CV),
      EV = LV(),
      OV = LV(),
      FV = LV(),
      KV = LV(FV),
      rV = LV(),
      WV = {
        comment: TV,
        lineComment: LV(TV),
        blockComment: LV(TV),
        docComment: LV(TV),
        name: wV,
        variableName: LV(wV),
        typeName: nV,
        tagName: LV(nV),
        propertyName: eV,
        attributeName: LV(eV),
        className: LV(wV),
        labelName: LV(wV),
        namespace: LV(wV),
        macroName: LV(wV),
        literal: sV,
        string: YV,
        docString: LV(YV),
        character: LV(YV),
        attributeValue: LV(YV),
        number: UV,
        integer: LV(UV),
        float: LV(UV),
        bool: LV(sV),
        regexp: LV(sV),
        escape: LV(sV),
        color: LV(sV),
        url: LV(sV),
        keyword: EV,
        self: LV(EV),
        null: LV(EV),
        atom: LV(EV),
        unit: LV(EV),
        modifier: LV(EV),
        operatorKeyword: LV(EV),
        controlKeyword: LV(EV),
        definitionKeyword: LV(EV),
        moduleKeyword: LV(EV),
        operator: OV,
        derefOperator: LV(OV),
        arithmeticOperator: LV(OV),
        logicOperator: LV(OV),
        bitwiseOperator: LV(OV),
        compareOperator: LV(OV),
        updateOperator: LV(OV),
        definitionOperator: LV(OV),
        typeOperator: LV(OV),
        controlOperator: LV(OV),
        punctuation: FV,
        separator: LV(FV),
        bracket: KV,
        angleBracket: LV(KV),
        squareBracket: LV(KV),
        paren: LV(KV),
        brace: LV(KV),
        content: CV,
        heading: lV,
        heading1: LV(lV),
        heading2: LV(lV),
        heading3: LV(lV),
        heading4: LV(lV),
        heading5: LV(lV),
        heading6: LV(lV),
        contentSeparator: LV(CV),
        list: LV(CV),
        quote: LV(CV),
        emphasis: LV(CV),
        strong: LV(CV),
        link: LV(CV),
        monospace: LV(CV),
        strikethrough: LV(CV),
        inserted: LV(),
        deleted: LV(),
        changed: LV(),
        invalid: LV(),
        meta: rV,
        documentMeta: LV(rV),
        annotation: LV(rV),
        processingInstruction: LV(rV),
        definition: fV.defineModifier("definition"),
        constant: fV.defineModifier("constant"),
        function: fV.defineModifier("function"),
        standard: fV.defineModifier("standard"),
        local: fV.defineModifier("local"),
        special: fV.defineModifier("special")
      };
    for (let dV in WV) {
      let VV = WV[dV];
      VV instanceof fV && (VV.name = dV)
    }
    cV([{
      tag: WV.link,
      class: "tok-link"
    }, {
      tag: WV.heading,
      class: "tok-heading"
    }, {
      tag: WV.emphasis,
      class: "tok-emphasis"
    }, {
      tag: WV.strong,
      class: "tok-strong"
    }, {
      tag: WV.keyword,
      class: "tok-keyword"
    }, {
      tag: WV.atom,
      class: "tok-atom"
    }, {
      tag: WV.bool,
      class: "tok-bool"
    }, {
      tag: WV.url,
      class: "tok-url"
    }, {
      tag: WV.labelName,
      class: "tok-labelName"
    }, {
      tag: WV.inserted,
      class: "tok-inserted"
    }, {
      tag: WV.deleted,
      class: "tok-deleted"
    }, {
      tag: WV.literal,
      class: "tok-literal"
    }, {
      tag: WV.string,
      class: "tok-string"
    }, {
      tag: WV.number,
      class: "tok-number"
    }, {
      tag: [WV.regexp, WV.escape, WV.special(WV.string)],
      class: "tok-string2"
    }, {
      tag: WV.variableName,
      class: "tok-variableName"
    }, {
      tag: WV.local(WV.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: WV.definition(WV.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: WV.special(WV.variableName),
      class: "tok-variableName2"
    }, {
      tag: WV.definition(WV.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: WV.typeName,
      class: "tok-typeName"
    }, {
      tag: WV.namespace,
      class: "tok-namespace"
    }, {
      tag: WV.className,
      class: "tok-className"
    }, {
      tag: WV.macroName,
      class: "tok-macroName"
    }, {
      tag: WV.propertyName,
      class: "tok-propertyName"
    }, {
      tag: WV.operator,
      class: "tok-operator"
    }, {
      tag: WV.comment,
      class: "tok-comment"
    }, {
      tag: WV.meta,
      class: "tok-meta"
    }, {
      tag: WV.invalid,
      class: "tok-invalid"
    }, {
      tag: WV.punctuation,
      class: "tok-punctuation"
    }])
  },
  55159: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV.h,
      h: () => IV.v,
      i: () => IV.I,
      l: () => IV.M,
      p: () => SV.m,
      r: () => lP,
      u: () => SV.N,
      w: () => SV.hb
    });
    var tV = PV(1661),
      pV = PV(1654),
      fV = PV(70),
      IV = PV(55116),
      SV = PV(55119),
      gV = PV(55137),
      jV = PV(55144);

    function ZV(VV, XV) {
      return PV => {
        let {
          state: tV,
          dispatch: pV
        } = PV;
        if (tV.readOnly) return !1;
        let fV = VV(XV, tV);
        return !!fV && (pV(tV.update(fV)), !0)
      }
    }
    const cV = ZV(nV, 0),
      bV = ZV(wV, 0),
      kV = ZV(((VV, XV) => wV(VV, XV, function(VV) {
        let XV = [];
        for (let PV of VV.selection.Lw) {
          let tV = VV.doc.lineAt(PV.from),
            pV = PV.to <= tV.to ? tV : VV.doc.lineAt(PV.to);
          pV.from > tV.from && pV.from == PV.to && (pV = PV.to == tV.to + 1 ? tV : VV.doc.lineAt(PV.to - 1));
          let fV = XV.length - 1;
          fV >= 0 && XV[fV].to > tV.from ? XV[fV].to = pV.to : XV.push({
            from: tV.from + /^\s*/.exec(tV.text)[0].length,
            to: pV.to
          })
        }
        return XV
      }(XV))), 0);

    function LV(VV, XV) {
      let PV = VV.languageDataAt("commentTokens", XV, 1);
      return PV.length ? PV[0] : {}
    }
    const TV = 50;

    function wV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XV.selection.Lw,
        tV = PV.map((VV => LV(XV, VV.from).block));
      if (!tV.every((VV => VV))) return null;
      let pV = PV.map(((VV, PV) => function(VV, XV, PV, tV) {
        let pV, fV, {
            open: IV,
            close: SV
          } = XV,
          gV = VV.sliceDoc(PV - TV, PV),
          jV = VV.sliceDoc(tV, tV + TV),
          ZV = /\s*$/.exec(gV)[0].length,
          cV = /^\s*/.exec(jV)[0].length,
          bV = gV.length - ZV;
        if (gV.slice(bV - IV.length, bV) == IV && jV.slice(cV, cV + SV.length) == SV) return {
          open: {
            pos: PV - ZV,
            margin: ZV && 1
          },
          close: {
            pos: tV + cV,
            margin: cV && 1
          }
        };
        tV - PV <= 2 * TV ? pV = fV = VV.sliceDoc(PV, tV) : (pV = VV.sliceDoc(PV, PV + TV), fV = VV.sliceDoc(tV - TV, tV));
        let kV = /^\s*/.exec(pV)[0].length,
          LV = /\s*$/.exec(fV)[0].length,
          wV = fV.length - LV - SV.length;
        return pV.slice(kV, kV + IV.length) == IV && fV.slice(wV, wV + SV.length) == SV ? {
          open: {
            pos: PV + kV + IV.length,
            margin: /\s/.test(pV.charAt(kV + IV.length)) ? 1 : 0
          },
          close: {
            pos: tV - LV - SV.length,
            margin: /\s/.test(fV.charAt(wV - 1)) ? 1 : 0
          }
        } : null
      }(XV, tV[PV], VV.from, VV.to)));
      if (2 != VV && !pV.every((VV => VV))) return {
        changes: XV.changes(PV.map(((VV, XV) => pV[XV] ? [] : [{
          from: VV.from,
          insert: tV[XV].open + " "
        }, {
          from: VV.to,
          insert: " " + tV[XV].close
        }])))
      };
      if (1 != VV && pV.some((VV => VV))) {
        let VV = [];
        for (let XV, PV = 0; PV < pV.length; PV++)
          if (XV = pV[PV]) {
            let pV = tV[PV],
              {
                open: fV,
                close: IV
              } = XV;
            VV.push({
              from: fV.pos - pV.open.length,
              to: fV.pos + fV.margin
            }, {
              from: IV.pos - IV.margin,
              to: IV.pos + pV.close.length
            })
          } return {
          changes: VV
        }
      }
      return null
    }

    function nV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XV.selection.Lw,
        tV = [],
        pV = -1;
      VV: for (let {
          from: fV,
          to: IV
        }
        of PV) {
        let VV, PV = tV.length,
          SV = 1e9;
        for (let gV = fV; gV <= IV;) {
          let PV = XV.doc.lineAt(gV);
          if (void 0 == VV && (VV = LV(XV, PV.from).line, !VV)) continue VV;
          if (PV.from > pV && (fV == IV || IV > PV.from)) {
            pV = PV.from;
            let XV = /^\s*/.exec(PV.text)[0].length,
              fV = XV == PV.length,
              IV = PV.text.slice(XV, XV + VV.length) == VV ? XV : -1;
            XV < PV.text.length && XV < SV && (SV = XV), tV.push({
              line: PV,
              comment: IV,
              token: VV,
              indent: XV,
              empty: fV,
              single: !1
            })
          }
          gV = PV.to + 1
        }
        if (SV < 1e9)
          for (let XV = PV; XV < tV.length; XV++) tV[XV].indent < tV[XV].line.text.length && (tV[XV].indent = SV);
        tV.length == PV + 1 && (tV[PV].single = !0)
      }
      if (2 != VV && tV.some((VV => VV.comment < 0 && (!VV.empty || VV.single)))) {
        let VV = [];
        for (let {
            line: XV,
            token: pV,
            indent: fV,
            empty: IV,
            single: SV
          }
          of tV) !SV && IV || VV.push({
          from: XV.from + fV,
          insert: pV + " "
        });
        let PV = XV.changes(VV);
        return {
          changes: PV,
          selection: XV.selection.map(PV, 1)
        }
      }
      if (1 != VV && tV.some((VV => VV.comment >= 0))) {
        let VV = [];
        for (let {
            line: XV,
            comment: PV,
            token: pV
          }
          of tV)
          if (PV >= 0) {
            let tV = XV.from + PV,
              fV = tV + pV.length;
            " " == XV.text[fV - XV.from] && fV++, VV.push({
              from: tV,
              to: fV
            })
          } return {
          changes: VV
        }
      }
      return null
    }
    const eV = IV.b.define(),
      sV = IV.b.define(),
      YV = IV.q.define(),
      UV = IV.q.define({
        combine: VV => (0, IV.Z)(VV, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (VV, XV) => XV
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (VV, XV) => (PV, tV) => VV(PV, tV) || XV(PV, tV)
        })
      }),
      CV = IV.M.define({
        create: () => QV.empty,
        update(VV, XV) {
          let PV = XV.state.facet(UV),
            tV = XV.annotation(eV);
          if (tV) {
            let pV = rV.fromTransaction(XV, tV.selection),
              fV = tV.side,
              IV = 0 == fV ? VV.undone : VV.done;
            return IV = pV ? WV(IV, IV.length, PV.minDepth, pV) : zV(IV, XV.startState.selection), new QV(0 == fV ? tV.rest : IV, 0 == fV ? IV : tV.rest)
          }
          let pV = XV.annotation(sV);
          if ("full" != pV && "before" != pV || (VV = VV.isolate()), !1 === XV.annotation(IV.R.addToHistory)) return XV.changes.empty ? VV : VV.addMapping(XV.changes.desc);
          let fV = rV.fromTransaction(XV),
            SV = XV.annotation(IV.R.time),
            gV = XV.annotation(IV.R.userEvent);
          return fV ? VV = VV.addChanges(fV, SV, gV, PV, XV) : XV.selection && (VV = VV.addSelection(XV.startState.selection, SV, gV, PV.newGroupDelay)), "full" != pV && "after" != pV || (VV = VV.isolate()), VV
        },
        toJSON: VV => ({
          done: VV.done.map((VV => VV.toJSON())),
          undone: VV.undone.map((VV => VV.toJSON()))
        }),
        fromJSON: VV => new QV(VV.done.map(rV.fromJSON), VV.undone.map(rV.fromJSON))
      });

    function lV(VV, XV) {
      return function(PV) {
        let {
          state: tV,
          dispatch: pV
        } = PV;
        if (!XV && tV.readOnly) return !1;
        let fV = tV.field(CV, !1);
        if (!fV) return !1;
        let IV = fV.pop(VV, tV, XV);
        return !!IV && (pV(IV), !0)
      }
    }
    const EV = lV(0, !1),
      OV = lV(1, !1),
      FV = lV(0, !0),
      KV = lV(1, !0);
    class rV {
      constructor(VV, XV, PV, tV, pV) {
        this.changes = VV, this.effects = XV, this.mapped = PV, this.startSelection = tV, this.selectionsAfter = pV
      }
      setSelAfter(VV) {
        return new rV(this.changes, this.effects, this.mapped, this.startSelection, VV)
      }
      toJSON() {
        var VV, XV, PV;
        return {
          changes: null === (VV = this.changes) || void 0 === VV ? void 0 : VV.toJSON(),
          mapped: null === (XV = this.mapped) || void 0 === XV ? void 0 : XV.toJSON(),
          startSelection: null === (PV = this.startSelection) || void 0 === PV ? void 0 : PV.toJSON(),
          selectionsAfter: this.selectionsAfter.map((VV => VV.toJSON()))
        }
      }
      static fromJSON(VV) {
        return new rV(VV.changes && IV.ChangeSet.fromJSON(VV.changes), [], VV.mapped && IV.d.fromJSON(VV.mapped), VV.startSelection && IV.i.fromJSON(VV.startSelection), VV.selectionsAfter.map(IV.i.fromJSON))
      }
      static fromTransaction(VV, XV) {
        let PV = aV;
        for (let tV of VV.startState.facet(YV)) {
          let XV = tV(VV);
          XV.length && (PV = PV.concat(XV))
        }
        return !PV.length && VV.changes.empty ? null : new rV(VV.changes.invert(VV.startState.doc), PV, void 0, XV || VV.startState.selection, aV)
      }
      static selection(VV) {
        return new rV(void 0, aV, void 0, void 0, VV)
      }
    }

    function WV(VV, XV, PV, tV) {
      let pV = XV + 1 > PV + 20 ? XV - PV - 1 : 0,
        fV = VV.slice(pV, XV);
      return fV.push(tV), fV
    }

    function dV(VV, XV) {
      return VV.length ? XV.length ? VV.concat(XV) : VV : XV
    }
    const aV = [],
      iV = 200;

    function zV(VV, XV) {
      if (VV.length) {
        let PV = VV[VV.length - 1],
          tV = PV.selectionsAfter.slice(Math.max(0, PV.selectionsAfter.length - iV));
        return tV.length && tV[tV.length - 1].eq(XV) ? VV : (tV.push(XV), WV(VV, VV.length - 1, 1e9, PV.setSelAfter(tV)))
      }
      return [rV.selection([XV])]
    }

    function uV(VV) {
      let XV = VV[VV.length - 1],
        PV = VV.slice();
      return PV[VV.length - 1] = XV.setSelAfter(XV.selectionsAfter.slice(0, XV.selectionsAfter.length - 1)), PV
    }

    function vV(VV, XV) {
      if (!VV.length) return VV;
      let PV = VV.length,
        tV = aV;
      for (; PV;) {
        let pV = DV(VV[PV - 1], XV, tV);
        if (pV.changes && !pV.changes.empty || pV.effects.length) {
          let XV = VV.slice(0, PV);
          return XV[PV - 1] = pV, XV
        }
        XV = pV.mapped, PV--, tV = pV.selectionsAfter
      }
      return tV.length ? [rV.selection(tV)] : aV
    }

    function DV(VV, XV, PV) {
      let tV = dV(VV.selectionsAfter.length ? VV.selectionsAfter.map((VV => VV.map(XV))) : aV, PV);
      if (!VV.changes) return rV.selection(tV);
      let pV = VV.changes.map(XV),
        fV = XV.mapDesc(VV.changes, !0),
        SV = VV.mapped ? VV.mapped.composeDesc(fV) : fV;
      return new rV(pV, IV.I.mapEffects(VV.effects, XV), SV, VV.startSelection.map(fV), tV)
    }
    const BV = /^(input\.type|delete)($|\.)/;
    class QV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = VV, this.undone = XV, this.prevTime = PV, this.prevUserEvent = tV
      }
      isolate() {
        return this.prevTime ? new QV(this.done, this.undone) : this
      }
      addChanges(VV, XV, PV, tV, pV) {
        let fV = this.done,
          SV = fV[fV.length - 1];
        return fV = SV && SV.changes && !SV.changes.empty && VV.changes && (!PV || BV.test(PV)) && (!SV.selectionsAfter.length && XV - this.prevTime < tV.newGroupDelay && tV.joinToEvent(pV, function(VV, XV) {
          let PV = [],
            tV = !1;
          return VV.iterChangedRanges(((VV, XV) => PV.push(VV, XV))), XV.iterChangedRanges(((VV, XV, pV, fV) => {
            for (let IV = 0; IV < PV.length;) {
              let VV = PV[IV++],
                XV = PV[IV++];
              fV >= VV && pV <= XV && (tV = !0)
            }
          })), tV
        }(SV.changes, VV.changes)) || "input.type.compose" == PV) ? WV(fV, fV.length - 1, tV.minDepth, new rV(VV.changes.compose(SV.changes), dV(IV.I.mapEffects(VV.effects, SV.changes), SV.effects), SV.mapped, SV.startSelection, aV)) : WV(fV, fV.length, tV.minDepth, VV), new QV(fV, aV, XV, PV)
      }
      addSelection(VV, XV, PV, tV) {
        let pV = this.done.length ? this.done[this.done.length - 1].selectionsAfter : aV;
        return pV.length > 0 && XV - this.prevTime < tV && PV == this.prevUserEvent && PV && /^select($|\.)/.test(PV) && (fV = pV[pV.length - 1], IV = VV, fV.Lw.length == IV.Lw.length && 0 === fV.Lw.filter(((VV, XV) => VV.empty != IV.Lw[XV].empty)).length) ? this : new QV(zV(this.done, VV), this.undone, XV, PV);
        var fV, IV
      }
      addMapping(VV) {
        return new QV(vV(this.done, VV), vV(this.undone, VV), this.prevTime, this.prevUserEvent)
      }
      pop(VV, XV, PV) {
        let tV = 0 == VV ? this.done : this.undone;
        if (0 == tV.length) return null;
        let pV = tV[tV.length - 1],
          fV = pV.selectionsAfter[0] || (pV.startSelection ? pV.startSelection.map(pV.changes.invertedDesc, 1) : XV.selection);
        if (PV && pV.selectionsAfter.length) return XV.update({
          selection: pV.selectionsAfter[pV.selectionsAfter.length - 1],
          annotations: eV.of({
            side: VV,
            rest: uV(tV),
            selection: fV
          }),
          userEvent: 0 == VV ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (pV.changes) {
          let PV = 1 == tV.length ? aV : tV.slice(0, tV.length - 1);
          return pV.mapped && (PV = vV(PV, pV.mapped)), XV.update({
            changes: pV.changes,
            selection: pV.startSelection,
            effects: pV.effects,
            annotations: eV.of({
              side: VV,
              rest: PV,
              selection: fV
            }),
            filter: !1,
            userEvent: 0 == VV ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    QV.empty = new QV(aV, aV);
    const oV = [{
      key: "Mod-z",
      run: EV,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: OV,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: OV,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: FV,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: KV,
      preventDefault: !0
    }];

    function hV(VV, XV) {
      return IV.i.create(VV.Lw.map(XV), VV.mainIndex)
    }

    function qV(VV, XV) {
      return VV.update({
        selection: XV,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function GV(VV, XV) {
      let {
        state: PV,
        dispatch: tV
      } = VV, pV = hV(PV.selection, XV);
      return !pV.eq(PV.selection, !0) && (tV(qV(PV, pV)), !0)
    }

    function JV(VV, XV) {
      return IV.i.cursor(XV ? VV.to : VV.from)
    }

    function NV(VV, XV) {
      return GV(VV, (PV => PV.empty ? VV.moveByChar(PV, XV) : JV(PV, XV)))
    }

    function RV(VV) {
      return VV.textDirectionAt(VV.state.selection.main.head) == SV.e.LTR
    }
    const MV = VV => NV(VV, !RV(VV)),
      AV = VV => NV(VV, RV(VV));

    function yV(VV, XV) {
      return GV(VV, (PV => PV.empty ? VV.moveByGroup(PV, XV) : JV(PV, XV)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function xV(VV, XV, PV) {
      if (XV.type.prop(PV)) return !0;
      let tV = XV.to - XV.from;
      return tV && (tV > 2 || /[^\s,.;:]/.test(VV.sliceDoc(XV.from, XV.to))) || XV.firstChild
    }

    function HV(VV, XV, PV) {
      let tV, pV, fV = (0, gV.vb)(VV).resolveInner(XV.head),
        SV = PV ? jV.i.closedBy : jV.i.openedBy;
      for (let IV = XV.head;;) {
        let XV = PV ? fV.childAfter(IV) : fV.childBefore(IV);
        if (!XV) break;
        xV(VV, XV, SV) ? fV = XV : IV = PV ? XV.to : XV.from
      }
      return pV = fV.type.prop(SV) && (tV = PV ? (0, gV.hb)(VV, fV.from, 1) : (0, gV.hb)(VV, fV.to, -1)) && tV.matched ? PV ? tV.end.to : tV.end.from : PV ? fV.to : fV.from, IV.i.cursor(pV, PV ? -1 : 1)
    }

    function mV(VV, XV) {
      return GV(VV, (PV => {
        if (!PV.empty) return JV(PV, XV);
        let tV = VV.moveVertically(PV, XV);
        return tV.head != PV.head ? tV : VV.moveToLineBoundary(PV, XV)
      }))
    }
    const VX = VV => mV(VV, !1),
      XX = VV => mV(VV, !0);

    function PX(VV) {
      let XV, PV = VV.scrollDOM.clientHeight < VV.scrollDOM.scrollHeight - 2,
        tV = 0,
        pV = 0;
      if (PV) {
        for (let XV of VV.state.facet(SV.h.scrollMargins)) {
          let PV = XV(VV);
          (null === PV || void 0 === PV ? void 0 : PV.top) && (tV = Math.max(null === PV || void 0 === PV ? void 0 : PV.top, tV)), (null === PV || void 0 === PV ? void 0 : PV.bottom) && (pV = Math.max(null === PV || void 0 === PV ? void 0 : PV.bottom, pV))
        }
        XV = VV.scrollDOM.clientHeight - tV - pV
      } else XV = (VV.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: tV,
        marginBottom: pV,
        selfScroll: PV,
        height: Math.max(VV.defaultLineHeight, XV - 5)
      }
    }

    function tX(VV, XV) {
      let PV, tV = PX(VV),
        {
          state: pV
        } = VV,
        fV = hV(pV.selection, (PV => PV.empty ? VV.moveVertically(PV, XV, tV.height) : JV(PV, XV)));
      if (fV.eq(pV.selection)) return !1;
      if (tV.selfScroll) {
        let XV = VV.coordsAtPos(pV.selection.main.head),
          IV = VV.scrollDOM.getBoundingClientRect(),
          gV = IV.top + tV.marginTop,
          jV = IV.bottom - tV.marginBottom;
        XV && XV.top > gV && XV.bottom < jV && (PV = SV.h.scrollIntoView(fV.main.head, {
          y: "start",
          yMargin: XV.top - gV
        }))
      }
      return VV.dispatch(qV(pV, fV), {
        effects: PV
      }), !0
    }
    const pX = VV => tX(VV, !1),
      fX = VV => tX(VV, !0);

    function IX(VV, XV, PV) {
      let tV = VV.lineBlockAt(XV.head),
        pV = VV.moveToLineBoundary(XV, PV);
      if (pV.head == XV.head && pV.head != (PV ? tV.to : tV.from) && (pV = VV.moveToLineBoundary(XV, PV, !1)), !PV && pV.head == tV.from && tV.length) {
        let PV = /^\s*/.exec(VV.state.sliceDoc(tV.from, Math.min(tV.from + 100, tV.to)))[0].length;
        PV && XV.head != tV.from + PV && (pV = IV.i.cursor(tV.from + PV))
      }
      return pV
    }

    function SX(VV, XV, PV) {
      let tV = !1,
        pV = hV(VV.selection, (XV => {
          let pV = (0, gV.hb)(VV, XV.head, -1) || (0, gV.hb)(VV, XV.head, 1) || XV.head > 0 && (0, gV.hb)(VV, XV.head - 1, 1) || XV.head < VV.doc.length && (0, gV.hb)(VV, XV.head + 1, -1);
          if (!pV || !pV.end) return XV;
          tV = !0;
          let fV = pV.start.from == XV.head ? pV.end.to : pV.end.from;
          return PV ? IV.i.range(XV.anchor, fV) : IV.i.cursor(fV)
        }));
      return !!tV && (XV(qV(VV, pV)), !0)
    }

    function gX(VV, XV) {
      let PV = hV(VV.state.selection, (VV => {
        let PV = XV(VV);
        return IV.i.range(VV.anchor, PV.head, PV.goalColumn, PV.bidiLevel || void 0, PV.assoc)
      }));
      return !PV.eq(VV.state.selection) && (VV.dispatch(qV(VV.state, PV)), !0)
    }

    function jX(VV, XV) {
      return gX(VV, (PV => VV.moveByChar(PV, XV)))
    }
    const ZX = VV => jX(VV, !RV(VV)),
      cX = VV => jX(VV, RV(VV));

    function bX(VV, XV) {
      return gX(VV, (PV => VV.moveByGroup(PV, XV)))
    }

    function kX(VV, XV) {
      return gX(VV, (PV => VV.moveVertically(PV, XV)))
    }
    const LX = VV => kX(VV, !1),
      TX = VV => kX(VV, !0);

    function wX(VV, XV) {
      return gX(VV, (PV => VV.moveVertically(PV, XV, PX(VV).height)))
    }
    const nX = VV => wX(VV, !1),
      eX = VV => wX(VV, !0),
      sX = VV => {
        let {
          state: XV,
          dispatch: PV
        } = VV;
        return PV(qV(XV, {
          anchor: 0
        })), !0
      },
      YX = VV => {
        let {
          state: XV,
          dispatch: PV
        } = VV;
        return PV(qV(XV, {
          anchor: XV.doc.length
        })), !0
      },
      UX = VV => {
        let {
          state: XV,
          dispatch: PV
        } = VV;
        return PV(qV(XV, {
          anchor: XV.selection.main.anchor,
          head: 0
        })), !0
      },
      CX = VV => {
        let {
          state: XV,
          dispatch: PV
        } = VV;
        return PV(qV(XV, {
          anchor: XV.selection.main.anchor,
          head: XV.doc.length
        })), !0
      };

    function lX(VV, XV) {
      let {
        state: PV
      } = VV, tV = PV.selection, pV = PV.selection.Lw.slice();
      for (let fV of PV.selection.Lw) {
        let tV = PV.doc.lineAt(fV.head);
        if (XV ? tV.to < VV.state.doc.length : tV.from > 0)
          for (let PV = fV;;) {
            let fV = VV.moveVertically(PV, XV);
            if (fV.head < tV.from || fV.head > tV.to) {
              pV.some((VV => VV.head == fV.head)) || pV.push(fV);
              break
            }
            if (fV.head == PV.head) break;
            PV = fV
          }
      }
      return pV.length != tV.Lw.length && (VV.dispatch(qV(PV, IV.i.create(pV, pV.length - 1))), !0)
    }

    function EX(VV, XV) {
      if (VV.state.readOnly) return !1;
      let PV = "delete.selection",
        {
          state: tV
        } = VV,
        pV = tV.changeByRange((tV => {
          let {
            from: pV,
            to: fV
          } = tV;
          if (pV == fV) {
            let IV = XV(tV);
            IV < pV ? (PV = "delete.backward", IV = OX(VV, IV, !1)) : IV > pV && (PV = "delete.forward", IV = OX(VV, IV, !0)), pV = Math.min(pV, IV), fV = Math.max(fV, IV)
          } else pV = OX(VV, pV, !1), fV = OX(VV, fV, !0);
          return pV == fV ? {
            range: tV
          } : {
            changes: {
              from: pV,
              to: fV
            },
            range: IV.i.cursor(pV, pV < tV.head ? -1 : 1)
          }
        }));
      return !pV.changes.empty && (VV.dispatch(tV.update(pV, {
        scrollIntoView: !0,
        userEvent: PV,
        effects: "delete.selection" == PV ? SV.h.announce.of(tV.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function OX(VV, XV, PV) {
      if (VV instanceof SV.h)
        for (let tV of VV.state.facet(SV.h.atomicRanges).map((XV => XV(VV)))) tV.between(XV, XV, ((VV, tV) => {
          VV < XV && tV > XV && (XV = PV ? tV : VV)
        }));
      return XV
    }
    const FX = (VV, XV, PV) => EX(VV, (tV => {
        let pV, fV, SV = tV.from,
          {
            state: jV
          } = VV,
          ZV = jV.doc.lineAt(SV);
        if (PV && !XV && SV > ZV.from && SV < ZV.from + 200 && !/[^ \t]/.test(pV = ZV.text.slice(0, SV - ZV.from))) {
          if ("\t" == pV[pV.length - 1]) return SV - 1;
          let VV = (0, IV.bb)(pV, jV.tabSize) % (0, gV.Q)(jV) || (0, gV.Q)(jV);
          for (let XV = 0; XV < VV && " " == pV[pV.length - 1 - XV]; XV++) SV--;
          fV = SV
        } else fV = (0, IV.cb)(ZV.text, SV - ZV.from, XV, XV) + ZV.from, fV == SV && ZV.number != (XV ? jV.doc.lines : 1) ? fV += XV ? 1 : -1 : !XV && /[\ufe00-\ufe0f]/.test(ZV.text.slice(fV - ZV.from, SV - ZV.from)) && (fV = (0, IV.cb)(ZV.text, fV - ZV.from, !1, !1) + ZV.from);
        return fV
      })),
      KX = VV => FX(VV, !1, !0),
      rX = VV => FX(VV, !0, !1),
      WX = (VV, XV) => EX(VV, (PV => {
        let tV = PV.head,
          {
            state: pV
          } = VV,
          fV = pV.doc.lineAt(tV),
          SV = pV.charCategorizer(tV);
        for (let VV = null;;) {
          if (tV == (XV ? fV.to : fV.from)) {
            tV == PV.head && fV.number != (XV ? pV.doc.lines : 1) && (tV += XV ? 1 : -1);
            break
          }
          let gV = (0, IV.cb)(fV.text, tV - fV.from, XV) + fV.from,
            jV = fV.text.slice(Math.min(tV, gV) - fV.from, Math.max(tV, gV) - fV.from),
            ZV = SV(jV);
          if (null != VV && ZV != VV) break;
          " " == jV && tV == PV.head || (VV = ZV), tV = gV
        }
        return tV
      })),
      dX = VV => WX(VV, !1);

    function aX(VV) {
      let XV = [],
        PV = -1;
      for (let tV of VV.selection.Lw) {
        let pV = VV.doc.lineAt(tV.from),
          fV = VV.doc.lineAt(tV.to);
        if (tV.empty || tV.to != fV.from || (fV = VV.doc.lineAt(tV.to - 1)), PV >= pV.number) {
          let VV = XV[XV.length - 1];
          VV.to = fV.to, VV.Lw.push(tV)
        } else XV.push({
          from: pV.from,
          to: fV.to,
          Lw: [tV]
        });
        PV = fV.number + 1
      }
      return XV
    }

    function iX(VV, XV, PV) {
      if (VV.readOnly) return !1;
      let tV = [],
        pV = [];
      for (let fV of aX(VV)) {
        if (PV ? fV.to == VV.doc.length : 0 == fV.from) continue;
        let XV = VV.doc.lineAt(PV ? fV.to + 1 : fV.from - 1),
          SV = XV.length + 1;
        if (PV) {
          tV.push({
            from: fV.to,
            to: XV.to
          }, {
            from: fV.from,
            insert: XV.text + VV.lineBreak
          });
          for (let XV of fV.Lw) pV.push(IV.i.range(Math.min(VV.doc.length, XV.anchor + SV), Math.min(VV.doc.length, XV.head + SV)))
        } else {
          tV.push({
            from: XV.from,
            to: fV.from
          }, {
            from: fV.to,
            insert: VV.lineBreak + XV.text
          });
          for (let VV of fV.Lw) pV.push(IV.i.range(VV.anchor - SV, VV.head - SV))
        }
      }
      return !!tV.length && (XV(VV.update({
        changes: tV,
        scrollIntoView: !0,
        selection: IV.i.create(pV, VV.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function zX(VV, XV, PV) {
      if (VV.readOnly) return !1;
      let tV = [];
      for (let fV of aX(VV)) PV ? tV.push({
        from: fV.from,
        insert: VV.doc.slice(fV.from, fV.to) + VV.lineBreak
      }) : tV.push({
        from: fV.to,
        insert: VV.lineBreak + VV.doc.slice(fV.from, fV.to)
      });
      let pV = VV.changes(tV);
      return XV(VV.update({
        changes: pV,
        selection: VV.selection.map(pV, PV ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const uX = vX(!1);

    function vX(VV) {
      return XV => {
        let {
          state: PV,
          dispatch: tV
        } = XV;
        if (PV.readOnly) return !1;
        let pV = PV.changeByRange((XV => {
          let {
            from: tV,
            to: pV
          } = XV, fV = PV.doc.lineAt(tV), SV = !VV && tV == pV && function(VV, XV) {
            if (/\(\)|\[\]|\{\}/.test(VV.sliceDoc(XV - 1, XV + 1))) return {
              from: XV,
              to: XV
            };
            let PV, tV = (0, gV.vb)(VV).resolveInner(XV),
              pV = tV.childBefore(XV),
              fV = tV.childAfter(XV);
            return pV && fV && pV.to <= XV && fV.from >= XV && (PV = pV.type.prop(jV.i.closedBy)) && PV.indexOf(fV.name) > -1 && VV.doc.lineAt(pV.to).from == VV.doc.lineAt(fV.from).from && !/\S/.test(VV.sliceDoc(pV.to, fV.from)) ? {
              from: pV.to,
              to: fV.from
            } : null
          }(PV, tV);
          VV && (tV = pV = (pV <= fV.to ? fV : PV.doc.lineAt(pV)).to);
          let ZV = new gV.g(PV, {
              simulateBreak: tV,
              simulateDoubleBreak: !!SV
            }),
            cV = (0, gV.U)(ZV, tV);
          for (null == cV && (cV = (0, IV.bb)(/^\s*/.exec(PV.doc.lineAt(tV).text)[0], PV.tabSize)); pV < fV.to && /\s/.test(fV.text[pV - fV.from]);) pV++;
          SV ? ({
            from: tV,
            to: pV
          } = SV) : tV > fV.from && tV < fV.from + 100 && !/\S/.test(fV.text.slice(0, tV)) && (tV = fV.from);
          let bV = ["", (0, gV.$)(PV, cV)];
          return SV && bV.push((0, gV.$)(PV, ZV.lineIndent(fV.from, -1))), {
            changes: {
              from: tV,
              to: pV,
              insert: IV.Q.of(bV)
            },
            range: IV.i.cursor(tV + 1 + bV[1].length)
          }
        }));
        return tV(PV.update(pV, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function DX(VV, XV) {
      let PV = -1;
      return VV.changeByRange((tV => {
        let pV = [];
        for (let IV = tV.from; IV <= tV.to;) {
          let fV = VV.doc.lineAt(IV);
          fV.number > PV && (tV.empty || tV.to > fV.from) && (XV(fV, pV, tV), PV = fV.number), IV = fV.to + 1
        }
        let fV = VV.changes(pV);
        return {
          changes: pV,
          range: IV.i.range(fV.mapPos(tV.anchor, 1), fV.mapPos(tV.head, 1))
        }
      }))
    }
    const BX = VV => {
        let {
          state: XV,
          dispatch: PV
        } = VV;
        return !XV.readOnly && (PV(XV.update(DX(XV, ((VV, PV) => {
          PV.push({
            from: VV.from,
            insert: XV.facet(gV.db)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      QX = VV => {
        let {
          state: XV,
          dispatch: PV
        } = VV;
        return !XV.readOnly && (PV(XV.update(DX(XV, ((VV, PV) => {
          let tV = /^\s*/.exec(VV.text)[0];
          if (!tV) return;
          let pV = (0, IV.bb)(tV, XV.tabSize),
            fV = 0,
            SV = (0, gV.$)(XV, Math.max(0, pV - (0, gV.Q)(XV)));
          for (; fV < tV.length && fV < SV.length && tV.charCodeAt(fV) == SV.charCodeAt(fV);) fV++;
          PV.push({
            from: VV.from + fV,
            to: VV.from + tV.length,
            insert: SV.slice(fV)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      oX = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: VV => GV(VV, (XV => HV(VV.state, XV, !RV(VV)))),
        shift: VV => gX(VV, (XV => HV(VV.state, XV, !RV(VV))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: VV => GV(VV, (XV => HV(VV.state, XV, RV(VV)))),
        shift: VV => gX(VV, (XV => HV(VV.state, XV, RV(VV))))
      }, {
        key: "Alt-ArrowUp",
        run: VV => {
          let {
            state: XV,
            dispatch: PV
          } = VV;
          return iX(XV, PV, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: VV => {
          let {
            state: XV,
            dispatch: PV
          } = VV;
          return zX(XV, PV, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: VV => {
          let {
            state: XV,
            dispatch: PV
          } = VV;
          return iX(XV, PV, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: VV => {
          let {
            state: XV,
            dispatch: PV
          } = VV;
          return zX(XV, PV, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: VV => lX(VV, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: VV => lX(VV, !0)
      }, {
        key: "Escape",
        run: VV => {
          let {
            state: XV,
            dispatch: PV
          } = VV, tV = XV.selection, pV = null;
          return tV.Lw.length > 1 ? pV = IV.i.create([tV.main]) : tV.main.empty || (pV = IV.i.create([IV.i.cursor(tV.main.head)])), !!pV && (PV(qV(XV, pV)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: vX(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: VV => {
          let {
            state: XV,
            dispatch: PV
          } = VV, tV = aX(XV).map((VV => {
            let {
              from: PV,
              to: tV
            } = VV;
            return IV.i.range(PV, Math.min(tV + 1, XV.doc.length))
          }));
          return PV(XV.update({
            selection: IV.i.create(tV),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: VV => {
          let {
            state: XV,
            dispatch: PV
          } = VV, tV = hV(XV.selection, (VV => {
            let PV = (0, gV.vb)(XV),
              tV = PV.resolveStack(VV.from, 1);
            if (VV.empty) {
              let XV = PV.resolveStack(VV.from, -1);
              XV.node.from >= tV.node.from && XV.node.to <= tV.node.to && (tV = XV)
            }
            for (let XV = tV; XV; XV = XV.next) {
              let {
                node: PV
              } = XV;
              if ((PV.from < VV.from && PV.to >= VV.to || PV.to > VV.to && PV.from <= VV.from) && XV.next) return IV.i.range(PV.to, PV.from)
            }
            return VV
          }));
          return !tV.eq(XV.selection) && (PV(qV(XV, tV)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: QX
      }, {
        key: "Mod-]",
        run: BX
      }, {
        key: "Mod-Alt-\\",
        run: VV => {
          let {
            state: XV,
            dispatch: PV
          } = VV;
          if (XV.readOnly) return !1;
          let tV = Object.create(null),
            pV = new gV.g(XV, {
              overrideIndentation: VV => {
                let XV = tV[VV];
                return null == XV ? -1 : XV
              }
            }),
            fV = DX(XV, ((VV, PV, fV) => {
              let IV = (0, gV.U)(pV, VV.from);
              if (null == IV) return;
              /\S/.test(VV.text) || (IV = 0);
              let SV = /^\s*/.exec(VV.text)[0],
                jV = (0, gV.$)(XV, IV);
              (SV != jV || fV.from < VV.from + SV.length) && (tV[VV.from] = IV, PV.push({
                from: VV.from,
                to: VV.from + SV.length,
                insert: jV
              }))
            }));
          return fV.changes.empty || PV(XV.update(fV, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: VV => {
          if (VV.state.readOnly) return !1;
          let {
            state: XV
          } = VV, PV = XV.changes(aX(XV).map((VV => {
            let {
              from: PV,
              to: tV
            } = VV;
            return PV > 0 ? PV-- : tV < XV.doc.length && tV++, {
              from: PV,
              to: tV
            }
          }))), tV = hV(XV.selection, (XV => {
            let PV;
            if (VV.lineWrapping) {
              let tV = VV.lineBlockAt(XV.head),
                pV = VV.coordsAtPos(XV.head, XV.assoc || 1);
              pV && (PV = tV.bottom + VV.documentTop - pV.bottom + VV.defaultLineHeight / 2)
            }
            return VV.moveVertically(XV, !0, PV)
          })).map(PV);
          return VV.dispatch({
            changes: PV,
            selection: tV,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: VV => {
          let {
            state: XV,
            dispatch: PV
          } = VV;
          return SX(XV, PV, !1)
        }
      }, {
        key: "Mod-/",
        run: VV => {
          let {
            state: XV
          } = VV, PV = XV.doc.lineAt(XV.selection.main.from), tV = LV(VV.state, PV.from);
          return tV.line ? cV(VV) : !!tV.block && kV(VV)
        }
      }, {
        key: "Alt-A",
        run: bV
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: VV => (VV.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: MV,
        shift: ZX,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: VV => yV(VV, !RV(VV)),
        shift: VV => bX(VV, !RV(VV)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: VV => GV(VV, (XV => IX(VV, XV, !RV(VV)))),
        shift: VV => gX(VV, (XV => IX(VV, XV, !RV(VV)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: AV,
        shift: cX,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: VV => yV(VV, RV(VV)),
        shift: VV => bX(VV, RV(VV)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: VV => GV(VV, (XV => IX(VV, XV, RV(VV)))),
        shift: VV => gX(VV, (XV => IX(VV, XV, RV(VV)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: VX,
        shift: LX,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: sX,
        shift: UX
      }, {
        mac: "Ctrl-ArrowUp",
        run: pX,
        shift: nX
      }, {
        key: "ArrowDown",
        run: XX,
        shift: TX,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: YX,
        shift: CX
      }, {
        mac: "Ctrl-ArrowDown",
        run: fX,
        shift: eX
      }, {
        key: "PageUp",
        run: pX,
        shift: nX
      }, {
        key: "PageDown",
        run: fX,
        shift: eX
      }, {
        key: "Home",
        run: VV => GV(VV, (XV => IX(VV, XV, !1))),
        shift: VV => gX(VV, (XV => IX(VV, XV, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: sX,
        shift: UX
      }, {
        key: "End",
        run: VV => GV(VV, (XV => IX(VV, XV, !0))),
        shift: VV => gX(VV, (XV => IX(VV, XV, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: YX,
        shift: CX
      }, {
        key: "Enter",
        run: uX,
        shift: uX
      }, {
        key: "Mod-a",
        run: VV => {
          let {
            state: XV,
            dispatch: PV
          } = VV;
          return PV(XV.update({
            selection: {
              anchor: 0,
              head: XV.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: KX,
        shift: KX,
        preventDefault: !0
      }, {
        key: "Delete",
        run: rX,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: dX,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: VV => WX(VV, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: VV => EX(VV, (XV => {
          let PV = VV.moveToLineBoundary(XV, !1).head;
          return XV.head > PV ? PV : Math.max(0, XV.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: VV => EX(VV, (XV => {
          let PV = VV.moveToLineBoundary(XV, !0).head;
          return XV.head < PV ? PV : Math.min(VV.state.doc.length, XV.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: MV,
        shift: ZX,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: AV,
        shift: cX
      }, {
        key: "Ctrl-p",
        run: VX,
        shift: LX
      }, {
        key: "Ctrl-n",
        run: XX,
        shift: TX
      }, {
        key: "Ctrl-a",
        run: VV => GV(VV, (XV => IV.i.cursor(VV.lineBlockAt(XV.head).from, 1))),
        shift: VV => gX(VV, (XV => IV.i.cursor(VV.lineBlockAt(XV.head).from)))
      }, {
        key: "Ctrl-e",
        run: VV => GV(VV, (XV => IV.i.cursor(VV.lineBlockAt(XV.head).to, -1))),
        shift: VV => gX(VV, (XV => IV.i.cursor(VV.lineBlockAt(XV.head).to)))
      }, {
        key: "Ctrl-d",
        run: rX
      }, {
        key: "Ctrl-h",
        run: KX
      }, {
        key: "Ctrl-k",
        run: VV => EX(VV, (XV => {
          let PV = VV.lineBlockAt(XV.head).to;
          return XV.head < PV ? PV : Math.min(VV.state.doc.length, XV.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: dX
      }, {
        key: "Ctrl-o",
        run: VV => {
          let {
            state: XV,
            dispatch: PV
          } = VV;
          if (XV.readOnly) return !1;
          let tV = XV.changeByRange((VV => ({
            changes: {
              from: VV.from,
              to: VV.to,
              insert: IV.Q.of(["", ""])
            },
            range: IV.i.cursor(VV.from)
          })));
          return PV(XV.update(tV, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: VV => {
          let {
            state: XV,
            dispatch: PV
          } = VV;
          if (XV.readOnly) return !1;
          let tV = XV.changeByRange((VV => {
            if (!VV.empty || 0 == VV.from || VV.from == XV.doc.length) return {
              range: VV
            };
            let PV = VV.from,
              tV = XV.doc.lineAt(PV),
              pV = PV == tV.from ? PV - 1 : (0, IV.cb)(tV.text, PV - tV.from, !1) + tV.from,
              fV = PV == tV.to ? PV + 1 : (0, IV.cb)(tV.text, PV - tV.from, !0) + tV.from;
            return {
              changes: {
                from: pV,
                to: fV,
                insert: XV.doc.slice(PV, fV).append(XV.doc.slice(pV, PV))
              },
              range: IV.i.cursor(fV)
            }
          }));
          return !tV.changes.empty && (PV(XV.update(tV, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: fX
      }].map((VV => ({
        mac: VV.key,
        run: VV.run,
        shift: VV.shift
      }))))),
      hX = {
        key: "Tab",
        run: BX,
        shift: QX
      };
    var qX = PV(55162),
      GX = PV(55108),
      JX = PV(55169),
      NX = function(VV) {
        void 0 === VV && (VV = {});
        var {
          crosshairCursor: XV = !1
        } = VV, PV = [];
        !1 !== VV.closeBracketsKeymap && (PV = PV.concat(GX.h)), !1 !== VV.defaultKeymap && (PV = PV.concat(oX)), !1 !== VV.searchKeymap && (PV = PV.concat(qX.k)), !1 !== VV.historyKeymap && (PV = PV.concat(oV)), !1 !== VV.foldKeymap && (PV = PV.concat(gV.K)), !1 !== VV.completionKeymap && (PV = PV.concat(GX.p)), !1 !== VV.lintKeymap && (PV = PV.concat(JX.e));
        var tV = [];
        return !1 !== VV.lineNumbers && tV.push((0, SV.U)()), !1 !== VV.highlightActiveLineGutter && tV.push((0, SV.I)()), !1 !== VV.highlightSpecialChars && tV.push((0, SV.M)()), !1 !== VV.history && tV.push(function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [CV, UV.of(VV), SV.h.domEventHandlers({
            beforeinput(VV, XV) {
              let PV = "historyUndo" == VV.inputType ? EV : "historyRedo" == VV.inputType ? OV : null;
              return !!PV && (VV.preventDefault(), PV(XV))
            }
          })]
        }()), !1 !== VV.foldGutter && tV.push((0, gV.F)()), !1 !== VV.drawSelection && tV.push((0, SV.t)()), !1 !== VV.dropCursor && tV.push((0, SV.x)()), !1 !== VV.allowMultipleSelections && tV.push(IV.m.allowMultipleSelections.of(!0)), !1 !== VV.indentOnInput && tV.push((0, gV._)()), !1 !== VV.syntaxHighlighting && tV.push((0, gV.nb)(gV.u, {
          fallback: !0
        })), !1 !== VV.bracketMatching && tV.push((0, gV.q)()), !1 !== VV.closeBrackets && tV.push((0, GX.k)()), !1 !== VV.autocompletion && tV.push((0, GX.d)()), !1 !== VV.rectangularSelection && tV.push((0, SV._)()), !1 !== XV && tV.push((0, SV.p)()), !1 !== VV.highlightActiveLine && tV.push((0, SV.K)()), !1 !== VV.highlightSelectionMatches && tV.push((0, qX.g)()), VV.tabSize && "number" === typeof VV.tabSize && tV.push(gV.db.of(" ".repeat(VV.tabSize))), tV.concat([SV.R.of(PV.flat())]).filter(Boolean)
      },
      RX = PV(55150);
    const MX = "#e5c07b",
      AX = "#e06c75",
      yX = "#56b6c2",
      xX = "#ffffff",
      HX = "#abb2bf",
      mX = "#7d8799",
      VP = "#61afef",
      XP = "#98c379",
      PP = "#d19a66",
      tP = "#c678dd",
      pP = "#21252b",
      fP = "#2c313a",
      IP = "#282c34",
      SP = "#353a42",
      gP = "#3E4451",
      jP = "#528bff",
      ZP = SV.h.theme({
        "&": {
          color: HX,
          backgroundColor: IP
        },
        ".cm-content": {
          caretColor: jP
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: jP
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: gP
        },
        ".cm-panels": {
          backgroundColor: pP,
          color: HX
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
          backgroundColor: IP,
          color: mX,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: fP
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: SP
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: SP,
          borderBottomColor: SP
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: fP,
            color: HX
          }
        }
      }, {
        dark: !0
      }),
      cP = gV.e.define([{
        tag: RX.m.keyword,
        color: tP
      }, {
        tag: [RX.m.name, RX.m.deleted, RX.m.character, RX.m.propertyName, RX.m.macroName],
        color: AX
      }, {
        tag: [RX.m.function(RX.m.variableName), RX.m.labelName],
        color: VP
      }, {
        tag: [RX.m.color, RX.m.constant(RX.m.name), RX.m.standard(RX.m.name)],
        color: PP
      }, {
        tag: [RX.m.definition(RX.m.name), RX.m.separator],
        color: HX
      }, {
        tag: [RX.m.typeName, RX.m.className, RX.m.number, RX.m.changed, RX.m.annotation, RX.m.modifier, RX.m.self, RX.m.namespace],
        color: MX
      }, {
        tag: [RX.m.operator, RX.m.operatorKeyword, RX.m.url, RX.m.escape, RX.m.regexp, RX.m.link, RX.m.special(RX.m.string)],
        color: yX
      }, {
        tag: [RX.m.meta, RX.m.comment],
        color: mX
      }, {
        tag: RX.m.strong,
        fontWeight: "bold"
      }, {
        tag: RX.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: RX.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: RX.m.link,
        color: mX,
        textDecoration: "underline"
      }, {
        tag: RX.m.heading,
        fontWeight: "bold",
        color: AX
      }, {
        tag: [RX.m.atom, RX.m.bool, RX.m.special(RX.m.variableName)],
        color: PP
      }, {
        tag: [RX.m.processingInstruction, RX.m.string, RX.m.inserted],
        color: XP
      }, {
        tag: RX.m.invalid,
        color: xX
      }]),
      bP = [ZP, (0, gV.nb)(cP)];
    var kP = SV.h.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class LP {
      constructor(VV, XV) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = XV, this.timeoutMS = XV, this.callbacks.push(VV)
      }
      rc() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var VV = this.callbacks.slice();
          this.callbacks.length = 0, VV.forEach((VV => {
            try {
              VV()
            } catch (XV) {
              console.error("TimeoutLatch callback error:", XV)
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
    class TP {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(VV) {
        this.latches.add(VV), this.start()
      }
      remove(VV) {
        this.latches.delete(VV), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((VV => {
            VV.rc(), VV.isDone && this.remove(VV)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var wP = null,
      nP = IV.b.define(),
      eP = [];

    function sP(VV) {
      var {
        value: XV,
        selection: PV,
        onChange: tV,
        onStatistics: pV,
        onCreateEditor: gV,
        onUpdate: jV,
        extensions: ZV = eP,
        autoFocus: cV,
        theme: bV = "light",
        height: kV = null,
        minHeight: LV = null,
        maxHeight: TV = null,
        width: wV = null,
        minWidth: nV = null,
        maxWidth: eV = null,
        placeholder: sV = "",
        editable: YV = !0,
        readOnly: UV = !1,
        indentWithTab: CV = !0,
        basicSetup: lV = !0,
        root: EV,
        initialState: OV
      } = VV, [FV, KV] = (0, fV.useState)(), [rV, WV] = (0, fV.useState)(), [dV, aV] = (0, fV.useState)(), iV = (0, fV.useState)((() => ({
        current: null
      })))[0], zV = (0, fV.useState)((() => ({
        current: null
      })))[0], uV = SV.h.theme({
        "&": {
          height: kV,
          minHeight: LV,
          maxHeight: TV,
          width: wV,
          minWidth: nV,
          maxWidth: eV
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), vV = SV.h.updateListener.of((VV => {
        if (VV.docChanged && "function" === typeof tV && !VV.transactions.some((VV => VV.annotation(nP)))) {
          iV.current ? iV.current.reset() : (iV.current = new LP((() => {
            if (zV.current) {
              var VV = zV.current;
              zV.current = null, VV()
            }
            iV.current = null
          }), 200), ("undefined" === typeof window ? new TP : (wP || (wP = new TP), wP)).add(iV.current));
          var XV = VV.state.doc.toString();
          tV(XV, VV)
        }
        pV && pV((VV => ({
          line: VV.state.doc.lineAt(VV.state.selection.main.from),
          lineCount: VV.state.doc.lines,
          lineBreak: VV.state.lineBreak,
          length: VV.state.doc.length,
          readOnly: VV.state.readOnly,
          tabSize: VV.state.tabSize,
          selection: VV.state.selection,
          selectionAsSingle: VV.state.selection.asSingle().main,
          Lw: VV.state.selection.Lw,
          selectionCode: VV.state.sliceDoc(VV.state.selection.main.from, VV.state.selection.main.to),
          selections: VV.state.selection.Lw.map((XV => VV.state.sliceDoc(XV.from, XV.to))),
          selectedText: VV.state.selection.Lw.some((VV => !VV.empty))
        }))(VV))
      })), DV = function(VV) {
        void 0 === VV && (VV = {});
        var {
          indentWithTab: XV = !0,
          editable: PV = !0,
          readOnly: tV = !1,
          theme: pV = "light",
          placeholder: fV = "",
          basicSetup: gV = !0
        } = VV, jV = [];
        switch (XV && jV.unshift(SV.R.of([hX])), gV && ("boolean" === typeof gV ? jV.unshift(NX()) : jV.unshift(NX(gV))), fV && jV.unshift((0, SV.X)(fV)), pV) {
          case "light":
            jV.push(kP);
            break;
          case "dark":
            jV.push(bP);
            break;
          case "none":
            break;
          default:
            jV.push(pV)
        }
        return !1 === PV && jV.push(SV.h.editable.of(!1)), tV && jV.push(IV.m.readOnly.of(!0)), [...jV]
      }({
        theme: bV,
        editable: YV,
        readOnly: UV,
        placeholder: sV,
        indentWithTab: CV,
        basicSetup: lV
      }), BV = [vV, uV, ...DV];
      return jV && "function" === typeof jV && BV.push(SV.h.updateListener.of(jV)), BV = BV.concat(ZV), (0, fV.useLayoutEffect)((() => {
        if (FV && !dV) {
          var VV = {
              doc: XV,
              selection: PV,
              extensions: BV
            },
            tV = OV ? IV.m.fromJSON(OV.json, VV, OV.fields) : IV.m.create(VV);
          if (aV(tV), !rV) {
            var pV = new SV.h({
              state: tV,
              parent: FV,
              root: EV
            });
            WV(pV), gV && gV(pV, tV)
          }
        }
        return () => {
          rV && (aV(void 0), WV(void 0))
        }
      }), [FV, dV]), (0, fV.useEffect)((() => {
        VV.container && KV(VV.container)
      }), [VV.container]), (0, fV.useEffect)((() => () => {
        rV && (rV.destroy(), WV(void 0)), iV.current && (iV.current.cancel(), iV.current = null)
      }), [rV]), (0, fV.useEffect)((() => {
        cV && rV && rV.focus()
      }), [cV, rV]), (0, fV.useEffect)((() => {
        rV && rV.dispatch({
          effects: IV.I.reconfigure.of(BV)
        })
      }), [bV, ZV, kV, LV, TV, wV, nV, eV, sV, YV, UV, CV, lV, tV, jV]), (0, fV.useEffect)((() => {
        if (void 0 !== XV) {
          var VV = rV ? rV.state.doc.toString() : "";
          if (rV && XV !== VV) {
            var PV = () => {
              rV && XV !== rV.state.doc.toString() && rV.dispatch({
                changes: {
                  from: 0,
                  to: rV.state.doc.toString().length,
                  insert: XV || ""
                },
                annotations: [nP.of(!0)]
              })
            };
            iV.current && !iV.current.isDone ? zV.current = PV : PV()
          }
        }
      }), [XV, rV]), {
        state: dV,
        setState: aV,
        view: rV,
        setView: WV,
        container: FV,
        setContainer: KV
      }
    }
    var YP = PV(1452),
      UP = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      CP = (0, fV.forwardRef)(((VV, XV) => {
        var {
          className: PV,
          value: IV = "",
          selection: SV,
          extensions: gV = [],
          onChange: jV,
          onStatistics: ZV,
          onCreateEditor: cV,
          onUpdate: bV,
          autoFocus: kV,
          theme: LV = "light",
          height: TV,
          minHeight: wV,
          maxHeight: nV,
          width: eV,
          minWidth: sV,
          maxWidth: YV,
          basicSetup: UV,
          placeholder: CV,
          indentWithTab: lV,
          editable: EV,
          readOnly: OV,
          root: FV,
          initialState: KV
        } = VV, rV = (0, pV.b)(VV, UP), WV = (0, fV.useRef)(null), {
          state: dV,
          view: aV,
          container: iV,
          setContainer: zV
        } = sP({
          root: FV,
          value: IV,
          autoFocus: kV,
          theme: LV,
          height: TV,
          minHeight: wV,
          maxHeight: nV,
          width: eV,
          minWidth: sV,
          maxWidth: YV,
          basicSetup: UV,
          placeholder: CV,
          indentWithTab: lV,
          editable: EV,
          readOnly: OV,
          selection: SV,
          onChange: jV,
          onStatistics: ZV,
          onCreateEditor: cV,
          onUpdate: bV,
          extensions: gV,
          initialState: KV
        });
        (0, fV.useImperativeHandle)(XV, (() => ({
          editor: WV.current,
          state: dV,
          view: aV
        })), [WV, iV, dV, aV]);
        var uV = (0, fV.useCallback)((VV => {
          WV.current = VV, zV(VV)
        }), [zV]);
        if ("string" !== typeof IV) throw new Error("value must be typeof string but got " + typeof IV);
        var vV = "string" === typeof LV ? "cm-theme-" + LV : "cm-theme";
        return (0, YP.jsx)("div", (0, tV.d)({
          ref: uV,
          className: vV + (PV ? " " + PV : "")
        }, rV))
      }));
    CP.displayName = "CodeMirror";
    const lP = CP
  },
  55130: (VV, XV, PV) => {
    function tV() {
      var VV = arguments[0];
      "string" == typeof VV && (VV = document.createElement(VV));
      var XV = 1,
        PV = arguments[1];
      if (PV && "object" == typeof PV && null == PV.nodeType && !Array.isArray(PV)) {
        for (var tV in PV)
          if (Object.prototype.hasOwnProperty.call(PV, tV)) {
            var fV = PV[tV];
            "string" == typeof fV ? VV.setAttribute(tV, fV) : null != fV && (VV[tV] = fV)
          } XV++
      }
      for (; XV < arguments.length; XV++) pV(VV, arguments[XV]);
      return VV
    }

    function pV(VV, XV) {
      if ("string" == typeof XV) VV.appendChild(document.createTextNode(XV));
      else if (null == XV);
      else if (null != XV.nodeType) VV.appendChild(XV);
      else {
        if (!Array.isArray(XV)) throw new RangeError("Unsupported child node: " + XV);
        for (var PV = 0; PV < XV.length; PV++) pV(VV, XV[PV])
      }
    }
    PV.d(XV, {
      d: () => tV
    })
  },
  55121: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV
    });
    const tV = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      pV = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      fV = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class IV {
      constructor(VV, XV) {
        this.rules = [];
        let {
          finish: PV
        } = XV || {};

        function tV(VV) {
          return /^@/.test(VV) ? [VV] : VV.split(/,\s*/)
        }

        function pV(VV, XV, fV, IV) {
          let SV = [],
            gV = /^@(\w+)\b/.exec(VV[0]),
            jV = gV && "keyframes" == gV[1];
          if (gV && null == XV) return fV.push(VV[0] + ";");
          for (let PV in XV) {
            let IV = XV[PV];
            if (/&/.test(PV)) pV(PV.split(/,\s*/).map((XV => VV.map((VV => XV.replace(/&/, VV))))).reduce(((VV, XV) => VV.concat(XV))), IV, fV);
            else if (IV && "object" == typeof IV) {
              if (!gV) throw new RangeError("The value of a property (" + PV + ") should be a primitive value.");
              pV(tV(PV), IV, SV, jV)
            } else null != IV && SV.push(PV.replace(/_.*/, "").replace(/[A-Z]/g, (VV => "-" + VV.toLowerCase())) + ": " + IV + ";")
          }(SV.length || jV) && fV.push((!PV || gV || IV ? VV : VV.map(PV)).join(", ") + " {" + SV.join(" ") + "}")
        }
        for (let fV in VV) pV(tV(fV), VV[fV], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let VV = fV[tV] || 1;
        return fV[tV] = VV + 1, "\u037c" + VV.toString(36)
      }
      static mount(VV, XV, PV) {
        let tV = VV[pV],
          fV = PV && PV.nonce;
        tV ? fV && tV.setNonce(fV) : tV = new gV(VV, fV), tV.mount(Array.isArray(XV) ? XV : [XV], VV)
      }
    }
    let SV = new Map;
    class gV {
      constructor(VV, XV) {
        let PV = VV.ownerDocument || VV,
          tV = PV.defaultView;
        if (!VV.head && VV.adoptedStyleSheets && tV.CSSStyleSheet) {
          let XV = SV.get(PV);
          if (XV) return VV[pV] = XV;
          this.sheet = new tV.CSSStyleSheet, SV.set(PV, this)
        } else this.styleTag = PV.createElement("style"), XV && this.styleTag.setAttribute("nonce", XV);
        this.modules = [], VV[pV] = this
      }
      mount(VV, XV) {
        let PV = this.sheet,
          tV = 0,
          pV = 0;
        for (let fV = 0; fV < VV.length; fV++) {
          let XV = VV[fV],
            IV = this.modules.indexOf(XV);
          if (IV < pV && IV > -1 && (this.modules.splice(IV, 1), pV--, IV = -1), -1 == IV) {
            if (this.modules.splice(pV++, 0, XV), PV)
              for (let VV = 0; VV < XV.rules.length; VV++) PV.insertRule(XV.rules[VV], tV++)
          } else {
            for (; pV < IV;) tV += this.modules[pV++].rules.length;
            tV += XV.rules.length, pV++
          }
        }
        if (PV) XV.adoptedStyleSheets.indexOf(this.sheet) < 0 && (XV.adoptedStyleSheets = [this.sheet, ...XV.adoptedStyleSheets]);
        else {
          let VV = "";
          for (let XV = 0; XV < this.modules.length; XV++) VV += this.modules[XV].getRules() + "\n";
          this.styleTag.textContent = VV;
          let PV = XV.head || XV;
          this.styleTag.parentNode != PV && PV.insertBefore(this.styleTag, PV.firstChild)
        }
      }
      setNonce(VV) {
        this.styleTag && this.styleTag.getAttribute("nonce") != VV && this.styleTag.setAttribute("nonce", VV)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);