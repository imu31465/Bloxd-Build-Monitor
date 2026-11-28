export const id = 613;
export const ids = [613];
export const modules = {
  53887: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => GZ,
      c: () => bZ,
      e: () => qZ,
      i: () => xJ,
      l: () => kZ,
      n: () => FJ,
      r: () => SZ
    });
    var eJ = cJ(53892),
      sJ = cJ(53896),
      nJ = cJ(53914);
    class WJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.state = JJ, this.pos = ZJ, this.explicit = cJ, this.view = eJ, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(JJ) {
        let ZJ = (0, nJ.qb)(this.state).resolveInner(this.pos, -1);
        for (; ZJ && JJ.indexOf(ZJ.name) < 0;) ZJ = ZJ.parent;
        return ZJ ? {
          from: ZJ.from,
          to: this.pos,
          text: this.state.sliceDoc(ZJ.from, this.pos),
          type: ZJ.type
        } : null
      }
      matchBefore(JJ) {
        let ZJ = this.state.doc.lineAt(this.pos),
          cJ = Math.max(ZJ.from, this.pos - 250),
          eJ = ZJ.text.slice(cJ - ZJ.from, this.pos - ZJ.from),
          sJ = eJ.search(SJ(JJ, !1));
        return sJ < 0 ? null : {
          from: cJ + sJ,
          to: this.pos,
          text: eJ.slice(sJ)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(JJ, ZJ, cJ) {
        "abort" == JJ && this.abortListeners && (this.abortListeners.push(ZJ), cJ && cJ.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function PJ(JJ) {
      let ZJ = Object.keys(JJ).join(""),
        cJ = /\w/.test(ZJ);
      return cJ && (ZJ = ZJ.replace(/\w/g, "")), `[${cJ?"\\w":""}${ZJ.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function xJ(JJ) {
      let ZJ = JJ.map((JJ => "string" == typeof JJ ? {
          label: JJ
        } : JJ)),
        [cJ, eJ] = ZJ.every((JJ => /^\w+$/.test(JJ.label))) ? [/\w*$/, /\w+$/] : function(JJ) {
          let ZJ = Object.create(null),
            cJ = Object.create(null);
          for (let {
              label: sJ
            }
            of JJ) {
            ZJ[sJ[0]] = !0;
            for (let JJ = 1; JJ < sJ.length; JJ++) cJ[sJ[JJ]] = !0
          }
          let eJ = PJ(ZJ) + PJ(cJ) + "*$";
          return [new RegExp("^" + eJ), new RegExp(eJ)]
        }(ZJ);
      return JJ => {
        let sJ = JJ.matchBefore(eJ);
        return sJ || JJ.explicit ? {
          from: sJ ? sJ.from : JJ.pos,
          options: ZJ,
          validFor: cJ
        } : null
      }
    }

    function FJ(JJ, ZJ) {
      return cJ => {
        for (let ZJ = (0, nJ.qb)(cJ.state).resolveInner(cJ.pos, -1); ZJ; ZJ = ZJ.parent) {
          if (JJ.indexOf(ZJ.name) > -1) return null;
          if (ZJ.type.isTop) break
        }
        return ZJ(cJ)
      }
    }
    class iJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.completion = JJ, this.source = ZJ, this.match = cJ, this.score = eJ
      }
    }

    function hJ(JJ) {
      return JJ.selection.main.from
    }

    function SJ(JJ, ZJ) {
      var cJ;
      let {
        source: eJ
      } = JJ, sJ = ZJ && "^" != eJ[0], nJ = "$" != eJ[eJ.length - 1];
      return sJ || nJ ? new RegExp(`${sJ?"^":""}(?:${eJ})${nJ?"$":""}`, null !== (cJ = JJ.flags) && void 0 !== cJ ? cJ : JJ.ignoreCase ? "i" : "") : JJ
    }
    const RJ = eJ.c.define();

    function CJ(JJ, ZJ, cJ, sJ) {
      let {
        main: nJ
      } = JJ.selection, WJ = cJ - nJ.from, PJ = sJ - nJ.from;
      return {
        ...JJ.changeByRange((xJ => {
          if (xJ != nJ && cJ != sJ && JJ.sliceDoc(xJ.from + WJ, xJ.from + PJ) != JJ.sliceDoc(cJ, sJ)) return {
            range: xJ
          };
          let FJ = JJ.toText(ZJ);
          return {
            changes: {
              from: xJ.from + WJ,
              to: sJ == nJ.from ? xJ.to : xJ.from + PJ,
              insert: FJ
            },
            range: eJ.i.cursor(xJ.from + WJ + FJ.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const tJ = new WeakMap;

    function gJ(JJ) {
      if (!Array.isArray(JJ)) return JJ;
      let ZJ = tJ.get(JJ);
      return ZJ || tJ.set(JJ, ZJ = xJ(JJ)), ZJ
    }
    const pJ = eJ.C.define(),
      qJ = eJ.C.define();
    class jJ {
      constructor(JJ) {
        this.pattern = JJ, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let ZJ = 0; ZJ < JJ.length;) {
          let cJ = (0, eJ.M)(JJ, ZJ),
            sJ = (0, eJ.O)(cJ);
          this.chars.push(cJ);
          let nJ = JJ.slice(ZJ, ZJ + sJ),
            WJ = nJ.toUpperCase();
          this.folded.push((0, eJ.M)(WJ == nJ ? nJ.toLowerCase() : WJ, 0)), ZJ += sJ
        }
        this.astral = JJ.length != this.chars.length
      }
      ret(JJ, ZJ) {
        return this.score = JJ, this.matched = ZJ, this
      }
      match(JJ) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (JJ.length < this.pattern.length) return null;
        let {
          chars: ZJ,
          folded: cJ,
          any: sJ,
          precise: nJ,
          byWord: WJ
        } = this;
        if (1 == ZJ.length) {
          let sJ = (0, eJ.M)(JJ, 0),
            nJ = (0, eJ.O)(sJ),
            WJ = nJ == JJ.length ? 0 : -100;
          if (sJ == ZJ[0]);
          else {
            if (sJ != cJ[0]) return null;
            WJ += -200
          }
          return this.ret(WJ, [0, nJ])
        }
        let PJ = JJ.indexOf(this.pattern);
        if (0 == PJ) return this.ret(JJ.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let xJ = ZJ.length,
          FJ = 0;
        if (PJ < 0) {
          for (let nJ = 0, WJ = Math.min(JJ.length, 200); nJ < WJ && FJ < xJ;) {
            let WJ = (0, eJ.M)(JJ, nJ);
            WJ != ZJ[FJ] && WJ != cJ[FJ] || (sJ[FJ++] = nJ), nJ += (0, eJ.O)(WJ)
          }
          if (FJ < xJ) return null
        }
        let iJ = 0,
          hJ = 0,
          SJ = !1,
          RJ = 0,
          CJ = -1,
          tJ = -1,
          gJ = /[a-z]/.test(JJ),
          pJ = !0;
        for (let qJ = 0, jJ = Math.min(JJ.length, 200), IJ = 0; qJ < jJ && hJ < xJ;) {
          let sJ = (0, eJ.M)(JJ, qJ);
          PJ < 0 && (iJ < xJ && sJ == ZJ[iJ] && (nJ[iJ++] = qJ), RJ < xJ && (sJ == ZJ[RJ] || sJ == cJ[RJ] ? (0 == RJ && (CJ = qJ), tJ = qJ + 1, RJ++) : RJ = 0));
          let FJ, jJ = sJ < 255 ? sJ >= 48 && sJ <= 57 || sJ >= 97 && sJ <= 122 ? 2 : sJ >= 65 && sJ <= 90 ? 1 : 0 : (FJ = (0, eJ.db)(sJ)) != FJ.toLowerCase() ? 1 : FJ != FJ.toUpperCase() ? 2 : 0;
          (!qJ || 1 == jJ && gJ || 0 == IJ && 0 != jJ) && (ZJ[hJ] == sJ || cJ[hJ] == sJ && (SJ = !0) ? WJ[hJ++] = qJ : WJ.length && (pJ = !1)), IJ = jJ, qJ += (0, eJ.O)(sJ)
        }
        return hJ == xJ && 0 == WJ[0] && pJ ? this.result((SJ ? -200 : 0) - 100, WJ, JJ) : RJ == xJ && 0 == CJ ? this.ret(-200 - JJ.length + (tJ == JJ.length ? 0 : -100), [0, tJ]) : PJ > -1 ? this.ret(-700 - JJ.length, [PJ, PJ + this.pattern.length]) : RJ == xJ ? this.ret(-900 - JJ.length, [CJ, tJ]) : hJ == xJ ? this.result((SJ ? -200 : 0) - 100 - 700 + (pJ ? 0 : -1100), WJ, JJ) : 2 == ZJ.length ? null : this.result((sJ[0] ? -700 : 0) - 200 - 1100, sJ, JJ)
      }
      result(JJ, ZJ, cJ) {
        let sJ = [],
          nJ = 0;
        for (let WJ of ZJ) {
          let JJ = WJ + (this.astral ? (0, eJ.O)((0, eJ.M)(cJ, WJ)) : 1);
          nJ && sJ[nJ - 1] == WJ ? sJ[nJ - 1] = JJ : (sJ[nJ++] = WJ, sJ[nJ++] = JJ)
        }
        return this.ret(JJ - cJ.length, sJ)
      }
    }
    class IJ {
      constructor(JJ) {
        this.pattern = JJ, this.matched = [], this.score = 0, this.folded = JJ.toLowerCase()
      }
      match(JJ) {
        if (JJ.length < this.pattern.length) return null;
        let ZJ = JJ.slice(0, this.pattern.length),
          cJ = ZJ == this.pattern ? 0 : ZJ.toLowerCase() == this.folded ? -200 : null;
        return null == cJ ? null : (this.matched = [0, ZJ.length], this.score = cJ + (JJ.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const wJ = eJ.l.define({
      combine: JJ => (0, eJ.R)(JJ, {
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
        positionInfo: AJ,
        filterStrict: !1,
        compareCompletions: (JJ, ZJ) => (JJ.sortText || JJ.label).localeCompare(ZJ.sortText || ZJ.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (JJ, ZJ) => JJ && ZJ,
        closeOnBlur: (JJ, ZJ) => JJ && ZJ,
        icons: (JJ, ZJ) => JJ && ZJ,
        tooltipClass: (JJ, ZJ) => cJ => LJ(JJ(cJ), ZJ(cJ)),
        optionClass: (JJ, ZJ) => cJ => LJ(JJ(cJ), ZJ(cJ)),
        addToOptions: (JJ, ZJ) => JJ.concat(ZJ),
        filterStrict: (JJ, ZJ) => JJ || ZJ
      })
    });

    function LJ(JJ, ZJ) {
      return JJ ? ZJ ? JJ + " " + ZJ : JJ : ZJ
    }

    function AJ(JJ, ZJ, cJ, eJ, nJ, WJ) {
      let PJ, xJ, FJ = JJ.textDirection == sJ.g.RTL,
        iJ = FJ,
        hJ = !1,
        SJ = "top",
        RJ = ZJ.left - nJ.left,
        CJ = nJ.right - ZJ.right,
        tJ = eJ.right - eJ.left,
        gJ = eJ.bottom - eJ.top;
      if (iJ && RJ < Math.min(tJ, CJ) ? iJ = !1 : !iJ && CJ < Math.min(tJ, RJ) && (iJ = !0), tJ <= (iJ ? RJ : CJ)) PJ = Math.max(nJ.top, Math.min(cJ.top, nJ.bottom - gJ)) - ZJ.top, xJ = Math.min(400, iJ ? RJ : CJ);
      else {
        hJ = !0, xJ = Math.min(400, (FJ ? ZJ.right : nJ.right - ZJ.left) - 30);
        let JJ = nJ.bottom - ZJ.bottom;
        JJ >= gJ || JJ > ZJ.top ? PJ = cJ.bottom - ZJ.top : (SJ = "bottom", PJ = ZJ.bottom - cJ.top)
      }
      return {
        style: `${SJ}: ${PJ/((ZJ.bottom-ZJ.top)/WJ.offsetHeight)}px; max-width: ${xJ/((ZJ.right-ZJ.left)/WJ.offsetWidth)}px`,
        class: "cm-completionInfo-" + (hJ ? FJ ? "left-narrow" : "right-narrow" : iJ ? "left" : "right")
      }
    }
    const bJ = eJ.C.define();

    function EJ(JJ, ZJ, cJ) {
      if (JJ <= cJ) return {
        from: 0,
        to: JJ
      };
      if (ZJ < 0 && (ZJ = 0), ZJ <= JJ >> 1) {
        let JJ = Math.floor(ZJ / cJ);
        return {
          from: JJ * cJ,
          to: (JJ + 1) * cJ
        }
      }
      let eJ = Math.floor((JJ - ZJ) / cJ);
      return {
        from: JJ - (eJ + 1) * cJ,
        to: JJ - eJ * cJ
      }
    }
    class HJ {
      constructor(JJ, ZJ, cJ) {
        this.view = JJ, this.stateField = ZJ, this.applyCompletion = cJ, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: JJ => this.placeInfo(JJ),
          key: this
        }, this.space = null, this.currentClass = "";
        let eJ = JJ.state.field(ZJ),
          {
            options: sJ,
            selected: nJ
          } = eJ.open,
          WJ = JJ.state.facet(wJ);
        this.optionContent = function(JJ) {
          let ZJ = JJ.addToOptions.slice();
          return JJ.icons && ZJ.push({
            render(JJ) {
              let ZJ = document.createElement("div");
              return ZJ.classList.add("cm-completionIcon"), JJ.type && ZJ.classList.add(...JJ.type.split(/\s+/g).map((JJ => "cm-completionIcon-" + JJ))), ZJ.setAttribute("aria-hidden", "true"), ZJ
            },
            position: 20
          }), ZJ.push({
            render(JJ, ZJ, cJ, eJ) {
              let sJ = document.createElement("span");
              sJ.className = "cm-completionLabel";
              let nJ = JJ.displayLabel || JJ.label,
                WJ = 0;
              for (let PJ = 0; PJ < eJ.length;) {
                let JJ = eJ[PJ++],
                  ZJ = eJ[PJ++];
                JJ > WJ && sJ.appendChild(document.createTextNode(nJ.slice(WJ, JJ)));
                let cJ = sJ.appendChild(document.createElement("span"));
                cJ.appendChild(document.createTextNode(nJ.slice(JJ, ZJ))), cJ.className = "cm-completionMatchedText", WJ = ZJ
              }
              return WJ < nJ.length && sJ.appendChild(document.createTextNode(nJ.slice(WJ))), sJ
            },
            position: 50
          }, {
            render(JJ) {
              if (!JJ.detail) return null;
              let ZJ = document.createElement("span");
              return ZJ.className = "cm-completionDetail", ZJ.textContent = JJ.detail, ZJ
            },
            position: 80
          }), ZJ.sort(((JJ, ZJ) => JJ.position - ZJ.position)).map((JJ => JJ.render))
        }(WJ), this.optionClass = WJ.optionClass, this.tooltipClass = WJ.tooltipClass, this.range = EJ(sJ.length, nJ, WJ.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(JJ.state), this.dom.addEventListener("mousedown", (cJ => {
          let {
            options: eJ
          } = JJ.state.field(ZJ).open;
          for (let ZJ, sJ = cJ.target; sJ && sJ != this.dom; sJ = sJ.parentNode)
            if ("LI" == sJ.nodeName && (ZJ = /-(\d+)$/.exec(sJ.id)) && +ZJ[1] < eJ.length) return this.applyCompletion(JJ, eJ[+ZJ[1]]), void cJ.preventDefault();
          if (cJ.target == this.list) {
            let ZJ = this.list.classList.contains("cm-completionListIncompleteTop") && cJ.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && cJ.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != ZJ && (JJ.dispatch({
              effects: bJ.of(ZJ)
            }), cJ.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (ZJ => {
          let cJ = JJ.state.field(this.stateField, !1);
          cJ && cJ.tooltip && JJ.state.facet(wJ).closeOnBlur && ZJ.relatedTarget != JJ.contentDOM && JJ.dispatch({
            effects: qJ.of(null)
          })
        })), this.showOptions(sJ, eJ.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(JJ, ZJ) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(JJ, ZJ, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(JJ) {
        var ZJ;
        let cJ = JJ.state.field(this.stateField),
          eJ = JJ.startState.field(this.stateField);
        if (this.updateTooltipClass(JJ.state), cJ != eJ) {
          let {
            options: sJ,
            selected: nJ,
            disabled: WJ
          } = cJ.open;
          eJ.open && eJ.open.options == sJ || (this.range = EJ(sJ.length, nJ, JJ.state.facet(wJ).maxRenderedOptions), this.showOptions(sJ, cJ.id)), this.updateSel(), WJ != (null === (ZJ = eJ.open) || void 0 === ZJ ? void 0 : ZJ.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!WJ)
        }
      }
      updateTooltipClass(JJ) {
        let ZJ = this.tooltipClass(JJ);
        if (ZJ != this.currentClass) {
          for (let JJ of this.currentClass.split(" ")) JJ && this.dom.classList.remove(JJ);
          for (let JJ of ZJ.split(" ")) JJ && this.dom.classList.add(JJ);
          this.currentClass = ZJ
        }
      }
      positioned(JJ) {
        this.space = JJ, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let JJ = this.view.state.field(this.stateField),
          ZJ = JJ.open;
        (ZJ.selected > -1 && ZJ.selected < this.range.from || ZJ.selected >= this.range.to) && (this.range = EJ(ZJ.options.length, ZJ.selected, this.view.state.facet(wJ).maxRenderedOptions), this.showOptions(ZJ.options, JJ.id));
        let cJ = this.updateSelectedOption(ZJ.selected);
        if (cJ) {
          this.destroyInfo();
          let {
            completion: eJ
          } = ZJ.options[ZJ.selected], {
            info: nJ
          } = eJ;
          if (!nJ) return;
          let WJ = "string" === typeof nJ ? document.createTextNode(nJ) : nJ(eJ);
          if (!WJ) return;
          "then" in WJ ? WJ.then((ZJ => {
            ZJ && this.view.state.field(this.stateField, !1) == JJ && this.addInfoPane(ZJ, eJ)
          })).catch((JJ => (0, sJ.bb)(this.view.state, JJ, "completion info"))) : (this.addInfoPane(WJ, eJ), cJ.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(JJ, ZJ) {
        this.destroyInfo();
        let cJ = this.info = document.createElement("div");
        if (cJ.className = "cm-tooltip cm-completionInfo", cJ.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != JJ.nodeType) cJ.appendChild(JJ), this.infoDestroy = null;
        else {
          let {
            dom: ZJ,
            destroy: eJ
          } = JJ;
          cJ.appendChild(ZJ), this.infoDestroy = eJ || null
        }
        this.dom.appendChild(cJ), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(JJ) {
        let ZJ = null;
        for (let cJ = this.list.firstChild, eJ = this.range.from; cJ; cJ = cJ.nextSibling, eJ++) "LI" == cJ.nodeName && cJ.id ? eJ == JJ ? cJ.hasAttribute("aria-selected") || (cJ.setAttribute("aria-selected", "true"), ZJ = cJ) : cJ.hasAttribute("aria-selected") && (cJ.removeAttribute("aria-selected"), cJ.removeAttribute("aria-describedby")) : eJ--;
        return ZJ && function(JJ, ZJ) {
          let cJ = JJ.getBoundingClientRect(),
            eJ = ZJ.getBoundingClientRect(),
            sJ = cJ.height / JJ.offsetHeight;
          eJ.top < cJ.top ? JJ.scrollTop -= (cJ.top - eJ.top) / sJ : eJ.bottom > cJ.bottom && (JJ.scrollTop += (eJ.bottom - cJ.bottom) / sJ)
        }(this.list, ZJ), ZJ
      }
      measureInfo() {
        let JJ = this.dom.querySelector("[aria-selected]");
        if (!JJ || !this.info) return null;
        let ZJ = this.dom.getBoundingClientRect(),
          cJ = this.info.getBoundingClientRect(),
          eJ = JJ.getBoundingClientRect(),
          sJ = this.space;
        if (!sJ) {
          let JJ = this.dom.ownerDocument.documentElement;
          sJ = {
            left: 0,
            top: 0,
            right: JJ.clientWidth,
            bottom: JJ.clientHeight
          }
        }
        return eJ.top > Math.min(sJ.bottom, ZJ.bottom) - 10 || eJ.bottom < Math.max(sJ.top, ZJ.top) + 10 ? null : this.view.state.facet(wJ).positionInfo(this.view, ZJ, eJ, cJ, sJ, this.dom)
      }
      placeInfo(JJ) {
        this.info && (JJ ? (JJ.style && (this.info.style.cssText = JJ.style), this.info.className = "cm-tooltip cm-completionInfo " + (JJ.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(JJ, ZJ, cJ) {
        const eJ = document.createElement("ul");
        eJ.id = ZJ, eJ.setAttribute("role", "listbox"), eJ.setAttribute("aria-expanded", "true"), eJ.setAttribute("aria-label", this.view.state.phrase("Completions")), eJ.addEventListener("mousedown", (JJ => {
          JJ.target == eJ && JJ.preventDefault()
        }));
        let sJ = null;
        for (let nJ = cJ.from; nJ < cJ.to; nJ++) {
          let {
            completion: WJ,
            match: PJ
          } = JJ[nJ], {
            section: xJ
          } = WJ;
          if (xJ) {
            let JJ = "string" == typeof xJ ? xJ : xJ.name;
            if (JJ != sJ && (nJ > cJ.from || 0 == cJ.from))
              if (sJ = JJ, "string" != typeof xJ && xJ.header) eJ.appendChild(xJ.header(xJ));
              else {
                eJ.appendChild(document.createElement("completion-section")).textContent = JJ
              }
          }
          const FJ = eJ.appendChild(document.createElement("li"));
          FJ.id = ZJ + "-" + nJ, FJ.setAttribute("role", "option");
          let iJ = this.optionClass(WJ);
          iJ && (FJ.className = iJ);
          for (let JJ of this.optionContent) {
            let ZJ = JJ(WJ, this.view.state, this.view, PJ);
            ZJ && FJ.appendChild(ZJ)
          }
        }
        return cJ.from && eJ.classList.add("cm-completionListIncompleteTop"), cJ.to < JJ.length && eJ.classList.add("cm-completionListIncompleteBottom"), eJ
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function aJ(JJ, ZJ) {
      return cJ => new HJ(cJ, JJ, ZJ)
    }

    function vJ(JJ) {
      return 100 * (JJ.boost || 0) + (JJ.apply ? 10 : 0) + (JJ.info ? 5 : 0) + (JJ.type ? 1 : 0)
    }
    class zJ {
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        this.options = JJ, this.attrs = ZJ, this.tooltip = cJ, this.timestamp = eJ, this.selected = sJ, this.disabled = nJ
      }
      setSelected(JJ, ZJ) {
        return JJ == this.selected || JJ >= this.options.length ? this : new zJ(this.options, kJ(ZJ, JJ), this.tooltip, this.timestamp, JJ, this.disabled)
      }
      static build(JJ, ZJ, cJ, eJ, sJ, nJ) {
        if (eJ && !nJ && JJ.some((JJ => JJ.isPending))) return eJ.setDisabled();
        let WJ = function(JJ, ZJ) {
          let cJ = [],
            eJ = null,
            sJ = null,
            nJ = JJ => {
              cJ.push(JJ);
              let {
                section: ZJ
              } = JJ.completion;
              if (ZJ) {
                eJ || (eJ = []);
                let JJ = "string" == typeof ZJ ? ZJ : ZJ.name;
                eJ.some((ZJ => ZJ.name == JJ)) || eJ.push("string" == typeof ZJ ? {
                  name: JJ
                } : ZJ)
              }
            },
            WJ = ZJ.facet(wJ);
          for (let hJ of JJ)
            if (hJ.hasResult()) {
              let JJ = hJ.result.getMatch;
              if (!1 === hJ.result.filter)
                for (let ZJ of hJ.result.options) nJ(new iJ(ZJ, hJ.source, JJ ? JJ(ZJ) : [], 1e9 - cJ.length));
              else {
                let cJ, eJ = ZJ.sliceDoc(hJ.from, hJ.to),
                  PJ = WJ.filterStrict ? new IJ(eJ) : new jJ(eJ);
                for (let ZJ of hJ.result.options)
                  if (cJ = PJ.match(ZJ.label)) {
                    let eJ = ZJ.displayLabel ? JJ ? JJ(ZJ, cJ.matched) : [] : cJ.matched,
                      WJ = cJ.score + (ZJ.boost || 0);
                    if (nJ(new iJ(ZJ, hJ.source, eJ, WJ)), "object" == typeof ZJ.section && "dynamic" === ZJ.section.rank) {
                      let {
                        name: JJ
                      } = ZJ.section;
                      sJ || (sJ = Object.create(null)), sJ[JJ] = Math.max(WJ, sJ[JJ] || -1e9)
                    }
                  }
              }
            } if (eJ) {
            let JJ = Object.create(null),
              ZJ = 0,
              nJ = (JJ, ZJ) => ("dynamic" === JJ.rank && "dynamic" === ZJ.rank ? sJ[ZJ.name] - sJ[JJ.name] : 0) || ("number" == typeof JJ.rank ? JJ.rank : 1e9) - ("number" == typeof ZJ.rank ? ZJ.rank : 1e9) || (JJ.name < ZJ.name ? -1 : 1);
            for (let cJ of eJ.sort(nJ)) ZJ -= 1e5, JJ[cJ.name] = ZJ;
            for (let eJ of cJ) {
              let {
                section: ZJ
              } = eJ.completion;
              ZJ && (eJ.score += JJ["string" == typeof ZJ ? ZJ : ZJ.name])
            }
          }
          let PJ = [],
            xJ = null,
            FJ = WJ.compareCompletions;
          for (let iJ of cJ.sort(((JJ, ZJ) => ZJ.score - JJ.score || FJ(JJ.completion, ZJ.completion)))) {
            let JJ = iJ.completion;
            !xJ || xJ.label != JJ.label || xJ.detail != JJ.detail || null != xJ.type && null != JJ.type && xJ.type != JJ.type || xJ.apply != JJ.apply || xJ.boost != JJ.boost ? PJ.push(iJ) : vJ(iJ.completion) > vJ(xJ) && (PJ[PJ.length - 1] = iJ), xJ = iJ.completion
          }
          return PJ
        }(JJ, ZJ);
        if (!WJ.length) return eJ && JJ.some((JJ => JJ.isPending)) ? eJ.setDisabled() : null;
        let PJ = ZJ.facet(wJ).selectOnOpen ? 0 : -1;
        if (eJ && eJ.selected != PJ && -1 != eJ.selected) {
          let JJ = eJ.options[eJ.selected].completion;
          for (let ZJ = 0; ZJ < WJ.length; ZJ++)
            if (WJ[ZJ].completion == JJ) {
              PJ = ZJ;
              break
            }
        }
        return new zJ(WJ, kJ(cJ, PJ), {
          pos: JJ.reduce(((JJ, ZJ) => ZJ.hasResult() ? Math.min(JJ, ZJ.from) : JJ), 1e8),
          create: NJ,
          above: sJ.aboveCursor
        }, eJ ? eJ.timestamp : Date.now(), PJ, !1)
      }
      map(JJ) {
        return new zJ(this.options, this.attrs, {
          ...this.tooltip,
          pos: JJ.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new zJ(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class QJ {
      constructor(JJ, ZJ, cJ) {
        this.active = JJ, this.id = ZJ, this.open = cJ
      }
      static start() {
        return new QJ(dJ, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(JJ) {
        let {
          state: ZJ
        } = JJ, cJ = ZJ.facet(wJ), eJ = (cJ.override || ZJ.languageDataAt("autocomplete", hJ(ZJ)).map(gJ)).map((ZJ => (this.active.find((JJ => JJ.source == ZJ)) || new YJ(ZJ, this.active.some((JJ => 0 != JJ.state)) ? 1 : 0)).update(JJ, cJ)));
        eJ.length == this.active.length && eJ.every(((JJ, ZJ) => JJ == this.active[ZJ])) && (eJ = this.active);
        let sJ = this.open,
          nJ = JJ.effects.some((JJ => JJ.is(OJ)));
        sJ && JJ.docChanged && (sJ = sJ.map(JJ.changes)), JJ.selection || eJ.some((ZJ => ZJ.hasResult() && JJ.changes.touchesRange(ZJ.from, ZJ.to))) || ! function(JJ, ZJ) {
          if (JJ == ZJ) return !0;
          for (let cJ = 0, eJ = 0;;) {
            for (; cJ < JJ.length && !JJ[cJ].hasResult();) cJ++;
            for (; eJ < ZJ.length && !ZJ[eJ].hasResult();) eJ++;
            let sJ = cJ == JJ.length,
              nJ = eJ == ZJ.length;
            if (sJ || nJ) return sJ == nJ;
            if (JJ[cJ++].result != ZJ[eJ++].result) return !1
          }
        }(eJ, this.active) || nJ ? sJ = zJ.build(eJ, ZJ, this.id, sJ, cJ, nJ) : sJ && sJ.disabled && !eJ.some((JJ => JJ.isPending)) && (sJ = null), !sJ && eJ.every((JJ => !JJ.isPending)) && eJ.some((JJ => JJ.hasResult())) && (eJ = eJ.map((JJ => JJ.hasResult() ? new YJ(JJ.source, 0) : JJ)));
        for (let WJ of JJ.effects) WJ.is(bJ) && (sJ = sJ && sJ.setSelected(WJ.value, this.id));
        return eJ == this.active && sJ == this.open ? this : new QJ(eJ, this.id, sJ)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? VJ : GJ
      }
    }
    const VJ = {
        "aria-autocomplete": "list"
      },
      GJ = {};

    function kJ(JJ, ZJ) {
      let cJ = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": JJ
      };
      return ZJ > -1 && (cJ["aria-activedescendant"] = JJ + "-" + ZJ), cJ
    }
    const dJ = [];

    function MJ(JJ, ZJ) {
      if (JJ.isUserEvent("input.complete")) {
        let cJ = JJ.annotation(RJ);
        if (cJ && ZJ.activateOnCompletion(cJ)) return 12
      }
      let cJ = JJ.isUserEvent("input.type");
      return cJ && ZJ.activateOnTyping ? 5 : cJ ? 1 : JJ.isUserEvent("delete.backward") ? 2 : JJ.selection ? 8 : JJ.docChanged ? 16 : 0
    }
    class YJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = JJ, this.state = ZJ, this.explicit = cJ
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(JJ, ZJ) {
        let cJ = MJ(JJ, ZJ),
          eJ = this;
        (8 & cJ || 16 & cJ && this.touches(JJ)) && (eJ = new YJ(eJ.source, 0)), 4 & cJ && 0 == eJ.state && (eJ = new YJ(this.source, 1)), eJ = eJ.updateFor(JJ, cJ);
        for (let sJ of JJ.effects)
          if (sJ.is(pJ)) eJ = new YJ(eJ.source, 1, sJ.value);
          else if (sJ.is(qJ)) eJ = new YJ(eJ.source, 0);
        else if (sJ.is(OJ))
          for (let JJ of sJ.value) JJ.source == eJ.source && (eJ = JJ);
        return eJ
      }
      updateFor(JJ, ZJ) {
        return this.map(JJ.changes)
      }
      map(JJ) {
        return this
      }
      touches(JJ) {
        return JJ.changes.touchesRange(hJ(JJ.state))
      }
    }
    class uJ extends YJ {
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        super(JJ, 3, ZJ), this.limit = cJ, this.result = eJ, this.from = sJ, this.to = nJ
      }
      hasResult() {
        return !0
      }
      updateFor(JJ, ZJ) {
        var cJ;
        if (!(3 & ZJ)) return this.map(JJ.changes);
        let eJ = this.result;
        eJ.map && !JJ.changes.empty && (eJ = eJ.map(eJ, JJ.changes));
        let sJ = JJ.changes.mapPos(this.from),
          nJ = JJ.changes.mapPos(this.to, 1),
          PJ = hJ(JJ.state);
        if (PJ > nJ || !eJ || 2 & ZJ && (hJ(JJ.startState) == this.from || PJ < this.limit)) return new YJ(this.source, 4 & ZJ ? 1 : 0);
        let xJ = JJ.changes.mapPos(this.limit);
        return function(JJ, ZJ, cJ, eJ) {
          if (!JJ) return !1;
          let sJ = ZJ.sliceDoc(cJ, eJ);
          return "function" == typeof JJ ? JJ(sJ, cJ, eJ, ZJ) : SJ(JJ, !0).test(sJ)
        }(eJ.validFor, JJ.state, sJ, nJ) ? new uJ(this.source, this.explicit, xJ, eJ, sJ, nJ) : eJ.update && (eJ = eJ.update(eJ, sJ, nJ, new WJ(JJ.state, PJ, !1))) ? new uJ(this.source, this.explicit, xJ, eJ, eJ.from, null !== (cJ = eJ.to) && void 0 !== cJ ? cJ : hJ(JJ.state)) : new YJ(this.source, 1, this.explicit)
      }
      map(JJ) {
        if (JJ.empty) return this;
        return (this.result.map ? this.result.map(this.result, JJ) : this.result) ? new uJ(this.source, this.explicit, JJ.mapPos(this.limit), this.result, JJ.mapPos(this.from), JJ.mapPos(this.to, 1)) : new YJ(this.source, 0)
      }
      touches(JJ) {
        return JJ.changes.touchesRange(this.from, this.to)
      }
    }
    const OJ = eJ.C.define({
        map: (JJ, ZJ) => JJ.map((JJ => JJ.map(ZJ)))
      }),
      KJ = eJ.E.define({
        create: () => QJ.start(),
        update: (JJ, ZJ) => JJ.update(ZJ),
        provide: JJ => [sJ.kb.from(JJ, (JJ => JJ.tooltip)), sJ.h.contentAttributes.from(JJ, (JJ => JJ.attrs))]
      });

    function lJ(JJ, ZJ) {
      const cJ = ZJ.completion.apply || ZJ.completion.label;
      let eJ = JJ.state.field(KJ).active.find((JJ => JJ.source == ZJ.source));
      return eJ instanceof uJ && ("string" == typeof cJ ? JJ.dispatch({
        ...CJ(JJ.state, cJ, eJ.from, eJ.to),
        annotations: RJ.of(ZJ.completion)
      }) : cJ(JJ, ZJ.completion, eJ.from, eJ.to), !0)
    }
    const NJ = aJ(KJ, lJ);

    function yJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return cJ => {
        let eJ = cJ.state.field(KJ, !1);
        if (!eJ || !eJ.open || eJ.open.disabled || Date.now() - eJ.open.timestamp < cJ.state.facet(wJ).interactionDelay) return !1;
        let nJ, WJ = 1;
        "page" == ZJ && (nJ = (0, sJ.C)(cJ, eJ.open.tooltip)) && (WJ = Math.max(2, Math.floor(nJ.dom.offsetHeight / nJ.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: PJ
        } = eJ.open.options, xJ = eJ.open.selected > -1 ? eJ.open.selected + WJ * (JJ ? 1 : -1) : JJ ? 0 : PJ - 1;
        return xJ < 0 ? xJ = "page" == ZJ ? 0 : PJ - 1 : xJ >= PJ && (xJ = "page" == ZJ ? PJ - 1 : 0), cJ.dispatch({
          effects: bJ.of(xJ)
        }), !0
      }
    }
    const DJ = JJ => !!JJ.state.field(KJ, !1) && (JJ.dispatch({
      effects: pJ.of(!0)
    }), !0);
    class BJ {
      constructor(JJ, ZJ) {
        this.active = JJ, this.context = ZJ, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const rJ = sJ.k.fromClass(class {
        constructor(JJ) {
          this.view = JJ, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let ZJ of JJ.state.field(KJ).active) ZJ.isPending && this.startQuery(ZJ)
        }
        update(JJ) {
          let ZJ = JJ.state.field(KJ),
            cJ = JJ.state.facet(wJ);
          if (!JJ.selectionSet && !JJ.docChanged && JJ.startState.field(KJ) == ZJ) return;
          let eJ = JJ.transactions.some((JJ => {
            let ZJ = MJ(JJ, cJ);
            return 8 & ZJ || (JJ.selection || JJ.docChanged) && !(3 & ZJ)
          }));
          for (let PJ = 0; PJ < this.running.length; PJ++) {
            let ZJ = this.running[PJ];
            if (eJ || ZJ.context.abortOnDocChange && JJ.docChanged || ZJ.updates.length + JJ.transactions.length > 50 && Date.now() - ZJ.time > 1e3) {
              for (let JJ of ZJ.context.abortListeners) try {
                JJ()
              } catch (WJ) {
                (0, sJ.bb)(this.view.state, WJ)
              }
              ZJ.context.abortListeners = null, this.running.splice(PJ--, 1)
            } else ZJ.updates.push(...JJ.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), JJ.transactions.some((JJ => JJ.effects.some((JJ => JJ.is(pJ))))) && (this.pendingStart = !0);
          let nJ = this.pendingStart ? 50 : cJ.activateOnTypingDelay;
          if (this.debounceUpdate = ZJ.active.some((JJ => JJ.isPending && !this.running.some((ZJ => ZJ.active.source == JJ.source)))) ? setTimeout((() => this.startUpdate()), nJ) : -1, 0 != this.composing)
            for (let sJ of JJ.transactions) sJ.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && sJ.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: JJ
          } = this.view, ZJ = JJ.field(KJ);
          for (let cJ of ZJ.active) cJ.isPending && !this.running.some((JJ => JJ.active.source == cJ.source)) && this.startQuery(cJ);
          this.running.length && ZJ.open && ZJ.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(wJ).updateSyncTime))
        }
        startQuery(JJ) {
          let {
            state: ZJ
          } = this.view, cJ = hJ(ZJ), eJ = new WJ(ZJ, cJ, JJ.explicit, this.view), nJ = new BJ(JJ, eJ);
          this.running.push(nJ), Promise.resolve(JJ.source(eJ)).then((JJ => {
            nJ.context.aborted || (nJ.done = JJ || null, this.scheduleAccept())
          }), (JJ => {
            this.view.dispatch({
              effects: qJ.of(null)
            }), (0, sJ.bb)(this.view.state, JJ)
          }))
        }
        scheduleAccept() {
          this.running.every((JJ => void 0 !== JJ.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(wJ).updateSyncTime))
        }
        accept() {
          var JJ;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let ZJ = [],
            cJ = this.view.state.facet(wJ),
            eJ = this.view.state.field(KJ);
          for (let sJ = 0; sJ < this.running.length; sJ++) {
            let nJ = this.running[sJ];
            if (void 0 === nJ.done) continue;
            if (this.running.splice(sJ--, 1), nJ.done) {
              let eJ = hJ(nJ.updates.length ? nJ.updates[0].startState : this.view.state),
                sJ = Math.min(eJ, nJ.done.from + (nJ.active.explicit ? 0 : 1)),
                WJ = new uJ(nJ.active.source, nJ.active.explicit, sJ, nJ.done, nJ.done.from, null !== (JJ = nJ.done.to) && void 0 !== JJ ? JJ : eJ);
              for (let JJ of nJ.updates) WJ = WJ.update(JJ, cJ);
              if (WJ.hasResult()) {
                ZJ.push(WJ);
                continue
              }
            }
            let WJ = eJ.active.find((JJ => JJ.source == nJ.active.source));
            if (WJ && WJ.isPending)
              if (null == nJ.done) {
                let JJ = new YJ(nJ.active.source, 0);
                for (let ZJ of nJ.updates) JJ = JJ.update(ZJ, cJ);
                JJ.isPending || ZJ.push(JJ)
              } else this.startQuery(WJ)
          }(ZJ.length || eJ.open && eJ.open.disabled) && this.view.dispatch({
            effects: OJ.of(ZJ)
          })
        }
      }, {
        eventHandlers: {
          blur(JJ) {
            let ZJ = this.view.state.field(KJ, !1);
            if (ZJ && ZJ.tooltip && this.view.state.facet(wJ).closeOnBlur) {
              let cJ = ZJ.open && (0, sJ.C)(this.view, ZJ.open.tooltip);
              cJ && cJ.dom.contains(JJ.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: qJ.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: pJ.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      mJ = "object" == typeof navigator && /Win/.test(navigator.platform),
      fJ = eJ.q.highest(sJ.h.domEventHandlers({
        keydown(JJ, ZJ) {
          let cJ = ZJ.state.field(KJ, !1);
          if (!cJ || !cJ.open || cJ.open.disabled || cJ.open.selected < 0 || JJ.key.length > 1 || JJ.ctrlKey && (!mJ || !JJ.altKey) || JJ.metaKey) return !1;
          let eJ = cJ.open.options[cJ.open.selected],
            sJ = cJ.active.find((JJ => JJ.source == eJ.source)),
            nJ = eJ.completion.commitCharacters || sJ.result.commitCharacters;
          return nJ && nJ.indexOf(JJ.key) > -1 && lJ(ZJ, eJ), !1
        }
      })),
      XJ = sJ.h.baseTheme({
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
    class UJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.field = JJ, this.line = ZJ, this.from = cJ, this.to = eJ
      }
    }
    class TJ {
      constructor(JJ, ZJ, cJ) {
        this.field = JJ, this.from = ZJ, this.to = cJ
      }
      map(JJ) {
        let ZJ = JJ.mapPos(this.from, -1, eJ.p.TrackDel),
          cJ = JJ.mapPos(this.to, 1, eJ.p.TrackDel);
        return null == ZJ || null == cJ ? null : new TJ(this.field, ZJ, cJ)
      }
    }
    class oJ {
      constructor(JJ, ZJ) {
        this.lines = JJ, this.fieldPositions = ZJ
      }
      instantiate(JJ, ZJ) {
        let cJ = [],
          eJ = [ZJ],
          sJ = JJ.doc.lineAt(ZJ),
          WJ = /^\s*/.exec(sJ.text)[0];
        for (let xJ of this.lines) {
          if (cJ.length) {
            let cJ = WJ,
              sJ = /^\t*/.exec(xJ)[0].length;
            for (let ZJ = 0; ZJ < sJ; ZJ++) cJ += JJ.facet(nJ.eb);
            eJ.push(ZJ + cJ.length - sJ), xJ = cJ + xJ.slice(sJ)
          }
          cJ.push(xJ), ZJ += xJ.length + 1
        }
        let PJ = this.fieldPositions.map((JJ => new TJ(JJ.field, eJ[JJ.line] + JJ.from, eJ[JJ.line] + JJ.to)));
        return {
          text: cJ,
          Mg: PJ
        }
      }
      static parse(JJ) {
        let ZJ, cJ = [],
          eJ = [],
          sJ = [];
        for (let nJ of JJ.split(/\r\n?|\n/)) {
          for (; ZJ = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(nJ);) {
            let JJ = ZJ[1] ? +ZJ[1] : null,
              WJ = ZJ[2] || ZJ[3] || "",
              PJ = -1,
              xJ = WJ.replace(/\\[{}]/g, (JJ => JJ[1]));
            for (let ZJ = 0; ZJ < cJ.length; ZJ++)(null != JJ ? cJ[ZJ].seq == JJ : xJ && cJ[ZJ].name == xJ) && (PJ = ZJ);
            if (PJ < 0) {
              let ZJ = 0;
              for (; ZJ < cJ.length && (null == JJ || null != cJ[ZJ].seq && cJ[ZJ].seq < JJ);) ZJ++;
              cJ.splice(ZJ, 0, {
                seq: JJ,
                name: xJ
              }), PJ = ZJ;
              for (let JJ of sJ) JJ.field >= PJ && JJ.field++
            }
            for (let cJ of sJ)
              if (cJ.line == eJ.length && cJ.from > ZJ.index) {
                let JJ = ZJ[2] ? 3 + (ZJ[1] || "").length : 2;
                cJ.from -= JJ, cJ.to -= JJ
              } sJ.push(new UJ(PJ, eJ.length, ZJ.index, ZJ.index + xJ.length)), nJ = nJ.slice(0, ZJ.index) + WJ + nJ.slice(ZJ.index + ZJ[0].length)
          }
          nJ = nJ.replace(/\\([{}])/g, ((JJ, ZJ, cJ) => {
            for (let nJ of sJ) nJ.line == eJ.length && nJ.from > cJ && (nJ.from--, nJ.to--);
            return ZJ
          })), eJ.push(nJ)
        }
        return new oJ(eJ, sJ)
      }
    }
    let JZ = sJ.e.widget({
        widget: new class extends sJ.m {
          toDOM() {
            let JJ = document.createElement("span");
            return JJ.className = "cm-snippetFieldPosition", JJ
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      ZZ = sJ.e.mark({
        class: "cm-snippetField"
      });
    class cZ {
      constructor(JJ, ZJ) {
        this.Mg = JJ, this.active = ZJ, this.deco = sJ.e.set(JJ.map((JJ => (JJ.from == JJ.to ? JZ : ZZ).range(JJ.from, JJ.to))), !0)
      }
      map(JJ) {
        let ZJ = [];
        for (let cJ of this.Mg) {
          let eJ = cJ.map(JJ);
          if (!eJ) return null;
          ZJ.push(eJ)
        }
        return new cZ(ZJ, this.active)
      }
      selectionInsideField(JJ) {
        return JJ.Mg.every((JJ => this.Mg.some((ZJ => ZJ.field == this.active && ZJ.from <= JJ.from && ZJ.to >= JJ.to))))
      }
    }
    const eZ = eJ.C.define({
        map: (JJ, ZJ) => JJ && JJ.map(ZJ)
      }),
      sZ = eJ.C.define(),
      nZ = eJ.E.define({
        create: () => null,
        update(JJ, ZJ) {
          for (let cJ of ZJ.effects) {
            if (cJ.is(eZ)) return cJ.value;
            if (cJ.is(sZ) && JJ) return new cZ(JJ.Mg, cJ.value)
          }
          return JJ && ZJ.docChanged && (JJ = JJ.map(ZJ.changes)), JJ && ZJ.selection && !JJ.selectionInsideField(ZJ.selection) && (JJ = null), JJ
        },
        provide: JJ => sJ.h.qe.from(JJ, (JJ => JJ ? JJ.deco : sJ.e.none))
      });

    function WZ(JJ, ZJ) {
      return eJ.i.create(JJ.filter((JJ => JJ.field == ZJ)).map((JJ => eJ.i.range(JJ.from, JJ.to))))
    }

    function PZ(JJ) {
      let ZJ = oJ.parse(JJ);
      return (JJ, cJ, sJ, nJ) => {
        let {
          text: WJ,
          Mg: PJ
        } = ZJ.instantiate(JJ.state, sJ), {
          main: xJ
        } = JJ.state.selection, FJ = {
          changes: {
            from: sJ,
            to: nJ == xJ.from ? xJ.to : nJ,
            insert: eJ.H.of(WJ)
          },
          scrollIntoView: !0,
          annotations: cJ ? [RJ.of(cJ), eJ.J.userEvent.of("input.complete")] : void 0
        };
        if (PJ.length && (FJ.selection = WZ(PJ, 0)), PJ.some((JJ => JJ.field > 0))) {
          let ZJ = new cZ(PJ, 0),
            cJ = FJ.effects = [eZ.of(ZJ)];
          void 0 === JJ.state.field(nZ, !1) && cJ.push(eJ.C.appendConfig.of([nZ, hZ, RZ, XJ]))
        }
        JJ.dispatch(JJ.state.update(FJ))
      }
    }

    function xZ(JJ) {
      return ZJ => {
        let {
          state: cJ,
          dispatch: eJ
        } = ZJ, sJ = cJ.field(nZ, !1);
        if (!sJ || JJ < 0 && 0 == sJ.active) return !1;
        let nJ = sJ.active + JJ,
          WJ = JJ > 0 && !sJ.Mg.some((ZJ => ZJ.field == nJ + JJ));
        return eJ(cJ.update({
          selection: WZ(sJ.Mg, nJ),
          effects: eZ.of(WJ ? null : new cZ(sJ.Mg, nJ)),
          scrollIntoView: !0
        })), !0
      }
    }
    const FZ = [{
        key: "Tab",
        run: xZ(1),
        shift: xZ(-1)
      }, {
        key: "Escape",
        run: JJ => {
          let {
            state: ZJ,
            dispatch: cJ
          } = JJ;
          return !!ZJ.field(nZ, !1) && (cJ(ZJ.update({
            effects: eZ.of(null)
          })), !0)
        }
      }],
      iZ = eJ.l.define({
        combine: JJ => JJ.length ? JJ[0] : FZ
      }),
      hZ = eJ.q.highest(sJ.W.compute([iZ], (JJ => JJ.facet(iZ))));

    function SZ(JJ, ZJ) {
      return {
        ...ZJ,
        apply: PZ(JJ)
      }
    }
    const RZ = sJ.h.domEventHandlers({
      mousedown(JJ, ZJ) {
        let cJ, eJ = ZJ.state.field(nZ, !1);
        if (!eJ || null == (cJ = ZJ.posAtCoords({
            x: JJ.clientX,
            y: JJ.clientY
          }))) return !1;
        let sJ = eJ.Mg.find((JJ => JJ.from <= cJ && JJ.to >= cJ));
        return !(!sJ || sJ.field == eJ.active) && (ZJ.dispatch({
          selection: WZ(eJ.Mg, sJ.field),
          effects: eZ.of(eJ.Mg.some((JJ => JJ.field > sJ.field)) ? new cZ(eJ.Mg, sJ.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const CZ = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      tZ = eJ.C.define({
        map(JJ, ZJ) {
          let cJ = ZJ.mapPos(JJ, -1, eJ.p.TrackAfter);
          return null == cJ ? void 0 : cJ
        }
      }),
      gZ = new class extends eJ.y {};
    gZ.startSide = 1, gZ.endSide = -1;
    const pZ = eJ.E.define({
      create: () => eJ.x.empty,
      update(JJ, ZJ) {
        if (JJ = JJ.map(ZJ.changes), ZJ.selection) {
          let cJ = ZJ.state.doc.lineAt(ZJ.selection.main.head);
          JJ = JJ.update({
            filter: JJ => JJ >= cJ.from && JJ <= cJ.to
          })
        }
        for (let cJ of ZJ.effects) cJ.is(tZ) && (JJ = JJ.update({
          add: [gZ.range(cJ.value, cJ.value + 1)]
        }));
        return JJ
      }
    });

    function qZ() {
      return [AZ, pZ]
    }
    const jZ = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function IZ(JJ) {
      for (let ZJ = 0; ZJ < 16; ZJ += 2)
        if (jZ.charCodeAt(ZJ) == JJ) return jZ.charAt(ZJ + 1);
      return (0, eJ.db)(JJ < 128 ? JJ : JJ + 1)
    }

    function wZ(JJ, ZJ) {
      return JJ.languageDataAt("closeBrackets", ZJ)[0] || CZ
    }
    const LZ = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      AZ = sJ.h.inputHandler.of(((JJ, ZJ, cJ, sJ) => {
        if ((LZ ? JJ.composing : JJ.compositionStarted) || JJ.state.readOnly) return !1;
        let nJ = JJ.state.selection.main;
        if (sJ.length > 2 || 2 == sJ.length && 1 == (0, eJ.O)((0, eJ.M)(sJ, 0)) || ZJ != nJ.from || cJ != nJ.to) return !1;
        let WJ = function(JJ, ZJ) {
          let cJ = wZ(JJ, JJ.selection.main.head),
            sJ = cJ.brackets || CZ.brackets;
          for (let nJ of sJ) {
            let WJ = IZ((0, eJ.M)(nJ, 0));
            if (ZJ == nJ) return WJ == nJ ? zZ(JJ, nJ, sJ.indexOf(nJ + nJ + nJ) > -1, cJ) : aZ(JJ, nJ, WJ, cJ.before || CZ.before);
            if (ZJ == WJ && EZ(JJ, JJ.selection.main.from)) return vZ(JJ, nJ, WJ)
          }
          return null
        }(JJ.state, sJ);
        return !!WJ && (JJ.dispatch(WJ), !0)
      })),
      bZ = [{
        key: "Backspace",
        run: JJ => {
          let {
            state: ZJ,
            dispatch: cJ
          } = JJ;
          if (ZJ.readOnly) return !1;
          let sJ = wZ(ZJ, ZJ.selection.main.head).brackets || CZ.brackets,
            nJ = null,
            WJ = ZJ.changeByRange((JJ => {
              if (JJ.empty) {
                let cJ = function(JJ, ZJ) {
                  let cJ = JJ.sliceString(ZJ - 2, ZJ);
                  return (0, eJ.O)((0, eJ.M)(cJ, 0)) == cJ.length ? cJ : cJ.slice(1)
                }(ZJ.doc, JJ.head);
                for (let nJ of sJ)
                  if (nJ == cJ && HZ(ZJ.doc, JJ.head) == IZ((0, eJ.M)(nJ, 0))) return {
                    changes: {
                      from: JJ.head - nJ.length,
                      to: JJ.head + nJ.length
                    },
                    range: eJ.i.cursor(JJ.head - nJ.length)
                  }
              }
              return {
                range: nJ = JJ
              }
            }));
          return nJ || cJ(ZJ.update(WJ, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !nJ
        }
      }];

    function EZ(JJ, ZJ) {
      let cJ = !1;
      return JJ.field(pZ).between(0, JJ.doc.length, (JJ => {
        JJ == ZJ && (cJ = !0)
      })), cJ
    }

    function HZ(JJ, ZJ) {
      let cJ = JJ.sliceString(ZJ, ZJ + 2);
      return cJ.slice(0, (0, eJ.O)((0, eJ.M)(cJ, 0)))
    }

    function aZ(JJ, ZJ, cJ, sJ) {
      let nJ = null,
        WJ = JJ.changeByRange((WJ => {
          if (!WJ.empty) return {
            changes: [{
              insert: ZJ,
              from: WJ.from
            }, {
              insert: cJ,
              from: WJ.to
            }],
            effects: tZ.of(WJ.to + ZJ.length),
            range: eJ.i.range(WJ.anchor + ZJ.length, WJ.head + ZJ.length)
          };
          let PJ = HZ(JJ.doc, WJ.head);
          return !PJ || /\s/.test(PJ) || sJ.indexOf(PJ) > -1 ? {
            changes: {
              insert: ZJ + cJ,
              from: WJ.head
            },
            effects: tZ.of(WJ.head + ZJ.length),
            range: eJ.i.cursor(WJ.head + ZJ.length)
          } : {
            range: nJ = WJ
          }
        }));
      return nJ ? null : JJ.update(WJ, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function vZ(JJ, ZJ, cJ) {
      let sJ = null,
        nJ = JJ.changeByRange((ZJ => ZJ.empty && HZ(JJ.doc, ZJ.head) == cJ ? {
          changes: {
            from: ZJ.head,
            to: ZJ.head + cJ.length,
            insert: cJ
          },
          range: eJ.i.cursor(ZJ.head + cJ.length)
        } : sJ = {
          range: ZJ
        }));
      return sJ ? null : JJ.update(nJ, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function zZ(JJ, ZJ, cJ, sJ) {
      let WJ = sJ.stringPrefixes || CZ.stringPrefixes,
        PJ = null,
        xJ = JJ.changeByRange((sJ => {
          if (!sJ.empty) return {
            changes: [{
              insert: ZJ,
              from: sJ.from
            }, {
              insert: ZJ,
              from: sJ.to
            }],
            effects: tZ.of(sJ.to + ZJ.length),
            range: eJ.i.range(sJ.anchor + ZJ.length, sJ.head + ZJ.length)
          };
          let xJ, FJ = sJ.head,
            iJ = HZ(JJ.doc, FJ);
          if (iJ == ZJ) {
            if (QZ(JJ, FJ)) return {
              changes: {
                insert: ZJ + ZJ,
                from: FJ
              },
              effects: tZ.of(FJ + ZJ.length),
              range: eJ.i.cursor(FJ + ZJ.length)
            };
            if (EZ(JJ, FJ)) {
              let sJ = cJ && JJ.sliceDoc(FJ, FJ + 3 * ZJ.length) == ZJ + ZJ + ZJ ? ZJ + ZJ + ZJ : ZJ;
              return {
                changes: {
                  from: FJ,
                  to: FJ + sJ.length,
                  insert: sJ
                },
                range: eJ.i.cursor(FJ + sJ.length)
              }
            }
          } else {
            if (cJ && JJ.sliceDoc(FJ - 2 * ZJ.length, FJ) == ZJ + ZJ && (xJ = VZ(JJ, FJ - 2 * ZJ.length, WJ)) > -1 && QZ(JJ, xJ)) return {
              changes: {
                insert: ZJ + ZJ + ZJ + ZJ,
                from: FJ
              },
              effects: tZ.of(FJ + ZJ.length),
              range: eJ.i.cursor(FJ + ZJ.length)
            };
            if (JJ.charCategorizer(FJ)(iJ) != eJ.f.Word && VZ(JJ, FJ, WJ) > -1 && ! function(JJ, ZJ, cJ, eJ) {
                let sJ = (0, nJ.qb)(JJ).resolveInner(ZJ, -1),
                  WJ = eJ.reduce(((JJ, ZJ) => Math.max(JJ, ZJ.length)), 0);
                for (let nJ = 0; nJ < 5; nJ++) {
                  let nJ = JJ.sliceDoc(sJ.from, Math.min(sJ.to, sJ.from + cJ.length + WJ)),
                    PJ = nJ.indexOf(cJ);
                  if (!PJ || PJ > -1 && eJ.indexOf(nJ.slice(0, PJ)) > -1) {
                    let ZJ = sJ.firstChild;
                    for (; ZJ && ZJ.from == sJ.from && ZJ.to - ZJ.from > cJ.length + PJ;) {
                      if (JJ.sliceDoc(ZJ.to - cJ.length, ZJ.to) == cJ) return !1;
                      ZJ = ZJ.firstChild
                    }
                    return !0
                  }
                  let xJ = sJ.to == ZJ && sJ.parent;
                  if (!xJ) break;
                  sJ = xJ
                }
                return !1
              }(JJ, FJ, ZJ, WJ)) return {
              changes: {
                insert: ZJ + ZJ,
                from: FJ
              },
              effects: tZ.of(FJ + ZJ.length),
              range: eJ.i.cursor(FJ + ZJ.length)
            }
          }
          return {
            range: PJ = sJ
          }
        }));
      return PJ ? null : JJ.update(xJ, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function QZ(JJ, ZJ) {
      let cJ = (0, nJ.qb)(JJ).resolveInner(ZJ + 1);
      return cJ.parent && cJ.from == ZJ
    }

    function VZ(JJ, ZJ, cJ) {
      let sJ = JJ.charCategorizer(ZJ);
      if (sJ(JJ.sliceDoc(ZJ - 1, ZJ)) != eJ.f.Word) return ZJ;
      for (let nJ of cJ) {
        let cJ = ZJ - nJ.length;
        if (JJ.sliceDoc(cJ, ZJ) == nJ && sJ(JJ.sliceDoc(cJ - 1, cJ)) != eJ.f.Word) return cJ
      }
      return -1
    }

    function GZ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [fJ, KJ, wJ.of(JJ), rJ, dZ, XJ]
    }
    const kZ = [{
        key: "Ctrl-Space",
        run: DJ
      }, {
        mac: "Alt-`",
        run: DJ
      }, {
        mac: "Alt-i",
        run: DJ
      }, {
        key: "Escape",
        run: JJ => {
          let ZJ = JJ.state.field(KJ, !1);
          return !(!ZJ || !ZJ.active.some((JJ => 0 != JJ.state))) && (JJ.dispatch({
            effects: qJ.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: yJ(!0)
      }, {
        key: "ArrowUp",
        run: yJ(!1)
      }, {
        key: "PageDown",
        run: yJ(!0, "page")
      }, {
        key: "PageUp",
        run: yJ(!1, "page")
      }, {
        key: "Enter",
        run: JJ => {
          let ZJ = JJ.state.field(KJ, !1);
          return !(JJ.state.readOnly || !ZJ || !ZJ.open || ZJ.open.selected < 0 || ZJ.open.disabled || Date.now() - ZJ.open.timestamp < JJ.state.facet(wJ).interactionDelay) && lJ(JJ, ZJ.open.options[ZJ.open.selected])
        }
      }],
      dZ = eJ.q.highest(sJ.W.computeN([wJ], (JJ => JJ.facet(wJ).defaultKeymap ? [kZ] : [])))
  },
  54053: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => FJ,
      h: () => SJ,
      l: () => iJ,
      o: () => hJ
    });
    var eJ = cJ(53892);
    class sJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.origin = JJ, this.changes = ZJ, this.effects = cJ, this.clientID = eJ
      }
    }
    class nJ {
      constructor(JJ, ZJ) {
        this.version = JJ, this.unconfirmed = ZJ
      }
    }
    const WJ = eJ.l.define({
        combine(JJ) {
          let ZJ = (0, eJ.R)(JJ, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: JJ => JJ
          });
          return null == ZJ.clientID && (ZJ.clientID = JJ.length && JJ[0].generatedID || ""), ZJ
        }
      }),
      PJ = eJ.c.define(),
      xJ = eJ.E.define({
        create: JJ => new nJ(JJ.facet(WJ).startVersion, []),
        update(JJ, ZJ) {
          let cJ = ZJ.annotation(PJ);
          if (cJ) return cJ;
          let {
            sharedEffects: eJ,
            clientID: xJ
          } = ZJ.startState.facet(WJ), FJ = eJ(ZJ);
          return FJ.length || !ZJ.changes.empty ? new nJ(JJ.version, JJ.unconfirmed.concat(new sJ(ZJ, ZJ.changes, FJ, xJ))) : JJ
        }
      });

    function FJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [xJ, WJ.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, JJ))]
    }

    function iJ(JJ, ZJ) {
      let {
        version: cJ,
        unconfirmed: FJ
      } = JJ.field(xJ), {
        clientID: iJ
      } = JJ.facet(WJ);
      cJ += ZJ.length;
      let hJ = [],
        SJ = null,
        RJ = 0;
      for (let sJ of ZJ) {
        let JJ = RJ < FJ.length ? FJ[RJ] : null;
        JJ && JJ.clientID == sJ.clientID ? (SJ && (SJ = SJ.map(JJ.changes, !0)), hJ = eJ.C.mapEffects(hJ, sJ.changes), RJ++) : (hJ = eJ.C.mapEffects(hJ, sJ.changes), sJ.effects && (hJ = hJ.concat(sJ.effects)), SJ = SJ ? SJ.compose(sJ.changes) : sJ.changes)
      }
      if (RJ && (FJ = FJ.slice(RJ)), FJ.length && (SJ && (FJ = FJ.map((JJ => {
          let ZJ = JJ.changes.map(SJ);
          return SJ = SJ.map(JJ.changes, !0), new sJ(JJ.origin, ZJ, eJ.C.mapEffects(JJ.effects, SJ), iJ)
        }))), hJ.length)) {
        let JJ = FJ.reduce(((JJ, ZJ) => JJ.compose(ZJ.changes)), eJ.ChangeSet.empty(FJ[0].changes.length));
        hJ = eJ.C.mapEffects(hJ, JJ)
      }
      return SJ ? JJ.update({
        changes: SJ,
        effects: hJ,
        annotations: [eJ.J.addToHistory.of(!1), eJ.J.remote.of(!0), PJ.of(new nJ(cJ, FJ))],
        filter: !1
      }) : JJ.update({
        annotations: [PJ.of(new nJ(cJ, FJ))]
      })
    }

    function hJ(JJ) {
      return JJ.field(xJ).unconfirmed
    }

    function SJ(JJ) {
      return JJ.field(xJ).version
    }
  },
  53933: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => tZ
    });
    var eJ = cJ(53921);
    class sJ {
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        let FJ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          iJ = arguments.length > 10 ? arguments[10] : void 0;
        this.p = JJ, this.stack = ZJ, this.state = cJ, this.reducePos = eJ, this.pos = sJ, this.score = nJ, this.buffer = WJ, this.bufferBase = PJ, this.curContext = xJ, this.lookAhead = FJ, this.parent = iJ
      }
      toString() {
        return `[${this.stack.filter(((JJ,ZJ)=>ZJ%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          eJ = JJ.parser.context;
        return new sJ(JJ, [], ZJ, cJ, cJ, 0, [], 0, eJ ? new nJ(eJ, eJ.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(JJ, ZJ) {
        this.stack.push(this.state, ZJ, this.bufferBase + this.buffer.length), this.state = JJ
      }
      reduce(JJ) {
        var ZJ;
        let cJ = JJ >> 19,
          eJ = 65535 & JJ,
          {
            parser: sJ
          } = this.p,
          nJ = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          WJ = sJ.dynamicPrecedence(eJ);
        if (WJ && (this.score += WJ), 0 == cJ) return this.pushState(sJ.getGoto(this.state, eJ, !0), this.reducePos), eJ < sJ.minRepeatTerm && this.storeNode(eJ, this.reducePos, this.reducePos, nJ ? 8 : 4, !0), void this.reduceContext(eJ, this.reducePos);
        let PJ = this.stack.length - 3 * (cJ - 1) - (262144 & JJ ? 6 : 0),
          xJ = PJ ? this.stack[PJ - 2] : this.p.Mg[0].from,
          FJ = this.reducePos - xJ;
        FJ >= 2e3 && !(null === (ZJ = this.p.parser.nodeSet.types[eJ]) || void 0 === ZJ ? void 0 : ZJ.isAnonymous) && (xJ == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = FJ) : this.p.lastBigReductionSize < FJ && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = xJ, this.p.lastBigReductionSize = FJ));
        let iJ = PJ ? this.stack[PJ - 1] : 0,
          hJ = this.bufferBase + this.buffer.length - iJ;
        if (eJ < sJ.minRepeatTerm || 131072 & JJ) {
          let JJ = sJ.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(eJ, xJ, JJ, hJ + 4, !0)
        }
        if (262144 & JJ) this.state = this.stack[PJ];
        else {
          let JJ = this.stack[PJ - 3];
          this.state = sJ.getGoto(JJ, eJ, !0)
        }
        for (; this.stack.length > PJ;) this.stack.pop();
        this.reduceContext(eJ, xJ)
      }
      storeNode(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == JJ && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let JJ = this,
            eJ = this.buffer.length;
          if (0 == eJ && JJ.parent && (eJ = JJ.bufferBase - JJ.parent.bufferBase, JJ = JJ.parent), eJ > 0 && 0 == JJ.buffer[eJ - 4] && JJ.buffer[eJ - 1] > -1) {
            if (ZJ == cJ) return;
            if (JJ.buffer[eJ - 2] >= ZJ) return void(JJ.buffer[eJ - 2] = cJ)
          }
        }
        if (sJ && this.pos != cJ) {
          let sJ = this.buffer.length;
          if (sJ > 0 && (0 != this.buffer[sJ - 4] || this.buffer[sJ - 1] < 0)) {
            let JJ = !1;
            for (let ZJ = sJ; ZJ > 0 && this.buffer[ZJ - 2] > cJ; ZJ -= 4)
              if (this.buffer[ZJ - 1] >= 0) {
                JJ = !0;
                break
              } if (JJ)
              for (; sJ > 0 && this.buffer[sJ - 2] > cJ;) this.buffer[sJ] = this.buffer[sJ - 4], this.buffer[sJ + 1] = this.buffer[sJ - 3], this.buffer[sJ + 2] = this.buffer[sJ - 2], this.buffer[sJ + 3] = this.buffer[sJ - 1], sJ -= 4, eJ > 4 && (eJ -= 4)
          }
          this.buffer[sJ] = JJ, this.buffer[sJ + 1] = ZJ, this.buffer[sJ + 2] = cJ, this.buffer[sJ + 3] = eJ
        } else this.buffer.push(JJ, ZJ, cJ, eJ)
      }
      shift(JJ, ZJ, cJ, eJ) {
        if (131072 & JJ) this.pushState(65535 & JJ, this.pos);
        else if (0 == (262144 & JJ)) {
          let sJ = JJ,
            {
              parser: nJ
            } = this.p;
          this.pos = eJ;
          let WJ = nJ.stateFlag(sJ, 1);
          !WJ && (eJ > cJ || ZJ <= nJ.maxNode) && (this.reducePos = eJ), this.pushState(sJ, WJ ? cJ : Math.min(cJ, this.reducePos)), this.shiftContext(ZJ, cJ), ZJ <= nJ.maxNode && this.buffer.push(ZJ, cJ, eJ, 4)
        } else this.pos = eJ, this.shiftContext(ZJ, cJ), ZJ <= this.p.parser.maxNode && this.buffer.push(ZJ, cJ, eJ, 4)
      }
      apply(JJ, ZJ, cJ, eJ) {
        65536 & JJ ? this.reduce(JJ) : this.shift(JJ, ZJ, cJ, eJ)
      }
      useNode(JJ, ZJ) {
        let cJ = this.p.reused.length - 1;
        (cJ < 0 || this.p.reused[cJ] != JJ) && (this.p.reused.push(JJ), cJ++);
        let eJ = this.pos;
        this.reducePos = this.pos = eJ + JJ.length, this.pushState(ZJ, eJ), this.buffer.push(cJ, eJ, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, JJ, this, this.p.stream.reset(this.pos - JJ.length)))
      }
      split() {
        let JJ = this,
          ZJ = JJ.buffer.length;
        for (; ZJ > 0 && JJ.buffer[ZJ - 2] > JJ.reducePos;) ZJ -= 4;
        let cJ = JJ.buffer.slice(ZJ),
          eJ = JJ.bufferBase + ZJ;
        for (; JJ && eJ == JJ.bufferBase;) JJ = JJ.parent;
        return new sJ(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, cJ, eJ, this.curContext, this.lookAhead, JJ)
      }
      recoverByDelete(JJ, ZJ) {
        let cJ = JJ <= this.p.parser.maxNode;
        cJ && this.storeNode(JJ, this.pos, ZJ, 4), this.storeNode(0, this.pos, ZJ, cJ ? 8 : 4), this.pos = this.reducePos = ZJ, this.score -= 190
      }
      canShift(JJ) {
        for (let ZJ = new WJ(this);;) {
          let cJ = this.p.parser.stateSlot(ZJ.state, 4) || this.p.parser.hasAction(ZJ.state, JJ);
          if (0 == cJ) return !1;
          if (0 == (65536 & cJ)) return !0;
          ZJ.reduce(cJ)
        }
      }
      recoverByInsert(JJ) {
        if (this.stack.length >= 300) return [];
        let ZJ = this.p.parser.nextStates(this.state);
        if (ZJ.length > 8 || this.stack.length >= 120) {
          let cJ = [];
          for (let eJ, sJ = 0; sJ < ZJ.length; sJ += 2)(eJ = ZJ[sJ + 1]) != this.state && this.p.parser.hasAction(eJ, JJ) && cJ.push(ZJ[sJ], eJ);
          if (this.stack.length < 120)
            for (let JJ = 0; cJ.length < 8 && JJ < ZJ.length; JJ += 2) {
              let eJ = ZJ[JJ + 1];
              cJ.some(((JJ, ZJ) => 1 & ZJ && JJ == eJ)) || cJ.push(ZJ[JJ], eJ)
            }
          ZJ = cJ
        }
        let cJ = [];
        for (let eJ = 0; eJ < ZJ.length && cJ.length < 4; eJ += 2) {
          let JJ = ZJ[eJ + 1];
          if (JJ == this.state) continue;
          let sJ = this.split();
          sJ.pushState(JJ, this.pos), sJ.storeNode(0, sJ.pos, sJ.pos, 4, !0), sJ.shiftContext(ZJ[eJ], this.pos), sJ.reducePos = this.pos, sJ.score -= 200, cJ.push(sJ)
        }
        return cJ
      }
      forceReduce() {
        let {
          parser: JJ
        } = this.p, ZJ = JJ.stateSlot(this.state, 5);
        if (0 == (65536 & ZJ)) return !1;
        if (!JJ.validAction(this.state, ZJ)) {
          let cJ = ZJ >> 19,
            eJ = 65535 & ZJ,
            sJ = this.stack.length - 3 * cJ;
          if (sJ < 0 || JJ.getGoto(this.stack[sJ], eJ, !1) < 0) {
            let JJ = this.findForcedReduction();
            if (null == JJ) return !1;
            ZJ = JJ
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(ZJ), !0
      }
      findForcedReduction() {
        let {
          parser: JJ
        } = this.p, ZJ = [], cJ = (eJ, sJ) => {
          if (!ZJ.includes(eJ)) return ZJ.push(eJ), JJ.allActions(eJ, (ZJ => {
            if (393216 & ZJ);
            else if (65536 & ZJ) {
              let cJ = (ZJ >> 19) - sJ;
              if (cJ > 1) {
                let eJ = 65535 & ZJ,
                  sJ = this.stack.length - 3 * cJ;
                if (sJ >= 0 && JJ.getGoto(this.stack[sJ], eJ, !1) >= 0) return cJ << 19 | 65536 | eJ
              }
            } else {
              let JJ = cJ(ZJ, sJ + 1);
              if (null != JJ) return JJ
            }
          }))
        };
        return cJ(this.state, 0)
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
          parser: JJ
        } = this.p;
        return 65535 == JJ.data[JJ.stateSlot(this.state, 1)] && !JJ.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(JJ) {
        if (this.state != JJ.state || this.stack.length != JJ.stack.length) return !1;
        for (let ZJ = 0; ZJ < this.stack.length; ZJ += 3)
          if (this.stack[ZJ] != JJ.stack[ZJ]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(JJ) {
        return this.p.parser.dialect.flags[JJ]
      }
      shiftContext(JJ, ZJ) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, JJ, this, this.p.stream.reset(ZJ)))
      }
      reduceContext(JJ, ZJ) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, JJ, this, this.p.stream.reset(ZJ)))
      }
      emitContext() {
        let JJ = this.buffer.length - 1;
        (JJ < 0 || -3 != this.buffer[JJ]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let JJ = this.buffer.length - 1;
        (JJ < 0 || -4 != this.buffer[JJ]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(JJ) {
        if (JJ != this.curContext.context) {
          let ZJ = new nJ(this.curContext.tracker, JJ);
          ZJ.hash != this.curContext.hash && this.emitContext(), this.curContext = ZJ
        }
      }
      setLookAhead(JJ) {
        return !(JJ <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = JJ, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class nJ {
      constructor(JJ, ZJ) {
        this.tracker = JJ, this.context = ZJ, this.hash = JJ.strict ? JJ.hash(ZJ) : 0
      }
    }
    class WJ {
      constructor(JJ) {
        this.start = JJ, this.state = JJ.state, this.stack = JJ.stack, this.base = this.stack.length
      }
      reduce(JJ) {
        let ZJ = 65535 & JJ,
          cJ = JJ >> 19;
        0 == cJ ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (cJ - 1);
        let eJ = this.start.p.parser.getGoto(this.stack[this.base - 3], ZJ, !0);
        this.state = eJ
      }
    }
    class PJ {
      constructor(JJ, ZJ, cJ) {
        this.stack = JJ, this.pos = ZJ, this.index = cJ, this.buffer = JJ.buffer, 0 == this.index && this.maybeNext()
      }
      static create(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ.bufferBase + JJ.buffer.length;
        return new PJ(JJ, ZJ, ZJ - JJ.bufferBase)
      }
      maybeNext() {
        let JJ = this.stack.parent;
        null != JJ && (this.index = this.stack.bufferBase - JJ.bufferBase, this.stack = JJ, this.buffer = JJ.buffer)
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
        return new PJ(this.stack, this.pos, this.index)
      }
    }

    function xJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof JJ) return JJ;
      let cJ = null;
      for (let eJ = 0, sJ = 0; eJ < JJ.length;) {
        let nJ = 0;
        for (;;) {
          let ZJ = JJ.charCodeAt(eJ++),
            cJ = !1;
          if (126 == ZJ) {
            nJ = 65535;
            break
          }
          ZJ >= 92 && ZJ--, ZJ >= 34 && ZJ--;
          let sJ = ZJ - 32;
          if (sJ >= 46 && (sJ -= 46, cJ = !0), nJ += sJ, cJ) break;
          nJ *= 46
        }
        cJ ? cJ[sJ++] = nJ : cJ = new ZJ(nJ)
      }
      return cJ
    }
    class FJ {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const iJ = new FJ;
    class hJ {
      constructor(JJ, ZJ) {
        this.input = JJ, this.Mg = ZJ, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = iJ, this.rangeIndex = 0, this.pos = this.chunkPos = ZJ[0].from, this.range = ZJ[0], this.end = ZJ[ZJ.length - 1].to, this.readNext()
      }
      resolveOffset(JJ, ZJ) {
        let cJ = this.range,
          eJ = this.rangeIndex,
          sJ = this.pos + JJ;
        for (; sJ < cJ.from;) {
          if (!eJ) return null;
          let JJ = this.Mg[--eJ];
          sJ -= cJ.from - JJ.to, cJ = JJ
        }
        for (; ZJ < 0 ? sJ > cJ.to : sJ >= cJ.to;) {
          if (eJ == this.Mg.length - 1) return null;
          let JJ = this.Mg[++eJ];
          sJ += JJ.from - cJ.to, cJ = JJ
        }
        return sJ
      }
      clipPos(JJ) {
        if (JJ >= this.range.from && JJ < this.range.to) return JJ;
        for (let ZJ of this.Mg)
          if (ZJ.to > JJ) return Math.max(JJ, ZJ.from);
        return this.end
      }
      peek(JJ) {
        let ZJ, cJ, eJ = this.chunkOff + JJ;
        if (eJ >= 0 && eJ < this.chunk.length) ZJ = this.pos + JJ, cJ = this.chunk.charCodeAt(eJ);
        else {
          let eJ = this.resolveOffset(JJ, 1);
          if (null == eJ) return -1;
          if (ZJ = eJ, ZJ >= this.chunk2Pos && ZJ < this.chunk2Pos + this.chunk2.length) cJ = this.chunk2.charCodeAt(ZJ - this.chunk2Pos);
          else {
            let JJ = this.rangeIndex,
              eJ = this.range;
            for (; eJ.to <= ZJ;) eJ = this.Mg[++JJ];
            this.chunk2 = this.input.chunk(this.chunk2Pos = ZJ), ZJ + this.chunk2.length > eJ.to && (this.chunk2 = this.chunk2.slice(0, eJ.to - ZJ)), cJ = this.chunk2.charCodeAt(0)
          }
        }
        return ZJ >= this.token.lookAhead && (this.token.lookAhead = ZJ + 1), cJ
      }
      acceptToken(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = ZJ ? this.resolveOffset(ZJ, -1) : this.pos;
        if (null == cJ || cJ < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = JJ, this.token.end = cJ
      }
      acceptTokenTo(JJ, ZJ) {
        this.token.value = JJ, this.token.end = ZJ
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: JJ,
            chunkPos: ZJ
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = JJ, this.chunk2Pos = ZJ, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let JJ = this.input.chunk(this.pos),
            ZJ = this.pos + JJ.length;
          this.chunk = ZJ > this.range.to ? JJ.slice(0, this.range.to - this.pos) : JJ, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += JJ; this.pos + JJ >= this.range.to;) {
          if (this.rangeIndex == this.Mg.length - 1) return this.setDone();
          JJ -= this.range.to - this.pos, this.range = this.Mg[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += JJ, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Mg[this.rangeIndex = this.Mg.length - 1], this.chunk = "", this.next = -1
      }
      reset(JJ, ZJ) {
        if (ZJ ? (this.token = ZJ, ZJ.start = JJ, ZJ.lookAhead = JJ + 1, ZJ.value = ZJ.extended = -1) : this.token = iJ, this.pos != JJ) {
          if (this.pos = JJ, JJ == this.end) return this.setDone(), this;
          for (; JJ < this.range.from;) this.range = this.Mg[--this.rangeIndex];
          for (; JJ >= this.range.to;) this.range = this.Mg[++this.rangeIndex];
          JJ >= this.chunkPos && JJ < this.chunkPos + this.chunk.length ? this.chunkOff = JJ - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(JJ, ZJ) {
        if (JJ >= this.chunkPos && ZJ <= this.chunkPos + this.chunk.length) return this.chunk.slice(JJ - this.chunkPos, ZJ - this.chunkPos);
        if (JJ >= this.chunk2Pos && ZJ <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(JJ - this.chunk2Pos, ZJ - this.chunk2Pos);
        if (JJ >= this.range.from && ZJ <= this.range.to) return this.input.read(JJ, ZJ);
        let cJ = "";
        for (let eJ of this.Mg) {
          if (eJ.from >= ZJ) break;
          eJ.to > JJ && (cJ += this.input.read(Math.max(eJ.from, JJ), Math.min(eJ.to, ZJ)))
        }
        return cJ
      }
    }
    class SJ {
      constructor(JJ, ZJ) {
        this.data = JJ, this.id = ZJ
      }
      token(JJ, ZJ) {
        let {
          parser: cJ
        } = ZJ.p;
        tJ(this.data, JJ, ZJ, this.id, cJ.data, cJ.tokenPrecTable)
      }
    }
    SJ.prototype.contextual = SJ.prototype.fallback = SJ.prototype.extend = !1;
    class RJ {
      constructor(JJ, ZJ, cJ) {
        this.precTable = ZJ, this.elseToken = cJ, this.data = "string" == typeof JJ ? xJ(JJ) : JJ
      }
      token(JJ, ZJ) {
        let cJ = JJ.pos,
          eJ = 0;
        for (;;) {
          let cJ = JJ.next < 0,
            sJ = JJ.resolveOffset(1, 1);
          if (tJ(this.data, JJ, ZJ, 0, this.data, this.precTable), JJ.token.value > -1) break;
          if (null == this.elseToken) return;
          if (cJ || eJ++, null == sJ) break;
          JJ.reset(sJ, JJ.token)
        }
        eJ && (JJ.reset(cJ, JJ.token), JJ.acceptToken(this.elseToken, eJ))
      }
    }
    RJ.prototype.contextual = SJ.prototype.fallback = SJ.prototype.extend = !1;
    class CJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = JJ, this.contextual = !!ZJ.contextual, this.fallback = !!ZJ.fallback, this.extend = !!ZJ.extend
      }
    }

    function tJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      let WJ = 0,
        PJ = 1 << eJ,
        {
          dialect: xJ
        } = cJ.p.parser;
      JJ: for (; 0 != (PJ & JJ[WJ]);) {
        let cJ = JJ[WJ + 1];
        for (let hJ = WJ + 3; hJ < cJ; hJ += 2)
          if ((JJ[hJ + 1] & PJ) > 0) {
            let cJ = JJ[hJ];
            if (xJ.allows(cJ) && (-1 == ZJ.token.value || ZJ.token.value == cJ || pJ(cJ, ZJ.token.value, sJ, nJ))) {
              ZJ.acceptToken(cJ);
              break
            }
          } let eJ = ZJ.next,
          FJ = 0,
          iJ = JJ[WJ + 2];
        if (!(ZJ.next < 0 && iJ > FJ && 65535 == JJ[cJ + 3 * iJ - 3])) {
          for (; FJ < iJ;) {
            let sJ = FJ + iJ >> 1,
              nJ = cJ + sJ + (sJ << 1),
              PJ = JJ[nJ],
              xJ = JJ[nJ + 1] || 65536;
            if (eJ < PJ) iJ = sJ;
            else {
              if (!(eJ >= xJ)) {
                WJ = JJ[nJ + 2], ZJ.advance();
                continue JJ
              }
              FJ = sJ + 1
            }
          }
          break
        }
        WJ = JJ[cJ + 3 * iJ - 1]
      }
    }

    function gJ(JJ, ZJ, cJ) {
      for (let eJ, sJ = ZJ; 65535 != (eJ = JJ[sJ]); sJ++)
        if (eJ == cJ) return sJ - ZJ;
      return -1
    }

    function pJ(JJ, ZJ, cJ, eJ) {
      let sJ = gJ(cJ, eJ, ZJ);
      return sJ < 0 || gJ(cJ, eJ, JJ) < sJ
    }
    const qJ = "undefined" != typeof process && {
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
    let jJ = null;

    function IJ(JJ, ZJ, cJ) {
      let sJ = JJ.cursor(eJ.i.IncludeAnonymous);
      for (sJ.moveTo(ZJ);;)
        if (!(cJ < 0 ? sJ.childBefore(ZJ) : sJ.childAfter(ZJ)))
          for (;;) {
            if ((cJ < 0 ? sJ.to < ZJ : sJ.from > ZJ) && !sJ.type.isError) return cJ < 0 ? Math.max(0, Math.min(sJ.to - 1, ZJ - 25)) : Math.min(JJ.length, Math.max(sJ.from + 1, ZJ + 25));
            if (cJ < 0 ? sJ.prevSibling() : sJ.nextSibling()) break;
            if (!sJ.parent()) return cJ < 0 ? 0 : JJ.length
          }
    }
    class wJ {
      constructor(JJ, ZJ) {
        this.fragments = JJ, this.nodeSet = ZJ, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let JJ = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (JJ) {
          for (this.safeFrom = JJ.openStart ? IJ(JJ.tree, JJ.from + JJ.offset, 1) - JJ.offset : JJ.from, this.safeTo = JJ.openEnd ? IJ(JJ.tree, JJ.to + JJ.offset, -1) - JJ.offset : JJ.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(JJ.tree), this.start.push(-JJ.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(JJ) {
        if (JJ < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= JJ;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let ZJ = this.trees.length - 1;
          if (ZJ < 0) return this.nextFragment(), null;
          let cJ = this.trees[ZJ],
            sJ = this.index[ZJ];
          if (sJ == cJ.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let nJ = cJ.children[sJ],
            WJ = this.start[ZJ] + cJ.positions[sJ];
          if (WJ > JJ) return this.nextStart = WJ, null;
          if (nJ instanceof eJ.w) {
            if (WJ == JJ) {
              if (WJ < this.safeFrom) return null;
              let JJ = WJ + nJ.length;
              if (JJ <= this.safeTo) {
                let ZJ = nJ.prop(eJ.j.lookAhead);
                if (!ZJ || JJ + ZJ < this.fragment.to) return nJ
              }
            }
            this.index[ZJ]++, WJ + nJ.length >= Math.max(this.safeFrom, JJ) && (this.trees.push(nJ), this.start.push(WJ), this.index.push(0))
          } else this.index[ZJ]++, this.nextStart = WJ + nJ.length
        }
      }
    }
    class LJ {
      constructor(JJ, ZJ) {
        this.stream = ZJ, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = JJ.tokenizers.map((JJ => new FJ))
      }
      getActions(JJ) {
        let ZJ = 0,
          cJ = null,
          {
            parser: eJ
          } = JJ.p,
          {
            tokenizers: sJ
          } = eJ,
          nJ = eJ.stateSlot(JJ.state, 3),
          WJ = JJ.curContext ? JJ.curContext.hash : 0,
          PJ = 0;
        for (let xJ = 0; xJ < sJ.length; xJ++) {
          if (0 == (1 << xJ & nJ)) continue;
          let eJ = sJ[xJ],
            FJ = this.tokens[xJ];
          if ((!cJ || eJ.fallback) && ((eJ.contextual || FJ.start != JJ.pos || FJ.mask != nJ || FJ.context != WJ) && (this.updateCachedToken(FJ, eJ, JJ), FJ.mask = nJ, FJ.context = WJ), FJ.lookAhead > FJ.end + 25 && (PJ = Math.max(FJ.lookAhead, PJ)), 0 != FJ.value)) {
            let sJ = ZJ;
            if (FJ.extended > -1 && (ZJ = this.addActions(JJ, FJ.extended, FJ.end, ZJ)), ZJ = this.addActions(JJ, FJ.value, FJ.end, ZJ), !eJ.extend && (cJ = FJ, ZJ > sJ)) break
          }
        }
        for (; this.actions.length > ZJ;) this.actions.pop();
        return PJ && JJ.setLookAhead(PJ), cJ || JJ.pos != this.stream.end || (cJ = new FJ, cJ.value = JJ.p.parser.eofTerm, cJ.start = cJ.end = JJ.pos, ZJ = this.addActions(JJ, cJ.value, cJ.end, ZJ)), this.mainToken = cJ, this.actions
      }
      getMainToken(JJ) {
        if (this.mainToken) return this.mainToken;
        let ZJ = new FJ,
          {
            pos: cJ,
            p: eJ
          } = JJ;
        return ZJ.start = cJ, ZJ.end = Math.min(cJ + 1, eJ.stream.end), ZJ.value = cJ == eJ.stream.end ? eJ.parser.eofTerm : 0, ZJ
      }
      updateCachedToken(JJ, ZJ, cJ) {
        let eJ = this.stream.clipPos(cJ.pos);
        if (ZJ.token(this.stream.reset(eJ, JJ), cJ), JJ.value > -1) {
          let {
            parser: ZJ
          } = cJ.p;
          for (let eJ = 0; eJ < ZJ.specialized.length; eJ++)
            if (ZJ.specialized[eJ] == JJ.value) {
              let sJ = ZJ.specializers[eJ](this.stream.read(JJ.start, JJ.end), cJ);
              if (sJ >= 0 && cJ.p.parser.dialect.allows(sJ >> 1)) {
                0 == (1 & sJ) ? JJ.value = sJ >> 1 : JJ.extended = sJ >> 1;
                break
              }
            }
        } else JJ.value = 0, JJ.end = this.stream.clipPos(eJ + 1)
      }
      putAction(JJ, ZJ, cJ, eJ) {
        for (let sJ = 0; sJ < eJ; sJ += 3)
          if (this.actions[sJ] == JJ) return eJ;
        return this.actions[eJ++] = JJ, this.actions[eJ++] = ZJ, this.actions[eJ++] = cJ, eJ
      }
      addActions(JJ, ZJ, cJ, eJ) {
        let {
          state: sJ
        } = JJ, {
          parser: nJ
        } = JJ.p, {
          data: WJ
        } = nJ;
        for (let PJ = 0; PJ < 2; PJ++)
          for (let JJ = nJ.stateSlot(sJ, PJ ? 2 : 1);; JJ += 3) {
            if (65535 == WJ[JJ]) {
              if (1 != WJ[JJ + 1]) {
                0 == eJ && 2 == WJ[JJ + 1] && (eJ = this.putAction(vJ(WJ, JJ + 2), ZJ, cJ, eJ));
                break
              }
              JJ = vJ(WJ, JJ + 2)
            }
            WJ[JJ] == ZJ && (eJ = this.putAction(vJ(WJ, JJ + 1), ZJ, cJ, eJ))
          }
        return eJ
      }
    }
    class AJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.parser = JJ, this.input = ZJ, this.Mg = eJ, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new hJ(ZJ, eJ), this.tokens = new LJ(JJ, this.stream), this.topTerm = JJ.top[1];
        let {
          from: nJ
        } = eJ[0];
        this.stacks = [sJ.start(this, JJ.top[0], nJ)], this.fragments = cJ.length && this.stream.end - nJ > 4 * JJ.bufferLength ? new wJ(cJ, JJ.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let JJ, ZJ, cJ = this.stacks,
          eJ = this.minStackPos,
          sJ = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == cJ.length) {
          let [JJ] = cJ;
          for (; JJ.forceReduce() && JJ.stack.length && JJ.stack[JJ.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let nJ = 0; nJ < cJ.length; nJ++) {
          let WJ = cJ[nJ];
          for (;;) {
            if (this.tokens.mainToken = null, WJ.pos > eJ) sJ.push(WJ);
            else {
              if (this.advanceStack(WJ, sJ, cJ)) continue;
              {
                JJ || (JJ = [], ZJ = []), JJ.push(WJ);
                let cJ = this.tokens.getMainToken(WJ);
                ZJ.push(cJ.value, cJ.end)
              }
            }
            break
          }
        }
        if (!sJ.length) {
          let ZJ = JJ && function(JJ) {
            let ZJ = null;
            for (let cJ of JJ) {
              let JJ = cJ.p.stoppedAt;
              (cJ.pos == cJ.p.stream.end || null != JJ && cJ.pos > JJ) && cJ.p.parser.stateFlag(cJ.state, 2) && (!ZJ || ZJ.score < cJ.score) && (ZJ = cJ)
            }
            return ZJ
          }(JJ);
          if (ZJ) return qJ && console.log("Finish with " + this.stackID(ZJ)), this.stackToTree(ZJ);
          if (this.parser.strict) throw qJ && JJ && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + eJ);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && JJ) {
          let cJ = null != this.stoppedAt && JJ[0].pos > this.stoppedAt ? JJ[0] : this.runRecovery(JJ, ZJ, sJ);
          if (cJ) return qJ && console.log("Force-finish " + this.stackID(cJ)), this.stackToTree(cJ.forceAll())
        }
        if (this.recovering) {
          let JJ = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (sJ.length > JJ)
            for (sJ.sort(((JJ, ZJ) => ZJ.score - JJ.score)); sJ.length > JJ;) sJ.pop();
          sJ.some((JJ => JJ.reducePos > eJ)) && this.recovering--
        } else if (sJ.length > 1) {
          JJ: for (let JJ = 0; JJ < sJ.length - 1; JJ++) {
            let ZJ = sJ[JJ];
            for (let cJ = JJ + 1; cJ < sJ.length; cJ++) {
              let eJ = sJ[cJ];
              if (ZJ.sameState(eJ) || ZJ.buffer.length > 500 && eJ.buffer.length > 500) {
                if (!((ZJ.score - eJ.score || ZJ.buffer.length - eJ.buffer.length) > 0)) {
                  sJ.splice(JJ--, 1);
                  continue JJ
                }
                sJ.splice(cJ--, 1)
              }
            }
          }
          sJ.length > 12 && (sJ.sort(((JJ, ZJ) => ZJ.score - JJ.score)), sJ.splice(12, sJ.length - 12))
        }
        this.minStackPos = sJ[0].pos;
        for (let nJ = 1; nJ < sJ.length; nJ++) sJ[nJ].pos < this.minStackPos && (this.minStackPos = sJ[nJ].pos);
        return null
      }
      stopAt(JJ) {
        if (null != this.stoppedAt && this.stoppedAt < JJ) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = JJ
      }
      advanceStack(JJ, ZJ, cJ) {
        let sJ = JJ.pos,
          {
            parser: nJ
          } = this,
          WJ = qJ ? this.stackID(JJ) + " -> " : "";
        if (null != this.stoppedAt && sJ > this.stoppedAt) return JJ.forceReduce() ? JJ : null;
        if (this.fragments) {
          let ZJ = JJ.curContext && JJ.curContext.tracker.strict,
            cJ = ZJ ? JJ.curContext.hash : 0;
          for (let PJ = this.fragments.nodeAt(sJ); PJ;) {
            let sJ = this.parser.nodeSet.types[PJ.type.id] == PJ.type ? nJ.getGoto(JJ.state, PJ.type.id) : -1;
            if (sJ > -1 && PJ.length && (!ZJ || (PJ.prop(eJ.j.contextHash) || 0) == cJ)) return JJ.useNode(PJ, sJ), qJ && console.log(WJ + this.stackID(JJ) + ` (via reuse of ${nJ.getName(PJ.type.id)})`), !0;
            if (!(PJ instanceof eJ.w) || 0 == PJ.children.length || PJ.positions[0] > 0) break;
            let xJ = PJ.children[0];
            if (!(xJ instanceof eJ.w && 0 == PJ.positions[0])) break;
            PJ = xJ
          }
        }
        let PJ = nJ.stateSlot(JJ.state, 4);
        if (PJ > 0) return JJ.reduce(PJ), qJ && console.log(WJ + this.stackID(JJ) + ` (via always-reduce ${nJ.getName(65535&PJ)})`), !0;
        if (JJ.stack.length >= 8400)
          for (; JJ.stack.length > 6e3 && JJ.forceReduce(););
        let xJ = this.tokens.getActions(JJ);
        for (let eJ = 0; eJ < xJ.length;) {
          let PJ = xJ[eJ++],
            FJ = xJ[eJ++],
            iJ = xJ[eJ++],
            hJ = eJ == xJ.length || !cJ,
            SJ = hJ ? JJ : JJ.split(),
            RJ = this.tokens.mainToken;
          if (SJ.apply(PJ, FJ, RJ ? RJ.start : SJ.pos, iJ), qJ && console.log(WJ + this.stackID(SJ) + ` (via ${0==(65536&PJ)?"shift":`reduce of ${nJ.getName(65535&PJ)}`} for ${nJ.getName(FJ)} @ ${sJ}${SJ==JJ?"":", split"})`), hJ) return !0;
          SJ.pos > sJ ? ZJ.push(SJ) : cJ.push(SJ)
        }
        return !1
      }
      advanceFully(JJ, ZJ) {
        let cJ = JJ.pos;
        for (;;) {
          if (!this.advanceStack(JJ, null, null)) return !1;
          if (JJ.pos > cJ) return bJ(JJ, ZJ), !0
        }
      }
      runRecovery(JJ, ZJ, cJ) {
        let eJ = null,
          sJ = !1;
        for (let nJ = 0; nJ < JJ.length; nJ++) {
          let WJ = JJ[nJ],
            PJ = ZJ[nJ << 1],
            xJ = ZJ[1 + (nJ << 1)],
            FJ = qJ ? this.stackID(WJ) + " -> " : "";
          if (WJ.deadEnd) {
            if (sJ) continue;
            if (sJ = !0, WJ.restart(), qJ && console.log(FJ + this.stackID(WJ) + " (restarted)"), this.advanceFully(WJ, cJ)) continue
          }
          let iJ = WJ.split(),
            hJ = FJ;
          for (let JJ = 0; JJ < 10 && iJ.forceReduce(); JJ++) {
            if (qJ && console.log(hJ + this.stackID(iJ) + " (via force-reduce)"), this.advanceFully(iJ, cJ)) break;
            qJ && (hJ = this.stackID(iJ) + " -> ")
          }
          for (let JJ of WJ.recoverByInsert(PJ)) qJ && console.log(FJ + this.stackID(JJ) + " (via recover-insert)"), this.advanceFully(JJ, cJ);
          this.stream.end > WJ.pos ? (xJ == WJ.pos && (xJ++, PJ = 0), WJ.recoverByDelete(PJ, xJ), qJ && console.log(FJ + this.stackID(WJ) + ` (via recover-delete ${this.parser.getName(PJ)})`), bJ(WJ, cJ)) : (!eJ || eJ.score < iJ.score) && (eJ = iJ)
        }
        return eJ
      }
      stackToTree(JJ) {
        return JJ.close(), eJ.w.build({
          buffer: PJ.create(JJ),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Mg[0].from,
          length: JJ.pos - this.Mg[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(JJ) {
        let ZJ = (jJ || (jJ = new WeakMap)).get(JJ);
        return ZJ || jJ.set(JJ, ZJ = String.fromCodePoint(this.nextStackID++)), ZJ + JJ
      }
    }

    function bJ(JJ, ZJ) {
      for (let cJ = 0; cJ < ZJ.length; cJ++) {
        let eJ = ZJ[cJ];
        if (eJ.pos == JJ.pos && eJ.sameState(JJ)) return void(ZJ[cJ].score < JJ.score && (ZJ[cJ] = JJ))
      }
      ZJ.push(JJ)
    }
    class EJ {
      constructor(JJ, ZJ, cJ) {
        this.source = JJ, this.flags = ZJ, this.disabled = cJ
      }
      allows(JJ) {
        return !this.disabled || 0 == this.disabled[JJ]
      }
    }
    const HJ = JJ => JJ;
    class aJ extends eJ.q {
      constructor(JJ) {
        if (super(), this.wrappers = [], 14 != JJ.version) throw new RangeError(`Parser version (${JJ.version}) doesn't match runtime version (14)`);
        let ZJ = JJ.nodeNames.split(" ");
        this.minRepeatTerm = ZJ.length;
        for (let eJ = 0; eJ < JJ.repeatNodeCount; eJ++) ZJ.push("");
        let cJ = Object.keys(JJ.topRules).map((ZJ => JJ.topRules[ZJ][1])),
          sJ = [];
        for (let eJ = 0; eJ < ZJ.length; eJ++) sJ.push([]);

        function nJ(JJ, ZJ, cJ) {
          sJ[JJ].push([ZJ, ZJ.deserialize(String(cJ))])
        }
        if (JJ.nodeProps)
          for (let PJ of JJ.nodeProps) {
            let JJ = PJ[0];
            "string" == typeof JJ && (JJ = eJ.j[JJ]);
            for (let ZJ = 1; ZJ < PJ.length;) {
              let cJ = PJ[ZJ++];
              if (cJ >= 0) nJ(cJ, JJ, PJ[ZJ++]);
              else {
                let eJ = PJ[ZJ + -cJ];
                for (let sJ = -cJ; sJ > 0; sJ--) nJ(PJ[ZJ++], JJ, eJ);
                ZJ++
              }
            }
          }
        this.nodeSet = new eJ.n(ZJ.map(((ZJ, nJ) => eJ.o.define({
          name: nJ >= this.minRepeatTerm ? void 0 : ZJ,
          id: nJ,
          props: sJ[nJ],
          top: cJ.indexOf(nJ) > -1,
          error: 0 == nJ,
          skipped: JJ.skippedNodes && JJ.skippedNodes.indexOf(nJ) > -1
        })))), JJ.propSources && (this.nodeSet = this.nodeSet.extend(...JJ.propSources)), this.strict = !1, this.bufferLength = eJ.e;
        let WJ = xJ(JJ.tokenData);
        this.context = JJ.context, this.specializerSpecs = JJ.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let eJ = 0; eJ < this.specializerSpecs.length; eJ++) this.specialized[eJ] = this.specializerSpecs[eJ].term;
        this.specializers = this.specializerSpecs.map(zJ), this.states = xJ(JJ.states, Uint32Array), this.data = xJ(JJ.stateData), this.goto = xJ(JJ.goto), this.maxTerm = JJ.maxTerm, this.tokenizers = JJ.tokenizers.map((JJ => "number" == typeof JJ ? new SJ(WJ, JJ) : JJ)), this.topRules = JJ.topRules, this.dialects = JJ.dialects || {}, this.dynamicPrecedences = JJ.dynamicPrecedences || null, this.tokenPrecTable = JJ.tokenPrec, this.termNames = JJ.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(JJ, ZJ, cJ) {
        let eJ = new AJ(this, JJ, ZJ, cJ);
        for (let sJ of this.wrappers) eJ = sJ(eJ, JJ, ZJ, cJ);
        return eJ
      }
      getGoto(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = this.goto;
        if (ZJ >= eJ[0]) return -1;
        for (let sJ = eJ[ZJ + 1];;) {
          let ZJ = eJ[sJ++],
            nJ = 1 & ZJ,
            WJ = eJ[sJ++];
          if (nJ && cJ) return WJ;
          for (let cJ = sJ + (ZJ >> 1); sJ < cJ; sJ++)
            if (eJ[sJ] == JJ) return WJ;
          if (nJ) return -1
        }
      }
      hasAction(JJ, ZJ) {
        let cJ = this.data;
        for (let eJ = 0; eJ < 2; eJ++)
          for (let sJ, nJ = this.stateSlot(JJ, eJ ? 2 : 1);; nJ += 3) {
            if (65535 == (sJ = cJ[nJ])) {
              if (1 != cJ[nJ + 1]) {
                if (2 == cJ[nJ + 1]) return vJ(cJ, nJ + 2);
                break
              }
              sJ = cJ[nJ = vJ(cJ, nJ + 2)]
            }
            if (sJ == ZJ || 0 == sJ) return vJ(cJ, nJ + 1)
          }
        return 0
      }
      stateSlot(JJ, ZJ) {
        return this.states[6 * JJ + ZJ]
      }
      stateFlag(JJ, ZJ) {
        return (this.stateSlot(JJ, 0) & ZJ) > 0
      }
      validAction(JJ, ZJ) {
        return !!this.allActions(JJ, (JJ => JJ == ZJ || null))
      }
      allActions(JJ, ZJ) {
        let cJ = this.stateSlot(JJ, 4),
          eJ = cJ ? ZJ(cJ) : void 0;
        for (let sJ = this.stateSlot(JJ, 1); null == eJ; sJ += 3) {
          if (65535 == this.data[sJ]) {
            if (1 != this.data[sJ + 1]) break;
            sJ = vJ(this.data, sJ + 2)
          }
          eJ = ZJ(vJ(this.data, sJ + 1))
        }
        return eJ
      }
      nextStates(JJ) {
        let ZJ = [];
        for (let cJ = this.stateSlot(JJ, 1);; cJ += 3) {
          if (65535 == this.data[cJ]) {
            if (1 != this.data[cJ + 1]) break;
            cJ = vJ(this.data, cJ + 2)
          }
          if (0 == (1 & this.data[cJ + 2])) {
            let JJ = this.data[cJ + 1];
            ZJ.some(((ZJ, cJ) => 1 & cJ && ZJ == JJ)) || ZJ.push(this.data[cJ], JJ)
          }
        }
        return ZJ
      }
      configure(JJ) {
        let ZJ = Object.assign(Object.create(aJ.prototype), this);
        if (JJ.props && (ZJ.nodeSet = this.nodeSet.extend(...JJ.props)), JJ.top) {
          let cJ = this.topRules[JJ.top];
          if (!cJ) throw new RangeError(`Invalid top rule name ${JJ.top}`);
          ZJ.top = cJ
        }
        return JJ.tokenizers && (ZJ.tokenizers = this.tokenizers.map((ZJ => {
          let cJ = JJ.tokenizers.find((JJ => JJ.from == ZJ));
          return cJ ? cJ.to : ZJ
        }))), JJ.specializers && (ZJ.specializers = this.specializers.slice(), ZJ.specializerSpecs = this.specializerSpecs.map(((cJ, eJ) => {
          let sJ = JJ.specializers.find((JJ => JJ.from == cJ.external));
          if (!sJ) return cJ;
          let nJ = Object.assign(Object.assign({}, cJ), {
            external: sJ.to
          });
          return ZJ.specializers[eJ] = zJ(nJ), nJ
        }))), JJ.contextTracker && (ZJ.context = JJ.contextTracker), JJ.dialect && (ZJ.dialect = this.parseDialect(JJ.dialect)), null != JJ.strict && (ZJ.strict = JJ.strict), JJ.wrap && (ZJ.wrappers = ZJ.wrappers.concat(JJ.wrap)), null != JJ.bufferLength && (ZJ.bufferLength = JJ.bufferLength), ZJ
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(JJ) {
        return this.termNames ? this.termNames[JJ] : String(JJ <= this.maxNode && this.nodeSet.types[JJ].name || JJ)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(JJ) {
        let ZJ = this.dynamicPrecedences;
        return null == ZJ ? 0 : ZJ[JJ] || 0
      }
      parseDialect(JJ) {
        let ZJ = Object.keys(this.dialects),
          cJ = ZJ.map((() => !1));
        if (JJ)
          for (let sJ of JJ.split(" ")) {
            let JJ = ZJ.indexOf(sJ);
            JJ >= 0 && (cJ[JJ] = !0)
          }
        let eJ = null;
        for (let sJ = 0; sJ < ZJ.length; sJ++)
          if (!cJ[sJ])
            for (let JJ, cJ = this.dialects[ZJ[sJ]]; 65535 != (JJ = this.data[cJ++]);)(eJ || (eJ = new Uint8Array(this.maxTerm + 1)))[JJ] = 1;
        return new EJ(JJ, cJ, eJ)
      }
      static deserialize(JJ) {
        return new aJ(JJ)
      }
    }

    function vJ(JJ, ZJ) {
      return JJ[ZJ] | JJ[ZJ + 1] << 16
    }

    function zJ(JJ) {
      if (JJ.external) {
        let ZJ = JJ.extend ? 1 : 0;
        return (cJ, eJ) => JJ.external(cJ, eJ) << 1 | ZJ
      }
      return JJ.get
    }
    var QJ = cJ(53926);
    const VJ = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      GJ = new class {
        constructor(JJ) {
          this.start = JJ.start, this.shift = JJ.shift || HJ, this.reduce = JJ.reduce || HJ, this.reuse = JJ.reuse || HJ, this.hash = JJ.hash || (() => 0), this.strict = !1 !== JJ.strict
        }
      }({
        start: !1,
        shift: (JJ, ZJ) => 5 == ZJ || 6 == ZJ || 320 == ZJ ? JJ : 321 == ZJ,
        strict: !1
      }),
      kJ = new CJ(((JJ, ZJ) => {
        let {
          next: cJ
        } = JJ;
        (125 == cJ || -1 == cJ || ZJ.context) && JJ.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      dJ = new CJ(((JJ, ZJ) => {
        let cJ, {
          next: eJ
        } = JJ;
        VJ.indexOf(eJ) > -1 || (47 != eJ || 47 != (cJ = JJ.peek(1)) && 42 != cJ) && (125 == eJ || 59 == eJ || -1 == eJ || ZJ.context || JJ.acceptToken(316))
      }), {
        contextual: !0
      }),
      MJ = new CJ(((JJ, ZJ) => {
        91 != JJ.next || ZJ.context || JJ.acceptToken(317)
      }), {
        contextual: !0
      }),
      YJ = new CJ(((JJ, ZJ) => {
        let {
          next: cJ
        } = JJ;
        if (43 == cJ || 45 == cJ) {
          if (JJ.advance(), cJ == JJ.next) {
            JJ.advance();
            let cJ = !ZJ.context && ZJ.canShift(1);
            JJ.acceptToken(cJ ? 1 : 2)
          }
        } else 63 == cJ && 46 == JJ.peek(1) && (JJ.advance(), JJ.advance(), (JJ.next < 48 || JJ.next > 57) && JJ.acceptToken(3))
      }), {
        contextual: !0
      });

    function uJ(JJ, ZJ) {
      return JJ >= 65 && JJ <= 90 || JJ >= 97 && JJ <= 122 || 95 == JJ || JJ >= 192 || !ZJ && JJ >= 48 && JJ <= 57
    }
    const OJ = new CJ(((JJ, ZJ) => {
        if (60 != JJ.next || !ZJ.dialectEnabled(0)) return;
        if (JJ.advance(), 47 == JJ.next) return;
        let cJ = 0;
        for (; VJ.indexOf(JJ.next) > -1;) JJ.advance(), cJ++;
        if (uJ(JJ.next, !0)) {
          for (JJ.advance(), cJ++; uJ(JJ.next, !1);) JJ.advance(), cJ++;
          for (; VJ.indexOf(JJ.next) > -1;) JJ.advance(), cJ++;
          if (44 == JJ.next) return;
          for (let ZJ = 0;; ZJ++) {
            if (7 == ZJ) {
              if (!uJ(JJ.next, !0)) return;
              break
            }
            if (JJ.next != "extends".charCodeAt(ZJ)) break;
            JJ.advance(), cJ++
          }
        }
        JJ.acceptToken(4, -cJ)
      })),
      KJ = (0, QJ.e)({
        "get set async static": QJ.i.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": QJ.i.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": QJ.i.operatorKeyword,
        "let var const using function class extends": QJ.i.definitionKeyword,
        "import export from": QJ.i.moduleKeyword,
        "with debugger new": QJ.i.keyword,
        TemplateString: QJ.i.special(QJ.i.string),
        super: QJ.i.atom,
        BooleanLiteral: QJ.i.bool,
        this: QJ.i.self,
        null: QJ.i.null,
        Star: QJ.i.modifier,
        VariableName: QJ.i.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": QJ.i.function(QJ.i.variableName),
        VariableDefinition: QJ.i.definition(QJ.i.variableName),
        Label: QJ.i.labelName,
        PropertyName: QJ.i.propertyName,
        PrivatePropertyName: QJ.i.special(QJ.i.propertyName),
        "CallExpression/MemberExpression/PropertyName": QJ.i.function(QJ.i.propertyName),
        "FunctionDeclaration/VariableDefinition": QJ.i.function(QJ.i.definition(QJ.i.variableName)),
        "ClassDeclaration/VariableDefinition": QJ.i.definition(QJ.i.className),
        "NewExpression/VariableName": QJ.i.className,
        PropertyDefinition: QJ.i.definition(QJ.i.propertyName),
        PrivatePropertyDefinition: QJ.i.definition(QJ.i.special(QJ.i.propertyName)),
        UpdateOp: QJ.i.updateOperator,
        "LineComment Hashbang": QJ.i.lineComment,
        BlockComment: QJ.i.blockComment,
        Number: QJ.i.number,
        String: QJ.i.string,
        Escape: QJ.i.escape,
        ArithOp: QJ.i.arithmeticOperator,
        LogicOp: QJ.i.logicOperator,
        BitOp: QJ.i.bitwiseOperator,
        CompareOp: QJ.i.compareOperator,
        RegExp: QJ.i.regexp,
        Equals: QJ.i.definitionOperator,
        Arrow: QJ.i.function(QJ.i.punctuation),
        ": Spread": QJ.i.punctuation,
        "( )": QJ.i.paren,
        "[ ]": QJ.i.squareBracket,
        "{ }": QJ.i.brace,
        "InterpolationStart InterpolationEnd": QJ.i.special(QJ.i.brace),
        ".": QJ.i.derefOperator,
        ", ;": QJ.i.separator,
        "@": QJ.i.meta,
        TypeName: QJ.i.typeName,
        TypeDefinition: QJ.i.definition(QJ.i.typeName),
        "type enum interface implements namespace module declare": QJ.i.definitionKeyword,
        "abstract global Privacy readonly override": QJ.i.modifier,
        "is keyof unique infer asserts": QJ.i.operatorKeyword,
        JSXAttributeValue: QJ.i.attributeValue,
        JSXText: QJ.i.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": QJ.i.angleBracket,
        "JSXIdentifier JSXNameSpacedName": QJ.i.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": QJ.i.attributeName,
        "JSXBuiltin/JSXIdentifier": QJ.i.standard(QJ.i.tagName)
      }),
      lJ = {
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
      NJ = {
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
      yJ = {
        __proto__: null,
        "<": 193
      },
      DJ = aJ.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: GJ,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [KJ],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [dJ, MJ, YJ, OJ, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, kJ, new RJ("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new RJ("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: JJ => lJ[JJ] || -1
        }, {
          term: 343,
          get: JJ => NJ[JJ] || -1
        }, {
          term: 95,
          get: JJ => yJ[JJ] || -1
        }],
        tokenPrec: 15201
      });
    var BJ = cJ(53914),
      rJ = cJ(53892),
      mJ = cJ(53896),
      fJ = cJ(53887);
    const XJ = [(0, fJ.r)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, fJ.r)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, fJ.r)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, fJ.r)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, fJ.r)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, fJ.r)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, fJ.r)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, fJ.r)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, fJ.r)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, fJ.r)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, fJ.r)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      UJ = XJ.concat([(0, fJ.r)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, fJ.r)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, fJ.r)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      TJ = new eJ.p,
      oJ = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function JZ(JJ) {
      return (ZJ, cJ) => {
        let eJ = ZJ.node.getChild("VariableDefinition");
        return eJ && cJ(eJ, JJ), !0
      }
    }
    const ZZ = ["FunctionDeclaration"],
      cZ = {
        FunctionDeclaration: JZ("function"),
        ClassDeclaration: JZ("class"),
        ClassExpression: () => !0,
        EnumDeclaration: JZ("constant"),
        TypeAliasDeclaration: JZ("type"),
        NamespaceDeclaration: JZ("namespace"),
        VariableDefinition(JJ, ZJ) {
          JJ.matchContext(ZZ) || ZJ(JJ, "variable")
        },
        TypeDefinition(JJ, ZJ) {
          ZJ(JJ, "type")
        },
        __proto__: null
      };

    function eZ(JJ, ZJ) {
      let cJ = TJ.get(ZJ);
      if (cJ) return cJ;
      let sJ = [],
        nJ = !0;

      function WJ(ZJ, cJ) {
        let eJ = JJ.sliceString(ZJ.from, ZJ.to);
        sJ.push({
          label: eJ,
          type: cJ
        })
      }
      return ZJ.cursor(eJ.i.IncludeAnonymous).iterate((ZJ => {
        if (nJ) nJ = !1;
        else if (ZJ.name) {
          let JJ = cZ[ZJ.name];
          if (JJ && JJ(ZJ, WJ) || oJ.has(ZJ.name)) return !1
        } else if (ZJ.to - ZJ.from > 8192) {
          for (let cJ of eZ(JJ, ZJ.node)) sJ.push(cJ);
          return !1
        }
      })), TJ.set(ZJ, sJ), sJ
    }
    const sZ = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      nZ = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function WZ(JJ) {
      let ZJ = (0, BJ.qb)(JJ.state).resolveInner(JJ.pos, -1);
      if (nZ.indexOf(ZJ.name) > -1) return null;
      let cJ = "VariableName" == ZJ.name || ZJ.to - ZJ.from < 20 && sZ.test(JJ.state.sliceDoc(ZJ.from, ZJ.to));
      if (!cJ && !JJ.explicit) return null;
      let eJ = [];
      for (let sJ = ZJ; sJ; sJ = sJ.parent) oJ.has(sJ.name) && (eJ = eJ.concat(eZ(JJ.state.doc, sJ)));
      return {
        options: eJ,
        from: cJ ? ZJ.from : JJ.pos,
        validFor: sZ
      }
    }
    const PZ = BJ.g.define({
        name: "javascript",
        parser: DJ.configure({
          props: [BJ.Y.add({
            IfStatement: (0, BJ.p)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, BJ.p)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: BJ.A,
            SwitchBody: JJ => {
              let ZJ = JJ.textAfter,
                cJ = /^\s*\}/.test(ZJ),
                eJ = /^\s*(case|default)\b/.test(ZJ);
              return JJ.baseIndent + (cJ ? 0 : eJ ? 1 : 2) * JJ.unit
            },
            Block: (0, BJ.x)({
              closing: "}"
            }),
            ArrowFunction: JJ => JJ.baseIndent + JJ.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, BJ.p)({
              except: /^\s*{/
            }),
            JSXElement(JJ) {
              let ZJ = /^\s*<\//.test(JJ.textAfter);
              return JJ.lineIndent(JJ.node.from) + (ZJ ? 0 : JJ.unit)
            },
            JSXEscape(JJ) {
              let ZJ = /\s*\}/.test(JJ.textAfter);
              return JJ.lineIndent(JJ.node.from) + (ZJ ? 0 : JJ.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": JJ => JJ.column(JJ.node.from) + JJ.unit
          }), BJ.K.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": BJ.H,
            BlockComment: JJ => ({
              from: JJ.from + 2,
              to: JJ.to - 2
            }),
            JSXElement(JJ) {
              let ZJ = JJ.firstChild;
              if (!ZJ || "JSXSelfClosingTag" == ZJ.name) return null;
              let cJ = JJ.lastChild;
              return {
                from: ZJ.to,
                to: cJ.type.isError ? JJ.to : cJ.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(JJ) {
              var ZJ;
              let cJ = null === (ZJ = JJ.firstChild) || void 0 === ZJ ? void 0 : ZJ.nextSibling,
                eJ = JJ.lastChild;
              return !cJ || cJ.type.isError ? null : {
                from: cJ.to,
                to: eJ.type.isError ? JJ.to : eJ.from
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
      xZ = {
        test: JJ => /^JSX/.test(JJ.name),
        facet: (0, BJ.u)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      FZ = PZ.configure({
        dialect: "ts"
      }, "typescript"),
      iZ = PZ.configure({
        dialect: "jsx",
        props: [BJ.hb.add((JJ => JJ.isTop ? [xZ] : void 0))]
      }),
      hZ = PZ.configure({
        dialect: "jsx ts",
        props: [BJ.hb.add((JJ => JJ.isTop ? [xZ] : void 0))]
      }, "typescript");
    let SZ = JJ => ({
      label: JJ,
      type: "keyword"
    });
    const RZ = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(SZ),
      CZ = RZ.concat(["declare", "implements", "private", "protected", "public"].map(SZ));

    function tZ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        ZJ = JJ.jsx ? JJ.typescript ? hZ : iZ : JJ.typescript ? FZ : PZ,
        cJ = JJ.typescript ? UJ.concat(CZ) : XJ.concat(RZ);
      return new BJ.i(ZJ, [PZ.data.of({
        autocomplete: (0, fJ.n)(nZ, (0, fJ.i)(cJ))
      }), PZ.data.of({
        autocomplete: WZ
      }), JJ.jsx ? qZ : []])
    }

    function gZ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JJ.length;
      for (let eJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.firstChild; eJ; eJ = eJ.nextSibling)
        if ("JSXIdentifier" == eJ.name || "JSXBuiltin" == eJ.name || "JSXNamespacedName" == eJ.name || "JSXMemberExpression" == eJ.name) return JJ.sliceString(eJ.from, Math.min(eJ.to, cJ));
      return ""
    }
    const pZ = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      qZ = mJ.h.inputHandler.of(((JJ, ZJ, cJ, eJ, sJ) => {
        if ((pZ ? JJ.composing : JJ.compositionStarted) || JJ.state.readOnly || ZJ != cJ || ">" != eJ && "/" != eJ || !PZ.isActiveAt(JJ.state, ZJ, -1)) return !1;
        let nJ = sJ(),
          {
            state: WJ
          } = nJ,
          PJ = WJ.changeByRange((JJ => {
            var ZJ;
            let cJ, {
                head: sJ
              } = JJ,
              nJ = (0, BJ.qb)(WJ).resolveInner(sJ - 1, -1);
            if ("JSXStartTag" == nJ.name && (nJ = nJ.parent), WJ.doc.sliceString(sJ - 1, sJ) != eJ || "JSXAttributeValue" == nJ.name && nJ.to > sJ);
            else {
              if (">" == eJ && "JSXFragmentTag" == nJ.name) return {
                range: JJ,
                changes: {
                  from: sJ,
                  insert: "</>"
                }
              };
              if ("/" == eJ && "JSXStartCloseTag" == nJ.name) {
                let JJ = nJ.parent,
                  eJ = JJ.parent;
                if (eJ && JJ.from == sJ - 2 && ((cJ = gZ(WJ.doc, eJ.firstChild, sJ)) || "JSXFragmentTag" == (null === (ZJ = eJ.firstChild) || void 0 === ZJ ? void 0 : ZJ.name))) {
                  let JJ = `${cJ}>`;
                  return {
                    range: rJ.i.cursor(sJ + JJ.length, -1),
                    changes: {
                      from: sJ,
                      insert: JJ
                    }
                  }
                }
              } else if (">" == eJ) {
                let ZJ = function(JJ) {
                  for (;;) {
                    if ("JSXOpenTag" == JJ.name || "JSXSelfClosingTag" == JJ.name || "JSXFragmentTag" == JJ.name) return JJ;
                    if ("JSXEscape" == JJ.name || !JJ.parent) return null;
                    JJ = JJ.parent
                  }
                }(nJ);
                if (ZJ && "JSXOpenTag" == ZJ.name && !/^\/?>|^<\//.test(WJ.doc.sliceString(sJ, sJ + 2)) && (cJ = gZ(WJ.doc, ZJ, sJ))) return {
                  range: JJ,
                  changes: {
                    from: sJ,
                    insert: `</${cJ}>`
                  }
                }
              }
            }
            return {
              range: JJ
            }
          }));
        return !PJ.changes.empty && (JJ.dispatch([nJ, WJ.update(PJ, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  53914: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      $: () => rJ,
      A: () => yJ,
      E: () => qZ,
      H: () => XJ,
      I: () => FZ,
      K: () => fJ,
      N: () => pJ,
      R: () => QJ,
      V: () => GJ,
      Y: () => dJ,
      b: () => IZ,
      bb: () => VJ,
      c: () => kJ,
      eb: () => zJ,
      fb: () => NZ,
      g: () => CJ,
      hb: () => hJ,
      i: () => aJ,
      lb: () => bZ,
      m: () => uZ,
      mb: () => gJ,
      p: () => DJ,
      qb: () => tJ,
      t: () => aZ,
      u: () => iJ,
      x: () => lJ
    });
    var eJ, sJ = cJ(53921),
      nJ = cJ(53892),
      WJ = cJ(53896),
      PJ = cJ(53926),
      xJ = cJ(53900);
    const FJ = new sJ.j;

    function iJ(JJ) {
      return nJ.l.define({
        combine: JJ ? ZJ => ZJ.concat(JJ) : void 0
      })
    }
    const hJ = new sJ.j;
    class SJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = JJ, this.name = eJ, nJ.j.prototype.hasOwnProperty("tree") || Object.defineProperty(nJ.j.prototype, "tree", {
          get() {
            return tJ(this)
          }
        }), this.parser = ZJ, this.extension = [HJ.of(this), nJ.j.languageData.of(((JJ, ZJ, cJ) => {
          let eJ = RJ(JJ, ZJ, cJ),
            sJ = eJ.type.prop(FJ);
          if (!sJ) return [];
          let nJ = JJ.facet(sJ),
            WJ = eJ.type.prop(hJ);
          if (WJ) {
            let sJ = eJ.resolve(ZJ - eJ.from, cJ);
            for (let ZJ of WJ)
              if (ZJ.test(sJ, JJ)) {
                let cJ = JJ.facet(ZJ.facet);
                return "replace" == ZJ.type ? cJ : cJ.concat(nJ)
              }
          }
          return nJ
        }))].concat(cJ)
      }
      isActiveAt(JJ, ZJ) {
        return RJ(JJ, ZJ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(FJ) == this.data
      }
      findRegions(JJ) {
        let ZJ = JJ.facet(HJ);
        if ((null === ZJ || void 0 === ZJ ? void 0 : ZJ.data) == this.data) return [{
          from: 0,
          to: JJ.doc.length
        }];
        if (!ZJ || !ZJ.allowsNesting) return [];
        let cJ = [],
          eJ = (JJ, ZJ) => {
            if (JJ.prop(FJ) == this.data) return void cJ.push({
              from: ZJ,
              to: ZJ + JJ.length
            });
            let nJ = JJ.prop(sJ.j.mounted);
            if (nJ) {
              if (nJ.tree.prop(FJ) == this.data) {
                if (nJ.overlay)
                  for (let JJ of nJ.overlay) cJ.push({
                    from: JJ.from + ZJ,
                    to: JJ.to + ZJ
                  });
                else cJ.push({
                  from: ZJ,
                  to: ZJ + JJ.length
                });
                return
              }
              if (nJ.overlay) {
                let JJ = cJ.length;
                if (eJ(nJ.tree, nJ.overlay[0].from + ZJ), cJ.length > JJ) return
              }
            }
            for (let cJ = 0; cJ < JJ.children.length; cJ++) {
              let nJ = JJ.children[cJ];
              nJ instanceof sJ.w && eJ(nJ, JJ.positions[cJ] + ZJ)
            }
          };
        return eJ(tJ(JJ), 0), cJ
      }
      get allowsNesting() {
        return !0
      }
    }

    function RJ(JJ, ZJ, cJ) {
      let eJ = JJ.facet(HJ),
        nJ = tJ(JJ).topNode;
      if (!eJ || eJ.allowsNesting)
        for (let WJ = nJ; WJ; WJ = WJ.enter(ZJ, cJ, sJ.i.ExcludeBuffers | sJ.i.EnterBracketed)) WJ.type.isTop && (nJ = WJ);
      return nJ
    }
    SJ.setState = nJ.C.define();
    class CJ extends SJ {
      constructor(JJ, ZJ, cJ) {
        super(JJ, ZJ, [], cJ), this.parser = ZJ
      }
      static define(JJ) {
        let ZJ = iJ(JJ.languageData);
        return new CJ(ZJ, JJ.parser.configure({
          props: [FJ.add((JJ => JJ.isTop ? ZJ : void 0))]
        }), JJ.name)
      }
      configure(JJ, ZJ) {
        return new CJ(this.data, this.parser.configure(JJ), ZJ || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function tJ(JJ) {
      let ZJ = JJ.field(SJ.state, !1);
      return ZJ ? ZJ.tree : sJ.w.empty
    }

    function gJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ.doc.length;
      var cJ;
      return (null === (cJ = JJ.field(SJ.state, !1)) || void 0 === cJ ? void 0 : cJ.context.isDone(ZJ)) || !1
    }

    function pJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ.viewport.to,
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        eJ = function(JJ, ZJ) {
          let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var eJ;
          let sJ = null === (eJ = JJ.field(SJ.state, !1)) || void 0 === eJ ? void 0 : eJ.context;
          if (!sJ) return null;
          let nJ = sJ.viewport;
          sJ.updateViewport({
            from: 0,
            to: ZJ
          });
          let WJ = sJ.isDone(ZJ) || sJ.work(cJ, ZJ) ? sJ.tree : null;
          return sJ.updateViewport(nJ), WJ
        }(JJ.state, ZJ, cJ);
      return eJ != tJ(JJ.state) && JJ.dispatch({}), !!eJ
    }
    class qJ {
      constructor(JJ) {
        this.doc = JJ, this.cursorPos = 0, this.string = "", this.cursor = JJ.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(JJ) {
        return this.string = this.cursor.next(JJ - this.cursorPos).value, this.cursorPos = JJ + this.string.length, this.cursorPos - this.string.length
      }
      chunk(JJ) {
        return this.syncTo(JJ), this.string
      }
      get lineChunks() {
        return !0
      }
      read(JJ, ZJ) {
        let cJ = this.cursorPos - this.string.length;
        return JJ < cJ || ZJ >= this.cursorPos ? this.doc.sliceString(JJ, ZJ) : this.string.slice(JJ - cJ, ZJ - cJ)
      }
    }
    let jJ = null;
    class IJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          eJ = arguments.length > 3 ? arguments[3] : void 0,
          sJ = arguments.length > 4 ? arguments[4] : void 0,
          nJ = arguments.length > 5 ? arguments[5] : void 0,
          WJ = arguments.length > 6 ? arguments[6] : void 0,
          PJ = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = JJ, this.state = ZJ, this.fragments = cJ, this.tree = eJ, this.treeLen = sJ, this.viewport = nJ, this.skipped = WJ, this.scheduleOn = PJ, this.parse = null, this.tempSkipped = []
      }
      static create(JJ, ZJ, cJ) {
        return new IJ(JJ, ZJ, [], sJ.w.empty, 0, cJ, [], null)
      }
      startParse() {
        return this.parser.startParse(new qJ(this.state.doc), this.fragments)
      }
      work(JJ, ZJ) {
        return null != ZJ && ZJ >= this.state.doc.length && (ZJ = void 0), this.tree != sJ.w.empty && this.isDone(null !== ZJ && void 0 !== ZJ ? ZJ : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var cJ;
          if ("number" == typeof JJ) {
            let ZJ = Date.now() + JJ;
            JJ = () => Date.now() > ZJ
          }
          for (this.parse || (this.parse = this.startParse()), null != ZJ && (null == this.parse.stoppedAt || this.parse.stoppedAt > ZJ) && ZJ < this.state.doc.length && this.parse.stopAt(ZJ);;) {
            let eJ = this.parse.advance();
            if (eJ) {
              if (this.fragments = this.withoutTempSkipped(sJ.t.addTree(eJ, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (cJ = this.parse.stoppedAt) && void 0 !== cJ ? cJ : this.state.doc.length, this.tree = eJ, this.parse = null, !(this.treeLen < (null !== ZJ && void 0 !== ZJ ? ZJ : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (JJ()) return !1
          }
        }))
      }
      takeTree() {
        let JJ, ZJ;
        this.parse && (JJ = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > JJ) && this.parse.stopAt(JJ), this.withContext((() => {
          for (; !(ZJ = this.parse.advance()););
        })), this.treeLen = JJ, this.tree = ZJ, this.fragments = this.withoutTempSkipped(sJ.t.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(JJ) {
        let ZJ = jJ;
        jJ = this;
        try {
          return JJ()
        } finally {
          jJ = ZJ
        }
      }
      withoutTempSkipped(JJ) {
        for (let ZJ; ZJ = this.tempSkipped.pop();) JJ = wJ(JJ, ZJ.from, ZJ.to);
        return JJ
      }
      changes(JJ, ZJ) {
        let {
          fragments: cJ,
          tree: eJ,
          treeLen: nJ,
          viewport: WJ,
          skipped: PJ
        } = this;
        if (this.takeTree(), !JJ.empty) {
          let ZJ = [];
          if (JJ.iterChangedRanges(((JJ, cJ, eJ, sJ) => ZJ.push({
              fromA: JJ,
              toA: cJ,
              fromB: eJ,
              toB: sJ
            }))), cJ = sJ.t.applyChanges(cJ, ZJ), eJ = sJ.w.empty, nJ = 0, WJ = {
              from: JJ.mapPos(WJ.from, -1),
              to: JJ.mapPos(WJ.to, 1)
            }, this.skipped.length) {
            PJ = [];
            for (let ZJ of this.skipped) {
              let cJ = JJ.mapPos(ZJ.from, 1),
                eJ = JJ.mapPos(ZJ.to, -1);
              cJ < eJ && PJ.push({
                from: cJ,
                to: eJ
              })
            }
          }
        }
        return new IJ(this.parser, ZJ, cJ, eJ, nJ, WJ, PJ, this.scheduleOn)
      }
      updateViewport(JJ) {
        if (this.viewport.from == JJ.from && this.viewport.to == JJ.to) return !1;
        this.viewport = JJ;
        let ZJ = this.skipped.length;
        for (let cJ = 0; cJ < this.skipped.length; cJ++) {
          let {
            from: ZJ,
            to: eJ
          } = this.skipped[cJ];
          ZJ < JJ.to && eJ > JJ.from && (this.fragments = wJ(this.fragments, ZJ, eJ), this.skipped.splice(cJ--, 1))
        }
        return !(this.skipped.length >= ZJ) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(JJ, ZJ) {
        this.skipped.push({
          from: JJ,
          to: ZJ
        })
      }
      static getSkippingParser(JJ) {
        return new class extends sJ.q {
          createParse(ZJ, cJ, eJ) {
            let nJ = eJ[0].from,
              WJ = eJ[eJ.length - 1].to;
            return {
              parsedPos: nJ,
              advance() {
                let ZJ = jJ;
                if (ZJ) {
                  for (let JJ of eJ) ZJ.tempSkipped.push(JJ);
                  JJ && (ZJ.scheduleOn = ZJ.scheduleOn ? Promise.all([ZJ.scheduleOn, JJ]) : JJ)
                }
                return this.parsedPos = WJ, new sJ.w(sJ.o.none, [], [], WJ - nJ)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(JJ) {
        JJ = Math.min(JJ, this.state.doc.length);
        let ZJ = this.fragments;
        return this.treeLen >= JJ && ZJ.length && 0 == ZJ[0].from && ZJ[0].to >= JJ
      }
      static get() {
        return jJ
      }
    }

    function wJ(JJ, ZJ, cJ) {
      return sJ.t.applyChanges(JJ, [{
        fromA: ZJ,
        toA: cJ,
        fromB: ZJ,
        toB: cJ
      }])
    }
    class LJ {
      constructor(JJ) {
        this.context = JJ, this.tree = JJ.tree
      }
      apply(JJ) {
        if (!JJ.docChanged && this.tree == this.context.tree) return this;
        let ZJ = this.context.changes(JJ.changes, JJ.state),
          cJ = this.context.treeLen == JJ.startState.doc.length ? void 0 : Math.max(JJ.changes.mapPos(this.context.treeLen), ZJ.viewport.to);
        return ZJ.work(20, cJ) || ZJ.takeTree(), new LJ(ZJ)
      }
      static init(JJ) {
        let ZJ = Math.min(3e3, JJ.doc.length),
          cJ = IJ.create(JJ.facet(HJ).parser, JJ, {
            from: 0,
            to: ZJ
          });
        return cJ.work(20, ZJ) || cJ.takeTree(), new LJ(cJ)
      }
    }
    SJ.state = nJ.E.define({
      create: LJ.init,
      update(JJ, ZJ) {
        for (let cJ of ZJ.effects)
          if (cJ.is(SJ.setState)) return cJ.value;
        return ZJ.startState.facet(HJ) != ZJ.state.facet(HJ) ? LJ.init(ZJ.state) : JJ.apply(ZJ)
      }
    });
    let AJ = JJ => {
      let ZJ = setTimeout((() => JJ()), 500);
      return () => clearTimeout(ZJ)
    };
    "undefined" != typeof requestIdleCallback && (AJ = JJ => {
      let ZJ = -1,
        cJ = setTimeout((() => {
          ZJ = requestIdleCallback(JJ, {
            timeout: 400
          })
        }), 100);
      return () => ZJ < 0 ? clearTimeout(cJ) : cancelIdleCallback(ZJ)
    });
    const bJ = "undefined" != typeof navigator && (null === (eJ = navigator.scheduling) || void 0 === eJ ? void 0 : eJ.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      EJ = WJ.k.fromClass(class {
        constructor(JJ) {
          this.view = JJ, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(JJ) {
          let ZJ = this.view.state.field(SJ.state).context;
          (ZJ.updateViewport(JJ.view.viewport) || this.view.viewport.to > ZJ.treeLen) && this.scheduleWork(), (JJ.docChanged || JJ.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(ZJ)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: JJ
          } = this.view, ZJ = JJ.field(SJ.state);
          ZJ.tree == ZJ.context.tree && ZJ.context.isDone(JJ.doc.length) || (this.working = AJ(this.work))
        }
        work(JJ) {
          this.working = null;
          let ZJ = Date.now();
          if (this.chunkEnd < ZJ && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = ZJ + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: cJ,
            viewport: {
              to: eJ
            }
          } = this.view, sJ = cJ.field(SJ.state);
          if (sJ.tree == sJ.context.tree && sJ.context.isDone(eJ + 1e5)) return;
          let nJ = Date.now() + Math.min(this.chunkBudget, 100, JJ && !bJ ? Math.max(25, JJ.timeRemaining() - 5) : 1e9),
            WJ = sJ.context.treeLen < eJ && cJ.doc.length > eJ + 1e3,
            PJ = sJ.context.work((() => bJ && bJ() || Date.now() > nJ), eJ + (WJ ? 0 : 1e5));
          this.chunkBudget -= Date.now() - ZJ, (PJ || this.chunkBudget <= 0) && (sJ.context.takeTree(), this.view.dispatch({
            effects: SJ.setState.of(new LJ(sJ.context))
          })), this.chunkBudget > 0 && (!PJ || WJ) && this.scheduleWork(), this.checkAsyncSchedule(sJ.context)
        }
        checkAsyncSchedule(JJ) {
          JJ.scheduleOn && (this.workScheduled++, JJ.scheduleOn.then((() => this.scheduleWork())).catch((JJ => (0, WJ.bb)(this.view.state, JJ))).then((() => this.workScheduled--)), JJ.scheduleOn = null)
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
      HJ = nJ.l.define({
        combine: JJ => JJ.length ? JJ[0] : null,
        enables: JJ => [SJ.state, EJ, WJ.h.contentAttributes.compute([JJ], (ZJ => {
          let cJ = ZJ.facet(JJ);
          return cJ && cJ.name ? {
            "data-language": cJ.name
          } : {}
        }))]
      });
    class aJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = JJ, this.support = ZJ, this.extension = [JJ, ZJ]
      }
    }
    const vJ = nJ.l.define(),
      zJ = nJ.l.define({
        combine: JJ => {
          if (!JJ.length) return "  ";
          let ZJ = JJ[0];
          if (!ZJ || /\S/.test(ZJ) || Array.from(ZJ).some((JJ => JJ != ZJ[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(JJ[0]));
          return ZJ
        }
      });

    function QJ(JJ) {
      let ZJ = JJ.facet(zJ);
      return 9 == ZJ.charCodeAt(0) ? JJ.tabSize * ZJ.length : ZJ.length
    }

    function VJ(JJ, ZJ) {
      let cJ = "",
        eJ = JJ.tabSize,
        sJ = JJ.facet(zJ)[0];
      if ("\t" == sJ) {
        for (; ZJ >= eJ;) cJ += "\t", ZJ -= eJ;
        sJ = " "
      }
      for (let nJ = 0; nJ < ZJ; nJ++) cJ += sJ;
      return cJ
    }

    function GJ(JJ, ZJ) {
      JJ instanceof nJ.j && (JJ = new kJ(JJ));
      for (let eJ of JJ.state.facet(vJ)) {
        let cJ = eJ(JJ, ZJ);
        if (void 0 !== cJ) return cJ
      }
      let cJ = tJ(JJ.state);
      return cJ.length >= ZJ ? function(JJ, ZJ, cJ) {
        let eJ = ZJ.resolveStack(cJ),
          sJ = ZJ.resolveInner(cJ, -1).resolve(cJ, 0).enterUnfinishedNodesBefore(cJ);
        if (sJ != eJ.node) {
          let JJ = [];
          for (let ZJ = sJ; ZJ && !(ZJ.from < eJ.node.from || ZJ.to > eJ.node.to || ZJ.from == eJ.node.from && ZJ.type == eJ.node.type); ZJ = ZJ.parent) JJ.push(ZJ);
          for (let ZJ = JJ.length - 1; ZJ >= 0; ZJ--) eJ = {
            node: JJ[ZJ],
            next: eJ
          }
        }
        return MJ(eJ, JJ, cJ)
      }(JJ, cJ, ZJ) : null
    }
    class kJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = JJ, this.options = ZJ, this.unit = QJ(JJ)
      }
      lineAt(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          cJ = this.state.doc.lineAt(JJ),
          {
            simulateBreak: eJ,
            simulateDoubleBreak: sJ
          } = this.options;
        return null != eJ && eJ >= cJ.from && eJ <= cJ.to ? sJ && eJ == JJ ? {
          text: "",
          from: JJ
        } : (ZJ < 0 ? eJ < JJ : eJ <= JJ) ? {
          text: cJ.text.slice(eJ - cJ.from),
          from: eJ
        } : {
          text: cJ.text.slice(0, eJ - cJ.from),
          from: cJ.from
        } : cJ
      }
      textAfterPos(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && JJ == this.options.simulateBreak) return "";
        let {
          text: cJ,
          from: eJ
        } = this.lineAt(JJ, ZJ);
        return cJ.slice(JJ - eJ, Math.min(cJ.length, JJ + 100 - eJ))
      }
      column(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: cJ,
            from: eJ
          } = this.lineAt(JJ, ZJ),
          sJ = this.countColumn(cJ, JJ - eJ),
          nJ = this.options.overrideIndentation ? this.options.overrideIndentation(eJ) : -1;
        return nJ > -1 && (sJ += nJ - this.countColumn(cJ, cJ.search(/\S|$/))), sJ
      }
      countColumn(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ.length;
        return (0, nJ.V)(JJ, this.state.tabSize, ZJ)
      }
      lineIndent(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: cJ,
            from: eJ
          } = this.lineAt(JJ, ZJ),
          sJ = this.options.overrideIndentation;
        if (sJ) {
          let JJ = sJ(eJ);
          if (JJ > -1) return JJ
        }
        return this.countColumn(cJ, cJ.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const dJ = new sJ.j;

    function MJ(JJ, ZJ, cJ) {
      for (let eJ = JJ; eJ; eJ = eJ.next) {
        let JJ = YJ(eJ.node);
        if (JJ) return JJ(OJ.create(ZJ, cJ, eJ))
      }
      return 0
    }

    function YJ(JJ) {
      let ZJ = JJ.type.prop(dJ);
      if (ZJ) return ZJ;
      let cJ, eJ = JJ.firstChild;
      if (eJ && (cJ = eJ.type.prop(sJ.j.closedBy))) {
        let ZJ = JJ.lastChild,
          eJ = ZJ && cJ.indexOf(ZJ.name) > -1;
        return JJ => NJ(JJ, !0, 1, void 0, eJ && ! function(JJ) {
          return JJ.pos == JJ.options.simulateBreak && JJ.options.simulateDoubleBreak
        }(JJ) ? ZJ.from : void 0)
      }
      return null == JJ.parent ? uJ : null
    }

    function uJ() {
      return 0
    }
    class OJ extends kJ {
      constructor(JJ, ZJ, cJ) {
        super(JJ.state, JJ.options), this.base = JJ, this.pos = ZJ, this.context = cJ
      }
      get node() {
        return this.context.node
      }
      static create(JJ, ZJ, cJ) {
        return new OJ(JJ, ZJ, cJ)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(JJ) {
        let ZJ = this.state.doc.lineAt(JJ.from);
        for (;;) {
          let cJ = JJ.resolve(ZJ.from);
          for (; cJ.parent && cJ.parent.from == cJ.from;) cJ = cJ.parent;
          if (KJ(cJ, JJ)) break;
          ZJ = this.state.doc.lineAt(cJ.from)
        }
        return this.lineIndent(ZJ.from)
      }
      continue () {
        return MJ(this.context.next, this.base, this.pos)
      }
    }

    function KJ(JJ, ZJ) {
      for (let cJ = ZJ; cJ; cJ = cJ.parent)
        if (JJ == cJ) return !0;
      return !1
    }

    function lJ(JJ) {
      let {
        closing: ZJ,
        align: cJ = !0,
        units: eJ = 1
      } = JJ;
      return JJ => NJ(JJ, cJ, eJ, ZJ)
    }

    function NJ(JJ, ZJ, cJ, eJ, sJ) {
      let nJ = JJ.textAfter,
        WJ = nJ.match(/^\s*/)[0].length,
        PJ = eJ && nJ.slice(WJ, WJ + eJ.length) == eJ || sJ == JJ.pos + WJ,
        xJ = ZJ ? function(JJ) {
          let ZJ = JJ.node,
            cJ = ZJ.childAfter(ZJ.from),
            eJ = ZJ.lastChild;
          if (!cJ) return null;
          let sJ = JJ.options.simulateBreak,
            nJ = JJ.state.doc.lineAt(cJ.from),
            WJ = null == sJ || sJ <= nJ.from ? nJ.to : Math.min(nJ.to, sJ);
          for (let PJ = cJ.to;;) {
            let JJ = ZJ.childAfter(PJ);
            if (!JJ || JJ == eJ) return null;
            if (!JJ.type.isSkipped) {
              if (JJ.from >= WJ) return null;
              let ZJ = /^ */.exec(nJ.text.slice(cJ.to - nJ.from))[0].length;
              return {
                from: cJ.from,
                to: cJ.to + ZJ
              }
            }
            PJ = JJ.to
          }
        }(JJ) : null;
      return xJ ? PJ ? JJ.column(xJ.from) : JJ.column(xJ.to) : JJ.baseIndent + (PJ ? 0 : JJ.unit * cJ)
    }
    const yJ = JJ => JJ.baseIndent;

    function DJ() {
      let {
        except: JJ,
        units: ZJ = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return cJ => {
        let eJ = JJ && JJ.test(cJ.textAfter);
        return cJ.baseIndent + (eJ ? 0 : ZJ * cJ.unit)
      }
    }
    const BJ = 200;

    function rJ() {
      return nJ.j.transactionFilter.of((JJ => {
        if (!JJ.docChanged || !JJ.isUserEvent("input.type") && !JJ.isUserEvent("input.complete")) return JJ;
        let ZJ = JJ.startState.languageDataAt("indentOnInput", JJ.startState.selection.main.head);
        if (!ZJ.length) return JJ;
        let cJ = JJ.newDoc,
          {
            head: eJ
          } = JJ.newSelection.main,
          sJ = cJ.lineAt(eJ);
        if (eJ > sJ.from + BJ) return JJ;
        let nJ = cJ.sliceString(sJ.from, eJ);
        if (!ZJ.some((JJ => JJ.test(nJ)))) return JJ;
        let {
          state: WJ
        } = JJ, PJ = -1, xJ = [];
        for (let {
            head: FJ
          }
          of WJ.selection.Mg) {
          let JJ = WJ.doc.lineAt(FJ);
          if (JJ.from == PJ) continue;
          PJ = JJ.from;
          let ZJ = GJ(WJ, JJ.from);
          if (null == ZJ) continue;
          let cJ = /^\s*/.exec(JJ.text)[0],
            eJ = VJ(WJ, ZJ);
          cJ != eJ && xJ.push({
            from: JJ.from,
            to: JJ.from + cJ.length,
            insert: eJ
          })
        }
        return xJ.length ? [JJ, {
          changes: xJ,
          sequential: !0
        }] : JJ
      }))
    }
    const mJ = nJ.l.define(),
      fJ = new sJ.j;

    function XJ(JJ) {
      let ZJ = JJ.firstChild,
        cJ = JJ.lastChild;
      return ZJ && ZJ.to < cJ.from ? {
        from: ZJ.to,
        to: cJ.type.isError ? JJ.to : cJ.from
      } : null
    }

    function UJ(JJ) {
      let ZJ = JJ.lastChild;
      return ZJ && ZJ.to == JJ.to && ZJ.type.isError
    }

    function TJ(JJ, ZJ, cJ) {
      for (let eJ of JJ.facet(mJ)) {
        let sJ = eJ(JJ, ZJ, cJ);
        if (sJ) return sJ
      }
      return function(JJ, ZJ, cJ) {
        let eJ = tJ(JJ);
        if (eJ.length < cJ) return null;
        let sJ = null;
        for (let nJ = eJ.resolveStack(cJ, 1); nJ; nJ = nJ.next) {
          let WJ = nJ.node;
          if (WJ.to <= cJ || WJ.from > cJ) continue;
          if (sJ && WJ.from < ZJ) break;
          let PJ = WJ.type.prop(fJ);
          if (PJ && (WJ.to < eJ.length - 50 || eJ.length == JJ.doc.length || !UJ(WJ))) {
            let eJ = PJ(WJ, JJ);
            eJ && eJ.from <= cJ && eJ.from >= ZJ && eJ.to > cJ && (sJ = eJ)
          }
        }
        return sJ
      }(JJ, ZJ, cJ)
    }

    function oJ(JJ, ZJ) {
      let cJ = ZJ.mapPos(JJ.from, 1),
        eJ = ZJ.mapPos(JJ.to, -1);
      return cJ >= eJ ? void 0 : {
        from: cJ,
        to: eJ
      }
    }
    const JZ = nJ.C.define({
        map: oJ
      }),
      ZZ = nJ.C.define({
        map: oJ
      });

    function cZ(JJ) {
      let ZJ = [];
      for (let {
          head: cJ
        }
        of JJ.state.selection.Mg) ZJ.some((JJ => JJ.from <= cJ && JJ.to >= cJ)) || ZJ.push(JJ.lineBlockAt(cJ));
      return ZJ
    }
    const eZ = nJ.E.define({
      create: () => WJ.e.none,
      update(JJ, ZJ) {
        ZJ.isUserEvent("delete") && ZJ.changes.iterChangedRanges(((ZJ, cJ) => JJ = sZ(JJ, ZJ, cJ))), JJ = JJ.map(ZJ.changes);
        for (let cJ of ZJ.effects)
          if (cJ.is(JZ) && !WZ(JJ, cJ.value.from, cJ.value.to)) {
            let {
              preparePlaceholder: eJ
            } = ZJ.state.facet(hZ), sJ = eJ ? WJ.e.replace({
              widget: new tZ(eJ(ZJ.state, cJ.value))
            }) : CZ;
            JJ = JJ.update({
              add: [sJ.range(cJ.value.from, cJ.value.to)]
            })
          } else cJ.is(ZZ) && (JJ = JJ.update({
            filter: (JJ, ZJ) => cJ.value.from != JJ || cJ.value.to != ZJ,
            filterFrom: cJ.value.from,
            filterTo: cJ.value.to
          }));
        return ZJ.selection && (JJ = sZ(JJ, ZJ.selection.main.head)), JJ
      },
      provide: JJ => WJ.h.qe.from(JJ),
      toJSON(JJ, ZJ) {
        let cJ = [];
        return JJ.between(0, ZJ.doc.length, ((JJ, ZJ) => {
          cJ.push(JJ, ZJ)
        })), cJ
      },
      fromJSON(JJ) {
        if (!Array.isArray(JJ) || JJ.length % 2) throw new RangeError("Invalid JSON for fold state");
        let ZJ = [];
        for (let cJ = 0; cJ < JJ.length;) {
          let eJ = JJ[cJ++],
            sJ = JJ[cJ++];
          if ("number" != typeof eJ || "number" != typeof sJ) throw new RangeError("Invalid JSON for fold state");
          ZJ.push(CZ.range(eJ, sJ))
        }
        return WJ.e.set(ZJ, !0)
      }
    });

    function sZ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZJ,
        eJ = !1;
      return JJ.between(ZJ, cJ, ((JJ, sJ) => {
        JJ < cJ && sJ > ZJ && (eJ = !0)
      })), eJ ? JJ.update({
        filterFrom: ZJ,
        filterTo: cJ,
        filter: (JJ, eJ) => JJ >= cJ || eJ <= ZJ
      }) : JJ
    }

    function nZ(JJ, ZJ, cJ) {
      var eJ;
      let sJ = null;
      return null === (eJ = JJ.field(eZ, !1)) || void 0 === eJ || eJ.between(ZJ, cJ, ((JJ, ZJ) => {
        (!sJ || sJ.from > JJ) && (sJ = {
          from: JJ,
          to: ZJ
        })
      })), sJ
    }

    function WZ(JJ, ZJ, cJ) {
      let eJ = !1;
      return JJ.between(ZJ, ZJ, ((JJ, sJ) => {
        JJ == ZJ && sJ == cJ && (eJ = !0)
      })), eJ
    }

    function PZ(JJ, ZJ) {
      return JJ.field(eZ, !1) ? ZJ : ZJ.concat(nJ.C.appendConfig.of(SZ()))
    }

    function xZ(JJ, ZJ) {
      let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        eJ = JJ.state.doc.lineAt(ZJ.from).number,
        sJ = JJ.state.doc.lineAt(ZJ.to).number;
      return WJ.h.announce.of(`${JJ.state.phrase(cJ?"Folded lines":"Unfolded lines")} ${eJ} ${JJ.state.phrase("to")} ${sJ}.`)
    }
    const FZ = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: JJ => {
          for (let ZJ of cZ(JJ)) {
            let cJ = TJ(JJ.state, ZJ.from, ZJ.to);
            if (cJ) return JJ.dispatch({
              effects: PZ(JJ.state, [JZ.of(cJ), xZ(JJ, cJ)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: JJ => {
          if (!JJ.state.field(eZ, !1)) return !1;
          let ZJ = [];
          for (let cJ of cZ(JJ)) {
            let eJ = nZ(JJ.state, cJ.from, cJ.to);
            eJ && ZJ.push(ZZ.of(eJ), xZ(JJ, eJ, !1))
          }
          return ZJ.length && JJ.dispatch({
            effects: ZJ
          }), ZJ.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: JJ => {
          let {
            state: ZJ
          } = JJ, cJ = [];
          for (let eJ = 0; eJ < ZJ.doc.length;) {
            let sJ = JJ.lineBlockAt(eJ),
              nJ = TJ(ZJ, sJ.from, sJ.to);
            nJ && cJ.push(JZ.of(nJ)), eJ = (nJ ? JJ.lineBlockAt(nJ.to) : sJ).to + 1
          }
          return cJ.length && JJ.dispatch({
            effects: PZ(JJ.state, cJ)
          }), !!cJ.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: JJ => {
          let ZJ = JJ.state.field(eZ, !1);
          if (!ZJ || !ZJ.size) return !1;
          let cJ = [];
          return ZJ.between(0, JJ.state.doc.length, ((JJ, ZJ) => {
            cJ.push(ZZ.of({
              from: JJ,
              to: ZJ
            }))
          })), JJ.dispatch({
            effects: cJ
          }), !0
        }
      }],
      iZ = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      hZ = nJ.l.define({
        combine: JJ => (0, nJ.R)(JJ, iZ)
      });

    function SZ(JJ) {
      let ZJ = [eZ, jZ];
      return JJ && ZJ.push(hZ.of(JJ)), ZJ
    }

    function RZ(JJ, ZJ) {
      let {
        state: cJ
      } = JJ, eJ = cJ.facet(hZ), sJ = ZJ => {
        let cJ = JJ.lineBlockAt(JJ.posAtDOM(ZJ.target)),
          eJ = nZ(JJ.state, cJ.from, cJ.to);
        eJ && JJ.dispatch({
          effects: ZZ.of(eJ)
        }), ZJ.preventDefault()
      };
      if (eJ.placeholderDOM) return eJ.placeholderDOM(JJ, sJ, ZJ);
      let nJ = document.createElement("span");
      return nJ.textContent = eJ.placeholderText, nJ.setAttribute("aria-label", cJ.phrase("folded code")), nJ.title = cJ.phrase("unfold"), nJ.className = "cm-foldPlaceholder", nJ.onclick = sJ, nJ
    }
    const CZ = WJ.e.replace({
      widget: new class extends WJ.m {
        toDOM(JJ) {
          return RZ(JJ, null)
        }
      }
    });
    class tZ extends WJ.m {
      constructor(JJ) {
        super(), this.value = JJ
      }
      eq(JJ) {
        return this.value == JJ.value
      }
      toDOM(JJ) {
        return RZ(JJ, this.value)
      }
    }
    const gZ = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class pZ extends WJ.i {
      constructor(JJ, ZJ) {
        super(), this.config = JJ, this.open = ZJ
      }
      eq(JJ) {
        return this.config == JJ.config && this.open == JJ.open
      }
      toDOM(JJ) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let ZJ = document.createElement("span");
        return ZJ.textContent = this.open ? this.config.openText : this.config.closedText, ZJ.title = JJ.state.phrase(this.open ? "Fold line" : "Unfold line"), ZJ
      }
    }

    function qZ() {
      let JJ = {
          ...gZ,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        ZJ = new pZ(JJ, !0),
        cJ = new pZ(JJ, !1),
        eJ = WJ.k.fromClass(class {
          constructor(JJ) {
            this.from = JJ.viewport.from, this.markers = this.buildMarkers(JJ)
          }
          update(ZJ) {
            (ZJ.docChanged || ZJ.viewportChanged || ZJ.startState.facet(HJ) != ZJ.state.facet(HJ) || ZJ.startState.field(eZ, !1) != ZJ.state.field(eZ, !1) || tJ(ZJ.startState) != tJ(ZJ.state) || JJ.foldingChanged(ZJ)) && (this.markers = this.buildMarkers(ZJ.view))
          }
          buildMarkers(JJ) {
            let eJ = new nJ.u;
            for (let sJ of JJ.viewportLineBlocks) {
              let nJ = nZ(JJ.state, sJ.from, sJ.to) ? cJ : TJ(JJ.state, sJ.from, sJ.to) ? ZJ : null;
              nJ && eJ.add(sJ.from, sJ.from, nJ)
            }
            return eJ.finish()
          }
        }),
        {
          domEventHandlers: sJ
        } = JJ;
      return [eJ, (0, WJ.G)({
        class: "cm-foldGutter",
        markers(JJ) {
          var ZJ;
          return (null === (ZJ = JJ.plugin(eJ)) || void 0 === ZJ ? void 0 : ZJ.markers) || nJ.x.empty
        },
        initialSpacer: () => new pZ(JJ, !1),
        domEventHandlers: {
          ...sJ,
          click: (JJ, ZJ, cJ) => {
            if (sJ.click && sJ.click(JJ, ZJ, cJ)) return !0;
            let eJ = nZ(JJ.state, ZJ.from, ZJ.to);
            if (eJ) return JJ.dispatch({
              effects: ZZ.of(eJ)
            }), !0;
            let nJ = TJ(JJ.state, ZJ.from, ZJ.to);
            return !!nJ && (JJ.dispatch({
              effects: JZ.of(nJ)
            }), !0)
          }
        }
      }), SZ()]
    }
    const jZ = WJ.h.baseTheme({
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
    class IZ {
      constructor(JJ, ZJ) {
        let cJ;

        function eJ(JJ) {
          let ZJ = xJ.b.newName();
          return (cJ || (cJ = Object.create(null)))["." + ZJ] = JJ, ZJ
        }
        this.specs = JJ;
        const sJ = "string" == typeof ZJ.all ? ZJ.all : ZJ.all ? eJ(ZJ.all) : void 0,
          nJ = ZJ.scope;
        this.scope = nJ instanceof SJ ? JJ => JJ.prop(FJ) == nJ.data : nJ ? JJ => JJ == nJ : void 0, this.style = (0, PJ.f)(JJ.map((JJ => ({
          tag: JJ.tag,
          class: JJ.class || eJ(Object.assign({}, JJ, {
            tag: null
          }))
        }))), {
          all: sJ
        }).style, this.module = cJ ? new xJ.b(cJ) : null, this.themeType = ZJ.themeType
      }
      static define(JJ, ZJ) {
        return new IZ(JJ, ZJ || {})
      }
    }
    const wZ = nJ.l.define(),
      LZ = nJ.l.define({
        combine: JJ => JJ.length ? [JJ[0]] : null
      });

    function AZ(JJ) {
      let ZJ = JJ.facet(wZ);
      return ZJ.length ? ZJ : JJ.facet(LZ)
    }

    function bZ(JJ, ZJ) {
      let cJ, eJ = [HZ];
      return JJ instanceof IZ && (JJ.module && eJ.push(WJ.h.styleModule.of(JJ.module)), cJ = JJ.themeType), (null === ZJ || void 0 === ZJ ? void 0 : ZJ.fallback) ? eJ.push(LZ.of(JJ)) : cJ ? eJ.push(wZ.computeN([WJ.h.darkTheme], (ZJ => ZJ.facet(WJ.h.darkTheme) == ("dark" == cJ) ? [JJ] : []))) : eJ.push(wZ.of(JJ)), eJ
    }
    class EZ {
      constructor(JJ) {
        this.markCache = Object.create(null), this.tree = tJ(JJ.state), this.qe = this.buildDeco(JJ, AZ(JJ.state)), this.decoratedTo = JJ.viewport.to
      }
      update(JJ) {
        let ZJ = tJ(JJ.state),
          cJ = AZ(JJ.state),
          eJ = cJ != AZ(JJ.startState),
          {
            viewport: sJ
          } = JJ.view,
          nJ = JJ.changes.mapPos(this.decoratedTo, 1);
        ZJ.length < sJ.to && !eJ && ZJ.type == this.tree.type && nJ >= sJ.to ? (this.qe = this.qe.map(JJ.changes), this.decoratedTo = nJ) : (ZJ != this.tree || JJ.viewportChanged || eJ) && (this.tree = ZJ, this.qe = this.buildDeco(JJ.view, cJ), this.decoratedTo = sJ.to)
      }
      buildDeco(JJ, ZJ) {
        if (!ZJ || !this.tree.length) return WJ.e.none;
        let cJ = new nJ.u;
        for (let {
            from: eJ,
            to: sJ
          }
          of JJ.AJJ)(0, PJ.d)(this.tree, ZJ, ((JJ, ZJ, eJ) => {
          cJ.add(JJ, ZJ, this.markCache[eJ] || (this.markCache[eJ] = WJ.e.mark({
            class: eJ
          })))
        }), eJ, sJ);
        return cJ.finish()
      }
    }
    const HZ = nJ.q.high(WJ.k.fromClass(EZ, {
        qe: JJ => JJ.qe
      })),
      aZ = IZ.define([{
        tag: PJ.i.meta,
        color: "#404740"
      }, {
        tag: PJ.i.link,
        textDecoration: "underline"
      }, {
        tag: PJ.i.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: PJ.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: PJ.i.strong,
        fontWeight: "bold"
      }, {
        tag: PJ.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: PJ.i.keyword,
        color: "#708"
      }, {
        tag: [PJ.i.atom, PJ.i.bool, PJ.i.url, PJ.i.contentSeparator, PJ.i.labelName],
        color: "#219"
      }, {
        tag: [PJ.i.literal, PJ.i.inserted],
        color: "#164"
      }, {
        tag: [PJ.i.string, PJ.i.deleted],
        color: "#a11"
      }, {
        tag: [PJ.i.regexp, PJ.i.escape, PJ.i.special(PJ.i.string)],
        color: "#e40"
      }, {
        tag: PJ.i.definition(PJ.i.variableName),
        color: "#00f"
      }, {
        tag: PJ.i.local(PJ.i.variableName),
        color: "#30a"
      }, {
        tag: [PJ.i.typeName, PJ.i.namespace],
        color: "#085"
      }, {
        tag: PJ.i.className,
        color: "#167"
      }, {
        tag: [PJ.i.special(PJ.i.variableName), PJ.i.macroName],
        color: "#256"
      }, {
        tag: PJ.i.definition(PJ.i.propertyName),
        color: "#00c"
      }, {
        tag: PJ.i.comment,
        color: "#940"
      }, {
        tag: PJ.i.invalid,
        color: "#f00"
      }]),
      vZ = WJ.h.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      zZ = 1e4,
      QZ = "()[]{}",
      VZ = nJ.l.define({
        combine: JJ => (0, nJ.R)(JJ, {
          afterCursor: !0,
          brackets: QZ,
          maxScanDistance: zZ,
          renderMatch: dZ
        })
      }),
      GZ = WJ.e.mark({
        class: "cm-matchingBracket"
      }),
      kZ = WJ.e.mark({
        class: "cm-nonmatchingBracket"
      });

    function dZ(JJ) {
      let ZJ = [],
        cJ = JJ.matched ? GZ : kZ;
      return ZJ.push(cJ.range(JJ.start.from, JJ.start.to)), JJ.end && ZJ.push(cJ.range(JJ.end.from, JJ.end.to)), ZJ
    }

    function MZ(JJ) {
      let ZJ = [],
        cJ = JJ.facet(VZ);
      for (let eJ of JJ.selection.Mg) {
        if (!eJ.empty) continue;
        let sJ = NZ(JJ, eJ.head, -1, cJ) || eJ.head > 0 && NZ(JJ, eJ.head - 1, 1, cJ) || cJ.afterCursor && (NZ(JJ, eJ.head, 1, cJ) || eJ.head < JJ.doc.length && NZ(JJ, eJ.head + 1, -1, cJ));
        sJ && (ZJ = ZJ.concat(cJ.renderMatch(sJ, JJ)))
      }
      return WJ.e.set(ZJ, !0)
    }
    const YZ = [WJ.k.fromClass(class {
      constructor(JJ) {
        this.paused = !1, this.qe = MZ(JJ.state)
      }
      update(JJ) {
        (JJ.docChanged || JJ.selectionSet || this.paused) && (JJ.view.composing ? (this.qe = this.qe.map(JJ.changes), this.paused = !0) : (this.qe = MZ(JJ.state), this.paused = !1))
      }
    }, {
      qe: JJ => JJ.qe
    }), vZ];

    function uZ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [VZ.of(JJ), YZ]
    }
    const OZ = new sJ.j;

    function KZ(JJ, ZJ, cJ) {
      let eJ = JJ.prop(ZJ < 0 ? sJ.j.openedBy : sJ.j.closedBy);
      if (eJ) return eJ;
      if (1 == JJ.name.length) {
        let eJ = cJ.indexOf(JJ.name);
        if (eJ > -1 && eJ % 2 == (ZJ < 0 ? 1 : 0)) return [cJ[eJ + ZJ]]
      }
      return null
    }

    function lZ(JJ) {
      let ZJ = JJ.type.prop(OZ);
      return ZJ ? ZJ(JJ.node) : JJ
    }

    function NZ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        sJ = eJ.maxScanDistance || zZ,
        nJ = eJ.brackets || QZ,
        WJ = tJ(JJ),
        PJ = WJ.resolveInner(ZJ, cJ);
      for (let xJ = PJ; xJ; xJ = xJ.parent) {
        let eJ = KZ(xJ.type, cJ, nJ);
        if (eJ && xJ.from < xJ.to) {
          let sJ = lZ(xJ);
          if (sJ && (cJ > 0 ? ZJ >= sJ.from && ZJ < sJ.to : ZJ > sJ.from && ZJ <= sJ.to)) return yZ(JJ, ZJ, cJ, xJ, sJ, eJ, nJ)
        }
      }
      return function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        if (cJ < 0 ? !ZJ : ZJ == JJ.doc.length) return null;
        let PJ = cJ < 0 ? JJ.sliceDoc(ZJ - 1, ZJ) : JJ.sliceDoc(ZJ, ZJ + 1),
          xJ = WJ.indexOf(PJ);
        if (xJ < 0 || xJ % 2 == 0 != cJ > 0) return null;
        let FJ = {
            from: cJ < 0 ? ZJ - 1 : ZJ,
            to: cJ > 0 ? ZJ + 1 : ZJ
          },
          iJ = JJ.doc.iterRange(ZJ, cJ > 0 ? JJ.doc.length : 0),
          hJ = 0;
        for (let SJ = 0; !iJ.next().done && SJ <= nJ;) {
          let JJ = iJ.value;
          cJ < 0 && (SJ += JJ.length);
          let nJ = ZJ + SJ * cJ;
          for (let ZJ = cJ > 0 ? 0 : JJ.length - 1, PJ = cJ > 0 ? JJ.length : -1; ZJ != PJ; ZJ += cJ) {
            let PJ = WJ.indexOf(JJ[ZJ]);
            if (!(PJ < 0 || eJ.resolveInner(nJ + ZJ, 1).type != sJ))
              if (PJ % 2 == 0 == cJ > 0) hJ++;
              else {
                if (1 == hJ) return {
                  start: FJ,
                  end: {
                    from: nJ + ZJ,
                    to: nJ + ZJ + 1
                  },
                  matched: PJ >> 1 == xJ >> 1
                };
                hJ--
              }
          }
          cJ > 0 && (SJ += JJ.length)
        }
        return iJ.done ? {
          start: FJ,
          matched: !1
        } : null
      }(JJ, ZJ, cJ, WJ, PJ.type, sJ, nJ)
    }

    function yZ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      let PJ = eJ.parent,
        xJ = {
          from: sJ.from,
          to: sJ.to
        },
        FJ = 0,
        iJ = null === PJ || void 0 === PJ ? void 0 : PJ.cursor();
      if (iJ && (cJ < 0 ? iJ.childBefore(eJ.from) : iJ.childAfter(eJ.to)))
        do {
          if (cJ < 0 ? iJ.to <= eJ.from : iJ.from >= eJ.to) {
            if (0 == FJ && nJ.indexOf(iJ.type.name) > -1 && iJ.from < iJ.to) {
              let JJ = lZ(iJ);
              return {
                start: xJ,
                end: JJ ? {
                  from: JJ.from,
                  to: JJ.to
                } : void 0,
                matched: !0
              }
            }
            if (KZ(iJ.type, cJ, WJ)) FJ++;
            else if (KZ(iJ.type, -cJ, WJ)) {
              if (0 == FJ) {
                let JJ = lZ(iJ);
                return {
                  start: xJ,
                  end: JJ && JJ.from < JJ.to ? {
                    from: JJ.from,
                    to: JJ.to
                  } : void 0,
                  matched: !1
                }
              }
              FJ--
            }
          }
        } while (cJ < 0 ? iJ.prevSibling() : iJ.nextSibling());
      return {
        start: xJ,
        matched: !1
      }
    }
    const DZ = Object.create(null),
      BZ = [sJ.o.none],
      rZ = [],
      mZ = Object.create(null),
      fZ = Object.create(null);
    for (let [TZ, oZ] of [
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
      ]) fZ[TZ] = UZ(DZ, oZ);

    function XZ(JJ, ZJ) {
      rZ.indexOf(JJ) > -1 || (rZ.push(JJ), console.warn(ZJ))
    }

    function UZ(JJ, ZJ) {
      let cJ = [];
      for (let sJ of ZJ.split(" ")) {
        let ZJ = [];
        for (let cJ of sJ.split(".")) {
          let eJ = JJ[cJ] || PJ.i[cJ];
          eJ ? "function" == typeof eJ ? ZJ.length ? ZJ = ZJ.map(eJ) : XZ(cJ, `Modifier ${cJ} used at start of tag`) : ZJ.length ? XZ(cJ, `Tag ${cJ} used as modifier`) : ZJ = Array.isArray(eJ) ? eJ : [eJ] : XZ(cJ, `Unknown highlighting tag ${cJ}`)
        }
        for (let JJ of ZJ) cJ.push(JJ)
      }
      if (!cJ.length) return 0;
      let eJ = ZJ.replace(/ /g, "_"),
        nJ = eJ + " " + cJ.map((JJ => JJ.id)),
        WJ = mZ[nJ];
      if (WJ) return WJ.id;
      let xJ = mZ[nJ] = sJ.o.define({
        id: BZ.length,
        name: eJ,
        props: [(0, PJ.e)({
          [eJ]: cJ
        })]
      });
      return BZ.push(xJ), xJ.id
    }
    WJ.g.RTL, WJ.g.LTR
  },
  53944: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => jJ,
      i: () => AJ
    });
    var eJ = cJ(53896),
      sJ = cJ(53892),
      nJ = cJ(53905);
    class WJ {
      constructor(JJ, ZJ, cJ) {
        this.from = JJ, this.to = ZJ, this.diagnostic = cJ
      }
    }
    class PJ {
      constructor(JJ, ZJ, cJ) {
        this.diagnostics = JJ, this.panel = ZJ, this.selected = cJ
      }
      static init(JJ, ZJ, cJ) {
        let nJ = cJ.facet(wJ).markerFilter;
        nJ && (JJ = nJ(JJ, cJ));
        let WJ = JJ.slice().sort(((JJ, ZJ) => JJ.from - ZJ.from || JJ.to - ZJ.to)),
          FJ = new sJ.u,
          iJ = [],
          hJ = 0,
          SJ = cJ.doc.iter(),
          RJ = 0,
          CJ = cJ.doc.length;
        for (let sJ = 0;;) {
          let JJ, ZJ, cJ = sJ == WJ.length ? null : WJ[sJ];
          if (!cJ && !iJ.length) break;
          if (iJ.length) JJ = hJ, ZJ = iJ.reduce(((JJ, ZJ) => Math.min(JJ, ZJ.to)), cJ && cJ.from > JJ ? cJ.from : 1e8);
          else {
            if (JJ = cJ.from, JJ > CJ) break;
            ZJ = cJ.to, iJ.push(cJ), sJ++
          }
          for (; sJ < WJ.length;) {
            let cJ = WJ[sJ];
            if (cJ.from != JJ || !(cJ.to > cJ.from || cJ.to == JJ)) {
              ZJ = Math.min(cJ.from, ZJ);
              break
            }
            iJ.push(cJ), sJ++, ZJ = Math.min(cJ.to, ZJ)
          }
          ZJ = Math.min(ZJ, CJ);
          let nJ = !1;
          if (iJ.some((cJ => cJ.from == JJ && (cJ.to == ZJ || ZJ == CJ))) && (nJ = JJ == ZJ, !nJ && ZJ - JJ < 10)) {
            let cJ = JJ - (RJ + SJ.value.length);
            cJ > 0 && (SJ.next(cJ), RJ = JJ);
            for (let eJ = JJ;;) {
              if (eJ >= ZJ) {
                nJ = !0;
                break
              }
              if (!SJ.lineBreak && RJ + SJ.value.length > eJ) break;
              eJ = RJ + SJ.value.length, RJ += SJ.value.length, SJ.next()
            }
          }
          let PJ = kJ(iJ);
          if (nJ) FJ.add(JJ, JJ, eJ.e.widget({
            widget: new HJ(PJ),
            diagnostics: iJ.slice()
          }));
          else {
            let cJ = iJ.reduce(((JJ, ZJ) => ZJ.markClass ? JJ + " " + ZJ.markClass : JJ), "");
            FJ.add(JJ, ZJ, eJ.e.mark({
              class: "cm-lintRange cm-lintRange-" + PJ + cJ,
              diagnostics: iJ.slice(),
              inclusiveEnd: iJ.some((JJ => JJ.to > ZJ))
            }))
          }
          if (hJ = ZJ, hJ == CJ) break;
          for (let eJ = 0; eJ < iJ.length; eJ++) iJ[eJ].to <= hJ && iJ.splice(eJ--, 1)
        }
        let tJ = FJ.finish();
        return new PJ(tJ, ZJ, xJ(tJ))
      }
    }

    function xJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        eJ = null;
      return JJ.between(cJ, 1e9, ((JJ, cJ, sJ) => {
        let {
          spec: nJ
        } = sJ;
        if (!(ZJ && nJ.diagnostics.indexOf(ZJ) < 0))
          if (eJ) {
            if (nJ.diagnostics.indexOf(eJ.diagnostic) < 0) return !1;
            eJ = new WJ(eJ.from, cJ, eJ.diagnostic)
          } else eJ = new WJ(JJ, cJ, ZJ || nJ.diagnostics[0])
      })), eJ
    }

    function FJ(JJ, ZJ) {
      let cJ = ZJ.pos,
        eJ = ZJ.end || cJ,
        sJ = JJ.state.facet(wJ).hideOn(JJ, cJ, eJ);
      if (null != sJ) return sJ;
      let nJ = JJ.startState.doc.lineAt(ZJ.pos);
      return !(!JJ.effects.some((JJ => JJ.is(hJ))) && !JJ.changes.touchesRange(nJ.from, Math.max(nJ.to, eJ)))
    }

    function iJ(JJ, ZJ) {
      return JJ.field(CJ, !1) ? ZJ : ZJ.concat(sJ.C.appendConfig.of(dJ))
    }
    const hJ = sJ.C.define(),
      SJ = sJ.C.define(),
      RJ = sJ.C.define(),
      CJ = sJ.E.define({
        create: () => new PJ(eJ.e.none, null, null),
        update(JJ, ZJ) {
          if (ZJ.docChanged && JJ.diagnostics.size) {
            let cJ = JJ.diagnostics.map(ZJ.changes),
              eJ = null,
              sJ = JJ.panel;
            if (JJ.selected) {
              let sJ = ZJ.changes.mapPos(JJ.selected.from, 1);
              eJ = xJ(cJ, JJ.selected.diagnostic, sJ) || xJ(cJ, null, sJ)
            }!cJ.size && sJ && ZJ.state.facet(wJ).autoPanel && (sJ = null), JJ = new PJ(cJ, sJ, eJ)
          }
          for (let cJ of ZJ.effects)
            if (cJ.is(hJ)) {
              let eJ = ZJ.state.facet(wJ).autoPanel ? cJ.value.length ? vJ.open : null : JJ.panel;
              JJ = PJ.init(cJ.value, eJ, ZJ.state)
            } else cJ.is(SJ) ? JJ = new PJ(JJ.diagnostics, cJ.value ? vJ.open : null, JJ.selected) : cJ.is(RJ) && (JJ = new PJ(JJ.diagnostics, JJ.panel, cJ.value));
          return JJ
        },
        provide: JJ => [eJ.jb.from(JJ, (JJ => JJ.panel)), eJ.h.qe.from(JJ, (JJ => JJ.diagnostics))]
      });
    const tJ = eJ.e.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function gJ(JJ, ZJ, cJ) {
      let eJ, {
          diagnostics: sJ
        } = JJ.state.field(CJ),
        nJ = -1,
        WJ = -1;
      sJ.between(ZJ - (cJ < 0 ? 1 : 0), ZJ + (cJ > 0 ? 1 : 0), ((JJ, sJ, PJ) => {
        let {
          spec: xJ
        } = PJ;
        if (ZJ >= JJ && ZJ <= sJ && (JJ == sJ || (ZJ > JJ || cJ > 0) && (ZJ < sJ || cJ < 0))) return eJ = xJ.diagnostics, nJ = JJ, WJ = sJ, !1
      }));
      let PJ = JJ.state.facet(wJ).tooltipFilter;
      return eJ && PJ && (eJ = PJ(eJ, JJ.state)), eJ ? {
        pos: nJ,
        end: WJ,
        above: JJ.state.doc.lineAt(nJ).to < WJ,
        create: () => ({
          dom: pJ(JJ, eJ)
        })
      } : null
    }

    function pJ(JJ, ZJ) {
      return (0, nJ.b)("ul", {
        class: "cm-tooltip-lint"
      }, ZJ.map((ZJ => EJ(JJ, ZJ, !1))))
    }
    const qJ = JJ => {
        let ZJ = JJ.state.field(CJ, !1);
        return !(!ZJ || !ZJ.panel) && (JJ.dispatch({
          effects: SJ.of(!1)
        }), !0)
      },
      jJ = [{
        key: "Mod-Shift-m",
        run: JJ => {
          let ZJ = JJ.state.field(CJ, !1);
          ZJ && ZJ.panel || JJ.dispatch({
            effects: iJ(JJ.state, [SJ.of(!0)])
          });
          let cJ = (0, eJ.z)(JJ, vJ.open);
          return cJ && cJ.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: JJ => {
          let ZJ = JJ.state.field(CJ, !1);
          if (!ZJ) return !1;
          let cJ = JJ.state.selection.main,
            eJ = xJ(ZJ.diagnostics, null, cJ.to + 1);
          return !(!eJ && (eJ = xJ(ZJ.diagnostics, null, 0), !eJ || eJ.from == cJ.from && eJ.to == cJ.to)) && (JJ.dispatch({
            selection: {
              anchor: eJ.from,
              head: eJ.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      IJ = eJ.k.fromClass(class {
        constructor(JJ) {
          this.view = JJ, this.timeout = -1, this.set = !0;
          let {
            delay: ZJ
          } = JJ.state.facet(wJ);
          this.lintTime = Date.now() + ZJ, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, ZJ)
        }
        run() {
          clearTimeout(this.timeout);
          let JJ = Date.now();
          if (JJ < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - JJ);
          else {
            this.set = !1;
            let {
              state: JJ
            } = this.view, {
              sources: ZJ
            } = JJ.facet(wJ);
            ZJ.length && function(JJ, ZJ, cJ) {
              let eJ = [],
                sJ = -1;
              for (let nJ of JJ) nJ.then((cJ => {
                eJ.push(cJ), clearTimeout(sJ), eJ.length == JJ.length ? ZJ(eJ) : sJ = setTimeout((() => ZJ(eJ)), 200)
              }), cJ)
            }(ZJ.map((JJ => Promise.resolve(JJ(this.view)))), (ZJ => {
              this.view.state.doc == JJ.doc && this.view.dispatch(function(JJ, ZJ) {
                return {
                  effects: iJ(JJ, [hJ.of(ZJ)])
                }
              }(this.view.state, ZJ.reduce(((JJ, ZJ) => JJ.concat(ZJ)))))
            }), (JJ => {
              (0, eJ.bb)(this.view.state, JJ)
            }))
          }
        }
        update(JJ) {
          let ZJ = JJ.state.facet(wJ);
          (JJ.docChanged || ZJ != JJ.startState.facet(wJ) || ZJ.needsRefresh && ZJ.needsRefresh(JJ)) && (this.lintTime = Date.now() + ZJ.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, ZJ.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const wJ = sJ.l.define({
      combine: JJ => ({
        sources: JJ.map((JJ => JJ.source)).filter((JJ => null != JJ)),
        ...(0, sJ.R)(JJ.map((JJ => JJ.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: LJ,
          tooltipFilter: LJ,
          needsRefresh: (JJ, ZJ) => JJ ? ZJ ? cJ => JJ(cJ) || ZJ(cJ) : JJ : ZJ,
          hideOn: (JJ, ZJ) => JJ ? ZJ ? (cJ, eJ, sJ) => JJ(cJ, eJ, sJ) || ZJ(cJ, eJ, sJ) : JJ : ZJ,
          autoPanel: (JJ, ZJ) => JJ || ZJ
        })
      })
    });

    function LJ(JJ, ZJ) {
      return JJ ? ZJ ? (cJ, eJ) => ZJ(JJ(cJ, eJ), eJ) : JJ : ZJ
    }

    function AJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [wJ.of({
        source: JJ,
        config: ZJ
      }), IJ, dJ]
    }

    function bJ(JJ) {
      let ZJ = [];
      if (JJ) JJ: for (let {
          name: cJ
        }
        of JJ) {
        for (let JJ = 0; JJ < cJ.length; JJ++) {
          let eJ = cJ[JJ];
          if (/[a-zA-Z]/.test(eJ) && !ZJ.some((JJ => JJ.toLowerCase() == eJ.toLowerCase()))) {
            ZJ.push(eJ);
            continue JJ
          }
        }
        ZJ.push("")
      }
      return ZJ
    }

    function EJ(JJ, ZJ, cJ) {
      var eJ;
      let sJ = cJ ? bJ(ZJ.actions) : [];
      return (0, nJ.b)("li", {
        class: "cm-diagnostic cm-diagnostic-" + ZJ.severity
      }, (0, nJ.b)("span", {
        class: "cm-diagnosticText"
      }, ZJ.renderMessage ? ZJ.renderMessage(JJ) : ZJ.message), null === (eJ = ZJ.actions) || void 0 === eJ ? void 0 : eJ.map(((cJ, eJ) => {
        let WJ = !1,
          PJ = eJ => {
            if (eJ.preventDefault(), WJ) return;
            WJ = !0;
            let sJ = xJ(JJ.state.field(CJ).diagnostics, ZJ);
            sJ && cJ.apply(JJ, sJ.from, sJ.to)
          },
          {
            name: FJ
          } = cJ,
          iJ = sJ[eJ] ? FJ.indexOf(sJ[eJ]) : -1,
          hJ = iJ < 0 ? FJ : [FJ.slice(0, iJ), (0, nJ.b)("u", FJ.slice(iJ, iJ + 1)), FJ.slice(iJ + 1)],
          SJ = cJ.markClass ? " " + cJ.markClass : "";
        return (0, nJ.b)("button", {
          type: "button",
          class: "cm-diagnosticAction" + SJ,
          onclick: PJ,
          onmousedown: PJ,
          "aria-label": ` Action: ${FJ}${iJ<0?"":` (access key "${sJ[eJ]})"`}.`
        }, hJ)
      })), ZJ.source && (0, nJ.b)("div", {
        class: "cm-diagnosticSource"
      }, ZJ.source))
    }
    class HJ extends eJ.m {
      constructor(JJ) {
        super(), this.sev = JJ
      }
      eq(JJ) {
        return JJ.sev == this.sev
      }
      toDOM() {
        return (0, nJ.b)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class aJ {
      constructor(JJ, ZJ) {
        this.diagnostic = ZJ, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = EJ(JJ, ZJ, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class vJ {
      constructor(JJ) {
        this.view = JJ, this.items = [];
        this.list = (0, nJ.b)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: ZJ => {
            if (!(ZJ.ctrlKey || ZJ.altKey || ZJ.metaKey)) {
              if (27 == ZJ.keyCode) qJ(this.view), this.view.focus();
              else if (38 == ZJ.keyCode || 33 == ZJ.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == ZJ.keyCode || 34 == ZJ.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == ZJ.keyCode) this.moveSelection(0);
              else if (35 == ZJ.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == ZJ.keyCode) this.view.focus();
              else {
                if (!(ZJ.keyCode >= 65 && ZJ.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: cJ
                  } = this.items[this.selectedIndex], eJ = bJ(cJ.actions);
                  for (let sJ = 0; sJ < eJ.length; sJ++)
                    if (eJ[sJ].toUpperCase().charCodeAt(0) == ZJ.keyCode) {
                      let ZJ = xJ(this.view.state.field(CJ).diagnostics, cJ);
                      ZJ && cJ.actions[sJ].apply(JJ, ZJ.from, ZJ.to)
                    }
                }
              }
              ZJ.preventDefault()
            }
          },
          onclick: JJ => {
            for (let ZJ = 0; ZJ < this.items.length; ZJ++) this.items[ZJ].dom.contains(JJ.target) && this.moveSelection(ZJ)
          }
        }), this.dom = (0, nJ.b)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, nJ.b)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => qJ(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let JJ = this.view.state.field(CJ).selected;
        if (!JJ) return -1;
        for (let ZJ = 0; ZJ < this.items.length; ZJ++)
          if (this.items[ZJ].diagnostic == JJ.diagnostic) return ZJ;
        return -1
      }
      update() {
        let {
          diagnostics: JJ,
          selected: ZJ
        } = this.view.state.field(CJ), cJ = 0, eJ = !1, sJ = null, nJ = new Set;
        for (JJ.between(0, this.view.state.doc.length, ((JJ, WJ, PJ) => {
            let {
              spec: xJ
            } = PJ;
            for (let FJ of xJ.diagnostics) {
              if (nJ.has(FJ)) continue;
              nJ.add(FJ);
              let JJ, WJ = -1;
              for (let ZJ = cJ; ZJ < this.items.length; ZJ++)
                if (this.items[ZJ].diagnostic == FJ) {
                  WJ = ZJ;
                  break
                } WJ < 0 ? (JJ = new aJ(this.view, FJ), this.items.splice(cJ, 0, JJ), eJ = !0) : (JJ = this.items[WJ], WJ > cJ && (this.items.splice(cJ, WJ - cJ), eJ = !0)), ZJ && JJ.diagnostic == ZJ.diagnostic ? JJ.dom.hasAttribute("aria-selected") || (JJ.dom.setAttribute("aria-selected", "true"), sJ = JJ) : JJ.dom.hasAttribute("aria-selected") && JJ.dom.removeAttribute("aria-selected"), cJ++
            }
          })); cJ < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) eJ = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new aJ(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), eJ = !0), sJ ? (this.list.setAttribute("aria-activedescendant", sJ.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: sJ.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: JJ => {
            let {
              sel: ZJ,
              panel: cJ
            } = JJ, eJ = cJ.height / this.list.offsetHeight;
            ZJ.top < cJ.top ? this.list.scrollTop -= (cJ.top - ZJ.top) / eJ : ZJ.bottom > cJ.bottom && (this.list.scrollTop += (ZJ.bottom - cJ.bottom) / eJ)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), eJ && this.sync()
      }
      sync() {
        let JJ = this.list.firstChild;

        function ZJ() {
          let ZJ = JJ;
          JJ = ZJ.nextSibling, ZJ.remove()
        }
        for (let cJ of this.items)
          if (cJ.dom.parentNode == this.list) {
            for (; JJ != cJ.dom;) ZJ();
            JJ = cJ.dom.nextSibling
          } else this.list.insertBefore(cJ.dom, JJ);
        for (; JJ;) ZJ()
      }
      moveSelection(JJ) {
        if (this.selectedIndex < 0) return;
        let ZJ = xJ(this.view.state.field(CJ).diagnostics, this.items[JJ].diagnostic);
        ZJ && this.view.dispatch({
          selection: {
            anchor: ZJ.from,
            head: ZJ.to
          },
          scrollIntoView: !0,
          effects: RJ.of(ZJ)
        })
      }
      static open(JJ) {
        return new vJ(JJ)
      }
    }

    function zJ(JJ) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(JJ)}</svg>')`
    }

    function QJ(JJ) {
      return zJ(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${JJ}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const VJ = eJ.h.baseTheme({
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
        backgroundImage: QJ("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: QJ("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: QJ("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: QJ("#66d")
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

    function GJ(JJ) {
      return "error" == JJ ? 4 : "warning" == JJ ? 3 : "info" == JJ ? 2 : 1
    }

    function kJ(JJ) {
      let ZJ = "hint",
        cJ = 1;
      for (let eJ of JJ) {
        let JJ = GJ(eJ.severity);
        JJ > cJ && (cJ = JJ, ZJ = eJ.severity)
      }
      return ZJ
    }
    eJ.i;
    const dJ = [CJ, eJ.h.qe.compute([CJ], (JJ => {
      let {
        selected: ZJ,
        panel: cJ
      } = JJ.field(CJ);
      return ZJ && cJ && ZJ.from != ZJ.to ? eJ.e.set([tJ.range(ZJ.from, ZJ.to)]) : eJ.e.none
    })), (0, eJ.S)(gJ, {
      hideOn: FJ
    }), VJ]
  },
  53941: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => TJ,
      f: () => pJ,
      i: () => oJ
    });
    var eJ = cJ(53896),
      sJ = cJ(53892),
      nJ = cJ(53905);
    const WJ = "function" == typeof String.prototype.normalize ? JJ => JJ.normalize("NFKD") : JJ => JJ;
    class PJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JJ.length,
          sJ = arguments.length > 4 ? arguments[4] : void 0,
          nJ = arguments.length > 5 ? arguments[5] : void 0;
        this.test = nJ, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = JJ.iterRange(cJ, eJ), this.bufferStart = cJ, this.normalize = sJ ? JJ => sJ(WJ(JJ)) : WJ, this.query = this.normalize(ZJ)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, sJ.M)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let JJ = this.peek();
          if (JJ < 0) return this.done = !0, this;
          let ZJ = (0, sJ.db)(JJ),
            cJ = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, sJ.O)(JJ);
          let eJ = this.normalize(ZJ);
          if (eJ.length)
            for (let sJ = 0, nJ = cJ;; sJ++) {
              let JJ = eJ.charCodeAt(sJ),
                WJ = this.match(JJ, nJ, this.bufferPos + this.bufferStart);
              if (sJ == eJ.length - 1) {
                if (WJ) return this.value = WJ, this;
                break
              }
              nJ == cJ && sJ < ZJ.length && ZJ.charCodeAt(sJ) == JJ && nJ++
            }
        }
      }
      match(JJ, ZJ, cJ) {
        let eJ = null;
        for (let sJ = 0; sJ < this.matches.length; sJ += 2) {
          let ZJ = this.matches[sJ],
            nJ = !1;
          this.query.charCodeAt(ZJ) == JJ && (ZJ == this.query.length - 1 ? eJ = {
            from: this.matches[sJ + 1],
            to: cJ
          } : (this.matches[sJ]++, nJ = !0)), nJ || (this.matches.splice(sJ, 2), sJ -= 2)
        }
        return this.query.charCodeAt(0) == JJ && (1 == this.query.length ? eJ = {
          from: ZJ,
          to: cJ
        } : this.matches.push(1, ZJ)), eJ && this.test && !this.test(eJ.from, eJ.to, this.buffer, this.bufferStart) && (eJ = null), eJ
      }
    }
    "undefined" != typeof Symbol && (PJ.prototype[Symbol.iterator] = function() {
      return this
    });
    const xJ = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      FJ = "gm" + (null == /x/.unicode ? "" : "u");
    class iJ {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : JJ.length;
        if (this.text = JJ, this.to = sJ, this.curLine = "", this.done = !1, this.value = xJ, /\\[sWDnr]|\n|\r|\[\^/.test(ZJ)) return new RJ(JJ, ZJ, cJ, eJ, sJ);
        this.re = new RegExp(ZJ, FJ + ((null === cJ || void 0 === cJ ? void 0 : cJ.ignoreCase) ? "i" : "")), this.test = null === cJ || void 0 === cJ ? void 0 : cJ.test, this.iter = JJ.iter();
        let nJ = JJ.lineAt(eJ);
        this.curLineStart = nJ.from, this.matchPos = CJ(JJ, eJ), this.getLine(this.curLineStart)
      }
      getLine(JJ) {
        this.iter.next(JJ), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let JJ = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = JJ;
          let ZJ = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (ZJ) {
            let cJ = this.curLineStart + ZJ.index,
              eJ = cJ + ZJ[0].length;
            if (this.matchPos = CJ(this.text, eJ + (cJ == eJ ? 1 : 0)), cJ == this.curLineStart + this.curLine.length && this.nextLine(), (cJ < eJ || cJ > this.value.to) && (!this.test || this.test(cJ, eJ, ZJ))) return this.value = {
              from: cJ,
              to: eJ,
              match: ZJ
            }, this;
            JJ = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), JJ = 0
          }
        }
      }
    }
    const hJ = new WeakMap;
    class SJ {
      constructor(JJ, ZJ) {
        this.from = JJ, this.text = ZJ
      }
      get to() {
        return this.from + this.text.length
      }
      static get(JJ, ZJ, cJ) {
        let eJ = hJ.get(JJ);
        if (!eJ || eJ.from >= cJ || eJ.to <= ZJ) {
          let eJ = new SJ(ZJ, JJ.sliceString(ZJ, cJ));
          return hJ.set(JJ, eJ), eJ
        }
        if (eJ.from == ZJ && eJ.to == cJ) return eJ;
        let {
          text: sJ,
          from: nJ
        } = eJ;
        return nJ > ZJ && (sJ = JJ.sliceString(ZJ, nJ) + sJ, nJ = ZJ), eJ.to < cJ && (sJ += JJ.sliceString(eJ.to, cJ)), hJ.set(JJ, new SJ(nJ, sJ)), new SJ(ZJ, sJ.slice(ZJ - nJ, cJ - nJ))
      }
    }
    class RJ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        this.text = JJ, this.to = sJ, this.done = !1, this.value = xJ, this.matchPos = CJ(JJ, eJ), this.re = new RegExp(ZJ, FJ + ((null === cJ || void 0 === cJ ? void 0 : cJ.ignoreCase) ? "i" : "")), this.test = null === cJ || void 0 === cJ ? void 0 : cJ.test, this.flat = SJ.get(JJ, eJ, this.chunkEnd(eJ + 5e3))
      }
      chunkEnd(JJ) {
        return JJ >= this.to ? this.to : this.text.lineAt(JJ).to
      }
      next() {
        for (;;) {
          let JJ = this.re.lastIndex = this.matchPos - this.flat.from,
            ZJ = this.re.exec(this.flat.text);
          if (ZJ && !ZJ[0] && ZJ.index == JJ && (this.re.lastIndex = JJ + 1, ZJ = this.re.exec(this.flat.text)), ZJ) {
            let JJ = this.flat.from + ZJ.index,
              cJ = JJ + ZJ[0].length;
            if ((this.flat.to >= this.to || ZJ.index + ZJ[0].length <= this.flat.text.length - 10) && (!this.test || this.test(JJ, cJ, ZJ))) return this.value = {
              from: JJ,
              to: cJ,
              match: ZJ
            }, this.matchPos = CJ(this.text, cJ + (JJ == cJ ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = SJ.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function CJ(JJ, ZJ) {
      if (ZJ >= JJ.length) return ZJ;
      let cJ, eJ = JJ.lineAt(ZJ);
      for (; ZJ < eJ.to && (cJ = eJ.text.charCodeAt(ZJ - eJ.from)) >= 56320 && cJ < 57344;) ZJ++;
      return ZJ
    }
    "undefined" != typeof Symbol && (iJ.prototype[Symbol.iterator] = RJ.prototype[Symbol.iterator] = function() {
      return this
    });
    const tJ = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      gJ = sJ.l.define({
        combine: JJ => (0, sJ.R)(JJ, tJ, {
          highlightWordAroundCursor: (JJ, ZJ) => JJ || ZJ,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function pJ(JJ) {
      let ZJ = [LJ, wJ];
      return JJ && ZJ.push(gJ.of(JJ)), ZJ
    }
    const qJ = eJ.e.mark({
        class: "cm-selectionMatch"
      }),
      jJ = eJ.e.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function IJ(JJ, ZJ, cJ, eJ) {
      return (0 == cJ || JJ(ZJ.sliceDoc(cJ - 1, cJ)) != sJ.f.Word) && (eJ == ZJ.doc.length || JJ(ZJ.sliceDoc(eJ, eJ + 1)) != sJ.f.Word)
    }
    const wJ = eJ.k.fromClass(class {
        constructor(JJ) {
          this.qe = this.getDeco(JJ)
        }
        update(JJ) {
          (JJ.selectionSet || JJ.docChanged || JJ.viewportChanged) && (this.qe = this.getDeco(JJ.view))
        }
        getDeco(JJ) {
          let ZJ = JJ.state.facet(gJ),
            {
              state: cJ
            } = JJ,
            nJ = cJ.selection;
          if (nJ.Mg.length > 1) return eJ.e.none;
          let WJ, xJ = nJ.main,
            FJ = null;
          if (xJ.empty) {
            if (!ZJ.highlightWordAroundCursor) return eJ.e.none;
            let JJ = cJ.wordAt(xJ.head);
            if (!JJ) return eJ.e.none;
            FJ = cJ.charCategorizer(xJ.head), WJ = cJ.sliceDoc(JJ.from, JJ.to)
          } else {
            let JJ = xJ.to - xJ.from;
            if (JJ < ZJ.minSelectionLength || JJ > 200) return eJ.e.none;
            if (ZJ.wholeWords) {
              if (WJ = cJ.sliceDoc(xJ.from, xJ.to), FJ = cJ.charCategorizer(xJ.head), !IJ(FJ, cJ, xJ.from, xJ.to) || ! function(JJ, ZJ, cJ, eJ) {
                  return JJ(ZJ.sliceDoc(cJ, cJ + 1)) == sJ.f.Word && JJ(ZJ.sliceDoc(eJ - 1, eJ)) == sJ.f.Word
                }(FJ, cJ, xJ.from, xJ.to)) return eJ.e.none
            } else if (WJ = cJ.sliceDoc(xJ.from, xJ.to), !WJ) return eJ.e.none
          }
          let iJ = [];
          for (let sJ of JJ.AJJ) {
            let JJ = new PJ(cJ.doc, WJ, sJ.from, sJ.to);
            for (; !JJ.next().done;) {
              let {
                from: sJ,
                to: nJ
              } = JJ.value;
              if ((!FJ || IJ(FJ, cJ, sJ, nJ)) && (xJ.empty && sJ <= xJ.from && nJ >= xJ.to ? iJ.push(jJ.range(sJ, nJ)) : (sJ >= xJ.to || nJ <= xJ.from) && iJ.push(qJ.range(sJ, nJ)), iJ.length > ZJ.maxMatches)) return eJ.e.none
            }
          }
          return eJ.e.set(iJ)
        }
      }, {
        qe: JJ => JJ.qe
      }),
      LJ = eJ.h.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const AJ = sJ.l.define({
      combine: JJ => (0, sJ.R)(JJ, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: JJ => new JZ(JJ),
        scrollToMatch: JJ => eJ.h.scrollIntoView(JJ)
      })
    });
    class bJ {
      constructor(JJ) {
        this.search = JJ.search, this.caseSensitive = !!JJ.caseSensitive, this.literal = !!JJ.literal, this.regexp = !!JJ.regexp, this.replace = JJ.replace || "", this.valid = !!this.search && (!this.regexp || function(JJ) {
          try {
            return new RegExp(JJ, FJ), !0
          } catch (ZJ) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!JJ.wholeWord, this.test = JJ.test
      }
      unquote(JJ) {
        return this.literal ? JJ : JJ.replace(/\\([nrt\\])/g, ((JJ, ZJ) => "n" == ZJ ? "\n" : "r" == ZJ ? "\r" : "t" == ZJ ? "\t" : "\\"))
      }
      eq(JJ) {
        return this.search == JJ.search && this.replace == JJ.replace && this.caseSensitive == JJ.caseSensitive && this.regexp == JJ.regexp && this.wholeWord == JJ.wholeWord && this.test == JJ.test
      }
      create() {
        return this.regexp ? new VJ(this) : new aJ(this)
      }
      getCursor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = JJ.doc ? JJ : sJ.j.create({
            doc: JJ
          });
        return null == cJ && (cJ = eJ.doc.length), this.regexp ? vJ(this, eJ, ZJ, cJ) : HJ(this, eJ, ZJ, cJ)
      }
    }
    class EJ {
      constructor(JJ) {
        this.spec = JJ
      }
    }

    function HJ(JJ, ZJ, cJ, eJ) {
      let nJ;
      var WJ, xJ;
      return JJ.wholeWord && (WJ = ZJ.doc, xJ = ZJ.charCategorizer(ZJ.selection.main.head), nJ = (JJ, ZJ, cJ, eJ) => ((eJ > JJ || eJ + cJ.length < ZJ) && (eJ = Math.max(0, JJ - 2), cJ = WJ.sliceString(eJ, Math.min(WJ.length, ZJ + 2))), (xJ(zJ(cJ, JJ - eJ)) != sJ.f.Word || xJ(QJ(cJ, JJ - eJ)) != sJ.f.Word) && (xJ(QJ(cJ, ZJ - eJ)) != sJ.f.Word || xJ(zJ(cJ, ZJ - eJ)) != sJ.f.Word))), JJ.test && (nJ = function(JJ, ZJ, cJ) {
        return (eJ, sJ, nJ, WJ) => {
          if (cJ && !cJ(eJ, sJ, nJ, WJ)) return !1;
          let PJ = eJ >= WJ && sJ <= WJ + nJ.length ? nJ.slice(eJ - WJ, sJ - WJ) : ZJ.doc.sliceString(eJ, sJ);
          return JJ(PJ, ZJ, eJ, sJ)
        }
      }(JJ.test, ZJ, nJ)), new PJ(ZJ.doc, JJ.unquoted, cJ, eJ, JJ.caseSensitive ? void 0 : JJ => JJ.toLowerCase(), nJ)
    }
    class aJ extends EJ {
      constructor(JJ) {
        super(JJ)
      }
      nextMatch(JJ, ZJ, cJ) {
        let eJ = HJ(this.spec, JJ, cJ, JJ.doc.length).nextOverlapping();
        if (eJ.done) {
          let cJ = Math.min(JJ.doc.length, ZJ + this.spec.unquoted.length);
          eJ = HJ(this.spec, JJ, 0, cJ).nextOverlapping()
        }
        return eJ.done || eJ.value.from == ZJ && eJ.value.to == cJ ? null : eJ.value
      }
      prevMatchInRange(JJ, ZJ, cJ) {
        for (let eJ = cJ;;) {
          let cJ = Math.max(ZJ, eJ - 1e4 - this.spec.unquoted.length),
            sJ = HJ(this.spec, JJ, cJ, eJ),
            nJ = null;
          for (; !sJ.nextOverlapping().done;) nJ = sJ.value;
          if (nJ) return nJ;
          if (cJ == ZJ) return null;
          eJ -= 1e4
        }
      }
      prevMatch(JJ, ZJ, cJ) {
        let eJ = this.prevMatchInRange(JJ, 0, ZJ);
        return eJ || (eJ = this.prevMatchInRange(JJ, Math.max(0, cJ - this.spec.unquoted.length), JJ.doc.length)), !eJ || eJ.from == ZJ && eJ.to == cJ ? null : eJ
      }
      getReplacement(JJ) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(JJ, ZJ) {
        let cJ = HJ(this.spec, JJ, 0, JJ.doc.length),
          eJ = [];
        for (; !cJ.next().done;) {
          if (eJ.length >= ZJ) return null;
          eJ.push(cJ.value)
        }
        return eJ
      }
      highlight(JJ, ZJ, cJ, eJ) {
        let sJ = HJ(this.spec, JJ, Math.max(0, ZJ - this.spec.unquoted.length), Math.min(cJ + this.spec.unquoted.length, JJ.doc.length));
        for (; !sJ.next().done;) eJ(sJ.value.from, sJ.value.to)
      }
    }

    function vJ(JJ, ZJ, cJ, eJ) {
      let nJ;
      var WJ;
      return JJ.wholeWord && (WJ = ZJ.charCategorizer(ZJ.selection.main.head), nJ = (JJ, ZJ, cJ) => !cJ[0].length || (WJ(zJ(cJ.input, cJ.index)) != sJ.f.Word || WJ(QJ(cJ.input, cJ.index)) != sJ.f.Word) && (WJ(QJ(cJ.input, cJ.index + cJ[0].length)) != sJ.f.Word || WJ(zJ(cJ.input, cJ.index + cJ[0].length)) != sJ.f.Word)), JJ.test && (nJ = function(JJ, ZJ, cJ) {
        return (eJ, sJ, nJ) => (!cJ || cJ(eJ, sJ, nJ)) && JJ(nJ[0], ZJ, eJ, sJ)
      }(JJ.test, ZJ, nJ)), new iJ(ZJ.doc, JJ.search, {
        ignoreCase: !JJ.caseSensitive,
        test: nJ
      }, cJ, eJ)
    }

    function zJ(JJ, ZJ) {
      return JJ.slice((0, sJ.Z)(JJ, ZJ, !1), ZJ)
    }

    function QJ(JJ, ZJ) {
      return JJ.slice(ZJ, (0, sJ.Z)(JJ, ZJ))
    }
    class VJ extends EJ {
      nextMatch(JJ, ZJ, cJ) {
        let eJ = vJ(this.spec, JJ, cJ, JJ.doc.length).next();
        return eJ.done && (eJ = vJ(this.spec, JJ, 0, ZJ).next()), eJ.done ? null : eJ.value
      }
      prevMatchInRange(JJ, ZJ, cJ) {
        for (let eJ = 1;; eJ++) {
          let sJ = Math.max(ZJ, cJ - 1e4 * eJ),
            nJ = vJ(this.spec, JJ, sJ, cJ),
            WJ = null;
          for (; !nJ.next().done;) WJ = nJ.value;
          if (WJ && (sJ == ZJ || WJ.from > sJ + 10)) return WJ;
          if (sJ == ZJ) return null
        }
      }
      prevMatch(JJ, ZJ, cJ) {
        return this.prevMatchInRange(JJ, 0, ZJ) || this.prevMatchInRange(JJ, cJ, JJ.doc.length)
      }
      getReplacement(JJ) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((ZJ, cJ) => {
          if ("&" == cJ) return JJ.match[0];
          if ("$" == cJ) return "$";
          for (let eJ = cJ.length; eJ > 0; eJ--) {
            let ZJ = +cJ.slice(0, eJ);
            if (ZJ > 0 && ZJ < JJ.match.length) return JJ.match[ZJ] + cJ.slice(eJ)
          }
          return ZJ
        }))
      }
      matchAll(JJ, ZJ) {
        let cJ = vJ(this.spec, JJ, 0, JJ.doc.length),
          eJ = [];
        for (; !cJ.next().done;) {
          if (eJ.length >= ZJ) return null;
          eJ.push(cJ.value)
        }
        return eJ
      }
      highlight(JJ, ZJ, cJ, eJ) {
        let sJ = vJ(this.spec, JJ, Math.max(0, ZJ - 250), Math.min(cJ + 250, JJ.doc.length));
        for (; !sJ.next().done;) eJ(sJ.value.from, sJ.value.to)
      }
    }
    const GJ = sJ.C.define(),
      kJ = sJ.C.define(),
      dJ = sJ.E.define({
        create: JJ => new MJ(mJ(JJ).create(), null),
        update(JJ, ZJ) {
          for (let cJ of ZJ.effects) cJ.is(GJ) ? JJ = new MJ(cJ.value.create(), JJ.panel) : cJ.is(kJ) && (JJ = new MJ(JJ.query, cJ.value ? rJ : null));
          return JJ
        },
        provide: JJ => eJ.jb.from(JJ, (JJ => JJ.panel))
      });
    class MJ {
      constructor(JJ, ZJ) {
        this.query = JJ, this.panel = ZJ
      }
    }
    const YJ = eJ.e.mark({
        class: "cm-searchMatch"
      }),
      uJ = eJ.e.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      OJ = eJ.k.fromClass(class {
        constructor(JJ) {
          this.view = JJ, this.qe = this.highlight(JJ.state.field(dJ))
        }
        update(JJ) {
          let ZJ = JJ.state.field(dJ);
          (ZJ != JJ.startState.field(dJ) || JJ.docChanged || JJ.selectionSet || JJ.viewportChanged) && (this.qe = this.highlight(ZJ))
        }
        highlight(JJ) {
          let {
            query: ZJ,
            panel: cJ
          } = JJ;
          if (!cJ || !ZJ.spec.valid) return eJ.e.none;
          let {
            view: nJ
          } = this, WJ = new sJ.u;
          for (let eJ = 0, sJ = nJ.AJJ, PJ = sJ.length; eJ < PJ; eJ++) {
            let {
              from: JJ,
              to: cJ
            } = sJ[eJ];
            for (; eJ < PJ - 1 && cJ > sJ[eJ + 1].from - 500;) cJ = sJ[++eJ].to;
            ZJ.highlight(nJ.state, JJ, cJ, ((JJ, ZJ) => {
              let cJ = nJ.state.selection.Mg.some((cJ => cJ.from == JJ && cJ.to == ZJ));
              WJ.add(JJ, ZJ, cJ ? uJ : YJ)
            }))
          }
          return WJ.finish()
        }
      }, {
        qe: JJ => JJ.qe
      });

    function KJ(JJ) {
      return ZJ => {
        let cJ = ZJ.state.field(dJ, !1);
        return cJ && cJ.query.spec.valid ? JJ(ZJ, cJ) : UJ(ZJ)
      }
    }
    const lJ = KJ(((JJ, ZJ) => {
        let {
          query: cJ
        } = ZJ, {
          to: eJ
        } = JJ.state.selection.main, nJ = cJ.nextMatch(JJ.state, eJ, eJ);
        if (!nJ) return !1;
        let WJ = sJ.i.single(nJ.from, nJ.to),
          PJ = JJ.state.facet(AJ);
        return JJ.dispatch({
          selection: WJ,
          effects: [sZ(JJ, nJ), PJ.scrollToMatch(WJ.main, JJ)],
          userEvent: "select.search"
        }), XJ(JJ), !0
      })),
      NJ = KJ(((JJ, ZJ) => {
        let {
          query: cJ
        } = ZJ, {
          state: eJ
        } = JJ, {
          from: nJ
        } = eJ.selection.main, WJ = cJ.prevMatch(eJ, nJ, nJ);
        if (!WJ) return !1;
        let PJ = sJ.i.single(WJ.from, WJ.to),
          xJ = JJ.state.facet(AJ);
        return JJ.dispatch({
          selection: PJ,
          effects: [sZ(JJ, WJ), xJ.scrollToMatch(PJ.main, JJ)],
          userEvent: "select.search"
        }), XJ(JJ), !0
      })),
      yJ = KJ(((JJ, ZJ) => {
        let {
          query: cJ
        } = ZJ, eJ = cJ.matchAll(JJ.state, 1e3);
        return !(!eJ || !eJ.length) && (JJ.dispatch({
          selection: sJ.i.create(eJ.map((JJ => sJ.i.range(JJ.from, JJ.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      DJ = KJ(((JJ, ZJ) => {
        let {
          query: cJ
        } = ZJ, {
          state: nJ
        } = JJ, {
          from: WJ,
          to: PJ
        } = nJ.selection.main;
        if (nJ.readOnly) return !1;
        let xJ = cJ.nextMatch(nJ, WJ, WJ);
        if (!xJ) return !1;
        let FJ, iJ, hJ = xJ,
          SJ = [],
          RJ = [];
        hJ.from == WJ && hJ.to == PJ && (iJ = nJ.toText(cJ.getReplacement(hJ)), SJ.push({
          from: hJ.from,
          to: hJ.to,
          insert: iJ
        }), hJ = cJ.nextMatch(nJ, hJ.from, hJ.to), RJ.push(eJ.h.announce.of(nJ.phrase("replaced match on line $", nJ.doc.lineAt(WJ).number) + ".")));
        let CJ = JJ.state.changes(SJ);
        return hJ && (FJ = sJ.i.single(hJ.from, hJ.to).map(CJ), RJ.push(sZ(JJ, hJ)), RJ.push(nJ.facet(AJ).scrollToMatch(FJ.main, JJ))), JJ.dispatch({
          changes: CJ,
          selection: FJ,
          effects: RJ,
          userEvent: "input.replace"
        }), !0
      })),
      BJ = KJ(((JJ, ZJ) => {
        let {
          query: cJ
        } = ZJ;
        if (JJ.state.readOnly) return !1;
        let sJ = cJ.matchAll(JJ.state, 1e9).map((JJ => {
          let {
            from: ZJ,
            to: eJ
          } = JJ;
          return {
            from: ZJ,
            to: eJ,
            insert: cJ.getReplacement(JJ)
          }
        }));
        if (!sJ.length) return !1;
        let nJ = JJ.state.phrase("replaced $ matches", sJ.length) + ".";
        return JJ.dispatch({
          changes: sJ,
          effects: eJ.h.announce.of(nJ),
          userEvent: "input.replace.all"
        }), !0
      }));

    function rJ(JJ) {
      return JJ.state.facet(AJ).createPanel(JJ)
    }

    function mJ(JJ, ZJ) {
      var cJ, eJ, sJ, nJ, WJ;
      let PJ = JJ.selection.main,
        xJ = PJ.empty || PJ.to > PJ.from + 100 ? "" : JJ.sliceDoc(PJ.from, PJ.to);
      if (ZJ && !xJ) return ZJ;
      let FJ = JJ.facet(AJ);
      return new bJ({
        search: (null !== (cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.literal) && void 0 !== cJ ? cJ : FJ.literal) ? xJ : xJ.replace(/\n/g, "\\n"),
        caseSensitive: null !== (eJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.caseSensitive) && void 0 !== eJ ? eJ : FJ.caseSensitive,
        literal: null !== (sJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.literal) && void 0 !== sJ ? sJ : FJ.literal,
        regexp: null !== (nJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.regexp) && void 0 !== nJ ? nJ : FJ.regexp,
        wholeWord: null !== (WJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.wholeWord) && void 0 !== WJ ? WJ : FJ.wholeWord
      })
    }

    function fJ(JJ) {
      let ZJ = (0, eJ.z)(JJ, rJ);
      return ZJ && ZJ.dom.querySelector("[main-field]")
    }

    function XJ(JJ) {
      let ZJ = fJ(JJ);
      ZJ && ZJ == JJ.root.activeElement && ZJ.select()
    }
    const UJ = JJ => {
        let ZJ = JJ.state.field(dJ, !1);
        if (ZJ && ZJ.panel) {
          let cJ = fJ(JJ);
          if (cJ && cJ != JJ.root.activeElement) {
            let eJ = mJ(JJ.state, ZJ.query.spec);
            eJ.valid && JJ.dispatch({
              effects: GJ.of(eJ)
            }), cJ.focus(), cJ.select()
          }
        } else JJ.dispatch({
          effects: [kJ.of(!0), ZJ ? GJ.of(mJ(JJ.state, ZJ.query.spec)) : sJ.C.appendConfig.of(WZ)]
        });
        return !0
      },
      TJ = JJ => {
        let ZJ = JJ.state.field(dJ, !1);
        if (!ZJ || !ZJ.panel) return !1;
        let cJ = (0, eJ.z)(JJ, rJ);
        return cJ && cJ.dom.contains(JJ.root.activeElement) && JJ.focus(), JJ.dispatch({
          effects: kJ.of(!1)
        }), !0
      },
      oJ = [{
        key: "Mod-f",
        run: UJ,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: lJ,
        shift: NJ,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: lJ,
        shift: NJ,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: TJ,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: JJ => {
          let {
            state: ZJ,
            dispatch: cJ
          } = JJ, eJ = ZJ.selection;
          if (eJ.Mg.length > 1 || eJ.main.empty) return !1;
          let {
            from: nJ,
            to: WJ
          } = eJ.main, xJ = [], FJ = 0;
          for (let iJ = new PJ(ZJ.doc, ZJ.sliceDoc(nJ, WJ)); !iJ.next().done;) {
            if (xJ.length > 1e3) return !1;
            iJ.value.from == nJ && (FJ = xJ.length), xJ.push(sJ.i.range(iJ.value.from, iJ.value.to))
          }
          return cJ(ZJ.update({
            selection: sJ.i.create(xJ, FJ),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: JJ => {
          let {
            state: ZJ
          } = JJ, cJ = String(ZJ.doc.lineAt(JJ.state.selection.main.head).number), {
            close: nJ,
            result: WJ
          } = (0, eJ.ib)(JJ, {
            label: ZJ.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: cJ
            },
            focus: !0,
            submitLabel: ZJ.phrase("go")
          });
          return WJ.then((cJ => {
            let WJ = cJ && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(cJ.elements.line.value);
            if (!WJ) return void JJ.dispatch({
              effects: nJ
            });
            let PJ = ZJ.doc.lineAt(ZJ.selection.main.head),
              [, xJ, FJ, iJ, hJ] = WJ,
              SJ = iJ ? +iJ.slice(1) : 0,
              RJ = FJ ? +FJ : PJ.number;
            if (FJ && hJ) {
              let JJ = RJ / 100;
              xJ && (JJ = JJ * ("-" == xJ ? -1 : 1) + PJ.number / ZJ.doc.lines), RJ = Math.round(ZJ.doc.lines * JJ)
            } else FJ && xJ && (RJ = RJ * ("-" == xJ ? -1 : 1) + PJ.number);
            let CJ = ZJ.doc.line(Math.max(1, Math.min(ZJ.doc.lines, RJ))),
              tJ = sJ.i.cursor(CJ.from + Math.max(0, Math.min(SJ, CJ.length)));
            JJ.dispatch({
              effects: [nJ, eJ.h.scrollIntoView(tJ.from, {
                y: "center"
              })],
              selection: tJ
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: JJ => {
          let {
            state: ZJ,
            dispatch: cJ
          } = JJ, {
            Mg: nJ
          } = ZJ.selection;
          if (nJ.some((JJ => JJ.from === JJ.to))) return (JJ => {
            let {
              state: ZJ,
              dispatch: cJ
            } = JJ, {
              selection: eJ
            } = ZJ, nJ = sJ.i.create(eJ.Mg.map((JJ => ZJ.wordAt(JJ.head) || sJ.i.cursor(JJ.head))), eJ.mainIndex);
            return !nJ.eq(eJ) && (cJ(ZJ.update({
              selection: nJ
            })), !0)
          })({
            state: ZJ,
            dispatch: cJ
          });
          let WJ = ZJ.sliceDoc(nJ[0].from, nJ[0].to);
          if (ZJ.selection.Mg.some((JJ => ZJ.sliceDoc(JJ.from, JJ.to) != WJ))) return !1;
          let xJ = function(JJ, ZJ) {
            let {
              main: cJ,
              Mg: eJ
            } = JJ.selection, sJ = JJ.wordAt(cJ.head), nJ = sJ && sJ.from == cJ.from && sJ.to == cJ.to;
            for (let WJ = !1, xJ = new PJ(JJ.doc, ZJ, eJ[eJ.length - 1].to);;) {
              if (xJ.next(), !xJ.done) {
                if (WJ && eJ.some((JJ => JJ.from == xJ.value.from))) continue;
                if (nJ) {
                  let ZJ = JJ.wordAt(xJ.value.from);
                  if (!ZJ || ZJ.from != xJ.value.from || ZJ.to != xJ.value.to) continue
                }
                return xJ.value
              }
              if (WJ) return null;
              xJ = new PJ(JJ.doc, ZJ, 0, Math.max(0, eJ[eJ.length - 1].from - 1)), WJ = !0
            }
          }(ZJ, WJ);
          return !!xJ && (cJ(ZJ.update({
            selection: ZJ.selection.addRange(sJ.i.range(xJ.from, xJ.to), !1),
            effects: eJ.h.scrollIntoView(xJ.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class JZ {
      constructor(JJ) {
        this.view = JJ;
        let ZJ = this.query = JJ.state.field(dJ).query.spec;

        function cJ(JJ, ZJ, cJ) {
          return (0, nJ.b)("button", {
            class: "cm-button",
            name: JJ,
            onclick: ZJ,
            type: "button"
          }, cJ)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, nJ.b)("input", {
          value: ZJ.search,
          placeholder: ZZ(JJ, "Find"),
          "aria-label": ZZ(JJ, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, nJ.b)("input", {
          value: ZJ.replace,
          placeholder: ZZ(JJ, "Replace"),
          "aria-label": ZZ(JJ, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, nJ.b)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: ZJ.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, nJ.b)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: ZJ.regexp,
          onchange: this.commit
        }), this.wordField = (0, nJ.b)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: ZJ.wholeWord,
          onchange: this.commit
        }), this.dom = (0, nJ.b)("div", {
          onkeydown: JJ => this.keydown(JJ),
          class: "cm-search"
        }, [this.searchField, cJ("next", (() => lJ(JJ)), [ZZ(JJ, "next")]), cJ("prev", (() => NJ(JJ)), [ZZ(JJ, "previous")]), cJ("select", (() => yJ(JJ)), [ZZ(JJ, "all")]), (0, nJ.b)("label", null, [this.caseField, ZZ(JJ, "match case")]), (0, nJ.b)("label", null, [this.reField, ZZ(JJ, "regexp")]), (0, nJ.b)("label", null, [this.wordField, ZZ(JJ, "by word")]), ...JJ.state.readOnly ? [] : [(0, nJ.b)("br"), this.replaceField, cJ("replace", (() => DJ(JJ)), [ZZ(JJ, "replace")]), cJ("replaceAll", (() => BJ(JJ)), [ZZ(JJ, "replace all")])], (0, nJ.b)("button", {
          name: "close",
          onclick: () => TJ(JJ),
          "aria-label": ZZ(JJ, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let JJ = new bJ({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        JJ.eq(this.query) || (this.query = JJ, this.view.dispatch({
          effects: GJ.of(JJ)
        }))
      }
      keydown(JJ) {
        (0, eJ.fb)(this.view, JJ, "search-panel") ? JJ.preventDefault(): 13 == JJ.keyCode && JJ.target == this.searchField ? (JJ.preventDefault(), (JJ.shiftKey ? NJ : lJ)(this.view)) : 13 == JJ.keyCode && JJ.target == this.replaceField && (JJ.preventDefault(), DJ(this.view))
      }
      update(JJ) {
        for (let ZJ of JJ.transactions)
          for (let JJ of ZJ.effects) JJ.is(GJ) && !JJ.value.eq(this.query) && this.setQuery(JJ.value)
      }
      setQuery(JJ) {
        this.query = JJ, this.searchField.value = JJ.search, this.replaceField.value = JJ.replace, this.caseField.checked = JJ.caseSensitive, this.reField.checked = JJ.regexp, this.wordField.checked = JJ.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(AJ).top
      }
    }

    function ZZ(JJ, ZJ) {
      return JJ.state.phrase(ZJ)
    }
    const cZ = 30,
      eZ = /[\s\.,:;?!]/;

    function sZ(JJ, ZJ) {
      let {
        from: cJ,
        to: sJ
      } = ZJ, nJ = JJ.state.doc.lineAt(cJ), WJ = JJ.state.doc.lineAt(sJ).to, PJ = Math.max(nJ.from, cJ - cZ), xJ = Math.min(WJ, sJ + cZ), FJ = JJ.state.sliceDoc(PJ, xJ);
      if (PJ != nJ.from)
        for (let eJ = 0; eJ < cZ; eJ++)
          if (!eZ.test(FJ[eJ + 1]) && eZ.test(FJ[eJ])) {
            FJ = FJ.slice(eJ);
            break
          } if (xJ != WJ)
        for (let eJ = FJ.length - 1; eJ > FJ.length - cZ; eJ--)
          if (!eZ.test(FJ[eJ - 1]) && eZ.test(FJ[eJ])) {
            FJ = FJ.slice(0, eJ);
            break
          } return eJ.h.announce.of(`${JJ.state.phrase("current match")}. ${FJ} ${JJ.state.phrase("on line")} ${nJ.number}.`)
    }
    const nZ = eJ.h.baseTheme({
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
      WZ = [dJ, sJ.q.low(OJ), nZ]
  },
  53896: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => VJ,
      g: () => FZ,
      h: () => as,
      i: () => iW,
      k: () => XZ,
      m: () => zJ,
      o: () => Vn,
      r: () => Ts,
      v: () => Pn,
      z: () => ZW,
      C: () => Un,
      G: () => tW,
      N: () => In,
      J: () => dW,
      Q: () => gn,
      S: () => Xn,
      W: () => Ms,
      Z: () => QW,
      bb: () => BZ,
      db: () => bn,
      eb: () => vn,
      fb: () => Os,
      ib: () => WW,
      jb: () => nW,
      kb: () => yn
    });
    for (var eJ = cJ(53892), sJ = cJ(53900), nJ = {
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
      }, WJ = {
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
      }, PJ = "undefined" != typeof navigator && /Mac/.test(navigator.platform), xJ = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), FJ = 0; FJ < 10; FJ++) nJ[48 + FJ] = nJ[96 + FJ] = String(FJ);
    for (FJ = 1; FJ <= 24; FJ++) nJ[FJ + 111] = "F" + FJ;
    for (FJ = 65; FJ <= 90; FJ++) nJ[FJ] = String.fromCharCode(FJ + 32), WJ[FJ] = String.fromCharCode(FJ);
    for (var iJ in nJ) WJ.hasOwnProperty(iJ) || (WJ[iJ] = nJ[iJ]);
    var hJ = cJ(53905);
    let SJ = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      RJ = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const CJ = /Edge\/(\d+)/.exec(SJ.userAgent),
      tJ = /MSIE \d/.test(SJ.userAgent),
      gJ = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(SJ.userAgent),
      pJ = !!(tJ || gJ || CJ),
      qJ = !pJ && /gecko\/(\d+)/i.test(SJ.userAgent),
      jJ = !pJ && /Chrome\/(\d+)/.exec(SJ.userAgent),
      IJ = "webkitFontSmoothing" in RJ.documentElement.style,
      wJ = !pJ && /Apple Computer/.test(SJ.vendor),
      LJ = wJ && (/Mobile\/\w+/.test(SJ.userAgent) || SJ.maxTouchPoints > 2);
    var AJ = {
      mac: LJ || /Mac/.test(SJ.platform),
      windows: /Win/.test(SJ.platform),
      linux: /Linux|X11/.test(SJ.platform),
      ie: pJ,
      ie_version: tJ ? RJ.documentMode || 6 : gJ ? +gJ[1] : CJ ? +CJ[1] : 0,
      gecko: qJ,
      gecko_version: qJ ? +(/Firefox\/(\d+)/.exec(SJ.userAgent) || [0, 0])[1] : 0,
      chrome: !!jJ,
      chrome_version: jJ ? +jJ[1] : 0,
      ios: LJ,
      android: /Android\b/.test(SJ.userAgent),
      webkit: IJ,
      webkit_version: IJ ? +(/\bAppleWebKit\/(\d+)/.exec(SJ.userAgent) || [0, 0])[1] : 0,
      safari: wJ,
      safari_version: wJ ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(SJ.userAgent) || [0, 0])[1] : 0,
      tabSize: null != RJ.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function bJ(JJ, ZJ) {
      for (let cJ in JJ) "class" == cJ && ZJ.class ? ZJ.class += " " + JJ.class : "style" == cJ && ZJ.style ? ZJ.style += ";" + JJ.style : ZJ[cJ] = JJ[cJ];
      return ZJ
    }
    const EJ = Object.create(null);

    function HJ(JJ, ZJ, cJ) {
      if (JJ == ZJ) return !0;
      JJ || (JJ = EJ), ZJ || (ZJ = EJ);
      let eJ = Object.keys(JJ),
        sJ = Object.keys(ZJ);
      if (eJ.length - (cJ && eJ.indexOf(cJ) > -1 ? 1 : 0) != sJ.length - (cJ && sJ.indexOf(cJ) > -1 ? 1 : 0)) return !1;
      for (let nJ of eJ)
        if (nJ != cJ && (-1 == sJ.indexOf(nJ) || JJ[nJ] !== ZJ[nJ])) return !1;
      return !0
    }

    function aJ(JJ, ZJ, cJ) {
      let eJ = !1;
      if (ZJ)
        for (let sJ in ZJ) cJ && sJ in cJ || (eJ = !0, "style" == sJ ? JJ.style.cssText = "" : JJ.removeAttribute(sJ));
      if (cJ)
        for (let sJ in cJ) ZJ && ZJ[sJ] == cJ[sJ] || (eJ = !0, "style" == sJ ? JJ.style.cssText = cJ[sJ] : JJ.setAttribute(sJ, cJ[sJ]));
      return eJ
    }

    function vJ(JJ) {
      let ZJ = Object.create(null);
      for (let cJ = 0; cJ < JJ.attributes.length; cJ++) {
        let eJ = JJ.attributes[cJ];
        ZJ[eJ.name] = eJ.value
      }
      return ZJ
    }
    class zJ {
      eq(JJ) {
        return !1
      }
      updateDOM(JJ, ZJ, cJ) {
        return !1
      }
      compare(JJ) {
        return this == JJ || this.constructor == JJ.constructor && this.eq(JJ)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(JJ) {
        return !0
      }
      coordsAt(JJ, ZJ, cJ) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(JJ) {}
    }
    var QJ = function(JJ) {
      return JJ[JJ.Text = 0] = "Text", JJ[JJ.WidgetBefore = 1] = "WidgetBefore", JJ[JJ.WidgetAfter = 2] = "WidgetAfter", JJ[JJ.WidgetRange = 3] = "WidgetRange", JJ
    }(QJ || (QJ = {}));
    class VJ extends eJ.y {
      constructor(JJ, ZJ, cJ, eJ) {
        super(), this.startSide = JJ, this.endSide = ZJ, this.widget = cJ, this.spec = eJ
      }
      get heightRelevant() {
        return !1
      }
      static mark(JJ) {
        return new GJ(JJ)
      }
      static widget(JJ) {
        let ZJ = Math.max(-1e4, Math.min(1e4, JJ.side || 0)),
          cJ = !!JJ.block;
        return ZJ += cJ && !JJ.inlineOrder ? ZJ > 0 ? 3e8 : -4e8 : ZJ > 0 ? 1e8 : -1e8, new dJ(JJ, ZJ, ZJ, cJ, JJ.widget || null, !1)
      }
      static replace(JJ) {
        let ZJ, cJ, eJ = !!JJ.block;
        if (JJ.isBlockGap) ZJ = -5e8, cJ = 4e8;
        else {
          let {
            start: sJ,
            end: nJ
          } = MJ(JJ, eJ);
          ZJ = (sJ ? eJ ? -3e8 : -1 : 5e8) - 1, cJ = 1 + (nJ ? eJ ? 2e8 : 1 : -6e8)
        }
        return new dJ(JJ, ZJ, cJ, eJ, JJ.widget || null, !0)
      }
      static line(JJ) {
        return new kJ(JJ)
      }
      static set(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return eJ.x.of(JJ, ZJ)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    VJ.none = eJ.x.empty;
    class GJ extends VJ {
      constructor(JJ) {
        let {
          start: ZJ,
          end: cJ
        } = MJ(JJ);
        super(ZJ ? -1 : 5e8, cJ ? 1 : -6e8, null, JJ), this.tagName = JJ.tagName || "span", this.attrs = JJ.class && JJ.attributes ? bJ(JJ.attributes, {
          class: JJ.class
        }) : JJ.class ? {
          class: JJ.class
        } : JJ.attributes || EJ
      }
      eq(JJ) {
        return this == JJ || JJ instanceof GJ && this.tagName == JJ.tagName && HJ(this.attrs, JJ.attrs)
      }
      range(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ;
        if (JJ >= ZJ) throw new RangeError("Mark decorations may not be empty");
        return super.range(JJ, ZJ)
      }
    }
    GJ.prototype.point = !1;
    class kJ extends VJ {
      constructor(JJ) {
        super(-2e8, -2e8, null, JJ)
      }
      eq(JJ) {
        return JJ instanceof kJ && this.spec.class == JJ.spec.class && HJ(this.spec.attributes, JJ.spec.attributes)
      }
      range(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ;
        if (ZJ != JJ) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(JJ, ZJ)
      }
    }
    kJ.prototype.mapMode = eJ.p.TrackBefore, kJ.prototype.point = !0;
    class dJ extends VJ {
      constructor(JJ, ZJ, cJ, sJ, nJ, WJ) {
        super(ZJ, cJ, nJ, JJ), this.block = sJ, this.isReplace = WJ, this.mapMode = sJ ? ZJ <= 0 ? eJ.p.TrackBefore : eJ.p.TrackAfter : eJ.p.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? QJ.WidgetRange : this.startSide <= 0 ? QJ.WidgetBefore : QJ.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(JJ) {
        return JJ instanceof dJ && (ZJ = this.widget, cJ = JJ.widget, ZJ == cJ || !!(ZJ && cJ && ZJ.compare(cJ))) && this.block == JJ.block && this.startSide == JJ.startSide && this.endSide == JJ.endSide;
        var ZJ, cJ
      }
      range(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ;
        if (this.isReplace && (JJ > ZJ || JJ == ZJ && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && ZJ != JJ) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(JJ, ZJ)
      }
    }

    function MJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: cJ,
          inclusiveEnd: eJ
        } = JJ;
      return null == cJ && (cJ = JJ.inclusive), null == eJ && (eJ = JJ.inclusive), {
        start: null !== cJ && void 0 !== cJ ? cJ : ZJ,
        end: null !== eJ && void 0 !== eJ ? eJ : ZJ
      }
    }

    function YJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sJ = cJ.length - 1;
      sJ >= 0 && cJ[sJ] + eJ >= JJ ? cJ[sJ] = Math.max(cJ[sJ], ZJ) : cJ.push(JJ, ZJ)
    }
    dJ.prototype.point = !0;
    class uJ extends eJ.y {
      constructor(JJ, ZJ) {
        super(), this.tagName = JJ, this.attributes = ZJ
      }
      eq(JJ) {
        return JJ == this || JJ instanceof uJ && this.tagName == JJ.tagName && HJ(this.attributes, JJ.attributes)
      }
      static create(JJ) {
        return new uJ(JJ.tagName, JJ.attributes || EJ)
      }
      static set(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return eJ.x.of(JJ, ZJ)
      }
    }

    function OJ(JJ) {
      let ZJ;
      return ZJ = 11 == JJ.nodeType ? JJ.getSelection ? JJ : JJ.ownerDocument : JJ, ZJ.getSelection()
    }

    function KJ(JJ, ZJ) {
      return !!ZJ && (JJ == ZJ || JJ.contains(1 != ZJ.nodeType ? ZJ.parentNode : ZJ))
    }

    function lJ(JJ, ZJ) {
      if (!ZJ.anchorNode) return !1;
      try {
        return KJ(JJ, ZJ.anchorNode)
      } catch (cJ) {
        return !1
      }
    }

    function NJ(JJ) {
      return 3 == JJ.nodeType ? eZ(JJ, 0, JJ.nodeValue.length).getClientRects() : 1 == JJ.nodeType ? JJ.getClientRects() : []
    }

    function yJ(JJ, ZJ, cJ, eJ) {
      return !!cJ && (rJ(JJ, ZJ, cJ, eJ, -1) || rJ(JJ, ZJ, cJ, eJ, 1))
    }

    function DJ(JJ) {
      for (var ZJ = 0;; ZJ++)
        if (!(JJ = JJ.previousSibling)) return ZJ
    }

    function BJ(JJ) {
      return 1 == JJ.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(JJ.nodeName)
    }

    function rJ(JJ, ZJ, cJ, eJ, sJ) {
      for (;;) {
        if (JJ == cJ && ZJ == eJ) return !0;
        if (ZJ == (sJ < 0 ? 0 : mJ(JJ))) {
          if ("DIV" == JJ.nodeName) return !1;
          let cJ = JJ.parentNode;
          if (!cJ || 1 != cJ.nodeType) return !1;
          ZJ = DJ(JJ) + (sJ < 0 ? 0 : 1), JJ = cJ
        } else {
          if (1 != JJ.nodeType) return !1;
          if (1 == (JJ = JJ.childNodes[ZJ + (sJ < 0 ? -1 : 0)]).nodeType && "false" == JJ.contentEditable) return !1;
          ZJ = sJ < 0 ? mJ(JJ) : 0
        }
      }
    }

    function mJ(JJ) {
      return 3 == JJ.nodeType ? JJ.nodeValue.length : JJ.childNodes.length
    }

    function fJ(JJ, ZJ) {
      let cJ = ZJ ? JJ.left : JJ.right;
      return {
        left: cJ,
        right: cJ,
        top: JJ.top,
        bottom: JJ.bottom
      }
    }

    function XJ(JJ) {
      let ZJ = JJ.visualViewport;
      return ZJ ? {
        left: 0,
        right: ZJ.width,
        top: 0,
        bottom: ZJ.height
      } : {
        left: 0,
        right: JJ.innerWidth,
        top: 0,
        bottom: JJ.innerHeight
      }
    }

    function UJ(JJ, ZJ) {
      let cJ = ZJ.width / JJ.offsetWidth,
        eJ = ZJ.height / JJ.offsetHeight;
      return (cJ > .995 && cJ < 1.005 || !isFinite(cJ) || Math.abs(ZJ.width - JJ.offsetWidth) < 1) && (cJ = 1), (eJ > .995 && eJ < 1.005 || !isFinite(eJ) || Math.abs(ZJ.height - JJ.offsetHeight) < 1) && (eJ = 1), {
        scaleX: cJ,
        scaleY: eJ
      }
    }

    function TJ(JJ) {
      let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        cJ = JJ.ownerDocument,
        eJ = null,
        sJ = null;
      for (let nJ = JJ.parentNode; nJ && (nJ != cJ.body && (ZJ && !eJ || !sJ));)
        if (1 == nJ.nodeType) !sJ && nJ.scrollHeight > nJ.clientHeight && (sJ = nJ), ZJ && !eJ && nJ.scrollWidth > nJ.clientWidth && (eJ = nJ), nJ = nJ.assignedSlot || nJ.parentNode;
        else {
          if (11 != nJ.nodeType) break;
          nJ = nJ.host
        } return {
        x: eJ,
        y: sJ
      }
    }
    uJ.prototype.startSide = uJ.prototype.endSide = -1;
    class oJ {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(JJ) {
        return this.anchorNode == JJ.anchorNode && this.anchorOffset == JJ.anchorOffset && this.focusNode == JJ.focusNode && this.focusOffset == JJ.focusOffset
      }
      setRange(JJ) {
        let {
          anchorNode: ZJ,
          focusNode: cJ
        } = JJ;
        this.set(ZJ, Math.min(JJ.anchorOffset, ZJ ? mJ(ZJ) : 0), cJ, Math.min(JJ.focusOffset, cJ ? mJ(cJ) : 0))
      }
      set(JJ, ZJ, cJ, eJ) {
        this.anchorNode = JJ, this.anchorOffset = ZJ, this.focusNode = cJ, this.focusOffset = eJ
      }
    }
    let JZ, ZZ = null;

    function cZ(JJ) {
      if (JJ.setActive) return JJ.setActive();
      if (ZZ) return JJ.focus(ZZ);
      let ZJ = [];
      for (let cJ = JJ; cJ && (ZJ.push(cJ, cJ.scrollTop, cJ.scrollLeft), cJ != cJ.ownerDocument); cJ = cJ.parentNode);
      if (JJ.focus(null == ZZ ? {
          get preventScroll() {
            return ZZ = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !ZZ) {
        ZZ = !1;
        for (let JJ = 0; JJ < ZJ.length;) {
          let cJ = ZJ[JJ++],
            eJ = ZJ[JJ++],
            sJ = ZJ[JJ++];
          cJ.scrollTop != eJ && (cJ.scrollTop = eJ), cJ.scrollLeft != sJ && (cJ.scrollLeft = sJ)
        }
      }
    }

    function eZ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZJ,
        eJ = JZ || (JZ = document.createRange());
      return eJ.setEnd(JJ, cJ), eJ.setStart(JJ, ZJ), eJ
    }

    function sZ(JJ, ZJ, cJ, eJ) {
      let sJ = {
        key: ZJ,
        code: ZJ,
        keyCode: cJ,
        which: cJ,
        cancelable: !0
      };
      eJ && ({
        altKey: sJ.altKey,
        ctrlKey: sJ.ctrlKey,
        shiftKey: sJ.shiftKey,
        metaKey: sJ.metaKey
      } = eJ);
      let nJ = new KeyboardEvent("keydown", sJ);
      nJ.synthetic = !0, JJ.dispatchEvent(nJ);
      let WJ = new KeyboardEvent("keyup", sJ);
      return WJ.synthetic = !0, JJ.dispatchEvent(WJ), nJ.defaultPrevented || WJ.defaultPrevented
    }

    function nZ(JJ) {
      return JJ instanceof Window ? JJ.pageYOffset > Math.max(0, JJ.document.documentElement.scrollHeight - JJ.innerHeight - 4) : JJ.scrollTop > Math.max(1, JJ.scrollHeight - JJ.clientHeight - 4)
    }

    function WZ(JJ, ZJ) {
      for (let cJ = JJ, eJ = ZJ;;) {
        if (3 == cJ.nodeType && eJ > 0) return {
          node: cJ,
          offset: eJ
        };
        if (1 == cJ.nodeType && eJ > 0) {
          if ("false" == cJ.contentEditable) return null;
          cJ = cJ.childNodes[eJ - 1], eJ = mJ(cJ)
        } else {
          if (!cJ.parentNode || BJ(cJ)) return null;
          eJ = DJ(cJ), cJ = cJ.parentNode
        }
      }
    }

    function PZ(JJ, ZJ) {
      for (let cJ = JJ, eJ = ZJ;;) {
        if (3 == cJ.nodeType && eJ < cJ.nodeValue.length) return {
          node: cJ,
          offset: eJ
        };
        if (1 == cJ.nodeType && eJ < cJ.childNodes.length) {
          if ("false" == cJ.contentEditable) return null;
          cJ = cJ.childNodes[eJ], eJ = 0
        } else {
          if (!cJ.parentNode || BJ(cJ)) return null;
          eJ = DJ(cJ) + 1, cJ = cJ.parentNode
        }
      }
    }
    AJ.safari && AJ.safari_version >= 26 && (ZZ = !1);
    class xZ {
      constructor(JJ, ZJ) {
        let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = JJ, this.offset = ZJ, this.precise = cJ
      }
      static before(JJ, ZJ) {
        return new xZ(JJ.parentNode, DJ(JJ), ZJ)
      }
      static after(JJ, ZJ) {
        return new xZ(JJ.parentNode, DJ(JJ) + 1, ZJ)
      }
    }
    var FZ = function(JJ) {
      return JJ[JJ.LTR = 0] = "LTR", JJ[JJ.RTL = 1] = "RTL", JJ
    }(FZ || (FZ = {}));
    const iZ = FZ.LTR,
      hZ = FZ.RTL;

    function SZ(JJ) {
      let ZJ = [];
      for (let cJ = 0; cJ < JJ.length; cJ++) ZJ.push(1 << +JJ[cJ]);
      return ZJ
    }
    const RZ = SZ("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      CZ = SZ("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      tZ = Object.create(null),
      gZ = [];
    for (let MW of ["()", "[]", "{}"]) {
      let JJ = MW.charCodeAt(0),
        ZJ = MW.charCodeAt(1);
      tZ[JJ] = ZJ, tZ[ZJ] = -JJ
    }

    function pZ(JJ) {
      return JJ <= 247 ? RZ[JJ] : 1424 <= JJ && JJ <= 1524 ? 2 : 1536 <= JJ && JJ <= 1785 ? CZ[JJ - 1536] : 1774 <= JJ && JJ <= 2220 ? 4 : 8192 <= JJ && JJ <= 8204 ? 256 : 64336 <= JJ && JJ <= 65023 ? 4 : 1
    }
    const qZ = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class jZ {
      get dir() {
        return this.level % 2 ? hZ : iZ
      }
      constructor(JJ, ZJ, cJ) {
        this.from = JJ, this.to = ZJ, this.level = cJ
      }
      side(JJ, ZJ) {
        return this.dir == ZJ == JJ ? this.to : this.from
      }
      forward(JJ, ZJ) {
        return JJ == (this.dir == ZJ)
      }
      static find(JJ, ZJ, cJ, eJ) {
        let sJ = -1;
        for (let nJ = 0; nJ < JJ.length; nJ++) {
          let WJ = JJ[nJ];
          if (WJ.from <= ZJ && WJ.to >= ZJ) {
            if (WJ.level == cJ) return nJ;
            (sJ < 0 || (0 != eJ ? eJ < 0 ? WJ.from < ZJ : WJ.to > ZJ : JJ[sJ].level > WJ.level)) && (sJ = nJ)
          }
        }
        if (sJ < 0) throw new RangeError("Index out of range");
        return sJ
      }
    }

    function IZ(JJ, ZJ) {
      if (JJ.length != ZJ.length) return !1;
      for (let cJ = 0; cJ < JJ.length; cJ++) {
        let eJ = JJ[cJ],
          sJ = ZJ[cJ];
        if (eJ.from != sJ.from || eJ.to != sJ.to || eJ.direction != sJ.direction || !IZ(eJ.inner, sJ.inner)) return !1
      }
      return !0
    }
    const wZ = [];

    function LZ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      let PJ = eJ % 2 ? 2 : 1;
      if (eJ % 2 == sJ % 2)
        for (let xJ = ZJ, FJ = 0; xJ < cJ;) {
          let ZJ = !0,
            iJ = !1;
          if (FJ == nJ.length || xJ < nJ[FJ].from) {
            let JJ = wZ[xJ];
            JJ != PJ && (ZJ = !1, iJ = 16 == JJ)
          }
          let hJ = ZJ || 1 != PJ ? null : [],
            SJ = ZJ ? eJ : eJ + 1,
            RJ = xJ;
          JJ: for (;;)
            if (FJ < nJ.length && RJ == nJ[FJ].from) {
              if (iJ) break JJ;
              let CJ = nJ[FJ];
              if (!ZJ)
                for (let JJ = CJ.to, ZJ = FJ + 1;;) {
                  if (JJ == cJ) break JJ;
                  if (!(ZJ < nJ.length && nJ[ZJ].from == JJ)) {
                    if (wZ[JJ] == PJ) break JJ;
                    break
                  }
                  JJ = nJ[ZJ++].to
                }
              if (FJ++, hJ) hJ.push(CJ);
              else {
                CJ.from > xJ && WJ.push(new jZ(xJ, CJ.from, SJ)), AZ(JJ, CJ.direction == iZ != !(SJ % 2) ? eJ + 1 : eJ, sJ, CJ.inner, CJ.from, CJ.to, WJ), xJ = CJ.to
              }
              RJ = CJ.to
            } else {
              if (RJ == cJ || (ZJ ? wZ[RJ] != PJ : wZ[RJ] == PJ)) break;
              RJ++
            } hJ ? LZ(JJ, xJ, RJ, eJ + 1, sJ, hJ, WJ) : xJ < RJ && WJ.push(new jZ(xJ, RJ, SJ)), xJ = RJ
        } else
          for (let xJ = cJ, FJ = nJ.length; xJ > ZJ;) {
            let cJ = !0,
              iJ = !1;
            if (!FJ || xJ > nJ[FJ - 1].to) {
              let JJ = wZ[xJ - 1];
              JJ != PJ && (cJ = !1, iJ = 16 == JJ)
            }
            let hJ = cJ || 1 != PJ ? null : [],
              SJ = cJ ? eJ : eJ + 1,
              RJ = xJ;
            JJ: for (;;)
              if (FJ && RJ == nJ[FJ - 1].to) {
                if (iJ) break JJ;
                let CJ = nJ[--FJ];
                if (!cJ)
                  for (let JJ = CJ.from, cJ = FJ;;) {
                    if (JJ == ZJ) break JJ;
                    if (!cJ || nJ[cJ - 1].to != JJ) {
                      if (wZ[JJ - 1] == PJ) break JJ;
                      break
                    }
                    JJ = nJ[--cJ].from
                  }
                if (hJ) hJ.push(CJ);
                else {
                  CJ.to < xJ && WJ.push(new jZ(CJ.to, xJ, SJ)), AZ(JJ, CJ.direction == iZ != !(SJ % 2) ? eJ + 1 : eJ, sJ, CJ.inner, CJ.from, CJ.to, WJ), xJ = CJ.from
                }
                RJ = CJ.from
              } else {
                if (RJ == ZJ || (cJ ? wZ[RJ - 1] != PJ : wZ[RJ - 1] == PJ)) break;
                RJ--
              } hJ ? LZ(JJ, RJ, xJ, eJ + 1, sJ, hJ, WJ) : RJ < xJ && WJ.push(new jZ(RJ, xJ, SJ)), xJ = RJ
          }
    }

    function AZ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      let PJ = ZJ % 2 ? 2 : 1;
      ! function(JJ, ZJ, cJ, eJ, sJ) {
        for (let nJ = 0; nJ <= eJ.length; nJ++) {
          let WJ = nJ ? eJ[nJ - 1].to : ZJ,
            PJ = nJ < eJ.length ? eJ[nJ].from : cJ,
            xJ = nJ ? 256 : sJ;
          for (let ZJ = WJ, cJ = xJ, eJ = xJ; ZJ < PJ; ZJ++) {
            let sJ = pZ(JJ.charCodeAt(ZJ));
            512 == sJ ? sJ = cJ : 8 == sJ && 4 == eJ && (sJ = 16), wZ[ZJ] = 4 == sJ ? 2 : sJ, 7 & sJ && (eJ = sJ), cJ = sJ
          }
          for (let JJ = WJ, ZJ = xJ, eJ = xJ; JJ < PJ; JJ++) {
            let sJ = wZ[JJ];
            if (128 == sJ) JJ < PJ - 1 && ZJ == wZ[JJ + 1] && 24 & ZJ ? sJ = wZ[JJ] = ZJ : wZ[JJ] = 256;
            else if (64 == sJ) {
              let sJ = JJ + 1;
              for (; sJ < PJ && 64 == wZ[sJ];) sJ++;
              let nJ = JJ && 8 == ZJ || sJ < cJ && 8 == wZ[sJ] ? 1 == eJ ? 1 : 8 : 256;
              for (let ZJ = JJ; ZJ < sJ; ZJ++) wZ[ZJ] = nJ;
              JJ = sJ - 1
            } else 8 == sJ && 1 == eJ && (wZ[JJ] = 1);
            ZJ = sJ, 7 & sJ && (eJ = sJ)
          }
        }
      }(JJ, sJ, nJ, eJ, PJ),
      function(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = 1 == sJ ? 2 : 1;
        for (let WJ = 0, PJ = 0, xJ = 0; WJ <= eJ.length; WJ++) {
          let FJ = WJ ? eJ[WJ - 1].to : ZJ,
            iJ = WJ < eJ.length ? eJ[WJ].from : cJ;
          for (let ZJ, cJ, eJ, WJ = FJ; WJ < iJ; WJ++)
            if (cJ = tZ[ZJ = JJ.charCodeAt(WJ)])
              if (cJ < 0) {
                for (let JJ = PJ - 3; JJ >= 0; JJ -= 3)
                  if (gZ[JJ + 1] == -cJ) {
                    let ZJ = gZ[JJ + 2],
                      cJ = 2 & ZJ ? sJ : 4 & ZJ ? 1 & ZJ ? nJ : sJ : 0;
                    cJ && (wZ[WJ] = wZ[gZ[JJ]] = cJ), PJ = JJ;
                    break
                  }
              } else {
                if (189 == gZ.length) break;
                gZ[PJ++] = WJ, gZ[PJ++] = ZJ, gZ[PJ++] = xJ
              }
          else if (2 == (eJ = wZ[WJ]) || 1 == eJ) {
            let JJ = eJ == sJ;
            xJ = JJ ? 0 : 1;
            for (let ZJ = PJ - 3; ZJ >= 0; ZJ -= 3) {
              let cJ = gZ[ZJ + 2];
              if (2 & cJ) break;
              if (JJ) gZ[ZJ + 2] |= 2;
              else {
                if (4 & cJ) break;
                gZ[ZJ + 2] |= 4
              }
            }
          }
        }
      }(JJ, sJ, nJ, eJ, PJ),
      function(JJ, ZJ, cJ, eJ) {
        for (let sJ = 0, nJ = eJ; sJ <= cJ.length; sJ++) {
          let WJ = sJ ? cJ[sJ - 1].to : JJ,
            PJ = sJ < cJ.length ? cJ[sJ].from : ZJ;
          for (let xJ = WJ; xJ < PJ;) {
            let WJ = wZ[xJ];
            if (256 == WJ) {
              let WJ = xJ + 1;
              for (;;)
                if (WJ == PJ) {
                  if (sJ == cJ.length) break;
                  WJ = cJ[sJ++].to, PJ = sJ < cJ.length ? cJ[sJ].from : ZJ
                } else {
                  if (256 != wZ[WJ]) break;
                  WJ++
                } let FJ = 1 == nJ,
                iJ = FJ == (1 == (WJ < ZJ ? wZ[WJ] : eJ)) ? FJ ? 1 : 2 : eJ;
              for (let ZJ = WJ, eJ = sJ, nJ = eJ ? cJ[eJ - 1].to : JJ; ZJ > xJ;) ZJ == nJ && (ZJ = cJ[--eJ].from, nJ = eJ ? cJ[eJ - 1].to : JJ), wZ[--ZJ] = iJ;
              xJ = WJ
            } else nJ = WJ, xJ++
          }
        }
      }(sJ, nJ, eJ, PJ), LZ(JJ, sJ, nJ, ZJ, cJ, eJ, WJ)
    }

    function bZ(JJ, ZJ, cJ) {
      if (!JJ) return [new jZ(0, 0, ZJ == hZ ? 1 : 0)];
      if (ZJ == iZ && !cJ.length && !qZ.test(JJ)) return EZ(JJ.length);
      if (cJ.length)
        for (; JJ.length > wZ.length;) wZ[wZ.length] = 256;
      let eJ = [],
        sJ = ZJ == iZ ? 0 : 1;
      return AZ(JJ, sJ, sJ, cJ, 0, JJ.length, eJ), eJ
    }

    function EZ(JJ) {
      return [new jZ(0, JJ, 0)]
    }
    let HZ = "";

    function aZ(JJ, ZJ, cJ, sJ, nJ) {
      var WJ;
      let PJ = sJ.head - JJ.from,
        xJ = jZ.find(ZJ, PJ, null !== (WJ = sJ.bidiLevel) && void 0 !== WJ ? WJ : -1, sJ.assoc),
        FJ = ZJ[xJ],
        iJ = FJ.side(nJ, cJ);
      if (PJ == iJ) {
        let JJ = xJ += nJ ? 1 : -1;
        if (JJ < 0 || JJ >= ZJ.length) return null;
        FJ = ZJ[xJ = JJ], PJ = FJ.side(!nJ, cJ), iJ = FJ.side(nJ, cJ)
      }
      let hJ = (0, eJ.Z)(JJ.text, PJ, FJ.forward(nJ, cJ));
      (hJ < FJ.from || hJ > FJ.to) && (hJ = iJ), HZ = JJ.text.slice(Math.min(PJ, hJ), Math.max(PJ, hJ));
      let SJ = xJ == (nJ ? ZJ.length - 1 : 0) ? null : ZJ[xJ + (nJ ? 1 : -1)];
      return SJ && hJ == iJ && SJ.level + (nJ ? 0 : 1) < FJ.level ? eJ.i.cursor(SJ.side(!nJ, cJ) + JJ.from, SJ.forward(nJ, cJ) ? 1 : -1, SJ.level) : eJ.i.cursor(hJ + JJ.from, FJ.forward(nJ, cJ) ? -1 : 1, FJ.level)
    }

    function vZ(JJ, ZJ, cJ) {
      for (let eJ = ZJ; eJ < cJ; eJ++) {
        let ZJ = pZ(JJ.charCodeAt(eJ));
        if (1 == ZJ) return iZ;
        if (2 == ZJ || 4 == ZJ) return hZ
      }
      return iZ
    }
    const zZ = eJ.l.define(),
      QZ = eJ.l.define(),
      VZ = eJ.l.define(),
      GZ = eJ.l.define(),
      kZ = eJ.l.define(),
      dZ = eJ.l.define(),
      MZ = eJ.l.define(),
      YZ = eJ.l.define(),
      uZ = eJ.l.define(),
      OZ = eJ.l.define({
        combine: JJ => JJ.some((JJ => JJ))
      }),
      KZ = eJ.l.define({
        combine: JJ => JJ.some((JJ => JJ))
      }),
      lZ = eJ.l.define();
    class NZ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = JJ, this.y = ZJ, this.x = cJ, this.yMargin = eJ, this.xMargin = sJ, this.isSnapshot = nJ
      }
      map(JJ) {
        return JJ.empty ? this : new NZ(this.range.map(JJ), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(JJ) {
        return this.range.to <= JJ.doc.length ? this : new NZ(eJ.i.cursor(JJ.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const yZ = eJ.C.define({
        map: (JJ, ZJ) => JJ.map(ZJ)
      }),
      DZ = eJ.C.define();

    function BZ(JJ, ZJ, cJ) {
      let eJ = JJ.facet(GZ);
      eJ.length ? eJ[0](ZJ) : window.onerror && window.onerror(String(ZJ), cJ, void 0, void 0, ZJ) || (cJ ? console.error(cJ + ":", ZJ) : console.error(ZJ))
    }
    const rZ = eJ.l.define({
      combine: JJ => !JJ.length || JJ[0]
    });
    let mZ = 0;
    const fZ = eJ.l.define({
      combine: JJ => JJ.filter(((ZJ, cJ) => {
        for (let eJ = 0; eJ < cJ; eJ++)
          if (JJ[eJ].plugin == ZJ.plugin) return !1;
        return !0
      }))
    });
    class XZ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        this.id = JJ, this.create = ZJ, this.domEventHandlers = cJ, this.domEventObservers = eJ, this.baseExtensions = sJ(this), this.extension = this.baseExtensions.concat(fZ.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(JJ) {
        return this.baseExtensions.concat(fZ.of({
          plugin: this,
          arg: JJ
        }))
      }
      static define(JJ, ZJ) {
        const {
          eventHandlers: cJ,
          eventObservers: eJ,
          provide: sJ,
          qe: nJ
        } = ZJ || {};
        return new XZ(mZ++, JJ, cJ, eJ, (JJ => {
          let ZJ = [];
          return nJ && ZJ.push(Jc.of((ZJ => {
            let cJ = ZJ.plugin(JJ);
            return cJ ? nJ(cJ) : VJ.none
          }))), sJ && ZJ.push(sJ(JJ)), ZJ
        }))
      }
      static fromClass(JJ, ZJ) {
        return XZ.define(((ZJ, cJ) => new JJ(ZJ, cJ)), ZJ)
      }
    }
    class UZ {
      constructor(JJ) {
        this.spec = JJ, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(JJ) {
        if (this.value) {
          if (this.mustUpdate) {
            let JJ = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(JJ)
            } catch (ZJ) {
              if (BZ(JJ.state, ZJ, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (cJ) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(JJ, this.spec.arg)
        } catch (ZJ) {
          BZ(JJ.state, ZJ, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(JJ) {
        var ZJ;
        if (null === (ZJ = this.value) || void 0 === ZJ ? void 0 : ZJ.destroy) try {
          this.value.destroy()
        } catch (cJ) {
          BZ(JJ.state, cJ, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const TZ = eJ.l.define(),
      oZ = eJ.l.define(),
      Jc = eJ.l.define(),
      Zc = eJ.l.define(),
      cc = eJ.l.define(),
      ec = eJ.l.define(),
      sc = eJ.l.define();

    function nc(JJ, ZJ) {
      let cJ = JJ.state.facet(sc);
      if (!cJ.length) return cJ;
      let sJ = cJ.map((ZJ => ZJ instanceof Function ? ZJ(JJ) : ZJ)),
        nJ = [];
      return eJ.x.spans(sJ, ZJ.from, ZJ.to, {
        point() {},
        span(JJ, cJ, eJ, sJ) {
          let WJ = JJ - ZJ.from,
            PJ = cJ - ZJ.from,
            xJ = nJ;
          for (let nJ = eJ.length - 1; nJ >= 0; nJ--, sJ--) {
            let JJ, cJ = eJ[nJ].spec.bidiIsolate;
            if (null == cJ && (cJ = vZ(ZJ.text, WJ, PJ)), sJ > 0 && xJ.length && (JJ = xJ[xJ.length - 1]).to == WJ && JJ.direction == cJ) JJ.to = PJ, xJ = JJ.inner;
            else {
              let JJ = {
                from: WJ,
                to: PJ,
                direction: cJ,
                inner: []
              };
              xJ.push(JJ), xJ = JJ.inner
            }
          }
        }
      }), nJ
    }
    const Wc = eJ.l.define();

    function Pc(JJ) {
      let ZJ = 0,
        cJ = 0,
        eJ = 0,
        sJ = 0;
      for (let nJ of JJ.state.facet(Wc)) {
        let WJ = nJ(JJ);
        WJ && (null != WJ.left && (ZJ = Math.max(ZJ, WJ.left)), null != WJ.right && (cJ = Math.max(cJ, WJ.right)), null != WJ.top && (eJ = Math.max(eJ, WJ.top)), null != WJ.bottom && (sJ = Math.max(sJ, WJ.bottom)))
      }
      return {
        left: ZJ,
        right: cJ,
        top: eJ,
        bottom: sJ
      }
    }
    const xc = eJ.l.define();
    class Fc {
      constructor(JJ, ZJ, cJ, eJ) {
        this.fromA = JJ, this.toA = ZJ, this.fromB = cJ, this.toB = eJ
      }
      join(JJ) {
        return new Fc(Math.min(this.fromA, JJ.fromA), Math.max(this.toA, JJ.toA), Math.min(this.fromB, JJ.fromB), Math.max(this.toB, JJ.toB))
      }
      addToSet(JJ) {
        let ZJ = JJ.length,
          cJ = this;
        for (; ZJ > 0; ZJ--) {
          let eJ = JJ[ZJ - 1];
          if (!(eJ.fromA > cJ.toA)) {
            if (eJ.toA < cJ.fromA) break;
            cJ = cJ.join(eJ), JJ.splice(ZJ - 1, 1)
          }
        }
        return JJ.splice(ZJ, 0, cJ), JJ
      }
      static extendWithRanges(JJ, ZJ) {
        if (0 == ZJ.length) return JJ;
        let cJ = [];
        for (let eJ = 0, sJ = 0, nJ = 0;;) {
          let WJ = eJ < JJ.length ? JJ[eJ].fromB : 1e9,
            PJ = sJ < ZJ.length ? ZJ[sJ] : 1e9,
            xJ = Math.min(WJ, PJ);
          if (1e9 == xJ) break;
          let FJ = xJ + nJ,
            iJ = xJ,
            hJ = FJ;
          for (;;)
            if (sJ < ZJ.length && ZJ[sJ] <= iJ) {
              let cJ = ZJ[sJ + 1];
              sJ += 2, iJ = Math.max(iJ, cJ);
              for (let ZJ = eJ; ZJ < JJ.length && JJ[ZJ].fromB <= iJ; ZJ++) nJ = JJ[ZJ].toA - JJ[ZJ].toB;
              hJ = Math.max(hJ, cJ + nJ)
            } else {
              if (!(eJ < JJ.length && JJ[eJ].fromB <= iJ)) break;
              {
                let ZJ = JJ[eJ++];
                iJ = Math.max(iJ, ZJ.toB), hJ = Math.max(hJ, ZJ.toA), nJ = ZJ.toA - ZJ.toB
              }
            } cJ.push(new Fc(FJ, hJ, xJ, iJ))
        }
        return cJ
      }
    }
    class ic {
      constructor(JJ, ZJ, cJ) {
        this.view = JJ, this.state = ZJ, this.transactions = cJ, this.flags = 0, this.startState = JJ.state, this.changes = eJ.ChangeSet.empty(this.startState.doc.length);
        for (let eJ of cJ) this.changes = this.changes.compose(eJ.changes);
        let sJ = [];
        this.changes.iterChangedRanges(((JJ, ZJ, cJ, eJ) => sJ.push(new Fc(JJ, ZJ, cJ, eJ)))), this.changedRanges = sJ
      }
      static create(JJ, ZJ, cJ) {
        return new ic(JJ, ZJ, cJ)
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
        return this.transactions.some((JJ => JJ.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const hc = [];
    class Sc {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = JJ, this.length = ZJ, this.flags = cJ, this.parent = null, JJ.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return hc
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
      sync(JJ) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let JJ = this.domAttrs;
          JJ && function(JJ, ZJ) {
            for (let cJ = JJ.attributes.length - 1; cJ >= 0; cJ--) {
              let eJ = JJ.attributes[cJ].name;
              null == ZJ[eJ] && JJ.removeAttribute(eJ)
            }
            for (let cJ in ZJ) {
              let eJ = ZJ[cJ];
              "style" == cJ ? JJ.style.cssText = eJ : JJ.getAttribute(cJ) != eJ && JJ.setAttribute(cJ, eJ)
            }
          }(this.dom, JJ)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(JJ) {
        this.dom = JJ, JJ.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let cJ of this.children) {
          if (cJ == JJ) return ZJ;
          ZJ += cJ.length + cJ.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(JJ) {
        return this.posBefore(JJ) + JJ.length
      }
      covers(JJ) {
        return !0
      }
      coordsIn(JJ, ZJ) {
        return null
      }
      domPosFor(JJ, ZJ) {
        let cJ = DJ(this.dom),
          eJ = this.length ? JJ > 0 : ZJ > 0;
        return new xZ(this.parent.dom, cJ + (eJ ? 1 : 0), 0 == JJ || JJ == this.length)
      }
      markDirty(JJ) {
        this.flags &= -3, JJ && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let JJ = this; JJ; JJ = JJ.parent)
          if (JJ instanceof tc) return JJ;
        return null
      }
      static get(JJ) {
        return JJ.cmTile
      }
    }
    class Rc extends Sc {
      constructor(JJ) {
        super(JJ, 0), this._children = []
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
      append(JJ) {
        this.children.push(JJ), JJ.parent = this
      }
      sync(JJ) {
        if (2 & this.flags) return;
        super.sync(JJ);
        let ZJ, cJ = this.dom,
          eJ = null,
          sJ = (null === JJ || void 0 === JJ ? void 0 : JJ.node) == cJ ? JJ : null,
          nJ = 0;
        for (let WJ of this.children) {
          if (WJ.sync(JJ), nJ += WJ.length + WJ.breakAfter, ZJ = eJ ? eJ.nextSibling : cJ.firstChild, sJ && ZJ != WJ.dom && (sJ.written = !0), WJ.dom.parentNode == cJ)
            for (; ZJ && ZJ != WJ.dom;) ZJ = Cc(ZJ);
          else cJ.insertBefore(WJ.dom, ZJ);
          eJ = WJ.dom
        }
        for (ZJ = eJ ? eJ.nextSibling : cJ.firstChild, sJ && ZJ && (sJ.written = !0); ZJ;) ZJ = Cc(ZJ);
        this.length = nJ
      }
    }

    function Cc(JJ) {
      let ZJ = JJ.nextSibling;
      return JJ.parentNode.removeChild(JJ), ZJ
    }
    class tc extends Rc {
      constructor(JJ, ZJ) {
        super(ZJ), this.view = JJ
      }
      owns(JJ) {
        for (; JJ; JJ = JJ.parent)
          if (JJ == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(JJ) {
        for (;;) {
          if (!JJ) return null;
          let ZJ = Sc.get(JJ);
          if (ZJ && this.owns(ZJ)) return ZJ;
          JJ = JJ.parentNode
        }
      }
      blockTiles(JJ) {
        for (let ZJ = [], cJ = this, eJ = 0, sJ = 0;;)
          if (eJ == cJ.children.length) {
            if (!ZJ.length) return;
            cJ = cJ.parent, cJ.breakAfter && sJ++, eJ = ZJ.pop()
          } else {
            let nJ = cJ.children[eJ++];
            if (nJ instanceof gc) ZJ.push(eJ), cJ = nJ, eJ = 0;
            else {
              let ZJ = sJ + nJ.length,
                cJ = JJ(nJ, sJ);
              if (void 0 !== cJ) return cJ;
              sJ = ZJ + nJ.breakAfter
            }
          }
      }
      resolveBlock(JJ, ZJ) {
        let cJ, eJ, sJ = -1,
          nJ = -1;
        if (this.blockTiles(((WJ, PJ) => {
            let xJ = PJ + WJ.length;
            if (JJ >= PJ && JJ <= xJ) {
              if (WJ.isWidget() && ZJ >= -1 && ZJ <= 1) {
                if (32 & WJ.flags) return !0;
                16 & WJ.flags && (cJ = void 0)
              }(PJ < JJ || JJ == xJ && (ZJ < -1 ? WJ.length : WJ.covers(1))) && (!cJ || !WJ.isWidget() && cJ.isWidget()) && (cJ = WJ, sJ = JJ - PJ), (xJ > JJ || JJ == PJ && (ZJ > 1 ? WJ.length : WJ.covers(-1))) && (!eJ || !WJ.isWidget() && eJ.isWidget()) && (eJ = WJ, nJ = JJ - PJ)
            }
          })), !cJ && !eJ) throw new Error("No tile at position " + JJ);
        return cJ && ZJ < 0 || !eJ ? {
          tile: cJ,
          offset: sJ
        } : {
          tile: eJ,
          offset: nJ
        }
      }
    }
    class gc extends Rc {
      constructor(JJ, ZJ) {
        super(JJ), this.wrapper = ZJ
      }
      isBlock() {
        return !0
      }
      covers(JJ) {
        return !!this.children.length && (JJ < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (JJ, ZJ) {
        let cJ = new gc(ZJ || document.createElement(JJ.tagName), JJ);
        return ZJ || (cJ.flags |= 4), cJ
      }
    }
    class pc extends Rc {
      constructor(JJ, ZJ) {
        super(JJ), this.attrs = ZJ
      }
      isLine() {
        return !0
      }
      static start(JJ, ZJ, cJ) {
        let eJ = new pc(ZJ || document.createElement("div"), JJ);
        return ZJ && cJ || (eJ.flags |= 4), eJ
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(JJ, ZJ, cJ) {
        let eJ = null,
          sJ = -1,
          nJ = null,
          WJ = -1;
        ! function JJ(PJ, xJ) {
          for (let FJ = 0, iJ = 0; FJ < PJ.children.length && iJ <= xJ; FJ++) {
            let hJ = PJ.children[FJ],
              SJ = iJ + hJ.length;
            SJ >= xJ && (hJ.isComposite() ? JJ(hJ, xJ - iJ) : (!nJ || nJ.isHidden && (ZJ > 0 || cJ && qc(nJ, hJ))) && (SJ > xJ || 32 & hJ.flags) ? (nJ = hJ, WJ = xJ - iJ) : (iJ < xJ || 16 & hJ.flags && !hJ.isHidden) && (eJ = hJ, sJ = xJ - iJ)), iJ = SJ
          }
        }(this, JJ);
        let PJ = (ZJ < 0 ? eJ : nJ) || eJ || nJ;
        return PJ ? {
          tile: PJ,
          offset: PJ == eJ ? sJ : WJ
        } : null
      }
      coordsIn(JJ, ZJ) {
        let cJ = this.resolveInline(JJ, ZJ, !0);
        return cJ ? cJ.tile.coordsIn(Math.max(0, cJ.offset), ZJ) : function(JJ) {
          let ZJ = JJ.dom.lastChild;
          if (!ZJ) return JJ.dom.getBoundingClientRect();
          let cJ = NJ(ZJ);
          return cJ[cJ.length - 1] || null
        }(this)
      }
      domIn(JJ, ZJ) {
        let cJ = this.resolveInline(JJ, ZJ);
        if (cJ) {
          let {
            tile: JJ,
            offset: eJ
          } = cJ;
          if (this.dom.contains(JJ.dom)) return JJ.isText() ? new xZ(JJ.dom, Math.min(JJ.dom.nodeValue.length, eJ)) : JJ.domPosFor(eJ, 16 & JJ.flags ? 1 : 32 & JJ.flags ? -1 : ZJ);
          let sJ = cJ.tile.parent,
            nJ = !1;
          for (let ZJ of sJ.children) {
            if (nJ) return new xZ(ZJ.dom, 0);
            ZJ == cJ.tile && (nJ = !0)
          }
        }
        return new xZ(this.dom, 0)
      }
    }

    function qc(JJ, ZJ) {
      let cJ = JJ.coordsIn(0, 1),
        eJ = ZJ.coordsIn(0, 1);
      return cJ && eJ && eJ.top < cJ.bottom
    }
    class jc extends Rc {
      constructor(JJ, ZJ) {
        super(JJ), this.mark = ZJ
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (JJ, ZJ) {
        let cJ = new jc(ZJ || document.createElement(JJ.tagName), JJ);
        return ZJ || (cJ.flags |= 4), cJ
      }
    }
    class Ic extends Sc {
      constructor(JJ, ZJ) {
        super(JJ, ZJ.length), this.text = ZJ
      }
      sync(JJ) {
        2 & this.flags || (super.sync(JJ), this.dom.nodeValue != this.text && (JJ && JJ.node == this.dom && (JJ.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(JJ, ZJ) {
        let cJ = this.dom.nodeValue.length;
        JJ > cJ && (JJ = cJ);
        let eJ = JJ,
          sJ = JJ,
          nJ = 0;
        0 == JJ && ZJ < 0 || JJ == cJ && ZJ >= 0 ? AJ.chrome || AJ.gecko || (JJ ? (eJ--, nJ = 1) : sJ < cJ && (sJ++, nJ = -1)) : ZJ < 0 ? eJ-- : sJ < cJ && sJ++;
        let WJ = eZ(this.dom, eJ, sJ).getClientRects();
        if (!WJ.length) return null;
        let PJ = WJ[(nJ ? nJ < 0 : ZJ >= 0) ? 0 : WJ.length - 1];
        return AJ.safari && !nJ && 0 == PJ.width && (PJ = Array.prototype.find.call(WJ, (JJ => JJ.width)) || PJ), nJ ? fJ(PJ, nJ < 0) : PJ || null
      }
      static of (JJ, ZJ) {
        let cJ = new Ic(ZJ || document.createTextNode(JJ), JJ);
        return ZJ || (cJ.flags |= 2), cJ
      }
    }
    class wc extends Sc {
      constructor(JJ, ZJ, cJ, eJ) {
        super(JJ, ZJ, eJ), this.widget = cJ
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(JJ) {
        return !(48 & this.flags) && (this.flags & (JJ < 0 ? 64 : 128)) > 0
      }
      coordsIn(JJ, ZJ) {
        return this.coordsInWidget(JJ, ZJ, !1)
      }
      coordsInWidget(JJ, ZJ, cJ) {
        let eJ = this.widget.coordsAt(this.dom, JJ, ZJ);
        if (eJ) return eJ;
        if (cJ) return fJ(this.dom.getBoundingClientRect(), this.length ? 0 == JJ : ZJ <= 0);
        {
          let ZJ = this.dom.getClientRects(),
            cJ = null;
          if (!ZJ.length) return null;
          let eJ = !!(16 & this.flags) || !(32 & this.flags) && JJ > 0;
          for (let sJ = eJ ? ZJ.length - 1 : 0; cJ = ZJ[sJ], !(JJ > 0 ? 0 == sJ : sJ == ZJ.length - 1 || cJ.top < cJ.bottom); sJ += eJ ? -1 : 1);
          return fJ(cJ, !eJ)
        }
      }
      get overrideDOMText() {
        if (!this.length) return eJ.H.empty;
        let {
          root: JJ
        } = this;
        if (!JJ) return eJ.H.empty;
        let ZJ = this.posAtStart;
        return JJ.view.state.doc.slice(ZJ, ZJ + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (JJ, ZJ, cJ, eJ, sJ) {
        return sJ || (sJ = JJ.toDOM(ZJ), JJ.editable || (sJ.contentEditable = "false")), new wc(sJ, cJ, JJ, eJ)
      }
    }
    class Lc extends Sc {
      constructor(JJ) {
        let ZJ = document.createElement("img");
        ZJ.className = "cm-widgetBuffer", ZJ.setAttribute("aria-hidden", "true"), super(ZJ, 0, JJ)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return eJ.H.empty
      }
      coordsIn(JJ) {
        return this.dom.getBoundingClientRect()
      }
    }
    class Ac {
      constructor(JJ) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = JJ
      }
      advance(JJ, ZJ, cJ) {
        let {
          tile: eJ,
          index: sJ,
          beforeBreak: nJ,
          parents: WJ
        } = this;
        for (; JJ || ZJ > 0;)
          if (eJ.isComposite())
            if (nJ) {
              if (!JJ) break;
              cJ && cJ.break(), JJ--, nJ = !1
            } else if (sJ == eJ.children.length) {
          if (!JJ && !WJ.length) break;
          cJ && cJ.leave(eJ), nJ = !!eJ.breakAfter, ({
            tile: eJ,
            index: sJ
          } = WJ.pop()), sJ++
        } else {
          let PJ = eJ.children[sJ],
            xJ = PJ.breakAfter;
          !(ZJ > 0 ? PJ.length <= JJ : PJ.length < JJ) || cJ && !1 === cJ.skip(PJ, 0, PJ.length) && PJ.isComposite ? (WJ.push({
            tile: eJ,
            index: sJ
          }), eJ = PJ, sJ = 0, cJ && PJ.isComposite() && cJ.enter(PJ)) : (nJ = !!xJ, sJ++, JJ -= PJ.length)
        } else if (sJ == eJ.length) nJ = !!eJ.breakAfter, ({
          tile: eJ,
          index: sJ
        } = WJ.pop()), sJ++;
        else {
          if (!JJ) break;
          {
            let ZJ = Math.min(JJ, eJ.length - sJ);
            cJ && cJ.skip(eJ, sJ, sJ + ZJ), JJ -= ZJ, sJ += ZJ
          }
        }
        return this.tile = eJ, this.index = sJ, this.beforeBreak = nJ, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class bc {
      constructor(JJ, ZJ, cJ, eJ) {
        this.from = JJ, this.to = ZJ, this.wrapper = cJ, this.rank = eJ
      }
    }
    class Ec {
      constructor(JJ, ZJ, cJ) {
        this.cache = JJ, this.root = ZJ, this.blockWrappers = cJ, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(JJ, ZJ, cJ, eJ) {
        var sJ;
        this.flushBuffer();
        let nJ = this.ensureMarks(ZJ, cJ),
          WJ = nJ.lastChild;
        if (WJ && WJ.isText() && !(8 & WJ.flags) && WJ.length + JJ.length < 512) {
          this.cache.reused.set(WJ, 2), (nJ.children[nJ.children.length - 1] = new Ic(WJ.dom, WJ.text + JJ)).parent = nJ
        } else nJ.append(eJ || Ic.of(JJ, null === (sJ = this.cache.find(Ic)) || void 0 === sJ ? void 0 : sJ.dom));
        this.pos += JJ.length, this.afterWidget = null
      }
      addComposition(JJ, ZJ) {
        let cJ = this.curLine;
        cJ.dom != ZJ.line.dom && (cJ.setDOM(this.cache.reused.has(ZJ.line) ? Gc(ZJ.line.dom) : ZJ.line.dom), this.cache.reused.set(ZJ.line, 2));
        let eJ = cJ;
        for (let WJ = ZJ.marks.length - 1; WJ >= 0; WJ--) {
          let JJ = ZJ.marks[WJ],
            cJ = eJ.lastChild;
          if (cJ instanceof jc && cJ.mark.eq(JJ.mark)) cJ.dom != JJ.dom && cJ.setDOM(Gc(JJ.dom)), eJ = cJ;
          else {
            if (this.cache.reused.get(JJ)) {
              let ZJ = Sc.get(JJ.dom);
              ZJ && ZJ.setDOM(Gc(JJ.dom))
            }
            let ZJ = jc.of(JJ.mark, JJ.dom);
            eJ.append(ZJ), eJ = ZJ
          }
          this.cache.reused.set(JJ, 2)
        }
        let sJ = Sc.get(JJ.text);
        sJ && this.cache.reused.set(sJ, 2);
        let nJ = new Ic(JJ.text, JJ.text.nodeValue);
        nJ.flags |= 8, eJ.append(nJ)
      }
      addInlineWidget(JJ, ZJ, cJ) {
        let eJ = this.afterWidget && 48 & JJ.flags && (48 & this.afterWidget.flags) == (48 & JJ.flags);
        eJ || this.flushBuffer();
        let sJ = this.ensureMarks(ZJ, cJ);
        eJ || 16 & JJ.flags || sJ.append(this.getBuffer(1)), sJ.append(JJ), this.pos += JJ.length, this.afterWidget = JJ
      }
      addMark(JJ, ZJ, cJ) {
        this.flushBuffer(), this.ensureMarks(ZJ, cJ).append(JJ), this.pos += JJ.length, this.afterWidget = null
      }
      addBlockWidget(JJ) {
        this.getBlockPos().append(JJ), this.pos += JJ.length, this.lastBlock = JJ, this.endLine()
      }
      continueWidget(JJ) {
        (this.afterWidget || this.lastBlock).length += JJ, this.pos += JJ
      }
      addLineStart(JJ, ZJ) {
        var cJ;
        JJ || (JJ = Vc);
        let eJ = pc.start(JJ, ZJ || (null === (cJ = this.cache.find(pc)) || void 0 === cJ ? void 0 : cJ.dom), !!ZJ);
        this.getBlockPos().append(this.lastBlock = this.curLine = eJ)
      }
      addLine(JJ) {
        this.getBlockPos().append(JJ), this.pos += JJ.length, this.lastBlock = JJ, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(JJ) {
        this.blockPosCovered() || this.addLineStart(JJ)
      }
      ensureLine(JJ) {
        this.curLine || this.addLineStart(JJ)
      }
      ensureMarks(JJ, ZJ) {
        var cJ;
        let eJ = this.curLine;
        for (let sJ = JJ.length - 1; sJ >= 0; sJ--) {
          let nJ, WJ = JJ[sJ];
          if (ZJ > 0 && (nJ = eJ.lastChild) && nJ instanceof jc && nJ.mark.eq(WJ)) eJ = nJ, ZJ--;
          else {
            let JJ = jc.of(WJ, null === (cJ = this.cache.find(jc, (JJ => JJ.mark.eq(WJ)))) || void 0 === cJ ? void 0 : cJ.dom);
            eJ.append(JJ), eJ = JJ, ZJ = 0
          }
        }
        return eJ
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let JJ = this.curLine.lastChild;
          JJ && Qc(this.curLine, !1) && ("BR" == JJ.dom.nodeName || !JJ.isWidget() || AJ.ios && Qc(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(dc, 0, 32) || new wc(dc.toDOM(), 0, dc, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let JJ = this.wrappers.length - 1; JJ >= 0; JJ--) this.wrappers[JJ].to < this.pos && this.wrappers.splice(JJ, 1);
        for (let JJ = this.blockWrappers; JJ.value && JJ.from <= this.pos; JJ.next())
          if (JJ.to >= this.pos) {
            let ZJ = new bc(JJ.from, JJ.to, JJ.value, JJ.rank),
              cJ = this.wrappers.length;
            for (; cJ > 0 && (this.wrappers[cJ - 1].rank - ZJ.rank || this.wrappers[cJ - 1].to - ZJ.to) < 0;) cJ--;
            this.wrappers.splice(cJ, 0, ZJ)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var JJ;
        this.updateBlockWrappers();
        let ZJ = this.root;
        for (let cJ of this.wrappers) {
          let eJ = ZJ.lastChild;
          if (cJ.from < this.pos && eJ instanceof gc && eJ.wrapper.eq(cJ.wrapper)) ZJ = eJ;
          else {
            let eJ = gc.of(cJ.wrapper, null === (JJ = this.cache.find(gc, (JJ => JJ.wrapper.eq(cJ.wrapper)))) || void 0 === JJ ? void 0 : JJ.dom);
            ZJ.append(eJ), ZJ = eJ
          }
        }
        return ZJ
      }
      blockPosCovered() {
        let JJ = this.lastBlock;
        return null != JJ && !JJ.breakAfter && (!JJ.isWidget() || (160 & JJ.flags) > 0)
      }
      getBuffer(JJ) {
        let ZJ = 2 | (JJ < 0 ? 16 : 32),
          cJ = this.cache.find(Lc, void 0, 1);
        return cJ && (cJ.flags = ZJ), cJ || new Lc(ZJ)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class Hc {
      constructor(JJ) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = JJ.iter()
      }
      skip(JJ) {
        this.textOff + JJ <= this.text.length ? this.textOff += JJ : (this.skipCount += JJ - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(JJ) {
        if (this.textOff == this.text.length) {
          let {
            value: ZJ,
            lineBreak: cJ,
            done: eJ
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, eJ) throw new Error("Ran out of text content when drawing inline views");
          this.text = ZJ;
          let sJ = this.textOff = Math.min(JJ, ZJ.length);
          return cJ ? null : ZJ.slice(0, sJ)
        }
        let ZJ = Math.min(this.text.length, this.textOff + JJ),
          cJ = this.text.slice(this.textOff, ZJ);
        return this.textOff = ZJ, cJ
      }
    }
    const ac = [wc, pc, Ic, jc, Lc, gc, tc];
    for (let MW = 0; MW < ac.length; MW++) ac[MW].bucket = MW;
    class vc {
      constructor(JJ) {
        this.view = JJ, this.buckets = ac.map((() => [])), this.index = ac.map((() => 0)), this.reused = new Map
      }
      add(JJ) {
        let ZJ = JJ.constructor.bucket,
          cJ = this.buckets[ZJ];
        cJ.length < 6 ? cJ.push(JJ) : cJ[this.index[ZJ] = (this.index[ZJ] + 1) % 6] = JJ
      }
      find(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          eJ = JJ.bucket,
          sJ = this.buckets[eJ],
          nJ = this.index[eJ];
        for (let WJ = sJ.length - 1; WJ >= 0; WJ--) {
          let JJ = (WJ + nJ) % sJ.length,
            PJ = sJ[JJ];
          if ((!ZJ || ZJ(PJ)) && !this.reused.has(PJ)) return sJ.splice(JJ, 1), JJ < nJ && this.index[eJ]--, this.reused.set(PJ, cJ), PJ
        }
        return null
      }
      findWidget(JJ, ZJ, cJ) {
        let eJ = this.buckets[0];
        if (eJ.length)
          for (let sJ = 0, nJ = 0;; sJ++) {
            if (sJ == eJ.length) {
              if (nJ) return null;
              nJ = 1, sJ = 0
            }
            let WJ = eJ[sJ];
            if (!this.reused.has(WJ) && (0 == nJ ? WJ.widget.compare(JJ) : WJ.widget.constructor == JJ.constructor && JJ.updateDOM(WJ.dom, this.view, WJ.widget))) return eJ.splice(sJ, 1), sJ < this.index[0] && this.index[0]--, WJ.widget == JJ && WJ.length == ZJ && (497 & WJ.flags) == cJ ? (this.reused.set(WJ, 1), WJ) : (this.reused.set(WJ, 2), new wc(WJ.dom, ZJ, JJ, -498 & WJ.flags | cJ))
          }
      }
      reuse(JJ) {
        return this.reused.set(JJ, 1), JJ
      }
      maybeReuse(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(JJ)) return this.reused.set(JJ, ZJ), JJ.dom
      }
      clear() {
        for (let JJ = 0; JJ < this.buckets.length; JJ++) this.buckets[JJ].length = this.index[JJ] = 0
      }
    }
    class zc {
      constructor(JJ, ZJ, cJ, sJ, nJ) {
        this.view = JJ, this.qe = sJ, this.disallowBlockEffectsFor = nJ, this.openWidget = !1, this.openMarks = 0, this.cache = new vc(JJ), this.text = new Hc(JJ.state.doc), this.builder = new Ec(this.cache, new tc(JJ, JJ.contentDOM), eJ.x.iter(cJ)), this.cache.reused.set(ZJ, 2), this.old = new Ac(ZJ), this.reuseWalker = {
          skip: (JJ, ZJ, cJ) => {
            if (this.cache.add(JJ), JJ.isComposite()) return !1
          },
          enter: JJ => this.cache.add(JJ),
          leave: () => {},
          break: () => {}
        }
      }
      run(JJ, ZJ) {
        let cJ = ZJ && this.getCompositionContext(ZJ.text);
        for (let eJ = 0, sJ = 0, nJ = 0;;) {
          let WJ = nJ < JJ.length ? JJ[nJ++] : null,
            PJ = WJ ? WJ.fromA : this.old.root.length;
          if (PJ > eJ) {
            let JJ = PJ - eJ;
            this.preserve(JJ, !nJ, !WJ), eJ = PJ, sJ += JJ
          }
          if (!WJ) break;
          ZJ && WJ.fromA <= ZJ.range.fromA && WJ.toA >= ZJ.range.toA ? (this.forward(WJ.fromA, ZJ.range.fromA, ZJ.range.fromA < ZJ.range.toA ? 1 : -1), this.emit(sJ, ZJ.range.fromB), this.cache.clear(), this.builder.addComposition(ZJ, cJ), this.text.skip(ZJ.range.toB - ZJ.range.fromB), this.forward(ZJ.range.fromA, WJ.toA), this.emit(ZJ.range.toB, WJ.toB)) : (this.forward(WJ.fromA, WJ.toA), this.emit(sJ, WJ.toB)), sJ = WJ.toB, eJ = WJ.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(JJ, ZJ, cJ) {
        let eJ = function(JJ) {
            let ZJ = [];
            for (let cJ = JJ.parents.length; cJ > 1; cJ--) {
              let eJ = cJ == JJ.parents.length ? JJ.tile : JJ.parents[cJ].tile;
              eJ instanceof jc && ZJ.push(eJ.mark)
            }
            return ZJ
          }(this.old),
          sJ = this.openMarks;
        this.old.advance(JJ, cJ ? 1 : -1, {
          skip: (JJ, ZJ, cJ) => {
            if (JJ.isWidget())
              if (this.openWidget) this.builder.continueWidget(cJ - ZJ);
              else {
                let nJ = cJ > 0 || ZJ < JJ.length ? wc.of(JJ.widget, this.view, cJ - ZJ, 496 & JJ.flags, this.cache.maybeReuse(JJ)) : this.cache.reuse(JJ);
                256 & nJ.flags ? (nJ.flags &= -2, this.builder.addBlockWidget(nJ)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(nJ, eJ, sJ), sJ = eJ.length)
              }
            else if (JJ.isText()) this.builder.ensureLine(null), ZJ || cJ != JJ.length || this.cache.reused.has(JJ) ? (this.cache.add(JJ), this.builder.addText(JJ.text.slice(ZJ, cJ), eJ, sJ)) : this.builder.addText(JJ.text, eJ, sJ, this.cache.reuse(JJ)), sJ = eJ.length;
            else if (JJ.isLine()) JJ.flags &= -2, this.cache.reused.set(JJ, 1), this.builder.addLine(JJ);
            else if (JJ instanceof Lc) this.cache.add(JJ);
            else {
              if (!(JJ instanceof jc)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(JJ, eJ, sJ), this.cache.reused.set(JJ, 1), sJ = eJ.length
            }
            this.openWidget = !1
          },
          enter: JJ => {
            JJ.isLine() ? this.builder.addLineStart(JJ.attrs, this.cache.maybeReuse(JJ)) : (this.cache.add(JJ), JJ instanceof jc && eJ.unshift(JJ.mark)), this.openWidget = !1
          },
          leave: JJ => {
            JJ.isLine() ? eJ.length && (eJ.length = sJ = 0) : JJ instanceof jc && (eJ.shift(), sJ = Math.min(sJ, eJ.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(JJ)
      }
      emit(JJ, ZJ) {
        let cJ = null,
          sJ = this.builder,
          nJ = 0,
          WJ = eJ.x.spans(this.qe, JJ, ZJ, {
            point: (JJ, ZJ, eJ, WJ, PJ, xJ) => {
              if (eJ instanceof dJ) {
                if (this.disallowBlockEffectsFor[xJ]) {
                  if (eJ.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (ZJ > this.view.state.doc.lineAt(JJ).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (nJ = WJ.length, PJ > WJ.length) sJ.continueWidget(ZJ - JJ);
                else {
                  let nJ = eJ.widget || (eJ.block ? kc.block : kc.inline),
                    xJ = function(JJ) {
                      let ZJ = JJ.isReplace ? (JJ.startSide < 0 ? 64 : 0) | (JJ.endSide > 0 ? 128 : 0) : JJ.startSide > 0 ? 32 : 16;
                      JJ.block && (ZJ |= 256);
                      return ZJ
                    }(eJ),
                    FJ = this.cache.findWidget(nJ, ZJ - JJ, xJ) || wc.of(nJ, this.view, ZJ - JJ, xJ);
                  eJ.block ? (eJ.startSide > 0 && sJ.addLineStartIfNotCovered(cJ), sJ.addBlockWidget(FJ)) : (sJ.ensureLine(cJ), sJ.addInlineWidget(FJ, WJ, PJ))
                }
                cJ = null
              } else cJ = function(JJ, ZJ) {
                let cJ = ZJ.spec.attributes,
                  eJ = ZJ.spec.class;
                if (!cJ && !eJ) return JJ;
                JJ || (JJ = {
                  class: "cm-line"
                });
                cJ && bJ(cJ, JJ);
                eJ && (JJ.class += " " + eJ);
                return JJ
              }(cJ, eJ);
              ZJ > JJ && this.text.skip(ZJ - JJ)
            },
            span: (JJ, ZJ, eJ, nJ) => {
              for (let WJ = JJ; WJ < ZJ;) {
                let PJ = this.text.next(Math.min(512, ZJ - WJ));
                null == PJ ? (sJ.addLineStartIfNotCovered(cJ), sJ.addBreak(), WJ++) : (sJ.ensureLine(cJ), sJ.addText(PJ, eJ, WJ == JJ ? nJ : eJ.length), WJ += PJ.length), cJ = null
              }
            }
          });
        sJ.addLineStartIfNotCovered(cJ), this.openWidget = WJ > nJ, this.openMarks = WJ
      }
      forward(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        ZJ - JJ <= 10 ? this.old.advance(ZJ - JJ, cJ, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(ZJ - JJ - 10, -1), this.old.advance(5, cJ, this.reuseWalker))
      }
      getCompositionContext(JJ) {
        let ZJ = [],
          cJ = null;
        for (let eJ = JJ.parentNode;; eJ = eJ.parentNode) {
          let JJ = Sc.get(eJ);
          if (eJ == this.view.contentDOM) break;
          JJ instanceof jc ? ZJ.push(JJ) : (null === JJ || void 0 === JJ ? void 0 : JJ.isLine()) ? cJ = JJ : JJ instanceof gc || ("DIV" != eJ.nodeName || cJ || eJ == this.view.contentDOM ? cJ || ZJ.push(jc.of(new GJ({
            tagName: eJ.nodeName.toLowerCase(),
            attributes: vJ(eJ)
          }), eJ)) : cJ = new pc(eJ, Vc))
        }
        return {
          line: cJ,
          marks: ZJ
        }
      }
    }

    function Qc(JJ, ZJ) {
      let cJ = JJ => {
        for (let eJ of JJ.children)
          if ((ZJ ? eJ.isText() : eJ.length) || cJ(eJ)) return !0;
        return !1
      };
      return cJ(JJ)
    }
    const Vc = {
      class: "cm-line"
    };

    function Gc(JJ) {
      let ZJ = Sc.get(JJ);
      return ZJ && ZJ.setDOM(JJ.cloneNode()), JJ
    }
    class kc extends zJ {
      constructor(JJ) {
        super(), this.tag = JJ
      }
      eq(JJ) {
        return JJ.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(JJ) {
        return JJ.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    kc.inline = new kc("span"), kc.block = new kc("div");
    const dc = new class extends zJ {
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
    class Mc {
      constructor(JJ) {
        this.view = JJ, this.qe = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = VJ.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new tc(JJ, JJ.contentDOM), this.updateInner([new Fc(0, 0, 0, JJ.state.doc.length)], null)
      }
      update(JJ) {
        var ZJ;
        let cJ = JJ.changedRanges;
        this.minWidth > 0 && cJ.length && (cJ.every((JJ => {
          let {
            fromA: ZJ,
            toA: cJ
          } = JJ;
          return cJ < this.minWidthFrom || ZJ > this.minWidthTo
        })) ? (this.minWidthFrom = JJ.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = JJ.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(JJ);
        let sJ = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (ZJ = this.domChanged) || void 0 === ZJ ? void 0 : ZJ.newSel) ? sJ = this.domChanged.newSel.head : function(JJ, ZJ) {
          let cJ = !1;
          ZJ && JJ.iterChangedRanges(((JJ, eJ) => {
            JJ < ZJ.to && eJ > ZJ.from && (cJ = !0)
          }));
          return cJ
        }(JJ.changes, this.hasComposition) || JJ.selectionSet || (sJ = JJ.state.selection.main.head));
        let nJ = sJ > -1 ? function(JJ, ZJ, cJ) {
          let eJ = uc(JJ, cJ);
          if (!eJ) return null;
          let {
            node: sJ,
            from: nJ,
            to: WJ
          } = eJ, PJ = sJ.nodeValue;
          if (/[\n\r]/.test(PJ)) return null;
          if (JJ.state.doc.sliceString(eJ.from, eJ.to) != PJ) return null;
          let xJ = ZJ.invertedDesc;
          return {
            range: new Fc(xJ.mapPos(nJ), xJ.mapPos(WJ), nJ, WJ),
            text: sJ
          }
        }(this.view, JJ.changes, sJ) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: ZJ,
            to: eJ
          } = this.hasComposition;
          cJ = new Fc(ZJ, eJ, JJ.changes.mapPos(ZJ, -1), JJ.changes.mapPos(eJ, 1)).addToSet(cJ.slice())
        }
        this.hasComposition = nJ ? {
          from: nJ.range.fromB,
          to: nJ.range.toB
        } : null, (AJ.ie || AJ.chrome) && !nJ && JJ && JJ.state.doc.lines != JJ.startState.doc.lines && (this.forceSelection = !0);
        let WJ = this.qe,
          PJ = this.blockWrappers;
        this.updateDeco();
        let xJ = function(JJ, ZJ, cJ) {
          let sJ = new Oc;
          return eJ.x.compare(JJ, ZJ, cJ, sJ), sJ.changes
        }(WJ, this.qe, JJ.changes);
        xJ.length && (cJ = Fc.extendWithRanges(cJ, xJ));
        let FJ = function(JJ, ZJ, cJ) {
          let sJ = new Kc;
          return eJ.x.compare(JJ, ZJ, cJ, sJ), sJ.changes
        }(PJ, this.blockWrappers, JJ.changes);
        return FJ.length && (cJ = Fc.extendWithRanges(cJ, FJ)), nJ && !cJ.some((JJ => JJ.fromA <= nJ.range.fromA && JJ.toA >= nJ.range.toA)) && (cJ = nJ.range.addToSet(cJ.slice())), !(2 & this.tile.flags && 0 == cJ.length) && (this.updateInner(cJ, nJ), JJ.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(JJ, ZJ) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: cJ
        } = this.view;
        cJ.ignore((() => {
          if (ZJ || JJ.length) {
            let cJ = this.tile,
              eJ = new zc(this.view, cJ, this.blockWrappers, this.qe, this.dynamicDecorationMap);
            ZJ && Sc.get(ZJ.text) && eJ.cache.reused.set(Sc.get(ZJ.text), 2), this.tile = eJ.run(JJ, ZJ), Yc(cJ, eJ.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let eJ = AJ.chrome || AJ.ios ? {
            node: cJ.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(eJ), !eJ || !eJ.written && cJ.selectionRange.focusNode == eJ.node && this.tile.dom.contains(eJ.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let eJ = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let sJ of this.tile.children) sJ.isWidget() && sJ.widget instanceof lc && eJ.push(sJ.dom);
        cJ.updateGaps(eJ)
      }
      updateEditContextFormatting(JJ) {
        this.editContextFormatting = this.editContextFormatting.map(JJ.changes);
        for (let ZJ of JJ.transactions)
          for (let JJ of ZJ.effects) JJ.is(DZ) && (this.editContextFormatting = JJ.value)
      }
      updateSelection() {
        let JJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: ZJ
        } = this.tile, cJ = this.view.root.activeElement, eJ = cJ == ZJ, sJ = !eJ && !(this.view.state.facet(rZ) || ZJ.tabIndex > -1) && lJ(ZJ, this.view.observer.selectionRange) && !(cJ && ZJ.contains(cJ));
        if (!(eJ || JJ || sJ)) return;
        let nJ = this.forceSelection;
        this.forceSelection = !1;
        let WJ, PJ, xJ = this.view.state.selection.main;
        if (xJ.empty ? PJ = WJ = this.inlineDOMNearPos(xJ.anchor, xJ.assoc || 1) : (PJ = this.inlineDOMNearPos(xJ.head, xJ.head == xJ.from ? 1 : -1), WJ = this.inlineDOMNearPos(xJ.anchor, xJ.anchor == xJ.from ? 1 : -1)), AJ.gecko && xJ.empty && !this.hasComposition && (1 == (FJ = WJ).node.nodeType && FJ.node.firstChild && (0 == FJ.offset || "false" == FJ.node.childNodes[FJ.offset - 1].contentEditable) && (FJ.offset == FJ.node.childNodes.length || "false" == FJ.node.childNodes[FJ.offset].contentEditable))) {
          let JJ = document.createTextNode("");
          this.view.observer.ignore((() => WJ.node.insertBefore(JJ, WJ.node.childNodes[WJ.offset] || null))), WJ = PJ = new xZ(JJ, 0), nJ = !0
        }
        var FJ;
        let iJ = this.view.observer.selectionRange;
        !nJ && iJ.focusNode && (yJ(WJ.node, WJ.offset, iJ.anchorNode, iJ.anchorOffset) && yJ(PJ.node, PJ.offset, iJ.focusNode, iJ.focusOffset) || this.suppressWidgetCursorChange(iJ, xJ)) || (this.view.observer.ignore((() => {
          AJ.android && AJ.chrome && ZJ.contains(iJ.focusNode) && function(JJ, ZJ) {
            for (let cJ = JJ; cJ && cJ != ZJ; cJ = cJ.assignedSlot || cJ.parentNode)
              if (1 == cJ.nodeType && "false" == cJ.contentEditable) return !0;
            return !1
          }(iJ.focusNode, ZJ) && (ZJ.blur(), ZJ.focus({
            preventScroll: !0
          }));
          let JJ = OJ(this.view.root);
          if (JJ)
            if (xJ.empty) {
              if (AJ.gecko) {
                let JJ = (eJ = WJ.node, nJ = WJ.offset, 1 != eJ.nodeType ? 0 : (nJ && "false" == eJ.childNodes[nJ - 1].contentEditable ? 1 : 0) | (nJ < eJ.childNodes.length && "false" == eJ.childNodes[nJ].contentEditable ? 2 : 0));
                if (JJ && 3 != JJ) {
                  let ZJ = (1 == JJ ? WZ : PZ)(WJ.node, WJ.offset);
                  ZJ && (WJ = new xZ(ZJ.node, ZJ.offset))
                }
              }
              JJ.collapse(WJ.node, WJ.offset), null != xJ.bidiLevel && void 0 !== JJ.caretBidiLevel && (JJ.caretBidiLevel = xJ.bidiLevel)
            } else if (JJ.extend) {
            JJ.collapse(WJ.node, WJ.offset);
            try {
              JJ.extend(PJ.node, PJ.offset)
            } catch (FJ) {}
          } else {
            let ZJ = document.createRange();
            xJ.anchor > xJ.head && ([WJ, PJ] = [PJ, WJ]), ZJ.setEnd(PJ.node, PJ.offset), ZJ.setStart(WJ.node, WJ.offset), JJ.removeAllRanges(), JJ.addRange(ZJ)
          } else;
          var eJ, nJ;
          sJ && this.view.root.activeElement == ZJ && (ZJ.blur(), cJ && cJ.focus())
        })), this.view.observer.setSelectionRange(WJ, PJ)), this.impreciseAnchor = WJ.precise ? null : new xZ(iJ.anchorNode, iJ.anchorOffset), this.impreciseHead = PJ.precise ? null : new xZ(iJ.focusNode, iJ.focusOffset)
      }
      suppressWidgetCursorChange(JJ, ZJ) {
        return this.hasComposition && ZJ.empty && yJ(JJ.focusNode, JJ.focusOffset, JJ.anchorNode, JJ.anchorOffset) && this.posFromDOM(JJ.focusNode, JJ.focusOffset) == ZJ.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: JJ
        } = this, ZJ = JJ.state.selection.main, cJ = OJ(JJ.root), {
          anchorNode: eJ,
          anchorOffset: sJ
        } = JJ.observer.selectionRange;
        if (!cJ || !ZJ.empty || !ZJ.assoc || !cJ.modify) return;
        let nJ = this.lineAt(ZJ.head, ZJ.assoc);
        if (!nJ) return;
        let WJ = nJ.posAtStart;
        if (ZJ.head == WJ || ZJ.head == WJ + nJ.length) return;
        let PJ = this.coordsAt(ZJ.head, -1),
          xJ = this.coordsAt(ZJ.head, 1);
        if (!PJ || !xJ || PJ.bottom > xJ.top) return;
        let FJ = this.domAtPos(ZJ.head + ZJ.assoc, ZJ.assoc);
        cJ.collapse(FJ.node, FJ.offset), cJ.modify("move", ZJ.assoc < 0 ? "forward" : "backward", "lineboundary"), JJ.observer.readSelectionRange();
        let iJ = JJ.observer.selectionRange;
        JJ.docView.posFromDOM(iJ.anchorNode, iJ.anchorOffset) != ZJ.from && cJ.collapse(eJ, sJ)
      }
      posFromDOM(JJ, ZJ) {
        let cJ = this.tile.nearest(JJ);
        if (!cJ) return 2 & this.tile.dom.compareDocumentPosition(JJ) ? 0 : this.view.state.doc.length;
        let eJ = cJ.posAtStart;
        if (!cJ.isComposite()) return cJ.isText() ? JJ == cJ.dom ? eJ + ZJ : eJ + (ZJ ? cJ.length : 0) : eJ;
        {
          let sJ;
          if (JJ == cJ.dom) sJ = cJ.dom.childNodes[ZJ];
          else {
            let eJ = 0 == mJ(JJ) ? 0 : 0 == ZJ ? -1 : 1;
            for (;;) {
              let ZJ = JJ.parentNode;
              if (ZJ == cJ.dom) break;
              0 == eJ && ZJ.firstChild != ZJ.lastChild && (eJ = JJ == ZJ.firstChild ? -1 : 1), JJ = ZJ
            }
            sJ = eJ < 0 ? JJ : JJ.nextSibling
          }
          if (sJ == cJ.dom.firstChild) return eJ;
          for (; sJ && !Sc.get(sJ);) sJ = sJ.nextSibling;
          if (!sJ) return eJ + cJ.length;
          for (let JJ = 0, ZJ = eJ;; JJ++) {
            let eJ = cJ.children[JJ];
            if (eJ.dom == sJ) return ZJ;
            ZJ += eJ.length + eJ.breakAfter
          }
        }
      }
      domAtPos(JJ, ZJ) {
        let {
          tile: cJ,
          offset: eJ
        } = this.tile.resolveBlock(JJ, ZJ);
        return cJ.isWidget() ? cJ.domPosFor(JJ, ZJ) : cJ.domIn(eJ, ZJ)
      }
      inlineDOMNearPos(JJ, ZJ) {
        let cJ, eJ, sJ = -1,
          nJ = !1,
          WJ = -1,
          PJ = !1;
        return this.tile.blockTiles(((ZJ, xJ) => {
          if (ZJ.isWidget()) {
            if (32 & ZJ.flags && xJ >= JJ) return !0;
            16 & ZJ.flags && (nJ = !0)
          } else {
            let FJ = xJ + ZJ.length;
            if (xJ <= JJ && (cJ = ZJ, sJ = JJ - xJ, nJ = FJ < JJ), FJ >= JJ && !eJ && (eJ = ZJ, WJ = JJ - xJ, PJ = xJ > JJ), xJ > JJ && eJ) return !0
          }
        })), cJ || eJ ? (nJ && eJ ? cJ = null : PJ && cJ && (eJ = null), cJ && ZJ < 0 || !eJ ? cJ.domIn(sJ, ZJ) : eJ.domIn(WJ, ZJ)) : this.domAtPos(JJ, ZJ)
      }
      coordsAt(JJ, ZJ) {
        let {
          tile: cJ,
          offset: eJ
        } = this.tile.resolveBlock(JJ, ZJ);
        return cJ.isWidget() ? cJ.widget instanceof lc ? null : cJ.coordsInWidget(eJ, ZJ, !0) : cJ.coordsIn(eJ, ZJ)
      }
      lineAt(JJ, ZJ) {
        let {
          tile: cJ
        } = this.tile.resolveBlock(JJ, ZJ);
        return cJ.isLine() ? cJ : null
      }
      coordsForChar(JJ) {
        let {
          tile: ZJ,
          offset: cJ
        } = this.tile.resolveBlock(JJ, 1);
        if (!ZJ.isLine()) return null;
        return function JJ(ZJ, cJ) {
          if (ZJ.isComposite())
            for (let eJ of ZJ.children) {
              if (eJ.length >= cJ) {
                let ZJ = JJ(eJ, cJ);
                if (ZJ) return ZJ
              }
              if ((cJ -= eJ.length) < 0) break
            } else if (ZJ.isText() && cJ < ZJ.length) {
              let JJ = (0, eJ.Z)(ZJ.text, cJ);
              if (JJ == cJ) return null;
              let sJ = eZ(ZJ.dom, cJ, JJ).getClientRects();
              for (let ZJ = 0; ZJ < sJ.length; ZJ++) {
                let JJ = sJ[ZJ];
                if (ZJ == sJ.length - 1 || JJ.top < JJ.bottom && JJ.left < JJ.right) return JJ
              }
            } return null
        }(ZJ, cJ)
      }
      measureVisibleLineHeights(JJ) {
        let ZJ = [],
          {
            from: cJ,
            to: eJ
          } = JJ,
          sJ = this.view.contentDOM.clientWidth,
          nJ = sJ > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          WJ = -1,
          PJ = this.view.textDirection == FZ.LTR,
          xJ = 0,
          FJ = (JJ, iJ, hJ) => {
            for (let SJ = 0; SJ < JJ.children.length && !(iJ > eJ); SJ++) {
              let eJ = JJ.children[SJ],
                RJ = iJ + eJ.length,
                CJ = eJ.dom.getBoundingClientRect(),
                {
                  height: tJ
                } = CJ;
              if (hJ && !SJ && (xJ += CJ.top - hJ.top), eJ instanceof gc) RJ > cJ && FJ(eJ, iJ, CJ);
              else if (iJ >= cJ && (xJ > 0 && ZJ.push(-xJ), ZJ.push(tJ + xJ), xJ = 0, nJ)) {
                let JJ = eJ.dom.lastChild,
                  ZJ = JJ ? NJ(JJ) : [];
                if (ZJ.length) {
                  let JJ = ZJ[ZJ.length - 1],
                    cJ = PJ ? JJ.right - CJ.left : CJ.right - JJ.left;
                  cJ > WJ && (WJ = cJ, this.minWidth = sJ, this.minWidthFrom = iJ, this.minWidthTo = RJ)
                }
              }
              hJ && SJ == JJ.children.length - 1 && (xJ += hJ.bottom - CJ.bottom), iJ = RJ + eJ.breakAfter
            }
          };
        return FJ(this.tile, 0, null), ZJ
      }
      textDirectionAt(JJ) {
        let {
          tile: ZJ
        } = this.tile.resolveBlock(JJ, 1);
        return "rtl" == getComputedStyle(ZJ.dom).direction ? FZ.RTL : FZ.LTR
      }
      measureTextSize() {
        let JJ = this.tile.blockTiles((JJ => {
          if (JJ.isLine() && JJ.children.length && JJ.length <= 20) {
            let ZJ, cJ = 0;
            for (let eJ of JJ.children) {
              if (!eJ.isText() || /[^ -~]/.test(eJ.text)) return;
              let JJ = NJ(eJ.dom);
              if (1 != JJ.length) return;
              cJ += JJ[0].width, ZJ = JJ[0].height
            }
            if (cJ) return {
              lineHeight: JJ.dom.getBoundingClientRect().height,
              charWidth: cJ / JJ.length,
              textHeight: ZJ
            }
          }
        }));
        if (JJ) return JJ;
        let ZJ, cJ, eJ, sJ = document.createElement("div");
        return sJ.className = "cm-line", sJ.style.width = "99999px", sJ.style.position = "absolute", sJ.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(sJ);
          let JJ = NJ(sJ.firstChild)[0];
          ZJ = sJ.getBoundingClientRect().height, cJ = JJ && JJ.width ? JJ.width / 27 : 7, eJ = JJ && JJ.height ? JJ.height : ZJ, sJ.remove()
        })), {
          lineHeight: ZJ,
          charWidth: cJ,
          textHeight: eJ
        }
      }
      computeBlockGapDeco() {
        let JJ = [],
          ZJ = this.view.viewState;
        for (let cJ = 0, eJ = 0;; eJ++) {
          let sJ = eJ == ZJ.viewports.length ? null : ZJ.viewports[eJ],
            nJ = sJ ? sJ.from - 1 : this.view.state.doc.length;
          if (nJ > cJ) {
            let eJ = (ZJ.lineBlockAt(nJ).bottom - ZJ.lineBlockAt(cJ).top) / this.view.scaleY;
            JJ.push(VJ.replace({
              widget: new lc(eJ),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(cJ, nJ))
          }
          if (!sJ) break;
          cJ = sJ.to + 1
        }
        return VJ.set(JJ)
      }
      updateDeco() {
        let JJ = 1,
          ZJ = this.view.state.facet(Jc).map((ZJ => (this.dynamicDecorationMap[JJ++] = "function" == typeof ZJ) ? ZJ(this.view) : ZJ)),
          cJ = !1,
          sJ = this.view.state.facet(cc).map(((JJ, ZJ) => {
            let eJ = "function" == typeof JJ;
            return eJ && (cJ = !0), eJ ? JJ(this.view) : JJ
          }));
        for (sJ.length && (this.dynamicDecorationMap[JJ++] = cJ, ZJ.push(eJ.x.join(sJ))), this.qe = [this.editContextFormatting, ...ZJ, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; JJ < this.qe.length;) this.dynamicDecorationMap[JJ++] = !1;
        this.blockWrappers = this.view.state.facet(Zc).map((JJ => "function" == typeof JJ ? JJ(this.view) : JJ))
      }
      scrollIntoView(JJ) {
        var ZJ;
        if (JJ.isSnapshot) {
          let ZJ = this.view.viewState.lineBlockAt(JJ.range.head);
          return this.view.scrollDOM.scrollTop = ZJ.top - JJ.yMargin, void(this.view.scrollDOM.scrollLeft = JJ.xMargin)
        }
        for (let iJ of this.view.state.facet(lZ)) try {
          if (iJ(this.view, JJ.range, JJ)) return !0
        } catch (FJ) {
          BZ(this.view.state, FJ, "scroll handler")
        }
        let cJ, {
            range: eJ
          } = JJ,
          sJ = this.coordsAt(eJ.head, null !== (ZJ = eJ.assoc) && void 0 !== ZJ ? ZJ : eJ.empty ? 0 : eJ.head > eJ.anchor ? -1 : 1);
        if (!sJ) return;
        !eJ.empty && (cJ = this.coordsAt(eJ.anchor, eJ.anchor > eJ.head ? -1 : 1)) && (sJ = {
          left: Math.min(sJ.left, cJ.left),
          top: Math.min(sJ.top, cJ.top),
          right: Math.max(sJ.right, cJ.right),
          bottom: Math.max(sJ.bottom, cJ.bottom)
        });
        let nJ = Pc(this.view),
          WJ = {
            left: sJ.left - nJ.left,
            top: sJ.top - nJ.top,
            right: sJ.right + nJ.right,
            bottom: sJ.bottom + nJ.bottom
          },
          {
            offsetWidth: PJ,
            offsetHeight: xJ
          } = this.view.scrollDOM;
        if (function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
            let xJ = JJ.ownerDocument,
              FJ = xJ.defaultView || window;
            for (let iJ = JJ, hJ = !1; iJ && !hJ;)
              if (1 == iJ.nodeType) {
                let JJ, SJ = iJ == xJ.body,
                  RJ = 1,
                  CJ = 1;
                if (SJ) JJ = XJ(FJ);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(iJ).position) && (hJ = !0), iJ.scrollHeight <= iJ.clientHeight && iJ.scrollWidth <= iJ.clientWidth) {
                    iJ = iJ.assignedSlot || iJ.parentNode;
                    continue
                  }
                  let ZJ = iJ.getBoundingClientRect();
                  ({
                    scaleX: RJ,
                    scaleY: CJ
                  } = UJ(iJ, ZJ)), JJ = {
                    left: ZJ.left,
                    right: ZJ.left + iJ.clientWidth * RJ,
                    top: ZJ.top,
                    bottom: ZJ.top + iJ.clientHeight * CJ
                  }
                }
                let tJ = 0,
                  gJ = 0;
                if ("nearest" == sJ) ZJ.top < JJ.top + WJ ? (gJ = ZJ.top - (JJ.top + WJ), cJ > 0 && ZJ.bottom > JJ.bottom + gJ && (gJ = ZJ.bottom - JJ.bottom + WJ)) : ZJ.bottom > JJ.bottom - WJ && (gJ = ZJ.bottom - JJ.bottom + WJ, cJ < 0 && ZJ.top - gJ < JJ.top && (gJ = ZJ.top - (JJ.top + WJ)));
                else {
                  let eJ = ZJ.bottom - ZJ.top,
                    nJ = JJ.bottom - JJ.top;
                  gJ = ("center" == sJ && eJ <= nJ ? ZJ.top + eJ / 2 - nJ / 2 : "start" == sJ || "center" == sJ && cJ < 0 ? ZJ.top - WJ : ZJ.bottom - nJ + WJ) - JJ.top
                }
                if ("nearest" == eJ ? ZJ.left < JJ.left + nJ ? (tJ = ZJ.left - (JJ.left + nJ), cJ > 0 && ZJ.right > JJ.right + tJ && (tJ = ZJ.right - JJ.right + nJ)) : ZJ.right > JJ.right - nJ && (tJ = ZJ.right - JJ.right + nJ, cJ < 0 && ZJ.left < JJ.left + tJ && (tJ = ZJ.left - (JJ.left + nJ))) : tJ = ("center" == eJ ? ZJ.left + (ZJ.right - ZJ.left) / 2 - (JJ.right - JJ.left) / 2 : "start" == eJ == PJ ? ZJ.left - nJ : ZJ.right - (JJ.right - JJ.left) + nJ) - JJ.left, tJ || gJ)
                  if (SJ) FJ.scrollBy(tJ, gJ);
                  else {
                    let JJ = 0,
                      cJ = 0;
                    if (gJ) {
                      let JJ = iJ.scrollTop;
                      iJ.scrollTop += gJ / CJ, cJ = (iJ.scrollTop - JJ) * CJ
                    }
                    if (tJ) {
                      let ZJ = iJ.scrollLeft;
                      iJ.scrollLeft += tJ / RJ, JJ = (iJ.scrollLeft - ZJ) * RJ
                    }
                    ZJ = {
                      left: ZJ.left - JJ,
                      top: ZJ.top - cJ,
                      right: ZJ.right - JJ,
                      bottom: ZJ.bottom - cJ
                    }, JJ && Math.abs(JJ - tJ) < 1 && (eJ = "nearest"), cJ && Math.abs(cJ - gJ) < 1 && (sJ = "nearest")
                  } if (SJ) break;
                (ZJ.top < JJ.top || ZJ.bottom > JJ.bottom || ZJ.left < JJ.left || ZJ.right > JJ.right) && (ZJ = {
                  left: Math.max(ZJ.left, JJ.left),
                  right: Math.min(ZJ.right, JJ.right),
                  top: Math.max(ZJ.top, JJ.top),
                  bottom: Math.min(ZJ.bottom, JJ.bottom)
                }), iJ = iJ.assignedSlot || iJ.parentNode
              } else {
                if (11 != iJ.nodeType) break;
                iJ = iJ.host
              }
          }(this.view.scrollDOM, WJ, eJ.head < eJ.anchor ? -1 : 1, JJ.x, JJ.y, Math.max(Math.min(JJ.xMargin, PJ), -PJ), Math.max(Math.min(JJ.yMargin, xJ), -xJ), this.view.textDirection == FZ.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (sJ.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || sJ.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let JJ = this.view.docView.lineAt(eJ.head, 1);
          JJ && JJ.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(JJ) {
        let ZJ = JJ => JJ.isWidget() || JJ.children.some(ZJ);
        return ZJ(this.tile.resolveBlock(JJ, 1).tile)
      }
      destroy() {
        Yc(this.tile)
      }
    }

    function Yc(JJ, ZJ) {
      let cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.get(JJ);
      if (1 != cJ) {
        null == cJ && JJ.destroy();
        for (let cJ of JJ.children) Yc(cJ, ZJ)
      }
    }

    function uc(JJ, ZJ) {
      let cJ = JJ.observer.selectionRange;
      if (!cJ.focusNode) return null;
      let eJ = WZ(cJ.focusNode, cJ.focusOffset),
        sJ = PZ(cJ.focusNode, cJ.focusOffset),
        nJ = eJ || sJ;
      if (sJ && eJ && sJ.node != eJ.node) {
        let ZJ = Sc.get(sJ.node);
        if (!ZJ || ZJ.isText() && ZJ.text != sJ.node.nodeValue) nJ = sJ;
        else if (JJ.docView.lastCompositionAfterCursor) {
          let JJ = Sc.get(eJ.node);
          !JJ || JJ.isText() && JJ.text != eJ.node.nodeValue || (nJ = sJ)
        }
      }
      if (JJ.docView.lastCompositionAfterCursor = nJ != eJ, !nJ) return null;
      let WJ = ZJ - nJ.offset;
      return {
        from: WJ,
        to: WJ + nJ.node.nodeValue.length,
        node: nJ.node
      }
    }
    let Oc = class {
      constructor() {
        this.changes = []
      }
      compareRange(JJ, ZJ) {
        YJ(JJ, ZJ, this.changes)
      }
      comparePoint(JJ, ZJ) {
        YJ(JJ, ZJ, this.changes)
      }
      boundChange(JJ) {
        YJ(JJ, JJ, this.changes)
      }
    };
    class Kc {
      constructor() {
        this.changes = []
      }
      compareRange(JJ, ZJ) {
        YJ(JJ, ZJ, this.changes)
      }
      comparePoint() {}
      boundChange(JJ) {
        YJ(JJ, JJ, this.changes)
      }
    }
    class lc extends zJ {
      constructor(JJ) {
        super(), this.height = JJ
      }
      toDOM() {
        let JJ = document.createElement("div");
        return JJ.className = "cm-gap", this.updateDOM(JJ), JJ
      }
      eq(JJ) {
        return JJ.height == this.height
      }
      updateDOM(JJ) {
        return JJ.style.height = this.height + "px", !0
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

    function Nc(JJ, ZJ, cJ) {
      let eJ = JJ.lineBlockAt(ZJ);
      if (Array.isArray(eJ.type)) {
        let JJ;
        for (let sJ of eJ.type) {
          if (sJ.from > ZJ) break;
          if (!(sJ.to < ZJ)) {
            if (sJ.from < ZJ && sJ.to > ZJ) return sJ;
            JJ && (sJ.type != QJ.Text || JJ.type == sJ.type && !(cJ < 0 ? sJ.from < ZJ : sJ.to > ZJ)) || (JJ = sJ)
          }
        }
        return JJ || eJ
      }
      return eJ
    }

    function yc(JJ, ZJ, cJ, eJ) {
      let sJ = JJ.state.doc.lineAt(ZJ.head),
        nJ = JJ.bidiSpans(sJ),
        WJ = JJ.textDirectionAt(sJ.from);
      for (let PJ = ZJ, xJ = null;;) {
        let ZJ = aZ(sJ, nJ, WJ, PJ, cJ),
          FJ = HZ;
        if (!ZJ) {
          if (sJ.number == (cJ ? JJ.state.doc.lines : 1)) return PJ;
          FJ = "\n", sJ = JJ.state.doc.line(sJ.number + (cJ ? 1 : -1)), nJ = JJ.bidiSpans(sJ), ZJ = JJ.visualLineSide(sJ, !cJ)
        }
        if (xJ) {
          if (!xJ(FJ)) return PJ
        } else {
          if (!eJ) return ZJ;
          xJ = eJ(FJ)
        }
        PJ = ZJ
      }
    }

    function Dc(JJ, ZJ, cJ) {
      for (;;) {
        let eJ = 0;
        for (let sJ of JJ) sJ.between(ZJ - 1, ZJ + 1, ((JJ, sJ, nJ) => {
          if (ZJ > JJ && ZJ < sJ) {
            let nJ = eJ || cJ || (ZJ - JJ < sJ - ZJ ? -1 : 1);
            ZJ = nJ < 0 ? JJ : sJ, eJ = nJ
          }
        }));
        if (!eJ) return ZJ
      }
    }

    function Bc(JJ, ZJ) {
      let cJ = null;
      for (let sJ = 0; sJ < ZJ.Mg.length; sJ++) {
        let nJ = ZJ.Mg[sJ],
          WJ = null;
        if (nJ.empty) {
          let ZJ = Dc(JJ, nJ.from, 0);
          ZJ != nJ.from && (WJ = eJ.i.cursor(ZJ, -1))
        } else {
          let ZJ = Dc(JJ, nJ.from, -1),
            cJ = Dc(JJ, nJ.to, 1);
          ZJ == nJ.from && cJ == nJ.to || (WJ = eJ.i.range(nJ.from == nJ.anchor ? ZJ : cJ, nJ.from == nJ.head ? ZJ : cJ))
        }
        WJ && (cJ || (cJ = ZJ.Mg.slice()), cJ[sJ] = WJ)
      }
      return cJ ? eJ.i.create(cJ, ZJ.mainIndex) : ZJ
    }

    function rc(JJ, ZJ, cJ) {
      let sJ = Dc(JJ.state.facet(ec).map((ZJ => ZJ(JJ))), cJ.from, ZJ.head > cJ.from ? -1 : 1);
      return sJ == cJ.from ? cJ : eJ.i.cursor(sJ, sJ < cJ.from ? 1 : -1)
    }
    class mc {
      constructor(JJ, ZJ) {
        this.pos = JJ, this.assoc = ZJ
      }
    }

    function fc(JJ, ZJ, cJ, sJ) {
      let nJ, WJ = JJ.contentDOM.getBoundingClientRect(),
        PJ = WJ.top + JJ.viewState.paddingTop,
        {
          x: xJ,
          y: FJ
        } = ZJ,
        iJ = FJ - PJ;
      for (;;) {
        if (iJ < 0) return new mc(0, 1);
        if (iJ > JJ.viewState.docHeight) return new mc(JJ.state.doc.length, -1);
        if (nJ = JJ.elementAtHeight(iJ), null == sJ) break;
        if (nJ.type == QJ.Text) {
          if (sJ < 0 ? nJ.to < JJ.viewport.from : nJ.from > JJ.viewport.to) break;
          let ZJ = JJ.docView.coordsAt(sJ < 0 ? nJ.from : nJ.to, sJ > 0 ? -1 : 1);
          if (ZJ && (sJ < 0 ? ZJ.top <= iJ + PJ : ZJ.bottom >= iJ + PJ)) break
        }
        let ZJ = JJ.viewState.heightOracle.textHeight / 2;
        iJ = sJ > 0 ? nJ.bottom + ZJ : nJ.top - ZJ
      }
      if (JJ.viewport.from >= nJ.to || JJ.viewport.to <= nJ.from) {
        if (cJ) return null;
        if (nJ.type == QJ.Text) {
          let ZJ = function(JJ, ZJ, cJ, sJ, nJ) {
            let WJ = Math.round((sJ - ZJ.left) * JJ.defaultCharacterWidth);
            if (JJ.lineWrapping && cJ.height > 1.5 * JJ.defaultLineHeight) {
              let ZJ = JJ.viewState.heightOracle.textHeight;
              WJ += Math.floor((nJ - cJ.top - .5 * (JJ.defaultLineHeight - ZJ)) / ZJ) * JJ.viewState.heightOracle.lineLength
            }
            let PJ = JJ.state.sliceDoc(cJ.from, cJ.to);
            return cJ.from + (0, eJ.ab)(PJ, WJ, JJ.state.tabSize)
          }(JJ, WJ, nJ, xJ, FJ);
          return new mc(ZJ, ZJ == nJ.from ? 1 : -1)
        }
      }
      if (nJ.type != QJ.Text) return iJ < (nJ.top + nJ.bottom) / 2 ? new mc(nJ.from, 1) : new mc(nJ.to, -1);
      let hJ = JJ.docView.lineAt(nJ.from, 2);
      return hJ && hJ.length == nJ.length || (hJ = JJ.docView.lineAt(nJ.from, -2)), new Xc(JJ, xJ, FJ, JJ.textDirectionAt(nJ.from)).scanTile(hJ, nJ.from)
    }
    class Xc {
      constructor(JJ, ZJ, cJ, eJ) {
        this.view = JJ, this.x = ZJ, this.y = cJ, this.baseDir = eJ, this.line = null, this.spans = null
      }
      bidiSpansAt(JJ) {
        return (!this.line || this.line.from > JJ || this.line.to < JJ) && (this.line = this.view.state.doc.lineAt(JJ), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(JJ, ZJ) {
        let {
          line: cJ,
          spans: eJ
        } = this.bidiSpansAt(JJ);
        return eJ[jZ.find(eJ, JJ - cJ.from, -1, ZJ)].level == this.baseDir
      }
      dirAt(JJ, ZJ) {
        let {
          line: cJ,
          spans: eJ
        } = this.bidiSpansAt(JJ);
        return eJ[jZ.find(eJ, JJ - cJ.from, -1, ZJ)].dir
      }
      bidiIn(JJ, ZJ) {
        let {
          spans: cJ,
          line: eJ
        } = this.bidiSpansAt(JJ);
        return cJ.length > 1 || cJ.length && (cJ[0].level != this.baseDir || cJ[0].to + eJ.from < ZJ)
      }
      scan(JJ, ZJ) {
        let cJ, eJ, sJ, nJ = 0,
          WJ = JJ.length - 1,
          PJ = new Set,
          xJ = this.bidiIn(JJ[0], JJ[WJ]),
          FJ = -1,
          iJ = 1e9;
        JJ: for (; nJ < WJ;) {
          let hJ = WJ - nJ,
            SJ = nJ + WJ >> 1;
          ZJ: if (PJ.has(SJ)) {
            let JJ = nJ + Math.floor(Math.random() * hJ);
            for (let ZJ = 0; ZJ < hJ; ZJ++) {
              if (!PJ.has(JJ)) {
                SJ = JJ;
                break ZJ
              }
              JJ++, JJ == WJ && (JJ = nJ)
            }
            break JJ
          } PJ.add(SJ);
          let RJ = ZJ(SJ);
          if (RJ)
            for (let ZJ = 0; ZJ < RJ.length; ZJ++) {
              let PJ = RJ[ZJ],
                hJ = 0;
              if (!(0 == PJ.width && RJ.length > 1)) {
                if (PJ.bottom < this.y)(!cJ || cJ.bottom < PJ.bottom) && (cJ = PJ), hJ = 1;
                else if (PJ.top > this.y)(!eJ || eJ.top > PJ.top) && (eJ = PJ), hJ = -1;
                else {
                  let JJ = PJ.left > this.x ? this.x - PJ.left : PJ.right < this.x ? this.x - PJ.right : 0,
                    ZJ = Math.abs(JJ);
                  ZJ < iJ && (FJ = SJ, iJ = ZJ, sJ = PJ), JJ && (hJ = JJ < 0 == (this.baseDir == FZ.LTR) ? -1 : 1)
                } - 1 != hJ || xJ && !this.baseDirAt(JJ[SJ], 1) ? 1 != hJ || xJ && !this.baseDirAt(JJ[SJ + 1], -1) || (nJ = SJ + 1) : WJ = SJ
              }
            }
        }
        if (!sJ) {
          let sJ = cJ && (!eJ || this.y - cJ.bottom < eJ.top - this.y) ? cJ : eJ;
          return this.y = (sJ.top + sJ.bottom) / 2, this.scan(JJ, ZJ)
        }
        if (iJ) {
          if (cJ && cJ.bottom > sJ.top) return this.y = cJ.bottom - 1, this.scan(JJ, ZJ);
          if (eJ && eJ.top < sJ.bottom) return this.y = eJ.top + 1, this.scan(JJ, ZJ)
        }
        let hJ = (xJ ? this.dirAt(JJ[FJ], 1) : this.baseDir) == FZ.LTR;
        return {
          i: FJ,
          after: this.x > (sJ.left + sJ.right) / 2 == hJ
        }
      }
      scanText(JJ, ZJ) {
        let cJ = [];
        for (let nJ = 0; nJ < JJ.length; nJ = (0, eJ.Z)(JJ.text, nJ)) cJ.push(ZJ + nJ);
        cJ.push(ZJ + JJ.length);
        let sJ = this.scan(cJ, (eJ => {
          let sJ = cJ[eJ] - ZJ,
            nJ = cJ[eJ + 1] - ZJ;
          return eZ(JJ.dom, sJ, nJ).getClientRects()
        }));
        return sJ.after ? new mc(cJ[sJ.i + 1], -1) : new mc(cJ[sJ.i], 1)
      }
      scanTile(JJ, ZJ) {
        if (!JJ.length) return new mc(ZJ, 1);
        if (1 == JJ.children.length) {
          let cJ = JJ.children[0];
          if (cJ.isText()) return this.scanText(cJ, ZJ);
          if (cJ.isComposite()) return this.scanTile(cJ, ZJ)
        }
        let cJ = [ZJ];
        for (let WJ = 0, PJ = ZJ; WJ < JJ.children.length; WJ++) cJ.push(PJ += JJ.children[WJ].length);
        let eJ = this.scan(cJ, (ZJ => {
            let cJ = JJ.children[ZJ];
            return 48 & cJ.flags ? null : (1 == cJ.dom.nodeType ? cJ.dom : eZ(cJ.dom, 0, cJ.length)).getClientRects()
          })),
          sJ = JJ.children[eJ.i],
          nJ = cJ[eJ.i];
        return sJ.isText() ? this.scanText(sJ, nJ) : sJ.isComposite() ? this.scanTile(sJ, nJ) : eJ.after ? new mc(cJ[eJ.i + 1], -1) : new mc(nJ, 1)
      }
    }
    const Uc = "\uffff";
    class Tc {
      constructor(JJ, ZJ) {
        this.points = JJ, this.view = ZJ, this.text = "", this.lineSeparator = ZJ.state.facet(eJ.j.lineSeparator)
      }
      append(JJ) {
        this.text += JJ
      }
      lineBreak() {
        this.text += Uc
      }
      readRange(JJ, ZJ) {
        if (!JJ) return this;
        let cJ = JJ.parentNode;
        for (let eJ = JJ;;) {
          this.findPointBefore(cJ, eJ);
          let JJ = this.text.length;
          this.readNode(eJ);
          let sJ = Sc.get(eJ),
            nJ = eJ.nextSibling;
          if (nJ == ZJ) {
            (null === sJ || void 0 === sJ ? void 0 : sJ.breakAfter) && !nJ && cJ != this.view.contentDOM && this.lineBreak();
            break
          }
          let WJ = Sc.get(nJ);
          (sJ && WJ ? sJ.breakAfter : (sJ ? sJ.breakAfter : BJ(eJ)) || BJ(nJ) && ("BR" != eJ.nodeName || (null === sJ || void 0 === sJ ? void 0 : sJ.isWidget())) && this.text.length > JJ) && !Je(nJ, ZJ) && this.lineBreak(), eJ = nJ
        }
        return this.findPointBefore(cJ, ZJ), this
      }
      readTextNode(JJ) {
        let ZJ = JJ.nodeValue;
        for (let cJ of this.points) cJ.node == JJ && (cJ.pos = this.text.length + Math.min(cJ.offset, ZJ.length));
        for (let cJ = 0, eJ = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let sJ, nJ = -1,
            WJ = 1;
          if (this.lineSeparator ? (nJ = ZJ.indexOf(this.lineSeparator, cJ), WJ = this.lineSeparator.length) : (sJ = eJ.exec(ZJ)) && (nJ = sJ.index, WJ = sJ[0].length), this.append(ZJ.slice(cJ, nJ < 0 ? ZJ.length : nJ)), nJ < 0) break;
          if (this.lineBreak(), WJ > 1)
            for (let ZJ of this.points) ZJ.node == JJ && ZJ.pos > this.text.length && (ZJ.pos -= WJ - 1);
          cJ = nJ + WJ
        }
      }
      readNode(JJ) {
        let ZJ = Sc.get(JJ),
          cJ = ZJ && ZJ.overrideDOMText;
        if (null != cJ) {
          this.findPointInside(JJ, cJ.length);
          for (let JJ = cJ.iter(); !JJ.next().done;) JJ.lineBreak ? this.lineBreak() : this.append(JJ.value)
        } else 3 == JJ.nodeType ? this.readTextNode(JJ) : "BR" == JJ.nodeName ? JJ.nextSibling && this.lineBreak() : 1 == JJ.nodeType && this.readRange(JJ.firstChild, null)
      }
      findPointBefore(JJ, ZJ) {
        for (let cJ of this.points) cJ.node == JJ && JJ.childNodes[cJ.offset] == ZJ && (cJ.pos = this.text.length)
      }
      findPointInside(JJ, ZJ) {
        for (let cJ of this.points)(3 == JJ.nodeType ? cJ.node == JJ : JJ.contains(cJ.node)) && (cJ.pos = this.text.length + (oc(JJ, cJ.node, cJ.offset) ? ZJ : 0))
      }
    }

    function oc(JJ, ZJ, cJ) {
      for (;;) {
        if (!ZJ || cJ < mJ(ZJ)) return !1;
        if (ZJ == JJ) return !0;
        cJ = DJ(ZJ) + 1, ZJ = ZJ.parentNode
      }
    }

    function Je(JJ, ZJ) {
      let cJ;
      for (; JJ != ZJ && JJ; JJ = JJ.nextSibling) {
        let ZJ = Sc.get(JJ);
        if (!(null === ZJ || void 0 === ZJ ? void 0 : ZJ.isWidget())) return !1;
        ZJ && (cJ || (cJ = [])).push(ZJ)
      }
      if (cJ)
        for (let eJ of cJ) {
          let JJ = eJ.overrideDOMText;
          if (null === JJ || void 0 === JJ ? void 0 : JJ.length) return !1
        }
      return !0
    }
    class Ze {
      constructor(JJ, ZJ) {
        this.node = JJ, this.offset = ZJ, this.pos = -1
      }
    }
    class ce {
      constructor(JJ, ZJ, cJ, sJ) {
        this.typeOver = sJ, this.bounds = null, this.text = "", this.domChanged = ZJ > -1;
        let {
          impreciseHead: nJ,
          impreciseAnchor: WJ
        } = JJ.docView, PJ = JJ.state.selection;
        if (JJ.state.readOnly && ZJ > -1) this.newSel = null;
        else if (ZJ > -1 && (this.bounds = ee(JJ.docView.tile, ZJ, cJ, 0))) {
          let ZJ = nJ || WJ ? [] : function(JJ) {
              let ZJ = [];
              if (JJ.root.activeElement != JJ.contentDOM) return ZJ;
              let {
                anchorNode: cJ,
                anchorOffset: eJ,
                focusNode: sJ,
                focusOffset: nJ
              } = JJ.observer.selectionRange;
              cJ && (ZJ.push(new Ze(cJ, eJ)), sJ == cJ && nJ == eJ || ZJ.push(new Ze(sJ, nJ)));
              return ZJ
            }(JJ),
            cJ = new Tc(ZJ, JJ);
          cJ.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = cJ.text, this.newSel = function(JJ, ZJ) {
            if (0 == JJ.length) return null;
            let cJ = JJ[0].pos,
              sJ = 2 == JJ.length ? JJ[1].pos : cJ;
            return cJ > -1 && sJ > -1 ? eJ.i.single(cJ + ZJ, sJ + ZJ) : null
          }(ZJ, this.bounds.from)
        } else {
          let ZJ = JJ.observer.selectionRange,
            cJ = nJ && nJ.node == ZJ.focusNode && nJ.offset == ZJ.focusOffset || !KJ(JJ.contentDOM, ZJ.focusNode) ? PJ.main.head : JJ.docView.posFromDOM(ZJ.focusNode, ZJ.focusOffset),
            sJ = WJ && WJ.node == ZJ.anchorNode && WJ.offset == ZJ.anchorOffset || !KJ(JJ.contentDOM, ZJ.anchorNode) ? PJ.main.anchor : JJ.docView.posFromDOM(ZJ.anchorNode, ZJ.anchorOffset),
            xJ = JJ.viewport;
          if ((AJ.ios || AJ.chrome) && PJ.main.empty && cJ != sJ && (xJ.from > 0 || xJ.to < JJ.state.doc.length)) {
            let ZJ = Math.min(cJ, sJ),
              eJ = Math.max(cJ, sJ),
              nJ = xJ.from - ZJ,
              WJ = xJ.to - eJ;
            0 != nJ && 1 != nJ && 0 != ZJ || 0 != WJ && -1 != WJ && eJ != JJ.state.doc.length || (cJ = 0, sJ = JJ.state.doc.length)
          }
          if (JJ.inputState.composing > -1 && PJ.Mg.length > 1) this.newSel = PJ.replaceRange(eJ.i.range(sJ, cJ));
          else if (JJ.lineWrapping && sJ == cJ && (!PJ.main.empty || PJ.main.head != cJ) && JJ.inputState.lastTouchTime > Date.now() - 100) {
            let ZJ = JJ.coordsAtPos(cJ, -1),
              sJ = 0;
            ZJ && (sJ = JJ.inputState.lastTouchY <= ZJ.bottom ? -1 : 1), this.newSel = eJ.i.create([eJ.i.cursor(cJ, sJ)])
          } else this.newSel = eJ.i.single(sJ, cJ)
        }
      }
    }

    function ee(JJ, ZJ, cJ, eJ) {
      if (JJ.isComposite()) {
        let sJ = -1,
          nJ = -1,
          WJ = -1,
          PJ = -1;
        for (let xJ = 0, FJ = eJ, iJ = eJ; xJ < JJ.children.length; xJ++) {
          let eJ = JJ.children[xJ],
            hJ = FJ + eJ.length;
          if (FJ < ZJ && hJ > cJ) return ee(eJ, ZJ, cJ, FJ);
          if (hJ >= ZJ && -1 == sJ && (sJ = xJ, nJ = FJ), FJ > cJ && eJ.dom.parentNode == JJ.dom) {
            WJ = xJ, PJ = iJ;
            break
          }
          iJ = hJ, FJ = hJ + eJ.breakAfter
        }
        return {
          from: nJ,
          to: PJ < 0 ? eJ + JJ.length : PJ,
          startDOM: (sJ ? JJ.children[sJ - 1].dom.nextSibling : null) || JJ.dom.firstChild,
          endDOM: WJ < JJ.children.length && WJ >= 0 ? JJ.children[WJ].dom : null
        }
      }
      return JJ.isText() ? {
        from: eJ,
        to: eJ + JJ.length,
        startDOM: JJ.dom,
        endDOM: JJ.dom.nextSibling
      } : null
    }

    function se(JJ, ZJ) {
      let cJ, {
          newSel: sJ
        } = ZJ,
        {
          state: nJ
        } = JJ,
        WJ = nJ.selection.main,
        PJ = JJ.inputState.lastKeyTime > Date.now() - 100 ? JJ.inputState.lastKeyCode : -1;
      if (ZJ.bounds) {
        let {
          from: JJ,
          to: sJ
        } = ZJ.bounds, xJ = WJ.from, FJ = null;
        (8 === PJ || AJ.android && ZJ.text.length < sJ - JJ) && (xJ = WJ.to, FJ = "end");
        let iJ, hJ, SJ = nJ.doc.sliceString(JJ, sJ, Uc);
        !WJ.empty && WJ.from >= JJ && WJ.to <= sJ && (ZJ.typeOver || SJ != ZJ.text) && SJ.slice(0, WJ.from - JJ) == ZJ.text.slice(0, WJ.from - JJ) && SJ.slice(WJ.to - JJ) == ZJ.text.slice(iJ = ZJ.text.length - (SJ.length - (WJ.to - JJ))) ? cJ = {
          from: WJ.from,
          to: WJ.to,
          insert: eJ.H.of(ZJ.text.slice(WJ.from - JJ, iJ).split(Uc))
        } : (hJ = We(SJ, ZJ.text, xJ - JJ, FJ)) && (AJ.chrome && 13 == PJ && hJ.toB == hJ.from + 2 && ZJ.text.slice(hJ.from, hJ.toB) == Uc + Uc && hJ.toB--, cJ = {
          from: JJ + hJ.from,
          to: JJ + hJ.toA,
          insert: eJ.H.of(ZJ.text.slice(hJ.from, hJ.toB).split(Uc))
        })
      } else sJ && (!JJ.hasFocus && nJ.facet(rZ) || Pe(sJ, WJ)) && (sJ = null);
      if (!cJ && !sJ) return !1;
      if ((AJ.mac || AJ.android) && cJ && cJ.from == cJ.to && cJ.from == WJ.head - 1 && /^\. ?$/.test(cJ.insert.toString()) && "off" == JJ.contentDOM.getAttribute("autocorrect") ? (sJ && 2 == cJ.insert.length && (sJ = eJ.i.single(sJ.main.anchor - 1, sJ.main.head - 1)), cJ = {
          from: cJ.from,
          to: cJ.to,
          insert: eJ.H.of([cJ.insert.toString().replace(".", " ")])
        }) : nJ.doc.lineAt(WJ.from).to < WJ.to && JJ.docView.lineHasWidget(WJ.to) && JJ.inputState.insertingTextAt > Date.now() - 50 ? cJ = {
          from: WJ.from,
          to: WJ.to,
          insert: nJ.toText(JJ.inputState.insertingText)
        } : AJ.chrome && cJ && cJ.from == cJ.to && cJ.from == WJ.head && "\n " == cJ.insert.toString() && JJ.lineWrapping && (sJ && (sJ = eJ.i.single(sJ.main.anchor - 1, sJ.main.head - 1)), cJ = {
          from: WJ.from,
          to: WJ.to,
          insert: eJ.H.of([" "])
        }), cJ) return ne(JJ, cJ, sJ, PJ);
      if (sJ && !Pe(sJ, WJ)) {
        let ZJ = !1,
          cJ = "select";
        return JJ.inputState.lastSelectionTime > Date.now() - 50 && ("select" == JJ.inputState.lastSelectionOrigin && (ZJ = !0), cJ = JJ.inputState.lastSelectionOrigin, "select.pointer" == cJ && (sJ = Bc(nJ.facet(ec).map((ZJ => ZJ(JJ))), sJ))), JJ.dispatch({
          selection: sJ,
          scrollIntoView: ZJ,
          userEvent: cJ
        }), !0
      }
      return !1
    }

    function ne(JJ, ZJ, cJ) {
      let sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (AJ.ios && JJ.inputState.flushIOSKey(ZJ)) return !0;
      let nJ = JJ.state.selection.main;
      if (AJ.android && (ZJ.to == nJ.to && (ZJ.from == nJ.from || ZJ.from == nJ.from - 1 && " " == JJ.state.sliceDoc(ZJ.from, nJ.from)) && 1 == ZJ.insert.length && 2 == ZJ.insert.lines && sZ(JJ.contentDOM, "Enter", 13) || (ZJ.from == nJ.from - 1 && ZJ.to == nJ.to && 0 == ZJ.insert.length || 8 == sJ && ZJ.insert.length < ZJ.to - ZJ.from && ZJ.to > nJ.head) && sZ(JJ.contentDOM, "Backspace", 8) || ZJ.from == nJ.from && ZJ.to == nJ.to + 1 && 0 == ZJ.insert.length && sZ(JJ.contentDOM, "Delete", 46))) return !0;
      let WJ, PJ = ZJ.insert.toString();
      JJ.inputState.composing >= 0 && JJ.inputState.composing++;
      let xJ = () => WJ || (WJ = function(JJ, ZJ, cJ) {
        let sJ, nJ = JJ.state,
          WJ = nJ.selection.main,
          PJ = -1;
        if (ZJ.from == ZJ.to && ZJ.from < WJ.from || ZJ.from > WJ.to) {
          let cJ = ZJ.from < WJ.from ? -1 : 1,
            eJ = cJ < 0 ? WJ.from : WJ.to,
            sJ = Dc(nJ.facet(ec).map((ZJ => ZJ(JJ))), eJ, cJ);
          ZJ.from == sJ && (PJ = sJ)
        }
        if (PJ > -1) sJ = {
          changes: ZJ,
          selection: eJ.i.cursor(ZJ.from + ZJ.insert.length, -1)
        };
        else if (ZJ.from >= WJ.from && ZJ.to <= WJ.to && ZJ.to - ZJ.from >= (WJ.to - WJ.from) / 3 && (!cJ || cJ.main.empty && cJ.main.from == ZJ.from + ZJ.insert.length) && JJ.inputState.composing < 0) {
          let cJ = WJ.from < ZJ.from ? nJ.sliceDoc(WJ.from, ZJ.from) : "",
            eJ = WJ.to > ZJ.to ? nJ.sliceDoc(ZJ.to, WJ.to) : "";
          sJ = nJ.replaceSelection(JJ.state.toText(cJ + ZJ.insert.sliceString(0, void 0, JJ.state.lineBreak) + eJ))
        } else {
          let PJ = nJ.changes(ZJ),
            xJ = cJ && cJ.main.to <= PJ.newLength ? cJ.main : void 0;
          if (nJ.selection.Mg.length > 1 && (JJ.inputState.composing >= 0 || JJ.inputState.compositionPendingChange) && ZJ.to <= WJ.to + 10 && ZJ.to >= WJ.to - 10) {
            let FJ, iJ = JJ.state.sliceDoc(ZJ.from, ZJ.to),
              hJ = cJ && uc(JJ, cJ.main.head);
            if (hJ) {
              let JJ = ZJ.insert.length - (ZJ.to - ZJ.from);
              FJ = {
                from: hJ.from,
                to: hJ.to - JJ
              }
            } else FJ = JJ.state.doc.lineAt(WJ.head);
            let SJ = WJ.to - ZJ.to;
            sJ = nJ.changeByRange((cJ => {
              if (cJ.from == WJ.from && cJ.to == WJ.to) return {
                changes: PJ,
                range: xJ || cJ.map(PJ)
              };
              let sJ = cJ.to - SJ,
                hJ = sJ - iJ.length;
              if (JJ.state.sliceDoc(hJ, sJ) != iJ || sJ >= FJ.from && hJ <= FJ.to) return {
                range: cJ
              };
              let RJ = nJ.changes({
                  from: hJ,
                  to: sJ,
                  insert: ZJ.insert
                }),
                CJ = cJ.to - WJ.to;
              return {
                changes: RJ,
                range: xJ ? eJ.i.range(Math.max(0, xJ.anchor + CJ), Math.max(0, xJ.head + CJ)) : cJ.map(RJ)
              }
            }))
          } else sJ = {
            changes: PJ,
            selection: xJ && nJ.selection.replaceRange(xJ)
          }
        }
        let xJ = "input.type";
        (JJ.composing || JJ.inputState.compositionPendingChange && JJ.inputState.compositionEndedAt > Date.now() - 50) && (JJ.inputState.compositionPendingChange = !1, xJ += ".compose", JJ.inputState.compositionFirstChange && (xJ += ".start", JJ.inputState.compositionFirstChange = !1));
        return nJ.update(sJ, {
          userEvent: xJ,
          scrollIntoView: !0
        })
      }(JJ, ZJ, cJ));
      return JJ.state.facet(dZ).some((cJ => cJ(JJ, ZJ.from, ZJ.to, PJ, xJ))) || JJ.dispatch(xJ()), !0
    }

    function We(JJ, ZJ, cJ, eJ) {
      let sJ = Math.min(JJ.length, ZJ.length),
        nJ = 0;
      for (; nJ < sJ && JJ.charCodeAt(nJ) == ZJ.charCodeAt(nJ);) nJ++;
      if (nJ == sJ && JJ.length == ZJ.length) return null;
      let WJ = JJ.length,
        PJ = ZJ.length;
      for (; WJ > 0 && PJ > 0 && JJ.charCodeAt(WJ - 1) == ZJ.charCodeAt(PJ - 1);) WJ--, PJ--;
      if ("end" == eJ) {
        cJ -= WJ + Math.max(0, nJ - Math.min(WJ, PJ)) - nJ
      }
      if (WJ < nJ && JJ.length < ZJ.length) {
        nJ -= cJ <= nJ && cJ >= WJ ? nJ - cJ : 0, PJ = nJ + (PJ - WJ), WJ = nJ
      } else if (PJ < nJ) {
        nJ -= cJ <= nJ && cJ >= PJ ? nJ - cJ : 0, WJ = nJ + (WJ - PJ), PJ = nJ
      }
      return {
        from: nJ,
        toA: WJ,
        toB: PJ
      }
    }

    function Pe(JJ, ZJ) {
      return ZJ.head == JJ.main.head && ZJ.anchor == JJ.main.anchor
    }
    class xe {
      setSelectionOrigin(JJ) {
        this.lastSelectionOrigin = JJ, this.lastSelectionTime = Date.now()
      }
      constructor(JJ) {
        this.view = JJ, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = JJ.hasFocus, AJ.safari && JJ.contentDOM.addEventListener("input", (() => null)), AJ.gecko && function(JJ) {
          Ge.has(JJ) || (Ge.add(JJ), JJ.addEventListener("copy", (() => {})), JJ.addEventListener("cut", (() => {})))
        }(JJ.contentDOM.ownerDocument)
      }
      handleEvent(JJ) {
        (function(JJ, ZJ) {
          if (!ZJ.bubbles) return !0;
          if (ZJ.defaultPrevented) return !1;
          for (let cJ, eJ = ZJ.target; eJ != JJ.contentDOM; eJ = eJ.parentNode)
            if (!eJ || 11 == eJ.nodeType || (cJ = Sc.get(eJ)) && cJ.isWidget() && !cJ.isHidden && cJ.widget.ignoreEvent(ZJ)) return !1;
          return !0
        })(this.view, JJ) && !this.ignoreDuringComposition(JJ) && ("keydown" == JJ.type && this.keydown(JJ) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(JJ.type, JJ))) : this.runHandlers(JJ.type, JJ)))
      }
      runHandlers(JJ, ZJ) {
        let cJ = this.handlers[JJ];
        if (cJ) {
          for (let JJ of cJ.observers) JJ(this.view, ZJ);
          for (let JJ of cJ.handlers) {
            if (ZJ.defaultPrevented) break;
            if (JJ(this.view, ZJ)) {
              ZJ.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(JJ) {
        let ZJ = ie(JJ),
          cJ = this.handlers,
          eJ = this.view.contentDOM;
        for (let sJ in ZJ)
          if ("scroll" != sJ) {
            let JJ = !ZJ[sJ].handlers.length,
              nJ = cJ[sJ];
            nJ && JJ != !nJ.handlers.length && (eJ.removeEventListener(sJ, this.handleEvent), nJ = null), nJ || eJ.addEventListener(sJ, this.handleEvent, {
              passive: JJ
            })
          } for (let sJ in cJ) "scroll" == sJ || ZJ[sJ] || eJ.removeEventListener(sJ, this.handleEvent);
        this.handlers = ZJ
      }
      keydown(JJ) {
        if (this.lastKeyCode = JJ.keyCode, this.lastKeyTime = Date.now(), 9 == JJ.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != JJ.keyCode && Re.indexOf(JJ.keyCode) < 0 && (this.tabFocusMode = -1), AJ.android && AJ.chrome && !JJ.synthetic && (13 == JJ.keyCode || 8 == JJ.keyCode)) return this.view.observer.delayAndroidKey(JJ.key, JJ.keyCode), !0;
        let ZJ;
        return !AJ.ios || JJ.synthetic || JJ.altKey || JJ.metaKey || JJ.shiftKey || !((ZJ = he.find((ZJ => ZJ.keyCode == JJ.keyCode))) && !JJ.ctrlKey || Se.indexOf(JJ.key) > -1 && JJ.ctrlKey) ? (229 != JJ.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = ZJ || JJ, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(JJ) {
        let ZJ = this.pendingIOSKey;
        return !!ZJ && (!("Enter" == ZJ.key && JJ && JJ.from < JJ.to && /^\S+$/.test(JJ.insert.toString())) && (this.pendingIOSKey = void 0, sZ(this.view.contentDOM, ZJ.key, ZJ.keyCode, ZJ instanceof KeyboardEvent ? ZJ : void 0)))
      }
      ignoreDuringComposition(JJ) {
        return !(!/^key/.test(JJ.type) || JJ.synthetic) && (this.composing > 0 || !!(AJ.safari && !AJ.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(JJ) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = JJ
      }
      update(JJ) {
        this.view.observer.update(JJ), this.mouseSelection && this.mouseSelection.update(JJ), this.draggedContent && JJ.docChanged && (this.draggedContent = this.draggedContent.map(JJ.changes)), JJ.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function Fe(JJ, ZJ) {
      return (cJ, eJ) => {
        try {
          return ZJ.call(JJ, eJ, cJ)
        } catch (sJ) {
          BZ(cJ.state, sJ)
        }
      }
    }

    function ie(JJ) {
      let ZJ = Object.create(null);

      function cJ(JJ) {
        return ZJ[JJ] || (ZJ[JJ] = {
          observers: [],
          handlers: []
        })
      }
      for (let eJ of JJ) {
        let JJ = eJ.spec,
          ZJ = JJ && JJ.plugin.domEventHandlers,
          sJ = JJ && JJ.plugin.domEventObservers;
        if (ZJ)
          for (let nJ in ZJ) {
            let JJ = ZJ[nJ];
            JJ && cJ(nJ).handlers.push(Fe(eJ.value, JJ))
          }
        if (sJ)
          for (let nJ in sJ) {
            let JJ = sJ[nJ];
            JJ && cJ(nJ).observers.push(Fe(eJ.value, JJ))
          }
      }
      for (let eJ in ge) cJ(eJ).handlers.push(ge[eJ]);
      for (let eJ in pe) cJ(eJ).observers.push(pe[eJ]);
      return ZJ
    }
    const he = [{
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
      Se = "dthko",
      Re = [16, 17, 18, 20, 91, 92, 224, 225];

    function Ce(JJ) {
      return .7 * Math.max(0, JJ) + 8
    }
    class te {
      constructor(JJ, ZJ, cJ, sJ) {
        this.view = JJ, this.startEvent = ZJ, this.style = cJ, this.mustSelect = sJ, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = ZJ, this.scrollParents = TJ(JJ.contentDOM), this.atoms = JJ.state.facet(ec).map((ZJ => ZJ(JJ)));
        let nJ = JJ.contentDOM.ownerDocument;
        nJ.addEventListener("mousemove", this.move = this.move.bind(this)), nJ.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = ZJ.shiftKey, this.multiple = JJ.state.facet(eJ.j.allowMultipleSelections) && function(JJ, ZJ) {
          let cJ = JJ.state.facet(zZ);
          return cJ.length ? cJ[0](ZJ) : AJ.mac ? ZJ.metaKey : ZJ.ctrlKey
        }(JJ, ZJ), this.dragging = !(! function(JJ, ZJ) {
          let {
            main: cJ
          } = JJ.state.selection;
          if (cJ.empty) return !1;
          let eJ = OJ(JJ.root);
          if (!eJ || 0 == eJ.rangeCount) return !0;
          let sJ = eJ.getRangeAt(0).getClientRects();
          for (let nJ = 0; nJ < sJ.length; nJ++) {
            let JJ = sJ[nJ];
            if (JJ.left <= ZJ.clientX && JJ.right >= ZJ.clientX && JJ.top <= ZJ.clientY && JJ.bottom >= ZJ.clientY) return !0
          }
          return !1
        }(JJ, ZJ) || 1 != He(ZJ)) && null
      }
      start(JJ) {
        !1 === this.dragging && this.select(JJ)
      }
      move(JJ) {
        if (0 == JJ.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (ZJ = this.startEvent, cJ = JJ, Math.max(Math.abs(ZJ.clientX - cJ.clientX), Math.abs(ZJ.clientY - cJ.clientY)) < 10)) return;
        var ZJ, cJ;
        this.select(this.lastEvent = JJ);
        let eJ = 0,
          sJ = 0,
          nJ = 0,
          WJ = 0,
          PJ = this.view.win.innerWidth,
          xJ = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: nJ,
          right: PJ
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: WJ,
          bottom: xJ
        } = this.scrollParents.y.getBoundingClientRect());
        let FJ = Pc(this.view);
        JJ.clientX - FJ.left <= nJ + 6 ? eJ = -Ce(nJ - JJ.clientX) : JJ.clientX + FJ.right >= PJ - 6 && (eJ = Ce(JJ.clientX - PJ)), JJ.clientY - FJ.top <= WJ + 6 ? sJ = -Ce(WJ - JJ.clientY) : JJ.clientY + FJ.bottom >= xJ - 6 && (sJ = Ce(JJ.clientY - xJ)), this.setScrollSpeed(eJ, sJ)
      }
      up(JJ) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || JJ.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let JJ = this.view.contentDOM.ownerDocument;
        JJ.removeEventListener("mousemove", this.move), JJ.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(JJ, ZJ) {
        this.scrollSpeed = {
          x: JJ,
          y: ZJ
        }, JJ || ZJ ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: JJ,
          y: ZJ
        } = this.scrollSpeed;
        JJ && this.scrollParents.x && (this.scrollParents.x.scrollLeft += JJ, JJ = 0), ZJ && this.scrollParents.y && (this.scrollParents.y.scrollTop += ZJ, ZJ = 0), (JJ || ZJ) && this.view.win.scrollBy(JJ, ZJ), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(JJ) {
        let {
          view: ZJ
        } = this, cJ = Bc(this.atoms, this.style.get(JJ, this.extend, this.multiple));
        !this.mustSelect && cJ.eq(ZJ.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: cJ,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(JJ) {
        JJ.transactions.some((JJ => JJ.isUserEvent("input.type"))) ? this.destroy() : this.style.update(JJ) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const ge = Object.create(null),
      pe = Object.create(null),
      qe = AJ.ie && AJ.ie_version < 15 || AJ.ios && AJ.webkit_version < 604;

    function je(JJ, ZJ, cJ) {
      for (let eJ of JJ.facet(ZJ)) cJ = eJ(cJ, JJ);
      return cJ
    }

    function Ie(JJ, ZJ) {
      ZJ = je(JJ.state, YZ, ZJ);
      let cJ, {
          state: sJ
        } = JJ,
        nJ = 1,
        WJ = sJ.toText(ZJ),
        PJ = WJ.lines == sJ.selection.Mg.length;
      if (null != ve && sJ.selection.Mg.every((JJ => JJ.empty)) && ve == WJ.toString()) {
        let JJ = -1;
        cJ = sJ.changeByRange((cJ => {
          let xJ = sJ.doc.lineAt(cJ.from);
          if (xJ.from == JJ) return {
            range: cJ
          };
          JJ = xJ.from;
          let FJ = sJ.toText((PJ ? WJ.line(nJ++).text : ZJ) + sJ.lineBreak);
          return {
            changes: {
              from: xJ.from,
              insert: FJ
            },
            range: eJ.i.cursor(cJ.from + FJ.length)
          }
        }))
      } else cJ = PJ ? sJ.changeByRange((JJ => {
        let ZJ = WJ.line(nJ++);
        return {
          changes: {
            from: JJ.from,
            to: JJ.to,
            insert: ZJ.text
          },
          range: eJ.i.cursor(JJ.from + ZJ.length)
        }
      })) : sJ.replaceSelection(WJ);
      JJ.dispatch(cJ, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function we(JJ, ZJ, cJ, sJ) {
      if (1 == sJ) return eJ.i.cursor(ZJ, cJ);
      if (2 == sJ) return function(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          sJ = JJ.charCategorizer(ZJ),
          nJ = JJ.doc.lineAt(ZJ),
          WJ = ZJ - nJ.from;
        if (0 == nJ.length) return eJ.i.cursor(ZJ);
        0 == WJ ? cJ = 1 : WJ == nJ.length && (cJ = -1);
        let PJ = WJ,
          xJ = WJ;
        cJ < 0 ? PJ = (0, eJ.Z)(nJ.text, WJ, !1) : xJ = (0, eJ.Z)(nJ.text, WJ);
        let FJ = sJ(nJ.text.slice(PJ, xJ));
        for (; PJ > 0;) {
          let JJ = (0, eJ.Z)(nJ.text, PJ, !1);
          if (sJ(nJ.text.slice(JJ, PJ)) != FJ) break;
          PJ = JJ
        }
        for (; xJ < nJ.length;) {
          let JJ = (0, eJ.Z)(nJ.text, xJ);
          if (sJ(nJ.text.slice(xJ, JJ)) != FJ) break;
          xJ = JJ
        }
        return eJ.i.range(PJ + nJ.from, xJ + nJ.from)
      }(JJ.state, ZJ, cJ);
      {
        let sJ = JJ.docView.lineAt(ZJ, cJ),
          nJ = JJ.state.doc.lineAt(sJ ? sJ.posAtEnd : ZJ),
          WJ = sJ ? sJ.posAtStart : nJ.from,
          PJ = sJ ? sJ.posAtEnd : nJ.to;
        return PJ < JJ.state.doc.length && PJ == nJ.to && PJ++, eJ.i.range(WJ, PJ)
      }
    }
    pe.scroll = JJ => {
      JJ.inputState.lastScrollTop = JJ.scrollDOM.scrollTop, JJ.inputState.lastScrollLeft = JJ.scrollDOM.scrollLeft
    }, pe.wheel = pe.mousewheel = JJ => {
      JJ.inputState.lastWheelEvent = Date.now()
    }, ge.keydown = (JJ, ZJ) => (JJ.inputState.setSelectionOrigin("select"), 27 == ZJ.keyCode && 0 != JJ.inputState.tabFocusMode && (JJ.inputState.tabFocusMode = Date.now() + 2e3), !1), pe.touchstart = (JJ, ZJ) => {
      let cJ = JJ.inputState,
        eJ = ZJ.targetTouches[0];
      cJ.lastTouchTime = Date.now(), eJ && (cJ.lastTouchX = eJ.clientX, cJ.lastTouchY = eJ.clientY), cJ.setSelectionOrigin("select.pointer")
    }, pe.touchmove = JJ => {
      JJ.inputState.setSelectionOrigin("select.pointer")
    }, ge.mousedown = (JJ, ZJ) => {
      if (JJ.observer.flush(), JJ.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let cJ = null;
      for (let eJ of JJ.state.facet(VZ))
        if (cJ = eJ(JJ, ZJ), cJ) break;
      if (cJ || 0 != ZJ.button || (cJ = function(JJ, ZJ) {
          let cJ = JJ.posAndSideAtCoords({
              x: ZJ.clientX,
              y: ZJ.clientY
            }, !1),
            sJ = He(ZJ),
            nJ = JJ.state.selection;
          return {
            update(JJ) {
              JJ.docChanged && (cJ.pos = JJ.changes.mapPos(cJ.pos), nJ = nJ.map(JJ.changes))
            },
            get(ZJ, WJ, PJ) {
              let xJ, FJ = JJ.posAndSideAtCoords({
                  x: ZJ.clientX,
                  y: ZJ.clientY
                }, !1),
                iJ = we(JJ, FJ.pos, FJ.assoc, sJ);
              if (cJ.pos != FJ.pos && !WJ) {
                let ZJ = we(JJ, cJ.pos, cJ.assoc, sJ),
                  nJ = Math.min(ZJ.from, iJ.from),
                  WJ = Math.max(ZJ.to, iJ.to);
                iJ = nJ < iJ.from ? eJ.i.range(nJ, WJ, iJ.assoc) : eJ.i.range(WJ, nJ, iJ.assoc)
              }
              return WJ ? nJ.replaceRange(nJ.main.extend(iJ.from, iJ.to, iJ.assoc)) : PJ && 1 == sJ && nJ.Mg.length > 1 && (xJ = function(JJ, ZJ) {
                for (let cJ = 0; cJ < JJ.Mg.length; cJ++) {
                  let {
                    from: sJ,
                    to: nJ
                  } = JJ.Mg[cJ];
                  if (sJ <= ZJ && nJ >= ZJ) return eJ.i.create(JJ.Mg.slice(0, cJ).concat(JJ.Mg.slice(cJ + 1)), JJ.mainIndex == cJ ? 0 : JJ.mainIndex - (JJ.mainIndex > cJ ? 1 : 0))
                }
                return null
              }(nJ, FJ.pos)) ? xJ : PJ ? nJ.addRange(iJ) : eJ.i.create([iJ])
            }
          }
        }(JJ, ZJ)), cJ) {
        let eJ = !JJ.hasFocus;
        JJ.inputState.startMouseSelection(new te(JJ, ZJ, cJ, eJ)), eJ && JJ.observer.ignore((() => {
          cZ(JJ.contentDOM);
          let ZJ = JJ.root.activeElement;
          ZJ && !ZJ.contains(JJ.contentDOM) && ZJ.blur()
        }));
        let sJ = JJ.inputState.mouseSelection;
        if (sJ) return sJ.start(ZJ), !1 === sJ.dragging
      } else JJ.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Le = AJ.ie && AJ.ie_version <= 11;
    let Ae = null,
      be = 0,
      Ee = 0;

    function He(JJ) {
      if (!Le) return JJ.detail;
      let ZJ = Ae,
        cJ = Ee;
      return Ae = JJ, Ee = Date.now(), be = !ZJ || cJ > Date.now() - 400 && Math.abs(ZJ.clientX - JJ.clientX) < 2 && Math.abs(ZJ.clientY - JJ.clientY) < 2 ? (be + 1) % 3 : 1
    }

    function ae(JJ, ZJ, cJ, eJ) {
      if (!(cJ = je(JJ.state, YZ, cJ))) return;
      let sJ = JJ.posAtCoords({
          x: ZJ.clientX,
          y: ZJ.clientY
        }, !1),
        {
          draggedContent: nJ
        } = JJ.inputState,
        WJ = eJ && nJ && function(JJ, ZJ) {
          let cJ = JJ.state.facet(QZ);
          return cJ.length ? cJ[0](ZJ) : AJ.mac ? !ZJ.altKey : !ZJ.ctrlKey
        }(JJ, ZJ) ? {
          from: nJ.from,
          to: nJ.to
        } : null,
        PJ = {
          from: sJ,
          insert: cJ
        },
        xJ = JJ.state.changes(WJ ? [WJ, PJ] : PJ);
      JJ.focus(), JJ.dispatch({
        changes: xJ,
        selection: {
          anchor: xJ.mapPos(sJ, -1),
          head: xJ.mapPos(sJ, 1)
        },
        userEvent: WJ ? "move.drop" : "input.drop"
      }), JJ.inputState.draggedContent = null
    }
    ge.dragstart = (JJ, ZJ) => {
      let {
        selection: {
          main: cJ
        }
      } = JJ.state;
      if (ZJ.target.draggable) {
        let sJ = JJ.docView.tile.nearest(ZJ.target);
        if (sJ && sJ.isWidget()) {
          let JJ = sJ.posAtStart,
            ZJ = JJ + sJ.length;
          (JJ >= cJ.to || ZJ <= cJ.from) && (cJ = eJ.i.range(JJ, ZJ))
        }
      }
      let {
        inputState: sJ
      } = JJ;
      return sJ.mouseSelection && (sJ.mouseSelection.dragging = !0), sJ.draggedContent = cJ, ZJ.dataTransfer && (ZJ.dataTransfer.setData("Text", je(JJ.state, uZ, JJ.state.sliceDoc(cJ.from, cJ.to))), ZJ.dataTransfer.effectAllowed = "copyMove"), !1
    }, ge.dragend = JJ => (JJ.inputState.draggedContent = null, !1), ge.drop = (JJ, ZJ) => {
      if (!ZJ.dataTransfer) return !1;
      if (JJ.state.readOnly) return !0;
      let cJ = ZJ.dataTransfer.files;
      if (cJ && cJ.length) {
        let eJ = Array(cJ.length),
          sJ = 0,
          nJ = () => {
            ++sJ == cJ.length && ae(JJ, ZJ, eJ.filter((JJ => null != JJ)).join(JJ.state.lineBreak), !1)
          };
        for (let JJ = 0; JJ < cJ.length; JJ++) {
          let ZJ = new FileReader;
          ZJ.onerror = nJ, ZJ.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(ZJ.result) || (eJ[JJ] = ZJ.result), nJ()
          }, ZJ.readAsText(cJ[JJ])
        }
        return !0
      } {
        let cJ = ZJ.dataTransfer.getData("Text");
        if (cJ) return ae(JJ, ZJ, cJ, !0), !0
      }
      return !1
    }, ge.paste = (JJ, ZJ) => {
      if (JJ.state.readOnly) return !0;
      JJ.observer.flush();
      let cJ = qe ? null : ZJ.clipboardData;
      return cJ ? (Ie(JJ, cJ.getData("text/plain") || cJ.getData("text/uri-list")), !0) : (function(JJ) {
        let ZJ = JJ.dom.parentNode;
        if (!ZJ) return;
        let cJ = ZJ.appendChild(document.createElement("textarea"));
        cJ.style.cssText = "position: fixed; left: -10000px; top: 10px", cJ.focus(), setTimeout((() => {
          JJ.focus(), cJ.remove(), Ie(JJ, cJ.value)
        }), 50)
      }(JJ), !1)
    };
    let ve = null;
    ge.copy = ge.cut = (JJ, ZJ) => {
      if (!lJ(JJ.contentDOM, JJ.observer.selectionRange)) return !1;
      let {
        text: cJ,
        Mg: eJ,
        linewise: sJ
      } = function(JJ) {
        let ZJ = [],
          cJ = [],
          eJ = !1;
        for (let sJ of JJ.selection.Mg) sJ.empty || (ZJ.push(JJ.sliceDoc(sJ.from, sJ.to)), cJ.push(sJ));
        if (!ZJ.length) {
          let sJ = -1;
          for (let {
              from: eJ
            }
            of JJ.selection.Mg) {
            let nJ = JJ.doc.lineAt(eJ);
            nJ.number > sJ && (ZJ.push(nJ.text), cJ.push({
              from: nJ.from,
              to: Math.min(JJ.doc.length, nJ.to + 1)
            })), sJ = nJ.number
          }
          eJ = !0
        }
        return {
          text: je(JJ, uZ, ZJ.join(JJ.lineBreak)),
          Mg: cJ,
          linewise: eJ
        }
      }(JJ.state);
      if (!cJ && !sJ) return !1;
      ve = sJ ? cJ : null, "cut" != ZJ.type || JJ.state.readOnly || JJ.dispatch({
        changes: eJ,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let nJ = qe ? null : ZJ.clipboardData;
      return nJ ? (nJ.clearData(), nJ.setData("text/plain", cJ), !0) : (function(JJ, ZJ) {
        let cJ = JJ.dom.parentNode;
        if (!cJ) return;
        let eJ = cJ.appendChild(document.createElement("textarea"));
        eJ.style.cssText = "position: fixed; left: -10000px; top: 10px", eJ.value = ZJ, eJ.focus(), eJ.selectionEnd = ZJ.length, eJ.selectionStart = 0, setTimeout((() => {
          eJ.remove(), JJ.focus()
        }), 50)
      }(JJ, cJ), !1)
    };
    const ze = eJ.c.define();

    function Qe(JJ, ZJ) {
      let cJ = [];
      for (let eJ of JJ.facet(MZ)) {
        let sJ = eJ(JJ, ZJ);
        sJ && cJ.push(sJ)
      }
      return cJ.length ? JJ.update({
        effects: cJ,
        annotations: ze.of(!0)
      }) : null
    }

    function Ve(JJ) {
      setTimeout((() => {
        let ZJ = JJ.hasFocus;
        if (ZJ != JJ.inputState.notifiedFocused) {
          let cJ = Qe(JJ.state, ZJ);
          cJ ? JJ.dispatch(cJ) : JJ.update([])
        }
      }), 10)
    }
    pe.focus = JJ => {
      JJ.inputState.lastFocusTime = Date.now(), JJ.scrollDOM.scrollTop || !JJ.inputState.lastScrollTop && !JJ.inputState.lastScrollLeft || (JJ.scrollDOM.scrollTop = JJ.inputState.lastScrollTop, JJ.scrollDOM.scrollLeft = JJ.inputState.lastScrollLeft), Ve(JJ)
    }, pe.blur = JJ => {
      JJ.observer.clearSelectionRange(), Ve(JJ)
    }, pe.compositionstart = pe.compositionupdate = JJ => {
      JJ.observer.editContext || (null == JJ.inputState.compositionFirstChange && (JJ.inputState.compositionFirstChange = !0), JJ.inputState.composing < 0 && (JJ.inputState.composing = 0))
    }, pe.compositionend = JJ => {
      JJ.observer.editContext || (JJ.inputState.composing = -1, JJ.inputState.compositionEndedAt = Date.now(), JJ.inputState.compositionPendingKey = !0, JJ.inputState.compositionPendingChange = JJ.observer.pendingRecords().length > 0, JJ.inputState.compositionFirstChange = null, AJ.chrome && AJ.android ? JJ.observer.flushSoon() : JJ.inputState.compositionPendingChange ? Promise.resolve().then((() => JJ.observer.flush())) : setTimeout((() => {
        JJ.inputState.composing < 0 && JJ.docView.hasComposition && JJ.update([])
      }), 50))
    }, pe.contextmenu = JJ => {
      JJ.inputState.lastContextMenu = Date.now()
    }, ge.beforeinput = (JJ, ZJ) => {
      var cJ, eJ;
      if ("insertText" != ZJ.inputType && "insertCompositionText" != ZJ.inputType || (JJ.inputState.insertingText = ZJ.data, JJ.inputState.insertingTextAt = Date.now()), "insertReplacementText" == ZJ.inputType && JJ.observer.editContext) {
        let eJ = null === (cJ = ZJ.dataTransfer) || void 0 === cJ ? void 0 : cJ.getData("text/plain"),
          sJ = ZJ.getTargetRanges();
        if (eJ && sJ.length) {
          let ZJ = sJ[0],
            cJ = JJ.posAtDOM(ZJ.startContainer, ZJ.startOffset),
            nJ = JJ.posAtDOM(ZJ.endContainer, ZJ.endOffset);
          return ne(JJ, {
            from: cJ,
            to: nJ,
            insert: JJ.state.toText(eJ)
          }, null), !0
        }
      }
      let sJ;
      if (AJ.chrome && AJ.android && (sJ = he.find((JJ => JJ.inputType == ZJ.inputType))) && (JJ.observer.delayAndroidKey(sJ.key, sJ.keyCode), "Backspace" == sJ.key || "Delete" == sJ.key)) {
        let ZJ = (null === (eJ = window.visualViewport) || void 0 === eJ ? void 0 : eJ.height) || 0;
        setTimeout((() => {
          var cJ;
          ((null === (cJ = window.visualViewport) || void 0 === cJ ? void 0 : cJ.height) || 0) > ZJ + 10 && JJ.hasFocus && (JJ.contentDOM.blur(), JJ.focus())
        }), 100)
      }
      return AJ.ios && "deleteContentForward" == ZJ.inputType && JJ.observer.flushSoon(), AJ.safari && "insertText" == ZJ.inputType && JJ.inputState.composing >= 0 && setTimeout((() => pe.compositionend(JJ, ZJ)), 20), !1
    };
    const Ge = new Set;
    const ke = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let de = !1;

    function Me() {
      de = !1
    }
    class Ye {
      constructor(JJ) {
        this.lineWrapping = JJ, this.doc = eJ.H.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(JJ, ZJ) {
        let cJ = this.doc.lineAt(ZJ).number - this.doc.lineAt(JJ).number + 1;
        return this.lineWrapping && (cJ += Math.max(0, Math.ceil((ZJ - JJ - cJ * this.lineLength * .5) / this.lineLength))), this.lineHeight * cJ
      }
      heightForLine(JJ) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((JJ - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(JJ) {
        return this.doc = JJ, this
      }
      mustRefreshForWrapping(JJ) {
        return ke.indexOf(JJ) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(JJ) {
        let ZJ = !1;
        for (let cJ = 0; cJ < JJ.length; cJ++) {
          let eJ = JJ[cJ];
          eJ < 0 ? cJ++ : this.heightSamples[Math.floor(10 * eJ)] || (ZJ = !0, this.heightSamples[Math.floor(10 * eJ)] = !0)
        }
        return ZJ
      }
      refresh(JJ, ZJ, cJ, eJ, sJ, nJ) {
        let WJ = ke.indexOf(JJ) > -1,
          PJ = Math.abs(ZJ - this.lineHeight) > .3 || this.lineWrapping != WJ || Math.abs(cJ - this.charWidth) > .1;
        if (this.lineWrapping = WJ, this.lineHeight = ZJ, this.charWidth = cJ, this.textHeight = eJ, this.lineLength = sJ, PJ) {
          this.heightSamples = {};
          for (let JJ = 0; JJ < nJ.length; JJ++) {
            let ZJ = nJ[JJ];
            ZJ < 0 ? JJ++ : this.heightSamples[Math.floor(10 * ZJ)] = !0
          }
        }
        return PJ
      }
    }
    class ue {
      constructor(JJ, ZJ) {
        this.from = JJ, this.heights = ZJ, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Oe {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        this.from = JJ, this.length = ZJ, this.top = cJ, this.height = eJ, this._content = sJ
      }
      get type() {
        return "number" == typeof this._content ? QJ.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof dJ ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(JJ) {
        let ZJ = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(JJ._content) ? JJ._content : [JJ]);
        return new Oe(this.from, this.length + JJ.length, this.top, this.height + JJ.height, ZJ)
      }
    }
    var Ke = function(JJ) {
      return JJ[JJ.ByPos = 0] = "ByPos", JJ[JJ.ByHeight = 1] = "ByHeight", JJ[JJ.ByPosNoHeight = 2] = "ByPosNoHeight", JJ
    }(Ke || (Ke = {}));
    const le = .001;
    class Ne {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = JJ, this.height = ZJ, this.flags = cJ
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(JJ) {
        this.flags = (JJ ? 2 : 0) | -3 & this.flags
      }
      setHeight(JJ) {
        this.height != JJ && (Math.abs(this.height - JJ) > le && (de = !0), this.height = JJ)
      }
      replace(JJ, ZJ, cJ) {
        return Ne.of(cJ)
      }
      decomposeLeft(JJ, ZJ) {
        ZJ.push(this)
      }
      decomposeRight(JJ, ZJ) {
        ZJ.push(this)
      }
      applyChanges(JJ, ZJ, cJ, eJ) {
        let sJ = this,
          nJ = cJ.doc;
        for (let WJ = eJ.length - 1; WJ >= 0; WJ--) {
          let {
            fromA: PJ,
            toA: xJ,
            fromB: FJ,
            toB: iJ
          } = eJ[WJ], hJ = sJ.lineAt(PJ, Ke.ByPosNoHeight, cJ.setDoc(ZJ), 0, 0), SJ = hJ.to >= xJ ? hJ : sJ.lineAt(xJ, Ke.ByPosNoHeight, cJ, 0, 0);
          for (iJ += SJ.to - xJ, xJ = SJ.to; WJ > 0 && hJ.from <= eJ[WJ - 1].toA;) PJ = eJ[WJ - 1].fromA, FJ = eJ[WJ - 1].fromB, WJ--, PJ < hJ.from && (hJ = sJ.lineAt(PJ, Ke.ByPosNoHeight, cJ, 0, 0));
          FJ += hJ.from - PJ, PJ = hJ.from;
          let RJ = Ue.build(cJ.setDoc(nJ), JJ, FJ, iJ);
          sJ = ye(sJ, sJ.replace(PJ, xJ, RJ))
        }
        return sJ.updateHeight(cJ, 0)
      }
      static empty() {
        return new re(0, 0, 0)
      }
      static of (JJ) {
        if (1 == JJ.length) return JJ[0];
        let ZJ = 0,
          cJ = JJ.length,
          eJ = 0,
          sJ = 0;
        for (;;)
          if (ZJ == cJ)
            if (eJ > 2 * sJ) {
              let sJ = JJ[ZJ - 1];
              sJ.break ? JJ.splice(--ZJ, 1, sJ.left, null, sJ.right) : JJ.splice(--ZJ, 1, sJ.left, sJ.right), cJ += 1 + sJ.break, eJ -= sJ.size
            } else {
              if (!(sJ > 2 * eJ)) break;
              {
                let ZJ = JJ[cJ];
                ZJ.break ? JJ.splice(cJ, 1, ZJ.left, null, ZJ.right) : JJ.splice(cJ, 1, ZJ.left, ZJ.right), cJ += 2 + ZJ.break, sJ -= ZJ.size
              }
            }
        else if (eJ < sJ) {
          let cJ = JJ[ZJ++];
          cJ && (eJ += cJ.size)
        } else {
          let ZJ = JJ[--cJ];
          ZJ && (sJ += ZJ.size)
        }
        let nJ = 0;
        return null == JJ[ZJ - 1] ? (nJ = 1, ZJ--) : null == JJ[ZJ] && (nJ = 1, cJ++), new fe(Ne.of(JJ.slice(0, ZJ)), nJ, Ne.of(JJ.slice(cJ)))
      }
    }

    function ye(JJ, ZJ) {
      return JJ == ZJ ? JJ : (JJ.constructor != ZJ.constructor && (de = !0), ZJ)
    }
    Ne.prototype.size = 1;
    const De = VJ.replace({});
    class Be extends Ne {
      constructor(JJ, ZJ, cJ) {
        super(JJ, ZJ), this.deco = cJ, this.spaceAbove = 0
      }
      mainBlock(JJ, ZJ) {
        return new Oe(ZJ, this.length, JJ + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(JJ, ZJ, cJ, eJ) {
        return this.spaceAbove && JJ < cJ + this.spaceAbove ? new Oe(eJ, 0, cJ, this.spaceAbove, De) : this.mainBlock(cJ, eJ)
      }
      lineAt(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = this.mainBlock(eJ, sJ);
        return this.spaceAbove ? this.blockAt(0, cJ, eJ, sJ).join(nJ) : nJ
      }
      forEachLine(JJ, ZJ, cJ, eJ, sJ, nJ) {
        JJ <= sJ + this.length && ZJ >= sJ && nJ(this.lineAt(0, Ke.ByPos, cJ, eJ, sJ))
      }
      setMeasuredHeight(JJ) {
        let ZJ = JJ.heights[JJ.index++];
        ZJ < 0 ? (this.spaceAbove = -ZJ, ZJ = JJ.heights[JJ.index++]) : this.spaceAbove = 0, this.setHeight(ZJ)
      }
      updateHeight(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 3 ? arguments[3] : void 0;
        return cJ && cJ.from <= ZJ && cJ.more && this.setMeasuredHeight(cJ), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class re extends Be {
      constructor(JJ, ZJ, cJ) {
        super(JJ, ZJ, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = cJ
      }
      mainBlock(JJ, ZJ) {
        return new Oe(ZJ, this.length, JJ + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(JJ, ZJ, cJ) {
        let eJ = cJ[0];
        return 1 == cJ.length && (eJ instanceof re || eJ instanceof me && 4 & eJ.flags) && Math.abs(this.length - eJ.length) < 10 ? (eJ instanceof me ? eJ = new re(eJ.length, this.height, this.spaceAbove) : eJ.height = this.height, this.outdated || (eJ.outdated = !1), eJ) : Ne.of(cJ)
      }
      updateHeight(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = arguments.length > 3 ? arguments[3] : void 0;
        return eJ && eJ.from <= ZJ && eJ.more ? this.setMeasuredHeight(eJ) : (cJ || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, JJ.heightForLine(this.length - this.collapsed)) + this.breaks * JJ.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class me extends Ne {
      constructor(JJ) {
        super(JJ, 0)
      }
      heightMetrics(JJ, ZJ) {
        let cJ, eJ = JJ.doc.lineAt(ZJ).number,
          sJ = JJ.doc.lineAt(ZJ + this.length).number,
          nJ = sJ - eJ + 1,
          WJ = 0;
        if (JJ.lineWrapping) {
          let ZJ = Math.min(this.height, JJ.lineHeight * nJ);
          cJ = ZJ / nJ, this.length > nJ + 1 && (WJ = (this.height - ZJ) / (this.length - nJ - 1))
        } else cJ = this.height / nJ;
        return {
          firstLine: eJ,
          lastLine: sJ,
          perLine: cJ,
          perChar: WJ
        }
      }
      blockAt(JJ, ZJ, cJ, eJ) {
        let {
          firstLine: sJ,
          lastLine: nJ,
          perLine: WJ,
          perChar: PJ
        } = this.heightMetrics(ZJ, eJ);
        if (ZJ.lineWrapping) {
          let sJ = eJ + (JJ < ZJ.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (JJ - cJ) / this.height)) * this.length)),
            nJ = ZJ.doc.lineAt(sJ),
            xJ = WJ + nJ.length * PJ,
            FJ = Math.max(cJ, JJ - xJ / 2);
          return new Oe(nJ.from, nJ.length, FJ, xJ, 0)
        } {
          let eJ = Math.max(0, Math.min(nJ - sJ, Math.floor((JJ - cJ) / WJ))),
            {
              from: PJ,
              length: xJ
            } = ZJ.doc.line(sJ + eJ);
          return new Oe(PJ, xJ, cJ + WJ * eJ, WJ, 0)
        }
      }
      lineAt(JJ, ZJ, cJ, eJ, sJ) {
        if (ZJ == Ke.ByHeight) return this.blockAt(JJ, cJ, eJ, sJ);
        if (ZJ == Ke.ByPosNoHeight) {
          let {
            from: ZJ,
            to: eJ
          } = cJ.doc.lineAt(JJ);
          return new Oe(ZJ, eJ - ZJ, 0, 0, 0)
        }
        let {
          firstLine: nJ,
          perLine: WJ,
          perChar: PJ
        } = this.heightMetrics(cJ, sJ), xJ = cJ.doc.lineAt(JJ), FJ = WJ + xJ.length * PJ, iJ = xJ.number - nJ, hJ = eJ + WJ * iJ + PJ * (xJ.from - sJ - iJ);
        return new Oe(xJ.from, xJ.length, Math.max(eJ, Math.min(hJ, eJ + this.height - FJ)), FJ, 0)
      }
      forEachLine(JJ, ZJ, cJ, eJ, sJ, nJ) {
        JJ = Math.max(JJ, sJ), ZJ = Math.min(ZJ, sJ + this.length);
        let {
          firstLine: WJ,
          perLine: PJ,
          perChar: xJ
        } = this.heightMetrics(cJ, sJ);
        for (let FJ = JJ, iJ = eJ; FJ <= ZJ;) {
          let ZJ = cJ.doc.lineAt(FJ);
          if (FJ == JJ) {
            let cJ = ZJ.number - WJ;
            iJ += PJ * cJ + xJ * (JJ - sJ - cJ)
          }
          let eJ = PJ + xJ * ZJ.length;
          nJ(new Oe(ZJ.from, ZJ.length, iJ, eJ, 0)), iJ += eJ, FJ = ZJ.to + 1
        }
      }
      replace(JJ, ZJ, cJ) {
        let eJ = this.length - ZJ;
        if (eJ > 0) {
          let JJ = cJ[cJ.length - 1];
          JJ instanceof me ? cJ[cJ.length - 1] = new me(JJ.length + eJ) : cJ.push(null, new me(eJ - 1))
        }
        if (JJ > 0) {
          let ZJ = cJ[0];
          ZJ instanceof me ? cJ[0] = new me(JJ + ZJ.length) : cJ.unshift(new me(JJ - 1), null)
        }
        return Ne.of(cJ)
      }
      decomposeLeft(JJ, ZJ) {
        ZJ.push(new me(JJ - 1), null)
      }
      decomposeRight(JJ, ZJ) {
        ZJ.push(null, new me(this.length - JJ - 1))
      }
      updateHeight(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = arguments.length > 3 ? arguments[3] : void 0,
          sJ = ZJ + this.length;
        if (eJ && eJ.from <= ZJ + this.length && eJ.more) {
          let cJ = [],
            nJ = Math.max(ZJ, eJ.from),
            WJ = -1;
          for (eJ.from > ZJ && cJ.push(new me(eJ.from - ZJ - 1).updateHeight(JJ, ZJ)); nJ <= sJ && eJ.more;) {
            let ZJ = JJ.doc.lineAt(nJ).length;
            cJ.length && cJ.push(null);
            let sJ = eJ.heights[eJ.index++],
              PJ = 0;
            sJ < 0 && (PJ = -sJ, sJ = eJ.heights[eJ.index++]), -1 == WJ ? WJ = sJ : Math.abs(sJ - WJ) >= le && (WJ = -2);
            let xJ = new re(ZJ, sJ, PJ);
            xJ.outdated = !1, cJ.push(xJ), nJ += ZJ + 1
          }
          nJ <= sJ && cJ.push(null, new me(sJ - nJ).updateHeight(JJ, nJ));
          let PJ = Ne.of(cJ);
          return (WJ < 0 || Math.abs(PJ.height - this.height) >= le || Math.abs(WJ - this.heightMetrics(JJ, ZJ).perLine) >= le) && (de = !0), ye(this, PJ)
        }
        return (cJ || this.outdated) && (this.setHeight(JJ.heightForGap(ZJ, ZJ + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class fe extends Ne {
      constructor(JJ, ZJ, cJ) {
        super(JJ.length + ZJ + cJ.length, JJ.height + cJ.height, ZJ | (JJ.outdated || cJ.outdated ? 2 : 0)), this.left = JJ, this.right = cJ, this.size = JJ.size + cJ.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(JJ, ZJ, cJ, eJ) {
        let sJ = cJ + this.left.height;
        return JJ < sJ ? this.left.blockAt(JJ, ZJ, cJ, eJ) : this.right.blockAt(JJ, ZJ, sJ, eJ + this.left.length + this.break)
      }
      lineAt(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = eJ + this.left.height,
          WJ = sJ + this.left.length + this.break,
          PJ = ZJ == Ke.ByHeight ? JJ < nJ : JJ < WJ,
          xJ = PJ ? this.left.lineAt(JJ, ZJ, cJ, eJ, sJ) : this.right.lineAt(JJ, ZJ, cJ, nJ, WJ);
        if (this.break || (PJ ? xJ.to < WJ : xJ.from > WJ)) return xJ;
        let FJ = ZJ == Ke.ByPosNoHeight ? Ke.ByPosNoHeight : Ke.ByPos;
        return PJ ? xJ.join(this.right.lineAt(WJ, FJ, cJ, nJ, WJ)) : this.left.lineAt(WJ, FJ, cJ, eJ, sJ).join(xJ)
      }
      forEachLine(JJ, ZJ, cJ, eJ, sJ, nJ) {
        let WJ = eJ + this.left.height,
          PJ = sJ + this.left.length + this.break;
        if (this.break) JJ < PJ && this.left.forEachLine(JJ, ZJ, cJ, eJ, sJ, nJ), ZJ >= PJ && this.right.forEachLine(JJ, ZJ, cJ, WJ, PJ, nJ);
        else {
          let xJ = this.lineAt(PJ, Ke.ByPos, cJ, eJ, sJ);
          JJ < xJ.from && this.left.forEachLine(JJ, xJ.from - 1, cJ, eJ, sJ, nJ), xJ.to >= JJ && xJ.from <= ZJ && nJ(xJ), ZJ > xJ.to && this.right.forEachLine(xJ.to + 1, ZJ, cJ, WJ, PJ, nJ)
        }
      }
      replace(JJ, ZJ, cJ) {
        let eJ = this.left.length + this.break;
        if (ZJ < eJ) return this.balanced(this.left.replace(JJ, ZJ, cJ), this.right);
        if (JJ > this.left.length) return this.balanced(this.left, this.right.replace(JJ - eJ, ZJ - eJ, cJ));
        let sJ = [];
        JJ > 0 && this.decomposeLeft(JJ, sJ);
        let nJ = sJ.length;
        for (let WJ of cJ) sJ.push(WJ);
        if (JJ > 0 && Xe(sJ, nJ - 1), ZJ < this.length) {
          let JJ = sJ.length;
          this.decomposeRight(ZJ, sJ), Xe(sJ, JJ)
        }
        return Ne.of(sJ)
      }
      decomposeLeft(JJ, ZJ) {
        let cJ = this.left.length;
        if (JJ <= cJ) return this.left.decomposeLeft(JJ, ZJ);
        ZJ.push(this.left), this.break && (cJ++, JJ >= cJ && ZJ.push(null)), JJ > cJ && this.right.decomposeLeft(JJ - cJ, ZJ)
      }
      decomposeRight(JJ, ZJ) {
        let cJ = this.left.length,
          eJ = cJ + this.break;
        if (JJ >= eJ) return this.right.decomposeRight(JJ - eJ, ZJ);
        JJ < cJ && this.left.decomposeRight(JJ, ZJ), this.break && JJ < eJ && ZJ.push(null), ZJ.push(this.right)
      }
      balanced(JJ, ZJ) {
        return JJ.size > 2 * ZJ.size || ZJ.size > 2 * JJ.size ? Ne.of(this.break ? [JJ, null, ZJ] : [JJ, ZJ]) : (this.left = ye(this.left, JJ), this.right = ye(this.right, ZJ), this.setHeight(JJ.height + ZJ.height), this.outdated = JJ.outdated || ZJ.outdated, this.size = JJ.size + ZJ.size, this.length = JJ.length + this.break+ZJ.length, this)
      }
      updateHeight(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: sJ,
            right: nJ
          } = this,
          WJ = ZJ + sJ.length + this.break,
          PJ = null;
        return eJ && eJ.from <= ZJ + sJ.length && eJ.more ? PJ = sJ = sJ.updateHeight(JJ, ZJ, cJ, eJ) : sJ.updateHeight(JJ, ZJ, cJ), eJ && eJ.from <= WJ + nJ.length && eJ.more ? PJ = nJ = nJ.updateHeight(JJ, WJ, cJ, eJ) : nJ.updateHeight(JJ, WJ, cJ), PJ ? this.balanced(sJ, nJ) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function Xe(JJ, ZJ) {
      let cJ, eJ;
      null == JJ[ZJ] && (cJ = JJ[ZJ - 1]) instanceof me && (eJ = JJ[ZJ + 1]) instanceof me && JJ.splice(ZJ - 1, 3, new me(cJ.length + 1 + eJ.length))
    }
    class Ue {
      constructor(JJ, ZJ) {
        this.pos = JJ, this.oracle = ZJ, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = JJ
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(JJ, ZJ) {
        if (this.lineStart > -1) {
          let JJ = Math.min(ZJ, this.lineEnd),
            cJ = this.nodes[this.nodes.length - 1];
          cJ instanceof re ? cJ.length += JJ - this.pos : (JJ > this.pos || !this.isCovered) && this.nodes.push(new re(JJ - this.pos, -1, 0)), this.writtenTo = JJ, ZJ > JJ && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = ZJ
      }
      point(JJ, ZJ, cJ) {
        if (JJ < ZJ || cJ.heightRelevant) {
          let eJ = cJ.widget ? cJ.widget.estimatedHeight : 0,
            sJ = cJ.widget ? cJ.widget.lineBreaks : 0;
          eJ < 0 && (eJ = this.oracle.lineHeight);
          let nJ = ZJ - JJ;
          cJ.block ? this.rZJ(new Be(nJ, eJ, cJ)) : (nJ || sJ || eJ >= 5) && this.addLineDeco(eJ, sJ, nJ)
        } else ZJ > JJ && this.span(JJ, ZJ);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: JJ,
          to: ZJ
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = JJ, this.lineEnd = ZJ, this.writtenTo < JJ && ((this.writtenTo < JJ - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, JJ - 1)), this.nodes.push(null)), this.pos > JJ && this.nodes.push(new re(this.pos - JJ, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(JJ, ZJ) {
        let cJ = new me(ZJ - JJ);
        return this.oracle.doc.lineAt(JJ).to == ZJ && (cJ.flags |= 4), cJ
      }
      ensureLine() {
        this.enterLine();
        let JJ = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (JJ instanceof re) return JJ;
        let ZJ = new re(0, -1, 0);
        return this.nodes.push(ZJ), ZJ
      }
      rZJ(JJ) {
        this.enterLine();
        let ZJ = JJ.deco;
        ZJ && ZJ.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(JJ), this.writtenTo = this.pos = this.pos + JJ.length, ZJ && ZJ.endSide > 0 && (this.covering = JJ)
      }
      addLineDeco(JJ, ZJ, cJ) {
        let eJ = this.ensureLine();
        eJ.length += cJ, eJ.collapsed += cJ, eJ.widgetHeight = Math.max(eJ.widgetHeight, JJ), eJ.breaks += ZJ, this.writtenTo = this.pos = this.pos + cJ
      }
      finish(JJ) {
        let ZJ = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || ZJ instanceof re || this.isCovered ? (this.writtenTo < this.pos || null == ZJ) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new re(0, -1, 0));
        let cJ = JJ;
        for (let eJ of this.nodes) eJ instanceof re && eJ.updateHeight(this.oracle, cJ), cJ += eJ ? eJ.length : 1;
        return this.nodes
      }
      static build(JJ, ZJ, cJ, sJ) {
        let nJ = new Ue(cJ, JJ);
        return eJ.x.spans(ZJ, cJ, sJ, nJ, 0), nJ.finish(cJ)
      }
    }
    class Te {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(JJ, ZJ, cJ, eJ) {
        (JJ < ZJ || cJ && cJ.heightRelevant || eJ && eJ.heightRelevant) && YJ(JJ, ZJ, this.changes, 5)
      }
    }

    function oe(JJ, ZJ) {
      let cJ = JJ.getBoundingClientRect(),
        eJ = JJ.ownerDocument,
        sJ = eJ.defaultView || window,
        nJ = Math.max(0, cJ.left),
        WJ = Math.min(sJ.innerWidth, cJ.right),
        PJ = Math.max(0, cJ.top),
        xJ = Math.min(sJ.innerHeight, cJ.bottom);
      for (let FJ = JJ.parentNode; FJ && FJ != eJ.body;)
        if (1 == FJ.nodeType) {
          let ZJ = FJ,
            cJ = window.getComputedStyle(ZJ);
          if ((ZJ.scrollHeight > ZJ.clientHeight || ZJ.scrollWidth > ZJ.clientWidth) && "visible" != cJ.overflow) {
            let cJ = ZJ.getBoundingClientRect();
            nJ = Math.max(nJ, cJ.left), WJ = Math.min(WJ, cJ.right), PJ = Math.max(PJ, cJ.top), xJ = Math.min(FJ == JJ.parentNode ? sJ.innerHeight : xJ, cJ.bottom)
          }
          FJ = "absolute" == cJ.position || "fixed" == cJ.position ? ZJ.offsetParent : ZJ.parentNode
        } else {
          if (11 != FJ.nodeType) break;
          FJ = FJ.host
        } return {
        left: nJ - cJ.left,
        right: Math.max(nJ, WJ) - cJ.left,
        top: PJ - (cJ.top + ZJ),
        bottom: Math.max(PJ, xJ) - (cJ.top + ZJ)
      }
    }

    function Zs(JJ, ZJ) {
      let cJ = JJ.getBoundingClientRect();
      return {
        left: 0,
        right: cJ.right - cJ.left,
        top: ZJ,
        bottom: cJ.bottom - (cJ.top + ZJ)
      }
    }
    class cs {
      constructor(JJ, ZJ, cJ, eJ) {
        this.from = JJ, this.to = ZJ, this.size = cJ, this.displaySize = eJ
      }
      static same(JJ, ZJ) {
        if (JJ.length != ZJ.length) return !1;
        for (let cJ = 0; cJ < JJ.length; cJ++) {
          let eJ = JJ[cJ],
            sJ = ZJ[cJ];
          if (eJ.from != sJ.from || eJ.to != sJ.to || eJ.size != sJ.size) return !1
        }
        return !0
      }
      draw(JJ, ZJ) {
        return VJ.replace({
          widget: new es(this.displaySize * (ZJ ? JJ.scaleY : JJ.scaleX), ZJ)
        }).range(this.from, this.to)
      }
    }
    class es extends zJ {
      constructor(JJ, ZJ) {
        super(), this.size = JJ, this.vertical = ZJ
      }
      eq(JJ) {
        return JJ.size == this.size && JJ.vertical == this.vertical
      }
      toDOM() {
        let JJ = document.createElement("div");
        return this.vertical ? JJ.style.height = this.size + "px" : (JJ.style.width = this.size + "px", JJ.style.height = "2px", JJ.style.display = "inline-block"), JJ
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class ss {
      constructor(JJ, ZJ) {
        this.view = JJ, this.state = ZJ, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = xs, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = FZ.LTR, this.AJJ = [], this.mustEnforceCursorAssoc = !1;
        let cJ = ZJ.facet(oZ).some((JJ => "function" != typeof JJ && "cm-lineWrapping" == JJ.class));
        this.heightOracle = new Ye(cJ), this.stateDeco = Fs(ZJ), this.heightMap = Ne.empty().applyChanges(this.stateDeco, eJ.H.empty, this.heightOracle.setDoc(ZJ.doc), [new Fc(0, 0, 0, ZJ.doc.length)]);
        for (let eJ = 0; eJ < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); eJ++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = VJ.set(this.lineGaps.map((JJ => JJ.draw(this, !1)))), this.scrollParent = JJ.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let JJ = [this.viewport],
          {
            main: ZJ
          } = this.state.selection;
        for (let cJ = 0; cJ <= 1; cJ++) {
          let eJ = cJ ? ZJ.head : ZJ.anchor;
          if (!JJ.some((JJ => {
              let {
                from: ZJ,
                to: cJ
              } = JJ;
              return eJ >= ZJ && eJ <= cJ
            }))) {
            let {
              from: ZJ,
              to: cJ
            } = this.lineBlockAt(eJ);
            JJ.push(new ns(ZJ, cJ))
          }
        }
        return this.viewports = JJ.sort(((JJ, ZJ) => JJ.from - ZJ.from)), this.updateScaler()
      }
      updateScaler() {
        let JJ = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? xs : new is(this.heightOracle, this.heightMap, this.viewports), JJ.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (JJ => {
          this.viewportLines.push(hs(JJ, this.scaler))
        }))
      }
      update(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = JJ.state;
        let cJ = this.stateDeco;
        this.stateDeco = Fs(this.state);
        let sJ = JJ.changedRanges,
          nJ = Fc.extendWithRanges(sJ, function(JJ, ZJ, cJ) {
            let sJ = new Te;
            return eJ.x.compare(JJ, ZJ, cJ, sJ, 0), sJ.changes
          }(cJ, this.stateDeco, JJ ? JJ.changes : eJ.ChangeSet.empty(this.state.doc.length))),
          WJ = this.heightMap.height,
          PJ = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Me(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, JJ.startState.doc, this.heightOracle.setDoc(this.state.doc), nJ), (this.heightMap.height != WJ || de) && (JJ.flags |= 2), PJ ? (this.scrollAnchorPos = JJ.changes.mapPos(PJ.from, -1), this.scrollAnchorHeight = PJ.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = WJ);
        let xJ = nJ.length ? this.mapViewport(this.viewport, JJ.changes) : this.viewport;
        (ZJ && (ZJ.range.head < xJ.from || ZJ.range.head > xJ.to) || !this.viewportIsAppropriate(xJ)) && (xJ = this.getViewport(0, ZJ));
        let FJ = xJ.from != this.viewport.from || xJ.to != this.viewport.to;
        this.viewport = xJ, JJ.flags |= this.updateForViewport(), (FJ || !JJ.changes.empty || 2 & JJ.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, JJ.changes))), JJ.flags |= this.computeVisibleRanges(JJ.changes), ZJ && (this.scrollTarget = ZJ), !this.mustEnforceCursorAssoc && (JJ.selectionSet || JJ.focusChanged) && JJ.view.lineWrapping && JJ.state.selection.main.empty && JJ.state.selection.main.assoc && !JJ.state.facet(KZ) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: JJ
        } = this, ZJ = JJ.contentDOM, cJ = window.getComputedStyle(ZJ), sJ = this.heightOracle, nJ = cJ.whiteSpace;
        this.defaultTextDirection = "rtl" == cJ.direction ? FZ.RTL : FZ.LTR;
        let WJ = this.heightOracle.mustRefreshForWrapping(nJ) || "refresh" === this.mustMeasureContent,
          PJ = ZJ.getBoundingClientRect(),
          xJ = WJ || this.mustMeasureContent || this.contentDOMHeight != PJ.height;
        this.contentDOMHeight = PJ.height, this.mustMeasureContent = !1;
        let FJ = 0,
          iJ = 0;
        if (PJ.width && PJ.height) {
          let {
            scaleX: JJ,
            scaleY: cJ
          } = UJ(ZJ, PJ);
          (JJ > .005 && Math.abs(this.scaleX - JJ) > .005 || cJ > .005 && Math.abs(this.scaleY - cJ) > .005) && (this.scaleX = JJ, this.scaleY = cJ, FJ |= 16, WJ = xJ = !0)
        }
        let hJ = (parseInt(cJ.paddingTop) || 0) * this.scaleY,
          SJ = (parseInt(cJ.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == hJ && this.paddingBottom == SJ || (this.paddingTop = hJ, this.paddingBottom = SJ, FJ |= 18), this.editorWidth != JJ.scrollDOM.clientWidth && (sJ.lineWrapping && (xJ = !0), this.editorWidth = JJ.scrollDOM.clientWidth, FJ |= 16);
        let RJ = TJ(this.view.contentDOM, !1).y;
        RJ != this.scrollParent && (this.scrollParent = RJ, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let CJ = this.getScrollOffset();
        this.scrollOffset != CJ && (this.scrollAnchorHeight = -1, this.scrollOffset = CJ), this.scrolledToBottom = nZ(this.scrollParent || JJ.win);
        let tJ = (this.printing ? Zs : oe)(ZJ, this.paddingTop),
          gJ = tJ.top - this.pixelViewport.top,
          pJ = tJ.bottom - this.pixelViewport.bottom;
        this.pixelViewport = tJ;
        let qJ = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (qJ != this.inView && (this.inView = qJ, qJ && (xJ = !0)), !this.inView && !this.scrollTarget && ! function(JJ) {
            let ZJ = JJ.getBoundingClientRect(),
              cJ = JJ.ownerDocument.defaultView || window;
            return ZJ.left < cJ.innerWidth && ZJ.right > 0 && ZJ.top < cJ.innerHeight && ZJ.bottom > 0
          }(JJ.dom)) return 0;
        let jJ = PJ.width;
        if (this.contentDOMWidth == jJ && this.editorHeight == JJ.scrollDOM.clientHeight || (this.contentDOMWidth = PJ.width, this.editorHeight = JJ.scrollDOM.clientHeight, FJ |= 16), xJ) {
          let ZJ = JJ.docView.measureVisibleLineHeights(this.viewport);
          if (sJ.mustRefreshForHeights(ZJ) && (WJ = !0), WJ || sJ.lineWrapping && Math.abs(jJ - this.contentDOMWidth) > sJ.charWidth) {
            let {
              lineHeight: cJ,
              charWidth: eJ,
              textHeight: PJ
            } = JJ.docView.measureTextSize();
            WJ = cJ > 0 && sJ.refresh(nJ, cJ, eJ, PJ, Math.max(5, jJ / eJ), ZJ), WJ && (JJ.docView.minWidth = 0, FJ |= 16)
          }
          gJ > 0 && pJ > 0 ? iJ = Math.max(gJ, pJ) : gJ < 0 && pJ < 0 && (iJ = Math.min(gJ, pJ)), Me();
          for (let cJ of this.viewports) {
            let nJ = cJ.from == this.viewport.from ? ZJ : JJ.docView.measureVisibleLineHeights(cJ);
            this.heightMap = (WJ ? Ne.empty().applyChanges(this.stateDeco, eJ.H.empty, this.heightOracle, [new Fc(0, 0, 0, JJ.state.doc.length)]) : this.heightMap).updateHeight(sJ, 0, WJ, new ue(cJ.from, nJ))
          }
          de && (FJ |= 2)
        }
        let IJ = !this.viewportIsAppropriate(this.viewport, iJ) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return IJ && (2 & FJ && (FJ |= this.updateScaler()), this.viewport = this.getViewport(iJ, this.scrollTarget), FJ |= this.updateForViewport()), (2 & FJ || IJ) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(WJ ? [] : this.lineGaps, JJ)), FJ |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, JJ.docView.enforceCursorAssoc()), FJ
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(JJ, ZJ) {
        let cJ = .5 - Math.max(-.5, Math.min(.5, JJ / 1e3 / 2)),
          eJ = this.heightMap,
          sJ = this.heightOracle,
          {
            visibleTop: nJ,
            visibleBottom: WJ
          } = this,
          PJ = new ns(eJ.lineAt(nJ - 1e3 * cJ, Ke.ByHeight, sJ, 0, 0).from, eJ.lineAt(WJ + 1e3 * (1 - cJ), Ke.ByHeight, sJ, 0, 0).to);
        if (ZJ) {
          let {
            head: JJ
          } = ZJ.range;
          if (JJ < PJ.from || JJ > PJ.to) {
            let cJ, nJ = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              WJ = eJ.lineAt(JJ, Ke.ByPos, sJ, 0, 0);
            cJ = "center" == ZJ.y ? (WJ.top + WJ.bottom) / 2 - nJ / 2 : "start" == ZJ.y || "nearest" == ZJ.y && JJ < PJ.from ? WJ.top : WJ.bottom - nJ, PJ = new ns(eJ.lineAt(cJ - 500, Ke.ByHeight, sJ, 0, 0).from, eJ.lineAt(cJ + nJ + 500, Ke.ByHeight, sJ, 0, 0).to)
          }
        }
        return PJ
      }
      mapViewport(JJ, ZJ) {
        let cJ = ZJ.mapPos(JJ.from, -1),
          eJ = ZJ.mapPos(JJ.to, 1);
        return new ns(this.heightMap.lineAt(cJ, Ke.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(eJ, Ke.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(JJ) {
        let {
          from: ZJ,
          to: cJ
        } = JJ, eJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: sJ
        } = this.heightMap.lineAt(ZJ, Ke.ByPos, this.heightOracle, 0, 0), {
          bottom: nJ
        } = this.heightMap.lineAt(cJ, Ke.ByPos, this.heightOracle, 0, 0), {
          visibleTop: WJ,
          visibleBottom: PJ
        } = this;
        return (0 == ZJ || sJ <= WJ - Math.max(10, Math.min(-eJ, 250))) && (cJ == this.state.doc.length || nJ >= PJ + Math.max(10, Math.min(eJ, 250))) && sJ > WJ - 2e3 && nJ < PJ + 2e3
      }
      mapLineGaps(JJ, ZJ) {
        if (!JJ.length || ZJ.empty) return JJ;
        let cJ = [];
        for (let eJ of JJ) ZJ.touchesRange(eJ.from, eJ.to) || cJ.push(new cs(ZJ.mapPos(eJ.from), ZJ.mapPos(eJ.to), eJ.size, eJ.displaySize));
        return cJ
      }
      ensureLineGaps(JJ, ZJ) {
        let cJ = this.heightOracle.lineWrapping,
          sJ = cJ ? 1e4 : 2e3,
          nJ = sJ >> 1,
          WJ = sJ << 1;
        if (this.defaultTextDirection != FZ.LTR && !cJ) return [];
        let PJ = [],
          xJ = (sJ, WJ, FJ, iJ) => {
            if (WJ - sJ < nJ) return;
            let hJ = this.state.selection.main,
              SJ = [hJ.from];
            hJ.empty || SJ.push(hJ.to);
            for (let JJ of SJ)
              if (JJ > sJ && JJ < WJ) return xJ(sJ, JJ - 10, FJ, iJ), void xJ(JJ + 10, WJ, FJ, iJ);
            let RJ = function(JJ, ZJ) {
              for (let cJ of JJ)
                if (ZJ(cJ)) return cJ;
              return
            }(JJ, (JJ => JJ.from >= FJ.from && JJ.to <= FJ.to && Math.abs(JJ.from - sJ) < nJ && Math.abs(JJ.to - WJ) < nJ && !SJ.some((ZJ => JJ.from < ZJ && JJ.to > ZJ))));
            if (!RJ) {
              if (WJ < FJ.to && ZJ && cJ && ZJ.AJJ.some((JJ => JJ.from <= WJ && JJ.to >= WJ))) {
                let JJ = ZJ.moveToLineBoundary(eJ.i.cursor(WJ), !1, !0).head;
                JJ > sJ && (WJ = JJ)
              }
              let JJ = this.gapSize(FJ, sJ, WJ, iJ);
              RJ = new cs(sJ, WJ, JJ, cJ || JJ < 2e6 ? JJ : 2e6)
            }
            PJ.push(RJ)
          },
          FJ = ZJ => {
            if (ZJ.length < WJ || ZJ.type != QJ.Text) return;
            let nJ = function(JJ, ZJ, cJ) {
              let sJ = [],
                nJ = JJ,
                WJ = 0;
              eJ.x.spans(cJ, JJ, ZJ, {
                span() {},
                point(JJ, ZJ) {
                  JJ > nJ && (sJ.push({
                    from: nJ,
                    to: JJ
                  }), WJ += JJ - nJ), nJ = ZJ
                }
              }, 20), nJ < ZJ && (sJ.push({
                from: nJ,
                to: ZJ
              }), WJ += ZJ - nJ);
              return {
                total: WJ,
                Mg: sJ
              }
            }(ZJ.from, ZJ.to, this.stateDeco);
            if (nJ.total < WJ) return;
            let PJ, FJ, iJ = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (cJ) {
              let JJ, cJ, eJ = sJ / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != iJ) {
                let sJ = Ps(nJ, iJ),
                  WJ = ((this.visibleBottom - this.visibleTop) / 2 + eJ) / ZJ.height;
                JJ = sJ - WJ, cJ = sJ + WJ
              } else JJ = (this.visibleTop - ZJ.top - eJ) / ZJ.height, cJ = (this.visibleBottom - ZJ.top + eJ) / ZJ.height;
              PJ = Ws(nJ, JJ), FJ = Ws(nJ, cJ)
            } else {
              let cJ = nJ.total * this.heightOracle.charWidth,
                eJ = sJ * this.heightOracle.charWidth,
                WJ = 0;
              if (cJ > 2e6)
                for (let sJ of JJ) sJ.from >= ZJ.from && sJ.from < ZJ.to && sJ.size != sJ.displaySize && sJ.from * this.heightOracle.charWidth + WJ < this.pixelViewport.left && (WJ = sJ.size - sJ.displaySize);
              let xJ, hJ, SJ = this.pixelViewport.left + WJ,
                RJ = this.pixelViewport.right + WJ;
              if (null != iJ) {
                let JJ = Ps(nJ, iJ),
                  ZJ = ((RJ - SJ) / 2 + eJ) / cJ;
                xJ = JJ - ZJ, hJ = JJ + ZJ
              } else xJ = (SJ - eJ) / cJ, hJ = (RJ + eJ) / cJ;
              PJ = Ws(nJ, xJ), FJ = Ws(nJ, hJ)
            }
            PJ > ZJ.from && xJ(ZJ.from, PJ, ZJ, nJ), FJ < ZJ.to && xJ(FJ, ZJ.to, ZJ, nJ)
          };
        for (let eJ of this.viewportLines) Array.isArray(eJ.type) ? eJ.type.forEach(FJ) : FJ(eJ);
        return PJ
      }
      gapSize(JJ, ZJ, cJ, eJ) {
        let sJ = Ps(eJ, cJ) - Ps(eJ, ZJ);
        return this.heightOracle.lineWrapping ? JJ.height * sJ : eJ.total * this.heightOracle.charWidth * sJ
      }
      updateLineGaps(JJ) {
        cs.same(JJ, this.lineGaps) || (this.lineGaps = JJ, this.lineGapDeco = VJ.set(JJ.map((JJ => JJ.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(JJ) {
        let ZJ = this.stateDeco;
        this.lineGaps.length && (ZJ = ZJ.concat(this.lineGapDeco));
        let cJ = [];
        eJ.x.spans(ZJ, this.viewport.from, this.viewport.to, {
          span(JJ, ZJ) {
            cJ.push({
              from: JJ,
              to: ZJ
            })
          },
          point() {}
        }, 20);
        let sJ = 0;
        if (cJ.length != this.AJJ.length) sJ = 12;
        else
          for (let eJ = 0; eJ < cJ.length && !(8 & sJ); eJ++) {
            let ZJ = this.AJJ[eJ],
              nJ = cJ[eJ];
            ZJ.from == nJ.from && ZJ.to == nJ.to || (sJ |= 4, JJ && JJ.mapPos(ZJ.from, -1) == nJ.from && JJ.mapPos(ZJ.to, 1) == nJ.to || (sJ |= 8))
          }
        return this.AJJ = cJ, sJ
      }
      lineBlockAt(JJ) {
        return JJ >= this.viewport.from && JJ <= this.viewport.to && this.viewportLines.find((ZJ => ZJ.from <= JJ && ZJ.to >= JJ)) || hs(this.heightMap.lineAt(JJ, Ke.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(JJ) {
        return JJ >= this.viewportLines[0].top && JJ <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((ZJ => ZJ.top <= JJ && ZJ.bottom >= JJ)) || hs(this.heightMap.lineAt(this.scaler.fromDOM(JJ), Ke.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(JJ) {
        let ZJ = this.lineBlockAtHeight(JJ + 8);
        return ZJ.from >= this.viewport.from || this.viewportLines[0].top - JJ > 200 ? ZJ : this.viewportLines[0]
      }
      elementAtHeight(JJ) {
        return hs(this.heightMap.blockAt(this.scaler.fromDOM(JJ), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class ns {
      constructor(JJ, ZJ) {
        this.from = JJ, this.to = ZJ
      }
    }

    function Ws(JJ, ZJ) {
      let {
        total: cJ,
        Mg: eJ
      } = JJ;
      if (ZJ <= 0) return eJ[0].from;
      if (ZJ >= 1) return eJ[eJ.length - 1].to;
      let sJ = Math.floor(cJ * ZJ);
      for (let nJ = 0;; nJ++) {
        let {
          from: JJ,
          to: ZJ
        } = eJ[nJ], cJ = ZJ - JJ;
        if (sJ <= cJ) return JJ + sJ;
        sJ -= cJ
      }
    }

    function Ps(JJ, ZJ) {
      let cJ = 0;
      for (let {
          from: eJ,
          to: sJ
        }
        of JJ.Mg) {
        if (ZJ <= sJ) {
          cJ += ZJ - eJ;
          break
        }
        cJ += sJ - eJ
      }
      return cJ / JJ.total
    }
    const xs = {
      toDOM: JJ => JJ,
      fromDOM: JJ => JJ,
      scale: 1,
      eq(JJ) {
        return JJ == this
      }
    };

    function Fs(JJ) {
      let ZJ = JJ.facet(Jc).filter((JJ => "function" != typeof JJ)),
        cJ = JJ.facet(cc).filter((JJ => "function" != typeof JJ));
      return cJ.length && ZJ.push(eJ.x.join(cJ)), ZJ
    }
    class is {
      constructor(JJ, ZJ, cJ) {
        let eJ = 0,
          sJ = 0,
          nJ = 0;
        this.viewports = cJ.map((cJ => {
          let {
            from: sJ,
            to: nJ
          } = cJ, WJ = ZJ.lineAt(sJ, Ke.ByPos, JJ, 0, 0).top, PJ = ZJ.lineAt(nJ, Ke.ByPos, JJ, 0, 0).bottom;
          return eJ += PJ - WJ, {
            from: sJ,
            to: nJ,
            top: WJ,
            bottom: PJ,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - eJ) / (ZJ.height - eJ);
        for (let WJ of this.viewports) WJ.domTop = nJ + (WJ.top - sJ) * this.scale, nJ = WJ.domBottom = WJ.domTop + (WJ.bottom - WJ.top), sJ = WJ.bottom
      }
      toDOM(JJ) {
        for (let ZJ = 0, cJ = 0, eJ = 0;; ZJ++) {
          let sJ = ZJ < this.viewports.length ? this.viewports[ZJ] : null;
          if (!sJ || JJ < sJ.top) return eJ + (JJ - cJ) * this.scale;
          if (JJ <= sJ.bottom) return sJ.domTop + (JJ - sJ.top);
          cJ = sJ.bottom, eJ = sJ.domBottom
        }
      }
      fromDOM(JJ) {
        for (let ZJ = 0, cJ = 0, eJ = 0;; ZJ++) {
          let sJ = ZJ < this.viewports.length ? this.viewports[ZJ] : null;
          if (!sJ || JJ < sJ.domTop) return cJ + (JJ - eJ) / this.scale;
          if (JJ <= sJ.domBottom) return sJ.top + (JJ - sJ.domTop);
          cJ = sJ.bottom, eJ = sJ.domBottom
        }
      }
      eq(JJ) {
        return JJ instanceof is && (this.scale == JJ.scale && this.viewports.length == JJ.viewports.length && this.viewports.every(((ZJ, cJ) => ZJ.from == JJ.viewports[cJ].from && ZJ.to == JJ.viewports[cJ].to)))
      }
    }

    function hs(JJ, ZJ) {
      if (1 == ZJ.scale) return JJ;
      let cJ = ZJ.toDOM(JJ.top),
        eJ = ZJ.toDOM(JJ.bottom);
      return new Oe(JJ.from, JJ.length, cJ, eJ - cJ, Array.isArray(JJ._content) ? JJ._content.map((JJ => hs(JJ, ZJ))) : JJ._content)
    }
    const Ss = eJ.l.define({
        combine: JJ => JJ.join(" ")
      }),
      Rs = eJ.l.define({
        combine: JJ => JJ.indexOf(!0) > -1
      }),
      Cs = sJ.b.newName(),
      ts = sJ.b.newName(),
      gs = sJ.b.newName(),
      ps = {
        "&light": "." + ts,
        "&dark": "." + gs
      };

    function qs(JJ, ZJ, cJ) {
      return new sJ.b(ZJ, {
        finish: ZJ => /&/.test(ZJ) ? ZJ.replace(/&\w*/, (ZJ => {
          if ("&" == ZJ) return JJ;
          if (!cJ || !cJ[ZJ]) throw new RangeError(`Unsupported selector: ${ZJ}`);
          return cJ[ZJ]
        })) : JJ + " " + ZJ
      })
    }
    const Is = qs("." + Cs, {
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
      }, ps),
      ws = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      Ls = AJ.ie && AJ.ie_version <= 11;
    class As {
      constructor(JJ) {
        this.view = JJ, this.active = !1, this.editContext = null, this.selectionRange = new oJ, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = JJ.contentDOM, this.observer = new MutationObserver((ZJ => {
          for (let JJ of ZJ) this.queue.push(JJ);
          (AJ.ie && AJ.ie_version <= 11 || AJ.ios && JJ.composing) && ZJ.some((JJ => "childList" == JJ.type && JJ.removedNodes.length || "characterData" == JJ.type && JJ.oldValue.length > JJ.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !AJ.android || !1 === JJ.constructor.EDIT_CONTEXT || AJ.chrome && AJ.chrome_version < 126 || (this.editContext = new Hs(JJ), JJ.state.facet(rZ) && (JJ.contentDOM.editContext = this.editContext.editContext)), Ls && (this.onCharData = JJ => {
          this.queue.push({
            target: JJ.target,
            type: "characterData",
            oldValue: JJ.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.mq = this.mq.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var JJ;
          (null === (JJ = this.view.docView) || void 0 === JJ ? void 0 : JJ.lastUpdate) < Date.now() - 75 && this.mq()
        })), this.resizeScroll.observe(JJ.scrollDOM)), this.addWindowListeners(this.win = JJ.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((JJ => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), JJ.length > 0 && JJ[JJ.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((JJ => {
          JJ.length > 0 && JJ[JJ.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(JJ) {
        this.view.inputState.runHandlers("scroll", JJ), this.intersecting && this.view.measure()
      }
      onScroll(JJ) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(JJ)
      }
      mq() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(JJ) {
        ("change" != JJ.type && JJ.type || JJ.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(JJ) {
        if (this.gapIntersection && (JJ.length != this.gaps.length || this.gaps.some(((ZJ, cJ) => ZJ != JJ[cJ])))) {
          this.gapIntersection.disconnect();
          for (let ZJ of JJ) this.gapIntersection.observe(ZJ);
          this.gaps = JJ
        }
      }
      onSelectionChange(JJ) {
        let ZJ = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: cJ
        } = this, eJ = this.selectionRange;
        if (cJ.state.facet(rZ) ? cJ.root.activeElement != this.dom : !lJ(this.dom, eJ)) return;
        let sJ = eJ.anchorNode && cJ.docView.tile.nearest(eJ.anchorNode);
        sJ && sJ.isWidget() && sJ.widget.ignoreEvent(JJ) ? ZJ || (this.selectionChanged = !1) : (AJ.ie && AJ.ie_version <= 11 || AJ.android && AJ.chrome) && !cJ.state.selection.main.empty && eJ.focusNode && yJ(eJ.focusNode, eJ.focusOffset, eJ.anchorNode, eJ.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: JJ
        } = this, ZJ = OJ(JJ.root);
        if (!ZJ) return !1;
        let cJ = AJ.safari && 11 == JJ.root.nodeType && JJ.root.activeElement == this.dom && function(JJ, ZJ) {
          if (ZJ.getComposedRanges) {
            let cJ = ZJ.getComposedRanges(JJ.root)[0];
            if (cJ) return Es(JJ, cJ)
          }
          let cJ = null;

          function eJ(JJ) {
            JJ.preventDefault(), JJ.stopImmediatePropagation(), cJ = JJ.getTargetRanges()[0]
          }
          return JJ.contentDOM.addEventListener("beforeinput", eJ, !0), JJ.dom.ownerDocument.execCommand("indent"), JJ.contentDOM.removeEventListener("beforeinput", eJ, !0), cJ ? Es(JJ, cJ) : null
        }(this.view, ZJ) || ZJ;
        if (!cJ || this.selectionRange.eq(cJ)) return !1;
        let eJ = lJ(this.dom, cJ);
        return eJ && !this.selectionChanged && JJ.inputState.lastFocusTime > Date.now() - 200 && JJ.inputState.lastTouchTime < Date.now() - 300 && function(JJ, ZJ) {
          let cJ = ZJ.focusNode,
            eJ = ZJ.focusOffset;
          if (!cJ || ZJ.anchorNode != cJ || ZJ.anchorOffset != eJ) return !1;
          for (eJ = Math.min(eJ, mJ(cJ));;)
            if (eJ) {
              if (1 != cJ.nodeType) return !1;
              let JJ = cJ.childNodes[eJ - 1];
              "false" == JJ.contentEditable ? eJ-- : (cJ = JJ, eJ = mJ(cJ))
            } else {
              if (cJ == JJ) return !0;
              eJ = DJ(cJ), cJ = cJ.parentNode
            }
        }(this.dom, cJ) ? (this.view.inputState.lastFocusTime = 0, JJ.docView.updateSelection(), !1) : (this.selectionRange.setRange(cJ), eJ && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(JJ, ZJ) {
        this.selectionRange.set(JJ.node, JJ.offset, ZJ.node, ZJ.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let JJ = 0,
          ZJ = null;
        for (let cJ = this.dom; cJ;)
          if (1 == cJ.nodeType) !ZJ && JJ < this.scrollTargets.length && this.scrollTargets[JJ] == cJ ? JJ++ : ZJ || (ZJ = this.scrollTargets.slice(0, JJ)), ZJ && ZJ.push(cJ), cJ = cJ.assignedSlot || cJ.parentNode;
          else {
            if (11 != cJ.nodeType) break;
            cJ = cJ.host
          } if (JJ < this.scrollTargets.length && !ZJ && (ZJ = this.scrollTargets.slice(0, JJ)), ZJ) {
          for (let JJ of this.scrollTargets) JJ.removeEventListener("scroll", this.onScroll);
          for (let JJ of this.scrollTargets = ZJ) JJ.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(JJ) {
        if (!this.active) return JJ();
        try {
          return this.stop(), JJ()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, ws), Ls && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), Ls && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(JJ, ZJ) {
        var cJ;
        if (!this.delayedAndroidKey) {
          let JJ = () => {
            let JJ = this.delayedAndroidKey;
            if (JJ) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = JJ.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && JJ.force && sZ(this.dom, JJ.key, JJ.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(JJ)
        }
        this.delayedAndroidKey && "Enter" != JJ || (this.delayedAndroidKey = {
          key: JJ,
          keyCode: ZJ,
          force: this.lastChange < Date.now() - 50 || !!(null === (cJ = this.delayedAndroidKey) || void 0 === cJ ? void 0 : cJ.force)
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
        for (let JJ of this.observer.takeRecords()) this.queue.push(JJ);
        return this.queue
      }
      processRecords() {
        let JJ = this.pendingRecords();
        JJ.length && (this.queue = []);
        let ZJ = -1,
          cJ = -1,
          eJ = !1;
        for (let sJ of JJ) {
          let JJ = this.readMutation(sJ);
          JJ && (JJ.typeOver && (eJ = !0), -1 == ZJ ? ({
            from: ZJ,
            to: cJ
          } = JJ) : (ZJ = Math.min(JJ.from, ZJ), cJ = Math.max(JJ.to, cJ)))
        }
        return {
          from: ZJ,
          to: cJ,
          typeOver: eJ
        }
      }
      readChange() {
        let {
          from: JJ,
          to: ZJ,
          typeOver: cJ
        } = this.processRecords(), eJ = this.selectionChanged && lJ(this.dom, this.selectionRange);
        if (JJ < 0 && !eJ) return null;
        JJ > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let sJ = new ce(this.view, JJ, ZJ, cJ);
        return this.view.docView.domChanged = {
          newSel: sJ.newSel ? sJ.newSel.main : null
        }, sJ
      }
      flush() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        JJ && this.readSelectionRange();
        let ZJ = this.readChange();
        if (!ZJ) return this.view.requestMeasure(), !1;
        let cJ = this.view.state,
          eJ = se(this.view, ZJ);
        return this.view.state == cJ && (ZJ.domChanged || ZJ.newSel && !Pe(this.view.state.selection, ZJ.newSel.main)) && this.view.update([]), eJ
      }
      readMutation(JJ) {
        let ZJ = this.view.docView.tile.nearest(JJ.target);
        if (!ZJ || ZJ.isWidget()) return null;
        if (ZJ.markDirty("attributes" == JJ.type), "childList" == JJ.type) {
          let cJ = bs(ZJ, JJ.previousSibling || JJ.target.previousSibling, -1),
            eJ = bs(ZJ, JJ.nextSibling || JJ.target.nextSibling, 1);
          return {
            from: cJ ? ZJ.posAfter(cJ) : ZJ.posAtStart,
            to: eJ ? ZJ.posBefore(eJ) : ZJ.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == JJ.type ? {
          from: ZJ.posAtStart,
          to: ZJ.posAtEnd,
          typeOver: JJ.target.nodeValue == JJ.oldValue
        } : null
      }
      setWindow(JJ) {
        JJ != this.win && (this.removeWindowListeners(this.win), this.win = JJ, this.addWindowListeners(this.win))
      }
      addWindowListeners(JJ) {
        JJ.addEventListener("resize", this.mq), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : JJ.addEventListener("beforeprint", this.onPrint), JJ.addEventListener("scroll", this.onScroll), JJ.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(JJ) {
        JJ.removeEventListener("scroll", this.onScroll), JJ.removeEventListener("resize", this.mq), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : JJ.removeEventListener("beforeprint", this.onPrint), JJ.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(JJ) {
        this.editContext && (this.editContext.update(JJ), JJ.startState.facet(rZ) != JJ.state.facet(rZ) && (JJ.view.contentDOM.editContext = JJ.state.facet(rZ) ? this.editContext.editContext : null))
      }
      destroy() {
        var JJ, ZJ, cJ;
        this.stop(), null === (JJ = this.intersection) || void 0 === JJ || JJ.disconnect(), null === (ZJ = this.gapIntersection) || void 0 === ZJ || ZJ.disconnect(), null === (cJ = this.resizeScroll) || void 0 === cJ || cJ.disconnect();
        for (let eJ of this.scrollTargets) eJ.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function bs(JJ, ZJ, cJ) {
      for (; ZJ;) {
        let eJ = Sc.get(ZJ);
        if (eJ && eJ.parent == JJ) return eJ;
        let sJ = ZJ.parentNode;
        ZJ = sJ != JJ.dom ? sJ : cJ > 0 ? ZJ.nextSibling : ZJ.previousSibling
      }
      return null
    }

    function Es(JJ, ZJ) {
      let cJ = ZJ.startContainer,
        eJ = ZJ.startOffset,
        sJ = ZJ.endContainer,
        nJ = ZJ.endOffset,
        WJ = JJ.docView.domAtPos(JJ.state.selection.main.anchor, 1);
      return yJ(WJ.node, WJ.offset, sJ, nJ) && ([cJ, eJ, sJ, nJ] = [sJ, nJ, cJ, eJ]), {
        anchorNode: cJ,
        anchorOffset: eJ,
        focusNode: sJ,
        focusOffset: nJ
      }
    }
    class Hs {
      constructor(JJ) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(JJ.state);
        let ZJ = this.editContext = new window.EditContext({
          text: JJ.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, JJ.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(JJ.state.selection.main.head)
        });
        this.handlers.textupdate = cJ => {
          let sJ = JJ.state.selection.main,
            {
              anchor: nJ,
              head: WJ
            } = sJ,
            PJ = this.toEditorPos(cJ.updateRangeStart),
            xJ = this.toEditorPos(cJ.updateRangeEnd);
          JJ.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: cJ.updateRangeStart,
            editorBase: PJ,
            drifted: !1
          });
          let FJ = xJ - PJ > cJ.text.length;
          PJ == this.from && nJ < this.from ? PJ = nJ : xJ == this.to && nJ > this.to && (xJ = nJ);
          let iJ = We(JJ.state.sliceDoc(PJ, xJ), cJ.text, (FJ ? sJ.from : sJ.to) - PJ, FJ ? "end" : null);
          if (!iJ) {
            let ZJ = eJ.i.single(this.toEditorPos(cJ.selectionStart), this.toEditorPos(cJ.selectionEnd));
            return void(Pe(ZJ, sJ) || JJ.dispatch({
              selection: ZJ,
              userEvent: "select"
            }))
          }
          let hJ = {
            from: iJ.from + PJ,
            to: iJ.toA + PJ,
            insert: eJ.H.of(cJ.text.slice(iJ.from, iJ.toB).split("\n"))
          };
          if ((AJ.mac || AJ.android) && hJ.from == WJ - 1 && /^\. ?$/.test(cJ.text) && "off" == JJ.contentDOM.getAttribute("autocorrect") && (hJ = {
              from: PJ,
              to: xJ,
              insert: eJ.H.of([cJ.text.replace(".", " ")])
            }), this.pendingContextChange = hJ, !JJ.state.readOnly) {
            let ZJ = this.to - this.from + (hJ.to - hJ.from + hJ.insert.length);
            ne(JJ, hJ, eJ.i.single(this.toEditorPos(cJ.selectionStart, ZJ), this.toEditorPos(cJ.selectionEnd, ZJ)))
          }
          this.pendingContextChange && (this.revertPending(JJ.state), this.setSelection(JJ.state)), hJ.from < hJ.to && !hJ.insert.length && JJ.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(ZJ.text.slice(Math.max(0, cJ.updateRangeStart - 1), Math.min(ZJ.text.length, cJ.updateRangeStart + 1))) && this.handlers.compositionend(cJ)
        }, this.handlers.characterboundsupdate = cJ => {
          let eJ = [],
            sJ = null;
          for (let ZJ = this.toEditorPos(cJ.rangeStart), nJ = this.toEditorPos(cJ.rangeEnd); ZJ < nJ; ZJ++) {
            let cJ = JJ.coordsForChar(ZJ);
            sJ = cJ && new DOMRect(cJ.left, cJ.top, cJ.right - cJ.left, cJ.bottom - cJ.top) || sJ || new DOMRect, eJ.push(sJ)
          }
          ZJ.updateCharacterBounds(cJ.rangeStart, eJ)
        }, this.handlers.textformatupdate = ZJ => {
          let cJ = [];
          for (let JJ of ZJ.getTextFormats()) {
            let ZJ = JJ.underlineStyle,
              eJ = JJ.underlineThickness;
            if (!/none/i.test(ZJ) && !/none/i.test(eJ)) {
              let sJ = this.toEditorPos(JJ.rangeStart),
                nJ = this.toEditorPos(JJ.rangeEnd);
              if (sJ < nJ) {
                let JJ = `text-decoration: underline ${/^[a-z]/.test(ZJ)?ZJ+" ":"Dashed"==ZJ?"dashed ":"Squiggle"==ZJ?"wavy ":""}${/thin/i.test(eJ)?1:2}px`;
                cJ.push(VJ.mark({
                  attributes: {
                    style: JJ
                  }
                }).range(sJ, nJ))
              }
            }
          }
          JJ.dispatch({
            effects: DZ.of(VJ.set(cJ))
          })
        }, this.handlers.compositionstart = () => {
          JJ.inputState.composing < 0 && (JJ.inputState.composing = 0, JJ.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (JJ.inputState.composing = -1, JJ.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: ZJ
            } = this.composing;
            this.composing = null, ZJ && this.reset(JJ.state)
          }
        };
        for (let cJ in this.handlers) ZJ.addEventListener(cJ, this.handlers[cJ]);
        this.measureReq = {
          read: JJ => {
            this.editContext.updateControlBounds(JJ.contentDOM.getBoundingClientRect());
            let ZJ = OJ(JJ.root);
            ZJ && ZJ.rangeCount && this.editContext.updateSelectionBounds(ZJ.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(JJ) {
        let ZJ = 0,
          cJ = !1,
          eJ = this.pendingContextChange;
        return JJ.changes.iterChanges(((sJ, nJ, WJ, PJ, xJ) => {
          if (cJ) return;
          let FJ = xJ.length - (nJ - sJ);
          if (eJ && nJ >= eJ.to) {
            if (eJ.from == sJ && eJ.to == nJ && eJ.insert.eq(xJ)) return eJ = this.pendingContextChange = null, ZJ += FJ, void(this.to += FJ);
            eJ = null, this.revertPending(JJ.state)
          }
          if (sJ += ZJ, (nJ += ZJ) <= this.from) this.from += FJ, this.to += FJ;
          else if (sJ < this.to) {
            if (sJ < this.from || nJ > this.to || this.to - this.from + xJ.length > 3e4) return void(cJ = !0);
            this.editContext.updateText(this.toContextPos(sJ), this.toContextPos(nJ), xJ.toString()), this.to += FJ
          }
          ZJ += FJ
        })), eJ && !cJ && this.revertPending(JJ.state), !cJ
      }
      update(JJ) {
        let ZJ = this.pendingContextChange,
          cJ = JJ.startState.selection.main;
        this.composing && (this.composing.drifted || !JJ.changes.touchesRange(cJ.from, cJ.to) && JJ.transactions.some((JJ => !JJ.isUserEvent("input.type") && JJ.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = JJ.changes.mapPos(this.composing.editorBase)) : this.applyEdits(JJ) && this.rangeIsValid(JJ.state) ? (JJ.docChanged || JJ.selectionSet || ZJ) && this.setSelection(JJ.state) : (this.pendingContextChange = null, this.reset(JJ.state)), (JJ.geometryChanged || JJ.docChanged || JJ.selectionSet) && JJ.view.requestMeasure(this.measureReq)
      }
      resetRange(JJ) {
        let {
          head: ZJ
        } = JJ.selection.main;
        this.from = Math.max(0, ZJ - 1e4), this.to = Math.min(JJ.doc.length, ZJ + 1e4)
      }
      reset(JJ) {
        this.resetRange(JJ), this.editContext.updateText(0, this.editContext.text.length, JJ.doc.sliceString(this.from, this.to)), this.setSelection(JJ)
      }
      revertPending(JJ) {
        let ZJ = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(ZJ.from), this.toContextPos(ZJ.from + ZJ.insert.length), JJ.doc.sliceString(ZJ.from, ZJ.to))
      }
      setSelection(JJ) {
        let {
          main: ZJ
        } = JJ.selection, cJ = this.toContextPos(Math.max(this.from, Math.min(this.to, ZJ.anchor))), eJ = this.toContextPos(ZJ.head);
        this.editContext.selectionStart == cJ && this.editContext.selectionEnd == eJ || this.editContext.updateSelection(cJ, eJ)
      }
      rangeIsValid(JJ) {
        let {
          head: ZJ
        } = JJ.selection.main;
        return !(this.from > 0 && ZJ - this.from < 500 || this.to < JJ.doc.length && this.to - ZJ < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        JJ = Math.min(JJ, ZJ);
        let cJ = this.composing;
        return cJ && cJ.drifted ? cJ.editorBase + (JJ - cJ.contextBase) : JJ + this.from
      }
      toContextPos(JJ) {
        let ZJ = this.composing;
        return ZJ && ZJ.drifted ? ZJ.contextBase + (JJ - ZJ.editorBase) : JJ - this.from
      }
      destroy() {
        for (let JJ in this.handlers) this.editContext.removeEventListener(JJ, this.handlers[JJ])
      }
    }
    class as {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get AJJ() {
        return this.viewState.AJJ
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
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var ZJ;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), JJ.parent && JJ.parent.appendChild(this.dom);
        let {
          dispatch: cJ
        } = JJ;
        this.dispatchTransactions = JJ.dispatchTransactions || cJ && (JJ => JJ.forEach((JJ => cJ(JJ, this)))) || (JJ => this.update(JJ)), this.dispatch = this.dispatch.bind(this), this._root = JJ.root || function(JJ) {
          for (; JJ;) {
            if (JJ && (9 == JJ.nodeType || 11 == JJ.nodeType && JJ.host)) return JJ;
            JJ = JJ.assignedSlot || JJ.parentNode
          }
          return null
        }(JJ.parent) || document, this.viewState = new ss(this, JJ.state || eJ.j.create(JJ)), JJ.scrollTo && JJ.scrollTo.is(yZ) && (this.viewState.scrollTarget = JJ.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(fZ).map((JJ => new UZ(JJ)));
        for (let eJ of this.plugins) eJ.update(this);
        this.observer = new As(this), this.inputState = new xe(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Mc(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (ZJ = document.fonts) || void 0 === ZJ ? void 0 : ZJ.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        let sJ = 1 == ZJ.length && ZJ[0] instanceof eJ.J ? ZJ : 1 == ZJ.length && Array.isArray(ZJ[0]) ? ZJ[0] : [this.state.update(...ZJ)];
        this.dispatchTransactions(sJ, this)
      }
      update(JJ) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let ZJ, cJ = !1,
          sJ = !1,
          nJ = this.state;
        for (let eJ of JJ) {
          if (eJ.startState != nJ) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          nJ = eJ.state
        }
        if (this.destroyed) return void(this.viewState.state = nJ);
        let WJ = this.hasFocus,
          PJ = 0,
          xJ = null;
        JJ.some((JJ => JJ.annotation(ze))) ? (this.inputState.notifiedFocused = WJ, PJ = 1) : WJ != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = WJ, xJ = Qe(nJ, WJ), xJ || (PJ = 1));
        let FJ = this.observer.delayedAndroidKey,
          iJ = null;
        if (FJ ? (this.observer.clearDelayedAndroidKey(), iJ = this.observer.readChange(), (iJ && !this.state.doc.eq(nJ.doc) || !this.state.selection.eq(nJ.selection)) && (iJ = null)) : this.observer.clear(), nJ.facet(eJ.j.phrases) != this.state.facet(eJ.j.phrases)) return this.setState(nJ);
        ZJ = ic.create(this, nJ, JJ), ZJ.flags |= PJ;
        let hJ = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let ZJ of JJ) {
            if (hJ && (hJ = hJ.map(ZJ.changes)), ZJ.scrollIntoView) {
              let {
                main: JJ
              } = ZJ.state.selection, {
                x: cJ,
                y: sJ
              } = this.state.facet(as.cursorScrollMargin);
              hJ = new NZ(JJ.empty ? JJ : eJ.i.cursor(JJ.head, JJ.head > JJ.anchor ? -1 : 1), "nearest", "nearest", sJ, cJ)
            }
            for (let JJ of ZJ.effects) JJ.is(yZ) && (hJ = JJ.value.clip(this.state))
          }
          this.viewState.update(ZJ, hJ), this.bidiCache = Qs.update(this.bidiCache, ZJ.changes), ZJ.empty || (this.updatePlugins(ZJ), this.inputState.update(ZJ)), cJ = this.docView.update(ZJ), this.state.facet(xc) != this.styleModules && this.mountStyles(), sJ = this.updateAttrs(), this.showAnnouncements(JJ), this.docView.updateSelection(cJ, JJ.some((JJ => JJ.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (ZJ.startState.facet(Ss) != ZJ.state.facet(Ss) && (this.viewState.mustMeasureContent = !0), (cJ || sJ || hJ || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), cJ && this.docViewUpdate(), !ZJ.empty)
          for (let eJ of this.state.facet(kZ)) try {
            eJ(ZJ)
          } catch (SJ) {
            BZ(this.state, SJ, "update listener")
          }(xJ || iJ) && Promise.resolve().then((() => {
            xJ && this.state == xJ.startState && this.dispatch(xJ), iJ && !se(this, iJ) && FJ.force && sZ(this.contentDOM, FJ.key, FJ.keyCode)
          }))
      }
      setState(JJ) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = JJ);
        this.updateState = 2;
        let ZJ = this.hasFocus;
        try {
          for (let JJ of this.plugins) JJ.destroy(this);
          this.viewState = new ss(this, JJ), this.plugins = JJ.facet(fZ).map((JJ => new UZ(JJ))), this.pluginMap.clear();
          for (let JJ of this.plugins) JJ.update(this);
          this.docView.destroy(), this.docView = new Mc(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        ZJ && this.focus(), this.requestMeasure()
      }
      updatePlugins(JJ) {
        let ZJ = JJ.startState.facet(fZ),
          cJ = JJ.state.facet(fZ);
        if (ZJ != cJ) {
          let eJ = [];
          for (let sJ of cJ) {
            let cJ = ZJ.indexOf(sJ);
            if (cJ < 0) eJ.push(new UZ(sJ));
            else {
              let ZJ = this.plugins[cJ];
              ZJ.mustUpdate = JJ, eJ.push(ZJ)
            }
          }
          for (let ZJ of this.plugins) ZJ.mustUpdate != JJ && ZJ.destroy(this);
          this.plugins = eJ, this.pluginMap.clear()
        } else
          for (let eJ of this.plugins) eJ.mustUpdate = JJ;
        for (let eJ = 0; eJ < this.plugins.length; eJ++) this.plugins[eJ].update(this);
        ZJ != cJ && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let ZJ of this.plugins) {
          let cJ = ZJ.value;
          if (cJ && cJ.docViewUpdate) try {
            cJ.docViewUpdate(this)
          } catch (JJ) {
            BZ(this.state, JJ, "doc view update listener")
          }
        }
      }
      measure() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, JJ && this.observer.forceFlush();
        let ZJ = null,
          cJ = this.viewState.scrollParent,
          eJ = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: sJ,
            scrollAnchorHeight: nJ
          } = this.viewState;
        Math.abs(eJ - this.viewState.scrollOffset) > 1 && (nJ = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let JJ = 0;; JJ++) {
            if (nJ < 0)
              if (nZ(cJ || this.win)) sJ = -1, nJ = this.viewState.heightMap.height;
              else {
                let JJ = this.viewState.scrollAnchorAt(eJ);
                sJ = JJ.from, nJ = JJ.top
              } this.updateState = 1;
            let PJ = this.viewState.measure();
            if (!PJ && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (JJ > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let xJ = [];
            4 & PJ || ([this.measureRequests, xJ] = [xJ, this.measureRequests]);
            let FJ = xJ.map((JJ => {
                try {
                  return JJ.read(this)
                } catch (ZJ) {
                  return BZ(this.state, ZJ), zs
                }
              })),
              iJ = ic.create(this, this.state, []),
              hJ = !1;
            iJ.flags |= PJ, ZJ ? ZJ.flags |= PJ : ZJ = iJ, this.updateState = 2, iJ.empty || (this.updatePlugins(iJ), this.inputState.update(iJ), this.updateAttrs(), hJ = this.docView.update(iJ), hJ && this.docViewUpdate());
            for (let JJ = 0; JJ < xJ.length; JJ++)
              if (FJ[JJ] != zs) try {
                let ZJ = xJ[JJ];
                ZJ.write && ZJ.write(FJ[JJ], this)
              } catch (WJ) {
                BZ(this.state, WJ)
              }
            if (hJ && this.docView.updateSelection(!0), !iJ.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, nJ = -1;
                  continue
                } {
                  let JJ = ((sJ < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(sJ).top) - nJ) / this.scaleY;
                  if ((JJ > 1 || JJ < -1) && (cJ == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    eJ += JJ, cJ ? cJ.scrollTop += JJ : this.win.scrollBy(0, JJ), nJ = -1;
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
        if (ZJ && !ZJ.empty)
          for (let PJ of this.state.facet(kZ)) PJ(ZJ)
      }
      get themeClasses() {
        return Cs + " " + (this.state.facet(Rs) ? gs : ts) + " " + this.state.facet(Ss)
      }
      updateAttrs() {
        let JJ = Vs(this, TZ, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          ZJ = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(rZ) ? "true" : "false",
            class: "cm-content",
            style: `${AJ.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (ZJ["aria-readonly"] = "true"), Vs(this, oZ, ZJ);
        let cJ = this.observer.ignore((() => {
          let cJ = aJ(this.contentDOM, this.contentAttrs, ZJ),
            eJ = aJ(this.dom, this.editorAttrs, JJ);
          return cJ || eJ
        }));
        return this.editorAttrs = JJ, this.contentAttrs = ZJ, cJ
      }
      showAnnouncements(JJ) {
        let ZJ = !0;
        for (let cJ of JJ)
          for (let JJ of cJ.effects)
            if (JJ.is(as.announce)) {
              ZJ && (this.announceDOM.textContent = ""), ZJ = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = JJ.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(xc);
        let JJ = this.state.facet(as.cspNonce);
        sJ.b.mount(this.root, this.styleModules.concat(Is).reverse(), JJ ? {
          nonce: JJ
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(JJ) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), JJ) {
          if (this.measureRequests.indexOf(JJ) > -1) return;
          if (null != JJ.key)
            for (let ZJ = 0; ZJ < this.measureRequests.length; ZJ++)
              if (this.measureRequests[ZJ].key === JJ.key) return void(this.measureRequests[ZJ] = JJ);
          this.measureRequests.push(JJ)
        }
      }
      plugin(JJ) {
        let ZJ = this.pluginMap.get(JJ);
        return (void 0 === ZJ || ZJ && ZJ.plugin != JJ) && this.pluginMap.set(JJ, ZJ = this.plugins.find((ZJ => ZJ.plugin == JJ)) || null), ZJ && ZJ.update(this).value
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
      elementAtHeight(JJ) {
        return this.readMeasured(), this.viewState.elementAtHeight(JJ)
      }
      lineBlockAtHeight(JJ) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(JJ)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(JJ) {
        return this.viewState.lineBlockAt(JJ)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(JJ, ZJ, cJ) {
        return rc(this, JJ, yc(this, JJ, ZJ, cJ))
      }
      moveByGroup(JJ, ZJ) {
        return rc(this, JJ, yc(this, JJ, ZJ, (ZJ => function(JJ, ZJ, cJ) {
          let sJ = JJ.state.charCategorizer(ZJ),
            nJ = sJ(cJ);
          return JJ => {
            let ZJ = sJ(JJ);
            return nJ == eJ.f.Space && (nJ = ZJ), nJ == ZJ
          }
        }(this, JJ.head, ZJ))))
      }
      visualLineSide(JJ, ZJ) {
        let cJ = this.bidiSpans(JJ),
          sJ = this.textDirectionAt(JJ.from),
          nJ = cJ[ZJ ? cJ.length - 1 : 0];
        return eJ.i.cursor(nJ.side(ZJ, sJ) + JJ.from, nJ.forward(!ZJ, sJ) ? 1 : -1)
      }
      moveToLineBoundary(JJ, ZJ) {
        return function(JJ, ZJ, cJ, sJ) {
          let nJ = Nc(JJ, ZJ.head, ZJ.assoc || -1),
            WJ = sJ && nJ.type == QJ.Text && (JJ.lineWrapping || nJ.widgetLineBreaks) ? JJ.coordsAtPos(ZJ.assoc < 0 && ZJ.head > nJ.from ? ZJ.head - 1 : ZJ.head) : null;
          if (WJ) {
            let ZJ = JJ.dom.getBoundingClientRect(),
              sJ = JJ.textDirectionAt(nJ.from),
              PJ = JJ.posAtCoords({
                x: cJ == (sJ == FZ.LTR) ? ZJ.right - 1 : ZJ.left + 1,
                y: (WJ.top + WJ.bottom) / 2
              });
            if (null != PJ) return eJ.i.cursor(PJ, cJ ? -1 : 1)
          }
          return eJ.i.cursor(cJ ? nJ.to : nJ.from, cJ ? -1 : 1)
        }(this, JJ, ZJ, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(JJ, ZJ, cJ) {
        return rc(this, JJ, function(JJ, ZJ, cJ, sJ) {
          let nJ = ZJ.head,
            WJ = cJ ? 1 : -1;
          if (nJ == (cJ ? JJ.state.doc.length : 0)) return eJ.i.cursor(nJ, ZJ.assoc);
          let PJ, xJ = ZJ.goalColumn,
            FJ = JJ.contentDOM.getBoundingClientRect(),
            iJ = JJ.coordsAtPos(nJ, ZJ.assoc || ((ZJ.empty ? cJ : ZJ.head == ZJ.from) ? 1 : -1)),
            hJ = JJ.documentTop;
          if (iJ) null == xJ && (xJ = iJ.left - FJ.left), PJ = WJ < 0 ? iJ.top : iJ.bottom;
          else {
            let ZJ = JJ.viewState.lineBlockAt(nJ);
            null == xJ && (xJ = Math.min(FJ.right - FJ.left, JJ.defaultCharacterWidth * (nJ - ZJ.from))), PJ = (WJ < 0 ? ZJ.top : ZJ.bottom) + hJ
          }
          let SJ = FJ.left + xJ,
            RJ = JJ.viewState.heightOracle.textHeight >> 1,
            CJ = null !== sJ && void 0 !== sJ ? sJ : RJ;
          for (let tJ = 0;; tJ += RJ) {
            let ZJ = PJ + (CJ + tJ) * WJ,
              sJ = fc(JJ, {
                x: SJ,
                y: ZJ
              }, !1, WJ);
            if (cJ ? ZJ > FJ.bottom : ZJ < FJ.top) return eJ.i.cursor(sJ.pos, sJ.assoc);
            let nJ = JJ.coordsAtPos(sJ.pos, sJ.assoc),
              iJ = nJ ? (nJ.top + nJ.bottom) / 2 : 0;
            if (!nJ || (cJ ? iJ > PJ : iJ < PJ)) return eJ.i.cursor(sJ.pos, sJ.assoc, void 0, xJ)
          }
        }(this, JJ, ZJ, cJ))
      }
      domAtPos(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(JJ, ZJ)
      }
      posAtDOM(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(JJ, ZJ)
      }
      posAtCoords(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let cJ = fc(this, JJ, ZJ);
        return cJ && cJ.pos
      }
      posAndSideAtCoords(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), fc(this, JJ, ZJ)
      }
      coordsAtPos(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let cJ = this.docView.coordsAt(JJ, ZJ);
        if (!cJ || cJ.left == cJ.right) return cJ;
        let eJ = this.state.doc.lineAt(JJ),
          sJ = this.bidiSpans(eJ);
        return fJ(cJ, sJ[jZ.find(sJ, JJ - eJ.from, -1, ZJ)].dir == FZ.LTR == ZJ > 0)
      }
      coordsForChar(JJ) {
        return this.readMeasured(), this.docView.coordsForChar(JJ)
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
      textDirectionAt(JJ) {
        return !this.state.facet(OZ) || JJ < this.viewport.from || JJ > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(JJ))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(JJ) {
        if (JJ.length > vs) return EZ(JJ.length);
        let ZJ, cJ = this.textDirectionAt(JJ.from);
        for (let sJ of this.bidiCache)
          if (sJ.from == JJ.from && sJ.dir == cJ && (sJ.fresh || IZ(sJ.isolates, ZJ = nc(this, JJ)))) return sJ.order;
        ZJ || (ZJ = nc(this, JJ));
        let eJ = bZ(JJ.text, cJ, ZJ);
        return this.bidiCache.push(new Qs(JJ.from, JJ.to, cJ, ZJ, !0, eJ)), eJ
      }
      get hasFocus() {
        var JJ;
        return (this.dom.ownerDocument.hasFocus() || AJ.safari && (null === (JJ = this.inputState) || void 0 === JJ ? void 0 : JJ.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          cZ(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(JJ) {
        this._root != JJ && (this._root = JJ, this.observer.setWindow((9 == JJ.nodeType ? JJ : JJ.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let JJ of this.plugins) JJ.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var cJ, sJ, nJ, WJ;
        return yZ.of(new NZ("number" == typeof JJ ? eJ.i.cursor(JJ) : JJ, null !== (cJ = ZJ.y) && void 0 !== cJ ? cJ : "nearest", null !== (sJ = ZJ.x) && void 0 !== sJ ? sJ : "nearest", null !== (nJ = ZJ.yMargin) && void 0 !== nJ ? nJ : 5, null !== (WJ = ZJ.xMargin) && void 0 !== WJ ? WJ : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: JJ,
          scrollLeft: ZJ
        } = this.scrollDOM, cJ = this.viewState.scrollAnchorAt(JJ);
        return yZ.of(new NZ(eJ.i.cursor(cJ.from), "start", "start", cJ.top - JJ, ZJ, !0))
      }
      setTabFocusMode(JJ) {
        null == JJ ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof JJ ? this.inputState.tabFocusMode = JJ ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + JJ)
      }
      static domEventHandlers(JJ) {
        return XZ.define((() => ({})), {
          eventHandlers: JJ
        })
      }
      static domEventObservers(JJ) {
        return XZ.define((() => ({})), {
          eventObservers: JJ
        })
      }
      static theme(JJ, ZJ) {
        let cJ = sJ.b.newName(),
          eJ = [Ss.of(cJ), xc.of(qs(`.${cJ}`, JJ))];
        return ZJ && ZJ.dark && eJ.push(Rs.of(!0)), eJ
      }
      static baseTheme(JJ) {
        return eJ.q.lowest(xc.of(qs("." + Cs, JJ, ps)))
      }
      static findFromDOM(JJ) {
        var ZJ;
        let cJ = JJ.querySelector(".cm-content"),
          eJ = cJ && Sc.get(cJ) || Sc.get(JJ);
        return (null === (ZJ = null === eJ || void 0 === eJ ? void 0 : eJ.root) || void 0 === ZJ ? void 0 : ZJ.view) || null
      }
    }
    as.styleModule = xc, as.inputHandler = dZ, as.clipboardInputFilter = YZ, as.clipboardOutputFilter = uZ, as.scrollHandler = lZ, as.focusChangeEffect = MZ, as.perLineTextDirection = OZ, as.exceptionSink = GZ, as.updateListener = kZ, as.editable = rZ, as.mouseSelectionStyle = VZ, as.dragMovesSelection = QZ, as.clickAddsSelectionRange = zZ, as.qe = Jc, as.blockWrappers = Zc, as.outerDecorations = cc, as.atomicRanges = ec, as.bidiIsolatedRanges = sc, as.cursorScrollMargin = eJ.l.define({
      combine: JJ => {
        let ZJ = 5,
          cJ = 5;
        for (let eJ of JJ) "number" == typeof eJ ? ZJ = cJ = eJ : ({
          x: ZJ,
          y: cJ
        } = eJ);
        return {
          x: ZJ,
          y: cJ
        }
      }
    }), as.scrollMargins = Wc, as.darkTheme = Rs, as.cspNonce = eJ.l.define({
      combine: JJ => JJ.length ? JJ[0] : ""
    }), as.contentAttributes = oZ, as.editorAttributes = TZ, as.lineWrapping = as.contentAttributes.of({
      class: "cm-lineWrapping"
    }), as.announce = eJ.C.define();
    const vs = 4096,
      zs = {};
    class Qs {
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        this.from = JJ, this.to = ZJ, this.dir = cJ, this.isolates = eJ, this.fresh = sJ, this.order = nJ
      }
      static update(JJ, ZJ) {
        if (ZJ.empty && !JJ.some((JJ => JJ.fresh))) return JJ;
        let cJ = [],
          eJ = JJ.length ? JJ[JJ.length - 1].dir : FZ.LTR;
        for (let sJ = Math.max(0, JJ.length - 10); sJ < JJ.length; sJ++) {
          let nJ = JJ[sJ];
          nJ.dir != eJ || ZJ.touchesRange(nJ.from, nJ.to) || cJ.push(new Qs(ZJ.mapPos(nJ.from, 1), ZJ.mapPos(nJ.to, -1), nJ.dir, nJ.isolates, !1, nJ.order))
        }
        return cJ
      }
    }

    function Vs(JJ, ZJ, cJ) {
      for (let eJ = JJ.state.facet(ZJ), sJ = eJ.length - 1; sJ >= 0; sJ--) {
        let ZJ = eJ[sJ],
          nJ = "function" == typeof ZJ ? ZJ(JJ) : ZJ;
        nJ && bJ(nJ, cJ)
      }
      return cJ
    }
    const Gs = AJ.mac ? "mac" : AJ.windows ? "win" : AJ.linux ? "linux" : "key";

    function ks(JJ, ZJ, cJ) {
      return ZJ.altKey && (JJ = "Alt-" + JJ), ZJ.ctrlKey && (JJ = "Ctrl-" + JJ), ZJ.metaKey && (JJ = "Meta-" + JJ), !1 !== cJ && ZJ.shiftKey && (JJ = "Shift-" + JJ), JJ
    }
    const ds = eJ.q.default(as.domEventHandlers({
        keydown: (JJ, ZJ) => ys(us(ZJ.state), JJ, ZJ, "editor")
      })),
      Ms = eJ.l.define({
        enables: ds
      }),
      Ys = new WeakMap;

    function us(JJ) {
      let ZJ = JJ.facet(Ms),
        cJ = Ys.get(ZJ);
      return cJ || Ys.set(ZJ, cJ = function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gs,
          cJ = Object.create(null),
          eJ = Object.create(null),
          sJ = (JJ, ZJ) => {
            let cJ = eJ[JJ];
            if (null == cJ) eJ[JJ] = ZJ;
            else if (cJ != ZJ) throw new Error("Key binding " + JJ + " is used both as a regular binding and as a multi-stroke prefix")
          },
          nJ = (JJ, eJ, nJ, WJ, PJ) => {
            var xJ, FJ;
            let iJ = cJ[JJ] || (cJ[JJ] = Object.create(null)),
              hJ = eJ.split(/ (?!$)/).map((JJ => function(JJ, ZJ) {
                const cJ = JJ.split(/-(?!$)/);
                let eJ, sJ, nJ, WJ, PJ = cJ[cJ.length - 1];
                "Space" == PJ && (PJ = " ");
                for (let xJ = 0; xJ < cJ.length - 1; ++xJ) {
                  const JJ = cJ[xJ];
                  if (/^(cmd|meta|m)$/i.test(JJ)) WJ = !0;
                  else if (/^a(lt)?$/i.test(JJ)) eJ = !0;
                  else if (/^(c|ctrl|control)$/i.test(JJ)) sJ = !0;
                  else if (/^s(hift)?$/i.test(JJ)) nJ = !0;
                  else {
                    if (!/^mod$/i.test(JJ)) throw new Error("Unrecognized modifier name: " + JJ);
                    "mac" == ZJ ? WJ = !0 : sJ = !0
                  }
                }
                return eJ && (PJ = "Alt-" + PJ), sJ && (PJ = "Ctrl-" + PJ), WJ && (PJ = "Meta-" + PJ), nJ && (PJ = "Shift-" + PJ), PJ
              }(JJ, ZJ)));
            for (let ZJ = 1; ZJ < hJ.length; ZJ++) {
              let cJ = hJ.slice(0, ZJ).join(" ");
              sJ(cJ, !0), iJ[cJ] || (iJ[cJ] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [ZJ => {
                  let eJ = Ks = {
                    view: ZJ,
                    prefix: cJ,
                    scope: JJ
                  };
                  return setTimeout((() => {
                    Ks == eJ && (Ks = null)
                  }), ls), !0
                }]
              })
            }
            let SJ = hJ.join(" ");
            sJ(SJ, !1);
            let RJ = iJ[SJ] || (iJ[SJ] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (FJ = null === (xJ = iJ._any) || void 0 === xJ ? void 0 : xJ.run) || void 0 === FJ ? void 0 : FJ.slice()) || []
            });
            nJ && RJ.run.push(nJ), WJ && (RJ.preventDefault = !0), PJ && (RJ.stopPropagation = !0)
          };
        for (let WJ of JJ) {
          let JJ = WJ.scope ? WJ.scope.split(" ") : ["editor"];
          if (WJ.any)
            for (let ZJ of JJ) {
              let JJ = cJ[ZJ] || (cJ[ZJ] = Object.create(null));
              JJ._any || (JJ._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: eJ
              } = WJ;
              for (let ZJ in JJ) JJ[ZJ].run.push((JJ => eJ(JJ, Ns)))
            }
          let eJ = WJ[ZJ] || WJ.key;
          if (eJ)
            for (let ZJ of JJ) nJ(ZJ, eJ, WJ.run, WJ.preventDefault, WJ.stopPropagation), WJ.shift && nJ(ZJ, "Shift-" + eJ, WJ.shift, WJ.preventDefault, WJ.stopPropagation)
        }
        return cJ
      }(ZJ.reduce(((JJ, ZJ) => JJ.concat(ZJ)), []))), cJ
    }

    function Os(JJ, ZJ, cJ) {
      return ys(us(JJ.state), ZJ, JJ, cJ)
    }
    let Ks = null;
    const ls = 4e3;
    let Ns = null;

    function ys(JJ, ZJ, cJ, sJ) {
      Ns = ZJ;
      let FJ = function(JJ) {
          var ZJ = !(PJ && JJ.metaKey && JJ.shiftKey && !JJ.ctrlKey && !JJ.altKey || xJ && JJ.shiftKey && JJ.key && 1 == JJ.key.length || "Unidentified" == JJ.key) && JJ.key || (JJ.shiftKey ? WJ : nJ)[JJ.keyCode] || JJ.key || "Unidentified";
          return "Esc" == ZJ && (ZJ = "Escape"), "Del" == ZJ && (ZJ = "Delete"), "Left" == ZJ && (ZJ = "ArrowLeft"), "Up" == ZJ && (ZJ = "ArrowUp"), "Right" == ZJ && (ZJ = "ArrowRight"), "Down" == ZJ && (ZJ = "ArrowDown"), ZJ
        }(ZJ),
        iJ = (0, eJ.M)(FJ, 0),
        hJ = (0, eJ.O)(iJ) == FJ.length && " " != FJ,
        SJ = "",
        RJ = !1,
        CJ = !1,
        tJ = !1;
      Ks && Ks.view == cJ && Ks.scope == sJ && (SJ = Ks.prefix + " ", Re.indexOf(ZJ.keyCode) < 0 && (CJ = !0, Ks = null));
      let gJ, pJ, qJ = new Set,
        jJ = JJ => {
          if (JJ) {
            for (let ZJ of JJ.run)
              if (!qJ.has(ZJ) && (qJ.add(ZJ), ZJ(cJ))) return JJ.stopPropagation && (tJ = !0), !0;
            JJ.preventDefault && (JJ.stopPropagation && (tJ = !0), CJ = !0)
          }
          return !1
        },
        IJ = JJ[sJ];
      return IJ && (jJ(IJ[SJ + ks(FJ, ZJ, !hJ)]) ? RJ = !0 : !hJ || !(ZJ.altKey || ZJ.metaKey || ZJ.ctrlKey) || AJ.windows && ZJ.ctrlKey && ZJ.altKey || AJ.mac && ZJ.altKey && !ZJ.ctrlKey && !ZJ.metaKey || !(gJ = nJ[ZJ.keyCode]) || gJ == FJ ? hJ && ZJ.shiftKey && jJ(IJ[SJ + ks(FJ, ZJ, !0)]) && (RJ = !0) : (jJ(IJ[SJ + ks(gJ, ZJ, !0)]) || ZJ.shiftKey && (pJ = WJ[ZJ.keyCode]) != FJ && pJ != gJ && jJ(IJ[SJ + ks(pJ, ZJ, !1)])) && (RJ = !0), !RJ && jJ(IJ._any) && (RJ = !0)), CJ && (RJ = !0), RJ && tJ && ZJ.stopPropagation(), Ns = null, RJ
    }
    class Ds {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        this.className = JJ, this.left = ZJ, this.top = cJ, this.width = eJ, this.height = sJ
      }
      draw() {
        let JJ = document.createElement("div");
        return JJ.className = this.className, this.adjust(JJ), JJ
      }
      update(JJ, ZJ) {
        return ZJ.className == this.className && (this.adjust(JJ), !0)
      }
      adjust(JJ) {
        JJ.style.left = this.left + "px", JJ.style.top = this.top + "px", null != this.width && (JJ.style.width = this.width + "px"), JJ.style.height = this.height + "px"
      }
      eq(JJ) {
        return this.left == JJ.left && this.top == JJ.top && this.width == JJ.width && this.height == JJ.height && this.className == JJ.className
      }
      static forRange(JJ, ZJ, cJ) {
        if (cJ.empty) {
          let eJ = JJ.coordsAtPos(cJ.head, cJ.assoc || 1);
          if (!eJ) return [];
          let sJ = Bs(JJ);
          return [new Ds(ZJ, eJ.left - sJ.left, eJ.top - sJ.top, null, eJ.bottom - eJ.top)]
        }
        return function(JJ, ZJ, cJ) {
          if (cJ.to <= JJ.viewport.from || cJ.from >= JJ.viewport.to) return [];
          let eJ = Math.max(cJ.from, JJ.viewport.from),
            sJ = Math.min(cJ.to, JJ.viewport.to),
            nJ = JJ.textDirection == FZ.LTR,
            WJ = JJ.contentDOM,
            PJ = WJ.getBoundingClientRect(),
            xJ = Bs(JJ),
            FJ = WJ.querySelector(".cm-line"),
            iJ = FJ && window.getComputedStyle(FJ),
            hJ = PJ.left + (iJ ? parseInt(iJ.paddingLeft) + Math.min(0, parseInt(iJ.textIndent)) : 0),
            SJ = PJ.right - (iJ ? parseInt(iJ.paddingRight) : 0),
            RJ = Nc(JJ, eJ, 1),
            CJ = Nc(JJ, sJ, -1),
            tJ = RJ.type == QJ.Text ? RJ : null,
            gJ = CJ.type == QJ.Text ? CJ : null;
          tJ && (JJ.lineWrapping || RJ.widgetLineBreaks) && (tJ = rs(JJ, eJ, 1, tJ));
          gJ && (JJ.lineWrapping || CJ.widgetLineBreaks) && (gJ = rs(JJ, sJ, -1, gJ));
          if (tJ && gJ && tJ.from == gJ.from && tJ.to == gJ.to) return qJ(jJ(cJ.from, cJ.to, tJ));
          {
            let ZJ = tJ ? jJ(cJ.from, null, tJ) : IJ(RJ, !1),
              eJ = gJ ? jJ(null, cJ.to, gJ) : IJ(CJ, !0),
              sJ = [];
            return (tJ || RJ).to < (gJ || CJ).from - (tJ && gJ ? 1 : 0) || RJ.widgetLineBreaks > 1 && ZJ.bottom + JJ.defaultLineHeight / 2 < eJ.top ? sJ.push(pJ(hJ, ZJ.bottom, SJ, eJ.top)) : ZJ.bottom < eJ.top && JJ.elementAtHeight((ZJ.bottom + eJ.top) / 2).type == QJ.Text && (ZJ.bottom = eJ.top = (ZJ.bottom + eJ.top) / 2), qJ(ZJ).concat(sJ).concat(qJ(eJ))
          }

          function pJ(JJ, cJ, eJ, sJ) {
            return new Ds(ZJ, JJ - xJ.left, cJ - xJ.top, Math.max(0, eJ - JJ), sJ - cJ)
          }

          function qJ(JJ) {
            let {
              top: ZJ,
              bottom: cJ,
              horizontal: eJ
            } = JJ, sJ = [];
            for (let nJ = 0; nJ < eJ.length; nJ += 2) sJ.push(pJ(eJ[nJ], ZJ, eJ[nJ + 1], cJ));
            return sJ
          }

          function jJ(ZJ, cJ, eJ) {
            let sJ = 1e9,
              WJ = -1e9,
              PJ = [];

            function xJ(ZJ, cJ, xJ, FJ, iJ) {
              let RJ = JJ.coordsAtPos(ZJ, ZJ == eJ.to ? -2 : 2),
                CJ = JJ.coordsAtPos(xJ, xJ == eJ.from ? 2 : -2);
              RJ && CJ && (sJ = Math.min(RJ.top, CJ.top, sJ), WJ = Math.max(RJ.bottom, CJ.bottom, WJ), iJ == FZ.LTR ? PJ.push(nJ && cJ ? hJ : RJ.left, nJ && FJ ? SJ : CJ.right) : PJ.push(!nJ && FJ ? hJ : CJ.left, !nJ && cJ ? SJ : RJ.right))
            }
            let FJ = null !== ZJ && void 0 !== ZJ ? ZJ : eJ.from,
              iJ = null !== cJ && void 0 !== cJ ? cJ : eJ.to;
            for (let nJ of JJ.AJJ)
              if (nJ.to > FJ && nJ.from < iJ)
                for (let eJ = Math.max(nJ.from, FJ), sJ = Math.min(nJ.to, iJ);;) {
                  let nJ = JJ.state.doc.lineAt(eJ);
                  for (let WJ of JJ.bidiSpans(nJ)) {
                    let JJ = WJ.from + nJ.from,
                      PJ = WJ.to + nJ.from;
                    if (JJ >= sJ) break;
                    PJ > eJ && xJ(Math.max(JJ, eJ), null == ZJ && JJ <= FJ, Math.min(PJ, sJ), null == cJ && PJ >= iJ, WJ.dir)
                  }
                  if (eJ = nJ.to + 1, eJ >= sJ) break
                }
            return 0 == PJ.length && xJ(FJ, null == ZJ, iJ, null == cJ, JJ.textDirection), {
              top: sJ,
              bottom: WJ,
              horizontal: PJ
            }
          }

          function IJ(JJ, ZJ) {
            let cJ = PJ.top + (ZJ ? JJ.top : JJ.bottom);
            return {
              top: cJ,
              bottom: cJ,
              horizontal: []
            }
          }
        }(JJ, ZJ, cJ)
      }
    }

    function Bs(JJ) {
      let ZJ = JJ.scrollDOM.getBoundingClientRect();
      return {
        left: (JJ.textDirection == FZ.LTR ? ZJ.left : ZJ.right - JJ.scrollDOM.clientWidth * JJ.scaleX) - JJ.scrollDOM.scrollLeft * JJ.scaleX,
        top: ZJ.top - JJ.scrollDOM.scrollTop * JJ.scaleY
      }
    }

    function rs(JJ, ZJ, cJ, eJ) {
      let sJ = JJ.coordsAtPos(ZJ, 2 * cJ);
      if (!sJ) return eJ;
      let nJ = JJ.dom.getBoundingClientRect(),
        WJ = (sJ.top + sJ.bottom) / 2,
        PJ = JJ.posAtCoords({
          x: nJ.left + 1,
          y: WJ
        }),
        xJ = JJ.posAtCoords({
          x: nJ.right - 1,
          y: WJ
        });
      return null == PJ || null == xJ ? eJ : {
        from: Math.max(eJ.from, Math.min(PJ, xJ)),
        to: Math.min(eJ.to, Math.max(PJ, xJ))
      }
    }
    class ms {
      constructor(JJ, ZJ) {
        this.view = JJ, this.layer = ZJ, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = JJ.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), ZJ.above && this.dom.classList.add("cm-layer-above"), ZJ.class && this.dom.classList.add(ZJ.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(JJ.state), JJ.requestMeasure(this.measureReq), ZJ.mount && ZJ.mount(this.dom, JJ)
      }
      update(JJ) {
        JJ.startState.facet(fs) != JJ.state.facet(fs) && this.setOrder(JJ.state), (this.layer.update(JJ, this.dom) || JJ.geometryChanged) && (this.scale(), JJ.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(JJ) {
        !1 !== this.layer.updateOnDocViewUpdate && JJ.requestMeasure(this.measureReq)
      }
      setOrder(JJ) {
        let ZJ = 0,
          cJ = JJ.facet(fs);
        for (; ZJ < cJ.length && cJ[ZJ] != this.layer;) ZJ++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - ZJ)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: JJ,
          scaleY: ZJ
        } = this.view;
        JJ == this.scaleX && ZJ == this.scaleY || (this.scaleX = JJ, this.scaleY = ZJ, this.dom.style.transform = `scale(${1/JJ}, ${1/ZJ})`)
      }
      draw(JJ) {
        if (JJ.length != this.drawn.length || JJ.some(((JJ, ZJ) => {
            return cJ = JJ, eJ = this.drawn[ZJ], !(cJ.constructor == eJ.constructor && cJ.eq(eJ));
            var cJ, eJ
          }))) {
          let ZJ = this.dom.firstChild,
            cJ = 0;
          for (let eJ of JJ) eJ.update && ZJ && eJ.constructor && this.drawn[cJ].constructor && eJ.update(ZJ, this.drawn[cJ]) ? (ZJ = ZJ.nextSibling, cJ++) : this.dom.insertBefore(eJ.draw(), ZJ);
          for (; ZJ;) {
            let JJ = ZJ.nextSibling;
            ZJ.remove(), ZJ = JJ
          }
          this.drawn = JJ, AJ.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const fs = eJ.l.define();

    function Xs(JJ) {
      return [XZ.define((ZJ => new ms(ZJ, JJ))), fs.of(JJ)]
    }
    const Us = eJ.l.define({
      combine: JJ => (0, eJ.R)(JJ, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (JJ, ZJ) => Math.min(JJ, ZJ),
        drawRangeCursor: (JJ, ZJ) => JJ || ZJ
      })
    });

    function Ts() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Us.of(JJ), Jn, cn, en, KZ.of(!0)]
    }

    function os(JJ) {
      return JJ.startState.facet(Us) != JJ.state.facet(Us)
    }
    const Jn = Xs({
      above: !0,
      markers(JJ) {
        let {
          state: ZJ
        } = JJ, cJ = ZJ.facet(Us), sJ = [];
        for (let nJ of ZJ.selection.Mg) {
          let WJ = nJ == ZJ.selection.main;
          if (nJ.empty || cJ.drawRangeCursor && !(WJ && AJ.ios && cJ.iosSelectionHandles)) {
            let ZJ = WJ ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              cJ = nJ.empty ? nJ : eJ.i.cursor(nJ.head, nJ.assoc);
            for (let eJ of Ds.forRange(JJ, ZJ, cJ)) sJ.push(eJ)
          }
        }
        return sJ
      },
      update(JJ, ZJ) {
        JJ.transactions.some((JJ => JJ.selection)) && (ZJ.style.animationName = "cm-blink" == ZJ.style.animationName ? "cm-blink2" : "cm-blink");
        let cJ = os(JJ);
        return cJ && Zn(JJ.state, ZJ), JJ.docChanged || JJ.selectionSet || cJ
      },
      mount(JJ, ZJ) {
        Zn(ZJ.state, JJ)
      },
      class: "cm-cursorLayer"
    });

    function Zn(JJ, ZJ) {
      ZJ.style.animationDuration = JJ.facet(Us).cursorBlinkRate + "ms"
    }
    const cn = Xs({
        above: !1,
        markers(JJ) {
          let ZJ = [],
            {
              main: cJ,
              Mg: sJ
            } = JJ.state.selection;
          for (let eJ of sJ)
            if (!eJ.empty)
              for (let cJ of Ds.forRange(JJ, "cm-selectionBackground", eJ)) ZJ.push(cJ);
          if (AJ.ios && !cJ.empty && JJ.state.facet(Us).iosSelectionHandles) {
            for (let sJ of Ds.forRange(JJ, "cm-selectionHandle cm-selectionHandle-start", eJ.i.cursor(cJ.from, 1))) ZJ.push(sJ);
            for (let sJ of Ds.forRange(JJ, "cm-selectionHandle cm-selectionHandle-end", eJ.i.cursor(cJ.to, 1))) ZJ.push(sJ)
          }
          return ZJ
        },
        update: (JJ, ZJ) => JJ.docChanged || JJ.selectionSet || JJ.viewportChanged || os(JJ),
        class: "cm-selectionLayer"
      }),
      en = eJ.q.highest(as.theme({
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
      sn = eJ.C.define({
        map: (JJ, ZJ) => null == JJ ? null : ZJ.mapPos(JJ)
      }),
      nn = eJ.E.define({
        create: () => null,
        update: (JJ, ZJ) => (null != JJ && (JJ = ZJ.changes.mapPos(JJ)), ZJ.effects.reduce(((JJ, ZJ) => ZJ.is(sn) ? ZJ.value : JJ), JJ))
      }),
      Wn = XZ.fromClass(class {
        constructor(JJ) {
          this.view = JJ, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(JJ) {
          var ZJ;
          let cJ = JJ.state.field(nn);
          null == cJ ? null != this.cursor && (null === (ZJ = this.cursor) || void 0 === ZJ || ZJ.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (JJ.startState.field(nn) != cJ || JJ.docChanged || JJ.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: JJ
          } = this, ZJ = JJ.state.field(nn), cJ = null != ZJ && JJ.coordsAtPos(ZJ);
          if (!cJ) return null;
          let eJ = JJ.scrollDOM.getBoundingClientRect();
          return {
            left: cJ.left - eJ.left + JJ.scrollDOM.scrollLeft * JJ.scaleX,
            top: cJ.top - eJ.top + JJ.scrollDOM.scrollTop * JJ.scaleY,
            height: cJ.bottom - cJ.top
          }
        }
        drawCursor(JJ) {
          if (this.cursor) {
            let {
              scaleX: ZJ,
              scaleY: cJ
            } = this.view;
            JJ ? (this.cursor.style.left = JJ.left / ZJ + "px", this.cursor.style.top = JJ.top / cJ + "px", this.cursor.style.height = JJ.height / cJ + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(JJ) {
          this.view.state.field(nn) != JJ && this.view.dispatch({
            effects: sn.of(JJ)
          })
        }
      }, {
        eventObservers: {
          dragover(JJ) {
            this.setDropPos(this.view.posAtCoords({
              x: JJ.clientX,
              y: JJ.clientY
            }))
          },
          dragleave(JJ) {
            JJ.target != this.view.contentDOM && this.view.contentDOM.contains(JJ.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function Pn() {
      return [nn, Wn]
    }

    function xn(JJ, ZJ, cJ, eJ, sJ) {
      ZJ.lastIndex = 0;
      for (let nJ, WJ = JJ.iterRange(cJ, eJ), PJ = cJ; !WJ.next().done; PJ += WJ.value.length)
        if (!WJ.lineBreak)
          for (; nJ = ZJ.exec(WJ.value);) sJ(PJ + nJ.index, nJ)
    }
    class Fn {
      constructor(JJ) {
        const {
          regexp: ZJ,
          decoration: cJ,
          decorate: eJ,
          boundary: sJ,
          maxLength: nJ = 1e3
        } = JJ;
        if (!ZJ.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = ZJ, eJ) this.addMatch = (JJ, ZJ, cJ, sJ) => eJ(sJ, cJ, cJ + JJ[0].length, JJ, ZJ);
        else if ("function" == typeof cJ) this.addMatch = (JJ, ZJ, eJ, sJ) => {
          let nJ = cJ(JJ, ZJ, eJ);
          nJ && sJ(eJ, eJ + JJ[0].length, nJ)
        };
        else {
          if (!cJ) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (JJ, ZJ, eJ, sJ) => sJ(eJ, eJ + JJ[0].length, cJ)
        }
        this.boundary = sJ, this.maxLength = nJ
      }
      createDeco(JJ) {
        let ZJ = new eJ.u,
          cJ = ZJ.add.bind(ZJ);
        for (let {
            from: eJ,
            to: sJ
          }
          of
          function(JJ, ZJ) {
            let cJ = JJ.AJJ;
            if (1 == cJ.length && cJ[0].from == JJ.viewport.from && cJ[0].to == JJ.viewport.to) return cJ;
            let eJ = [];
            for (let {
                from: sJ,
                to: nJ
              }
              of cJ) sJ = Math.max(JJ.state.doc.lineAt(sJ).from, sJ - ZJ), nJ = Math.min(JJ.state.doc.lineAt(nJ).to, nJ + ZJ), eJ.length && eJ[eJ.length - 1].to >= sJ ? eJ[eJ.length - 1].to = nJ : eJ.push({
              from: sJ,
              to: nJ
            });
            return eJ
          }(JJ, this.maxLength)) xn(JJ.state.doc, this.regexp, eJ, sJ, ((ZJ, eJ) => this.addMatch(eJ, JJ, ZJ, cJ)));
        return ZJ.finish()
      }
      updateDeco(JJ, ZJ) {
        let cJ = 1e9,
          eJ = -1;
        return JJ.docChanged && JJ.changes.iterChanges(((ZJ, sJ, nJ, WJ) => {
          WJ >= JJ.view.viewport.from && nJ <= JJ.view.viewport.to && (cJ = Math.min(nJ, cJ), eJ = Math.max(WJ, eJ))
        })), JJ.viewportMoved || eJ - cJ > 1e3 ? this.createDeco(JJ.view) : eJ > -1 ? this.updateRange(JJ.view, ZJ.map(JJ.changes), cJ, eJ) : ZJ
      }
      updateRange(JJ, ZJ, cJ, eJ) {
        for (let sJ of JJ.AJJ) {
          let nJ = Math.max(sJ.from, cJ),
            WJ = Math.min(sJ.to, eJ);
          if (WJ >= nJ) {
            let cJ = JJ.state.doc.lineAt(nJ),
              eJ = cJ.to < WJ ? JJ.state.doc.lineAt(WJ) : cJ,
              PJ = Math.max(sJ.from, cJ.from),
              xJ = Math.min(sJ.to, eJ.to);
            if (this.boundary) {
              for (; nJ > cJ.from; nJ--)
                if (this.boundary.test(cJ.text[nJ - 1 - cJ.from])) {
                  PJ = nJ;
                  break
                } for (; WJ < eJ.to; WJ++)
                if (this.boundary.test(eJ.text[WJ - eJ.from])) {
                  xJ = WJ;
                  break
                }
            }
            let FJ, iJ = [],
              hJ = (JJ, ZJ, cJ) => iJ.push(cJ.range(JJ, ZJ));
            if (cJ == eJ)
              for (this.regexp.lastIndex = PJ - cJ.from;
                (FJ = this.regexp.exec(cJ.text)) && FJ.index < xJ - cJ.from;) this.addMatch(FJ, JJ, FJ.index + cJ.from, hJ);
            else xn(JJ.state.doc, this.regexp, PJ, xJ, ((ZJ, cJ) => this.addMatch(cJ, JJ, ZJ, hJ)));
            ZJ = ZJ.update({
              filterFrom: PJ,
              filterTo: xJ,
              filter: (JJ, ZJ) => JJ < PJ || ZJ > xJ,
              add: iJ
            })
          }
        }
        return ZJ
      }
    }
    const hn = null != /x/.unicode ? "gu" : "g",
      Sn = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", hn),
      Rn = {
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
    let Cn = null;
    const tn = eJ.l.define({
      combine(JJ) {
        let ZJ = (0, eJ.R)(JJ, {
          render: null,
          specialChars: Sn,
          addSpecialChars: null
        });
        return (ZJ.replaceTabs = ! function() {
          var JJ;
          if (null == Cn && "undefined" != typeof document && document.body) {
            let ZJ = document.body.style;
            Cn = null != (null !== (JJ = ZJ.tabSize) && void 0 !== JJ ? JJ : ZJ.MozTabSize)
          }
          return Cn || !1
        }()) && (ZJ.specialChars = new RegExp("\t|" + ZJ.specialChars.source, hn)), ZJ.addSpecialChars && (ZJ.specialChars = new RegExp(ZJ.specialChars.source + "|" + ZJ.addSpecialChars.source, hn)), ZJ
      }
    });

    function gn() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [tn.of(JJ), pn || (pn = XZ.fromClass(class {
        constructor(JJ) {
          this.view = JJ, this.qe = VJ.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(JJ.state.facet(tn)), this.qe = this.decorator.createDeco(JJ)
        }
        makeDecorator(JJ) {
          return new Fn({
            regexp: JJ.specialChars,
            decoration: (ZJ, cJ, sJ) => {
              let {
                doc: nJ
              } = cJ.state, WJ = (0, eJ.M)(ZJ[0], 0);
              if (9 == WJ) {
                let JJ = nJ.lineAt(sJ),
                  ZJ = cJ.state.tabSize,
                  WJ = (0, eJ.V)(JJ.text, ZJ, sJ - JJ.from);
                return VJ.replace({
                  widget: new jn((ZJ - WJ % ZJ) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[WJ] || (this.decorationCache[WJ] = VJ.replace({
                widget: new qn(JJ, WJ)
              }))
            },
            boundary: JJ.replaceTabs ? void 0 : /[^]/
          })
        }
        update(JJ) {
          let ZJ = JJ.state.facet(tn);
          JJ.startState.facet(tn) != ZJ ? (this.decorator = this.makeDecorator(ZJ), this.qe = this.decorator.createDeco(JJ.view)) : this.qe = this.decorator.updateDeco(JJ, this.qe)
        }
      }, {
        qe: JJ => JJ.qe
      }))]
    }
    let pn = null;
    class qn extends zJ {
      constructor(JJ, ZJ) {
        super(), this.options = JJ, this.code = ZJ
      }
      eq(JJ) {
        return JJ.code == this.code
      }
      toDOM(JJ) {
        let ZJ = function(JJ) {
            return JJ >= 32 ? "\u2022" : 10 == JJ ? "\u2424" : String.fromCharCode(9216 + JJ)
          }(this.code),
          cJ = JJ.state.phrase("Control character") + " " + (Rn[this.code] || "0x" + this.code.toString(16)),
          eJ = this.options.render && this.options.render(this.code, cJ, ZJ);
        if (eJ) return eJ;
        let sJ = document.createElement("span");
        return sJ.textContent = ZJ, sJ.title = cJ, sJ.setAttribute("aria-label", cJ), sJ.className = "cm-specialChar", sJ
      }
      ignoreEvent() {
        return !1
      }
    }
    class jn extends zJ {
      constructor(JJ) {
        super(), this.width = JJ
      }
      eq(JJ) {
        return JJ.width == this.width
      }
      toDOM() {
        let JJ = document.createElement("span");
        return JJ.textContent = "\t", JJ.className = "cm-tab", JJ.style.width = this.width + "px", JJ
      }
      ignoreEvent() {
        return !1
      }
    }

    function In() {
      return Ln
    }
    const wn = VJ.line({
        class: "cm-activeLine"
      }),
      Ln = XZ.fromClass(class {
        constructor(JJ) {
          this.qe = this.getDeco(JJ)
        }
        update(JJ) {
          (JJ.docChanged || JJ.selectionSet) && (this.qe = this.getDeco(JJ.view))
        }
        getDeco(JJ) {
          let ZJ = -1,
            cJ = [];
          for (let eJ of JJ.state.selection.Mg) {
            let sJ = JJ.lineBlockAt(eJ.head);
            sJ.from > ZJ && (cJ.push(wn.range(sJ.from)), ZJ = sJ.from)
          }
          return VJ.set(cJ)
        }
      }, {
        qe: JJ => JJ.qe
      });
    class An extends zJ {
      constructor(JJ) {
        super(), this.content = JJ
      }
      toDOM(JJ) {
        let ZJ = document.createElement("span");
        return ZJ.className = "cm-placeholder", ZJ.style.pointerEvents = "none", ZJ.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(JJ) : this.content.cloneNode(!0)), ZJ.setAttribute("aria-hidden", "true"), ZJ
      }
      coordsAt(JJ) {
        let ZJ = JJ.firstChild ? NJ(JJ.firstChild) : [];
        if (!ZJ.length) return null;
        let cJ = window.getComputedStyle(JJ.parentNode),
          eJ = fJ(ZJ[0], "rtl" != cJ.direction),
          sJ = parseInt(cJ.lineHeight);
        return eJ.bottom - eJ.top > 1.5 * sJ ? {
          left: eJ.left,
          right: eJ.right,
          top: eJ.top,
          bottom: eJ.top + sJ
        } : eJ
      }
      ignoreEvent() {
        return !1
      }
    }

    function bn(JJ) {
      let ZJ = XZ.fromClass(class {
        constructor(ZJ) {
          this.view = ZJ, this.placeholder = JJ ? VJ.set([VJ.widget({
            widget: new An(JJ),
            side: 1
          }).range(0)]) : VJ.none
        }
        get qe() {
          return this.view.state.doc.length ? VJ.none : this.placeholder
        }
      }, {
        qe: JJ => JJ.qe
      });
      return "string" == typeof JJ ? [ZJ, as.contentAttributes.of({
        "aria-placeholder": JJ
      })] : ZJ
    }
    const En = 2e3;

    function Hn(JJ, ZJ) {
      let cJ = JJ.posAtCoords({
          x: ZJ.clientX,
          y: ZJ.clientY
        }, !1),
        sJ = JJ.state.doc.lineAt(cJ),
        nJ = cJ - sJ.from,
        WJ = nJ > En ? -1 : nJ == sJ.length ? function(JJ, ZJ) {
          let cJ = JJ.coordsAtPos(JJ.viewport.from);
          return cJ ? Math.round(Math.abs((cJ.left - ZJ) / JJ.defaultCharacterWidth)) : -1
        }(JJ, ZJ.clientX) : (0, eJ.V)(sJ.text, JJ.state.tabSize, cJ - sJ.from);
      return {
        line: sJ.number,
        col: WJ,
        off: nJ
      }
    }

    function an(JJ, ZJ) {
      let cJ = Hn(JJ, ZJ),
        sJ = JJ.state.selection;
      return cJ ? {
        update(JJ) {
          if (JJ.docChanged) {
            let ZJ = JJ.changes.mapPos(JJ.startState.doc.line(cJ.line).from),
              eJ = JJ.state.doc.lineAt(ZJ);
            cJ = {
              line: eJ.number,
              col: cJ.col,
              off: Math.min(cJ.off, eJ.length)
            }, sJ = sJ.map(JJ.changes)
          }
        },
        get(ZJ, nJ, WJ) {
          let PJ = Hn(JJ, ZJ);
          if (!PJ) return sJ;
          let xJ = function(JJ, ZJ, cJ) {
            let sJ = Math.min(ZJ.line, cJ.line),
              nJ = Math.max(ZJ.line, cJ.line),
              WJ = [];
            if (ZJ.off > En || cJ.off > En || ZJ.col < 0 || cJ.col < 0) {
              let PJ = Math.min(ZJ.off, cJ.off),
                xJ = Math.max(ZJ.off, cJ.off);
              for (let ZJ = sJ; ZJ <= nJ; ZJ++) {
                let cJ = JJ.doc.line(ZJ);
                cJ.length <= xJ && WJ.push(eJ.i.range(cJ.from + PJ, cJ.to + xJ))
              }
            } else {
              let PJ = Math.min(ZJ.col, cJ.col),
                xJ = Math.max(ZJ.col, cJ.col);
              for (let ZJ = sJ; ZJ <= nJ; ZJ++) {
                let cJ = JJ.doc.line(ZJ),
                  sJ = (0, eJ.ab)(cJ.text, PJ, JJ.tabSize, !0);
                if (sJ < 0) WJ.push(eJ.i.cursor(cJ.to));
                else {
                  let ZJ = (0, eJ.ab)(cJ.text, xJ, JJ.tabSize);
                  WJ.push(eJ.i.range(cJ.from + sJ, cJ.from + ZJ))
                }
              }
            }
            return WJ
          }(JJ.state, cJ, PJ);
          return xJ.length ? WJ ? eJ.i.create(xJ.concat(sJ.Mg)) : eJ.i.create(xJ) : sJ
        }
      } : null
    }

    function vn(JJ) {
      let ZJ = (null === JJ || void 0 === JJ ? void 0 : JJ.eventFilter) || (JJ => JJ.altKey && 0 == JJ.button);
      return as.mouseSelectionStyle.of(((JJ, cJ) => ZJ(cJ) ? an(JJ, cJ) : null))
    }
    const zn = {
        Alt: [18, JJ => !!JJ.altKey],
        Control: [17, JJ => !!JJ.ctrlKey],
        Shift: [16, JJ => !!JJ.shiftKey],
        Meta: [91, JJ => !!JJ.metaKey]
      },
      Qn = {
        style: "cursor: crosshair"
      };

    function Vn() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [ZJ, cJ] = zn[JJ.key || "Alt"],
        eJ = XZ.fromClass(class {
          constructor(JJ) {
            this.view = JJ, this.isDown = !1
          }
          set(JJ) {
            this.isDown != JJ && (this.isDown = JJ, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(JJ) {
              this.set(JJ.keyCode == ZJ || cJ(JJ))
            },
            keyup(JJ) {
              JJ.keyCode != ZJ && cJ(JJ) || this.set(!1)
            },
            mousemove(JJ) {
              this.set(cJ(JJ))
            }
          }
        });
      return [eJ, as.contentAttributes.of((JJ => {
        var ZJ;
        return (null === (ZJ = JJ.plugin(eJ)) || void 0 === ZJ ? void 0 : ZJ.isDown) ? Qn : null
      }))]
    }
    const Gn = "-10000px";
    class kn {
      constructor(JJ, ZJ, cJ, eJ) {
        this.facet = ZJ, this.createTooltipView = cJ, this.removeTooltipView = eJ, this.input = JJ.state.facet(ZJ), this.tooltips = this.input.filter((JJ => JJ));
        let sJ = null;
        this.tooltipViews = this.tooltips.map((JJ => sJ = cJ(JJ, sJ)))
      }
      update(JJ, ZJ) {
        var cJ;
        let eJ = JJ.state.facet(this.facet),
          sJ = eJ.filter((JJ => JJ));
        if (eJ === this.input) {
          for (let ZJ of this.tooltipViews) ZJ.update && ZJ.update(JJ);
          return !1
        }
        let nJ = [],
          WJ = ZJ ? [] : null;
        for (let PJ = 0; PJ < sJ.length; PJ++) {
          let cJ = sJ[PJ],
            eJ = -1;
          if (cJ) {
            for (let JJ = 0; JJ < this.tooltips.length; JJ++) {
              let ZJ = this.tooltips[JJ];
              ZJ && ZJ.create == cJ.create && (eJ = JJ)
            }
            if (eJ < 0) nJ[PJ] = this.createTooltipView(cJ, PJ ? nJ[PJ - 1] : null), WJ && (WJ[PJ] = !!cJ.above);
            else {
              let cJ = nJ[PJ] = this.tooltipViews[eJ];
              WJ && (WJ[PJ] = ZJ[eJ]), cJ.update && cJ.update(JJ)
            }
          }
        }
        for (let PJ of this.tooltipViews) nJ.indexOf(PJ) < 0 && (this.removeTooltipView(PJ), null === (cJ = PJ.destroy) || void 0 === cJ || cJ.call(PJ));
        return ZJ && (WJ.forEach(((JJ, cJ) => ZJ[cJ] = JJ)), ZJ.length = WJ.length), this.input = eJ, this.tooltips = sJ, this.tooltipViews = nJ, !0
      }
    }

    function dn(JJ) {
      let ZJ = JJ.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: ZJ.clientHeight,
        right: ZJ.clientWidth
      }
    }
    const Mn = eJ.l.define({
        combine: JJ => {
          var ZJ, cJ, eJ;
          return {
            position: AJ.ios ? "absolute" : (null === (ZJ = JJ.find((JJ => JJ.position))) || void 0 === ZJ ? void 0 : ZJ.position) || "fixed",
            parent: (null === (cJ = JJ.find((JJ => JJ.parent))) || void 0 === cJ ? void 0 : cJ.parent) || null,
            tooltipSpace: (null === (eJ = JJ.find((JJ => JJ.tooltipSpace))) || void 0 === eJ ? void 0 : eJ.tooltipSpace) || dn
          }
        }
      }),
      Yn = new WeakMap,
      un = XZ.fromClass(class {
        constructor(JJ) {
          this.view = JJ, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let ZJ = JJ.state.facet(Mn);
          this.position = ZJ.position, this.parent = ZJ.parent, this.classes = JJ.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new kn(JJ, yn, ((JJ, ZJ) => this.createTooltip(JJ, ZJ)), (JJ => {
            this.resizeObserver && this.resizeObserver.unobserve(JJ.dom), JJ.dom.remove()
          })), this.above = this.manager.tooltips.map((JJ => !!JJ.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((JJ => {
            Date.now() > this.lastTransaction - 50 && JJ.length > 0 && JJ[JJ.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), JJ.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let JJ of this.manager.tooltipViews) this.intersectionObserver.observe(JJ.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(JJ) {
          JJ.transactions.length && (this.lastTransaction = Date.now());
          let ZJ = this.manager.update(JJ, this.above);
          ZJ && this.observeIntersection();
          let cJ = ZJ || JJ.geometryChanged,
            eJ = JJ.state.facet(Mn);
          if (eJ.position != this.position && !this.madeAbsolute) {
            this.position = eJ.position;
            for (let JJ of this.manager.tooltipViews) JJ.dom.style.position = this.position;
            cJ = !0
          }
          if (eJ.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = eJ.parent, this.createContainer();
            for (let JJ of this.manager.tooltipViews) this.container.appendChild(JJ.dom);
            cJ = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          cJ && this.maybeMeasure()
        }
        createTooltip(JJ, ZJ) {
          let cJ = JJ.create(this.view),
            eJ = ZJ ? ZJ.dom : null;
          if (cJ.dom.classList.add("cm-tooltip"), JJ.arrow && !cJ.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let JJ = document.createElement("div");
            JJ.className = "cm-tooltip-arrow", cJ.dom.appendChild(JJ)
          }
          return cJ.dom.style.position = this.position, cJ.dom.style.top = Gn, cJ.dom.style.left = "0px", this.container.insertBefore(cJ.dom, eJ), cJ.mount && cJ.mount(this.view), this.resizeObserver && this.resizeObserver.observe(cJ.dom), cJ
        }
        destroy() {
          var JJ, ZJ, cJ;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let eJ of this.manager.tooltipViews) eJ.dom.remove(), null === (JJ = eJ.destroy) || void 0 === JJ || JJ.call(eJ);
          this.parent && this.container.remove(), null === (ZJ = this.resizeObserver) || void 0 === ZJ || ZJ.disconnect(), null === (cJ = this.intersectionObserver) || void 0 === cJ || cJ.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let JJ = 1,
            ZJ = 1,
            cJ = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: JJ
            } = this.manager.tooltipViews[0];
            if (AJ.safari) {
              let ZJ = JJ.getBoundingClientRect();
              cJ = Math.abs(ZJ.top + 1e4) > 1 || Math.abs(ZJ.left) > 1
            } else cJ = !!JJ.offsetParent && JJ.offsetParent != this.container.ownerDocument.body
          }
          if (cJ || "absolute" == this.position)
            if (this.parent) {
              let cJ = this.parent.getBoundingClientRect();
              cJ.width && cJ.height && (JJ = cJ.width / this.parent.offsetWidth, ZJ = cJ.height / this.parent.offsetHeight)
            } else({
              scaleX: JJ,
              scaleY: ZJ
            } = this.view.viewState);
          let eJ = this.view.scrollDOM.getBoundingClientRect(),
            sJ = Pc(this.view);
          return {
            visible: {
              left: eJ.left + sJ.left,
              top: eJ.top + sJ.top,
              right: eJ.right - sJ.right,
              bottom: eJ.bottom - sJ.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((JJ, ZJ) => {
              let cJ = this.manager.tooltipViews[ZJ];
              return cJ.getCoords ? cJ.getCoords(JJ.pos) : this.view.coordsAtPos(JJ.pos)
            })),
            size: this.manager.tooltipViews.map((JJ => {
              let {
                dom: ZJ
              } = JJ;
              return ZJ.getBoundingClientRect()
            })),
            space: this.view.state.facet(Mn).tooltipSpace(this.view),
            scaleX: JJ,
            scaleY: ZJ,
            makeAbsolute: cJ
          }
        }
        writeMeasure(JJ) {
          var ZJ;
          if (JJ.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let JJ of this.manager.tooltipViews) JJ.dom.style.position = "absolute"
          }
          let {
            visible: cJ,
            space: eJ,
            scaleX: sJ,
            scaleY: nJ
          } = JJ, WJ = [];
          for (let PJ = 0; PJ < this.manager.tooltips.length; PJ++) {
            let xJ = this.manager.tooltips[PJ],
              FJ = this.manager.tooltipViews[PJ],
              {
                dom: iJ
              } = FJ,
              hJ = JJ.pos[PJ],
              SJ = JJ.size[PJ];
            if (!hJ || !1 !== xJ.clip && (hJ.bottom <= Math.max(cJ.top, eJ.top) || hJ.top >= Math.min(cJ.bottom, eJ.bottom) || hJ.right < Math.max(cJ.left, eJ.left) - .1 || hJ.left > Math.min(cJ.right, eJ.right) + .1)) {
              iJ.style.top = Gn;
              continue
            }
            let RJ = xJ.arrow ? FJ.dom.querySelector(".cm-tooltip-arrow") : null,
              CJ = RJ ? 7 : 0,
              tJ = SJ.right - SJ.left,
              gJ = null !== (ZJ = Yn.get(FJ)) && void 0 !== ZJ ? ZJ : SJ.bottom - SJ.top,
              pJ = FJ.offset || Nn,
              qJ = this.view.textDirection == FZ.LTR,
              jJ = SJ.width > eJ.right - eJ.left ? qJ ? eJ.left : eJ.right - SJ.width : qJ ? Math.max(eJ.left, Math.min(hJ.left - (RJ ? 14 : 0) + pJ.x, eJ.right - tJ)) : Math.min(Math.max(eJ.left, hJ.left - tJ + (RJ ? 14 : 0) - pJ.x), eJ.right - tJ),
              IJ = this.above[PJ];
            !xJ.strictSide && (IJ ? hJ.top - gJ - CJ - pJ.y < eJ.top : hJ.bottom + gJ + CJ + pJ.y > eJ.bottom) && IJ == eJ.bottom - hJ.bottom > hJ.top - eJ.top && (IJ = this.above[PJ] = !IJ);
            let wJ = (IJ ? hJ.top - eJ.top : eJ.bottom - hJ.bottom) - CJ;
            if (wJ < gJ && !1 !== FJ.resize) {
              if (wJ < this.view.defaultLineHeight) {
                iJ.style.top = Gn;
                continue
              }
              Yn.set(FJ, gJ), iJ.style.height = (gJ = wJ) / nJ + "px"
            } else iJ.style.height && (iJ.style.height = "");
            let LJ = IJ ? hJ.top - gJ - CJ - pJ.y : hJ.bottom + CJ + pJ.y,
              AJ = jJ + tJ;
            if (!0 !== FJ.overlap)
              for (let JJ of WJ) JJ.left < AJ && JJ.right > jJ && JJ.top < LJ + gJ && JJ.bottom > LJ && (LJ = IJ ? JJ.top - gJ - 2 - CJ : JJ.bottom + CJ + 2);
            if ("absolute" == this.position ? (iJ.style.top = (LJ - JJ.parent.top) / nJ + "px", On(iJ, (jJ - JJ.parent.left) / sJ)) : (iJ.style.top = LJ / nJ + "px", On(iJ, jJ / sJ)), RJ) {
              let JJ = hJ.left + (qJ ? pJ.x : -pJ.x) - (jJ + 14 - 7);
              RJ.style.left = JJ / sJ + "px"
            }!0 !== FJ.overlap && WJ.push({
              left: jJ,
              top: LJ,
              right: AJ,
              bottom: LJ + gJ
            }), iJ.classList.toggle("cm-tooltip-above", IJ), iJ.classList.toggle("cm-tooltip-below", !IJ), FJ.positioned && FJ.positioned(JJ.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let JJ of this.manager.tooltipViews) JJ.dom.style.top = Gn
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function On(JJ, ZJ) {
      let cJ = parseInt(JJ.style.left, 10);
      (isNaN(cJ) || Math.abs(ZJ - cJ) > 1) && (JJ.style.left = ZJ + "px")
    }
    const Kn = as.baseTheme({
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
      Nn = {
        x: 0,
        y: 0
      },
      yn = eJ.l.define({
        enables: [un, Kn]
      }),
      Dn = eJ.l.define({
        combine: JJ => JJ.reduce(((JJ, ZJ) => JJ.concat(ZJ)), [])
      });
    class Bn {
      static create(JJ) {
        return new Bn(JJ)
      }
      constructor(JJ) {
        this.view = JJ, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new kn(JJ, Dn, ((JJ, ZJ) => this.createHostedView(JJ, ZJ)), (JJ => JJ.dom.remove()))
      }
      createHostedView(JJ, ZJ) {
        let cJ = JJ.create(this.view);
        return cJ.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(cJ.dom, ZJ ? ZJ.dom.nextSibling : this.dom.firstChild), this.mounted && cJ.mount && cJ.mount(this.view), cJ
      }
      mount(JJ) {
        for (let ZJ of this.manager.tooltipViews) ZJ.mount && ZJ.mount(JJ);
        this.mounted = !0
      }
      positioned(JJ) {
        for (let ZJ of this.manager.tooltipViews) ZJ.positioned && ZJ.positioned(JJ)
      }
      update(JJ) {
        this.manager.update(JJ)
      }
      destroy() {
        var JJ;
        for (let ZJ of this.manager.tooltipViews) null === (JJ = ZJ.destroy) || void 0 === JJ || JJ.call(ZJ)
      }
      passProp(JJ) {
        let ZJ;
        for (let cJ of this.manager.tooltipViews) {
          let eJ = cJ[JJ];
          if (void 0 !== eJ)
            if (void 0 === ZJ) ZJ = eJ;
            else if (ZJ !== eJ) return
        }
        return ZJ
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
    const rn = yn.compute([Dn], (JJ => {
      let ZJ = JJ.facet(Dn);
      return 0 === ZJ.length ? null : {
        pos: Math.min(...ZJ.map((JJ => JJ.pos))),
        end: Math.max(...ZJ.map((JJ => {
          var ZJ;
          return null !== (ZJ = JJ.end) && void 0 !== ZJ ? ZJ : JJ.pos
        }))),
        create: Bn.create,
        above: ZJ[0].above,
        arrow: ZJ.some((JJ => JJ.arrow))
      }
    }));
    class mn {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        this.view = JJ, this.source = ZJ, this.field = cJ, this.setHover = eJ, this.hoverTime = sJ, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: JJ.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), JJ.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), JJ.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let JJ = Date.now() - this.lastMove.time;
        JJ < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - JJ) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: JJ,
          lastMove: ZJ
        } = this, cJ = JJ.docView.tile.nearest(ZJ.target);
        if (!cJ) return;
        let eJ, sJ = 1;
        if (cJ.isWidget()) eJ = cJ.posAtStart;
        else {
          if (eJ = JJ.posAtCoords(ZJ), null == eJ) return;
          let cJ = JJ.coordsAtPos(eJ);
          if (!cJ || ZJ.y < cJ.top || ZJ.y > cJ.bottom || ZJ.x < cJ.left - JJ.defaultCharacterWidth || ZJ.x > cJ.right + JJ.defaultCharacterWidth) return;
          let nJ = JJ.bidiSpans(JJ.state.doc.lineAt(eJ)).find((JJ => JJ.from <= eJ && JJ.to >= eJ)),
            WJ = nJ && nJ.dir == FZ.RTL ? -1 : 1;
          sJ = ZJ.x < cJ.left ? -WJ : WJ
        }
        let nJ = this.source(JJ, eJ, sJ);
        if (null === nJ || void 0 === nJ ? void 0 : nJ.then) {
          let ZJ = this.pending = {
            pos: eJ
          };
          nJ.then((cJ => {
            this.pending == ZJ && (this.pending = null, !cJ || Array.isArray(cJ) && !cJ.length || JJ.dispatch({
              effects: this.setHover.of(Array.isArray(cJ) ? cJ : [cJ])
            }))
          }), (ZJ => BZ(JJ.state, ZJ, "hover tooltip")))
        } else !nJ || Array.isArray(nJ) && !nJ.length || JJ.dispatch({
          effects: this.setHover.of(Array.isArray(nJ) ? nJ : [nJ])
        })
      }
      get tooltip() {
        let JJ = this.view.plugin(un),
          ZJ = JJ ? JJ.manager.tooltips.findIndex((JJ => JJ.create == Bn.create)) : -1;
        return ZJ > -1 ? JJ.manager.tooltipViews[ZJ] : null
      }
      mousemove(JJ) {
        var ZJ, cJ;
        this.lastMove = {
          x: JJ.clientX,
          y: JJ.clientY,
          target: JJ.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: eJ,
          tooltip: sJ
        } = this;
        if (eJ.length && sJ && ! function(JJ, ZJ) {
            let cJ, {
              left: eJ,
              right: sJ,
              top: nJ,
              bottom: WJ
            } = JJ.getBoundingClientRect();
            if (cJ = JJ.querySelector(".cm-tooltip-arrow")) {
              let JJ = cJ.getBoundingClientRect();
              nJ = Math.min(JJ.top, nJ), WJ = Math.max(JJ.bottom, WJ)
            }
            return ZJ.clientX >= eJ - fn && ZJ.clientX <= sJ + fn && ZJ.clientY >= nJ - fn && ZJ.clientY <= WJ + fn
          }(sJ.dom, JJ) || this.pending) {
          let {
            pos: sJ
          } = eJ[0] || this.pending, nJ = null !== (cJ = null === (ZJ = eJ[0]) || void 0 === ZJ ? void 0 : ZJ.end) && void 0 !== cJ ? cJ : sJ;
          (sJ == nJ ? this.view.posAtCoords(this.lastMove) == sJ : function(JJ, ZJ, cJ, eJ, sJ) {
            let nJ = JJ.scrollDOM.getBoundingClientRect(),
              WJ = JJ.documentTop + JJ.documentPadding.top + JJ.contentHeight;
            if (nJ.left > eJ || nJ.right < eJ || nJ.top > sJ || Math.min(nJ.bottom, WJ) < sJ) return !1;
            let PJ = JJ.posAtCoords({
              x: eJ,
              y: sJ
            }, !1);
            return PJ >= ZJ && PJ <= cJ
          }(this.view, sJ, nJ, JJ.clientX, JJ.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(JJ) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: ZJ
        } = this;
        if (ZJ.length) {
          let {
            tooltip: ZJ
          } = this;
          ZJ && ZJ.dom.contains(JJ.relatedTarget) ? this.watchTooltipLeave(ZJ.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(JJ) {
        let ZJ = cJ => {
          JJ.removeEventListener("mouseleave", ZJ), this.active.length && !this.view.dom.contains(cJ.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        JJ.addEventListener("mouseleave", ZJ)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const fn = 4;

    function Xn(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        cJ = eJ.C.define(),
        sJ = eJ.E.define({
          create: () => [],
          update(JJ, sJ) {
            if (JJ.length && (ZJ.hideOnChange && (sJ.docChanged || sJ.selection) ? JJ = [] : ZJ.hideOn && (JJ = JJ.filter((JJ => !ZJ.hideOn(sJ, JJ)))), sJ.docChanged)) {
              let ZJ = [];
              for (let cJ of JJ) {
                let JJ = sJ.changes.mapPos(cJ.pos, -1, eJ.p.TrackDel);
                if (null != JJ) {
                  let eJ = Object.assign(Object.create(null), cJ);
                  eJ.pos = JJ, null != eJ.end && (eJ.end = sJ.changes.mapPos(eJ.end)), ZJ.push(eJ)
                }
              }
              JJ = ZJ
            }
            for (let ZJ of sJ.effects) ZJ.is(cJ) && (JJ = ZJ.value), ZJ.is(Tn) && (JJ = []);
            return JJ
          },
          provide: JJ => Dn.from(JJ)
        });
      return {
        active: sJ,
        extension: [sJ, XZ.define((eJ => new mn(eJ, JJ, sJ, cJ, ZJ.hoverTime || 300))), rn]
      }
    }

    function Un(JJ, ZJ) {
      let cJ = JJ.plugin(un);
      if (!cJ) return null;
      let eJ = cJ.manager.tooltips.indexOf(ZJ);
      return eJ < 0 ? null : cJ.manager.tooltipViews[eJ]
    }
    const Tn = eJ.C.define();
    const JW = eJ.l.define({
      combine(JJ) {
        let ZJ, cJ;
        for (let eJ of JJ) ZJ = ZJ || eJ.topContainer, cJ = cJ || eJ.bottomContainer;
        return {
          topContainer: ZJ,
          bottomContainer: cJ
        }
      }
    });

    function ZW(JJ, ZJ) {
      let cJ = JJ.plugin(cW),
        eJ = cJ ? cJ.specs.indexOf(ZJ) : -1;
      return eJ > -1 ? cJ.panels[eJ] : null
    }
    const cW = XZ.fromClass(class {
      constructor(JJ) {
        this.input = JJ.state.facet(nW), this.specs = this.input.filter((JJ => JJ)), this.panels = this.specs.map((ZJ => ZJ(JJ)));
        let ZJ = JJ.state.facet(JW);
        this.top = new eW(JJ, !0, ZJ.topContainer), this.bottom = new eW(JJ, !1, ZJ.bottomContainer), this.top.sync(this.panels.filter((JJ => JJ.top))), this.bottom.sync(this.panels.filter((JJ => !JJ.top)));
        for (let cJ of this.panels) cJ.dom.classList.add("cm-panel"), cJ.mount && cJ.mount()
      }
      update(JJ) {
        let ZJ = JJ.state.facet(JW);
        this.top.container != ZJ.topContainer && (this.top.sync([]), this.top = new eW(JJ.view, !0, ZJ.topContainer)), this.bottom.container != ZJ.bottomContainer && (this.bottom.sync([]), this.bottom = new eW(JJ.view, !1, ZJ.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let cJ = JJ.state.facet(nW);
        if (cJ != this.input) {
          let ZJ = cJ.filter((JJ => JJ)),
            eJ = [],
            sJ = [],
            nJ = [],
            WJ = [];
          for (let cJ of ZJ) {
            let ZJ, PJ = this.specs.indexOf(cJ);
            PJ < 0 ? (ZJ = cJ(JJ.view), WJ.push(ZJ)) : (ZJ = this.panels[PJ], ZJ.update && ZJ.update(JJ)), eJ.push(ZJ), (ZJ.top ? sJ : nJ).push(ZJ)
          }
          this.specs = ZJ, this.panels = eJ, this.top.sync(sJ), this.bottom.sync(nJ);
          for (let JJ of WJ) JJ.dom.classList.add("cm-panel"), JJ.mount && JJ.mount()
        } else
          for (let eJ of this.panels) eJ.update && eJ.update(JJ)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: JJ => as.scrollMargins.of((ZJ => {
        let cJ = ZJ.plugin(JJ);
        return cJ && {
          top: cJ.top.scrollMargin(),
          bottom: cJ.bottom.scrollMargin()
        }
      }))
    });
    class eW {
      constructor(JJ, ZJ, cJ) {
        this.view = JJ, this.top = ZJ, this.container = cJ, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(JJ) {
        for (let ZJ of this.panels) ZJ.destroy && JJ.indexOf(ZJ) < 0 && ZJ.destroy();
        this.panels = JJ, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let JJ = this.container || this.view.dom;
          JJ.insertBefore(this.dom, this.top ? JJ.firstChild : null)
        }
        let JJ = this.dom.firstChild;
        for (let ZJ of this.panels)
          if (ZJ.dom.parentNode == this.dom) {
            for (; JJ != ZJ.dom;) JJ = sW(JJ);
            JJ = JJ.nextSibling
          } else this.dom.insertBefore(ZJ.dom, JJ);
        for (; JJ;) JJ = sW(JJ)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let JJ of this.classes.split(" ")) JJ && this.container.classList.remove(JJ);
          for (let JJ of (this.classes = this.view.themeClasses).split(" ")) JJ && this.container.classList.add(JJ)
        }
      }
    }

    function sW(JJ) {
      let ZJ = JJ.nextSibling;
      return JJ.remove(), ZJ
    }
    const nW = eJ.l.define({
      enables: cW
    });

    function WW(JJ, ZJ) {
      let cJ, sJ = new Promise((JJ => cJ = JJ)),
        nJ = JJ => function(JJ, ZJ, cJ) {
          let eJ = ZJ.content ? ZJ.content(JJ, (() => WJ(null))) : null;
          if (!eJ) {
            if (eJ = (0, hJ.b)("form"), ZJ.input) {
              let JJ = (0, hJ.b)("input", ZJ.input);
              /^(text|password|number|email|tel|url)$/.test(JJ.type) && JJ.classList.add("cm-textfield"), JJ.name || (JJ.name = "input"), eJ.appendChild((0, hJ.b)("label", (ZJ.label || "") + ": ", JJ))
            } else eJ.appendChild(document.createTextNode(ZJ.label || ""));
            eJ.appendChild(document.createTextNode(" ")), eJ.appendChild((0, hJ.b)("button", {
              class: "cm-button",
              type: "submit"
            }, ZJ.submitLabel || "OK"))
          }
          let sJ = "FORM" == eJ.nodeName ? [eJ] : eJ.querySelectorAll("form");
          for (let PJ = 0; PJ < sJ.length; PJ++) {
            let JJ = sJ[PJ];
            JJ.addEventListener("keydown", (ZJ => {
              27 == ZJ.keyCode ? (ZJ.preventDefault(), WJ(null)) : 13 == ZJ.keyCode && (ZJ.preventDefault(), WJ(JJ))
            })), JJ.addEventListener("submit", (ZJ => {
              ZJ.preventDefault(), WJ(JJ)
            }))
          }
          let nJ = (0, hJ.b)("div", eJ, (0, hJ.b)("button", {
            onclick: () => WJ(null),
            "aria-label": JJ.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          ZJ.class && (nJ.className = ZJ.class);

          function WJ(ZJ) {
            nJ.contains(nJ.ownerDocument.activeElement) && JJ.focus(), cJ(ZJ)
          }
          return nJ.classList.add("cm-dialog"), {
            dom: nJ,
            top: ZJ.top,
            mount: () => {
              if (ZJ.focus) {
                let JJ;
                JJ = "string" == typeof ZJ.focus ? eJ.querySelector(ZJ.focus) : eJ.querySelector("input") || eJ.querySelector("button"), JJ && "select" in JJ ? JJ.select() : JJ && "focus" in JJ && JJ.focus()
              }
            }
          }
        }(JJ, ZJ, cJ);
      JJ.state.field(PW, !1) ? JJ.dispatch({
        effects: xW.of(nJ)
      }) : JJ.dispatch({
        effects: eJ.C.appendConfig.of(PW.init((() => [nJ])))
      });
      let WJ = FW.of(nJ);
      return {
        close: WJ,
        result: sJ.then((ZJ => ((JJ.win.queueMicrotask || (ZJ => JJ.win.setTimeout(ZJ, 10)))((() => {
          JJ.state.field(PW).indexOf(nJ) > -1 && JJ.dispatch({
            effects: WJ
          })
        })), ZJ)))
      }
    }
    const PW = eJ.E.define({
        create: () => [],
        update(JJ, ZJ) {
          for (let cJ of ZJ.effects) cJ.is(xW) ? JJ = [cJ.value].concat(JJ) : cJ.is(FW) && (JJ = JJ.filter((JJ => JJ != cJ.value)));
          return JJ
        },
        provide: JJ => nW.computeN([JJ], (ZJ => ZJ.field(JJ)))
      }),
      xW = eJ.C.define(),
      FW = eJ.C.define();
    class iW extends eJ.y {
      compare(JJ) {
        return this == JJ || this.constructor == JJ.constructor && this.eq(JJ)
      }
      eq(JJ) {
        return !1
      }
      destroy(JJ) {}
    }
    iW.prototype.elementClass = "", iW.prototype.toDOM = void 0, iW.prototype.mapMode = eJ.p.TrackBefore, iW.prototype.startSide = iW.prototype.endSide = -1, iW.prototype.point = !0;
    const hW = eJ.l.define(),
      SW = eJ.l.define(),
      RW = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => eJ.x.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      CW = eJ.l.define();

    function tW(JJ) {
      return [pW(), CW.of({
        ...RW,
        ...JJ
      })]
    }
    const gW = eJ.l.define({
      combine: JJ => JJ.some((JJ => JJ))
    });

    function pW(JJ) {
      let ZJ = [qW];
      return JJ && !1 === JJ.fixed && ZJ.push(gW.of(!0)), ZJ
    }
    const qW = XZ.fromClass(class {
      constructor(JJ) {
        this.view = JJ, this.domAfter = null, this.prevViewport = JJ.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = JJ.state.facet(CW).map((ZJ => new LW(JJ, ZJ))), this.fixed = !JJ.state.facet(gW);
        for (let ZJ of this.gutters) "after" == ZJ.config.side ? this.getDOMAfter().appendChild(ZJ.dom) : this.dom.appendChild(ZJ.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), JJ.scrollDOM.insertBefore(this.dom, JJ.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(JJ) {
        if (this.updateGutters(JJ)) {
          let ZJ = this.prevViewport,
            cJ = JJ.view.viewport,
            eJ = Math.min(ZJ.to, cJ.to) - Math.max(ZJ.from, cJ.from);
          this.syncGutters(eJ < .8 * (cJ.to - cJ.from))
        }
        if (JJ.geometryChanged) {
          let JJ = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = JJ, this.domAfter && (this.domAfter.style.minHeight = JJ)
        }
        this.view.state.facet(gW) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = JJ.view.viewport
      }
      syncGutters(JJ) {
        let ZJ = this.dom.nextSibling;
        JJ && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let cJ = eJ.x.iter(this.view.state.facet(hW), this.view.viewport.from),
          sJ = [],
          nJ = this.gutters.map((JJ => new wW(JJ, this.view.viewport, -this.view.documentPadding.top)));
        for (let eJ of this.view.viewportLineBlocks)
          if (sJ.length && (sJ = []), Array.isArray(eJ.type)) {
            let JJ = !0;
            for (let ZJ of eJ.type)
              if (ZJ.type == QJ.Text && JJ) {
                IW(cJ, sJ, ZJ.from);
                for (let JJ of nJ) JJ.line(this.view, ZJ, sJ);
                JJ = !1
              } else if (ZJ.widget)
              for (let JJ of nJ) JJ.widget(this.view, ZJ)
          } else if (eJ.type == QJ.Text) {
          IW(cJ, sJ, eJ.from);
          for (let JJ of nJ) JJ.line(this.view, eJ, sJ)
        } else if (eJ.widget)
          for (let JJ of nJ) JJ.widget(this.view, eJ);
        for (let eJ of nJ) eJ.finish();
        JJ && (this.view.scrollDOM.insertBefore(this.dom, ZJ), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(JJ) {
        let ZJ = JJ.startState.facet(CW),
          cJ = JJ.state.facet(CW),
          sJ = JJ.docChanged || JJ.heightChanged || JJ.viewportChanged || !eJ.x.eq(JJ.startState.facet(hW), JJ.state.facet(hW), JJ.view.viewport.from, JJ.view.viewport.to);
        if (ZJ == cJ)
          for (let eJ of this.gutters) eJ.update(JJ) && (sJ = !0);
        else {
          sJ = !0;
          let eJ = [];
          for (let sJ of cJ) {
            let cJ = ZJ.indexOf(sJ);
            cJ < 0 ? eJ.push(new LW(this.view, sJ)) : (this.gutters[cJ].update(JJ), eJ.push(this.gutters[cJ]))
          }
          for (let JJ of this.gutters) JJ.dom.remove(), eJ.indexOf(JJ) < 0 && JJ.destroy();
          for (let JJ of eJ) "after" == JJ.config.side ? this.getDOMAfter().appendChild(JJ.dom) : this.dom.appendChild(JJ.dom);
          this.gutters = eJ
        }
        return sJ
      }
      destroy() {
        for (let JJ of this.gutters) JJ.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: JJ => as.scrollMargins.of((ZJ => {
        let cJ = ZJ.plugin(JJ);
        if (!cJ || 0 == cJ.gutters.length || !cJ.fixed) return null;
        let eJ = cJ.dom.offsetWidth * ZJ.scaleX,
          sJ = cJ.domAfter ? cJ.domAfter.offsetWidth * ZJ.scaleX : 0;
        return ZJ.textDirection == FZ.LTR ? {
          left: eJ,
          right: sJ
        } : {
          right: eJ,
          left: sJ
        }
      }))
    });

    function jW(JJ) {
      return Array.isArray(JJ) ? JJ : [JJ]
    }

    function IW(JJ, ZJ, cJ) {
      for (; JJ.value && JJ.from <= cJ;) JJ.from == cJ && ZJ.push(JJ.value), JJ.next()
    }
    class wW {
      constructor(JJ, ZJ, cJ) {
        this.gutter = JJ, this.height = cJ, this.i = 0, this.cursor = eJ.x.iter(JJ.markers, ZJ.from)
      }
      addElement(JJ, ZJ, cJ) {
        let {
          gutter: eJ
        } = this, sJ = (ZJ.top - this.height) / JJ.scaleY, nJ = ZJ.height / JJ.scaleY;
        if (this.i == eJ.elements.length) {
          let ZJ = new AW(JJ, nJ, sJ, cJ);
          eJ.elements.push(ZJ), eJ.dom.appendChild(ZJ.dom)
        } else eJ.elements[this.i].update(JJ, nJ, sJ, cJ);
        this.height = ZJ.bottom, this.i++
      }
      line(JJ, ZJ, cJ) {
        let eJ = [];
        IW(this.cursor, eJ, ZJ.from), cJ.length && (eJ = eJ.concat(cJ));
        let sJ = this.gutter.config.lineMarker(JJ, ZJ, eJ);
        sJ && eJ.unshift(sJ);
        let nJ = this.gutter;
        (0 != eJ.length || nJ.config.renderEmptyElements) && this.addElement(JJ, ZJ, eJ)
      }
      widget(JJ, ZJ) {
        let cJ = this.gutter.config.widgetMarker(JJ, ZJ.widget, ZJ),
          eJ = cJ ? [cJ] : null;
        for (let sJ of JJ.state.facet(SW)) {
          let cJ = sJ(JJ, ZJ.widget, ZJ);
          cJ && (eJ || (eJ = [])).push(cJ)
        }
        eJ && this.addElement(JJ, ZJ, eJ)
      }
      finish() {
        let JJ = this.gutter;
        for (; JJ.elements.length > this.i;) {
          let ZJ = JJ.elements.pop();
          JJ.dom.removeChild(ZJ.dom), ZJ.destroy()
        }
      }
    }
    class LW {
      constructor(JJ, ZJ) {
        this.view = JJ, this.config = ZJ, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let cJ in ZJ.domEventHandlers) this.dom.addEventListener(cJ, (eJ => {
          let sJ, nJ = eJ.target;
          if (nJ != this.dom && this.dom.contains(nJ)) {
            for (; nJ.parentNode != this.dom;) nJ = nJ.parentNode;
            let JJ = nJ.getBoundingClientRect();
            sJ = (JJ.top + JJ.bottom) / 2
          } else sJ = eJ.clientY;
          let WJ = JJ.lineBlockAtHeight(sJ - JJ.documentTop);
          ZJ.domEventHandlers[cJ](JJ, WJ, eJ) && eJ.preventDefault()
        }));
        this.markers = jW(ZJ.markers(JJ)), ZJ.initialSpacer && (this.spacer = new AW(JJ, 0, 0, [ZJ.initialSpacer(JJ)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(JJ) {
        let ZJ = this.markers;
        if (this.markers = jW(this.config.markers(JJ.view)), this.spacer && this.config.updateSpacer) {
          let ZJ = this.config.updateSpacer(this.spacer.markers[0], JJ);
          ZJ != this.spacer.markers[0] && this.spacer.update(JJ.view, 0, 0, [ZJ])
        }
        let cJ = JJ.view.viewport;
        return !eJ.x.eq(this.markers, ZJ, cJ.from, cJ.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(JJ)
      }
      destroy() {
        for (let JJ of this.elements) JJ.destroy()
      }
    }
    class AW {
      constructor(JJ, ZJ, cJ, eJ) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(JJ, ZJ, cJ, eJ)
      }
      update(JJ, ZJ, cJ, eJ) {
        this.height != ZJ && (this.height = ZJ, this.dom.style.height = ZJ + "px"), this.above != cJ && (this.dom.style.marginTop = (this.above = cJ) ? cJ + "px" : ""),
          function(JJ, ZJ) {
            if (JJ.length != ZJ.length) return !1;
            for (let cJ = 0; cJ < JJ.length; cJ++)
              if (!JJ[cJ].compare(ZJ[cJ])) return !1;
            return !0
          }(this.markers, eJ) || this.setMarkers(JJ, eJ)
      }
      setMarkers(JJ, ZJ) {
        let cJ = "cm-gutterElement",
          eJ = this.dom.firstChild;
        for (let sJ = 0, nJ = 0;;) {
          let WJ = nJ,
            PJ = sJ < ZJ.length ? ZJ[sJ++] : null,
            xJ = !1;
          if (PJ) {
            let JJ = PJ.elementClass;
            JJ && (cJ += " " + JJ);
            for (let ZJ = nJ; ZJ < this.markers.length; ZJ++)
              if (this.markers[ZJ].compare(PJ)) {
                WJ = ZJ, xJ = !0;
                break
              }
          } else WJ = this.markers.length;
          for (; nJ < WJ;) {
            let JJ = this.markers[nJ++];
            if (JJ.toDOM) {
              JJ.destroy(eJ);
              let ZJ = eJ.nextSibling;
              eJ.remove(), eJ = ZJ
            }
          }
          if (!PJ) break;
          PJ.toDOM && (xJ ? eJ = eJ.nextSibling : this.dom.insertBefore(PJ.toDOM(JJ), eJ)), xJ && nJ++
        }
        this.dom.className = cJ, this.markers = ZJ
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const bW = eJ.l.define(),
      EW = eJ.l.define(),
      HW = eJ.l.define({
        combine: JJ => (0, eJ.R)(JJ, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(JJ, ZJ) {
            let cJ = Object.assign({}, JJ);
            for (let eJ in ZJ) {
              let JJ = cJ[eJ],
                sJ = ZJ[eJ];
              cJ[eJ] = JJ ? (ZJ, cJ, eJ) => JJ(ZJ, cJ, eJ) || sJ(ZJ, cJ, eJ) : sJ
            }
            return cJ
          }
        })
      });
    class aW extends iW {
      constructor(JJ) {
        super(), this.number = JJ
      }
      eq(JJ) {
        return this.number == JJ.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function vW(JJ, ZJ) {
      return JJ.state.facet(HW).formatNumber(ZJ, JJ.state)
    }
    const zW = CW.compute([HW], (JJ => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: JJ => JJ.state.facet(bW),
      lineMarker: (JJ, ZJ, cJ) => cJ.some((JJ => JJ.toDOM)) ? null : new aW(vW(JJ, JJ.state.doc.lineAt(ZJ.from).number)),
      widgetMarker: (JJ, ZJ, cJ) => {
        for (let eJ of JJ.state.facet(EW)) {
          let sJ = eJ(JJ, ZJ, cJ);
          if (sJ) return sJ
        }
        return null
      },
      lineMarkerChange: JJ => JJ.startState.facet(HW) != JJ.state.facet(HW),
      initialSpacer: JJ => new aW(vW(JJ, VW(JJ.state.doc.lines))),
      updateSpacer(JJ, ZJ) {
        let cJ = vW(ZJ.view, VW(ZJ.view.state.doc.lines));
        return cJ == JJ.number ? JJ : new aW(cJ)
      },
      domEventHandlers: JJ.facet(HW).domEventHandlers,
      side: "before"
    })));

    function QW() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [HW.of(JJ), pW(), zW]
    }

    function VW(JJ) {
      let ZJ = 9;
      for (; ZJ < JJ;) ZJ = 10 * ZJ + 9;
      return ZJ
    }
    const GW = new class extends iW {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      kW = hW.compute(["selection"], (JJ => {
        let ZJ = [],
          cJ = -1;
        for (let eJ of JJ.selection.Mg) {
          let sJ = JJ.doc.lineAt(eJ.head).from;
          sJ > cJ && (cJ = sJ, ZJ.push(GW.range(sJ)))
        }
        return eJ.x.of(ZJ)
      }));

    function dW() {
      return kW
    }
  },
  53921: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ,
      i: () => RJ,
      j: () => WJ,
      n: () => iJ,
      o: () => FJ,
      p: () => GJ,
      q: () => dJ,
      t: () => kJ,
      w: () => CJ
    });
    const eJ = 1024;
    let sJ = 0;
    class nJ {
      constructor(JJ, ZJ) {
        this.from = JJ, this.to = ZJ
      }
    }
    class WJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = sJ++, this.perNode = !!JJ.perNode, this.deserialize = JJ.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = JJ.combine || null
      }
      add(JJ) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof JJ && (JJ = FJ.match(JJ)), ZJ => {
          let cJ = JJ(ZJ);
          return void 0 === cJ ? null : [this, cJ]
        }
      }
    }
    WJ.closedBy = new WJ({
      deserialize: JJ => JJ.split(" ")
    }), WJ.openedBy = new WJ({
      deserialize: JJ => JJ.split(" ")
    }), WJ.group = new WJ({
      deserialize: JJ => JJ.split(" ")
    }), WJ.isolate = new WJ({
      deserialize: JJ => {
        if (JJ && "rtl" != JJ && "ltr" != JJ && "auto" != JJ) throw new RangeError("Invalid value for isolate: " + JJ);
        return JJ || "auto"
      }
    }), WJ.contextHash = new WJ({
      perNode: !0
    }), WJ.lookAhead = new WJ({
      perNode: !0
    }), WJ.mounted = new WJ({
      perNode: !0
    });
    class PJ {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = JJ, this.overlay = ZJ, this.parser = cJ, this.bracketed = eJ
      }
      static get(JJ) {
        return JJ && JJ.props && JJ.props[WJ.mounted.id]
      }
    }
    const xJ = Object.create(null);
    class FJ {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = JJ, this.props = ZJ, this.id = cJ, this.flags = eJ
      }
      static define(JJ) {
        let ZJ = JJ.props && JJ.props.length ? Object.create(null) : xJ,
          cJ = (JJ.top ? 1 : 0) | (JJ.skipped ? 2 : 0) | (JJ.error ? 4 : 0) | (null == JJ.name ? 8 : 0),
          eJ = new FJ(JJ.name || "", ZJ, JJ.id, cJ);
        if (JJ.props)
          for (let sJ of JJ.props)
            if (Array.isArray(sJ) || (sJ = sJ(eJ)), sJ) {
              if (sJ[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              ZJ[sJ[0].id] = sJ[1]
            } return eJ
      }
      prop(JJ) {
        return this.props[JJ.id]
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
      is(JJ) {
        if ("string" == typeof JJ) {
          if (this.name == JJ) return !0;
          let ZJ = this.prop(WJ.group);
          return !!ZJ && ZJ.indexOf(JJ) > -1
        }
        return this.id == JJ
      }
      static match(JJ) {
        let ZJ = Object.create(null);
        for (let cJ in JJ)
          for (let eJ of cJ.split(" ")) ZJ[eJ] = JJ[cJ];
        return JJ => {
          for (let cJ = JJ.prop(WJ.group), eJ = -1; eJ < (cJ ? cJ.length : 0); eJ++) {
            let sJ = ZJ[eJ < 0 ? JJ.name : cJ[eJ]];
            if (sJ) return sJ
          }
        }
      }
    }
    FJ.none = new FJ("", Object.create(null), 0, 8);
    class iJ {
      constructor(JJ) {
        this.types = JJ;
        for (let ZJ = 0; ZJ < JJ.length; ZJ++)
          if (JJ[ZJ].id != ZJ) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let JJ = [];
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        for (let sJ of this.types) {
          let ZJ = null;
          for (let JJ of cJ) {
            let cJ = JJ(sJ);
            if (cJ) {
              ZJ || (ZJ = Object.assign({}, sJ.props));
              let JJ = cJ[1],
                eJ = cJ[0];
              eJ.combine && eJ.id in ZJ && (JJ = eJ.combine(ZJ[eJ.id], JJ)), ZJ[eJ.id] = JJ
            }
          }
          JJ.push(ZJ ? new FJ(sJ.name, ZJ, sJ.id, sJ.flags) : sJ)
        }
        return new iJ(JJ)
      }
    }
    const hJ = new WeakMap,
      SJ = new WeakMap;
    var RJ;
    ! function(JJ) {
      JJ[JJ.ExcludeBuffers = 1] = "ExcludeBuffers", JJ[JJ.IncludeAnonymous = 2] = "IncludeAnonymous", JJ[JJ.IgnoreMounts = 4] = "IgnoreMounts", JJ[JJ.IgnoreOverlays = 8] = "IgnoreOverlays", JJ[JJ.EnterBracketed = 16] = "EnterBracketed"
    }(RJ || (RJ = {}));
    class CJ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        if (this.type = JJ, this.children = ZJ, this.positions = cJ, this.length = eJ, this.props = null, sJ && sJ.length) {
          this.props = Object.create(null);
          for (let [JJ, ZJ] of sJ) this.props["number" == typeof JJ ? JJ : JJ.id] = ZJ
        }
      }
      toString() {
        let JJ = PJ.get(this);
        if (JJ && !JJ.overlay) return JJ.tree.toString();
        let ZJ = "";
        for (let cJ of this.children) {
          let JJ = cJ.toString();
          JJ && (ZJ && (ZJ += ","), ZJ += JJ)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (ZJ.length ? "(" + ZJ + ")" : "") : ZJ
      }
      cursor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new aJ(this.topNode, JJ)
      }
      cursorAt(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = hJ.get(this) || this.topNode,
          eJ = new aJ(cJ);
        return eJ.moveTo(JJ, ZJ), hJ.set(this, eJ._tree), eJ
      }
      get topNode() {
        return new IJ(this, 0, 0, null)
      }
      resolve(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = qJ(hJ.get(this) || this.topNode, JJ, ZJ, !1);
        return hJ.set(this, cJ), cJ
      }
      resolveInner(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = qJ(SJ.get(this) || this.topNode, JJ, ZJ, !0);
        return SJ.set(this, cJ), cJ
      }
      resolveStack(JJ) {
        return function(JJ, ZJ, cJ) {
          let eJ = JJ.resolveInner(ZJ, cJ),
            sJ = null;
          for (let nJ = eJ instanceof IJ ? eJ : eJ.context.parent; nJ; nJ = nJ.parent)
            if (nJ.index < 0) {
              let JJ = nJ.parent;
              (sJ || (sJ = [eJ])).push(JJ.resolve(ZJ, cJ)), nJ = JJ
            } else {
              let JJ = PJ.get(nJ.tree);
              if (JJ && JJ.overlay && JJ.overlay[0].from <= ZJ && JJ.overlay[JJ.overlay.length - 1].to >= ZJ) {
                let WJ = new IJ(JJ.tree, JJ.overlay[0].from + nJ.from, -1, nJ);
                (sJ || (sJ = [eJ])).push(qJ(WJ, ZJ, cJ, !1))
              }
            } return sJ ? EJ(sJ) : eJ
        }(this, JJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(JJ) {
        let {
          enter: ZJ,
          leave: cJ,
          from: eJ = 0,
          to: sJ = this.length
        } = JJ, nJ = JJ.mode || 0, WJ = (nJ & RJ.IncludeAnonymous) > 0;
        for (let PJ = this.cursor(nJ | RJ.IncludeAnonymous);;) {
          let JJ = !1;
          if (PJ.from <= sJ && PJ.to >= eJ && (!WJ && PJ.type.isAnonymous || !1 !== ZJ(PJ))) {
            if (PJ.firstChild()) continue;
            JJ = !0
          }
          for (; JJ && cJ && (WJ || !PJ.type.isAnonymous) && cJ(PJ), !PJ.nextSibling();) {
            if (!PJ.parent()) return;
            JJ = !0
          }
        }
      }
      prop(JJ) {
        return JJ.perNode ? this.props ? this.props[JJ.id] : void 0 : this.type.prop(JJ)
      }
      get propValues() {
        let JJ = [];
        if (this.props)
          for (let ZJ in this.props) JJ.push([+ZJ, this.props[ZJ]]);
        return JJ
      }
      balance() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : VJ(FJ.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((JJ, ZJ, cJ) => new CJ(this.type, JJ, ZJ, cJ, this.propValues)), JJ.makeTree || ((JJ, ZJ, cJ) => new CJ(FJ.none, JJ, ZJ, cJ)))
      }
      static build(JJ) {
        return function(JJ) {
          var ZJ;
          let {
            buffer: cJ,
            nodeSet: sJ,
            maxBufferLength: nJ = eJ,
            reused: PJ = [],
            minRepeatType: xJ = sJ.types.length
          } = JJ, FJ = Array.isArray(cJ) ? new tJ(cJ, cJ.length) : cJ, iJ = sJ.types, hJ = 0, SJ = 0;

          function RJ(JJ, ZJ, cJ, eJ, WJ, CJ) {
            let {
              id: tJ,
              start: AJ,
              end: bJ,
              size: EJ
            } = FJ, HJ = SJ, aJ = hJ;
            if (EJ < 0) {
              if (FJ.next(), -1 == EJ) {
                let ZJ = PJ[tJ];
                return cJ.push(ZJ), void eJ.push(AJ - JJ)
              }
              if (-3 == EJ) return void(hJ = tJ);
              if (-4 == EJ) return void(SJ = tJ);
              throw new RangeError(`Unrecognized record size: ${EJ}`)
            }
            let vJ, zJ, QJ = iJ[tJ],
              GJ = AJ - JJ;
            if (bJ - AJ <= nJ && (zJ = wJ(FJ.pos - ZJ, WJ))) {
              let ZJ = new Uint16Array(zJ.size - zJ.skip),
                cJ = FJ.pos - zJ.size,
                eJ = ZJ.length;
              for (; FJ.pos > cJ;) eJ = LJ(zJ.start, ZJ, eJ);
              vJ = new gJ(ZJ, bJ - zJ.start, sJ), GJ = zJ.start - JJ
            } else {
              let JJ = FJ.pos - EJ;
              FJ.next();
              let ZJ = [],
                cJ = [],
                eJ = tJ >= xJ ? tJ : -1,
                sJ = 0,
                WJ = bJ;
              for (; FJ.pos > JJ;) eJ >= 0 && FJ.id == eJ && FJ.size >= 0 ? (FJ.end <= WJ - nJ && (jJ(ZJ, cJ, AJ, sJ, FJ.end, WJ, eJ, HJ, aJ), sJ = ZJ.length, WJ = FJ.end), FJ.next()) : CJ > 2500 ? pJ(AJ, JJ, ZJ, cJ) : RJ(AJ, JJ, ZJ, cJ, eJ, CJ + 1);
              if (eJ >= 0 && sJ > 0 && sJ < ZJ.length && jJ(ZJ, cJ, AJ, sJ, AJ, WJ, eJ, HJ, aJ), ZJ.reverse(), cJ.reverse(), eJ > -1 && sJ > 0) {
                let JJ = qJ(QJ, aJ);
                vJ = VJ(QJ, ZJ, cJ, 0, ZJ.length, 0, bJ - AJ, JJ, JJ)
              } else vJ = IJ(QJ, ZJ, cJ, bJ - AJ, HJ - bJ, aJ)
            }
            cJ.push(vJ), eJ.push(GJ)
          }

          function pJ(JJ, ZJ, cJ, eJ) {
            let WJ = [],
              PJ = 0,
              xJ = -1;
            for (; FJ.pos > ZJ;) {
              let {
                id: JJ,
                start: ZJ,
                end: cJ,
                size: eJ
              } = FJ;
              if (eJ > 4) FJ.next();
              else {
                if (xJ > -1 && ZJ < xJ) break;
                xJ < 0 && (xJ = cJ - nJ), WJ.push(JJ, ZJ, cJ), PJ++, FJ.next()
              }
            }
            if (PJ) {
              let ZJ = new Uint16Array(4 * PJ),
                nJ = WJ[WJ.length - 2];
              for (let JJ = WJ.length - 3, cJ = 0; JJ >= 0; JJ -= 3) ZJ[cJ++] = WJ[JJ], ZJ[cJ++] = WJ[JJ + 1] - nJ, ZJ[cJ++] = WJ[JJ + 2] - nJ, ZJ[cJ++] = cJ;
              cJ.push(new gJ(ZJ, WJ[2] - nJ, sJ)), eJ.push(nJ - JJ)
            }
          }

          function qJ(JJ, ZJ) {
            return (cJ, eJ, sJ) => {
              let nJ, PJ, xJ = 0,
                FJ = cJ.length - 1;
              if (FJ >= 0 && (nJ = cJ[FJ]) instanceof CJ) {
                if (!FJ && nJ.type == JJ && nJ.length == sJ) return nJ;
                (PJ = nJ.prop(WJ.lookAhead)) && (xJ = eJ[FJ] + nJ.length + PJ)
              }
              return IJ(JJ, cJ, eJ, sJ, xJ, ZJ)
            }
          }

          function jJ(JJ, ZJ, cJ, eJ, nJ, WJ, PJ, xJ, FJ) {
            let iJ = [],
              hJ = [];
            for (; JJ.length > eJ;) iJ.push(JJ.pop()), hJ.push(ZJ.pop() + cJ - nJ);
            JJ.push(IJ(sJ.types[PJ], iJ, hJ, WJ - nJ, xJ - WJ, FJ)), ZJ.push(nJ - cJ)
          }

          function IJ(JJ, ZJ, cJ, eJ, sJ, nJ, PJ) {
            if (nJ) {
              let JJ = [WJ.contextHash, nJ];
              PJ = PJ ? [JJ].concat(PJ) : [JJ]
            }
            if (sJ > 25) {
              let JJ = [WJ.lookAhead, sJ];
              PJ = PJ ? [JJ].concat(PJ) : [JJ]
            }
            return new CJ(JJ, ZJ, cJ, eJ, PJ)
          }

          function wJ(JJ, ZJ) {
            let cJ = FJ.fork(),
              eJ = 0,
              sJ = 0,
              WJ = 0,
              PJ = cJ.end - nJ,
              iJ = {
                size: 0,
                start: 0,
                skip: 0
              };
            JJ: for (let nJ = cJ.pos - JJ; cJ.pos > nJ;) {
              let JJ = cJ.size;
              if (cJ.id == ZJ && JJ >= 0) {
                iJ.size = eJ, iJ.start = sJ, iJ.skip = WJ, WJ += 4, eJ += 4, cJ.next();
                continue
              }
              let FJ = cJ.pos - JJ;
              if (JJ < 0 || FJ < nJ || cJ.start < PJ) break;
              let hJ = cJ.id >= xJ ? 4 : 0,
                SJ = cJ.start;
              for (cJ.next(); cJ.pos > FJ;) {
                if (cJ.size < 0) {
                  if (-3 != cJ.size && -4 != cJ.size) break JJ;
                  hJ += 4
                } else cJ.id >= xJ && (hJ += 4);
                cJ.next()
              }
              sJ = SJ, eJ += JJ, WJ += hJ
            }
            return (ZJ < 0 || eJ == JJ) && (iJ.size = eJ, iJ.start = sJ, iJ.skip = WJ), iJ.size > 4 ? iJ : void 0
          }

          function LJ(JJ, ZJ, cJ) {
            let {
              id: eJ,
              start: sJ,
              end: nJ,
              size: WJ
            } = FJ;
            if (FJ.next(), WJ >= 0 && eJ < xJ) {
              let PJ = cJ;
              if (WJ > 4) {
                let eJ = FJ.pos - (WJ - 4);
                for (; FJ.pos > eJ;) cJ = LJ(JJ, ZJ, cJ)
              }
              ZJ[--cJ] = PJ, ZJ[--cJ] = nJ - JJ, ZJ[--cJ] = sJ - JJ, ZJ[--cJ] = eJ
            } else - 3 == WJ ? hJ = eJ : -4 == WJ && (SJ = eJ);
            return cJ
          }
          let AJ = [],
            bJ = [];
          for (; FJ.pos > 0;) RJ(JJ.start || 0, JJ.bufferStart || 0, AJ, bJ, -1, 0);
          let EJ = null !== (ZJ = JJ.length) && void 0 !== ZJ ? ZJ : AJ.length ? bJ[0] + AJ[0].length : 0;
          return new CJ(iJ[JJ.topID], AJ.reverse(), bJ.reverse(), EJ)
        }(JJ)
      }
    }
    CJ.empty = new CJ(FJ.none, [], [], 0);
    class tJ {
      constructor(JJ, ZJ) {
        this.buffer = JJ, this.index = ZJ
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
        return new tJ(this.buffer, this.index)
      }
    }
    class gJ {
      constructor(JJ, ZJ, cJ) {
        this.buffer = JJ, this.length = ZJ, this.set = cJ
      }
      get type() {
        return FJ.none
      }
      toString() {
        let JJ = [];
        for (let ZJ = 0; ZJ < this.buffer.length;) JJ.push(this.childString(ZJ)), ZJ = this.buffer[ZJ + 3];
        return JJ.join(",")
      }
      childString(JJ) {
        let ZJ = this.buffer[JJ],
          cJ = this.buffer[JJ + 3],
          eJ = this.set.types[ZJ],
          sJ = eJ.name;
        if (/\W/.test(sJ) && !eJ.isError && (sJ = JSON.stringify(sJ)), cJ == (JJ += 4)) return sJ;
        let nJ = [];
        for (; JJ < cJ;) nJ.push(this.childString(JJ)), JJ = this.buffer[JJ + 3];
        return sJ + "(" + nJ.join(",") + ")"
      }
      findChild(JJ, ZJ, cJ, eJ, sJ) {
        let {
          buffer: nJ
        } = this, WJ = -1;
        for (let PJ = JJ; PJ != ZJ && !(pJ(sJ, eJ, nJ[PJ + 1], nJ[PJ + 2]) && (WJ = PJ, cJ > 0)); PJ = nJ[PJ + 3]);
        return WJ
      }
      slice(JJ, ZJ, cJ) {
        let eJ = this.buffer,
          sJ = new Uint16Array(ZJ - JJ),
          nJ = 0;
        for (let WJ = JJ, PJ = 0; WJ < ZJ;) {
          sJ[PJ++] = eJ[WJ++], sJ[PJ++] = eJ[WJ++] - cJ;
          let ZJ = sJ[PJ++] = eJ[WJ++] - cJ;
          sJ[PJ++] = eJ[WJ++] - JJ, nJ = Math.max(nJ, ZJ)
        }
        return new gJ(sJ, nJ, this.set)
      }
    }

    function pJ(JJ, ZJ, cJ, eJ) {
      switch (JJ) {
        case -2:
          return cJ < ZJ;
        case -1:
          return eJ >= ZJ && cJ < ZJ;
        case 0:
          return cJ < ZJ && eJ > ZJ;
        case 1:
          return cJ <= ZJ && eJ > ZJ;
        case 2:
          return eJ > ZJ;
        case 4:
          return !0
      }
    }

    function qJ(JJ, ZJ, cJ, eJ) {
      for (var sJ; JJ.from == JJ.to || (cJ < 1 ? JJ.from >= ZJ : JJ.from > ZJ) || (cJ > -1 ? JJ.to <= ZJ : JJ.to < ZJ);) {
        let ZJ = !eJ && JJ instanceof IJ && JJ.index < 0 ? null : JJ.parent;
        if (!ZJ) return JJ;
        JJ = ZJ
      }
      let nJ = eJ ? 0 : RJ.IgnoreOverlays;
      if (eJ)
        for (let WJ = JJ, PJ = WJ.parent; PJ; WJ = PJ, PJ = WJ.parent) WJ instanceof IJ && WJ.index < 0 && (null === (sJ = PJ.enter(ZJ, cJ, nJ)) || void 0 === sJ ? void 0 : sJ.from) != WJ.from && (JJ = PJ);
      for (;;) {
        let eJ = JJ.enter(ZJ, cJ, nJ);
        if (!eJ) return JJ;
        JJ = eJ
      }
    }
    class jJ {
      cursor() {
        return new aJ(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(JJ) {
        let ZJ = wJ(this, JJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return ZJ.length ? ZJ[0] : null
      }
      getChildren(JJ) {
        return wJ(this, JJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(JJ) {
        return qJ(this, JJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(JJ) {
        return qJ(this, JJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(JJ) {
        return LJ(this.parent, JJ)
      }
      enterUnfinishedNodesBefore(JJ) {
        let ZJ = this.childBefore(JJ),
          cJ = this;
        for (; ZJ;) {
          let JJ = ZJ.lastChild;
          if (!JJ || JJ.to != ZJ.to) break;
          JJ.type.isError && JJ.from == JJ.to ? (cJ = ZJ, ZJ = JJ.prevSibling) : ZJ = JJ
        }
        return cJ
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class IJ extends jJ {
      constructor(JJ, ZJ, cJ, eJ) {
        super(), this._tree = JJ, this.from = ZJ, this.index = cJ, this._parent = eJ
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
      nextChild(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let nJ = this;;) {
          for (let {
              children: WJ,
              positions: xJ
            } = nJ._tree, FJ = ZJ > 0 ? WJ.length : -1; JJ != FJ; JJ += ZJ) {
            let FJ, iJ = WJ[JJ],
              hJ = xJ[JJ] + nJ.from;
            if (sJ & RJ.EnterBracketed && iJ instanceof CJ && (FJ = PJ.get(iJ)) && !FJ.overlay && FJ.bracketed && cJ >= hJ && cJ <= hJ + iJ.length || pJ(eJ, cJ, hJ, hJ + iJ.length))
              if (iJ instanceof gJ) {
                if (sJ & RJ.ExcludeBuffers) continue;
                let WJ = iJ.findChild(0, iJ.buffer.length, ZJ, cJ - hJ, eJ);
                if (WJ > -1) return new bJ(new AJ(nJ, iJ, JJ, hJ), null, WJ)
              } else if (sJ & RJ.IncludeAnonymous || !iJ.type.isAnonymous || vJ(iJ)) {
              let WJ;
              if (!(sJ & RJ.IgnoreMounts) && (WJ = PJ.get(iJ)) && !WJ.overlay) return new IJ(WJ.tree, hJ, JJ, nJ);
              let xJ = new IJ(iJ, hJ, JJ, nJ);
              return sJ & RJ.IncludeAnonymous || !xJ.type.isAnonymous ? xJ : xJ.nextChild(ZJ < 0 ? iJ.children.length - 1 : 0, ZJ, cJ, eJ, sJ)
            }
          }
          if (sJ & RJ.IncludeAnonymous || !nJ.type.isAnonymous) return null;
          if (JJ = nJ.index >= 0 ? nJ.index + ZJ : ZJ < 0 ? -1 : nJ._parent._tree.children.length, nJ = nJ._parent, !nJ) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(JJ) {
        return this.nextChild(0, 1, JJ, 2)
      }
      childBefore(JJ) {
        return this.nextChild(this._tree.children.length - 1, -1, JJ, -2)
      }
      prop(JJ) {
        return this._tree.prop(JJ)
      }
      enter(JJ, ZJ) {
        let cJ, eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(eJ & RJ.IgnoreOverlays) && (cJ = PJ.get(this._tree)) && cJ.overlay) {
          let sJ = JJ - this.from,
            nJ = eJ & RJ.EnterBracketed && cJ.bracketed;
          for (let {
              from: JJ,
              to: eJ
            }
            of cJ.overlay)
            if ((ZJ > 0 || nJ ? JJ <= sJ : JJ < sJ) && (ZJ < 0 || nJ ? eJ >= sJ : eJ > sJ)) return new IJ(cJ.tree, cJ.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, JJ, ZJ, eJ)
      }
      nextSignificantParent() {
        let JJ = this;
        for (; JJ.type.isAnonymous && JJ._parent;) JJ = JJ._parent;
        return JJ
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

    function wJ(JJ, ZJ, cJ, eJ) {
      let sJ = JJ.cursor(),
        nJ = [];
      if (!sJ.firstChild()) return nJ;
      if (null != cJ)
        for (let WJ = !1; !WJ;)
          if (WJ = sJ.type.is(cJ), !sJ.nextSibling()) return nJ;
      for (;;) {
        if (null != eJ && sJ.type.is(eJ)) return nJ;
        if (sJ.type.is(ZJ) && nJ.push(sJ.node), !sJ.nextSibling()) return null == eJ ? nJ : []
      }
    }

    function LJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZJ.length - 1;
      for (let eJ = JJ; cJ >= 0; eJ = eJ.parent) {
        if (!eJ) return !1;
        if (!eJ.type.isAnonymous) {
          if (ZJ[cJ] && ZJ[cJ] != eJ.name) return !1;
          cJ--
        }
      }
      return !0
    }
    class AJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.parent = JJ, this.buffer = ZJ, this.index = cJ, this.start = eJ
      }
    }
    class bJ extends jJ {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(JJ, ZJ, cJ) {
        super(), this.context = JJ, this._parent = ZJ, this.index = cJ, this.type = JJ.buffer.set.types[JJ.buffer.buffer[cJ]]
      }
      child(JJ, ZJ, cJ) {
        let {
          buffer: eJ
        } = this.context, sJ = eJ.findChild(this.index + 4, eJ.buffer[this.index + 3], JJ, ZJ - this.context.start, cJ);
        return sJ < 0 ? null : new bJ(this.context, this, sJ)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(JJ) {
        return this.child(1, JJ, 2)
      }
      childBefore(JJ) {
        return this.child(-1, JJ, -2)
      }
      prop(JJ) {
        return this.type.prop(JJ)
      }
      enter(JJ, ZJ) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & RJ.ExcludeBuffers) return null;
        let {
          buffer: cJ
        } = this.context, eJ = cJ.findChild(this.index + 4, cJ.buffer[this.index + 3], ZJ > 0 ? 1 : -1, JJ - this.context.start, ZJ);
        return eJ < 0 ? null : new bJ(this.context, this, eJ)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(JJ) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + JJ, JJ, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: JJ
        } = this.context, ZJ = JJ.buffer[this.index + 3];
        return ZJ < (this._parent ? JJ.buffer[this._parent.index + 3] : JJ.buffer.length) ? new bJ(this.context, this._parent, ZJ) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: JJ
        } = this.context, ZJ = this._parent ? this._parent.index + 4 : 0;
        return this.index == ZJ ? this.externalSibling(-1) : new bJ(this.context, this._parent, JJ.findChild(ZJ, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let JJ = [],
          ZJ = [],
          {
            buffer: cJ
          } = this.context,
          eJ = this.index + 4,
          sJ = cJ.buffer[this.index + 3];
        if (sJ > eJ) {
          let nJ = cJ.buffer[this.index + 1];
          JJ.push(cJ.slice(eJ, sJ, nJ)), ZJ.push(0)
        }
        return new CJ(this.type, JJ, ZJ, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function EJ(JJ) {
      if (!JJ.length) return null;
      let ZJ = 0,
        cJ = JJ[0];
      for (let nJ = 1; nJ < JJ.length; nJ++) {
        let eJ = JJ[nJ];
        (eJ.from > cJ.from || eJ.to < cJ.to) && (cJ = eJ, ZJ = nJ)
      }
      let eJ = cJ instanceof IJ && cJ.index < 0 ? null : cJ.parent,
        sJ = JJ.slice();
      return eJ ? sJ[ZJ] = eJ : sJ.splice(ZJ, 1), new HJ(sJ, cJ)
    }
    class HJ {
      constructor(JJ, ZJ) {
        this.heads = JJ, this.node = ZJ
      }
      get next() {
        return EJ(this.heads)
      }
    }
    class aJ {
      get name() {
        return this.type.name
      }
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = ZJ & ~RJ.EnterBracketed, JJ instanceof IJ) this.yieldNode(JJ);
        else {
          this._tree = JJ.context.parent, this.buffer = JJ.context;
          for (let ZJ = JJ._parent; ZJ; ZJ = ZJ._parent) this.stack.unshift(ZJ.index);
          this.bufferNode = JJ, this.yieldBuf(JJ.index)
        }
      }
      yieldNode(JJ) {
        return !!JJ && (this._tree = JJ, this.type = JJ.type, this.from = JJ.from, this.to = JJ.to, !0)
      }
      yieldBuf(JJ, ZJ) {
        this.index = JJ;
        let {
          start: cJ,
          buffer: eJ
        } = this.buffer;
        return this.type = ZJ || eJ.set.types[eJ.buffer[JJ]], this.from = cJ + eJ.buffer[JJ + 1], this.to = cJ + eJ.buffer[JJ + 2], !0
      }
      yield(JJ) {
        return !!JJ && (JJ instanceof IJ ? (this.buffer = null, this.yieldNode(JJ)) : (this.buffer = JJ.context, this.yieldBuf(JJ.index, JJ.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(JJ, ZJ, cJ) {
        if (!this.buffer) return this.yield(this._tree.nextChild(JJ < 0 ? this._tree._tree.children.length - 1 : 0, JJ, ZJ, cJ, this.mode));
        let {
          buffer: eJ
        } = this.buffer, sJ = eJ.findChild(this.index + 4, eJ.buffer[this.index + 3], JJ, ZJ - this.buffer.start, cJ);
        return !(sJ < 0) && (this.stack.push(this.index), this.yieldBuf(sJ))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(JJ) {
        return this.enterChild(1, JJ, 2)
      }
      childBefore(JJ) {
        return this.enterChild(-1, JJ, -2)
      }
      enter(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(cJ & RJ.ExcludeBuffers) && this.enterChild(1, JJ, ZJ) : this.yield(this._tree.enter(JJ, ZJ, cJ))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & RJ.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let JJ = this.mode & RJ.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(JJ)
      }
      sibling(JJ) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + JJ, JJ, 0, 4, this.mode));
        let {
          buffer: ZJ
        } = this.buffer, cJ = this.stack.length - 1;
        if (JJ < 0) {
          let JJ = cJ < 0 ? 0 : this.stack[cJ] + 4;
          if (this.index != JJ) return this.yieldBuf(ZJ.findChild(JJ, this.index, -1, 0, 4))
        } else {
          let JJ = ZJ.buffer[this.index + 3];
          if (JJ < (cJ < 0 ? ZJ.buffer.length : ZJ.buffer[this.stack[cJ] + 3])) return this.yieldBuf(JJ)
        }
        return cJ < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + JJ, JJ, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(JJ) {
        let ZJ, cJ, {
          buffer: eJ
        } = this;
        if (eJ) {
          if (JJ > 0) {
            if (this.index < eJ.buffer.buffer.length) return !1
          } else
            for (let JJ = 0; JJ < this.index; JJ++)
              if (eJ.buffer.buffer[JJ + 3] < this.index) return !1;
          ({
            index: ZJ,
            parent: cJ
          } = eJ)
        } else({
          index: ZJ,
          _parent: cJ
        } = this._tree);
        for (; cJ;
          ({
            index: ZJ,
            _parent: cJ
          } = cJ))
          if (ZJ > -1)
            for (let eJ = ZJ + JJ, sJ = JJ < 0 ? -1 : cJ._tree.children.length; eJ != sJ; eJ += JJ) {
              let JJ = cJ._tree.children[eJ];
              if (this.mode & RJ.IncludeAnonymous || JJ instanceof gJ || !JJ.type.isAnonymous || vJ(JJ)) return !1
            }
        return !0
      }
      move(JJ, ZJ) {
        if (ZJ && this.enterChild(JJ, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(JJ)) return !0;
          if (this.atLastNode(JJ) || !this.parent()) return !1
        }
      }
      next() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, JJ)
      }
      prev() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, JJ)
      }
      moveTo(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (ZJ < 1 ? this.from >= JJ : this.from > JJ) || (ZJ > -1 ? this.to <= JJ : this.to < JJ)) && this.parent(););
        for (; this.enterChild(1, JJ, ZJ););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let JJ = this.bufferNode,
          ZJ = null,
          cJ = 0;
        if (JJ && JJ.context == this.buffer) JJ: for (let eJ = this.index, sJ = this.stack.length; sJ >= 0;) {
          for (let nJ = JJ; nJ; nJ = nJ._parent)
            if (nJ.index == eJ) {
              if (eJ == this.index) return nJ;
              ZJ = nJ, cJ = sJ + 1;
              break JJ
            } eJ = this.stack[--sJ]
        }
        for (let eJ = cJ; eJ < this.stack.length; eJ++) ZJ = new bJ(this.buffer, ZJ, this.stack[eJ]);
        return this.bufferNode = new bJ(this.buffer, ZJ, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(JJ, ZJ) {
        for (let cJ = 0;;) {
          let eJ = !1;
          if (this.type.isAnonymous || !1 !== JJ(this)) {
            if (this.firstChild()) {
              cJ++;
              continue
            }
            this.type.isAnonymous || (eJ = !0)
          }
          for (;;) {
            if (eJ && ZJ && ZJ(this), eJ = this.type.isAnonymous, !cJ) return;
            if (this.nextSibling()) break;
            this.parent(), cJ--, eJ = !0
          }
        }
      }
      matchContext(JJ) {
        if (!this.buffer) return LJ(this.node.parent, JJ);
        let {
          buffer: ZJ
        } = this.buffer, {
          types: cJ
        } = ZJ.set;
        for (let eJ = JJ.length - 1, sJ = this.stack.length - 1; eJ >= 0; sJ--) {
          if (sJ < 0) return LJ(this._tree, JJ, eJ);
          let nJ = cJ[ZJ.buffer[this.stack[sJ]]];
          if (!nJ.isAnonymous) {
            if (JJ[eJ] && JJ[eJ] != nJ.name) return !1;
            eJ--
          }
        }
        return !0
      }
    }

    function vJ(JJ) {
      return JJ.children.some((JJ => JJ instanceof gJ || !JJ.type.isAnonymous || vJ(JJ)))
    }
    const zJ = new WeakMap;

    function QJ(JJ, ZJ) {
      if (!JJ.isAnonymous || ZJ instanceof gJ || ZJ.type != JJ) return 1;
      let cJ = zJ.get(ZJ);
      if (null == cJ) {
        cJ = 1;
        for (let eJ of ZJ.children) {
          if (eJ.type != JJ || !(eJ instanceof CJ)) {
            cJ = 1;
            break
          }
          cJ += QJ(JJ, eJ)
        }
        zJ.set(ZJ, cJ)
      }
      return cJ
    }

    function VJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
      let FJ = 0;
      for (let RJ = eJ; RJ < sJ; RJ++) FJ += QJ(JJ, ZJ[RJ]);
      let iJ = Math.ceil(1.5 * FJ / 8),
        hJ = [],
        SJ = [];
      return function ZJ(cJ, eJ, sJ, WJ, PJ) {
        for (let FJ = sJ; FJ < WJ;) {
          let sJ = FJ,
            RJ = eJ[FJ],
            CJ = QJ(JJ, cJ[FJ]);
          for (FJ++; FJ < WJ; FJ++) {
            let ZJ = QJ(JJ, cJ[FJ]);
            if (CJ + ZJ >= iJ) break;
            CJ += ZJ
          }
          if (FJ == sJ + 1) {
            if (CJ > iJ) {
              let JJ = cJ[sJ];
              ZJ(JJ.children, JJ.positions, 0, JJ.children.length, eJ[sJ] + PJ);
              continue
            }
            hJ.push(cJ[sJ])
          } else {
            let ZJ = eJ[FJ - 1] + cJ[FJ - 1].length - RJ;
            hJ.push(VJ(JJ, cJ, eJ, sJ, FJ, RJ, ZJ, null, xJ))
          }
          SJ.push(RJ + PJ - nJ)
        }
      }(ZJ, cJ, eJ, sJ, 0), (PJ || xJ)(hJ, SJ, WJ)
    }
    class GJ {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(JJ, ZJ, cJ) {
        let eJ = this.map.get(JJ);
        eJ || this.map.set(JJ, eJ = new Map), eJ.set(ZJ, cJ)
      }
      getBuffer(JJ, ZJ) {
        let cJ = this.map.get(JJ);
        return cJ && cJ.get(ZJ)
      }
      set(JJ, ZJ) {
        JJ instanceof bJ ? this.setBuffer(JJ.context.buffer, JJ.index, ZJ) : JJ instanceof IJ && this.map.set(JJ.tree, ZJ)
      }
      get(JJ) {
        return JJ instanceof bJ ? this.getBuffer(JJ.context.buffer, JJ.index) : JJ instanceof IJ ? this.map.get(JJ.tree) : void 0
      }
      cursorSet(JJ, ZJ) {
        JJ.buffer ? this.setBuffer(JJ.buffer.buffer, JJ.index, ZJ) : this.map.set(JJ.tree, ZJ)
      }
      cursorGet(JJ) {
        return JJ.buffer ? this.getBuffer(JJ.buffer.buffer, JJ.index) : this.map.get(JJ.tree)
      }
    }
    class kJ {
      constructor(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = JJ, this.to = ZJ, this.tree = cJ, this.offset = eJ, this.open = (sJ ? 1 : 0) | (nJ ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = [new kJ(0, JJ.length, JJ, 0, !1, cJ)];
        for (let sJ of ZJ) sJ.to > JJ.length && eJ.push(sJ);
        return eJ
      }
      static applyChanges(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!ZJ.length) return JJ;
        let eJ = [],
          sJ = 1,
          nJ = JJ.length ? JJ[0] : null;
        for (let WJ = 0, PJ = 0, xJ = 0;; WJ++) {
          let FJ = WJ < ZJ.length ? ZJ[WJ] : null,
            iJ = FJ ? FJ.fromA : 1e9;
          if (iJ - PJ >= cJ)
            for (; nJ && nJ.from < iJ;) {
              let ZJ = nJ;
              if (PJ >= ZJ.from || iJ <= ZJ.to || xJ) {
                let JJ = Math.max(ZJ.from, PJ) - xJ,
                  cJ = Math.min(ZJ.to, iJ) - xJ;
                ZJ = JJ >= cJ ? null : new kJ(JJ, cJ, ZJ.tree, ZJ.offset + xJ, WJ > 0, !!FJ)
              }
              if (ZJ && eJ.push(ZJ), nJ.to > iJ) break;
              nJ = sJ < JJ.length ? JJ[sJ++] : null
            }
          if (!FJ) break;
          PJ = FJ.toA, xJ = FJ.toA - FJ.toB
        }
        return eJ
      }
    }
    class dJ {
      startParse(JJ, ZJ, cJ) {
        return "string" == typeof JJ && (JJ = new MJ(JJ)), cJ = cJ ? cJ.length ? cJ.map((JJ => new nJ(JJ.from, JJ.to))) : [new nJ(0, 0)] : [new nJ(0, JJ.length)], this.createParse(JJ, ZJ || [], cJ)
      }
      parse(JJ, ZJ, cJ) {
        let eJ = this.startParse(JJ, ZJ, cJ);
        for (;;) {
          let JJ = eJ.advance();
          if (JJ) return JJ
        }
      }
    }
    class MJ {
      constructor(JJ) {
        this.string = JJ
      }
      get length() {
        return this.string.length
      }
      chunk(JJ) {
        return this.string.slice(JJ)
      }
      get lineChunks() {
        return !1
      }
      read(JJ, ZJ) {
        return this.string.slice(JJ, ZJ)
      }
    }
    new WJ({
      perNode: !0
    })
  },
  53926: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => SJ,
      e: () => xJ,
      f: () => hJ,
      i: () => zJ
    });
    var eJ = cJ(53921);
    let sJ = 0;
    class nJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.name = JJ, this.set = ZJ, this.base = cJ, this.modified = eJ, this.id = sJ++
      }
      toString() {
        let {
          name: JJ
        } = this;
        for (let ZJ of this.modified) ZJ.name && (JJ = `${ZJ.name}(${JJ})`);
        return JJ
      }
      static define(JJ, ZJ) {
        let cJ = "string" == typeof JJ ? JJ : "?";
        if (JJ instanceof nJ && (ZJ = JJ), null === ZJ || void 0 === ZJ ? void 0 : ZJ.base) throw new Error("Can not derive from a modified tag");
        let eJ = new nJ(cJ, [], null, []);
        if (eJ.set.push(eJ), ZJ)
          for (let sJ of ZJ.set) eJ.set.push(sJ);
        return eJ
      }
      static defineModifier(JJ) {
        let ZJ = new PJ(JJ);
        return JJ => JJ.modified.indexOf(ZJ) > -1 ? JJ : PJ.get(JJ.base || JJ, JJ.modified.concat(ZJ).sort(((JJ, ZJ) => JJ.id - ZJ.id)))
      }
    }
    let WJ = 0;
    class PJ {
      constructor(JJ) {
        this.name = JJ, this.instances = [], this.id = WJ++
      }
      static get(JJ, ZJ) {
        if (!ZJ.length) return JJ;
        let cJ = ZJ[0].instances.find((cJ => {
          return cJ.base == JJ && (eJ = ZJ, sJ = cJ.modified, eJ.length == sJ.length && eJ.every(((JJ, ZJ) => JJ == sJ[ZJ])));
          var eJ, sJ
        }));
        if (cJ) return cJ;
        let eJ = [],
          sJ = new nJ(JJ.name, eJ, JJ, ZJ);
        for (let nJ of ZJ) nJ.instances.push(sJ);
        let WJ = function(JJ) {
          let ZJ = [
            []
          ];
          for (let cJ = 0; cJ < JJ.length; cJ++)
            for (let eJ = 0, sJ = ZJ.length; eJ < sJ; eJ++) ZJ.push(ZJ[eJ].concat(JJ[cJ]));
          return ZJ.sort(((JJ, ZJ) => ZJ.length - JJ.length))
        }(ZJ);
        for (let nJ of JJ.set)
          if (!nJ.modified.length)
            for (let JJ of WJ) eJ.push(PJ.get(nJ, JJ));
        return sJ
      }
    }

    function xJ(JJ) {
      let ZJ = Object.create(null);
      for (let cJ in JJ) {
        let eJ = JJ[cJ];
        Array.isArray(eJ) || (eJ = [eJ]);
        for (let JJ of cJ.split(" "))
          if (JJ) {
            let cJ = [],
              sJ = 2,
              nJ = JJ;
            for (let ZJ = 0;;) {
              if ("..." == nJ && ZJ > 0 && ZJ + 3 == JJ.length) {
                sJ = 1;
                break
              }
              let eJ = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(nJ);
              if (!eJ) throw new RangeError("Invalid path: " + JJ);
              if (cJ.push("*" == eJ[0] ? "" : '"' == eJ[0][0] ? JSON.parse(eJ[0]) : eJ[0]), ZJ += eJ[0].length, ZJ == JJ.length) break;
              let WJ = JJ[ZJ++];
              if (ZJ == JJ.length && "!" == WJ) {
                sJ = 0;
                break
              }
              if ("/" != WJ) throw new RangeError("Invalid path: " + JJ);
              nJ = JJ.slice(ZJ)
            }
            let WJ = cJ.length - 1,
              PJ = cJ[WJ];
            if (!PJ) throw new RangeError("Invalid path: " + JJ);
            let xJ = new iJ(eJ, sJ, WJ > 0 ? cJ.slice(0, WJ) : null);
            ZJ[PJ] = xJ.sort(ZJ[PJ])
          }
      }
      return FJ.add(ZJ)
    }
    const FJ = new eJ.j({
      combine(JJ, ZJ) {
        let cJ, eJ, sJ;
        for (; JJ || ZJ;) {
          if (!JJ || ZJ && JJ.depth >= ZJ.depth ? (sJ = ZJ, ZJ = ZJ.next) : (sJ = JJ, JJ = JJ.next), cJ && cJ.mode == sJ.mode && !sJ.context && !cJ.context) continue;
          let nJ = new iJ(sJ.tags, sJ.mode, sJ.context);
          cJ ? cJ.next = nJ : eJ = nJ, cJ = nJ
        }
        return eJ
      }
    });
    class iJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.tags = JJ, this.mode = ZJ, this.context = cJ, this.next = eJ
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(JJ) {
        return !JJ || JJ.depth < this.depth ? (this.next = JJ, this) : (JJ.next = this.sort(JJ.next), JJ)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function hJ(JJ, ZJ) {
      let cJ = Object.create(null);
      for (let nJ of JJ)
        if (Array.isArray(nJ.tag))
          for (let JJ of nJ.tag) cJ[JJ.id] = nJ.class;
        else cJ[nJ.tag.id] = nJ.class;
      let {
        scope: eJ,
        all: sJ = null
      } = ZJ || {};
      return {
        style: JJ => {
          let ZJ = sJ;
          for (let eJ of JJ)
            for (let JJ of eJ.set) {
              let eJ = cJ[JJ.id];
              if (eJ) {
                ZJ = ZJ ? ZJ + " " + eJ : eJ;
                break
              }
            }
          return ZJ
        },
        scope: eJ
      }
    }

    function SJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : JJ.length,
        nJ = new RJ(eJ, Array.isArray(ZJ) ? ZJ : [ZJ], cJ);
      nJ.highlightRange(JJ.cursor(), eJ, sJ, "", nJ.highlighters), nJ.flush(sJ)
    }
    iJ.empty = new iJ([], 2, null);
    class RJ {
      constructor(JJ, ZJ, cJ) {
        this.at = JJ, this.highlighters = ZJ, this.span = cJ, this.class = ""
      }
      startSpan(JJ, ZJ) {
        ZJ != this.class && (this.flush(JJ), JJ > this.at && (this.at = JJ), this.class = ZJ)
      }
      flush(JJ) {
        JJ > this.at && this.class && this.span(this.at, JJ, this.class)
      }
      highlightRange(JJ, ZJ, cJ, sJ, nJ) {
        let {
          type: WJ,
          from: PJ,
          to: xJ
        } = JJ;
        if (PJ >= cJ || xJ <= ZJ) return;
        WJ.isTop && (nJ = this.highlighters.filter((JJ => !JJ.scope || JJ.scope(WJ))));
        let hJ = sJ,
          SJ = function(JJ) {
            let ZJ = JJ.type.prop(FJ);
            for (; ZJ && ZJ.context && !JJ.matchContext(ZJ.context);) ZJ = ZJ.next;
            return ZJ || null
          }(JJ) || iJ.empty,
          RJ = function(JJ, ZJ) {
            let cJ = null;
            for (let eJ of JJ) {
              let JJ = eJ.style(ZJ);
              JJ && (cJ = cJ ? cJ + " " + JJ : JJ)
            }
            return cJ
          }(nJ, SJ.tags);
        if (RJ && (hJ && (hJ += " "), hJ += RJ, 1 == SJ.mode && (sJ += (sJ ? " " : "") + RJ)), this.startSpan(Math.max(ZJ, PJ), hJ), SJ.opaque) return;
        let CJ = JJ.tree && JJ.tree.prop(eJ.j.mounted);
        if (CJ && CJ.overlay) {
          let eJ = JJ.node.enter(CJ.overlay[0].from + PJ, 1),
            WJ = this.highlighters.filter((JJ => !JJ.scope || JJ.scope(CJ.tree.type))),
            FJ = JJ.firstChild();
          for (let iJ = 0, SJ = PJ;; iJ++) {
            let RJ = iJ < CJ.overlay.length ? CJ.overlay[iJ] : null,
              tJ = RJ ? RJ.from + PJ : xJ,
              gJ = Math.max(ZJ, SJ),
              pJ = Math.min(cJ, tJ);
            if (gJ < pJ && FJ)
              for (; JJ.from < pJ && (this.highlightRange(JJ, gJ, pJ, sJ, nJ), this.startSpan(Math.min(pJ, JJ.to), hJ), !(JJ.to >= tJ) && JJ.nextSibling()););
            if (!RJ || tJ > cJ) break;
            SJ = RJ.to + PJ, SJ > ZJ && (this.highlightRange(eJ.cursor(), Math.max(ZJ, RJ.from + PJ), Math.min(cJ, SJ), "", WJ), this.startSpan(Math.min(cJ, SJ), hJ))
          }
          FJ && JJ.parent()
        } else if (JJ.firstChild()) {
          CJ && (sJ = "");
          do {
            if (!(JJ.to <= ZJ)) {
              if (JJ.from >= cJ) break;
              this.highlightRange(JJ, ZJ, cJ, sJ, nJ), this.startSpan(Math.min(cJ, JJ.to), hJ)
            }
          } while (JJ.nextSibling());
          JJ.parent()
        }
      }
    }
    const CJ = nJ.define,
      tJ = CJ(),
      gJ = CJ(),
      pJ = CJ(gJ),
      qJ = CJ(gJ),
      jJ = CJ(),
      IJ = CJ(jJ),
      wJ = CJ(jJ),
      LJ = CJ(),
      AJ = CJ(LJ),
      bJ = CJ(),
      EJ = CJ(),
      HJ = CJ(),
      aJ = CJ(HJ),
      vJ = CJ(),
      zJ = {
        comment: tJ,
        lineComment: CJ(tJ),
        blockComment: CJ(tJ),
        docComment: CJ(tJ),
        name: gJ,
        variableName: CJ(gJ),
        typeName: pJ,
        tagName: CJ(pJ),
        propertyName: qJ,
        attributeName: CJ(qJ),
        className: CJ(gJ),
        labelName: CJ(gJ),
        namespace: CJ(gJ),
        macroName: CJ(gJ),
        literal: jJ,
        string: IJ,
        docString: CJ(IJ),
        character: CJ(IJ),
        attributeValue: CJ(IJ),
        number: wJ,
        integer: CJ(wJ),
        float: CJ(wJ),
        bool: CJ(jJ),
        regexp: CJ(jJ),
        escape: CJ(jJ),
        color: CJ(jJ),
        url: CJ(jJ),
        keyword: bJ,
        self: CJ(bJ),
        null: CJ(bJ),
        atom: CJ(bJ),
        unit: CJ(bJ),
        modifier: CJ(bJ),
        operatorKeyword: CJ(bJ),
        controlKeyword: CJ(bJ),
        definitionKeyword: CJ(bJ),
        moduleKeyword: CJ(bJ),
        operator: EJ,
        derefOperator: CJ(EJ),
        arithmeticOperator: CJ(EJ),
        logicOperator: CJ(EJ),
        bitwiseOperator: CJ(EJ),
        compareOperator: CJ(EJ),
        updateOperator: CJ(EJ),
        definitionOperator: CJ(EJ),
        typeOperator: CJ(EJ),
        controlOperator: CJ(EJ),
        punctuation: HJ,
        separator: CJ(HJ),
        bracket: aJ,
        angleBracket: CJ(aJ),
        squareBracket: CJ(aJ),
        paren: CJ(aJ),
        brace: CJ(aJ),
        content: LJ,
        heading: AJ,
        heading1: CJ(AJ),
        heading2: CJ(AJ),
        heading3: CJ(AJ),
        heading4: CJ(AJ),
        heading5: CJ(AJ),
        heading6: CJ(AJ),
        contentSeparator: CJ(LJ),
        list: CJ(LJ),
        quote: CJ(LJ),
        emphasis: CJ(LJ),
        strong: CJ(LJ),
        link: CJ(LJ),
        monospace: CJ(LJ),
        strikethrough: CJ(LJ),
        inserted: CJ(),
        deleted: CJ(),
        changed: CJ(),
        invalid: CJ(),
        meta: vJ,
        documentMeta: CJ(vJ),
        annotation: CJ(vJ),
        processingInstruction: CJ(vJ),
        definition: nJ.defineModifier("definition"),
        constant: nJ.defineModifier("constant"),
        function: nJ.defineModifier("function"),
        standard: nJ.defineModifier("standard"),
        local: nJ.defineModifier("local"),
        special: nJ.defineModifier("special")
      };
    for (let QJ in zJ) {
      let JJ = zJ[QJ];
      JJ instanceof nJ && (JJ.name = QJ)
    }
    hJ([{
      tag: zJ.link,
      class: "tok-link"
    }, {
      tag: zJ.heading,
      class: "tok-heading"
    }, {
      tag: zJ.emphasis,
      class: "tok-emphasis"
    }, {
      tag: zJ.strong,
      class: "tok-strong"
    }, {
      tag: zJ.keyword,
      class: "tok-keyword"
    }, {
      tag: zJ.atom,
      class: "tok-atom"
    }, {
      tag: zJ.bool,
      class: "tok-bool"
    }, {
      tag: zJ.url,
      class: "tok-url"
    }, {
      tag: zJ.labelName,
      class: "tok-labelName"
    }, {
      tag: zJ.inserted,
      class: "tok-inserted"
    }, {
      tag: zJ.deleted,
      class: "tok-deleted"
    }, {
      tag: zJ.literal,
      class: "tok-literal"
    }, {
      tag: zJ.string,
      class: "tok-string"
    }, {
      tag: zJ.number,
      class: "tok-number"
    }, {
      tag: [zJ.regexp, zJ.escape, zJ.special(zJ.string)],
      class: "tok-string2"
    }, {
      tag: zJ.variableName,
      class: "tok-variableName"
    }, {
      tag: zJ.local(zJ.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: zJ.definition(zJ.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: zJ.special(zJ.variableName),
      class: "tok-variableName2"
    }, {
      tag: zJ.definition(zJ.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: zJ.typeName,
      class: "tok-typeName"
    }, {
      tag: zJ.namespace,
      class: "tok-namespace"
    }, {
      tag: zJ.className,
      class: "tok-className"
    }, {
      tag: zJ.macroName,
      class: "tok-macroName"
    }, {
      tag: zJ.propertyName,
      class: "tok-propertyName"
    }, {
      tag: zJ.operator,
      class: "tok-operator"
    }, {
      tag: zJ.comment,
      class: "tok-comment"
    }, {
      tag: zJ.meta,
      class: "tok-meta"
    }, {
      tag: zJ.invalid,
      class: "tok-invalid"
    }, {
      tag: zJ.punctuation,
      class: "tok-punctuation"
    }])
  },
  53939: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ.h,
      i: () => WJ.q,
      j: () => WJ.C,
      k: () => WJ.E,
      l: () => PJ.k,
      p: () => Ac,
      r: () => PJ.S,
      v: () => PJ.kb
    });
    var eJ = cJ(1453),
      sJ = cJ(1450),
      nJ = cJ(45),
      WJ = cJ(53892),
      PJ = cJ(53896),
      xJ = cJ(53914),
      FJ = cJ(53921);

    function iJ(JJ, ZJ) {
      return cJ => {
        let {
          state: eJ,
          dispatch: sJ
        } = cJ;
        if (eJ.readOnly) return !1;
        let nJ = JJ(ZJ, eJ);
        return !!nJ && (sJ(eJ.update(nJ)), !0)
      }
    }
    const hJ = iJ(pJ, 0),
      SJ = iJ(gJ, 0),
      RJ = iJ(((JJ, ZJ) => gJ(JJ, ZJ, function(JJ) {
        let ZJ = [];
        for (let cJ of JJ.selection.Mg) {
          let eJ = JJ.doc.lineAt(cJ.from),
            sJ = cJ.to <= eJ.to ? eJ : JJ.doc.lineAt(cJ.to);
          sJ.from > eJ.from && sJ.from == cJ.to && (sJ = cJ.to == eJ.to + 1 ? eJ : JJ.doc.lineAt(cJ.to - 1));
          let nJ = ZJ.length - 1;
          nJ >= 0 && ZJ[nJ].to > eJ.from ? ZJ[nJ].to = sJ.to : ZJ.push({
            from: eJ.from + /^\s*/.exec(eJ.text)[0].length,
            to: sJ.to
          })
        }
        return ZJ
      }(ZJ))), 0);

    function CJ(JJ, ZJ) {
      let cJ = JJ.languageDataAt("commentTokens", ZJ, 1);
      return cJ.length ? cJ[0] : {}
    }
    const tJ = 50;

    function gJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZJ.selection.Mg,
        eJ = cJ.map((JJ => CJ(ZJ, JJ.from).block));
      if (!eJ.every((JJ => JJ))) return null;
      let sJ = cJ.map(((JJ, cJ) => function(JJ, ZJ, cJ, eJ) {
        let sJ, nJ, {
            open: WJ,
            close: PJ
          } = ZJ,
          xJ = JJ.sliceDoc(cJ - tJ, cJ),
          FJ = JJ.sliceDoc(eJ, eJ + tJ),
          iJ = /\s*$/.exec(xJ)[0].length,
          hJ = /^\s*/.exec(FJ)[0].length,
          SJ = xJ.length - iJ;
        if (xJ.slice(SJ - WJ.length, SJ) == WJ && FJ.slice(hJ, hJ + PJ.length) == PJ) return {
          open: {
            pos: cJ - iJ,
            margin: iJ && 1
          },
          close: {
            pos: eJ + hJ,
            margin: hJ && 1
          }
        };
        eJ - cJ <= 2 * tJ ? sJ = nJ = JJ.sliceDoc(cJ, eJ) : (sJ = JJ.sliceDoc(cJ, cJ + tJ), nJ = JJ.sliceDoc(eJ - tJ, eJ));
        let RJ = /^\s*/.exec(sJ)[0].length,
          CJ = /\s*$/.exec(nJ)[0].length,
          gJ = nJ.length - CJ - PJ.length;
        return sJ.slice(RJ, RJ + WJ.length) == WJ && nJ.slice(gJ, gJ + PJ.length) == PJ ? {
          open: {
            pos: cJ + RJ + WJ.length,
            margin: /\s/.test(sJ.charAt(RJ + WJ.length)) ? 1 : 0
          },
          close: {
            pos: eJ - CJ - PJ.length,
            margin: /\s/.test(nJ.charAt(gJ - 1)) ? 1 : 0
          }
        } : null
      }(ZJ, eJ[cJ], JJ.from, JJ.to)));
      if (2 != JJ && !sJ.every((JJ => JJ))) return {
        changes: ZJ.changes(cJ.map(((JJ, ZJ) => sJ[ZJ] ? [] : [{
          from: JJ.from,
          insert: eJ[ZJ].open + " "
        }, {
          from: JJ.to,
          insert: " " + eJ[ZJ].close
        }])))
      };
      if (1 != JJ && sJ.some((JJ => JJ))) {
        let JJ = [];
        for (let ZJ, cJ = 0; cJ < sJ.length; cJ++)
          if (ZJ = sJ[cJ]) {
            let sJ = eJ[cJ],
              {
                open: nJ,
                close: WJ
              } = ZJ;
            JJ.push({
              from: nJ.pos - sJ.open.length,
              to: nJ.pos + nJ.margin
            }, {
              from: WJ.pos - WJ.margin,
              to: WJ.pos + sJ.close.length
            })
          } return {
          changes: JJ
        }
      }
      return null
    }

    function pJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZJ.selection.Mg,
        eJ = [],
        sJ = -1;
      JJ: for (let {
          from: nJ,
          to: WJ
        }
        of cJ) {
        let JJ, cJ = eJ.length,
          PJ = 1e9;
        for (let xJ = nJ; xJ <= WJ;) {
          let cJ = ZJ.doc.lineAt(xJ);
          if (void 0 == JJ && (JJ = CJ(ZJ, cJ.from).line, !JJ)) continue JJ;
          if (cJ.from > sJ && (nJ == WJ || WJ > cJ.from)) {
            sJ = cJ.from;
            let ZJ = /^\s*/.exec(cJ.text)[0].length,
              nJ = ZJ == cJ.length,
              WJ = cJ.text.slice(ZJ, ZJ + JJ.length) == JJ ? ZJ : -1;
            ZJ < cJ.text.length && ZJ < PJ && (PJ = ZJ), eJ.push({
              line: cJ,
              comment: WJ,
              token: JJ,
              indent: ZJ,
              empty: nJ,
              single: !1
            })
          }
          xJ = cJ.to + 1
        }
        if (PJ < 1e9)
          for (let ZJ = cJ; ZJ < eJ.length; ZJ++) eJ[ZJ].indent < eJ[ZJ].line.text.length && (eJ[ZJ].indent = PJ);
        eJ.length == cJ + 1 && (eJ[cJ].single = !0)
      }
      if (2 != JJ && eJ.some((JJ => JJ.comment < 0 && (!JJ.empty || JJ.single)))) {
        let JJ = [];
        for (let {
            line: ZJ,
            token: sJ,
            indent: nJ,
            empty: WJ,
            single: PJ
          }
          of eJ) !PJ && WJ || JJ.push({
          from: ZJ.from + nJ,
          insert: sJ + " "
        });
        let cJ = ZJ.changes(JJ);
        return {
          changes: cJ,
          selection: ZJ.selection.map(cJ, 1)
        }
      }
      if (1 != JJ && eJ.some((JJ => JJ.comment >= 0))) {
        let JJ = [];
        for (let {
            line: ZJ,
            comment: cJ,
            token: sJ
          }
          of eJ)
          if (cJ >= 0) {
            let eJ = ZJ.from + cJ,
              nJ = eJ + sJ.length;
            " " == ZJ.text[nJ - ZJ.from] && nJ++, JJ.push({
              from: eJ,
              to: nJ
            })
          } return {
          changes: JJ
        }
      }
      return null
    }
    const qJ = WJ.c.define(),
      jJ = WJ.c.define(),
      IJ = WJ.l.define(),
      wJ = WJ.l.define({
        combine: JJ => (0, WJ.R)(JJ, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (JJ, ZJ) => ZJ
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (JJ, ZJ) => (cJ, eJ) => JJ(cJ, eJ) || ZJ(cJ, eJ)
        })
      }),
      LJ = WJ.E.define({
        create: () => OJ.empty,
        update(JJ, ZJ) {
          let cJ = ZJ.state.facet(wJ),
            eJ = ZJ.annotation(qJ);
          if (eJ) {
            let sJ = vJ.fromTransaction(ZJ, eJ.selection),
              nJ = eJ.side,
              WJ = 0 == nJ ? JJ.undone : JJ.done;
            return WJ = sJ ? zJ(WJ, WJ.length, cJ.minDepth, sJ) : kJ(WJ, ZJ.startState.selection), new OJ(0 == nJ ? eJ.rest : WJ, 0 == nJ ? WJ : eJ.rest)
          }
          let sJ = ZJ.annotation(jJ);
          if ("full" != sJ && "before" != sJ || (JJ = JJ.isolate()), !1 === ZJ.annotation(WJ.J.addToHistory)) return ZJ.changes.empty ? JJ : JJ.addMapping(ZJ.changes.desc);
          let nJ = vJ.fromTransaction(ZJ),
            PJ = ZJ.annotation(WJ.J.time),
            xJ = ZJ.annotation(WJ.J.userEvent);
          return nJ ? JJ = JJ.addChanges(nJ, PJ, xJ, cJ, ZJ) : ZJ.selection && (JJ = JJ.addSelection(ZJ.startState.selection, PJ, xJ, cJ.newGroupDelay)), "full" != sJ && "after" != sJ || (JJ = JJ.isolate()), JJ
        },
        toJSON: JJ => ({
          done: JJ.done.map((JJ => JJ.toJSON())),
          undone: JJ.undone.map((JJ => JJ.toJSON()))
        }),
        fromJSON: JJ => new OJ(JJ.done.map(vJ.fromJSON), JJ.undone.map(vJ.fromJSON))
      });

    function AJ(JJ, ZJ) {
      return function(cJ) {
        let {
          state: eJ,
          dispatch: sJ
        } = cJ;
        if (!ZJ && eJ.readOnly) return !1;
        let nJ = eJ.field(LJ, !1);
        if (!nJ) return !1;
        let WJ = nJ.pop(JJ, eJ, ZJ);
        return !!WJ && (sJ(WJ), !0)
      }
    }
    const bJ = AJ(0, !1),
      EJ = AJ(1, !1),
      HJ = AJ(0, !0),
      aJ = AJ(1, !0);
    class vJ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        this.changes = JJ, this.effects = ZJ, this.mapped = cJ, this.startSelection = eJ, this.selectionsAfter = sJ
      }
      setSelAfter(JJ) {
        return new vJ(this.changes, this.effects, this.mapped, this.startSelection, JJ)
      }
      toJSON() {
        var JJ, ZJ, cJ;
        return {
          changes: null === (JJ = this.changes) || void 0 === JJ ? void 0 : JJ.toJSON(),
          mapped: null === (ZJ = this.mapped) || void 0 === ZJ ? void 0 : ZJ.toJSON(),
          startSelection: null === (cJ = this.startSelection) || void 0 === cJ ? void 0 : cJ.toJSON(),
          selectionsAfter: this.selectionsAfter.map((JJ => JJ.toJSON()))
        }
      }
      static fromJSON(JJ) {
        return new vJ(JJ.changes && WJ.ChangeSet.fromJSON(JJ.changes), [], JJ.mapped && WJ.d.fromJSON(JJ.mapped), JJ.startSelection && WJ.i.fromJSON(JJ.startSelection), JJ.selectionsAfter.map(WJ.i.fromJSON))
      }
      static fromTransaction(JJ, ZJ) {
        let cJ = VJ;
        for (let eJ of JJ.startState.facet(IJ)) {
          let ZJ = eJ(JJ);
          ZJ.length && (cJ = cJ.concat(ZJ))
        }
        return !cJ.length && JJ.changes.empty ? null : new vJ(JJ.changes.invert(JJ.startState.doc), cJ, void 0, ZJ || JJ.startState.selection, VJ)
      }
      static selection(JJ) {
        return new vJ(void 0, VJ, void 0, void 0, JJ)
      }
    }

    function zJ(JJ, ZJ, cJ, eJ) {
      let sJ = ZJ + 1 > cJ + 20 ? ZJ - cJ - 1 : 0,
        nJ = JJ.slice(sJ, ZJ);
      return nJ.push(eJ), nJ
    }

    function QJ(JJ, ZJ) {
      return JJ.length ? ZJ.length ? JJ.concat(ZJ) : JJ : ZJ
    }
    const VJ = [],
      GJ = 200;

    function kJ(JJ, ZJ) {
      if (JJ.length) {
        let cJ = JJ[JJ.length - 1],
          eJ = cJ.selectionsAfter.slice(Math.max(0, cJ.selectionsAfter.length - GJ));
        return eJ.length && eJ[eJ.length - 1].eq(ZJ) ? JJ : (eJ.push(ZJ), zJ(JJ, JJ.length - 1, 1e9, cJ.setSelAfter(eJ)))
      }
      return [vJ.selection([ZJ])]
    }

    function dJ(JJ) {
      let ZJ = JJ[JJ.length - 1],
        cJ = JJ.slice();
      return cJ[JJ.length - 1] = ZJ.setSelAfter(ZJ.selectionsAfter.slice(0, ZJ.selectionsAfter.length - 1)), cJ
    }

    function MJ(JJ, ZJ) {
      if (!JJ.length) return JJ;
      let cJ = JJ.length,
        eJ = VJ;
      for (; cJ;) {
        let sJ = YJ(JJ[cJ - 1], ZJ, eJ);
        if (sJ.changes && !sJ.changes.empty || sJ.effects.length) {
          let ZJ = JJ.slice(0, cJ);
          return ZJ[cJ - 1] = sJ, ZJ
        }
        ZJ = sJ.mapped, cJ--, eJ = sJ.selectionsAfter
      }
      return eJ.length ? [vJ.selection(eJ)] : VJ
    }

    function YJ(JJ, ZJ, cJ) {
      let eJ = QJ(JJ.selectionsAfter.length ? JJ.selectionsAfter.map((JJ => JJ.map(ZJ))) : VJ, cJ);
      if (!JJ.changes) return vJ.selection(eJ);
      let sJ = JJ.changes.map(ZJ),
        nJ = ZJ.mapDesc(JJ.changes, !0),
        PJ = JJ.mapped ? JJ.mapped.composeDesc(nJ) : nJ;
      return new vJ(sJ, WJ.C.mapEffects(JJ.effects, ZJ), PJ, JJ.startSelection.map(nJ), eJ)
    }
    const uJ = /^(input\.type|delete)($|\.)/;
    class OJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = JJ, this.undone = ZJ, this.prevTime = cJ, this.prevUserEvent = eJ
      }
      isolate() {
        return this.prevTime ? new OJ(this.done, this.undone) : this
      }
      addChanges(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = this.done,
          PJ = nJ[nJ.length - 1];
        return nJ = PJ && PJ.changes && !PJ.changes.empty && JJ.changes && (!cJ || uJ.test(cJ)) && (!PJ.selectionsAfter.length && ZJ - this.prevTime < eJ.newGroupDelay && eJ.joinToEvent(sJ, function(JJ, ZJ) {
          let cJ = [],
            eJ = !1;
          return JJ.iterChangedRanges(((JJ, ZJ) => cJ.push(JJ, ZJ))), ZJ.iterChangedRanges(((JJ, ZJ, sJ, nJ) => {
            for (let WJ = 0; WJ < cJ.length;) {
              let JJ = cJ[WJ++],
                ZJ = cJ[WJ++];
              nJ >= JJ && sJ <= ZJ && (eJ = !0)
            }
          })), eJ
        }(PJ.changes, JJ.changes)) || "input.type.compose" == cJ) ? zJ(nJ, nJ.length - 1, eJ.minDepth, new vJ(JJ.changes.compose(PJ.changes), QJ(WJ.C.mapEffects(JJ.effects, PJ.changes), PJ.effects), PJ.mapped, PJ.startSelection, VJ)) : zJ(nJ, nJ.length, eJ.minDepth, JJ), new OJ(nJ, VJ, ZJ, cJ)
      }
      addSelection(JJ, ZJ, cJ, eJ) {
        let sJ = this.done.length ? this.done[this.done.length - 1].selectionsAfter : VJ;
        return sJ.length > 0 && ZJ - this.prevTime < eJ && cJ == this.prevUserEvent && cJ && /^select($|\.)/.test(cJ) && (nJ = sJ[sJ.length - 1], WJ = JJ, nJ.Mg.length == WJ.Mg.length && 0 === nJ.Mg.filter(((JJ, ZJ) => JJ.empty != WJ.Mg[ZJ].empty)).length) ? this : new OJ(kJ(this.done, JJ), this.undone, ZJ, cJ);
        var nJ, WJ
      }
      addMapping(JJ) {
        return new OJ(MJ(this.done, JJ), MJ(this.undone, JJ), this.prevTime, this.prevUserEvent)
      }
      pop(JJ, ZJ, cJ) {
        let eJ = 0 == JJ ? this.done : this.undone;
        if (0 == eJ.length) return null;
        let sJ = eJ[eJ.length - 1],
          nJ = sJ.selectionsAfter[0] || (sJ.startSelection ? sJ.startSelection.map(sJ.changes.invertedDesc, 1) : ZJ.selection);
        if (cJ && sJ.selectionsAfter.length) return ZJ.update({
          selection: sJ.selectionsAfter[sJ.selectionsAfter.length - 1],
          annotations: qJ.of({
            side: JJ,
            rest: dJ(eJ),
            selection: nJ
          }),
          userEvent: 0 == JJ ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (sJ.changes) {
          let cJ = 1 == eJ.length ? VJ : eJ.slice(0, eJ.length - 1);
          return sJ.mapped && (cJ = MJ(cJ, sJ.mapped)), ZJ.update({
            changes: sJ.changes,
            selection: sJ.startSelection,
            effects: sJ.effects,
            annotations: qJ.of({
              side: JJ,
              rest: cJ,
              selection: nJ
            }),
            filter: !1,
            userEvent: 0 == JJ ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    OJ.empty = new OJ(VJ, VJ);
    const KJ = [{
      key: "Mod-z",
      run: bJ,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: EJ,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: EJ,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: HJ,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: aJ,
      preventDefault: !0
    }];

    function lJ(JJ, ZJ) {
      return WJ.i.create(JJ.Mg.map(ZJ), JJ.mainIndex)
    }

    function NJ(JJ, ZJ) {
      return JJ.update({
        selection: ZJ,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function yJ(JJ, ZJ) {
      let {
        state: cJ,
        dispatch: eJ
      } = JJ, sJ = lJ(cJ.selection, ZJ);
      return !sJ.eq(cJ.selection, !0) && (eJ(NJ(cJ, sJ)), !0)
    }

    function DJ(JJ, ZJ) {
      return WJ.i.cursor(ZJ ? JJ.to : JJ.from)
    }

    function BJ(JJ, ZJ) {
      return yJ(JJ, (cJ => cJ.empty ? JJ.moveByChar(cJ, ZJ) : DJ(cJ, ZJ)))
    }

    function rJ(JJ) {
      return JJ.textDirectionAt(JJ.state.selection.main.head) == PJ.g.LTR
    }
    const mJ = JJ => BJ(JJ, !rJ(JJ)),
      fJ = JJ => BJ(JJ, rJ(JJ));

    function XJ(JJ, ZJ) {
      return yJ(JJ, (cJ => cJ.empty ? JJ.moveByGroup(cJ, ZJ) : DJ(cJ, ZJ)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function UJ(JJ, ZJ, cJ) {
      if (ZJ.type.prop(cJ)) return !0;
      let eJ = ZJ.to - ZJ.from;
      return eJ && (eJ > 2 || /[^\s,.;:]/.test(JJ.sliceDoc(ZJ.from, ZJ.to))) || ZJ.firstChild
    }

    function TJ(JJ, ZJ, cJ) {
      let eJ, sJ, nJ = (0, xJ.qb)(JJ).resolveInner(ZJ.head),
        PJ = cJ ? FJ.j.closedBy : FJ.j.openedBy;
      for (let WJ = ZJ.head;;) {
        let ZJ = cJ ? nJ.childAfter(WJ) : nJ.childBefore(WJ);
        if (!ZJ) break;
        UJ(JJ, ZJ, PJ) ? nJ = ZJ : WJ = cJ ? ZJ.to : ZJ.from
      }
      return sJ = nJ.type.prop(PJ) && (eJ = cJ ? (0, xJ.fb)(JJ, nJ.from, 1) : (0, xJ.fb)(JJ, nJ.to, -1)) && eJ.matched ? cJ ? eJ.end.to : eJ.end.from : cJ ? nJ.to : nJ.from, WJ.i.cursor(sJ, cJ ? -1 : 1)
    }

    function oJ(JJ, ZJ) {
      return yJ(JJ, (cJ => {
        if (!cJ.empty) return DJ(cJ, ZJ);
        let eJ = JJ.moveVertically(cJ, ZJ);
        return eJ.head != cJ.head ? eJ : JJ.moveToLineBoundary(cJ, ZJ)
      }))
    }
    const JZ = JJ => oJ(JJ, !1),
      ZZ = JJ => oJ(JJ, !0);

    function cZ(JJ) {
      let ZJ, cJ = JJ.scrollDOM.clientHeight < JJ.scrollDOM.scrollHeight - 2,
        eJ = 0,
        sJ = 0;
      if (cJ) {
        for (let ZJ of JJ.state.facet(PJ.h.scrollMargins)) {
          let cJ = ZJ(JJ);
          (null === cJ || void 0 === cJ ? void 0 : cJ.top) && (eJ = Math.max(null === cJ || void 0 === cJ ? void 0 : cJ.top, eJ)), (null === cJ || void 0 === cJ ? void 0 : cJ.bottom) && (sJ = Math.max(null === cJ || void 0 === cJ ? void 0 : cJ.bottom, sJ))
        }
        ZJ = JJ.scrollDOM.clientHeight - eJ - sJ
      } else ZJ = (JJ.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: eJ,
        marginBottom: sJ,
        selfScroll: cJ,
        height: Math.max(JJ.defaultLineHeight, ZJ - 5)
      }
    }

    function eZ(JJ, ZJ) {
      let cJ, eJ = cZ(JJ),
        {
          state: sJ
        } = JJ,
        nJ = lJ(sJ.selection, (cJ => cJ.empty ? JJ.moveVertically(cJ, ZJ, eJ.height) : DJ(cJ, ZJ)));
      if (nJ.eq(sJ.selection)) return !1;
      if (eJ.selfScroll) {
        let ZJ = JJ.coordsAtPos(sJ.selection.main.head),
          WJ = JJ.scrollDOM.getBoundingClientRect(),
          xJ = WJ.top + eJ.marginTop,
          FJ = WJ.bottom - eJ.marginBottom;
        ZJ && ZJ.top > xJ && ZJ.bottom < FJ && (cJ = PJ.h.scrollIntoView(nJ.main.head, {
          y: "start",
          yMargin: ZJ.top - xJ
        }))
      }
      return JJ.dispatch(NJ(sJ, nJ), {
        effects: cJ
      }), !0
    }
    const sZ = JJ => eZ(JJ, !1),
      nZ = JJ => eZ(JJ, !0);

    function WZ(JJ, ZJ, cJ) {
      let eJ = JJ.lineBlockAt(ZJ.head),
        sJ = JJ.moveToLineBoundary(ZJ, cJ);
      if (sJ.head == ZJ.head && sJ.head != (cJ ? eJ.to : eJ.from) && (sJ = JJ.moveToLineBoundary(ZJ, cJ, !1)), !cJ && sJ.head == eJ.from && eJ.length) {
        let cJ = /^\s*/.exec(JJ.state.sliceDoc(eJ.from, Math.min(eJ.from + 100, eJ.to)))[0].length;
        cJ && ZJ.head != eJ.from + cJ && (sJ = WJ.i.cursor(eJ.from + cJ))
      }
      return sJ
    }

    function PZ(JJ, ZJ, cJ) {
      let eJ = !1,
        sJ = lJ(JJ.selection, (ZJ => {
          let sJ = (0, xJ.fb)(JJ, ZJ.head, -1) || (0, xJ.fb)(JJ, ZJ.head, 1) || ZJ.head > 0 && (0, xJ.fb)(JJ, ZJ.head - 1, 1) || ZJ.head < JJ.doc.length && (0, xJ.fb)(JJ, ZJ.head + 1, -1);
          if (!sJ || !sJ.end) return ZJ;
          eJ = !0;
          let nJ = sJ.start.from == ZJ.head ? sJ.end.to : sJ.end.from;
          return cJ ? WJ.i.range(ZJ.anchor, nJ) : WJ.i.cursor(nJ)
        }));
      return !!eJ && (ZJ(NJ(JJ, sJ)), !0)
    }

    function xZ(JJ, ZJ) {
      let cJ = lJ(JJ.state.selection, (JJ => {
        let cJ = ZJ(JJ);
        return WJ.i.range(JJ.anchor, cJ.head, cJ.goalColumn, cJ.bidiLevel || void 0, cJ.assoc)
      }));
      return !cJ.eq(JJ.state.selection) && (JJ.dispatch(NJ(JJ.state, cJ)), !0)
    }

    function FZ(JJ, ZJ) {
      return xZ(JJ, (cJ => JJ.moveByChar(cJ, ZJ)))
    }
    const iZ = JJ => FZ(JJ, !rJ(JJ)),
      hZ = JJ => FZ(JJ, rJ(JJ));

    function SZ(JJ, ZJ) {
      return xZ(JJ, (cJ => JJ.moveByGroup(cJ, ZJ)))
    }

    function RZ(JJ, ZJ) {
      return xZ(JJ, (cJ => JJ.moveVertically(cJ, ZJ)))
    }
    const CZ = JJ => RZ(JJ, !1),
      tZ = JJ => RZ(JJ, !0);

    function gZ(JJ, ZJ) {
      return xZ(JJ, (cJ => JJ.moveVertically(cJ, ZJ, cZ(JJ).height)))
    }
    const pZ = JJ => gZ(JJ, !1),
      qZ = JJ => gZ(JJ, !0),
      jZ = JJ => {
        let {
          state: ZJ,
          dispatch: cJ
        } = JJ;
        return cJ(NJ(ZJ, {
          anchor: 0
        })), !0
      },
      IZ = JJ => {
        let {
          state: ZJ,
          dispatch: cJ
        } = JJ;
        return cJ(NJ(ZJ, {
          anchor: ZJ.doc.length
        })), !0
      },
      wZ = JJ => {
        let {
          state: ZJ,
          dispatch: cJ
        } = JJ;
        return cJ(NJ(ZJ, {
          anchor: ZJ.selection.main.anchor,
          head: 0
        })), !0
      },
      LZ = JJ => {
        let {
          state: ZJ,
          dispatch: cJ
        } = JJ;
        return cJ(NJ(ZJ, {
          anchor: ZJ.selection.main.anchor,
          head: ZJ.doc.length
        })), !0
      };

    function AZ(JJ, ZJ) {
      let {
        state: cJ
      } = JJ, eJ = cJ.selection, sJ = cJ.selection.Mg.slice();
      for (let nJ of cJ.selection.Mg) {
        let eJ = cJ.doc.lineAt(nJ.head);
        if (ZJ ? eJ.to < JJ.state.doc.length : eJ.from > 0)
          for (let cJ = nJ;;) {
            let nJ = JJ.moveVertically(cJ, ZJ);
            if (nJ.head < eJ.from || nJ.head > eJ.to) {
              sJ.some((JJ => JJ.head == nJ.head)) || sJ.push(nJ);
              break
            }
            if (nJ.head == cJ.head) break;
            cJ = nJ
          }
      }
      return sJ.length != eJ.Mg.length && (JJ.dispatch(NJ(cJ, WJ.i.create(sJ, sJ.length - 1))), !0)
    }

    function bZ(JJ, ZJ) {
      if (JJ.state.readOnly) return !1;
      let cJ = "delete.selection",
        {
          state: eJ
        } = JJ,
        sJ = eJ.changeByRange((eJ => {
          let {
            from: sJ,
            to: nJ
          } = eJ;
          if (sJ == nJ) {
            let WJ = ZJ(eJ);
            WJ < sJ ? (cJ = "delete.backward", WJ = EZ(JJ, WJ, !1)) : WJ > sJ && (cJ = "delete.forward", WJ = EZ(JJ, WJ, !0)), sJ = Math.min(sJ, WJ), nJ = Math.max(nJ, WJ)
          } else sJ = EZ(JJ, sJ, !1), nJ = EZ(JJ, nJ, !0);
          return sJ == nJ ? {
            range: eJ
          } : {
            changes: {
              from: sJ,
              to: nJ
            },
            range: WJ.i.cursor(sJ, sJ < eJ.head ? -1 : 1)
          }
        }));
      return !sJ.changes.empty && (JJ.dispatch(eJ.update(sJ, {
        scrollIntoView: !0,
        userEvent: cJ,
        effects: "delete.selection" == cJ ? PJ.h.announce.of(eJ.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function EZ(JJ, ZJ, cJ) {
      if (JJ instanceof PJ.h)
        for (let eJ of JJ.state.facet(PJ.h.atomicRanges).map((ZJ => ZJ(JJ)))) eJ.between(ZJ, ZJ, ((JJ, eJ) => {
          JJ < ZJ && eJ > ZJ && (ZJ = cJ ? eJ : JJ)
        }));
      return ZJ
    }
    const HZ = (JJ, ZJ, cJ) => bZ(JJ, (eJ => {
        let sJ, nJ, PJ = eJ.from,
          {
            state: FJ
          } = JJ,
          iJ = FJ.doc.lineAt(PJ);
        if (cJ && !ZJ && PJ > iJ.from && PJ < iJ.from + 200 && !/[^ \t]/.test(sJ = iJ.text.slice(0, PJ - iJ.from))) {
          if ("\t" == sJ[sJ.length - 1]) return PJ - 1;
          let JJ = (0, WJ.V)(sJ, FJ.tabSize) % (0, xJ.R)(FJ) || (0, xJ.R)(FJ);
          for (let ZJ = 0; ZJ < JJ && " " == sJ[sJ.length - 1 - ZJ]; ZJ++) PJ--;
          nJ = PJ
        } else nJ = (0, WJ.Z)(iJ.text, PJ - iJ.from, ZJ, ZJ) + iJ.from, nJ == PJ && iJ.number != (ZJ ? FJ.doc.lines : 1) ? nJ += ZJ ? 1 : -1 : !ZJ && /[\ufe00-\ufe0f]/.test(iJ.text.slice(nJ - iJ.from, PJ - iJ.from)) && (nJ = (0, WJ.Z)(iJ.text, nJ - iJ.from, !1, !1) + iJ.from);
        return nJ
      })),
      aZ = JJ => HZ(JJ, !1, !0),
      vZ = JJ => HZ(JJ, !0, !1),
      zZ = (JJ, ZJ) => bZ(JJ, (cJ => {
        let eJ = cJ.head,
          {
            state: sJ
          } = JJ,
          nJ = sJ.doc.lineAt(eJ),
          PJ = sJ.charCategorizer(eJ);
        for (let JJ = null;;) {
          if (eJ == (ZJ ? nJ.to : nJ.from)) {
            eJ == cJ.head && nJ.number != (ZJ ? sJ.doc.lines : 1) && (eJ += ZJ ? 1 : -1);
            break
          }
          let xJ = (0, WJ.Z)(nJ.text, eJ - nJ.from, ZJ) + nJ.from,
            FJ = nJ.text.slice(Math.min(eJ, xJ) - nJ.from, Math.max(eJ, xJ) - nJ.from),
            iJ = PJ(FJ);
          if (null != JJ && iJ != JJ) break;
          " " == FJ && eJ == cJ.head || (JJ = iJ), eJ = xJ
        }
        return eJ
      })),
      QZ = JJ => zZ(JJ, !1);

    function VZ(JJ) {
      let ZJ = [],
        cJ = -1;
      for (let eJ of JJ.selection.Mg) {
        let sJ = JJ.doc.lineAt(eJ.from),
          nJ = JJ.doc.lineAt(eJ.to);
        if (eJ.empty || eJ.to != nJ.from || (nJ = JJ.doc.lineAt(eJ.to - 1)), cJ >= sJ.number) {
          let JJ = ZJ[ZJ.length - 1];
          JJ.to = nJ.to, JJ.Mg.push(eJ)
        } else ZJ.push({
          from: sJ.from,
          to: nJ.to,
          Mg: [eJ]
        });
        cJ = nJ.number + 1
      }
      return ZJ
    }

    function GZ(JJ, ZJ, cJ) {
      if (JJ.readOnly) return !1;
      let eJ = [],
        sJ = [];
      for (let nJ of VZ(JJ)) {
        if (cJ ? nJ.to == JJ.doc.length : 0 == nJ.from) continue;
        let ZJ = JJ.doc.lineAt(cJ ? nJ.to + 1 : nJ.from - 1),
          PJ = ZJ.length + 1;
        if (cJ) {
          eJ.push({
            from: nJ.to,
            to: ZJ.to
          }, {
            from: nJ.from,
            insert: ZJ.text + JJ.lineBreak
          });
          for (let ZJ of nJ.Mg) sJ.push(WJ.i.range(Math.min(JJ.doc.length, ZJ.anchor + PJ), Math.min(JJ.doc.length, ZJ.head + PJ)))
        } else {
          eJ.push({
            from: ZJ.from,
            to: nJ.from
          }, {
            from: nJ.to,
            insert: JJ.lineBreak + ZJ.text
          });
          for (let JJ of nJ.Mg) sJ.push(WJ.i.range(JJ.anchor - PJ, JJ.head - PJ))
        }
      }
      return !!eJ.length && (ZJ(JJ.update({
        changes: eJ,
        scrollIntoView: !0,
        selection: WJ.i.create(sJ, JJ.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function kZ(JJ, ZJ, cJ) {
      if (JJ.readOnly) return !1;
      let eJ = [];
      for (let nJ of VZ(JJ)) cJ ? eJ.push({
        from: nJ.from,
        insert: JJ.doc.slice(nJ.from, nJ.to) + JJ.lineBreak
      }) : eJ.push({
        from: nJ.to,
        insert: JJ.lineBreak + JJ.doc.slice(nJ.from, nJ.to)
      });
      let sJ = JJ.changes(eJ);
      return ZJ(JJ.update({
        changes: sJ,
        selection: JJ.selection.map(sJ, cJ ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const dZ = MZ(!1);

    function MZ(JJ) {
      return ZJ => {
        let {
          state: cJ,
          dispatch: eJ
        } = ZJ;
        if (cJ.readOnly) return !1;
        let sJ = cJ.changeByRange((ZJ => {
          let {
            from: eJ,
            to: sJ
          } = ZJ, nJ = cJ.doc.lineAt(eJ), PJ = !JJ && eJ == sJ && function(JJ, ZJ) {
            if (/\(\)|\[\]|\{\}/.test(JJ.sliceDoc(ZJ - 1, ZJ + 1))) return {
              from: ZJ,
              to: ZJ
            };
            let cJ, eJ = (0, xJ.qb)(JJ).resolveInner(ZJ),
              sJ = eJ.childBefore(ZJ),
              nJ = eJ.childAfter(ZJ);
            return sJ && nJ && sJ.to <= ZJ && nJ.from >= ZJ && (cJ = sJ.type.prop(FJ.j.closedBy)) && cJ.indexOf(nJ.name) > -1 && JJ.doc.lineAt(sJ.to).from == JJ.doc.lineAt(nJ.from).from && !/\S/.test(JJ.sliceDoc(sJ.to, nJ.from)) ? {
              from: sJ.to,
              to: nJ.from
            } : null
          }(cJ, eJ);
          JJ && (eJ = sJ = (sJ <= nJ.to ? nJ : cJ.doc.lineAt(sJ)).to);
          let iJ = new xJ.c(cJ, {
              simulateBreak: eJ,
              simulateDoubleBreak: !!PJ
            }),
            hJ = (0, xJ.V)(iJ, eJ);
          for (null == hJ && (hJ = (0, WJ.V)(/^\s*/.exec(cJ.doc.lineAt(eJ).text)[0], cJ.tabSize)); sJ < nJ.to && /\s/.test(nJ.text[sJ - nJ.from]);) sJ++;
          PJ ? ({
            from: eJ,
            to: sJ
          } = PJ) : eJ > nJ.from && eJ < nJ.from + 100 && !/\S/.test(nJ.text.slice(0, eJ)) && (eJ = nJ.from);
          let SJ = ["", (0, xJ.bb)(cJ, hJ)];
          return PJ && SJ.push((0, xJ.bb)(cJ, iJ.lineIndent(nJ.from, -1))), {
            changes: {
              from: eJ,
              to: sJ,
              insert: WJ.H.of(SJ)
            },
            range: WJ.i.cursor(eJ + 1 + SJ[1].length)
          }
        }));
        return eJ(cJ.update(sJ, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function YZ(JJ, ZJ) {
      let cJ = -1;
      return JJ.changeByRange((eJ => {
        let sJ = [];
        for (let WJ = eJ.from; WJ <= eJ.to;) {
          let nJ = JJ.doc.lineAt(WJ);
          nJ.number > cJ && (eJ.empty || eJ.to > nJ.from) && (ZJ(nJ, sJ, eJ), cJ = nJ.number), WJ = nJ.to + 1
        }
        let nJ = JJ.changes(sJ);
        return {
          changes: sJ,
          range: WJ.i.range(nJ.mapPos(eJ.anchor, 1), nJ.mapPos(eJ.head, 1))
        }
      }))
    }
    const uZ = JJ => {
        let {
          state: ZJ,
          dispatch: cJ
        } = JJ;
        return !ZJ.readOnly && (cJ(ZJ.update(YZ(ZJ, ((JJ, cJ) => {
          cJ.push({
            from: JJ.from,
            insert: ZJ.facet(xJ.eb)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      OZ = JJ => {
        let {
          state: ZJ,
          dispatch: cJ
        } = JJ;
        return !ZJ.readOnly && (cJ(ZJ.update(YZ(ZJ, ((JJ, cJ) => {
          let eJ = /^\s*/.exec(JJ.text)[0];
          if (!eJ) return;
          let sJ = (0, WJ.V)(eJ, ZJ.tabSize),
            nJ = 0,
            PJ = (0, xJ.bb)(ZJ, Math.max(0, sJ - (0, xJ.R)(ZJ)));
          for (; nJ < eJ.length && nJ < PJ.length && eJ.charCodeAt(nJ) == PJ.charCodeAt(nJ);) nJ++;
          cJ.push({
            from: JJ.from + nJ,
            to: JJ.from + eJ.length,
            insert: PJ.slice(nJ)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      KZ = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: JJ => yJ(JJ, (ZJ => TJ(JJ.state, ZJ, !rJ(JJ)))),
        shift: JJ => xZ(JJ, (ZJ => TJ(JJ.state, ZJ, !rJ(JJ))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: JJ => yJ(JJ, (ZJ => TJ(JJ.state, ZJ, rJ(JJ)))),
        shift: JJ => xZ(JJ, (ZJ => TJ(JJ.state, ZJ, rJ(JJ))))
      }, {
        key: "Alt-ArrowUp",
        run: JJ => {
          let {
            state: ZJ,
            dispatch: cJ
          } = JJ;
          return GZ(ZJ, cJ, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: JJ => {
          let {
            state: ZJ,
            dispatch: cJ
          } = JJ;
          return kZ(ZJ, cJ, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: JJ => {
          let {
            state: ZJ,
            dispatch: cJ
          } = JJ;
          return GZ(ZJ, cJ, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: JJ => {
          let {
            state: ZJ,
            dispatch: cJ
          } = JJ;
          return kZ(ZJ, cJ, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: JJ => AZ(JJ, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: JJ => AZ(JJ, !0)
      }, {
        key: "Escape",
        run: JJ => {
          let {
            state: ZJ,
            dispatch: cJ
          } = JJ, eJ = ZJ.selection, sJ = null;
          return eJ.Mg.length > 1 ? sJ = WJ.i.create([eJ.main]) : eJ.main.empty || (sJ = WJ.i.create([WJ.i.cursor(eJ.main.head)])), !!sJ && (cJ(NJ(ZJ, sJ)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: MZ(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: JJ => {
          let {
            state: ZJ,
            dispatch: cJ
          } = JJ, eJ = VZ(ZJ).map((JJ => {
            let {
              from: cJ,
              to: eJ
            } = JJ;
            return WJ.i.range(cJ, Math.min(eJ + 1, ZJ.doc.length))
          }));
          return cJ(ZJ.update({
            selection: WJ.i.create(eJ),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: JJ => {
          let {
            state: ZJ,
            dispatch: cJ
          } = JJ, eJ = lJ(ZJ.selection, (JJ => {
            let cJ = (0, xJ.qb)(ZJ),
              eJ = cJ.resolveStack(JJ.from, 1);
            if (JJ.empty) {
              let ZJ = cJ.resolveStack(JJ.from, -1);
              ZJ.node.from >= eJ.node.from && ZJ.node.to <= eJ.node.to && (eJ = ZJ)
            }
            for (let ZJ = eJ; ZJ; ZJ = ZJ.next) {
              let {
                node: cJ
              } = ZJ;
              if ((cJ.from < JJ.from && cJ.to >= JJ.to || cJ.to > JJ.to && cJ.from <= JJ.from) && ZJ.next) return WJ.i.range(cJ.to, cJ.from)
            }
            return JJ
          }));
          return !eJ.eq(ZJ.selection) && (cJ(NJ(ZJ, eJ)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: OZ
      }, {
        key: "Mod-]",
        run: uZ
      }, {
        key: "Mod-Alt-\\",
        run: JJ => {
          let {
            state: ZJ,
            dispatch: cJ
          } = JJ;
          if (ZJ.readOnly) return !1;
          let eJ = Object.create(null),
            sJ = new xJ.c(ZJ, {
              overrideIndentation: JJ => {
                let ZJ = eJ[JJ];
                return null == ZJ ? -1 : ZJ
              }
            }),
            nJ = YZ(ZJ, ((JJ, cJ, nJ) => {
              let WJ = (0, xJ.V)(sJ, JJ.from);
              if (null == WJ) return;
              /\S/.test(JJ.text) || (WJ = 0);
              let PJ = /^\s*/.exec(JJ.text)[0],
                FJ = (0, xJ.bb)(ZJ, WJ);
              (PJ != FJ || nJ.from < JJ.from + PJ.length) && (eJ[JJ.from] = WJ, cJ.push({
                from: JJ.from,
                to: JJ.from + PJ.length,
                insert: FJ
              }))
            }));
          return nJ.changes.empty || cJ(ZJ.update(nJ, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: JJ => {
          if (JJ.state.readOnly) return !1;
          let {
            state: ZJ
          } = JJ, cJ = ZJ.changes(VZ(ZJ).map((JJ => {
            let {
              from: cJ,
              to: eJ
            } = JJ;
            return cJ > 0 ? cJ-- : eJ < ZJ.doc.length && eJ++, {
              from: cJ,
              to: eJ
            }
          }))), eJ = lJ(ZJ.selection, (ZJ => {
            let cJ;
            if (JJ.lineWrapping) {
              let eJ = JJ.lineBlockAt(ZJ.head),
                sJ = JJ.coordsAtPos(ZJ.head, ZJ.assoc || 1);
              sJ && (cJ = eJ.bottom + JJ.documentTop - sJ.bottom + JJ.defaultLineHeight / 2)
            }
            return JJ.moveVertically(ZJ, !0, cJ)
          })).map(cJ);
          return JJ.dispatch({
            changes: cJ,
            selection: eJ,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: JJ => {
          let {
            state: ZJ,
            dispatch: cJ
          } = JJ;
          return PZ(ZJ, cJ, !1)
        }
      }, {
        key: "Mod-/",
        run: JJ => {
          let {
            state: ZJ
          } = JJ, cJ = ZJ.doc.lineAt(ZJ.selection.main.from), eJ = CJ(JJ.state, cJ.from);
          return eJ.line ? hJ(JJ) : !!eJ.block && RJ(JJ)
        }
      }, {
        key: "Alt-A",
        run: SJ
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: JJ => (JJ.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: mJ,
        shift: iZ,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: JJ => XJ(JJ, !rJ(JJ)),
        shift: JJ => SZ(JJ, !rJ(JJ)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: JJ => yJ(JJ, (ZJ => WZ(JJ, ZJ, !rJ(JJ)))),
        shift: JJ => xZ(JJ, (ZJ => WZ(JJ, ZJ, !rJ(JJ)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: fJ,
        shift: hZ,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: JJ => XJ(JJ, rJ(JJ)),
        shift: JJ => SZ(JJ, rJ(JJ)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: JJ => yJ(JJ, (ZJ => WZ(JJ, ZJ, rJ(JJ)))),
        shift: JJ => xZ(JJ, (ZJ => WZ(JJ, ZJ, rJ(JJ)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: JZ,
        shift: CZ,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: jZ,
        shift: wZ
      }, {
        mac: "Ctrl-ArrowUp",
        run: sZ,
        shift: pZ
      }, {
        key: "ArrowDown",
        run: ZZ,
        shift: tZ,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: IZ,
        shift: LZ
      }, {
        mac: "Ctrl-ArrowDown",
        run: nZ,
        shift: qZ
      }, {
        key: "PageUp",
        run: sZ,
        shift: pZ
      }, {
        key: "PageDown",
        run: nZ,
        shift: qZ
      }, {
        key: "Home",
        run: JJ => yJ(JJ, (ZJ => WZ(JJ, ZJ, !1))),
        shift: JJ => xZ(JJ, (ZJ => WZ(JJ, ZJ, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: jZ,
        shift: wZ
      }, {
        key: "End",
        run: JJ => yJ(JJ, (ZJ => WZ(JJ, ZJ, !0))),
        shift: JJ => xZ(JJ, (ZJ => WZ(JJ, ZJ, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: IZ,
        shift: LZ
      }, {
        key: "Enter",
        run: dZ,
        shift: dZ
      }, {
        key: "Mod-a",
        run: JJ => {
          let {
            state: ZJ,
            dispatch: cJ
          } = JJ;
          return cJ(ZJ.update({
            selection: {
              anchor: 0,
              head: ZJ.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: aZ,
        shift: aZ,
        preventDefault: !0
      }, {
        key: "Delete",
        run: vZ,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: QZ,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: JJ => zZ(JJ, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: JJ => bZ(JJ, (ZJ => {
          let cJ = JJ.moveToLineBoundary(ZJ, !1).head;
          return ZJ.head > cJ ? cJ : Math.max(0, ZJ.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: JJ => bZ(JJ, (ZJ => {
          let cJ = JJ.moveToLineBoundary(ZJ, !0).head;
          return ZJ.head < cJ ? cJ : Math.min(JJ.state.doc.length, ZJ.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: mJ,
        shift: iZ,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: fJ,
        shift: hZ
      }, {
        key: "Ctrl-p",
        run: JZ,
        shift: CZ
      }, {
        key: "Ctrl-n",
        run: ZZ,
        shift: tZ
      }, {
        key: "Ctrl-a",
        run: JJ => yJ(JJ, (ZJ => WJ.i.cursor(JJ.lineBlockAt(ZJ.head).from, 1))),
        shift: JJ => xZ(JJ, (ZJ => WJ.i.cursor(JJ.lineBlockAt(ZJ.head).from)))
      }, {
        key: "Ctrl-e",
        run: JJ => yJ(JJ, (ZJ => WJ.i.cursor(JJ.lineBlockAt(ZJ.head).to, -1))),
        shift: JJ => xZ(JJ, (ZJ => WJ.i.cursor(JJ.lineBlockAt(ZJ.head).to)))
      }, {
        key: "Ctrl-d",
        run: vZ
      }, {
        key: "Ctrl-h",
        run: aZ
      }, {
        key: "Ctrl-k",
        run: JJ => bZ(JJ, (ZJ => {
          let cJ = JJ.lineBlockAt(ZJ.head).to;
          return ZJ.head < cJ ? cJ : Math.min(JJ.state.doc.length, ZJ.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: QZ
      }, {
        key: "Ctrl-o",
        run: JJ => {
          let {
            state: ZJ,
            dispatch: cJ
          } = JJ;
          if (ZJ.readOnly) return !1;
          let eJ = ZJ.changeByRange((JJ => ({
            changes: {
              from: JJ.from,
              to: JJ.to,
              insert: WJ.H.of(["", ""])
            },
            range: WJ.i.cursor(JJ.from)
          })));
          return cJ(ZJ.update(eJ, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: JJ => {
          let {
            state: ZJ,
            dispatch: cJ
          } = JJ;
          if (ZJ.readOnly) return !1;
          let eJ = ZJ.changeByRange((JJ => {
            if (!JJ.empty || 0 == JJ.from || JJ.from == ZJ.doc.length) return {
              range: JJ
            };
            let cJ = JJ.from,
              eJ = ZJ.doc.lineAt(cJ),
              sJ = cJ == eJ.from ? cJ - 1 : (0, WJ.Z)(eJ.text, cJ - eJ.from, !1) + eJ.from,
              nJ = cJ == eJ.to ? cJ + 1 : (0, WJ.Z)(eJ.text, cJ - eJ.from, !0) + eJ.from;
            return {
              changes: {
                from: sJ,
                to: nJ,
                insert: ZJ.doc.slice(cJ, nJ).append(ZJ.doc.slice(sJ, cJ))
              },
              range: WJ.i.cursor(nJ)
            }
          }));
          return !eJ.changes.empty && (cJ(ZJ.update(eJ, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: nZ
      }].map((JJ => ({
        mac: JJ.key,
        run: JJ.run,
        shift: JJ.shift
      }))))),
      lZ = {
        key: "Tab",
        run: uZ,
        shift: OZ
      };
    var NZ = cJ(53941),
      yZ = cJ(53887),
      DZ = cJ(53944),
      BZ = function(JJ) {
        void 0 === JJ && (JJ = {});
        var {
          crosshairCursor: ZJ = !1
        } = JJ, cJ = [];
        !1 !== JJ.closeBracketsKeymap && (cJ = cJ.concat(yZ.c)), !1 !== JJ.defaultKeymap && (cJ = cJ.concat(KZ)), !1 !== JJ.searchKeymap && (cJ = cJ.concat(NZ.i)), !1 !== JJ.historyKeymap && (cJ = cJ.concat(KJ)), !1 !== JJ.foldKeymap && (cJ = cJ.concat(xJ.I)), !1 !== JJ.completionKeymap && (cJ = cJ.concat(yZ.l)), !1 !== JJ.lintKeymap && (cJ = cJ.concat(DZ.e));
        var eJ = [];
        return !1 !== JJ.lineNumbers && eJ.push((0, PJ.Z)()), !1 !== JJ.highlightActiveLineGutter && eJ.push((0, PJ.J)()), !1 !== JJ.highlightSpecialChars && eJ.push((0, PJ.Q)()), !1 !== JJ.history && eJ.push(function() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [LJ, wJ.of(JJ), PJ.h.domEventHandlers({
            beforeinput(JJ, ZJ) {
              let cJ = "historyUndo" == JJ.inputType ? bJ : "historyRedo" == JJ.inputType ? EJ : null;
              return !!cJ && (JJ.preventDefault(), cJ(ZJ))
            }
          })]
        }()), !1 !== JJ.foldGutter && eJ.push((0, xJ.E)()), !1 !== JJ.drawSelection && eJ.push((0, PJ.r)()), !1 !== JJ.dropCursor && eJ.push((0, PJ.v)()), !1 !== JJ.allowMultipleSelections && eJ.push(WJ.j.allowMultipleSelections.of(!0)), !1 !== JJ.indentOnInput && eJ.push((0, xJ.$)()), !1 !== JJ.syntaxHighlighting && eJ.push((0, xJ.lb)(xJ.t, {
          fallback: !0
        })), !1 !== JJ.bracketMatching && eJ.push((0, xJ.m)()), !1 !== JJ.closeBrackets && eJ.push((0, yZ.e)()), !1 !== JJ.autocompletion && eJ.push((0, yZ.b)()), !1 !== JJ.rectangularSelection && eJ.push((0, PJ.eb)()), !1 !== ZJ && eJ.push((0, PJ.o)()), !1 !== JJ.highlightActiveLine && eJ.push((0, PJ.N)()), !1 !== JJ.highlightSelectionMatches && eJ.push((0, NZ.f)()), JJ.tabSize && "number" === typeof JJ.tabSize && eJ.push(xJ.eb.of(" ".repeat(JJ.tabSize))), eJ.concat([PJ.W.of(cJ.flat())]).filter(Boolean)
      },
      rZ = cJ(53926);
    const mZ = "#e5c07b",
      fZ = "#e06c75",
      XZ = "#56b6c2",
      UZ = "#ffffff",
      TZ = "#abb2bf",
      oZ = "#7d8799",
      Jc = "#61afef",
      Zc = "#98c379",
      cc = "#d19a66",
      ec = "#c678dd",
      sc = "#21252b",
      nc = "#2c313a",
      Wc = "#282c34",
      Pc = "#353a42",
      xc = "#3E4451",
      Fc = "#528bff",
      ic = PJ.h.theme({
        "&": {
          color: TZ,
          backgroundColor: Wc
        },
        ".cm-content": {
          caretColor: Fc
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Fc
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: xc
        },
        ".cm-panels": {
          backgroundColor: sc,
          color: TZ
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
          backgroundColor: Wc,
          color: oZ,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: nc
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Pc
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Pc,
          borderBottomColor: Pc
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: nc,
            color: TZ
          }
        }
      }, {
        dark: !0
      }),
      hc = xJ.b.define([{
        tag: rZ.i.keyword,
        color: ec
      }, {
        tag: [rZ.i.name, rZ.i.deleted, rZ.i.character, rZ.i.propertyName, rZ.i.macroName],
        color: fZ
      }, {
        tag: [rZ.i.function(rZ.i.variableName), rZ.i.labelName],
        color: Jc
      }, {
        tag: [rZ.i.color, rZ.i.constant(rZ.i.name), rZ.i.standard(rZ.i.name)],
        color: cc
      }, {
        tag: [rZ.i.definition(rZ.i.name), rZ.i.separator],
        color: TZ
      }, {
        tag: [rZ.i.typeName, rZ.i.className, rZ.i.number, rZ.i.changed, rZ.i.annotation, rZ.i.modifier, rZ.i.self, rZ.i.namespace],
        color: mZ
      }, {
        tag: [rZ.i.operator, rZ.i.operatorKeyword, rZ.i.url, rZ.i.escape, rZ.i.regexp, rZ.i.link, rZ.i.special(rZ.i.string)],
        color: XZ
      }, {
        tag: [rZ.i.meta, rZ.i.comment],
        color: oZ
      }, {
        tag: rZ.i.strong,
        fontWeight: "bold"
      }, {
        tag: rZ.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: rZ.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: rZ.i.link,
        color: oZ,
        textDecoration: "underline"
      }, {
        tag: rZ.i.heading,
        fontWeight: "bold",
        color: fZ
      }, {
        tag: [rZ.i.atom, rZ.i.bool, rZ.i.special(rZ.i.variableName)],
        color: cc
      }, {
        tag: [rZ.i.processingInstruction, rZ.i.string, rZ.i.inserted],
        color: Zc
      }, {
        tag: rZ.i.invalid,
        color: UZ
      }]),
      Sc = [ic, (0, xJ.lb)(hc)];
    var Rc = PJ.h.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class Cc {
      constructor(JJ, ZJ) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = ZJ, this.timeoutMS = ZJ, this.callbacks.push(JJ)
      }
      rh() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var JJ = this.callbacks.slice();
          this.callbacks.length = 0, JJ.forEach((JJ => {
            try {
              JJ()
            } catch (ZJ) {
              console.error("TimeoutLatch callback error:", ZJ)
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
    class tc {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(JJ) {
        this.latches.add(JJ), this.start()
      }
      remove(JJ) {
        this.latches.delete(JJ), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((JJ => {
            JJ.rh(), JJ.isDone && this.remove(JJ)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var gc = null,
      pc = WJ.c.define(),
      qc = [];

    function jc(JJ) {
      var {
        value: ZJ,
        selection: cJ,
        onChange: eJ,
        onStatistics: sJ,
        onCreateEditor: xJ,
        onUpdate: FJ,
        extensions: iJ = qc,
        autoFocus: hJ,
        theme: SJ = "light",
        height: RJ = null,
        minHeight: CJ = null,
        maxHeight: tJ = null,
        width: gJ = null,
        minWidth: pJ = null,
        maxWidth: qJ = null,
        placeholder: jJ = "",
        editable: IJ = !0,
        readOnly: wJ = !1,
        indentWithTab: LJ = !0,
        basicSetup: AJ = !0,
        root: bJ,
        initialState: EJ
      } = JJ, [HJ, aJ] = (0, nJ.useState)(), [vJ, zJ] = (0, nJ.useState)(), [QJ, VJ] = (0, nJ.useState)(), GJ = (0, nJ.useState)((() => ({
        current: null
      })))[0], kJ = (0, nJ.useState)((() => ({
        current: null
      })))[0], dJ = PJ.h.theme({
        "&": {
          height: RJ,
          minHeight: CJ,
          maxHeight: tJ,
          width: gJ,
          minWidth: pJ,
          maxWidth: qJ
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), MJ = PJ.h.updateListener.of((JJ => {
        if (JJ.docChanged && "function" === typeof eJ && !JJ.transactions.some((JJ => JJ.annotation(pc)))) {
          GJ.current ? GJ.current.reset() : (GJ.current = new Cc((() => {
            if (kJ.current) {
              var JJ = kJ.current;
              kJ.current = null, JJ()
            }
            GJ.current = null
          }), 200), ("undefined" === typeof window ? new tc : (gc || (gc = new tc), gc)).add(GJ.current));
          var ZJ = JJ.state.doc.toString();
          eJ(ZJ, JJ)
        }
        sJ && sJ((JJ => ({
          line: JJ.state.doc.lineAt(JJ.state.selection.main.from),
          lineCount: JJ.state.doc.lines,
          lineBreak: JJ.state.lineBreak,
          length: JJ.state.doc.length,
          readOnly: JJ.state.readOnly,
          tabSize: JJ.state.tabSize,
          selection: JJ.state.selection,
          selectionAsSingle: JJ.state.selection.asSingle().main,
          Mg: JJ.state.selection.Mg,
          selectionCode: JJ.state.sliceDoc(JJ.state.selection.main.from, JJ.state.selection.main.to),
          selections: JJ.state.selection.Mg.map((ZJ => JJ.state.sliceDoc(ZJ.from, ZJ.to))),
          selectedText: JJ.state.selection.Mg.some((JJ => !JJ.empty))
        }))(JJ))
      })), YJ = function(JJ) {
        void 0 === JJ && (JJ = {});
        var {
          indentWithTab: ZJ = !0,
          editable: cJ = !0,
          readOnly: eJ = !1,
          theme: sJ = "light",
          placeholder: nJ = "",
          basicSetup: xJ = !0
        } = JJ, FJ = [];
        switch (ZJ && FJ.unshift(PJ.W.of([lZ])), xJ && ("boolean" === typeof xJ ? FJ.unshift(BZ()) : FJ.unshift(BZ(xJ))), nJ && FJ.unshift((0, PJ.db)(nJ)), sJ) {
          case "light":
            FJ.push(Rc);
            break;
          case "dark":
            FJ.push(Sc);
            break;
          case "none":
            break;
          default:
            FJ.push(sJ)
        }
        return !1 === cJ && FJ.push(PJ.h.editable.of(!1)), eJ && FJ.push(WJ.j.readOnly.of(!0)), [...FJ]
      }({
        theme: SJ,
        editable: IJ,
        readOnly: wJ,
        placeholder: jJ,
        indentWithTab: LJ,
        basicSetup: AJ
      }), uJ = [MJ, dJ, ...YJ];
      return FJ && "function" === typeof FJ && uJ.push(PJ.h.updateListener.of(FJ)), uJ = uJ.concat(iJ), (0, nJ.useLayoutEffect)((() => {
        if (HJ && !QJ) {
          var JJ = {
              doc: ZJ,
              selection: cJ,
              extensions: uJ
            },
            eJ = EJ ? WJ.j.fromJSON(EJ.json, JJ, EJ.fields) : WJ.j.create(JJ);
          if (VJ(eJ), !vJ) {
            var sJ = new PJ.h({
              state: eJ,
              parent: HJ,
              root: bJ
            });
            zJ(sJ), xJ && xJ(sJ, eJ)
          }
        }
        return () => {
          vJ && (VJ(void 0), zJ(void 0))
        }
      }), [HJ, QJ]), (0, nJ.useEffect)((() => {
        JJ.container && aJ(JJ.container)
      }), [JJ.container]), (0, nJ.useEffect)((() => () => {
        vJ && (vJ.destroy(), zJ(void 0)), GJ.current && (GJ.current.cancel(), GJ.current = null)
      }), [vJ]), (0, nJ.useEffect)((() => {
        hJ && vJ && vJ.focus()
      }), [hJ, vJ]), (0, nJ.useEffect)((() => {
        vJ && vJ.dispatch({
          effects: WJ.C.reconfigure.of(uJ)
        })
      }), [SJ, iJ, RJ, CJ, tJ, gJ, pJ, qJ, jJ, IJ, wJ, LJ, AJ, eJ, FJ]), (0, nJ.useEffect)((() => {
        if (void 0 !== ZJ) {
          var JJ = vJ ? vJ.state.doc.toString() : "";
          if (vJ && ZJ !== JJ) {
            var cJ = () => {
              vJ && ZJ !== vJ.state.doc.toString() && vJ.dispatch({
                changes: {
                  from: 0,
                  to: vJ.state.doc.toString().length,
                  insert: ZJ || ""
                },
                annotations: [pc.of(!0)]
              })
            };
            GJ.current && !GJ.current.isDone ? kJ.current = cJ : cJ()
          }
        }
      }), [ZJ, vJ]), {
        state: QJ,
        setState: VJ,
        view: vJ,
        setView: zJ,
        container: HJ,
        setContainer: aJ
      }
    }
    var Ic = cJ(1317),
      wc = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      Lc = (0, nJ.forwardRef)(((JJ, ZJ) => {
        var {
          className: cJ,
          value: WJ = "",
          selection: PJ,
          extensions: xJ = [],
          onChange: FJ,
          onStatistics: iJ,
          onCreateEditor: hJ,
          onUpdate: SJ,
          autoFocus: RJ,
          theme: CJ = "light",
          height: tJ,
          minHeight: gJ,
          maxHeight: pJ,
          width: qJ,
          minWidth: jJ,
          maxWidth: IJ,
          basicSetup: wJ,
          placeholder: LJ,
          indentWithTab: AJ,
          editable: bJ,
          readOnly: EJ,
          root: HJ,
          initialState: aJ
        } = JJ, vJ = (0, sJ.e)(JJ, wc), zJ = (0, nJ.useRef)(null), {
          state: QJ,
          view: VJ,
          container: GJ,
          setContainer: kJ
        } = jc({
          root: HJ,
          value: WJ,
          autoFocus: RJ,
          theme: CJ,
          height: tJ,
          minHeight: gJ,
          maxHeight: pJ,
          width: qJ,
          minWidth: jJ,
          maxWidth: IJ,
          basicSetup: wJ,
          placeholder: LJ,
          indentWithTab: AJ,
          editable: bJ,
          readOnly: EJ,
          selection: PJ,
          onChange: FJ,
          onStatistics: iJ,
          onCreateEditor: hJ,
          onUpdate: SJ,
          extensions: xJ,
          initialState: aJ
        });
        (0, nJ.useImperativeHandle)(ZJ, (() => ({
          editor: zJ.current,
          state: QJ,
          view: VJ
        })), [zJ, GJ, QJ, VJ]);
        var dJ = (0, nJ.useCallback)((JJ => {
          zJ.current = JJ, kJ(JJ)
        }), [kJ]);
        if ("string" !== typeof WJ) throw new Error("value must be typeof string but got " + typeof WJ);
        var MJ = "string" === typeof CJ ? "cm-theme-" + CJ : "cm-theme";
        return (0, Ic.jsx)("div", (0, eJ.c)({
          ref: dJ,
          className: MJ + (cJ ? " " + cJ : "")
        }, vJ))
      }));
    Lc.displayName = "CodeMirror";
    const Ac = Lc
  },
  53905: (JJ, ZJ, cJ) => {
    function eJ() {
      var JJ = arguments[0];
      "string" == typeof JJ && (JJ = document.createElement(JJ));
      var ZJ = 1,
        cJ = arguments[1];
      if (cJ && "object" == typeof cJ && null == cJ.nodeType && !Array.isArray(cJ)) {
        for (var eJ in cJ)
          if (Object.prototype.hasOwnProperty.call(cJ, eJ)) {
            var nJ = cJ[eJ];
            "string" == typeof nJ ? JJ.setAttribute(eJ, nJ) : null != nJ && (JJ[eJ] = nJ)
          } ZJ++
      }
      for (; ZJ < arguments.length; ZJ++) sJ(JJ, arguments[ZJ]);
      return JJ
    }

    function sJ(JJ, ZJ) {
      if ("string" == typeof ZJ) JJ.appendChild(document.createTextNode(ZJ));
      else if (null == ZJ);
      else if (null != ZJ.nodeType) JJ.appendChild(ZJ);
      else {
        if (!Array.isArray(ZJ)) throw new RangeError("Unsupported child node: " + ZJ);
        for (var cJ = 0; cJ < ZJ.length; cJ++) sJ(JJ, ZJ[cJ])
      }
    }
    cJ.d(ZJ, {
      b: () => eJ
    })
  },
  53900: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    const eJ = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      sJ = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      nJ = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class WJ {
      constructor(JJ, ZJ) {
        this.rules = [];
        let {
          finish: cJ
        } = ZJ || {};

        function eJ(JJ) {
          return /^@/.test(JJ) ? [JJ] : JJ.split(/,\s*/)
        }

        function sJ(JJ, ZJ, nJ, WJ) {
          let PJ = [],
            xJ = /^@(\w+)\b/.exec(JJ[0]),
            FJ = xJ && "keyframes" == xJ[1];
          if (xJ && null == ZJ) return nJ.push(JJ[0] + ";");
          for (let cJ in ZJ) {
            let WJ = ZJ[cJ];
            if (/&/.test(cJ)) sJ(cJ.split(/,\s*/).map((ZJ => JJ.map((JJ => ZJ.replace(/&/, JJ))))).reduce(((JJ, ZJ) => JJ.concat(ZJ))), WJ, nJ);
            else if (WJ && "object" == typeof WJ) {
              if (!xJ) throw new RangeError("The value of a property (" + cJ + ") should be a primitive value.");
              sJ(eJ(cJ), WJ, PJ, FJ)
            } else null != WJ && PJ.push(cJ.replace(/_.*/, "").replace(/[A-Z]/g, (JJ => "-" + JJ.toLowerCase())) + ": " + WJ + ";")
          }(PJ.length || FJ) && nJ.push((!cJ || xJ || WJ ? JJ : JJ.map(cJ)).join(", ") + " {" + PJ.join(" ") + "}")
        }
        for (let nJ in JJ) sJ(eJ(nJ), JJ[nJ], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let JJ = nJ[eJ] || 1;
        return nJ[eJ] = JJ + 1, "\u037c" + JJ.toString(36)
      }
      static mount(JJ, ZJ, cJ) {
        let eJ = JJ[sJ],
          nJ = cJ && cJ.nonce;
        eJ ? nJ && eJ.setNonce(nJ) : eJ = new xJ(JJ, nJ), eJ.mount(Array.isArray(ZJ) ? ZJ : [ZJ], JJ)
      }
    }
    let PJ = new Map;
    class xJ {
      constructor(JJ, ZJ) {
        let cJ = JJ.ownerDocument || JJ,
          eJ = cJ.defaultView;
        if (!JJ.head && JJ.adoptedStyleSheets && eJ.CSSStyleSheet) {
          let ZJ = PJ.get(cJ);
          if (ZJ) return JJ[sJ] = ZJ;
          this.sheet = new eJ.CSSStyleSheet, PJ.set(cJ, this)
        } else this.styleTag = cJ.createElement("style"), ZJ && this.styleTag.setAttribute("nonce", ZJ);
        this.modules = [], JJ[sJ] = this
      }
      mount(JJ, ZJ) {
        let cJ = this.sheet,
          eJ = 0,
          sJ = 0;
        for (let nJ = 0; nJ < JJ.length; nJ++) {
          let ZJ = JJ[nJ],
            WJ = this.modules.indexOf(ZJ);
          if (WJ < sJ && WJ > -1 && (this.modules.splice(WJ, 1), sJ--, WJ = -1), -1 == WJ) {
            if (this.modules.splice(sJ++, 0, ZJ), cJ)
              for (let JJ = 0; JJ < ZJ.rules.length; JJ++) cJ.insertRule(ZJ.rules[JJ], eJ++)
          } else {
            for (; sJ < WJ;) eJ += this.modules[sJ++].rules.length;
            eJ += ZJ.rules.length, sJ++
          }
        }
        if (cJ) ZJ.adoptedStyleSheets.indexOf(this.sheet) < 0 && (ZJ.adoptedStyleSheets = [this.sheet, ...ZJ.adoptedStyleSheets]);
        else {
          let JJ = "";
          for (let ZJ = 0; ZJ < this.modules.length; ZJ++) JJ += this.modules[ZJ].getRules() + "\n";
          this.styleTag.textContent = JJ;
          let cJ = ZJ.head || ZJ;
          this.styleTag.parentNode != cJ && cJ.insertBefore(this.styleTag, cJ.firstChild)
        }
      }
      setNonce(JJ) {
        this.styleTag && this.styleTag.getAttribute("nonce") != JJ && this.styleTag.setAttribute("nonce", JJ)
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);